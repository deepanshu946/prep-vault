import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { useAccess, useActiveExam, useApp, useTargets } from '../state'
import { ExamCountdownNote } from '../components/ExamCountdownNote'
import { useUnlockGate } from '../components/gateContext'
import { Question } from '../components/Question'
import { Select } from '../components/Select'
import { Md } from '../components/Md'
import { hasPractice } from '../lib/exams'
import { LIST_QUERY } from '../lib/viewport'
import { Bar, ErrorState, LockedTeaser, SyllabusColumns, examSections, shortName } from '../components/ui'
import { FROM_DB, chapterFeed, chapterOf, examsOf, kindOf, loadQuestion, plain, sourceTag, stemPreview, type Feed } from '../lib/content'
import { isCorrect } from '../lib/scoring'
import { acc, ago, fmtDur, latestByQ, pct } from '../lib/stats'
import { dueByChapter, inExam, revisionQueue } from '../lib/revision'
import { openPicker } from '../components/ExamPicker'
import { useTitle } from '../lib/useTitle'
import { ATT_LABELS, SORT_LABELS, attemptInfo, matchesAtt, sortQuestions, yearOf, type AttFilter, type SortMode } from '../lib/practiceFilters'
import type { Note, QTag } from '../lib/types'
import { freeQuestionIds, hasFullAccess, isQuestionUnlocked, unlockExamFor } from '../lib/paywall'
import type { Attempt, Kind, Question as Q, Response } from '../lib/types'

