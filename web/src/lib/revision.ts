import { chapterOf } from './content'
import { DAY } from './stats'
import type { Attempt, Bookmark, Note, Taxonomy } from './types'

/** Days until a question comes back: after a wrong answer (or a bookmark), then after each correct re-attempt. A 4th correct one clears it. */
export const GAPS_DAYS = [1, 3, 7, 21]

export interface Due { qid: string; subject: string; chapter: string; exams: string[]; stage: number; dueAt: number }

/** Questions to revise, from the attempt history and current bookmarks. A wrong answer or a bookmark starts the ladder (due in 1 day);
 * each correct answer after that moves it up a rung (3, 7, 21 days) and the 4th clears it; a wrong answer starts over. */
export function revisionQueue(attempts: Attempt[], bookmarks: Bookmark[], notes: Note[] = []): Due[] {
  type Ev = { at: number; kind: 'ok' | 'bad' | 'bm'; subject: string; chapter: string; exams: string[] }
  const byQ = new Map<string, Ev[]>()
  const add = (qid: string, e: Ev) => { const l = byQ.get(qid); if (l) l.push(e); else byQ.set(qid, [e]) }
  for (const a of attempts) add(a.qid, { at: a.at, kind: a.ok ? 'ok' : 'bad', subject: a.subject, chapter: a.chapter, exams: a.exams })
  for (const n of notes) if (n.tags.length) add(n.qid, { at: n.at, kind: 'bm', subject: n.subject, chapter: n.chapter, exams: [] }) // "confused" / "revisit" count like a bookmark
  for (const b of bookmarks) add(b.qid, { at: b.at, kind: 'bm', subject: b.subject, chapter: b.chapter, exams: [] })
  const out: Due[] = []
  for (const [qid, evs] of byQ) {
    let stage = -1, dueAt = 0, exams: string[] = []
    for (const e of evs.sort((a, b) => a.at - b.at)) {
      if (e.exams.length) exams = e.exams
      if (e.kind === 'bad' || (e.kind === 'bm' && stage < 0)) { stage = 0; dueAt = e.at + GAPS_DAYS[0] * DAY }
      else if (e.kind === 'ok' && stage >= 0) {
        stage++
        if (stage >= GAPS_DAYS.length) stage = -1
        else dueAt = e.at + GAPS_DAYS[stage] * DAY
      }
    }
    if (stage >= 0) out.push({ qid, subject: evs[0].subject, chapter: evs[0].chapter, exams, stage, dueAt })
  }
  return out.sort((a, b) => a.dueAt - b.dueAt)
}

/** Does this queue item belong to `exam`? Attempts know their exams; a bookmark-only question falls back to the chapter's exams. */
export const inExam = (d: Due, tax: Taxonomy, exam: string) =>
  d.exams.length ? d.exams.includes(exam) : !!chapterOf(tax, d.subject, d.chapter).chapter?.exams.includes(exam)

/** Chapters with questions due now, most due first. */
export function dueByChapter(queue: Due[], now = Date.now()) {
  const m = new Map<string, { subject: string; chapter: string; n: number }>()
  for (const d of queue) {
    if (d.dueAt > now) continue
    const k = `${d.subject}/${d.chapter}`, c = m.get(k)
    if (c) c.n++; else m.set(k, { subject: d.subject, chapter: d.chapter, n: 1 })
  }
  return [...m.values()].sort((a, b) => b.n - a.n)
}
