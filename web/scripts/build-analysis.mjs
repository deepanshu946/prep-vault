// Analysis tab data (real previous-year papers only; the practice bank is never counted): writes public/content/analysis/<exam>.json + index.json. Counts only, never question text, so the files are small, free to serve and safe to prerender.
// Runs after build-content.mjs (which wipes public/content). Two modes per exam:
//   mode "pyq":  past papers. A paper is used only when >= MIN_TAGGED of its questions carry a real chapter tag (untagged JEE years are skipped and listed under `skipped`,
//                so a half-sorted exam never shows wrong trends). Needs >= 3 usable papers over >= 2 years, else the exam is "coming".
//   mode "web":  published subject-wise question counts per year (content/analysis_web/<exam>.json, hand-collected from named coaching/aggregator pages) for exams whose papers we do not hold.
//                Same shape as "pyq" (each subject is one row) plus a `web` block naming the source, so the page can label it as secondary.
// A chapter missing from the taxonomy fails the build.
import fs from 'node:fs'
import path from 'node:path'

const SRC = path.resolve(import.meta.dirname, '../../content')
const DST = path.resolve(import.meta.dirname, '../public/content/analysis')
const MIN_TAGGED = 0.8
const tax = JSON.parse(fs.readFileSync(path.join(SRC, 'taxonomy.json'), 'utf8'))
const chapterInfo = {} // "subject/chapter" -> { name, subtopics }
for (const s of tax.subjects) for (const c of s.chapters) chapterInfo[`${s.id}/${c.id}`] = { name: c.name, subtopics: c.subtopics ?? {} }
const subjectName = Object.fromEntries(tax.subjects.map((s) => [s.id, s.name]))
const untagged = (c) => !c || c === 'off' || c.endsWith('-unsorted')
const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d
const jsonIn = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((f) => path.join(dir, f)) : [])
const errors = []

