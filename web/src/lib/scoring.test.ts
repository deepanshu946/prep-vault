import { describe, expect, it } from 'vitest'
import { evaluate, scorePaper } from './scoring'
import type { Question } from './types'

const base = { subject: 'bio', chapter: 'c', subtopic: 's', stem: '' }
const mcq: Question = { ...base, id: 'm', type: 'mcq', marks: 2, options: ['a', 'b', 'c', 'd'], answer: 1, section: 'A' }
const msq: Question = { ...base, id: 's', type: 'msq', marks: 2, options: ['a', 'b', 'c', 'd'], answer: [0, 3], section: 'B' }
const nat: Question = { ...base, id: 'n', type: 'nat', marks: 1, answer: { min: 55, max: 56 }, section: 'C' }
const neg = { mcq: 1 / 3, msq: 0, nat: 0 }

describe('scoring', () => {
  it('MCQ: +marks, negative fraction when wrong, 0 when blank', () => {
    expect(evaluate(mcq, 1, neg)).toEqual({ status: 'correct', marks: 2 })
    expect(evaluate(mcq, 0, neg).marks).toBeCloseTo(-2 / 3)
    expect(evaluate(mcq, null, neg)).toEqual({ status: 'unattempted', marks: 0 })
  })
  it('MSQ: all-or-nothing, no negative', () => {
    expect(evaluate(msq, [3, 0], neg)).toEqual({ status: 'correct', marks: 2 })
    expect(evaluate(msq, [0], neg)).toEqual({ status: 'wrong', marks: 0 })
    expect(evaluate(msq, [0, 1, 3], neg)).toEqual({ status: 'wrong', marks: 0 })
  })
  it('NAT: inclusive range and exact number', () => {
    expect(evaluate(nat, '55', neg).status).toBe('correct')
    expect(evaluate(nat, '56.00', neg).status).toBe('correct')
    expect(evaluate(nat, '56.01', neg)).toEqual({ status: 'wrong', marks: 0 })
    expect(evaluate({ ...nat, answer: 0.1 }, '0.1', neg).status).toBe('correct')
    expect(evaluate(nat, '  ', neg).status).toBe('unattempted')
  })
  it('accepts alt_answers', () => {
    const q = { ...mcq, alt_answers: [2] }
    expect(evaluate(q, 2, neg).status).toBe('correct')
    expect(evaluate({ ...nat, answer: 3, alt_answers: [{ min: 7, max: 8 }] }, '7.5', neg).status).toBe('correct')
  })
  it('dropped questions are not scored', () => {
    const d = { ...mcq, id: 'd', dropped: true, answer: null }
    expect(evaluate(d, 0, neg)).toEqual({ status: 'dropped', marks: 0 })
    const { total, sections } = scorePaper([mcq, msq, nat, d], { m: 0, s: [0, 3], n: '55.5', d: 0 }, neg)
    expect(total.score).toBeCloseTo(2 - 2 / 3 + 1)
    expect(total.max).toBe(5)
    expect(total.dropped).toBe(1)
    expect(sections.A.negative).toBeCloseTo(-2 / 3)
  })
})
