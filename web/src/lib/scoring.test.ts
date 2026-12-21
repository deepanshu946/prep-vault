import { describe, expect, it } from 'vitest'
import { evaluate, keyText, responseText, scorePaper } from './scoring'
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
  it('JEE Main: +4 / -1 per question, numerical has no negative', () => {
    const m: Question = { ...mcq, marks: 4, negative: 1 }, n: Question = { ...nat, marks: 4, negative: 0, answer: 34 }
    expect(evaluate(m, 1)).toEqual({ status: 'correct', marks: 4 })
    expect(evaluate(m, 3)).toEqual({ status: 'wrong', marks: -1 })
    expect(evaluate(n, '35')).toEqual({ status: 'wrong', marks: 0 })
  })
  it('JEE Advanced multi-correct: partial +1 per correct option, -2 if any wrong option is chosen', () => {
    const q: Question = { ...msq, marks: 4, negative: 2, partial: true, answer: [0, 1, 3] }
    expect(evaluate(q, [0, 1, 3])).toEqual({ status: 'correct', marks: 4 })
    expect(evaluate(q, [0, 3])).toEqual({ status: 'partial', marks: 2 })
    expect(evaluate(q, [1])).toEqual({ status: 'partial', marks: 1 })
    expect(evaluate(q, [0, 2])).toEqual({ status: 'wrong', marks: -2 })
    expect(evaluate(q, [])).toEqual({ status: 'unattempted', marks: 0 })
    const { total } = scorePaper([q], { s: [0, 3] })
    expect(total).toMatchObject({ score: 2, earned: 2, partial: 1, attempted: 1, correct: 0 })
  })
  it('"attempt any N" section: maximum counts N questions, only the first N answered are evaluated', () => {
    const meta = { source: '', sections: [{ id: 'B', name: 'B', type: 'nat' as const, attempt_limit: 2 }] }
    const mk = (i: number): Question => ({ ...base, id: `n${i}`, type: 'nat', marks: 4, negative: 1, answer: i, section: 'B', meta })
    const qs = [1, 2, 3, 4].map(mk)
    // all four answered correctly: only the first two count
    const all = scorePaper(qs, { n1: '1', n2: '2', n3: '3', n4: '4' })
    expect(all.total).toMatchObject({ score: 8, max: 8, attempted: 2, correct: 2, unattempted: 0, count: 2 })
    // one answered, one wrong: 4 - 1, one of the two allowed left unattempted
    const some = scorePaper(qs, { n1: '1', n3: '9' })
    expect(some.total).toMatchObject({ score: 3, max: 8, attempted: 2, unattempted: 0 })
    expect(scorePaper(qs, { n2: '2' }).total).toMatchObject({ score: 4, max: 8, attempted: 1, unattempted: 1 })
  })
  it('option labels come from the paper (JEE Main prints 1-4)', () => {
    const q: Question = { ...mcq, meta: { source: '', option_labels: '1234' } }
    expect(keyText(q)).toBe('2')
    expect(responseText(q, 0)).toBe('1')
    expect(keyText(mcq)).toBe('B')
  })

  it('GATE XL optional sections: only chosen 2 optional sections count toward total max and score', () => {
    const xlMeta = {
      source: 'GATE XL',
      optional_pick: 2,
      negative_fraction: { mcq: 1 / 3, msq: 0, nat: 0 },
      sections: [
        { id: 'GA', name: 'GA', type: 'mcq' as const, optional: false },
        { id: 'XL-P', name: 'Chem', type: 'mcq' as const, optional: false },
        { id: 'XL-Q', name: 'Biochem', type: 'mcq' as const, optional: true },
        { id: 'XL-R', name: 'Botany', type: 'mcq' as const, optional: true },
        { id: 'XL-S', name: 'Micro', type: 'mcq' as const, optional: true },
      ],
    }
    const mk = (id: string, sec: string, marks: number): Question => ({
      ...base, id, section: sec, type: 'mcq', marks, options: ['a', 'b', 'c', 'd'], answer: 0, meta: xlMeta,
    })
    const qs = [
      mk('ga1', 'GA', 15),
      mk('p1', 'XL-P', 25),
      mk('q1', 'XL-Q', 30),
      mk('r1', 'XL-R', 30),
      mk('s1', 'XL-S', 30),
    ]
    // Answered Q (correct), R (wrong), S (correct), but explicitly chose Q and S
    const res = scorePaper(qs, { ga1: 0, p1: 0, q1: 0, r1: 1, s1: 0 }, xlMeta.negative_fraction, ['XL-Q', 'XL-S'])
    expect(res.total.max).toBe(100)
    expect(res.total.score).toBe(100)
    expect(res.sections['XL-R'].excluded).toBe(true)
    expect(res.sections['XL-Q'].excluded).toBeUndefined()
    // Fallback without explicit chosenSections picks the two most-attempted optional sections
    const auto = scorePaper(qs, { ga1: 0, q1: 0, s1: 0 }, xlMeta.negative_fraction)
    expect(auto.total.max).toBe(100)
    expect(auto.sections['XL-R'].excluded).toBe(true)
  })
})
