/// <reference types="node" />
import { createHmac } from 'node:crypto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import worker, { PACK_PRICE_INR, captured, contentArgs, hmacOk, packFromBody, utmArgs, type Env } from './index'

const env: Env = {
  ASSETS: { fetch: async () => new Response('{}') }, FIREBASE_PROJECT_ID: 'p', SUPABASE_URL: 'https://sb.test', SUPABASE_SERVICE_ROLE_KEY: 'sb_secret_x',
  RAZORPAY_KEY_ID: 'rzp_test_x', RAZORPAY_KEY_SECRET: 'keysecret', RAZORPAY_WEBHOOK_SECRET: 'whsecret',
}
const sign = (secret: string, msg: string) => createHmac('sha256', secret).update(msg).digest('hex')

/** Fakes Supabase: `payments` lookups return one 99-rupee order; every call is recorded. */
function fakeSupabase() {
  const calls: string[] = []
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    calls.push(`${init?.method ?? 'GET'} ${url.replace('https://sb.test/rest/v1/', '').split('?')[0]}`)
    return Response.json(url.includes('payments?') && !init?.method ? [{ uid: 'u1', exam: 'x', amount: 9900 }] : [])
  }))
  return calls
}
const hook = (body: object, secret = env.RAZORPAY_WEBHOOK_SECRET) => {
  const raw = JSON.stringify(body)
  return new Request('https://site.test/api/razorpay-webhook', { method: 'POST', body: raw, headers: { 'X-Razorpay-Signature': sign(secret, raw) } })
}
const capturedEvent = (amount: number) => ({ event: 'payment.captured', payload: { payment: { entity: { id: 'pay_1', order_id: 'order_1', amount } } } })

afterEach(() => vi.unstubAllGlobals())

describe('hmacOk', () => {
  it('accepts the right signature only', async () => {
    const good = sign('keysecret', 'order_1|pay_1')
    expect(await hmacOk('keysecret', 'order_1|pay_1', good)).toBe(true)
    expect(await hmacOk('keysecret', 'order_1|pay_2', good)).toBe(false)
    expect(await hmacOk('other', 'order_1|pay_1', good)).toBe(false)
    expect(await hmacOk('keysecret', 'order_1|pay_1', 'not-hex')).toBe(false)
  })
})

describe('captured', () => {
  /** Fakes Razorpay's payments API: a payment in `status`; POST .../capture flips it to captured. */
  function fakeRazorpay(status: string, over: object = {}) {
    const calls: string[] = []
    const pay = { id: 'pay_1', order_id: 'order_1', amount: 49900, currency: 'INR', status, ...over }
    vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
      calls.push(`${init?.method ?? 'GET'} ${url.replace('https://api.razorpay.com/v1/payments/', '')}`)
      if (init?.method === 'POST') pay.status = 'captured'
      return Response.json(pay)
    }))
    return calls
  }
  it('already captured: true, nothing to capture', async () => {
    const calls = fakeRazorpay('captured')
    expect(await captured(env, 'pay_1', 'order_1', 49900)).toBe(true)
    expect(calls).toEqual(['GET pay_1'])
  })
  it('only authorized: we capture it ourselves', async () => {
    const calls = fakeRazorpay('authorized')
    expect(await captured(env, 'pay_1', 'order_1', 49900)).toBe(true)
    expect(calls).toEqual(['GET pay_1', 'POST pay_1/capture'])
  })
  it('wrong order or wrong amount: false and nothing captured', async () => {
    let calls = fakeRazorpay('authorized', { order_id: 'order_other' })
    expect(await captured(env, 'pay_1', 'order_1', 49900)).toBe(false)
    expect(calls).toEqual(['GET pay_1'])
    calls = fakeRazorpay('authorized', { amount: 100 })
    expect(await captured(env, 'pay_1', 'order_1', 49900)).toBe(false)
    expect(calls).toEqual(['GET pay_1'])
  })
  it('failed payment: false', async () => {
    fakeRazorpay('failed')
    expect(await captured(env, 'pay_1', 'order_1', 49900)).toBe(false)
  })
})

