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
  timeline?: { cycle?: string; events?: TimelineEvent[]; typical_months?: string }
  selection_process?: string; cutoff_notes?: string; pyq_availability?: string; question_bank_fit?: string
  // schema v2 (content/exams/SCHEMA.md): structured facts; every block is optional until an exam has been researched
  fees?: { category: string; amount: number | null; note?: string }[]
  past_stats?: { year: number; registered?: number | null; appeared?: number | null; qualified?: number | null; cutoffs?: Record<string, unknown>; notes?: string; source: string }[]
  prep?: { strategy?: string[]; plan_by_months?: { months: number; focus: string[] }[]; resources?: { name: string; type: string; note?: string }[]; section_targets?: { section: string; target: string; note?: string }[]; common_mistakes?: string[] }
  apply?: { steps?: string[]; documents?: string[]; correction?: string; url?: string }
  exam_day?: { reporting?: string; allowed?: string[]; prohibited?: string[]; notes?: string }
  counselling?: { body?: string; process?: string; url?: string }
  related?: string[]
  /** Stage guides: one page per stage that is not an online test (written round, interview...), opened from the exam page at /exams/:id/guide/:gid. */
  guides?: ExamGuide[]
  sources?: string[]; last_verified?: string
}
export interface ExamGuideSection { title: string; lead?: string; steps?: string[]; points?: string[]; table?: { head: string[]; rows: string[][] }; note?: string }
export interface ExamGuide { id: string; /** name of the pattern paper this guide belongs to: the paper's tab then links to the guide */ paper?: string; kicker: string; title: string; summary: string; facts?: { label: string; value: string }[]; sections: ExamGuideSection[]; sources?: string[] }

/** Stable event keys: what makes "which phase is this exam in?" computable (labels are free text). */
export const EVENT_KEYS = ['apply_open', 'apply_close', 'correction', 'admit_card', 'exam_start', 'exam_end', 'answer_key', 'result', 'counselling'] as const
export type EventKey = typeof EVENT_KEYS[number]
/** `tentative` = the organiser published it but says it may change. `expected` = NOT published: an estimate window from the exam's own past years
 * (`basis` says how), shown to students as "Expected", never as a date. Exams with no yearly pattern get no event at all. */
