// Builds the static, crawlable HTML for the public exam pages from the same info files the app shows (see prerender.mjs).
// The app replaces this markup as soon as it loads; search engines and link previews read it as is.
import { examFaq, ok } from '../src/lib/examFaq.ts'

export const SITE = (process.env.SITE_URL ?? 'https://prepvault.online').replace(/\/$/, '')
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
/** Longest title a search result shows without cutting it (Google clips by pixels, about 60-65 characters). */
export const TITLE_MAX = 65
/** The first template whose title fits TITLE_MAX, else the last (shortest) one with the name whole: a clipped title is still right, a shortened name
 * can say something else ("Engineering" for "Engineering Mechanics and Strength of Materials"). `tpls`: functions of the page's name, longest first. */
export const fit = (name, ...tpls) => (tpls.find((t) => t(name).length <= TITLE_MAX) ?? tpls.at(-1))(name)
const clip = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '').replace(/[\s,;:(–-]+$/, '')}…`)

/** Sets (or adds) a <meta> tag. */
function setMeta(html, attr, name, content) {
  const tag = `<meta ${attr}="${name}" content="${esc(content)}">`
  const re = new RegExp(`<meta ${attr}="${name}" content="[^"]*">`)
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `${tag}\n</head>`)
}

/** Fills the built index.html (the app's own page) with this page's title, description, canonical URL, share tags and content.
 * Replacers are functions on purpose: page text may contain `$&` or `$'`, which a plain replacement string would expand. */
export function fillTemplate(template, { path, title, description, body, jsonld, image }) {
  const url = SITE + path
  let h = template.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
  h = setMeta(h, 'name', 'description', description)
  h = setMeta(h, 'name', 'prerender-path', path) // lets the app tell "this exact page came from the server" (src/lib/useSeo.ts)
  h = setMeta(h, 'property', 'og:title', title); h = setMeta(h, 'property', 'og:description', description)
  h = setMeta(h, 'property', 'og:url', url); h = setMeta(h, 'name', 'twitter:title', title); h = setMeta(h, 'name', 'twitter:description', description)
  if (image) { h = setMeta(h, 'property', 'og:image', image); h = setMeta(h, 'name', 'twitter:image', image) }
  h = h.replace(/<link rel="canonical"[^>]*>\n?/g, '') // one canonical per page: a leftover one from the template would contradict this one
  const ld = (jsonld ? [].concat(jsonld) : []).map((j) => `\n<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('')
  h = h.replace('</head>', () => `<link rel="canonical" href="${esc(url)}">${ld}\n</head>`)
  return h.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

const row = (k, v) => (ok(v) ? `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>` : '')
const list = (xs) => (xs.length ? `<ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '')

/** One exam's page. `stats`: what Prep Vault has for it ({ papers, questions }); none = "coming soon". */
export function renderExamPage(template, info, stats, prices = null) {
  const live = !!stats && (stats.papers > 0 || stats.questions > 0)
  const name = info.name, path = `/exams/${info.id}`
  const faq = examFaq(info)
  const e = info.eligibility ?? {}
  const title = fit(name, (n) => `${n} Syllabus, Exam Pattern & Eligibility | Prep Vault`, (n) => `${n} Syllabus & Exam Pattern | Prep Vault`, (n) => `${n} Syllabus | Prep Vault`)
  const description = clip(`${name}${info.full_name && !name.toLowerCase().includes(info.full_name.toLowerCase()) ? ` (${info.full_name})` : ''}: syllabus, exam pattern, eligibility and dates${live ? `, with ${stats.papers} past papers and chapter-wise practice on Prep Vault` : '. Practice on Prep Vault is coming soon'}.`, 158)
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
${(info.guides ?? []).length ? `<h2>Stage guides</h2><ul>${info.guides.map((g) => `<li><a href="/exams/${esc(info.id)}/guide/${esc(g.id)}">${esc(g.kicker)}: ${esc(g.title)}</a> — ${esc(g.summary)}</li>`).join('')}</ul>` : ''}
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

/** One stage guide of an exam (/exams/:id/guide/:gid): the written test or interview that follows the online test. */
export function renderGuidePage(template, info, g) {
  const name = info.name, path = `/exams/${info.id}/guide/${g.id}`
  const title = fit(name, (n) => `${n} ${g.title} | Prep Vault`, (n) => `${n} ${g.kicker} Guide | Prep Vault`, (n) => `${n} ${g.kicker} | Prep Vault`)
  const description = clip(g.summary, 158)
  const secs = g.sections.map((s) => `<h2>${esc(s.title)}</h2>${s.lead ? `<p>${esc(s.lead)}</p>` : ''}${s.steps?.length ? `<ol>${s.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}${list(s.points ?? [])}${s.table ? `<table><thead><tr>${s.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}${s.note ? `<p>${esc(s.note)}</p>` : ''}`).join('')
  const body = `<main class="app-body seo-page">
<nav aria-label="Breadcrumb"><a href="/">Prep Vault</a> › <a href="/exams">Exams</a> › <a href="/exams/${esc(info.id)}">${esc(name)}</a> › ${esc(g.kicker)}</nav>
<h1>${esc(name)}: ${esc(g.title)}</h1>
<p>${esc(g.summary)}</p>
${g.facts?.length ? `<dl>${g.facts.map((f) => row(f.label, f.value)).join('')}</dl>` : ''}
${secs}
<p><a href="/exams/${esc(info.id)}">${esc(name)} syllabus, exam pattern and eligibility</a> · <a href="/practice/${esc(info.id)}">Practice ${esc(name)}</a></p>
</main>`
  const jsonld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ name: 'Prep Vault', item: SITE + '/' }, { name: 'Exams', item: SITE + '/exams' }, { name, item: SITE + `/exams/${info.id}` }, { name: g.kicker, item: SITE + path }].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) }
  return fillTemplate(template, { path, title, description, body, jsonld })
}

