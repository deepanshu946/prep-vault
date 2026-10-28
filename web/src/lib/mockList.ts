import type { MockSession, PaperEntry } from './types'

export type MockStatus = 'new' | 'progress' | 'done'
export type MockSort = 'newest' | 'oldest' | 'score'
export const MOCK_SORT_LABELS: Record<MockSort, string> = { newest: 'Newest first', oldest: 'Oldest first', score: 'My best score' }
export const STATUS_LABELS: Record<MockStatus | 'locked', string> = { new: 'Not attempted', progress: 'In progress', done: 'Attempted', locked: 'Locked' }

/** What the student has done with one paper: in progress, submitted (with their best score as % of the maximum), or nothing yet. */
export function paperState(mocks: MockSession[], file: string) {
  const mine = mocks.filter((m) => m.file === file)
  const done = mine.filter((m) => m.submittedAt && m.result)
  const best = done.length ? Math.max(...done.map((m) => Math.max(0, (100 * m.result!.score) / m.result!.total))) : null
  const status: MockStatus = mine.some((m) => !m.submittedAt) ? 'progress' : done.length ? 'done' : 'new'
  return { status, best, attempts: done.length }
}

export interface MockQuery { q: string; status: MockStatus | 'locked' | ''; year: string; sort: MockSort; subject?: string }

/** Search (year, label, subject, paper name), status, year, subject, sort. `locked` says whether a paper needs unlocking. */
export function filterPapers(papers: PaperEntry[], query: MockQuery, mocks: MockSession[], locked: (p: PaperEntry) => boolean): PaperEntry[] {
  const needle = query.q.trim().toLowerCase()
  const out = papers.filter((p) => {
    if (needle && !`${p.year} ${p.label ?? ''} ${p.subject ?? ''} ${p.name ?? ''}`.toLowerCase().includes(needle)) return false
    if (query.subject && p.subject !== query.subject) return false
    if (query.year && String(p.year) !== query.year) return false
    if (query.status === 'locked') return locked(p)
    if (query.status) return paperState(mocks, p.file).status === query.status
    return true
  })
  const date = (p: PaperEntry) => p.date ?? `${p.year}-01-01`
  const cmp: Record<MockSort, (a: PaperEntry, b: PaperEntry) => number> = {
    newest: (a, b) => date(b).localeCompare(date(a)),
    oldest: (a, b) => date(a).localeCompare(date(b)),
    score: (a, b) => (paperState(mocks, b.file).best ?? -1) - (paperState(mocks, a.file).best ?? -1) || date(b).localeCompare(date(a)),
  }
  return out.sort(cmp[query.sort])
}
