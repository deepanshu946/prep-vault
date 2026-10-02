/**
 * Test series: turning a test (ready-made from content/tests/<exam>.json, or built by the student) into the document the mock player
 * runs, and building a student's own test. Everything here is pure (no network), so it is tested in customTest.test.ts.
 * A started test is stored on the MockSession (`custom`): the exact question ids, so Resume / Results / Retake never change.
 */
import { matchesAtt, type AttFilter, type QInfo } from './practiceFilters'
import { fmtMarks } from './scoring'
import { totalMinutes } from './sectional'
import type { ContentFile, CustomRun, MockSession, PaperEntry, PoolFile, PoolRow, QType, Question, Section, TestDef, TestKind, TestSection } from './types'

export const isCustom = (m: { file: string }) => m.file.startsWith('custom/')
export const KIND_LABEL: Record<TestKind, string> = { full: 'Full-length', mini: 'Mini mock', topic: 'Topic', mix: 'Mixed topics', own: 'Own test' }
/** How the dashboard groups kinds: full-length (incl. mini mocks), topic (incl. mixed topics), own. */
export type TestGroup = 'full' | 'topic' | 'own'
export const GROUP_LABEL: Record<TestGroup, string> = { full: 'Full', topic: 'Topic', own: 'Own' }
export const groupOf = (k: TestKind): TestGroup => (k === 'full' || k === 'mini' ? 'full' : k === 'own' ? 'own' : 'topic')
export const TYPES: QType[] = ['mcq', 'msq', 'nat']
export const TYPE_LABEL: Record<QType, string> = { mcq: 'Single correct', msq: 'One or more correct', nat: 'Numerical' }

const at = (v: number | number[], i: number) => (Array.isArray(v) ? v[i] ?? v[v.length - 1] ?? 0 : v)
export const marksAt = (s: TestSection, i: number) => at(s.marks, i)
export const negAt = (s: TestSection, i: number) => at(s.negative, i)
export const totalMarks = (sections: TestSection[]) => sections.reduce((t, s) => t + s.qids.reduce((u, _, i) => u + marksAt(s, i), 0), 0)
export const countOf = (sections: TestSection[]) => sections.reduce((t, s) => t + s.qids.length, 0)
export const allQids = (run: CustomRun) => run.sections.flatMap((s) => s.qids)
/** Marking of one section as shown on the intro: "+4" / "−1" (several values joined with "or"), "0" when a wrong answer costs nothing. */
export function sectionRule(s: TestSection) {
  const uniq = (xs: number[]) => [...new Set(xs)].sort((a, b) => b - a)
  const plus = uniq(s.qids.map((_, i) => marksAt(s, i))), minus = uniq(s.qids.map((_, i) => negAt(s, i)))
  return { correct: plus.map((n) => `+${fmtMarks(n)}`).join(' or '), wrong: minus.every((n) => !n) ? '0' : minus.map((n) => (n ? `−${fmtMarks(n)}` : '0')).join(' or ') }
}

/** The run (what is stored on the session) for a ready-made test. */
export const runFromDef = (d: TestDef): CustomRun => ({
  kind: d.kind, testId: d.id, sections: d.sections, duration_min: d.duration_min, interface: d.interface, option_labels: d.option_labels, chapters: d.chapters,
  marking: d.pattern === 'practice' ? 'practice' : 'paper',
})

/** A new session for `run`, starting at `now`. A ready-made test keeps one file per test (so status and best score follow the test); an own test gets its own. */
export function newSession(exam: string, run: CustomRun, title: string, now = Date.now()): MockSession {
  const name = run.testId ?? `own-${now}`
  return {
    id: `${exam}-${name}-${now}`, file: `custom/${exam}/${name}`, exam, year: new Date(now).getFullYear(), title,
    startedAt: now, endsAt: now + totalMinutes(run.sections.filter((s) => s.qids.length), run.duration_min) * 60000, answers: {}, marked: [], visited: [], timeMs: {}, cur: 0, custom: run,
  }
}

/** The ids of a test's questions the server did not send (removed from the bank after the test was made) are skipped, and counted. */
export interface TestDoc { doc: ContentFile; missing: number }

