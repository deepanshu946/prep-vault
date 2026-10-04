import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { eventTime, examPhase, hasPractice, mergeEvents, nextEvent } from './exams'
import type { EventKey, ExamInfo, ExamLive, LiveEvent } from './exams'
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

describe('the shipped live overlays (content/live) work with examPhase', () => {
  const read = (rel: string) => JSON.parse(readFileSync(path.resolve(import.meta.dirname, '../../../content', rel), 'utf8'))
  const at = (d: string) => Date.parse(`${d}T12:00:00+05:30`)
  const files = readdirSync(path.resolve(import.meta.dirname, '../../../content/live')).filter((f) => f.endsWith('.json'))
  it.each(files)('%s resolves to a phase when it has a dated exam, and to none (no countdown) when it has not', (f) => {
    const id = f.replace('.json', '')
    const live = read(`live/${f}`)
    const p = examPhase(read(`exams/${id}.json`), live, at('2026-10-04'))
    if (!live.events.some((e: { key: string; start: string | null }) => e.key === 'exam_start' && e.start)) return expect(p.phase).toBeNull()
    expect(p.phase).not.toBeNull()
    expect(p.exam!.source_url).toMatch(/^https:\/\//)
  })
  it('on 4 Oct 2026: JEE Main and NEET UG are in prep, SSC CGL Tier-I is running', () => {
    const phase = (id: string) => examPhase(read(`exams/${id}.json`), read(`live/${id}.json`), at('2026-10-04'))
    expect(phase('jee_main').phase).toBe('prep')
    expect(phase('jee_main').session).toBe('s1')
    expect(phase('jee_main').tentative).toBe(true) // NTA calls its calendar tentative
    expect(phase('neet_ug').phase).toBe('prep')
    expect(phase('neet_ug').expected).toBe(true) // NTA has not announced it: our first-Sunday-of-May estimate
    expect(phase('ssc_cgl').phase).toBe('exam_week')
    expect(phase('ssc_cgl').tentative).toBe(false)
  })
  it('JEE Main: Session 2 is an estimate and the student can pick it', () => {
    const p = examPhase(read('exams/jee_main.json'), read('live/jee_main.json'), at('2026-10-04'), 's2')
    expect(p.session).toBe('s2')
    expect(p.expected).toBe(true)
    expect(p.exam!.basis).toMatch(/2025 and 2026/)
  })
})

describe('examPhase: where an exam is in its cycle', () => {
  const keyed = (rows: [EventKey, string, string?][]) =>
    ({ last_verified: '2026-10-01', timeline: { events: rows.map(([key, date, end]) => ({ event: key, key, date, end, status: 'confirmed' })) } }) as unknown as ExamInfo
  const cycle = keyed([
    ['apply_open', '2026-11-01'], ['apply_close', '2026-11-30'], ['admit_card', '2027-01-10'], ['exam_start', '2027-01-21'], ['exam_end', '2027-01-30'],
    ['result', '2027-02-12'], ['counselling', '2027-06-01', '2027-07-15'],
  ])
  const at = (d: string) => Date.parse(`${d}T12:00:00+05:30`) // noon IST
  const phase = (d: string, info = cycle, live: ExamLive | null = null, s?: string) => examPhase(info, live, at(d), s).phase

  it.each([
    ['2026-10-04', 'prep'], ['2026-11-10', 'applications_open'], ['2026-11-27', 'applications_closing'], ['2026-12-15', 'prep'],
    ['2027-01-12', 'admit_card'], ['2027-01-16', 'exam_week'], ['2027-01-25', 'exam_week'], ['2027-02-05', 'awaiting_result'],
    ['2027-02-20', 'result_out'], ['2027-06-10', 'counselling'], ['2027-09-01', 'between_cycles'],
  ])('%s is %s', (d, want) => expect(phase(d)).toBe(want))

  it('counts whole days to the exam in IST, 0 on exam day, and nothing once it is over', () => {
    expect(examPhase(cycle, null, at('2027-01-16')).daysToExam).toBe(5)
    expect(examPhase(cycle, null, at('2027-01-21')).daysToExam).toBe(0)
    expect(examPhase(cycle, null, at('2027-02-05')).daysToExam).toBeNull()
  })
  it('has no phase until an exam date exists, so the old "next event" display still applies', () => {
    expect(phase('2026-10-04', info([{ event: 'Exam', date: '2027-01-21' }]))).toBeNull()
    expect(phase('2026-10-04', keyed([['apply_open', '2026-11-01']]))).toBeNull()
  })

  const liveOf = (events: Partial<LiveEvent>[], extra: Partial<ExamLive> = {}) =>
    ({ exam: 'x', cycle: 'c', verified_at: '2026-10-03', events: events.map((e) => ({ label: e.key, status: 'confirmed', start: null, ...e })), ...extra }) as ExamLive
  it('a live event replaces the base one with the same key, and keeps what moved', () => {
    const live = liveOf([{ key: 'exam_start', start: '2027-02-10', status: 'postponed', previous: '2027-01-21' }])
    const m = mergeEvents(cycle, live).find((e) => e.key === 'exam_start')!
    expect(m.start).toBe(Date.parse('2027-02-10T00:00:00+05:30'))
    expect(m.previous).toBe('2027-01-21')
    expect(phase('2027-01-25', cycle, live)).toBe('admit_card') // the exam moved away: no longer exam week
    expect(phase('2027-02-01', cycle, live)).toBe('admit_card') // and a stale exam_end (Jan 30) does not make it "over"
  })
  it('a live "date not announced" retracts the base date', () => {
    const live = liveOf([{ key: 'exam_start', start: null, status: 'tentative' }])
    expect(examPhase(cycle, live, at('2026-10-04')).phase).toBeNull()
  })
  it('flags a tentative exam date', () => {
    const live = liveOf([{ key: 'exam_start', start: '2027-01-21', status: 'tentative' }])
    expect(examPhase(cycle, live, at('2026-10-04')).tentative).toBe(true)
    expect(examPhase(cycle, null, at('2026-10-04')).tentative).toBe(false)
  })

  describe('expected (pattern-based) dates', () => {
    const est = liveOf([{ key: 'exam_start', start: '2027-05-02', end: '2027-05-09', status: 'expected', basis: 'First Sunday of May in 2023-2026' }], { verified_at: '2026-01-01' })
    const empty = keyed([])
    it('drives the countdown and phase before any official date, and says it is an estimate', () => {
      const p = examPhase(empty, est, at('2027-04-27'))
      expect(p.phase).toBe('exam_week')
      expect(p.expected).toBe(true)
      expect(p.tentative).toBe(false)
      expect(p.exam!.basis).toMatch(/First Sunday/)
      expect(examPhase(empty, est, at('2026-10-04')).phase).toBe('prep')
    })
    it('only the exam date may be an estimate in the phase: an expected application window never says "applications open"', () => {
      const live = liveOf([
        { key: 'apply_open', start: '2026-10-28', end: '2026-10-31', status: 'expected', basis: 'b' }, { key: 'apply_close', start: '2026-11-22', end: '2026-11-27', status: 'expected', basis: 'b' },
        { key: 'exam_start', start: '2027-01-22', status: 'tentative' },
      ])
      expect(examPhase(empty, live, at('2026-11-10')).phase).toBe('prep')
      expect(examPhase(empty, live, at('2026-11-10')).next!.key).toBe('apply_close') // but it can still be shown as what comes next, labelled "Expected"
    })
    it('never raises the stale warning, even when old, because it is labelled as an estimate already', () => {
      expect(examPhase(empty, est, at('2027-04-27')).stale).toBe(false)
    })
    it('is replaced by the official date once it is published', () => {
      const official = liveOf([{ key: 'exam_start', start: '2027-05-09', status: 'confirmed' }], { verified_at: '2027-02-01' })
      const p = examPhase(empty, official, at('2027-04-20'))
      expect(p.expected).toBe(false)
      expect(p.phase).toBe('prep') // 19 days out, not exam week any more
    })
  })

  describe('sessions', () => {
    const two = liveOf([
      { key: 'exam_start', session: 's1', start: '2027-01-21', end: '2027-01-30' }, { key: 'result', session: 's1', start: '2027-02-12' },
      { key: 'exam_start', session: 's2', start: '2027-04-02', end: '2027-04-09' }, { key: 'result', session: 's2', start: '2027-04-25' },
    ])
    const empty = keyed([])
    it('defaults to the first session that has not finished, and to the last one when all are over', () => {
      expect(examPhase(empty, two, at('2026-12-01')).session).toBe('s1')
      expect(examPhase(empty, two, at('2027-02-05')).session).toBe('s1') // s1's result is not out yet
      expect(examPhase(empty, two, at('2027-02-20')).session).toBe('s2')
      expect(examPhase(empty, two, at('2027-09-01')).session).toBe('s2')
    })
    it('follows the student\'s pick', () => {
      expect(phase('2027-02-05', empty, two, 's1')).toBe('awaiting_result')
      expect(phase('2027-02-05', empty, two, 's2')).toBe('prep')
      expect(phase('2027-02-20', empty, two, 'nonsense')).toBe('prep') // unknown pick: the default (s2)
    })
  })

  describe('stale', () => {
    it('is set when the facts are old and something is within 60 days', () => {
      expect(examPhase(cycle, liveOf([], { verified_at: '2026-08-01' }), at('2026-10-04')).stale).toBe(true)
      expect(examPhase(cycle, liveOf([], { verified_at: '2026-10-03' }), at('2026-10-04')).stale).toBe(false)
    })
    it('is not set when nothing is near, however old the facts', () => {
      expect(examPhase(keyed([['exam_start', '2027-05-01']]), liveOf([], { verified_at: '2026-01-01' }), at('2026-10-04')).stale).toBe(false)
    })
    it('counts unknown verification as stale when something is near', () => {
      const unverified = { ...cycle, last_verified: undefined } as ExamInfo
      expect(examPhase(unverified, null, at('2026-10-04')).stale).toBe(true)
    })
  })
})
