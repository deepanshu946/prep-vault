import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { useAccess, useActiveExam, useApp, useTargets } from '../state'
import { useUnlockGate } from '../components/gateContext'
import { Question } from '../components/Question'
import { Select } from '../components/Select'
import { Md } from '../components/Md'
import { hasPractice } from '../lib/exams'
import { LIST_QUERY } from '../lib/viewport'
import { Bar, ErrorState, LockedTeaser, SyllabusTree, examSections, shortName } from '../components/ui'
import { chapterOf, examsOf, kindOf, loadChapter, plain, sourceTag, stemPreview } from '../lib/content'
import { isCorrect } from '../lib/scoring'
import { acc, fmtDur, latestByQ, pct } from '../lib/stats'
import { revisionQueue } from '../lib/revision'
import { ATT_LABELS, SORT_LABELS, attemptInfo, matchesAtt, sortQuestions, yearOf, type AttFilter, type SortMode } from '../lib/practiceFilters'
import type { Note, QTag } from '../lib/types'
import { freeQuestionIds, hasFullAccess, isQuestionUnlocked, unlockExamFor } from '../lib/paywall'
import type { Attempt, Kind, Question as Q, Response } from '../lib/types'

/** /practice: pick one of your exams. Each exam has its own sections (see PracticeExam). */
export function PracticeIndex() {
  const { index, data } = useApp()
  const targets = useTargets()
  const active = useActiveExam() // with an exam picked, /practice opens it straight away; the tabs there switch between your exams
  if (!index || !data) return null
  if (active) return <Navigate to={`/practice/${active}`} replace />
  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="page-head"><span className="eyebrow">Practice</span><h1>Choose an exam</h1>
        <p>For each exam, practise previous year papers or the question bank, both organised by that exam's syllabus. Change your exams on <Link to="/">Home</Link>, or <Link to="/exams">browse all exams</Link>.</p></div>
      <PracticeSearch />
      <div className="grid g-2">
        {targets.map((e) => {
          const n = Object.values(index.counts[e] ?? {}).reduce((t, c) => t + c.n, 0)
          const solved = latestByQ(data.attempts.filter((a) => a.exams.includes(e))).size
          const secs = examSections(index.taxonomy, e)
          return (
            <Link key={e} to={`/practice/${e}`} className="card pad card-link exam-card">
              <span className="eyebrow">{shortName(index.taxonomy, e)}</span>
              <h3>{index.taxonomy.exams[e]}</h3>
              <p className="secs">{secs.map((s) => s.name).join(' · ')}</p>
              <div className="foot"><span>{solved} / {n} solved</span><Bar v={n ? (100 * solved) / n : 0} /></div>
              <span className="go">Practise {shortName(index.taxonomy, e)} →</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

const KINDS: Record<Kind, { name: string; short: string; blurb: string; go: string }> = {
  pyq: { name: 'Previous year papers', short: 'PYQ', go: 'Practise PYQs',
    blurb: 'Real questions from past official papers, grouped by the exam syllabus. Attempt a whole paper as a timed mock from Mocks.' },
  bank: { name: 'Question bank', short: 'Question bank', go: 'Practise the question bank',
    blurb: 'Extra practice questions from mock tests and question sets. None are from past papers.' },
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

function ExamHead({ exam, kind }: { exam: string; kind?: Kind }) {
  const { index } = useApp()
  const targets = useTargets()
  if (!index) return null
  const tabs = targets.includes(exam) ? targets : [...targets, exam]
  return (
    <>
      {kind && <div className="crumbs" style={{ padding: 0, fontSize: 13 }}><Link to="/practice">Practice</Link> › <Link to={`/practice/${exam}`}>{shortName(index.taxonomy, exam)}</Link> › <b>{KINDS[kind].name}</b></div>}
      <div className="page-head"><span className="eyebrow">{kind ? KINDS[kind].short : 'Practice'}</span><h1>{index.taxonomy.exams[exam]}</h1></div>
      <PracticeSearch exam={exam} kind={kind} />
      {tabs.length > 1 && (
        <nav className="tabs" aria-label="Your exams">
          {tabs.map((e) => <Link key={e} className={e === exam ? 'on' : ''} aria-current={e === exam ? 'page' : undefined} to={kind ? `/practice/${e}/${kind}` : `/practice/${e}`}>{shortName(index.taxonomy, e)}</Link>)}
          <Link to="/exams">+ More exams</Link>
        </nav>
      )}
    </>
  )
}

/** /practice/:exam: choose previous-year papers or the question bank for this exam. */
export function PracticeExam() {
  const { exam = '' } = useParams()
  const { index, data } = useApp()
  const loc = useLocation()
  const [justUnlocked, setJustUnlocked] = useState<string | null>((loc.state as { justUnlocked?: string } | null)?.justUnlocked ?? null)
  if (!index || !data) return null
  if (!index.taxonomy.exams[exam]) return <Navigate to="/practice" replace />
  return (
    <div className="grid" style={{ gap: 16 }}>
      {justUnlocked && (
        <div className="paysuccess">
          <span>✓ Payment successful — {justUnlocked} is fully unlocked. Every past paper and the complete chapter bank are now open.</span>
          <button onClick={() => setJustUnlocked(null)} aria-label="Dismiss">×</button>
        </div>
      )}
      <ExamHead exam={exam} />
      <div className="grid g-2">
        {(Object.keys(KINDS) as Kind[]).map((k) => {
          const n = Object.values(index.counts_by?.[k]?.[exam] ?? {}).reduce((t, c) => t + c.n, 0)
          const solved = latestByQ(data.attempts.filter((a) => a.exams.includes(exam) && inKind(a, k))).size
          return (
            <Link key={k} to={`/practice/${exam}/${k}`} className="card pad card-link exam-card">
              <span className="eyebrow">{KINDS[k].short}</span>
              <h3>{KINDS[k].name}</h3>
              <p className="secs">{KINDS[k].blurb}</p>
              <div className="foot"><span>{n ? `${solved} / ${n} solved` : 'No questions yet'}</span><Bar v={n ? (100 * solved) / n : 0} /></div>
              <span className="go">{KINDS[k].go} →</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

/** /practice/:exam/pyq and /practice/:exam/bank: that exam's syllabus sections > chapters > subtopics for one kind of question. */
export function PracticeKind({ kind }: { kind: Kind }) {
  const { exam = '' } = useParams()
  const { index } = useApp()
  if (!index) return null
  if (!index.taxonomy.exams[exam]) return <Navigate to="/practice" replace />
  return (
    <div className="grid" style={{ gap: 16 }}>
      <ExamHead exam={exam} kind={kind} />
      <div className="card pad">
        <div className="sec-title"><span>Syllabus</span><span className="row" style={{ gap: 14, fontSize: 12, color: 'var(--muted)', fontWeight: 400 }}><span>solved / total</span><span>accuracy</span></span></div>
        <SyllabusTree exam={exam} kind={kind} />
      </div>
    </div>
  )
}

/** Rows rendered per page in the question list; each row parses markdown+KaTeX, so long lists (chapters/sections can
 * run into the thousands) render this many at a time instead of freezing the tab on navigation. "Load more" grows it. */
const PAGE_SIZE = 100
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

  useEffect(() => {
    if (!index) return
    setQs(null)
    // chapters with no questions yet have no file
    const withQs = chs.filter((c) => Object.values(index.counts).some((n) => n[`${c.subject}/${c.ch.id}`]))
    Promise.all(withQs.map((c) => loadChapter(c.subject, c.ch.id))).then((all) => setQs(all.flat()), (e) => setErr(e.message))
  }, [index, scopeKey])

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
  const isUnlocked = (q: Q) => isQuestionUnlocked(q, access, freeIdsByExam)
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
  const open = inScope.find((q) => q.id === f.q) ?? qs?.find((q) => q.id === f.q) ?? list.find(isUnlocked) ?? list[0]
  // Workspace layout (desktop): the page itself does not scroll. The practice area is sized to exactly the space under the
  // header and toolbar, and the filters, question list and question pane each scroll inside their own box, so the end of
  // every column is always on screen and scrolling one never moves another. Phones and tablets keep the normal page flow.
  useLayoutEffect(() => {
    const el = pageEl
    if (!el) return
    const mq = matchMedia('(min-width:1101px)')
    const root = document.documentElement
    const fit = () => {
      if (!mq.matches || focus) { el.style.height = ''; root.classList.remove('ws-lock'); return }
      root.classList.add('ws-lock')
      window.scrollTo(0, 0)
      el.style.height = `${Math.max(440, window.innerHeight - el.getBoundingClientRect().top - 14)}px`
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
      if (e.key === 'Escape') setFocus(false)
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
      else if (window.innerWidth < 1100) pane.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
  const solved = inScope.filter((q) => latest.has(q.id))
  const a = acc(solved.map((q) => latest.get(q.id)!))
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
  const PRESETS: [string, string, number][] = [
    ['all', 'All', inScope.length], ['unsolved', 'Unsolved', tally.unsolved], ['wrong', 'My mistakes', tally.wrong],
    ['due', 'Due', tally.due], ['bookmarked', 'Bookmarked', tally.bm],
  ]
  const yearOpts = useMemo(() => {
    const m = new Map<string, number>()
    for (const q of inScope) m.set(yKey(q), (m.get(yKey(q)) ?? 0) + 1)
    return [...m].sort((x, y) => (x[0] === 'bank' ? 1 : y[0] === 'bank' ? -1 : Number(y[0]) - Number(x[0])))
  }, [inScope])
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
          <span className="mono muted fb-count">{idx >= 0 ? `${idx + 1} of ${list.length}` : ''} · {solved.length}/{inScope.length} solved</span>
          <span className="fb-act">
            {open && <TimerChip sw={sw} />}
            {next && <button className="btn sm" onClick={goNext}>Next →</button>}
            <button className="ibtn" onClick={() => setFocus(false)} aria-label="Leave focus mode" title="Leave focus mode (Esc)">{ICON.shrink}</button>
          </span>
        </div>
      )}
      <div className="ph-head">
        <div className="crumbs" style={{ padding: 0, fontSize: 13 }}>{exam ? <><Link to={`/practice/${exam}`}>{shortName(index.taxonomy, exam)}</Link>{kind && <> › <Link to={`/practice/${exam}/${kind}`}>{KINDS[kind].short}</Link></>}</> : <Link to="/practice">{chs[0].subj?.name}</Link>} › <b>{title}</b></div>
        <div className="row between" style={{ marginTop: 4 }}>
          <h1 className="h-page">{title}{multi && <span className="h-sub">{chs.length} chapters</span>}</h1>
          <span className="mono muted" style={{ fontSize: 13 }}>{solved.length} / {inScope.length} solved · {pct(a)}</span>
        </div>
      </div>
      <div className="ptool card">
        <div className="ptool-row">
          <label className="psearch">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <input type="search" value={f.find} onChange={(e) => set('find', e.target.value || null)} placeholder="Search in questions…" aria-label="Search in questions" />
          </label>
          <div className="presets" role="group" aria-label="Quick filters">
            {PRESETS.map(([k, label, n]) => <button key={k} className={`chip ${f.status === k ? 'on' : ''}`} aria-pressed={f.status === k} onClick={() => set('status', k === 'all' ? null : k)}>{label}<small className="mono">{n}</small></button>)}
          </div>
          <div className="ptool-right">
            <Select label="Sort questions" prefix="Sort" value={f.sort} onChange={(v) => set('sort', v === 'default' ? null : v)} options={(Object.keys(SORT_LABELS) as SortMode[]).map((m) => ({ value: m, label: SORT_LABELS[m] }))} />
            {f.sort === 'shuffle' && <button className="btn ghost sm" onClick={() => set('seed', Math.random().toString(36).slice(2, 7))}>Reshuffle</button>}
            <button className="btn sm only-mobile" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}>Filters{activeChips.length ? ` · ${activeChips.length}` : ''}</button>
            <button className="btn sm" onClick={() => setSummary(true)} disabled={!sessionAttempts.length} title={sessionAttempts.length ? 'Recap of what you practised this visit' : 'Answer a question first'}>Session recap{sessionAttempts.length ? ` · ${sessionAttempts.length}` : ''}</button>
          </div>
        </div>
        {activeChips.length > 0 && (
          <div className="pactive">
            <span className="pcount">Showing <b>{list.length.toLocaleString()}</b> of {inScope.length.toLocaleString()}</span>
            {activeChips.map((c) => <button key={c.key} className="achip" onClick={c.remove} aria-label={`Remove filter ${c.label}`}>{c.label}<span aria-hidden="true">×</span></button>)}
            <button className="linkbtn" style={{ margin: 0 }} onClick={clearAll}>Clear all</button>
          </div>
        )}
      </div>
      <div className="practice">
        {showFilters && <div className="sheet-back filters-back" onClick={() => setShowFilters(false)} />}
        <div className={`filters card ${showFilters ? 'show' : ''}`}>
          {multi && <FGroup title="Chapter" n={f.ch.length}><div className="cks">
            <label><input type="checkbox" checked={!f.ch.length} onChange={() => { const n = new URLSearchParams(sp); n.delete('ch'); n.delete('sub'); setSp(n, { replace: true }) }} /> All <small>{inScope.length}</small></label>
            {chs.map((c) => {
              const k = `${c.subject}/${c.ch.id}`, n = tally.ch.get(k) ?? 0
              return <label key={k} className={n ? '' : 'none'}><input type="checkbox" checked={f.ch.includes(k)} disabled={!n} onChange={() => toggleIn('ch', k)} /> {c.ch.name} <small>{n}</small></label>
            })}
          </div></FGroup>}
          <FGroup title="Subtopic" n={f.sub.length}><div className="cks">
            <label><input type="checkbox" checked={!f.sub.length} onChange={() => set('sub', null)} /> All <small>{inScope.filter((q) => !f.ch.length || f.ch.includes(chKey(q))).length}</small></label>
            {inCh.map((c) => {
              const rows = Object.entries(c.ch.subtopics).map(([id, name]) => {
                const k = multi ? `${c.ch.id}.${id}` : id, n = tally.sub.get(`${c.subject}/${c.ch.id}|${id}`) ?? 0
                return n ? <label key={k}><input type="checkbox" checked={f.sub.includes(k)} onChange={() => toggleIn('sub', k)} /> {name} <small>{n}</small></label> : null
              }).filter(Boolean)
              return rows.length ? <div key={c.ch.id} className="cks">{inCh.length > 1 && <span className="subgrp">{c.ch.name}</span>}{rows}</div> : null
            })}
          </div></FGroup>
          {yearOpts.length > 1 && <FGroup title="Year / paper" n={f.yr.length}><div className="chipgrid">
            {yearOpts.map(([y, n]) => <button key={y} className={`chip ${f.yr.includes(y) ? 'on' : ''}`} aria-pressed={f.yr.includes(y)} onClick={() => toggleIn('yr', y)}>{y === 'bank' ? 'Question bank' : y}<small className="mono">{n}</small></button>)}
          </div></FGroup>}
          <FGroup title="My attempts" n={f.att.length}><div className="chipgrid">
            {(Object.keys(ATT_LABELS) as AttFilter[]).map((a) => <button key={a} className={`chip ${f.att.includes(a) ? 'on' : ''}`} aria-pressed={f.att.includes(a)} onClick={() => toggleIn('att', a)}>{ATT_LABELS[a]}<small className="mono">{tally.att.get(a) ?? 0}</small></button>)}
          </div></FGroup>
          <FGroup title="My tags" n={f.tag.length}><div className="chipgrid">
            {TAG_FILTERS.map(([t, label]) => <button key={t} className={`chip ${f.tag.includes(t) ? 'on' : ''}`} aria-pressed={f.tag.includes(t)} onClick={() => toggleIn('tag', t)}>{label}<small className="mono">{tally.tag.get(t) ?? 0}</small></button>)}
          </div></FGroup>
          <FGroup title="Type" n={f.type.length}><div className="chipgrid">
            {TYPES.map((t) => <button key={t} className={`chip ${!f.type.length || f.type.includes(t) ? 'on' : ''}`} aria-pressed={!f.type.length || f.type.includes(t)} onClick={() => toggleIn('type', t, [...TYPES])}>{t.toUpperCase()} <small className="mono">{tally.type.get(t) ?? 0}</small></button>)}
          </div></FGroup>
          <FGroup title="Answer key" n={f.verified ? 1 : 0}><div className="cks">
            <label><input type="checkbox" checked={f.verified} onChange={() => set('verified', f.verified ? null : '1')} /> Verified only <small>{tally.ver}</small></label>
          </div></FGroup>
          <div className="filters-done"><button className="btn primary lg" onClick={() => setShowFilters(false)}>Show {list.length.toLocaleString()} question{list.length === 1 ? '' : 's'}</button></div>
        </div>
        <div className="card qlist">
          {err && <ErrorState title="Questions didn't load" message={err} home={false} />}
          {!qs && !err && <div className="pad" role="status" aria-busy="true" aria-label="Loading questions…">{Array.from({ length: 6 }, (_, i) => <div key={i} className="skel skel-row" />)}</div>}
          {qs && !list.length && <p className="muted pad">No questions match these filters{inScope.length ? '' : ' for your target exams'}.</p>}
          {shown.map((q) => {
            const st = latest.get(q.id)
            const unlocked = isUnlocked(q)
            const go = () => { if (!unlocked) return gate(unlockExamFor(q, exam ?? undefined) ?? ''); const phone = !f.q && matchMedia(LIST_QUERY).matches; pushed.current = phone; set('q', q.id, phone) }
            return (
              <button key={q.id} id={`qr-${q.id}`} className={`qrow ${open?.id === q.id ? 'cur' : ''}${unlocked ? '' : ' locked'}`} onClick={go}>
                {unlocked
                  ? <span className={`sdot ${st ? (st.ok ? 'ok' : 'bad') : 'new'}`} aria-label={st ? (st.ok ? 'correct' : 'wrong') : 'unsolved'}>{st ? (st.ok ? '✓' : '✗') : ''}</span>
                  : <span className="sdot lock" aria-label="locked">🔒</span>}
                <span>
                  <Md inline className="stem">{stemPreview(q.stem)}</Md>
                  <span className="qm"><span className={`pill ${q.type}`}>{q.type.toUpperCase()}</span>{kindOf(q) === 'pyq' && <span>{sourceTag(q)}</span>}{q.number ? <span>· Q.{q.number}</span> : null}{!unlocked ? <span className="qflag">· locked</span> : q.corrected ? <span className="qflag fixed">· answer corrected</span> : q.flag && !q.dropped ? <span className="qflag">· under review</span> : null}{bms.has(q.id) && <span>· bookmarked</span>}{noteOf.get(q.id)?.tags.map((t) => <span key={t}>· {t}</span>)}{noteOf.get(q.id)?.note.trim() && <span>· note</span>}</span>
                </span>
              </button>
            )
          })}
          {list.length > shown.length && (
            <div className="qlist-more">
              <div className="qlist-more-info">
                <span className="mono muted">{shown.length} of {list.length}</span>
                <Bar v={(100 * shown.length) / list.length} />
              </div>
              <button className="btn sm" onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load 100 more</button>
            </div>
          )}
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
                <span className="fine">{idx >= 0 ? `${idx + 1} of ${list.length}` : ''}<span className="kbd-hint"> · press <kbd>?</kbd> for keyboard shortcuts</span></span>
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
