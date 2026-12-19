import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { arrangePlan, buildTodayPlan, comingUp, countdownLine, liveChanges, paceLine, snapOf, spotlight, tileLine, type PlanRow } from './examSpotlight'
import { examPhase, type ExamInfo, type ExamLive } from './exams'

const root = path.resolve(import.meta.dirname, '../../../content')
const info = (id: string) => JSON.parse(readFileSync(path.join(root, 'exams', `${id}.json`), 'utf8')) as ExamInfo
const live = (id: string) => JSON.parse(readFileSync(path.join(root, 'live', `${id}.json`), 'utf8')) as ExamLive
const at = (d: string) => Date.parse(`${d}T12:00:00+05:30`)
const NOW = at('2026-10-04')
const names = { jee_main: 'JEE Main', neet_ug: 'NEET UG', ssc_cgl: 'SSC CGL' }
const all = { jee_main: live('jee_main'), neet_ug: live('neet_ug'), ssc_cgl: live('ssc_cgl') }

describe('spotlight: one card per phase, built from the exam file', () => {
  const spot = (id: string, d: string, o?: Partial<ExamLive>) => spotlight(info(id), examPhase(info(id), { ...live(id), ...o }, at(d)), at(d))
  it('prep: the first strategy point and a link to the exam page', () => {
    const s = spot('jee_main', '2026-10-04')
    expect(s.eyebrow).toBe('This phase · Preparing')
    expect(s.body).toBe(info('jee_main').prep!.strategy![0])
    expect(s.cta).toEqual({ label: 'How to prepare', to: '/exams/jee_main#prepare' })
  })
  it('exam time: reporting rule and the official site', () => {
    const s = spot('jee_main', '2027-01-16')
    expect(s.title).toBe('Exam time: light revision only')
    expect(s.body).toBe(info('jee_main').exam_day!.reporting)
    expect(s.cta!.href).toBe('https://jeemain.nta.nic.in')
  })
  it('applications open: fee, closing date and the apply link, once the dates are published', () => {
    const l: Partial<ExamLive> = { events: [
      { key: 'apply_open', label: 'Open', start: '2026-10-01', status: 'confirmed', source_url: 'https://x.in', session: 's1' },
      { key: 'apply_close', label: 'Close', start: '2026-11-20', status: 'confirmed', source_url: 'https://x.in', session: 's1' },
      { key: 'exam_start', label: 'Exam', start: '2027-01-22', end: '2027-01-30', status: 'tentative', source_url: 'https://x.in', session: 's1' },
    ] }
    const s = spot('jee_main', '2026-10-10', l)
    expect(s.title).toBe('Applications are open')
    expect(s.body).toContain('₹500–1,000')
    expect(s.body).toContain('Closes 20 Nov 2026')
    expect(s.cta!.href).toBe('https://jeemain.nta.nic.in')
  })
  it('no exam date: says so, with the usual months', () => {
    const s = spotlight(info('ibps_po'), examPhase(info('ibps_po'), null, NOW), NOW)
    expect(s.title).toBe('Dates not announced yet')
    expect(s.cta).toBeUndefined()
  })
})

describe('comingUp: events across exams', () => {
  const list = comingUp(all, names, NOW)
  it('puts what is on now first, then by date, and leaves finished events out', () => {
    expect(list[0]).toMatchObject({ name: 'SSC CGL', title: 'Tier-I', ongoing: true })
    expect(list.slice(1).map((u) => u.start)).toEqual([...list.slice(1).map((u) => u.start)].sort((a, b) => a - b))
    expect(list.some((u) => u.title === 'Applications opened')).toBe(false)
  })
  it('keeps the status so an estimate can be labelled, and caps the list', () => {
    expect(list.find((u) => u.name === 'NEET UG')!.status).toBe('expected')
    expect(comingUp(all, names, NOW, 2)).toHaveLength(2)
  })
  it('an empty set gives an empty list', () => expect(comingUp({}, names, NOW)).toEqual([]))
})

describe('tileLine', () => {
  it('on now, next with a countdown, expected, and nothing', () => {
    expect(tileLine(live('ssc_cgl'), NOW)).toBe('Tier-I · on now')
    expect(tileLine(live('jee_main'), NOW)).toBe('Session 1 applications open · expected in 24 days')
    expect(tileLine(null, NOW)).toBeNull()
    expect(tileLine({ ...live('ssc_cgl'), events: [] }, NOW)).toBeNull()
  })
})

