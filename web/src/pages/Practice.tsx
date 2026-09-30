import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { useAccess, useActiveExam, useApp, useTargets } from '../state'
import { useUnlockGate } from '../components/gateContext'
import { Question } from '../components/Question'
import { Md } from '../components/Md'
import { Bar, ErrorState, LockedTeaser, SyllabusTree, examSections, shortName } from '../components/ui'
import { chapterOf, examsOf, kindOf, loadChapter, plain, sourceTag, stemPreview } from '../lib/content'
import { isCorrect } from '../lib/scoring'
import { acc, latestByQ, pct } from '../lib/stats'
import { revisionQueue } from '../lib/revision'
import { freeQuestionIds, hasFullAccess, isQuestionUnlocked, unlockExamFor } from '../lib/paywall'
import type { Kind, Question as Q, Response } from '../lib/types'

/** /practice: pick one of your exams. Each exam has its own sections (see PracticeExam). */
export function PracticeIndex() {
  const { index, data } = useApp()
  const targets = useTargets()
  const active = useActiveExam() // with an exam picked, /practice opens it straight away; the tabs there switch between your exams
  if (!index || !data) return null
  if (active) return <Navigate to={`/practice/${active}`} replace />
  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="page-head"><span className="eyebrow">Practice</span><h2>Choose an exam</h2>
        <p>For each exam, practise previous year papers or the question bank, both organised by that exam's syllabus. Change your exams on <Link to="/">Home</Link>.</p></div>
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

function ExamHead({ exam, kind }: { exam: string; kind?: Kind }) {
  const { index } = useApp()
  const targets = useTargets()
  if (!index) return null
  const tabs = targets.includes(exam) ? targets : [...targets, exam]
  const syl = index.taxonomy.exam_syllabus?.[exam]
  return (
    <>
      {kind && <div className="crumbs" style={{ padding: 0, fontSize: 13 }}><Link to="/practice">Practice</Link> › <Link to={`/practice/${exam}`}>{shortName(index.taxonomy, exam)}</Link> › <b>{KINDS[kind].name}</b></div>}
      <div className="page-head"><span className="eyebrow">{kind ? KINDS[kind].short : 'Practice'}</span><h2>{index.taxonomy.exams[exam]}</h2>
        {syl?.source && <p>{kind ? `${KINDS[kind].name} follow` : 'Sections follow'} the {syl.source}.</p>}</div>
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
const STATUS = ['all', 'unsolved', 'wrong', 'bookmarked', 'due'] as const
const TYPES = ['mcq', 'msq', 'nat'] as const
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
  const elapsed = useRef(0)   // ms banked while paused; refs update synchronously, state does not
  const from = useRef(Date.now())

  useEffect(() => { elapsed.current = 0; from.current = Date.now(); setMs(0); setRunning(true) }, [qid])
  useEffect(() => {
    if (!running) return
    from.current = Date.now() - elapsed.current
    const t = setInterval(() => setMs(Date.now() - from.current), 500)
    return () => clearInterval(t)
  }, [running, qid])

  return {
    ms, running, hidden,
    /** exact elapsed time right now, without waiting for the next tick */
    read: () => (running ? Date.now() - from.current : elapsed.current),
    toggleRun() {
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
    <span className={`tchip${sw.running ? '' : ' paused'}`} title={sw.hidden ? 'Timer is running, but hidden' : 'Time on this question'}>
      <span className="tval">{sw.hidden ? '\u2022\u2022:\u2022\u2022' : mmss(sw.ms)}</span>
      <button className="ibtn sm" onClick={sw.toggleRun} aria-label={sw.running ? 'Pause timer' : 'Start timer'}>{sw.running ? ICON.pause : ICON.play}</button>
      <button className="ibtn sm" onClick={sw.toggleHidden} aria-label={sw.hidden ? 'Show timer' : 'Hide timer'} aria-pressed={sw.hidden}>{sw.hidden ? ICON.eyeOff : ICON.eye}</button>
    </span>
  )
}

export function Practice({ kind: kindProp }: { kind?: Kind }) {
  const { subject = '', chapter = '', exam: sectionExam = '', section = '' } = useParams()
  const [sp, setSp] = useSearchParams()
  const { index, data, addAttempts, toggleBookmark, report } = useApp()
  const targets = useTargets()
  const [qs, setQs] = useState<Q[] | null>(null)
  const [err, setErr] = useState('')
  const [resp, setResp] = useState<Response>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [focus, setFocus] = useState(false)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const pane = useRef<HTMLDivElement>(null)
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
  const bms = new Set(data?.bookmarks.map((b) => b.qid))
  // questions due for revision right now (see lib/revision.ts): the "Due" filter and the Revise cards on Home and the Dashboard open this
  const dueIds = useMemo(() => new Set(revisionQueue(data?.attempts ?? [], data?.bookmarks ?? []).filter((d) => d.dueAt <= Date.now()).map((d) => d.qid)), [data?.attempts, data?.bookmarks])
  const f = { ch: csv(sp.get('ch')), sub: csv(sp.get('sub')), status: sp.get('status') ?? 'all', type: csv(sp.get('type')), verified: sp.get('verified') === '1', q: sp.get('q') }
  const chKey = (q: Q) => `${q.subject}/${q.chapter}`
  // subtopic ids repeat across chapters, so in a section they are qualified by chapter
  const subKey = (q: Q) => (multi ? `${q.chapter}.${q.subtopic}` : q.subtopic)
  const set = (k: string, v: string | string[] | null) => {
    const n = new URLSearchParams(sp), s = Array.isArray(v) ? v.join(',') : v
    if (s) n.set(k, s); else n.delete(k)
    setSp(n, { replace: true })
  }
  // empty list = everything selected
  const toggleIn = (k: 'ch' | 'sub' | 'type', v: string, all: string[] = []) => {
    const cur = f[k].length ? f[k] : all
    const nxt = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]
    set(k, all.length && nxt.length === all.length ? null : nxt)
  }

  const list = inScope.filter((q) => {
    const st = latest.get(q.id)
    return (!f.ch.length || f.ch.includes(chKey(q))) && (!f.sub.length || f.sub.includes(subKey(q))) && (!f.type.length || f.type.includes(q.type)) && (!f.verified || !!q.verified) &&
      (f.status === 'all' || (f.status === 'unsolved' && !st) || (f.status === 'wrong' && st && !st.ok) || (f.status === 'bookmarked' && bms.has(q.id)) || (f.status === 'due' && dueIds.has(q.id)))
  })
  // reset how many rows are rendered whenever the scope or filters change, so a new list always starts on page one
  const filterKey = `${scopeKey}|${exam ?? ''}|${kind ?? ''}|${f.ch.join()}|${f.sub.join()}|${f.status}|${f.type.join()}|${f.verified}`
  useEffect(() => { setVisible(PAGE_SIZE) }, [filterKey])
  const shown = list.slice(0, visible)
  const open = inScope.find((q) => q.id === f.q) ?? qs?.find((q) => q.id === f.q) ?? list.find(isUnlocked) ?? list[0]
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

  useEffect(() => {
    setResp(null)
    if (f.q && window.innerWidth < 1100) pane.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [open?.id])

  if (!index || !data) return null
  if (!chs.length) return <Navigate to={exam ? `/practice/${exam}${kind ? `/${kind}` : ''}` : '/practice'} replace />
  const title = sec?.name ?? chs[0].ch.name
  const inCh = f.ch.length ? chs.filter((c) => f.ch.includes(`${c.subject}/${c.ch.id}`)) : chs
  const solved = inScope.filter((q) => latest.has(q.id))
  const a = acc(solved.map((q) => latest.get(q.id)!))
  const count = (pred: (q: Q) => boolean) => inScope.filter(pred).length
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
  }

  return (
    <div className={`practice-page${focus ? ' focus' : ''}`}>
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
          <h2 className="h-page">{title}{multi && <span className="h-sub">{chs.length} chapters</span>}</h2>
          <span className="mono muted" style={{ fontSize: 13 }}>{solved.length} / {inScope.length} solved · {pct(a)}</span>
        </div>
      </div>
      <div className="mobile-filter row" style={{ overflowX: 'auto', flexWrap: 'nowrap' }}>
        <button className={`chip ${showFilters ? 'on' : ''}`} onClick={() => setShowFilters(!showFilters)}>Filters ▾</button>
        {STATUS.map((s) => <button key={s} className={`chip ${f.status === s ? 'on' : ''}`} onClick={() => set('status', s === 'all' ? null : s)}>{s[0].toUpperCase() + s.slice(1)}</button>)}
      </div>
      <div className="practice">
        <div className={`filters card pad ${showFilters ? 'show' : ''}`}>
          {multi && <div><h5>Chapter</h5><div className="cks">
            <label><input type="checkbox" checked={!f.ch.length} onChange={() => { const n = new URLSearchParams(sp); n.delete('ch'); n.delete('sub'); setSp(n, { replace: true }) }} /> All <small>{inScope.length}</small></label>
            {chs.map((c) => {
              const k = `${c.subject}/${c.ch.id}`, n = count((q) => chKey(q) === k)
              return <label key={k} className={n ? '' : 'none'}><input type="checkbox" checked={f.ch.includes(k)} disabled={!n} onChange={() => toggleIn('ch', k)} /> {c.ch.name} <small>{n}</small></label>
            })}
          </div></div>}
          <div><h5>Subtopic</h5><div className="cks">
            <label><input type="checkbox" checked={!f.sub.length} onChange={() => set('sub', null)} /> All <small>{inScope.filter((q) => !f.ch.length || f.ch.includes(chKey(q))).length}</small></label>
            {inCh.map((c) => {
              const rows = Object.entries(c.ch.subtopics).map(([id, name]) => {
                const k = multi ? `${c.ch.id}.${id}` : id, n = count((q) => chKey(q) === `${c.subject}/${c.ch.id}` && q.subtopic === id)
                return n ? <label key={k}><input type="checkbox" checked={f.sub.includes(k)} onChange={() => toggleIn('sub', k)} /> {name} <small>{n}</small></label> : null
              }).filter(Boolean)
              return rows.length ? <div key={c.ch.id} className="cks">{inCh.length > 1 && <span className="subgrp">{c.ch.name}</span>}{rows}</div> : null
            })}
          </div></div>
          <div><h5>Status</h5><div className="row" style={{ gap: 6 }}>
            {STATUS.map((s) => <button key={s} className={`chip ${f.status === s ? 'on' : ''}`} onClick={() => set('status', s === 'all' ? null : s)}>{s[0].toUpperCase() + s.slice(1)}</button>)}
          </div></div>
          <div><h5>Type</h5><div className="row" style={{ gap: 6 }}>
            {TYPES.map((t) => <button key={t} className={`chip ${!f.type.length || f.type.includes(t) ? 'on' : ''}`} aria-pressed={!f.type.length || f.type.includes(t)} onClick={() => toggleIn('type', t, [...TYPES])}>{t.toUpperCase()} <small className="mono">{count((q) => q.type === t)}</small></button>)}
          </div></div>
          <div><h5>Answer key</h5><div className="cks">
            <label><input type="checkbox" checked={f.verified} onChange={() => set('verified', f.verified ? null : '1')} /> Verified only <small>{count((q) => !!q.verified)}</small></label>
          </div></div>
        </div>
        <div className="card qlist">
          {err && <ErrorState title="Questions didn't load" message={err} home={false} />}
          {!qs && !err && <div className="pad" role="status" aria-busy="true" aria-label="Loading questions…">{Array.from({ length: 6 }, (_, i) => <div key={i} className="skel skel-row" />)}</div>}
          {qs && !list.length && <p className="muted pad">No questions match these filters{inScope.length ? '' : ' for your target exams'}.</p>}
          {shown.map((q) => {
            const st = latest.get(q.id)
            const unlocked = isUnlocked(q)
            const go = () => unlocked ? set('q', q.id) : gate(unlockExamFor(q, exam ?? undefined) ?? '')
            return (
              <button key={q.id} className={`qrow ${open?.id === q.id ? 'cur' : ''}${unlocked ? '' : ' locked'}`} onClick={go}>
                {unlocked
                  ? <span className={`sdot ${st ? (st.ok ? 'ok' : 'bad') : 'new'}`} aria-label={st ? (st.ok ? 'correct' : 'wrong') : 'unsolved'}>{st ? (st.ok ? '✓' : '✗') : ''}</span>
                  : <span className="sdot lock" aria-label="locked">🔒</span>}
                <span>
                  <Md inline className="stem">{stemPreview(q.stem)}</Md>
                  <span className="qm"><span className={`pill ${q.type}`}>{q.type.toUpperCase()}</span>{kindOf(q) === 'pyq' && <span>{sourceTag(q)}</span>}{q.number ? <span>· Q.{q.number}</span> : null}{!unlocked ? <span className="qflag">· locked</span> : q.corrected ? <span className="qflag fixed">· answer corrected</span> : q.flag && !q.dropped ? <span className="qflag">· under review</span> : null}{bms.has(q.id) && <span>· bookmarked</span>}</span>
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
                  <TimerChip sw={sw} />
                  <button className="ibtn" onClick={() => setFocus(true)} aria-label="Focus mode" title="Focus mode — question and list only (F)">{ICON.expand}</button>
                </div>
              )}
              {isUnlocked(open) ? (
                <Question key={open.id} q={open} mode="practice" label={open.number ? `Q.${open.number}` : `#${idx + 1}`}
                  crumbs={`${kindOf(open) === 'pyq' ? `${sourceTag(open)} · ` : ''}${chOf(open)?.subj?.name} › ${chOf(open)?.ch.name} › ${chOf(open)?.ch.subtopics[open.subtopic] ?? open.subtopic}`}
                  response={resp} onResponse={setResp} onCheck={check} nav={{ next: next ? goNext : undefined, prev: prev ? goPrev : undefined }}
                  bookmarked={bms.has(open.id)}
                  onBookmark={() => toggleBookmark({ qid: open.id, file: open.file!, subject: open.subject, chapter: open.chapter, label: plain(open.stem), tag: kindOf(open) === 'pyq' ? sourceTag(open) : (chOf(open)?.ch.name ?? 'Bank'), at: Date.now() })}
                  onReport={(reason, text) => report({ qid: open.id, reason, text })}
                  solutionLocked={examsOf(open).some((e) => hasFullAccess(access, e)) ? undefined : (() => {
                    const ex = unlockExamFor(open, exam ?? undefined) ?? ''
                    return { exam: ex, examName: shortName(index.taxonomy, ex) }
                  })()} />
              ) : (
                <LockedTeaser exam={unlockExamFor(open, exam ?? undefined) ?? ''} examName={shortName(index.taxonomy, unlockExamFor(open, exam ?? undefined) ?? '')} />
              )}
              <div className="row between">
                <span className="fine">{idx >= 0 ? `${idx + 1} of ${list.length}` : ''}<span className="kbd-hint"> · press <kbd>?</kbd> for keyboard shortcuts</span></span>
                {next && <button className="btn" onClick={goNext}>Next question →</button>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
