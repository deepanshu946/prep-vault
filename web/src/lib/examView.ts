/** What the exam page shows for dates, fees and facts, as plain data: formatting and wording live here so they can be tested, the components only draw. */
import { endOf, type EventStatus, type ExamInfo, type Phase, type ResolvedEvent } from './exams'

const DAY = 86_400_000
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
/** Calendar fields of a timestamp in India (event dates are IST days). */
const ist = (ts: number) => { const d = new Date(ts + 19_800_000); return { d: d.getUTCDate(), m: d.getUTCMonth(), y: d.getUTCFullYear() } }

export const fmtDay = (ts: number) => { const a = ist(ts); return `${a.d} ${MON[a.m]} ${a.y}` }
/** "22–30 Jan 2027", "28 Oct – 2 Nov 2026", or one day. `end` NaN = a single day. */
export function fmtRange(e: { start: number; end: number }) {
  const a = ist(e.start)
  if (Number.isNaN(e.end) || e.end === e.start) return fmtDay(e.start)
  const b = ist(e.end)
  if (a.y === b.y && a.m === b.m) return `${a.d}–${b.d} ${MON[b.m]} ${b.y}`
  return `${a.d} ${MON[a.m]}${a.y === b.y ? '' : ` ${a.y}`} – ${b.d} ${MON[b.m]} ${b.y}`
}
export const dayWord = (n: number) => (n === 0 ? 'today' : `${n} day${n === 1 ? '' : 's'}`)
/** "in 24 days" / "now" for a start date relative to `now`. */
export const inDays = (ts: number, now: number) => { const n = Math.ceil((ts - now) / DAY); return n <= 0 ? 'now' : `in ${dayWord(n)}` }

export const PHASE: Record<Phase, { label: string; tone: '' | 'ok' | 'warnp' }> = {
  prep: { label: 'Preparing', tone: '' }, applications_open: { label: 'Applications open', tone: 'warnp' }, applications_closing: { label: 'Applications closing', tone: 'warnp' },
  admit_card: { label: 'Admit card out', tone: 'warnp' }, exam_week: { label: 'Exam time', tone: 'warnp' }, awaiting_result: { label: 'Awaiting result', tone: '' },
  result_out: { label: 'Result out', tone: 'ok' }, counselling: { label: 'Counselling', tone: 'ok' }, between_cycles: { label: 'Between cycles', tone: '' },
}
export const STATUS: Record<EventStatus, { label: string; tone: '' | 'ok' | 'warnp' | 'bad' }> = {
  confirmed: { label: 'Confirmed', tone: 'ok' }, tentative: { label: 'Tentative', tone: 'warnp' }, expected: { label: 'Expected', tone: '' },
  postponed: { label: 'Postponed', tone: 'bad' }, done: { label: 'Done', tone: '' },
}

/** First clause of a long fact ("Twice a year (Jan + Apr...)" -> "Twice a year"), so a fact strip never shows cut-off text. */
export const clipFact = (s?: string | null) => (s ?? '').split(/ \(|; | — /)[0].trim()

/** "₹500–1,000" for the cheapest-to-dearest centre-in-India fee, plus "some exempt" when a category pays nothing. Null when no structured fee exists. */
export function feeRange(fees?: ExamInfo['fees']) {
  const f = (fees ?? []).filter((x) => x.amount != null && !/outside/i.test(x.category))
  const pos = f.filter((x) => (x.amount ?? 0) > 0).map((x) => x.amount as number)
  if (!pos.length) return null
  const lo = Math.min(...pos), hi = Math.max(...pos), n = (v: number) => v.toLocaleString('en-IN')
  return (lo === hi ? `₹${n(lo)}` : `₹${n(lo)}–${n(hi)}`) + (f.some((x) => x.amount === 0) ? ' · some exempt' : '')
}

export interface TimelineRow {
  id: string; title: string; detail: string; date: string; year: number; status: EventStatus
  past: boolean; on: boolean; when: string | null
  source?: string; basis?: string; previous?: string
}
/** One row per dated event, in date order: what the Key dates timeline draws. The label "Session 1 exam (22-24 Jan; buffer 31 Jan)" splits into title and detail. */
export function timelineRows(events: ResolvedEvent[], now: number): TimelineRow[] {
  return events.map((e) => {
    const past = endOf(e) < now, on = e.start <= now && now <= endOf(e)
    const a = ist(e.start), b = !Number.isNaN(e.end) && e.end !== e.start ? ist(e.end) : null
    const date = b ? (a.m === b.m && a.y === b.y ? `${a.d}–${b.d} ${MON[a.m]}` : `${a.d} ${MON[a.m]} – ${b.d} ${MON[b.m]}`) : `${a.d} ${MON[a.m]}`
    const [title, ...rest] = e.label.split(' (')
    return {
      id: `${e.key}|${e.session ?? ''}`, title, detail: rest.join(' (').replace(/\)$/, ''), date, year: (b ?? a).y, status: e.status, past, on,
      when: on || past ? null : `${e.status === 'expected' ? 'expected ' : ''}${inDays(e.start, now)}`,
      source: e.source_url, basis: e.basis, previous: e.previous ? fmtDay(Date.parse(`${e.previous}T00:00:00+05:30`)) : undefined,
    }
  })
}
