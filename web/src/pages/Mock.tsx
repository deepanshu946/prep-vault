import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useApp } from '../state'
import { Question } from '../components/Question'
import { activeMock, lastResult, Loading } from '../components/ui'
import { examsOf, loadFile } from '../lib/content'
import { fmtMarks, isAttempted, scorePaper } from '../lib/scoring'
import { clock } from '../lib/stats'
import type { ContentFile, MockSession, Question as Q, Response } from '../lib/types'

type PB = 'nv' | 'na' | 'an' | 'mr' | 'am'
const LEGEND: [PB, string][] = [['an', 'Answered'], ['na', 'Not answered'], ['nv', 'Not visited'], ['mr', 'Marked'], ['am', 'Answered & marked (evaluated)']]

export function Mock() {
  const { exam, year } = useParams()
  const { index, data, saveMock, addAttempts } = useApp()
  const nav = useNavigate()
  const paper = index?.papers.find((p) => p.exam === exam && String(p.year) === year)
  const [doc, setDoc] = useState<ContentFile | null>(null)
  const [err, setErr] = useState('')
  const [now, setNow] = useState(Date.now())
  const [confirm, setConfirm] = useState(false)
  const [sheet, setSheet] = useState(false)
  const since = useRef(Date.now())
  const submitting = useRef(false)

  useEffect(() => { if (paper) loadFile(paper.file).then(setDoc, (e) => setErr(e.message)) }, [paper?.file])
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])

  const s = paper && data ? activeMock(data.mocks, paper.file) : undefined
  const qs = doc?.questions ?? []
  const left = s ? s.endsAt - now : 0

  const withTime = (m: MockSession): MockSession => {
    const q = qs[m.cur], t = Date.now() - since.current
    since.current = Date.now()
    return q ? { ...m, timeMs: { ...m.timeMs, [q.id]: (m.timeMs[q.id] ?? 0) + t } } : m
  }
  const submit = async () => {
    if (!s || !doc || submitting.current) return
    submitting.current = true
    const m = withTime(s)
    const { total, per } = scorePaper(qs, m.answers, doc.meta.negative_fraction ?? {})
    const done: MockSession = {
      ...m, submittedAt: Math.min(Date.now(), m.endsAt),
      result: { score: total.score, total: total.max, earned: total.earned, negative: total.negative, correct: total.correct, wrong: total.wrong, unattempted: total.unattempted },
    }
    await saveMock(done, true)
    addAttempts(per.filter((p) => p.status === 'correct' || p.status === 'wrong').map(({ q, status }) => ({
      qid: q.id, file: m.file, subject: q.subject, chapter: q.chapter, subtopic: q.subtopic, exams: examsOf(q),
      ok: status === 'correct', at: done.submittedAt!, ms: m.timeMs[q.id] ?? 0, mode: 'mock' as const,
    })))
    nav(`/result/${done.id}`, { replace: true })
  }
  // time up (also covers resuming after the end time passed)
  useEffect(() => { if (s && doc && left <= 0) submit() }, [s?.id, doc, left <= 0])
  useEffect(() => {
    if (!s) return
    const q = qs[s.cur]
    if (q && !s.visited.includes(q.id)) saveMock({ ...s, visited: [...s.visited, q.id] })
  }, [s?.cur, doc])

  if (!index || !data) return <Loading />
  if (!paper) return <Navigate to="/mocks" replace />
  if (err) return <div className="app-body err">{err}</div>
  if (!doc) return <Loading what="Loading paper" />
  const meta = doc.meta, secs = meta.sections?.length ? meta.sections : [{ id: '', name: 'All questions', type: 'mcq' as const }]
  const title = `${index.taxonomy.exams[paper.exam] ?? paper.exam} ${paper.year}`

  if (!s) {
    const last = lastResult(data.mocks, paper.file)
    const start = () => {
      const t = Date.now()
      since.current = t
      saveMock({ id: `${paper.exam}-${paper.year}-${t}`, file: paper.file, exam: paper.exam, year: paper.year, title, startedAt: t, endsAt: t + (meta.duration_min ?? 180) * 60000, answers: {}, marked: [], visited: [], timeMs: {}, cur: 0 }, true)
    }
    return (
      <div className="mock-intro">
        <Link to="/mocks" className="back">← All mock tests</Link>
        <div className="card pad grid" style={{ gap: 14 }}>
          <div className="page-head"><span className="eyebrow">{meta.source}</span><h2>Full-length PYQ mock</h2></div>
          <p className="mono muted">{qs.length} questions · {paper.total_marks} marks · {meta.duration_min} min</p>
          <div className="tscroll"><table className="pattern">
            <thead><tr><th>Section</th><th>Questions</th><th>Negative</th></tr></thead>
            <tbody>{secs.map((x) => {
              const f = meta.negative_fraction?.[x.type] ?? 0
              return <tr key={x.id}><td>{x.name}{x.attempt_limit ? ` · attempt any ${x.attempt_limit}` : ''}</td><td>{qs.filter((q) => (q.section ?? '') === x.id).length}</td><td className={f ? 'neg' : 'zero'}>{f ? `−${fmtMarks(f)} × marks` : '0'}</td></tr>
            })}</tbody>
          </table></div>
          <ul className="muted" style={{ margin: 0, paddingLeft: 18, fontSize: 14 }}>
            <li>The clock runs from a fixed end time: refreshing, closing the tab or switching devices doesn't pause it.</li>
            <li>Answers save automatically. "Answered &amp; marked" questions are evaluated; marked without an answer are not.</li>
            <li>Dropped questions are shown but not scored.</li>
          </ul>
          <div className="row"><button className="btn primary" onClick={start}>Start mock</button><Link className="btn ghost" to={`/exam/${paper.exam}`}>Exam page</Link>
            {last && <Link className="btn ghost" to={`/result/${last.id}`}>Last result</Link>}</div>
        </div>
      </div>
    )
  }

  const answered = (q: Q) => isAttempted(q, s.answers[q.id])
  const state = (q: Q): PB => {
    const a = answered(q), m = s.marked.includes(q.id)
    return a && m ? 'am' : m ? 'mr' : a ? 'an' : s.visited.includes(q.id) ? 'na' : 'nv'
  }
  const cur = qs[s.cur], sec = secs.find((x) => x.id === (cur.section ?? '')) ?? secs[0]
  const inSec = (id: string) => qs.map((q, i) => [q, i] as const).filter(([q]) => (q.section ?? '') === id)
  const secAnswered = (id: string) => inSec(id).filter(([q]) => answered(q)).length
  const limitHit = !!sec.attempt_limit && secAnswered(sec.id) >= sec.attempt_limit && !answered(cur)
  const lockMsg = limitHit ? `Locked — ${sec.name} attempt limit (${sec.attempt_limit}) reached. Clear another answer to attempt this one.` : undefined

  const update = (patch: Partial<MockSession>) => saveMock({ ...s, ...patch })
  const go = (i: number, patch: Partial<MockSession> = {}) => {
    if (i < 0) return
    const to = Math.min(i, qs.length - 1)
    saveMock({ ...withTime({ ...s, ...patch }), cur: to }, qs[to]?.section !== cur.section); setSheet(false)
  }
  const setAnswer = (r: Response) => {
    if (limitHit) return
    const answers = { ...s.answers }
    if (isAttempted(cur, r)) answers[cur.id] = r
    else delete answers[cur.id]
    update({ answers })
  }
  const counts = (id: string) => {
    const st = inSec(id).map(([q]) => state(q))
    return { an: st.filter((x) => x === 'an' || x === 'am').length, na: st.filter((x) => x === 'na').length, mr: st.filter((x) => x === 'mr').length, nv: st.filter((x) => x === 'nv').length }
  }
  const markedEmpty = qs.filter((q) => state(q) === 'mr').length

  const palette = (
    <aside className={`palette ${sheet ? 'open' : ''}`}>
      <div className="grab" onClick={() => setSheet(false)} />
      <div className="legend">{LEGEND.map(([k, l]) => <span key={k} style={k === 'am' ? { gridColumn: '1/-1' } : undefined}><i className={`pb ${k}`}>{qs.filter((q) => state(q) === k).length}</i>{l}</span>)}</div>
      <div>
        <div className="eyebrow" style={{ marginBottom: 8 }}>{sec.name}{sec.attempt_limit ? ` · attempted ${secAnswered(sec.id)} / ${sec.attempt_limit}` : ''}</div>
        <div className="pal">{inSec(sec.id).map(([q, i]) => (
          <button key={q.id} className={`pb ${state(q)} ${i === s.cur ? 'cur' : ''}`} onClick={() => go(i)} aria-label={`Question ${q.number ?? i + 1}, ${state(q)}`}>{q.number ?? i + 1}</button>
        ))}</div>
      </div>
      <p className="fine">Answered + marked for review <b>is evaluated</b>. Marked without an answer is not.</p>
    </aside>
  )

  return (
    <div className="mock">
      <div className="mock-top">
        <div><div className="eyebrow">{meta.source}</div><h3>Full-length PYQ mock</h3></div>
        <div className="timer">
          <span className="fine">Time left</span>
          <span className={`t mono ${left < 300000 ? 'low' : ''}`} role="timer">{clock(left)}</span>
          <button className="btn primary sm" onClick={() => setConfirm(true)}>Submit</button>
        </div>
      </div>
      <div className="sectabs">
        {secs.map((x) => {
          const first = inSec(x.id)[0]
          return first ? (
            <button key={x.id} className={x.id === sec.id ? 'on' : ''} onClick={() => go(first[1])}>
              {x.name}<small>{secAnswered(x.id)}/{x.attempt_limit ?? inSec(x.id).length}</small>
            </button>
          ) : null
        })}
      </div>
      <div className="mock-main">
        <div className="mock-q">
          <Question key={cur.id} q={cur} mode="mock" label={`Q.${cur.number ?? s.cur + 1}`} response={s.answers[cur.id]} onResponse={setAnswer}
            marked={s.marked.includes(cur.id)} locked={lockMsg} />
          <div className="mock-btns">
            <button className="btn" onClick={() => go(s.cur + 1, { marked: s.marked.includes(cur.id) ? s.marked : [...s.marked, cur.id] })}>Mark for review &amp; next</button>
            {s.marked.includes(cur.id) && <button className="btn ghost" onClick={() => update({ marked: s.marked.filter((x) => x !== cur.id) })}>Unmark</button>}
            <button className="btn ghost" onClick={() => setAnswer(null)} disabled={!answered(cur)}>Clear response</button>
            <div className="right">
              <button className="btn palbtn" onClick={() => setSheet(true)} aria-label="Question palette">▦</button>
              <button className="btn" onClick={() => go(s.cur - 1)} disabled={s.cur === 0}>← Previous</button>
              <button className="btn primary" onClick={() => go(s.cur + 1)} disabled={s.cur === qs.length - 1}>Save &amp; next</button>
            </div>
          </div>
          <Link className="fine" to={`/exam/${paper.exam}`}>Leave (answers are saved, the clock keeps running)</Link>
        </div>
        {palette}
      </div>
      {confirm && (
        <div className="modal-back" onClick={(e) => e.target === e.currentTarget && setConfirm(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="sub-t">
            <h3 id="sub-t" style={{ fontSize: 19 }}>Submit {title}?</h3>
            <p className="muted" style={{ fontSize: 14 }}>You still have <b className="mono" style={{ color: 'var(--ink)' }}>{clock(left)}</b>. After submitting you can't change answers.</p>
            <div className="tscroll"><table>
              <thead><tr><th>Section</th><th>Answered</th><th>Not answered</th><th>Marked</th><th>Not visited</th></tr></thead>
              <tbody>{secs.map((x) => { const c = counts(x.id); return <tr key={x.id}><td>{x.name}</td><td>{c.an}</td><td>{c.na}</td><td>{c.mr}</td><td>{c.nv}</td></tr> })}</tbody>
            </table></div>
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
