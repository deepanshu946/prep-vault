/// <reference types="node" />
import { createHmac } from 'node:crypto'
import { SignJWT, exportJWK, generateKeyPair, type JWK } from 'jose'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import worker, { type Env } from './index'
import { hranaResp } from './worker.test'

const PROJECT = 'test-project'
const DAY = 86400000
const env: Env = {
  ASSETS: { fetch: async () => Response.json({ taxonomy: { exams: { jam_bt: {}, neet_ug: {}, empty_exam: {} } }, counts: { jam_bt: { c1: { n: 5 } }, neet_ug: { c1: { n: 1 } }, empty_exam: {} } }) },
  FIREBASE_PROJECT_ID: PROJECT,
  TURSO_DATABASE_URL: 'https://db.turso.test',
  TURSO_AUTH_TOKEN: 'tok_test',
  RAZORPAY_KEY_ID: 'rzp_test_x',
  RAZORPAY_KEY_SECRET: 'keysecret',
  RAZORPAY_WEBHOOK_SECRET: 'whsecret',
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

interface StmtCall { sql: string; args: unknown[] }
function network(h: { turso?: (stmts: StmtCall[]) => Record<string, unknown>[][] | Response; razorpay?: (method: string, url: string, body: any) => unknown } = {}) {
  const tursoCalls: StmtCall[][] = []
  const rzpCalls: { method: string; url: string; body: any }[] = []
  vi.stubGlobal('fetch', vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
    const u = String(url instanceof Request ? url.url : url)
    if (u.includes('securetoken@system.gserviceaccount.com')) return Response.json({ keys: [jwk] })
    if (u.startsWith('https://db.turso.test/')) {
      const body = JSON.parse(String(init?.body)) as { requests: { type: string; stmt?: { sql: string; args: { value?: unknown }[] } }[] }
      const stmts = body.requests.filter((r) => r.type === 'execute').map((r) => ({ sql: r.stmt!.sql, args: r.stmt!.args.map((a: any) => (a.type === 'integer' ? Number(a.value) : a.value ?? null)) }))
      tursoCalls.push(stmts)
      const out = h.turso?.(stmts) ?? stmts.map(() => [])
      return out instanceof Response ? out : hranaResp(out)
    }
    if (u.startsWith('https://api.razorpay.com/')) {
      const body = init?.body ? JSON.parse(String(init.body)) : undefined
      rzpCalls.push({ method: init?.method ?? 'GET', url: u, body })
      return Response.json(h.razorpay?.(init?.method ?? 'GET', u, body) ?? {})
    }
    throw new Error(`unexpected fetch ${u}`)
  }))
  return { tursoCalls, rzpCalls }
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
  it('refuses: wrong project, wrong issuer, expired, garbage, none', async () => {
    network()
    vi.spyOn(console, 'error').mockImplementation(() => {})
    for (const t of [await token({}, { aud: 'other-project' }), await token({}, { iss: 'https://securetoken.google.com/other' }),
      await token({}, { exp: Math.floor(Date.now() / 1000) - 100 }), 'not.a.token', '']) expect((await get('/api/me', t)).status).toBe(401)
  })
  it('a Worker without FIREBASE_PROJECT_ID refuses everyone and logs why', async () => {
    network()
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect((await get('/api/me', await token(), { ...env, FIREBASE_PROJECT_ID: '' })).status).toBe(401)
    expect(log.mock.calls.flat().join(' ')).toContain('FIREBASE_PROJECT_ID is not set')
  })
})

describe('/api/me', () => {
  const db = (owned: string[] = []) => {
    let ends: string | undefined
    return (stmts: StmtCall[]) => stmts.map((s) => {
      if (s.sql.startsWith('INSERT OR IGNORE INTO trials')) { ends = String(s.args[1]); return [] }
      if (s.sql.includes('FROM trials')) return ends ? [{ ends_at: ends }] : []
      if (s.sql.includes('FROM entitlements')) return owned.map((exam) => ({ exam }))
      return []
    })
  }
  it('verified account: starts a 7-day trial on the first call, and returns what it owns', async () => {
    const { tursoCalls } = network({ turso: db(['jam_bt']) })
    const body = await (await get('/api/me', await token())).json() as { exams: string[]; trialEndsAt: number }
    expect(body.exams).toEqual(['jam_bt'])
    expect(body.trialEndsAt).toBeGreaterThan(Date.now() + 6.9 * DAY)
    expect(body.trialEndsAt).toBeLessThan(Date.now() + 7.1 * DAY)
    expect(tursoCalls.flat().some((s) => s.sql.startsWith('INSERT OR IGNORE INTO trials'))).toBe(true)
  })
  it('LIFELONG: a finished trial never takes away an exam that was bought', async () => {
    network({ turso: (stmts) => stmts.map((s) => (s.sql.includes('FROM trials') ? [{ ends_at: new Date(Date.now() - 400 * DAY).toISOString() }] : s.sql.includes('FROM entitlements') ? [{ exam: 'jam_bt' }] : [])) })
    const body = await (await get('/api/me', await token())).json() as { exams: string[]; trialEndsAt: number }
    expect(body.exams).toEqual(['jam_bt'])
    expect(body.trialEndsAt).toBeLessThan(Date.now())
  })
  it('unverified email: no trial is started', async () => {
    const { tursoCalls } = network({ turso: db() })
    expect(await (await get('/api/me', await token({ email_verified: false }))).json()).toEqual({ exams: [], trialEndsAt: 0 })
    expect(tursoCalls.flat().some((s) => s.sql.startsWith('INSERT'))).toBe(false)
  })
  it('a second call does not restart the trial', async () => {
    const { tursoCalls } = network({ turso: (stmts) => stmts.map((s) => (s.sql.includes('FROM trials') ? [{ ends_at: new Date(Date.now() + 2 * DAY).toISOString() }] : [])) })
    const body = await (await get('/api/me', await token())).json() as { trialEndsAt: number }
    expect(body.trialEndsAt).toBeLessThan(Date.now() + 2.1 * DAY)
    expect(tursoCalls.flat().some((s) => s.sql.startsWith('INSERT'))).toBe(false)
  })
})

