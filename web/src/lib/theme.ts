import { useSyncExternalStore } from 'react'
import { THEMES } from './theme-data'

/** Look of the site. 'auto' follows the device; 'light' / 'dark' are the default Paper & Ink palette; any other value is one of THEMES
 * (palettes live in styles.css as :root[data-theme="<id>"]). The choice is kept in this browser. */
export { THEMES }
export type ThemePref = 'auto' | 'light' | 'dark' | string
const KEY = 'qb-theme', EVT = 'qb-theme'
const named = (p: string | null) => THEMES.find((t) => t.id === p)
const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches

export function getPref(): ThemePref {
  try { const t = localStorage.getItem(KEY); if (t === 'light' || t === 'dark' || named(t)) return t as ThemePref } catch {}
  return 'auto'
}
export const isDark = () => { const p = getPref(); return p === 'auto' ? systemDark() : p === 'dark' || !!named(p)?.dark }

/** Tints the phone's browser bar to match; 'auto' puts back the light/dark pair from index.html. */
function paintBar(p: ThemePref) {
  const bg = p === 'light' ? '#F5F3EE' : p === 'dark' ? '#141312' : named(p)?.bg
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    m.dataset.c ??= m.content; m.dataset.m ??= m.media
    m.content = bg ?? m.dataset.c; m.media = bg ? '' : m.dataset.m
  })
}
function apply(p: ThemePref) {
  const r = document.documentElement
  if (p === 'auto') delete r.dataset.theme; else r.dataset.theme = p
  paintBar(p)
}
export function setPref(p: ThemePref) {
  apply(p)
  try { p === 'auto' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, p) } catch {}
  window.dispatchEvent(new Event(EVT))
}
apply(getPref())

const subscribe = (cb: () => void) => {
  const mq = matchMedia('(prefers-color-scheme: dark)')
  window.addEventListener(EVT, cb); mq.addEventListener('change', cb)
  return () => { window.removeEventListener(EVT, cb); mq.removeEventListener('change', cb) }
}
export const useThemePref = () => useSyncExternalStore(subscribe, getPref)
export const useDark = () => useSyncExternalStore(subscribe, isDark)
