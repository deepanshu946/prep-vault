/**
 * Cloudflare Worker in front of the static site (wrangler.jsonc: only /api/* reaches it, everything else is the SPA).
 * The browser is never trusted for access: this is the one place that knows who paid, who is on a trial, and what
 * a viewer may read. State and content live in Turso libSQL (db/schema.sql); identity comes from verifying the
 * Firebase ID token the browser sends.
 *
 *   GET  /api/papers             -> edge-cached paper metadata [{ file, meta }]
 *   GET  /api/exam-live          -> edge-cached live exam overlays [{ exam, doc }]
 *   GET  /api/me                 -> { exams, trialEndsAt }  (starts the trial on a verified account's first call)
 *   GET  /api/content?...        -> questions as this viewer may see them (locked ones as stubs); signed-in viewers only
 *   GET  /api/public-content?... -> questions as a GUEST sees them (locked stubs + free preview): edge-cached
 *   GET  /api/purchases          -> the signed-in user's own paid orders (for the receipts page)
 *   POST /api/checkout {exams}   -> creates a Razorpay order for a pack of 1, 2 or 4 exams, price set here
 *   POST /api/verify {...}       -> checks Razorpay's signature for the payment the browser just made, grants the exam
 *   POST /api/razorpay-webhook   -> same grant, straight from Razorpay (covers a closed tab)
 *   POST /api/utm                -> cookieless aggregate UTM visit counter (zero PII/cookies)
 *   GET  /api/utm-stats          -> admin-only daily UTM visit counts
 */
import { createRemoteJWKSet, jwtVerify } from 'jose'
import { sumCounts } from '../src/lib/counts'
import {
  buildContentStmt, execTx, formatContentRows, pipeline, query,
  type DbEnv, type RawContentRow,
} from './db'

export interface Env extends DbEnv {
  ASSETS: { fetch(r: Request): Promise<Response> }
  FIREBASE_PROJECT_ID: string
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

// ---------------- Razorpay ----------------
const hex = (s: string) => Uint8Array.from(s.match(/../g)?.map((b) => parseInt(b, 16)) ?? [])
/** Constant-time HMAC-SHA256 check of a hex signature (crypto.subtle.verify compares in constant time). */
export async function hmacOk(secret: string, message: string, signatureHex: string): Promise<boolean> {
  if (!/^[0-9a-f]{64}$/i.test(signatureHex)) return false
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
  return crypto.subtle.verify('HMAC', key, hex(signatureHex), new TextEncoder().encode(message))
}

/** Asks Razorpay itself (not the browser) whether this payment is real, for this order and amount, and has the money collected. */
export async function captured(env: Env, paymentId: string, orderId: string, amount: number): Promise<boolean> {
  const h = { Authorization: `Basic ${btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`)}`, 'Content-Type': 'application/json' }
  const call = async (path: string, init?: RequestInit) => (await fetch(`https://api.razorpay.com/v1/payments/${eq(paymentId)}${path}`, { ...init, headers: h })).json() as Promise<{ status?: string; order_id?: string; amount?: number; currency?: string }>
  let p = await call('')
  if (p.order_id !== orderId || p.amount !== amount) return false
  if (p.status === 'authorized') p = await call('/capture', { method: 'POST', body: JSON.stringify({ amount: p.amount, currency: p.currency }) })
  return p.status === 'captured'
}

/** Marks an order paid and gives its user every exam in the pack (`payments.exam` holds them comma-joined). Safe to run twice (verify and webhook both call it). */
async function grant(env: Env, orderId: string, paymentId: string, check: { uid?: string; amount?: number; confirm?: boolean } = {}): Promise<boolean> {
  const [p] = await query<{ uid: string; exam: string; amount: number }>(env, 'SELECT uid, exam, amount FROM payments WHERE order_id = ?', [orderId])
  if (!p || (check.uid && p.uid !== check.uid) || (check.amount !== undefined && check.amount !== p.amount)) return false
  if (check.confirm && !(await captured(env, paymentId, orderId, p.amount))) return false
  const exams = p.exam.split(',')
  const ph = exams.map(() => '(?, ?, ?)').join(', ')
  await execTx(env, [
    { sql: "UPDATE payments SET status = 'paid', payment_id = ? WHERE order_id = ?", args: [paymentId, orderId] },
    { sql: `INSERT OR IGNORE INTO entitlements (uid, exam, order_id) VALUES ${ph}`, args: exams.flatMap((exam) => [p.uid, exam, orderId]) },
  ])
  return true
}

