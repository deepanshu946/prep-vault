import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useAccess, useApp } from '../state'
import { Question } from '../components/Question'
import { ErrorState, activeMock, lastResult, Loading } from '../components/ui'
import { examsOf, loadFile, loadTestDoc, paperTitle } from '../lib/content'
import { fmtMarks, isAttempted, marksOf, negOf, scorePaper } from '../lib/scoring'
import { clock, fmtMinutes } from '../lib/stats'
import { openSection, orderBySections, sectionEndsAt, sectionalPlan, mockTimeLeft, pauseMockSession, resumeMockSession, effectiveStart } from '../lib/sectional'
import { isMockUnlocked } from '../lib/paywall'
import { Calculator } from '../components/Calculator'
import { hasCalculator, mockCalcKind } from '../lib/calculator'
import type { ContentFile, MockSession, Question as Q, Response } from '../lib/types'

type PB = 'nv' | 'na' | 'an' | 'mr' | 'am'
const LEGEND: [PB, string][] = [['an', 'Answered'], ['na', 'Not answered'], ['nv', 'Not visited'], ['mr', 'Marked'], ['am', 'Answered & marked (evaluated)']]

const TYPE_NAME = { mcq: 'Single correct (MCQ)', msq: 'One or more correct', nat: 'Numerical value' } as const
const uniq = (xs: number[]) => [...new Set(xs)].sort((a, b) => b - a)
const list = (xs: number[], f: (n: number) => string) => xs.map(f).join(' or ')

/** Marking of one section, read from its questions: "+4" / "−1", plus whether it has partial marking. */
function ruleOf(qs: Q[]) {
  const plus = uniq(qs.map(marksOf)), minus = uniq(qs.map((q) => negOf(q)))
  return {
    correct: list(plus, (n) => `+${fmtMarks(n)}`),
    wrong: minus.every((n) => !n) ? '0' : list(minus, (n) => (n ? `−${fmtMarks(n)}` : '0')),
    partial: qs.some((q) => q.partial),
  }
}

