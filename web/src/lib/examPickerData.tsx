import type { ReactNode } from 'react'
import { hasPractice, type ExamCatalogEntry } from './exams'
import type { ContentIndex } from './types'

const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true } as const

/** One line icon and one theme colour pair per field of study. Colours are tokens, so every theme recolours them. */
export const FIELD: Record<string, { tone: string; icon: ReactNode }> = {
  'Engineering': { tone: 'accent', icon: <svg {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" /></svg> },
  'GATE': { tone: 'accent', icon: <svg {...p}><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3M9 9h6v6H9z" /></svg> },
  'Medical': { tone: 'bad', icon: <svg {...p}><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" /></svg> },
  'Science & Research': { tone: 'review', icon: <svg {...p}><path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 14h9" /></svg> },
  'Law': { tone: 'warn', icon: <svg {...p}><path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8" /></svg> },
  'Management': { tone: 'ok', icon: <svg {...p}><path d="M4 19V10M10 19V5M16 19v-7M2 19h20" /></svg> },
  'Civil Services & Defence': { tone: 'accent', icon: <svg {...p}><path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></svg> },
  'Police & Intelligence': { tone: 'review', icon: <svg {...p}><path d="M12 3l8 3v6c0 4.5-3.3 8.2-8 9-4.7-.8-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg> },
  'SSC': { tone: 'ok', icon: <svg {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg> },
  'Banking': { tone: 'warn', icon: <svg {...p}><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></svg> },
  'Railways': { tone: 'bad', icon: <svg {...p}><rect x="6" y="3" width="12" height="14" rx="3" /><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4M9.5 14h.01M14.5 14h.01" /></svg> },
  'Teaching': { tone: 'review', icon: <svg {...p}><path d="M3 5h18v11H3zM8 21l4-5 4 5" /></svg> },
  'Design': { tone: 'ok', icon: <svg {...p}><path d="M12 20a8 8 0 1 1 8-8c0 2-1.5 3-3 3h-2a2 2 0 0 0-1 3.7A1 1 0 0 1 12 20z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7.5" r="1" /><circle cx="14.5" cy="7.5" r="1" /></svg> },
  'Commerce': { tone: 'accent', icon: <svg {...p}><path d="M7 4h10M7 9h10M10 9c4 0 4 6 0 6H7l7 6" /></svg> },
}

export const FALLBACK = FIELD['Science & Research']!

/** Fields in the order most students look for them (by how many sit those exams). */
export const FIELD_ORDER = [
  'Engineering', 'GATE', 'Medical', 'Civil Services & Defence', 'Police & Intelligence',
  'SSC', 'Banking', 'Management', 'Science & Research', 'Railways', 'Law', 'Teaching', 'Commerce', 'Design',
]

export interface ExamFieldGroup {
  name: string
  live: ExamCatalogEntry[]
  soon: ExamCatalogEntry[]
}

/** Group catalog exams by field of study, sorted by field importance and live question count. */
export function groupCatalogExams(cat: ExamCatalogEntry[], index: ContentIndex): ExamFieldGroup[] {
  const qty = (e: ExamCatalogEntry) => Object.values(index.counts[e.id] ?? {}).reduce((t, c) => t + c.n, 0)
  const by = new Map<string, { live: ExamCatalogEntry[]; soon: ExamCatalogEntry[] }>()
  for (const e of cat) {
    const g = by.get(e.category) ?? by.set(e.category, { live: [], soon: [] }).get(e.category)!
    ;(hasPractice(index, e.id) ? g.live : g.soon).push(e)
  }
  const order = (n: string) => { const i = FIELD_ORDER.indexOf(n); return i < 0 ? 99 : i }
  return [...by]
    .map(([name, g]) => ({ name, live: g.live.sort((a, b) => qty(b) - qty(a)), soon: g.soon }))
    .sort((a, b) => order(a.name) - order(b.name))
}

/** Summarize an exam's question and paper counts for picker and onboarding cards. */
export function examFactSummary(index: ContentIndex, id: string): { questions: number; papers: number; label: string } {
  const questions = Object.values(index.counts[id] ?? {}).reduce((t, c) => t + c.n, 0)
  const papers = index.papers.filter((x) => x.exam === id).length
  const label = `${questions.toLocaleString('en-IN')} questions${papers ? ` · ${papers} paper${papers === 1 ? '' : 's'}` : ''}`
  return { questions, papers, label }
}

export type PrepFocus = 'fresh' | 'chapters' | 'mocks' | 'sprint'

const PREP_FOCUS_KEY = 'qb-prep-focus'

/** Read the saved prep stage for an exam (used to personalize Day-1 Today's Focus). */
export function readPrepFocus(exam?: string | null): PrepFocus | null {
  if (!exam) return null
  try {
    const raw = JSON.parse(localStorage.getItem(PREP_FOCUS_KEY) ?? '{}') as Record<string, string>
    const v = raw[exam]
    return v === 'fresh' || v === 'chapters' || v === 'mocks' || v === 'sprint' ? v : null
  } catch {
    return null
  }
}

/** Persist the student's prep stage for an exam in localStorage. */
export function savePrepFocus(exam: string, focus: PrepFocus): void {
  try {
    const raw = JSON.parse(localStorage.getItem(PREP_FOCUS_KEY) ?? '{}') as Record<string, string>
    raw[exam] = focus
    localStorage.setItem(PREP_FOCUS_KEY, JSON.stringify(raw))
  } catch {
    /* private mode: just won't persist */
  }
}
