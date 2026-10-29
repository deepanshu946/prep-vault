// Render the figures of one figure module to PNG so they can be checked at their real printed size:
//   node tools/notes/preview/fig_preview.mjs phy-electrostatics        (module: tools/notes/sheets/figs/<name>.mjs; every string export is one figure)
// Names ending in _s are drawn at 58 mm wide (a third of a row), all others at 90 mm (half a row). Output: tools/notes/out/figs-<name>-N.png
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { doc } from '../base.mjs'
import { themeVars } from '../themes.mjs'
import { EXTRA_CSS } from '../blocks.mjs'
import { printPdf, OUT } from '../render.mjs'

const name = process.argv[2]
if (!name) { console.error('usage: node tools/notes/preview/fig_preview.mjs <figure-module-name>'); process.exit(2) }
const mod = await import(`../sheets/figs/${name}.mjs`)
const cards = Object.entries(mod).filter(([, v]) => typeof v === 'string').map(([k, v]) => `<div style="width:${/_s$/.test(k) ? 58 : /_w$/.test(k) ? 180 : 90}mm"><div class="fcn">${k}</div>${v}</div>`)
fs.mkdirSync(OUT, { recursive: true })
const html = doc(name, `<section class="page" style="${themeVars('ocean')};height:auto"><div style="display:flex;flex-wrap:wrap;gap:5mm;align-items:flex-start">${cards.join('')}</div></section>`).replace('</style>', `${EXTRA_CSS}.fcn{font:700 7pt sans-serif;color:#999;margin-bottom:1mm}</style>`)
const file = path.join(OUT, `figs-${name}.html`), pdf = path.join(OUT, `figs-${name}.pdf`)
fs.writeFileSync(file, html)
printPdf(file, pdf)
for (const f of fs.readdirSync(OUT)) if (f.startsWith(`figs-${name}-`) && f.endsWith('.png')) fs.rmSync(path.join(OUT, f))
execFileSync('pdftoppm', ['-r', '75', '-png', pdf, path.join(OUT, `figs-${name}`)])
console.log(`${cards.length} figures -> ${OUT}/figs-${name}-*.png`)
