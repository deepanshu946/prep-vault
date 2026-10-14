import { describe, expect, it } from 'vitest'
import { progressStory } from './dashStory'
import type { Attempt } from './types'

const NOW = Date.parse('2026-10-14T12:00:00'), D = 86400000
let id = 0
const at = (subject: string, chapter: string, n: number, ok: number, daysAgo = 1): Attempt[] =>
  Array.from({ length: n }, (_, i) => ({ qid: `q${id++}`, file: 'f', subject, chapter, subtopic: 's', exams: ['x'], ok: i < ok, at: NOW - daysAgo * D, ms: 1000, mode: 'practice' }))
const text = (a: Attempt[]) => progressStory(a, (s) => ({ math: 'Maths', chem: 'Chemistry', phy: 'Physics' })[s] ?? s, (_s, c) => c.toUpperCase(), NOW).map((p) => p.t).join('')

describe('progressStory', () => {
  it('compares this week with last, names the strongest subject and the weak chapters of the weakest', () => {
    const a = [...at('math', 'alg', 40, 30), ...at('chem', 'bond', 12, 4), ...at('chem', 'hyb', 10, 4), ...at('chem', 'gas', 8, 8), ...at('math', 'cal', 30, 25, 9)]
    expect(text(a)).toBe('You answered 70 questions this week, 40 more than last week. Maths is your strongest subject at 79%. Chemistry is pulling you down: BOND and HYB are below 45%.') // HYB is exactly 40%, so "below 40%" would be false
  })
  it('says nothing about a weak subject when the gap is small', () => {
    expect(text([...at('math', 'a', 30, 20), ...at('phy', 'b', 30, 19)])).toBe('You answered 60 questions this week. Maths is your strongest subject at 67%. ')
  })
  it('needs 20 attempts before ranking subjects, and handles an idle week and no data', () => {
    expect(text(at('math', 'a', 5, 4))).toBe('You answered 5 questions this week. 5 solved so far. Subject strengths show up after 20 questions in a subject.')
    expect(text(at('math', 'a', 25, 20, 10))).toMatch(/^You haven't practised this week yet\. Maths is your strongest subject at 80%\./)
    expect(text([])).toMatch(/^Answer a few questions/)
  })
})
