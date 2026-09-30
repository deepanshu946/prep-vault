/** Client for the Worker API (worker/index.ts): what the viewer may open, and checkout. Every call carries the Firebase ID token. */
import type { Access } from './types'

export async function call<T>(path: string, token: string | null, body?: unknown): Promise<T> {
  const r = await fetch(path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!r.ok) throw new Error((await r.json().catch(() => null))?.error ?? `Request failed (${r.status})`)
  return r.json()
}

/** Never throws. null = could not find out (API down, no token): callers decide what that means, because treating it as
 * "owns nothing" would lock a paying customer out of what they bought. */
export async function fetchAccess(token: string | null): Promise<Access | null> {
  if (!token) return null
  try { return await call<Access>('/api/me', token) } catch (e) { console.error('Could not load your access', e); return null }
}

export interface Purchase { orderId: string; paymentId: string | null; exams: string[]; amountPaise: number; at: number }
/** The signed-in user's paid orders (newest first). Throws with a readable message when the server can't be reached. */
export async function fetchPurchases(token: string | null): Promise<Purchase[]> {
  if (!token) throw new Error('Sign in to see your purchases.')
  return (await call<{ purchases: Purchase[] }>('/api/purchases', token)).purchases
}
