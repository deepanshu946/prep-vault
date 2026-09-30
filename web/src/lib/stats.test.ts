import { describe, expect, it } from 'vitest'
import { examBreakdown } from './stats'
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
})