describe('/api/content (single-round-trip pipeline)', () => {
  const row = { seq: 1, list_doc: JSON.stringify({ id: 'q1', stem: 'Real stem', answer: 0 }), exams: '["jam_bt"]', free: 0, free_mock: 0 }
  const as = (trial: string | undefined, owned: string[] = []) => (stmts: StmtCall[]) =>
    stmts.map((s) => {
      if (s.sql.includes('FROM trials')) return trial ? [{ ends_at: trial }] : []
      if (s.sql.includes('FROM entitlements')) return owned.map((exam) => ({ exam }))
      return [row]
    })
  const future = () => new Date(Date.now() + DAY).toISOString(), past = () => new Date(Date.now() - DAY).toISOString()

  it('fetches trials, entitlements, and questions in ONE pipeline HTTP call', async () => {
    const { tursoCalls } = network({ turso: as(future()) })
    const r = await get('/api/content?subject=phy&chapter=mech&offset=1000', await token())
    expect(tursoCalls).toHaveLength(1)
    expect(tursoCalls[0]).toHaveLength(3)
    expect(await r.json()).toEqual([{ doc: { id: 'q1', stem: 'Real stem', answer: 0 }, seq: 1 }])
  })
  it('expired trial: only owned exams are unlocked; others are locked stubs', async () => {
    network({ turso: as(past(), ['jam_bt']) })
    expect(await (await get('/api/content?id=q1', await token())).json()).toEqual([{ doc: { id: 'q1', stem: 'Real stem', answer: 0 }, seq: 1 }])
    network({ turso: as(past(), ['neet_ug']) })
    const locked = await (await get('/api/content?id=q1', await token())).json() as { doc: { locked?: boolean; answer?: number } }[]
    expect(locked[0].doc.locked).toBe(true)
    expect(locked[0].doc.answer).toBeUndefined()
  })
  it('admin looking at a chapter or paper is treated like anyone else; only ?id= unlocks', async () => {
    network({ turso: as(undefined) })
    const chap = await (await get('/api/content?subject=phy&chapter=mech', await token({ email: 'deepanshuagarwal946@gmail.com' }))).json() as { doc: { locked?: boolean } }[]
    expect(chap[0].doc.locked).toBe(true)
    const single = await (await get('/api/content?id=q1', await token({ email: 'deepanshuagarwal946@gmail.com' }))).json() as { doc: { locked?: boolean } }[]
    expect(single[0].doc.locked).toBeUndefined()
  })
  it('a database error becomes a 500 with a clear log', async () => {
    network({ turso: () => new Response('SQLite syntax error', { status: 400 }) })
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect((await get('/api/content?subject=apt&chapter=reasoning', await token())).status).toBe(500)
    expect(log.mock.calls.flat().join(' ')).toContain('Turso HTTP 400')
  })
  it('refuses free-form queries', async () => {
    network({ turso: as(future()) })
    expect((await get('/api/content?select=*', await token())).status).toBe(400)
  })
})

describe('/api/purchases', () => {
  it('needs a sign-in', async () => {
    network()
    expect((await get('/api/purchases')).status).toBe(401)
  })
  it("returns only this user's paid orders, with packs split into exams", async () => {
    const { tursoCalls } = network({ turso: () => [[{ order_id: 'order_1', payment_id: 'pay_1', exam: 'jam_bt,neet_ug', amount: 14900, created_at: '2026-10-01T10:00:00Z' }]] })
    const r = await get('/api/purchases', await token())
    expect(await r.json()).toEqual({ purchases: [{ orderId: 'order_1', paymentId: 'pay_1', exams: ['jam_bt', 'neet_ug'], amountPaise: 14900, at: Date.parse('2026-10-01T10:00:00Z') }] })
    expect(tursoCalls[0][0].sql).toContain("status = 'paid'")
  })
})

