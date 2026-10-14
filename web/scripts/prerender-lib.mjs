// Builds the static, crawlable HTML for the public exam pages from the same info files the app shows (see prerender.mjs).
// The app replaces this markup as soon as it loads; search engines and link previews read it as is.
import { examFaq, ok } from '../src/lib/examFaq.ts'

export const SITE = (process.env.SITE_URL ?? 'https://prepvault.online').replace(/\/$/, '')
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const clip = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`)

/** Sets (or adds) a <meta> tag. */
function setMeta(html, attr, name, content) {
  const tag = `<meta ${attr}="${name}" content="${esc(content)}">`
  const re = new RegExp(`<meta ${attr}="${name}" content="[^"]*">`)
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `${tag}\n</head>`)
}

/** Fills the built index.html (the app's own page) with this page's title, description, canonical URL, share tags and content. */
export function fillTemplate(template, { path, title, description, body, jsonld }) {
  const url = SITE + path
  let h = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
  h = setMeta(h, 'name', 'description', description)
  h = setMeta(h, 'property', 'og:title', title); h = setMeta(h, 'property', 'og:description', description)
  h = setMeta(h, 'property', 'og:url', url); h = setMeta(h, 'name', 'twitter:title', title); h = setMeta(h, 'name', 'twitter:description', description)
  // exactly one canonical: the template's own (the home page's) is replaced, never kept next to this page's
  const canon = `<link rel="canonical" href="${esc(url)}">`
  h = /<link rel="canonical" href="[^"]*">/.test(h) ? h.replace(/<link rel="canonical" href="[^"]*">/, canon) : h.replace('</head>', `${canon}\n</head>`)
  if (jsonld) h = h.replace('</head>', `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>\n</head>`)
  return h.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

const row = (k, v) => (ok(v) ? `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>` : '')
const list = (xs) => (xs.length ? `<ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '')

/** One exam's page. `stats`: what Prep Vault has for it ({ papers, questions }); none = "coming soon". */
export function renderExamPage(template, info, stats, prices = null) {
  const live = !!stats && (stats.papers > 0 || stats.questions > 0)
  const name = info.name, path = `/exams/${info.id}`
  const faq = examFaq(info)
  const e = info.eligibility ?? {}
  const title = `${name} Syllabus, Exam Pattern & Eligibility | Prep Vault`
  const description = clip(`${name}${info.full_name && info.full_name !== name ? ` (${info.full_name})` : ''}: syllabus, exam pattern, eligibility and dates${live ? `, with ${stats.papers} past papers and chapter-wise practice on Prep Vault` : '. Practice on Prep Vault is coming soon'}.`, 158)
  const papers = (info.pattern?.papers ?? []).map((p) => {
    const bits = [p.duration_min && `${p.duration_min} min`, p.total_questions && `${p.total_questions} questions`, p.total_marks && `${p.total_marks} marks`].filter(Boolean).join(' · ')
    const secs = (p.sections ?? []).map((s) => `${s.name}${s.questions ? `: ${s.questions} questions` : ''}${s.marks ? `, ${s.marks} marks` : ''}`)
    return `<h3>${esc(p.name)}</h3>${bits ? `<p>${esc(bits)}</p>` : ''}${list(secs)}`
  }).join('')
  const syllabus = (info.syllabus ?? []).map((s) => `<h3>${esc(s.section)}</h3><p>${esc((s.units ?? []).map((u) => u.name).join(', '))}</p>`).join('')
  const elig = [['Education', e.education], ['Age', e.age], ['Attempts', e.attempts], ['Nationality', e.nationality]].filter(([, v]) => ok(v)).map(([k, v]) => `${k}: ${v}`)
  const dates = (info.timeline?.events ?? []).filter((ev) => ok(ev.date)).map((ev) => `${ev.event}: ${ev.date}`)
  const official = info.official_website && /^https?:\/\//.test(info.official_website) ? info.official_website : ''
  const body = `<main class="app-body seo-page">
<nav aria-label="Breadcrumb"><a href="/">Prep Vault</a> › <a href="/exams">Exams</a> › ${esc(name)}</nav>
<h1>${esc(name)}: syllabus, exam pattern &amp; eligibility</h1>
<p>${esc(info.full_name && info.full_name !== name ? `${info.full_name}. ` : '')}${esc(info.purpose ?? '')}</p>
<dl>${row('Category', info.category)}${row('Conducted by', info.conducting_body)}${row('Level', info.level)}${row('Frequency', info.frequency)}${row('Mode', info.mode)}${row('Languages', (info.languages ?? []).join(', '))}${row('Application fee', info.application_fee)}</dl>
${elig.length ? `<h2>Eligibility</h2>${list(elig)}` : ''}
${papers ? `<h2>Exam pattern</h2>${papers}` : ''}
${syllabus ? `<h2>Syllabus</h2>${syllabus}` : ''}
${dates.length ? `<h2>Important dates${info.timeline?.cycle ? ` (${esc(info.timeline.cycle)})` : ''}</h2>${list(dates)}` : ''}
${ok(info.selection_process) ? `<h2>Selection process</h2><p>${esc(info.selection_process)}</p>` : ''}
<h2>Practice ${esc(name)} on Prep Vault</h2>
${live ? `<p>${stats.papers} past papers as timed mocks and ${stats.questions.toLocaleString('en-IN')} chapter-wise questions with solutions. A free preview needs no card.</p><p><a href="/practice/${esc(info.id)}">Start free practice</a> · <a href="/exams/${esc(info.id)}/unlock">See what full access includes</a></p>` : `<p>Practice for ${esc(name)} is coming soon. Browse <a href="/exams">all exams</a> we cover.</p>`}
${prices ? `<h2>Pricing</h2><p>Unlock ${esc(name)} for ₹${prices[1]} (one exam), ₹${prices[2]} for two exams or ₹${prices[4]} for four exams. One-time payment in INR, with lifetime access for as long as Prep Vault is operated. Every exam has a free preview and a 7-day free trial, so you can try it before you pay.</p>` : ''}
${faq.length ? `<h2>Frequently asked questions</h2>${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : ''}
<p><small>Compiled from public sources${info.last_verified ? `, last checked ${esc(info.last_verified)}` : ''}. Dates, fees and rules change, so confirm with ${official ? `<a href="${esc(official)}" rel="noopener nofollow">the official website</a>` : 'the official notification'} before you apply.</small></p>
</main>`
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [{ name: 'Prep Vault', item: SITE + '/' }, { name: 'Exams', item: SITE + '/exams' }, { name: name, item: SITE + path }].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) },
      ...(faq.length ? [{ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
    ],
  }
  return fillTemplate(template, { path, title, description, body, jsonld })
}

