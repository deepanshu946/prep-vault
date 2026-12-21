import { describe, expect, it } from 'vitest'
import { activeElapsedMs, effectiveStart, mockTimeLeft, openSection, orderBySections, pauseMockSession, resumeMockSession, sectionEndsAt, sectionalPlan, totalMinutes } from './sectional'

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

describe('orderBySections', () => {
  const secs = [{ id: 'A' }, { id: 'B' }, { id: 'C' }]

  it('groups interleaved questions contiguously in section order while preserving relative order', () => {
    const qs = [
      { id: 'c1', section: 'C' },
      { id: 'b1', section: 'B' },
      { id: 'c2', section: 'C' },
      { id: 'a1', section: 'A' },
      { id: 'b2', section: 'B' },
      { id: 'a2', section: 'A' },
    ]
    const res = orderBySections(qs, secs)
    expect(res.reordered).toBe(true)
    expect(res.questions.map((q) => q.id)).toEqual(['a1', 'a2', 'b1', 'b2', 'c1', 'c2'])
  })

  it('returns the original array with reordered=false when already grouped', () => {
    const qs = [
      { id: 'a1', section: 'A' },
      { id: 'a2', section: 'A' },
      { id: 'b1', section: 'B' },
      { id: 'c1', section: 'C' },
    ]
    const res = orderBySections(qs, secs)
    expect(res.reordered).toBe(false)
    expect(res.questions).toBe(qs)
  })

  it('returns the original array when sections are empty or undefined', () => {
    const qs = [{ id: '1', section: 'B' }, { id: '2', section: 'A' }]
    expect(orderBySections(qs, undefined)).toEqual({ questions: qs, reordered: false })
    expect(orderBySections(qs, [])).toEqual({ questions: qs, reordered: false })
  })

  it('sorts questions with unknown or missing sections after declared sections', () => {
    const qs = [
      { id: 'u1', section: 'Z' },
      { id: 'm1' },
      { id: 'a1', section: 'A' },
    ]
    const res = orderBySections(qs, secs)
    expect(res.reordered).toBe(true)
    expect(res.questions.map((q) => q.id)).toEqual(['a1', 'u1', 'm1'])
  })
})

describe('pause and resume clock', () => {
  it('freezes remaining time while paused and shifts endsAt and pausedMs on resume', () => {
    const s0: { startedAt: number; endsAt: number; pausedAt?: number; pausedMs?: number } = { startedAt: 1000, endsAt: 1000 + 180 * MIN }
    const p1 = pauseMockSession(s0, 1000 + 30 * MIN)
    expect(p1.pausedAt).toBe(1000 + 30 * MIN)
    // Time left stays frozen at 150 min even 2 hours later
    expect(mockTimeLeft(p1, 1000 + 150 * MIN)).toBe(150 * MIN)
    // Resuming after 20 min pause shifts endsAt by +20 min and records pausedMs
    const r1 = resumeMockSession(p1, 1000 + 50 * MIN)
    expect(r1.pausedAt).toBeUndefined()
    expect(r1.pausedMs).toBe(20 * MIN)
    expect(r1.endsAt).toBe(1000 + 200 * MIN)
    expect(mockTimeLeft(r1, 1000 + 50 * MIN)).toBe(150 * MIN)
    // Effective start shifts by 20 min so sectional timers stay aligned
    expect(effectiveStart(r1)).toBe(1000 + 20 * MIN)
    // Active elapsed excludes paused time
    expect(activeElapsedMs({ ...r1, submittedAt: 1000 + 70 * MIN })).toBe(50 * MIN)
  })
})
