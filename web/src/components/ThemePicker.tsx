import { THEMES, setPref, useThemePref } from '../lib/theme'

const MODES = [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']] as const
const DEFAULT = { bg: '#F5F3EE', surface: '#FFFEFB', accent: '#23508A', bgDark: '#141312', surfaceDark: '#1C1B19', accentDark: '#8DB3E3' }

/** Appearance (Auto / Light / Dark for the default palette) and the named themes. Used by the header theme button and the Settings page. */
export function ThemePicker() {
  const pref = useThemePref()
  const isDefault = MODES.some(([m]) => m === pref)
  return (
    <div className="th-picker">
      <div className="th-label">Appearance</div>
      <div className="seg th-seg" role="radiogroup" aria-label="Appearance">
        {MODES.map(([m, label]) => (
          <button key={m} type="button" role="radio" aria-checked={pref === m} className={pref === m ? 'on' : ''} onClick={() => setPref(m)}>{label}</button>
        ))}
      </div>
      <div className="th-label">Themes</div>
      <div className="th-grid" role="radiogroup" aria-label="Theme">
        <button type="button" role="radio" aria-checked={isDefault} className="th-sw" onClick={() => !isDefault && setPref('auto')}>
          <span className="th-dots">
            <i style={{ background: DEFAULT.bg }} /><i style={{ background: DEFAULT.accent }} /><i style={{ background: DEFAULT.bgDark }} /><i style={{ background: DEFAULT.accentDark }} />
          </span>
          <span>Paper &amp; Ink</span>
        </button>
        {THEMES.map((t) => (
          <button key={t.id} type="button" role="radio" aria-checked={pref === t.id} className="th-sw" onClick={() => setPref(t.id)}>
            <span className="th-dots"><i style={{ background: t.bg }} /><i style={{ background: t.surface }} /><i style={{ background: t.accent }} /></span>
            <span>{t.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
