/**
 * Free-preview rules for the per-exam paywall. Computed entirely client-side from content already
 * loaded (paper metadata, loaded questions) — no backend change needed, and it adapts automatically
 * to new exams/papers/questions as they're added. This is the optimistic prediction that keeps the UI instant;
 * the ground truth is the server (RLS + worker/index.ts), which never sends locked content. Keep these rules in
 * sync with `free_flags` in tools/publish_supabase.py. Who owns what comes from GET /api/me (see `Access`).
 */
import { examsOf } from './content'
import { groupBy } from './stats'
import type { Access, PaperEntry, Question } from './types'

/** Oldest N past-paper mocks per exam are free to attempt in full. */
export const FREE_MOCKS_PER_EXAM = 2
/** First K questions of each chapter (in load order) are free per exam, pyq or bank alike. */
export const FREE_QUESTIONS_PER_CHAPTER = 2
/** Every new verified account gets full access to every exam for this long. */
export const TRIAL_DAYS = 7
/** Price in rupees by how many exams one payment unlocks. Only these pack sizes are sold. Display only: the server
 * (PACK_PRICE_INR in worker/index.ts) sets the real amount, so keep the two identical. */
export const PACK_PRICE_INR: Record<number, number> = { 1: 99, 2: 149, 4: 199 }
export const PACK_SIZES = [1, 2, 4]
export const UNLOCK_PRICE_INR = PACK_PRICE_INR[1]

const paperDate = (p: PaperEntry) => Date.parse(p.date ?? `${p.year}-01-01`) || p.year

/** Which papers of one exam are free mocks (file -> true). */
export function freeMockFiles(papers: PaperEntry[], exam: string): Set<string> {
  const own = papers.filter((p) => p.exam === exam).sort((a, b) => paperDate(a) - paperDate(b))
  // never give away ALL of an exam's papers (an exam with 1-2 papers would be 100% free). MUST equal free_flags in tools/publish_supabase.py.
  return new Set(own.slice(0, Math.max(0, Math.min(FREE_MOCKS_PER_EXAM, own.length - 1))).map((p) => p.file))
}

export const NO_ACCESS: Access = { exams: [], trialEndsAt: 0 }
export const onTrial = (a: Access, now = Date.now()) => a.trialEndsAt > now
export const trialDaysLeft = (a: Access, now = Date.now()) => Math.max(0, Math.ceil((a.trialEndsAt - now) / 86400000))
/** Full access to one exam: bought it, or the trial is running (the trial covers every exam). */
export const hasFullAccess = (a: Access, exam: string, now = Date.now()) => a.exams.includes(exam) || onTrial(a, now)

export function isMockUnlocked(papers: PaperEntry[], exam: string, file: string, access: Access): boolean {
  return hasFullAccess(access, exam) || freeMockFiles(papers, exam).has(file)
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

/** A question is unlocked if the viewer has full access to any exam it belongs to, or it's free-preview under any of them.
 * `freeIdsByExam` is precomputed per exam (see `freeQuestionIds`) — one call per exam encountered, not per question. */
export function isQuestionUnlocked(q: Question, access: Access, freeIdsByExam: Map<string, Set<string>>): boolean {
  if (q.locked) return false // the server already withheld it, whatever the prediction below says
  const exams = examsOf(q)
  if (exams.some((e) => hasFullAccess(access, e))) return true
  return exams.some((e) => freeIdsByExam.get(e)?.has(q.id))
}

/** The exam to send someone to unlock, for a question that isn't free — prefers the given context exam. */
export function unlockExamFor(q: Question, contextExam?: string): string | undefined {
  const exams = examsOf(q)
  return (contextExam && exams.includes(contextExam) ? contextExam : exams[0])
}

/** The trial ran and is over, and this exam wasn't bought: locked content here should explain that, not just redirect. */
export const trialEndedFor = (a: Access, exam: string, now = Date.now()) => a.trialEndsAt > 0 && !onTrial(a, now) && !a.exams.includes(exam)

export const UPSELL_KEY = 'qb:upsell-shown'
const UPSELL_EVERY_MS = 86400000
/** The trial-ended popup: once the trial is over and the student's exam isn't bought, at most once every 24 hours. */
export function shouldShowUpsell(access: Access, exam: string | null, lastShown: number, now = Date.now()): boolean {
  return !!exam && trialEndedFor(access, exam, now) && now - lastShown >= UPSELL_EVERY_MS
}
