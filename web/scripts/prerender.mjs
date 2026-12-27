// Runs after `vite build` (npm "postbuild"): writes a crawlable HTML page for every public page (home, FAQ, exams, practice hubs and
// chapters, previous-year-paper lists, Learn cheat sheets), plus sitemap.xml and robots.txt, into dist/. The static file at
// dist/<path>/index.html is served for <path>; the app takes over once it loads. Pages the app keeps private get a noindex tag in
// the browser instead (src/lib/useSeo.ts).
import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'
import { sumCounts } from '../src/lib/counts.ts'
import {
  chapterPages, chapterTitle, examQuestions, readPackPrices, renderChapterPage, renderExamPage, renderGuidePage, renderExamsIndex, renderFaqPage, renderHome, renderLearnExam, plainPages, renderPlain,
  renderPracticeExam, renderPracticeHub, renderPyqPage, renderSheetPage, renderSitemap, robotsTxt,
} from './prerender-lib.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const DIST = path.join(ROOT, 'dist')
const read = (f) => JSON.parse(fs.readFileSync(path.join(DIST, f), 'utf8'))
const write = (rel, data) => { const f = path.join(DIST, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data) }

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('prerender: dist/index.html has no empty #root to fill')
const prices = readPackPrices(fs.readFileSync(path.join(ROOT, 'src/lib/paywall.ts'), 'utf8'))
const catalog = read('content/exams/index.json'), index = read('content/index.json')
index.counts ??= sumCounts(index.counts_by)
const learn = fs.existsSync(path.join(DIST, 'learn/index.json')) ? read('learn/index.json') : { exams: {} }
const today = new Date().toISOString().slice(0, 10)
const sitemap = []
const page = (urlPath, html, lastmod) => { write(urlPath === '/' ? 'index.html' : `${urlPath.slice(1)}/index.html`, html); sitemap.push({ path: urlPath, lastmod }) }

// src/lib/faq.ts reads its numbers from paywall.ts, which Node cannot import on its own; Vite's loader can.
const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', configFile: false })
const { FAQ } = await vite.ssrLoadModule('/src/lib/faq.ts')
const { BUSINESS } = await vite.ssrLoadModule('/src/lib/business.ts')
const { TRIAL_DAYS } = await vite.ssrLoadModule('/src/lib/paywall.ts')
await vite.close()

const statsOf = (id) => ({ papers: index.papers.filter((p) => p.exam === id).length, questions: examQuestions(index, id) })
const dateOr = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d ?? '') ? d : today)
const catalogIds = new Set(catalog.exams.map((e) => e.id))

// The home page IS dist/index.html, so it is also the page Cloudflare serves for any path it has no file for: the app corrects the
// canonical and robots tags of those from the address (src/lib/useSeo.ts).
// /learn itself follows the visitor's exam in the app, so the crawlable entry to the sheets is the first exam that has some.
const learnExam = Object.keys(learn.exams).find((x) => index.taxonomy.exams[x] && Object.keys(learn.exams[x].sheets).length)
page('/', renderHome(template, index, catalog, learnExam ? `/learn/${learnExam}` : '/learn'), today)
page('/exams', renderExamsIndex(template, catalog), today)
page('/faq', renderFaqPage(template, FAQ), today)
for (const e of catalog.exams) {
  const info = read(`content/exams/${e.id}.json`)
  page(`/exams/${e.id}`, renderExamPage(template, info, index.taxonomy.exams[e.id] ? statsOf(e.id) : null, prices), dateOr(info.last_verified))
  for (const g of info.guides ?? []) page(`/exams/${e.id}/guide/${g.id}`, renderGuidePage(template, info, g), dateOr(info.last_verified))
}

page('/practice', renderPracticeHub(template, index), today)
const chapters = chapterPages(index), chapterSet = new Set(chapters.map((c) => `${c.subject}/${c.ch.id}`))
const sheetKeys = new Set(Object.values(learn.exams).flatMap((x) => Object.keys(x.sheets)))
const learnExamOf = (key) => Object.keys(learn.exams).find((x) => key in learn.exams[x].sheets)
for (const id of Object.keys(index.taxonomy.exams)) {
  if (!examQuestions(index, id)) continue
  page(`/practice/${id}`, renderPracticeExam(template, index, id, chapterSet, catalogIds), today)
  if (index.papers.some((p) => p.exam === id)) page(`/practice/${id}/pyq`, renderPyqPage(template, index, id), today)
}
// Twin chapters (the same name in two subjects, or `phy/kinetic-theory` and `phy/jamph-kinetic-theory`) would share a title: those get a more specific one.
const level = new Map(chapters.map((c) => [c, 0]))
for (const l of [1, 2]) {
  const count = new Map()
  for (const c of chapters) { const t = chapterTitle(c, level.get(c)); count.set(t, (count.get(t) ?? 0) + 1) }
  for (const c of chapters) if (count.get(chapterTitle(c, level.get(c))) > 1) level.set(c, l)
}
for (const c of chapters) {
  const key = `${c.subject}/${c.ch.id}`
  page(`/practice/${key}`, renderChapterPage(template, c, sheetKeys.has(key) ? `/learn/${learnExamOf(key)}/${key}` : '', level.get(c)), today)
}

for (const [examId, { sheets }] of Object.entries(learn.exams)) {
  if (!index.taxonomy.exams[examId] || !Object.keys(sheets).length) continue
  const name = index.taxonomy.exams[examId], short = index.taxonomy.exam_syllabus?.[examId]?.short ?? name
  page(`/learn/${examId}`, renderLearnExam(template, examId, name, sheets), today)
  for (const [key, s] of Object.entries(sheets)) page(`/learn/${examId}/${key}`, renderSheetPage(template, examId, name, key, s, short), today)
}

// Mocks, Tests, the Learn hub and the policy pages: no data to list, but each needs its own title and description.
const learnLinks = Object.keys(learn.exams).filter((x) => index.taxonomy.exams[x] && Object.keys(learn.exams[x].sheets).length).map((x) => [`/learn/${x}`, `${index.taxonomy.exams[x]} cheat sheets`])
for (const p of plainPages({ B: BUSINESS, trialDays: TRIAL_DAYS, learnLinks })) page(p.path, renderPlain(template, p), today)
write('sitemap.xml', renderSitemap(sitemap, today))
write('robots.txt', robotsTxt())
console.log(`prerender: ${sitemap.length} URLs (${chapters.length} chapter pages), sitemap.xml, robots.txt`)

// Cloudflare Workers accept at most 20,000 static files per deploy (free plan). With VITE_CONTENT_SOURCE=supabase the build ships ~300;
// without it every question image and chapter file is copied (30k+) and the deploy dies at upload with a vague message. Say why, here.
const count = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(d, e.name)) : 1), 0)
const files = count(DIST)
if (files > 20000) console.warn(`\n⚠️  dist/ has ${files} files; Cloudflare allows 20,000 per deploy. Is VITE_CONTENT_SOURCE=supabase set in the Cloudflare BUILD variables (Settings > Build > Variables and secrets, not the Worker's runtime variables)?\n`)
