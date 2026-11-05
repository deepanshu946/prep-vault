import { useEffect, useState } from 'react'
import { Link } from 'react-router'

const KEY = 'qb:tests-tab'
type Which = 'mocks' | 'tests'

/** Where the phone's "Tests" tab opens: the one of the two pages the student used last (Mock tests until they have used either). */
export function testsHome(): string {
  try { return localStorage.getItem(KEY) === 'tests' ? '/tests' : '/mocks' } catch { return '/mocks' }
}

/** Phone only: Mock tests (past papers) and Test series (ready-made tests) share the one "Tests" tab, and this switch sits on top of both. */
export function TestsSwitch({ cur }: { cur: Which }) {
  // the highlight starts where the student last was and slides to the page they are on (each page mounts its own switch, so "last" comes from storage)
  const order: Which[] = ['mocks', 'tests']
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
    <nav className="tests-switch" style={{ '--k': k } as React.CSSProperties} aria-label="Tests">
      {item('mocks', '/mocks', 'Mock tests', 'Past papers')}
      {item('tests', '/tests', 'Test series', 'Ready-made')}
    </nav>
  )
}
