// Front pages. Three variants, all driven by the same data and the theme tokens (see themes.mjs):
//   A "poster": dark theme colour, huge title, striped side band
//   B "index":  light paper (cheap to print), huge chapter number, contents-at-a-glance table
//   C "card":   coloured graph-paper field with rings, white card with title and contents
// data = { exam, paper, subject, title, kind: 'chapter'|'subject', num: '02', lede,
//          sections: [[title, page]], stats: [[value, label]], refs: [text], edition }
import { themeVars } from './themes.mjs'

const logo = '<span class="lg"><span class="logo">PV</span><span class="brand">Prep Vault</span></span>'
const kindLabel = (d) => (d.kind === 'subject' ? 'Subject book' : 'Formula & concept sheet')
const legend = `<div class="legend">
  <span><i class="sw" style="background:var(--acc)"></i><b>Formula</b> memorise</span>
  <span><i class="sw" style="background:var(--tint)"></i><b>Key idea</b> why it works</span>
  <span><i class="sw" style="background:#C8553A"></i><b>Trap</b> marks lost here</span>
  <span><i class="sw" style="background:#D9A92B"></i><b>PYQ</b> how it is asked</span></div>`
const rows = (d, cols = 1) => `<ol class="inside c${d.sections.length > 8 ? 2 : cols}">${d.sections.map(([t, p], i) => `<li><span class="n">${d.kind === 'subject' ? String(i + 1).padStart(2, '0') : i + 1}</span><span class="t">${t}</span><span class="p">${p}</span></li>`).join('')}</ol>`
const stats = (d) => `<div class="stats">${d.stats.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>`
const refs = (d) => (d.refs?.length ? `<div class="refs"><span class="rl">Read alongside</span>${d.refs.map((r) => `<span>${r}</span>`).join('')}</div>` : '')

// The title column is about 105 mm wide: a single long word must fit on one line, so the longest word picks the size (50pt fits 10 letters, 36pt 13, 28pt 17).
const titleSize = (t) => { const w = Math.max(...t.split(/\s+/).map((s) => s.length)); return w >= 14 || t.length > 40 ? 'xl' : w >= 11 || t.length > 22 ? 'long' : '' }

// chapter sheets only: the subject book's contents table already fills its page. Every chapter sheet has worked examples and a checklist (see notes-write-sheet).
const how = (d) => d.kind === 'subject' ? '' : `<div class="how"><div class="lh">How to use this sheet</div><ol>
  <li><b>Skim</b>Read the Key ideas, then the formula cards.</li>
  <li><b>Memorise</b>Learn the formulas and check every Trap box.</li>
  <li><b>Test</b>Do the worked examples, then this chapter's PYQs.</li>
  <li><b>Revise</b>Use the last-minute checklist before the exam.</li></ol></div>`

export function coverA(theme, d) {
  return `<section class="cover cA" style="${themeVars(theme)}">
  <div class="band"></div>
  <div class="top">${logo}</div>
  ${d.num ? `<div class="ghost">${d.num}</div>` : ''}
  <div class="mid">
    <div class="eyebrow">${d.exam} · ${d.paper}</div>
    <h1>${d.title}</h1>
    <div class="sub">${d.subject} · ${kindLabel(d)}</div>
    <p class="lede">${d.lede}</p>
    ${stats(d)}
  </div>
  <div class="lower"><div class="lh">Inside</div>${rows(d)}</div>
  <div class="foot">${legend}<div class="fine">Prep Vault · Edition ${d.edition ?? 1} · Written for revision, not as a first read</div></div>
</section>`
}

export function coverB(theme, d) {
  return `<section class="cover cB" style="${themeVars(theme)}">
  <div class="spine"><span>${d.exam} · ${d.subject}</span></div>
  <div class="body">
    <div class="top">${logo}<span class="ed">Edition ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
    <div class="head">
      ${d.num ? `<div class="bignum">${d.num}</div>` : ''}
      <div>
        <div class="eyebrow">${d.exam} · ${d.paper} · ${d.subject}</div>
        <h1 class="${titleSize(d.title)}">${d.title}</h1>
        <div class="sub">${kindLabel(d)}</div>
      </div>
    </div>
    <p class="lede">${d.lede}</p>
    ${d.kind === 'subject' ? stats(d) : '<div class="rule"></div>'}
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real past-paper questions on Prep Vault. Written for revision, not as a first read.</div>
  </div>
</section>`
}

