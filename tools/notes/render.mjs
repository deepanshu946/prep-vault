// Shared by build_sheet.mjs (check one sheet) and publish_web.mjs (export every finished sheet): sheet -> HTML -> PDF with headless Chrome.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { doc } from './base.mjs'
import { renderCover, COVER_CSS } from './covers.mjs'
import { EXTRA_CSS } from './blocks.mjs'
import { loadSheet, build } from './sheetlib.mjs'

export const HERE = path.dirname(fileURLToPath(import.meta.url))
export const OUT = path.join(HERE, 'out')
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

/** "Prep Vault - JEE Main - Physics - 02 Kinematics": the PDF's title, the stored file name and (with .pdf) the name a download is saved under. */
export const readableName = (m) => `Prep Vault - ${m.exam} - ${m.subject} - ${m.num} ${m.title}`.replace(/[\\/:*?"<>|]/g, '')

/** Build one sheet and write its HTML (exam cover + content pages). `probe` is an optional <script> injected before </body> (the page-fill check). */
export async function writeHtml(id, { exam = 'jee_main', theme, probe = '' } = {}) {
  fs.mkdirSync(OUT, { recursive: true })
  const sheet = await loadSheet(id, exam)
  const th = theme ?? sheet.theme
  const b = build(sheet, th)
  const prefix = exam === 'jee_main' ? '' : `${exam}-`
  const name = `${prefix}${id.replace('/', '-')}`, htmlPath = path.join(OUT, `${name}.html`)
  const m = sheet.meta
  fs.writeFileSync(htmlPath, doc(`${readableName(m)}`.replace(/&/g, '&amp;'), [renderCover(exam, th, b.cover), ...b.pages].join('')).replace('</style>', `${COVER_CSS}${EXTRA_CSS}</style>`).replace('</body>', `${probe}</body>`))
  return { sheet, theme: th, b, name, htmlPath, pdfPath: path.join(OUT, `${name}.pdf`) }
}

export const printPdf = (htmlPath, pdfPath) =>
  execFileSync(CHROME, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdfPath}`, `file://${htmlPath}`], { stdio: 'ignore' })

export const dumpDom = (htmlPath) =>
  execFileSync(CHROME, ['--headless', '--disable-gpu', '--virtual-time-budget=5000', '--dump-dom', `file://${htmlPath}`], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] })
