#!/usr/bin/env node
// Zero-token parallel wave builder for PrepVault cheat sheets.
// Runs build_sheet.mjs --quiet across multiple chapters and prints ONLY a compact pass/fail table
// plus exact WARN lines for chapters that need a fix turn.
//
// Usage:
//   node tools/notes/batch_build.mjs --exam gate_ee ee/ee-electric-circuits ee/ee-control-systems [--concurrency 4] [--dpi 70] [--no-grid]
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const execFileAsync = promisify(execFile)
const here = path.dirname(fileURLToPath(import.meta.url))
const buildScript = path.join(here, 'build_sheet.mjs')

const args = process.argv.slice(2)
const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d)
const exam = flag('--exam', 'jee_main')
const dpi = flag('--dpi', '70')
const concurrency = Math.max(1, Number(flag('--concurrency', '4')))
const noGrid = args.includes('--no-grid')
const noLayer2 = args.includes('--no-layer2')
const chapters = args.filter((a, i) => !a.startsWith('--') && a.includes('/') && !args[i - 1]?.startsWith('--'))

if (!chapters.length) {
  console.error('usage: node tools/notes/batch_build.mjs --exam <id> <subj/ch> [<subj/ch> ...] [--concurrency 4] [--dpi 70] [--no-grid]')
  process.exit(2)
}

async function buildOne(id) {
  const cmdArgs = [buildScript, id, '--exam', exam, '--dpi', dpi, '--quiet']
  if (noGrid) cmdArgs.push('--no-grid')
  if (noLayer2) cmdArgs.push('--no-layer2')
  try {
    const { stdout } = await execFileAsync('node', cmdArgs, { maxBuffer: 4 * 1024 * 1024 })
    const out = stdout.trim()
    const ok = /^OK\b/m.test(out)
    return { id, ok, out }
  } catch (e) {
    return { id, ok: false, out: `ERROR: ${(e.stderr || e.stdout || e.message || '').trim().split('\n').slice(-4).join(' | ')}` }
  }
}

const results = []
let idx = 0
async function worker() {
  while (idx < chapters.length) {
    const i = idx++
    results[i] = await buildOne(chapters[i])
  }
}
await Promise.all(Array.from({ length: Math.min(concurrency, chapters.length) }, worker))

let passed = 0
for (const r of results) {
  if (r.ok) passed++
  console.log(r.out)
}
console.log(`\nBATCH SUMMARY (${exam}): ${passed}/${results.length} clean`)
if (passed < results.length) process.exit(1)
