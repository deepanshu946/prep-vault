import { describe, expect, it } from 'vitest'
import { clipFact, dayWord, feeRange, fmtRange, inDays, timelineRows } from './examView'
import type { ResolvedEvent } from './exams'

const t = (d: string) => Date.parse(`${d}T00:00:00+05:30`)
const ev = (o: Omit<Partial<ResolvedEvent>, 'start' | 'end'> & { start: string; end?: string }): ResolvedEvent => ({ key: 'exam_start', label: 'Exam', session: null, status: 'confirmed', ...o, start: t(o.start), end: o.end ? t(o.end) : NaN })

describe('fmtRange', () => {
  it('writes one day, a range in one month, and a range across months or years', () => {
    expect(fmtRange({ start: t('2027-01-22'), end: NaN })).toBe('22 Jan 2027')
    expect(fmtRange({ start: t('2027-01-22'), end: t('2027-01-30') })).toBe('22–30 Jan 2027')
    expect(fmtRange({ start: t('2026-10-28'), end: t('2026-11-02') })).toBe('28 Oct – 2 Nov 2026')
    expect(fmtRange({ start: t('2026-12-28'), end: t('2027-01-03') })).toBe('28 Dec 2026 – 3 Jan 2027')
  })
  it('reads the calendar day in India, not UTC', () => {
    expect(fmtRange({ start: t('2027-01-01'), end: NaN })).toBe('1 Jan 2027') // 00:00 IST is still 31 Dec in UTC
  })
})

describe('days wording', () => {
  it('says today / 1 day / N days and "now" once started', () => {
    expect(dayWord(0)).toBe('today'); expect(dayWord(1)).toBe('1 day'); expect(dayWord(24)).toBe('24 days')
    expect(inDays(t('2026-10-28'), t('2026-10-04') + 12 * 3600e3)).toBe('in 24 days')
    expect(inDays(t('2026-10-04'), t('2026-10-04') + 12 * 3600e3)).toBe('now')
  })
})

describe('clipFact', () => {
  it('keeps the first clause so the fact strip never shows cut-off text', () => {
    expect(clipFact('Twice a year (Jan + Apr sessions; best score counts)')).toBe('Twice a year')
    expect(clipFact('CBT (Paper 2A drawing part on paper)')).toBe('CBT')
    expect(clipFact('Pen & paper (OMR)')).toBe('Pen & paper')
    expect(clipFact(undefined)).toBe('')
  })
})

describe('feeRange', () => {
  it('gives the range for centres in India and ignores the outside-India row', () => {
    expect(feeRange([{ category: 'General', amount: 1000 }, { category: 'SC/ST', amount: 500 }, { category: 'Centre outside India: General', amount: 5000 }])).toBe('₹500–1,000')
  })
  it('marks exempt categories and handles a single fee or none', () => {
    expect(feeRange([{ category: 'General', amount: 100 }, { category: 'Women', amount: 0 }])).toBe('₹100 · some exempt')
    expect(feeRange([{ category: 'x', amount: null }])).toBeNull()
    expect(feeRange(undefined)).toBeNull()
  })
})

describe('timelineRows', () => {
  const now = t('2026-10-04') + 12 * 3600e3
  const rows = timelineRows([
    ev({ key: 'apply_open', label: 'Applications opened', start: '2026-05-21', status: 'done' }),
    ev({ key: 'exam_start', label: 'Tier-I (CBE)', start: '2026-09-30', end: '2026-10-30' }),
    ev({ key: 'apply_open', label: 'Session 1 applications open', start: '2026-10-28', end: '2026-10-31', status: 'expected', basis: 'b' }),
    ev({ key: 'exam_start', label: 'Session 1 exam (22-24 and 28-30 Jan; 31 Jan is the buffer day)', start: '2027-01-22', end: '2027-01-30', status: 'tentative' }),
    ev({ key: 'exam_start', label: 'Moved exam', start: '2027-02-10', status: 'postponed', previous: '2027-01-21' }),
  ], now)
  it('marks finished events as past and running ones as on now, neither with a countdown', () => {
    expect(rows[0]).toMatchObject({ past: true, on: false, when: null })
    expect(rows[1]).toMatchObject({ past: false, on: true, when: null, date: '30 Sep – 30 Oct', year: 2026 })
  })
  it('counts down to upcoming events and says "expected" for estimates', () => {
    expect(rows[2].when).toBe('expected in 24 days')
    expect(rows[3].when).toBe('in 110 days')
  })
  it('splits the label into a title and a detail', () => {
    expect(rows[3]).toMatchObject({ title: 'Session 1 exam', detail: '22-24 and 28-30 Jan; 31 Jan is the buffer day', date: '22–30 Jan', year: 2027 })
  })
  it('carries the basis and the old date of a moved event', () => {
    expect(rows[2].basis).toBe('b')
    expect(rows[4].previous).toBe('21 Jan 2027')
  })
})