describe('liveChanges: what moved since the last visit', () => {
  const prev = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, snapOf(v)]))
  it('reports nothing on a first visit, or when nothing changed', () => {
    expect(liveChanges({}, all, names)).toEqual([])
    expect(liveChanges(prev, all, names)).toEqual([])
  })
  it('an exam date that moved, with the old and the new date', () => {
    const moved = { ...all, jee_main: { ...all.jee_main, events: all.jee_main.events.map((e) => (e.key === 'exam_start' && e.session === 's1' ? { ...e, start: '2027-02-10' } : e)) } }
    expect(liveChanges(prev, moved, names)).toEqual([{ exam: 'jee_main', kind: 'moved', text: 'JEE Main exam moved: 22 Jan 2027 → 10 Feb 2027' }])
  })
  it('an official date replacing an estimate is an announcement, and a new notice is listed', () => {
    const out = liveChanges(prev, { ...all, neet_ug: { ...all.neet_ug, events: all.neet_ug.events.map((e) => (e.key === 'exam_start' ? { ...e, start: '2027-05-09', end: null, status: 'confirmed' as const } : e)), notices: [{ title: 'Schedule out', date: '2026-11-01', url: 'https://n.in/new' }, ...all.neet_ug.notices!] } }, names)
    expect(out.map((c) => c.kind)).toEqual(['announced', 'notice'])
    expect(out[0]!.text).toBe('NEET UG exam date announced: 9 May 2027')
    expect(out[1]!.text).toBe('NEET UG: Schedule out')
  })
  it('a tentative date becoming confirmed', () => {
    const conf = { ...all, jee_main: { ...all.jee_main, events: all.jee_main.events.map((e) => (e.key === 'exam_start' && e.session === 's1' ? { ...e, status: 'confirmed' as const } : e)) } }
    expect(liveChanges(prev, conf, names)).toEqual([{ exam: 'jee_main', kind: 'confirmed', text: 'JEE Main exam date is now confirmed' }])
  })
})

describe('arrangePlan', () => {
  const rows: PlanRow[] = [
    { key: 'resume', title: 'Finish Optics', sub: '12 left', go: 'Go', to: '/p' },
    { key: 'mock', title: 'Take a mock', sub: '75 Q', go: 'Start', to: '/m' },
    { key: 'weak', title: 'Revise bonding', sub: '41%', go: 'Revise', to: '/w' },
  ]
  it('keeps the order with more than 30 days left or no date', () => {
    expect(arrangePlan(rows, 31)).toEqual(rows)
    expect(arrangePlan(rows, null)).toEqual(rows)
  })
  it('in the last 30 days: mock first, revision second, the half-finished chapter dropped', () => {
    const out = arrangePlan(rows, 20)
    expect(out.map((r) => r.key)).toEqual(['mock', 'weak'])
    expect(out[0]!.sub).toContain('final-month priority')
  })
  it('never returns an empty plan', () => {
    expect(arrangePlan([rows[0]!], 10)).toEqual([rows[0]])
  })
})

describe('countdownLine and paceLine', () => {
  it('says nothing without a dated exam start', () => {
    expect(countdownLine(examPhase(info('ibps_po'), null, NOW), 'IBPS PO')).toBeNull()
  })
  it('an estimate is called an estimate; a near exam gets the final-month nudge', () => {
    const est = countdownLine(examPhase(info('neet_ug'), live('neet_ug'), NOW), 'NEET UG')!
    expect(est).toContain('about')
    expect(est).toContain('estimate')
    const near = countdownLine(examPhase(info('jee_main'), live('jee_main'), at('2027-01-01')), 'JEE Main')!
    expect(near).toContain('to go')
    expect(near).toContain('Full mocks')
  })
  it('pace needs days left and chapters left', () => {
    expect(paceLine(10, 40, 60)).toBe('30 chapters left to touch: about 4 a week covers them before the exam')
    expect(paceLine(40, 40, 60)).toBeNull()
    expect(paceLine(10, 40, null)).toBeNull()
    expect(paceLine(10, 40, 0)).toBeNull()
  })
})

describe('buildTodayPlan', () => {
  it('always provides starter actions on Day 1 (zero attempts)', () => {
    const rows = buildTodayPlan({
      exam: 'jee_main',
      examName: 'JEE Main',
      prepFocus: 'fresh',
      daysToExam: 90,
      nextMock: { title: 'Jan 2025 Shift 1', count: 75, to: '/mock/jee_main/2025' },
      topChapter: { title: 'Current Electricity', pct: 6.8, to: '/practice/phy/current' },
      hasLearn: true,
    })
    expect(rows.map((r) => r.key)).toEqual(['mock', 'top-chapter', 'learn-sheets'])
    expect(rows[1]!.sub).toContain('6.8%')
  })

  it('puts active mocks and due revisions first for returning students, and prioritizes mocks in sprint mode', () => {
    const rows = buildTodayPlan({
      exam: 'ssc_cgl',
      examName: 'SSC CGL',
      prepFocus: 'sprint',
      daysToExam: 18,
      activeMock: { title: 'Tier-I 2024', answered: 22, to: '/mock/ssc_cgl/2024' },
      dueRevision: { count: 5, chapterName: 'Trigonometry', to: '/practice/math/trig?status=due' },
      resumeChapter: { title: 'Algebra', left: 10, to: '/practice/math/alg' },
      weakSubtopic: { title: 'Surds', accuracyPct: '42%', to: '/practice/math/alg?sub=surds' },
      nextMock: { title: 'Tier-I 2025', count: 100, to: '/mock/ssc_cgl/2025' },
    })
    expect(rows.map((r) => r.key)).toEqual(['active-mock', 'due-rev', 'mock', 'weak'])
    expect(rows[2]!.tag).toBe('Priority mock')
  })
})
