import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useApp, useTargets } from '../state'
import { Bar, PaperList, SHORT, SyllabusTree, activeMock, lastResult, shortName } from '../components/ui'
import { mockPath, paperTitle } from '../lib/content'
import { fmtMarks } from '../lib/scoring'
import { clock } from '../lib/stats'
import type { PaperEntry } from '../lib/types'

export function Exam() {
  const { id = '' } = useParams()
  const { index } = useApp()
  const nav = useNavigate()
  if (!index) return null
  const exams = index.taxonomy.exams
  if (!exams[id]) return <Navigate to={`/exam/${Object.keys(exams)[0]}`} replace />
  const papers = index.papers.filter((p) => p.exam === id)
  const latest = papers[0]
  const neg = (m: number[], f = 0) => (f ? m.map((x) => `−${fmtMarks(x * f)}`).join(' or ') : '0')

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="row between">
        <div className="page-head"><span className="eyebrow">Exam</span><h2>{exams[id]}</h2></div>
        <div className="seg">{Object.keys(exams).map((e) => <button key={e} className={e === id ? 'on' : ''} onClick={() => nav(`/exam/${e}`)}>{SHORT[e] ?? e}</button>)}</div>
      </div>
      <div className="exam-grid">
        <div className="grid">
          <div className="card pad">
            <div className="sec-title">
              <span>Pattern &amp; marking</span>
              {latest && <span className="mono muted" style={{ fontSize: 13 }}>{latest.count} Q · {latest.total_marks} marks · {latest.duration_min} min</span>}
            </div>
            {latest ? (
              <>
                <div className="tscroll">
                  <table className="pattern">
                    <thead><tr><th>Section</th><th>Type</th><th>Questions</th><th>Marks each</th><th>Negative</th></tr></thead>
                    <tbody>
                      {latest.sections.map((s) => {
                        // JEE sections state their negative marks per question; older exams use a fraction of the marks
                        const n = s.negative?.length ? s.negative.map((x) => (x ? `−${fmtMarks(x)}` : '0')).join(' or ') : neg(s.marks ?? [], latest.negative_fraction[s.type])
                        return (
                          <tr key={s.id}>
                            <td>{s.name}</td><td>{s.type.toUpperCase()}{s.partial ? ' · partial' : ''}</td>
                            <td>{s.count}{s.attempt_limit ? ` (attempt ${s.attempt_limit})` : ''}</td>
                            <td>{(s.marks ?? []).join(' or ')}</td>
                            <td className={n === '0' ? 'zero' : 'neg'}>{n}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="fine" style={{ marginTop: 8 }}>From the {paperTitle(latest)} paper. {latest.sections.some((s) => s.partial) ? 'Multiple-correct questions give partial marks when no wrong option is chosen.' : 'MSQ is all-or-nothing.'} NAT answers are accepted within the official range. Dropped questions are not scored.</p>
              </>
            ) : <p className="muted">Pattern appears once a past paper for this exam is added.</p>}
          </div>
          <div className="card pad">
            <div className="sec-title"><span>Syllabus</span><span className="row" style={{ gap: 14, fontSize: 12, color: 'var(--muted)', fontWeight: 400 }}><span>solved / total</span><span>accuracy</span></span></div>
            <SyllabusTree exam={id} />
          </div>
        </div>
        <div className="card pad">
          <div className="sec-title"><span>Past papers · mocks</span><span className="fine">{papers.length} papers</span></div>
          <PaperList papers={papers} />
        </div>
      </div>
    </div>
  )
}

export function Mocks() {
  const { index, data } = useApp()
  const targets = useTargets()
  const [tab, setTab] = useState('all')
  if (!index || !data) return null
  const tax = index.taxonomy
  const exams = targets.filter((e) => index.papers.some((p) => p.exam === e))
  const shown = tab === 'all' ? exams : exams.filter((e) => e === tab)
  const papers = index.papers.filter((p) => exams.includes(p.exam))
  const done = data.mocks.filter((m) => m.submittedAt && m.result)
  const attempted = new Set(done.map((m) => m.file)).size
  const running = data.mocks.filter((m) => !m.submittedAt).sort((a, b) => b.startedAt - a.startedAt)[0]
  const runPaper = running && index.papers.find((p) => p.file === running.file)

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="page-head">
        <span className="eyebrow">PYQ mock tests</span>
        <h2>Full papers, real timer</h2>
        <p>Every paper runs with its own clock, section pattern and negative marking, exactly as the exam does. Answers save as you go, and the paper is scored the moment you submit.</p>
      </div>

      {running && runPaper && (
        <div className="resume-bar">
          <div>
            <span className="eyebrow">Mock in progress</span>
            <h3>{running.title}</h3>
            <span className="mono fine">{Object.keys(running.answers).length} of {runPaper.count} answered · {running.endsAt > Date.now() ? `${clock(running.endsAt - Date.now())} left` : 'time up'}</span>
          </div>
          <Link className="btn primary" to={mockPath(running)}>Resume mock</Link>
        </div>
      )}

      <div className="mock-sum">
        <div><span className="v mono">{papers.length}</span><span className="l">papers available</span></div>
        <div><span className="v mono">{attempted}</span><span className="l">papers attempted</span></div>
        <div><span className="v mono">{done.length}</span><span className="l">mocks submitted</span></div>
        <div><span className="v mono">{done.length ? `${Math.round(Math.max(...done.map((m) => (100 * m.result!.score) / m.result!.total)))}%` : '—'}</span><span className="l">best score</span></div>
      </div>

      {exams.length > 1 && (
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'all'} className={tab === 'all' ? 'on' : ''} onClick={() => setTab('all')}>All exams</button>
          {exams.map((e) => (
            <button key={e} role="tab" aria-selected={tab === e} className={tab === e ? 'on' : ''} onClick={() => setTab(e)}>{shortName(tax, e)}</button>
          ))}
        </div>
      )}

      {shown.map((e) => {
        const list = index.papers.filter((p) => p.exam === e)
        const neg = list[0]?.negative_fraction ?? {}
        const negText = Object.entries(neg).filter(([, f]) => f).map(([t, f]) => `${t.toUpperCase()} −${fmtMarks(f as number)} × marks`).join(' · ')
        return (
          <section key={e} className="grid" style={{ gap: 10 }}>
            <div className="sec-title">
              <span>{tax.exams[e]} <span className="h-sub">{list.length} papers{negText ? ` · ${negText}` : ''}</span></span>
              <Link to={`/exam/${e}`}>Exam page →</Link>
            </div>
            {/* exams with many papers per year (JEE shifts) get a heading per year */}
            {[...new Set(list.map((p) => p.year))].map((y) => (
              <div key={y} className="grid" style={{ gap: 8 }}>
                {list.some((p) => p.label) && <h4 className="yr-head">{y}<span className="fine"> · {list.filter((p) => p.year === y).length} papers</span></h4>}
                <div className="mock-grid">
                  {list.filter((p) => p.year === y).map((p) => <MockCard key={p.file} p={p} />)}
                </div>
              </div>
            ))}
          </section>
        )
      })}

      {!exams.length && <p className="muted">No past papers for your exams yet. Pick more exams on <Link to="/">Home</Link>.</p>}
    </div>
  )
}

/** One paper: year, pattern, and what you did with it last time. */
function MockCard({ p }: { p: PaperEntry }) {
  const { data } = useApp()
  const to = mockPath(p)
  const act = data && activeMock(data.mocks, p.file)
  const last = data && lastResult(data.mocks, p.file)
  const pctScore = last?.result ? Math.max(0, (100 * last.result.score) / last.result.total) : null
  return (
    <article className={`mock-card${act ? ' live' : ''}`}>
      <div className="mc-top">
        <span className="mc-yr">{paperTitle(p)}</span>
        {act ? <span className="pill warnp">In progress</span>
          : last?.result ? <span className="pill ok">Attempted</span> : null}
      </div>
      <div className="mc-meta mono">{p.count} Q · {p.total_marks} marks{p.duration_min ? ` · ${p.duration_min / 60} h` : ''}</div>
      {act ? (
        <div className="mc-state"><span><b>{Object.keys(act.answers).length}</b> of {p.count} answered · {act.endsAt > Date.now() ? `${clock(act.endsAt - Date.now())} left` : 'time up'}</span></div>
      ) : last?.result ? (
        <div className="mc-state">
          <div className="row between"><span><b className="mono">{last.result.score.toFixed(2)}</b> / {last.result.total}</span><span className="fine">{new Date(last.submittedAt!).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></div>
          <Bar v={pctScore ?? 0} />
        </div>
      ) : (
        <div className="mc-state" />
      )}
      <div className="mc-act">
        {act ? <Link className="btn primary sm" to={to}>Resume</Link>
          : last?.result ? <><Link className="btn sm" to={`/result/${last.id}`}>Review</Link><Link className="btn ghost sm" to={to}>Retake</Link></>
            : <Link className="btn primary sm" to={to}>Start mock</Link>}
      </div>
    </article>
  )
}