/** /exams: every exam, grouped by field, each a plain link (this is how crawlers find all the exam pages). */
export function renderExamsIndex(template, catalog) {
  const groups = catalog.categories.map((c) => ({ c, xs: catalog.exams.filter((x) => x.category === c) })).filter((g) => g.xs.length)
  const body = `<main class="app-body seo-page"><h1>Every exam we cover</h1><p>Syllabus, pattern, dates and eligibility for ${catalog.exams.length} competitive exams, with free previous year papers and practice where available.</p>
${groups.map((g) => `<h2>${esc(g.c)}</h2>${`<ul>${g.xs.map((x) => `<li><a href="/exams/${esc(x.id)}">${esc(x.name)}</a></li>`).join('')}</ul>`}`).join('')}</main>`
  return fillTemplate(template, { path: '/exams', title: 'Competitive Exams: Syllabus, Pattern & Practice | Prep Vault', description: clip(`Syllabus, exam pattern, eligibility and dates for ${catalog.exams.length} competitive exams: JEE, NEET, GATE, CAT, UPSC, SSC, banking and more. Free past papers and mock tests.`, 158), body })
}

/** `entries`: paths, or { path, lastmod } when a page knows its own date; `lastmod` is the fallback (the build day). */
export const renderSitemap = (entries, lastmod) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map((e) => { const x = typeof e === 'string' ? { path: e } : e; return `<url><loc>${esc(SITE + x.path)}</loc><lastmod>${x.lastmod ?? lastmod}</lastmod></url>` }).join('\n')}\n</urlset>\n`

const n = (x) => Number(x).toLocaleString('en-IN')
const links = (xs) => (xs.length ? `<ul>${xs.map(([href, text, note]) => `<li><a href="${esc(href)}">${esc(text)}</a>${note ? ` · ${esc(note)}` : ''}</li>`).join('')}</ul>` : '')
const crumbs = (items) => `<nav aria-label="Breadcrumb">${items.map(([href, t]) => (href ? `<a href="${esc(href)}">${esc(t)}</a>` : esc(t))).join(' › ')}</nav>`
const breadcrumbLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([path, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) })
const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
const ORG = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Prep Vault', url: `${SITE}/`, logo: `${SITE}/icon-512.png` }
const wrap = (inner) => `<main class="app-body seo-page">\n${inner}\n</main>`

/** Pages that list nothing from the data (policies, Mocks, Tests, the Learn hub): each still gets its own title, description and a short summary,
 * otherwise Cloudflare serves them the home page's HTML and they all share its title. `B`: src/lib/business.ts, `trialDays`: paywall.ts.
 * `learnLinks`: [href, text] of every exam that has cheat sheets. */
export function plainPages({ B, trialDays, learnLinks = [] }) {
  const to = { exams: ['/exams', 'All exams: syllabus, pattern and dates'], practice: ['/practice', 'Chapter-wise practice'], faq: ['/faq', 'FAQ'], contact: ['/contact', 'Contact us'] }
  return [
    { path: '/mocks', crumb: 'Mock tests', h1: 'Previous year papers as timed mock tests', title: 'Previous Year Papers as Timed Mock Tests | Prep Vault',
      intro: 'Sit full previous year papers with a real timer, the exam’s own marking scheme and negative marking, then review every answer with its solution.', links: [to.exams, to.practice, ['/tests', 'Test series']] },
    { path: '/tests', crumb: 'Test series', h1: 'Test series: ready-made timed tests', title: 'Test Series: Ready-made Mock Tests by Exam | Prep Vault',
      intro: 'Ready-made timed tests built from the Prep Vault question bank for each exam, or build your own by chapter. Free preview and a ' + trialDays + '-day trial.', links: [['/mocks', 'Previous year papers as mocks'], to.practice, to.exams] },
    { path: '/learn', crumb: 'Learn', h1: 'Free cheat sheets and formula PDFs', title: 'Free Cheat Sheets & Formula PDFs by Exam | Prep Vault',
      intro: 'Chapter-wise PDF cheat sheets: concepts, every formula, how each idea is asked and the mistakes that cost marks. Free to read and download.', links: learnLinks },
    { path: '/privacy', crumb: 'Privacy Policy', h1: 'Privacy Policy', title: 'Privacy Policy | Prep Vault',
      intro: `What ${B.siteName} collects, why, and who helps run the site. No advertising or analytics trackers, no marketing email, and we never sell your data.`, links: [to.contact, ['/terms', 'Terms & Conditions']] },
    { path: '/terms', crumb: 'Terms & Conditions', h1: 'Terms & Conditions', title: 'Terms & Conditions | Prep Vault',
      intro: `The terms for using ${B.siteName}: the free preview, the ${trialDays}-day free trial, paid exam access, payments, fair use of the content and governing law.`, links: [['/privacy', 'Privacy Policy'], ['/refunds', 'Cancellation & Refund Policy'], to.contact] },
    { path: '/refunds', crumb: 'Cancellation & Refund Policy', h1: 'Cancellation & Refund Policy', title: 'Cancellation & Refund Policy | Prep Vault',
      intro: `How cancellation and refunds work: instant digital access, a free preview and ${trialDays}-day free trial before you pay, and refund requests within ${B.refundWindowDays} days of payment.`, links: [['/terms', 'Terms & Conditions'], to.contact] },
    { path: '/contact', crumb: 'Contact Us', h1: 'Contact Us', title: 'Contact Us | Prep Vault',
      intro: `Email ${B.supportEmail} for help with your account, a payment or a mistake in a question. We reply within ${B.responseTime}.`, links: [to.faq, ['/refunds', 'Cancellation & Refund Policy']] },
    { path: '/delivery', crumb: 'Delivery Policy', h1: 'Delivery Policy', title: 'Delivery Policy | Prep Vault',
      intro: `${B.siteName} is a digital service: access starts as soon as your payment succeeds. Nothing is shipped and there are no delivery charges.`, links: [['/refunds', 'Cancellation & Refund Policy'], to.contact] },
  ]
}

export function renderPlain(template, p) {
  const body = wrap(`${crumbs([['/', 'Prep Vault'], [null, p.crumb]])}<h1>${esc(p.h1)}</h1>\n<p>${esc(p.intro)}</p>\n${links(p.links.map(([h, t]) => [h, t]))}`)
  return fillTemplate(template, { path: p.path, title: p.title, description: clip(p.intro, 158), body, jsonld: { '@context': 'https://schema.org', ...breadcrumbLd([['/', 'Prep Vault'], [p.path, p.crumb]]) } })
}

/** Total questions an exam has, by the per-exam chapter counts in index.json. */
export const examQuestions = (index, id) => Object.values(index.counts[id] ?? {}).reduce((s, c) => s + c.n, 0)

/** "/": the front door. The app (Home.tsx) replaces this as soon as it loads; crawlers and link previews read it as is. */
export function renderHome(template, index, catalog, learnHref = '/learn') {
  const live = catalog.exams.filter((e) => index.taxonomy.exams[e.id])
  const papers = index.papers.length
  const biggest = [...live].sort((a, b) => examQuestions(index, b.id) - examQuestions(index, a.id)).slice(0, 6).map((e) => e.name)
  const groups = catalog.categories.map((c) => ({ c, xs: live.filter((x) => x.category === c) })).filter((g) => g.xs.length)
  const title = 'Prep Vault: Previous Year Papers & Mock Tests for JEE, NEET, GATE'
  const description = clip(`Practice ${n(papers)} previous year papers as timed mock tests, plus chapter-wise questions with solutions, for ${live.length} exams including JEE Main, NEET UG, GATE, CAT and UPSC. Free preview, 7-day trial.`, 158)
  const body = wrap(`<h1>Prep Vault: previous year papers, chapter-wise practice &amp; mock tests</h1>
