/**
 * Free-preview rules for the per-exam paywall. Computed entirely client-side from content already
 * loaded (paper metadata, loaded questions) — no backend change needed, and it adapts automatically
 * to new exams/papers/questions as they're added. This is a UI-level gate for now: real enforcement
 * (RLS + a proxy function so unowned content never reaches the browser) is a separate, later phase —
 * see the paywall groundwork plan. `buyExam`/`entitlements` already writes through the same profile
 * path a real payment webhook will use, so wiring in a real gateway later doesn't change this file.
 */
import { examsOf } from './content'
import { groupBy } from './stats'
import type { PaperEntry, Question } from './types'

/** Oldest N past-paper mocks per exam are free to attempt in full. */
export const FREE_MOCKS_PER_EXAM = 2
/** First K questions of each chapter (in load order) are free per exam, pyq or bank alike. */
export const FREE_QUESTIONS_PER_CHAPTER = 5
/** ponytail: placeholder price, same for every exam — replace with a real per-exam price once pricing is decided. */
export const UNLOCK_PRICE_INR = 499

const paperDate = (p: PaperEntry) => Date.parse(p.date ?? `${p.year}-01-01`) || p.year

/** Which papers of one exam are free mocks (file -> true). */
export function freeMockFiles(papers: PaperEntry[], exam: string): Set<string> {
  const own = papers.filter((p) => p.exam === exam).sort((a, b) => paperDate(a) - paperDate(b))
  return new Set(own.slice(0, FREE_MOCKS_PER_EXAM).map((p) => p.file))
}

export function isMockUnlocked(papers: PaperEntry[], exam: string, file: string, owned: string[]): boolean {
  return owned.includes(exam) || freeMockFiles(papers, exam).has(file)
}

/** Ids of the free-preview questions in `list`, for one exam — first K per chapter, in the list's existing order. */
export function freeQuestionIds(list: Question[], exam: string): Set<string> {
  const ids = new Set<string>()
  const byChapter = groupBy(list, (q) => `${q.subject}/${q.chapter}`)
  for (const [, qs] of byChapter) {
    let n = 0
    for (const q of qs) {
      if (!examsOf(q).includes(exam)) continue
      if (n >= FREE_QUESTIONS_PER_CHAPTER) break
      ids.add(q.id); n++
    }
  }
  return ids
}

/** A question is unlocked if the viewer owns any exam it belongs to, or it's free-preview under any of them.
 * `freeIdsByExam` is precomputed per exam (see `freeQuestionIds`) — one call per exam encountered, not per question. */
export function isQuestionUnlocked(q: Question, owned: string[], freeIdsByExam: Map<string, Set<string>>): boolean {
  const exams = examsOf(q)
  if (exams.some((e) => owned.includes(e))) return true
  return exams.some((e) => freeIdsByExam.get(e)?.has(q.id))
}

/** The exam to send someone to unlock, for a question that isn't free — prefers the given context exam. */
export function unlockExamFor(q: Question, contextExam?: string): string | undefined {
  const exams = examsOf(q)
  return (contextExam && exams.includes(contextExam) ? contextExam : exams[0])
}
