/// <reference types="node" />
// The SIGNED-IN paths of the Worker, end to end: a real RS256-signed Firebase-style token goes through jose, Google's key
// endpoint, Supabase and Razorpay are faked. worker.test.ts covers signatures/webhook/filters; this covers /api/me, /content, /checkout, /verify.
import { createHmac } from 'node:crypto'
import { SignJWT, exportJWK, generateKeyPair, type JWK } from 'jose'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import worker, { type Env } from './index'

const PROJECT = 'test-project'
const DAY = 86400000
const env: Env = {
  ASSETS: { fetch: async () => Response.json({ taxonomy: { exams: { jam_bt: {}, neet_ug: {}, empty_exam: {} } }, counts: { jam_bt: { c1: { n: 5 } }, neet_ug: { c1: { n: 1 } }, empty_exam: {} } }) },
  FIREBASE_PROJECT_ID: PROJECT, SUPABASE_URL: 'https://sb.test', SUPABASE_SERVICE_ROLE_KEY: 'sb_secret_x',
  RAZORPAY_KEY_ID: 'rzp_test_x', RAZORPAY_KEY_SECRET: 'keysecret', RAZORPAY_WEBHOOK_SECRET: 'whsecret',
}

let key: Awaited<ReturnType<typeof generateKeyPair>>['privateKey'], jwk: JWK
beforeAll(async () => {
  const k = await generateKeyPair('RS256')
  key = k.privateKey
  jwk = { ...(await exportJWK(k.publicKey)), kid: 'k1', alg: 'RS256', use: 'sig' }
})

const token = (claims: Record<string, unknown> = {}, o: { aud?: string; iss?: string; exp?: string | number } = {}) =>
  new SignJWT({ email: 'student@example.com', email_verified: true, ...claims })
    .setProtectedHeader({ alg: 'RS256', kid: 'k1' }).setSubject('uid1').setIssuedAt()
    .setIssuer(o.iss ?? `https://securetoken.google.com/${PROJECT}`).setAudience(o.aud ?? PROJECT).setExpirationTime(o.exp ?? '1h').sign(key)

interface Call { method: string; url: string; body?: any; prefer?: string }
/** Fakes the network: Google's key endpoint (real public key for our test signer), Supabase and Razorpay via per-test handlers
 * (a handler may return a Response to simulate an error status). */
function network(h: { supabase?: (c: Call) => unknown; razorpay?: (c: Call) => unknown } = {}) {
  const calls: Call[] = []
  vi.stubGlobal('fetch', vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
    const u = String(url instanceof Request ? url.url : url)
    if (u.includes('securetoken@system.gserviceaccount.com')) return Response.json({ keys: [jwk] })
    const c: Call = { method: init?.method ?? 'GET', url: u, body: init?.body ? JSON.parse(String(init.body)) : undefined, prefer: (init?.headers as Record<string, string> | undefined)?.Prefer }
    calls.push(c)
    const out = u.startsWith('https://sb.test/') ? (h.supabase?.(c) ?? []) : u.startsWith('https://api.razorpay.com/') ? (h.razorpay?.(c) ?? {}) : undefined
    if (out instanceof Response) return out
    if (out !== undefined) return Response.json(out)
    throw new Error(`unexpected fetch ${u}`)
  }))
  return calls
}
const get = async (path: string, t?: string, e: Env = env) =>
  worker.fetch(new Request(`https://site.test${path}`, { headers: t ? { Authorization: `Bearer ${t}` } : {} }), e)
const post = async (path: string, body: unknown, t?: string) =>
  worker.fetch(new Request(`https://site.test${path}`, { method: 'POST', body: JSON.stringify(body), headers: t ? { Authorization: `Bearer ${t}` } : {} }), env)

afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks() })

describe('token checks', () => {
  it('accepts a good token', async () => {
    network()
    expect((await get('/api/me', await token())).status).toBe(200)
  })
  it('refuses: wrong project (audience), wrong issuer, expired, garbage, none', async () => {
    network()
    vi.spyOn(console, 'error').mockImplementation(() => {})
    for (const t of [await token({}, { aud: 'other-project' }), await token({}, { iss: 'https://securetoken.google.com/other' }),
      await token({}, { exp: Math.floor(Date.now() / 1000) - 100 }), 'not.a.token', '']) expect((await get('/api/me', t)).status).toBe(401)
  })
  it('a Worker without FIREBASE_PROJECT_ID refuses everyone, and says why in the log (the 401 we hit in production)', async () => {
    network()
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect((await get('/api/me', await token(), { ...env, FIREBASE_PROJECT_ID: '' })).status).toBe(401)
    expect(log.mock.calls.flat().join(' ')).toContain('FIREBASE_PROJECT_ID is not set')
  })
})