/** /practice: with an exam picked it opens that exam straight away (the header switcher changes it); otherwise every exam with practice. */
export function PracticeIndex() {
  const { index, data } = useApp()
  const targets = useTargets()
  const active = useActiveExam()
  if (!index || !data) return null
  if (active) return <Navigate to={`/practice/${active}`} replace />
  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="plnd-head">
        <div className="page-head"><span className="eyebrow">Practice</span><h1>Choose an exam to practise</h1>
          <p>Every exam is organised by its own syllabus. Pick your exams once and Practice opens straight on yours.</p></div>
        <button className="btn primary" onClick={openPicker}>Pick your exams</button>
      </div>
      <PracticeSearch />
      <div className="xlist">
        {targets.map((e) => {
          const n = Object.values(index.counts[e] ?? {}).reduce((t, c) => t + c.n, 0)
          const solved = latestByQ(data.attempts.filter((a) => a.exams.includes(e))).size
          const secs = examSections(index.taxonomy, e)
          return (
            <Link key={e} to={`/practice/${e}`} className="card xlist-card">
              <b>{index.taxonomy.exams[e]}</b>
              <small>{secs.map((s) => s.name).join(', ')}</small>
              <span className="xl-foot"><span className="num">{n.toLocaleString('en-IN')} questions{solved ? ` · ${solved} solved` : ''}</span><Bar v={n ? (100 * solved) / n : 0} /></span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

const KINDS: Record<Kind, { name: string; short: string }> = {
  pyq: { name: 'Past papers', short: 'Past papers' },
  bank: { name: 'Question bank', short: 'Question bank' },
}
const inKind = (a: { file: string }, k: Kind) => (a.file.startsWith('pyq/') ? 'pyq' : 'bank') === k

/** Always-visible search on the Practice tab. Inside an exam it finds that exam's chapters and subtopics and can search question text in a
 * section; with no exam open it finds any exam in the catalog (also ones with no questions yet) and chapters across exams, so a student who
 * picked no focus exam can still reach everything. */
function PracticeSearch({ exam, kind }: { exam?: string; kind?: Kind }) {
  const { index } = useApp()
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const rows = useMemo(() => {
    if (!index || !needle) return []
    const tax = index.taxonomy, out: { key: string; label: string; sub: string; to: string }[] = []
    if (exam) {
      const counts = (kind ? index.counts_by?.[kind] : index.counts)?.[exam] ?? {}, qs = `?exam=${exam}${kind ? `&kind=${kind}` : ''}`
      for (const sec of examSections(tax, exam)) for (const { subject, ch } of sec.chapters) {
        const key = `${subject}/${ch.id}`, c = counts[key]
        if (!c?.n) continue
        if (ch.name.toLowerCase().includes(needle)) out.push({ key, label: ch.name, sub: `${sec.name} · ${c.n} questions`, to: `/practice/${key}${qs}` })
        for (const [id, name] of Object.entries(ch.subtopics)) if (c.sub[id] && name.toLowerCase().includes(needle)) out.push({ key: `${key}/${id}`, label: name, sub: `${ch.name} · ${c.sub[id]} questions`, to: `/practice/${key}${qs}&sub=${id}` })
      }
    } else {
      for (const [e, name] of Object.entries(tax.exams)) {
        if (!`${name} ${e} ${shortName(tax, e)}`.toLowerCase().includes(needle)) continue
        const ok = hasPractice(index, e)
        out.push({ key: `e${e}`, label: name, sub: ok ? 'Practice' : 'Exam details · no questions yet', to: ok ? `/practice/${e}` : `/exams/${e}` })
      }
      for (const sj of tax.subjects) for (const c of sj.chapters) {
        if (!c.name.toLowerCase().includes(needle)) continue
        for (const e of c.exams) { const n = index.counts[e]?.[`${sj.id}/${c.id}`]?.n; if (n) out.push({ key: `c${sj.id}/${c.id}/${e}`, label: c.name, sub: `${shortName(tax, e)} · ${n} questions`, to: `/practice/${sj.id}/${c.id}?exam=${e}` }) }
      }
    }
    return out
  }, [index, exam, kind, needle])
  const secs = exam && index && needle ? examSections(index.taxonomy, exam) : []
  const find = encodeURIComponent(q.trim())
  const done = () => setQ('')
  return (
    <div className="practice-search" role="search">
      <label className="psearch">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && done()}
          placeholder={exam ? 'Search chapters, topics or questions…' : 'Search exams, chapters or topics…'} aria-label="Search practice" />
      </label>
      {needle && (
        <div className="psr card">
          {rows.slice(0, 8).map((r) => <Link key={r.key} to={r.to} onClick={done}><b>{r.label}</b><small>{r.sub}</small></Link>)}
          {rows.length > 8 && <p className="fine">{rows.length - 8} more: keep typing to narrow it down.</p>}
          {secs.map((sec) => <Link key={sec.id} to={`${kind ? `/practice/${exam}/${kind}` : `/practice/${exam}`}/s/${sec.id}?find=${find}`} onClick={done}><b>Search questions for “{q.trim()}”</b><small>in {sec.name}</small></Link>)}
          {!rows.length && !secs.length && <p className="muted">Nothing matches “{q.trim()}”. <Link to="/exams" onClick={done}>Browse all exams</Link></p>}
        </div>
      )}
    </div>
  )
}

/** /practice/:exam (and /pyq, /bank): the exam's syllabus, with a switch for the source of questions and the four things students do most. */
function PracticeLanding({ kind }: { kind?: Kind }) {
  const { exam = '' } = useParams()
  const { index, data } = useApp()
  const loc = useLocation()
  const [justUnlocked, setJustUnlocked] = useState<string | null>((loc.state as { justUnlocked?: string } | null)?.justUnlocked ?? null)
  useTitle(index?.taxonomy.exams[exam] ? `${shortName(index.taxonomy, exam)} practice` : undefined)
  if (!index || !data) return null
  if (!index.taxonomy.exams[exam]) return <Navigate to="/practice" replace />
  const tax = index.taxonomy, short = shortName(tax, exam), now = Date.now()
  const nOf = (k?: Kind) => Object.values((k ? index.counts_by?.[k] : index.counts)?.[exam] ?? {}).reduce((t, c) => t + c.n, 0)
  const mine = data.attempts.filter((a) => a.exams.includes(exam) && (!kind || inKind(a, kind)))
  const latest = [...latestByQ(mine).values()]
  const q = kind ? `&kind=${kind}` : ''
  const chName = (s: string, c: string) => chapterOf(tax, s, c).chapter?.name ?? c
  // quick actions, each from the student's own attempts in this exam
  const last = [...mine].reverse().find((a) => a.mode === 'practice')
  const wrong = latest.filter((a) => !a.ok)
  const wrongTop = [...wrong.reduce((m, a) => m.set(`${a.subject}/${a.chapter}`, (m.get(`${a.subject}/${a.chapter}`) ?? 0) + 1), new Map<string, number>())].sort((a, b) => b[1] - a[1])[0]
  const due = dueByChapter(revisionQueue(data.attempts, data.bookmarks, data.notes).filter((d) => inExam(d, tax, exam)), now)
  const dueN = due.reduce((t, c) => t + c.n, 0)
  const acts = [
    last ? { key: 'resume', tone: '', title: `Resume ${chName(last.subject, last.chapter)}`, sub: `last practised ${ago(last.at)}`, to: `/practice/${last.subject}/${last.chapter}?exam=${exam}${q}&status=unsolved` }
      : { key: 'resume', tone: '', title: 'Start anywhere', sub: 'pick a chapter below, or search above', to: null },
    wrongTop ? { key: 'wrong', tone: 'bad', title: 'Redo my mistakes', sub: `${wrong.length} answered wrong · most in ${chName(...(wrongTop[0].split('/') as [string, string]))}`, to: `/practice/${wrongTop[0]}?exam=${exam}${q}&status=wrong` }
      : { key: 'wrong', tone: 'bad', title: 'Redo my mistakes', sub: 'questions you get wrong collect here', to: null },
    due[0] ? { key: 'due', tone: 'hl', title: `${dueN} due for revision`, sub: `start with ${chName(due[0].subject, due[0].chapter)}`, to: `/practice/${due[0].subject}/${due[0].chapter}?exam=${exam}&status=due` }
      : { key: 'due', tone: 'hl', title: 'Revision queue', sub: 'wrong answers and bookmarks come back at 1, 3, 7, 21 days', to: null },
    { key: 'test', tone: '', title: 'Build a test', sub: 'your chapters, your count, a real timer', to: `/tests/${exam}/new` },
  ]
  const ICONS: Record<string, React.ReactNode> = {
    resume: <path d="M5 12h14M13 6l6 6-6 6" />, wrong: <path d="M6 6l12 12M18 6 6 18" />,
    due: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>, test: <path d="M9 3h6l1 3h3v14H5V6h3zM9 12l2 2 4-4" />,
  }
  const solvedN = latest.length, totalN = nOf(kind)
  return (
    <div className="grid plnd" style={{ gap: 18 }}>
      {justUnlocked && (
        <div className="paysuccess">
          <span>Payment successful. {justUnlocked} is fully unlocked: every past paper and the complete chapter bank are open now.</span>
          <button onClick={() => setJustUnlocked(null)} aria-label="Dismiss">×</button>
        </div>
      )}
      <div className="plnd-head">
        <div className="page-head">
          <span className="eyebrow">Practice{kind ? ` · ${KINDS[kind].name}` : ''}</span>
          <h1>{tax.exams[exam]}</h1>
          <ExamCountdownNote exam={exam} />
        </div>
        <nav className="srcseg" aria-label="Which questions">
          <NavLink end to={`/practice/${exam}`}>All<small className="num">{nOf().toLocaleString('en-IN')}</small></NavLink>
          {nOf('pyq') > 0 && <NavLink to={`/practice/${exam}/pyq`}>Past papers<small className="num">{nOf('pyq').toLocaleString('en-IN')}</small></NavLink>}
          {nOf('bank') > 0 && <NavLink to={`/practice/${exam}/bank`}>Question bank<small className="num">{nOf('bank').toLocaleString('en-IN')}</small></NavLink>}
        </nav>
      </div>
      <PracticeSearch exam={exam} kind={kind} />
      <div className="pacts">
        {acts.map((a) => {
          const body = <><span className={`pa-ic${a.tone ? ` t-${a.tone}` : ''}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[a.key]}</svg></span><span className="pa-t"><b>{a.title}</b><small>{a.sub}</small></span></>
          return a.to ? <Link key={a.key} to={a.to} className="card pact">{body}</Link> : <div key={a.key} className="card pact idle">{body}</div>
        })}
      </div>
      <div className="sec-title plnd-sum"><span>Syllabus</span><span className="fine num">{solvedN.toLocaleString('en-IN')} of {totalN.toLocaleString('en-IN')} solved{latest.length ? ` · ${pct(acc(latest))} correct` : ''} · <span className="heat5 legend" aria-hidden="true"><i className="on" /><i className="on" /><i className="on" /><i /><i /></span> how often a chapter is asked in {short} past papers</span></div>
      <SyllabusColumns exam={exam} kind={kind} />
    </div>
  )
}
export function PracticeExam() { return <PracticeLanding /> }
export function PracticeKind({ kind }: { kind: Kind }) { return <PracticeLanding kind={kind} /> }

/** Rows rendered per page in the question list; each row parses markdown+KaTeX, so long lists (chapters/sections can
 * run into the thousands) render this many at a time instead of freezing the tab on navigation. "Load more" grows it.
 * It is also how many questions one request fetches: a list opens with its first page and gets the next as the student nears the end. */
const PAGE_SIZE = 50
/** Rows per request when the whole scope is needed (a filter or sort that only the browser can apply): fewer, bigger round trips. */
const BULK = 1000
const TYPES = ['mcq', 'msq', 'nat'] as const
const TAG_FILTERS: [string, string][] = [['confused', 'Confused'], ['revisit', 'Revisit'], ['note', 'Has a note']]

/** A collapsible group in the filter panel; the badge shows how many of its filters are on. */
function FGroup({ title, n, children }: { title: string; n: number; children: React.ReactNode }) {
  return <details className="fgroup" open><summary><span>{title}</span>{n > 0 && <b className="fbadge">{n}</b>}</summary><div className="fbody">{children}</div></details>
}
const csv = (s: string | null) => (s ? s.split(',').filter(Boolean) : [])

/** Practice list for one chapter (/practice/:subject/:chapter) or a whole exam section (/practice/:exam/s/:section). */

const TIMER_KEY = 'qb:timer-hidden'
const mmss = (ms: number) => {
  const t = Math.floor(ms / 1000)
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}
const ICON = {
  pause: <svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5" width="3.6" height="14" rx="1" /><rect x="13.4" y="5" width="3.6" height="14" rx="1" /></svg>,
  play: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>,
  eye: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></svg>,
  eyeOff: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 4l16 16M9.9 5.9A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3.3 4.1M6.5 8A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5c1 0 1.9-.2 2.7-.5" /></svg>,
  expand: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M9 4H4v5M20 9V4h-5M15 20h5v-5M4 15v5h5" /></svg>,
  shrink: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 9h5V4M20 9h-5V4M15 20v-5h5M9 20v-5H4" /></svg>,
}

/**
 * Time on the question in front of you. Starts when the question opens and resets with the next one.
 * Pausing stops the clock (paused time is left out of the recorded attempt too); hiding keeps it running.
 * State lives in the page, not in the chip, so moving between the pane and focus mode never restarts it.
 */
function useStopwatch(qid: string) {
  const [hidden, setHidden] = useState(() => { try { return localStorage.getItem(TIMER_KEY) === '1' } catch { return false } })
  const [running, setRunning] = useState(true)
  const [ms, setMs] = useState(0)
  const [frozen, setFrozen] = useState(false) // the answer was submitted: the time is final
  const elapsed = useRef(0)   // ms banked while paused; refs update synchronously, state does not
  const from = useRef(Date.now())

  useEffect(() => { elapsed.current = 0; from.current = Date.now(); setMs(0); setRunning(true); setFrozen(false) }, [qid])
  useEffect(() => {
    if (!running) return
    from.current = Date.now() - elapsed.current
    const t = setInterval(() => setMs(Date.now() - from.current), 500)
    return () => clearInterval(t)
  }, [running, qid])

  return {
    ms, running, hidden, frozen,
    /** Submitting the answer stops the clock for good on this question. */
    freeze() {
      if (frozen) return
      elapsed.current = running ? Date.now() - from.current : elapsed.current
      setMs(elapsed.current); setRunning(false); setFrozen(true)
    },
    /** exact elapsed time right now, without waiting for the next tick */
    read: () => (running ? Date.now() - from.current : elapsed.current),
    toggleRun() {
      if (frozen) return
      if (running) { elapsed.current = Date.now() - from.current; setMs(elapsed.current) }
      setRunning(!running)
    },
    toggleHidden() {
      const h = !hidden
      setHidden(h)
      try { localStorage.setItem(TIMER_KEY, h ? '1' : '0') } catch { /* private mode: preference just won't stick */ }
    },
  }
}

function TimerChip({ sw }: { sw: ReturnType<typeof useStopwatch> }) {
  return (
    <span className={`tchip${sw.running ? '' : ' paused'}${sw.frozen ? ' frozen' : ''}`} title={sw.frozen ? 'Answer submitted: this is your time' : sw.hidden ? 'Timer is running, but hidden' : 'Time on this question'}>
      <span className="tval">{sw.hidden ? '\u2022\u2022:\u2022\u2022' : mmss(sw.ms)}</span>
      <button className="ibtn sm" onClick={sw.toggleRun} disabled={sw.frozen} aria-label={sw.frozen ? 'Timer stopped, answer submitted' : sw.running ? 'Pause timer' : 'Start timer'}>{sw.running ? ICON.pause : ICON.play}</button>
      <button className="ibtn sm" onClick={sw.toggleHidden} aria-label={sw.hidden ? 'Show timer' : 'Hide timer'} aria-pressed={sw.hidden}>{sw.hidden ? ICON.eyeOff : ICON.eye}</button>
    </span>
  )
}

/** A recap of this visit: how many you answered, how well, how long, and the ones you missed (with a one-tap "add to revisit"). */
function SessionSummary({ attempts, qs, onClose, onOpen, onRevisit }: { attempts: Attempt[]; qs: Q[]; onClose: () => void; onOpen: (qid: string) => void; onRevisit: (ids: string[]) => void }) {
  const n = attempts.length, ok = attempts.filter((a) => a.ok).length, ms = attempts.reduce((t, a) => t + a.ms, 0)
  const missed = [...latestByQ(attempts).values()].filter((a) => !a.ok)
  const byId = new Map(qs.map((q) => [q.id, q]))
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [onClose])
  return (
    <div className="modal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal recap" role="dialog" aria-modal="true" aria-labelledby="recap-h">
        <div className="row between"><h3 id="recap-h">Session recap</h3><button className="ibtn" aria-label="Close" onClick={onClose}>×</button></div>
        <div className="recap-stats">
          <div><b>{n}</b><span>answered</span></div>
          <div><b>{n ? Math.round((100 * ok) / n) : 0}%</b><span>correct</span></div>
          <div><b>{fmtDur(ms)}</b><span>time spent</span></div>
          <div><b>{n ? fmtDur(ms / n) : '—'}</b><span>per question</span></div>
        </div>
        {missed.length ? (
          <>
            <h4>Missed ({missed.length})</h4>
            <div className="recap-list">
              {missed.slice(0, 8).map((a) => { const q = byId.get(a.qid); return q ? <button key={a.qid} onClick={() => { onOpen(a.qid); onClose() }}><Md inline className="stem">{stemPreview(q.stem)}</Md><span className="fine">Open</span></button> : null })}
              {missed.length > 8 && <span className="fine">+ {missed.length - 8} more</span>}
            </div>
          </>
        ) : <p className="muted">{n ? 'No mistakes this session. Nicely done.' : ''}</p>}
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          {missed.length > 0 && <button className="btn" onClick={() => { onRevisit(missed.map((a) => a.qid)); onClose() }}>Add {missed.length} to revisit</button>}
          <button className="btn primary" onClick={onClose}>Keep practising</button>
        </div>
      </div>
    </div>
  )
}

export function Practice({ kind: kindProp }: { kind?: Kind }) {
  const { subject = '', chapter = '', exam: sectionExam = '', section = '' } = useParams()
  const [sp, setSp] = useSearchParams()
  const { index, data, addAttempts, toggleBookmark, saveNote, report } = useApp()
  const targets = useTargets()
  const [qs, setQs] = useState<Q[] | null>(null)
  const [done, setDone] = useState(false) // every question of the scope is in `qs` (a list is read a page at a time, see chapterFeed)
  const feed = useRef<Feed | null>(null)
  const busy = useRef<Feed | null>(null) // the feed that has a request in flight: one at a time
  const [err, setErr] = useState('')
  const [resp, setResp] = useState<Response>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [focus, setFocus] = useState(false)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [summary, setSummary] = useState(false)
  const sessionStart = useRef(Date.now()) // the recap covers what was answered since this page opened
  const pane = useRef<HTMLDivElement>(null)
  const [pageEl, setPageEl] = useState<HTMLDivElement | null>(null)
  const sec = index && section ? examSections(index.taxonomy, sectionExam).find((x) => x.id === section) : undefined
  const chs = useMemo(() => {
    if (!index) return []
    if (section) return sec?.chapters.map(({ subject: s, ch: c }) => ({ subject: s, ch: c, subj: chapterOf(index.taxonomy, s, c.id).subject })) ?? []
    const { subject: sj, chapter: c } = chapterOf(index.taxonomy, subject, chapter)
    return c ? [{ subject, ch: c, subj: sj }] : []
  }, [index, subject, chapter, sectionExam, section])
  const multi = chs.length > 1
  const scopeKey = chs.map((c) => `${c.subject}/${c.ch.id}`).join(',')
  const chOf = (q: Q) => chs.find((c) => c.subject === q.subject && c.ch.id === q.chapter)

  const exam = sectionExam || sp.get('exam')
  const kind: Kind | undefined = kindProp ?? (['pyq', 'bank'].includes(sp.get('kind') ?? '') ? (sp.get('kind') as Kind) : undefined)
  const scope = exam ? [exam] : targets
  const inScope = useMemo(() => (qs ?? []).filter((q) => examsOf(q).some((e) => scope.includes(e)) && (!kind || kindOf(q) === kind)), [qs, scope.join(), kind])
  const latest = useMemo(() => latestByQ(data?.attempts ?? []), [data?.attempts])
  const access = useAccess()
  const nav = useNavigate()
  const gate = useUnlockGate()
  // Free preview is computed per exam over the WHOLE loaded chapter, not the filtered view: the server decides it once per
  // chapter (free_flags in tools/publish_supabase.py), so the pyq/bank filters must not change which questions count as free.
  const freeIdsByExam = useMemo(() => {
    const m = new Map<string, Set<string>>()
    for (const e of new Set(inScope.flatMap(examsOf))) m.set(e, freeQuestionIds(qs ?? [], e))
    return m
  }, [qs, inScope])
  // From the database the server has already withheld what is locked (`locked` stubs), so a partly loaded list needs no prediction; static builds predict.
  const isUnlocked = (q: Q) => (FROM_DB ? !q.locked : isQuestionUnlocked(q, access, freeIdsByExam))
  const bms = useMemo(() => new Set(data?.bookmarks.map((b) => b.qid)), [data?.bookmarks])
  // questions due for revision right now (see lib/revision.ts): the "Due" filter and the Revise cards on Home and the Dashboard open this
  const dueIds = useMemo(() => new Set(revisionQueue(data?.attempts ?? [], data?.bookmarks ?? [], data?.notes ?? []).filter((d) => d.dueAt <= Date.now()).map((d) => d.qid)), [data?.attempts, data?.bookmarks, data?.notes])
  const { info: qInfo, avgMs } = useMemo(() => attemptInfo(data?.attempts ?? []), [data?.attempts])
  const noteOf = useMemo(() => new Map((data?.notes ?? []).map((n) => [n.qid, n])), [data?.notes])
  const f = {
    ch: csv(sp.get('ch')), sub: csv(sp.get('sub')), status: sp.get('status') ?? 'all', type: csv(sp.get('type')), verified: sp.get('verified') === '1', q: sp.get('q'),
    yr: csv(sp.get('yr')), att: csv(sp.get('att')) as AttFilter[], tag: csv(sp.get('tag')), find: sp.get('find') ?? '', sort: (sp.get('sort') ?? 'default') as SortMode, seed: sp.get('seed') ?? '1',
  }
  const yKey = (q: Q) => String(yearOf(q) ?? 'bank')
  const chKey = (q: Q) => `${q.subject}/${q.chapter}`
  // subtopic ids repeat across chapters, so in a section they are qualified by chapter
  const subKey = (q: Q) => (multi ? `${q.chapter}.${q.subtopic}` : q.subtopic)
  const set = (k: string, v: string | string[] | null, push = false) => {
    const n = new URLSearchParams(sp), s = Array.isArray(v) ? v.join(',') : v
    if (s) n.set(k, s); else n.delete(k)
    setSp(n, { replace: !push })
  }
  // empty list = everything selected
  const toggleIn = (k: 'ch' | 'sub' | 'type' | 'yr' | 'att' | 'tag', v: string, all: string[] = []) => {
    const cur = (f[k] as string[]).length ? (f[k] as string[]) : all
    const nxt = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]
    set(k, all.length && nxt.length === all.length ? null : nxt)
  }

  const tagOk = (q: Q, t: string) => { const n = noteOf.get(q.id); return t === 'note' ? !!n?.note.trim() : !!n?.tags.includes(t as QTag) }
  const needle = f.find.trim().toLowerCase()

  // ---- how the list is read ----
  // A list opens with its first page and gets the next one as the student nears the end; the server narrows it by chapter, subtopic, exam and kind.
  // Whatever only the browser can work out (the student's own history, question text: status, attempts, tags, search, sort, year, type, verified), a
  // question opened by link that is not on a loaded page yet, or several exams at once, reads the whole scope instead, a page at a time in the background.
  const scopeExam = scope.length === 1 ? scope[0] : null
  const serverSub = multi ? [] : f.sub
  const clientFilter = f.status !== 'all' || f.sort !== 'default' || f.verified || !!(f.att.length || f.tag.length || f.yr.length || f.type.length || needle || (multi && f.sub.length))
  const deepLink = !!f.q && !!qs && !done && !qs.some((x) => x.id === f.q)
  const needAll = !scopeExam || clientFilter || deepLink
  const feedChs = useMemo(() => (f.ch.length ? chs.filter((c) => f.ch.includes(`${c.subject}/${c.ch.id}`)) : chs).filter((c) => index && Object.values(index.counts).some((n) => n[`${c.subject}/${c.ch.id}`])), [index, chs, f.ch.join()])
  const feedKey = `${feedChs.map((c) => `${c.subject}/${c.ch.id}`).join()}|${scope.join()}|${kind ?? ''}|${serverSub.join()}`
  const pull = (n: number) => {
    const fd = feed.current
    if (!fd || fd.done || busy.current === fd) return
    busy.current = fd
    fd.more(n).then((page) => { if (feed.current === fd) { setQs((q) => [...(q ?? []), ...page]); setDone(fd.done); setErr('') } }, (e) => { if (feed.current === fd) setErr(e.message) })
      .finally(() => { if (busy.current === fd) busy.current = null })
  }
  useEffect(() => {
    if (!index) return
    setQs(null); setDone(false); setErr('')
    const fd = chapterFeed(feedChs.map((c) => ({ subject: c.subject, chapter: c.ch.id })), { exams: scope, kind, sub: serverSub })
    feed.current = fd; busy.current = null
    if (fd.done) { setQs([]); setDone(true) } else pull(needAll ? BULK : PAGE_SIZE)
  }, [index, feedKey])
  useEffect(() => { if (needAll && qs && !done) pull(BULK) }, [needAll, qs, done])
  // a question opened by link: show it at once while the pages around it load
  const [extra, setExtra] = useState<Q | null>(null)
  useEffect(() => { if (deepLink && extra?.id !== f.q) loadQuestion(f.q!).then((q) => q && setExtra(q), () => {}) }, [deepLink, f.q])

  // Numbers shown next to filters. The exam's own counts (index.json) are exact whatever is loaded; the ones that need every question
  // (due, bookmarked, attempts, tags, type, verified) are only shown once the whole scope is loaded (`full`).
  const counts = index && scopeExam ? ((kind ? index.counts_by?.[kind] : index.counts)?.[scopeExam] ?? {}) : null
  const sumN = (cs: typeof chs, subs: string[]) => cs.reduce((t, c) => { const k = counts?.[`${c.subject}/${c.ch.id}`]; return t + (subs.length ? subs.reduce((s, id) => s + (k?.sub[id] ?? 0), 0) : (k?.n ?? 0)) }, 0)
  const full = done && !f.ch.length
  const total = full || !counts ? inScope.length : sumN(chs, [])
  /** How many rows the list will hold once loaded: the loaded count when it is final or filtered in the browser, else the exam's own count. */
  const listN = (loaded: number) => (done || needAll || !counts ? loaded : sumN(feedChs, serverSub))
  // Memoised: with 10k+ questions in scope every render would otherwise re-filter all of them. `q` (the open question) is not a filter.
  const fKey = [...sp].filter(([k]) => k !== 'q').join('&')
  const filtered = useMemo(() => inScope.filter((q) => {
    const st = latest.get(q.id)
    return (!f.ch.length || f.ch.includes(chKey(q))) && (!f.sub.length || f.sub.includes(subKey(q))) && (!f.type.length || f.type.includes(q.type)) && (!f.verified || !!q.verified) &&
      (f.status === 'all' || (f.status === 'unsolved' && !st) || (f.status === 'wrong' && st && !st.ok) || (f.status === 'bookmarked' && bms.has(q.id)) || (f.status === 'due' && dueIds.has(q.id))) &&
      (!f.yr.length || f.yr.includes(yKey(q))) && (!f.att.length || f.att.some((a) => matchesAtt(q, a, qInfo, avgMs))) && (!f.tag.length || f.tag.some((t) => tagOk(q, t))) &&
      (!needle || q.stem.toLowerCase().includes(needle))
  }), [inScope, fKey, latest, bms, dueIds, qInfo, avgMs, noteOf])
  const list = useMemo(() => sortQuestions(filtered, f.sort, qInfo, avgMs, f.seed), [filtered, f.sort, f.seed, qInfo, avgMs])
  // every number shown next to a filter, counted in one pass (the filter panel used to rescan all questions once per chip)
  const tally = useMemo(() => {
    const m = { ch: new Map<string, number>(), sub: new Map<string, number>(), att: new Map<string, number>(), tag: new Map<string, number>(), type: new Map<string, number>(), unsolved: 0, wrong: 0, due: 0, bm: 0, ver: 0 }
    const up = (mp: Map<string, number>, k: string) => mp.set(k, (mp.get(k) ?? 0) + 1)
    const atts = Object.keys(ATT_LABELS) as AttFilter[]
    for (const q of inScope) {
      const st = latest.get(q.id)
      if (!st) m.unsolved++; else if (!st.ok) m.wrong++
      if (dueIds.has(q.id)) m.due++
      if (bms.has(q.id)) m.bm++
      if (q.verified) m.ver++
      up(m.ch, chKey(q)); up(m.sub, `${chKey(q)}|${q.subtopic}`); up(m.type, q.type)
      for (const a of atts) if (matchesAtt(q, a, qInfo, avgMs)) up(m.att, a)
      for (const [t] of TAG_FILTERS) if (tagOk(q, t)) up(m.tag, t)
    }
    return m
  }, [inScope, latest, dueIds, bms, qInfo, avgMs, noteOf])
  // reset how many rows are rendered whenever the scope or filters change, so a new list always starts on page one
  const filterKey = `${scopeKey}|${exam ?? ''}|${kind ?? ''}|${f.ch.join()}|${f.sub.join()}|${f.status}|${f.type.join()}|${f.verified}|${f.yr.join()}|${f.att.join()}|${f.tag.join()}|${f.find}|${f.sort}|${f.seed}`
  useEffect(() => { setVisible(PAGE_SIZE) }, [filterKey])
  const shown = list.slice(0, visible)
  const open = inScope.find((q) => q.id === f.q) ?? qs?.find((q) => q.id === f.q) ?? (extra?.id === f.q ? extra : undefined) ?? list.find(isUnlocked) ?? list[0]
  // The next page arrives before the student needs it: when the open question is within 10 of the end of what is loaded, or the end of the list scrolls into view.
  const moreRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (done || needAll || !open) return
    if (list.length - list.findIndex((q) => q.id === open.id) <= 10) pull(PAGE_SIZE)
  }, [open?.id, list.length, done, needAll])
  useEffect(() => {
    const el = moreRef.current
    if (!el || done || needAll) return
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; if (list.length > visible) setVisible((v) => v + PAGE_SIZE); pull(PAGE_SIZE) })
    io.observe(el)
    return () => io.disconnect()
  }, [done, needAll, list.length, visible])
  // A list row has no written solution (it is most of a question's weight and a list never shows it): fetch the full question as it is opened,
  // so the solution is there by the time the student has answered.
  useEffect(() => {
    if (!open?.slim || open.locked) return
    const id = open.id
    loadQuestion(id).then((full) => { if (full) setQs((all) => all && all.map((q) => (q.id === id ? { ...q, solution: full.solution, slim: undefined } : q))) }, () => {})
  }, [open?.id])
  // Workspace layout (desktop): the practice area is sized to exactly the space under the header and toolbar, and the
  // filters, question list and question pane each scroll inside their own box. When a box reaches its end (either way) the
  // scroll chains on to the page, so the footer stays reachable. Phones and tablets keep the normal page flow.
  useLayoutEffect(() => {
    const el = pageEl
    if (!el) return
    const mq = matchMedia('(min-width:1101px)')
    const root = document.documentElement
    const fit = () => {
      if (!mq.matches || focus) { el.style.height = ''; root.classList.remove('ws-lock'); return }
      root.classList.add('ws-lock')
      el.style.height = `${Math.max(440, window.innerHeight - el.getBoundingClientRect().top - window.scrollY - 14)}px`
    }
    fit()
    window.addEventListener('resize', fit)
    mq.addEventListener('change', fit)
    const ro = new ResizeObserver(fit) // banners above (guest, trial, offline) can appear or go away
    ro.observe(document.body)
    return () => { window.removeEventListener('resize', fit); mq.removeEventListener('change', fit); ro.disconnect(); el.style.height = ''; root.classList.remove('ws-lock') }
  }, [pageEl, focus])
  const sw = useStopwatch(open?.id ?? '')   // declared here: needs `open`, and must stay above the early returns
  // Esc leaves focus mode, F enters/leaves it (ignored while typing in a field)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return
      if (e.key === 'Escape') { setFocus(false); setShowFilters(false) }
      else if ((e.key === 'f' || e.key === 'F') && !e.metaKey && !e.ctrlKey && !e.altKey) setFocus((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  // while focused the page behind must not scroll
  useEffect(() => {
    if (!focus) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [focus])

  useEffect(() => { setResp(null) }, [open?.id])
  // Phones show either the list or one question. A question opens at its top (the page may have been scrolled deep into the list),
  // and going back to the list puts the row you were on in the middle of the screen, loading its page of 100 first if needed.
  const lastOpened = useRef<string | null>(null)
  const shownKey = useRef('')
  const pushed = useRef(false) // the question was opened with its own history entry, so Back (and ← Questions) returns to the list
  useLayoutEffect(() => {
    const phone = matchMedia(LIST_QUERY).matches
    if (f.q) {
      lastOpened.current = f.q
      const key = `${f.q}|${open?.id}`
      if (key === shownKey.current) return // only "Load 100 more" changed: stay where you are
      shownKey.current = key
      if (phone) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }
    pushed.current = false
    shownKey.current = ''
    const id = lastOpened.current
    if (!id || !phone) return
    const i = list.findIndex((x) => x.id === id)
    if (i >= visible) { setVisible(Math.ceil((i + 1) / PAGE_SIZE) * PAGE_SIZE); return }
    lastOpened.current = null
    document.getElementById(`qr-${id}`)?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [f.q, open?.id, visible])

  if (!index || !data) return null
  if (!chs.length) return <Navigate to={exam ? `/practice/${exam}${kind ? `/${kind}` : ''}` : '/practice'} replace />
  const title = sec?.name ?? chs[0].ch.name
  const inCh = f.ch.length ? chs.filter((c) => f.ch.includes(`${c.subject}/${c.ch.id}`)) : chs
  // solved so far in this scope, from the student's own attempts when the list is only partly loaded (so it is right from the first page)
  const solved: Attempt[] = full || !counts
    ? inScope.filter((q) => latest.has(q.id)).map((q) => latest.get(q.id)!)
    : [...latest.values()].filter((x) => chs.some((c) => c.subject === x.subject && c.ch.id === x.chapter) && x.exams.includes(scopeExam!) && (!kind || inKind(x, kind)))
  const a = acc(solved)
  const countOf = (n: number) => (full ? <small className="mono">{n}</small> : null) // numbers that need every question wait until all are loaded
  const idx = open ? list.findIndex((q) => q.id === open.id) : -1
  const next = list[idx + 1], prev = idx > 0 ? list[idx - 1] : undefined
  // stepping past the loaded page with "Next question" grows it so the list scrolls into view instead of going blank
  const goNext = () => {
    if (!next) return
    set('q', next.id)
    setVisible((v) => (idx + 2 > v ? Math.ceil((idx + 2) / PAGE_SIZE) * PAGE_SIZE : v))
  }

  const goPrev = () => { if (prev) set('q', prev.id) }
  const check = () => {
    if (!open) return
    if (!f.q) set('q', open.id) // keep it open even if the status filter would now hide it
    addAttempts([{ qid: open.id, file: open.file!, subject: open.subject, chapter: open.chapter, subtopic: open.subtopic, exams: examsOf(open), ok: isCorrect(open, resp), at: Date.now(), ms: Math.min(sw.read(), 600000), mode: 'practice' }])
    sw.freeze()
  }

  // ---- toolbar: quick presets, active-filter chips, session recap ----
  const PRESETS: [string, string, number | null][] = [
    ['all', 'All', total], ['unsolved', 'Unsolved', full ? tally.unsolved : counts ? total - solved.length : null], ['wrong', 'My mistakes', full ? tally.wrong : counts ? solved.filter((x) => !x.ok).length : null],
    ['due', 'Due', full ? tally.due : null], ['bookmarked', 'Bookmarked', full ? tally.bm : null],
  ]
  const yearOpts = useMemo(() => {
    const m = new Map<string, number>()
    if (!full && counts && index) {
      // before the questions are loaded the years come from the paper list (chapter_n = a paper's questions per chapter) and the bank count
      for (const p of index.papers) {
        if (p.exam !== scopeExam || kind === 'bank') continue
        const n = chs.reduce((t, c) => t + (p.chapter_n?.[`${c.subject}/${c.ch.id}`] ?? 0), 0)
        if (n) m.set(String(p.year), (m.get(String(p.year)) ?? 0) + n)
      }
      const bank = chs.reduce((t, c) => t + (index.counts_by?.bank?.[scopeExam!]?.[`${c.subject}/${c.ch.id}`]?.n ?? 0), 0)
      if (bank && kind !== 'pyq') m.set('bank', bank)
    } else for (const q of inScope) m.set(yKey(q), (m.get(yKey(q)) ?? 0) + 1)
    return [...m].sort((x, y) => (x[0] === 'bank' ? 1 : y[0] === 'bank' ? -1 : Number(y[0]) - Number(x[0])))
  }, [inScope, full, index, kind, scopeKey])
  const subOpts = multi ? [] : Object.entries(chs[0].ch.subtopics).map(([id, name]) => ({ value: id, label: name, n: counts ? (counts[`${chs[0].subject}/${chs[0].ch.id}`]?.sub[id] ?? 0) : (tally.sub.get(`${chs[0].subject}/${chs[0].ch.id}|${id}`) ?? 0) }))
    .filter((o) => o.n > 0).map((o) => ({ value: o.value, label: o.label, hint: o.n.toLocaleString('en-IN') }))
  const subNames = new Map(chs.flatMap((c) => Object.entries(c.ch.subtopics).map(([id, name]) => [multi ? `${c.ch.id}.${id}` : id, name] as const)))
  const without = (k: 'ch' | 'sub' | 'yr' | 'att' | 'tag' | 'type', v: string) => set(k, (f[k] as string[]).filter((x) => x !== v))
  const activeChips: { key: string; label: string; remove: () => void }[] = [
    ...f.ch.map((c) => ({ key: `ch${c}`, label: chs.find((x) => `${x.subject}/${x.ch.id}` === c)?.ch.name ?? c, remove: () => without('ch', c) })),
    ...f.sub.map((x) => ({ key: `sub${x}`, label: subNames.get(x) ?? x, remove: () => without('sub', x) })),
    ...f.yr.map((y) => ({ key: `yr${y}`, label: y === 'bank' ? 'Question bank' : y, remove: () => without('yr', y) })),
    ...f.att.map((a) => ({ key: `att${a}`, label: ATT_LABELS[a] ?? a, remove: () => without('att', a) })),
    ...f.tag.map((t) => ({ key: `tag${t}`, label: TAG_FILTERS.find((x) => x[0] === t)?.[1] ?? t, remove: () => without('tag', t) })),
    ...f.type.map((t) => ({ key: `type${t}`, label: t.toUpperCase(), remove: () => without('type', t) })),
    ...(f.status !== 'all' ? [{ key: 'status', label: PRESETS.find((x) => x[0] === f.status)?.[1] ?? f.status, remove: () => set('status', null) }] : []),
    ...(f.verified ? [{ key: 'ver', label: 'Verified key', remove: () => set('verified', null) }] : []),
    ...(needle ? [{ key: 'find', label: `“${f.find.trim()}”`, remove: () => set('find', null) }] : []),
  ]
  const clearAll = () => { const n = new URLSearchParams(); for (const k of ['q', 'sort', 'seed']) if (sp.get(k)) n.set(k, sp.get(k)!); setSp(n, { replace: true }) }
  const sessionAttempts = (data?.attempts ?? []).filter((x) => x.mode === 'practice' && x.at >= sessionStart.current)
  const revisitAll = (ids: string[]) => { for (const id of ids) { const q = inScope.find((x) => x.id === id); if (q) { const n = noteOf.get(id); saveNote({ qid: id, subject: q.subject, chapter: q.chapter, note: n?.note ?? '', tags: [...new Set([...(n?.tags ?? []), 'revisit' as QTag])], at: Date.now() }) } } }

  return (
    <div className={`practice-page${focus ? ' focus' : ''}${f.q ? ' phone-detail' : ''}`} ref={setPageEl}>
      {focus && (
        <div className="focus-bar">
          <span className="fb-title">{title}</span>
          <span className="mono muted fb-count">{idx >= 0 ? `${idx + 1} of ${listN(list.length)}` : ''} · {solved.length}/{total} solved</span>
          <span className="fb-act">
            {open && <TimerChip sw={sw} />}
            {next && <button className="btn sm" onClick={goNext}>Next →</button>}
            <button className="ibtn" onClick={() => setFocus(false)} aria-label="Leave focus mode" title="Leave focus mode (Esc)">{ICON.shrink}</button>
          </span>
        </div>
      )}
      <div className="ptool card">
        <div className="ptool-row">
          <div className="ptool-title">
            <div className="crumbs">{exam ? <><Link to={`/practice/${exam}`}>{shortName(index.taxonomy, exam)}</Link>{kind && <> › <Link to={`/practice/${exam}/${kind}`}>{KINDS[kind].short}</Link></>}</> : <Link to="/practice">{chs[0].subj?.name}</Link>} › <b>{title}</b></div>
            <h1 className="h-page">{title}{multi && <span className="h-sub">{chs.length} chapters</span>}</h1>
          </div>
          <label className="psearch">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <input type="search" value={f.find} onChange={(e) => set('find', e.target.value || null)} placeholder="Search in questions…" aria-label="Search in questions" />
          </label>
          <div className="presets" role="group" aria-label="Quick filters">
            {PRESETS.map(([k, label, n]) => <button key={k} className={`chip ${f.status === k ? 'on' : ''}`} aria-pressed={f.status === k} onClick={() => set('status', k === 'all' ? null : k)}>{label}{n !== null && <small className="mono">{n}</small>}</button>)}
          </div>
          <div className="ptool-end">
            <span className="psolved mono muted">{solved.length} / {total} solved · {pct(a)}</span>
          <div className="ptool-right">
            <Select label="Sort questions" prefix="Sort" value={f.sort} onChange={(v) => set('sort', v === 'default' ? null : v)} options={(Object.keys(SORT_LABELS) as SortMode[]).map((m) => ({ value: m, label: SORT_LABELS[m] }))} />
            {f.sort === 'shuffle' && <button className="btn ghost sm" onClick={() => set('seed', Math.random().toString(36).slice(2, 7))}>Reshuffle</button>}
            {!multi && subOpts.length > 1 && <Select label="Subtopic" prefix="Topic" value={f.sub.length === 1 ? f.sub[0] : ''} placeholder="Topic: all" onChange={(v) => set('sub', v || null)} options={[{ value: '', label: 'All subtopics' }, ...subOpts]} />}
            <button className={`btn sm pf-btn${activeChips.length ? ' on' : ''}`} onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" /></svg>Filters{activeChips.length ? <b className="pf-n">{activeChips.length}</b> : null}
            </button>
            <button className="btn sm" onClick={() => setSummary(true)} disabled={!sessionAttempts.length} title={sessionAttempts.length ? 'Recap of what you practised this visit' : 'Answer a question first'}>Session recap{sessionAttempts.length ? ` · ${sessionAttempts.length}` : ''}</button>
          </div>
          </div>
        </div>
        {activeChips.length > 0 && (
          <div className="pactive">
            <span className="pcount">Showing <b>{listN(list.length).toLocaleString()}</b>{done ? '' : needAll ? '+' : ''} of {total.toLocaleString()}</span>
            {activeChips.map((c) => <button key={c.key} className="achip" onClick={c.remove} aria-label={`Remove filter ${c.label}`}>{c.label}<span aria-hidden="true">×</span></button>)}
            <button className="linkbtn" style={{ margin: 0 }} onClick={clearAll}>Clear all</button>
          </div>
        )}
      </div>
      <div className="practice">
        {showFilters && <div className="sheet-back filters-back" onClick={() => setShowFilters(false)} />}
        <div className={`filters card ${showFilters ? 'show' : ''}`} role={showFilters ? 'dialog' : undefined} aria-label="Filters">
          <div className="filters-head"><b>Filters</b>{activeChips.length > 0 && <button className="linkbtn" onClick={clearAll}>Clear all</button>}<button className="ibtn" onClick={() => setShowFilters(false)} aria-label="Close filters">×</button></div>
          {multi &&<FGroup title="Chapter" n={f.ch.length}><div className="cks">
            <label><input type="checkbox" checked={!f.ch.length} onChange={() => { const n = new URLSearchParams(sp); n.delete('ch'); n.delete('sub'); setSp(n, { replace: true }) }} /> All <small>{total}</small></label>
            {chs.map((c) => {
              const k = `${c.subject}/${c.ch.id}`, n = counts ? (counts[k]?.n ?? 0) : (tally.ch.get(k) ?? 0)
              return <label key={k} className={n ? '' : 'none'}><input type="checkbox" checked={f.ch.includes(k)} disabled={!n} onChange={() => toggleIn('ch', k)} /> {c.ch.name} <small>{n}</small></label>
            })}
          </div></FGroup>}
          <FGroup title="Subtopic" n={f.sub.length}><div className="cks">
            <label><input type="checkbox" checked={!f.sub.length} onChange={() => set('sub', null)} /> All <small>{counts ? sumN(inCh, []) : inScope.filter((q) => !f.ch.length || f.ch.includes(chKey(q))).length}</small></label>
            {inCh.map((c) => {
              const rows = Object.entries(c.ch.subtopics).map(([id, name]) => {
                const k = multi ? `${c.ch.id}.${id}` : id, n = counts ? (counts[`${c.subject}/${c.ch.id}`]?.sub[id] ?? 0) : (tally.sub.get(`${c.subject}/${c.ch.id}|${id}`) ?? 0)
                return n ? <label key={k}><input type="checkbox" checked={f.sub.includes(k)} onChange={() => toggleIn('sub', k)} /> {name} <small>{n}</small></label> : null
              }).filter(Boolean)
              return rows.length ? <div key={c.ch.id} className="cks">{inCh.length > 1 && <span className="subgrp">{c.ch.name}</span>}{rows}</div> : null
            })}
          </div></FGroup>
          {yearOpts.length > 1 && <FGroup title="Year / paper" n={f.yr.length}><div className="chipgrid">
            {yearOpts.map(([y, n]) => <button key={y} className={`chip ${f.yr.includes(y) ? 'on' : ''}`} aria-pressed={f.yr.includes(y)} onClick={() => toggleIn('yr', y)}>{y === 'bank' ? 'Question bank' : y}<small className="mono">{n}</small></button>)}
          </div></FGroup>}
          <FGroup title="My attempts" n={f.att.length}><div className="chipgrid">
            {(Object.keys(ATT_LABELS) as AttFilter[]).map((a) => <button key={a} className={`chip ${f.att.includes(a) ? 'on' : ''}`} aria-pressed={f.att.includes(a)} onClick={() => toggleIn('att', a)}>{ATT_LABELS[a]}{countOf(tally.att.get(a) ?? 0)}</button>)}
          </div></FGroup>
          <FGroup title="My tags" n={f.tag.length}><div className="chipgrid">
            {TAG_FILTERS.map(([t, label]) => <button key={t} className={`chip ${f.tag.includes(t) ? 'on' : ''}`} aria-pressed={f.tag.includes(t)} onClick={() => toggleIn('tag', t)}>{label}{countOf(tally.tag.get(t) ?? 0)}</button>)}
          </div></FGroup>
          <FGroup title="Type" n={f.type.length}><div className="chipgrid">
            {TYPES.map((t) => <button key={t} className={`chip ${!f.type.length || f.type.includes(t) ? 'on' : ''}`} aria-pressed={!f.type.length || f.type.includes(t)} onClick={() => toggleIn('type', t, [...TYPES])}>{t.toUpperCase()} {countOf(tally.type.get(t) ?? 0)}</button>)}
          </div></FGroup>
          <FGroup title="Answer key" n={f.verified ? 1 : 0}><div className="cks">
            <label><input type="checkbox" checked={f.verified} onChange={() => set('verified', f.verified ? null : '1')} /> Verified only {full && <small>{tally.ver}</small>}</label>
          </div></FGroup>
          <div className="filters-done"><button className="btn primary lg" onClick={() => setShowFilters(false)}>Show {listN(list.length).toLocaleString()} question{listN(list.length) === 1 ? '' : 's'}</button></div>
        </div>
        <div className="card qlist">
          {err && <ErrorState title="Questions didn't load" message={err} home={false} />}
          {!qs && !err && <div className="pad" role="status" aria-busy="true" aria-label="Loading questions…">{Array.from({ length: 6 }, (_, i) => <div key={i} className="skel skel-row" />)}</div>}
          {qs && done && !list.length && <p className="muted pad">No questions match these filters{inScope.length ? '' : ' for your target exams'}.</p>}
          {shown.map((q) => {
            const st = latest.get(q.id)
            const unlocked = isUnlocked(q)
            const go = () => { if (!unlocked) return gate(unlockExamFor(q, exam ?? undefined) ?? ''); const phone = !f.q && matchMedia(LIST_QUERY).matches; pushed.current = phone; set('q', q.id, phone) }
            return (
              <button key={q.id} id={`qr-${q.id}`} className={`qrow ${open?.id === q.id ? 'cur' : ''}${unlocked ? '' : ' locked'}`} onClick={go}>
                {unlocked
                  ? <span className={`sdot ${st ? (st.ok ? 'ok' : 'bad') : 'new'}`} aria-label={st ? (st.ok ? 'correct' : 'wrong') : 'unsolved'}>{st ? (st.ok ? '✓' : '×') : ''}</span>
                  : <span className="sdot lock" aria-label="locked"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg></span>}
                <span>
                  <Md inline className="stem">{stemPreview(q.stem)}</Md>
                  <span className="qm"><span className={`pill ${q.type}`}>{q.type.toUpperCase()}</span>{kindOf(q) === 'pyq' && <span>{sourceTag(q)}</span>}{q.number ? <span>· Q.{q.number}</span> : null}{!unlocked ? <span className="qflag">· locked</span> : q.corrected ? <span className="qflag fixed">· answer corrected</span> : q.flag && !q.dropped ? <span className="qflag">· under review</span> : null}{bms.has(q.id) && <span>· bookmarked</span>}{noteOf.get(q.id)?.tags.map((t) => <span key={t}>· {t}</span>)}{noteOf.get(q.id)?.note.trim() && <span>· note</span>}</span>
                </span>
              </button>
            )
          })}
          {(list.length > shown.length || (!done && !needAll && !err)) && (
            <div className="qlist-more" ref={moreRef}>
              <div className="qlist-more-info">
                <span className="mono muted">{shown.length} of {listN(list.length).toLocaleString()}{!done && needAll ? '+' : ''}</span>
                <Bar v={(100 * shown.length) / Math.max(1, listN(list.length))} />
              </div>
              <button className="btn sm" onClick={() => { setVisible((v) => v + PAGE_SIZE); pull(PAGE_SIZE) }}>Load {PAGE_SIZE} more</button>
            </div>
          )}
          {!done && needAll && !list.length && !!qs && <p className="muted pad">Searching all questions… {qs.length.toLocaleString()} loaded so far.</p>}
        </div>
        <div className="pv" ref={pane}>
          {open && (
            <div className="grid" style={{ gap: 10 }}>
              {!focus && (
                <div className="pv-bar">
                  <button className="btn sm phone-only" onClick={() => (pushed.current ? nav(-1) : set('q', null))}>← Questions</button>
                  <TimerChip sw={sw} />
                  <button className="ibtn hide-phone" onClick={() => setFocus(true)} aria-label="Focus mode" title="Focus mode — question and list only (F)">{ICON.expand}</button>
                </div>
              )}
              {isUnlocked(open) ? (
                <Question key={open.id} q={open} mode="practice" label={open.number ? `Q.${open.number}` : `#${idx + 1}`}
                  crumbs={`${kindOf(open) === 'pyq' ? `${sourceTag(open)} · ` : ''}${chOf(open)?.subj?.name} › ${chOf(open)?.ch.name} › ${chOf(open)?.ch.subtopics[open.subtopic] ?? open.subtopic}`}
                  response={resp} onResponse={setResp} onCheck={check} nav={{ next: next ? goNext : undefined, prev: prev ? goPrev : undefined }}
                  bookmarked={bms.has(open.id)} note={noteOf.get(open.id)}
                  onNote={(n) => saveNote({ qid: open.id, subject: open.subject, chapter: open.chapter, note: n.note, tags: n.tags, at: Date.now() })}
                  onBookmark={() => toggleBookmark({ qid: open.id, file: open.file!, subject: open.subject, chapter: open.chapter, label: plain(open.stem), tag: kindOf(open) === 'pyq' ? sourceTag(open) : (chOf(open)?.ch.name ?? 'Bank'), at: Date.now() })}
                  onReport={(reason, text) => report({ qid: open.id, reason, text })}
                  solutionLocked={examsOf(open).some((e) => hasFullAccess(access, e)) ? undefined : (() => {
                    const ex = unlockExamFor(open, exam ?? undefined) ?? ''
                    return { exam: ex, examName: shortName(index.taxonomy, ex) }
                  })()} />
              ) : (
                <LockedTeaser exam={unlockExamFor(open, exam ?? undefined) ?? ''} examName={shortName(index.taxonomy, unlockExamFor(open, exam ?? undefined) ?? '')} />
              )}
              <div className="row between pv-next">
                <button className="btn phone-only" onClick={goPrev} disabled={!prev}>← Prev</button>
                <span className="fine">{idx >= 0 ? `${idx + 1} of ${listN(list.length)}` : ''}<span className="kbd-hint"> · press <kbd>?</kbd> for keyboard shortcuts</span></span>
                {next && <button className="btn" onClick={goNext}>Next question →</button>}
              </div>
            </div>
          )}
        </div>
      </div>
      {summary && <SessionSummary attempts={sessionAttempts} qs={qs ?? []} onClose={() => setSummary(false)} onOpen={(id) => set('q', id)} onRevisit={revisitAll} />}
    </div>
  )
}
