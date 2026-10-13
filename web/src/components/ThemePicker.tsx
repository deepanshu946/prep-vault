import { useEffect, useState } from 'react'
import { THEMES, getThemeChoice, setTheme, type ThemeChoice } from '../lib/theme'

/** The current theme choice, kept in step when any picker on the page changes it. */
export function useThemeChoice() {
  const [c, setC] = useState<ThemeChoice>(getThemeChoice)
  useEffect(() => {
    const on = () => setC(getThemeChoice())
    window.addEventListener('qb-theme', on)
    return () => window.removeEventListener('qb-theme', on)
  }, [])
  return c
}

/** "Match my device" plus the five palettes, each shown as its own little swatch. `compact`: one row of round swatches (menus). */
export function ThemePicker({ compact = false, onPick }: { compact?: boolean; onPick?: () => void }) {
  const choice = useThemeChoice()
  const pick = (c: ThemeChoice) => { setTheme(c); onPick?.() }
  const opts: { id: ThemeChoice; name: string; blurb: string; swatch: readonly [string, string] }[] = [
    { id: 'system', name: 'Match device', blurb: 'Paper by day, Night when your device is dark', swatch: ['#FFFFFF', '#161922'] },
    ...THEMES.map((t) => ({ id: t.id as ThemeChoice, name: t.name, blurb: t.blurb, swatch: t.swatch })),
  ]
  if (compact) return (
    <div className="theme-row" role="radiogroup" aria-label="Theme">
      {opts.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={choice === o.id} className="theme-dot" title={`${o.name}: ${o.blurb}`} aria-label={o.name}
          style={{ '--a': o.swatch[0], '--b': o.swatch[1] } as React.CSSProperties} onClick={() => pick(o.id)} />
      ))}
    </div>
  )
  return (
    <div className="theme-grid" role="radiogroup" aria-label="Theme">
      {opts.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={choice === o.id} className="theme-card" onClick={() => pick(o.id)}>
          <span className="theme-sw" style={{ '--a': o.swatch[0], '--b': o.swatch[1] } as React.CSSProperties} aria-hidden="true"><i /><i /><i /></span>
          <span className="theme-txt"><b>{o.name}</b><small>{o.blurb}</small></span>
          <span className={`bub sm${choice === o.id ? ' on' : ''}`} aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}
