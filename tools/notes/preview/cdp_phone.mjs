// Phone layout metrics (no screenshots): tab bar, horizontal overflow, card height and how many cards fit on the first screen, clipped text.
//   cd web && npx vite --port 5199 --host 127.0.0.1     then     node tools/notes/preview/cdp_phone.mjs [http://127.0.0.1:5199] [width] [height]
import { openPage } from './cdp.mjs'

const base = process.argv[2] ?? 'http://127.0.0.1:5199'
const width = Number(process.argv[3] ?? 440), height = Number(process.argv[4] ?? 956)
let failed = 0
const check = (name, ok, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? `  (${extra})` : ''}`); if (!ok) failed++ }

// what to measure per route: the card selector, and the least number of cards that must fit on the first screen
const pages = [
  { url: '/', wait: 'main', seed: true, ready: '.hello-card', cards: '.exam-quick a', min: 3 },
  { url: '/', wait: 'main', seed: true, ready: '.free-card', cards: '.free-card', min: 4 },
  { url: '/mocks', wait: '.mock-card', cards: '.mock-card', min: 12 },
  { url: '/tests', wait: '.mock-card, .empty-dash', cards: '.mock-card', min: 12 },
  { url: '/exams', wait: '.excat-card', cards: '.excat-card', min: 10 },
  { url: '/learn', wait: '.learn-card', cards: '.learn-card', min: 7 },
]

const measure = (sel) => `(() => {
  const vh = innerHeight, bar = document.querySelector('.tabbar')?.getBoundingClientRect()
  const cards = [...document.querySelectorAll(${JSON.stringify(sel)})]
  // scroll the first card up under the header, then count the cards that are fully on screen (that is what a student sees while browsing the list)
  const hdr = document.querySelector('.app-top')?.getBoundingClientRect().height ?? 56, sticky = document.querySelector('.anchor-bar.phone-only')?.getBoundingClientRect().height ?? 0
  const firstTop = cards[0] ? Math.round(cards[0].getBoundingClientRect().top + scrollY) : 0
  if (cards[0]) scrollTo({ top: firstTop - hdr - sticky - 8, behavior: 'instant' })
  const fit = cards.filter((c) => { const r = c.getBoundingClientRect(); return r.top >= hdr && r.bottom <= (bar ? bar.top : vh) }).length
  const h = cards.slice(0, 6).map((c) => Math.round(c.getBoundingClientRect().height))
  // text that is cut off or pokes out of its card
  const bad = cards.slice(0, 12).filter((c) => { const r = c.getBoundingClientRect(); return [...c.querySelectorAll('*')].some((e) => { const q = e.getBoundingClientRect(); return q.width && (q.right > r.right + 1 || q.left < r.left - 1) }) }).length
  return { vw: innerWidth, vh, over: document.documentElement.scrollWidth - innerWidth, tabs: [...document.querySelectorAll('.tabbar a')].map((a) => a.textContent), barBottom: bar ? Math.round(vh - bar.bottom) : null, barH: bar ? Math.round(bar.height) : null, n: cards.length, firstTop, fit, h, bad }
})()`

for (const pg of pages) {
  const p = await openPage(`${base}${pg.url}`, { width, height, scheme: 'light', wait: pg.wait })
  try {
    if (pg.seed) { // a signed-out profile with two focus exams, so Home shows the exam card
      await p.eval(`localStorage.setItem('qb:local', JSON.stringify({ profile: { name: 'Test User', targets: ['jee_main', 'neet_ug'] }, stats: {}, attempts: [], bookmarks: [], mocks: [], notes: [] })); location.reload()`)
      await p.sleep(500); await p.until(`!!document.querySelector(${JSON.stringify(pg.ready)})`)
    }
    await p.sleep(800)
    const m = await p.eval(measure(pg.cards))
    console.log(`\n${pg.url}`, JSON.stringify(m))
    check(`${pg.url}: loads`, p.ok)
    check(`${pg.url}: no sideways scroll`, m.over <= 0, `over ${m.over}`)
    check(`${pg.url}: five tabs`, m.tabs.length === 5 && m.tabs.join() === 'Home,Learn,Practice,Tests,Progress', m.tabs.join())
    check(`${pg.url}: tab bar sits on the bottom edge`, m.barBottom === 0, `gap ${m.barBottom}px`)
    check(`${pg.url}: at least ${pg.min} cards fit on one screen`, m.fit >= pg.min, `${m.fit} fit, heights ${m.h.join('/')}`)
    check(`${pg.url}: nothing pokes out of a card`, m.bad === 0, `${m.bad} cards`)
  } finally { await p.close() }
}

// ---------------- behaviour ----------------
const seed = `localStorage.setItem('qb:local', JSON.stringify({ profile: { name: 'Test User', targets: ['jee_main', 'neet_ug'] }, stats: {}, attempts: [], bookmarks: [], mocks: [], notes: [] }))`
const open = async (url, wait) => { const p = await openPage(`${base}/learn`, { width, height, scheme: 'light', wait: 'main' }); await p.eval(`${seed}; localStorage.removeItem('qb:tests-tab'); location.href = ${JSON.stringify(url)}`); await p.sleep(600); await p.until(`!!document.querySelector(${JSON.stringify(wait)})`); await p.sleep(500); return p }
let p = await open('/mocks', '.tests-switch')
try {
  check('Mock tests: Tests tab is the active tab', await p.eval(`document.querySelector('.tabbar a.active')?.textContent === 'Tests'`))
  check('Mock tests: switch shows both pages, Mock tests on', await p.eval(`[...document.querySelectorAll('.tests-switch a')].map(a => a.textContent + (a.classList.contains('on') ? '*' : '')).join('|')`) === 'Mock testsPast papers*|Test seriesReady-made')
  await p.eval(`document.querySelectorAll('.tests-switch a')[1].click()`); await p.sleep(900)
  check('switch opens Test series and keeps the Tests tab active', (await p.eval('location.pathname')) === '/tests' && await p.eval(`document.querySelector('.tabbar a.active')?.textContent === 'Tests'`))
  check('Test series: switch has Test series on', await p.eval(`document.querySelector('.tests-switch a.on')?.textContent.startsWith('Test series')`))
  const labels = await p.eval(`[...document.querySelectorAll('.anchor-bar.phone-only a')].map(a => a.textContent).join('|')`)
  check('Test series: sticky jump bar lists the sections', /Full tests|Mini mocks/.test(labels) && /Topic tests|Subject tests/.test(labels), labels)
  await p.eval(`[...document.querySelectorAll('.anchor-bar.phone-only a')].find(a => /Topic|Subject/.test(a.textContent)).click()`); await p.sleep(700)
  const top = await p.eval(`Math.round(document.getElementById('t-topic').getBoundingClientRect().top)`)
  check('jump bar scrolls to the topic tests and lights up', top >= 0 && top < 420 && await p.eval(`/Topic|Subject/.test(document.querySelector('.anchor-bar.phone-only a.on')?.textContent ?? '')`), `section top ${top}px`)
  check('jump bar stays pinned under the header', await p.eval(`(() => { const b = document.querySelector('.anchor-bar.phone-only').getBoundingClientRect(), h = document.querySelector('.app-top').getBoundingClientRect(); return Math.abs(b.top - h.bottom) <= 2 })()`))
} finally { await p.close() }

p = await open('/', '.exam-quick')
try {
  const hrefs = await p.eval(`[...document.querySelectorAll('.exam-quick a')].map(a => a.getAttribute('href')).join(' ')`)
  check('Home exam card links to Dates, Pattern, Syllabus and the exam page', ['#dates', '#pattern', '#syllabus', '/exams/jee_main'].every((x) => hrefs.includes(x)), hrefs)
  await p.eval(`document.querySelector('.plan-badge').click()`); await p.sleep(400)
  const d = await p.eval(`[...document.querySelectorAll('.sw-details')].map(a => a.getAttribute('href')).join(' ')`)
  check('exam switcher has a Details link per exam', d.includes('/exams/jee_main') && d.includes('/exams/neet_ug'), d)
  await p.eval(`document.querySelector('.sw-details').click()`); await p.sleep(900)
  check('Details opens the exam page', (await p.eval('location.pathname')) === '/exams/jee_main')
  check('exam page has its sticky jump bar', (await p.eval(`document.querySelectorAll('.anchor-bar a').length`)) >= 4)
  await p.eval(`document.querySelector('.tabbar a:nth-child(4)').click()`); await p.sleep(700)
  check('Tests tab opens Mock tests first', (await p.eval('location.pathname')) === '/mocks')
} finally { await p.close() }

p = await open('/learn/neet_ug', '.learn-empty')
try {
  const soon = await p.eval(`document.querySelectorAll('.learn-card.soon').length`)
  check('Learn: an exam with no sheets lists its chapters as coming soon', soon > 5 && await p.eval(`document.querySelectorAll('.learn-card:not(.soon)').length === 0 && !!document.querySelector('.learn-empty')`), `${soon} chapters`)
  const h = await p.eval(`Math.round(document.querySelector('.learn-card.soon').getBoundingClientRect().height)`)
  check('Learn: coming-soon rows are slim', h <= 48, `${h}px`)
} finally { await p.close() }

p = await open('/learn/jee_main', '.learn-card:not(.soon)')
try {
  check('Learn: JEE Main shows its ready sheets with Open and PDF', (await p.eval(`document.querySelectorAll('.learn-card:not(.soon) .mc-act a').length`)) >= 18)
  check('Learn: PDF links carry the chapter name', await p.eval(`[...document.querySelectorAll('.learn-card:not(.soon) a[download]')].every(a => /^Prep Vault - JEE Main - Physics - [0-9]{2} .+\.pdf$/.test(a.download))`))
} finally { await p.close() }

p = await open('/bookmarks', 'main')
try {
  const m = await p.eval(`(() => { const f = document.querySelector('.app-foot').getBoundingClientRect(), t = document.querySelector('.tabbar').getBoundingClientRect(); return { gap: Math.round(t.top - f.bottom), extra: document.documentElement.scrollHeight - innerHeight } })()`)
  check('short page: the site footer rests right above the tab bar (no float, no hidden strip)', Math.abs(m.gap) <= 3 && m.extra <= 1, JSON.stringify(m))
} finally { await p.close() }

// exam picker (first visit): all fields on screen at once, compact exam rows
p = await openPage(`${base}/`, { width, height, scheme: 'light', wait: '.xp-fields' })
try {
  await p.sleep(600)
  const m = await p.eval(`(() => { const f = document.querySelector('.xp-fields'), tiles = [...f.querySelectorAll('.xp-field')], d = document.querySelector('.xp').getBoundingClientRect(), r = f.getBoundingClientRect()
    return { tiles: tiles.length, sideways: f.scrollWidth - f.clientWidth, allShown: tiles.every((t) => { const q = t.getBoundingClientRect(); return q.left >= r.left - 1 && q.right <= r.right + 1 && q.bottom <= d.bottom }), fieldsH: Math.round(r.height), dialogH: Math.round(d.height), rows: [...document.querySelectorAll('.xp-exam')].slice(0, 6).map((e) => Math.round(e.getBoundingClientRect().height)), listH: Math.round(document.querySelector('.xp-exams').getBoundingClientRect().height) } })()`)
  console.log('\npicker', JSON.stringify(m))
  check('picker: every field is visible at once, no sideways scroll', m.tiles >= 10 && m.sideways <= 0 && m.allShown, `${m.tiles} fields`)
  check('picker: exam rows are compact', m.rows.length > 0 && Math.max(...m.rows) <= 92, m.rows.join('/'))
  const first = await p.eval(`document.querySelector('.xp-exam b')?.textContent`)
  await p.eval(`document.querySelectorAll('.xp-field')[1].click()`); await p.sleep(300)
  const second = await p.eval(`document.querySelector('.xp-exam b')?.textContent`)
  check('picker: tapping a field lists that field\'s exams', !!second && second !== first, `${first} -> ${second}`)
  check('picker: the list has room for at least four exams', m.listH >= 4 * 56, `${m.listH}px`)
} finally { await p.close() }

console.log(failed ? `\n${failed} check(s) failed` : '\nall phone checks passed')
process.exit(failed ? 1 : 0)
