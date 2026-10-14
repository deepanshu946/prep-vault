import { describe, expect, it } from 'vitest'
import { coverage, lastWeek, mostAsked } from './homeData'
import type { Attempt, ContentIndex } from './types'

const at = (k: string, n: number, t = 0): Attempt[] => Array.from({ length: n }, (_, i) => ({ qid: `${k}${i}`, file: 'f', subject: k.split('/')[0], chapter: k.split('/')[1], subtopic: 's', exams: ['x'], ok: true, at: t, ms: 1, mode: 'practice' }))

describe('mostAsked', () => {
  it('adds up tagged questions over the exam papers and skips unsorted buckets', () => {
    const index = { papers: [
      { exam: 'x', chapter_n: { 'm/a': 3, 'm/b': 1, 'm/x-unsorted': 99 } }, { exam: 'x', chapter_n: { 'm/b': 5 } }, { exam: 'y', chapter_n: { 'm/a': 50 } }, { exam: 'x' },
    ] } as unknown as ContentIndex
    expect(mostAsked(index, 'x')).toEqual({ papers: 2, rows: [{ key: 'm/b', n: 6 }, { key: 'm/a', n: 3 }], max: 6 })
  })
})

describe('coverage', () => {
  it('marks chapters covered at 30 solved (or all of a small chapter), started, or new', () => {
    const c = coverage([{ key: 'm/a', total: 500 }, { key: 'm/b', total: 10 }, { key: 'm/c', total: 400 }, { key: 'm/d', total: 0 }], [...at('m/a', 30), ...at('m/b', 10), ...at('m/c', 2)])
    expect(c.states.map((s) => s.state)).toEqual(['covered', 'covered', 'started']) // m/d has no questions: left out
    expect(c).toMatchObject({ started: 3, covered: 2, pct: 100 })
    expect(coverage([{ key: 'm/a', total: 5 }], []).pct).toBe(0)
  })
})

describe('lastWeek', () => {
  it('gives seven days ending today with the count for each', () => {
    const now = Date.parse('2026-10-14T12:00:00')
    const w = lastWeek([...at('m/a', 3, now), ...at('m/a', 2, now - 86400000 * 2), ...at('m/a', 4, now - 86400000 * 9)], now)
    expect(w).toHaveLength(7)
    expect(w[6]).toMatchObject({ n: 3, today: true })
    expect(w[4].n).toBe(2)
    expect(w.reduce((s, d) => s + d.n, 0)).toBe(5)
  })
})