<p>Prep Vault is a question bank for Indian competitive exams. It has ${n(papers)} past papers you can sit as timed mock tests, and a chapter-wise bank with step-by-step solutions, for ${live.length} exams${biggest.length ? ` including ${esc(biggest.slice(0, 5).join(', '))}` : ''}. Start with the free preview; no card needed.</p>
<h2>Exams you can practise</h2>
${groups.map((g) => `<h3>${esc(g.c)}</h3>${links(g.xs.map((x) => [`/exams/${x.id}`, x.name, `${n(examQuestions(index, x.id))} questions, ${index.papers.filter((p) => p.exam === x.id).length} papers`]))}`).join('')}
<h2>What you get</h2>
${links([['/mocks', 'Previous year papers as timed mock tests', 'real paper pattern, marking and negative marks'], ['/practice', 'Chapter-wise question bank', 'every chapter and subtopic, with solutions'], ['/tests', 'Test series', 'ready-made tests built from the question bank'], [learnHref, 'Free cheat sheets', 'concepts and formulas, one PDF per chapter'], ['/exams', 'Exam guides', 'syllabus, pattern, eligibility and dates']])}
<h2>Free to start</h2>
<p>Every exam has a free preview and a 7-day free trial of everything. After that you pay once per exam, in INR, with no subscription. <a href="/faq">Read the FAQ</a>.</p>`)
  return fillTemplate(template, {
    path: '/', title, description, body,
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Prep Vault', description, inLanguage: 'en-IN', publisher: { '@id': ORG['@id'] } },
      { ...ORG, description: 'Question bank and mock tests for Indian competitive exams.', areaServed: 'IN', email: 'support@prepvault.online' },
    ] },
  })
}

/** "/faq": the same answers the app shows (src/lib/faq.ts, loaded through Vite so the numbers come from paywall.ts). */
export function renderFaqPage(template, faqGroups) {
  const all = faqGroups.flatMap((g) => g.items)
  const body = wrap(`${crumbs([['/', 'Prep Vault'], [null, 'FAQ']])}<h1>Frequently asked questions</h1>
