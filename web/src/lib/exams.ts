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

/** First calendar date in a timeline string as a timestamp. Timelines hold "2026-01-21", ranges like "2026-01-21 to 2026-01-30" and
 * loose text like "Mid Feb 2027"; only the first full ISO date is used, anything else is NaN. */
export const eventTime = (d: string) => { const m = /\d{4}-\d{2}-\d{2}/.exec(d); return m ? Date.parse(m[0]) : NaN }

/** Next upcoming (or most recent) event from an exam's timeline. `ts` is its date as a timestamp; `upcoming` is false when it already happened. */
export function nextEvent(info: ExamInfo | null | undefined, now = Date.now()): { label: string; date: string; ts: number; upcoming: boolean } | null {
  const events = (info?.timeline?.events ?? []).flatMap((e) => (e.date && !Number.isNaN(eventTime(e.date)) ? [{ event: e.event, date: e.date, ts: eventTime(e.date) }] : []))
  if (!events.length) return null
  const upcoming = events.filter((e) => e.ts >= now).sort((a, b) => a.ts - b.ts)[0]
  const e = upcoming ?? events.sort((a, b) => b.ts - a.ts)[0]
  return { label: e.event, date: e.date, ts: e.ts, upcoming: !!upcoming }
}

/** Does this exam have anything to practise yet? Computed live from the content index, not a static flag:
 * an exam shows as available the moment its first paper or bank question ships. */
export function hasPractice(index: ContentIndex | null, id: string) {
  if (!index || !index.taxonomy.exams[id]) return false
  if (index.papers.some((p) => p.exam === id)) return true
  return Object.values(index.counts[id] ?? {}).some((c) => c.n > 0)
}
