// Analysis tab data: reads content/pyq/<exam>/*.json and writes public/content/analysis/<exam>.json + index.json.
// Counts only, never question text, so the files are small, free to serve and safe to prerender (the paywall guards questions, not statistics).
// Runs after build-content.mjs (which wipes public/content). An exam is analysed only when >= MIN_TAGGED of its live questions carry a real chapter tag,
// so half-tagged exams (JEE) are listed as "coming" instead of showing wrong trends. Any chapter missing from the taxonomy fails the build.
import fs from 'node:fs'
import path from 'node:path'

const SRC = path.resolve(import.meta.dirname, '../../content')
const DST = path.resolve(import.meta.dirname, '../public/content/analysis')
const MIN_TAGGED = 0.95
const tax = JSON.parse(fs.readFileSync(path.join(SRC, 'taxonomy.json'), 'utf8'))
const chapterInfo = {} // "subject/chapter" -> { name, subject, subtopics }
for (const s of tax.subjects) for (const c of s.chapters) chapterInfo[`${s.id}/${c.id}`] = { name: c.name, subject: s.name, subtopics: c.subtopics ?? {} }
const subjectName = Object.fromEntries(tax.subjects.map((s) => [s.id, s.name]))
const untagged = (c) => !c || c === 'off' || c.endsWith('-unsorted')

const files = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((f) => path.join(dir, f))
const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d

fs.rmSync(DST, { recursive: true, force: true })
fs.mkdirSync(DST, { recursive: true })
const index = { built: new Date().toISOString(), exams: [], coming: [] }
const errors = []

for (const exam of fs.readdirSync(path.join(SRC, 'pyq')).sort()) {
  const papers = [], chapters = {}
  let live = 0, tagged = 0, real = 0
  for (const abs of files(path.join(SRC, 'pyq', exam))) {
    const { meta, questions } = JSON.parse(fs.readFileSync(abs, 'utf8'))
    if (meta.draft) continue
    const qs = questions.filter((q) => !q.dropped && !q.retired)
    live += qs.length
    const subjects = {}, seen = new Set()
    let marks = 0
    for (const q of qs) {
      const ok = !untagged(q.chapter)
      if (ok) tagged++
      subjects[q.subject] = (subjects[q.subject] ?? 0) + 1
      marks += q.marks ?? 0
      if (!ok) continue
      const key = `${q.subject}/${q.chapter}`
      if (!chapterInfo[key]) { errors.push(`${exam}: chapter ${key} is not in the taxonomy`); continue }
      const c = (chapters[key] ??= { y: {}, ty: {}, st: {}, fig: 0, stem: 0, sol: 0, solN: 0, n: 0, np: 0, marks: 0 })
      const y = (c.y[meta.year] ??= [0, 0])
      y[0]++; y[1] = round(y[1] + (q.marks ?? 0))
      c.ty[q.type] = (c.ty[q.type] ?? 0) + 1
      c.st[q.subtopic] = (c.st[q.subtopic] ?? 0) + 1
      if (!seen.has(key)) { seen.add(key); c.np++ }
      c.n++; c.marks = round(c.marks + (q.marks ?? 0))
      c.stem += (q.stem ?? '').length
      if ((q.images?.length ?? 0) > 0 || /img\//.test(q.stem ?? '')) c.fig++
      if (q.solution) { c.sol += q.solution.length; c.solN++ }
    }
    const nreal = meta.real_paper_questions ?? qs.length
    real += meta.partial ? nreal : qs.length
    papers.push({
      id: meta.paper ?? String(meta.year), year: meta.year, label: meta.label ?? String(meta.year), subject: meta.subject,
      n: qs.length, marks: round(marks), real: nreal, partial: !!meta.partial,
      duration: meta.duration_min, negative: meta.negative_fraction ?? {},
      subjects,
      sections: (meta.sections ?? []).map((s) => ({ id: s.id, name: s.name, n: qs.filter((q) => q.section === s.id).length })),
    })
  }
  if (!papers.length) continue
  const name = tax.exams[exam] ?? exam
  const years = papers.map((p) => p.year).filter(Boolean)
  const base = { exam, name, papers: papers.length, from: Math.min(...years), to: Math.max(...years), questions: live }
  if (live === 0 || tagged / live < MIN_TAGGED) {
    index.coming.push({ ...base, tagged: round(tagged / Math.max(live, 1)) })
    continue
  }
  papers.sort((a, b) => a.year - b.year || a.id.localeCompare(b.id))
  const coverage = round(live / real) // < 1 when papers are partial: shares are then a sample of the real papers
  const used = {}
  for (const k of Object.keys(chapters)) used[k] = { name: chapterInfo[k].name, subject: k.split('/')[0], subtopics: chapterInfo[k].subtopics }
  const doc = { exam, name, built: index.built, coverage, sample: coverage < 0.6, multi: papers.some((p) => p.subject), tagged: round(tagged / live), subjects: Object.fromEntries([...new Set(Object.keys(chapters).map((k) => k.split('/')[0]))].map((s) => [s, subjectName[s] ?? s])), tax: used, papers, chapters }
  fs.writeFileSync(path.join(DST, `${exam}.json`), JSON.stringify(doc))
  // hub card: heaviest chapters by share of all marks
  const total = Object.values(chapters).reduce((s, c) => s + c.marks, 0) || 1
  const multi = papers.some((p) => p.subject) // CUET: one paper per subject, so an overall top-3 would mix unrelated subjects
  const top = multi ? [] : Object.entries(chapters).sort((a, b) => b[1].marks - a[1].marks).slice(0, 3).map(([k, c]) => ({ key: k, name: chapterInfo[k].name, share: round(c.marks / total, 3) }))
  index.exams.push({ ...base, coverage, sample: coverage < 0.6, multi, subjects: Object.keys(doc.subjects).length, chapters: Object.keys(chapters).length, top })
}

if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1) }
fs.writeFileSync(path.join(DST, 'index.json'), JSON.stringify(index))
console.log(`analysis: ${index.exams.length} exams analysed, ${index.coming.length} waiting for tags (${index.coming.map((e) => e.exam).join(', ')})`)
