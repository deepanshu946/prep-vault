// Audit of the phone UI beyond cdp_phone.mjs: navigation and scroll position, links and anchors, console errors, narrow widths and themes, desktop regressions.
//   cd web && npx vite --port 5199 --host 127.0.0.1     then     node tools/notes/preview/audit_phone.mjs [http://127.0.0.1:5199]
import { openPage } from './cdp.mjs'

const base = process.argv[2] ?? 'http://127.0.0.1:5199'
let failed = 0
const check = (name, ok, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? `  (${extra})` : ''}`); if (!ok) failed++ }
const seed = `localStorage.setItem('qb:local', JSON.stringify({ profile: { name: 'Test User', targets: ['jee_main', 'neet_ug'] }, stats: {}, attempts: [], bookmarks: [], mocks: [], notes: [] }))`
async function open(url, { width = 440, height = 956, scheme = 'light', theme, wait = 'main', ready } = {}) {
  const p = await openPage(`${base}/learn`, { width, height, scheme, wait: 'main' })
  await p.eval(`${seed}; ${theme ? `localStorage.setItem('qb-theme', ${JSON.stringify(theme)});` : ''} location.href = ${JSON.stringify(url)}`)
  await p.sleep(700); await p.until(`!!document.querySelector(${JSON.stringify(ready ?? wait)})`); await p.sleep(500)
  return p
}
const noise = (e) => /favicon|firestore|firebase|ERR_BLOCKED|net::|Failed to load resource.*(googleapis|gstatic)|fonts/i.test(e)

// ---------- 1. moving between pages: every new page opens at its top, back works, hash links land on their section ----------
let p = await open('/mocks', { ready: '.mock-card' })
try {
  const tabs = ['Learn', 'Practice', 'Progress', 'Home', 'Tests', 'Learn']
  for (const t of tabs) {
    await p.eval(`window.scrollTo({ top: 1400, behavior: 'instant' })`); await p.sleep(150)
    const from = await p.eval('location.pathname')
    await p.eval(`[...document.querySelectorAll('.tabbar a')].find(a => a.textContent === ${JSON.stringify(t)}).click()`); await p.sleep(900)
    const m = await p.eval(`({ path: location.pathname, y: Math.round(scrollY), blank: document.querySelector('main').innerText.trim().length < 20, active: document.querySelector('.tabbar a.active')?.textContent })`)
    check(`${from} -> ${t} tab: opens at the top, not blank, tab lit`, m.y === 0 && !m.blank && m.active === t, JSON.stringify(m))
  }
  await p.eval(`window.scrollTo({ top: 900, behavior: 'instant' })`); await p.sleep(150)
  await p.eval(`history.back()`); await p.sleep(900)
  const back = await p.eval(`({ path: location.pathname, y: Math.round(scrollY), blank: document.querySelector('main').innerText.trim().length < 20 })`)
  check('browser Back shows the previous page, filled (the browser puts back its scroll position)', !back.blank && ['/mocks', '/tests', '/learn'].includes(back.path), JSON.stringify(back))
  check('no console errors while switching tabs', p.errors.filter((e) => !noise(e)).length === 0, p.errors.filter((e) => !noise(e)).slice(0, 2).join(' | '))
} finally { await p.close() }

p = await open('/', { ready: '.exam-quick' })
try {
  for (const id of ['dates', 'pattern', 'syllabus']) {
    await p.eval(`document.querySelector('.exam-quick a[href$="#${id}"]').click()`); await p.sleep(1600)
    const m = await p.eval(`(() => { const el = document.getElementById(${JSON.stringify(id)}), h = document.querySelector('.app-top').getBoundingClientRect().bottom, b = document.querySelector('.anchor-bar')?.getBoundingClientRect().bottom ?? h; if (!el) return { missing: true, path: location.pathname }; const t = el.getBoundingClientRect().top; return { path: location.pathname, hash: location.hash, top: Math.round(t), under: Math.round(b), visible: t >= b - 4 && t < innerHeight - 100 } })()`)
    check(`Home shortcut #${id}: opens the exam page on that section, below the sticky bars`, !m.missing && m.visible, JSON.stringify(m))
    await p.eval(`history.back()`); await p.sleep(900)
    await p.until(`!!document.querySelector('.exam-quick')`)
  }
} finally { await p.close() }