<p>The free trial, the free preview, payments and how Prep Vault works.</p>
${faqGroups.map((g) => `<h2>${esc(g.title)}</h2>${g.items.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`).join('')}`)
  return fillTemplate(template, {
    path: '/faq', title: 'Prep Vault FAQ: Free Trial, Pricing, Payments & Access',
    description: clip('How the Prep Vault free preview and 7-day trial work, what an exam unlock costs, how payments are handled and how answers are checked.', 158),
    body, jsonld: { '@context': 'https://schema.org', '@graph': [breadcrumbLd([['/', 'Prep Vault'], ['/faq', 'FAQ']]), faqLd(all)] },
  })
}

/** Per-exam chapter counts, grouped by subject, "unsorted" buckets left out: [{ subject, name, chapters: [{ id, name, n }] }]. */
export function examChapters(index, id) {
  const subjects = new Map(index.taxonomy.subjects.map((s) => [s.id, s]))
  const out = new Map()
  for (const [key, c] of Object.entries(index.counts[id] ?? {})) {
    const [sid, cid] = key.split('/')
    if (cid.endsWith('unsorted') || !c.n) continue
    const s = subjects.get(sid), ch = s?.chapters.find((x) => x.id === cid)
    if (!ch) continue
    if (!out.has(sid)) out.set(sid, { subject: sid, name: s.name, chapters: [] })
    out.get(sid).chapters.push({ id: cid, name: ch.name, n: c.n })
  }
  return [...out.values()].sort((a, b) => b.chapters.reduce((t, c) => t + c.n, 0) - a.chapters.reduce((t, c) => t + c.n, 0))
}

/** A chapter page is worth indexing once it has real depth: enough questions in at least one exam. */
export const MIN_CHAPTER_QUESTIONS = 25

/** Every chapter with enough questions: [{ subject, subjectName, ch, exams: [{ id, name, n }] }], exams by question count. */
export function chapterPages(index) {
  const out = []
  for (const s of index.taxonomy.subjects) for (const ch of s.chapters) {
    if (ch.id.endsWith('unsorted')) continue
    const exams = Object.keys(index.taxonomy.exams).map((id) => ({ id, name: index.taxonomy.exams[id], short: index.taxonomy.exam_syllabus?.[id]?.short ?? index.taxonomy.exams[id], n: index.counts[id]?.[`${s.id}/${ch.id}`]?.n ?? 0 })).filter((e) => e.n).sort((a, b) => b.n - a.n)
    if (exams[0]?.n >= MIN_CHAPTER_QUESTIONS) out.push({ subject: s.id, subjectName: s.name, ch, exams })
  }
  return out
}

/** "/practice": every exam with a question bank. */
export function renderPracticeHub(template, index) {
  const ids = Object.keys(index.taxonomy.exams).filter((id) => examQuestions(index, id))
  const body = wrap(`${crumbs([['/', 'Prep Vault'], [null, 'Practice']])}<h1>Chapter-wise practice for ${ids.length} exams</h1>