/** One player for both kinds of timed test: a past-paper mock (/mock/:exam/:paper) and a Test series attempt (/test/:sid), whose questions are stored on the session. */
export function Mock() {
  const { exam, paper: paperKey, sid } = useParams()
  const { index, data, user, saveMock, addAttempts } = useApp()
  const access = useAccess()
  const nav = useNavigate()
  const run = sid ? data?.mocks.find((m) => m.id === sid) : undefined // Test series attempt
  const custom = !!sid
  const paper = custom ? undefined : index?.papers.find((p) => p.exam === exam && (p.paper ?? String(p.year)) === paperKey)
  const [doc, setDoc] = useState<ContentFile | null>(null)
  const [missing, setMissing] = useState(0) // Test series: questions removed from the bank after the test was made (skipped)
  const [err, setErr] = useState('')
  const [calcOpen, setCalcOpen] = useState(false)
  const [fullscreen, setFullscreen] = useState(() => { try { return localStorage.getItem('qb:mock-fullscreen') === '1' } catch { return false } })
  useEffect(() => () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}) }, []) // leaving the mock leaves full screen
  const [now, setNow] = useState(Date.now())
  const [confirm, setConfirm] = useState(false)
  const [sheet, setSheet] = useState(false)
  const [read, setRead] = useState(false)
  const [preChosen, setPreChosen] = useState<string[]>([])
  const [resumedBanner, setResumedBanner] = useState('')
  const pausedHere = useRef(false)
  const since = useRef(Date.now())
  const submitting = useRef(false)

  const unlocked = custom || (!!paper && isMockUnlocked(index?.papers ?? [], paper.exam, paper.file, access)) // a Test series attempt is checked after loading: locked questions arrive as stubs
  const load = () => {
    if (custom && run?.custom) loadTestDoc(run.exam, run.custom, run.title).then((r) => { setDoc(r.doc); setMissing(r.missing) }, (e) => setErr(e.message))
    else if (paper && unlocked) loadFile(paper.file).then(setDoc, (e) => setErr(e.message))
  }
  useEffect(load, [paper?.file, run?.id, unlocked])
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])

  const s = custom ? run : paper && data ? activeMock(data.mocks, paper.file) : undefined
  const { questions: qs, reordered } = useMemo(
    () => orderBySections(doc?.questions ?? [], doc?.meta.sections),
    [doc],
  )
  const stubbed = qs.some((q) => q.locked) // the server withheld this paper: its questions are placeholders and must never be scored
  const effectiveNow = s?.pausedAt ?? now
  const left = s ? mockTimeLeft(s, effectiveNow) : 0
  // Sectional timing (CAT): every section has its own clock, runs after the previous one and closes for good; which one is open follows from the clock.
  const plan = doc ? sectionalPlan((doc.meta.sections ?? []).filter((x) => qs.some((q) => (q.section ?? '') === x.id))) : null
  const start0 = s ? effectiveStart(s) : 0
  const openIdx = plan && s ? openSection(plan, start0, effectiveNow) : 0
  const openId = plan ? plan[openIdx].id : ''
  const secLeft = plan && s ? sectionEndsAt(plan, openIdx, start0) - effectiveNow : 0
  const [closed, setClosed] = useState('') // name of the section that just ran out (banner)
  const seenOpen = useRef(0)

  const clamp = (i: number) => Math.min(Math.max(0, i), Math.max(0, qs.length - 1))
  const withTime = (m: MockSession): MockSession => {
    const q = qs[clamp(m.cur)], t = Date.now() - since.current
    since.current = Date.now()
    return q ? { ...m, timeMs: { ...m.timeMs, [q.id]: (m.timeMs[q.id] ?? 0) + t } } : m
  }
  const submit = async () => {
    if (!s || !doc || stubbed || submitting.current) return
    submitting.current = true
    const base = s.pausedAt != null ? resumeMockSession(s, Date.now()) : withTime(s)
    const { total, per } = scorePaper(qs, base.answers, doc.meta.negative_fraction ?? {}, base.chosenSections)
    const done: MockSession = {
      ...base, submittedAt: Math.min(Date.now(), base.endsAt),
      result: { score: total.score, total: total.max, earned: total.earned, negative: total.negative, correct: total.correct, wrong: total.wrong, unattempted: total.unattempted },
    }
    await saveMock(done, true)
    addAttempts(per.filter((p) => !p.excluded && (p.status === 'correct' || p.status === 'wrong')).map(({ q, status }) => ({
      qid: q.id, file: base.file, subject: q.subject, chapter: q.chapter, subtopic: q.subtopic, exams: examsOf(q),
      ok: status === 'correct', at: done.submittedAt!, ms: base.timeMs[q.id] ?? 0, mode: 'mock' as const,
    })))
    nav(`/result/${done.id}`, { replace: true })
  }
  // Auto-resume when returning to a mock that was paused before leaving
  useEffect(() => {
    if (!s || s.pausedAt == null || pausedHere.current || stubbed) return
    const resumed = resumeMockSession(s, Date.now())
    since.current = Date.now()
    saveMock(resumed, true)
    setResumedBanner(`Clock resumed · ${clock(Math.max(0, mockTimeLeft(resumed)))} left`)
    const t = setTimeout(() => setResumedBanner(''), 6000)
    return () => clearTimeout(t)
  }, [s?.id, s?.pausedAt, stubbed])
  // time up (only while running, never while paused)
  useEffect(() => { if (s && doc && !stubbed && s.pausedAt == null && left <= 0) submit() }, [s?.id, s?.pausedAt, doc, stubbed, left <= 0])
  useEffect(() => {
    if (!s || stubbed) return
    const q = qs[clamp(s.cur)]
    if (q && !s.visited.includes(q.id)) saveMock({ ...s, visited: [...s.visited, q.id] })
  }, [s?.cur, doc])
  // a section closed: move to the first question of the one that is open now (also when the test is resumed after its earlier sections ran out), and say so
  useEffect(() => {
    if (!plan || !s || stubbed) return
    const first = qs.findIndex((q) => (q.section ?? '') === openId)
    if (first >= 0 && (qs[clamp(s.cur)]?.section ?? '') !== openId) saveMock({ ...withTime(s), cur: first }, true)
    if (openIdx > seenOpen.current) {
      setClosed(doc!.meta.sections!.find((x) => x.id === plan[openIdx - 1].id)?.name ?? '')
      const t = setTimeout(() => setClosed(''), 10000)
      seenOpen.current = openIdx
      return () => clearTimeout(t)
    }
    seenOpen.current = openIdx
  }, [s?.id, openIdx, doc])

  if (!index || !data) return <Loading />
  if (custom && !run?.custom) return <Navigate to="/tests" replace /> // an old or mistyped link
  if (custom && run?.submittedAt) return <Navigate to={`/result/${run.id}`} replace />
  if (!custom && !paper) return <Navigate to="/mocks" replace />
  const examId = (custom ? run!.exam : paper!.exam)
  // MockCard never links here for a locked paper, but a direct/old URL, or a mock started during the trial, can still land on one.
  // No exception for "already started": access is what you have now (bought exam, trial, free mock), not what you once had.
  if (!unlocked) return <Navigate to="/mocks" state={{ locked: examId }} replace />
  if (err) return <div className="app-body"><ErrorState title={custom ? "This test didn't load" : "This paper didn't load"} message={err} onRetry={() => { setErr(''); load() }} /></div>
  if (!doc) return <Loading what={custom ? 'Loading test' : 'Loading paper'} />
  // The server withheld this paper (e.g. the trial ended mid-mock): the client's prediction above can be stale, this is the truth.
  if (doc.questions.some((q) => q.locked)) return <Navigate to={custom ? '/tests' : '/mocks'} state={{ locked: examId }} replace />
  if (!doc.questions.length) return <div className="app-body"><ErrorState title="This test has no questions left" message="Its questions were removed from the question bank. Go back to the test series and pick another test." onRetry={() => nav('/tests')} /></div>
  const meta = doc.meta, secs = meta.sections?.length ? meta.sections : [{ id: '', name: 'All questions', type: 'mcq' as const }]
  const optSecs = secs.filter((x) => x.optional), hasOpt = optSecs.length > 0
  const optPick = hasOpt ? Math.min(optSecs.length, Math.max(1, meta.optional_pick ?? 2)) : 0
  const title = custom ? run!.title : `${index.taxonomy.exams[paper!.exam] ?? paper!.exam} ${paperTitle(paper!)}`, jee = meta.interface === 'jee'

  const togglePreOpt = (id: string) => {
    setPreChosen((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < optPick ? [...prev, id] : [...prev.slice(1), id])
  }

  if (!s) {
    if (!paper) return null // unreachable: a Test series attempt always has its session
    const last = lastResult(data.mocks, paper.file)
    const start = () => {
      try { localStorage.setItem('qb:mock-fullscreen', fullscreen ? '1' : '0') } catch { /* preference only */ }
      if (fullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {})
      const t = Date.now()
      since.current = t
      saveMock({ id: `${paper.exam}-${paper.paper ?? paper.year}-${t}`, file: paper.file, exam: paper.exam, year: paper.year, paper: paper.paper, title, startedAt: t, endsAt: t + (plan ? plan[plan.length - 1].end : meta.duration_min ?? 180) * 60000, ...(preChosen.length ? { chosenSections: preChosen } : {}), answers: {}, marked: [], visited: [], timeMs: {}, cur: 0 }, true)
    }
    if (jee) {
      return (
        <div className="mock-intro jee-intro">
          <Link to="/mocks" className="back">← All mock tests</Link>
          <div className="card pad grid" style={{ gap: 14 }}>
            <div className="page-head"><span className="eyebrow">{meta.source}</span><h2>General instructions</h2></div>
            <p className="mono muted">{qs.length} questions · {paper.total_marks} marks · {meta.duration_min} min</p>
            <ol className="rules">
              <li>The clock runs from a fixed end time and is shown at the top right. Refreshing, closing the tab or switching devices does not pause it. When it reaches zero the paper is submitted automatically.</li>
              <li>The question palette on the right shows each question's status:
                <div className="legend rules-legend">{LEGEND.map(([k, l]) => <span key={k}><i className={`pb pb-${k}`} />{l}</span>)}</div>
              </li>
              <li>Choose a subject tab at the top, then a section, to move between parts of the paper. Click a number in the palette to jump to that question.</li>
              <li>Select an option to answer; select it again, or press <b>Clear response</b>, to remove your answer. Numerical answers are entered with the on-screen keypad.</li>
              <li><b>Mark for review &amp; next</b> flags a question to revisit. A question that is answered <em>and</em> marked for review is evaluated; one marked without an answer is not.</li>
              <li>Marking scheme for each section:</li>
            </ol>
            <div className="tscroll"><table className="pattern">
              <thead><tr><th>Section</th><th>Type</th><th>Questions</th><th>Correct</th><th>Wrong</th></tr></thead>
              <tbody>{secs.map((x) => {
                const sq = qs.filter((q) => (q.section ?? '') === x.id), r = ruleOf(sq)
                return (
                  <tr key={x.id}>
                    <td>{x.name}</td>
                    <td>{TYPE_NAME[x.type]}{r.partial ? <small className="fine"><br />partial marks: +1 per correct option chosen, if no wrong option is chosen</small> : null}</td>
                    <td>{sq.length}{x.attempt_limit ? <small className="fine"><br />attempt any {x.attempt_limit}</small> : null}</td>
                    <td className="mono">{r.correct}</td><td className={`mono ${r.wrong === '0' ? 'zero' : 'neg'}`}>{r.wrong}</td>
                  </tr>
                )
              })}</tbody>
            </table></div>
            <label className="agree"><input type="checkbox" checked={read} onChange={(e) => setRead(e.target.checked)} /> I have read and understood the instructions.</label>
            <div className="row"><button className="btn primary" onClick={start} disabled={!read}>Start test</button><Link className="btn ghost" to={`/exams/${paper.exam}`}>Exam page</Link>
              {last && <Link className="btn ghost" to={`/result/${last.id}`}>Last result</Link>}</div>
          </div>
        </div>
      )
    }
    const mins = plan ? plan[plan.length - 1].end : meta.duration_min ?? 180, dur = fmtMinutes(mins)
    const rules: [string, string][] = [
      ...(plan ? [['Sectional timing', `Each section has its own ${secs.map((x) => `${x.duration_min} min`).filter((v, i, a) => a.indexOf(v) === i).join(' / ')} clock. When it runs out the next section opens by itself, and you cannot go back to a section that has closed, so use each section's time well.`] as [string, string]] : []),
      ['Fixed clock', "The timer runs to a fixed end time. Refreshing, closing the tab or switching devices doesn't pause it, and the paper submits itself at zero."],
      ['Saved as you go', 'Every answer saves automatically, so a dropped connection never loses your work.'],
      ['Marked for review', '"Answered & marked" questions are evaluated; marked without an answer are not.'],
      ['Dropped questions', 'Questions the exam body dropped are shown but not scored.'],
    ]
    return (
      <div className="mock-intro pro">
        <Link to="/mocks" className="back">← All mock tests</Link>
        <header className="intro-hero">
          <span className="eyebrow">Full-length past-year mock</span>
          <h1>{meta.source ?? title}</h1>
          <div className="intro-facts">
            <div><b>{hasOpt ? `65 of ${qs.length}` : qs.length}</b><span>questions</span></div>
            <div><b>{paper.total_marks}</b><span>marks</span></div>
            <div><b>{dur}</b><span>duration</span></div>
            <div><b>{secs.length}</b><span>section{secs.length === 1 ? '' : 's'}</span></div>
          </div>
        </header>
        <div className="intro-grid">
          <div className="grid" style={{ gap: 16 }}>
            <section className="card intro-card">
              <h3>Sections and marking</h3>
              <div className="tscroll"><table className="pattern">
                <thead><tr><th>Section</th><th>Questions</th>{plan && <th>Time</th>}<th>Negative marking</th></tr></thead>
                <tbody>{secs.map((x) => {
                  const f = meta.negative_fraction?.[x.type] ?? 0
                  return <tr key={x.id}><td>{x.name}{x.optional ? <span className="pill" style={{ marginLeft: 6 }}>Optional</span> : null}{x.attempt_limit ? ` · attempt any ${x.attempt_limit}` : ''}</td><td>{qs.filter((q) => (q.section ?? '') === x.id).length}</td>{plan && <td className="mono">{x.duration_min} min</td>}<td className={f ? 'neg' : 'zero'}>{f ? `−${fmtMarks(f)} × marks` : 'None'}</td></tr>
                })}</tbody>
              </table></div>
              {hasOpt && (
                <div className="opt-intro opt-callout">
                  <b>How optional sections work</b>
                  <p className="fine">
                    <b>{secs.filter((s) => !s.optional).map((s) => s.name).join(' + ')}</b> {secs.filter((s) => !s.optional).length === 1 ? 'is' : 'are'} compulsory.
                    You can view all <b>{optSecs.length}</b> optional sections during the exam, but only <b>{optPick}</b> optional section{optPick === 1 ? '' : 's'} will count toward your <b>{paper.total_marks}</b> marks — just like the real GATE CBT.
                    Pre-select {optPick} below, or pick/switch anytime during the test:
                  </p>
                  <div className="optchips">{optSecs.map((x) => {
                    const on = preChosen.includes(x.id)
                    return <button key={x.id} type="button" className={`optchip ${on ? 'on' : ''}`} onClick={() => togglePreOpt(x.id)}>{on ? '✓ ' : ''}{x.name}</button>
                  })}</div>
                </div>
              )}
            </section>
            <section className="card intro-card">
              <h3>Before you begin</h3>
              <ul className="intro-rules">{rules.map(([t, d]) => <li key={t}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span><b>{t}.</b> {d}</span></li>)}</ul>
            </section>
          </div>
          <aside className="card intro-side">
            <div>
              <span className="eyebrow">Ready?</span>
              <h3>{dur} on the clock</h3>
              <p className="muted" style={{ fontSize: 13.5 }}>The timer starts the moment you press Start.</p>
            </div>
            {last?.result && <div className="intro-last"><span className="fine">Last attempt</span><b className="mono">{last.result.score.toFixed(2)} / {last.result.total}</b><Link to={`/result/${last.id}`}>Review it →</Link></div>}
            {hasCalculator(paper.exam) && <p className="fine">A scientific calculator is available during the test, as in the real exam.</p>}
            {typeof document.documentElement.requestFullscreen === 'function' && <label className="fs-opt"><input type="checkbox" checked={fullscreen} onChange={(e) => setFullscreen(e.target.checked)} /> Start in full screen</label>}
            <button className="btn primary lg" onClick={start}>Start mock</button>
            <Link className="btn ghost" to={`/exams/${paper.exam}`}>Exam page</Link>
          </aside>
        </div>
      </div>
    )
  }

  const answered = (q: Q) => isAttempted(q, s.answers[q.id])
  const state = (q: Q): PB => {
    const a = answered(q), m = s.marked.includes(q.id)
    return a && m ? 'am' : m ? 'mr' : a ? 'an' : s.visited.includes(q.id) ? 'na' : 'nv'
  }
  const inSec = (id: string) => qs.map((q, i) => [q, i] as const).filter(([q]) => (q.section ?? '') === id)
  // sectional: the question shown is always in the open section (the saved position can lag behind the clock for a moment), and navigation stays inside it
  const open = plan ? inSec(openId) : []
  const rawCi = clamp(s.cur)
  const ci = plan && open.length && (qs[rawCi]?.section ?? '') !== openId ? open[0][1] : rawCi
  const lo = open.length ? open[0][1] : 0, hi = open.length ? open[open.length - 1][1] : qs.length - 1
  const cur = qs[ci], sec = secs.find((x) => x.id === (cur.section ?? '')) ?? secs[0]
  const qNum = (q: Q, i: number) => (reordered ? i + 1 : q.number ?? i + 1)
  const secAnswered = (id: string) => inSec(id).filter(([q]) => answered(q)).length
  // JEE: sections sit under subject tabs (Physics / Chemistry / Mathematics); the palette lists the whole subject
  const groups = plan ? [] : [...new Set(secs.map((x) => x.group).filter((g): g is string => !!g))] // (sectional papers: the sections are the tabs)
  const inGroup = (g: string) => secs.filter((x) => x.group === g)
  const groupQs = (g: string) => inGroup(g).flatMap((x) => inSec(x.id))
  const shownSecs = plan ? [sec] : sec.group ? inGroup(sec.group) : [sec] // sections listed in the palette
  const tabSecs = plan ? secs : sec.group ? inGroup(sec.group) : secs // sections listed as tabs
  const legendQs = plan || sec.group ? shownSecs.flatMap((x) => inSec(x.id)).map(([q]) => q) : qs // legend counts: the open section / the subject, or the whole paper
  const plain = (x: (typeof secs)[number]) => (x.group && x.name.startsWith(`${x.group} · `) ? x.name.slice(x.group.length + 3) : x.name)
  const limitHit = !!sec.attempt_limit && secAnswered(sec.id) >= sec.attempt_limit && !answered(cur)
  const lockMsg = limitHit ? `Locked — ${sec.name} attempt limit (${sec.attempt_limit}) reached. Clear another answer to attempt this one.` : undefined

  const update = (patch: Partial<MockSession>) => saveMock({ ...s, ...patch })
  const chosenOpt = s.chosenSections ?? []
  const toggleOpt = (id: string) => {
    const next = chosenOpt.includes(id)
      ? chosenOpt.filter((x) => x !== id)
      : chosenOpt.length < optPick ? [...chosenOpt, id] : [...chosenOpt.slice(1), id]
    update({ chosenSections: next })
  }
  const pause = () => {
    const m = withTime(s)
    pausedHere.current = true
    saveMock(pauseMockSession(m, Date.now()), true)
  }
  const resume = () => {
    pausedHere.current = false
    since.current = Date.now()
    saveMock(resumeMockSession(s, Date.now()), true)
  }
  const go = (i: number, patch: Partial<MockSession> = {}) => {
    if (i < lo) return
    const to = Math.min(i, hi)
    saveMock({ ...withTime({ ...s, ...patch }), cur: to }, qs[to]?.section !== cur.section); setSheet(false)
  }
  const setAnswer = (r: Response) => {
    if (limitHit) return
    const answers = { ...s.answers }
    const attempted = isAttempted(cur, r)
    if (attempted) answers[cur.id] = r
    else delete answers[cur.id]
    // Auto-select an optional section the first time the student answers in it if slots remain
    const curSecId = cur.section ?? ''
    if (attempted && hasOpt && sec.optional && !chosenOpt.includes(curSecId) && chosenOpt.length < optPick) {
      update({ answers, chosenSections: [...chosenOpt, curSecId] })
    } else {
      update({ answers })
    }
  }
  const counts = (id: string) => {
    const st = inSec(id).map(([q]) => state(q))
    return { an: st.filter((x) => x === 'an' || x === 'am').length, na: st.filter((x) => x === 'na').length, mr: st.filter((x) => x === 'mr').length, nv: st.filter((x) => x === 'nv').length }
  }
  const markedEmpty = qs.filter((q) => state(q) === 'mr').length

  const palette = (
    <aside className={`palette ${sheet ? 'open' : ''}`}>
      <div className="grab" onClick={() => setSheet(false)} />
      <div className="legend">{LEGEND.map(([k, l]) => <span key={k} style={k === 'am' ? { gridColumn: '1/-1' } : undefined}><i className={`pb pb-${k}`}>{legendQs.filter((q) => state(q) === k).length}</i>{l}</span>)}</div>
      {shownSecs.map((x) => (
        <div key={x.id}>
          <div className="eyebrow" style={{ marginBottom: 8 }}>{sec.group && !plan && plain(x) !== sec.group ? `${sec.group} · ${plain(x)}` : x.name}{x.attempt_limit ? ` · attempted ${secAnswered(x.id)} / ${x.attempt_limit}` : ''}</div>
          <div className="pal">{inSec(x.id).map(([q, i]) => (
            <button key={q.id} className={`pb pb-${state(q)} ${i === ci ? 'cur' : ''}`} onClick={() => go(i)} aria-label={`Question ${qNum(q, i)}, ${state(q)}`}>{qNum(q, i)}</button>
          ))}</div>
        </div>
      ))}
      <p className="fine">Answered + marked for review <b>is evaluated</b>. Marked without an answer is not.</p>
    </aside>
  )

  return (
    <div className={`mock ${jee ? 'jee' : ''}`}>
      <div className="mock-top">
        <div>{custom ? <><div className="eyebrow">Test series{jee ? ' · Computer based test' : ''}</div><h3>{title}</h3></> : jee ? <><div className="eyebrow">Computer based test</div><h3>{title}</h3></> : <><div className="eyebrow">{meta.source}</div><h3>Full-length PYQ mock</h3></>}</div>
        {jee && user && <div className="cand"><span className="fine">Candidate</span><b>{user.name}</b></div>}
        <div className="timer">
          {hasCalculator(examId) && <button className={`btn sm${calcOpen ? ' on' : ''}`} onClick={() => setCalcOpen(!calcOpen)} aria-pressed={calcOpen} aria-label="Calculator"><span className="calc-long">Calculator</span><span className="calc-short" aria-hidden="true">Calc</span></button>}
          <button className="btn sm pause-btn" onClick={pause} disabled={s.pausedAt != null} aria-label="Pause clock" title="Pause clock">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx="0.8" /><rect x="7" y="1.5" width="3" height="9" rx="0.8" /></svg>
            <span>Pause</span>
          </button>
          <span className="fine">{plan ? `${sec.name} time left` : 'Time left'}</span>
          <span className={`t mono ${(plan ? secLeft : left) < 300000 ? 'low' : ''}`} role="timer">{clock(Math.max(0, plan ? secLeft : left))}</span>
          <button className="btn primary sm" onClick={() => setConfirm(true)}>Submit</button>
        </div>
      </div>
      {groups.length > 1 && (
        <div className="sectabs subjects" role="tablist">
          {groups.map((g) => {
            const first = groupQs(g)[0], all = groupQs(g)
            return first ? (
              <button key={g} role="tab" aria-selected={g === sec.group} className={g === sec.group ? 'on' : ''} onClick={() => go(first[1])}>
                {g}<small>{all.filter(([q]) => answered(q)).length}/{all.length}</small>
              </button>
            ) : null
          })}
        </div>
      )}
      {tabSecs.length > 1 && (
        <div className={`sectabs ${groups.length > 1 ? 'sub' : ''}`}>
          {tabSecs.map((x) => {
            const first = inSec(x.id)[0], k = plan ? plan.findIndex((p) => p.id === x.id) : -1
            const shut = plan && k >= 0 && k !== openIdx ? (k < openIdx ? 'closed' : 'locked') : '' // sectional: only the open section can be visited
            const optPicked = !!x.optional && chosenOpt.includes(x.id)
            const optUnpicked = !!x.optional && !optPicked
            return first ? (
              <button key={x.id} className={`${x.id === sec.id ? 'on' : ''}${optUnpicked ? ' opt-unpicked' : ''}`} disabled={!!shut} title={shut ? (shut === 'closed' ? 'This section has closed' : 'Opens when the previous section ends') : optUnpicked ? 'Optional section (view only unless selected)' : undefined} onClick={() => go(first[1])}>
                {optPicked ? '✓ ' : ''}{plain(x)}<small>{shut || `${secAnswered(x.id)}/${x.attempt_limit ?? inSec(x.id).length}${optUnpicked ? ' · preview' : ''}`}</small>
              </button>
            ) : null
          })}
        </div>
      )}
      {hasOpt && (
        <div className="optbar" role="group" aria-label="Optional sections to evaluate">
          <span className="fine">Pick any <b>{optPick}</b> optional section{optPick === 1 ? '' : 's'} to score ({chosenOpt.length}/{optPick}) — view all sections and switch anytime before submitting:</span>
          <div className="optchips">
            {optSecs.map((x) => {
              const on = chosenOpt.includes(x.id)
              return (
                <button key={x.id} type="button" className={`optchip ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => toggleOpt(x.id)}>
                  {on ? '✓ ' : ''}{x.name}
                </button>
              )
            })}
          </div>
        </div>
      )}
      {resumedBanner && <div className="localbar" role="status">{resumedBanner}</div>}
      {hasOpt && sec.optional && !chosenOpt.includes(sec.id) && chosenOpt.length >= optPick && (
        <div className="localbar opt-preview" role="status">
          <span>Preview only — <b>{sec.name}</b> is not in your {optPick} selected sections for scoring.</span>
          <button type="button" className="btn sm" onClick={() => toggleOpt(sec.id)}>Count this section</button>
        </div>
      )}
      {closed && <div className="localbar" role="status">Time is up for {closed}. {sec.name} is open now; you can't go back to {closed}.</div>}
      {missing > 0 && <div className="localbar" role="status">{missing} question{missing === 1 ? '' : 's'} of this test {missing === 1 ? "was" : "were"} removed from the question bank after the test was made, so {missing === 1 ? "it is" : "they are"} left out.</div>}
      <div className="mock-main">
        <div className="mock-q">
          <Question key={cur.id} q={cur} mode="mock" label={`Q.${qNum(cur, ci)}`} response={s.answers[cur.id]} onResponse={setAnswer}
            marked={s.marked.includes(cur.id)} locked={lockMsg}
            nav={{ next: () => go(ci + 1), prev: ci > lo ? () => go(ci - 1) : undefined, mark: () => update({ marked: s.marked.includes(cur.id) ? s.marked.filter((x) => x !== cur.id) : [...s.marked, cur.id] }) }} />
          <div className="mock-btns">
            <button className="btn" onClick={() => go(ci + 1, { marked: s.marked.includes(cur.id) ? s.marked : [...s.marked, cur.id] })}>Mark for review &amp; next</button>
            {s.marked.includes(cur.id) && <button className="btn ghost" onClick={() => update({ marked: s.marked.filter((x) => x !== cur.id) })}>Unmark</button>}
            <button className="btn ghost" onClick={() => setAnswer(null)} disabled={!answered(cur)}>Clear response</button>
            <div className="right">
              <button className="btn palbtn" onClick={() => setSheet(true)} aria-label={`Question palette, ${qs.filter(answered).length} of ${qs.length} answered`}>▦ <span className="mono">{qs.filter(answered).length}/{qs.length}</span></button>
              <button className="btn" onClick={() => go(ci - 1)} disabled={ci === lo}>← Previous</button>
              <button className="btn primary" onClick={() => go(ci + 1)} disabled={ci === hi}>Save &amp; next</button>
            </div>
          </div>
          <Link className="fine mock-leave" to={custom ? '/tests' : `/exams/${examId}`}>Leave without pausing (answers are saved, the clock keeps running)</Link>
        </div>
        {sheet && <div className="sheet-back pal-back" onClick={() => setSheet(false)} />}
        {palette}
      </div>
      {calcOpen && <Calculator kind={mockCalcKind(examId)} onClose={() => setCalcOpen(false)} />}
      {s.pausedAt != null && (
        <div className="modal-back mock-paused-back">
          <div className="modal mock-paused" role="dialog" aria-modal="true" aria-labelledby="pause-t">
            <span className="eyebrow">Clock paused</span>
            <h3 id="pause-t" style={{ fontSize: 20 }}>{title}</h3>
            <p className="muted" style={{ fontSize: 14 }}>
              Your timer is frozen at <b className="mono" style={{ color: 'var(--ink)' }}>{clock(Math.max(0, left))}</b> ({qs.filter(answered).length} of {qs.length} answered).
              Leave anytime — when you come back to this mock, the clock will resume automatically.
            </p>
            <div className="row" style={{ justifyContent: 'flex-end', gap: 10 }}>
              <Link className="btn" to={custom ? '/tests' : '/mocks'}>Leave &amp; resume later</Link>
              <button className="btn primary" onClick={resume}>Resume mock</button>
            </div>
          </div>
        </div>
      )}
      {confirm && (
        <div className="modal-back" onClick={(e) => e.target === e.currentTarget && setConfirm(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="sub-t">
            <h3 id="sub-t" style={{ fontSize: 19 }}>Submit {title}?</h3>
            <p className="muted" style={{ fontSize: 14 }}>You still have <b className="mono" style={{ color: 'var(--ink)' }}>{clock(Math.max(0, left))}</b>. After submitting you can't change answers.{plan && openIdx < plan.length - 1 ? ' The sections that have not opened yet will be left unattempted.' : ''}</p>
            <div className="tscroll"><table>
              <thead><tr><th>Section</th><th>Answered</th><th>Not answered</th><th>Marked</th><th>Not visited</th></tr></thead>
              <tbody>{secs.map((x) => {
                const c = counts(x.id), evalOpt = !x.optional || chosenOpt.includes(x.id)
                return <tr key={x.id} className={x.optional && !evalOpt ? 'opt-excl' : undefined}><td>{x.name}{x.optional ? <span className="pill" style={{ marginLeft: 6 }}>{evalOpt ? 'Evaluated' : 'Not evaluated'}</span> : null}</td><td>{c.an}</td><td>{c.na}</td><td>{c.mr}</td><td>{c.nv}</td></tr>
              })}</tbody>
            </table></div>
            {hasOpt && chosenOpt.length < optPick && <div className="warnbox">You selected {chosenOpt.length} of {optPick} optional sections — the remaining slot{optPick - chosenOpt.length > 1 ? 's' : ''} will be auto-picked from your most-attempted section.</div>}
            {markedEmpty > 0 && <div className="warnbox">{markedEmpty} question{markedEmpty > 1 ? 's are' : ' is'} marked for review without an answer — {markedEmpty > 1 ? 'they' : 'it'} will score 0.</div>}
            <div className="row" style={{ justifyContent: 'flex-end' }}>
              <button className="btn" onClick={() => setConfirm(false)}>Back to test</button>
              <button className="btn primary" onClick={submit}>Submit test</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
