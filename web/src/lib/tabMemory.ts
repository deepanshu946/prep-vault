import { useEffect, useState } from 'react'

/** What each top-level tab remembers while the browser tab is open: the last page (path + query, which already carries Practice/Learn/Dashboard filters)
 * and how far it was scrolled. Coming back to a tab from another one puts the student there again. Session only: a new browser tab starts clean. */
export type Tab = '' | 'learn' | 'practice' | 'analysis' | 'mocks' | 'tests' | 'dashboard' | 'exams'
export interface Spot { to: string; y: number }

const TABS = new Set(['learn', 'practice', 'analysis', 'mocks', 'tests', 'dashboard', 'exams'])
const TAB_KEY = 'qb:tab:', STICKY_KEY = 'qb:s:'

/** The tab a path belongs to ('' is Home), or null for pages that are not tabs (account, faq, bookmarks, results, policies). */
export function tabOf(pathname: string): Tab | null {
  const seg = pathname.split('/')[1] ?? ''
  return seg === '' ? '' : TABS.has(seg) ? (seg as Tab) : null
}

export function recallTab(tab: Tab): Spot | null {
  try {
    const r = JSON.parse(sessionStorage.getItem(TAB_KEY + tab) ?? 'null')
    return r && typeof r.to === 'string' && Number.isFinite(r.y) ? { to: r.to, y: r.y } : null
  } catch { return null }
}
export const rememberTab = (tab: Tab, spot: Spot) => { try { sessionStorage.setItem(TAB_KEY + tab, JSON.stringify(spot)) } catch { /* no storage: tabs open at their start */ } }

/** Exam switch: remembered pages and filters belong to the old exam. */
export function forgetTabs() {
  try { for (const k of Object.keys(sessionStorage)) if (k.startsWith(TAB_KEY) || k.startsWith(STICKY_KEY)) sessionStorage.removeItem(k) } catch { /* nothing stored */ }
}

/** `useState` for a page's filters/sort/search that survives leaving the page and coming back (and a refresh). `key` names page + field (+ exam when it differs per exam). */
export function useSticky<T>(key: string, initial: T) {
  const k = STICKY_KEY + key
  const [v, set] = useState<T>(() => { try { const r = sessionStorage.getItem(k); return r === null ? initial : (JSON.parse(r) as T) } catch { return initial } })
  useEffect(() => { try { sessionStorage.setItem(k, JSON.stringify(v)) } catch { /* private mode: just won't persist */ } }, [k, v])
  return [v, set] as const
}

/** Scrolls to `y` once the page is tall enough (its content loads after the route changes), giving up after 1.5 s. A touch or wheel by the student cancels it. Returns the cancel. */
export function restoreScroll(y: number) {
  const t0 = performance.now()
  let id = 0
  const stop = () => { cancelAnimationFrame(id); window.removeEventListener('wheel', stop); window.removeEventListener('touchstart', stop) }
  const step = () => {
    if (document.documentElement.scrollHeight >= y + window.innerHeight || performance.now() - t0 > 1500) { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); stop(); return }
    id = requestAnimationFrame(step)
  }
  window.addEventListener('wheel', stop, { once: true, passive: true })
  window.addEventListener('touchstart', stop, { once: true, passive: true })
  step()
  return stop
}
