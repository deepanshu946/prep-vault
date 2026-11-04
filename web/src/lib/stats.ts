import { isCustom } from './customTest'
import type { Attempt, MockSession, Stats } from './types'

export const dayKey = (ts: number) => new Date(ts).toLocaleDateString('en-CA') // YYYY-MM-DD, local time
export const DAY = 86400000

/** Adds attempts to the running totals (pure; also used to build the Firestore increments for one flush). */
export function foldStats(s: Stats, list: Attempt[]): Stats {
  const sub = { ...s.sub }, days = new Set(s.days)
  for (const a of list) {
    const k = `${a.subject}/${a.chapter}/${a.subtopic}`, c = sub[k] ?? { n: 0, correct: 0, ms: 0 }
    sub[k] = { n: c.n + 1, correct: c.correct + (a.ok ? 1 : 0), ms: c.ms + a.ms }
    days.add(dayKey(a.at))
  }
  return { sub, days: [...days].sort() }
}

export function latestByQ(attempts: Attempt[]) {
  const m = new Map<string, Attempt>()
  for (const a of attempts) if (!m.has(a.qid) || m.get(a.qid)!.at <= a.at) m.set(a.qid, a)
  return m
}
export const acc = (list: Attempt[]) => (list.length ? (100 * list.filter((a) => a.ok).length) / list.length : null)
export const accCls = (a: number | null) => (a == null ? 'na' : a >= 70 ? 'hi' : a >= 55 ? 'mid' : 'lo')
export const pct = (a: number | null) => (a == null ? '—' : `${Math.round(a)}%`)

export function groupBy<T>(list: T[], key: (x: T) => string) {
  const m = new Map<string, T[]>()
  for (const x of list) { const k = key(x); m.set(k, [...(m.get(k) ?? []), x]) }
  return m
}

/** Consecutive days with at least one attempt, ending today (or yesterday if nothing yet today). */
export function streak(attempts: Attempt[]) {
  const days = new Set(attempts.map((a) => dayKey(a.at)))
  let t = Date.now(), n = 0
  if (!days.has(dayKey(t))) t -= DAY
  while (days.has(dayKey(t))) { n++; t -= DAY }
  let best = 0, run = 0, prev = ''
  for (const d of [...days].sort()) {
    run = prev && dayKey(new Date(prev + 'T12:00').getTime() + DAY) === d ? run + 1 : 1
    best = Math.max(best, run); prev = d
  }
  return { current: n, best }
}

export function fmtDur(ms: number) {
  const s = Math.round(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60)
  return h ? `${h}h ${m}m` : m ? `${m}m ${String(s % 60).padStart(2, '0')}s` : `${s}s`
}
/** A duration given in minutes: 180 -> "3 h", 150 -> "2h 30m", 45 -> "45 min" (never "0.75 h"). */
export const fmtMinutes = (min: number) => (min % 60 ? (min >= 60 ? `${Math.floor(min / 60)}h ${min % 60}m` : `${min} min`) : `${min / 60} h`)
export const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  return [s / 3600, (s % 3600) / 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':')
}
export const ago = (ts: number) => {
  const d = Math.floor((Date.now() - ts) / 60000)
  return d < 60 ? `${Math.max(1, d)} min ago` : d < 1440 ? `${Math.floor(d / 60)} h ago` : new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

/** Subtopics with accuracy below `below`% and at least `min` attempts, weakest first. */
export function weakSubtopics(attempts: Attempt[], min = 3, below = 55) {
  return [...groupBy(attempts, (a) => `${a.subject}/${a.chapter}/${a.subtopic}`)]
    .map(([k, list]) => ({ k, subject: list[0].subject, chapter: list[0].chapter, subtopic: list[0].subtopic, n: list.length, a: acc(list)! }))
    .filter((x) => x.n >= min && x.a < below)
    .sort((x, y) => x.a - y.a)
}

/** One row per exam the student has touched: questions solved (latest attempt per question), accuracy, time, last activity, mean past-paper mock score as % of max, and the same for Test series tests. */
export function examBreakdown(attempts: Attempt[], mocks: MockSession[]) {
  const exams = new Set(attempts.flatMap((a) => a.exams))
  return [...exams].map((exam) => {
    const mine = attempts.filter((a) => a.exams.includes(exam))
    const scored = mocks.filter((m) => m.exam === exam && m.result && m.submittedAt && !isCustom(m)) // past-paper mocks
    const tested = mocks.filter((m) => m.exam === exam && m.result && m.submittedAt && isCustom(m)) // Test series
    const mean = (xs: MockSession[]) => (xs.length ? xs.reduce((s, m) => s + (100 * Math.max(0, m.result!.score)) / m.result!.total, 0) / xs.length : null)
    return {
      exam, solved: latestByQ(mine).size, accuracy: acc(mine), ms: mine.reduce((s, a) => s + a.ms, 0), last: Math.max(...mine.map((a) => a.at)),
      mocks: scored.length, mockPct: mean(scored), // negative totals count as 0%, same as the test series and the mock cards
      tests: tested.length, testPct: mean(tested),
    }
  }).sort((a, b) => b.last - a.last)
}

/** When the student studies: per hour of day (0-23) and per weekday (0 = Sunday), in local time. `n` = questions, `ms` = time, `ok` = correct. */
export function studyPatterns(attempts: Attempt[]) {
  const z = () => ({ n: 0, ok: 0, ms: 0 })
  const hours = Array.from({ length: 24 }, z), weekdays = Array.from({ length: 7 }, z)
  for (const a of attempts) {
    const d = new Date(a.at)
    for (const b of [hours[d.getHours()], weekdays[d.getDay()]]) { b.n++; b.ok += a.ok ? 1 : 0; b.ms += a.ms }
  }
  return { hours, weekdays }
}

/** Time and accuracy per subject id, most time first. */
export function timeBySubject(attempts: Attempt[]) {
  return [...groupBy(attempts, (a) => a.subject)]
    .map(([subject, list]) => ({ subject, n: list.length, ms: list.reduce((s, a) => s + a.ms, 0), a: acc(list) }))
    .sort((x, y) => y.ms - x.ms)
}
