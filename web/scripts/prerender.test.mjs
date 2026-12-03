import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import { chapterPages, chapterTitle, esc, plainPages, renderPlain, readPackPrices, renderChapterPage, renderExamPage, renderExamsIndex, renderGuidePage, renderHome, renderSheetPage, renderSitemap, robotsTxt } from './prerender-lib.mjs'

const template = '<html><head><title>Prep Vault</title>\n<meta name="description" content="old">\n<meta property="og:title" content="old">\n</head><body><div id="root"></div></body></html>'
const info = { id: 'jee_main', name: 'JEE Main', full_name: 'Joint Entrance Examination', category: 'Engineering', purpose: 'B.Tech <b>admission</b>', application_fee: 'Not verified for 2026', eligibility: { education: 'Class 12' } }

describe('prerender', () => {
  it('prerenders a stage guide with its own canonical URL, escaped text and a link back to the exam', () => {
    const g = { id: 'tier-2', kicker: 'Tier II', title: 'Descriptive <test> guide', summary: 'Essay and precis.', sections: [{ title: 'Plan', steps: ['Read all'], table: { head: ['Part'], rows: [['Essay']] } }] }
    const h = renderGuidePage(template, { ...info, guides: [g] }, g)
    expect(h).toContain('<link rel="canonical" href="https://prepvault.online/exams/jee_main/guide/tier-2">')
    expect(h).toContain('Descriptive &lt;test&gt; guide')
    expect(h).toContain('<li>Read all</li>')
    expect(h).toContain('href="/exams/jee_main"')
    expect(renderExamPage(template, { ...info, guides: [g] }, null)).toContain('/exams/jee_main/guide/tier-2')
  })
  it('fills title, description, canonical and content, and keeps the app mount point', () => {
    const h = renderExamPage(template, info, { papers: 3, questions: 1200 })
    expect(h).toContain('<title>JEE Main Syllabus, Exam Pattern &amp; Eligibility | Prep Vault</title>')
    expect(h).toContain('<link rel="canonical" href="https://prepvault.online/exams/jee_main">')
    expect(h).toContain('<div id="root"><main')
    expect(h).toContain('3 past papers')
    expect(h).not.toContain('content="old"')
  })
  it('escapes text from the info files, and valid JSON-LD cannot close its script tag', () => {
    const h = renderExamPage(template, { ...info, name: 'A</script><b>' }, null)
    expect(h).not.toContain('<b>admission</b>')
    expect(h).toContain('&lt;b&gt;admission&lt;/b&gt;')
    const ld = h.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[0]
    expect(ld.split('</script>').length).toBe(2) // only its own closing tag
  })
  it('omits facts flagged as unverified, and says "coming soon" without content', () => {
    const h = renderExamPage(template, info, null)
    expect(h).not.toContain('Not verified')
    expect(h).toContain('is coming soon')
  })
  it('exams index links every exam; sitemap and robots are well formed', () => {
    const h = renderExamsIndex(template, { categories: ['Engineering'], exams: [{ id: 'a', name: 'A', category: 'Engineering' }, { id: 'b', name: 'B', category: 'Engineering' }] })
    expect(h).toContain('href="/exams/a"') && expect(h).toContain('href="/exams/b"')
    expect(renderSitemap(['/', '/exams/a'], '2026-10-01')).toContain('<loc>https://prepvault.online/exams/a</loc>')
    expect(robotsTxt()).toContain('Disallow: /api/')
    expect(esc('<&">')).toBe('&lt;&amp;&quot;&gt;')
  })

  it('shows the pack prices on the page, and reads them from paywall.ts itself', () => {
    const prices = readPackPrices(fs.readFileSync(new URL('../src/lib/paywall.ts', import.meta.url), 'utf8'))
    expect(Object.keys(prices).sort()).toEqual(['1', '2', '4'])
    const h = renderExamPage(template, info, { papers: 1, questions: 10 }, prices)
    expect(h).toContain(`₹${prices[1]} (one exam)`)
    expect(h).toContain(`₹${prices[4]} for four exams`)
    expect(renderExamPage(template, info, null)).not.toContain('Pricing')
  })

  it('writes exactly one canonical, even when the template already has one, and text with $ patterns survives', () => {
    const withCanon = template.replace('</head>', '<link rel="canonical" href="https://prepvault.online/">\n</head>')
    const h = renderExamPage(withCanon, { ...info, purpose: "costs $& and $' more" }, null)
    expect(h.match(/rel="canonical"/g)).toHaveLength(1)
    expect(h).toContain('href="https://prepvault.online/exams/jee_main"')
    expect(h).toContain('costs $&amp; and $&#39; more')
  })
  it('titles that would be cut off use shorter wording instead', () => {
    const h = renderExamPage(template, { ...info, name: 'GATE Computer Science and Information Technology (CS)' }, null)
    expect(h).toContain('<title>GATE Computer Science and Information Technology (CS) Syllabus | Prep Vault</title>')
  })
  it('home and chapter pages carry their own title, canonical and structured data', () => {
    const index = { papers: [{ exam: 'a' }], taxonomy: { exams: { a: 'Exam A' }, subjects: [{ id: 's', name: 'Physics', chapters: [{ id: 'c1', name: 'Kinematics', subtopics: { x: 'Projectiles' } }, { id: 'tiny', name: 'Tiny' }, { id: 'c-unsorted', name: 'Rest' }] }] }, counts: { a: { 's/c1': { n: 40 }, 's/tiny': { n: 3 }, 's/c-unsorted': { n: 99 } } } }
    const home = renderHome(template, index, { categories: ['Engineering'], exams: [{ id: 'a', name: 'Exam A', category: 'Engineering' }] })
    expect(home).toContain('rel="canonical" href="https://prepvault.online/"')
    expect(home).toContain('"@type":"WebSite"')
    expect(home).toContain('href="/exams/a"')
    const pages = chapterPages(index)
    expect(pages.map((p) => p.ch.id)).toEqual(['c1']) // too few questions and "unsorted" buckets get no page
    const h = renderChapterPage(template, pages[0], '')
    expect(h).toContain('<title>Kinematics Questions with Solutions for Exam A | Prep Vault</title>')
    expect(h).toContain('href="https://prepvault.online/practice/s/c1"')
    expect(h).toContain('<li>Projectiles</li>')
  })
  it('sitemap takes per-page dates, and robots leaves private pages crawlable so their noindex can be read', () => {
    const x = renderSitemap(['/', { path: '/exams/a', lastmod: '2026-01-02' }], '2026-10-01')
    expect(x).toContain('<loc>https://prepvault.online/exams/a</loc><lastmod>2026-01-02</lastmod>')
    expect(x).toContain('<loc>https://prepvault.online/</loc><lastmod>2026-10-01</lastmod>')
    expect(robotsTxt()).not.toContain('Disallow: /account')
  })
})

