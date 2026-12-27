// Extra layout blocks for the long concept sheets, on top of the shared ones in base.mjs. Nothing here touches base.mjs, so published sheets stay as they are.
// Use String.raw for LaTeX. Blocks:
//   DEF(term, html)            a definition strip: the one sentence a student must be able to state
//   STEPS(title, [html, ..])   numbered method: "how to solve this kind of question"
//   DERIVE(title, [[math, why], ..])  a derivation: each line is an equation with a short reason beside it
//   VS(a, b)                   two columns, each {title, items:[html]}: compare two ideas side by side
//   FIGROW(fig, fig, ..)       2 or 3 figures in a row; SPLIT(left, right, widthMm) a figure beside text or cards
//   PTS(title, [html, ..])     a compact "key points" list with ticks
import { fig } from './figlib.mjs'
import { box, T } from './base.mjs'
export { fig }

export const DEF = (term, html) => `<div class="def"><span class="dt">${term}</span>${html}</div>`
export const STEPS = (title, items) => { if (Array.isArray(title)) { items = title; title = '' } return `<div class="steps">${title ? `<div class="st-t">${title}</div>` : ''}<ol>${(items ?? []).map((i) => `<li>${i}</li>`).join('')}</ol></div>` }
export const DERIVE = (title, lines, stack = false) => `<div class="der${stack ? ' stack' : ''}"><div class="dh">${title}</div>${(lines ?? []).map((x) => { const [m, w] = Array.isArray(x) ? x : [x, '']; return `<div class="dl"><span class="dm">${m}</span><span class="dw">${w ?? ''}</span></div>` }).join('')}</div>`
export const VS = (a, b, c, d) => { const fmt = (t, body) => (typeof body === 'string' ? `<div><h4>${t}</h4>${body}</div>` : `<div><h4>${t}</h4><ul>${(body ?? []).map((i) => `<li>${i}</li>`).join('')}</ul></div>`); if (typeof a === 'string') return `<div class="vs">${fmt(a, b)}${fmt(c, d)}</div>`; return `<div class="vs">${[a, b].map((x) => fmt(x?.title ?? '', x?.items ?? [])).join('')}</div>` }
export const FIGROW = (...figs) => `<div class="figrow n${figs.length}">${figs.join('')}</div>`
export const SPLIT = (left, right, mm = 78) => `<div class="split" style="--lw:${mm}mm">${left}<div class="col">${right}</div></div>`
// More tip boxes, each with its own job (the shared box() has Key idea, Trap, How it is asked):
export const WHY = (html) => box('why', 'Why it works', html)       // the physical reason behind a result
export const MEM = (html) => box('mem', 'Remember', html)            // a mnemonic or a number worth memorising
export const CHK = (html) => box('chk', 'Sanity check', html)        // a limiting case that catches a wrong answer
export const LINK = (html) => box('link', 'Connects to', html)       // the link to another chapter or idea
export const NOTE = (html) => box('note', 'Syllabus note', html)     // scope caveats, kept out of headings
export const QC = (q, a) => box('qc', 'Quick check', `<p>${q}</p><p class="qa"><b>Answer:</b> ${a}</p>`) // one-line question with its answer
export const PTS = (title, items) => { if (Array.isArray(title)) { items = title; title = '' } return `<div class="pts">${title ? `<div class="pt-t">${title}</div>` : ''}<ul>${(items ?? []).map((i) => `<li>${i}</li>`).join('')}</ul></div>` }
export const MAP = (title, svgOrHtml, cap = '') => `<div class="cmap"><div class="cm-t">${title}</div><div class="cm-b">${svgOrHtml}</div>${cap ? `<div class="cap">${cap}</div>` : ''}</div>`
export const PATTERN = (items) => `<div class="pat">${items.map(([k, v]) => `<span class="pat-i"><b>${k}:</b> ${v}</span>`).join('')}</div>`
export const SOURCE = (label, html) => `<div class="box src"><span class="bl">${label}</span>${html}</div>`
export const NCERT = (html) => SOURCE('NCERT / Standard Text', html)
export const GALLERY = (title, ...figs) => `<div class="gal"><div class="gt">${title}</div><div class="figrow n${Math.min(figs.length, 3)}">${figs.join('')}</div></div>`
export const DIMCHK = (title, items) => { if (Array.isArray(title)) { items = title; title = 'Dimensional / Sanity Check' } return `<div class="dimchk"><div class="dt-t">${title}</div><ul>${(items ?? []).map((i) => `<li>${i}</li>`).join('')}</ul></div>` }
export const TIMELINE = (title, events) => { if (Array.isArray(title)) { events = title; title = '' } return `<div class="tl">${title ? `<div class="tl-t">${title}</div>` : ''}<div class="tl-list">${(events ?? []).map(([k, h, d]) => `<div class="tl-it"><span class="tl-k">${k}</span><div><b>${h}</b>${d ? ` — ${d}` : ''}</div></div>`).join('')}</div></div>` }
export const MATRIX = (title, head, rows, note = '') => {
  if (Array.isArray(title) && Array.isArray(title[0])) return T('', title[0].length === 2 ? ['Item', 'Rule / Detail'] : title[0].map((_, i) => `Col ${i + 1}`), title, head ?? '')
  if (Array.isArray(head) && Array.isArray(head[0]) && !Array.isArray(rows)) return T(title, head[0].length === 2 ? ['Property / Item', 'Key Fact / Detail'] : head[0].map((_, i) => `Col ${i + 1}`), head, rows ?? '')
  return T(title, head, rows, note)
}

