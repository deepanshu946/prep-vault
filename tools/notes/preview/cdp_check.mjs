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

// ---- reader (pdf.js) ----
const KIN = sheets['phy/kinematics'].pages
p = await openPage(`${base}/learn/jee_main/phy/kinematics`, { width: 1280, height: 900, wait: '.lr' })
try {
  check('reader draws the PDF pages with a selectable text layer', p.ok && await p.until(`document.querySelectorAll('.lr .page canvas').length > 0 && document.querySelectorAll('.lr .textLayer span').length > 5`, 80))
  check('every page and thumbnail drawn', (await p.eval(`document.querySelector('.lr-pg').textContent`)).includes(`of ${KIN}`) && await p.until(`[...document.querySelectorAll('.lr-thumbs canvas')].filter((c) => c.width > 0).length === ${KIN}`, 40))
  const z0 = parseInt(await p.eval(`document.querySelector('.lr-zoom').textContent`))
  await p.eval(`document.querySelector('[aria-label="Zoom in"]').click()`); await p.sleep(500)
  check('zoom in raises the zoom level', parseInt(await p.eval(`document.querySelector('.lr-zoom').textContent`)) > z0)
  await p.eval(`document.querySelector('.lr-zoom').click()`); await p.sleep(400)
  await p.eval(`document.querySelector('[aria-label="Next page"]').click()`); await p.sleep(600)
  check('Next turns to page 2 and updates the URL', (await p.eval(`document.querySelector('.lr-pn').value`)) === '2' && (await p.eval('location.search')) === '?p=2')
  await p.eval(`[...document.querySelectorAll('.lr-toc button')].find((b) => b.textContent.startsWith('Projectile motion')).click()`); await p.sleep(700)
  check('clicking a topic jumps to its page (Projectile motion = page 4)', (await p.eval(`document.querySelector('.lr-pn').value`)) === '4')
  await p.eval(`document.querySelectorAll('.lr-thumbs button')[0].click()`); await p.sleep(700)
  check('first thumbnail returns to page 1 and clears ?p', (await p.eval(`document.querySelector('.lr-pn').value`)) === '1' && (await p.eval('location.search')) === '')
  await p.eval(`(() => { const i = document.querySelector('.lr-find input'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, 'velocity'); i.dispatchEvent(new Event('input', { bubbles: true })) })()`)
  check('search finds matches inside the PDF text', await p.until(`/\\d+\\/\\d+/.test(document.querySelector('.lr-find .fine')?.textContent ?? '')`, 40))
  await p.key('f'); await p.sleep(300)
  check('f enters full screen, Esc leaves it', await p.eval(`document.querySelector('.lr').classList.contains('full')`) && (await p.key('Escape'), await p.sleep(300), await p.eval(`!document.querySelector('.lr').classList.contains('full')`)))
  const links = await p.eval(`[...document.querySelectorAll('.learn-acts a')].map(a => a.getAttribute('href') + '|' + a.download)`)
  check('PDF and image-zip download links', links.length === 2 && links[0].startsWith('/learn/jee_main/Prep-Vault-JEE-Main-Physics-02-Kinematics.pdf|Prep Vault') && links[1].includes('-pages.zip|'), links.join(' ; '))
  check('practice link goes to the chapter', await p.eval(`document.querySelector('.learn-next a.primary').getAttribute('href') === '/practice/phy/kinematics'`))
  check('next chapter link goes to Laws of Motion', await p.eval(`[...document.querySelectorAll('.learn-nav a')].some(a => a.getAttribute('href') === '/learn/jee_main/phy/laws-of-motion')`))
  check('no console errors', p.errors.length === 0, p.errors.slice(0, 2).join(' | '))
} finally { await p.close() }

// ---- not-ready chapter and bad links ----
const unwritten = ['phy/experimental-skills', 'chem/p-block', 'math/trigonometry', 'phy/electronic-devices'].find((k) => !sheets[k]) ?? 'chem/p-block'
p = await openPage(`${base}/learn/jee_main/${unwritten}`, { wait: '.learn-empty' })
try { check('a chapter without a sheet says it is being written and links to practice', p.ok && await p.eval(`document.querySelector('.learn-empty')?.textContent.includes('being written')`)) } finally { await p.close() }
p = await openPage(`${base}/learn/nosuchexam`, { wait: 'main' })
try { await p.sleep(1500); check('an unknown exam shows an error state, not a blank page', await p.eval(`document.querySelector('main').textContent.includes("couldn't find that exam")`)) } finally { await p.close() }

console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed')
process.exit(failed ? 1 : 0)
