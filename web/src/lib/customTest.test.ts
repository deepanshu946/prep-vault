import { describe, expect, it } from 'vitest'
import { buildDoc, buildRun, candidates, countOf, examMarking, groupOf, hash, isCustom, newSession, pickForBuild, retryRun, runFromDef, sectionRule, suggestMinutes, totalMarks } from './customTest'
import { scorePaper } from './scoring'
import type { CustomRun, PaperEntry, PoolFile, Question, TestDef } from './types'

const q = (id: string, type: Question['type'] = 'mcq', answer: Question['answer'] = 0): Question => ({ id, subject: 'phy', chapter: 'c', subtopic: 's', type, stem: id, options: ['a', 'b', 'c', 'd'], answer, meta: { source: 'x', exam: undefined } as Question['meta'] })
const run: CustomRun = {
  kind: 'full', testId: 'full-1', duration_min: 30, chapters: ['phy/c'], interface: undefined,
  sections: [
    { id: 'A', name: 'Part A', type: 'mcq', qids: ['a', 'b', 'c'], marks: 4, negative: 1 },
    { id: 'B', name: 'Part B', type: 'nat', qids: ['d', 'e'], marks: [2, 3], negative: 0, attempt_limit: 1 },
  ],
}

describe('buildDoc', () => {
  const fetched = [q('a'), q('b'), q('c'), q('d', 'nat', 5), q('e', 'nat', 7)]
  it('places questions in the test sections, numbers them and applies the test marking', () => {
    const { doc, missing } = buildDoc('x', run, fetched)
    expect(missing).toBe(0)
    expect(doc.questions.map((x) => [x.id, x.section, x.number, x.marks, x.negative])).toEqual([['a', 'A', 1, 4, 1], ['b', 'A', 2, 4, 1], ['c', 'A', 3, 4, 1], ['d', 'B', 4, 2, 0], ['e', 'B', 5, 3, 0]])
    expect(doc.meta.total_marks).toBe(12 + 5)
    expect(doc.meta.sections?.[1].attempt_limit).toBe(1) // "attempt any N" survives, so scorePaper applies it
  })
  it('scores with the test marking: +4 / −1, and only the first N answered of an "attempt any N" section', () => {
    const { doc } = buildDoc('x', run, fetched)
    const { total } = scorePaper(doc.questions, { a: 0, b: 1, c: null, d: 5, e: 7 }, doc.meta.negative_fraction)
    expect(total.score).toBe(4 - 1 + 2) // d counts, e is over the limit
    expect(total.max).toBe(12 + 2)
  })
  it('skips questions the server did not send and says how many', () => {
    const { doc, missing } = buildDoc('x', run, fetched.filter((x) => x.id !== 'b'))
    expect(missing).toBe(1)
    expect(doc.questions.map((x) => x.number)).toEqual([1, 2, 3, 4]) // numbering stays gapless
  })
  it('leaves locked stubs in, for the caller to refuse', () => {
    const { doc } = buildDoc('x', run, [{ ...q('a'), locked: true }, q('b'), q('c'), q('d', 'nat'), q('e', 'nat')])
    expect(doc.questions.some((x) => x.locked)).toBe(true)
  })
  it('counts and totals', () => {
    expect(countOf(run.sections)).toBe(5)
    expect(totalMarks(run.sections)).toBe(17)
  })
})

describe('sectionRule', () => {
  it('shows the marking as the exam prints it', () => {
    expect(sectionRule(run.sections[0])).toEqual({ correct: '+4', wrong: '−1' })
    expect(sectionRule(run.sections[1])).toEqual({ correct: '+3 or +2', wrong: '0' })
    expect(sectionRule({ ...run.sections[0], negative: 1 / 3 }).wrong).toBe('−1/3')
  })
})

