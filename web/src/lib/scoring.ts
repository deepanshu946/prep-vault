import type { Key, NegFrac, Question, Response } from './types'

export type Status = 'correct' | 'partial' | 'wrong' | 'unattempted' | 'dropped'
export interface Verdict { status: Status; marks: number }

export const marksOf = (q: Question) => q.marks ?? 1
/** Marks lost for a wrong answer: the question's own value (JEE), else marks x the paper's negative fraction for its type. */
export const negOf = (q: Question, neg: NegFrac = q.meta?.negative_fraction ?? {}) => q.negative ?? marksOf(q) * (neg[q.type] ?? 0)
/** Option letters: JEE Main prints 1-4, everything else A-H. */
export const labelsOf = (q: Question) => q.meta?.option_labels ?? 'ABCDEFGH'

export function isAttempted(q: Question, r: Response): boolean {
  if (r == null) return false
  if (q.type === 'nat') return typeof r === 'string' ? r.trim() !== '' : typeof r === 'number'
  if (q.type === 'msq') return Array.isArray(r) && r.length > 0
  return typeof r === 'number'
}

function matches(q: Question, key: Key, r: Response): boolean {
  if (key == null) return false
  if (q.type === 'nat') {
    const v = typeof r === 'number' ? r : Number(String(r).trim())
    if (!Number.isFinite(v)) return false
    if (typeof key === 'number') return Math.abs(v - key) <= 1e-9
    if (typeof key === 'object' && !Array.isArray(key)) return v >= key.min - 1e-9 && v <= key.max + 1e-9
    return false
  }
  if (q.type === 'msq') {
    if (!Array.isArray(key) || !Array.isArray(r)) return false
    const a = [...new Set(r)].sort((x, y) => x - y)
    return a.length === key.length && a.every((x, i) => x === key[i])
  }
  return r === key
}

/** True if the response matches the official answer or any officially accepted alternative. */
export const isCorrect = (q: Question, r: Response) =>
  isAttempted(q, r) && [q.answer, ...(q.alt_answers ?? [])].some((k) => matches(q, k, r))

/** Marks the exam would award. Wrong: -negOf(q). Partial msq (JEE Advanced): all chosen options correct but not all of them chosen -> +1 per option chosen. */
export function evaluate(q: Question, r: Response, neg: NegFrac = q.meta?.negative_fraction ?? {}): Verdict {
  if (q.dropped) return { status: 'dropped', marks: 0 }
  if (!isAttempted(q, r)) return { status: 'unattempted', marks: 0 }
  if (isCorrect(q, r)) return { status: 'correct', marks: marksOf(q) }
  if (q.partial && q.type === 'msq' && Array.isArray(q.answer) && Array.isArray(r)) {
    const chosen = [...new Set(r)]
    if (chosen.every((i) => (q.answer as number[]).includes(i))) return { status: 'partial', marks: chosen.length }
  }
  const m = negOf(q, neg)
  return { status: 'wrong', marks: m ? -m : 0 }
}

export interface Tally { attempted: number; correct: number; partial: number; wrong: number; unattempted: number; dropped: number; earned: number; negative: number; score: number; max: number; count: number; excluded?: boolean }
const tally = (): Tally => ({ attempted: 0, correct: 0, partial: 0, wrong: 0, unattempted: 0, dropped: 0, earned: 0, negative: 0, score: 0, max: 0, count: 0 })

/** Resolve which section IDs count toward the score when a paper has `optional: true` sections (e.g. GATE XL/XE pick 2, GATE XH pick 1).
 *  Returns all compulsory section IDs + up to `optionalPick` optional section IDs (explicitly chosen first, padded by most-attempted, then paper order). */
