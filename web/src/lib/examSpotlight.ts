/** What the home page says about an exam's timeline, as plain data: the "This phase" card, the "Coming up" list, the catalog tile line, what changed since the last
 * visit, and the shape of today's plan near the exam. Pure and tested; the components only draw it. */
import { endOf, examPhase, mergeEvents, type ExamInfo, type ExamLive, type PhaseInfo } from './exams'
import { PHASE, dayWord, feeRange, fmtRange, inDays } from './examView'

const DAY = 86_400_000
const head = (label: string) => label.split(' (')[0] ?? label

export interface Spot { eyebrow: string; title: string; body: string; cta?: { label: string; to?: string; href?: string } }

/** The one card that changes with the exam's phase: what to do now. Text is built from the exam file, never invented. */
export function spotlight(info: ExamInfo, p: PhaseInfo, now: number): Spot {
  const a = info.apply, ed = info.exam_day, c = info.counselling
  const ext = (label: string, href?: string) => (href ? { label, href } : undefined)
  const eyebrow = `This phase · ${p.phase ? PHASE[p.phase].label : 'No date yet'}`
  const close = p.events.find((e) => e.key === 'apply_close' && e.status !== 'expected')
  const fee = feeRange(info.fees)
  switch (p.phase) {
    case 'prep':
      return { eyebrow, title: 'Build the base, then take full papers', body: info.prep?.strategy?.[0] ?? 'Work through the syllabus chapter by chapter.', cta: { label: 'How to prepare', to: `/exams/${info.id}#prepare` } }
    case 'applications_open':
      return { eyebrow, title: 'Applications are open', body: [fee && `Fee ${fee}.`, close && `Closes ${fmtRange(close)}.`, a?.documents?.length && `Keep ${a.documents.length} documents ready.`].filter(Boolean).join(' '), cta: ext('Apply on the official site', a?.url ?? info.official_website) }
    case 'applications_closing':
      return { eyebrow, title: 'Applications close soon', body: `${close ? `Last date ${fmtRange(close)} (${inDays(close.start, now)}). ` : ''}An unpaid or incomplete form is rejected.`, cta: ext('Apply on the official site', a?.url ?? info.official_website) }
    case 'admit_card':
      return { eyebrow, title: 'Your admit card is out', body: ed?.allowed?.length ? `Carry: ${ed.allowed.slice(0, 3).join('; ')}.` : 'Download it and check the reporting time and rules.', cta: ext('Official site', info.official_website) }
    case 'exam_week':
      return { eyebrow, title: 'Exam time: light revision only', body: ed?.reporting ?? 'Check your admit card for the reporting time and rules.', cta: ext('Official site', info.official_website) }
    case 'awaiting_result':
      return { eyebrow, title: 'Waiting for the result', body: c?.body ? `Counselling follows: ${c.body}. Keep practising meanwhile.` : 'Keep practising meanwhile.', cta: ext('Counselling site', c?.url) }
    case 'result_out':
      return { eyebrow, title: 'The result is out', body: info.cutoff_notes ?? 'Check the official site for cut-offs.', cta: ext('Counselling and cut-offs', c?.url ?? info.official_website) }
    case 'counselling':
      return { eyebrow, title: 'Counselling is on', body: c?.process ?? "Follow the counselling authority's schedule.", cta: ext('Counselling site', c?.url) }
    case 'between_cycles':
      return { eyebrow, title: 'Between cycles', body: info.timeline?.typical_months ?? 'The next cycle is not announced yet.', cta: { label: 'Plan the next attempt', to: `/exams/${info.id}#prepare` } }
    default:
      return { eyebrow, title: 'Dates not announced yet', body: info.timeline?.typical_months ?? 'The countdown appears as soon as a date is out.' }
  }
}

export interface Upcoming { exam: string; name: string; title: string; start: number; end: number; status: string; ongoing: boolean; days: number }
/** The next events across all exams that have a live timeline: what is on now first, then by date. Finished events are left out. */
export function comingUp(all: Record<string, ExamLive>, names: Record<string, string>, now: number, limit = 7): Upcoming[] {
  const out: Upcoming[] = []
  for (const [exam, live] of Object.entries(all)) {
    for (const e of mergeEvents(null, live)) {
      if (Number.isNaN(e.start) || endOf(e) < now || e.status === 'done') continue
      out.push({ exam, name: names[exam] ?? exam, title: head(e.label), start: e.start, end: e.end, status: e.status, ongoing: e.start <= now, days: Math.max(0, Math.ceil((e.start - now) / DAY)) })
    }
  }
  const key = (u: Upcoming) => (u.ongoing ? now : u.start)
  return out.sort((a, b) => key(a) - key(b) || a.start - b.start || a.name.localeCompare(b.name)).slice(0, limit)
}