<p>Pick an exam to practise its chapters and subtopics, or sit its previous year papers as timed mocks.</p>
${links(ids.map((id) => [`/practice/${id}`, index.taxonomy.exams[id], `${n(examQuestions(index, id))} questions`]))}`)
  return fillTemplate(template, { path: '/practice', title: 'Chapter-wise Practice Questions by Exam | Prep Vault', description: clip(`Chapter-wise MCQs with solutions for ${ids.length} exams: JEE Main, NEET UG, GATE, CAT, UPSC, SSC and more. Practise by chapter and subtopic, free preview included.`, 158), body, jsonld: { '@context': 'https://schema.org', ...breadcrumbLd([['/', 'Prep Vault'], ['/practice', 'Practice']]) } })
}

/** "/practice/<exam>": the exam's chapters with question counts, linking to the chapter pages that exist. */
export function renderPracticeExam(template, index, id, chapterSet, catalogIds) {
  const name = index.taxonomy.exams[id], total = examQuestions(index, id)
  const papers = index.papers.filter((p) => p.exam === id)
  const groups = examChapters(index, id)
  const path = `/practice/${id}`
  const body = wrap(`${crumbs([['/', 'Prep Vault'], ['/practice', 'Practice'], [null, name]])}<h1>${esc(name)}: chapter-wise questions${papers.length ? ' &amp; previous year papers' : ''}</h1>
