import { describe, expect, it } from 'vitest'
import { openSection, sectionEndsAt, sectionalPlan, totalMinutes } from './sectional'

const cat = [{ id: 'varc', duration_min: 40 }, { id: 'dilr', duration_min: 40 }, { id: 'qa', duration_min: 40 }]
const MIN = 60000

describe('sectionalPlan', () => {
  it('lays the sections one after the other', () => {
    expect(sectionalPlan(cat)).toEqual([{ id: 'varc', start: 0, end: 40 }, { id: 'dilr', start: 40, end: 80 }, { id: 'qa', start: 80, end: 120 }])
  })
  it('is off unless every section has a time, and for a single section', () => {
    expect(sectionalPlan([{ id: 'a', duration_min: 40 }, { id: 'b' }])).toBeNull()
    expect(sectionalPlan([{ id: 'a', duration_min: 0 }, { id: 'b', duration_min: 40 }])).toBeNull()
    expect(sectionalPlan([{ id: 'a', duration_min: 60 }])).toBeNull()
    expect(sectionalPlan([])).toBeNull()
  })
})

describe('totalMinutes', () => {
  it('sums the sections, else uses the one clock', () => {
    expect(totalMinutes(cat, 999)).toBe(120)
    expect(totalMinutes([{ id: 'a', duration_min: 20 }, { id: 'b', duration_min: 25 }], 999)).toBe(45)
    expect(totalMinutes([{ id: 'a' }, { id: 'b' }], 180)).toBe(180)
  })
})

describe('openSection', () => {
  const plan = sectionalPlan(cat)!
  const t0 = 1_000_000
  it('follows the clock and switches exactly at the boundary', () => {
    expect(openSection(plan, t0, t0)).toBe(0)
    expect(openSection(plan, t0, t0 + 39 * MIN + 59_000)).toBe(0)
    expect(openSection(plan, t0, t0 + 40 * MIN)).toBe(1)
    expect(openSection(plan, t0, t0 + 79 * MIN)).toBe(1)
    expect(openSection(plan, t0, t0 + 80 * MIN)).toBe(2)
  })
  it('stays on the last section once the time is over, and before the start', () => {
    expect(openSection(plan, t0, t0 + 500 * MIN)).toBe(2)
    expect(openSection(plan, t0, t0 - MIN)).toBe(0)
  })
  it('gives the end time of a section', () => {
    expect(sectionEndsAt(plan, 0, t0)).toBe(t0 + 40 * MIN)
    expect(sectionEndsAt(plan, 2, t0)).toBe(t0 + 120 * MIN)
  })
})