export function resolveOptionalSections(
  secs: { id: string; optional?: boolean }[] | undefined,
  qs: Question[],
  responses: Record<string, Response>,
  optionalPick?: number,
  chosenSections?: string[],
): Set<string> | null {
  if (!secs?.length) return null
  const optSecs = secs.filter((s) => s.optional)
  if (!optSecs.length) return null
  const pick = Math.min(optSecs.length, Math.max(1, optionalPick ?? 2))
  const optIds = new Set(optSecs.map((s) => s.id))
  const counted = new Set(secs.filter((s) => !s.optional).map((s) => s.id))
  const picked: string[] = []
  for (const id of chosenSections ?? []) {
    if (optIds.has(id) && !picked.includes(id) && picked.length < pick) picked.push(id)
  }
  if (picked.length < pick) {
    const attemptCount = new Map<string, number>()
    for (const q of qs) {
      const sid = q.section ?? ''
      if (optIds.has(sid) && isAttempted(q, responses[q.id])) {
        attemptCount.set(sid, (attemptCount.get(sid) ?? 0) + 1)
      }
    }
    const remaining = optSecs
      .map((s, idx) => ({ id: s.id, idx, n: attemptCount.get(s.id) ?? 0 }))
      .filter((x) => !picked.includes(x.id))
      .sort((a, b) => b.n - a.n || a.idx - b.idx)
    for (const x of remaining) {
      if (picked.length >= pick) break
      picked.push(x.id)
    }
  }
  for (const id of picked) counted.add(id)
  return counted
}

/** Score a full paper. Returns per-question verdicts plus totals overall and per section. */
export function scorePaper(qs: Question[], responses: Record<string, Response>, neg: NegFrac = {}, chosenSections?: string[]) {
  const sections: Record<string, Tally> = {}, answered: Record<string, number> = {}
  const meta = qs.find((q) => q.meta)?.meta
  const counted = resolveOptionalSections(meta?.sections, qs, responses, meta?.optional_pick, chosenSections)
  const limitOf = (q: Question) => q.meta?.sections?.find((s) => s.id === (q.section ?? ''))?.attempt_limit
  const per = qs.map((q) => {
    const id = q.section ?? '', limit = limitOf(q)
    const excluded = counted !== null && !counted.has(id)
    let v = evaluate(q, responses[q.id], neg)
    // "attempt any N" section (JEE Main 2022-24 numericals): only the first N answered questions, in paper order, are evaluated
    if (limit && v.status !== 'dropped' && v.status !== 'unattempted' && (answered[id] = (answered[id] ?? 0) + 1) > limit) v = { status: 'unattempted', marks: 0 }
    const t = (sections[id] ??= tally())
    if (excluded) t.excluded = true
    t.count++
    if (v.status === 'dropped') t.dropped++
    else {
      t.max += marksOf(q)
      t[v.status]++
      if (v.status !== 'unattempted') t.attempted++
      if (v.marks > 0) t.earned += v.marks
      else t.negative += v.marks
      t.score += v.marks
    }
    return { q, ...v, excluded }
  })
  // ...and only N questions count towards such a section's maximum and its unattempted tally
  for (const [id, t] of Object.entries(sections)) {
    const q0 = qs.find((q) => (q.section ?? '') === id && !q.dropped), limit = q0 && limitOf(q0)
    if (q0 && limit && limit < t.count - t.dropped) {
      t.max = limit * marksOf(q0)
      t.unattempted = Math.max(0, limit - t.attempted)
      t.count = limit + t.dropped
    }
  }
  const total = tally()
  for (const t of Object.values(sections)) {
    if (t.excluded) continue
    for (const k of Object.keys(total) as (keyof Tally)[]) {
      if (k === 'excluded') continue
      total[k] += t[k] as number
    }
  }
  return { per, total, sections }
}

/** 0.6666 -> "2/3", 0.5 -> "1/2", 2 -> "2". */
export function fmtMarks(v: number): string {
  const a = Math.abs(v)
  for (const d of [1, 2, 3, 4]) {
    const n = Math.round(a * d)
    if (Math.abs(a * d - n) < 1e-6) return d === 1 ? String(n) : `${n}/${d}`
  }
  return a.toFixed(2)
}
export const signed = (v: number) => (v > 0 ? `+${fmtMarks(v)}` : v < 0 ? `−${fmtMarks(v)}` : '0')

/** Human form of an answer key: "B", "A, D", "55.5", "55–56". */
export function keyText(q: Question, k: Key = q.answer): string {
  if (k == null) return '—'
  if (q.type === 'nat') return typeof k === 'number' ? String(k) : typeof k === 'object' && !Array.isArray(k) ? `${k.min} – ${k.max}` : '—'
  return (Array.isArray(k) ? k : [k as number]).map((i) => labelsOf(q)[i]).join(', ')
}
export function responseText(q: Question, r: Response): string {
  if (!isAttempted(q, r)) return '—'
  if (q.type === 'nat') return String(r)
  return (Array.isArray(r) ? [...r].sort() : [r as number]).map((i) => labelsOf(q)[i]).join(', ')
}
