import { describe, expect, it } from 'vitest'
import { attemptInfo, matchesAtt, sortQuestions, yearOf } from './practiceFilters'
import type { Attempt, Question } from './types'

const q = (id: string, year?: number, number = 1, chapter = 'c'): Question => ({ id, subject: 's', chapter, subtopic: 't', type: 'mcq', stem: '', answer: 0, number, meta: year ? { source: 'x', year } : undefined })
const at = (qid: string, ok: boolean, t: number, ms = 1000, chapter = 'c'): Attempt => ({ qid, file: 'f', subject: 's', chapter, subtopic: 't', exams: ['x'], ok, at: t, ms, mode: 'practice' })

describe('attempt filters', () => {
  const attempts = [at('once', true, 1), at('many', true, 1), at('many', true, 2), at('re', false, 1), at('re', true, 2), at('slowq', true, 5, 9000), ...[1, 2, 3, 4].map((i) => at(`f${i}`, true, 3 + i, 1000))]
  const { info, avgMs } = attemptInfo(attempts)
  const m = (id: string, f: Parameters<typeof matchesAtt>[1]) => matchesAtt(q(id), f, info, avgMs)
  it('never / once / many / relearned', () => {
    expect(m('nope', 'never')).toBe(true); expect(m('once', 'never')).toBe(false)
    expect(m('once', 'once')).toBe(true); expect(m('many', 'once')).toBe(false)
    expect(m('many', 'many')).toBe(true)
    expect(m('re', 'relearned')).toBe(true); expect(m('many', 'relearned')).toBe(false)
  })
  it('slow = last try took over twice the chapter average (needs 5+ attempts to judge)', () => {
    expect(m('slowq', 'slow')).toBe(true)
    expect(m('once', 'slow')).toBe(false)
    expect(matchesAtt(q('slowq', undefined, 1, 'other'), 'slow', info, avgMs)).toBe(false) // a chapter with no history has no average
  })
})

describe('sorting', () => {
  const list = [q('a', 2019, 2), q('b', 2022, 1), q('c', 2019, 1), q('d')]
  const { info, avgMs } = attemptInfo([at('a', false, 1), at('c', true, 9)])
  const ids = (l: Question[]) => l.map((x) => x.id).join('')
  it('newest / oldest by year, then question number; bank items last for newest', () => {
    expect(ids(sortQuestions(list, 'newest', info, avgMs))).toBe('bcad')
    expect(ids(sortQuestions(list, 'oldest', info, avgMs))).toBe('cabd')
    expect(yearOf(list[3])).toBeNull()
  })
  it('weakest first: wrong, then untried, then right', () => {
    expect(ids(sortQuestions(list, 'weakest', info, avgMs))).toBe('abdc')
  })
  it('shuffle is repeatable for a seed and differs between seeds; default keeps the order', () => {
    const big = Array.from({ length: 20 }, (_, i) => q(`q${i}`))
    expect(ids(sortQuestions(big, 'shuffle', info, avgMs, '7'))).toBe(ids(sortQuestions(big, 'shuffle', info, avgMs, '7')))
    expect(ids(sortQuestions(big, 'shuffle', info, avgMs, '7'))).not.toBe(ids(sortQuestions(big, 'shuffle', info, avgMs, '8')))
    expect(sortQuestions(list, 'default', info, avgMs)).toBe(list)
  })
})