/** /exams: every exam, grouped by field, each a plain link (this is how crawlers find all the exam pages). */
export function renderExamsIndex(template, catalog) {
  const groups = catalog.categories.map((c) => ({ c, xs: catalog.exams.filter((x) => x.category === c) })).filter((g) => g.xs.length)
  const body = `<main class="app-body seo-page"><h1>Every exam we cover</h1><p>Syllabus, pattern, dates and eligibility for ${catalog.exams.length} competitive exams, with free previous year papers and practice where available.</p>
${groups.map((g) => `<h2>${esc(g.c)}</h2>${`<ul>${g.xs.map((x) => `<li><a href="/exams/${esc(x.id)}">${esc(x.name)}</a></li>`).join('')}</ul>`}`).join('')}</main>`
  return fillTemplate(template, { path: '/exams', title: 'Competitive Exams: Syllabus, Pattern & Practice | Prep Vault', description: clip(`Syllabus, exam pattern, eligibility and dates for ${catalog.exams.length} competitive exams: JEE, NEET, GATE, CAT, UPSC, SSC, banking and more. Free past papers and mock tests.`, 158), body })
}

/** `entries`: a path, or { path, lastmod } when the page knows when its facts last changed (an exam's last_verified). */
export const renderSitemap = (entries, lastmod) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map((e) => (typeof e === 'string' ? { path: e } : e)).map((e) => `<url><loc>${esc(SITE + e.path)}</loc><lastmod>${/^\d{4}-\d{2}-\d{2}$/.test(e.lastmod ?? '') ? e.lastmod : lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`

/** One exam's practice landing (/practice/<id>): its syllabus sections and chapters with how many questions each has, so a search for
 * "<exam> chapter-wise questions" lands on a page that says exactly what is there. The app replaces it with the live page. */
export function renderPracticePage(template, { id, name, sections, papers, questions }) {
  const path = `/practice/${id}`
  const n = (x) => x.toLocaleString('en-IN')
  const title = `${name} Chapter-wise Questions & Previous Year Papers | Prep Vault`
  const description = clip(`Practise ${n(questions)} ${name} questions chapter by chapter, with worked solutions${papers ? ` and ${papers} previous year papers as timed mocks` : ''}. Free preview, no card needed.`, 158)
  const body = `<main class="app-body seo-page">
<nav aria-label="Breadcrumb"><a href="/">Prep Vault</a> › <a href="/exams/${esc(id)}">${esc(name)}</a> › Practice</nav>
<h1>${esc(name)} chapter-wise practice</h1>
<p>${n(questions)} questions with worked solutions${papers ? `, and ${papers} previous year papers you can take as timed mocks` : ''}. Every chapter shows how often it is asked in past papers, what you have solved and your accuracy.</p>
${sections.map((s) => `<h2>${esc(s.name)}</h2><ul>${s.chapters.map((c) => `<li>${esc(c.name)}: ${n(c.n)} questions</li>`).join('')}</ul>`).join('\n')}
<p><a href="/exams/${esc(id)}">${esc(name)} syllabus, pattern and dates</a> · <a href="/mocks">Mock tests</a></p>
</main>`
  const jsonld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ name: 'Prep Vault', item: SITE + '/' }, { name, item: `${SITE}/exams/${id}` }, { name: 'Practice', item: SITE + path }].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) }
  return fillTemplate(template, { path, title, description, body, jsonld })
}

/** The pack prices, read from the same source file the app uses (web/src/lib/paywall.ts) so the static pages can never disagree with it. */
export function readPackPrices(paywallSource) {
  const m = /PACK_PRICE_INR[^=]*=\s*\{([^}]*)\}/.exec(paywallSource)
  if (!m) throw new Error('prerender: PACK_PRICE_INR not found in paywall.ts')
  const prices = Object.fromEntries([...m[1].matchAll(/(\d+)\s*:\s*(\d+)/g)].map((x) => [Number(x[1]), Number(x[2])]))
  if (!prices[1] || !prices[2] || !prices[4]) throw new Error('prerender: expected prices for 1, 2 and 4 exams')
  return prices
}

/** Personal and app-only screens stay out of search: your account, results, a running mock or test, bookmarks, the dashboard and the test builder.
 * (The pages themselves also say noindex, which is what keeps them out of the index; Disallow only saves crawl budget.) */
export const robotsTxt = () => `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /account\nDisallow: /login\nDisallow: /mock/\nDisallow: /test/\nDisallow: /result/\nDisallow: /dashboard\nDisallow: /bookmarks\nDisallow: /tests/*/new\nDisallow: /*?q=\n\nSitemap: ${SITE}/sitemap.xml\n`
