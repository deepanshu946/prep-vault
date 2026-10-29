// Palettes live in themes.json (edit there, then `npm run themes` regenerates themes.generated.css and checks contrast).
import data from './themes.json'

export interface Swatch { bg: string; surface: string; accent: string; ink: string }
export interface ThemeDef { id: string; name: string; light: Swatch; dark: Swatch }

const swatch = (p: Swatch): Swatch => ({ bg: p.bg, surface: p.surface, accent: p.accent, ink: p.ink })
export const THEMES: ThemeDef[] = data.themes.map((t) => ({ id: t.id, name: t.name, light: swatch(t.light), dark: swatch(t.dark) }))
export const DEFAULT_THEME: string = data.default
