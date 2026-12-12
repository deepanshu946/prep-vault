/**
 * Cloudflare Worker in front of the static site (wrangler.jsonc: only /api/* reaches it, everything else is the SPA).
 * The browser is never trusted for access: this is the one place that knows who paid, who is on a trial, and what
 * a viewer may read. State lives in Supabase (tables in supabase/schema.sql, service-role key only); identity comes
 * from verifying the Firebase ID token the browser sends.
 *
 *   GET  /api/me                 -> { exams, trialEndsAt }  (starts the trial on a verified account's first call)
 *   GET  /api/content?...        -> questions as this viewer may see them (locked ones as stubs); signed-in viewers only
 *   GET  /api/public-content?... -> a chapter page as a GUEST sees it (locked stubs + free questions): identical for everyone, so cached at the edge
 *   GET  /api/purchases          -> the signed-in user's own paid orders (for the receipts page)
 *   POST /api/checkout {exams}   -> creates a Razorpay order for a pack of 1, 2 or 4 exams, price set here ({exam} = a pack of one)
 *   POST /api/verify {...}       -> checks Razorpay's signature for the payment the browser just made, grants the exam
 *   POST /api/razorpay-webhook   -> same grant, straight from Razorpay (covers a closed tab)
 *   POST /api/utm                -> cookieless aggregate UTM visit counter (zero PII/cookies)
 *   GET  /api/utm-stats          -> admin-only daily UTM visit counts
 */
import { createRemoteJWKSet, jwtVerify } from 'jose'
import { sumCounts } from '../src/lib/counts'

export interface Env {
  ASSETS: { fetch(r: Request): Promise<Response> }
  FIREBASE_PROJECT_ID: string
  SUPABASE_URL: string
  SUPABASE_SERVICE_ROLE_KEY: string
  RAZORPAY_KEY_ID: string
  RAZORPAY_KEY_SECRET: string
  RAZORPAY_WEBHOOK_SECRET: string
}

// Keep in sync with web/src/lib/paywall.ts (TRIAL_DAYS, PACK_PRICE_INR), which only *displays* them.
const TRIAL_DAYS = 7
/** Price in rupees by how many exams one order unlocks. These three pack sizes are the only ones sold. */
export const PACK_PRICE_INR: Record<number, number> = { 1: 99, 2: 149, 4: 199 }
const DAY = 86400000

/** The exam ids an /api/checkout body asks for: `exams` (or the old single `exam`), de-duplicated and sorted so the same pack always has the same key. */
export function packFromBody(b: { exam?: unknown; exams?: unknown }): string[] {
  const raw = Array.isArray(b.exams) ? b.exams : b.exam !== undefined ? [b.exam] : []
  return [...new Set(raw.filter((e): e is string => typeof e === 'string' && /^[a-z0-9_]{1,40}$/.test(e)))].sort()
}

const jwks = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'))
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
const eq = encodeURIComponent

// ---------------- identity ----------------
// Same admin as web/src/lib/admin.ts and firestore.rules: sees every question (the review/reports page loads them by id).
const ADMIN_EMAIL = 'deepanshuagarwal946@gmail.com'
export interface Who { uid: string; verified: boolean; admin: boolean }
async function whoIs(req: Request, env: Env): Promise<Who | null> {
  const token = /^Bearer (.+)$/.exec(req.headers.get('Authorization') ?? '')?.[1]
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, jwks, { issuer: `https://securetoken.google.com/${env.FIREBASE_PROJECT_ID}`, audience: env.FIREBASE_PROJECT_ID })
    const verified = payload.email_verified === true
    return payload.sub ? { uid: payload.sub, verified, admin: verified && payload.email === ADMIN_EMAIL } : null
  } catch (e) {
    // Why a login was refused (wrong/missing FIREBASE_PROJECT_ID shows as an "iss"/"aud" claim error). Never log the token itself.
    console.error('ID token rejected:', (e as Error).message, env.FIREBASE_PROJECT_ID ? '' : '(FIREBASE_PROJECT_ID is not set)')
    return null
  }
}