/** The document the mock player runs: the fetched questions placed in the test's sections and numbered, with the test's own marking. */
export function buildDoc(exam: string, run: CustomRun, fetched: Question[], title = 'Test series'): TestDoc {
  const byId = new Map(fetched.map((q) => [q.id, q]))
  const sections: Section[] = run.sections.map((s) => ({
    id: s.id, name: s.name, type: s.type, ...(s.group ? { group: s.group } : {}), ...(s.attempt_limit ? { attempt_limit: s.attempt_limit } : {}), ...(s.duration_min ? { duration_min: s.duration_min } : {}), count: s.qids.length,
  }))
  const meta = { source: title, exam, duration_min: run.duration_min, total_marks: totalMarks(run.sections), sections, negative_fraction: {}, ...(run.interface ? { interface: run.interface } : {}), ...(run.option_labels ? { option_labels: run.option_labels } : {}) }
  const questions: Question[] = []
  let missing = 0
  for (const s of run.sections) {
    s.qids.forEach((id, i) => {
      const q = byId.get(id)
      if (!q) { missing++; return }
      // each question keeps its own source info (licence, year); the test decides its section, number, marks and negative marks
      questions.push({ ...q, section: s.id, number: questions.length + 1, marks: marksAt(s, i), negative: negAt(s, i), meta: { ...q.meta, ...meta, source: q.meta?.source ?? title } })
    })
  }
  return { doc: { meta, questions }, missing }
}

/** Marks and negative marks a student's own test uses, per question type: the exam's latest paper. Exams with no paper: +1, no negative. */
export type Marking = Record<QType, { marks: number; negative: number }>
export function examMarking(papers: PaperEntry[], exam: string): Marking {
  const paper = latestPaper(papers, exam)
  const base: Marking = { mcq: { marks: 1, negative: 0 }, msq: { marks: 1, negative: 0 }, nat: { marks: 1, negative: 0 } }
  if (!paper) return base
  const flat = Math.max(1, Math.round(paper.total_marks / Math.max(1, paper.count))) // papers with no section list: the average marks of a question
  for (const t of TYPES) {
    const sec = paper.sections.find((s) => s.type === t)
    const marks = sec?.marks?.length ? sec.marks[Math.floor(sec.marks.length / 2)] : flat
    const negative = sec?.negative?.length ? sec.negative[0] : +(marks * (paper.negative_fraction[t] ?? 0)).toFixed(4)
    base[t] = { marks, negative }
  }
  return base
}
export const latestPaper = (papers: PaperEntry[], exam: string) =>
  papers.filter((p) => p.exam === exam).sort((a, b) => (b.date ?? `${b.year}`).localeCompare(a.date ?? `${a.year}`))[0]
/** A sensible time limit for `n` questions: the exam's own pace (minutes per question in its latest paper), in whole 5-minute steps, at least 5. */
export function suggestMinutes(papers: PaperEntry[], exam: string, n: number): number {
  const p = latestPaper(papers, exam)
  const pace = p?.duration_min && p.count ? p.duration_min / p.count : 1.5
  return Math.max(5, Math.round((n * pace) / 5) * 5)
}

// ---------------------------------------------------------------- the builder
export type Source = 'bank' | 'pyq' | 'both'
/** What the student has done with a question: the Practice filters, plus 'wrong' = answered wrongly at least once. */
export type BuildAtt = AttFilter | 'wrong'
export const BUILD_ATT_LABELS: Record<BuildAtt, string> = { never: 'Never tried', wrong: 'Wrong before', slow: 'Slow for me', once: 'Tried once', many: 'Tried 2+ times', relearned: 'Wrong before, right now' }
export interface BuildSection { name: string; chapters: string[]; types: QType[]; count: number }
export interface BuildSpec { source: Source; att: BuildAtt | ''; sections: BuildSection[] }
export interface PoolQ { id: string; type: QType; kind: 'bank' | 'pyq'; year: number; chapter: string }
const TYPE_AT: QType[] = ['mcq', 'msq', 'nat']
const row = (chapter: string, r: PoolRow): PoolQ => ({ id: r[0], type: TYPE_AT[r[1]], kind: r[2] ? 'pyq' : 'bank', year: r[3], chapter })