describe('prerender: search titles and plain pages', () => {
  const B = { siteName: 'Prep Vault', supportEmail: 'help@x.in', responseTime: '2 business days', refundWindowDays: 7 }
  it('every plain page (policies, Mocks, Tests, Learn) gets its own title, description and canonical, and marks its path for the app', () => {
    const pages = plainPages({ B, trialDays: 7, learnLinks: [['/learn/a', 'A cheat sheets']] })
    expect(pages.map((p) => p.path)).toEqual(['/mocks', '/tests', '/learn', '/privacy', '/terms', '/refunds', '/contact', '/delivery'])
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length)
    for (const p of pages) {
      const h = renderPlain(template, p)
      expect(h).toContain(`<link rel="canonical" href="https://prepvault.online${p.path}">`)
      expect(h).toContain(`<meta name="prerender-path" content="${p.path}">`)
      expect(h).toMatch(/<h1>/)
      expect(p.intro.length).toBeLessThanOrEqual(158) // not clipped mid-sentence
    }
    expect(renderPlain(template, pages.find((p) => p.path === '/learn'))).toContain('href="/learn/a"')
  })
  it('a long chapter name keeps all its words (clipped by the search engine, never changed into another name)', () => {
    const pg = { subjectName: 'ESE Electrical Engineering', ch: { id: 'x', name: 'Engineering Mechanics and Strength of Materials' }, exams: [{ id: 'e', name: 'UPSC Engineering Services (ESE)', short: 'UPSC ESE', n: 40 }] }
    expect(chapterTitle(pg)).toBe('Engineering Mechanics and Strength of Materials Questions | Prep Vault')
    expect(chapterTitle(pg, 1)).toContain('Engineering Mechanics and Strength of Materials')
    expect(chapterTitle(pg, 1)).toContain('UPSC ESE') // twins are told apart by exam, then by subject
    expect(chapterTitle(pg, 2)).toContain('ESE Electrical Engineering')
  })
  it('shared cheat-sheet chapters keep their exam label so titles never collide across exams', () => {
    const s = { title: 'Atomic and Molecular Physics', pages: 9, formulas: 22, topics: [['Spectra', 2]], pdf: 'a.pdf', pdfBytes: 1024 }
    const h1 = renderSheetPage(template, 'csir_net', 'CSIR NET Physical Sciences', 'phy/msc-atomic-molecular', s, 'CSIR NET PS')
    const h2 = renderSheetPage(template, 'gate_ph', 'GATE Physics (PH)', 'phy/msc-atomic-molecular', s, 'GATE PH')
    const t1 = h1.match(/<title>([^<]*)<\/title>/)[1], t2 = h2.match(/<title>([^<]*)<\/title>/)[1]
    expect(t1).not.toBe(t2)
    expect(t1).toContain('CSIR NET PS')
    expect(t2).toContain('GATE PH')
  })
})
