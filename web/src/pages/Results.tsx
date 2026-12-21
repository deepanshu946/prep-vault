import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { CountUp } from '../components/CountUp'
import { Link, useNavigate, useParams } from 'react-router'
import { useApp } from '../state'
import { Question } from '../components/Question'
import { ShareCard } from '../components/ShareCard'
import { Loading } from '../components/ui'
import { chapterOf, loadFile, loadTestDoc, mockPath, plain, sourceTag } from '../lib/content'
import { KIND_LABEL, newSession, retryRun } from '../lib/customTest'
import { fmtMarks, keyText, negOf, responseText, scorePaper, signed, type Status } from '../lib/scoring'
import { fmtDur } from '../lib/stats'
import { byTopic, previousAttempt, sectionTime } from '../lib/resultAnalysis'
import { activeElapsedMs, orderBySections } from '../lib/sectional'
import type { ContentFile } from '../lib/types'

const f2 = (v: number) => (v < 0 ? `−${Math.abs(v).toFixed(2)}` : v.toFixed(2))
const COLOR: Record<Status, string> = { correct: 'var(--ok)', partial: 'var(--ok)', wrong: 'var(--bad)', unattempted: 'var(--nv)', dropped: 'var(--line-2)' }

export function Results() {
  const { sid } = useParams()
  const { data, index, toggleBookmark, report, saveMock } = useApp()
  const nav = useNavigate()
  const s = data?.mocks.find((m) => m.id === sid)
  const [doc, setDoc] = useState<ContentFile | null>(null)
  const [missing, setMissing] = useState(0) // Test series: questions removed from the bank since the test was taken
  const [filter, setFilter] = useState<'all' | 'wrong' | 'unattempted' | 'marked'>('all')
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => {
    if (s?.custom) loadTestDoc(s.exam, s.custom, s.title).then((r) => { setDoc(r.doc); setMissing(r.missing) })
    else if (s) loadFile(s.file).then(setDoc)
  }, [s?.id])
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null) }
    document.addEventListener('keydown', h)
    return () => { document.body.style.overflow = prevOverflow; document.removeEventListener('keydown', h) }
  }, [open])

  const { questions: orderedQs, reordered } = useMemo(
    () => orderBySections(doc?.questions ?? [], doc?.meta.sections),
    [doc],
  )
  const numById = useMemo(
    () => new Map(orderedQs.map((q, i) => [q.id, i + 1])),
    [orderedQs],
  )

  if (!data || !index) return <Loading what="Loading" />
  if (!s || !s.submittedAt) return <p className="muted">Result not found. <Link to="/mocks">Back to mock tests</Link> or <Link to="/tests">the test series</Link></p>
  if (!doc) return <Loading what="Scoring" />
  if (doc.questions.some((q) => q.locked)) // the trial ended or this paper was never bought: the server sends stubs, so there is nothing to score or review
    return <div className="card pad"><h3>This paper is locked</h3><p className="muted">Unlock {s.exam} to review your answers and solutions for {s.title}.</p><Link className="btn primary" to={`/exams/${s.exam}/unlock`}>Unlock {s.exam} →</Link></div>
  const neg = doc.meta.negative_fraction ?? {}
  // Re-scored from the current key, so corrections to the key show up here.
  const { per, total, sections } = scorePaper(orderedQs, s.answers, neg, s.chosenSections)
  const countedPer = per.filter((p) => !p.excluded)
  const secs = doc.meta.sections?.length ? doc.meta.sections : [{ id: '', name: 'All', type: 'mcq' as const }]
  const used = activeElapsedMs(s)
  const nth = data.mocks.filter((m) => m.file === s.file && m.submittedAt && m.submittedAt <= s.submittedAt!).length
  const t = (id: string) => s.timeMs[id] ?? 0
  const avg = countedPer.length ? countedPer.reduce((a, p) => a + t(p.q.id), 0) / countedPer.length : 0
  const prev = previousAttempt(data.mocks, s)
  const prevAcc = prev?.result && prev.result.correct + prev.result.wrong > 0 ? (100 * prev.result.correct) / (prev.result.correct + prev.result.wrong) : null
  const topics = byTopic(countedPer)
  const secTimes = sectionTime(countedPer, secs.filter((x) => !sections[x.id]?.excluded).map((x) => ({ id: x.id, name: x.name })), s.timeMs, doc.meta.duration_min ?? 0)
  const wrongNeg = countedPer.filter((p) => p.marks < 0).length
  const shown = per.filter((p) => filter === 'all' || (filter === 'marked' ? s.marked.includes(p.q.id) : p.status === filter))
  const openP = per.find((p) => p.q.id === open)
  const bms = new Set(data.bookmarks.map((b) => b.qid))
  // Test series: one tap to turn the questions you got wrong or skipped into a new test (same sections, same marking)
  const mistakes = new Set(per.filter((p) => p.status === 'wrong' || p.status === 'unattempted').map((p) => p.q.id))
  const startRun = async (run: NonNullable<typeof s.custom>, title: string) => {
    const n = newSession(s.exam, run, title)
    await saveMock(n, true)
    nav(`/test/${n.id}`)
  }
  // papers that number per subject (JEE Advanced) repeat Q.1, Q.2, ...: name the subject then
  const perSubject = !reordered && new Set(orderedQs.map((q) => q.number)).size < orderedQs.length
  const qLabel = (q: { id: string; number?: number; section?: string }) => {
    const g = perSubject ? doc.meta.sections?.find((x) => x.id === q.section)?.group : undefined
    const n = reordered ? numById.get(q.id) ?? q.number : q.number
    return `${g ? `${g.slice(0, 4)} ` : ''}Q.${n}`
  }

  // time-per-question chart
  const W = 720, H = 190, L = 34, B = 24, T = 14, maxMin = Math.max(3, Math.ceil(Math.max(...per.map((p) => t(p.q.id))) / 60000))
  const bw = (W - L - 6) / Math.max(1, per.length), y = (m: number) => H - B - (m / maxMin) * (H - B - T)
  const ticks = [0, Math.round(maxMin / 3), Math.round((2 * maxMin) / 3), maxMin]

  return (
    <div className="grid" style={{ gap: 22 }}>
      <div className="res-hero">
        <div>
          <div className="eyebrow">{s.custom && <span className="pill acc" style={{ marginRight: 8 }}>{s.custom.kind === 'own' ? 'Test series · own test' : `Test series · ${KIND_LABEL[s.custom.kind]}`}</span>}{s.title} · submitted {new Date(s.submittedAt).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</div>
          <div className="bigscore" style={{ marginTop: 8 }}><CountUp value={total.score} decimals={2} /><small> / {total.max}</small></div>
          <div className="fine" style={{ marginTop: 6 }}>{fmtDur(used)} of {fmtDur((doc.meta.duration_min ?? 0) * 60000)} used · attempt #{nth}{total.dropped ? ` · ${total.dropped} dropped question${total.dropped > 1 ? 's' : ''} not scored` : ''}</div>
          <div className="row" style={{ marginTop: 10 }}>
            {!s.custom ? <Link className="btn sm" to={mockPath(s)}>Retake</Link>
              : s.custom.testId ? <Link className="btn sm" to={`/tests/${s.exam}/${s.custom.testId}`}>Retake</Link>
              : <button className="btn sm" onClick={() => startRun({ ...s.custom!, testId: undefined }, s.title)}>Retake</button>}
            {s.custom && mistakes.size > 0 && <button className="btn sm" title="A new test of the questions you got wrong or skipped here" onClick={() => startRun(retryRun(s.custom!, mistakes), `Retry · ${s.title}`)}>Retry my {mistakes.size} mistake{mistakes.size === 1 ? '' : 's'}</button>}
            {s.custom ? <Link className="btn ghost sm" to="/tests">All tests</Link> : <Link className="btn ghost sm" to={`/exams/${s.exam}`}>Exam page</Link>}
          </div>
        </div>
        <div className="ledger">
          <div><div className="v pos">+{total.earned.toFixed(2)}</div><div className="l">marks earned ({total.correct} correct)</div></div>
          <div><div className="v neg">{f2(total.negative)}</div><div className="l">negative ({wrongNeg} wrong)</div></div>
          <div><div className="v">{total.attempted ? ((100 * total.correct) / total.attempted).toFixed(1) : '0'}%</div><div className="l">accuracy ({total.correct} / {total.attempted} attempted)</div></div>
          <div><div className="v">{total.unattempted}</div><div className="l">left unattempted</div></div>
        </div>
      </div>

      <ShareCard
        title="Challenge a friend"
        subtitle="Share your score and invite a study partner to try this exam on Prep Vault."
        text={`I just scored ${total.score.toFixed(1)}/${total.max} (${total.attempted ? Math.round((100 * total.correct) / total.attempted) : 0}% accuracy) on ${s.title} on Prep Vault! Try the free preview:`}
        path={s.custom ? `/exams/${s.exam}` : mockPath(s)}
        campaign="result-share"
      />

      {missing > 0 && <div className="note warn" role="status">{missing} question{missing === 1 ? ' was' : 's were'} removed from the question bank after you took this test, so {missing === 1 ? 'it is' : 'they are'} not shown or scored here.</div>}
      <div className="card pad">
        <div className="sec-title">Section-wise</div>
        <div className="tscroll"><table className="sect">
          <thead><tr><th>Section</th><th>Attempted</th><th>Correct</th><th>Wrong</th><th>Earned</th><th>Negative</th><th>Score</th><th>Avg time/Q</th></tr></thead>
          <tbody>{secs.map((x) => {
            const c = sections[x.id]; if (!c) return null
            const sq = per.filter((p) => (p.q.section ?? '') === x.id), time = sq.reduce((a, p) => a + t(p.q.id), 0)
            // JEE questions carry their own negative marks; older papers use a fraction of the question's marks
            const marks = [...new Set(sq.map((p) => negOf(p.q, neg)))].filter((n) => n > 0).sort((a, b) => b - a)
            const f = neg[x.type] ?? 0, label = sq.some((p) => p.q.negative != null) ? (marks.length ? `−${marks.map(fmtMarks).join(' / ')}` : 'no negative') : f ? `−${fmtMarks(f)} of marks` : 'no negative'
            return <tr key={x.id} className={c.excluded ? 'opt-excl' : undefined}><td>{x.name} ({label}){c.excluded && <span className="pill" style={{ marginLeft: 6 }}>Not evaluated</span>}</td><td>{c.attempted} / {c.count - c.dropped}</td><td>{c.correct}{c.partial ? ` + ${c.partial} partial` : ''}</td><td>{c.wrong}</td><td>+{c.earned.toFixed(2)}</td><td className={c.negative ? 'n' : ''}>{f2(c.negative)}</td><td>{c.excluded ? '—' : `${c.score.toFixed(2)} / ${c.max}`}</td><td>{fmtDur(time / Math.max(1, c.count))}</td></tr>
          })}</tbody>
          <tfoot><tr><td>Total</td><td>{total.attempted} / {total.count - total.dropped}</td><td>{total.correct}</td><td>{total.wrong}</td><td>+{total.earned.toFixed(2)}</td><td className="n">{f2(total.negative)}</td><td>{total.score.toFixed(2)} / {total.max}</td><td>{fmtDur(avg)}</td></tr></tfoot>
        </table></div>
      </div>

      {(prev || topics.length > 0) && (
        <div className="res-two">
          {prev && (
            <div className="card pad">
              <div className="sec-title"><span>Compared with your last attempt</span></div>
              <div className="cmp">
                {([
                  ['Score', `${(s.result?.score ?? total.score).toFixed(1)}`, (s.result?.score ?? total.score) - prev.result!.score, (d: number) => `${d >= 0 ? '+' : '−'}${Math.abs(d).toFixed(1)}`],
                  ['Accuracy', total.attempted ? `${Math.round((100 * total.correct) / total.attempted)}%` : '—', prevAcc != null && total.attempted ? (100 * total.correct) / total.attempted - prevAcc : null, (d: number) => `${d >= 0 ? '+' : '−'}${Math.abs(d).toFixed(0)} pts`],
                  ['Time used', fmtDur(used), -(used - (prev.submittedAt! - prev.startedAt)), (d: number) => `${d >= 0 ? '' : '+'}${fmtDur(Math.abs(d))} ${d >= 0 ? 'faster' : 'slower'}`],
                ] as [string, string, number | null, (d: number) => string][]).map(([label, val, d, fmtD]) => (
                  <div key={label}><span className="fine">{label}</span><b className="mono">{val}</b>{d != null && <span className={`delta ${d >= 0 ? 'up' : 'down'}`}>{d >= 0 ? '▲' : '▼'} {fmtD(d)}</span>}</div>
                ))}
              </div>
              <p className="fine" style={{ marginTop: 8 }}>Last attempt: {prev.result!.score.toFixed(1)} / {prev.result!.total} on {new Date(prev.submittedAt!).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}. <Link to={`/result/${prev.id}`}>Open it</Link></p>
            </div>
          )}
          {topics.length > 0 && (
            <div className="card pad">
              <div className="sec-title"><span>By topic</span><span className="fine">weakest first</span></div>
              <div className="strength">
                {topics.slice(0, 8).map((r) => (
                  <Link key={`${r.subject}/${r.chapter}`} className="srow wide" to={`/practice/${r.subject}/${r.chapter}?status=wrong`} title="Practise this chapter's mistakes">
                    <span className="clamp1">{chapterOf(index.taxonomy, r.subject, r.chapter).chapter?.name ?? r.chapter}</span>
                    <span className="track"><i style={{ width: `${(r.acc ?? 0) * 100}%`, background: `var(--${r.acc == null ? 'nv' : r.acc >= 0.7 ? 'ok' : r.acc >= 0.5 ? 'warn' : 'bad'})` }} /></span>
                    <span className={`acc ${r.acc == null ? 'na' : r.acc >= 0.7 ? 'hi' : r.acc >= 0.5 ? 'mid' : 'lo'}`}>{r.acc == null ? '—' : `${Math.round(r.acc * 100)}%`}</span>
                    <span className="cov">{r.right}✓ {r.wrong}✗ {r.skipped}–</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {secTimes.length > 1 && (
        <div className="card pad">
          <div className="sec-title"><span>Time by section</span><span className="fine">used vs a fair share of {doc.meta.duration_min} min</span></div>
          <div className="strength">
            {secTimes.map((r) => {
              const max = Math.max(...secTimes.map((x) => Math.max(x.usedMs, x.fairMs)), 1)
              return (
                <div className="srow wide" key={r.id}>
                  <span className="clamp1">{r.name}</span>
                  <span className="track dual"><i className="fair" style={{ width: `${(100 * r.fairMs) / max}%` }} /><i style={{ width: `${(100 * r.usedMs) / max}%`, background: r.usedMs > r.fairMs * 1.15 ? 'var(--warn)' : 'var(--accent)' }} /></span>
                  <span className="acc na" />
                  <span className="cov">{fmtDur(r.usedMs)} / {fmtDur(r.fairMs)}</span>
                </div>
              )
            })}
          </div>
          <p className="fine" style={{ marginTop: 8 }}>The pale bar is a fair share of the clock for that section, by its marks. Orange means you spent over 15% more than that.</p>
        </div>
      )}

      <div className="card pad chart">
        <div className="sec-title"><span>Time per question</span>
          <span className="lg"><span><i style={{ background: 'var(--ok)', height: 10, width: 10 }} />correct</span><span><i style={{ background: 'var(--bad)', height: 10, width: 10 }} />wrong</span><span><i style={{ background: 'var(--nv)', height: 10, width: 10 }} />unattempted</span><span><i style={{ background: 'var(--ink)', height: 2 }} />avg {fmtDur(avg)}</span></span>
        </div>
        <div className="tscroll"><div style={{ minWidth: 560 }}>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Time spent per question, ${per.length} questions`}>
            {ticks.map((v) => <g key={v}><line className="gl" x1={L} x2={W} y1={y(v)} y2={y(v)} /><text className="ax" x={L - 6} y={y(v) + 4} textAnchor="end">{v}m</text></g>)}
            {per.map((p, i) => {
              const m = t(p.q.id) / 60000
              return <rect key={p.q.id} x={L + i * bw + 1} y={y(m)} width={Math.max(1, bw - 2)} height={y(0) - y(m)} rx="1.5" fill={COLOR[p.status]} style={{ cursor: 'pointer' }} onClick={() => setOpen(p.q.id)}><title>Q.{p.q.number ?? i + 1}: {fmtDur(t(p.q.id))} · {p.status}</title></rect>
            })}
            {secs.map((x) => {
              const i = per.findIndex((p) => (p.q.section ?? '') === x.id)
              return i < 0 ? null : <g key={x.id}>{i > 0 && <line x1={L + i * bw} x2={L + i * bw} y1={T} y2={y(0)} stroke="var(--line-2)" strokeDasharray="3 3" />}<text className="ax" x={L + i * bw + 4} y={T} style={{ fontWeight: 600 }}>{x.group ? `${x.group.slice(0, 4)} ${x.id.slice(-1).toUpperCase()}` : `Sec ${x.id}`}</text></g>
            })}
            <line x1={L} x2={W} y1={y(avg / 60000)} y2={y(avg / 60000)} stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="5 4" />
          </svg>
        </div></div>
        <p className="fine" style={{ marginTop: 6 }}>Tall red bars are the costly ones: long time <em>and</em> lost marks. Click a bar to review that question.</p>
      </div>

      <div className="card pad">
        <div className="sec-title"><span>Review answers</span>
          <span className="row" style={{ gap: 6 }}>
            {([['all', `All ${per.length}`], ['wrong', `Wrong ${total.wrong}`], ['unattempted', `Unattempted ${total.unattempted}`], ['marked', `Marked ${s.marked.length}`]] as const).map(([k, l]) =>
              <button key={k} className={`chip ${filter === k ? 'on' : ''}`} onClick={() => setFilter(k)}>{l}</button>)}
          </span>
        </div>
        <div className="revlist">
          <div className="rr h"><span>Q</span><span>Type</span><span>Topic</span><span>Yours</span><span>Key</span><span>Marks</span><span /></div>
          {shown.map((p) => {
            const ch = chapterOf(index.taxonomy, p.q.subject, p.q.chapter).chapter
            return (
              <div className="rr" key={p.q.id}>
                <span className="mono">{qLabel(p.q)}</span>
                <span className={`pill ${p.q.type}`}>{p.q.type.toUpperCase()}</span>
                <span><span className="mono muted" style={{ fontSize: 12 }}>{fmtDur(t(p.q.id))}</span> · {ch?.subtopics[p.q.subtopic] ?? ch?.name ?? p.q.chapter}</span>
                <span className="mono">{responseText(p.q, s.answers[p.q.id])}</span>
                <span className="mono">{p.status === 'dropped' ? 'dropped' : keyText(p.q)}</span>
                <span className="mono" style={{ color: `var(--${p.marks < 0 ? 'bad' : p.marks > 0 ? 'ok' : 'muted'})` }}>{p.status === 'dropped' ? '—' : signed(p.marks)}</span>
                <button className="btn sm" onClick={() => setOpen(p.q.id)}>View</button>
              </div>
            )
          })}
        </div>
        {openP && createPortal(
          <div className="modal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(null) }}>
            <div className="modal res-qmodal" role="dialog" aria-modal="true" aria-label={`Question ${qLabel(openP.q)}`}>
              <div className="row between res-qmodal-head"><b>Question {qLabel(openP.q)}</b><button className="ibtn" aria-label="Close" onClick={() => setOpen(null)}>×</button></div>
              <div className="res-qmodal-body">
                <Question key={openP.q.id} q={openP.q} mode="review" label={qLabel(openP.q)} response={s.answers[openP.q.id]}
                  crumbs={`${s.title} · ${chapterOf(index.taxonomy, openP.q.subject, openP.q.chapter).chapter?.name ?? ''}`}
                  bookmarked={bms.has(openP.q.id)}
                  onBookmark={() => toggleBookmark({ qid: openP.q.id, file: s.file, subject: openP.q.subject, chapter: openP.q.chapter, label: plain(openP.q.stem), tag: sourceTag(openP.q), at: Date.now() })}
                  onReport={(reason, text) => report({ qid: openP.q.id, reason, text })} />
              </div>
            </div>
          </div>,
          document.body,
        )}
      </div>
    </div>
  )
}
