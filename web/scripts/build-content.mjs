// Copies ../content into public/content and writes public/content/index.json
// (taxonomy + paper list + bank file list + question counts per exam/chapter/subtopic),
// plus chapters/<subject>/<chapter>.json: every live question of one chapter across sources, so a chapter page loads one file.
// Nothing here is per-paper: every *.json under pyq/ and bank/ is picked up. Admin/build files are not published.
import fs from 'node:fs'
import path from 'node:path'

const SRC = path.resolve(import.meta.dirname, '../../content')
const DST = path.resolve(import.meta.dirname, '../public/content')

// VITE_CONTENT_SOURCE=supabase: questions live in Supabase and images in R2 (tools/publish_supabase.py), so the deploy carries only index.json, taxonomy and exam info.
// `npm run build` passes --production: it then falls back to web/.env.production (the same default Vite uses) when the variable is not set, so a
// build that never saw the dashboard's variables (PR previews did not) is still the small one. `npm run dev` stays on static files.
const fromFile = () => { try { return fs.readFileSync(path.resolve(import.meta.dirname, '../.env.production'), 'utf8').match(/^VITE_CONTENT_SOURCE=(.*)$/m)?.[1].trim() } catch { return undefined } }
const SOURCE = process.env.VITE_CONTENT_SOURCE ?? (process.argv.includes('--production') ? fromFile() : undefined)
const SLIM = SOURCE === 'supabase' || SOURCE === 'db'
fs.rmSync(DST, { recursive: true, force: true })
const PRIVATE = ['sources.json', 'reviews.json', 'review_queue.json', 'corrections.json']
const HEAVY = ['img', 'pyq', 'bank']
fs.cpSync(SRC, DST, { recursive: true, filter: (f) => { const rel = path.relative(SRC, f); return !PRIVATE.includes(rel) && !(SLIM && HEAVY.includes(rel.split(path.sep)[0])) } })

// One file with every exam's live overlay (content/live/<exam>.json), so the home page and the catalog can show "coming up" for all exams in one request.
const liveDir = path.join(SRC, 'live')
const liveAll = Object.fromEntries(fs.existsSync(liveDir) ? fs.readdirSync(liveDir).filter((f) => f.endsWith('.json')).sort().map((f) => [f.replace(/\.json$/, ''), JSON.parse(fs.readFileSync(path.join(liveDir, f), 'utf8'))]) : [])
fs.mkdirSync(path.join(DST, 'live'), { recursive: true })
fs.writeFileSync(path.join(DST, 'live', '_all.json'), JSON.stringify(liveAll))