describe('sessions', () => {
  it('a ready-made test keeps one file per test; an own test gets its own', () => {
    const a = newSession('neet_ug', run, 'Test 1', 1000), b = newSession('neet_ug', { ...run, kind: 'own', testId: undefined }, 'My test', 2000)
    expect(a.file).toBe('custom/neet_ug/full-1')
    expect(b.file).toBe('custom/neet_ug/own-2000')
    expect(isCustom(a) && isCustom(b)).toBe(true)
    expect(isCustom({ file: 'pyq/neet_ug/2024.json' })).toBe(false)
    expect(a.endsAt - a.startedAt).toBe(30 * 60000)
  })
  it('runFromDef copies a ready-made test and says how it is marked', () => {
    const def: TestDef = { id: 'topic-x-1', kind: 'topic', title: 'T', added: '2026-10-01', duration_min: 20, n: 5, sections: run.sections, chapters: ['phy/c'], pattern: 'practice' }
    expect(runFromDef(def).marking).toBe('practice')
    expect(groupOf('mini')).toBe('full'); expect(groupOf('mix')).toBe('topic'); expect(groupOf('own')).toBe('own')
  })
})

const paper = (over: Partial<PaperEntry> = {}): PaperEntry => ({ exam: 'x', year: 2025, file: 'f', group: 'pyq', name: 'n', count: 90, chapters: [], total_marks: 360, negative_fraction: {}, duration_min: 180, sections: [{ id: 'a', name: 'A', type: 'mcq', marks: [4], negative: [1] }], ...over } as PaperEntry)
describe('marking and time', () => {
  it('takes the marks and negative marks of the latest paper, per type', () => {
    const m = examMarking([paper(), paper({ year: 2020, sections: [{ id: 'a', name: 'A', type: 'mcq', marks: [9], negative: [9] }] })], 'x')
    expect(m.mcq).toEqual({ marks: 4, negative: 1 })
  })
  it('a paper with no sections uses the average marks per question and the negative fraction', () => {
    const m = examMarking([paper({ sections: [], total_marks: 100, count: 65, negative_fraction: { mcq: 1 / 3 } })], 'x')
    expect(m.mcq.marks).toBe(2); expect(m.mcq.negative).toBeCloseTo(2 / 3, 3)
  })
  it('an exam with no paper is +1 and no negative', () => {
    expect(examMarking([], 'x').nat).toEqual({ marks: 1, negative: 0 })
  })
  it('suggests the exam pace in 5-minute steps, at least 5', () => {
    expect(suggestMinutes([paper()], 'x', 45)).toBe(90) // 2 min per question
    expect(suggestMinutes([paper()], 'x', 1)).toBe(5)
    expect(suggestMinutes([], 'x', 20)).toBe(30)
  })
})

