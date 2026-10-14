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
/** A verification date from an exam file ("2026-09-25") as "25 Sep 2026"; anything that is not a date comes back as it was. */
export const verifiedDay = (iso?: string | null) => (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso) ? fmtDay(Date.parse(`${iso}T00:00:00+05:30`)) : iso ?? '')
/** Any ISO date inside a sentence, written for a reader: "extended from 2026-04-06" -> "extended from 6 Apr 2026". */
export const inWords = (s: string) => s.replace(/\b\d{4}-\d{2}-\d{2}\b/g, (d) => fmtDay(Date.parse(`${d}T00:00:00+05:30`)))
/** Day number and short month name in India: the date block of a "Coming up" row. */
export const dayMonth = (ts: number) => { const a = ist(ts); return { d: a.d, m: MON[a.m] as string } }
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
  id: string; title: string; detail: string; date: string; year: number; status: EventStatus | 'plain'
  past: boolean; on: boolean; when: string | null
  source?: string; basis?: string; previous?: string
}
/** One row per dated event, in date order: what the Key dates timeline draws. The label "Session 1 exam (22-24 Jan; buffer 31 Jan)" splits into title and detail. */
/** "22–30 Jan" and the year of the last day, from a start and an optional end. */
function dateBlock(start: number, end: number) {
  const a = ist(start), b = !Number.isNaN(end) && end !== start ? ist(end) : null
  const date = b ? (a.m === b.m && a.y === b.y ? `${a.d}–${b.d} ${MON[a.m]}` : `${a.d} ${MON[a.m]} – ${b.d} ${MON[b.m]}`) : `${a.d} ${MON[a.m]}`
  return { date, year: (b ?? a).y }
}
const splitLabel = (label: string) => { const [title = '', ...rest] = label.split(' ('); return { title, detail: rest.join(' (').replace(/\)$/, '') } }

export function timelineRows(events: ResolvedEvent[], now: number): TimelineRow[] {
  return events.map((e) => {
    const past = endOf(e) < now, on = e.start <= now && now <= endOf(e)
    return {
      id: `${e.key}|${e.session ?? ''}`, ...splitLabel(e.label), ...dateBlock(e.start, e.end), status: e.status, past, on,
      when: on || past ? null : `${e.status === 'expected' ? 'expected ' : ''}${inDays(e.start, now)}`,
      source: e.source_url, basis: e.basis, previous: e.previous ? fmtDay(Date.parse(`${e.previous}T00:00:00+05:30`)) : undefined,
    }
  })
}

export interface CycleStep { key: string; label: string; when: string; state: 'done' | 'now' | 'next' | 'later'; expected: boolean }
const STEP: [string, string[]][] = [['Apply', ['apply_open', 'apply_close']], ['Admit card', ['admit_card']], ['Exam', ['exam_start', 'exam_end']], ['Answer key', ['answer_key']], ['Result', ['result']], ['Counselling', ['counselling']]]
/** The exam cycle as up to six steps (Apply, Admit card, Exam, Answer key, Result, Counselling) from one session's events, for the
 * Home band and the exam page. A step spans its events; the first step not yet over is "now" if it has started, else "next". */
export function cycleSteps(events: ResolvedEvent[], now: number): CycleStep[] {
  const steps = STEP.flatMap(([label, keys]) => {
    const evs = events.filter((e) => keys.includes(e.key))
    if (!evs.length) return []
    const start = Math.min(...evs.map((e) => e.start)), end = Math.max(...evs.map(endOf))
    const lastStart = Math.max(...evs.map((e) => e.start))
    const span = evs.length > 1 && lastStart !== start ? dateBlock(start, lastStart).date : dateBlock(evs[0].start, evs[0].end).date
    const expected = evs.some((e) => e.status === 'expected')
    return [{ key: keys[0], label, when: `${expected ? '~' : ''}${span}`, start, end, expected }]
  })
  let flagged = false
  return steps.map(({ start, end, ...s }) => {
    let state: CycleStep['state'] = 'later'
    if (end < now) state = 'done'
    else if (!flagged) { state = start <= now ? 'now' : 'next'; flagged = true }
    return { ...s, state }
  })
}

const isoAt = (iso: string) => Date.parse(`${iso}T00:00:00+05:30`)
/** The same rows for an exam file that has no live overlay: its `timeline.events` are free text ("2026-04-02 to 2026-04-08 (schedule window 1-10 Apr)"), so a date that
 * reads as a date is formatted and counted down like the others, anything looser ("Mid Feb 2027") is shown as written, and no status is claimed. */
export function legacyTimelineRows(events: { event: string; date?: string | null }[] | undefined, now: number): TimelineRow[] {
  const rows = (events ?? []).filter((e) => e.date).map((e, n) => {
    const [d0, d1] = e.date!.match(/\d{4}-\d{2}-\d{2}/g) ?? []
    const note = /\(([^)]*)\)/.exec(e.date!)?.[1]
    const { title: rawTitle, detail } = splitLabel(e.event)
    const title = inWords(rawTitle)
    const text = inWords([detail, note].filter(Boolean).join(' · '))
    if (!d0) return { t: Infinity, n, row: { id: `legacy|${n}`, title, detail: text, date: e.date!, year: 0, status: 'plain' as const, past: false, on: false, when: null } }
    const start = isoAt(d0), end = d1 ? isoAt(d1) : NaN, last = (Number.isNaN(end) ? start : end) + DAY - 1
    const past = last < now, on = start <= now && now <= last
    return { t: start, n, row: { id: `legacy|${n}`, title, detail: text, ...dateBlock(start, end), status: 'plain' as const, past, on, when: on || past ? null : inDays(start, now) } }
  })
  return rows.sort((a, b) => (a.t === b.t ? a.n - b.n : a.t - b.t)).map((r) => r.row)
}

/** An older exam file's date text as a reader wants it: "2027-02-14" -> "14 Feb 2027", a range -> "21–30 Jan 2026", anything else as written. */
export function fmtLegacyDate(s: string) {
  const [d0, d1] = s.match(/\d{4}-\d{2}-\d{2}/g) ?? []
  return !d0 ? s : d1 ? fmtRange({ start: isoAt(d0), end: isoAt(d1) }) : fmtDay(isoAt(d0))
}

/** A long fact split into its headline and the rest: "Twice a year (Jan + Apr sessions; best score counts)" -> head "Twice a year", rest "Jan + Apr sessions; best score counts". */
export function splitFact(s?: string | null) {
  const full = (s ?? '').trim(), head = clipFact(full)
  return { head, rest: full.slice(head.length).replace(/^\s*[(;—-]+\s*/, '').replace(/\)\s*$/, '').trim() }
}

/** The web addresses in a field that may hold several ("https://jam2026.iitb.ac.in (2027: https://jam.iitkgp.ac.in)"), each with a short label. */
export function officialLinks(s?: string | null) {
  const urls = [...new Set((s ?? '').match(/https?:\/\/[^\s)]+/g) ?? [])].map((u) => u.replace(/[.,;]+$/, ''))
  return urls.slice(0, 3).map((href) => { try { return { href, label: new URL(href).hostname.replace(/^www\./, '') } } catch { return { href, label: href } } })
}