// Exams that can be sold: in the catalog AND with at least one question.
type Counts = Record<string, Record<string, { n: number; sub: Record<string, number> }>>
let examIds: Promise<Set<string>> | undefined
const knownExams = (env: Env, req: Request) => (examIds ??= env.ASSETS.fetch(new Request(new URL('/content/index.json', req.url)))
  .then((r) => r.json() as Promise<{ taxonomy: { exams: Record<string, unknown> }; counts?: Counts; counts_by?: Record<string, Counts> }>)
  .then((i) => { const counts = i.counts ?? sumCounts(i.counts_by); return new Set(Object.keys(i.taxonomy.exams).filter((e) => Object.values(counts[e] ?? {}).some((c) => c.n > 0))) })
  .catch((e) => { examIds = undefined; throw e }))

// ---------------- Edge cache helper ----------------
export const PUBLIC_TTL = 300
export const PUBLIC_PAPERS_TTL = 3600
interface Ctx { waitUntil(p: Promise<unknown>): void }

async function edgeCached(url: URL, ttl: number, ctx: Ctx | undefined, load: () => Promise<unknown>): Promise<Response> {
  const edge = (globalThis as unknown as { caches?: { default: Cache } }).caches?.default
  const sorted = new URLSearchParams([...url.searchParams].sort())
  const qs = sorted.toString()
  const key = new Request(`${url.origin}${url.pathname}${qs ? `?${qs}` : ''}`)
  const hit = await edge?.match(key)
  if (hit) return hit
  const data = await load()
  const res = Response.json(data, { headers: { 'Cache-Control': `public, max-age=${ttl}` } })
  if (edge) ctx?.waitUntil(edge.put(key, res.clone()))
  return res
}

// ---------------- routes ----------------
async function papersRoute(url: URL, env: Env, ctx?: Ctx) {
  return edgeCached(url, PUBLIC_PAPERS_TTL, ctx, async () => {
    const rows = await query<{ file: string; meta: string }>(env, 'SELECT file, meta FROM papers ORDER BY file')
    return rows.map((r) => ({ file: r.file, meta: JSON.parse(r.meta) }))
  })
}

async function examLiveRoute(url: URL, env: Env, ctx?: Ctx) {
  const exam = url.searchParams.get('exam')
  return edgeCached(url, PUBLIC_TTL, ctx, async () => {
    const rows = exam
      ? await query<{ exam: string; doc: string }>(env, 'SELECT exam, doc FROM exam_live WHERE exam = ?', [exam])
      : await query<{ exam: string; doc: string }>(env, 'SELECT exam, doc FROM exam_live ORDER BY exam')
    return rows.map((r) => ({ exam: r.exam, doc: JSON.parse(r.doc) }))
  })
}

async function me(env: Env, who: Who) {
  const [trialRows, ownedRows] = await pipeline(env, [
    { sql: 'SELECT ends_at FROM trials WHERE uid = ?', args: [who.uid] },
    { sql: 'SELECT exam FROM entitlements WHERE uid = ?', args: [who.uid] },
  ])
  let ends = (trialRows[0] as { ends_at?: string } | undefined)?.ends_at
  if (!ends && who.verified) {
    const newEnds = new Date(Date.now() + TRIAL_DAYS * DAY).toISOString()
    const [, after] = await pipeline(env, [
      { sql: 'INSERT OR IGNORE INTO trials (uid, ends_at) VALUES (?, ?)', args: [who.uid, newEnds] },
      { sql: 'SELECT ends_at FROM trials WHERE uid = ?', args: [who.uid] },
    ])
    ends = (after[0] as { ends_at?: string } | undefined)?.ends_at
  }
  return json({ exams: ownedRows.map((r) => String(r.exam)), trialEndsAt: ends ? Date.parse(ends) : 0 })
}