describe('contentArgs', () => {
  const f = (q: string) => contentArgs(new URLSearchParams(q))
  it('allows exactly the four request shapes', () => {
    expect(f('file=pyq/x/2020.json')).toEqual({ p_file: 'pyq/x/2020.json' })
    expect(f('subject=phy&chapter=mech')).toEqual({ p_subject: 'phy', p_chapter: 'mech' })
    expect(f('id=q1')).toEqual({ p_id: 'q1' })
    expect(f('ids=q1,q2,q1')).toEqual({ p_ids: ['q1', 'q2'] }) // a list of ids (one Test series test), duplicates dropped
  })
  it('a chapter page can be narrowed: cursor, size, subtopics, exams, kind, slim; bad values are dropped', () => {
    expect(f('subject=phy&chapter=mech&after=120&limit=50&sub=a,b&exams=jee_main&kind=bank&slim=1'))
      .toEqual({ p_subject: 'phy', p_chapter: 'mech', p_after: 120, p_limit: 50, p_subtopics: ['a', 'b'], p_exams: ['jee_main'], p_kind: 'bank', p_slim: true })
    expect(f('subject=phy&chapter=mech&after=-1&limit=x&kind=other&slim=0&sub=')).toEqual({ p_subject: 'phy', p_chapter: 'mech' })
    expect(f('file=a.json&after=5&limit=5')).toEqual({ p_file: 'a.json' }) // the narrowing belongs to chapters only
    expect(f('subject=phy&chapter=mech&sub=' + Array.from({ length: 51 }, (_, i) => `s${i}`).join(','))).toEqual({ p_subject: 'phy', p_chapter: 'mech' })
  })
  it('limits an id list', () => {
    expect(f('ids=')).toBeNull()
    expect(f('ids=' + Array.from({ length: 200 }, (_, i) => `q${i}`).join(','))?.p_ids).toHaveLength(200)
    expect(f('ids=' + Array.from({ length: 201 }, (_, i) => `q${i}`).join(','))).toBeNull()
    expect(f('ids=ok,' + 'a'.repeat(201))).toBeNull()
  })
  it('refuses anything else, and ignores extra parameters', () => {
    expect(f('')).toBeNull()
    expect(f('subject=phy')).toBeNull()
    expect(f('select=*&limit=5')).toBeNull()
    expect(f('file=' + 'a'.repeat(201))).toBeNull()
    expect(f('id=x&live=eq.false&p_file=y')).toEqual({ p_id: 'x' }) // extra params are simply dropped
    expect(f('id=x%26select%3D*')).toEqual({ p_id: 'x&select=*' }) // whatever the value contains stays a value (it is sent as a JSON argument)
  })
})

describe('packs', () => {
  it('only packs of 1, 2 and 4 exams are sold, at 99 / 149 / 199 rupees', () => {
    expect(PACK_PRICE_INR).toEqual({ 1: 99, 2: 149, 4: 199 })
    expect(PACK_PRICE_INR[3]).toBeUndefined()
  })
  it('packFromBody: old single exam, de-duplicated and sorted, junk dropped', () => {
    expect(packFromBody({ exam: 'jee_main' })).toEqual(['jee_main'])
    expect(packFromBody({ exams: ['neet_ug', 'jee_main', 'neet_ug'] })).toEqual(['jee_main', 'neet_ug'])
    expect(packFromBody({ exams: ['ok', 5, 'a,b', 'X y', ''] })).toEqual(['ok'])
    expect(packFromBody({})).toEqual([])
  })
})

