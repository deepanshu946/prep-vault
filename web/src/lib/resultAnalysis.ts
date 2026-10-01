import type { Status } from './scoring'
import type { MockSession, Question } from './types'

interface Per { q: Question; status: Status; marks: number }

/** Accuracy per chapter of one paper: what you got right, wrong and skipped. Dropped questions are ignored. Weakest first. */
export function byTopic(per: Per[]) {
  const m = new Map<string, { subject: string; chapter: string; right: number; wrong: number; skipped: number }>()
  for (const p of per) {
    if (p.status === 'dropped') continue
    const k = `${p.q.subject}/${p.q.chapter}`, r = m.get(k) ?? { subject: p.q.subject, chapter: p.q.chapter, right: 0, wrong: 0, skipped: 0 }
    if (p.status === 'correct' || p.status === 'partial') r.right++; else if (p.status === 'wrong') r.wrong++; else r.skipped++
    m.set(k, r)
  }
  return [...m.values()].map((r) => ({ ...r, n: r.right + r.wrong + r.skipped, acc: r.right + r.wrong ? r.right / (r.right + r.wrong) : null }))
    .sort((a, b) => (a.acc ?? 1.1) - (b.acc ?? 1.1) || b.n - a.n)
}

/** Time spent per section against a fair share of the paper's duration (its share of the marks). */
export function sectionTime(per: Per[], sections: { id: string; name: string }[], timeMs: Record<string, number>, durationMin: number) {
  const marksOf = (p: Per) => (p.q.dropped ? 0 : p.q.marks ?? 1)
  const total = per.reduce((s, p) => s + marksOf(p), 0) || 1
  return sections.map((sec) => {
    const qs = per.filter((p) => (p.q.section ?? '') === sec.id)
    return { id: sec.id, name: sec.name, usedMs: qs.reduce((s, p) => s + (timeMs[p.q.id] ?? 0), 0), fairMs: (durationMin * 60000 * qs.reduce((s, p) => s + marksOf(p), 0)) / total }
  }).filter((r) => r.fairMs > 0 || r.usedMs > 0)
}

/** The attempt of the same paper submitted just before this one, if any. */
export const previousAttempt = (mocks: MockSession[], s: MockSession) =>
  mocks.filter((m) => m.file === s.file && m.submittedAt && m.result && m.id !== s.id && m.submittedAt < s.submittedAt!).sort((a, b) => b.submittedAt! - a.submittedAt!)[0]