/** The second line of a catalog tile: what is on now or next for that exam ("Tier-I · on now", "Applications open · expected in 24 days"). Null when there is nothing. */
export function tileLine(live: ExamLive | null | undefined, now: number): string | null {
  if (!live) return null
  const p = examPhase(null, live, now)
  const ongoing = p.events.find((e) => e.start <= now && now <= endOf(e))
  const e = ongoing ?? p.next
  if (!e) return null
  return `${head(e.label)} · ${ongoing ? 'on now' : `${e.status === 'expected' ? 'expected ' : ''}${inDays(e.start, now)}`}`
}

/** What one exam's timeline looked like at a visit: the exam date and its status, and the notices seen. Stored per student; compared at the next visit. */
export interface LiveSnap { start: string | null; status: string | null; notices: string[] }
export const snapOf = (live: ExamLive | null | undefined): LiveSnap => {
  const e = (live?.events ?? []).find((x) => x.key === 'exam_start')
  return { start: e?.start ?? null, status: e?.status ?? null, notices: (live?.notices ?? []).map((n) => n.url) }
}
export interface LiveChange { exam: string; kind: 'announced' | 'moved' | 'confirmed' | 'notice'; text: string }
/** Changes since `prev`. A first visit (no prev for that exam) reports nothing: there is nothing to compare with. */
export function liveChanges(prev: Record<string, LiveSnap>, live: Record<string, ExamLive>, names: Record<string, string>): LiveChange[] {
  const out: LiveChange[] = []
  for (const [exam, doc] of Object.entries(live)) {
    const before = prev[exam]
    if (!before) continue
    const now = snapOf(doc), name = names[exam] ?? exam
    const day = (s: string) => fmtRange({ start: Date.parse(`${s}T00:00:00+05:30`), end: NaN })
    if (now.start && now.start !== before.start) {
      out.push(before.start && before.status !== 'expected'
        ? { exam, kind: 'moved', text: `${name} exam moved: ${day(before.start)} → ${day(now.start)}` }
        : { exam, kind: 'announced', text: `${name} exam date ${now.status === 'expected' ? 'estimate' : 'announced'}: ${day(now.start)}` })
    } else if (now.status && before.status && now.status !== before.status && now.status === 'confirmed') {
      out.push({ exam, kind: 'confirmed', text: `${name} exam date is now confirmed` })
    }
    for (const n of doc.notices ?? []) if (!before.notices.includes(n.url)) out.push({ exam, kind: 'notice', text: `${name}: ${n.title}` })
  }
  return out
}

export interface PlanRow { key: string; title: string; sub: string; go: string; to: string; tag?: string }
/** Today's plan near the exam: in the last 30 days full mocks and revision come first and a half-finished chapter drops out; otherwise the order is unchanged. */
export function arrangePlan(rows: PlanRow[], daysToExam: number | null): PlanRow[] {
  if (daysToExam == null || daysToExam > 30) return rows
  const by = (k: string) => rows.find((r) => r.key === k)
  const mock = by('mock'), weak = by('weak')
  const final = [mock && { ...mock, sub: `${mock.sub} · your final-month priority` }, weak, ...rows.filter((r) => !['mock', 'weak', 'resume'].includes(r.key))].filter((r): r is PlanRow => !!r)
  return final.length ? final : rows
}

export interface TodayPlanInput {
  exam: string
  examName: string
  prepFocus?: 'fresh' | 'chapters' | 'mocks' | 'sprint' | null
  daysToExam: number | null
  activeMock?: { title: string; answered: number; to: string; isCustom?: boolean } | null
  resumeChapter?: { title: string; left: number; to: string } | null
  dueRevision?: { count: number; chapterName: string; to: string } | null
  weakSubtopic?: { title: string; accuracyPct: string; to: string } | null
  nextMock?: { title: string; count: number; to: string } | null
  topChapter?: { title: string; pct: number; to: string } | null
  hasLearn?: boolean
  hasAnalysis?: boolean
}

/**
 * Builds Today's Focus action deck for Home.
 * Always returns 2–4 concrete, exam-specific actions even on Day 1 (zero attempts).
 */
