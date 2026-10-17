// Export every finished sheet to the site:   node tools/notes/publish_web.mjs [--only phy/kinematics,phy/gravitation]
// For each tools/notes/sheets/<subject>-<chapter>.mjs it writes, under web/public/learn/jee_main/:
//   Prep-Vault-JEE-Main-<Subject>-<NN>-<Chapter>.pdf   the downloadable sheet (readable, so it is saved under a good name even where the download attribute is ignored)
//   ...-pages.zip                      the page images, for "download as images"
//   <subject>-<chapter>/p-N.jpg        page images shown in the viewer (page 1 is the cover), and thumb.jpg for the hub card
// and web/public/learn/index.json: the manifest the Learn tab reads (title, pages, topics with page numbers, colours, file paths, sizes).
// The sheets are free for everyone: they are plain static files, there is no paywall or sign-in around them.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { writeHtml, printPdf, readableName, HERE } from './render.mjs'
import { THEMES } from './themes.mjs'
import { allChapters } from './sheetlib.mjs'

const EXAM = 'jee_main'
const root = path.resolve(HERE, '../..'), pub = path.join(root, 'web/public/learn'), dir = path.join(pub, EXAM)
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null

const ids = fs.readdirSync(path.join(HERE, 'sheets')).filter((f) => f.endsWith('.mjs')).map((f) => f.replace(/\.mjs$/, '').replace('-', '/')).sort()
const order = new Map(allChapters().map((c, i) => [c.id, i]))
const manifestPath = path.join(pub, 'index.json')
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : { version: 1, exams: {} }
const sheets = (manifest.exams[EXAM] ??= { sheets: {} }).sheets
const rel = (p) => path.relative(pub, p).split(path.sep).join('/')
const size = (p) => fs.statSync(p).size

// A sheet is re-exported only when its source or the shared design code changed (PDFs are not byte-stable, so re-running would otherwise rewrite every binary).
const shared = ['base.mjs', 'covers.mjs', 'themes.mjs', 'sheetlib.mjs'].map((f) => fs.readFileSync(path.join(HERE, f), 'utf8')).join('')
// sheets that use the extra blocks (blocks.mjs, figlib.mjs) are also re-exported when those change; older sheets do not import them
const extra = ['blocks.mjs', 'figlib.mjs'].map((f) => fs.readFileSync(path.join(HERE, f), 'utf8')).join('')
const hashOf = (id) => {
  const src = fs.readFileSync(path.join(HERE, 'sheets', `${id.replace('/', '-')}.mjs`), 'utf8')
  return createHash('sha1').update(shared + src + (/blocks\.mjs|figlib\.mjs/.test(src) ? extra : '')).digest('hex').slice(0, 12)
}
const force = process.argv.includes('--force')

fs.mkdirSync(dir, { recursive: true })
for (const id of ids) {
  if (only && !only.includes(id)) continue
  const hash = hashOf(id)
  if (!force && sheets[id]?.hash === hash && fs.existsSync(path.join(pub, sheets[id].pdf))) { console.log(`${id}: unchanged`); continue }
  const { sheet, theme, b, name, htmlPath, pdfPath } = await writeHtml(id)
  printPdf(htmlPath, pdfPath)
  const pages = Number(execFileSync('pdfinfo', [pdfPath], { encoding: 'utf8' }).match(/Pages:\s+(\d+)/)[1])
  if (pages !== b.total) throw new Error(`${id}: the PDF has ${pages} pages but the sheet defines ${b.total}; run build_sheet.mjs and fix the overflow first`)

  const nice = readableName(sheet.meta).replace(/\s*&\s*/g, ' and ').replace(/\s+-\s+|\s+/g, '-')
  const pdf = path.join(dir, `${nice}.pdf`), imgs = path.join(dir, name)
  fs.rmSync(path.join(dir, `${name}.pdf`), { force: true }); fs.rmSync(path.join(dir, `${name}-pages.zip`), { force: true })
  fs.rmSync(imgs, { recursive: true, force: true }); fs.mkdirSync(imgs, { recursive: true })
  fs.copyFileSync(pdfPath, pdf)
  execFileSync('pdftoppm', ['-r', '110', '-jpeg', '-jpegopt', 'quality=82', pdfPath, path.join(imgs, 'p')])
  execFileSync('pdftoppm', ['-r', '36', '-jpeg', '-jpegopt', 'quality=72', '-f', '1', '-l', '1', '-singlefile', pdfPath, path.join(imgs, 'thumb')])
  const files = fs.readdirSync(imgs).filter((f) => /^p-\d+\.jpg$/.test(f)).sort((a, c) => parseInt(a.slice(2)) - parseInt(c.slice(2)))
  const zip = path.join(dir, `${nice}-pages.zip`)
  fs.rmSync(zip, { force: true })
  // inside the zip every image carries the chapter name, so a folder of pages from several chapters stays sorted
  const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'sheet-'))
  const staged = files.map((f) => { const to = path.join(stage, `${readableName(sheet.meta)} - page ${parseInt(f.slice(2))}.jpg`); fs.copyFileSync(path.join(imgs, f), to); return to })
  execFileSync('zip', ['-qj', zip, ...staged])
  fs.rmSync(stage, { recursive: true })

  const t = THEMES[theme]
  sheets[id] = {
    title: sheet.meta.title, no: sheet.meta.chapterNo, subject: sheet.meta.subjectId, chapter: sheet.meta.chapterId,
    hash, pages, formulas: b.formulas, topics: b.sections, refs: sheet.meta.refs, updated: sheet.meta.updated,
    theme, colors: { acc: t.acc, dark: t.dark, soft: t.soft, tint: t.tint },
    pdf: rel(pdf), pdfBytes: size(pdf), zip: rel(zip), zipBytes: size(zip),
    images: files.map((f) => rel(path.join(imgs, f))), thumb: rel(path.join(imgs, 'thumb.jpg')),
  }
  console.log(`${id}: ${pages} pages, pdf ${(size(pdf) / 1024).toFixed(0)} KB, images ${(files.reduce((n, f) => n + size(path.join(imgs, f)), 0) / 1024).toFixed(0)} KB`)
}
// keep manifest order = syllabus order, drop entries whose sheet file is gone
manifest.exams[EXAM].sheets = Object.fromEntries(Object.entries(sheets).filter(([id]) => ids.includes(id)).sort(([a], [c]) => (order.get(a) ?? 0) - (order.get(c) ?? 0)))
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + '\n')
console.log(`wrote ${rel(manifestPath)} with ${Object.keys(manifest.exams[EXAM].sheets).length} sheets`)
