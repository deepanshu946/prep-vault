import { describe, expect, it } from 'vitest'
import { pickLabels, timeTicks } from './chartLabels'

describe('pickLabels', () => {
  it('keeps everything when it fits', () => {
    expect([...pickLabels(['a', 'b', 'c'], 5)]).toEqual([0, 1, 2])
  })
  it('thins evenly, always keeping the first and the last', () => {
    const l = Array.from({ length: 30 }, (_, i) => `d${i}`)
    const k = [...pickLabels(l, 7)]
    expect(k).toHaveLength(7)
    expect(k[0]).toBe(0); expect(k[6]).toBe(29)
    expect(Math.min(...k.slice(1).map((v, i) => v - k[i]))).toBeGreaterThanOrEqual(4) // no two neighbours closer than ~a label apart
  })
  it('respects blanks from callers that already label sparsely, and drops repeated dates', () => {
    expect([...pickLabels(['a', '', '', 'b', '', 'c'], 9)]).toEqual([0, 3, 5])
    expect([...pickLabels(['1 Oct', '1 Oct', '2 Oct'], 9)]).toEqual([0, 2])
  })
})

describe('timeTicks', () => {
  const D = 86400000, t0 = Date.UTC(2026, 8, 19, 12)
  it('spaces ticks evenly in time, from the first to the last date', () => {
    const t = timeTicks(t0, t0 + 12 * D, 5)
    expect(t.map((x) => x.t - t0)).toEqual([0, 3 * D, 6 * D, 9 * D, 12 * D])
    expect(t[0].label).toBe('19 Sept')
    expect(t[4].label).toBe('1 Oct')
  })
  it('adds the year for long spans, and always returns at least two ticks', () => {
    expect(timeTicks(t0, t0 + 400 * D, 3)[0].label).toMatch(/26$/)
    expect(timeTicks(t0, t0, 1)).toHaveLength(2)
  })
})