// ---------------- Supabase (PostgREST, service role) ----------------
const headers = (env: Env, extra: Record<string, string> = {}) => {
  const k = env.SUPABASE_SERVICE_ROLE_KEY // new sb_secret_ keys are apikey-only, legacy JWT keys also go in Authorization
  return { apikey: k, ...(k.startsWith('eyJ') ? { Authorization: `Bearer ${k}` } : {}), 'Content-Type': 'application/json', ...extra }
}
async function read<T>(env: Env, path: string): Promise<T[]> {
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/${path}`, { headers: headers(env) })
  if (!r.ok) throw new Error(`Supabase read ${path.split('?')[0]} failed (${r.status})`)
  return r.json()
}
async function write(env: Env, path: string, method: 'POST' | 'PATCH', body: unknown, prefer = 'return=minimal') {
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/${path}`, { method, headers: headers(env, { Prefer: prefer }), body: JSON.stringify(body) })
  if (!r.ok) throw new Error(`Supabase write ${path.split('?')[0]} failed (${r.status})`)
}

// ---------------- Razorpay ----------------
const hex = (s: string) => Uint8Array.from(s.match(/../g)?.map((b) => parseInt(b, 16)) ?? [])
/** Constant-time HMAC-SHA256 check of a hex signature (crypto.subtle.verify compares in constant time). */
export async function hmacOk(secret: string, message: string, signatureHex: string): Promise<boolean> {
  if (!/^[0-9a-f]{64}$/i.test(signatureHex)) return false
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
  return crypto.subtle.verify('HMAC', key, hex(signatureHex), new TextEncoder().encode(message))
}

/** Asks Razorpay itself (not the browser) whether this payment is real, for this order and amount, and has the money collected.
 * A payment that is only "authorized" (the dashboard's capture setting is manual, or delayed) is captured here, so access never
 * depends on that setting. The HMAC alone proves Razorpay issued the ids, not that the amount is right or the money moved. */
export async function captured(env: Env, paymentId: string, orderId: string, amount: number): Promise<boolean> {
  const h = { Authorization: `Basic ${btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`)}`, 'Content-Type': 'application/json' }
  const call = async (path: string, init?: RequestInit) => (await fetch(`https://api.razorpay.com/v1/payments/${eq(paymentId)}${path}`, { ...init, headers: h })).json() as Promise<{ status?: string; order_id?: string; amount?: number; currency?: string }>
  let p = await call('')
  if (p.order_id !== orderId || p.amount !== amount) return false
  if (p.status === 'authorized') p = await call('/capture', { method: 'POST', body: JSON.stringify({ amount: p.amount, currency: p.currency }) })
  return p.status === 'captured'
}

/** Marks an order paid and gives its user every exam in the pack (`payments.exam` holds them comma-joined). Safe to run twice (verify and webhook both call it).
 * `uid`: when set, the order must belong to that user. `amount`: when set, must equal what we asked for.
 * `confirm`: ask Razorpay whether the money is really collected first (the browser path; the webhook already says so). */
async function grant(env: Env, orderId: string, paymentId: string, check: { uid?: string; amount?: number; confirm?: boolean } = {}): Promise<boolean> {
  const [p] = await read<{ uid: string; exam: string; amount: number }>(env, `payments?order_id=eq.${eq(orderId)}&select=uid,exam,amount`)
  if (!p || (check.uid && p.uid !== check.uid) || (check.amount !== undefined && check.amount !== p.amount)) return false
  if (check.confirm && !(await captured(env, paymentId, orderId, p.amount))) return false
  await write(env, `payments?order_id=eq.${eq(orderId)}`, 'PATCH', { status: 'paid', payment_id: paymentId })
  await write(env, 'entitlements?on_conflict=uid,exam', 'POST', p.exam.split(',').map((exam) => ({ uid: p.uid, exam, order_id: orderId })), 'resolution=ignore-duplicates,return=minimal')
  return true
}

