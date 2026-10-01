/** Last-known user data kept in this browser, so a returning visitor sees their pages at once while the real data is fetched
 * (Firestore reads of every attempt, mock and note, plus the server's access answer, used to hold the whole app on a spinner).
 * The snapshot is only a first paint: the server copy replaces it as soon as it arrives, and what the user did in between is merged in. */
import { foldStats } from './stats'
import type { Access, Attempt, UserData } from './types'

const KEY = 'qb-snap:'
/** Characters. A very long history simply skips the snapshot (and loads as before) rather than filling the browser's storage. */
const MAX = 1_500_000

export interface Snap { v: 1; at: number; data: UserData; access: Access | null }

export function readSnap(uid: string): Snap | null {
  try {
    const raw = localStorage.getItem(KEY + uid)
    const s = raw ? JSON.parse(raw) : null
    return s?.v === 1 && s.data && Array.isArray(s.data.attempts) ? (s as Snap) : null
  } catch { return null }
}

export function writeSnap(uid: string, data: UserData, access: Access | null) {
  try {
    const s = JSON.stringify({ v: 1, at: Date.now(), data, access } satisfies Snap)
    if (s.length > MAX) localStorage.removeItem(KEY + uid)
    else localStorage.setItem(KEY + uid, s)
  } catch { /* storage full or blocked: the app just loads the slow way */ }
}

/** Signing out (or a different account signing in) must not leave anyone's progress behind. */
export function clearSnaps(except?: string) {
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith(KEY) && k !== KEY + except) localStorage.removeItem(k)
  } catch { /* nothing to clear */ }
}

const akey = (a: Attempt) => `${a.qid}|${a.at}`

/** The server's data is the truth. Attempts answered while the snapshot was on screen are added if the server has not seen them yet
 * (writes are batched), and anything else the user edited in that window (bookmarks, notes, mocks, profile) is kept from the screen copy. */
export function reconcile(fresh: UserData, onScreen: UserData, added: Attempt[], otherEdited: boolean): UserData {
  const have = new Set(fresh.attempts.map(akey))
  const missing = added.filter((a) => !have.has(akey(a)))
  const base = otherEdited ? { ...fresh, profile: onScreen.profile, bookmarks: onScreen.bookmarks, notes: onScreen.notes, mocks: onScreen.mocks } : fresh
  if (!missing.length) return base
  return { ...base, attempts: [...fresh.attempts, ...missing].sort((x, y) => x.at - y.at), stats: foldStats(base.stats, missing) }
}
