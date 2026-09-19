import type { Key, NegFrac, Question, Response } from './types'

export type Status = 'correct' | 'wrong' | 'unattempted' | 'dropped'
export interface Verdict { status: Status; marks: number }

export const marksOf = (q: Question) => q.marks ?? 1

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

/** Marks the exam would award. MCQ: -marks*neg.mcq when wrong; MSQ/NAT use neg.msq/neg.nat (default 0). */
export function evaluate(q: Question, r: Response, neg: NegFrac = q.meta?.negative_fraction ?? {}): Verdict {
  if (q.dropped) return { status: 'dropped', marks: 0 }
  if (!isAttempted(q, r)) return { status: 'unattempted', marks: 0 }
  if (isCorrect(q, r)) return { status: 'correct', marks: marksOf(q) }
  const m = marksOf(q) * (neg[q.type] ?? 0)
  return { status: 'wrong', marks: m ? -m : 0 }
}

export interface Tally { attempted: number; correct: number; wrong: number; unattempted: number; dropped: number; earned: number; negative: number; score: number; max: number; count: number }
const tally = (): Tally => ({ attempted: 0, correct: 0, wrong: 0, unattempted: 0, dropped: 0, earned: 0, negative: 0, score: 0, max: 0, count: 0 })

/** Score a full paper. Returns per-question verdicts plus totals overall and per section. */
export function scorePaper(qs: Question[], responses: Record<string, Response>, neg: NegFrac = {}) {
  const total = tally(), sections: Record<string, Tally> = {}
  const per = qs.map((q) => {
    const v = evaluate(q, responses[q.id], neg)
    for (const t of [total, (sections[q.section ?? ''] ??= tally())]) {
      t.count++
      if (v.status === 'dropped') { t.dropped++; continue }
      t.max += marksOf(q)
      t[v.status]++
      if (v.status !== 'unattempted') t.attempted++
      if (v.marks > 0) t.earned += v.marks
      else t.negative += v.marks
      t.score += v.marks
    }
    return { q, ...v }
  })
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
  return (Array.isArray(k) ? k : [k as number]).map((i) => 'ABCDEFGH'[i]).join(', ')
}
export function responseText(q: Question, r: Response): string {
  if (!isAttempted(q, r)) return '—'
  if (q.type === 'nat') return String(r)
  return (Array.isArray(r) ? [...r].sort() : [r as number]).map((i) => 'ABCDEFGH'[i]).join(', ')
}
