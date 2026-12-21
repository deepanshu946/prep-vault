import { useEffect, useMemo, useRef, useState } from 'react'
import { useSticky } from '../lib/tabMemory'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { useTitle } from '../lib/useTitle'
import { useAccess, useActiveExam, useApp, useTargets } from '../state'
import { ExamCountdownNote } from '../components/ExamCountdownNote'
import { ExamTabStrip } from '../components/ExamTabStrip'
import { SectionBar } from '../components/ExamSections'
import { TestsSwitch } from '../components/TestsSwitch'
import { useUnlockGate } from '../components/gateContext'
import { Select } from '../components/Select'
import { Bar, activeMock, lastResult, shortName, Loading } from '../components/ui'
import { chapterOf, loadTests, subjectLabel } from '../lib/content'
import { KIND_LABEL, countOf, isCustom, latestPaper, newSession, runFromDef, sectionRule, totalMarks } from '../lib/customTest'
import { examFacts } from '../lib/examFacts'
import { STATUS_LABELS, paperState, type MockStatus } from '../lib/mockList'
import { hasFullAccess } from '../lib/paywall'
import { activeElapsedMs, mockTimeLeft, sectionalPlan } from '../lib/sectional'
import { fmtDur, fmtMinutes } from '../lib/stats'
import { TEST_SORT_LABELS, doneRuns, filterTests, nextUp, progressOf, questionsForFirstFullTest, scorePct, seriesStats, testFile, type TestSort } from '../lib/testSeries'
import { hasCalculator } from '../lib/calculator'
import type { MockSession, TestDef, TestFile } from '../lib/types'

const NEW_DAYS = 14
/** Added in the last two weeks, and not part of the very first batch (when every test is new, none of them is worth flagging). */
const isNew = (d: TestDef, all: TestDef[]) => Date.now() - Date.parse(d.added) < NEW_DAYS * 86400000 && all.some((x) => x.added < d.added)
export const dur = fmtMinutes
const day = (ts: number) => new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
const pct = (v: number | null) => (v == null ? '—' : `${Math.round(v)}%`)

/** The exam this page is about: the tab picked here, else the site's focus exam, else the first exam. Picking a tab also switches the whole site to it. */
function useExam() {
  const { setActive } = useApp()
  const targets = useTargets(), active = useActiveExam()
  const [tab, setTab] = useSticky<string | null>('tests:exam', null)
  const exam = tab && targets.includes(tab) ? tab : active && targets.includes(active) ? active : targets[0]
  return { exam, targets, pick: (e: string) => { setTab(e); setActive(e) } }
}

/** Loads one exam's ready-made tests (content/tests/<exam>.json). undefined while loading, null when the exam has none. */
function useTests(exam: string | undefined) {
  const [tf, setTf] = useState<TestFile | null | undefined>(undefined)
  useEffect(() => {
    let on = true
    setTf(undefined)
    if (exam) loadTests(exam).then((t) => on && setTf(t))
    return () => { on = false }
  }, [exam])
  return tf
}

