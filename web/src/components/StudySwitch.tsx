import { useEffect, useState } from 'react'
import { Link } from 'react-router'

const KEY = 'qb:study-tab'
type Which = 'learn' | 'analysis'

/** Where the phone's "Study" tab opens: the one of the two pages the student used last (Cheat sheets until they have used either). */
export function studyHome(): string {
  try { return localStorage.getItem(KEY) === 'analysis' ? '/analysis' : '/learn' } catch { return '/learn' }
}

/** Phone only: Cheat sheets (Learn) and Analysis share the one "Study" tab, and this switch sits on top of both. Desktop keeps them as two header tabs. */
export function StudySwitch({ cur }: { cur: Which }) {
  // the highlight starts where the student last was and slides to the page they are on (each page mounts its own switch, so "last" comes from storage)
  const order: Which[] = ['learn', 'analysis']
  const [k, setK] = useState(() => { try { const p = localStorage.getItem(KEY) as Which | null; return order.indexOf(p && order.includes(p) ? p : cur) } catch { return order.indexOf(cur) } })
  useEffect(() => {
    const id = requestAnimationFrame(() => setK(order.indexOf(cur)))
    try { localStorage.setItem(KEY, cur) } catch { /* the tab just opens on the first page */ }
    return () => cancelAnimationFrame(id)
  }, [cur]) // eslint-disable-line react-hooks/exhaustive-deps
  const item = (k: Which, to: string, label: string, sub: string) => (
    <Link to={to} className={cur === k ? 'on' : ''} aria-current={cur === k ? 'page' : undefined} replace>
      <b>{label}</b><span>{sub}</span>
    </Link>
  )
  return (
    <nav className="tests-switch" style={{ '--k': k } as React.CSSProperties} aria-label="Study">
      {item('learn', '/learn', 'Cheat sheets', 'Formulas & concepts')}
      {item('analysis', '/analysis', 'Analysis', 'What gets asked')}
    </nav>
  )
}
