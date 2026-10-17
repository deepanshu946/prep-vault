// The Learn PDF reader on desktop (panes, zoom, page jump, contents, search, full screen) and phone (overlay, pill, bottom sheets), against the running dev server
// (cd web && npx vite --port 5199 --host 127.0.0.1):  node tools/notes/preview/cdp_reader.mjs
import { openPage } from './cdp.mjs'
const base = 'http://127.0.0.1:5199', url = `${base}/learn/jee_main/phy/kinematics`
let failed = 0
const KIN = (await (await fetch(`${base}/learn/index.json`)).json()).exams.jee_main.sheets['phy/kinematics'].pages
const check = (name, ok, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? `  (${extra})` : ''}`); if (!ok) failed++ }

// ---- desktop ----
let p = await openPage(url, { width: 1280, height: 900, scheme: 'light', wait: '.lr' })
try {
  check('desktop reader mounts', p.ok)
  check('pdf.js drew the pages (canvas + selectable text layer)', await p.until(`document.querySelectorAll('.lr .page canvas').length > 0 && document.querySelectorAll('.lr .textLayer span').length > 5`, 80))
  check('every page is in the document', (await p.eval(`document.querySelector('.lr-pg').textContent`)).includes(`of ${KIN}`))
  check('thumbnails drawn', await p.until(`[...document.querySelectorAll('.lr-thumbs canvas')].filter(c => c.width > 0).length === ${KIN}`, 40))
  check('three panes side by side', await p.eval(`(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(); const a = r('.lr-rail'), b = r('.lr-stage'), c = r('.lr-side'); return a.right <= b.left + 1 && b.right <= c.left + 1 && b.width > 500 })()`))
  check('page is centred in the stage', await p.eval(`(() => { const s = document.querySelector('.lr-scroll').getBoundingClientRect(), g = document.querySelector('.lr .page').getBoundingClientRect(); return Math.abs((g.left + g.right) / 2 - (s.left + s.right) / 2) < 12 })()`))
  const z0 = await p.eval(`document.querySelector('.lr-zoom').textContent`)
  await p.eval(`document.querySelector('[aria-label="Zoom in"]').click()`); await p.sleep(500)
  const z1 = await p.eval(`document.querySelector('.lr-zoom').textContent`)
  check('zoom in raises the zoom level', parseInt(z1) > parseInt(z0), `${z0} -> ${z1}`)
  await p.eval(`document.querySelector('[aria-label="Zoom out"]').click(); document.querySelector('[aria-label="Zoom out"]').click()`); await p.sleep(500)
  check('zoom out lowers it', parseInt(await p.eval(`document.querySelector('.lr-zoom').textContent`)) < parseInt(z0))
  await p.eval(`document.querySelector('.lr-zoom').click()`); await p.sleep(400)
  await p.eval(`document.querySelector('[aria-label="Next page"]').click()`); await p.sleep(600)
  check('next page scrolls to page 2 and updates the URL', (await p.eval(`document.querySelector('.lr-pn').value`)) === '2' && (await p.eval(`location.search`)).includes('p=2'))
  await p.eval(`document.querySelectorAll('.lr-toc button')[5].click()`); await p.sleep(700)
  const pg = await p.eval(`document.querySelector('.lr-pn').value`)
  check('contents entry jumps to its page', pg === '4', `page ${pg}`)
  await p.eval(`(() => { const i = document.querySelector('.lr-find input'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, 'velocity'); i.dispatchEvent(new Event('input', { bubbles: true })) })()`)
  check('search finds matches in the PDF text', await p.until(`/\\d+\\/\\d+/.test(document.querySelector('.lr-find .fine')?.textContent ?? '')`, 40), await p.eval(`document.querySelector('.lr-find .fine')?.textContent`))
  await p.key('f'); await p.sleep(300)
  check('f key enters full screen overlay', await p.eval(`document.querySelector('.lr').classList.contains('full') && getComputedStyle(document.querySelector('.lr')).position === 'fixed'`))
  await p.key('Escape'); await p.sleep(300)
  check('Esc leaves it', await p.eval(`!document.querySelector('.lr').classList.contains('full')`))
  check('no console errors', p.errors.length === 0, p.errors.slice(0, 2).join(' | '))
} finally { await p.close() }

p = await openPage(`${url}?p=3`, { width: 1280, height: 900, scheme: 'light', wait: '.lr' })
try {
  await p.until(`document.querySelectorAll('.lr .page canvas').length > 0`, 80); await p.sleep(800)
  check('?p=3 opens on page 3', (await p.eval(`document.querySelector('.lr-pn').value`)) === '3')
} finally { await p.close() }

// ---- phone ----
p = await openPage(url, { width: 390, height: 844, scheme: 'light', wait: '.lr' })
try {
  await p.until(`document.querySelectorAll('.lr .page canvas').length > 0`, 80); await p.sleep(600)
  const m = await p.eval(`(() => { const b = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return { left: r.left, right: r.right, bottom: r.bottom, width: r.width } }, cs = (s) => getComputedStyle(document.querySelector(s)); const sc = document.querySelector('.lr-scroll'); return { pos: cs('.lr').position, bar: cs('.lr-bar').display, top: cs('.lr-top').display, pill: b('.lr-pill > div'), pg: b('.lr .page'), sw: sc.scrollWidth, cw: sc.clientWidth, win: innerWidth, hoverflow: document.documentElement.scrollWidth } })()`)
  check('phone reader is a full-screen overlay with its own top bar', m.pos === 'fixed' && m.top === 'flex' && m.bar === 'none')
  check('floating control pill sits inside the screen', m.pill.left >= 0 && m.pill.right <= 390 && m.pill.bottom <= 844 && m.pill.width > 200)
  check('page fits the screen width, no sideways scroll', m.pg.width <= 390 && m.sw <= m.cw + 1 && m.hoverflow <= 390, `page ${Math.round(m.pg.width)}px`)
  check('controls are 44px touch targets', await p.eval(`[...document.querySelectorAll('.lr-pill .lr-ib')].every(b => b.getBoundingClientRect().width >= 43)`))
  await p.eval(`document.querySelector('.lr-pill [aria-label="Contents and pages"]').click()`); await p.sleep(400)
  check('contents open as a bottom sheet', await p.eval(`(() => { const s = document.querySelector('.lr-side').getBoundingClientRect(); return document.querySelector('.lr').dataset.open === 'contents' && s.bottom >= 843 && s.left === 0 && s.right === 390 && s.height < 844 * 0.75 })()`))
  await p.eval(`document.querySelectorAll('.lr-side .lr-toc button')[3].click()`); await p.sleep(600)
  check('choosing a topic closes the sheet and jumps', (await p.eval(`document.querySelector('.lr').dataset.open`)) === '' && (await p.eval(`document.querySelector('.lr-pgn').textContent`)).startsWith('3'))
  await p.eval(`document.querySelector('.lr-pill [aria-label="Contents and pages"]').click(); document.querySelector('.lr-rail .lr-tabs button:nth-child(2)').click()`); await p.sleep(400)
  check('pages tab shows thumbnails in a sheet', await p.eval(`document.querySelector('.lr').dataset.open === 'pages' && getComputedStyle(document.querySelector('.lr-rail')).display === 'flex'`))
  check('no console errors on phone', p.errors.length === 0, p.errors.slice(0, 2).join(' | '))
} finally { await p.close() }

console.log(failed ? `\n${failed} FAILED` : '\nall passed')
process.exit(failed ? 1 : 0)