<p>${n(total)} ${esc(name)} questions with solutions, organised by chapter${papers.length ? `, plus ${papers.length} past papers as timed mocks` : ''}. The free preview needs no card.</p>
${papers.length ? `<p><a href="/practice/${esc(id)}/pyq">${esc(name)} previous year question papers</a></p>` : ''}
${groups.map((g) => `<h2>${esc(g.name)}</h2>${links(g.chapters.map((c) => [chapterSet.has(`${g.subject}/${c.id}`) ? `/practice/${g.subject}/${c.id}` : path, c.name, `${n(c.n)} questions`]))}`).join('')}
${catalogIds.has(id) ? `<p><a href="/exams/${esc(id)}">${esc(name)} syllabus, exam pattern and eligibility</a></p>` : ''}`)
  return fillTemplate(template, {
    path, title: fit(name, (n) => `${n} Practice: Chapter-wise Questions${papers.length ? ' & PYQ Papers' : ''} | Prep Vault`, (n) => `${n} Chapter-wise Questions | Prep Vault`, (n) => `${n} Practice | Prep Vault`),
    description: clip(`${n(total)} ${name} questions with solutions, chapter by chapter${papers.length ? `, and ${papers.length} previous year papers as timed mocks` : ''}. Free preview on Prep Vault.`, 158),
    body, jsonld: { '@context': 'https://schema.org', ...breadcrumbLd([['/', 'Prep Vault'], ['/practice', 'Practice'], [path, name]]) },
  })
}

/** "/practice/<exam>/pyq": the exam's past papers, newest first. Only for exams that have papers. */
export function renderPyqPage(template, index, id) {
  const name = index.taxonomy.exams[id], path = `/practice/${id}/pyq`
  const papers = index.papers.filter((p) => p.exam === id).sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || String(b.name).localeCompare(String(a.name)))
  const years = papers.map((p) => p.year).filter(Boolean)
  const span = years.length ? (Math.min(...years) === Math.max(...years) ? `${years[0]}` : `${Math.min(...years)}-${Math.max(...years)}`) : ''
  const line = (p) => [p.name, p.count && `${p.count} questions`, p.duration_min && `${p.duration_min} min`, p.total_marks && `${p.total_marks} marks`].filter(Boolean).join(' · ')
  const body = wrap(`${crumbs([['/', 'Prep Vault'], ['/practice', 'Practice'], [`/practice/${id}`, name], [null, 'Previous year papers']])}<h1>${esc(name)} previous year question papers${span ? ` (${span})` : ''}</h1>
