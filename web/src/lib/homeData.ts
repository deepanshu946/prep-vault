import type { Attempt, ContentIndex } from './types'
import { DAY, dayKey } from './stats'

/** Chapters that appear most in an exam's past papers, from each paper's tagged question count per chapter (chapter_n). */
export function mostAsked(index: ContentIndex, exam: string, limit = 6) {
  const papers = index.papers.filter((p) => p.exam === exam && p.chapter_n)
  const per = new Map<string, number>()
  for (const p of papers) for (const [k, n] of Object.entries(p.chapter_n!)) if (!/-unsorted$/.test(k)) per.set(k, (per.get(k) ?? 0) + n)
  const rows = [...per].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([key, n]) => ({ key, n }))
  return { papers: papers.length, rows, max: rows[0]?.n ?? 0 }
}

/** A chapter counts as covered once you have solved this many of its questions (or all of them, for a small chapter). */
export const COVERED_AT = 30
export type ChapterState = 'covered' | 'started' | 'new'
/** Coverage of each chapter in a section: covered / started / new, from the student's latest attempt per question in this exam. */
export function coverage(chapters: { key: string; total: number }[], latest: Attempt[]) {
  const solved = new Map<string, number>()
  for (const a of latest) { const k = `${a.subject}/${a.chapter}`; solved.set(k, (solved.get(k) ?? 0) + 1) }
  const states = chapters.filter((c) => c.total > 0).map((c) => {
    const n = solved.get(c.key) ?? 0
    return { key: c.key, n, total: c.total, state: (n >= Math.min(COVERED_AT, c.total) ? 'covered' : n > 0 ? 'started' : 'new') as ChapterState }
  })
  const started = states.filter((s) => s.state !== 'new').length
  return { states, started, covered: states.filter((s) => s.state === 'covered').length, pct: states.length ? Math.round((100 * started) / states.length) : 0 }
}

/** The last 7 days, oldest first, with how many questions were answered on each. */
export function lastWeek(attempts: Attempt[], now = Date.now()) {
  const per = new Map<string, number>()
  for (const a of attempts) if (a.at > now - 8 * DAY) per.set(dayKey(a.at), (per.get(dayKey(a.at)) ?? 0) + 1)
  return Array.from({ length: 7 }, (_, i) => {
    const t = now - (6 - i) * DAY
    return { key: dayKey(t), n: per.get(dayKey(t)) ?? 0, day: new Date(t).toLocaleDateString('en-GB', { weekday: 'narrow' }), today: i === 6 }
  })
}
