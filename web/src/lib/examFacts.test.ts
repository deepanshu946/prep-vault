import { describe, expect, it } from 'vitest'
import { examFacts, weightage } from './examFacts'
import type { ContentIndex, PaperEntry } from './types'

const paper = (year: number, chapter_n: Record<string, number>) => ({ exam: 'x', year, file: `pyq/x/${year}.json`, chapter_n }) as PaperEntry
const index = {
  papers: [paper(2020, { 'p/a': 6, 'p/b': 2, 'p/x-unsorted': 9 }), paper(2021, { 'p/a': 4 }), paper(2022, { 'p/b': 4, 'p/a': 0 })],
  counts: { x: { 'p/a': { n: 10, sub: {} }, 'p/b': { n: 6, sub: {} } } },
  counts_by: { pyq: { x: { 'p/a': { n: 10, sub: {} }, 'p/b': { n: 6, sub: {} } } }, bank: {} },
} as unknown as ContentIndex

describe('examFacts / weightage', () => {
  it('counts papers, questions, years and the free share', () => {
    const f = examFacts(index, 'x')
    expect([f.papers, f.questions, f.chapters, f.yearFrom, f.yearTo, f.pyq, f.bank]).toEqual([3, 16, 2, 2020, 2022, 16, 0])
    expect(f.freeMocks).toBe(2)
    expect(f.freeQuestions).toBe(4) // 2 chapters x 2 free each
  })
  it('ranks chapters by questions asked, skips unsorted buckets, percentages sum to 100', () => {
    const w = weightage(index, 'x')
    expect(w.map((r) => [r.key, r.n])).toEqual([['p/a', 10], ['p/b', 6]])
    expect(w[0].byYear).toEqual({ 2020: 6, 2021: 4, 2022: 0 })
    expect(w.reduce((s, r) => s + r.pct, 0)).toBeCloseTo(100)
  })
})