<p>${papers.length} ${esc(name)} papers with answer keys and solutions. Sit any of them as a timed mock with the real marking scheme, or practise the same questions chapter by chapter. The free preview includes full papers; no card needed.</p>
<ul>${papers.map((p) => `<li>${esc(line(p))}</li>`).join('')}</ul>
<p><a href="/practice/${esc(id)}">${esc(name)} chapter-wise practice</a></p>`)
  return fillTemplate(template, {
    path, title: fit(name, (n) => `${n} Previous Year Question Papers${span ? ` ${span}` : ''} with Solutions | Prep Vault`, (n) => `${n} Previous Year Papers${span ? ` ${span}` : ''} with Solutions | Prep Vault`, (n) => `${n} Previous Year Papers${span ? ` ${span}` : ''} | Prep Vault`, (n) => `${n} Previous Year Papers | Prep Vault`),
    description: clip(`${papers.length} ${name} previous year question papers${span ? ` from ${span}` : ''} with answer keys and solutions. Practise them as timed mock tests on Prep Vault.`, 158),
    body, jsonld: { '@context': 'https://schema.org', ...breadcrumbLd([['/', 'Prep Vault'], [`/practice/${id}`, name], [path, 'Previous year papers']]) },
  })
}

/** A chapter page's title. `level` 0: the plain title. 1: another chapter page would get the same title (twin chapters of one subject, or a chapter name
 * used in two subjects), so the top exam (and the subject, when it fits) go in and only the chapter name is shortened. 2: level 1 still collided, so the
 * subject goes in whatever the length (a clipped title beats two pages with the same one). `true` counts as 1. */
export function chapterTitle({ subjectName, ch, exams }, level = 0) {
  const top = exams.slice(0, 3).map((e) => e.short ?? e.name) // short labels ("ESE", "JAM PH"): the full names are too long for a title
  if (level === 2) return fit(ch.name, (n) => `${n} (${subjectName}) Questions for ${top[0]} | Prep Vault`, (n) => `${n} (${subjectName}) Questions | Prep Vault`)
  if (level) return fit(ch.name, (n) => `${n} (${subjectName}) Questions for ${top[0]} | Prep Vault`, (n) => `${n} Questions for ${top[0]} | Prep Vault`)
  return fit(ch.name, (n) => `${n} Questions with Solutions for ${top.join(', ')} | Prep Vault`, (n) => `${n} Questions with Solutions for ${top[0]} | Prep Vault`, (n) => `${n} Questions with Solutions | Prep Vault`, (n) => `${n} Questions | Prep Vault`)
}

/** "/practice/<subject>/<chapter>": one chapter across every exam that asks it. */
export function renderChapterPage(template, page, sheetHref, level = 0) {
  const { subject, subjectName, ch, exams } = page
  const path = `/practice/${subject}/${ch.id}`
  const subs = Object.values(ch.subtopics ?? {})
  const top = exams.slice(0, 3).map((e) => e.name)
  const body = wrap(`${crumbs([['/', 'Prep Vault'], ['/practice', 'Practice'], [null, ch.name]])}<h1>${esc(ch.name)}: ${esc(subjectName)} questions with solutions</h1>
<p>Practise ${esc(ch.name)} (${esc(subjectName)}) chapter-wise, with questions from ${exams.length === 1 ? esc(exams[0].name) : `${exams.length} exams`} and a solution for each. A free preview needs no card.</p>
<h2>Questions by exam</h2>${links(exams.map((e) => [`/practice/${e.id}`, e.name, `${n(e.n)} questions`]))}
${subs.length ? `<h2>Subtopics covered</h2>${list(subs)}` : ''}
${sheetHref ? `<p><a href="${esc(sheetHref)}">${esc(ch.name)} cheat sheet (free PDF)</a></p>` : ''}`)
  return fillTemplate(template, {
    path, title: chapterTitle(page, level),
    description: clip(`${ch.name} (${subjectName}) practice questions with solutions${subs.length ? `, covering ${subs.slice(0, 4).join(', ')}` : ''}. Asked in ${top.join(', ')}${exams.length > 3 ? ' and more' : ''}. Free preview on Prep Vault.`, 158),
    body, jsonld: { '@context': 'https://schema.org', ...breadcrumbLd([['/', 'Prep Vault'], ['/practice', 'Practice'], [path, ch.name]]) },
  })
}

/** "/learn" and "/learn/<exam>": the cheat sheets of an exam as plain links (this is how crawlers find every sheet). */
export function renderLearnExam(template, examId, examName, sheets) {
  const path = `/learn/${examId}`
  const list_ = Object.entries(sheets).sort((a, b) => a[1].subject.localeCompare(b[1].subject) || a[1].no - b[1].no)
  const body = wrap(`${crumbs([['/', 'Prep Vault'], [null, 'Learn']])}<h1>Cheat sheets for ${esc(examName)}</h1>
