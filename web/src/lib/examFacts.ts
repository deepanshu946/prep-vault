/** Real numbers about one exam, computed from the content index: what the unlock page and the trial-ended popup say is included. */
import { FREE_MOCKS_PER_EXAM, FREE_QUESTIONS_PER_CHAPTER, freeMockFiles } from './paywall'
import type { ContentIndex, Counts } from './types'

const total = (c?: Counts[string]) => Object.values(c ?? {}).reduce((s, x) => s + x.n, 0)

export function examFacts(index: ContentIndex, exam: string) {
  const papers = index.papers.filter((p) => p.exam === exam)
  const questions = total(index.counts[exam]), chapters = Object.keys(index.counts[exam] ?? {}).length
  const years = papers.map((p) => p.year)
  return {
    papers: papers.length, questions, chapters,
    pyq: total(index.counts_by?.pyq[exam]), bank: total(index.counts_by?.bank[exam]),
    yearFrom: years.length ? Math.min(...years) : null, yearTo: years.length ? Math.max(...years) : null,
    freeMocks: Math.min(freeMockFiles(index.papers, exam).size, FREE_MOCKS_PER_EXAM),
    freeQuestions: Math.min(questions, chapters * FREE_QUESTIONS_PER_CHAPTER),
  }
}

/** Which chapters the exam's past papers ask about, most-asked first. `byYear` = questions in that chapter per paper year.
 * "<exam>-unsorted" buckets (questions not yet chapter-tagged) are left out: they say nothing about weightage. */
export function weightage(index: ContentIndex, exam: string) {
  const rows = new Map<string, { key: string; n: number; papers: number; byYear: Record<number, number> }>()
  for (const p of index.papers.filter((x) => x.exam === exam)) {
    for (const [key, n] of Object.entries(p.chapter_n ?? {})) {
      if (key.endsWith('-unsorted')) continue
      const r = rows.get(key) ?? { key, n: 0, papers: 0, byYear: {} }
      r.n += n; r.papers++; r.byYear[p.year] = (r.byYear[p.year] ?? 0) + n
      rows.set(key, r)
    }
  }
  const all = [...rows.values()].sort((a, b) => b.n - a.n)
  const sum = all.reduce((s, r) => s + r.n, 0)
  return all.map((r) => ({ ...r, pct: sum ? (100 * r.n) / sum : 0 }))
}
