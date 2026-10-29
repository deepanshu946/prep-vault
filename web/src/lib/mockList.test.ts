import { describe, expect, it } from 'vitest'
import { filterPapers, paperState } from './mockList'
import type { MockSession, PaperEntry } from './types'

const paper = (file: string, year: number, date?: string, label?: string) => ({ file, year, date, label, exam: 'x', name: 'x' }) as PaperEntry
const papers = [paper('a', 2019), paper('b', 2021), paper('c', 2021, '2021-06-01', '1 Jun · Shift 2'), paper('d', 2023)]
const mock = (file: string, score?: number): MockSession => ({ id: file + score, file, exam: 'x', year: 1, title: 't', startedAt: 0, endsAt: 0, answers: {}, marked: [], visited: [], timeMs: {}, cur: 0, ...(score == null ? {} : { submittedAt: 1, result: { score, total: 100, earned: 0, negative: 0, correct: 0, wrong: 0, unattempted: 0 } }) })
const mocks = [mock('a', 60), mock('a', 40), mock('b'), mock('d', 20)]
const all = { q: '', status: '' as const, year: '', sort: 'newest' as const }

describe('paperState', () => {
  it('in progress beats attempted beats new; best score is the highest attempt', () => {
    expect(paperState(mocks, 'a')).toEqual({ status: 'done', best: 60, attempts: 2 })
    expect(paperState(mocks, 'b').status).toBe('progress')
    expect(paperState(mocks, 'c')).toEqual({ status: 'new', best: null, attempts: 0 })
  })
})
describe('filterPapers', () => {
  const ids = (l: PaperEntry[]) => l.map((p) => p.file).join('')
  it('sorts newest / oldest / by best score', () => {
    expect(ids(filterPapers(papers, all, mocks, () => false))).toBe('dcba')
    expect(ids(filterPapers(papers, { ...all, sort: 'oldest' }, mocks, () => false))).toBe('abcd')
    expect(ids(filterPapers(papers, { ...all, sort: 'score' }, mocks, () => false))).toBe('adcb') // 60, 20, then untried newest first
  })
  it('filters by status, year, search text and lock', () => {
    expect(ids(filterPapers(papers, { ...all, status: 'new' }, mocks, () => false))).toBe('c')
    expect(ids(filterPapers(papers, { ...all, year: '2021' }, mocks, () => false))).toBe('cb')
    expect(ids(filterPapers(papers, { ...all, q: 'shift 2' }, mocks, () => false))).toBe('c')
    expect(ids(filterPapers(papers, { ...all, status: 'locked' }, mocks, (p) => p.file === 'd'))).toBe('d')
  })
  it('filters and searches by subject (multi-subject exams)', () => {
    const subj = [{ ...paper('p', 2024), subject: 'Physics' }, { ...paper('b', 2024), subject: 'Biology', label: 'Biology · 15 May' }] as PaperEntry[]
    expect(ids(filterPapers(subj, { ...all, subject: 'Biology' }, [], () => false))).toBe('b')
    expect(ids(filterPapers(subj, { ...all, q: 'physics' }, [], () => false))).toBe('p')
  })
})