// Only images a published question shows are deployed: drafts and the unused whole-question scans would push the site past the host's 20,000-file limit.
const usedImgs = new Set()
const collectImgs = (v) => {
  if (typeof v === 'string') for (const m of v.matchAll(/img\/[^\s)"'\]]+?\.(?:png|jpe?g|svg|webp|gif)/gi)) usedImgs.add(m[0])
  else if (Array.isArray(v)) v.forEach(collectImgs)
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (k !== 'scan') collectImgs(x)
}

const taxonomy = JSON.parse(fs.readFileSync(path.join(SRC, 'taxonomy.json'), 'utf8'))
const papers = [], bank = [], counts = {}, shards = {}
const ch_keys = [], chKeyIdx = new Map()
const keyId = (k) => {
  let id = chKeyIdx.get(k)
  if (id === undefined) { id = ch_keys.length; ch_keys.push(k); chKeyIdx.set(k, id) }
  return id
}
const pool = {} // pool/<exam>.json for the Test series builder: per chapter, [id, type, kind, year] of every live question that has an answer key
const TYPE_IDX = { mcq: 0, msq: 1, nat: 2 }
const counts_by = { pyq: {}, bank: {} } // same shape as counts, split by kind for the PYQ / question-bank sections
const jsonFiles = (dir) => fs.existsSync(dir)
  ? fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.json')).map((f) => path.join(dir, f)).sort()
  : []

for (const kind of ['pyq', 'bank']) {
  for (const abs of jsonFiles(path.join(SRC, kind))) {
    const file = path.relative(SRC, abs).split(path.sep).join('/')
    let doc
    try { doc = JSON.parse(fs.readFileSync(abs, 'utf8')) } catch (e) { console.warn(`skip ${file}: ${e.message}`); continue }
    const meta = doc.meta ?? {}, qs = doc.questions ?? []
    if (meta.draft) { console.log(`held back (draft, not fully reviewed): ${file}`); continue }
    collectImgs(doc.questions) // JAM papers stay off the site until every question is reviewed and tagged
    const live = qs.filter((q) => !q.dropped && !q.retired)
    const chapters = [...new Set(live.map((q) => `${q.subject}/${q.chapter}`))]
    const group = kind === 'pyq' ? 'pyq' : file.split('/')[1]
    // every live question gets a chapter shard, tagged or not: untagged JEE questions land in that subject's
    // "<exam>-unsorted" bucket (a real, visible Practice chapter) until the paper is reviewed and gets a real tag
    for (const q of live) {
      const sh = (shards[`${q.subject}/${q.chapter}`] ??= { metas: {}, questions: [] })
      sh.metas[file] = meta
      sh.questions.push({ ...q, file })
      for (const ex of kind === 'pyq' ? [meta.exam] : (q.exam_tags ?? [])) {
        if (q.answer != null && !q.chapter.endsWith('-unsorted')) ((pool[ex] ??= {})[`${q.subject}/${q.chapter}`] ??= []).push([q.id, TYPE_IDX[q.type] ?? 0, kind === 'pyq' ? 1 : 0, meta.year ?? 0])
        const c = ((counts[ex] ??= {})[`${q.subject}/${q.chapter}`] ??= { n: 0, sub: {} })
        c.n++
        c.sub[q.subtopic] = (c.sub[q.subtopic] ?? 0) + 1
        const k = ((counts_by[kind][ex] ??= {})[`${q.subject}/${q.chapter}`] ??= { n: 0, sub: {} })
        k.n++
        k.sub[q.subtopic] = (k.sub[q.subtopic] ?? 0) + 1
      }
    }
    const chapter_n = {} // live questions per chapter in this paper: drives the topic-weightage view on the unlock page
    for (const q of live) { const k = `${q.subject}/${q.chapter}`; chapter_n[k] = (chapter_n[k] ?? 0) + 1 }
    if (kind === 'bank') { bank.push({ file, group, name: meta.source, count: qs.length }); continue }
    const cn = []
    for (const [k, n] of Object.entries(chapter_n)) cn.push(keyId(k), n)
    papers.push({
      file, group, name: meta.source, count: qs.length, cn,
      exam: meta.exam, year: meta.year, duration_min: meta.duration_min,
      paper: meta.paper, label: meta.label, date: meta.date, interface: meta.interface, subject: meta.subject,
      ...(meta.optional_pick ? { optional_pick: meta.optional_pick } : {}),
      total_marks: meta.total_marks ?? qs.filter((q) => !q.dropped).reduce((s, q) => s + (q.marks ?? 0), 0),
      negative_fraction: meta.negative_fraction ?? {},
      sections: (meta.sections ?? []).map((s) => {
        const sq = qs.filter((q) => q.section === s.id)
        const num = (xs) => [...new Set(xs)].sort((a, b) => a - b)
        return { ...s, count: sq.length, marks: num(sq.map((q) => q.marks)), negative: num(sq.filter((q) => q.negative != null).map((q) => q.negative)), ...(sq.some((q) => q.partial) ? { partial: true } : {}) }
      }),
    })
  }
}
// prune the copied images down to the referenced ones
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
const imgRoot = path.join(DST, 'img')
let pruned = 0
if (fs.existsSync(imgRoot)) {
  for (const f of walk(imgRoot)) if (!usedImgs.has(path.relative(DST, f).split(path.sep).join('/'))) { fs.unlinkSync(f); pruned++ }
  const rmEmpty = (x) => { for (const e of fs.readdirSync(x, { withFileTypes: true })) if (e.isDirectory()) rmEmpty(path.join(x, e.name)); if (!fs.readdirSync(x).length) fs.rmdirSync(x) }
  for (const d of fs.readdirSync(imgRoot)) rmEmpty(path.join(imgRoot, d))
}
papers.sort((a, b) => a.exam.localeCompare(b.exam) || b.year - a.year || (b.date ?? '').localeCompare(a.date ?? '') || a.file.localeCompare(b.file))

// ponytail: one file per chapter; split into parts if a chapter file passes ~2 MB.
for (const [key, doc] of SLIM ? [] : Object.entries(shards)) {
  fs.mkdirSync(path.join(DST, 'chapters', key.split('/')[0]), { recursive: true })
  fs.writeFileSync(path.join(DST, 'chapters', `${key}.json`), JSON.stringify(doc))
}
fs.mkdirSync(path.join(DST, 'pool'), { recursive: true })
for (const [ex, p] of Object.entries(pool)) fs.writeFileSync(path.join(DST, 'pool', `${ex}.json`), JSON.stringify(p))
fs.writeFileSync(path.join(DST, 'index.json'), JSON.stringify({ taxonomy, ch_keys, papers, bank, counts_by, built: new Date().toISOString() }))
console.log(`content: ${Object.keys(pool).length} exam pools, ${papers.length} papers, ${bank.length} bank files, ${Object.keys(shards).length} chapter files${SLIM ? ' (slim: questions + images served from Supabase/R2)' : ''}`)
