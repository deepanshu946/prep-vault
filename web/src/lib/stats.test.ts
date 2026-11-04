import { describe, expect, it } from 'vitest'
import { examBreakdown, fmtMinutes, studyPatterns, timeBySubject } from './stats'
import type { Attempt, MockSession } from './types'

const at = (qid: string, exams: string[], ok: boolean, t: number, ms = 1000): Attempt => ({ qid, file: 'f', subject: 's', chapter: 'c', subtopic: 't', exams, ok, at: t, ms, mode: 'practice' })

describe('examBreakdown', () => {
  it('splits attempts per exam; a question tagged to two exams counts in both', () => {
    const rows = examBreakdown([at('q1', ['a'], true, 1), at('q1', ['a'], false, 2), at('q2', ['a', 'b'], true, 3)], [])
    const a = rows.find((r) => r.exam === 'a')!, b = rows.find((r) => r.exam === 'b')!
    expect(a.solved).toBe(2)            // q1 twice counts once
    expect(a.accuracy).toBeCloseTo(66.67, 1)
    expect(a.ms).toBe(3000)
    expect(b.solved).toBe(1)
    expect(rows[0].exam).toBe('a')      // most recently active first (q2 touched both at t=3; stable order)
  })
  it('averages submitted mock scores as a percentage of the maximum', () => {
    const m = (score: number): MockSession => ({ id: String(score), file: 'f', exam: 'a', year: 1, title: 't', startedAt: 0, endsAt: 0, answers: {}, marked: [], visited: [], timeMs: {}, cur: 0, submittedAt: 1, result: { score, total: 100, earned: 0, negative: 0, correct: 0, wrong: 0, unattempted: 0 } })
    expect(examBreakdown([at('q1', ['a'], true, 1)], [m(40), m(60)])[0].mockPct).toBe(50)
  })
  it('keeps Test series tests out of the past-paper mock numbers and counts them in their own columns', () => {
    const m = (score: number, file: string): MockSession => ({ id: file + score, file, exam: 'a', year: 1, title: 't', startedAt: 0, endsAt: 0, answers: {}, marked: [], visited: [], timeMs: {}, cur: 0, submittedAt: 1, result: { score, total: 100, earned: 0, negative: 0, correct: 0, wrong: 0, unattempted: 0 } })
    const row = examBreakdown([at('q1', ['a'], true, 1)], [m(40, 'pyq/a/2020.json'), m(90, 'custom/a/full-1'), m(70, 'custom/a/topic-x-1')])[0]
    expect(row.mocks).toBe(1); expect(row.mockPct).toBe(40)
    expect(row.tests).toBe(2); expect(row.testPct).toBe(80)
  })
})

describe('mock average and minutes', () => {
  it('counts a negative mock score as 0%, like the test series', () => {
    const m = (score: number): MockSession => ({ id: String(score), file: 'pyq/a/1.json', exam: 'a', year: 1, title: 't', startedAt: 0, endsAt: 0, answers: {}, marked: [], visited: [], timeMs: {}, cur: 0, submittedAt: 1, result: { score, total: 100, earned: 0, negative: 0, correct: 0, wrong: 0, unattempted: 0 } })
    expect(examBreakdown([at('q1', ['a'], true, 1)], [m(-20), m(60)])[0].mockPct).toBe(30)
  })
  it('writes minutes as hours only when they are whole hours', () => {
    expect([180, 150, 45, 100].map(fmtMinutes)).toEqual(['3 h', '2h 30m', '45 min', '1h 40m'])
  })
})

describe('study patterns', () => {
  it('buckets attempts by local hour and weekday', () => {
    const d = new Date(2026, 0, 4, 21, 30).getTime() // a Sunday, 21:30 local
    const { hours, weekdays } = studyPatterns([at('q1', ['a'], true, d, 2000), at('q2', ['a'], false, d, 1000)])
    expect(hours[21]).toEqual({ n: 2, ok: 1, ms: 3000 })
    expect(weekdays[0].n).toBe(2)
    expect(hours[9].n).toBe(0)
  })
  it('ranks subjects by time', () => {
    const x = { ...at('q1', ['a'], true, 1, 5000), subject: 'phy' }, y = { ...at('q2', ['a'], false, 2, 9000), subject: 'chem' }
    expect(timeBySubject([x, y]).map((r) => r.subject)).toEqual(['chem', 'phy'])
  })
})
