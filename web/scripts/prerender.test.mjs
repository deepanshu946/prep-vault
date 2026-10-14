import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import { esc, readPackPrices, renderExamPage, renderExamsIndex, renderPracticePage, renderSitemap, robotsTxt } from './prerender-lib.mjs'

const template = '<html><head><title>Prep Vault</title>\n<meta name="description" content="old">\n<meta property="og:title" content="old">\n</head><body><div id="root"></div></body></html>'
const info = { id: 'jee_main', name: 'JEE Main', full_name: 'Joint Entrance Examination', category: 'Engineering', purpose: 'B.Tech <b>admission</b>', application_fee: 'Not verified for 2026', eligibility: { education: 'Class 12' } }

describe('prerender', () => {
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

  it('a page keeps exactly one canonical: the template home canonical is replaced, not duplicated', () => {
    const withCanon = template.replace('</head>', '<link rel="canonical" href="https://prepvault.online/">\n</head>')
    const h = renderExamPage(withCanon, info, null)
    expect(h.match(/rel="canonical"/g)).toHaveLength(1)
    expect(h).toContain('<link rel="canonical" href="https://prepvault.online/exams/jee_main">')
  })
  it('practice landing lists sections and chapters with counts, under its own canonical', () => {
    const h = renderPracticePage(template, { id: 'jee_main', name: 'JEE Main', papers: 171, questions: 27807, sections: [{ name: 'Physics', chapters: [{ name: 'Kinematics', n: 313 }] }] })
    expect(h).toContain('<title>JEE Main Chapter-wise Questions &amp; Previous Year Papers | Prep Vault</title>')
    expect(h).toContain('<link rel="canonical" href="https://prepvault.online/practice/jee_main">')
    expect(h).toContain('<h2>Physics</h2><ul><li>Kinematics: 313 questions</li></ul>')
    expect(h).toContain('27,807 questions')
  })
  it('sitemap uses a page lastmod when it is a date, else the build date; robots keeps personal screens out', () => {
    const x = renderSitemap(['/', { path: '/exams/a', lastmod: '2026-10-04' }, { path: '/exams/b', lastmod: 'unknown' }], '2026-10-14')
    expect(x).toContain('<loc>https://prepvault.online/exams/a</loc><lastmod>2026-10-04</lastmod>')
    expect(x).toContain('<loc>https://prepvault.online/exams/b</loc><lastmod>2026-10-14</lastmod>')
    for (const d of ['/dashboard', '/result/', '/test/', '/bookmarks', '/account']) expect(robotsTxt()).toContain(`Disallow: ${d}`)
    expect(robotsTxt()).not.toMatch(/Disallow: \/(exams|practice)\b/)
  })

  it('shows the pack prices on the page, and reads them from paywall.ts itself', () => {
    const prices = readPackPrices(fs.readFileSync(new URL('../src/lib/paywall.ts', import.meta.url), 'utf8'))
    expect(Object.keys(prices).sort()).toEqual(['1', '2', '4'])
    const h = renderExamPage(template, info, { papers: 1, questions: 10 }, prices)
    expect(h).toContain(`₹${prices[1]} (one exam)`)
    expect(h).toContain(`₹${prices[4]} for four exams`)
    expect(renderExamPage(template, info, null)).not.toContain('Pricing')
  })
})
