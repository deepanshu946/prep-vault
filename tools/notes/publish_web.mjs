// Export every finished sheet to the site:   node tools/notes/publish_web.mjs [--exam csir_net,gate_ph,jest,tifr_ph] [--only phy/msc-quantum-mechanics]
// For each finished sheet it writes, under web/public/learn/<exam>/:
//   Prep-Vault-<Exam>-<Subject>-<NN>-<Chapter>.pdf   the downloadable sheet (readable, so it is saved under a good name even where the download attribute is ignored)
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
import { allChapters, resolveSheetPath } from './sheetlib.mjs'
import { splitLearnIndex } from './split_learn_index.mjs'

const flag = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d)
const exams = flag('--exam', 'jee_main').split(',')
const only = flag('--only', '') ? flag('--only', '').split(',') : null
const force = process.argv.includes('--force')

const root = path.resolve(HERE, '../..'), pub = path.join(root, 'web/public/learn')
const manifestPath = path.join(pub, 'index.json')
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : { version: 1, exams: {} }
const rel = (p) => path.relative(pub, p).split(path.sep).join('/')
const size = (p) => fs.statSync(p).size

// A sheet is re-exported only when its source or the shared design code changed (PDFs are not byte-stable, so re-running would otherwise rewrite every binary).
const shared = ['base.mjs', 'covers.mjs', 'themes.mjs', 'sheetlib.mjs', 'render.mjs'].map((f) => fs.readFileSync(path.join(HERE, f), 'utf8')).join('')
// sheets that use the extra blocks (blocks.mjs, figlib.mjs) are also re-exported when those change; older sheets do not import them
const extra = ['blocks.mjs', 'figlib.mjs', 'autopage.mjs'].map((f) => fs.readFileSync(path.join(HERE, f), 'utf8')).join('')

const hashOf = (id, exam, sheetPath) => {
  const src = fs.readFileSync(sheetPath, 'utf8')
  const figPath = path.join(path.dirname(sheetPath), 'figs', `${id.replace('/', '-')}.mjs`)
  const figSrc = fs.existsSync(figPath) ? fs.readFileSync(figPath, 'utf8') : ''
  const extraTag = exam === 'jee_main' ? '' : `|${exam}`
  return createHash('sha1').update(shared + src + figSrc + (/blocks\.mjs|figlib\.mjs/.test(src) ? extra : '') + extraTag).digest('hex').slice(0, 12)
}

for (const EXAM of exams) {
  const dir = path.join(pub, EXAM)
  const chapters = allChapters(EXAM)
  const order = new Map(chapters.map((c, i) => [c.id, i]))
  const available = chapters.map((c) => ({ id: c.id, sheetPath: resolveSheetPath(c.id, EXAM) })).filter((x) => x.sheetPath)
  const ids = available.map((x) => x.id)
  const sheets = (manifest.exams[EXAM] ??= { sheets: {} }).sheets

  fs.mkdirSync(dir, { recursive: true })
  for (const { id, sheetPath } of available) {
    if (only && !only.includes(id)) continue
    const hash = hashOf(id, EXAM, sheetPath)
    if (!force && sheets[id]?.hash === hash && fs.existsSync(path.join(pub, sheets[id].pdf))) { console.log(`${EXAM}:${id}: unchanged`); continue }
    const { sheet, theme, b, htmlPath, pdfPath } = await writeHtml(id, { exam: EXAM })
    printPdf(htmlPath, pdfPath)
    const pages = Number(execFileSync('pdfinfo', [pdfPath], { encoding: 'utf8' }).match(/Pages:\s+(\d+)/)[1])
    if (pages !== b.total) throw new Error(`${EXAM}:${id}: the PDF has ${pages} pages but the sheet defines ${b.total}; run build_sheet.mjs and fix the overflow first`)

    const nice = readableName(sheet.meta).replace(/\s*&\s*/g, ' and ').replace(/\s+-\s+|\s+/g, '-')
    const slug = id.replace('/', '-')
    const pdf = path.join(dir, `${nice}.pdf`), imgs = path.join(dir, slug)
    fs.rmSync(path.join(dir, `${slug}.pdf`), { force: true }); fs.rmSync(path.join(dir, `${slug}-pages.zip`), { force: true })
    fs.rmSync(imgs, { recursive: true, force: true }); fs.mkdirSync(imgs, { recursive: true })
    fs.copyFileSync(pdfPath, pdf)
    execFileSync('pdftoppm', ['-r', '180', '-png', pdfPath, path.join(imgs, 'p')])
    const pngs = fs.readdirSync(imgs).filter((f) => /^p-\d+\.png$/.test(f)).sort((a, c) => parseInt(a.slice(2)) - parseInt(c.slice(2)))
    for (const f of pngs) {
      const png = path.join(imgs, f), webp = path.join(imgs, f.replace(/\.png$/, '.webp'))
      execFileSync('cwebp', ['-quiet', '-q', '80', png, '-o', webp])
      fs.rmSync(png, { force: true })
    }
    execFileSync('pdftoppm', ['-r', '36', '-jpeg', '-jpegopt', 'quality=72', '-f', '1', '-l', '1', '-singlefile', pdfPath, path.join(imgs, 'thumb')])
    const files = fs.readdirSync(imgs).filter((f) => /^p-\d+\.webp$/.test(f)).sort((a, c) => parseInt(a.slice(2)) - parseInt(c.slice(2)))
    const zip = path.join(dir, `${nice}-pages.zip`)
    fs.rmSync(zip, { force: true })
    // inside the zip every image carries the chapter name, so a folder of pages from several chapters stays sorted
    const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'sheet-'))
    const staged = files.map((f) => { const to = path.join(stage, `${readableName(sheet.meta)} - page ${parseInt(f.slice(2))}${path.extname(f)}`); fs.copyFileSync(path.join(imgs, f), to); return to })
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
    console.log(`${EXAM}:${id}: ${pages} pages, pdf ${(size(pdf) / 1024).toFixed(0)} KB, images ${(files.reduce((n, f) => n + size(path.join(imgs, f)), 0) / 1024).toFixed(0)} KB`)
  }
  // keep manifest order = syllabus order, drop entries whose sheet file is gone
  manifest.exams[EXAM].sheets = Object.fromEntries(Object.entries(sheets).filter(([id]) => ids.includes(id)).sort(([a], [c]) => (order.get(a) ?? 0) - (order.get(c) ?? 0)))
  console.log(`prepared ${EXAM}: ${Object.keys(manifest.exams[EXAM].sheets).length} sheets`)
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + '\n')
const split = splitLearnIndex(pub)
console.log(`wrote ${rel(manifestPath)} + summary.json (${(split.summaryBytes / 1024).toFixed(1)} KB) + ${split.exams} per-exam indexes (max ${(split.maxExamBytes / 1024).toFixed(1)} KB)`)
