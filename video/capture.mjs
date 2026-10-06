// Live-site UI stills + element boxes for the launch video. Usage: node capture.mjs [clip ...]
// Writes public/rec/<clip>/<NN>-<state>.png (1600x1000 CSS px, 2x, light) and boxes.json. Guest only, nothing is submitted.
import { chromium } from 'playwright'
import { mkdirSync, writeFileSync, appendFileSync, rmSync } from 'node:fs'

const SITE = process.env.SITE || 'https://prepvault.online'
let trialPatched = 0 // mock2026: local dev server, fake local user is put on trial by rewriting state.tsx in flight (no edits under web/)
const OUT = new URL('./public/rec/', import.meta.url).pathname
const CLIPS = ['practice', 'mock', 'tests', 'builder', 'examinfo', 'quick']
const want = process.argv.slice(2).length ? process.argv.slice(2) : CLIPS
const notes = []
const note = (m) => { notes.push(m); console.log('  NOTE', m) }

// Runs in every page before the app loads: hides guest banner / pricing / paywall text, scrollbars, toasts, animations.
function installClean() {
  const re = /₹|Unlock|Sign up free|Guest mode|Free preview|7-day|Locked|🔒|^\s*locked\s*$/
  const css = `[data-hide],.localbar,.toasty,.buybox,.trial-box,.price-note,.free-line,.sol-locked{display:none!important}
::-webkit-scrollbar{display:none!important}html{scrollbar-width:none!important;scroll-behavior:auto!important}
*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}`
  const run = () => {
    if (!document.getElementById('cap-css')) { const s = document.createElement('style'); s.id = 'cap-css'; s.textContent = css; (document.head || document.documentElement).append(s) }
    if (!document.body) return
    for (const el of document.body.querySelectorAll('*')) {
      if (el.closest('.app-top,.tabbar') || el.hasAttribute('data-hide') || ['SCRIPT', 'STYLE'].includes(el.tagName)) continue
      let own = ''; for (const n of el.childNodes) if (n.nodeType === 3) own += n.textContent
      if (re.test(own)) el.setAttribute('data-hide', '1')
    }
  }
  let t = 0
  new MutationObserver(() => { cancelAnimationFrame(t); t = requestAnimationFrame(run) }).observe(document, { childList: true, subtree: true, characterData: true })
  addEventListener('DOMContentLoaded', run); run()
}

const settle = async (page) => { await page.waitForLoadState('networkidle').catch(() => {}); await page.waitForTimeout(800) }

async function newCtx(browser, mobile = false) {
  const ctx = await browser.newContext(mobile
    ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, colorScheme: 'light', isMobile: true, hasTouch: true }
    : { viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2, colorScheme: 'light' })
  await ctx.addInitScript(installClean)
  if (process.env.SITE) await ctx.route('**/src/state.tsx*', async (route) => {
    const r = await route.fetch(); let body = await r.text()
    if (body.includes('u?.local ? NO_ACCESS')) { body = body.replace('u?.local ? NO_ACCESS', 'u?.local ? { exams: [], trialEndsAt: 9e12 }'); trialPatched++ }
    await route.fulfill({ response: r, body })
  })
  const page = await ctx.newPage()
  await page.goto(SITE + '/', { waitUntil: 'networkidle' }) // first load flags this browser as a guest, deep links need it
  await page.waitForTimeout(1500)
  return { ctx, page }
}

const go = async (page, path) => { await page.goto(SITE + path, { waitUntil: 'networkidle' }); await page.waitForTimeout(1500); await settle(page) }
const box = async (loc) => { try { const b = await loc.first().boundingBox({ timeout: 4000 }); return b ? { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) } : null } catch { return null } }
// scroll so the element's top sits `top` px below the viewport top
const scrollTo = async (loc, top = 110) => { await loc.first().evaluate((e, t) => scrollTo(0, e.getBoundingClientRect().top + scrollY - t), top); await new Promise((r) => setTimeout(r, 400)) }
const visibleOne = async (loc) => { // first element of `loc` that sits inside the viewport
  const n = await loc.count()
  for (let i = 0; i < n; i++) { const b = await loc.nth(i).boundingBox(); if (b && b.y >= 60 && b.y + b.height <= 1000) return loc.nth(i) }
  return loc.first()
}