// Exams that can be sold: in the catalog AND with at least one question. Same index.json the site ships, so /api/checkout can't be asked
// to take money for an exam that doesn't exist or is still empty (the catalog lists exams whose content hasn't been published yet).
type Counts = Record<string, Record<string, { n: number; sub: Record<string, number> }>>
let examIds: Promise<Set<string>> | undefined
const knownExams = (env: Env, req: Request) => (examIds ??= env.ASSETS.fetch(new Request(new URL('/content/index.json', req.url)))
  .then((r) => r.json() as Promise<{ taxonomy: { exams: Record<string, unknown> }; counts?: Counts; counts_by?: Record<string, Counts> }>)
  .then((i) => { const counts = i.counts ?? sumCounts(i.counts_by); return new Set(Object.keys(i.taxonomy.exams).filter((e) => Object.values(counts[e] ?? {}).some((c) => c.n > 0))) }) // index.json ships counts_by only (lib/counts.ts)
  .catch((e) => { examIds = undefined; throw e }))

// ---------------- routes ----------------
async function me(env: Env, who: Who) {
  const [trial, owned] = await Promise.all([
    read<{ ends_at: string }>(env, `trials?uid=eq.${eq(who.uid)}&select=ends_at`),
    read<{ exam: string }>(env, `entitlements?uid=eq.${eq(who.uid)}&select=exam`),
  ])
  let ends = trial[0]?.ends_at
  if (!ends && who.verified) { // first call of a verified account: the trial starts now (ignore-duplicates: two tabs can't restart it)
    await write(env, 'trials?on_conflict=uid', 'POST', { uid: who.uid, ends_at: new Date(Date.now() + TRIAL_DAYS * DAY).toISOString() }, 'resolution=ignore-duplicates,return=minimal')
    ends = (await read<{ ends_at: string }>(env, `trials?uid=eq.${eq(who.uid)}&select=ends_at`))[0]?.ends_at
  }
  return json({ exams: owned.map((r) => r.exam), trialEndsAt: ends ? Date.parse(ends) : 0 })
}

/** This user's paid orders, newest first. `payments.created_at` is when the order was opened (there is no separate paid-at column), seconds to minutes before payment. */
async function purchases(env: Env, who: Who) {
  const rows = await read<{ order_id: string; payment_id: string | null; exam: string; amount: number; created_at: string }>(env,
    `payments?uid=eq.${eq(who.uid)}&status=eq.paid&order=created_at.desc&select=order_id,payment_id,exam,amount,created_at`)
  return json({ purchases: rows.map((r) => ({ orderId: r.order_id, paymentId: r.payment_id, exams: r.exam.split(','), amountPaise: r.amount, at: Date.parse(r.created_at) })) })
}