describe('/api/me', () => {
  /** Supabase with a trials table that remembers the row it is given. */
  const db = (owned: string[] = []) => {
    let ends: string | undefined
    return (c: Call) => {
      if (c.url.includes('trials?on_conflict')) { ends = c.body.ends_at; return [] }
      if (c.url.includes('trials?uid')) return ends ? [{ ends_at: ends }] : []
      if (c.url.includes('entitlements?uid')) return owned.map((exam) => ({ exam }))
      return []
    }
  }
  it('verified account: starts a 7-day trial on the first call, and returns what it owns', async () => {
    const calls = network({ supabase: db(['jam_bt']) })
    const body = await (await get('/api/me', await token())).json() as { exams: string[]; trialEndsAt: number }
    expect(body.exams).toEqual(['jam_bt'])
    expect(body.trialEndsAt).toBeGreaterThan(Date.now() + 6.9 * DAY)
    expect(body.trialEndsAt).toBeLessThan(Date.now() + 7.1 * DAY)
    expect(calls.filter((c) => c.method === 'POST' && c.url.includes('trials'))).toHaveLength(1)
  })
  it('LIFELONG: a finished trial never takes away an exam that was bought', async () => {
    network({ supabase: (c) => (c.url.includes('trials?uid') ? [{ ends_at: new Date(Date.now() - 400 * DAY).toISOString() }] : c.url.includes('entitlements?uid') ? [{ exam: 'jam_bt' }] : []) })
    const body = await (await get('/api/me', await token())).json() as { exams: string[]; trialEndsAt: number }
    expect(body.exams).toEqual(['jam_bt'])
    expect(body.trialEndsAt).toBeLessThan(Date.now()) // trial long over, purchase still there
  })
  it('unverified email: no trial is started', async () => {
    const calls = network({ supabase: db() })
    expect(await (await get('/api/me', await token({ email_verified: false }))).json()).toEqual({ exams: [], trialEndsAt: 0 })
    expect(calls.some((c) => c.method === 'POST')).toBe(false)
  })
  it('a second call does not restart the trial', async () => {
    const calls = network({ supabase: () => [{ ends_at: new Date(Date.now() + 2 * DAY).toISOString() }] })
    const body = await (await get('/api/me', await token())).json() as { trialEndsAt: number }
    expect(body.trialEndsAt).toBeLessThan(Date.now() + 2.1 * DAY)
    expect(calls.some((c) => c.method === 'POST')).toBe(false)
  })
})

