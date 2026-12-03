// Automatic pagination for the long concept sheets. A sheet writes its content once, in reading order, as one HTML string; this module
//   1. splits it into top-level blocks (h3, div, ul ...), 2. measures every block in headless Chrome at the real page width,
//   3. packs the blocks into A4 pages (headings stay with what follows; {{HEADER}} and {{CTA}} stay attached), evening out the pages
//      so none overflows and none is left half-empty.
// Use in a sheet:   export const content = await paginate(html, { title: 'Oscillations & Waves' })
// Force a page break with <!--pb--> (rarely needed). Results are cached in tools/notes/out/cache by content hash.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { createHash } from 'node:crypto'
import { doc, page, chHeader, ctaBar } from './base.mjs'
import { EXTRA_CSS } from './blocks.mjs'
import { COVER_CSS } from './covers.mjs'
import { dumpDom, OUT } from './render.mjs'

// SVG shape tags are treated like void tags: a missing '/>' in a figure must not swallow the rest of the sheet
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'path', 'line', 'rect', 'circle', 'ellipse', 'polygon', 'polyline', 'stop', 'use'])

/** Split HTML into its top-level nodes: balanced elements, and bare tokens such as {{HEADER}}, {{CTA}} and <!--pb-->. */
export function splitTop(html) {
  const out = []
  const re = /<!--pb-->|\{\{HEADER\}\}|\{\{CTA\}\}|<(\/?)([a-zA-Z][a-zA-Z0-9]*)(?=[\s/>])[^>]*?(\/?)>/g
  let depth = 0, start = -1, m
  while ((m = re.exec(html))) {
    if (!m[2]) { if (depth === 0) out.push(m[0]); continue } // a bare token: its own block between blocks, ignored inside one
    const [, close, tag, self] = m
    if (VOID.has(tag?.toLowerCase()) || self) { if (depth === 0 && !close) out.push(m[0]); continue }
    if (!close) { if (depth === 0) start = m.index; depth++ } else { depth--; if (depth === 0) out.push(html.slice(start, m.index + m[0].length)) }
  }
  if (depth !== 0) { out.push(html.slice(start)); console.warn('autopage: unbalanced tags near the end of the sheet; the last block was kept whole') }
  return out.filter((x) => x.trim())
}

/** Group blocks that must stay together: a heading with the next block, {{HEADER}} with what follows, {{CTA}} with what precedes. */
function group(blocks) {
  const g = []
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i]
    if (b === '<!--pb-->') { g.push({ html: '', pb: true }); continue }
    const sticky = b === '{{HEADER}}' || /^<h3[\s>]/.test(b) || /^<div class="box note"/.test(b)
    const last = g[g.length - 1]
    if (b === '{{CTA}}' && last && !last.pb) { last.html += b; continue }
    if (last && last.glue && !last.pb) { last.html += b; last.glue = sticky; continue }
    g.push({ html: b, glue: sticky })
  }
  return g.filter((x) => x.html || x.pb)
}

const measureScript = `<script>document.fonts.ready.then(function(){var p=document.querySelector('.page'),f=p.querySelector('.pf'),top=document.getElementById('m0').offsetTop,lim=f.offsetTop-4;
var h=[].map.call(document.querySelectorAll('.mb'),function(e){return e.offsetHeight});
document.body.setAttribute('data-m',JSON.stringify({cap:lim-top,h:h}))})</script>`