const newChapter = () => ({ y: {}, ty: {}, st: {}, sy: {}, fig: 0, stem: 0, sol: 0, solN: 0, n: 0, np: 0, marks: 0 })
function addQ(chapters, key, q, year, seen) {
  if (!chapterInfo[key]) { errors.push(`chapter ${key} is not in the taxonomy`); return }
  const c = (chapters[key] ??= newChapter())
  if (year != null) {
    const y = (c.y[year] ??= [0, 0]); y[0]++; y[1] = round(y[1] + (q.marks ?? 0))
    const sy = (c.sy[q.subtopic] ??= {}); sy[year] = (sy[year] ?? 0) + 1
  }
  c.ty[q.type] = (c.ty[q.type] ?? 0) + 1
  c.st[q.subtopic] = (c.st[q.subtopic] ?? 0) + 1
  if (seen && !seen.has(key)) { seen.add(key); c.np++ }
  c.n++; c.marks = round(c.marks + (q.marks ?? 1))
  c.stem += (q.stem ?? '').length
  if ((q.images?.length ?? 0) > 0 || /img\//.test(q.stem ?? '')) c.fig++
  if (q.solution) { c.sol += q.solution.length; c.solN++ }
}
const taxFor = (chapters, chToSec) => Object.fromEntries(Object.keys(chapters).filter((k) => chapterInfo[k]).map((k) => [k, { name: chapterInfo[k].name, subject: chToSec?.get(k) ?? k.split('/')[0], subtopics: chapterInfo[k].subtopics }]))
const subjectsOf = (chapters, sylSecs, chToSec) => {
  if (!sylSecs?.length || !chToSec?.size) return Object.fromEntries([...new Set(Object.keys(chapters).map((k) => k.split('/')[0]))].map((s) => [s, subjectName[s] ?? s]))
  const used = new Set(Object.keys(chapters).map((k) => chToSec.get(k) ?? k.split('/')[0]))
  const out = {}
  for (const s of sylSecs) if (used.has(s.id)) out[s.id] = s.name
  for (const s of used) if (!out[s]) out[s] = subjectName[s] ?? s
  return out
}

fs.rmSync(DST, { recursive: true, force: true })
fs.mkdirSync(DST, { recursive: true })
const index = { built: new Date().toISOString(), exams: [], coming: [] }

/* ------------------------------------------------------------- past papers */
const pyqExams = new Set(fs.readdirSync(path.join(SRC, 'pyq')))
for (const exam of [...pyqExams].sort()) {
  const papers = [], skipped = [], chapters = {}
  const sylSecs = tax.exam_syllabus?.[exam]?.sections ?? []
  // Exams that reuse shared `ssc-*` subjects (Railways, IB ACIO, SSC) map chapters onto their own syllabus sections (e.g. General Science vs General Awareness).
  const usesSylSections = sylSecs.length > 0 && sylSecs.some((s) => s.chapters.some((c) => c.startsWith('ssc-')))
  const chToSec = usesSylSections ? new Map(sylSecs.flatMap((s) => s.chapters.map((c) => [c, s.id]))) : null
  let live = 0, real = 0
  for (const abs of jsonIn(path.join(SRC, 'pyq', exam))) {
    const { meta, questions } = JSON.parse(fs.readFileSync(abs, 'utf8'))
    if (meta.draft) continue
    const qs = questions.filter((q) => !q.dropped && !q.retired)
    if (!qs.length) continue
    const ok = qs.filter((q) => !untagged(q.chapter))
    if (ok.length / qs.length < MIN_TAGGED) { skipped.push({ year: meta.year, label: meta.label ?? String(meta.year), n: qs.length }); continue }
    live += ok.length
    const subjects = {}, seen = new Set()
    let marks = 0
    for (const q of ok) {
      const key = `${q.subject}/${q.chapter}`, sid = chToSec?.get(key) ?? q.subject
      subjects[sid] = (subjects[sid] ?? 0) + 1
      marks += q.marks ?? 0
      addQ(chapters, key, q, meta.year, seen)
    }
    const nreal = meta.real_paper_questions ?? qs.length
    real += meta.partial ? nreal : qs.length
    papers.push({
      id: meta.paper ?? String(meta.year), year: meta.year, label: meta.label ?? String(meta.year), subject: meta.subject,
      n: ok.length, marks: round(marks), real: nreal, partial: !!meta.partial,
      duration: meta.duration_min, negative: meta.negative_fraction ?? {}, subjects,
      sections: (meta.sections ?? []).map((s) => ({ id: s.id, name: s.name, n: ok.filter((q) => q.section === s.id).length })),
    })
  }
  const name = tax.exams[exam] ?? exam
  const ys = [...new Set(papers.map((p) => p.year))]
  if (papers.length < 3 || ys.length < 2) {
    index.coming.push({ exam, name, papers: papers.length, skipped: skipped.length, reason: papers.length ? 'few' : 'untagged' })
    continue
  }
  papers.sort((a, b) => a.year - b.year || a.id.localeCompare(b.id))
  const coverage = round(live / real)
  const doc = { mode: 'pyq', exam, name, built: index.built, coverage, sample: coverage < 0.6, multi: papers.some((p) => p.subject), skipped, subjects: subjectsOf(chapters, sylSecs, chToSec), tax: taxFor(chapters, chToSec), papers, chapters }
  fs.writeFileSync(path.join(DST, `${exam}.json`), JSON.stringify(doc))
  const total = Object.values(chapters).reduce((s, c) => s + c.marks, 0) || 1
  const top = doc.multi ? [] : Object.entries(chapters).sort((a, b) => b[1].marks - a[1].marks).slice(0, 3).map(([k, c]) => ({ key: k, name: chapterInfo[k].name, share: round(c.marks / total, 3) }))
  index.exams.push({ mode: 'pyq', exam, name, papers: papers.length, from: Math.min(...ys), to: Math.max(...ys), questions: live, coverage, sample: doc.sample, multi: doc.multi, skipped: skipped.length, subjects: Object.keys(doc.subjects).length, chapters: Object.keys(chapters).length, top })
}

/* ------------------------------------------------- published analyses (web) */
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
// One published table (years x subjects) -> the same shape as a past-paper doc, plus a `web` block naming the source.
function webDoc(w) {
  const chapters = {}, taxw = {}, papers = w.years.map((y, i) => {
    const n = w.rows.reduce((s, r) => s + (r.v[i] ?? 0), 0)
    return { id: String(y), year: y, label: String(y), n: round(n), marks: round(n), real: round(n), partial: false, negative: {}, subjects: { web: round(n) }, sections: [] }
  })
  for (const r of w.rows) {
    if (r.v.length !== w.years.length) { errors.push(`analysis_web ${w.exam}: ${r.name} has ${r.v.length} values for ${w.years.length} years`); continue }
    const key = `web/${slug(r.name)}`, c = newChapter()
    r.v.forEach((v, i) => { if (v > 0) { c.y[w.years[i]] = [v, v]; c.np++; c.n += v; c.marks += v } })
    c.ty.mcq = c.n
    chapters[key] = c
    taxw[key] = { name: r.name, subject: 'web', subtopics: {} }
  }
  return { mode: 'web', exam: w.exam, name: tax.exams[w.exam], built: index.built, coverage: 1, sample: false, multi: false, skipped: [], subjects: { web: 'Subjects' }, tax: taxw, papers, chapters, web: { source: w.source, url: w.url, retrieved: w.retrieved, confidence: w.confidence, note: w.note, unit: w.unit } }
}
// content/analysis_web/<exam>.json: an exam whose papers we do not hold; shown as its own page.
for (const abs of jsonIn(path.join(SRC, 'analysis_web'))) {
  const w = JSON.parse(fs.readFileSync(abs, 'utf8'))
  if (index.exams.some((x) => x.exam === w.exam)) continue // real papers win
  if (!tax.exams[w.exam]) { errors.push(`analysis_web: unknown exam ${w.exam}`); continue }
  const doc = webDoc(w)
  fs.writeFileSync(path.join(DST, `${w.exam}.json`), JSON.stringify(doc))
  const total = Object.values(doc.chapters).reduce((s, c) => s + c.marks, 0) || 1
  const top = Object.entries(doc.chapters).sort((a, b) => b[1].marks - a[1].marks).slice(0, 3).map(([k, c]) => ({ key: k, name: doc.tax[k].name, share: round(c.marks / total, 3) }))
  const ys = w.years
  index.exams.push({ mode: 'web', exam: w.exam, name: doc.name, papers: ys.length, from: Math.min(...ys), to: Math.max(...ys), questions: round(total), coverage: 1, sample: false, multi: false, skipped: 0, subjects: 1, chapters: Object.keys(doc.chapters).length, top })
}
// content/analysis_web/earlier/*.json: older years of an exam, from a published table. Each file becomes its own section on the exam's page (several files per exam are fine
// when sources differ), never merged into the paper counts. Years must not overlap the years the page itself already covers.
const earlierBy = {}
for (const abs of jsonIn(path.join(SRC, 'analysis_web', 'earlier'))) {
  const w = JSON.parse(fs.readFileSync(abs, 'utf8'))
  ;(earlierBy[w.exam] ??= []).push(w)
}
for (const [exam, list] of Object.entries(earlierBy)) {
  const file = path.join(DST, `${exam}.json`)
  if (!fs.existsSync(file)) { errors.push(`earlier: ${exam} has no analysis page`); continue }
  const doc = JSON.parse(fs.readFileSync(file, 'utf8'))
  const taken = new Set(doc.papers.map((p) => p.year))
  const sections = []
  for (const w of list) {
    const clash = w.years.filter((y) => taken.has(y))
    if (clash.length) { errors.push(`earlier ${exam} (${w.source}): years ${clash.join(', ')} are already covered by the page itself or an earlier section`); continue }
    w.years.forEach((y) => taken.add(y))
    sections.push(webDoc(w))
  }
  doc.earlier = sections.sort((a, b) => Math.max(...b.papers.map((p) => p.year)) - Math.max(...a.papers.map((p) => p.year)))
  fs.writeFileSync(file, JSON.stringify(doc))
  const e = index.exams.find((x) => x.exam === exam), ys = list.flatMap((w) => w.years)
  if (e) e.earlier = { from: Math.min(...ys), to: Math.max(...ys), years: new Set(ys).size }
}

/* ------------------------------------------------------------- difficulty claims */
// content/analysis_web/difficulty/<exam>.json: what named sources say about how hard each year/section was. Attached to the exam's doc as-is; lib/analysis.ts works out agreement.
for (const abs of jsonIn(path.join(SRC, 'analysis_web', 'difficulty'))) {
  const dfc = JSON.parse(fs.readFileSync(abs, 'utf8'))
  const file = path.join(DST, `${dfc.exam}.json`)
  if (!fs.existsSync(file)) {
    // an exam still waiting for papers keeps its difficulty file for later; an exam id that exists nowhere is a typo
    if (index.coming.some((c) => c.exam === dfc.exam) || tax.exams[dfc.exam]) { console.log(`difficulty: ${dfc.exam} has no page yet, ${dfc.claims.length} claims kept for later`); continue }
    errors.push(`difficulty: unknown exam ${dfc.exam}`); continue
  }
  const bad = dfc.claims.filter((c) => !(c.level >= 1 && c.level <= 5) || !c.source || !c.url || !c.quote)
  if (bad.length) { errors.push(`difficulty ${dfc.exam}: ${bad.length} claims lack level/source/url/quote`); continue }
  const doc = JSON.parse(fs.readFileSync(file, 'utf8'))
  doc.difficulty = { retrieved: dfc.retrieved, note: dfc.note, claims: dfc.claims }
  fs.writeFileSync(file, JSON.stringify(doc))
}

/* ------------------------------------------------------- exams with no usable data */
for (const exam of Object.keys(tax.exams).sort()) {
  if (index.exams.some((e) => e.exam === exam) || index.coming.some((c) => c.exam === exam)) continue
  index.coming.push({ exam, name: tax.exams[exam], papers: 0, skipped: 0, reason: 'none' })
}

if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1) }
fs.writeFileSync(path.join(DST, 'index.json'), JSON.stringify(index))
const n = (m) => index.exams.filter((e) => e.mode === m).length
console.log(`analysis: ${n('pyq')} exams from past papers, ${n('web')} from published analyses, ${index.coming.length} coming (${index.coming.map((e) => e.exam).join(', ')})`)