describe('api', () => {
  it('content needs a sign-in too', async () => {
    expect((await worker.fetch(new Request('https://site.test/api/content?id=q1'), env)).status).toBe(401)
  })
  it('public-content: no sign-in, guest rights, chapter lists only, cached at the edge', async () => {
    const bodies: any[] = []
    vi.stubGlobal('fetch', vi.fn(async (_u: string, init?: RequestInit) => { bodies.push(JSON.parse(String(init?.body))); return Response.json([{ doc: { id: 'q1' }, seq: 7 }]) }))
    const store = new Map<string, Response>()
    vi.stubGlobal('caches', { default: { match: async (k: Request) => store.get(k.url)?.clone(), put: async (k: Request, r: Response) => { store.set(k.url, r) } } })
    const waits: Promise<unknown>[] = []
    const ctx = { waitUntil: (p: Promise<unknown>) => { waits.push(p) } }
    const get = (q: string) => worker.fetch(new Request(`https://site.test/api/public-content?${q}`), env, ctx)

    const a = await get('subject=phy&chapter=mech&limit=50&slim=1')
    expect(a.status).toBe(200)
    expect(a.headers.get('Cache-Control')).toBe('public, max-age=300')
    expect(await a.json()).toEqual([{ doc: { id: 'q1' }, seq: 7 }])
    expect(bodies).toEqual([{ owned: [], everything: false, p_offset: 0, p_subject: 'phy', p_chapter: 'mech', p_limit: 50, p_slim: true }])
    await Promise.all(waits)
    const b = await get('slim=1&limit=50&chapter=mech&subject=phy') // same page, other parameter order: served from the edge, no second database call
    expect(await b.json()).toEqual([{ doc: { id: 'q1' }, seq: 7 }])
    expect(bodies).toHaveLength(1)
    expect((await get('id=q1')).status).toBe(400) // single questions and papers are not served here
    expect((await get('file=pyq/x/2020.json')).status).toBe(400)
  })
  it('needs a sign-in', async () => {
    expect((await worker.fetch(new Request('https://site.test/api/me'), env)).status).toBe(401)
    expect((await worker.fetch(new Request('https://site.test/api/checkout', { method: 'POST', body: '{}' }), env)).status).toBe(401)
  })
  it('webhook: bad signature is refused and writes nothing', async () => {
    const calls = fakeSupabase()
    expect((await worker.fetch(hook(capturedEvent(9900), 'wrong'), env)).status).toBe(401)
    expect(calls).toEqual([])
  })
  it('webhook: captured payment for the right amount grants the exam', async () => {
    const calls = fakeSupabase()
    expect((await worker.fetch(hook(capturedEvent(9900)), env)).status).toBe(200)
    expect(calls).toEqual(['GET payments', 'PATCH payments', 'POST entitlements'])
  })
  it('webhook: a paid 2-exam pack grants both exams in one write', async () => {
    const writes: { url: string; body: unknown }[] = []
    vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method === 'POST') writes.push({ url, body: JSON.parse(String(init.body)) })
      return Response.json(url.includes('payments?') && !init?.method ? [{ uid: 'u1', exam: 'jee_main,neet_ug', amount: 14900 }] : [])
    }))
    expect((await worker.fetch(hook(capturedEvent(14900)), env)).status).toBe(200)
    expect(writes[0].body).toEqual([{ uid: 'u1', exam: 'jee_main', order_id: 'order_1' }, { uid: 'u1', exam: 'neet_ug', order_id: 'order_1' }])
  })
  it('webhook: wrong amount grants nothing', async () => {
    const calls = fakeSupabase()
    expect((await worker.fetch(hook(capturedEvent(100)), env)).status).toBe(200)
    expect(calls).toEqual(['GET payments'])
  })
  it('webhook: other events are ignored', async () => {
    const calls = fakeSupabase()
    expect((await worker.fetch(hook({ event: 'payment.failed', payload: {} }), env)).status).toBe(200)
    expect(calls).toEqual([])
  })
  it('utmArgs: sanitizes tags and rejects missing/unsafe sources', () => {
    expect(utmArgs({ source: 'telegram', medium: 'social', campaign: 'dec26', content: 'd01a', path: '/exams/jee_main?x=1' }))
      .toEqual({ p_source: 'telegram', p_medium: 'social', p_campaign: 'dec26', p_content: 'd01a', p_path: '/exams/jee_main' })
    expect(utmArgs({ source: '' })).toBeNull()
    expect(utmArgs({ source: 'bad space!' })).toBeNull()
    expect(utmArgs({ source: 'youtube', path: 'not-a-path' })).toEqual({ p_source: 'youtube', p_medium: '', p_campaign: '', p_content: '', p_path: '/' })
  })
  it('utm: public aggregate counter works without sign-in; utm-stats requires admin', async () => {
    const calls = fakeSupabase()
    const bad = await worker.fetch(new Request('https://site.test/api/utm', { method: 'POST', body: '{}' }), env)
    expect(bad.status).toBe(400)
    const ok = await worker.fetch(new Request('https://site.test/api/utm', {
      method: 'POST',
      body: JSON.stringify({ source: 'pinterest', medium: 'social', campaign: 'dec26', content: 'pin1', path: '/learn/jee_main' }),
    }), env)
    expect(ok.status).toBe(200)
    expect(calls).toEqual(['POST rpc/record_utm_hit'])
    expect((await worker.fetch(new Request('https://site.test/api/utm-stats'), env)).status).toBe(401)
  })
})
