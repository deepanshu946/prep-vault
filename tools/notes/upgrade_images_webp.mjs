// Batch-upgrade all existing Learn viewer images from 110 DPI JPEG -> 180 DPI WebP (q=80).
// Keeps PDFs, ZIPs, and thumb.jpg untouched. Deletes old p-*.jpg after writing p-*.webp.
// Updates web/public/learn/index.json and regenerates summary.json + index/<exam>.json.
// Usage: node tools/notes/upgrade_images_webp.mjs [--concurrency 8] [--exam gate_cs]
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { splitLearnIndex, DEFAULT_PUB } from './split_learn_index.mjs'

const execFileP = promisify(execFile)
const flag = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d)
const concurrency = Number(flag('--concurrency', '8'))
const onlyExam = flag('--exam', '')

const pub = DEFAULT_PUB
const manifestPath = path.join(pub, 'index.json')
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))

const jobs = []
for (const [exam, entry] of Object.entries(manifest.exams ?? {})) {
  if (onlyExam && exam !== onlyExam) continue
  for (const [id, sheet] of Object.entries(entry.sheets ?? {})) {
    if (!sheet.pdf || !sheet.thumb) continue
    const pdfPath = path.join(pub, sheet.pdf)
    const imgsDir = path.dirname(path.join(pub, sheet.thumb))
    if (!fs.existsSync(pdfPath) || !fs.existsSync(imgsDir)) continue
    jobs.push({ exam, id, sheet, pdfPath, imgsDir })
  }
}

console.log(`Upgrading ${jobs.length} sheets to 180 DPI WebP (q=80) with concurrency=${concurrency}...`)
let done = 0, skipped = 0, oldBytes = 0, newBytes = 0
const started = Date.now()
const rel = (p) => path.relative(pub, p).split(path.sep).join('/')

async function runJob(job) {
  const { imgsDir, pdfPath, sheet } = job
  const existingWebp = fs.readdirSync(imgsDir).filter((f) => /^p-\d+\.webp$/.test(f)).sort((a, b) => parseInt(a.slice(2)) - parseInt(b.slice(2)))
  const existingJpg = fs.readdirSync(imgsDir).filter((f) => /^p-\d+\.jpg$/.test(f))

  if (existingWebp.length === sheet.pages && existingJpg.length === 0) {
    sheet.images = existingWebp.map((f) => rel(path.join(imgsDir, f)))
    skipped++
    done++
    return
  }

  for (const f of existingJpg) {
    try { oldBytes += fs.statSync(path.join(imgsDir, f)).size } catch {}
  }

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pv-webp-'))
  try {
    await execFileP('pdftoppm', ['-r', '180', '-png', pdfPath, path.join(tmp, 'p')])
    const pngs = fs.readdirSync(tmp).filter((f) => /^p-\d+\.png$/.test(f)).sort((a, b) => parseInt(a.slice(2)) - parseInt(b.slice(2)))
    const outFiles = []
    for (const f of pngs) {
      const base = f.replace(/\.png$/, '.webp')
      const out = path.join(imgsDir, base)
      await execFileP('cwebp', ['-quiet', '-q', '80', path.join(tmp, f), '-o', out])
      newBytes += fs.statSync(out).size
      outFiles.push(base)
    }
    for (const f of existingJpg) {
      fs.rmSync(path.join(imgsDir, f), { force: true })
    }
    sheet.images = outFiles.map((f) => rel(path.join(imgsDir, f)))
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }

  done++
  if (done % 25 === 0 || done === jobs.length) {
    const elapsed = ((Date.now() - started) / 1000).toFixed(1)
    console.log(`[${done}/${jobs.length}] skipped=${skipped} elapsed=${elapsed}s old=${(oldBytes / 1048576).toFixed(1)}MB new=${(newBytes / 1048576).toFixed(1)}MB`)
  }
}

let idx = 0
async function worker() {
  while (idx < jobs.length) {
    const job = jobs[idx++]
    await runJob(job)
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()))

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + '\n')
const split = splitLearnIndex(pub)
const elapsed = ((Date.now() - started) / 1000).toFixed(1)
console.log(`Done in ${elapsed}s! ${jobs.length} sheets (${skipped} skipped).`)
console.log(`Viewer images: ${(oldBytes / 1048576).toFixed(1)} MB JPEG (110 DPI) -> ${(newBytes / 1048576).toFixed(1)} MB WebP (180 DPI)`)
console.log(`Rebuilt summary.json (${(split.summaryBytes / 1024).toFixed(1)} KB) + ${split.exams} per-exam indexes.`)
