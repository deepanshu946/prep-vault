import { loadFont as dmSerif } from '@remotion/google-fonts/DMSerifDisplay'
import { loadFont as onest } from '@remotion/google-fonts/Onest'
import { loadFont as plexMono } from '@remotion/google-fonts/IBMPlexMono'
import { loadFont as instrumentSans } from '@remotion/google-fonts/InstrumentSans'
import { loadFont as sourceSerif } from '@remotion/google-fonts/SourceSerif4'

// Video type: DM Serif Display (big words), Onest (text, captions), IBM Plex Mono (URL, small data).
// The site's own faces (Instrument Sans, Source Serif 4) are loaded for the rebuilt product screens.
const display = dmSerif('normal', { subsets: ['latin'] }).fontFamily
dmSerif('italic', { subsets: ['latin'] })
const text = onest('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] }).fontFamily
const mono = plexMono('normal', { weights: ['400', '500', '600'], subsets: ['latin'] }).fontFamily
const siteUi = instrumentSans('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] }).fontFamily
const siteSerif = sourceSerif('normal', { weights: ['400', '500', '600'], subsets: ['latin'] }).fontFamily

export const FONT = {
  display: `"${display}", Georgia, serif`,
  text: `"${text}", system-ui, sans-serif`,
  mono: `"${mono}", ui-monospace, monospace`,
  siteUi: `"${siteUi}", system-ui, sans-serif`,
  siteSerif: `"${siteSerif}", Georgia, serif`,
  siteMono: `"${mono}", ui-monospace, monospace`,
}
