/** Site themes. The student's choice is kept in this browser; 'system' follows the device (Paper by day, Night when the OS is dark).
 * The root gets data-theme=<name> (the palette) and data-mode=light|dark (for rules that only care which side it is). */
export const THEMES = [
  { id: 'paper', name: 'Paper', mode: 'light', blurb: 'Ink blue on cool white', swatch: ['#FFFFFF', '#2B44C4'], bar: '#F6F7F9' },
  { id: 'night', name: 'Night', mode: 'dark', blurb: 'Blue-black, soft blue and marigold', swatch: ['#161922', '#8FA3FF'], bar: '#0E1015' },
  { id: 'sepia', name: 'Sepia', mode: 'light', blurb: 'Warm paper for long sessions', swatch: ['#FBF7EE', '#1D6A66'], bar: '#F2ECDF' },
  { id: 'forest', name: 'Forest', mode: 'dark', blurb: 'Deep green with mint', swatch: ['#13201B', '#6BD6A6'], bar: '#0D1512' },
  { id: 'espresso', name: 'Espresso', mode: 'dark', blurb: 'Black and roasted brown', swatch: ['#1A1613', '#C8956A'], bar: '#110E0C' },
] as const
export type ThemeId = (typeof THEMES)[number]['id']
export type ThemeChoice = ThemeId | 'system'

const KEY = 'qb-theme'
const LEGACY: Record<string, ThemeId> = { light: 'paper', dark: 'night' }
const valid = (t: string | null): t is ThemeId => THEMES.some((x) => x.id === t)

export function getThemeChoice(): ThemeChoice {
  try {
    const t = localStorage.getItem(KEY)
    if (t && LEGACY[t]) return LEGACY[t]
    if (valid(t)) return t
  } catch { /* storage blocked: follow the device */ }
  return 'system'
}

const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches
/** The palette actually showing right now. */
export const activeTheme = (): ThemeId => { const c = getThemeChoice(); return c === 'system' ? (systemDark() ? 'night' : 'paper') : c }
export const isDark = () => THEMES.find((t) => t.id === activeTheme())!.mode === 'dark'

function apply(choice: ThemeChoice) {
  const r = document.documentElement
  if (choice === 'system') { delete r.dataset.theme; delete r.dataset.mode }
  else { r.dataset.theme = choice; r.dataset.mode = THEMES.find((t) => t.id === choice)!.mode }
  const bar = THEMES.find((t) => t.id === activeTheme())!.bar
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = bar })
}

export function setTheme(choice: ThemeChoice) {
  apply(choice)
  try { choice === 'system' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, choice) } catch { /* private mode: lasts this visit */ }
  window.dispatchEvent(new Event('qb-theme'))
}

try { const c = getThemeChoice(); if (c !== 'system') apply(c) } catch { /* no DOM (tests) */ }
