/** The focus exam's sidebar cards on Home: its dates, last cut-off and most-asked chapters.
 * Everything comes from the exam's own file, its live overlay and the papers on this site; a card with nothing to show is left out. */
import { useAnalysisExams } from '../lib/analysisLinks'
import { Link } from 'react-router'
import { endOf, nextEvent, type ExamInfo, type PhaseInfo } from '../lib/exams'
import { fmtLegacyDate, fmtRange } from '../lib/examView'
import { weightage } from '../lib/examFacts'
import { chapterOf } from '../lib/content'
import type { ContentIndex } from '../lib/types'
import { StatusPill, cutoffRows } from './ExamSections'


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
  const hasAnalysis = useAnalysisExams()?.has(exam)
  const wt = weightage(index, exam).slice(0, 5)
  if (!wt.length) return null
  return (
    <div className="card pad">
      <div className="sec-title">Most asked {hasAnalysis ? <Link to={`/analysis/${exam}`}>Full analysis</Link> : <Link to={`/exams/${exam}#trends`}>Trends</Link>}</div>
      <div className="side-list">
        {wt.map((r) => { const [s, c] = r.key.split('/'); return <div key={r.key}><Link className="clamp1" to={`/practice/${s}/${c}`}>{chapterOf(index.taxonomy, s!, c!).chapter?.name ?? c}</Link><span className="mono">{r.pct.toFixed(1)}%</span></div> })}
      </div>
    </div>
  )
}
