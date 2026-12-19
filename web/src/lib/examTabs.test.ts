import { describe, expect, it } from 'vitest'
import { availableExamTabs, tabForHash, type ExamTabId } from './examTabs'

describe('examTabs', () => {
  const all: ExamTabId[] = ['overview', 'pattern', 'apply', 'trends', 'prepare']

  it('filters out empty tabs for minimal exam files', () => {
    const tabs = availableExamTabs({
      overview: true,
      pattern: true,
      apply: false,
      trends: false,
      prepare: false,
    })
    expect(tabs.map((t) => t.id)).toEqual(['overview', 'pattern'])
  })

  it('maps every deep-link hash to its owning tab', () => {
    expect(tabForHash('#dates', all)).toBe('overview')
    expect(tabForHash('#counselling', all)).toBe('overview')
    expect(tabForHash('#pattern', all)).toBe('pattern')
    expect(tabForHash('#syllabus', all)).toBe('pattern')
    expect(tabForHash('#apply', all)).toBe('apply')
    expect(tabForHash('#trends', all)).toBe('trends')
    expect(tabForHash('#analysis', all)).toBe('trends')
    expect(tabForHash('#results', all)).toBe('trends')
    expect(tabForHash('#prepare', all)).toBe('prepare')
    expect(tabForHash('#guides', all)).toBe('prepare')
    expect(tabForHash('#practice', all)).toBe('prepare')
    expect(tabForHash('#faq', all)).toBe('prepare')
  })

  it('falls back to the first available tab when hash is missing or its tab is unavailable', () => {
    expect(tabForHash('', all)).toBe('overview')
    expect(tabForHash('#unknown', all)).toBe('overview')
    expect(tabForHash('#results', ['overview', 'pattern'])).toBe('overview')
  })
})
