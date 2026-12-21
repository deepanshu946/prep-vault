import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { loadFile } from '../lib/content'
import { scorePaper } from '../lib/scoring'
import { activeElapsedMs } from '../lib/sectional'
import { fmtDur } from '../lib/stats'
import type { ContentFile, MockSession } from '../lib/types'

const pctOf = (m: MockSession) => (100 * m.result!.score) / m.result!.total
const f2 = (n: number) => n.toFixed(2)

/** Section-wise breakdown of one submitted mock, loaded only when its row is opened (same scoring and time sums as the Results page). */
function Sections({ m }: { m: MockSession }) {
  const [doc, setDoc] = useState<ContentFile | null>(null)
  useEffect(() => { loadFile(m.file).then(setDoc, () => setDoc({ meta: {} as ContentFile['meta'], questions: [] })) }, [m.file])
  if (!doc) return <p className="muted">Loading sections…</p>
  if (!doc.questions.length || doc.questions.some((q) => q.locked)) return <p className="muted">Section-wise detail is available once this exam is unlocked. <Link to={`/exams/${m.exam}/unlock`}>See what's included →</Link></p>
  const { per, sections } = scorePaper(doc.questions, m.answers, doc.meta.negative_fraction ?? {}, m.chosenSections)
  const secs = doc.meta.sections?.length ? doc.meta.sections : [{ id: '', name: 'All' }]
  return (
    <div className="tscroll">
      <table className="pattern breakdown">
        <thead><tr><th>Section</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Score</th><th>Time</th></tr></thead>
        <tbody>{secs.map((x) => {
          const c = sections[x.id]; if (!c) return null
          const time = per.filter((p) => (p.q.section ?? '') === x.id).reduce((a, p) => a + (m.timeMs[p.q.id] ?? 0), 0)
          return <tr key={x.id}><td>{x.name}</td><td>{c.correct}</td><td>{c.wrong}</td><td>{c.unattempted}</td><td>{f2(c.score)} / {c.max}</td><td>{fmtDur(time)}</td></tr>
        })}</tbody>
      </table>
    </div>
  )
}

/** Dashboard panel: every submitted mock of the current view, newest first, with what cost marks and how the time was used. */
export function MockAnalysis({ mocks }: { mocks: MockSession[] }) {
  if (!mocks.length) return null
  const list = [...mocks].sort((a, b) => b.submittedAt! - a.submittedAt!)
  const pcts = list.map(pctOf)
  const avg = pcts.reduce((s, v) => s + v, 0) / pcts.length
  const used = list.map((m) => activeElapsedMs(m) / Math.max(1, m.endsAt - m.startedAt - (m.pausedMs ?? 0)))
  const lost = list.reduce((s, m) => s + Math.abs(m.result!.negative), 0)
  return (
    <div className="card pad c12 mock-analysis">
      <div className="sec-title"><span>Mock analysis<span className="h-sub">past-paper mocks</span></span><Link to="/mocks">Take another →</Link></div>
      <div className="ma-sum">
        <div><b>{list.length}</b><span>mock{list.length === 1 ? '' : 's'} taken</span></div>
        <div><b>{Math.round(avg)}%</b><span>average score</span></div>
        <div><b>{Math.round(Math.max(...pcts))}%</b><span>best score</span></div>
        <div><b>{Math.round((100 * used.reduce((s, v) => s + v, 0)) / used.length)}%</b><span>of time used, on average</span></div>
        <div><b>{f2(lost)}</b><span>marks lost to negatives</span></div>
      </div>
      {list.map((m, i) => {
        const r = m.result!, p = pcts[i], prev = pcts[i + 1]
        return (
          <details key={m.id} className="ma-row">
            <summary>
              <span className="ma-title clamp1">{m.title}</span>
              <span className="mono">{f2(r.score)} / {r.total}</span>
              <span className="ma-pct">{Math.round(p)}%{prev != null && <small className={p >= prev ? 'up' : 'down'}> {p >= prev ? '▲' : '▼'}{Math.abs(p - prev).toFixed(0)}</small>}</span>
              <span className="muted ma-det">{r.correct} ✓ · {r.wrong} ✗ · {r.unattempted} skipped · −{f2(Math.abs(r.negative))} · {fmtDur(activeElapsedMs(m))} of {fmtDur(m.endsAt - m.startedAt - (m.pausedMs ?? 0))}</span>
            </summary>
            <div className="ma-body"><Sections m={m} /><Link className="btn sm" to={`/result/${m.id}`}>Full review with solutions →</Link></div>
          </details>
        )
      })}
    </div>
  )
}
