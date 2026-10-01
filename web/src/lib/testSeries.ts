/** Test series numbers for the Tests page and the Dashboard section: what a student has done in tests, per exam. Pure, tested in testSeries.test.ts. */
import { GROUP_LABEL, groupOf, isCustom, type TestGroup } from './customTest'
import { paperState, type MockStatus } from './mockList'
import { acc, groupBy } from './stats'
import type { Attempt, MockSession, TestDef } from './types'

export const testFile = (exam: string, testId: string) => `custom/${exam}/${testId}`
/** Submitted Test series attempts (with a result) for one exam, oldest first. */
export const doneRuns = (mocks: MockSession[], exam?: string) =>
  mocks.filter((m) => isCustom(m) && m.submittedAt && m.result && (!exam || m.exam === exam)).sort((a, b) => a.submittedAt! - b.submittedAt!)
/** Questions answered inside Test series tests (their attempts carry the test's file). */
export const testAttempts = (attempts: Attempt[], exam?: string) => attempts.filter((a) => a.file.startsWith('custom/') && (!exam || a.exams.includes(exam)))

export const scorePct = (m: MockSession) => Math.max(0, (100 * m.result!.score) / Math.max(1, m.result!.total))
const mean = (xs: number[]) => (xs.length ? xs.reduce((s, v) => s + v, 0) / xs.length : null)

export interface SeriesStats { taken: number; avg: number | null; best: number | null; accuracy: number | null; timeUsed: number | null; negative: number }
/** The numbers on the summary strip: tests taken, average and best score (% of the maximum), accuracy over answered questions, share of the time limit used, marks lost. */
export function seriesStats(runs: MockSession[]): SeriesStats {
  const right = runs.reduce((s, m) => s + m.result!.correct, 0), wrong = runs.reduce((s, m) => s + m.result!.wrong, 0)
  return {
    taken: runs.length, avg: mean(runs.map(scorePct)), best: runs.length ? Math.max(...runs.map(scorePct)) : null,
    accuracy: right + wrong ? (100 * right) / (right + wrong) : null,
    timeUsed: mean(runs.map((m) => (100 * (m.submittedAt! - m.startedAt)) / Math.max(1, m.endsAt - m.startedAt))),
    negative: runs.reduce((s, m) => s + Math.abs(m.result!.negative), 0),
  }
}

/** The same numbers split into Full / Topic / Own, for the Dashboard table. Groups with no test are left out. */
export function byGroup(runs: MockSession[]) {
  const by = groupBy(runs, (m) => groupOf(m.custom!.kind))
  return (['full', 'topic', 'own'] as TestGroup[]).filter((g) => by.has(g)).map((g) => ({ group: g, label: GROUP_LABEL[g], ...seriesStats(by.get(g)!) }))
}

/** Per chapter accuracy of the questions answered in tests, weakest first (chapters with fewer than `min` answers are left out). */
export function weakChapters(attempts: Attempt[], min = 5) {
  return [...groupBy(attempts, (a) => `${a.subject}/${a.chapter}`)]
    .map(([key, list]) => ({ key, subject: list[0].subject, chapter: list[0].chapter, n: list.length, acc: acc(list)! }))
    .filter((c) => c.n >= min).sort((a, b) => a.acc - b.acc)
}

/** What to suggest next: the first full-length (or mini) test not yet tried, and the next untried topic test of the chapter the student is weakest at. */
export function nextUp(defs: TestDef[], mocks: MockSession[], exam: string, attempts: Attempt[]) {
  const fresh = (d: TestDef) => paperState(mocks, testFile(exam, d.id)).status === 'new'
  const full = defs.find((d) => (d.kind === 'full' || d.kind === 'mini') && fresh(d)) ?? null
  const weak = weakChapters(testAttempts(attempts, exam).concat(attempts.filter((a) => a.mode === 'practice' && a.exams.includes(exam))), 5)
  for (const w of weak) {
    const topic = defs.find((d) => d.kind === 'topic' && d.chapter === w.key && fresh(d))
    if (topic) return { full, topic, weak: w }
  }
  return { full, topic: null, weak: null }
}

/** How many ready-made tests of each kind the student has finished, out of those on offer. */
export function progressOf(defs: TestDef[], mocks: MockSession[], exam: string) {
  const done = (d: TestDef) => paperState(mocks, testFile(exam, d.id)).status === 'done'
  const full = defs.filter((d) => d.kind === 'full' || d.kind === 'mini'), topic = defs.filter((d) => d.kind === 'topic' || d.kind === 'mix')
  return { full: { done: full.filter(done).length, total: full.length }, topic: { done: topic.filter(done).length, total: topic.length } }
}

/** The number of questions in the bank at which the first full-length test appears (same curve as tools/build_tests.py), for the "growing set" card. */
export function questionsForFirstFullTest(paperSize: number) {
  const EXP = 0.7, K = 3, CAP = 0.3
  return Math.ceil(Math.max(paperSize / CAP, (paperSize / K) ** (1 / EXP)))
}

export type TestSort = 'number' | 'score' | 'new'
export const TEST_SORT_LABELS: Record<TestSort, string> = { number: 'Test number', score: 'My best score', new: 'Not attempted first' }
export interface TestQuery { q: string; status: MockStatus | 'locked' | ''; sort: TestSort }
/** Search (title), status and sort for the test grid, like the Mock tests page. `locked`: whether the viewer cannot start a test (no access to the exam). */
export function filterTests(defs: TestDef[], query: TestQuery, mocks: MockSession[], exam: string, locked: boolean): TestDef[] {
  const needle = query.q.trim().toLowerCase(), st = (d: TestDef) => paperState(mocks, testFile(exam, d.id))
  const out = defs.filter((d) => {
    if (needle && !d.title.toLowerCase().includes(needle) && !String(defs.indexOf(d) + 1).startsWith(needle)) return false
    if (query.status === 'locked') return locked
    if (query.status) return st(d).status === query.status
    return true
  })
  const order = new Map(defs.map((d, i) => [d.id, i]))
  const cmp: Record<TestSort, (a: TestDef, b: TestDef) => number> = {
    number: (a, b) => order.get(a.id)! - order.get(b.id)!,
    score: (a, b) => (st(b).best ?? -1) - (st(a).best ?? -1) || order.get(a.id)! - order.get(b.id)!,
    new: (a, b) => Number(st(b).status === 'new') - Number(st(a).status === 'new') || order.get(a.id)! - order.get(b.id)!,
  }
  return out.sort(cmp[query.sort])
}