describe('/api/content', () => {
  const rpc = (calls: Call[]) => calls.find((c) => c.url.endsWith('/rpc/content_for'))!
  /** Supabase where the user has `trial` (ISO date or none) and owns `owned`; the RPC returns one question row. */
  const as = (trial: string | undefined, owned: string[] = []) => (c: Call) =>
    c.url.includes('/rpc/') ? [{ doc: { id: 'q1' } }] : c.url.includes('trials?uid') ? (trial ? [{ ends_at: trial }] : []) : c.url.includes('entitlements?uid') ? owned.map((exam) => ({ exam })) : []
  const future = () => new Date(Date.now() + DAY).toISOString(), past = () => new Date(Date.now() - DAY).toISOString()

  it('active trial: everything unlocked; streams the database answer through', async () => {
    const calls = network({ supabase: as(future()) })
    const r = await get('/api/content?subject=phy&chapter=mech&offset=1000', await token())
    expect(await r.json()).toEqual([{ doc: { id: 'q1' } }])
    expect(rpc(calls).body).toEqual({ owned: [], everything: true, p_offset: 1000, p_subject: 'phy', p_chapter: 'mech' })
  })
  it('expired trial: only the exams they bought are unlocked', async () => {
    const calls = network({ supabase: as(past(), ['jam_bt']) })
    await get('/api/content?id=q1', await token())
    expect(rpc(calls).body).toEqual({ owned: ['jam_bt'], everything: false, p_offset: 0, p_id: 'q1' })
  })
  it('no trial, nothing bought: nothing unlocked', async () => {
    const calls = network({ supabase: as(undefined) })
    await get('/api/content?file=pyq/x/2020.json', await token())
    expect(rpc(calls).body).toEqual({ owned: [], everything: false, p_offset: 0, p_file: 'pyq/x/2020.json' })
  })
  it('admin looking at a chapter or paper is treated like anyone else (so the paywall can be tested with the admin account)', async () => {
    let calls = network({ supabase: as(undefined) })
    await get('/api/content?subject=phy&chapter=mech', await token({ email: 'deepanshuagarwal946@gmail.com' }))
    expect(rpc(calls).body.everything).toBe(false)
    calls = network({ supabase: as(undefined) })
    await get('/api/content?file=pyq/x/2020.json', await token({ email: 'deepanshuagarwal946@gmail.com' }))
    expect(rpc(calls).body.everything).toBe(false)
  })
  it('admin (verified admin email) sees everything for one question by id; an unverified one does not', async () => {
    let calls = network({ supabase: as(undefined) })
    await get('/api/content?id=q1', await token({ email: 'deepanshuagarwal946@gmail.com' }))
    expect(rpc(calls).body.everything).toBe(true)
    calls = network({ supabase: as(undefined) })
    await get('/api/content?id=q1', await token({ email: 'deepanshuagarwal946@gmail.com', email_verified: false }))
    expect(rpc(calls).body.everything).toBe(false)
  })
  it('a database error becomes a 500 whose log says what the database said (the production failure)', async () => {
    network({ supabase: (c) => (c.url.includes('/rpc/') ? new Response('{"code":"42703","message":"column record.seq does not exist"}', { status: 400 }) : as(future())(c)) })
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect((await get('/api/content?subject=apt&chapter=reasoning', await token())).status).toBe(500)
    expect(log.mock.calls.flat().join(' ')).toContain('content_for failed (400)')
    expect(log.mock.calls.flat().join(' ')).toContain('column record.seq does not exist')
  })
  it('refuses free-form queries', async () => {
    network({ supabase: as(future()) })
    expect((await get('/api/content?select=*', await token())).status).toBe(400)
  })
})

describe('/api/purchases', () => {
  it('needs a sign-in', async () => {
    network()
    expect((await get('/api/purchases')).status).toBe(401)
  })
  it("returns only this user's paid orders, with packs split into exams", async () => {
    const calls = network({ supabase: (c) => (c.url.includes('/rest/v1/payments') ? [{ order_id: 'order_1', payment_id: 'pay_1', exam: 'jam_bt,neet_ug', amount: 14900, created_at: '2026-10-01T10:00:00Z' }] : []) })
    const r = await get('/api/purchases', await token())
    expect(await r.json()).toEqual({ purchases: [{ orderId: 'order_1', paymentId: 'pay_1', exams: ['jam_bt', 'neet_ug'], amountPaise: 14900, at: Date.parse('2026-10-01T10:00:00Z') }] })
    const q = calls.find((c) => c.url.includes('/rest/v1/payments'))!.url
    expect(q).toContain('uid=eq.uid1')
    expect(q).toContain('status=eq.paid') // unpaid (abandoned) orders are not purchases
  })
})

