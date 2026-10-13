import { describe, expect, it } from 'vitest'
import { clipFact, cycleSteps, dayWord, feeRange, fmtLegacyDate, fmtRange, inDays, legacyTimelineRows, officialLinks, splitFact, timelineRows } from './examView'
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

describe('older exam files: dates written as text', () => {
  const now = t('2026-10-04') + 12 * 3600e3
  const rows = legacyTimelineRows([
    { event: 'JAM 2026 exam', date: '2026-02-15' },
    { event: 'Session 2 exam', date: '2026-04-02 to 2026-04-08 (schedule window 1-10 Apr)' },
    { event: 'Applications (reported)', date: 'Mid Feb 2027' },
    { event: 'JAM 2027 exam (announced)', date: '2027-02-14' },
    { event: 'Interview / final result', date: null },
  ], now)
  it('formats the dates it can read, in date order, and leaves the rest as written, last', () => {
    expect(rows.map((r) => r.date)).toEqual(['15 Feb', '2–8 Apr', '14 Feb', 'Mid Feb 2027'])
    expect(rows[0]).toMatchObject({ year: 2026, past: true, status: 'plain' })
    expect(rows[3]).toMatchObject({ year: 0, when: null })
  })
  it('counts down to upcoming dates and keeps the notes next to them', () => {
    expect(rows[2].when).toBe('in 133 days')
    expect(rows[1].detail).toBe('schedule window 1-10 Apr')
    expect(rows[2].detail).toBe('announced')
  })
  it('formats a date for the side card', () => {
    expect(fmtLegacyDate('2027-02-14')).toBe('14 Feb 2027')
    expect(fmtLegacyDate('2026-01-21 to 2026-01-30')).toBe('21–30 Jan 2026')
    expect(fmtLegacyDate('Mid Feb 2027')).toBe('Mid Feb 2027')
  })
})

describe('splitFact and officialLinks', () => {
  it('keeps the whole sentence: a headline and the rest', () => {
    expect(splitFact('Twice a year (Jan + Apr sessions; best score counts)')).toEqual({ head: 'Twice a year', rest: 'Jan + Apr sessions; best score counts' })
    expect(splitFact('IIT Bombay (JAM 2026); IIT Kharagpur (JAM 2027); rotates among IITs/IISc')).toEqual({ head: 'IIT Bombay', rest: 'JAM 2026); IIT Kharagpur (JAM 2027); rotates among IITs/IISc' })
    expect(splitFact('CBT')).toEqual({ head: 'CBT', rest: '' })
    expect(splitFact(undefined)).toEqual({ head: '', rest: '' })
  })
  it('turns an address field with several URLs into short links', () => {
    expect(officialLinks('https://jam2026.iitb.ac.in (2027: https://jam.iitkgp.ac.in)')).toEqual([
      { href: 'https://jam2026.iitb.ac.in', label: 'jam2026.iitb.ac.in' }, { href: 'https://jam.iitkgp.ac.in', label: 'jam.iitkgp.ac.in' },
    ])
    expect(officialLinks('https://www.upsc.gov.in/')[0]?.label).toBe('upsc.gov.in')
    expect(officialLinks(undefined)).toEqual([])
  })
})

describe('cycleSteps', () => {
  const evs = [
    ev({ key: 'apply_open', start: '2026-10-28', status: 'expected' }), ev({ key: 'apply_close', start: '2026-11-22', end: '2026-11-27', status: 'expected' }),
    ev({ key: 'exam_start', start: '2027-01-22', end: '2027-01-30', status: 'tentative' }), ev({ key: 'result', start: '2027-02-12' }),
  ]
  it('joins open and close into one Apply step and marks the first step not over', () => {
    const s = cycleSteps(evs, t('2026-10-14'))
    expect(s.map((x) => x.label)).toEqual(['Apply', 'Exam', 'Result'])
    expect(s[0]).toMatchObject({ when: '~28 Oct – 22 Nov', state: 'next', expected: true })
    expect(s.slice(1).map((x) => x.state)).toEqual(['later', 'later'])
    expect(s[1].when).toBe('22–30 Jan')
  })
  it('is "now" while a step is under way and "done" once it ends', () => {
    expect(cycleSteps(evs, t('2026-11-01')).map((x) => x.state)).toEqual(['now', 'later', 'later'])
    expect(cycleSteps(evs, t('2027-01-25')).map((x) => x.state)).toEqual(['done', 'now', 'later'])
    expect(cycleSteps(evs, t('2027-03-01')).map((x) => x.state)).toEqual(['done', 'done', 'done'])
  })
})
