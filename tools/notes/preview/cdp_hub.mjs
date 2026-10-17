// Learn chapter list + "Continue reading" on desktop (shelf of covers) and phone (rows with open chevron + PDF icon), against the running dev server
// (cd web && npx vite --port 5199 --host 127.0.0.1):  node tools/notes/preview/cdp_hub.mjs
import { openPage } from './cdp.mjs'
const base = 'http://127.0.0.1:5199'
let failed = 0
const nPhy = Object.keys((await (await fetch(`${base}/learn/index.json`)).json()).exams.jee_main.sheets).filter((k) => k.startsWith('phy/')).length
const check = (name, ok, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? `  (${extra})` : ''}`); if (!ok) failed++ }
const SAVED = JSON.stringify({ exam: 'jee_main', subject: 'phy', chapter: 'kinematics', page: 3 })

for (const [label, width, height] of [['desktop', 1280, 900], ['phone', 390, 844]]) {
  const p = await openPage(`${base}/learn/jee_main`, { width, height, scheme: 'light', wait: '.learn-grid' })
  try {
    check(`${label}: no resume card for a first-time visitor`, p.ok && await p.eval(`!document.querySelector('.learn-resume')`))
    await p.eval(`localStorage.setItem('pv-learn-resume', ${JSON.stringify(SAVED)}); location.reload()`)
    await p.until(`!!document.querySelector('.learn-resume')`, 60)
    const r = await p.eval(`(() => { const a = document.querySelector('.learn-resume'); return { href: a.getAttribute('href'), text: a.textContent, w: Math.round(a.getBoundingClientRect().width), vw: innerWidth, btnH: Math.round(a.querySelector('.btn').getBoundingClientRect().height) } })()`)
    check(`${label}: resume card names the sheet and page and links to it`, r.text.includes('Kinematics') && r.text.includes('page 3 of 5') && r.href === '/learn/jee_main/phy/kinematics?p=3', `${r.text.slice(0, 60)} -> ${r.href}`)
    check(`${label}: resume card fits the screen`, r.w <= r.vw - 20 && (width > 600 || r.btnH >= 44), `${r.w}px`)
    const m = await p.eval(`(() => { const cards = [...document.querySelectorAll('.learn-card:not(.soon)')], c = cards[1], t = c.querySelector('.lc-thumb').getBoundingClientRect(), b = c.getBoundingClientRect(); const pt = (el) => { const r = el.getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) }; const open = c.querySelector('.mc-act .btn.primary'), pdf = c.querySelector('.mc-act a[download]'); const pdfR = pdf.getBoundingClientRect(); return { n: cards.length, cols: new Set(cards.map((x) => Math.round(x.getBoundingClientRect().top))).size, thumbRatio: +(t.width / t.height).toFixed(2), cardH: Math.round(b.height), topicsShown: getComputedStyle(c.querySelector('.lc-topics')).display, openShown: getComputedStyle(open).display, pdfH: Math.round(pdfR.height), pdfW: Math.round(pdfR.width), chevron: getComputedStyle(c.querySelector('.lc-go')).display, pdfIcon: getComputedStyle(c.querySelector('.lc-dl')).display, pdfWins: pt(pdf) === pdf || pdf.contains(pt(pdf)), overflow: document.documentElement.scrollWidth > innerWidth } })()`)
    check(`${label}: every ready Physics sheet is listed (${nPhy})`, m.n === nPhy)
    check(`${label}: PDF button stays tappable above the stretched row link`, m.pdfWins)
    if (width > 600) {
      check('desktop: shelf has several covers per row', m.cols <= 3, `${m.n} cards in ${m.cols} rows`)
      check('desktop: cover is a landscape crop of the page top', m.thumbRatio > 1.2 && m.thumbRatio < 1.5, String(m.thumbRatio))
      check('desktop: Open and PDF both shown, topics hidden', m.openShown !== 'none' && m.topicsShown === 'none')
    } else {
      check('phone: rows are compact (<= 96px) with a 44px PDF icon button and no Open button', m.cardH <= 96 && m.pdfH >= 44 && m.pdfW >= 44 && m.openShown === 'none', `row ${m.cardH}px, pdf ${m.pdfW}x${m.pdfH}px`)
      check('phone: row shows an open chevron and the download is an icon, not the word PDF', m.chevron === 'block' && m.pdfIcon === 'block' && await p.eval(`getComputedStyle(document.querySelectorAll('.learn-card:not(.soon) .lc-pdf-t')[1]).position === 'absolute'`))
      check('phone: intro paragraph hidden, no sideways scroll', await p.eval(`getComputedStyle(document.querySelector('.learn-hub-head p')).display === 'none'`) && !m.overflow)
    }
    await p.eval(`document.querySelectorAll('.learn-card:not(.soon) .lc-link')[1].click()`); await p.sleep(900)
    check(`${label}: tapping a chapter opens the reader`, (await p.eval('location.pathname')) === '/learn/jee_main/phy/kinematics')
    await p.until(`document.querySelectorAll('.lr .page canvas').length > 0`, 80); await p.sleep(500)
    await p.eval(`document.querySelector('[aria-label="Next page"]').click()`); await p.sleep(800)
    check(`${label}: the page you reach is remembered`, await p.eval(`JSON.parse(localStorage.getItem('pv-learn-resume')).page`) >= 2)
    check(`${label}: no console errors`, p.errors.length === 0, p.errors.slice(0, 2).join(' | '))
  } finally { await p.close() }
}
console.log(failed ? `\n${failed} FAILED` : '\nall passed')
process.exit(failed ? 1 : 0)
