import { useEffect } from 'react'
import { useSticky } from '../lib/tabMemory'
import { useTitle } from '../lib/useTitle'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAccess, useActiveExam, useApp, useTargets } from '../state'
import { ExamCountdownNote } from '../components/ExamCountdownNote'
import { ExamTabStrip } from '../components/ExamTabStrip'
import { TestsSwitch } from '../components/TestsSwitch'
import { useUnlockGate } from '../components/gateContext'
import { Select } from '../components/Select'
import { Bar, activeMock, lastResult, shortName, Loading } from '../components/ui'
import { mockPath, paperTitle, prefetchFile } from '../lib/content'
import { isCustom } from '../lib/customTest'
import { fmtMarks } from '../lib/scoring'
import { clock, fmtMinutes } from '../lib/stats'
import { mockTimeLeft } from '../lib/sectional'
import { isMockUnlocked } from '../lib/paywall'
import { MOCK_SORT_LABELS, STATUS_LABELS, filterPapers, paperState, type MockSort, type MockStatus } from '../lib/mockList'
import type { PaperEntry } from '../lib/types'

export function Mocks() {
  useTitle('Mock tests')
  const { index, data, setActive } = useApp()
  const gate = useUnlockGate()
  const loc = useLocation(), nav = useNavigate()
  // Sent here from a locked mock's direct link: explain why (or go to the unlock page), once.
  useEffect(() => {
    const exam = (loc.state as { locked?: string } | null)?.locked
    if (exam) { nav('.', { replace: true, state: null }); gate(exam) }
  }, [])
  const access = useAccess()
  const targets = useTargets()
  const [find, setFind] = useSticky('mocks:find', ''), [status, setStatus] = useSticky<MockStatus | 'locked' | ''>('mocks:status', ''), [year, setYear] = useSticky('mocks:year', ''), [subject, setSubject] = useSticky('mocks:subject', ''), [sort, setSort] = useSticky<MockSort>('mocks:sort', 'newest')
  const active = useActiveExam()
  if (!index || !data) return <Loading what="Loading" />
  const tax = index.taxonomy
  const tabs = targets.filter((e) => index.papers.some((p) => p.exam === e)) // exams you can switch between (desktop strip; phones use the header dropdown)
  const exams = active && targets.includes(active) && index.papers.some((p) => p.exam === active) ? [active] : [] // only the exam picked on Home / in the header
  const papers = index.papers.filter((p) => exams.includes(p.exam))
  const done = data.mocks.filter((m) => m.submittedAt && m.result && !isCustom(m) && exams.includes(m.exam)) // Test series attempts have their own page
  const attempted = new Set(done.map((m) => m.file)).size
  const years = [...new Set(papers.map((p) => p.year))].sort((a, b) => b - a)
  const subjects = [...new Set(papers.map((p) => p.subject).filter((x): x is string => !!x))].sort() // multi-subject exams (CUET UG): one heading + filter per subject
  const query = { q: find, status, year, sort, subject }
  const isLocked = (p: PaperEntry) => !isMockUnlocked(index.papers, p.exam, p.file, access)
  const nActive = [find.trim(), status, year, subject].filter(Boolean).length
  const running = data.mocks.filter((m) => !m.submittedAt && !isCustom(m) && exams.includes(m.exam)).sort((a, b) => b.startedAt - a.startedAt)[0]
  const runPaper = running && index.papers.find((p) => p.file === running.file)

  return (
    <div className="grid" style={{ gap: 18 }}>
      <TestsSwitch cur="mocks" />
      <div className="page-head">
        <span className="eyebrow">PYQ mock tests</span>
        <h1>Full papers, real timer</h1>
        <p>Every paper runs with its own clock, section pattern and negative marking, exactly as the exam does. Answers save as you go, and the paper is scored the moment you submit.</p>
        <ExamCountdownNote exam={active} />
      </div>

      {running && runPaper && (() => {
        const left = mockTimeLeft(running)
        const qTarget = runPaper.sections.some((s) => s.optional) ? 65 : runPaper.count
        return (
          <div className="resume-bar">
            <div>
              <span className="eyebrow">{running.pausedAt != null ? 'Mock paused' : 'Mock in progress'}</span>
              <h3>{running.title}</h3>
              <span className="mono fine">
                {Object.keys(running.answers).length} of {qTarget} answered · {running.pausedAt != null ? `Paused · ${clock(Math.max(0, left))} left` : left > 0 ? `${clock(left)} left` : 'time up'}
              </span>
            </div>
            {isMockUnlocked(index.papers, runPaper.exam, runPaper.file, access)
              ? <Link className="btn primary" to={mockPath(running)}>Resume mock</Link>
              : <button className="btn primary" onClick={() => gate(runPaper.exam)}>Unlock to resume</button>}
          </div>
        )
      })()}

      <div className="mock-sum">
        <div><span className="v mono">{papers.length}</span><span className="l">papers available</span></div>
        <div><span className="v mono">{attempted}</span><span className="l">papers attempted</span></div>
        <div><span className="v mono">{done.length}</span><span className="l">mocks submitted</span></div>
        <div><span className="v mono">{done.length ? `${Math.round(Math.max(0, ...done.map((m) => (100 * m.result!.score) / m.result!.total)))}%` : '—'}</span><span className="l">best score</span></div>
      </div>

      {tabs.length > 1 && (
        <ExamTabStrip activeKey={active}>
          {tabs.map((e) => <button key={e} type="button" role="tab" aria-selected={e === active} className={e === active ? 'on' : ''} onClick={() => setActive(e)}>{shortName(tax, e)}</button>)}
        </ExamTabStrip>
      )}

      <div className="ptool card">
        <div className="ptool-row tb-compact mocks-row">
          <label className="psearch">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder={subjects.length ? 'Search by subject, year or date…' : 'Search by year or shift…'} aria-label="Search papers" />
          </label>
          <div className="presets" role="group" aria-label="Status">
            {(['', 'new', 'progress', 'done', 'locked'] as const).map((k) => <button key={k || 'all'} className={`chip ${status === k ? 'on' : ''}`} aria-pressed={status === k} onClick={() => setStatus(k)}>{k ? STATUS_LABELS[k] : 'All'}</button>)}
          </div>
          {subjects.length > 1 && (
            <div className="presets" role="group" aria-label="Subject">
              {['', ...subjects].map((k) => <button key={k || 'all'} className={`chip ${subject === k ? 'on' : ''}`} aria-pressed={subject === k} onClick={() => setSubject(k)}>{k || 'All subjects'}</button>)}
            </div>
          )}
          <div className="ptool-right">
            {years.length > 1 && <Select label="Year" value={year} onChange={setYear} options={[{ value: '', label: 'All years' }, ...years.map((y) => ({ value: String(y), label: String(y) }))]} />}
            <Select label="Sort papers" prefix="Sort" value={sort} onChange={(v) => setSort(v as MockSort)} options={(Object.keys(MOCK_SORT_LABELS) as MockSort[]).map((m) => ({ value: m, label: MOCK_SORT_LABELS[m] }))} />
          </div>
        </div>
        {nActive > 0 && <div className="pactive"><span className="pcount">Filters on</span><button className="linkbtn" style={{ margin: 0 }} onClick={() => { setFind(''); setStatus(''); setYear(''); setSubject('') }}>Clear all</button></div>}
      </div>

      {exams.map((e) => {
        const all = index.papers.filter((p) => p.exam === e)
        const list = filterPapers(all, query, data.mocks, isLocked)
        const neg = all[0]?.negative_fraction ?? {}
        const negText = Object.entries(neg).filter(([, f]) => f).map(([t, f]) => `${t.toUpperCase()} −${fmtMarks(f as number)} × marks`).join(' · ')
        return (
          <section key={e} className="grid" style={{ gap: 10 }}>
            <div className="sec-title">
              <span>{tax.exams[e]} <span className="h-sub">{list.length === all.length ? `${all.length} papers` : `${list.length} of ${all.length} papers`}{negText ? ` · ${negText}` : ''}</span></span>
              <Link to={`/exams/${e}`}>Exam page →</Link>
            </div>
            {/* exams with many papers per year (JEE shifts) get a heading per year and their own grid row so
                same-year shifts cluster together; one-paper-per-year exams share a single grid so every
                year's card wraps neatly side by side instead of one card per row */}
            {!list.length ? <p className="muted">No papers match these filters.</p> : list.some((p) => p.subject) ? (
              [...new Set(list.map((p) => p.subject ?? 'Other'))].sort().map((sj) => {
                const rows = list.filter((p) => (p.subject ?? 'Other') === sj)
                return (
                  <div key={sj} className="grid" style={{ gap: 8 }}>
                    <h4 className="yr-head">{sj}<span className="fine"> · {rows.length} paper{rows.length === 1 ? '' : 's'}</span></h4>
                    <div className="mock-grid">
                      {rows.map((p) => <MockCard key={p.file} p={p} grouped />)}
                    </div>
                  </div>
                )
              })
            ) : list.some((p) => list.some((o) => o !== p && o.year === p.year)) && sort !== 'score' ? (
              [...new Set(list.map((p) => p.year))].map((y) => (
                <div key={y} className="grid" style={{ gap: 8 }}>
                  <h4 className="yr-head">{y}<span className="fine"> · {list.filter((p) => p.year === y).length} paper{list.filter((p) => p.year === y).length === 1 ? '' : 's'}</span></h4>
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

      {!exams.length && (
        <div className="card pad mocks-empty">
          <span className="eyebrow">Past papers coming soon</span>
          <h3>No timed past papers for {active ? tax.exams[active] ?? active : 'this exam'} yet</h3>
          <p className="muted">You can still practise chapter-wise questions or build a custom timed test from the question bank right now.</p>
          <div className="row" style={{ gap: 10, flexWrap: 'wrap', marginTop: 6 }}>
            {active && <Link className="btn primary sm" to={`/practice/${active}`}>Practice {shortName(tax, active)} chapter-wise →</Link>}
            {active && <Link className="btn sm" to={`/tests/${active}/new`}>Build a custom test →</Link>}
          </div>
        </div>
      )}
    </div>
  )
}

/** One paper: year, pattern, and what you did with it last time — locked (with an unlock CTA) if it's neither owned nor a free-preview mock. */
function MockCard({ p, grouped }: { p: PaperEntry; grouped?: boolean }) {
  const { index, data } = useApp()
  const access = useAccess()
  const gate = useUnlockGate()
  const to = mockPath(p)
  const act = data && activeMock(data.mocks, p.file)
  const last = data && lastResult(data.mocks, p.file)
  const pctScore = last?.result ? Math.max(0, (100 * last.result.score) / last.result.total) : null
  const unlocked = index ? isMockUnlocked(index.papers, p.exam, p.file, access) : true
  const optSecs = p.sections.filter((s) => s.optional)
  const optPick = optSecs.length ? Math.min(optSecs.length, Math.max(1, p.optional_pick ?? 2)) : 0

  return (
    <article className={`mock-card${act ? ' live' : ''}${unlocked ? '' : ' locked'}`} onPointerEnter={unlocked ? () => prefetchFile(p.file) : undefined} onTouchStart={unlocked ? () => prefetchFile(p.file) : undefined}>
      <div className="mc-top">
        <span className="mc-yr">{grouped && p.subject && p.label ? `${p.year} · ${p.label.replace(`${p.subject} · `, '')}` : paperTitle(p)}</span>
        {!unlocked ? <span className="pill">🔒 Locked</span>
          : act ? <span className="pill warnp">{act.pausedAt != null ? 'Paused' : 'In progress'}</span>
          : last?.result ? <span className="pill ok">Attempted</span> : null}
      </div>
      <div className="mc-meta mono">{optSecs.length ? `65 of ${p.count}` : p.count} Q · {p.total_marks} marks{p.duration_min ? ` · ${fmtMinutes(p.duration_min)}` : ''}</div>
      {optSecs.length > 0 && <div className="fine" style={{ marginTop: -2 }}>Choose {optPick} of {optSecs.length} optional sections</div>}
      {!unlocked ? (
        <div className="mc-state muted">Unlock {shortName(index?.taxonomy, p.exam)} for the full paper</div>
      ) : act ? (() => {
        const left = mockTimeLeft(act)
        const qTarget = optSecs.length ? 65 : p.count
        return <div className="mc-state"><span><b>{Object.keys(act.answers).length}</b> of {qTarget} answered · {act.pausedAt != null ? `Paused · ${clock(Math.max(0, left))} left` : left > 0 ? `${clock(left)} left` : 'time up'}</span></div>
      })() : last?.result ? (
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