async function checkout(req: Request, env: Env, who: Who) {
  const body = (await req.json().catch(() => ({}))) as { exam?: unknown; exams?: unknown }
  const pack = packFromBody(body)
  const asked = Array.isArray(body.exams) ? body.exams.length : body.exam !== undefined ? 1 : 0
  if (pack.length !== asked || !PACK_PRICE_INR[pack.length]) return json({ error: 'Choose 1, 2 or 4 different exams.' }, 400)
  const known = await knownExams(env, req)
  if (!pack.every((e) => known.has(e))) return json({ error: 'Unknown exam.' }, 400)
  const owned = await read<{ exam: string }>(env, `entitlements?uid=eq.${eq(who.uid)}&exam=in.(${pack.map(eq).join(',')})&select=exam`)
  if (owned.length) return json({ error: owned.length === pack.length && pack.length === 1 ? 'You already own this exam.' : `You already own ${owned.map((o) => o.exam).join(', ')}. Pick other exams.` }, 409)
  // A pack is stored as its exam ids joined with commas (sorted), so one payments row = one order, whatever the pack size.
  const key = pack.join(',')
  // Double-click / two tabs: reuse this user's unpaid order for this pack from the last 30 minutes instead of opening a second one.
  // Razorpay refuses a second payment on an already-paid order, so two windows can never charge the same person twice.
  const since = new Date(Date.now() - 30 * 60000).toISOString()
  const [open] = await read<{ order_id: string; amount: number }>(env, `payments?uid=eq.${eq(who.uid)}&exam=eq.${eq(key)}&status=eq.created&created_at=gte.${eq(since)}&order=created_at.desc&limit=1&select=order_id,amount`)
  if (open) return json({ orderId: open.order_id, keyId: env.RAZORPAY_KEY_ID, amount: open.amount, currency: 'INR' })
  const r = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { Authorization: `Basic ${btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`)}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: PACK_PRICE_INR[pack.length] * 100, currency: 'INR', receipt: `pv_${crypto.randomUUID().slice(0, 12)}`, notes: { uid: who.uid, exam: key } }),
  })
  if (!r.ok) { console.error('Razorpay order failed', r.status, await r.text()); return json({ error: 'Could not start the payment. Try again in a moment.' }, 502) }
  const order = (await r.json()) as { id: string; amount: number; currency: string }
  await write(env, 'payments', 'POST', { order_id: order.id, uid: who.uid, exam: key, amount: order.amount })
  return json({ orderId: order.id, keyId: env.RAZORPAY_KEY_ID, amount: order.amount, currency: order.currency })
}

async function verify(req: Request, env: Env, who: Who) {
  const b = (await req.json().catch(() => ({}))) as { razorpay_order_id?: string; razorpay_payment_id?: string; razorpay_signature?: string }
  if (!b.razorpay_order_id || !b.razorpay_payment_id || !b.razorpay_signature) return json({ error: 'Bad request.' }, 400)
  if (!(await hmacOk(env.RAZORPAY_KEY_SECRET, `${b.razorpay_order_id}|${b.razorpay_payment_id}`, b.razorpay_signature))) return json({ error: 'Payment signature did not match.' }, 400)
  return (await grant(env, b.razorpay_order_id, b.razorpay_payment_id, { uid: who.uid, confirm: true })) ? json({ ok: true }) : json({ error: 'We could not confirm this payment yet.' }, 404)
}

async function webhook(req: Request, env: Env) {
  const raw = await req.text()
  if (!(await hmacOk(env.RAZORPAY_WEBHOOK_SECRET, raw, req.headers.get('X-Razorpay-Signature') ?? ''))) return json({ error: 'Bad signature.' }, 401)
  const ev = JSON.parse(raw) as { event: string; payload?: { payment?: { entity?: { id: string; order_id?: string; amount: number } } } }
  const pay = ev.payload?.payment?.entity
  // Only captured money counts; other events (failed, refunded, ...) are acknowledged and ignored. A Supabase failure throws -> 500 -> Razorpay retries.
  if ((ev.event === 'payment.captured' || ev.event === 'order.paid') && pay?.order_id) await grant(env, pay.order_id, pay.id, { amount: pay.amount })
  return json({ ok: true })
}

/** Most question ids one `?ids=` request may carry (a full-length test is at most 180 questions). */
export const MAX_IDS = 200

type Arg = string | number | boolean | string[]
interface Ctx { waitUntil(p: Promise<unknown>): void }

/** Optional narrowing of a chapter request: keyset cursor (`after` = last seq received), page size, subtopics, exams, kind and slim rows.
 * A bad value is dropped (the request then asks for more, never for something the viewer may not have: locking is the database's job). */