let bad = 0, hiddenHits = 0, browserG
async function check(page, label) {
  const [vis, all] = await page.evaluate(() => [document.body.innerText, document.body.textContent])
  const hit = (s) => ['₹', 'Guest mode'].filter((k) => s.includes(k))
  if (hit(vis).length) { bad++; console.log('  !! VISIBLE forbidden text', hit(vis), 'in', label) }
  if (hit(all).length) hiddenHits++ // present in DOM but display:none
}

async function clip(name, browser, fn, mobile = false) {
  console.log('== ' + name)
  const dir = OUT + name + '/'
  const dirK = name === 'mock2026' ? OUT + 'mock/' : dir
  if (name === 'mock2026') for (const f of ['01-list', '02-instructions', '03-cbt', '04-marked', '05-calculator', '06-submit']) rmSync(dirK + f + '.png', { force: true })
  else rmSync(dir, { recursive: true, force: true })
  mkdirSync(dirK, { recursive: true })
  const { ctx, page } = await newCtx(browser, mobile)
  const boxes = {}
  const state = async (id, spec = {}, { full = false } = {}) => {
    await settle(page)
    const rec = {}
    for (const [k, loc] of Object.entries(spec)) { const b = loc ? await box(loc) : null; rec[k] = b; if (!b) note(`${name}/${id}: box "${k}" not found`) }
    rec._scroll = { x: 0, y: Math.round(await page.evaluate(() => scrollY)), w: 0, h: 0 }
    await page.screenshot({ path: dirK + id + '.png', fullPage: full })
    await check(page, name + '/' + id)
    boxes[id] = rec
    console.log('  saved', id, Object.entries(rec).filter(([k, v]) => k[0] !== '_' && v).map(([k]) => k).join(','))
  }
  try { await fn(page, state) } catch (e) { note(`${name}: stopped early, ${String(e.message).split('\n').slice(0,4).join(' ')}`) }
  writeFileSync(dirK + 'boxes.json', JSON.stringify(boxes, null, 2))
  await ctx.close()
}

// Opens JEE Main practice, the first Physics chapter, and the first free MCQ with 4 options. Returns the question locator.
async function openFreeQuestion(page) {
  await go(page, '/practice/jee_main/pyq')
  await page.waitForSelector('.subj', { timeout: 60000 })
  await page.evaluate(() => { const d = document.querySelector('details.subj'); if (d) d.open = true })
  await page.locator('.chap > summary a').first().click()
  await page.waitForSelector('.q .opt', { timeout: 30000 }); await settle(page)
  const rows = page.locator('.qrow:not(.locked)'), n = await rows.count()
  for (let i = 0; i < n; i++) {
    await rows.nth(i).click(); await settle(page)
    if ((await page.locator('.q .opt').count()) === 4) return page.locator('.q').first()
  }
  note('no free 4-option MCQ found in the first chapter, using the open question'); return page.locator('.q').first()
}

const O = (page) => page.locator('.q .opt')

