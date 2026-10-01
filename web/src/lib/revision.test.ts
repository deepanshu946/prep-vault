import { describe, expect, it } from 'vitest'
import { GAPS_DAYS, dueByChapter, revisionQueue } from './revision'
import type { Attempt, Bookmark } from './types'

const DAY = 86400000, T0 = Date.UTC(2026, 0, 1)
const at = (qid: string, ok: boolean, t: number, chapter = 'c1'): Attempt => ({ qid, file: 'f', subject: 's', chapter, subtopic: 't', exams: ['x'], ok, at: t, ms: 1, mode: 'practice' })

describe('revisionQueue', () => {
  it('a wrong answer is due 1 day later; right answers climb 3, 7, 21 days and the 4th clears it', () => {
    let q = revisionQueue([at('a', false, T0)], [])
    expect(q).toHaveLength(1)
    expect(q[0].dueAt).toBe(T0 + 1 * DAY)
    q = revisionQueue([at('a', false, T0), at('a', true, T0 + DAY)], [])
    expect(q[0].dueAt).toBe(T0 + DAY + GAPS_DAYS[1] * DAY)
    q = revisionQueue([at('a', false, T0), at('a', true, T0 + DAY), at('a', true, T0 + 5 * DAY)], [])
    expect(q[0].dueAt).toBe(T0 + 5 * DAY + 7 * DAY)
    q = revisionQueue([at('a', false, T0), at('a', true, T0 + DAY), at('a', true, T0 + 4 * DAY), at('a', true, T0 + 11 * DAY), at('a', true, T0 + 32 * DAY)], [])
    expect(q).toHaveLength(0) // 4 correct in a row after the miss: cleared
  })
  it('a new wrong answer starts the ladder over', () => {
    const q = revisionQueue([at('a', false, T0), at('a', true, T0 + DAY), at('a', false, T0 + 2 * DAY)], [])
    expect(q[0].stage).toBe(0)
    expect(q[0].dueAt).toBe(T0 + 3 * DAY)
  })
  it('questions only ever answered correctly are not queued; a bookmark queues them', () => {
    expect(revisionQueue([at('a', true, T0)], [])).toHaveLength(0)
    const bm: Bookmark = { qid: 'b', file: 'f', subject: 's', chapter: 'c2', label: 'l', tag: 't', at: T0 }
    const q = revisionQueue([], [bm])
    expect(q).toHaveLength(1)
    expect(q[0].dueAt).toBe(T0 + DAY)
  })
  it('groups what is due now by chapter, most first', () => {
    const q = revisionQueue([at('a', false, T0), at('b', false, T0), at('c', false, T0, 'c2'), at('d', false, T0 + 10 * DAY)], [])
    expect(dueByChapter(q, T0 + 2 * DAY)).toEqual([{ subject: 's', chapter: 'c1', n: 2 }, { subject: 's', chapter: 'c2', n: 1 }])
  })
})
