import { useEffect, useState } from 'react'
import { useTitle } from '../lib/useTitle'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAccess, useActiveExam, useApp, useTargets } from '../state'
import { useUnlockGate } from '../components/gateContext'
import { Bar, activeMock, lastResult, shortName } from '../components/ui'
import { mockPath, paperTitle } from '../lib/content'
import { fmtMarks } from '../lib/scoring'
import { clock } from '../lib/stats'
import { isMockUnlocked } from '../lib/paywall'
import type { PaperEntry } from '../lib/types'

export function Mocks() {
  useTitle('Mock tests')
  const { index, data } = useApp()
  const gate = useUnlockGate()
  const loc = useLocation(), nav = useNavigate()
  // Sent here from a locked mock's direct link: explain why (or go to the unlock page), once.
  useEffect(() => {
    const exam = (loc.state as { locked?: string } | null)?.locked
    if (exam) { nav('.', { replace: true, state: null }); gate(exam) }
  }, [])
  const access = useAccess()
  const targets = useTargets()
  const [tab, setTab] = useState(useActiveExam() ?? 'all') // opens on the focus exam; "All exams" shows the rest of your exams
  if (!index || !data) return null
  const tax = index.taxonomy
  const exams = targets.filter((e) => index.papers.some((p) => p.exam === e))
  const shown = exams.includes(tab) ? exams.filter((e) => e === tab) : exams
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
          {isMockUnlocked(index.papers, runPaper.exam, runPaper.file, access)
            ? <Link className="btn primary" to={mockPath(running)}>Resume mock</Link>
            : <button className="btn primary" onClick={() => gate(runPaper.exam)}>Unlock to resume</button>}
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
          <button role="tab" aria-selected={!exams.includes(tab)} className={!exams.includes(tab) ? 'on' : ''} onClick={() => setTab('all')}>All exams</button>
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
              <Link to={`/exams/${e}`}>Exam page →</Link>
            </div>
            {/* exams with many papers per year (JEE shifts) get a heading per year and their own grid row so
                same-year shifts cluster together; one-paper-per-year exams share a single grid so every
                year's card wraps neatly side by side instead of one card per row */}
            {list.some((p) => p.label) ? (
              [...new Set(list.map((p) => p.year))].map((y) => (
                <div key={y} className="grid" style={{ gap: 8 }}>
                  <h4 className="yr-head">{y}<span className="fine"> · {list.filter((p) => p.year === y).length} papers</span></h4>
                  <div className="mock-grid">
                    {list.filter((p) => p.year === y).map((p) => <MockCard key={p.file} p={p} />)}
                  </div>
                </div>
              ))
            ) : (
              <div className="mock-grid">
                {list.map((p) => <MockCard key={p.file} p={p} />)}
              </div>
            )}
          </section>
        )
      })}

      {!exams.length && <p className="muted">No past papers for your exams yet. Pick more exams on <Link to="/">Home</Link>.</p>}
    </div>
  )
}

/** One paper: year, pattern, and what you did with it last time — locked (with an unlock CTA) if it's neither owned nor a free-preview mock. */
function MockCard({ p }: { p: PaperEntry }) {
  const { index, data } = useApp()
  const access = useAccess()
  const gate = useUnlockGate()
  const to = mockPath(p)
  const act = data && activeMock(data.mocks, p.file)
  const last = data && lastResult(data.mocks, p.file)
  const pctScore = last?.result ? Math.max(0, (100 * last.result.score) / last.result.total) : null
  const unlocked = index ? isMockUnlocked(index.papers, p.exam, p.file, access) : true

  return (
    <article className={`mock-card${act ? ' live' : ''}${unlocked ? '' : ' locked'}`}>
      <div className="mc-top">
        <span className="mc-yr">{paperTitle(p)}</span>
        {!unlocked ? <span className="pill">🔒 Locked</span>
          : act ? <span className="pill warnp">In progress</span>
          : last?.result ? <span className="pill ok">Attempted</span> : null}
      </div>
      <div className="mc-meta mono">{p.count} Q · {p.total_marks} marks{p.duration_min ? ` · ${p.duration_min / 60} h` : ''}</div>
      {!unlocked ? (
        <div className="mc-state muted">Unlock {p.exam} for the full paper</div>
      ) : act ? (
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
        {!unlocked ? <button className="btn primary sm" onClick={() => gate(p.exam)}>Unlock to start →</button>
          : act ? <Link className="btn primary sm" to={to}>Resume</Link>
          : last?.result ? <><Link className="btn sm" to={`/result/${last.id}`}>Review</Link><Link className="btn ghost sm" to={to}>Retake</Link></>
            : <Link className="btn primary sm" to={to}>Start mock</Link>}
      </div>
    </article>
  )
}
