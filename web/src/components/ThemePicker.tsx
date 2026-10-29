import { THEMES, setMode, setTheme, useDark, useModePref, useThemeId } from '../lib/theme'

const MODES = [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']] as const

/** Appearance (Auto / Light / Dark) and the theme palettes, each swatch shown in the mode that is on screen. Used by the header theme button and the Settings page. */
export function ThemePicker() {
  const mode = useModePref(), theme = useThemeId(), dark = useDark()
  return (
    <div className="th-picker">
      <div className="th-label">Appearance</div>
      <div className="seg th-seg" role="radiogroup" aria-label="Appearance">
        {MODES.map(([m, label]) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{label}</button>
        ))}
      </div>
      <div className="th-label">Themes</div>
      <div className="th-grid" role="radiogroup" aria-label="Theme">
        {THEMES.map((t) => {
          const p = dark ? t.dark : t.light
          return (
            <button key={t.id} type="button" role="radio" aria-checked={theme === t.id} className="th-sw" onClick={() => setTheme(t.id)}>
              <span className="th-dots"><i style={{ background: p.bg }} /><i style={{ background: p.surface }} /><i style={{ background: p.accent }} /></span>
              <span>{t.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