function chapterOpts(p: URLSearchParams): Record<string, Arg> {
  const list = (k: string, max: number) => { const v = (p.get(k) ?? '').split(',').filter(Boolean); return v.length && v.length <= max && v.every((x) => x.length <= 200) ? v : undefined }
  const int = (k: string) => (/^\d{1,9}$/.test(p.get(k) ?? '') ? Number(p.get(k)) : undefined)
  const kind = p.get('kind')
  const all = { p_after: int('after'), p_limit: int('limit'), p_subtopics: list('sub', 50), p_exams: list('exams', 20), p_kind: kind === 'pyq' || kind === 'bank' ? kind : undefined, p_slim: p.get('slim') === '1' ? true : undefined }
  return Object.fromEntries(Object.entries(all).filter(([, v]) => v !== undefined)) as Record<string, Arg>
}

/** Arguments of content_for (schema.sql) for one of exactly four request shapes (?file= | ?subject=&chapter= | ?id= | ?ids=a,b,c), or null.
 * Values travel as JSON arguments, never inside a query string, so nothing a caller sends can change what is asked. */
export function contentArgs(p: URLSearchParams): Record<string, Arg> | null {
  const ok = (k: string) => { const v = p.get(k); return v && v.length <= 200 ? v : null }
  const [file, subject, chapter, id] = ['file', 'subject', 'chapter', 'id'].map(ok)
  if (file) return { p_file: file }
  if (subject && chapter) return { p_subject: subject, p_chapter: chapter, ...chapterOpts(p) }
  if (id) return { p_id: id }
  const ids = (p.get('ids') ?? '').split(',').filter(Boolean)
  if (ids.length && ids.length <= MAX_IDS && ids.every((x) => x.length <= 200)) return { p_ids: [...new Set(ids)] }
  return null
}

/** content_for for one viewer's rights; throws with PostgREST's error text (it holds no secrets and is what we needed last time) when it fails. */
async function contentRpc(env: Env, rights: { owned: string[]; everything: boolean }, offset: number, args: Record<string, Arg>) {
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/rpc/content_for`, {
    method: 'POST', headers: headers(env), body: JSON.stringify({ ...rights, p_offset: offset, ...args }),
  })
  if (!r.ok) throw new Error(`content_for failed (${r.status}): ${(await r.text()).slice(0, 300)}`)
  return r
}

/** One page of questions as this viewer may see them, streamed straight from Supabase.
 * The database decides what is locked (content_for in schema.sql): trial and admin see everything, buyers see their exams in full,
 * everything else comes back as stubs. Nothing is parsed here, so a big chapter costs almost no CPU. */
async function content(url: URL, env: Env, who: Who) {
  const args = contentArgs(url.searchParams)
  if (!args) return json({ error: 'Bad request.' }, 400)
  const offset = Math.max(0, parseInt(url.searchParams.get('offset') ?? '0', 10) || 0)
  const [trial, owned] = await Promise.all([
    read<{ ends_at: string }>(env, `trials?uid=eq.${eq(who.uid)}&select=ends_at`),
    read<{ exam: string }>(env, `entitlements?uid=eq.${eq(who.uid)}&select=exam`),
  ])
  // Admin sees everything only when looking up ONE question by id (the reports page). For chapters and papers the admin is treated like
  // anyone else (trial / bought exams), so the paywall can be tested honestly with the admin's own account.
  const everything = (who.admin && 'p_id' in args) || (!!trial[0] && Date.parse(trial[0].ends_at) > Date.now())
  const r = await contentRpc(env, { owned: owned.map((o) => o.exam), everything }, offset, args)
  return new Response(r.body, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })
}

/** A chapter page as a guest sees it: locked stubs and the free preview, the same bytes for every visitor, so Cloudflare keeps it for
 * PUBLIC_TTL seconds and only the first visitor per edge location waits for the database. No sign-in; chapter lists only. */
export const PUBLIC_TTL = 300
async function publicContent(url: URL, env: Env, ctx?: Ctx) {
  const args = contentArgs(url.searchParams)
  if (!args || !('p_subject' in args)) return json({ error: 'Bad request.' }, 400)
  const edge = (globalThis as unknown as { caches?: { default: Cache } }).caches?.default
  const key = new Request(`${url.origin}${url.pathname}?${new URLSearchParams([...url.searchParams].sort())}`) // same page = same key, whatever the parameter order
  const hit = await edge?.match(key)
  if (hit) return hit
  const r = await contentRpc(env, { owned: [], everything: false }, 0, args)
  const res = new Response(r.body, { headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${PUBLIC_TTL}` } })
  if (edge) ctx?.waitUntil(edge.put(key, res.clone()))
  return res
}