async function purchases(env: Env, who: Who) {
  const rows = await query<{ order_id: string; payment_id: string | null; exam: string; amount: number; created_at: string }>(
    env,
    "SELECT order_id, payment_id, exam, amount, created_at FROM payments WHERE uid = ? AND status = 'paid' ORDER BY created_at DESC",
    [who.uid],
  )
  return json({ purchases: rows.map((r) => ({ orderId: r.order_id, paymentId: r.payment_id, exams: r.exam.split(','), amountPaise: r.amount, at: Date.parse(r.created_at) })) })
}

async function checkout(req: Request, env: Env, who: Who) {
  const body = (await req.json().catch(() => ({}))) as { exam?: unknown; exams?: unknown }
  const pack = packFromBody(body)
  const asked = Array.isArray(body.exams) ? body.exams.length : body.exam !== undefined ? 1 : 0
  if (pack.length !== asked || !PACK_PRICE_INR[pack.length]) return json({ error: 'Choose 1, 2 or 4 different exams.' }, 400)
  const known = await knownExams(env, req)
  if (!pack.every((e) => known.has(e))) return json({ error: 'Unknown exam.' }, 400)
  const key = pack.join(',')
  const since = new Date(Date.now() - 30 * 60000).toISOString()
  const ph = pack.map(() => '?').join(',')
  const [owned, openRows] = await pipeline(env, [
    { sql: `SELECT exam FROM entitlements WHERE uid = ? AND exam IN (${ph})`, args: [who.uid, ...pack] },
    { sql: "SELECT order_id, amount FROM payments WHERE uid = ? AND exam = ? AND status = 'created' AND created_at >= ? ORDER BY created_at DESC LIMIT 1", args: [who.uid, key, since] },
  ])
  if (owned.length) return json({ error: owned.length === pack.length && pack.length === 1 ? 'You already own this exam.' : `You already own ${owned.map((o) => o.exam).join(', ')}. Pick other exams.` }, 409)
  const open = openRows[0] as { order_id: string; amount: number } | undefined
  if (open) return json({ orderId: open.order_id, keyId: env.RAZORPAY_KEY_ID, amount: open.amount, currency: 'INR' })
  const r = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { Authorization: `Basic ${btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`)}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: PACK_PRICE_INR[pack.length] * 100, currency: 'INR', receipt: `pv_${crypto.randomUUID().slice(0, 12)}`, notes: { uid: who.uid, exam: key } }),
  })
  if (!r.ok) { console.error('Razorpay order failed', r.status, await r.text()); return json({ error: 'Could not start the payment. Try again in a moment.' }, 502) }
  const order = (await r.json()) as { id: string; amount: number; currency: string }
  await query(env, 'INSERT INTO payments (order_id, uid, exam, amount) VALUES (?, ?, ?, ?)', [order.id, who.uid, key, order.amount])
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
  if ((ev.event === 'payment.captured' || ev.event === 'order.paid') && pay?.order_id) await grant(env, pay.order_id, pay.id, { amount: pay.amount })
  return json({ ok: true })
}

export const MAX_IDS = 200
type Arg = string | number | boolean | string[]

function chapterOpts(p: URLSearchParams): Record<string, Arg> {
  const list = (k: string, max: number) => { const v = (p.get(k) ?? '').split(',').filter(Boolean); return v.length && v.length <= max && v.every((x) => x.length <= 200) ? v : undefined }
  const int = (k: string) => (/^\d{1,9}$/.test(p.get(k) ?? '') ? Number(p.get(k)) : undefined)
  const kind = p.get('kind')
  const all = { p_after: int('after'), p_limit: int('limit'), p_subtopics: list('sub', 50), p_exams: list('exams', 20), p_kind: kind === 'pyq' || kind === 'bank' ? kind : undefined, p_slim: p.get('slim') === '1' ? true : undefined }
  return Object.fromEntries(Object.entries(all).filter(([, v]) => v !== undefined)) as Record<string, Arg>
}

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