describe('/api/checkout', () => {
  const razorpay = (c: Call) => ({ id: 'order_9', amount: c.body?.amount, currency: 'INR' })
  it('creates the order at the server price and records it for this user', async () => {
    const calls = network({ razorpay })
    const r = await post('/api/checkout', { exam: 'jam_bt', amount: 1 }, await token()) // a client-supplied amount is ignored
    expect(await r.json()).toEqual({ orderId: 'order_9', keyId: 'rzp_test_x', amount: 9900, currency: 'INR' })
    expect(calls.find((c) => c.url.includes('razorpay.com/v1/orders'))!.body).toMatchObject({ amount: 9900, currency: 'INR', notes: { uid: 'uid1', exam: 'jam_bt' } })
    expect(calls.find((c) => c.url.includes('/rest/v1/payments') && c.method === 'POST')!.body).toEqual({ order_id: 'order_9', uid: 'uid1', exam: 'jam_bt', amount: 9900 })
  })
  it('prices a pack of 2 at 149 rupees and records it as one order covering both exams', async () => {
    const calls = network({ razorpay })
    const r = await post('/api/checkout', { exams: ['neet_ug', 'jam_bt'] }, await token())
    expect((await r.json()).amount).toBe(14900)
    expect(calls.find((c) => c.url.includes('/rest/v1/payments') && c.method === 'POST')!.body).toEqual({ order_id: 'order_9', uid: 'uid1', exam: 'jam_bt,neet_ug', amount: 14900 })
  })
  it('refuses packs that are not sold (3 exams), repeated exams, and a pack that includes an owned exam', async () => {
    let calls = network({ razorpay })
    expect((await post('/api/checkout', { exams: ['jam_bt', 'neet_ug', 'empty_exam'] }, await token())).status).toBe(400)
    expect((await post('/api/checkout', { exams: ['jam_bt', 'jam_bt'] }, await token())).status).toBe(400)
    expect((await post('/api/checkout', { exams: [] }, await token())).status).toBe(400)
    expect(calls.some((c) => c.url.includes('razorpay'))).toBe(false)
    calls = network({ razorpay, supabase: (c) => (c.url.includes('entitlements?') ? [{ exam: 'jam_bt' }] : []) })
    expect((await post('/api/checkout', { exams: ['jam_bt', 'neet_ug'] }, await token())).status).toBe(409)
    expect(calls.some((c) => c.url.includes('razorpay'))).toBe(false)
  })
  it('does not sell an exam that has no questions yet, even though the catalog lists it', async () => {
    const calls = network({ razorpay })
    expect((await post('/api/checkout', { exam: 'empty_exam' }, await token())).status).toBe(400)
    expect(calls.some((c) => c.url.includes('razorpay') || c.url.includes('/rest/v1/payments'))).toBe(false)
  })
  it('reuses the open order of the last 30 minutes instead of creating a second charge', async () => {
    const calls = network({ razorpay, supabase: (c) => (c.url.includes('payments?uid') ? [{ order_id: 'order_open', amount: 49900 }] : []) })
    const r = await post('/api/checkout', { exam: 'jam_bt' }, await token())
    expect(await r.json()).toEqual({ orderId: 'order_open', keyId: 'rzp_test_x', amount: 49900, currency: 'INR' })
    expect(calls.some((c) => c.url.includes('razorpay.com'))).toBe(false)
    expect(calls.some((c) => c.method === 'POST')).toBe(false)
  })
  it('refuses an unknown exam, and an exam the user already owns', async () => {
    let calls = network({ razorpay })
    expect((await post('/api/checkout', { exam: 'nope' }, await token())).status).toBe(400)
    expect(calls.some((c) => c.url.includes('razorpay'))).toBe(false)
    calls = network({ razorpay, supabase: (c) => (c.url.includes('entitlements?') ? [{ exam: 'jam_bt' }] : []) })
    expect((await post('/api/checkout', { exam: 'jam_bt' }, await token())).status).toBe(409)
    expect(calls.some((c) => c.url.includes('razorpay'))).toBe(false)
  })
})

describe('/api/verify', () => {
  const sig = (order: string, pay: string) => createHmac('sha256', 'keysecret').update(`${order}|${pay}`).digest('hex')
  const paid = { razorpay_order_id: 'order_9', razorpay_payment_id: 'pay_9', razorpay_signature: sig('order_9', 'pay_9') }
  const razorpay = () => ({ status: 'captured', order_id: 'order_9', amount: 49900, currency: 'INR' })
  const order = (uid: string) => (c: Call) => (c.url.includes('payments?order_id') && c.method === 'GET' ? [{ uid, exam: 'jam_bt', amount: 49900 }] : [])

  it('a genuine, captured payment by the order owner grants the exam', async () => {
    const calls = network({ razorpay, supabase: order('uid1') })
    const r = await post('/api/verify', paid, await token())
    expect(r.status).toBe(200)
    const grant = calls.find((c) => c.url.includes('entitlements') && c.method === 'POST')!
    expect(grant.body).toEqual([{ uid: 'uid1', exam: 'jam_bt', order_id: 'order_9' }])
    expect(grant.url).toContain('on_conflict=uid,exam') // one row per (user, exam) ...
    expect(grant.prefer).toContain('ignore-duplicates') // ... so verify + webhook + a retry can never duplicate or fail
  })
  it("someone else's order, a forged signature, or an unpaid payment grant nothing", async () => {
    let calls = network({ razorpay, supabase: order('someone-else') })
    expect((await post('/api/verify', paid, await token())).status).toBe(404)
    calls = network({ razorpay, supabase: order('uid1') })
    expect((await post('/api/verify', { ...paid, razorpay_signature: sig('order_9', 'pay_OTHER') }, await token())).status).toBe(400)
    calls = network({ razorpay: () => ({ status: 'failed', order_id: 'order_9', amount: 49900 }), supabase: order('uid1') })
    expect((await post('/api/verify', paid, await token())).status).toBe(404)
    expect(calls.some((c) => c.url.includes('entitlements') && c.method === 'POST')).toBe(false)
  })
})
