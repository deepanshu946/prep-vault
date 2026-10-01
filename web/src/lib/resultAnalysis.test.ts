import { describe, expect, it } from 'vitest'
import { byTopic, previousAttempt, sectionTime } from './resultAnalysis'
import type { MockSession, Question } from './types'

const q = (id: string, chapter: string, section: string, marks = 1, dropped = false) => ({ id, subject: 's', chapter, section, marks, dropped }) as unknown as Question
const per = [
  { q: q('1', 'a', 'A'), status: 'correct' as const, marks: 1 }, { q: q('2', 'a', 'A'), status: 'wrong' as const, marks: -0.33 },
  { q: q('3', 'b', 'B', 2), status: 'unattempted' as const, marks: 0 }, { q: q('4', 'b', 'B', 2), status: 'correct' as const, marks: 2 },
  { q: q('5', 'c', 'B', 2, true), status: 'dropped' as const, marks: 0 },
]

describe('byTopic', () => {
  it('counts right, wrong and skipped per chapter, weakest first, ignoring dropped questions', () => {
    const t = byTopic(per)
    expect(t.map((r) => r.chapter)).toEqual(['a', 'b'])
    expect(t[0]).toMatchObject({ right: 1, wrong: 1, skipped: 0, acc: 0.5 })
    expect(t[1]).toMatchObject({ right: 1, wrong: 0, skipped: 1, acc: 1 })
  })
})
describe('sectionTime', () => {
  it('fair time is the section\'s share of the marks', () => {
    const r = sectionTime(per, [{ id: 'A', name: 'A' }, { id: 'B', name: 'B' }], { '1': 60000, '2': 30000, '3': 10000 }, 60)
    expect(r[0]).toMatchObject({ usedMs: 90000 })
    expect(r[0].fairMs).toBeCloseTo((60 * 60000 * 2) / 6) // marks 2 of 6 (dropped question has no marks)
    expect(r[1].fairMs).toBeCloseTo((60 * 60000 * 4) / 6)
  })
})
describe('previousAttempt', () => {
  const m = (id: string, at: number): MockSession => ({ id, file: 'f', exam: 'x', year: 1, title: 't', startedAt: 0, endsAt: 0, answers: {}, marked: [], visited: [], timeMs: {}, cur: 0, submittedAt: at, result: { score: 1, total: 2, earned: 1, negative: 0, correct: 1, wrong: 0, unattempted: 0 } })
  it('the most recent earlier submission of the same paper', () => {
    expect(previousAttempt([m('a', 1), m('b', 5), m('c', 9)], m('c', 9))?.id).toBe('b')
    expect(previousAttempt([m('c', 9)], m('c', 9))).toBeUndefined()
  })
})
