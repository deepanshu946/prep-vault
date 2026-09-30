/// <reference types="node" />
import { createHmac } from 'node:crypto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import worker, { hmacOk, type Env } from './index'

const env: Env = {
  ASSETS: { fetch: async () => new Response('{}') }, FIREBASE_PROJECT_ID: 'p', SUPABASE_URL: 'https://sb.test', SUPABASE_SERVICE_ROLE_KEY: 'sb_secret_x',
  RAZORPAY_KEY_ID: 'rzp_test_x', RAZORPAY_KEY_SECRET: 'keysecret', RAZORPAY_WEBHOOK_SECRET: 'whsecret',
}
const sign = (secret: string, msg: string) => createHmac('sha256', secret).update(msg).digest('hex')

/** Fakes Supabase: `payments` lookups return one 499-rupee order; every call is recorded. */
function fakeSupabase() {
  const calls: string[] = []
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    calls.push(`${init?.method ?? 'GET'} ${url.replace('https://sb.test/rest/v1/', '').split('?')[0]}`)
    return Response.json(url.includes('payments?') && !init?.method ? [{ uid: 'u1', exam: 'x', amount: 49900 }] : [])
  }))
  return calls
}
const hook = (body: object, secret = env.RAZORPAY_WEBHOOK_SECRET) => {
  const raw = JSON.stringify(body)
  return new Request('https://site.test/api/razorpay-webhook', { method: 'POST', body: raw, headers: { 'X-Razorpay-Signature': sign(secret, raw) } })
}
const captured = (amount: number) => ({ event: 'payment.captured', payload: { payment: { entity: { id: 'pay_1', order_id: 'order_1', amount } } } })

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

describe('api', () => {
  it('needs a sign-in', async () => {
    expect((await worker.fetch(new Request('https://site.test/api/me'), env)).status).toBe(401)
    expect((await worker.fetch(new Request('https://site.test/api/checkout', { method: 'POST', body: '{}' }), env)).status).toBe(401)
  })
  it('webhook: bad signature is refused and writes nothing', async () => {
    const calls = fakeSupabase()
    expect((await worker.fetch(hook(captured(49900), 'wrong'), env)).status).toBe(401)
    expect(calls).toEqual([])
  })
  it('webhook: captured payment for the right amount grants the exam', async () => {
    const calls = fakeSupabase()
    expect((await worker.fetch(hook(captured(49900)), env)).status).toBe(200)
    expect(calls).toEqual(['GET payments', 'PATCH payments', 'POST entitlements'])
  })
  it('webhook: wrong amount grants nothing', async () => {
    const calls = fakeSupabase()
    expect((await worker.fetch(hook(captured(100)), env)).status).toBe(200)
    expect(calls).toEqual(['GET payments'])
  })
  it('webhook: other events are ignored', async () => {
    const calls = fakeSupabase()
    expect((await worker.fetch(hook({ event: 'payment.failed', payload: {} }), env)).status).toBe(200)
    expect(calls).toEqual([])
  })
})
