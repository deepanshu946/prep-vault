// Shared pieces of every notes PDF: KaTeX, building blocks, the page frame and the print CSS.
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { themeVars } from './themes.mjs'

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..')
const req = createRequire(import.meta.url)
// the worktree has no node_modules of its own; fall back to the main checkout's
const nm = [path.join(root, 'web/node_modules'), '/Users/HP/Desktop/Question_bank/web/node_modules'].find((d) => fs.existsSync(path.join(d, 'katex')))
const katex = req(path.join(nm, 'katex'))
req(path.join(nm, 'katex/dist/contrib/mhchem.js')) // adds \ce{...}: chemical formulas and equations, e.g. $\ce{2H2 + O2 -> 2H2O}$
export const katexCss = fs.readFileSync(path.join(nm, 'katex/dist/katex.min.css'), 'utf8').replace(/url\(fonts\//g, `url(file://${nm}/katex/dist/fonts/`)
export const REPO = root

/** $..$ inline and $$..$$ display maths -> KaTeX HTML. Never put maths inside SVG <text> (it renders as HTML and breaks the figure). */
const cleanKatex = (m) => m
  .replace(/\x08/g, '\\b')
  .replace(/\x0b/g, '\\v')
  .replace(/\x0c/g, '\\f')
  .replace(/\^'/g, "'")
  .replace(/\^''/g, "''")
  .replace(/\\text\{\s*₹\s*\}/g, '\\text{Rs.\\,}')
  .replace(/₹/g, '\\text{Rs.\\,}')
  .replace(/⚥/g, '\\text{(bisex.)}')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/(\\text\{[^}]*)\&amp;([^}]*\})/g, '$1\\&$2')
  .replace(/(\\text\{[^}]*)(?<!\\)&([^}]*\})/g, '$1\\&$2')
export const math = (s) => s
  .replace(/\$\$([^$]+)\$\$/g, (_, m) => katex.renderToString(cleanKatex(m), { displayMode: true, throwOnError: true }))
  .replace(/\$([^$]+)\$/g, (_, m) => katex.renderToString(cleanKatex(m), { throwOnError: true }))

