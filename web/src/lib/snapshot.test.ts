import { beforeEach, describe, expect, it } from 'vitest'
import { clearSnaps, readSnap, reconcile, writeSnap } from './snapshot'
import type { Attempt, UserData } from './types'

const att = (qid: string, at: number, ok = true): Attempt => ({ qid, file: 'bank/x.json', subject: 'phy', chapter: 'c', subtopic: 's', exams: ['jee_main'], ok, at, ms: 1000, mode: 'practice' })
const data = (over: Partial<UserData> = {}): UserData => ({
  profile: { name: 'A', targets: ['jee_main'] }, stats: { sub: {}, days: [] }, attempts: [], bookmarks: [], mocks: [], notes: [], ...over })

class Mem { m = new Map<string, string>(); get length() { return this.m.size }
  getItem(k: string) { return this.m.get(k) ?? null } setItem(k: string, v: string) { this.m.set(k, v) } removeItem(k: string) { this.m.delete(k) }
  key(i: number) { return [...this.m.keys()][i] ?? null } clear() { this.m.clear() } }
const store = () => { const s = new Mem(); (globalThis as any).localStorage = new Proxy(s, { ownKeys: () => [...s.m.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) }); return s }

describe('reconcile (saved copy on screen -> real data arrives)', () => {
  it('the server copy wins when the user did nothing meanwhile', () => {
    const fresh = data({ attempts: [att('a', 1), att('b', 2)], bookmarks: [] })
    const shown = data({ attempts: [att('a', 1)], bookmarks: [{ qid: 'old' } as any] })
    expect(reconcile(fresh, shown, [], false)).toEqual(fresh)
  })
  it('keeps an answer given meanwhile that the server has not seen yet, and counts it in the stats', () => {
    const fresh = data({ attempts: [att('a', 1)] })
    const r = reconcile(fresh, fresh, [att('z', 9, false)], false)
    expect(r.attempts.map((a) => a.qid)).toEqual(['a', 'z'])
    expect(r.stats.sub['phy/c/s']).toMatchObject({ n: 1, correct: 0 })
  })
  it('does not double-count an answer the server already has', () => {
    const fresh = data({ attempts: [att('a', 1), att('z', 9)] })
    const r = reconcile(fresh, fresh, [att('z', 9)], false)
    expect(r.attempts).toHaveLength(2)
    expect(r.stats).toEqual(fresh.stats)
  })
  it('keeps what the user edited meanwhile (bookmarks, notes, mocks, profile) but still takes the server attempts', () => {
    const fresh = data({ attempts: [att('a', 1)], profile: { name: 'old', targets: [] } })
    const shown = data({ attempts: [], profile: { name: 'New', targets: ['jee_adv'] }, bookmarks: [{ qid: 'q1' } as any] })
    const r = reconcile(fresh, shown, [], true)
    expect(r.profile.name).toBe('New')
    expect(r.bookmarks).toHaveLength(1)
    expect(r.attempts).toHaveLength(1)
  })
})

describe('snapshot storage', () => {
  let mem: Mem
  beforeEach(() => { mem = store() })
  it('round-trips a user, and rejects a different shape', () => {
    writeSnap('u1', data({ attempts: [att('a', 1)] }), { exams: ['jee_main'], trialEndsAt: 5 })
    expect(readSnap('u1')?.data.attempts).toHaveLength(1)
    expect(readSnap('u1')?.access).toEqual({ exams: ['jee_main'], trialEndsAt: 5 })
    expect(readSnap('u2')).toBeNull()
    mem.setItem('qb-snap:bad', '{"v":2}')
    expect(readSnap('bad')).toBeNull()
  })
  it('a history too large to store drops the snapshot instead of filling the browser', () => {
    writeSnap('u1', data(), null)
    writeSnap('u1', data({ attempts: Array.from({ length: 12000 }, (_, i) => att('q' + i, i)) }), null)
    expect(readSnap('u1')).toBeNull()
  })
  it('sign-out clears everyone, an account switch keeps only the new user', () => {
    writeSnap('u1', data(), null); writeSnap('u2', data(), null)
    clearSnaps('u2')
    expect(readSnap('u1')).toBeNull()
    expect(readSnap('u2')).not.toBeNull()
    clearSnaps()
    expect(readSnap('u2')).toBeNull()
  })
})
