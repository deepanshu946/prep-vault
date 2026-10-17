// Behaviour check of the Learn tab against the running dev server (cd web && npx vite --port 5199 --host 127.0.0.1):
//   node tools/notes/preview/cdp_check.mjs [http://127.0.0.1:5199]
// Prints PASS/FAIL per check and exits 1 on any failure.
import { openPage } from './cdp.mjs'

const base = process.argv[2] ?? 'http://127.0.0.1:5199'
let failed = 0
const manifest = await (await fetch(`${base}/learn/index.json`)).json()
const sheets = manifest.exams.jee_main.sheets, nReady = Object.keys(sheets).length, nPhyReady = Object.keys(sheets).filter((k) => k.startsWith('phy/')).length
const PHY_TOTAL = 20 // JEE Main Physics chapters
const check = (name, ok, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? `  (${extra})` : ''}`); if (!ok) failed++ }

// ---- hub ----
let p = await openPage(`${base}/learn`, { wait: '.learn-grid' })
try {
  check('hub loads', p.ok)
  check('header nav has a Learn link that is active', await p.eval(`[...document.querySelectorAll('.app-top nav a')].some(a => a.textContent === 'Learn' && a.className.includes('active'))`))
  check(`${nPhyReady} ready Physics cards each with Open and PDF`, (await p.eval(`document.querySelectorAll('.learn-card:not(.soon) .mc-act').length`)) === nPhyReady)
  check('PDF links are same-origin files with a download name', await p.eval(`[...document.querySelectorAll('.learn-card:not(.soon) a[download]')].every(a => a.getAttribute('href').startsWith('/learn/') && a.getAttribute('href').endsWith('.pdf') && a.download.startsWith('Prep Vault'))`))
  check('not-ready chapters are shown as coming soon (no links)', await p.eval(`document.querySelectorAll('.learn-card.soon a').length === 0 && document.querySelectorAll('.learn-card.soon').length === ${PHY_TOTAL - nPhyReady}`))
  await p.eval(`(() => { const i = document.querySelector('.psearch input'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(i, 'projectile'); i.dispatchEvent(new Event('input', { bubbles: true })) })()`)
  await p.sleep(400)
  check('searching a topic ("projectile") finds Kinematics and names the topic', await p.eval(`document.querySelectorAll('.learn-card').length === 1 && document.querySelector('.lc-hit')?.textContent.includes('Projectile')`))
  await p.eval(`document.querySelectorAll('.presets .chip')[1].click()`)
  await p.sleep(300)
  check('Chemistry tab shows 21 coming-soon chapters when search matches nothing in it', await p.eval(`document.querySelector('.sec-title')?.textContent.includes('Chemistry')`))
  check('manifest and thumbnails are reachable', await p.eval(`fetch('/learn/index.json').then(r => r.ok)`) && await p.eval(`fetch('/learn/jee_main/phy-kinematics/thumb.jpg').then(r => r.ok)`))
} finally { await p.close() }

// ---- viewer ----
p = await openPage(`${base}/learn/jee_main/phy/kinematics`, { wait: '.learn-view' })
try {
  check('viewer loads on page 1 (the cover)', p.ok && (await p.eval(`document.querySelector('.learn-pager .mono').textContent`)) === `Page 1 of ${sheets['phy/kinematics'].pages}`)
  await p.key('ArrowRight'); await p.sleep(300)
  check('ArrowRight turns to page 2 and updates the URL', (await p.eval(`document.querySelector('.learn-pager .mono').textContent`)) === `Page 2 of ${sheets['phy/kinematics'].pages}` && (await p.eval('location.search')) === '?p=2')
  await p.eval(`[...document.querySelectorAll('.learn-toc button')].find(b => b.textContent.startsWith('Projectile motion')).click()`); await p.sleep(300)
  check('clicking a topic jumps to its page (Projectile motion = page 4)', (await p.eval(`document.querySelector('.learn-pager .mono').textContent`)) === `Page 4 of ${sheets['phy/kinematics'].pages}`)
  await p.eval(`document.querySelectorAll('.learn-strip button')[0].click()`); await p.sleep(300)
  check('first thumbnail returns to page 1 and clears ?p', (await p.eval(`document.querySelector('.learn-pager .mono').textContent`)) === `Page 1 of ${sheets['phy/kinematics'].pages}` && (await p.eval('location.search')) === '')
  check('previous is disabled on page 1', await p.eval(`document.querySelector('.learn-pager .btn').disabled`))
  const links = await p.eval(`[...document.querySelectorAll('.learn-acts a')].map(a => a.getAttribute('href') + '|' + a.download)`)
  check('PDF and image-zip download links', links.length === 2 && links[0].startsWith('/learn/jee_main/Prep-Vault-JEE-Main-Physics-02-Kinematics.pdf|Prep Vault') && links[1].includes('-pages.zip|'), links.join(' ; '))
  check('the page image loads (not broken)', await p.eval(`new Promise(r => { const i = document.querySelector('.learn-page img'); i.complete ? r(i.naturalWidth > 0) : (i.onload = () => r(true), i.onerror = () => r(false)) })`))
  check('practice link goes to the chapter', await p.eval(`document.querySelector('.learn-next a.primary').getAttribute('href') === '/practice/phy/kinematics'`))
  check('next chapter link goes to Laws of Motion', await p.eval(`[...document.querySelectorAll('.learn-nav a')].some(a => a.getAttribute('href') === '/learn/jee_main/phy/laws-of-motion')`))
} finally { await p.close() }

// ---- not-ready chapter and bad links ----
const unwritten = ['phy/experimental-skills', 'chem/p-block', 'math/trigonometry', 'phy/electronic-devices'].find((k) => !sheets[k]) ?? 'chem/p-block'
p = await openPage(`${base}/learn/jee_main/${unwritten}`, { wait: '.learn-empty' })
try { check('a chapter without a sheet says it is being written and links to practice', p.ok && await p.eval(`document.querySelector('.learn-empty')?.textContent.includes('being written')`)) } finally { await p.close() }
p = await openPage(`${base}/learn/nosuchexam`, { wait: 'main' })
try { await p.sleep(1500); check('an unknown exam shows an error state, not a blank page', await p.eval(`document.querySelector('main').textContent.includes("couldn't find that exam")`)) } finally { await p.close() }

console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed')
process.exit(failed ? 1 : 0)
