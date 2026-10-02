import { describe, expect, it } from 'vitest'
import { eventTime, hasPractice, nextEvent } from './exams'
import type { ExamInfo } from './exams'
import type { ContentIndex } from './types'
import { prettyExam } from '../components/ui'

const info = (events: { event: string; date: string | null }[]) => ({ timeline: { events } }) as unknown as ExamInfo
const NOW = Date.parse('2026-10-01')

describe('nextEvent', () => {
  it('reads the first date of a range, and ignores loose text', () => {
    expect(eventTime('2026-01-21 to 2026-01-30')).toBe(Date.parse('2026-01-21'))
    expect(Number.isNaN(eventTime('Mid Feb 2027'))).toBe(true)
  })
  it('picks the next upcoming event', () => {
    const n = nextEvent(info([{ event: 'Session 1', date: '2026-01-21 to 2026-01-30' }, { event: 'Session 2', date: '2026-11-03' }, { event: 'Result', date: 'TBA' }]), NOW)!
    expect(n.label).toBe('Session 2')
    expect(n.upcoming).toBe(true)
  })
  it('when everything has passed, returns the latest and says it is not upcoming', () => {
    const n = nextEvent(info([{ event: 'Session 1', date: '2026-01-21 to 2026-01-30' }]), NOW)!
    expect(n.upcoming).toBe(false)
    expect(nextEvent(info([{ event: 'x', date: 'TBA' }]), NOW)).toBeNull()
  })
})

describe('a new exam needs no code', () => {
  const idx = (counts: Record<string, Record<string, { n: number }>>) =>
    ({ taxonomy: { exams: { new_exam: 'New Exam', empty_exam: 'Empty' } }, papers: [], counts }) as unknown as ContentIndex
  it('is practisable as soon as its bank has questions, and not before', () => {
    expect(hasPractice(idx({ new_exam: { 'x/y': { n: 3 } } }), 'new_exam')).toBe(true)
    expect(hasPractice(idx({ new_exam: { 'x/y': { n: 3 } } }), 'empty_exam')).toBe(false)
    expect(hasPractice(idx({}), 'unknown_exam')).toBe(false)
  })
  it('gets a readable label from its id when the taxonomy has no short name', () => {
    expect(prettyExam('cuet_ug')).toBe('CUET UG')
  })
})