export function Tests() {
  useTitle('Test series')
  const { index, data, saveMock } = useApp()
  const access = useAccess(), gate = useUnlockGate()
  const loc = useLocation(), nav = useNavigate()
  const { exam, targets, pick } = useExam()
  const tf = useTests(exam)
  const [find, setFind] = useSticky('tests:find', ''), [status, setStatus] = useSticky<MockStatus | 'locked' | ''>('tests:status', ''), [sort, setSort] = useSticky<TestSort>('tests:sort', 'number'), [subj, setSubj] = useSticky('tests:subj', '')
  // Sent here from a test whose questions turned out to be locked (the trial ended mid-test, an old link): explain once.
  useEffect(() => {
    const e = (loc.state as { locked?: string } | null)?.locked
    if (e) { nav('.', { replace: true, state: null }); gate(e) }
  }, [])
  // Filters belong to one exam: clear them when the exam changes, but not on the first render (that would wipe what useSticky just restored after a tab switch)
  const shownExam = useRef(exam)
  useEffect(() => {
    if (shownExam.current && shownExam.current !== exam) { setFind(''); setStatus(''); setSort('number'); setSubj('') }
    shownExam.current = exam
  }, [exam])
  const defs = tf?.tests ?? []
  const full = useMemo(() => defs.filter((d) => d.kind === 'full' || d.kind === 'mini'), [tf])
  if (!index || !data || !exam) return null
  const tax = index.taxonomy, short = shortName(tax, exam), facts = examFacts(index, exam)
  const locked = !hasFullAccess(access, exam)
  const runs = doneRuns(data.mocks, exam), stats = seriesStats(runs)
  const running = data.mocks.filter((m) => isCustom(m) && !m.submittedAt && m.exam === exam).sort((a, b) => b.startedAt - a.startedAt)[0]
  const next = nextUp(defs, data.mocks, exam, data.attempts), prog = progressOf(defs, data.mocks, exam)
  const topics = defs.filter((d) => d.kind === 'topic' || d.kind === 'mix')
  const shownFull = filterTests(full, { q: find, status, sort }, data.mocks, exam, locked)
  const nActive = [find.trim(), status].filter(Boolean).length
  const paper = latestPaper(index.papers, exam)
  const need = questionsForFirstFullTest(paper?.count ?? 60)
  const retake = async (m: MockSession) => { // a student's own test: a new attempt at the same questions
    const s = newSession(m.exam, { ...m.custom!, testId: undefined }, m.title)
    await saveMock(s, true)
    nav(`/test/${s.id}`)
  }
  const open = (d: TestDef) => (locked ? gate(exam) : nav(`/tests/${exam}/${d.id}`))
  const build = <Link className="btn primary lg" to={`/tests/${exam}/new`}>Build a test</Link>

  const canBuild = facts.bank + facts.pyq > 0 // an exam with no questions has nothing to build from
  const head = (
    <>
    <TestsSwitch cur="tests" />
    <div className="head-row">
      <div className="page-head">
        <span className="eyebrow">Test series · {tax.exams[exam] ?? short}</span>
        <h1>Timed tests for {short}</h1>
        <p>Ready-made full-length and topic tests built from our practice questions, plus a builder for your own. Every test runs on a real clock, with the exam's own marking, and is scored the moment you submit.</p>
        <ExamCountdownNote exam={exam} />
      </div>
      {canBuild && (
        <Link className="btn primary lg" to={`/tests/${exam}/new`}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          Build your own test
        </Link>
      )}
    </div>
    </>
  )
  const tabs = targets.length > 1 && (
    <ExamTabStrip activeKey={exam}>
      {targets.map((e) => <button key={e} type="button" role="tab" aria-selected={e === exam} className={e === exam ? 'on' : ''} onClick={() => pick(e)}>{shortName(tax, e)}</button>)}
    </ExamTabStrip>
  )
  const buildCard = (text: string) => (
    <div className="card build-card">
      <div><span className="eyebrow">Your own test</span><h3>Build your own test</h3><p>{text}</p></div>
      {build}
    </div>
  )

  // ---- exams with nothing to build a test from, or nothing ready-made yet
  if (!facts.bank && !facts.pyq)
    return (
      <div className="grid" style={{ gap: 18 }}>
        {head}{tabs}
        <div className="card empty-dash">
          <span className="pill">No questions yet</span>
          <h3>{short} has no questions on Prep Vault yet</h3>
          <p>We haven't added past papers or practice questions for this exam, so there is nothing to build a test from. Tests appear here automatically once questions are added.</p>
          <div className="row"><Link className="btn primary" to={`/exams/${exam}`}>View the exam page</Link><Link className="btn" to="/exams">Browse other exams</Link></div>
        </div>
      </div>
    )
  if (!facts.bank)
    return (
      <div className="grid" style={{ gap: 18 }}>
        {head}{tabs}
        <div className="card empty-dash">
          <span className="pill acc">No practice questions yet</span>
          <h3>Ready-made tests for {short} are coming</h3>
          <p>Ready-made tests are built only from our practice-question bank, and {short} has past papers so far. They appear here on their own as practice questions are added. Until then you can build your own test from the past papers, or take a full past-paper mock.</p>
          <div className="row"><Link className="btn primary" to={`/tests/${exam}/new`}>Build your own test</Link><Link className="btn" to="/mocks">Take a past-paper mock</Link></div>
        </div>
        {buildCard(`${facts.pyq.toLocaleString()} past-paper questions are ready to use. The source is set to past papers for this exam.`)}
      </div>
    )

  const small = full.every((d) => d.kind === 'mini') // no full-length test yet: the bank is small
  const mixed = [...new Set(topics.map((d) => d.subject!))]
  const subjId = mixed.includes(subj) ? subj : mixed[0]
  const statusOpts: (MockStatus | 'locked' | '')[] = ['', 'new', 'progress', 'done', ...(locked ? ['locked' as const] : [])]

  const showNext = defs.length > 0 && !small && !!(next.full || next.topic)
  const jump = [
    { id: 't-next', label: 'Next up', show: showNext },
    { id: 't-full', label: small ? 'Mini mocks' : 'Full tests', show: full.length > 0 },
    { id: 't-topic', label: small ? 'Subject tests' : 'Topic tests', show: topics.length > 0 },
    { id: 't-runs', label: 'Your results', show: runs.length > 0 },
  ].filter((j) => j.show)

  return (
    <div className="grid" style={{ gap: 18 }}>
      {head}

      {running && (() => {
        const left = mockTimeLeft(running)
        return (
          <div className="resume-bar">
            <div>
              <span className="eyebrow">{running.pausedAt != null ? 'Test paused' : 'Test in progress'}</span>
              <h3>{running.title}</h3>
              <span className="mono fine">{countAnswered(running)} answered · {running.pausedAt != null ? `Paused · ${clockLeft(Math.max(0, left))} left` : left > 0 ? `${clockLeft(left)} left` : 'time up'}</span>
            </div>
            <Link className="btn primary" to={`/test/${running.id}`}>Resume test</Link>
          </div>
        )
      })()}

      <div className="mock-sum" aria-label="Your test numbers">
        <div><span className="v mono">{stats.taken}</span><span className="l">tests taken</span></div>
        <div><span className="v mono">{pct(stats.avg)}</span><span className="l">average score</span></div>
        <div><span className="v mono">{pct(stats.best)}</span><span className="l">best score</span></div>
        <div><span className="v mono">{pct(stats.accuracy)}</span><span className="l">accuracy</span></div>
      </div>

      {tabs}

      {jump.length > 1 && <SectionBar items={jump} className="phone-only" />}

      {tf === undefined && <div className="skel skel-card" aria-busy="true" />}

      {tf !== undefined && !defs.length && (
        <div className="card empty-dash">
          <span className="pill acc">Growing</span>
          <h3>{short} has {facts.bank.toLocaleString()} practice question{facts.bank === 1 ? '' : 's'} so far</h3>
          <p>That is not enough for a ready-made test yet. They are added automatically as the question bank grows, and the first ones appear at about 20 questions in a chapter. You can build your own test now.</p>
        </div>
      )}

      {defs.length > 0 && small && (
        <div className="card grow">
          <span className="eyebrow">Growing set</span>
          <h3>{short} has {facts.bank.toLocaleString()} practice questions so far, so its tests are short</h3>
          <ul>
            <li>{full.length} mini mock{full.length === 1 ? '' : 's'}: 30 questions, a scaled-down version of the real paper with the same marking.</li>
            <li>{topics.length} topic test{topics.length === 1 ? '' : 's'}. Small chapters are grouped, since each has only a few questions.</li>
            <li>Tests for a single chapter appear once that chapter has about 20 questions.</li>
          </ul>
          <div className="meter">
            <div className="row between"><span>The first full-length test appears at about {need.toLocaleString()} questions</span><span className="mono">{facts.bank.toLocaleString()} of {need.toLocaleString()}</span></div>
            <Bar v={(100 * facts.bank) / need} />
          </div>
          <p className="fine">New tests are added automatically as the question bank grows. Tests you have already taken never change.</p>
        </div>
      )}

      {showNext && (
        <section id="t-next">
          <div className="sec-title"><span>Next up</span><span className="h-sub">picked from what you have done so far</span></div>
          <div className="next">
            {next.full && (
              <div className="card nx">
                <span className="eyebrow">Next full-length test</span><h3>{next.full.title}</h3>
                <p>The next one you haven't tried: {next.full.n} questions, {dur(next.full.duration_min)}.</p>
                <div><button className="btn primary sm" onClick={() => open(next.full!)}>Start test</button></div>
              </div>
            )}
            {next.topic && next.weak && (
              <div className="card nx">
                <span className="eyebrow">Your weakest chapter</span><h3>{next.topic.title}</h3>
                <p>You have {Math.round(next.weak.acc)}% accuracy in {chapterOf(tax, next.weak.subject, next.weak.chapter).chapter?.name ?? next.weak.chapter} so far, so this is where marks are easiest to gain.</p>
                <div><button className="btn sm" onClick={() => open(next.topic!)}>Start test</button></div>
              </div>
            )}
          </div>
        </section>
      )}

      {full.length > 0 && (
        <section id="t-full">
          <div className="sec-title">
            <span>{small ? 'Mini mocks' : 'Full-length tests'}<span className="h-sub">{prog.full.done} of {prog.full.total} done</span></span>
            <span className="h-sub">{small ? 'Shorter than the real paper, same marking' : `${full.length} full test${full.length === 1 ? '' : 's'} for ${short}. More are added as the question bank grows.`}</span>
          </div>
          <div className="card ptool">
            <div className="ptool-row tb-compact">
              <label className="psearch">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
                <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Search by test number…" aria-label="Search tests" />
              </label>
              <div className="presets" role="group" aria-label="Status">
                {statusOpts.map((k) => <button key={k || 'all'} className={`chip ${status === k ? 'on' : ''}`} aria-pressed={status === k} onClick={() => setStatus(k)}>{k ? STATUS_LABELS[k] : 'All'}</button>)}
              </div>
              <div className="ptool-right">
                <Select label="Sort tests" prefix="Sort" value={sort} onChange={(v) => setSort(v as TestSort)} options={(Object.keys(TEST_SORT_LABELS) as TestSort[]).map((k) => ({ value: k, label: TEST_SORT_LABELS[k] }))} />
              </div>
            </div>
            {nActive > 0 && <div className="pactive"><span className="pcount">Filters on · {shownFull.length} of {full.length} tests</span><button className="linkbtn" style={{ margin: 0 }} onClick={() => { setFind(''); setStatus('') }}>Clear all</button></div>}
          </div>
          <p className="fine" style={{ margin: '-6px 0 12px' }}>
            {small ? 'A mini mock is a 30-question cut of the real paper.' : "Each test follows the real paper's sections, marking and time limit."} The questions come from our practice-question bank, never from past papers, and a test always has the same questions.
          </p>
          {shownFull.length
            ? <div className="mock-grid">{shownFull.map((d) => <TestCard key={d.id} def={d} exam={exam} locked={locked} all={full} />)}</div>
            : <p className="muted">No tests match these filters.</p>}
        </section>
      )}

      {topics.length > 0 && (
        <section id="t-topic">
          <div className="sec-title">
            <span>{small ? 'Subject tests' : 'Topic tests'}<span className="h-sub">{prog.topic.done} of {prog.topic.total} done</span></span>
            <span className="h-sub">{small ? 'Related topics are grouped, since each chapter is small' : 'About 20 questions each, from one chapter at a time'}</span>
          </div>
          <div className="chips" role="group" aria-label="Subject" style={{ marginBottom: 12 }}>
            {mixed.map((s) => {
              const own = topics.filter((d) => d.subject === s)
              const done = own.filter((d) => paperState(data.mocks, testFile(exam, d.id)).status === 'done').length
              return <button key={s} className={`chip ${s === subjId ? 'on' : ''}`} aria-pressed={s === subjId} onClick={() => setSubj(s)}>{subjectLabel(tax, exam, s)}<small>{done}/{own.length}</small></button>
            })}
          </div>
          <div className="card rows">
            <TopicRows defs={topics.filter((d) => d.subject === subjId)} exam={exam} locked={locked} onOpen={open} />
          </div>
        </section>
      )}

      {runs.length > 0 && (
        <section id="t-runs">
          <div className="sec-title"><span>Your tests</span><span className="h-sub">newest first</span></div>
          <div className="card"><div className="tscroll"><table className="pattern breakdown">
            <thead><tr><th>Date</th><th>Test</th><th>Type</th><th>Score</th><th>Accuracy</th><th>Time</th><th></th></tr></thead>
            <tbody>{[...runs].reverse().slice(0, 12).map((m) => {
              const r = m.result!, a = r.correct + r.wrong
              return (
                <tr key={m.id}>
                  <td>{day(m.submittedAt!)}</td><td><b>{m.title}</b></td><td><span className={`pill ${m.custom!.kind === 'own' ? '' : m.custom!.kind === 'topic' || m.custom!.kind === 'mix' ? 'ok' : 'acc'}`}>{KIND_LABEL[m.custom!.kind]}</span></td>
                  <td className="mono">{r.score.toFixed(r.score % 1 ? 2 : 0)} / {r.total}</td><td className="mono">{a ? `${Math.round((100 * r.correct) / a)}%` : '—'}</td><td className="mono">{fmtDur(activeElapsedMs(m))}</td>
                  <td><div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}><Link className="btn sm" to={`/result/${m.id}`}>Review</Link>{m.custom!.testId ? <Link className="btn ghost sm" to={`/tests/${exam}/${m.custom!.testId}`}>Retake</Link> : <button className="btn ghost sm" onClick={() => retake(m)}>Retake</button>}</div></td>
                </tr>
              )
            })}</tbody>
          </table></div></div>
          {runs.length > 12 && <p className="fine" style={{ marginTop: 8 }}>Showing your latest 12 of {runs.length}. Older results stay in your Dashboard.</p>}
        </section>
      )}
    </div>
  )
}

