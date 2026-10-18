import { describe, expect, it } from 'vitest'
import { sumCounts } from './counts'

describe('sumCounts', () => {
  it('adds the pyq and bank counts of the same chapter, and their subtopics', () => {
    const by = {
      pyq: { jee: { 'phy/kin': { n: 3, sub: { a: 2, b: 1 } } } },
      bank: { jee: { 'phy/kin': { n: 4, sub: { a: 1, c: 3 } }, 'phy/opt': { n: 1, sub: { z: 1 } } }, neet: { 'bio/x': { n: 2, sub: { q: 2 } } } },
    }
    expect(sumCounts(by)).toEqual({
      jee: { 'phy/kin': { n: 7, sub: { a: 3, b: 1, c: 3 } }, 'phy/opt': { n: 1, sub: { z: 1 } } },
      neet: { 'bio/x': { n: 2, sub: { q: 2 } } },
    })
  })
  it('does not change its input and copes with nothing', () => {
    const by = { pyq: { e: { c: { n: 1, sub: { s: 1 } } } }, bank: { e: { c: { n: 1, sub: { s: 1 } } } } }
    sumCounts(by)
    expect(by.pyq.e.c.n).toBe(1)
    expect(sumCounts(undefined)).toEqual({})
  })
})
