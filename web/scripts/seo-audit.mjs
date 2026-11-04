// Scans dist/**/index.html after `npm run build` and prints SEO problems: duplicate titles or descriptions, too long ones, pages with no
// <h1>, and sitemap URLs that have no prerendered file (those are served the home page's HTML, so they would share its title).
// Exits 1 on any problem, so it can gate a deploy:  npm run seo:audit. A title over TITLE_MAX (prerender-lib.mjs) is only a warning: some chapter names
// are sentences long, and a title that search engines clip is still right (the name is never shortened), unlike a duplicate.
import fs from 'node:fs'
import path from 'node:path'

const TITLE_MAX = 65
const DIST = path.resolve(import.meta.dirname, '..', 'dist')
const files = []
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name === 'index.html') files.push(p) } }
walk(DIST)

const urlOf = (f) => '/' + path.relative(DIST, path.dirname(f)).replace(/^\.$/, '')
const unesc = (t) => t.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const pick = (h, re) => unesc((re.exec(h) ?? [])[1] ?? '')
const titles = new Map(), descs = new Map(), problems = [], warnings = []
const seen = (m, k, url) => { if (!m.has(k)) m.set(k, []); m.get(k).push(url) }

for (const f of files) {
  const h = fs.readFileSync(f, 'utf8'), url = urlOf(f)
  const title = pick(h, /<title>([^<]*)<\/title>/), desc = pick(h, /<meta name="description" content="([^"]*)"/)
  seen(titles, title, url); seen(descs, desc, url)
  if (title.length > TITLE_MAX) warnings.push(`title ${title.length} chars: ${url}`)
  if (desc.length > 160) problems.push(`description ${desc.length} chars: ${url}`)
  if (desc.length < 50) problems.push(`description too short (${desc.length}): ${url}`)
  if (!/<h1[ >]/.test(h)) problems.push(`no <h1>: ${url}`)
  if ((h.match(/rel="canonical"/g) ?? []).length !== 1) problems.push(`needs exactly one canonical: ${url}`)
}
for (const [k, v] of titles) if (v.length > 1) problems.push(`${v.length} pages share the title "${k}": ${v.slice(0, 4).join(' ')}`)
for (const [k, v] of descs) if (v.length > 1) problems.push(`${v.length} pages share one description: ${v.slice(0, 4).join(' ')}`)

const have = new Set(files.map(urlOf))
for (const m of fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)) if (!have.has(m[1])) problems.push(`in sitemap but no prerendered page: ${m[1]}`)

console.log(`seo-audit: ${files.length} pages, ${problems.length} problems, ${warnings.length} long titles (clipped in results, still unique)`)
for (const p of problems) console.log('  ' + p)
if (process.argv.includes('--verbose')) for (const w of warnings) console.log('  warn: ' + w)
process.exit(problems.length ? 1 : 0)