// Building blocks. Card titles are uppercased by CSS: keep variable names out of them ("height h" would read "HEIGHT H").
// lines separated by <br> that contain tall \dfrac fractions get a small gap so the fraction bars do not touch the line above
const splitEq = (eq) => eq.split(/<br\s*\/?>/i).map((line) => `<div class="eq">${line}</div>`).join('')
export const F = (title, eq, note = '', s = 0) => `<div class="f${s ? ` span-${s}` : ''}"><div class="ft">${title}</div><div class="fe">${splitEq(eq)}</div>${note ? `<div class="fn">${note}</div>` : ''}</div>`
export const bento = (...items) => `<div class="bento">${items.join('')}</div>`
export const span = (n, html) => (/^<[a-zA-Z0-9]+\s+class="/.test(html) ? html.replace(/^(<[a-zA-Z0-9]+\s+class=")/, `$1span-${n} `) : `<div class="span-${n}">${html}</div>`)
export const box = (cls, label, body) => `<div class="box ${cls}"><span class="bl">${label}</span>${body}</div>`
/** Table card for trends, reactions, comparisons. head: ['Col', ...]; rows: [['cell', ...], ...]; cells may hold $..$ maths and \ce{}. */
export const T = (title, head, rows, note = '') => { if (Array.isArray(title)) { note = rows ?? ''; rows = head; head = title; title = '' } return `<div class="f tb">${title ? `<div class="ft">${title}</div>` : ''}<table><thead><tr>${(Array.isArray(head) ? head : [head]).map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${(Array.isArray(rows) ? rows : []).map((r) => `<tr>${(Array.isArray(r) ? r : [r]).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>${note ? `<div class="fn">${note}</div>` : ''}</div>` }

/** Chapter-tagged PYQ numbers for the header chip and the practice bar. Only some papers carry chapter tags (JEE Main: 2019, 2024, 2025, 2026), so the chip names that sample. */
export function pyqStrip(subject, chapter, exam = 'jee_main') {
  let tagged = 0, papers = 0
  const years = new Set(), dir = path.join(REPO, 'content/pyq', exam)
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
    const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
    if (!d.questions.some((q) => q.chapter !== 'jee-unsorted')) continue
    papers++; years.add(d.meta.year)
    tagged += d.questions.filter((q) => q.subject === subject && q.chapter === chapter).length
  }
  const ys = [...years].sort(), parts = []
  for (let i = 0; i < ys.length; i++) {
    let j = i; while (j + 1 < ys.length && ys[j + 1] === ys[j] + 1) j++
    parts.push(j > i ? `${ys[i]}–${String(ys[j]).slice(2)}` : `${ys[i]}`); i = j
  }
  return { tagged, papers, years: parts.join(', ') }
}

/** Placeholders a sheet puts in its first and last page; build_sheet fills them from the chapter meta so every sheet has the same header and practice bar. */
export const chHeader = (m) => `<header class="ch"><div class="ch-n">Chapter ${m.num}</div><h2>${m.title}</h2><div class="ch-meta">${(m.refs ?? []).map((r) => `<span class="chip">${r}</span>`).join('')}</div><p class="ch-scope"><b>Covers:</b> ${m.scope}</p></header>`
export const ctaBar = (m) => `<div class="cta"><div><b>Now test it.</b> <span>Practise this chapter with past-paper and bank questions on Prep Vault.</span></div><b>Practice this chapter →</b></div>`

/** Concept text under a section heading: 2 to 5 short lines that explain the idea before the formula cards. Pass HTML: <p>..</p> and/or <ul class="cl"><li>..</li></ul>; $..$ and \ce{} work. */
export const C = (html) => `<div class="cn">${html}</div>`

export const grid = (n, ...cards) => `<div class="grid${n}">${cards.join('')}</div>`
// data-sec lets assemble() find which page a section lands on, so the cover's contents never drift from the real pages
export const h3 = (n, title, sub = '') => `<h3 data-sec="${title}"><span class="num">${n}</span>${title}${sub ? ` <span class="h-sub">${sub}</span>` : ''}</h3>`

/** One A4 content page. `foot` = {left, right}; every page carries the theme so one document can mix themes. */
export const page = (theme, inner, foot) => `<section class="page" style="${themeVars(theme)}"><div class="topbar"></div>${inner}<footer class="pf"><span>${foot.left}</span><span>${foot.right}</span></footer></section>`

/** Wrap a sheet's content pages (inner HTML, theme-free) for one theme. The cover is page 1, so content starts at page 2.
 *  Returns the pages plus what the cover needs: total pages, contents [[title, page]], formula count. */
export function assemble(meta, content, theme) {
  const total = content.length + 1
  const pages = content.map((inner, i) => page(theme, inner, { left: `Prep Vault · ${meta.exam} ${meta.subject}`, right: `${meta.title} · page ${i + 2} of ${total}` }))
  const sections = content.flatMap((inner, i) => [...inner.matchAll(/data-sec="([^"]+)"/g)].map((m) => [m[1], i + 2]))
  const formulas = content.join('').split('class="f"').length - 1
  return { pages, total, sections, formulas }
}

export const doc =(title, body) => `<!doctype html><html lang="en"><meta charset="utf-8"><title>${title}</title><style>${katexCss}${BASE_CSS}</style><body>${math(body)}</body></html>`

export const BASE_CSS = `
@page{size:A4;margin:0}
:root{--ink:#1D1C1A;--muted:#5E5A52;--line:#E1DDD2;--paper:#FFFEFB;--trap:#A4452C;--trap-bg:#FBEDE8;--pyq:#7A5A12;--pyq-bg:#FAF2DC;--serif:Georgia,"Times New Roman",serif;--sans:"Helvetica Neue",Helvetica,Arial,sans-serif}
*{box-sizing:border-box}html,body{margin:0}
body{font:9.4pt/1.42 var(--sans);color:var(--ink);background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:14mm 13mm 16mm;background:var(--paper);position:relative;page-break-after:always;overflow:hidden}
.topbar{position:absolute;left:0;right:0;top:0;height:3mm;background:var(--acc)}
.ch{border-bottom:.6mm solid var(--acc);padding-bottom:4mm;margin-bottom:4mm}
.ch-n{font-size:8.5pt;letter-spacing:.16em;text-transform:uppercase;color:var(--acc);font-weight:700}
h2{font-family:var(--serif);font-size:30pt;line-height:1.05;margin:1mm 0 3mm;color:var(--acc-2)}
.ch-meta{display:flex;flex-wrap:wrap;gap:2mm}.chip{background:var(--acc-soft);color:var(--acc-2);padding:.9mm 2.6mm;border-radius:10mm;font-size:8pt}
.ch-scope{margin:3mm 0 0;color:var(--muted);font-size:8.8pt}
h3{font-size:12pt;margin:4.5mm 0 2.2mm;color:var(--acc-2);display:flex;align-items:center;gap:2.5mm;break-after:avoid}
.num{width:6mm;height:6mm;border-radius:50%;background:var(--acc);color:#fff;font-size:9pt;display:grid;place-items:center;font-weight:700;flex:none}
.h-sub{font-weight:400;font-size:8.6pt;color:var(--muted)}
.grid2,.grid3{display:grid;gap:2.4mm;margin-bottom:2.4mm}.grid2{grid-template-columns:1fr 1fr}.grid3{grid-template-columns:repeat(3,1fr)}.tight{margin:0;align-content:start}
.bento{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:2.4mm;margin-bottom:2.4mm;align-items:stretch}
.span-3{grid-column:span 3}.span-4{grid-column:span 4}.span-5{grid-column:span 5}.span-6{grid-column:span 6}.span-7{grid-column:span 7}.span-8{grid-column:span 8}.span-9{grid-column:span 9}.span-10{grid-column:span 10}.span-12{grid-column:span 12}
.f{border:.3mm solid var(--line);border-left:1.1mm solid var(--acc);border-radius:1.6mm;background:#fff;padding:2mm 2.6mm}
.ft{font-size:7.6pt;text-transform:uppercase;letter-spacing:.08em;color:var(--acc);font-weight:700;margin-bottom:1mm}
.fe{font-size:10.2pt;line-height:1.4}.fe .katex{font-size:1.04em}
.fe .eq{background:color-mix(in srgb,var(--acc-soft) 55%,#fff);box-shadow:0 .3mm .9mm rgba(0,0,0,.045);border-radius:1.1mm;padding:.2mm 1.4mm;margin:.25mm 0;white-space:nowrap}
.bento .fe .eq{padding:.65mm 1.8mm;margin:.55mm 0}
.fe .eq:first-child{margin-top:.2mm}.fe .eq:last-child{margin-bottom:.1mm}
.fn{font-size:7.9pt;color:var(--muted);margin-top:1mm;line-height:1.35}
.box{border-radius:1.8mm;padding:2.2mm 3mm 2mm;margin:0 0 2.4mm}.box p{margin:1.2mm 0 0}
.bl{display:inline-block;font-size:7.4pt;text-transform:uppercase;letter-spacing:.1em;font-weight:800;padding:.3mm 2mm;border-radius:1mm;color:#fff}
.key{background:var(--key-bg)}.key .bl{background:var(--key)}
.trap{background:var(--trap-bg)}.trap .bl{background:var(--trap)}
.pyq{background:var(--pyq-bg)}.pyq .bl{background:var(--pyq)}
.two{display:grid;grid-template-columns:78mm 1fr;gap:3mm;margin-bottom:2.4mm;align-items:start}.col{display:flex;flex-direction:column}
.fig{border:.3mm solid var(--line);border-radius:1.8mm;background:#fff;padding:2mm}.fig svg{width:100%;display:block}
.cap{font-size:7.6pt;color:var(--muted);margin-top:1mm;line-height:1.35}
svg .ax path{stroke:var(--ink);stroke-width:1.3;fill:none}svg .ah{fill:none}
svg .area{fill:var(--acc-soft)}svg .ln{stroke:var(--acc);stroke-width:2;fill:none}svg .dash{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3}
svg .arrow{stroke:var(--trap);stroke-width:1.8}svg .dim{stroke:var(--muted);stroke-width:1}
svg .tx{font:italic 10px Georgia,serif;fill:var(--ink)}svg .big{font-size:11px;font-style:normal;font-weight:700;fill:var(--acc-2)}
.check{margin:0;padding-left:5mm}.check li{margin:0 0 1.2mm}.check li::marker{color:var(--acc)}
.ex{border:.3mm solid var(--line);border-radius:1.6mm;background:#fff;padding:2.2mm 2.8mm;font-size:8.8pt;line-height:1.4}
.ex .eh{font-size:7.6pt;text-transform:uppercase;letter-spacing:.08em;color:var(--acc);font-weight:700;margin-bottom:1mm}.ex p{margin:0 0 1mm}
.ex .ans{margin:1.2mm 0 0;padding-top:1.2mm;border-top:.25mm dashed var(--line);color:var(--acc-2);font-weight:500}
.ft .katex,.tb th .katex,.ex .eh .katex{text-transform:none}.fe .sm{font-size:9pt;line-height:1.6}.fe .gap{display:block;height:1.1mm}
.cn{font-size:9pt;line-height:1.48;margin:0 0 2.6mm;color:var(--ink)}.cn p{margin:0 0 1.2mm}.cn b{color:var(--acc-2)}
.cn ul.cl{margin:0 0 1mm;padding-left:4.2mm}.cn ul.cl li{margin:0 0 .9mm}.cn ul.cl li::marker{color:var(--acc)}
.tb table{width:100%;border-collapse:collapse;font-size:8.4pt;margin-top:1.2mm}
.tb th{background:var(--acc-soft);color:var(--acc-2);text-align:left;padding:.6mm 1.8mm;font-size:7.4pt;text-transform:uppercase;letter-spacing:.05em}
.tb td{padding:.45mm 1.8mm;border-top:.25mm solid var(--line);vertical-align:top;line-height:1.3}.tb td .katex{font-size:1.16em}
.cta{display:flex;justify-content:space-between;align-items:center;gap:4mm;margin-top:3mm;padding:2.6mm 3.4mm;border-radius:2mm;background:var(--acc-2);color:#fff;font-size:8.6pt}
.cta b{font-size:9.6pt}.cta span{opacity:.8}
.pf{position:absolute;left:13mm;right:13mm;bottom:7mm;display:flex;justify-content:space-between;font-size:7.6pt;color:var(--muted);border-top:.3mm solid var(--line);padding-top:1.6mm}
`
