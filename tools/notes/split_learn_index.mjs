// Split web/public/learn/index.json into:
//   web/public/learn/summary.json         (~1-2 KB: { version: 2, exams: { [exam]: { count } } })
//   web/public/learn/index/<exam>.json    (~15-50 KB each: { version: 2, exam, sheets })
// Run standalone anytime:  node tools/notes/split_learn_index.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
export const DEFAULT_PUB = path.resolve(HERE, '../../web/public/learn')

export function splitLearnIndex(pub = DEFAULT_PUB) {
  const manifestPath = path.join(pub, 'index.json')
  if (!fs.existsSync(manifestPath)) throw new Error(`Missing ${manifestPath}`)
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  const idxDir = path.join(pub, 'index')
  fs.mkdirSync(idxDir, { recursive: true })

  const summary = { version: 2, exams: {} }
  let totalBytes = 0
  let maxExamBytes = 0
  for (const [exam, entry] of Object.entries(manifest.exams ?? {})) {
    const sheets = entry?.sheets ?? {}
    const count = Object.keys(sheets).length
    if (!count) continue
    summary.exams[exam] = { count }
    const out = path.join(idxDir, `${exam}.json`)
    const data = JSON.stringify({ version: 2, exam, sheets }) + '\n'
    fs.writeFileSync(out, data)
    totalBytes += data.length
    if (data.length > maxExamBytes) maxExamBytes = data.length
  }

  const sumPath = path.join(pub, 'summary.json')
  const sumData = JSON.stringify(summary) + '\n'
  fs.writeFileSync(sumPath, sumData)
  return { exams: Object.keys(summary.exams).length, summaryBytes: sumData.length, totalBytes, maxExamBytes }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const stats = splitLearnIndex()
  console.log(`split ${stats.exams} exams: summary.json ${(stats.summaryBytes / 1024).toFixed(1)} KB, max per-exam ${(stats.maxExamBytes / 1024).toFixed(1)} KB (total ${(stats.totalBytes / 1024).toFixed(0)} KB)`)
}