// pool: chapter -> rows [id, type, kind, year]
const pool: PoolFile = {
  'phy/c1': [['p1', 0, 0, 0], ['p2', 0, 0, 0], ['p3', 2, 0, 0], ['p4', 0, 1, 2024]],
  'phy/c2': [['p5', 0, 0, 0], ['p6', 1, 1, 2023]],
}
describe('the builder', () => {
  const sec = { name: 'Physics', chapters: ['phy/c1', 'phy/c2'], types: [], count: 3 }
  it('filters by source and by question type', () => {
    expect(candidates(pool, sec, { source: 'bank', att: '' }).map((x) => x.id)).toEqual(['p1', 'p2', 'p3', 'p5'])
    expect(candidates(pool, sec, { source: 'pyq', att: '' }).map((x) => x.id)).toEqual(['p4', 'p6'])
    expect(candidates(pool, sec, { source: 'both', att: '' })).toHaveLength(6)
    expect(candidates(pool, { ...sec, types: ['nat'] }, { source: 'both', att: '' }).map((x) => x.id)).toEqual(['p3'])
  })
  it('limits the pool to the open (free-preview) questions', () => {
    expect(candidates(pool, sec, { source: 'both', att: '' }, { open: new Set(['p1', 'p6']) }).map((x) => x.id)).toEqual(['p1', 'p6'])
  })
  it('filters by what the student has done', () => {
    const info = new Map([['p1', { n: 1, lastOk: true, lastAt: 1, lastMs: 1, wrongEver: false }]])
    expect(candidates(pool, sec, { source: 'bank', att: 'never' }, { info }).map((x) => x.id)).toEqual(['p2', 'p3', 'p5'])
  })
  it('"wrong before" keeps the questions answered wrongly at least once', () => {
    const info = new Map([['p1', { n: 2, lastOk: true, lastAt: 1, lastMs: 1, wrongEver: true }], ['p2', { n: 1, lastOk: true, lastAt: 1, lastMs: 1, wrongEver: false }]])
    expect(candidates(pool, sec, { source: 'bank', att: 'wrong' }, { info }).map((x) => x.id)).toEqual(['p1'])
  })
  it('picks the same questions for the same seed, never a question twice, and never more than there are', () => {
    const spec = { source: 'both' as const, att: '' as const, sections: [{ ...sec, count: 4 }, { name: 'Again', chapters: ['phy/c1'], types: [], count: 4 }] }
    const a = pickForBuild(spec, pool, 's1'), b = pickForBuild(spec, pool, 's1'), c = pickForBuild(spec, pool, 's2')
    expect(a).toEqual(b)
    expect(a[0]).toHaveLength(4)
    const ids = a.flat().map((x) => x.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(a[1].length).toBeLessThanOrEqual(4) // c1 has 4 questions, some already used by section 1
    expect(c.flat().map((x) => x.id).join()).not.toBe('') // another seed is another pick (order may differ)
    expect(hash('a')).toBe(hash('a'))
  })
  it('turns a pick into a run with the exam marking, and drops empty sections', () => {
    const spec = { source: 'both' as const, att: '' as const, sections: [{ ...sec, count: 3 }, { name: 'None', chapters: ['phy/nothing'], types: [], count: 5 }] }
    const marking = { mcq: { marks: 4, negative: 1 }, msq: { marks: 4, negative: 2 }, nat: { marks: 4, negative: 0 } }
    const r = buildRun(spec, pickForBuild(spec, pool, 'k'), marking, 42, true, (id) => id)
    expect(r.sections).toHaveLength(1)
    expect(r.kind).toBe('own'); expect(r.duration_min).toBe(42)
    expect(r.sections[0].qids).toHaveLength(3)
    expect(r.sections[0].marks).toEqual([4, 4, 4])
    const off = buildRun(spec, pickForBuild(spec, pool, 'k'), marking, 42, false, (id) => id)
    expect(off.sections[0].negative).toEqual([0, 0, 0]) // negative marking switched off
  })
})

describe('retry my mistakes', () => {
  it('keeps only the chosen questions with their own marking and scales the time', () => {
    const r = retryRun(run, new Set(['b', 'e']))
    expect(r.kind).toBe('own'); expect(r.testId).toBeUndefined()
    expect(r.sections.map((s) => s.qids)).toEqual([['b'], ['e']])
    expect(r.sections[1].marks).toEqual([3])
    expect(r.sections[1].attempt_limit).toBeUndefined()
    expect(r.duration_min).toBe(10) // 2 of 5 questions of a 30-minute test, in 5-minute steps
  })
})

describe('sectional timing (CAT)', () => {
  const timed: CustomRun = { ...run, duration_min: 999, sections: run.sections.map((s) => ({ ...s, duration_min: 20 })) }
  it('a test whose sections all have a time runs for the sum of them', () => {
    expect(newSession('cat', timed, 'Test 1', 1000).endsAt).toBe(1000 + 40 * 60000)
    expect(newSession('cat', run, 'Test 1', 1000).endsAt).toBe(1000 + 30 * 60000) // no section times: one clock
  })
  it('the section times reach the player, a retry has one clock again', () => {
    const { doc } = buildDoc('cat', timed, [q('a'), q('b'), q('c'), q('d', 'nat', 5), q('e', 'nat', 7)])
    expect(doc.meta.sections?.map((s) => s.duration_min)).toEqual([20, 20])
    expect(retryRun(timed, new Set(['b', 'e'])).sections.map((s) => s.duration_min)).toEqual([undefined, undefined])
  })
})
