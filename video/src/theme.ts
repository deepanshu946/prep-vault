import { Easing } from 'remotion'

// Midnight Vault: deep navy stage, moonlight text, the logo's ribbon orange as the one hot colour.
// Site screens shown inside keep the site's own light theme (SITE).
export const C = {
  mid: '#0B1630',
  mid2: '#10224A',
  moon: '#F3F1EC',
  dim: 'rgba(243,241,236,.66)',
  faint: 'rgba(243,241,236,.16)',
  sky: '#9DBBE6',
  ribbon: '#F08A4B',
  ribbonDeep: '#C6502F',
  ok: '#2A7A48',
  okBright: '#5FC48A',
  bad: '#E0605A',
}

export const SITE = {
  bg: '#F5F3EE', card: '#FFFFFF', ink: '#1D1C1A', muted: '#6B6862', faint: '#9A968D', line: '#E4E0D6', line2: '#D6D1C4',
  accent: '#23508A', eosin: '#A8385A', ok: '#2A7A48', warn: '#946018', bad: '#B23A3A', nv: '#C0BBAD',
}

// Font roles; the families are loaded in fonts.ts. DISPLAY/TEXT are swapped there once the owner picks a pairing.
export const F = {
  display: 'var(--f-display)',
  text: 'var(--f-text)',
  mono: 'var(--f-mono)',
  siteUi: '"Instrument Sans", system-ui, sans-serif',
  siteSerif: '"Source Serif 4", Georgia, serif',
  siteMono: '"IBM Plex Mono", ui-monospace, monospace',
}

// The site's own easing, cubic-bezier(.2,.8,.2,1)
export const ease = Easing.bezier(0.2, 0.8, 0.2, 1)

export const FPS = 30