/** Sanitizes a cookieless UTM beacon payload; returns null if source is missing or invalid. */
export function utmArgs(b: Record<string, unknown>): { p_source: string; p_medium: string; p_campaign: string; p_content: string; p_path: string } | null {
  const clean = (v: unknown, def = '') => {
    if (typeof v !== 'string') return def
    const s = v.trim().slice(0, 80)
    return /^[a-zA-Z0-9_./:-]+$/.test(s) ? s : def
  }
  const p_source = clean(b.source)
  if (!p_source) return null
  const rawPath = typeof b.path === 'string' && b.path.startsWith('/') ? b.path.split('?')[0].slice(0, 80) : '/'
  const p_path = /^\/[a-zA-Z0-9_./-]*$/.test(rawPath) ? rawPath : '/'
  return { p_source, p_medium: clean(b.medium), p_campaign: clean(b.campaign), p_content: clean(b.content), p_path }
}

async function utmHit(req: Request, env: Env, ctx?: Ctx) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null
  const args = b ? utmArgs(b) : null
  if (!args) return json({ error: 'Bad request.' }, 400)
  const p = write(env, 'rpc/record_utm_hit', 'POST', args).catch((e) => console.error('utm hit', (e as Error)?.message ?? e))
  if (ctx) ctx.waitUntil(p)
  else await p
  return json({ ok: true })
}

async function utmStats(env: Env, who: Who) {
  if (!who.admin) return json({ error: 'Forbidden.' }, 403)
  const rows = await read<{ day: string; utm_source: string; utm_medium: string; utm_campaign: string; utm_content: string; landing_path: string; hits: number }>(
    env, 'utm_daily?order=day.desc,hits.desc&limit=500',
  )
  return json({ rows })
}

export default {
  async fetch(req: Request, env: Env, ctx?: Ctx): Promise<Response> {
    const url = new URL(req.url), { pathname } = url
    try {
      if (pathname === '/api/razorpay-webhook' && req.method === 'POST') return await webhook(req, env)
      const route = { '/api/me': 'GET', '/api/purchases': 'GET', '/api/content': 'GET', '/api/public-content': 'GET', '/api/checkout': 'POST', '/api/verify': 'POST', '/api/utm': 'POST', '/api/utm-stats': 'GET' }[pathname]
      if (!route) return json({ error: 'Not found.' }, 404)
      if (req.method !== route) return json({ error: 'Method not allowed.' }, 405)
      if (pathname === '/api/public-content') return await publicContent(url, env, ctx)
      if (pathname === '/api/utm') return await utmHit(req, env, ctx)
      const who = await whoIs(req, env)
      if (!who) return json({ error: 'Sign in first.' }, 401)
      if (pathname === '/api/utm-stats') return await utmStats(env, who)
      if (pathname === '/api/content') return await content(url, env, who)
      if (pathname === '/api/purchases') return await purchases(env, who)
      return pathname === '/api/me' ? await me(env, who) : pathname === '/api/checkout' ? await checkout(req, env, who) : await verify(req, env, who)
    } catch (e) {
      console.error(pathname, (e as Error)?.message ?? e) // the message itself: Cloudflare's log view shows only the stack frames for an Error object
      return json({ error: 'Something went wrong. Try again.' }, 500)
    }
  },
}
