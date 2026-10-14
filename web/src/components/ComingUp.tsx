import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { comingUp } from '../lib/examSpotlight'
import { loadExamsCatalog } from '../lib/exams'
import { dayMonth } from '../lib/examView'
import { useAllLive } from '../lib/useExamLive'

/** The next dates across every exam that has a live timeline: what is on now first, then by date. An estimate says "expected"; nothing is shown when no exam has dates yet. */
export function ComingUp() {
  const all = useAllLive()
  const [names, setNames] = useState<Record<string, string>>({})
  useEffect(() => { loadExamsCatalog().then((c) => setNames(Object.fromEntries(c.exams.map((e) => [e.id, e.name])))) }, [])
  if (!all) return null
  const items = comingUp(all, names, Date.now())
  if (!items.length) return null
  return (
    <aside className="card up" aria-label="Coming up">
      <div className="up-head"><b>Coming up</b><span className="fine">across exams</span></div>
      {items.map((u) => {
        const d = dayMonth(u.start)
        return (
          <Link key={`${u.exam}|${u.title}|${u.start}`} to={`/exams/${u.exam}`} className={`up-row${u.ongoing ? ' on' : ''}`}>
            <div className="up-date"><b>{d.d}</b><span>{d.m}</span></div>
            <div className="up-main"><b>{u.name}</b><span>{u.title}{u.status === 'expected' ? ' · expected' : u.status === 'tentative' ? ' · tentative' : ''}</span></div>
            {u.ongoing ? <span className="pill now">On now</span> : <span className="up-days">{u.days}d</span>}
          </Link>
        )
      })}
      <div className="up-foot"><Link to="/exams">See all exams →</Link></div>
    </aside>
  )
}
