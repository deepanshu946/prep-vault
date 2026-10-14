/** The focus exam on Home: what it is and what to do next (main column), and its dates, last cut-off and most-asked chapters (sidebar).
 * Everything comes from the exam's own file, its live overlay and the papers on this site; a card with nothing to show is left out. */
import { Link } from 'react-router'
import { endOf, nextEvent, type ExamInfo, type PhaseInfo } from '../lib/exams'
import { clipFact, feeRange, fmtLegacyDate, fmtRange, inDays, officialLinks, splitFact } from '../lib/examView'
import { ok } from '../lib/examFaq'
import { weightage } from '../lib/examFacts'
import { chapterOf } from '../lib/content'
import type { ContentIndex } from '../lib/types'
import { StatusPill, cutoffRows } from './ExamSections'

const JUMP: [string, string, (i: ExamInfo) => boolean][] = [
  ['dates', 'Dates', (i) => !!i.timeline?.events?.length],
  ['apply', 'How to apply', (i) => !!(i.apply?.steps?.length || i.eligibility)],
  ['pattern', 'Pattern', (i) => !!i.pattern?.papers?.length],
  ['syllabus', 'Syllabus', () => true],
  ['results', 'Cut-offs', (i) => !!i.past_stats?.length],
  ['prepare', 'Prepare', (i) => !!i.prep],
]

/** Plan for the time left: the shortest plan that still covers it (same rule as the exam page). */
const planFocus = (info: ExamInfo, days: number | null) => {
  const plans = [...(info.prep?.plan_by_months ?? [])].sort((a, b) => a.months - b.months)
  const pick = days == null ? plans[plans.length - 1] : plans.find((x) => x.months * 30 >= days) ?? plans[plans.length - 1]
  return pick ? { months: pick.months, focus: pick.focus.slice(0, 3) } : null
}

export function ExamBrief({ info, p, now }: { info: ExamInfo; p: PhaseInfo; now: number }) {
  const paper = info.pattern?.papers?.[0]
  const pattern = paper ? [paper.duration_min && `${paper.duration_min} min`, paper.total_questions && `${paper.total_questions} questions`, paper.total_marks && `${paper.total_marks} marks`].filter(Boolean).join(' · ') : ''
  const stages = info.pattern?.stages?.length ? info.pattern.stages.join(' → ') : ''
  const fee = feeRange(info.fees) ?? (ok(info.application_fee) ? clipFact(info.application_fee) : null)
  const facts: [string, string | null | undefined][] = [
    ['Conducted by', info.conducting_body && splitFact(info.conducting_body).head],
    ['Stages', stages],
    ['Paper', pattern ? `${pattern}${(info.pattern?.papers?.length ?? 0) > 1 ? ` (+${info.pattern!.papers!.length - 1} more)` : ''}` : null],
    ['Mode', ok(info.mode) ? clipFact(info.mode) : null],
    ['Fee', fee],
    ['Who can apply', ok(info.eligibility?.education) ? clipFact(info.eligibility!.education) : null],
    ['Seats', ok(info.seats_or_vacancies) ? splitFact(info.seats_or_vacancies).head : null],
  ]
  const upcoming = p.events.filter((e) => endOf(e) >= now).slice(0, 3)
  const plan = planFocus(info, p.daysToExam)
  const links = officialLinks(info.official_website)
  return (
    <div className="card pad brief">
      <div className="brief-head">
        <div>
          <span className="eyebrow">About the exam · {info.category}</span>
          <h3>{info.full_name ?? info.name}</h3>
        </div>
        {links[0] && <a className="btn sm" href={links[0].href} target="_blank" rel="noreferrer">Official site ↗</a>}
      </div>
      {info.purpose && <p className="brief-purpose">{info.purpose}</p>}
      <div className="facts">{facts.filter(([, v]) => v).map(([l, v]) => <div key={l}><span className="l">{l}</span><span className="v">{v}</span></div>)}</div>
      {(upcoming.length > 0 || plan) && (
        <div className="brief-next">
          <p className="sub">What to do next</p>
          <ol className="steps">
            {upcoming.map((e) => <li key={e.key + (e.session ?? '') + e.start}><b>{e.label.split(' (')[0]}</b> · {fmtRange(e)} <span className="muted">({e.start > now ? inDays(e.start, now) : 'on now'}{e.status === 'expected' ? ', expected' : e.status === 'tentative' ? ', tentative' : ''})</span></li>)}
            {plan?.focus.map((f) => <li key={f}>{f}</li>)}
          </ol>
          {plan && <p className="fine">From the {plan.months}-month plan for this exam.</p>}
        </div>
      )}
      <div className="brief-jump">{JUMP.filter(([, , show]) => show(info)).map(([id, label]) => <Link key={id} className="chip" to={`/exams/${info.id}#${id}`}>{label}</Link>)}</div>
    </div>
  )
}

/** Sidebar: the exam's next dates. Falls back to the dates in its file, then to its usual months. */
export function DatesCard({ info, p, now }: { info: ExamInfo; p: PhaseInfo; now: number }) {
  const rows = p.events.filter((e) => endOf(e) >= now).slice(0, 4)
  const legacy = !rows.length ? nextEvent(info, now) : null
  return (
    <div className="card pad">
      <div className="sec-title">Key dates <Link to={`/exams/${info.id}#dates`}>All</Link></div>
      <div className="side-list">
        {rows.map((e) => (
          <div key={e.key + (e.session ?? '') + e.start} className="sd-row"><span><b>{e.label.split(' (')[0]}</b><span className="fine">{fmtRange(e)}</span></span><StatusPill s={e.status} /></div>
        ))}
        {legacy && <div className="sd-row"><span><b>{legacy.label.split(' (')[0]}</b><span className="fine">{fmtLegacyDate(legacy.date)}</span></span></div>}
        {!rows.length && !legacy && <div className="muted">{info.timeline?.typical_months ? `Usually: ${info.timeline.typical_months}` : 'No dates announced yet.'}</div>}
      </div>
    </div>
  )
}

/** Sidebar: the latest cut-offs we have, first few rows. */
export function CutoffCard({ info }: { info: ExamInfo }) {
  const last = [...(info.past_stats ?? [])].sort((a, b) => b.year - a.year).find((s) => cutoffRows(s.cutoffs).length)
  if (!last) return null
  const rows = cutoffRows(last.cutoffs)
  return (
    <div className="card pad">
      <div className="sec-title">{last.year} cut-off <Link to={`/exams/${info.id}#results`}>All years</Link></div>
      <div className="side-list">{rows.slice(0, 5).map(([l, v]) => <div key={l}><span className="clamp2">{l}</span><b className="mono">{v}</b></div>)}</div>
      {rows.length > 5 && <p className="fine" style={{ marginTop: 6 }}>+{rows.length - 5} more on the exam page</p>}
    </div>
  )
}

/** Sidebar: the chapters past papers ask most, each a link into practice. */
export function MostAskedCard({ index, exam }: { index: ContentIndex; exam: string }) {
  const wt = weightage(index, exam).slice(0, 5)
  if (!wt.length) return null
  return (
    <div className="card pad">
      <div className="sec-title">Most asked <Link to={`/exams/${exam}#trends`}>Trends</Link></div>
      <div className="side-list">
        {wt.map((r) => { const [s, c] = r.key.split('/'); return <div key={r.key}><Link className="clamp1" to={`/practice/${s}/${c}`}>{chapterOf(index.taxonomy, s!, c!).chapter?.name ?? c}</Link><span className="mono">{r.pct.toFixed(1)}%</span></div> })}
      </div>
    </div>
  )
}