describe('/api/checkout', () => {
  const razorpay = (_m: string, _u: string, body: any) => ({ id: 'order_9', amount: body?.amount, currency: 'INR' })
  it('creates the order at the server price and records it for this user', async () => {
    const { tursoCalls, rzpCalls } = network({ razorpay })
    const r = await post('/api/checkout', { exam: 'jam_bt', amount: 1 }, await token())
    expect(await r.json()).toEqual({ orderId: 'order_9', keyId: 'rzp_test_x', amount: 9900, currency: 'INR' })
    expect(rzpCalls[0].body).toMatchObject({ amount: 9900, currency: 'INR', notes: { uid: 'uid1', exam: 'jam_bt' } })
    expect(tursoCalls[1][0].args).toEqual(['order_9', 'uid1', 'jam_bt', 9900])
  })
  it('prices a pack of 2 at 149 rupees and records it as one order covering both exams', async () => {
    const { tursoCalls } = network({ razorpay })
    const r = await post('/api/checkout', { exams: ['neet_ug', 'jam_bt'] }, await token())
    expect((await r.json()).amount).toBe(14900)
    expect(tursoCalls[1][0].args).toEqual(['order_9', 'uid1', 'jam_bt,neet_ug', 14900])
  })
  it('refuses invalid packs and already-owned exams', async () => {
    let res = network({ razorpay })
    expect((await post('/api/checkout', { exams: ['jam_bt', 'neet_ug', 'empty_exam'] }, await token())).status).toBe(400)
    expect((await post('/api/checkout', { exams: ['jam_bt', 'jam_bt'] }, await token())).status).toBe(400)
    expect((await post('/api/checkout', { exams: [] }, await token())).status).toBe(400)
    expect(res.rzpCalls).toHaveLength(0)
    res = network({ razorpay, turso: (stmts) => stmts.map((s) => (s.sql.includes('FROM entitlements') ? [{ exam: 'jam_bt' }] : [])) })
    expect((await post('/api/checkout', { exams: ['jam_bt', 'neet_ug'] }, await token())).status).toBe(409)
    expect(res.rzpCalls).toHaveLength(0)
  })
  it('does not sell an empty exam', async () => {
    const { rzpCalls } = network({ razorpay })
    expect((await post('/api/checkout', { exam: 'empty_exam' }, await token())).status).toBe(400)
    expect(rzpCalls).toHaveLength(0)
  })
  it('reuses the open order of the last 30 minutes', async () => {
    const { rzpCalls } = network({ razorpay, turso: (stmts) => stmts.map((s) => (s.sql.includes('FROM payments') ? [{ order_id: 'order_open', amount: 49900 }] : [])) })
    const r = await post('/api/checkout', { exam: 'jam_bt' }, await token())
    expect(await r.json()).toEqual({ orderId: 'order_open', keyId: 'rzp_test_x', amount: 49900, currency: 'INR' })
    expect(rzpCalls).toHaveLength(0)
  })
})

describe('/api/verify', () => {
  const sig = (order: string, pay: string) => createHmac('sha256', 'keysecret').update(`${order}|${pay}`).digest('hex')
  const paid = { razorpay_order_id: 'order_9', razorpay_payment_id: 'pay_9', razorpay_signature: sig('order_9', 'pay_9') }
  const razorpay = () => ({ status: 'captured', order_id: 'order_9', amount: 49900, currency: 'INR' })
  const order = (uid: string) => (stmts: StmtCall[]) => stmts.map((s) => (s.sql.includes('FROM payments') ? [{ uid, exam: 'jam_bt', amount: 49900 }] : []))

  it('a genuine, captured payment by the order owner grants the exam', async () => {
    const { tursoCalls } = network({ razorpay, turso: order('uid1') })
    const r = await post('/api/verify', paid, await token())
    expect(r.status).toBe(200)
    const grantStmt = tursoCalls[1].find((s) => s.sql.startsWith('INSERT OR IGNORE INTO entitlements'))!
    expect(grantStmt.args).toEqual(['uid1', 'jam_bt', 'order_9'])
  })
  it("someone else's order, a forged signature, or an unpaid payment grant nothing", async () => {
    network({ razorpay, turso: order('someone-else') })
    expect((await post('/api/verify', paid, await token())).status).toBe(404)
    network({ razorpay, turso: order('uid1') })
    expect((await post('/api/verify', { ...paid, razorpay_signature: sig('order_9', 'pay_OTHER') }, await token())).status).toBe(400)
    const { tursoCalls } = network({ razorpay: () => ({ status: 'failed', order_id: 'order_9', amount: 49900 }), turso: order('uid1') })
    expect((await post('/api/verify', paid, await token())).status).toBe(404)
    expect(tursoCalls.flat().some((s) => s.sql.startsWith('INSERT OR IGNORE INTO entitlements'))).toBe(false)
  })
})
