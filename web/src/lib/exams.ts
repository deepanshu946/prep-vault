/** The exam catalog (content/exams/*.json): editorial info about every exam we track, on-site or not.
 * Always static (never Supabase) — it's reference data, not question content. New files just show up here. */
import { get } from './content'
import type { ContentIndex } from './types'

export interface ExamCatalogEntry { id: string; name: string; category: string; on_site: boolean }
export interface ExamsCatalogIndex { categories: string[]; exams: ExamCatalogEntry[] }

export interface ExamPatternPaper {
  name: string; duration_min?: number | null; total_questions?: number | null; total_marks?: number | null
  // correct/wrong are numbers for simple exams, free-form text for others (GATE's "1 or 2", "-1/3 (1-mark MCQ)...")
  question_types?: string[]; marking?: { correct?: number | string | null; wrong?: number | string | null; unattempted?: number | string | null; notes?: string | null }
  sections?: { name: string; questions?: number | null; marks?: number | null; notes?: string | null }[]
}
export interface ExamInfo {
  id: string; name: string; full_name?: string; category: string; purpose?: string
  conducting_body?: string; official_website?: string; level?: string; frequency?: string; mode?: string
  languages?: string[]; approx_applicants?: string; seats_or_vacancies?: string
  eligibility?: { education?: string; age?: string; attempts?: string; nationality?: string }
  application_fee?: string
  pattern?: { stages?: string[]; papers?: ExamPatternPaper[]; notes?: string | null }
  syllabus?: { section: string; units: { name: string; topics?: string[] }[] }[]
  syllabus_source?: string
  timeline?: { cycle?: string; events?: { event: string; date?: string | null }[]; typical_months?: string }
  selection_process?: string; cutoff_notes?: string; pyq_availability?: string; question_bank_fit?: string
  sources?: string[]; last_verified?: string
}

export const loadExamsCatalog = () => get<ExamsCatalogIndex>('exams/index.json')
export const loadExamInfo = (id: string) => get<ExamInfo>(`exams/${id}.json`)

/** Next upcoming (or most recent) event date from an exam's timeline, for a "days to go" readiness stat. */
export function nextEvent(info: ExamInfo | null | undefined): { label: string; date: string } | null {
  const events = (info?.timeline?.events ?? []).filter((e): e is { event: string; date: string } => !!e.date)
  if (!events.length) return null
  const now = Date.now()
  const upcoming = events.filter((e) => Date.parse(e.date) >= now).sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
  const e = upcoming[0] ?? events.sort((a, b) => Date.parse(b.date) - Date.parse(a.date))[0]
  return { label: e.event, date: e.date }
}

/** Does this exam have anything to practise yet? Computed live from the content index, not a static flag:
 * an exam shows as available the moment its first paper or bank question ships. */
export function hasPractice(index: ContentIndex | null, id: string) {
  if (!index || !index.taxonomy.exams[id]) return false
  if (index.papers.some((p) => p.exam === id)) return true
  return Object.values(index.counts[id] ?? {}).some((c) => c.n > 0)
}