export type EventStatus = 'confirmed' | 'tentative' | 'expected' | 'postponed' | 'done'
/** One row of `timeline.events`. Legacy rows only have `event` + `date`; keyed rows also carry `key` and drive phases. */
export interface TimelineEvent { event: string; date?: string | null; key?: EventKey; session?: string | null; end?: string | null; status?: EventStatus; source_url?: string; basis?: string }
/** One event of the live overlay (content/live/<id>.json, mirrored in Supabase `exam_live`). Same key (+session) as a base event replaces it. */
export interface LiveEvent { key: EventKey; label: string; session?: string | null; start: string | null; end?: string | null; status: EventStatus; source_url?: string; verified_at?: string; previous?: string | null; basis?: string }
export interface ExamLive {
  exam: string; cycle: string; verified_at: string
  sessions?: { key: string; label: string }[]
  events: LiveEvent[]
  notices?: { title: string; date: string; url: string }[]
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

// ---------------------------------------------------------------- live timeline: events, phase, staleness
const DAY = 86_400_000
const ist = (iso: string) => Date.parse(`${iso}T00:00:00+05:30`) // exam days are Indian calendar days
const isoDates = (d?: string | null) => d?.match(/\d{4}-\d{2}-\d{2}/g) ?? []

export interface ResolvedEvent { key: EventKey; label: string; session: string | null; start: number; end: number; status: EventStatus; source_url?: string; verified_at?: string; previous?: string | null; basis?: string }
/** Last millisecond of the event's last day (a one-day event ends at the end of its start day). */
export const endOf = (e: ResolvedEvent) => (Number.isNaN(e.end) ? e.start : e.end) + DAY - 1

/** Base keyed events merged with the live overlay: a live event replaces the base one with the same key+session. Undated events are kept (start NaN) so a
 * live "date not announced" can retract a base date, but they never drive a phase. Sorted by start, undated last. */
export function mergeEvents(info: ExamInfo | null | undefined, live: ExamLive | null | undefined): ResolvedEvent[] {
  const map = new Map<string, ResolvedEvent>()
  const put = (key: EventKey, label: string, session: string | null | undefined, start: string | null | undefined, end: string | null | undefined, status: EventStatus, extra: Partial<ResolvedEvent>) =>
    map.set(`${key}|${session ?? ''}`, { key, label, session: session ?? null, start: start ? ist(start) : NaN, end: end ? ist(end) : NaN, status, ...extra })
  for (const e of info?.timeline?.events ?? []) {
    if (!e.key) continue
    const [a, b] = isoDates(e.date)
    put(e.key, e.event, e.session, a, e.end ?? b, e.status ?? 'tentative', { source_url: e.source_url, basis: e.basis })
  }
  for (const e of live?.events ?? []) put(e.key, e.label, e.session, e.start, e.end, e.status, { source_url: e.source_url, verified_at: e.verified_at, previous: e.previous, basis: e.basis })
  const t = (e: ResolvedEvent) => (Number.isNaN(e.start) ? Infinity : e.start)
  return [...map.values()].sort((a, b) => t(a) - t(b))
}

export type Phase = 'prep' | 'applications_open' | 'applications_closing' | 'admit_card' | 'exam_week' | 'awaiting_result' | 'result_out' | 'counselling' | 'between_cycles'
export interface PhaseInfo {
  phase: Phase | null            // null = no dated exam_start yet, so the site falls back to the plain "next event" display
  session: string | null         // the session the phase is about (null = exam has none)
  exam: ResolvedEvent | null
  next: ResolvedEvent | null     // soonest event that has not started yet
  daysToExam: number | null      // whole days left while the exam has not finished; 0 on exam day
  tentative: boolean             // the exam date is the organiser's own tentative one
  expected: boolean              // the exam date is OUR estimate from past years (not published): label it "Expected"
  stale: boolean                 // facts are old while something is near: tell the student to check the official site
  events: ResolvedEvent[]        // the events of this session (plus session-less ones)
}
export const STALE_AFTER_DAYS = 45, STALE_WINDOW_DAYS = 60
const SOON_DAYS = 7, RESULT_WINDOW_DAYS = 30, COUNSELLING_DAYS = 45

/** Where this exam is in its cycle, from its (merged) keyed events. Pure: pass `now` to test any date. `session` is the student's pick;
 * default = the first session that has not finished, else the last. */
export function examPhase(info: ExamInfo | null | undefined, live: ExamLive | null | undefined, now = Date.now(), session?: string | null): PhaseInfo {
  const all = mergeEvents(info, live)
  const dated = all.filter((e) => !Number.isNaN(e.start))
  const startOf = (s: string) => dated.find((e) => e.session === s && e.key === 'exam_start')?.start ?? Infinity
  const lastOf = (s: string) => Math.max(...dated.filter((e) => e.session === s).map(endOf))
  const sessions = [...new Set(all.flatMap((e) => (e.session ? [e.session] : [])))].sort((a, b) => startOf(a) - startOf(b))
  const picked = session && sessions.includes(session) ? session : (sessions.find((s) => lastOf(s) >= now) ?? sessions[sessions.length - 1] ?? null)
  const events = dated.filter((e) => !e.session || e.session === picked)
  // An estimate may only stand in for the exam date itself: "applications open" must never come from a guess, only from a published date
  const at = (k: EventKey) => events.find((e) => e.key === k && (e.status !== 'expected' || k === 'exam_start'))
  const exam = at('exam_start') ?? null
  const next = events.find((e) => e.start >= now) ?? null
  const verifiedOn = live?.verified_at ?? info?.last_verified // the overlay, when there is one, is where the dates come from
  const verified = verifiedOn ? ist(verifiedOn) : NaN
  const soon = events.some((e) => e.status !== 'expected' && e.start >= now && e.start - now <= STALE_WINDOW_DAYS * DAY) // estimates are labelled as such already
  const stale = soon && (Number.isNaN(verified) || now - verified > STALE_AFTER_DAYS * DAY)
  const base = { session: picked, exam, next, tentative: exam?.status === 'tentative', expected: exam?.status === 'expected', stale, events }
  if (!exam) return { ...base, phase: null, daysToExam: null }

  const examEnd = Math.max(endOf(exam), ...(at('exam_end') ? [endOf(at('exam_end')!)] : [])) // a moved exam_start must not end up after a stale exam_end
  const open = at('apply_open'), close = at('apply_close'), admit = at('admit_card'), result = at('result'), couns = at('counselling')
  let phase: Phase
  if (now <= examEnd) {
    if (exam.start - now <= SOON_DAYS * DAY) phase = 'exam_week' // includes the exam days themselves
    else if (admit && admit.start <= now) phase = 'admit_card'
    else if (close && now <= endOf(close) && (!open || open.start <= now)) phase = endOf(close) - now <= SOON_DAYS * DAY ? 'applications_closing' : 'applications_open'
    else phase = 'prep'
  } else if (!result || now < result.start) phase = 'awaiting_result'
  else if (now < (couns ? couns.start : result.start + RESULT_WINDOW_DAYS * DAY)) phase = 'result_out'
  else if (couns && now <= (Number.isNaN(couns.end) ? couns.start + COUNSELLING_DAYS * DAY : endOf(couns))) phase = 'counselling'
  else phase = 'between_cycles'
  return { ...base, phase, daysToExam: now <= examEnd ? Math.max(0, Math.ceil((exam.start - now) / DAY)) : null }
}