<p>${list_.length} chapter-wise PDF cheat sheets: concepts, every formula, how each idea is asked and the mistakes that cost marks. Free to read and download, no account needed.</p>
${links(list_.map(([key, s]) => [`/learn/${examId}/${key}`, s.title, `${s.pages} pages, ${s.formulas} formulas`]))}`)
  return fillTemplate(template, {
    path, title: fit(examName, (n) => `${n} Cheat Sheets & Formula PDFs (Free) | Prep Vault`, (n) => `${n} Cheat Sheets (Free) | Prep Vault`),
    description: clip(`Free ${examName} cheat sheets: ${list_.length} chapter-wise PDFs with concepts, all formulas, worked examples and last-minute checklists. Read online or download.`, 158),
    body, jsonld: { '@context': 'https://schema.org', ...breadcrumbLd([['/', 'Prep Vault'], [path, 'Learn']]) },
  })
}

/** "/learn/<exam>/<subject>/<chapter>": one cheat sheet, with its table of contents as text. */
export function renderSheetPage(template, examId, examName, key, s, examShort = examName) {
  const path = `/learn/${examId}/${key}`
  const tag = examShort || examName
  const image = s.thumb ? `${SITE}/learn/${encodeURI(s.thumb)}` : undefined
  const body = wrap(`${crumbs([['/', 'Prep Vault'], [`/learn/${examId}`, `${examName} cheat sheets`], [null, s.title]])}<h1>${esc(s.title)}: ${esc(examName)} cheat sheet</h1>
<p>${s.pages} pages, ${s.formulas} formulas. ${s.updated ? `Updated ${esc(s.updated)}. ` : ''}Free to read and download.</p>
<h2>What is inside</h2>${list(s.topics.map(([t, p]) => `${t} (page ${p})`))}
${s.refs?.length ? `<h2>References</h2>${list(s.refs)}` : ''}
<p><a href="/learn/${esc(encodeURI(s.pdf))}">Download the PDF (${esc(fmtMB(s.pdfBytes))})</a> · <a href="/practice/${esc(key)}">Practise ${esc(s.title)} questions</a></p>`)
  return fillTemplate(template, {
    path, image, title: fit(s.title, (n) => `${n} Cheat Sheet for ${examName}: Formulas & Concepts (PDF) | Prep Vault`, (n) => `${n} ${examName} Cheat Sheet: Formulas (PDF) | Prep Vault`, (n) => `${n} ${examName} Cheat Sheet | Prep Vault`, (n) => `${n} ${tag} Cheat Sheet | Prep Vault`, (n) => `${n} (${tag}) Cheat Sheet | Prep Vault`),
    description: clip(`${s.title} for ${examName}: ${s.pages}-page free PDF cheat sheet with ${s.formulas} formulas, ${s.topics.slice(0, 4).map((t) => t[0]).join(', ')} and more.`, 158),
    body, jsonld: { '@context': 'https://schema.org', '@graph': [breadcrumbLd([['/', 'Prep Vault'], [`/learn/${examId}`, `${examName} cheat sheets`], [path, s.title]]), { '@type': 'LearningResource', name: `${s.title} cheat sheet for ${examName}`, learningResourceType: 'Cheat sheet', inLanguage: 'en', isAccessibleForFree: true, provider: { '@id': ORG['@id'] }, ...(image ? { image } : {}), encoding: { '@type': 'MediaObject', contentUrl: `${SITE}/learn/${encodeURI(s.pdf)}`, encodingFormat: 'application/pdf', contentSize: `${s.pdfBytes}` } }] },
  })
}
const fmtMB = (b) => (b >= 1 << 20 ? `${(b / (1 << 20)).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`)

/** The pack prices, read from the same source file the app uses (web/src/lib/paywall.ts) so the static pages can never disagree with it. */
export function readPackPrices(paywallSource) {
  const m = /PACK_PRICE_INR[^=]*=\s*\{([^}]*)\}/.exec(paywallSource)
  if (!m) throw new Error('prerender: PACK_PRICE_INR not found in paywall.ts')
  const prices = Object.fromEntries([...m[1].matchAll(/(\d+)\s*:\s*(\d+)/g)].map((x) => [Number(x[1]), Number(x[2])]))
  if (!prices[1] || !prices[2] || !prices[4]) throw new Error('prerender: expected prices for 1, 2 and 4 exams')
  return prices
}

// Only the API and the exam-taking screens are blocked. Private pages (/account, /dashboard, ...) are NOT disallowed: they carry a noindex tag
// (src/lib/useSeo.ts), and a crawler that is not allowed to fetch a page can never see that tag, so the bare URL could still be listed.
export const robotsTxt = () => `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /mock/\nDisallow: /test/\nDisallow: /result/\n\nSitemap: ${SITE}/sitemap.xml\n`
