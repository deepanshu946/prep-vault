/** Client for the Worker API (worker/index.ts): what the viewer may open, and checkout. Every call carries the Firebase ID token. */
import { NO_ACCESS } from './paywall'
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

/** Never throws: if the API is down the viewer just sees the free preview until the next refresh. */
export async function fetchAccess(token: string | null): Promise<Access> {
  if (!token) return NO_ACCESS
  try { return await call<Access>('/api/me', token) } catch (e) { console.error('Could not load your access', e); return NO_ACCESS }
}
