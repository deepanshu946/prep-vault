import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router'
import { useApp, useTargets } from '../state'
import { Question } from '../components/Question'
import { Md } from '../components/Md'
import { Bar, SyllabusTree, examSections, shortName } from '../components/ui'
import { chapterOf, examsOf, kindOf, loadChapter, plain, sourceTag, stemPreview } from '../lib/content'
import { isCorrect } from '../lib/scoring'
import { acc, latestByQ, pct } from '../lib/stats'
import type { Kind, Question as Q, Response } from '../lib/types'

/** /practice: pick one of your exams. Each exam has its own sections (see PracticeExam). */
export function PracticeIndex() {
  const { index, data } = useApp()
  const targets = useTargets()
  if (!index || !data) return null
  if (targets.length === 1) return <Navigate to={`/practice/${targets[0]}`} replace />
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
    blurb: 'Extra practice questions from mock tests and question sets. None are from past papers, and each links to where it came from.' },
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
        </nav>
      )}
    </>
  )
}

/** /practice/:exam: choose previous-year papers or the question bank for this exam. */
export function PracticeExam() {
  const { exam = '' } = useParams()
  const { index, data } = useApp()
  if (!index || !data) return null
  if (!index.taxonomy.exams[exam]) return <Navigate to="/practice" replace />
  return (
    <div className="grid" style={{ gap: 16 }}>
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

const STATUS = ['all', 'unsolved', 'wrong', 'bookmarked'] as const
const TYPES = ['mcq', 'msq', 'nat'] as const
const csv = (s: string | null) => (s ? s.split(',').filter(Boolean) : [])

/** Practice list for one chapter (/practice/:subject/:chapter) or a whole exam section (/practice/:exam/s/:section). */
export function Practice({ kind: kindProp }: { kind?: Kind }) {
  const { subject = '', chapter = '', exam: sectionExam = '', section = '' } = useParams()
  const [sp, setSp] = useSearchParams()
  const { index, data, addAttempts, toggleBookmark, report } = useApp()
  const targets = useTargets()
  const [qs, setQs] = useState<Q[] | null>(null)
  const [err, setErr] = useState('')
  const [resp, setResp] = useState<Response>(null)
  const [showFilters, setShowFilters] = useState(false)
  const opened = useRef(Date.now())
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
  const bms = new Set(data?.bookmarks.map((b) => b.qid))
  const f = { ch: csv(sp.get('ch')), sub: csv(sp.get('sub')), status: sp.get('status') ?? 'all', type: csv(sp.get('type')), src: csv(sp.get('src')), verified: sp.get('verified') === '1', q: sp.get('q') }
  const chKey = (q: Q) => `${q.subject}/${q.chapter}`
  // subtopic ids repeat across chapters, so in a section they are qualified by chapter
  const subKey = (q: Q) => (multi ? `${q.chapter}.${q.subtopic}` : q.subtopic)
  const set = (k: string, v: string | string[] | null) => {
    const n = new URLSearchParams(sp), s = Array.isArray(v) ? v.join(',') : v
    if (s) n.set(k, s); else n.delete(k)
    setSp(n, { replace: true })
  }
  // empty list = everything selected
  const toggleIn = (k: 'ch' | 'sub' | 'type' | 'src', v: string, all: string[] = []) => {
    const cur = f[k].length ? f[k] : all
    const nxt = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]
    set(k, all.length && nxt.length === all.length ? null : nxt)
  }
  const groupOf = (q: Q) => q.file!.startsWith('pyq/') ? 'pyq' : q.file!.split('/')[1]

  const list = inScope.filter((q) => {
    const st = latest.get(q.id)
    return (!f.ch.length || f.ch.includes(chKey(q))) && (!f.sub.length || f.sub.includes(subKey(q))) && (!f.type.length || f.type.includes(q.type)) && (!f.src.length || f.src.includes(groupOf(q))) && (!f.verified || !!q.verified) &&
      (f.status === 'all' || (f.status === 'unsolved' && !st) || (f.status === 'wrong' && st && !st.ok) || (f.status === 'bookmarked' && bms.has(q.id)))
  })
  const open = inScope.find((q) => q.id === f.q) ?? qs?.find((q) => q.id === f.q) ?? list[0]
  useEffect(() => {
    setResp(null); opened.current = Date.now()
    if (f.q && window.innerWidth < 1100) pane.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [open?.id])

  if (!index || !data) return null
  if (!chs.length) return <Navigate to={exam ? `/practice/${exam}${kind ? `/${kind}` : ''}` : '/practice'} replace />
  const title = sec?.name ?? chs[0].ch.name
  const inCh = f.ch.length ? chs.filter((c) => f.ch.includes(`${c.subject}/${c.ch.id}`)) : chs
  const solved = inScope.filter((q) => latest.has(q.id))
  const a = acc(solved.map((q) => latest.get(q.id)!))
  const count = (pred: (q: Q) => boolean) => inScope.filter(pred).length
  const groups = [...new Set(inScope.map(groupOf))]
  const groupName = (g: string) => g === 'pyq' ? 'Official papers (PYQ)' : index.bank.find((b) => b.group === g)?.name?.split(/[(,·]/)[0].trim() ?? g
  const idx = open ? list.findIndex((q) => q.id === open.id) : -1
  const next = list[idx + 1]

  const check = () => {
    if (!open) return
    if (!f.q) set('q', open.id) // keep it open even if the status filter would now hide it
    addAttempts([{ qid: open.id, file: open.file!, subject: open.subject, chapter: open.chapter, subtopic: open.subtopic, exams: examsOf(open), ok: isCorrect(open, resp), at: Date.now(), ms: Math.min(Date.now() - opened.current, 600000), mode: 'practice' }])
  }

  return (
    <div className="grid" style={{ gap: 14 }}>
      <div>
        <div className="crumbs" style={{ padding: 0, fontSize: 13 }}>{exam ? <><Link to={`/practice/${exam}`}>{shortName(index.taxonomy, exam)}</Link>{kind && <> › <Link to={`/practice/${exam}/${kind}`}>{KINDS[kind].short}</Link></>}</> : <Link to="/practice">{chs[0].subj?.name}</Link>} › <b>{title}</b></div>
        <div className="row between" style={{ marginTop: 4 }}>
          <h2 style={{ fontSize: 22 }}>{title}{multi && <span className="h-sub">{chs.length} chapters</span>}</h2>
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
          {groups.length > 1 && <div><h5>Source</h5><div className="cks">
            {groups.map((g) => <label key={g}><input type="checkbox" checked={!f.src.length || f.src.includes(g)} onChange={() => toggleIn('src', g, groups)} /> {groupName(g)} <small>{count((q) => groupOf(q) === g)}</small></label>)}
          </div></div>}
        </div>
        <div className="card qlist">
          {err && <p className="err pad">{err}</p>}
          {!qs && !err && <p className="muted pad">Loading questions…</p>}
          {qs && !list.length && <p className="muted pad">No questions match these filters{inScope.length ? '' : ' for your target exams'}.</p>}
          {list.map((q) => {
            const st = latest.get(q.id)
            return (
              <button key={q.id} className={`qrow ${open?.id === q.id ? 'cur' : ''}`} onClick={() => set('q', q.id)}>
                <span className={`sdot ${st ? (st.ok ? 'ok' : 'bad') : 'new'}`} aria-label={st ? (st.ok ? 'correct' : 'wrong') : 'unsolved'}>{st ? (st.ok ? '✓' : '✗') : ''}</span>
                <span>
                  <Md inline className="stem">{stemPreview(q.stem)}</Md>
                  <span className="qm"><span className={`pill ${q.type}`}>{q.type.toUpperCase()}</span><span>{sourceTag(q)}</span>{q.number ? <span>· Q.{q.number}</span> : null}{q.corrected ? <span className="qflag fixed">· answer corrected</span> : q.flag && !q.dropped ? <span className="qflag">· under review</span> : null}{bms.has(q.id) && <span>· bookmarked</span>}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div className="pv" ref={pane}>
          {open && (
            <div className="grid" style={{ gap: 10 }}>
              <Question key={open.id} q={open} mode="practice" label={open.number ? `Q.${open.number}` : `#${idx + 1}`}
                crumbs={`${sourceTag(open)} · ${chOf(open)?.subj?.name} › ${chOf(open)?.ch.name} › ${chOf(open)?.ch.subtopics[open.subtopic] ?? open.subtopic}`}
                response={resp} onResponse={setResp} onCheck={check}
                bookmarked={bms.has(open.id)}
                onBookmark={() => toggleBookmark({ qid: open.id, file: open.file!, subject: open.subject, chapter: open.chapter, label: plain(open.stem), tag: sourceTag(open), at: Date.now() })}
                onReport={(reason, text) => report({ qid: open.id, reason, text })} />
              <div className="row between">
                <span className="fine">{idx >= 0 ? `${idx + 1} of ${list.length}` : ''}</span>
                {next && <button className="btn" onClick={() => set('q', next.id)}>Next question →</button>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
