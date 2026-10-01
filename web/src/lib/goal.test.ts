import { describe, expect, it } from 'vitest'
import { goalStreak, todayCount } from './goal'
import type { Attempt } from './types'

const DAY = 86400000, NOON = new Date(2026, 5, 10, 12).getTime()
const many = (t: number, n: number): Attempt[] => Array.from({ length: n }, (_, i) => ({ qid: `q${t}-${i}`, file: 'f', subject: 's', chapter: 'c', subtopic: 't', exams: ['x'], ok: true, at: t + i, ms: 1, mode: 'practice' as const }))

describe('daily goal', () => {
  it('counts today across exams', () => {
    expect(todayCount([...many(NOON, 7), ...many(NOON - DAY, 3)], NOON + 1000)).toBe(7)
  })
  it('streak = consecutive days that met the goal, today optional until it is done', () => {
    const a = [...many(NOON - 2 * DAY, 20), ...many(NOON - DAY, 25), ...many(NOON, 5)]
    expect(goalStreak(a, 20, NOON)).toBe(2) // today is only 5 so far: yesterday and the day before count
    expect(goalStreak([...a, ...many(NOON + 100, 15)], 20, NOON)).toBe(3)
    expect(goalStreak(a, 30, NOON)).toBe(0)
    expect(goalStreak(a, 0, NOON)).toBe(0)
  })
})