// ---------- 2. links: every in-app link on the main phone pages points at a real route or a file that exists ----------
const routes = ['/', '/login', '/privacy', '/terms', '/refunds', '/contact', '/delivery', '/faq', '/bookmarks', '/account', '/account/purchases', '/account/purchases/:o', '/exams', '/exams/:i', '/exams/:i/unlock', '/exam/:i', '/learn', '/learn/:e', '/learn/:e/:s/:c', '/practice', '/practice/:e', '/practice/:e/pyq', '/practice/:e/bank', '/practice/:e/pyq/s/:s', '/practice/:e/bank/s/:s', '/practice/:e/s/:s', '/practice/:s/:c', '/mocks', '/tests', '/tests/:e/new', '/tests/:e/:t', '/dashboard', '/mock/:e/:p', '/test/:s', '/result/:s']
const re = routes.map((r) => new RegExp(`^${r.replace(/:[a-z]+/g, '[^/]+')}$`))
const pages = ['/', '/learn', '/learn/neet_ug', '/learn/jee_main/phy/kinematics', '/practice', '/mocks', '/tests', '/exams', '/exams/jee_main', '/dashboard', '/faq']
const seen = new Map()
for (const url of pages) {
  p = await open(url, { ready: 'main' })
  try {
    await p.sleep(1200)
    const links = await p.eval(`[...new Set([...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => h.startsWith('/') && !h.startsWith('//')))]`)
    for (const h of links) if (!seen.has(h)) seen.set(h, url)
    const errs = p.errors.filter((e) => !noise(e))
    check(`${url}: no console errors`, errs.length === 0, errs.slice(0, 2).join(' | '))
  } finally { await p.close() }
}
console.log(`\n${seen.size} distinct in-app links collected`)
const files = [], bad = []
for (const [h, from] of seen) {
  const path = h.split('#')[0].split('?')[0]
  if (/^\/(learn\/.+\.(pdf|zip|jpg)|content\/|img\/|assets\/|.*\.(png|svg|webmanifest|json)$)/.test(path) && !re.some((r) => r.test(path))) files.push(h)
  else if (!re.some((r) => r.test(path))) bad.push(`${h} (on ${from})`)
}
check('every in-app link matches a route', bad.length === 0, bad.slice(0, 5).join(' ; '))
let missing = []
for (const f of files) { const r = await fetch(base + encodeURI(decodeURI(f)), { method: 'GET' }); if (!r.ok || /text\/html/.test(r.headers.get('content-type') ?? '')) missing.push(`${f} -> ${r.status}`) }
check(`every linked file exists (${files.length} files)`, missing.length === 0, missing.slice(0, 5).join(' ; '))

// every exam page the catalogue links to has its info file, and every hash the Home card offers has a section on that exam's page
const cat = await (await fetch(`${base}/content/exams/index.json`)).json().catch(() => null)
if (cat) {
  const ids = cat.exams.map((e) => e.id), miss = []
  for (const id of ids) { const r = await fetch(`${base}/content/exams/${id}.json`); if (!r.ok) miss.push(id) }
  check(`all ${ids.length} catalogue exams have an info file`, miss.length === 0, miss.join(','))
} else console.log('SKIP  catalogue index not found at /content/exams/index.json')

