import { describe, expect, it } from 'vitest'
import { pickLabels } from './chartLabels'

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