const clips = {
  async practice(page, state) {
    await go(page, '/practice/jee_main/pyq')
    await page.waitForSelector('.subj', { timeout: 60000 })
    await page.evaluate(() => { const d = document.querySelector('details.subj'); if (d) d.open = true }); await settle(page)
    const ch = page.locator('details.subj').first().locator('.chap > summary')
    await state('01-chapters', { chapter1: ch.nth(0), chapter2: ch.nth(1), chapter3: ch.nth(2) })
    const q = await openFreeQuestion(page)
    await scrollTo(q, 90)
    await state('02-question', { optA: O(page).nth(0), optB: O(page).nth(1), optC: O(page).nth(2), optD: O(page).nth(3), stem: q.locator('.stem-t') })
    // guests never get the solution, so learn the key in a throwaway context (answer A, read the highlighted option), then click it for real
    const { ctx: c2, page: p2 } = await newCtx(browserG)
    const q2 = await openFreeQuestion(p2)
    await O(p2).nth(0).click(); await q2.locator('.q-act .btn.primary').click(); await settle(p2)
    const classes = await O(p2).evaluateAll((els) => els.map((e) => e.className))
    await c2.close()
    const idx = Math.max(0, classes.findIndex((c) => /\bcorrect\b/.test(c)))
    await O(page).nth(idx).click()
    await q.locator('.q-act .btn.primary').click(); await settle(page)
    if (!(await q.locator('.verdict.ok').count())) note('practice/03: verdict was not Correct')
    await scrollTo(q, 90)
    note('practice/03: guests see no solution (it is locked for non-owners), so there is no solution box; the Home hero specimen is saved as 04-specimen instead')
    await state('03-answered', { correct: q.locator('.opt.correct'), verdict: q.locator('.verdict'), stem: q.locator('.stem-t') })
    await go(page, '/')
    await state('04-specimen', { specimen: page.locator('.specimen'), specimenSolution: page.locator('.specimen-sol') })
  },

  async mock(page, state) {
    await go(page, '/mocks')
    await page.locator('.tabs button').filter({ hasText: 'JEE Main' }).first().click(); await settle(page)
    const card = page.locator('.mock-card:not(.locked)').first()
    if (!(await card.count())) throw new Error('no free JEE Main mock for guests')
    console.log('  paper:', (await card.innerText()).replace(/\n+/g, ' | '))
    await scrollTo(card, 300)
    await state('01-list', { paperRow: card })
    await card.locator('a.btn').click(); await page.waitForURL(/\/mock\//); await settle(page)
    const read = page.locator('.agree input'); if (await read.count()) await read.check()
    const fs = page.locator('.fs-opt input'); if (await fs.count() && await fs.isChecked()) await fs.uncheck()
    const start = page.locator('button.btn.primary').filter({ hasText: /^Start (mock|test)$/ })
    await state('02-instructions', { startBtn: start })
    await start.click(); await page.waitForSelector('.mock-q .opt, .mock-q .nat', { timeout: 30000 }); await settle(page)
    const calc = page.locator('button[aria-label="Calculator"]'), submit = page.locator('.timer button.btn.primary')
    await state('03-cbt', { timer: page.locator('.timer .t'), palette: page.locator('.palette'), markBtn: page.getByRole('button', { name: /Mark for review/ }), question: page.locator('.mock-q'), calcBtn: calc, submitBtn: submit })
    if (await page.locator('.mock-q .opt').count()) await page.locator('.mock-q .opt').first().click()
    await page.getByRole('button', { name: /Mark for review/ }).click(); await settle(page)
    await state('04-marked', { markedCell: page.locator('.pal .pb').first() })
    await submit.click(); await settle(page)
    await state('06-submit', { summary: page.locator('.modal') })
    await page.getByRole('button', { name: 'Back to test' }).click() // never confirm
    if (await calc.count()) { await calc.click(); await settle(page); await state('05-calculator', { calculator: page.locator('.calc') }); return }
    // JEE Main has no on-screen calculator (the real exam has none); use a free JAM paper, which does
    note('mock/05: JEE Main mocks have no calculator, 05-calculator comes from the first free IIT JAM Physics mock')
    await go(page, '/mocks')
    await page.locator('.tabs button').filter({ hasText: 'JAM PH' }).first().click(); await settle(page)
    await page.locator('.mock-card:not(.locked) a.btn').first().click(); await page.waitForURL(/\/mock\//); await settle(page)
    const r2 = page.locator('.agree input'); if (await r2.count()) await r2.check()
    const f2 = page.locator('.fs-opt input'); if (await f2.count() && await f2.isChecked()) await f2.uncheck()
    await page.locator('button.btn.primary').filter({ hasText: /^Start (mock|test)$/ }).click()
    await page.waitForSelector('.mock-q', { timeout: 30000 }); await settle(page)
    await page.locator('button[aria-label="Calculator"]').click(); await settle(page)
    await state('05-calculator', { calculator: page.locator('.calc'), calcBtn: page.locator('button[aria-label="Calculator"]') })
  },

  // Latest JEE Main 2026 paper (8 Apr Shift 2) from the local dev server: SITE=http://localhost:5173 node capture.mjs mock2026
  async mock2026(page, state) {
    if (!process.env.SITE) throw new Error('set SITE=http://localhost:5173')
    await go(page, '/mocks')
    if (!trialPatched) throw new Error('state.tsx trial patch did not apply')
    console.log('  trial patch applied x' + trialPatched)
    await page.addStyleTag({ content: '[data-hide],.trial-box,.trial,[class*=trial]{display:none!important}' })
    await page.locator('.tabs button').filter({ hasText: 'JEE Main' }).first().click(); await settle(page)
    const card = page.locator('.mock-card').filter({ hasText: /8 Apr/ }).filter({ hasText: /Shift 2/ }).filter({ hasText: /2026/ }).first()
    if (!(await card.count())) throw new Error('8 Apr 2026 Shift 2 card not found')
    console.log('  paper:', (await card.innerText()).replace(/\n+/g, ' | '))
    await scrollTo(card, 300)
    await state('01-list', { paperRow: card })
    await card.locator('a.btn').click(); await page.waitForURL(/\/mock\//); await settle(page)
    const read = page.locator('.agree input'); if (await read.count()) await read.check()
    const fs = page.locator('.fs-opt input'); if (await fs.count() && await fs.isChecked()) await fs.uncheck()
    const start = page.locator('button.btn.primary').filter({ hasText: /^Start (mock|test)$/ })
    await state('02-instructions', { startBtn: start })
    await start.click(); await page.waitForSelector('.mock-q .opt, .mock-q .nat', { timeout: 30000 }); await settle(page)
    const submit = page.locator('.timer button.btn.primary')
    const imgsOk = () => page.locator('.mock-q img').evaluateAll((a) => a.every((i) => i.complete && i.naturalWidth > 0))
    const cells = page.locator('.pal .pb'), nc = await cells.count()
    let qn = 0
    for (let i = 0; i < nc; i++) { await cells.nth(i).click(); await settle(page); if (await imgsOk()) { qn = i + 1; break } }
    if (!qn) throw new Error('no question with all images loaded')
    if (qn > 1) note(`mock2026: question 1 had a broken image, using question ${qn}`)
    console.log('  question used:', qn)
    const O2 = page.locator('.mock-q .opt'), mark = page.getByRole('button', { name: /Mark for review/ })
    const cand = page.locator('.cand'), grid = page.locator('.palette .pal').first(), legend = page.locator('.palette .legend')
    await state('03-cbt', { timer: page.locator('.timer .t'), palette: page.locator('.palette'), markBtn: mark, question: page.locator('.mock-q'), submitBtn: submit, candidate: cand })
    const leg = () => legend.locator('span').evaluateAll((a) => Object.fromEntries(a.map((e) => [e.textContent.replace(/\d+/, '').trim(), e.querySelector('i').textContent])))
    const before = await leg()
    if (await O2.count()) await O2.nth(1).click()
    await state('03b-selected', { opt1: O2.nth(0), opt2: O2.nth(1), opt3: O2.nth(2), opt4: O2.nth(3), selected: O2.nth(1), markBtn: mark, paletteGrid: grid, cell1: cells.nth(qn - 1), legend, candidate: cand })
    await mark.click(); await settle(page)
    const after = await leg(); console.log('  legend before', JSON.stringify(before), 'after', JSON.stringify(after))
    await state('04-marked', { markedCell: cells.nth(qn - 1), paletteGrid: grid, legend, markedCount: legend.locator('span').filter({ hasText: /^\d+Answered & marked/ }), candidate: cand })
    await submit.click(); await settle(page)
    await state('06-submit', { summary: page.locator('.modal') })
    await page.getByRole('button', { name: 'Back to test' }).click() // never confirm
  },

  async tests(page, state) {
    await go(page, '/tests')
    await page.locator('.tabs button').filter({ hasText: 'JEE Main' }).first().click(); await settle(page)
    console.log('  headings:', (await page.locator('.sec-title').allInnerTexts()).join(' || ').replace(/\n/g, ' '))
    const set = async () => ({
      full: await visibleOne(page.locator('.mock-card')),
      chapter: await visibleOne(page.locator('.trow')),
      topic: await visibleOne(page.locator('.tc .tt')),
    })
    await state('01-top', await set())
    await page.evaluate(() => scrollTo(0, 800)); await page.waitForTimeout(400)
    await state('02-scrolled', await set())
  },

  async builder(page, state) {
    await go(page, '/tests/jee_main/new')
    await page.waitForSelector('.card.step', { timeout: 30000 })
    const steps = page.locator('.card.step'), chip = (t) => steps.nth(0).locator('.chip', { hasText: t }), sum = page.locator('.sumcard')
    await state('01-initial', { srcBank: chip('Question bank'), srcPyq: chip('Past papers'), srcBoth: chip('Both'), topicsCard: steps.nth(1), summary: sum })
    await chip('Both').click(); await settle(page)
    const blocks = page.locator('.subj-block'), pick = [blocks.nth(0).locator('.chip').nth(1), blocks.nth(0).locator('.chip').nth(2), blocks.nth(1).locator('.chip').nth(1), blocks.nth(2).locator('.chip').nth(0)]
    for (const c of pick) { await c.click(); await page.waitForTimeout(150) }
    await scrollTo(steps.nth(1), 80)
    await state('02-chapters', { chip1: pick[0], chip2: pick[1], chip3: pick[2], chip4: pick[3], summary: sum })
    const sec = steps.nth(2), plus = sec.locator('.stepper button[aria-label^="More"]')
    await scrollTo(sec, 90)
    await state('03-sections', { stepperPlus: plus, sectionsCard: sec, summary: sum })
    await plus.first().click(); await settle(page)
    await state('04-plus', { stepperPlus: plus, sectionsCard: sec, summary: sum })
    const time = steps.nth(3)
    await scrollTo(time, 90)
    await state('05-time', { timeInput: time.locator('.numin'), negOn: time.locator('.chip', { hasText: /^On$/ }), startBtn: sum.locator('.btn.primary'), summary: sum }) // Start is never pressed
  },

  async examinfo(page, state) {
    await go(page, '/exams/jee_main')
    await page.waitForSelector('.xhero', { timeout: 30000 })
    const hero = page.locator('.xhero')
    await state('01-top', { stats: hero.locator('.xh-bottom .qf'), countdown: hero.locator('.cdwrap') })
    await scrollTo(page.locator('#dates'), 130)
    await state('02-dates', { keyDates: page.locator('#dates'), nextUp: page.locator('.sc-next') })
    const notices = page.locator('.blk').filter({ hasText: 'Latest notices' })
    if (await notices.count()) await scrollTo(notices, 130); else note('examinfo/03: no "Latest notices" block on the page')
    await state('03-notices', { notices })
    await go(page, '/')
    const up = page.locator('.card.up'); await scrollTo(up, 130)
    await state('05-home-comingup', { comingUp: up })
  },

  async quick(page, state) {
    const q = await openFreeQuestion(page); await scrollTo(q, 90)
    const bm = q.locator('.ibtn[aria-label="Bookmark"]')
    await state('01-bookmark', { bookmarkBtn: bm })
    await bm.click(); await settle(page)
    await state('02-bookmarked', { bookmarkBtn: bm })
    await q.locator('.ibtn[aria-label="Report an error"]').click(); await settle(page)
    await state('03-report', { reportDialog: q.locator('.report') })
    await q.locator('.report .btn.ghost', { hasText: 'Cancel' }).click(); await settle(page) // nothing is sent
    await page.locator('.app-top button[aria-label="Switch to dark theme"]').click(); await settle(page)
    await state('04-dark', {})
  },
}

const browser = await chromium.launch(); browserG = browser
for (const n of want) {
  if (!clips[n]) { console.log('unknown clip', n); continue }
  if (n === 'quick') { // mobile part needs its own context, run after the desktop states
    await clip('quick', browser, clips.quick)
    const dir = OUT + 'quick/'
    const { ctx, page } = await newCtx(browser, true)
    try {
      await go(page, '/practice/phy/units-measurements?exam=jee_main&kind=pyq')
      await page.locator('.qrow:not(.locked)').first().click(); await page.waitForSelector('.q .opt', { timeout: 30000 }); await settle(page)
      await page.locator('.q').first().evaluate((e) => scrollTo(0, e.getBoundingClientRect().top + scrollY - 60)); await page.waitForTimeout(400)
      await page.screenshot({ path: dir + '05-mobile.png' }); await check(page, 'quick/05-mobile'); console.log('  saved 05-mobile')
    } catch (e) { note('quick/05-mobile failed: ' + String(e.message).split('\n')[0]) }
    await ctx.close()
  } else await clip(n, browser, clips[n])
}
await browser.close()
mkdirSync(OUT, { recursive: true })
appendFileSync(OUT + 'NOTES.md', `\n## run ${new Date().toISOString()} (${want.join(', ')})\n` + (notes.length ? notes.map((x) => '- ' + x).join('\n') : '- no deviations') + '\n')
console.log(`\nvisible forbidden-text failures: ${bad}; shots whose hidden DOM still holds ₹/Guest mode: ${hiddenHits}`)