// ---------- 3. narrow phones, dark and a warm theme: nothing spills sideways, tab labels fit ----------
const metrics = `(() => ({ over: document.documentElement.scrollWidth - innerWidth, tabs: [...document.querySelectorAll('.tabbar a span')].every(s => s.scrollWidth <= s.clientWidth + 1), bad: [...document.querySelectorAll('.mock-card,.excat-card,.learn-card,.free-card,.xp-exam')].slice(0, 30).filter(c => { const r = c.getBoundingClientRect(); return [...c.querySelectorAll('*')].some(e => { const q = e.getBoundingClientRect(); return q.width && (q.right > r.right + 1 || q.left < r.left - 1) }) }).length }))()`
for (const [w, scheme, theme] of [[360, 'light'], [390, 'dark'], [440, 'light', 'sepia']]) {
  for (const url of ['/', '/mocks', '/tests', '/exams', '/learn', '/learn/jee_main/phy/kinematics']) {
    p = await open(url, { width: w, height: 800, scheme, theme, ready: 'main' })
    try {
      await p.sleep(1000)
      const m = await p.eval(metrics)
      check(`${w}px ${theme ?? scheme} ${url}: no sideways scroll, labels fit, nothing pokes out`, m.over <= 0 && m.tabs && m.bad === 0, JSON.stringify(m))
    } finally { await p.close() }
  }
}

// ---------- 4. the Learn reader on a phone (full-screen pdf.js reader: top bar, floating pill, bottom sheets) ----------
p = await open('/learn/jee_main/phy/kinematics', { ready: '.lr' })
try {
  await p.until(`document.querySelectorAll('.lr .page canvas').length > 0`, 80); await p.sleep(500)
  const m = await p.eval(`(() => { const g = document.querySelector('.lr .page').getBoundingClientRect(), pill = document.querySelector('.lr-pill > div').getBoundingClientRect(), sc = document.querySelector('.lr-scroll'); return { pageW: Math.round(g.width), vw: innerWidth, pillOk: pill.left >= 0 && pill.right <= innerWidth, sideways: sc.scrollWidth > sc.clientWidth + 1, tap: [...document.querySelectorAll('.lr-pill .lr-ib, .lr-top .lr-ib')].every((b) => b.getBoundingClientRect().width >= 43) } })()`)
  check('reader: page fills the phone width, controls are 44px targets and the pill fits', m.pageW <= m.vw && m.pageW >= m.vw - 40 && m.pillOk && !m.sideways && m.tap, JSON.stringify(m))
  await p.eval(`document.querySelector('.lr-pill [aria-label="Next page"]').click()`); await p.sleep(700)
  check('reader: Next turns the page and the URL follows', (await p.eval('location.search')) === '?p=2')
  await p.eval(`document.querySelector('.lr-pill [aria-label="Contents and pages"]').click()`); await p.sleep(400)
  await p.eval(`document.querySelector('.learn-next .learn-nav a:last-child').click()`); await p.sleep(900)
  check('reader: next chapter opens from the contents sheet', (await p.eval('location.pathname')) === '/learn/jee_main/phy/laws-of-motion')
} finally { await p.close() }

// ---------- 5. desktop regressions: phone-only rules must not leak ----------
for (const url of ['/mocks', '/tests', '/exams', '/learn', '/']) {
  p = await open(url, { width: 1280, height: 900, ready: 'main' })
  try {
    await p.sleep(1200)
    const m = await p.eval(`(() => { const d = (s) => { const e = document.querySelector(s); return !e || getComputedStyle(e).display === 'none' }; const card = document.querySelector('.mock-card,.excat-card,.learn-card'); return { tabbar: d('.tabbar'), switchHidden: d('.tests-switch'), jumpHidden: d('.anchor-bar.phone-only'), over: document.documentElement.scrollWidth - innerWidth, cardW: card ? Math.round(card.getBoundingClientRect().width) : null, thumbShown: !!document.querySelector('.learn-card:not(.soon) .lc-thumb') && getComputedStyle(document.querySelector('.learn-card:not(.soon) .lc-thumb')).display !== 'none' } })()`)
    check(`desktop ${url}: no tab bar, no phone-only bars, no sideways scroll`, m.tabbar && m.switchHidden && m.jumpHidden && m.over <= 0, JSON.stringify(m))
    if (url === '/learn') check('desktop /learn: cards keep their cover thumbnail', m.thumbShown && m.cardW > 150)
    if (url === '/mocks' || url === '/exams') check(`desktop ${url}: cards are not stretched to phone tiles`, m.cardW && m.cardW < 330, `${m.cardW}px`)
  } finally { await p.close() }
}

console.log(failed ? `\n${failed} check(s) failed` : '\nall audit checks passed')
process.exit(failed ? 1 : 0)