export const EXTRA_CSS = `
.def{border-left:1.2mm solid var(--acc);background:var(--acc-soft);border-radius:0 1.6mm 1.6mm 0;padding:1.7mm 3mm 1.8mm;margin:0 0 2.4mm;font-size:9pt;line-height:1.45}
.def .dt{display:inline-block;margin-right:2mm;font-weight:800;color:var(--acc-2);text-transform:uppercase;letter-spacing:.08em;font-size:7.6pt}
.steps{border:.3mm solid var(--line);border-radius:1.8mm;background:#fff;padding:2mm 3mm 1.2mm;margin:0 0 2.4mm}
.steps .st-t,.der .dh,.pts .pt-t{font-size:7.6pt;text-transform:uppercase;letter-spacing:.09em;color:var(--acc);font-weight:800;margin-bottom:1.2mm}
.steps ol{counter-reset:s;list-style:none;margin:0;padding:0}
.steps li{counter-increment:s;position:relative;padding-left:6.4mm;margin:0 0 1.3mm;font-size:8.8pt;line-height:1.4}
.steps li::before{content:counter(s);position:absolute;left:0;top:.1mm;width:4.4mm;height:4.4mm;border-radius:50%;background:var(--acc);color:#fff;font:700 7.4pt/4.4mm var(--sans);text-align:center}
.der{border:.3mm dashed var(--acc);border-radius:1.8mm;background:#fff;padding:2mm 3mm 1.2mm;margin:0 0 2.4mm}
.der .dl{display:grid;grid-template-columns:minmax(0,1fr) 44%;gap:3mm;align-items:center;padding:.7mm 0;border-top:.25mm solid var(--line)}
.der .dh+.dl{border-top:0}
.der .dm{font-size:10pt}.der .dw{font-size:8pt;color:var(--muted);line-height:1.3}
.der.stack .dl{grid-template-columns:1fr;gap:.3mm;padding:.9mm 0}.der.stack .dw{font-size:7.8pt}
.vs{display:grid;grid-template-columns:1fr 1fr;gap:2.4mm;margin:0 0 2.4mm}
.vs>div{border:.3mm solid var(--line);border-top:1.1mm solid var(--acc);border-radius:1.6mm;background:#fff;padding:1.6mm 2.6mm 1.2mm}
.vs>div:nth-child(2){border-top-color:var(--acc-2)}
.vs h4{margin:0 0 1mm;font-size:8pt;text-transform:uppercase;letter-spacing:.08em;color:var(--acc-2)}
.vs ul{margin:0;padding-left:4mm;font-size:8.6pt;line-height:1.38}.vs li{margin:0 0 .7mm}.vs li::marker{color:var(--acc)}
.pts{border:.3mm solid var(--line);border-radius:1.8mm;background:#fff;padding:2mm 3mm 1.2mm;margin:0 0 2.4mm}
.pts ul{list-style:none;margin:0;padding:0}.pts li{position:relative;padding-left:5mm;margin:0 0 1mm;font-size:8.8pt;line-height:1.4}
.pts li::before{content:"";position:absolute;left:.4mm;top:1.6mm;width:2.2mm;height:1.2mm;border-left:.5mm solid var(--acc);border-bottom:.5mm solid var(--acc);transform:rotate(-45deg)}
.figrow{display:grid;gap:2.4mm;margin:0 0 2.4mm}.figrow.n2{grid-template-columns:1fr 1fr}.figrow.n3{grid-template-columns:repeat(3,1fr)}.figrow .fig{margin:0}
.split{display:grid;grid-template-columns:var(--lw,78mm) minmax(0,1fr);gap:3mm;margin:0 0 2.4mm;align-items:start}.split>.fig{margin:0}
.col>*:last-child{margin-bottom:0}
/* the extra tip boxes */
.why{background:#fff;border:.3mm dashed var(--acc)}.why .bl{background:var(--acc-2)}
.mem{background:#E6F2EA}.mem .bl{background:#2E7D52}
.chk{background:#EBEEF4}.chk .bl{background:#55627A}
.link{background:#F0EAF7}.link .bl{background:#6E4A96}
.note{background:#F1EFEA;font-size:8.4pt}.note .bl{background:#7A756B}
.qc{background:#fff;border:.3mm solid var(--acc)}.qc .bl{background:var(--acc)}.qc .qa{color:var(--acc-2)}
svg .dash{fill:none}
svg .fline{stroke:var(--acc);stroke-width:1.05;fill:none}
svg .thin{stroke:var(--muted);stroke-width:.9;fill:none}
svg .ln2{stroke:var(--acc-2);stroke-width:1.8;fill:none}
svg .arr{stroke:var(--trap);stroke-width:1.6}svg .ahd{fill:var(--trap);stroke:none}
svg .arr2{stroke:var(--acc-2);stroke-width:1.3}svg .ahd2{fill:var(--acc-2);stroke:none}
svg .pt{fill:var(--acc);stroke:none}svg .pt2{fill:var(--trap);stroke:none}
svg .fl{fill:var(--acc-soft);stroke:var(--acc);stroke-width:1.2}
svg .wall{stroke:var(--ink);stroke-width:1.8;fill:none}
svg .lb{font:9px var(--sans);fill:var(--ink)}svg .lbs{font:7.6px var(--sans);fill:var(--muted)}svg .lbb{font:700 9px var(--sans);fill:var(--acc-2)}
svg .lbr{font:700 9px var(--sans);fill:var(--trap)}
/* v2 blocks: concept map, pyq pattern strip, source callout, diagram gallery, dimensional check, timeline */
.cmap,.gal,.dimchk,.tl{border:.3mm solid var(--line);border-radius:1.8mm;background:#fff;padding:2mm 2.8mm;margin:0 0 2.4mm}
.cm-t,.gt,.dt-t,.tl-t{font-size:7.6pt;text-transform:uppercase;letter-spacing:.09em;color:var(--acc);font-weight:800;margin-bottom:1.2mm}
.cm-b svg{width:100%;display:block;max-height:75mm}
.pat{display:flex;flex-wrap:wrap;gap:1.6mm;margin:0 0 2.4mm}
.pat-i{background:var(--acc-soft);color:var(--acc-2);padding:.8mm 2.4mm;border-radius:1.2mm;font-size:8pt;border:.25mm solid var(--tint)}
.src{background:#F4F6F9;border-left:1.1mm solid var(--acc-2)}.src .bl{background:var(--acc-2)}
.gal .figrow{margin-bottom:0}
.dimchk ul{margin:0;padding-left:4.2mm;font-size:8.6pt;line-height:1.4}.dimchk li{margin:0 0 .8mm}.dimchk li::marker{color:var(--acc)}
.tl-list{display:flex;flex-direction:column;gap:1.1mm}
.tl-it{display:grid;grid-template-columns:22mm 1fr;gap:2.5mm;align-items:baseline;font-size:8.6pt;line-height:1.38;border-top:.25mm solid var(--line);padding-top:1mm}
.tl-it:first-child{border-top:0;padding-top:0}
.tl-k{font-weight:700;color:var(--acc-2);font-size:8pt}
`