export function buildTodayPlan(input: TodayPlanInput): PlanRow[] {
  const rows: PlanRow[] = []

  if (input.activeMock) {
    rows.push({
      key: 'active-mock',
      tag: 'In progress',
      title: `Resume ${input.activeMock.title}`,
      sub: `${input.activeMock.answered} answered · timer running`,
      go: 'Resume',
      to: input.activeMock.to,
    })
  }

  if (input.dueRevision && input.dueRevision.count > 0) {
    rows.push({
      key: 'due-rev',
      tag: 'Revise',
      title: `Revise ${input.dueRevision.chapterName}`,
      sub: `${input.dueRevision.count} due today · spaced repetition`,
      go: 'Revise',
      to: input.dueRevision.to,
    })
  }

  const nearOrSprint = (input.daysToExam != null && input.daysToExam <= 30) || input.prepFocus === 'sprint' || input.prepFocus === 'mocks'

  const mockRow: PlanRow | null = input.nextMock ? {
    key: 'mock',
    tag: nearOrSprint ? 'Priority mock' : 'Full mock',
    title: `Take ${input.examName} ${input.nextMock.title}`,
    sub: `${input.nextMock.count} Q · real CBT timer${input.daysToExam != null && input.daysToExam <= 30 ? ' · final-month priority' : ''}`,
    go: 'Start',
    to: input.nextMock.to,
  } : null

  const resumeRow: PlanRow | null = input.resumeChapter && input.resumeChapter.left > 0 ? {
    key: 'resume',
    tag: 'Continue',
    title: `Finish ${input.resumeChapter.title}`,
    sub: `${input.resumeChapter.left} unsolved questions left`,
    go: 'Go',
    to: input.resumeChapter.to,
  } : null

  const weakRow: PlanRow | null = input.weakSubtopic ? {
    key: 'weak',
    tag: 'Fix weak spot',
    title: `Drill ${input.weakSubtopic.title}`,
    sub: `Your weakest topic · ${input.weakSubtopic.accuracyPct} accuracy`,
    go: 'Practice',
    to: input.weakSubtopic.to,
  } : null

  if (nearOrSprint) {
    if (mockRow) rows.push(mockRow)
    if (weakRow) rows.push(weakRow)
    if (resumeRow && rows.length < 3) rows.push(resumeRow)
  } else {
    if (resumeRow) rows.push(resumeRow)
    if (weakRow) rows.push(weakRow)
    if (mockRow) rows.push(mockRow)
  }

  // Day-1 / zero-history fallback so Today's Focus is never empty
  if (rows.length < 2 && input.topChapter) {
    rows.push({
      key: 'top-chapter',
      tag: 'High yield',
      title: `Start ${input.topChapter.title}`,
      sub: `Most-asked chapter · ${input.topChapter.pct.toFixed(1)}% of ${input.examName} papers`,
      go: 'Practice',
      to: input.topChapter.to,
    })
  }

  if (rows.length < 3) {
    if (input.hasLearn) {
      rows.push({
        key: 'learn-sheets',
        tag: 'Cheat sheets',
        title: `Open ${input.examName} formula sheets`,
        sub: 'Free chapter-wise PDFs & quick revision',
        go: 'Open',
        to: `/learn/${input.exam}`,
      })
    } else if (input.hasAnalysis) {
      rows.push({
        key: 'analysis',
        tag: 'PYQ insights',
        title: `Check ${input.examName} weightage & trends`,
        sub: 'See which chapters carry the most marks',
        go: 'Explore',
        to: `/analysis/${input.exam}`,
      })
    } else {
      rows.push({
        key: 'exam-hub',
        tag: 'Exam hub',
        title: `Review ${input.examName} pattern & syllabus`,
        sub: 'Marking scheme, dates, and cut-offs',
        go: 'View',
        to: `/exams/${input.exam}`,
      })
    }
  }

  return rows.slice(0, 4)
}

/** The one-line "N days to <exam>" note on Practice / Mocks / Tests. Null when the exam has no dated exam start (nothing honest to say). */
export function countdownLine(p: PhaseInfo, name: string): string | null {
  if (p.daysToExam == null || !p.phase) return null
  const n = p.daysToExam
  const when = p.expected ? `about ${dayWord(n)}` : n === 0 ? 'today' : dayWord(n)
  const tail = p.expected ? ' (estimate, not announced yet)' : p.tentative ? ' (tentative date)' : ''
  return `${name}: ${p.expected ? when : n === 0 ? 'exam day' : `${when} to go`}${tail}${n > 0 && n <= 30 ? '. Full mocks and revision matter most now.' : ''}`
}

/** Dashboard pace: chapters still untouched against the days left. Null when there is nothing left to cover or no days left. */
export function paceLine(done: number, total: number, days: number | null): string | null {
  const left = total - done
  if (days == null || days <= 0 || left <= 0) return null
  const perWeek = Math.ceil((left * 7) / days)
  return `${left} chapter${left === 1 ? '' : 's'} left to touch: about ${perWeek} a week covers them before the exam`
}
