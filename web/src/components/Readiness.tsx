import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useApp } from '../state'
import { Bar, examSections, shortName } from './ui'
import { loadExamInfo, nextEvent, type ExamInfo } from '../lib/exams'
import { DAY } from '../lib/stats'

/** How far along each exam is: days to the next date on its timeline and the share of its syllabus chapters attempted at least once. */
export function ReadinessCard({ exams }: { exams: string[] }) {
  const { data, index } = useApp()
  const [infos, setInfos] = useState<Record<string, ExamInfo>>({})
  const key = exams.join(',')
  useEffect(() => {
    Promise.all(exams.map((e) => loadExamInfo(e).then((i) => [e, i] as const, () => null)))
      .then((rows) => setInfos(Object.fromEntries(rows.filter((r): r is readonly [string, ExamInfo] => !!r))))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  if (!data || !index || !exams.length) return null
  const tax = index.taxonomy
  return (
    <div className="card pad ready-card">
      <div className="sec-title" style={{ marginBottom: 0 }}>Exam readiness</div>
      {exams.map((e) => {
        const next = nextEvent(infos[e])
        const days = next?.upcoming ? Math.ceil((next.ts - Date.now()) / DAY) : null // a date that has passed is not "0 days to go"
        const totalCh = examSections(tax, e).reduce((s, sec) => s + sec.chapters.length, 0)
        const doneCh = new Set(data.attempts.filter((a) => a.exams.includes(e)).map((a) => `${a.subject}/${a.chapter}`)).size
        const cov = totalCh ? Math.round((100 * doneCh) / totalCh) : 0
        return (
          <div key={e}>
            <div className="ready-row"><Link to={`/exams/${e}`}><b>{shortName(tax, e)}</b></Link>{days != null && <span className="mono cd">{days} day{days === 1 ? '' : 's'} to go</span>}</div>
            <div className="muted" style={{ fontSize: 12, margin: '2px 0 6px' }}>{next ? `${next.label} · ${next.date}` : 'Exam date not published yet'}</div>
            <Bar v={cov} />
            <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>{cov}% of syllabus chapters attempted · {doneCh} of {totalCh}</div>
          </div>
        )
      })}
    </div>
  )
}