export function coverC(theme, d) {
  const rings = [30, 60, 90, 120, 150, 180].map((r) => `<circle cx="250" cy="250" r="${r}"/>`).join('')
  return `<section class="cover cC" style="${themeVars(theme)}">
  <div class="field">
    <svg class="rings" viewBox="0 0 400 400" aria-hidden="true">${rings}</svg>
    <div class="top">${logo}</div>
    <div class="eyebrow">${d.exam} · ${d.paper}</div>
    <div class="sub">${d.subject}</div>
    ${d.num ? `<div class="badge">${d.num}</div>` : ''}
  </div>
  <div class="card">
    <h1>${d.title}</h1>
    <div class="ksub">${kindLabel(d)}</div>
    <p class="lede">${d.lede}</p>
    ${stats(d)}
    <div class="lh">Inside</div>
    ${rows(d, 2)}
    ${refs(d)}
    ${legend}
  </div>
</section>`
}

export const COVERS = { A: coverA, B: coverB, C: coverC }

export const COVER_CSS = `
.cover{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always}
.cover .logo{width:10mm;height:10mm;border-radius:2.8mm;background:#fff;color:var(--acc-2);display:grid;place-items:center;font-weight:800;font-size:10.5pt}
.cover .brand{font-weight:700;font-size:11.5pt;letter-spacing:.02em}
.cover .top{display:flex;align-items:center;justify-content:space-between}.cover .lg{display:flex;align-items:center;gap:3mm}
.cover .eyebrow{font-size:10pt;letter-spacing:.15em;text-transform:uppercase;font-weight:700}
.cover h1{font-family:var(--serif);font-weight:700;line-height:1;margin:0}
.cover .lede{line-height:1.55}
.stats{display:flex;gap:9mm}.stats b{display:block;font-size:17pt;line-height:1.1}.stats span{font-size:8pt;text-transform:uppercase;letter-spacing:.09em}
.lh{font-size:8.4pt;letter-spacing:.14em;text-transform:uppercase;font-weight:800}
.inside{list-style:none;margin:2.4mm 0 0;padding:0}.inside.c2{columns:2;column-gap:7mm}
.inside li{display:flex;align-items:baseline;gap:2.6mm;padding:1.5mm 0;break-inside:avoid;border-bottom:.25mm solid var(--rule,rgba(0,0,0,.14));font-size:9.6pt}
.inside .n{font-weight:800;width:6mm;flex:none}.inside .t{flex:1}.inside .p{font-size:8.4pt;opacity:.7}
.legend{display:flex;flex-wrap:wrap;gap:2mm 6mm;font-size:8.4pt}.legend span{display:flex;align-items:center;gap:1.8mm}.legend b{margin-right:.4mm}
.sw{width:4.2mm;height:4.2mm;border-radius:1mm;display:inline-block}
.refs{display:flex;flex-wrap:wrap;gap:1.6mm 2mm;margin:4mm 0;align-items:center;font-size:8.4pt}.refs .rl{font-weight:800;letter-spacing:.12em;text-transform:uppercase;font-size:7.6pt;margin-right:1mm}
.refs span:not(.rl){background:var(--acc-soft);color:var(--acc-2);border-radius:10mm;padding:.8mm 2.6mm}
.fine{font-size:7.8pt;opacity:.7}

/* A: poster */
.cA{background:var(--acc-2);color:#fff;padding:18mm;--rule:rgba(255,255,255,.2)}
.cA .band{position:absolute;right:0;top:0;bottom:0;width:42mm;background:var(--acc)}
.cA .band:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.07) 0 2px,transparent 2px 14px)}
.cA .ghost{position:absolute;right:50mm;top:24mm;font:800 150pt/1 var(--serif);color:transparent;-webkit-text-stroke:.5mm rgba(255,255,255,.22)}
.cA .mid{position:absolute;left:18mm;right:62mm;top:74mm}
.cA .eyebrow{opacity:.8}.cA h1{font-size:66pt;margin:6mm 0 3mm}
.cA .sub{display:inline-block;font-size:15pt;font-weight:300;border-top:1.2mm solid var(--tint);padding-top:3mm}
.cA .lede{font-size:11pt;opacity:.88;margin:7mm 0 8mm;max-width:118mm}.cA .stats span{opacity:.72}
.cA .lower{position:absolute;left:18mm;right:62mm;bottom:50mm}.cA .lh{opacity:.75}
.cA .foot{position:absolute;left:18mm;right:62mm;bottom:14mm;display:grid;gap:4mm}.cA .legend{color:#fff}

/* B: index */
.cB{background:var(--paper);color:var(--ink);display:flex}
.cB .spine{width:17mm;background:var(--acc);position:relative;flex:none}
.cB .spine span{position:absolute;left:50%;bottom:14mm;writing-mode:vertical-rl;transform:translateX(-50%) rotate(180deg);white-space:nowrap;color:#fff;font-weight:700;letter-spacing:.2em;font-size:9pt;text-transform:uppercase}
.cB .spine:after{content:"";position:absolute;left:0;right:0;top:0;height:60mm;background:var(--acc-2)}
.cB .body{flex:1;padding:15mm 16mm 14mm 15mm;display:flex;flex-direction:column}
.cB .top{justify-content:space-between;color:var(--ink)}.cB .logo{background:var(--acc-2);color:#fff}.cB .ed{font-size:8.4pt;color:var(--muted)}
.cB .head{display:flex;align-items:flex-end;gap:7mm;margin:30mm 0 7mm}
.cB .bignum{font:800 110pt/.8 var(--serif);color:var(--acc-soft);-webkit-text-stroke:.6mm var(--acc);flex:none}
.cB .rule{border-top:.5mm solid var(--acc);margin:0 0 6mm}
.cB h1.long{font-size:36pt;line-height:1.05}.cB h1.xl{font-size:28pt;line-height:1.08}
.cB .eyebrow{color:var(--acc)}.cB h1{font-size:50pt;color:var(--acc-2);margin:3mm 0 2mm}.cB .sub{font-size:12pt;color:var(--muted)}
.cB .lede{font-size:11.4pt;color:var(--ink);margin:5mm 0 8mm;max-width:135mm}
.cB .stats{padding:5mm 0;border-top:.5mm solid var(--acc);border-bottom:.25mm solid var(--line);margin-bottom:6mm}.cB .stats b{color:var(--acc-2)}.cB .stats span{color:var(--muted)}
.cB .lh{color:var(--acc)}.cB .legend{color:var(--ink);margin-top:auto;padding-top:4mm;border-top:.25mm solid var(--line)}.cB .fine{margin-top:4mm;color:var(--muted)}
.cB .how{margin:3mm 0 0}.cB .how .lh{margin-bottom:3mm}
.cB .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;counter-reset:s}
.cB .how li{counter-increment:s;font-size:8.8pt;line-height:1.4;color:var(--muted)}
.cB .how li:before{content:counter(s);display:grid;place-items:center;width:6mm;height:6mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:8.6pt;margin-bottom:1.8mm}
.cB .how b{display:block;color:var(--ink);font-size:9.6pt;margin-bottom:.6mm}
.cB .inside li{--rule:var(--line);padding:2.1mm 0;font-size:10.4pt}.cB .inside.c2 li{font-size:9.3pt;padding:1.9mm 0}.cB .inside .n{color:var(--acc)}

/* C: card */
.cC{background:var(--paper)}
.cC .field{height:150mm;background:var(--acc);color:#fff;position:relative;padding:15mm 16mm;overflow:hidden;
  background-image:linear-gradient(rgba(255,255,255,.09) .25mm,transparent .25mm),linear-gradient(90deg,rgba(255,255,255,.09) .25mm,transparent .25mm);background-size:8mm 8mm}
.cC .rings{position:absolute;right:-60mm;bottom:-70mm;width:190mm;opacity:.5}.cC .rings circle{fill:none;stroke:var(--tint);stroke-width:1}
.cC .field .eyebrow{margin-top:34mm;opacity:.85}.cC .field .sub{font:300 28pt/1.1 var(--serif);margin-top:2mm}
.cC .badge{position:absolute;right:16mm;top:15mm;width:30mm;height:30mm;border-radius:50%;background:#fff;color:var(--acc-2);display:grid;place-items:center;font:800 24pt/1 var(--serif);box-shadow:0 0 0 2.4mm rgba(255,255,255,.3)}
.cC .card{position:absolute;left:14mm;right:14mm;top:112mm;bottom:14mm;background:#fff;border-radius:3mm;padding:10mm 11mm;box-shadow:0 1mm 6mm rgba(0,0,0,.18);display:flex;flex-direction:column;gap:3.2mm;color:var(--ink)}
.cC h1{font-size:40pt;color:var(--acc-2)}.cC .ksub{font-size:10.6pt;color:var(--muted);margin-top:-1mm}
.cC .lede{font-size:10.6pt;margin:0}.cC .stats{padding:3mm 0;border-top:.25mm solid var(--line);border-bottom:.25mm solid var(--line)}.cC .stats b{color:var(--acc-2)}.cC .stats span{color:var(--muted)}
.cC .lh{color:var(--acc)}.cC .inside{margin-top:0}.cC .inside li{--rule:var(--line);font-size:10pt;padding:2.2mm 0}.cC .inside .n{color:var(--acc)}.cC .legend{margin-top:auto;font-size:7.8pt}.cC .refs{margin:1mm 0}
`