function measure(groups, title, meta, theme = 'ocean') {
  const m = { exam: 'JEE Main', subject: 'Physics', num: '10', title, refs: [], scope: '', ...meta }
  const fill = (h) => h.replace('{{HEADER}}', chHeader(m)).replace('{{CTA}}', ctaBar(m))
  const blocks = groups.filter((g) => !g.pb).map((g) => `<div class="mb" style="display:flow-root">${fill(g.html)}</div>`).join('')
  const inner = `<div id="m0"></div>${blocks}`
  // one real page frame (for the footer position), made tall so every block lays out at the true content width
  const html = doc('measure', page(theme, inner, { left: 'x', right: 'y' }).replace('class="page" style="', 'class="page" style="height:auto;overflow:visible;')).replace('</style>', `${COVER_CSS}${EXTRA_CSS}.page .pf{position:static;margin-top:8mm}</style>`).replace('</body>', `${measureScript}</body>`)
  // footer as a static element would sit below all blocks; the cap must come from a normal page, so measure that separately
  const cap = capacity()
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'autopage-')), 'm.html')
  fs.writeFileSync(file, html)
  const mm = dumpDom(file).match(/data-m="([^"]*)"/)
  if (!mm) throw new Error('autopage: could not measure the blocks')
  return { h: JSON.parse(mm[1].replace(/&quot;/g, '"')).h, cap }
}

let capCache
/** Usable height of one content page: footer top minus content top, measured on a real empty page. */
function capacity() {
  if (capCache) return capCache
  const html = doc('cap', page('ocean', '<div id="m0"></div>', { left: 'x', right: 'y' })).replace('</body>', `<script>document.fonts.ready.then(function(){var p=document.querySelector('.page'),f=p.querySelector('.pf');document.body.setAttribute('data-m',JSON.stringify({cap:f.offsetTop-4-document.getElementById('m0').offsetTop}))})</script></body>`)
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'autopage-')), 'c.html')
  fs.writeFileSync(file, html)
  const mm = dumpDom(file).match(/data-m="([^"]*)"/)
  return (capCache = JSON.parse(mm[1].replace(/&quot;/g, '"')).cap)
}

/** Greedy packing into pages of at most `cap`; explicit page breaks are honoured. Returns arrays of group indexes. */
function pack(items, cap) {
  const pages = [[]]
  let used = 0
  for (const it of items) {
    if (it.pb) { if (pages[pages.length - 1].length) { pages.push([]); used = 0 } continue }
    if (used + it.h > cap && pages[pages.length - 1].length) { pages.push([]); used = 0 }
    pages[pages.length - 1].push(it); used += it.h
  }
  return pages
}

export async function paginate(html, { title = 'Chapter', meta, theme = 'ocean' } = {}) {
  if (process.env.AUTOPAGE_DUMP) fs.writeFileSync(process.env.AUTOPAGE_DUMP, html)
  const groups = group(splitTop(html))
  const extra = meta?.exam && meta.exam !== 'JEE Main' ? `${meta.exam}|${meta.subject}|${meta.num}|${theme}` : ''
  const key = createHash('sha1').update(html + title + extra + ['base.mjs', 'blocks.mjs', 'covers.mjs', 'autopage.mjs'].map((f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8')).join('')).digest('hex').slice(0, 16)
  const cacheDir = path.join(OUT, 'cache'), cacheFile = path.join(cacheDir, `${key}.json`)
  if (fs.existsSync(cacheFile)) return JSON.parse(fs.readFileSync(cacheFile, 'utf8'))
  const { h, cap } = measure(groups, title, meta, theme)
  let k = 0
  const items = groups.map((g) => (g.pb ? { pb: true } : { html: g.html, h: h[k++] }))
  const SAFE = 10, CAP = cap - SAFE
  const tall = items.filter((x) => !x.pb && x.h > CAP)
  if (tall.length) console.warn(`autopage: ${tall.length} block(s) taller than a page; split them`)
  const n = pack(items, CAP).length
  // even out: the smallest cap that still needs only n pages
  const total = items.reduce((s, x) => s + (x.h ?? 0), 0)
  let c = Math.max(Math.ceil(total / n), ...items.map((x) => x.h ?? 0))
  while (pack(items, c).length > n && c < CAP) c++
  const pages = pack(items, Math.min(c, CAP)).map((p) => p.map((x) => x.html).join('\n'))
  fs.mkdirSync(cacheDir, { recursive: true })
  fs.writeFileSync(cacheFile, JSON.stringify(pages))
  return pages
}
