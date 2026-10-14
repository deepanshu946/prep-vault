import { describe, expect, it } from 'vitest'
import { rank, searchSite, type SearchCtx } from './search'
import type { ContentIndex } from './types'

const index = {
  taxonomy: {
    exams: { jee_main: 'JEE Main', neet_ug: 'NEET UG' },
    subjects: [
      { id: 'math', name: 'Mathematics', chapters: [{ id: 'coord', name: 'Coordinate Geometry', exams: ['jee_main'], subtopics: { circle: 'Circles', para: 'Parabola' } }] },
      { id: 'bio', name: 'Biology', chapters: [{ id: 'cell', name: 'Cell Biology', exams: ['neet_ug', 'jee_main'], subtopics: { mito: 'Mitochondria' } }] },
    ],
  },
  papers: [{ file: 'pyq/jee_main/2025.json', exam: 'jee_main', year: 2025, label: '22 Jan S1', count: 75, duration_min: 180, name: 'JEE Main 2025', group: '', chapters: [], total_marks: 300, negative_fraction: {}, sections: [] }],
  bank: [],
  counts: { jee_main: { 'math/coord': { n: 1131, sub: { circle: 300, para: 200 } }, 'bio/cell': { n: 0, sub: {} } }, neet_ug: { 'bio/cell': { n: 400, sub: { mito: 90 } } } },
} as unknown as ContentIndex

const ctx = (mine: string[] = ['jee_main']): SearchCtx => ({
  index, mine, active: mine[0] ?? null,
  catalog: [{ id: 'jee_main', name: 'JEE Main', category: 'Engineering', on_site: true }, { id: 'neet_ug', name: 'NEET UG', category: 'Medical', on_site: true }, { id: 'clat', name: 'CLAT', category: 'Law', on_site: false }],
  short: (e) => ({ jee_main: 'JEE Main', neet_ug: 'NEET UG', clat: 'CLAT' } as Record<string, string>)[e] ?? e,
  sections: () => [{ id: 'maths', name: 'Mathematics' }],
})

describe('site search', () => {
  it('finds exams the site has no questions for', () => {
    const hits = searchSite('clat', ctx())
    expect(hits[0]).toMatchObject({ kind: 'exam', to: '/exams/clat', sub: 'Law · dates and syllabus' })
  })
  it('finds exams by field', () => {
    expect(searchSite('medical', ctx()).some((h) => h.kind === 'exam' && h.label === 'NEET UG')).toBe(true)
  })
  it('opens a chapter in an exam that has questions for it', () => {
    const cell = searchSite('cell', ctx()).find((h) => h.kind === 'chapter')!
    expect(cell.to).toBe('/practice/bio/cell?exam=neet_ug') // JEE Main lists it but has 0 questions
  })
  it('finds subtopics and papers', () => {
    const hits = searchSite('parabola', ctx())
    expect(hits.find((h) => h.kind === 'topic')?.to).toBe('/practice/math/coord?exam=jee_main&sub=para')
    expect(searchSite('2025', ctx()).find((h) => h.kind === 'paper')?.to).toBe('/mock/jee_main/2025')
  })
  it('offers question-text search in each section of the current exam', () => {
    const q = searchSite('projectile', ctx()).filter((h) => h.kind === 'question')
    expect(q).toHaveLength(1)
    expect(q[0].to).toBe('/practice/jee_main/s/maths?find=projectile')
    expect(searchSite('pr', ctx()).some((h) => h.kind === 'question')).toBe(false)
  })
  it('needs every word, and ranks a prefix above a mid-word match', () => {
    expect(rank('Coordinate Geometry', ['coord', 'xyz'], 'coord xyz')).toBe(0)
    expect(rank('Coordinate Geometry', ['geo'], 'geo')).toBeGreaterThan(rank('Biogeography', ['geo'], 'geo'))
  })
  it('returns nothing for an empty query', () => { expect(searchSite('   ', ctx())).toEqual([]) })
})