/** Signed-in content: fetches trials, entitlements, and questions in ONE Turso HTTP pipeline round trip. */
async function content(url: URL, env: Env, who: Who) {
  const args = contentArgs(url.searchParams)
  if (!args) return json({ error: 'Bad request.' }, 400)
  const offset = Math.max(0, parseInt(url.searchParams.get('offset') ?? '0', 10) || 0)
  const [trialRows, ownedRows, questionRows] = await pipeline(env, [
    { sql: 'SELECT ends_at FROM trials WHERE uid = ?', args: [who.uid] },
    { sql: 'SELECT exam FROM entitlements WHERE uid = ?', args: [who.uid] },
    buildContentStmt(args, offset),
  ])
  const trial = trialRows[0] as { ends_at?: string } | undefined
  const everything = (who.admin && 'p_id' in args) || (!!trial?.ends_at && Date.parse(trial.ends_at) > Date.now())
  const owned = ownedRows.map((o) => String(o.exam))
  const out = await formatContentRows(questionRows as unknown as RawContentRow[], { owned, everything }, Boolean(args.p_slim))
  return json(out)
}

/** Guest content (locked stubs + free preview): identical for every visitor, edge-cached at Cloudflare PoPs. */
async function publicContent(url: URL, env: Env, ctx?: Ctx) {
  const args = contentArgs(url.searchParams)
  if (!args) return json({ error: 'Bad request.' }, 400)
  const offset = Math.max(0, parseInt(url.searchParams.get('offset') ?? '0', 10) || 0)
  return edgeCached(url, PUBLIC_TTL, ctx, async () => {
    const rows = await query<RawContentRow>(env, buildContentStmt(args, offset).sql, buildContentStmt(args, offset).args)
    return formatContentRows(rows, { owned: [], everything: false }, Boolean(args.p_slim))
  })
}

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
  const p = query(
    env,
    "INSERT INTO utm_daily (day, utm_source, utm_medium, utm_campaign, utm_content, landing_path, hits) VALUES (date('now'), ?, ?, ?, ?, ?, 1) "
    + 'ON CONFLICT(day, utm_source, utm_medium, utm_campaign, utm_content, landing_path) DO UPDATE SET hits = hits + 1',
    [args.p_source, args.p_medium, args.p_campaign, args.p_content, args.p_path],
  ).catch((e) => console.error('utm hit', (e as Error)?.message ?? e))
  if (ctx) ctx.waitUntil(p)
  else await p
  return json({ ok: true })
}

async function utmStats(env: Env, who: Who) {
  if (!who.admin) return json({ error: 'Forbidden.' }, 403)
  const rows = await query<{ day: string; utm_source: string; utm_medium: string; utm_campaign: string; utm_content: string; landing_path: string; hits: number }>(
    env,
    'SELECT day, utm_source, utm_medium, utm_campaign, utm_content, landing_path, hits FROM utm_daily ORDER BY day DESC, hits DESC LIMIT 500',
  )
  return json({ rows })
}

export default {
  async fetch(req: Request, env: Env, ctx?: Ctx): Promise<Response> {
    const url = new URL(req.url), { pathname } = url
    try {
      if (pathname === '/api/razorpay-webhook' && req.method === 'POST') return await webhook(req, env)
      const route = {
        '/api/papers': 'GET',
        '/api/exam-live': 'GET',
        '/api/me': 'GET',
        '/api/purchases': 'GET',
        '/api/content': 'GET',
        '/api/public-content': 'GET',
        '/api/checkout': 'POST',
        '/api/verify': 'POST',
        '/api/utm': 'POST',
        '/api/utm-stats': 'GET',
      }[pathname]
      if (!route) return json({ error: 'Not found.' }, 404)
      if (req.method !== route) return json({ error: 'Method not allowed.' }, 405)
      if (pathname === '/api/papers') return await papersRoute(url, env, ctx)
      if (pathname === '/api/exam-live') return await examLiveRoute(url, env, ctx)
      if (pathname === '/api/public-content') return await publicContent(url, env, ctx)
      if (pathname === '/api/utm') return await utmHit(req, env, ctx)
      const who = await whoIs(req, env)
      if (!who) return json({ error: 'Sign in first.' }, 401)
      if (pathname === '/api/utm-stats') return await utmStats(env, who)
      if (pathname === '/api/content') return await content(url, env, who)
      if (pathname === '/api/purchases') return await purchases(env, who)
      return pathname === '/api/me' ? await me(env, who) : pathname === '/api/checkout' ? await checkout(req, env, who) : await verify(req, env, who)
    } catch (e) {
      console.error(pathname, (e as Error)?.message ?? e)
      return json({ error: 'Something went wrong. Try again.' }, 500)
    }
  },
}
