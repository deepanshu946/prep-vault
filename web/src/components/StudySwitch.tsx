import { useEffect } from 'react'
import { Link } from 'react-router'

const KEY = 'qb:study-tab'
type Which = 'learn' | 'analysis'

/** Where the phone's "Study" tab opens: the one of the two pages the student used last (Cheat sheets until they have used either). */
export function studyHome(): string {
  try { return localStorage.getItem(KEY) === 'analysis' ? '/analysis' : '/learn' } catch { return '/learn' }
}

/** Phone only: Cheat sheets (Learn) and Analysis share the one "Study" tab, and this switch sits on top of both. Desktop keeps them as two header tabs. */
export function StudySwitch({ cur }: { cur: Which }) {
  useEffect(() => { try { localStorage.setItem(KEY, cur) } catch { /* the tab just opens on Cheat sheets */ } }, [cur])
  const item = (k: Which, to: string, label: string, sub: string) => (
    <Link to={to} className={cur === k ? 'on' : ''} aria-current={cur === k ? 'page' : undefined} replace>
      <b>{label}</b><span>{sub}</span>
    </Link>
  )
  return (
    <nav className="tests-switch" aria-label="Study">
      {item('learn', '/learn', 'Cheat sheets', 'Formulas & concepts')}
      {item('analysis', '/analysis', 'Analysis', 'What gets asked')}
    </nav>
  )
}