/** What the student may use: `open` (when given) limits the pool to those ids, the free-preview questions of a viewer who has not unlocked the exam. */
export interface PickContext { open?: Set<string>; info?: Map<string, QInfo>; avgMs?: Map<string, number> }

/** The questions a section can draw on, in pool order. */
export function candidates(pool: PoolFile, sec: Pick<BuildSection, 'chapters' | 'types'>, spec: Pick<BuildSpec, 'source' | 'att'>, ctx: PickContext = {}): PoolQ[] {
  const out: PoolQ[] = []
  for (const ch of sec.chapters) {
    for (const r of pool[ch] ?? []) {
      const q = row(ch, r)
      if (sec.types.length && !sec.types.includes(q.type)) continue
      if (spec.source !== 'both' && q.kind !== (spec.source === 'pyq' ? 'pyq' : 'bank')) continue
      if (ctx.open && !ctx.open.has(q.id)) continue
      if (spec.att && ctx.info && !(spec.att === 'wrong' ? !!ctx.info.get(q.id)?.wrongEver : matchesAtt({ id: q.id, subject: ch.split('/')[0], chapter: ch.split('/')[1] } as Question, spec.att, ctx.info, ctx.avgMs ?? new Map()))) continue
      out.push(q)
    }
  }
  return out
}

/** Small deterministic hash, so one seed always gives one pick. */
export const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }

/** Picks each section's questions (a random choice per seed; a question is never used twice). `got[i]` can be smaller than the asked count: the pool ran out. */
export function pickForBuild(spec: BuildSpec, pool: PoolFile, seed: string, ctx: PickContext = {}): PoolQ[][] {
  const taken = new Set<string>()
  return spec.sections.map((s) => {
    const free = candidates(pool, s, spec, ctx).filter((q) => !taken.has(q.id)).sort((a, b) => hash(seed + a.id) - hash(seed + b.id))
    const got = free.slice(0, Math.max(0, s.count))
    got.forEach((q) => taken.add(q.id))
    return got
  })
}

/** The run for a student's own test, from what was picked. Empty sections are left out. */
export function buildRun(spec: BuildSpec, picks: PoolQ[][], marking: Marking, minutes: number, negative: boolean, chapterName: (id: string) => string): CustomRun {
  const sections: TestSection[] = []
  spec.sections.forEach((s, i) => {
    const qs = picks[i]
    if (!qs?.length) return
    const main = (['mcq', 'msq', 'nat'] as QType[]).sort((a, b) => qs.filter((q) => q.type === b).length - qs.filter((q) => q.type === a).length)[0]
    sections.push({
      id: `s${sections.length + 1}`, name: s.name || chapterName(s.chapters[0]), type: main, qids: qs.map((q) => q.id),
      marks: qs.map((q) => marking[q.type].marks), negative: qs.map((q) => (negative ? marking[q.type].negative : 0)),
    })
  })
  const chapters = [...new Set(picks.flat().map((q) => q.chapter))]
  return { kind: 'own', sections, duration_min: Math.max(5, Math.round(minutes)), chapters }
}

/** A retry test: the questions answered wrongly or skipped in a finished test, in the same sections with the same marking. */
export function retryRun(run: CustomRun, ids: Set<string>): CustomRun {
  const sections = run.sections.map((s) => {
    const keep = s.qids.map((id, i) => [id, i] as const).filter(([id]) => ids.has(id))
    return { ...s, id: s.id, attempt_limit: undefined, duration_min: undefined, qids: keep.map(([id]) => id), marks: keep.map(([, i]) => marksAt(s, i)), negative: keep.map(([, i]) => negAt(s, i)) }
  }).filter((s) => s.qids.length)
  return { kind: 'own', sections, duration_min: Math.max(5, Math.round((run.duration_min * countOf(sections)) / Math.max(1, countOf(run.sections)) / 5) * 5), interface: run.interface, option_labels: run.option_labels, chapters: run.chapters }
}

