// Runs after `vite build` (npm "postbuild"): writes a crawlable HTML page for every catalogued exam, the exams index, sitemap.xml and
// robots.txt into dist/. The static file at dist/exams/<id>/index.html is served for /exams/<id>; the app takes over once it loads.
import fs from 'node:fs'
import path from 'node:path'
import { readPackPrices, renderExamPage, renderExamsIndex, renderPracticePage, renderSitemap, robotsTxt } from './prerender-lib.mjs'

const DIST = path.resolve(import.meta.dirname, '../dist')
const read = (f) => JSON.parse(fs.readFileSync(path.join(DIST, 'content', f), 'utf8'))
const write = (rel, data) => { const f = path.join(DIST, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data) }

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('prerender: dist/index.html has no empty #root to fill')
const prices = readPackPrices(fs.readFileSync(path.resolve(import.meta.dirname, '../src/lib/paywall.ts'), 'utf8'))
const catalog = read('exams/index.json'), index = read('index.json')
const statsOf = (id) => ({ papers: index.papers.filter((p) => p.exam === id).length, questions: Object.values(index.counts[id] ?? {}).reduce((s, c) => s + c.n, 0) })

// An exam's practice sections, as the app builds them (components/ui.tsx examSections): its own syllabus sections, else its subjects.
const tax = index.taxonomy
const chapterByKey = new Map(tax.subjects.flatMap((s) => s.chapters.map((c) => [`${s.id}/${c.id}`, c])))
function sectionsOf(exam) {
  const raw = tax.exam_syllabus?.[exam]?.sections ?? tax.subjects.map((s) => ({ name: s.name, chapters: s.chapters.filter((c) => c.exams.includes(exam)).map((c) => `${s.id}/${c.id}`) }))
  return raw.map((sec) => ({ name: sec.name, chapters: sec.chapters.filter((k) => !/-unsorted$/.test(k) && (index.counts[exam]?.[k]?.n ?? 0) > 0).map((k) => ({ name: chapterByKey.get(k)?.name ?? k, n: index.counts[exam][k].n })) })).filter((sec) => sec.chapters.length)
}

const today = new Date().toISOString().slice(0, 10)
const urls = ['/', '/exams', '/faq', '/privacy', '/terms', '/refunds', '/contact', '/delivery']
let pages = 0, practice = 0
for (const e of catalog.exams) {
  const info = read(`exams/${e.id}.json`)
  const stats = tax.exams[e.id] ? statsOf(e.id) : null
  write(`exams/${e.id}/index.html`, renderExamPage(template, info, stats, prices))
  urls.push({ path: `/exams/${e.id}`, lastmod: info.last_verified })
  pages++
  const sections = stats && stats.questions > 0 ? sectionsOf(e.id) : []
  if (sections.length) {
    write(`practice/${e.id}/index.html`, renderPracticePage(template, { id: e.id, name: info.name, sections, ...stats }))
    urls.push(`/practice/${e.id}`)
    practice++
  }
}
write('exams/index.html', renderExamsIndex(template, catalog))
write('sitemap.xml', renderSitemap(urls, today))
write('robots.txt', robotsTxt())
console.log(`prerender: ${pages} exam pages, ${practice} practice pages, /exams, sitemap.xml (${urls.length} URLs), robots.txt`)

// Cloudflare Workers accept at most 20,000 static files per deploy (free plan). With VITE_CONTENT_SOURCE=supabase the build ships ~300;
// without it every question image and chapter file is copied (30k+) and the deploy dies at upload with a vague message. Say why, here.
const count = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(d, e.name)) : 1), 0)
const files = count(DIST)
if (files > 20000) console.warn(`\n⚠️  dist/ has ${files} files; Cloudflare allows 20,000 per deploy. Is VITE_CONTENT_SOURCE=supabase set in the Cloudflare BUILD variables (Settings > Build > Variables and secrets, not the Worker's runtime variables)?\n`)
