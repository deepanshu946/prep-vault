import { describe, expect, it } from 'vitest'
import { byGroup, doneRuns, filterTests, nextUp, progressOf, questionsForFirstFullTest, scorePct, seriesStats, testAttempts, testFile, weakChapters } from './testSeries'
import type { Attempt, CustomRun, MockSession, TestDef } from './types'

const run = (kind: CustomRun['kind']): CustomRun => ({ kind, sections: [], duration_min: 60, chapters: [] })
const session = (id: string, file: string, kind: CustomRun['kind'], score: number, total: number, extra: Partial<MockSession> = {}): MockSession => ({
  id, file, exam: 'x', year: 2026, title: id, startedAt: 0, endsAt: 100, answers: {}, marked: [], visited: [], timeMs: {}, cur: 0, custom: run(kind),
  submittedAt: 50, result: { score, total, earned: score, negative: -4, correct: 8, wrong: 2, unattempted: 0 }, ...extra,
})
const def = (id: string, kind: TestDef['kind'], chapter?: string): TestDef => ({ id, kind, title: id, added: '2026-10-01', duration_min: 60, n: 10, sections: [], chapters: chapter ? [chapter] : [], chapter })
const att = (chapter: string, ok: boolean, file = 'custom/x/full-1', mode: Attempt['mode'] = 'mock'): Attempt => ({ qid: Math.random().toString(), file, subject: 'phy', chapter, subtopic: 's', exams: ['x'], ok, at: 1, ms: 1, mode })

describe('stats', () => {
  const runs = [session('a', testFile('x', 'full-1'), 'full', 60, 100), session('b', testFile('x', 'topic-1'), 'topic', 90, 100, { endsAt: 200 })]
  it('summarises tests taken', () => {
    const s = seriesStats(runs)
    expect(s.taken).toBe(2); expect(s.avg).toBe(75); expect(s.best).toBe(90)
    expect(s.accuracy).toBe(80) // 16 right, 4 wrong
    expect(s.timeUsed).toBe(37.5) // 50% of 100 and 25% of 200
    expect(s.negative).toBe(8)
  })
  it('is empty-safe', () => {
    expect(seriesStats([])).toEqual({ taken: 0, avg: null, best: null, accuracy: null, timeUsed: null, negative: 0 })
  })
  it('a negative score counts as 0%', () => { expect(scorePct(session('n', 'custom/x/a', 'own', -5, 100))).toBe(0) })
  it('splits by kind and leaves empty kinds out', () => {
    expect(byGroup(runs).map((g) => [g.label, g.taken])).toEqual([['Full', 1], ['Topic', 1]])
  })
  it('doneRuns keeps only finished Test series attempts of the exam', () => {
    const mocks = [...runs, session('pyq', 'pyq/x/2020.json', 'full', 1, 2, { custom: undefined }), session('open', 'custom/x/z', 'full', 0, 1, { submittedAt: undefined, result: undefined }), session('other', 'custom/y/q', 'full', 1, 2, { exam: 'y' })]
    expect(doneRuns(mocks, 'x').map((m) => m.id)).toEqual(['a', 'b'])
  })
})

describe('what to do next', () => {
  const defs = [def('full-1', 'full'), def('full-2', 'full'), def('topic-phy-c1-1', 'topic', 'phy/c1'), def('topic-phy-c1-2', 'topic', 'phy/c1'), def('topic-phy-c2-1', 'topic', 'phy/c2')]
  const mocks = [session('a', testFile('x', 'full-1'), 'full', 60, 100), session('t', testFile('x', 'topic-phy-c1-1'), 'topic', 50, 100)]
  it('suggests the first full test not tried, and the next topic test of the weakest chapter', () => {
    const attempts = [...Array.from({ length: 6 }, () => att('c1', false)), ...Array.from({ length: 6 }, () => att('c2', true))]
    const n = nextUp(defs, mocks, 'x', attempts)
    expect(n.full?.id).toBe('full-2')
    expect(n.weak?.key).toBe('phy/c1')
    expect(n.topic?.id).toBe('topic-phy-c1-2') // test 1 of that chapter is done
  })
  it('has no topic suggestion before there is enough data', () => {
    expect(nextUp(defs, mocks, 'x', []).topic).toBeNull()
  })
  it('counts progress through the ready-made set', () => {
    expect(progressOf(defs, mocks, 'x')).toEqual({ full: { done: 1, total: 2 }, topic: { done: 1, total: 3 } })
  })
})

describe('weak chapters', () => {
  it('lists the weakest first and ignores chapters with too few answers', () => {
    const w = weakChapters([...Array.from({ length: 5 }, () => att('a', true)), ...Array.from({ length: 5 }, (_, i) => att('b', i < 2)), att('c', false)])
    expect(w.map((x) => x.chapter)).toEqual(['b', 'a'])
  })
  it('testAttempts keeps only answers given inside tests', () => {
    expect(testAttempts([att('a', true), att('a', true, 'pyq/x/2020.json')], 'x')).toHaveLength(1)
  })
})

describe('growth', () => {
  it('says how many bank questions the first full test needs', () => {
    expect(questionsForFirstFullTest(180)).toBe(600)
    expect(questionsForFirstFullTest(65)).toBe(217)
  })
})

describe('filterTests', () => {
  const defs = [def('full-1', 'full'), def('full-2', 'full'), def('full-3', 'full')]
  const mocks = [session('a', testFile('x', 'full-1'), 'full', 60, 100), session('b', testFile('x', 'full-3'), 'full', 90, 100)]
  const q = (over = {}) => ({ q: '', status: '' as const, sort: 'number' as const, ...over })
  it('filters by status', () => {
    expect(filterTests(defs, q({ status: 'done' }), mocks, 'x', false).map((d) => d.id)).toEqual(['full-1', 'full-3'])
    expect(filterTests(defs, q({ status: 'new' }), mocks, 'x', false).map((d) => d.id)).toEqual(['full-2'])
  })
  it('searches by title or number', () => {
    expect(filterTests(defs, q({ q: 'full-2' }), mocks, 'x', false)).toHaveLength(1)
    expect(filterTests(defs, q({ q: '3' }), mocks, 'x', false).map((d) => d.id)).toEqual(['full-3'])
  })
  it('sorts by best score and by not attempted first', () => {
    expect(filterTests(defs, q({ sort: 'score' }), mocks, 'x', false).map((d) => d.id)).toEqual(['full-3', 'full-1', 'full-2'])
    expect(filterTests(defs, q({ sort: 'new' }), mocks, 'x', false).map((d) => d.id)).toEqual(['full-2', 'full-1', 'full-3'])
  })
  it('"locked" shows everything when the viewer has no access, nothing otherwise', () => {
    expect(filterTests(defs, q({ status: 'locked' }), mocks, 'x', true)).toHaveLength(3)
    expect(filterTests(defs, q({ status: 'locked' }), mocks, 'x', false)).toHaveLength(0)
  })
})
