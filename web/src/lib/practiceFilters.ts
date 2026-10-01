import type { Attempt, Question } from './types'

/** What the student's history says about one question. */
export interface QInfo { n: number; lastOk: boolean; lastAt: number; lastMs: number; wrongEver: boolean }
export type AttFilter = 'never' | 'once' | 'many' | 'relearned' | 'slow'
export const ATT_LABELS: Record<AttFilter, string> = { never: 'Never tried', once: 'Tried once', many: 'Tried 2+ times', relearned: 'Wrong before, right now', slow: 'Slow for me' }
export type SortMode = 'default' | 'newest' | 'oldest' | 'shuffle' | 'weakest' | 'recent'
export const SORT_LABELS: Record<SortMode, string> = { default: 'Original order', newest: 'Newest year first', oldest: 'Oldest year first', shuffle: 'Shuffle', weakest: 'My weakest first', recent: 'Recently attempted' }

/** Per question: how many times tried, whether the last try was right, ever wrong, last time taken. */
export function attemptInfo(attempts: Attempt[]) {
  const info = new Map<string, QInfo>()
  for (const a of [...attempts].sort((x, y) => x.at - y.at)) {
    const c = info.get(a.qid) ?? { n: 0, lastOk: false, lastAt: 0, lastMs: 0, wrongEver: false }
    info.set(a.qid, { n: c.n + 1, lastOk: a.ok, lastAt: a.at, lastMs: a.ms, wrongEver: c.wrongEver || !a.ok })
  }
  // average time per chapter, from chapters with enough attempts to mean something
  const tot = new Map<string, { ms: number; n: number }>()
  for (const a of attempts) { const k = `${a.subject}/${a.chapter}`, t = tot.get(k) ?? { ms: 0, n: 0 }; tot.set(k, { ms: t.ms + a.ms, n: t.n + 1 }) }
  const avgMs = new Map([...tot].filter(([, t]) => t.n >= 5).map(([k, t]) => [k, t.ms / t.n]))
  return { info, avgMs }
}

/** "Slow for me": the last try took more than twice the average time on that chapter. */
export const isSlow = (q: Question, i: QInfo | undefined, avgMs: Map<string, number>) => {
  const avg = avgMs.get(`${q.subject}/${q.chapter}`)
  return !!i && !!avg && i.lastMs > 2 * avg
}

export function matchesAtt(q: Question, att: AttFilter, info: Map<string, QInfo>, avgMs: Map<string, number>) {
  const i = info.get(q.id)
  switch (att) {
    case 'never': return !i
    case 'once': return i?.n === 1
    case 'many': return !!i && i.n >= 2
    case 'relearned': return !!i && i.wrongEver && i.lastOk
    case 'slow': return isSlow(q, i, avgMs)
  }
}

/** Exam year of a past-paper question, or null for question-bank items. */
export const yearOf = (q: Question) => q.meta?.year ?? null

/** Small deterministic hash, so a shuffle stays put until the student asks for a new one. */
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }

export function sortQuestions(list: Question[], mode: SortMode, info: Map<string, QInfo>, avgMs: Map<string, number>, seed = '1'): Question[] {
  if (mode === 'default') return list
  const rank = (q: Question) => { // lower = needs more work
    const i = info.get(q.id)
    if (!i) return 2
    if (!i.lastOk) return 0
    return isSlow(q, i, avgMs) ? 1 : i.wrongEver ? 3 : 4
  }
  const by: Record<Exclude<SortMode, 'default'>, (a: Question, b: Question) => number> = {
    newest: (a, b) => (yearOf(b) ?? 0) - (yearOf(a) ?? 0) || (a.number ?? 0) - (b.number ?? 0),
    oldest: (a, b) => (yearOf(a) ?? 9999) - (yearOf(b) ?? 9999) || (a.number ?? 0) - (b.number ?? 0),
    shuffle: (a, b) => hash(seed + a.id) - hash(seed + b.id),
    weakest: (a, b) => rank(a) - rank(b),
    recent: (a, b) => (info.get(b.id)?.lastAt ?? 0) - (info.get(a.id)?.lastAt ?? 0),
  }
  return [...list].sort(by[mode]) // sort is stable, so ties keep the original order
}
