// Build one chapter sheet and check it:   node tools/notes/build_sheet.mjs phy/kinematics [--theme plum] [--dpi 80]
// Writes tools/notes/out/<subject>-<chapter>.{html,pdf} and -p-N.png (read the PNGs: that is the visual check).
// Prints a report: page count, formula cards, sections with pages, per-page fill, and WARN lines for text that would be cut off.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { doc } from './base.mjs'
import { coverB, COVER_CSS } from './covers.mjs'
import { loadSheet, build } from './sheetlib.mjs'

const args = process.argv.slice(2)
const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d)
const id = args.find((a) => !a.startsWith('--') && a.includes('/'))
if (!id) { console.error('usage: node tools/notes/build_sheet.mjs <subject>/<chapter> [--theme id] [--dpi n]'); process.exit(2) }

const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, 'out')
fs.mkdirSync(out, { recursive: true })
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const sheet = await loadSheet(id)
const theme = flag('--theme', sheet.theme)
const b = build(sheet, theme)
const name = id.replace('/', '-'), htmlPath = path.join(out, `${name}.html`), pdfPath = path.join(out, `${name}.pdf`)

// measuring script: for each content page, how far down the content reaches versus where the footer starts
const probe = `<script>document.fonts.ready.then(function(){var r=[].map.call(document.querySelectorAll('.page'),function(p,i){var f=p.querySelector('.pf'),lim=f.offsetTop-4,used=0;[].forEach.call(p.children,function(e){if(e.classList.contains('pf')||e.classList.contains('topbar'))return;used=Math.max(used,e.offsetTop+e.offsetHeight)});var bx=0,nb=0;[].forEach.call(p.querySelectorAll('.box'),function(e){bx+=e.offsetHeight;nb++});return{page:i+2,limit:lim,used:used,top:p.querySelector('.topbar').offsetHeight,box:bx,nbox:nb}});document.body.setAttribute('data-m',JSON.stringify(r))})</script>`
fs.writeFileSync(htmlPath, doc(`${sheet.meta.title} (${theme})`, [coverB(theme, b.cover), ...b.pages].join('')).replace('</style>', `${COVER_CSS}</style>`).replace('</body>', `${probe}</body>`))

execFileSync(CHROME, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdfPath}`, `file://${htmlPath}`], { stdio: 'ignore' })
const dom = execFileSync(CHROME, ['--headless', '--disable-gpu', '--virtual-time-budget=5000', '--dump-dom', `file://${htmlPath}`], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] })
const m = dom.match(/data-m="([^"]*)"/)
const fill = m ? JSON.parse(m[1].replace(/&quot;/g, '"')).filter((x) => x.page >= 2) : []
execFileSync('pdftoppm', ['-r', flag('--dpi', '80'), '-png', pdfPath, path.join(out, `${name}-p`)])
const pdfPages = Number(execFileSync('pdfinfo', [pdfPath], { encoding: 'utf8' }).match(/Pages:\s+(\d+)/)[1])

console.log(`\n${id}  theme=${theme}  title="${sheet.meta.title}"`)
console.log(`pdf: ${pdfPath}  (${pdfPages} pages; expected ${b.total})`)
console.log(`formula cards: ${b.formulas}   tagged PYQs: ${sheet.meta.tagged} in ${sheet.meta.papers} papers (${sheet.meta.years})`)
console.log('contents:', b.sections.map(([t, p]) => `${t} (p${p})`).join(' · '))
let warn = 0
const W = (s) => { warn++; console.log('WARN', s) }
if (pdfPages !== b.total) W(`PDF has ${pdfPages} pages but the sheet defines ${b.total}: a page overflowed onto a new sheet or a section is empty`)
for (const p of fill) {
  const room = p.limit - p.top, pct = Math.round(((p.used - p.top) / room) * 100)
  const tips = Math.round((p.box / (p.used - p.top)) * 100)
  console.log(`page ${p.page}: content fills ${pct}% (used ${p.used}px of ${p.limit}px); ${p.nbox} tip box(es) = ${tips}% of the content`)
  if (p.used > p.limit) W(`page ${p.page} overflows by ${p.used - p.limit}px: text is cut off above the footer. Shorten or move content to another page`)
  else if (pct < 80) W(`page ${p.page} is only ${pct}% full: add content from the brief or rebalance sections`)
  // tips (Key idea / Trap / shortcut / how-it-is-asked) go in between the formulas, but formulas and concepts must dominate
  if (p.nbox === 0) W(`page ${p.page} has no tip box: add a Key idea, Trap or shortcut between the formulas`)
  else if (tips > 28) W(`page ${p.page}: tips take ${tips}% of the content; cut or shorten them so formulas and concepts dominate (aim for 10 to 25%)`)
}
if (!fill.length) W('could not measure page fill (script did not run)')
const have = (t) => b.sections.some(([s]) => s.toLowerCase().includes(t))
if (!have('worked example')) W('no "Worked examples" section (the cover promises one)')
if (!have('checklist')) W('no "Last-minute checklist" section (the cover promises one)')
if (b.total < 4 || b.total > 6) W(`${b.total} pages in total: the standard is cover + 3 to 4 content pages (a 5th only if the brief truly needs it)`)
console.log(warn ? `\n${warn} warning(s). Fix, rebuild, then read every PNG: ${out}/${name}-p-N.png` : `\nOK. Now read every PNG: ${out}/${name}-p-N.png`)