const countAnswered = (m: MockSession) => `${Object.keys(m.answers).length} of ${countOf(m.custom!.sections)}`
const clockLeft = (ms: number) => fmtDur(ms)

/** One full-length or mini test, laid out like a past-paper mock card. */
function TestCard({ def, exam, locked, all }: { def: TestDef; exam: string; locked: boolean; all: TestDef[] }) {
  const { data } = useApp()
  const gate = useUnlockGate()
  const file = testFile(exam, def.id)
  const act = data && activeMock(data.mocks, file), last = data && lastResult(data.mocks, file)
  const pctScore = last?.result ? scorePct(last) : null
  const marks = totalMarks(def.sections)
  return (
    <article className={`mock-card${act ? ' live' : ''}${locked ? ' locked' : ''}`}>
      <div className="mc-top">
        <span className="mc-yr">{def.title}</span>
        {locked ? <span className="pill">🔒 Locked</span> : act ? <span className="pill warnp">{act.pausedAt != null ? 'Paused' : 'In progress'}</span> : last?.result ? <span className="pill ok">Attempted</span> : isNew(def, all) ? <span className="pill new">New</span> : def.kind === 'mini' ? <span className="pill acc">Mini</span> : null}
      </div>
      <div className="mc-meta mono">{def.n} Q · {+marks.toFixed(2)} marks · {dur(def.duration_min)}</div>
      {locked ? <div className="mc-state muted">Unlock this exam for every test</div>
        : act ? (() => {
          const left = mockTimeLeft(act)
          return <div className="mc-state"><span><b>{Object.keys(act.answers).length}</b> of {def.n} answered · {act.pausedAt != null ? `Paused · ${clockLeft(Math.max(0, left))} left` : left > 0 ? `${clockLeft(left)} left` : 'time up'}</span></div>
        })()
        : last?.result ? (
          <div className="mc-state">
            <div className="row between"><span><b className="mono">{last.result.score.toFixed(last.result.score % 1 ? 2 : 0)}</b> / {last.result.total}</span><span className="fine">{day(last.submittedAt!)}</span></div>
            <Bar v={pctScore ?? 0} />
          </div>
        ) : <div className="mc-state muted">{def.sections.length > 1 ? def.sections.map((s) => s.name.replace(/ \(.*/, '')).slice(0, 4).join(' · ') : def.sections[0]?.name}</div>}
      <div className="mc-act">
        {locked ? <button className="btn primary sm" onClick={() => gate(exam)}>Unlock to start →</button>
          : act ? <Link className="btn primary sm" to={`/test/${act.id}`}>Resume</Link>
          : last?.result ? <><Link className="btn sm" to={`/result/${last.id}`}>Review</Link><Link className="btn ghost sm" to={`/tests/${exam}/${def.id}`}>Retake</Link></>
            : <Link className="btn primary sm" to={`/tests/${exam}/${def.id}`}>Start test</Link>}
      </div>
    </article>
  )
}

/** Chapter by chapter: its topic tests as numbered buttons with progress, then the "mixed topics" tests of the small chapters. */
function TopicRows({ defs, exam, locked, onOpen }: { defs: TestDef[]; exam: string; locked: boolean; onOpen: (d: TestDef) => void }) {
  const { index, data } = useApp()
  if (!index || !data) return <Loading what="Loading" />
  const byChapter = new Map<string, TestDef[]>()
  for (const d of defs.filter((x) => x.kind === 'topic')) byChapter.set(d.chapter!, [...(byChapter.get(d.chapter!) ?? []), d])
  const rows = [...byChapter].map(([key, list]) => {
    const [s, c] = key.split('/')
    return { key, name: chapterOf(index.taxonomy, s, c).chapter?.name ?? c, list, sub: `${index.counts_by?.bank[exam]?.[key]?.n ?? 0} practice questions` }
  }).sort((a, b) => a.name.localeCompare(b.name))
  const mix = defs.filter((x) => x.kind === 'mix')
  if (mix.length) rows.push({ key: 'mix', name: 'Mixed topics', list: mix, sub: `${new Set(mix.flatMap((d) => d.chapters)).size} smaller chapters together` })
  if (!rows.length) return <div className="trow"><div><div className="nm">No tests for this subject yet</div><div className="sub">They appear once a chapter has about 20 practice questions.</div></div></div>
  return (
    <>
      {rows.map((r) => {
        const done = r.list.filter((d) => paperState(data.mocks, testFile(exam, d.id)).status === 'done').length
        const size = [...new Set(r.list.map((d) => d.n))].sort((a, b) => b - a)[0]
        return (
          <div className="trow" key={r.key}>
            <div><div className="nm">{r.name}</div><div className="sub">{r.sub} · {r.list.length} test{r.list.length === 1 ? '' : 's'} of {r.list.length > 1 || size >= 20 ? 'about ' : ''}{size} questions</div></div>
            <div><Bar v={(100 * done) / r.list.length} /><div className="fine" style={{ marginTop: 4 }}>{done} of {r.list.length} done</div></div>
            <div className="tc">
              {r.list.map((d, i) => {
                const st = paperState(data.mocks, testFile(exam, d.id)).status
                return <button key={d.id} className={`tt ${locked ? 'lock' : st === 'done' ? 'done' : st === 'progress' ? 'live' : ''}`} title={`${d.title}${locked ? ' (locked)' : st === 'done' ? ' (attempted)' : st === 'progress' ? ' (in progress)' : ''}`} aria-label={d.title} onClick={() => onOpen(d)}>{!locked && st === 'done' ? '✓ ' : ''}T{i + 1}</button>
              })}
            </div>
          </div>
        )
      })}
    </>
  )
}

/** Before a ready-made test starts: what it is, its sections and marking, and the rules. The clock starts when the student presses Start. */
export function TestIntro() {
  const { exam = '', test = '' } = useParams()
  const { index, data, saveMock } = useApp()
  const access = useAccess()
  const nav = useNavigate()
  const tf = useTests(exam)
  const [fs, setFs] = useState(() => { try { return localStorage.getItem('qb:mock-fullscreen') === '1' } catch { return false } })
  const [read, setRead] = useState(false)
  const def = tf?.tests.find((d) => d.id === test)
  useTitle(def ? `${def.title} · Test series` : 'Test series')
  if (!index || !data || tf === undefined) return null
  if (!def) return <Navigate to="/tests" replace /> // an old or mistyped link
  if (!hasFullAccess(access, exam)) return <Navigate to="/tests" state={{ locked: exam }} replace />
  const tax = index.taxonomy, short = shortName(tax, exam), file = testFile(exam, def.id)
  const act = activeMock(data.mocks, file), last = lastResult(data.mocks, file)
  const jee = def.interface === 'jee', marks = totalMarks(def.sections)
  const kind = def.kind === 'full' ? 'Full-length test' : def.kind === 'mini' ? 'Mini mock' : def.kind === 'mix' ? 'Mixed-topics test' : 'Topic test'
  const start = async () => {
    try { localStorage.setItem('qb:mock-fullscreen', fs ? '1' : '0') } catch { /* preference only */ }
    if (fs && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {})
    const s = newSession(exam, runFromDef(def), `${short} ${def.title}`)
    await saveMock(s, true)
    nav(`/test/${s.id}`, { replace: true })
  }
  const sectional = !!sectionalPlan(def.sections.filter((s) => s.qids.length)) // CAT: every section has its own clock
  const rules: [string, string][] = [
    ...(sectional ? [['Sectional timing', "Each section has its own clock. When it runs out the next section opens by itself, and you cannot go back to a section that has closed, so use each section's time well."] as [string, string]] : []),
    ['Fixed clock', "The timer runs to a fixed end time. Refreshing, closing the tab or switching devices doesn't pause it, and the test submits itself at zero."],
    ['Saved as you go', 'Every answer saves automatically, so a dropped connection never loses your work.'],
    ['Marked for review', '"Answered & marked" questions are evaluated; marked without an answer are not.'],
    ['The same questions every time', 'A ready-made test always has these questions, so a retake is a fair comparison. Questions come from the practice-question bank.'],
  ]
  return (
    <div className="mock-intro pro">
      <Link to="/tests" className="back">← All tests</Link>
      <header className="intro-hero">
        <span className="eyebrow">{kind} · {short}{def.pattern === 'practice' ? ' · practice pattern' : ''}</span>
        <h1>{short} {def.title}</h1>
        <div className="intro-facts">
          <div><b>{def.n}</b><span>questions</span></div>
          <div><b>{+marks.toFixed(2)}</b><span>marks</span></div>
          <div><b>{dur(def.duration_min)}</b><span>duration</span></div>
          <div><b>{def.sections.length}</b><span>section{def.sections.length === 1 ? '' : 's'}</span></div>
        </div>
      </header>
      <div className="intro-grid">
        <div className="grid" style={{ gap: 16 }}>
          <section className="card intro-card">
            <h3>Sections and marking</h3>
            <div className="tscroll"><table className="pattern">
              <thead><tr><th>Section</th><th>Questions</th>{sectional && <th>Time</th>}<th>Correct</th><th>Wrong</th></tr></thead>
              <tbody>{def.sections.map((s) => { const r = sectionRule(s); return (
                <tr key={s.id}>
                  <td>{s.name}{s.attempt_limit ? <small className="fine"><br />attempt any {s.attempt_limit}</small> : null}</td>
                  <td>{s.qids.length}</td>{sectional && <td className="mono">{s.duration_min} min</td>}<td className="mono">{r.correct}</td><td className={`mono ${r.wrong === '0' ? 'zero' : 'neg'}`}>{r.wrong}</td>
                </tr>) })}</tbody>
            </table></div>
            {def.pattern === 'practice' && <p className="fine" style={{ marginTop: 10 }}>{short}'s own marking scheme isn't on the site yet, so this test uses +1 for a correct answer and no negative marking.</p>}
            {def.kind === 'mini' && <p className="fine" style={{ marginTop: 10 }}>A scaled-down version of the real paper: the same marking and section mix, with fewer questions and a shorter time limit.</p>}
          </section>
          <section className="card intro-card">
            <h3>Before you begin</h3>
            <ul className="intro-rules">{rules.map(([t, d]) => <li key={t}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span><b>{t}.</b> {d}</span></li>)}</ul>
            {jee && <label className="agree" style={{ marginTop: 12 }}><input type="checkbox" checked={read} onChange={(e) => setRead(e.target.checked)} /> I have read the instructions. This test uses the exam's computer-based screen: subject tabs, a question palette and, for numerical answers, an on-screen keypad.</label>}
          </section>
        </div>
        <aside className="card intro-side">
          <div>
            <span className="eyebrow">Ready?</span>
            <h3>{dur(def.duration_min)} on the clock</h3>
            <p className="muted" style={{ fontSize: 13.5 }}>The timer starts the moment you press Start.</p>
          </div>
          {last?.result && <div className="intro-last"><span className="fine">Last attempt</span><b className="mono">{last.result.score.toFixed(2)} / {last.result.total}</b><Link to={`/result/${last.id}`}>Review it →</Link></div>}
          {hasCalculator(exam) && <p className="fine">A scientific calculator is available during the test, as in the real exam.</p>}
          {act
            ? <Link className="btn primary lg" to={`/test/${act.id}`}>Resume test</Link>
            : <>
                <label className="fs-opt"><input type="checkbox" checked={fs} onChange={(e) => setFs(e.target.checked)} /> Start in full screen</label>
                <button className="btn primary lg" onClick={start} disabled={jee && !read}>Start test</button>
              </>}
          <Link className="btn ghost" to="/tests">Back to tests</Link>
        </aside>
      </div>
    </div>
  )
}
