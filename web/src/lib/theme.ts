import { useSyncExternalStore } from 'react'
import { DEFAULT_THEME, THEMES } from './theme-data'

/** Look of the site = a theme (palette family, THEMES) x a mode ('auto' follows the device, else light / dark).
 * Both are kept in this browser and set on <html data-theme data-mode>; the palettes are CSS blocks in themes.generated.css.
 * index.html runs the same lookup before first paint so a saved choice never flashes the default. */
export { THEMES }
export type ModePref = 'auto' | 'light' | 'dark'
const T = 'qb-theme', M = 'qb-mode', EVT = 'qb-theme'
const mq = matchMedia('(prefers-color-scheme: dark)')

const read = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const write = (k: string, v: string) => { try { localStorage.setItem(k, v) } catch {} }

// Before modes existed qb-theme held 'light' | 'dark' (Paper & Ink) or one single-mode theme id: keep whatever the visitor was looking at.
if (read(M) === null && read(T)) {
  const t = read(T)!, old = t === 'light' || t === 'dark'
  write(M, old ? t : t === 'graphite' || t === 'oled' ? 'dark' : 'light')
  write(T, old ? 'ink' : t)
}

export const getTheme = () => { const t = read(T); return THEMES.some((x) => x.id === t) ? t! : DEFAULT_THEME }
export const getMode = (): ModePref => { const m = read(M); return m === 'light' || m === 'dark' ? m : 'auto' }
const resolved = () => { const m = getMode(); return m === 'auto' ? (mq.matches ? 'dark' : 'light') : m }

/** Applies the saved choice: html attributes, the phone's browser bar colour, and a nudge to every hook below. */
function apply() {
  const theme = getTheme(), mode = resolved(), r = document.documentElement
  r.dataset.theme = theme; r.dataset.mode = mode
  const bg = THEMES.find((t) => t.id === theme)![mode].bg
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = bg; m.media = '' })
  window.dispatchEvent(new Event(EVT))
}
export const setTheme = (id: string) => { write(T, id); apply() }
export const setMode = (m: ModePref) => { write(M, m); apply() }
apply()
mq.addEventListener('change', apply)
window.addEventListener('storage', apply)  // another tab changed it

const subscribe = (cb: () => void) => { window.addEventListener(EVT, cb); return () => window.removeEventListener(EVT, cb) }
export const useThemeId = () => useSyncExternalStore(subscribe, getTheme)
export const useModePref = () => useSyncExternalStore(subscribe, getMode)
export const useDark = () => useSyncExternalStore(subscribe, () => resolved() === 'dark')
