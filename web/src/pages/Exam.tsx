import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useApp, useTargets } from '../state'
import { PaperList, SHORT, SyllabusTree } from '../components/ui'
import { fmtMarks } from '../lib/scoring'

export function Exam() {
  const { id = '' } = useParams()
  const { index } = useApp()
  const nav = useNavigate()
  if (!index) return null
  const exams = index.taxonomy.exams
  if (!exams[id]) return <Navigate to={`/exam/${Object.keys(exams)[0]}`} replace />
  const papers = index.papers.filter((p) => p.exam === id)
  const latest = papers[0]
  const neg = (m: number[], f = 0) => (f ? m.map((x) => `−${fmtMarks(x * f)}`).join(' or ') : '0')

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="row between">
        <div><div className="eyebrow">Exam</div><h2 style={{ fontSize: 24, marginTop: 4 }}>{exams[id]}</h2></div>
        <div className="seg">{Object.keys(exams).map((e) => <button key={e} className={e === id ? 'on' : ''} onClick={() => nav(`/exam/${e}`)}>{SHORT[e] ?? e}</button>)}</div>
      </div>
      <div className="exam-grid">
        <div className="grid">
          <div className="card pad">
            <div className="sec-title">
              <span>Pattern &amp; marking</span>
              {latest && <span className="mono muted" style={{ fontSize: 13 }}>{latest.count} Q · {latest.total_marks} marks · {latest.duration_min} min</span>}
            </div>
            {latest ? (
              <>
                <div className="tscroll">
                  <table className="pattern">
                    <thead><tr><th>Section</th><th>Type</th><th>Questions</th><th>Marks each</th><th>Negative</th></tr></thead>
                    <tbody>
                      {latest.sections.map((s) => {
                        const n = neg(s.marks ?? [], latest.negative_fraction[s.type])
                        return (
                          <tr key={s.id}>
                            <td>{s.name}</td><td>{s.type.toUpperCase()}</td>
                            <td>{s.count}{s.attempt_limit ? ` (attempt ${s.attempt_limit})` : ''}</td>
                            <td>{(s.marks ?? []).join(' or ')}</td>
                            <td className={n === '0' ? 'zero' : 'neg'}>{n}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="fine" style={{ marginTop: 8 }}>From the {latest.year} paper. MSQ is all-or-nothing; NAT answers are accepted within the official range. Dropped questions are not scored.</p>
              </>
            ) : <p className="muted">Pattern appears once a past paper for this exam is added.</p>}
          </div>
          <div className="card pad">
            <div className="sec-title"><span>Syllabus</span><span className="row" style={{ gap: 14, fontSize: 12, color: 'var(--muted)', fontWeight: 400 }}><span>solved / total</span><span>accuracy</span></span></div>
            <SyllabusTree exams={[id]} />
          </div>
        </div>
        <div className="card pad">
          <div className="sec-title"><span>Past papers · mocks</span><span className="fine">{papers.length} papers</span></div>
          <PaperList papers={papers} />
        </div>
      </div>
    </div>
  )
}

export function Mocks() {
  const { index } = useApp()
  const targets = useTargets()
  if (!index) return null
  return (
    <div className="grid" style={{ gap: 18 }}>
      <div><div className="eyebrow">PYQ mock tests</div><h2 style={{ fontSize: 24, marginTop: 4 }}>Full papers, real timer</h2></div>
      <div className="grid mocks-grid">
        {targets.map((e) => (
          <div className="card pad" key={e}>
            <div className="sec-title"><span>{index.taxonomy.exams[e]}</span><Link to={`/exam/${e}`}>Exam page</Link></div>
            <PaperList papers={index.papers.filter((p) => p.exam === e)} />
          </div>
        ))}
      </div>
    </div>
  )
}
