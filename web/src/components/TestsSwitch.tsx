import { useEffect } from 'react'
import { Link } from 'react-router'

const KEY = 'qb:tests-tab'
type Which = 'mocks' | 'tests'

/** Where the phone's "Tests" tab opens: the one of the two pages the student used last (Mock tests until they have used either). */
export function testsHome(): string {
  try { return localStorage.getItem(KEY) === 'tests' ? '/tests' : '/mocks' } catch { return '/mocks' }
}

/** Phone only: Mock tests (past papers) and Test series (ready-made tests) share the one "Tests" tab, and this switch sits on top of both. */
export function TestsSwitch({ cur }: { cur: Which }) {
  useEffect(() => { try { localStorage.setItem(KEY, cur) } catch { /* the tab just opens on Mock tests */ } }, [cur])
  const item = (k: Which, to: string, label: string, sub: string) => (
    <Link to={to} className={cur === k ? 'on' : ''} aria-current={cur === k ? 'page' : undefined} replace>
      <b>{label}</b><span>{sub}</span>
    </Link>
  )
  return (
    <nav className="tests-switch" aria-label="Tests">
      {item('mocks', '/mocks', 'Mock tests', 'Past papers')}
      {item('tests', '/tests', 'Test series', 'Ready-made')}
    </nav>
  )
}
