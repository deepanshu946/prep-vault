// Design sample for the downloadable notes: cover + 2 chapter pages (JEE Main Physics, Kinematics).
//   node tools/notes/sample.mjs  ->  tools/notes/out/sample.html  (then print with headless Chrome, see tools/notes/build_pdf.sh)
// Math is written as $..$ / $$..$$ and rendered with KaTeX at build time, so the PDF is vector text.
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..')
const req = createRequire(import.meta.url)
const nm = [path.join(root, 'web/node_modules'), '/Users/HP/Desktop/Question_bank/web/node_modules'].find((d) => fs.existsSync(path.join(d, 'katex')))
const katex = req(path.join(nm, 'katex'))
const katexCss = fs.readFileSync(path.join(nm, 'katex/dist/katex.min.css'), 'utf8')
  .replace(/url\(fonts\//g, `url(file://${nm}/katex/dist/fonts/`)

const math = (s) => s
  .replace(/\$\$([^$]+)\$\$/g, (_, m) => katex.renderToString(m, { displayMode: true, throwOnError: true }))
  .replace(/\$([^$]+)\$/g, (_, m) => katex.renderToString(m, { throwOnError: true }))

// real PYQ counts for the "how often it is asked" strip (only the tagged papers: 2019, 2024, 2025)
let tagged = 0, papers = 0
const dir = path.join(root, 'content/pyq/jee_main')
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
  const n = d.questions.filter((q) => q.subject === 'phy' && q.chapter === 'kinematics').length
  const any = d.questions.some((q) => q.chapter !== 'jee-unsorted')
  if (any) { papers++; tagged += n }
}

const F = (title, eq, note = '') => `<div class="f"><div class="ft">${title}</div><div class="fe">${eq}</div>${note ? `<div class="fn">${note}</div>` : ''}</div>`
const box = (cls, label, body) => `<div class="box ${cls}"><span class="bl">${label}</span>${body}</div>`

const cover = `
<section class="cover">
  <div class="band"></div>
  <div class="c-top"><span class="logo">PV</span><span>Prep Vault</span></div>
  <div class="c-mid">
    <div class="c-exam">JEE Main · Paper 1 (B.E./B.Tech)</div>
    <h1>Physics</h1>
    <div class="c-sub">Formula &amp; Concept Sheets</div>
    <p class="c-lede">Every chapter of the NTA syllabus on a few pages: the formulas you must remember, the ideas behind them, and the traps that cost marks.</p>
    <div class="c-stats">
      <div><b>19</b><span>chapters</span></div>
      <div><b>NTA</b><span>syllabus mapped</span></div>
      <div><b>3 layers</b><span>formula · concept · trap</span></div>
    </div>
  </div>
  <div class="c-legend">
    <div class="lg"><i class="sw f-sw"></i><b>Formula</b> what to memorise</div>
    <div class="lg"><i class="sw k-sw"></i><b>Key idea</b> why it works</div>
    <div class="lg"><i class="sw t-sw"></i><b>Trap</b> where marks are lost</div>
    <div class="lg"><i class="sw p-sw"></i><b>PYQ</b> how it was asked</div>
  </div>
  <div class="c-foot">Practise every chapter with real past-paper questions at prepvault · Edition 1 · Written for revision, not as a first read</div>
</section>`

const p1 = `
<section class="page">
  <header class="ch">
    <div class="ch-n">Chapter 02</div>
    <h2>Kinematics</h2>
    <div class="ch-meta">
      <span class="chip"><b>${tagged}</b> tagged PYQs in ${papers} papers (2019, 2024–25)</span>
      <span class="chip">NCERT XI · Motion in a Straight Line; Motion in a Plane</span>
      <span class="chip">HC Verma Vol 1 · Rest and Motion; Circular Motion</span>
    </div>
    <p class="ch-scope"><b>Covers:</b> frame of reference · motion in a straight line · position–time and velocity–time graphs · uniform and non-uniform motion · uniformly accelerated motion · relative velocity · motion in a plane · projectile motion · uniform circular motion.</p>
  </header>

  <h3><span class="num">1</span>Motion in a straight line</h3>
  <div class="grid2">
    ${F('Definitions', '$v=\\dfrac{dx}{dt},\\quad a=\\dfrac{dv}{dt}=v\\dfrac{dv}{dx}$', 'use $a=v\\,dv/dx$ when $a$ is given as a function of position')}
    ${F('Average speed vs velocity', '$\\text{speed}=\\dfrac{\\text{total distance}}{\\text{total time}},\\ \\ \\vec v_{av}=\\dfrac{\\Delta\\vec x}{\\Delta t}$', 'speed $\\ge |\\vec v_{av}|$ always')}
  </div>
  <div class="grid3">
    ${F('Equations of motion (constant a)', '$v=u+at$<br>$s=ut+\\tfrac12at^2$<br>$v^2=u^2+2as$')}
    ${F('Extras', '$s=\\dfrac{u+v}{2}\\,t$<br>$s_n=u+\\dfrac{a}{2}(2n-1)$', '$s_n$ = distance in the $n$th second')}
    ${F('Free fall / throw up', '$H=\\dfrac{u^2}{2g},\\ T=\\dfrac{2u}{g}$<br>$t=\\sqrt{2h/g},\\ v=\\sqrt{2gh}$', 'take $g=9.8$ or $10\\ \\mathrm{m\\,s^{-2}}$ as the paper says')}
  </div>

  <div class="two">
    <div class="fig">
      <svg viewBox="0 0 250 150" role="img" aria-label="Velocity–time graph with constant acceleration">
        <g class="ax"><path d="M30 125H235M30 125V12"/><path d="M228 121l7 4-7 4M26 20l4-7 4 7" class="ah"/></g>
        <path d="M30 95L190 40V125H30Z" class="area"/>
        <path d="M30 95L190 40" class="ln"/>
        <path d="M190 40V125" class="dash"/>
        <text x="236" y="140" class="tx">t</text><text x="38" y="14" class="tx">v</text>
        <text x="12" y="99" class="tx">u</text><text x="196" y="36" class="tx">v</text><text x="187" y="140" class="tx">t</text>
        <text x="86" y="112" class="tx big">area = s</text>
        <text x="100" y="64" class="tx" transform="rotate(-19 100 64)">slope = a</text>
      </svg>
      <div class="cap">Graph reading: slope of $x$–$t$ = $v$ · slope of $v$–$t$ = $a$ · area under $v$–$t$ = displacement · area under $a$–$t$ = $\\Delta v$</div>
    </div>
    <div class="col">
      ${box('key', 'Key idea', '<p>Speeding up or slowing down depends on the <b>relative sign</b> of $v$ and $a$, not on the sign of $a$. Same sign: speeding up. Opposite: slowing down.</p>')}
      ${box('trap', 'Trap', '<p>Equal <b>distances</b> at speeds $v_1,v_2$: average speed is the harmonic mean $\\dfrac{2v_1v_2}{v_1+v_2}$. Equal <b>times</b>: it is the arithmetic mean $\\dfrac{v_1+v_2}{2}$.</p>')}
    </div>
  </div>

  <h3><span class="num">2</span>Relative velocity</h3>
  <div class="grid3">
    ${F('Relative velocity', '$\\vec v_{AB}=\\vec v_A-\\vec v_B$', 'velocity of A as seen from B')}
    ${F('Rain and man', '$\\tan\\theta=\\dfrac{v_{man}}{v_{rain}}$', '$\\theta$ from the vertical; umbrella tilts towards the direction the man moves')}
    ${F('Closest approach', '$d_{min}=\\dfrac{|\\vec r_{AB}\\times\\vec v_{AB}|}{|\\vec v_{AB}|}$', 'relative position $\\vec r_{AB}$ at the start')}
  </div>
  <div class="grid2">
    ${F('River–boat: shortest time', '$t=\\dfrac{d}{v_b}$, drift $=\\dfrac{v_r\\,d}{v_b}$', 'head straight across; $v_b$ = boat speed in still water, $v_r$ = river speed')}
    ${F('River–boat: shortest path', '$\\sin\\theta=\\dfrac{v_r}{v_b}$ (upstream of the normal), $t=\\dfrac{d}{\\sqrt{v_b^2-v_r^2}}$', 'possible only if $v_b>v_r$. If $v_b<v_r$: least drift $=\\dfrac{d\\sqrt{v_r^2-v_b^2}}{v_b}$ at $\\cos\\theta=\\dfrac{v_b}{v_r}$')}
  </div>
  <footer class="pf"><span>Prep Vault · JEE Main Physics</span><span>Kinematics · 1</span></footer>
</section>`

const p2 = `
<section class="page">
  <h3><span class="num">3</span>Projectile motion <span class="h-sub">launch speed $u$, angle $\\theta$ with the horizontal</span></h3>
  <div class="two">
    <div class="fig">
      <svg viewBox="0 0 250 150" role="img" aria-label="Projectile trajectory with range and maximum height">
        <g class="ax"><path d="M20 125H238"/></g>
        <path d="M30 125Q130 -25 230 125" class="ln" fill="none"/>
        <path d="M130 125V50" class="dash"/><path d="M30 125L70 78" class="arrow"/>
        <path d="M30 138H230" class="dim"/>
        <text x="122" y="147" class="tx">R</text><text x="134" y="92" class="tx">H</text>
        <text x="46" y="118" class="tx">θ</text><text x="62" y="86" class="tx">u</text>
        <text x="84" y="30" class="tx">top: vy = 0, a = g still</text>
      </svg>
      <div class="cap">$v_x=u\\cos\\theta$ never changes · $v_y=u\\sin\\theta-gt$</div>
    </div>
    <div class="grid2 tight">
      ${F('Time of flight', '$T=\\dfrac{2u\\sin\\theta}{g}$')}
      ${F('Maximum height', '$H=\\dfrac{u^2\\sin^2\\theta}{2g}$')}
      ${F('Range', '$R=\\dfrac{u^2\\sin2\\theta}{g}$', '$R_{max}=\\dfrac{u^2}{g}$ at $45^\\circ$')}
      ${F('Trajectory', '$y=x\\tan\\theta-\\dfrac{gx^2}{2u^2\\cos^2\\theta}$')}
    </div>
  </div>
  <div class="grid3">
    ${F('Useful links', '$\\tan\\theta=\\dfrac{4H}{R}$<br>$R=4H\\cot\\theta$', 'angles $\\theta$ and $90^\\circ-\\theta$ give the same range')}
    ${F('Horizontal launch from a height', '$t=\\sqrt{\\dfrac{2h}{g}},\\ \\ R=u\\sqrt{\\dfrac{2h}{g}}$', 'landing speed $\\sqrt{u^2+2gh}$')}
    ${F('Speed at a given height', '$v^2=u^2-2gy$', 'energy conservation, direction not needed')}
  </div>
  ${box('trap', 'Trap', '<p>At the top of the path the speed is <b>not zero</b> (it is $u\\cos\\theta$) and the acceleration is still $g$ downwards. Minimum speed is at the top.</p>')}
  ${box('pyq', 'How JEE asks it', '<p>Usually a numerical: find $R$ or $H$ when $\\theta$ is given indirectly (through the ratio $H:R$, or equal range at two angles), or a ball thrown off a tower/incline. Resolve first, then use the one-line results above.</p>')}

  <h3><span class="num">4</span>Uniform circular motion</h3>
  <div class="grid3">
    ${F('Angular quantities', '$\\omega=\\dfrac{d\\theta}{dt},\\ v=\\omega r$<br>$T=\\dfrac{2\\pi}{\\omega}=\\dfrac1f$')}
    ${F('Centripetal acceleration', '$a_c=\\dfrac{v^2}{r}=\\omega^2r=v\\omega$', 'directed towards the centre')}
    ${F('Non-uniform circular motion', '$a_t=\\dfrac{dv}{dt}=\\alpha r$<br>$a=\\sqrt{a_c^2+a_t^2}$', '$a_t$ along the tangent, $a_c$ along the radius')}
  </div>
  ${box('key', 'Key idea', '<p>In <b>uniform</b> circular motion the speed is constant but the velocity is not: $|\\Delta\\vec v|=2v\\sin(\\theta/2)$ over an angle $\\theta$, so the average acceleration over one full turn is zero while $a_c$ is never zero.</p>')}

  <h3><span class="num">5</span>Last-minute checklist</h3>
  <ul class="check">
    <li>Fix a sign convention (up or right is positive) before you substitute into $v=u+at$.</li>
    <li>Distance in the $n$th second is $s_n$; distance in $n$ seconds is $s$. Read the question twice.</li>
    <li>For graphs, ask for slope first, then area. Units give the answer away.</li>
    <li>Projectile: split into $x$ and $y$; time is the only thing they share.</li>
    <li>River problems: pick the quantity being minimised (time or drift) before choosing the heading.</li>
  </ul>
  <footer class="pf"><span>Prep Vault · JEE Main Physics</span><span>Kinematics · 2</span></footer>
</section>`

const css = `
@page{size:A4;margin:0}
@page :first{margin:0}
:root{--ink:#1D1C1A;--muted:#5E5A52;--line:#E1DDD2;--paper:#FFFEFB;--soft:#F5F3EE;--acc:#23508A;--acc-soft:#E4ECF6;--acc-2:#183C6B;
--key:#23508A;--key-bg:#EAF0F8;--trap:#A4452C;--trap-bg:#FBEDE8;--pyq:#7A5A12;--pyq-bg:#FAF2DC}
*{box-sizing:border-box}html,body{margin:0}
body{font:9.4pt/1.42 "Helvetica Neue",Helvetica,Arial,sans-serif;color:var(--ink);background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:13mm 13mm 16mm;background:var(--paper);position:relative;page-break-after:always;overflow:hidden}
.cover{width:210mm;height:297mm;position:relative;background:var(--acc-2);color:#fff;page-break-after:always;overflow:hidden;padding:20mm 18mm}
.cover .band{position:absolute;right:0;top:0;bottom:0;width:46mm;background:var(--acc)}
.cover .band:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.06) 0 2px,transparent 2px 14px)}
.c-top{display:flex;align-items:center;gap:10px;font-weight:700;font-size:12pt;letter-spacing:.02em;position:relative}
.logo{width:11mm;height:11mm;border-radius:3mm;background:#fff;color:var(--acc-2);display:grid;place-items:center;font-weight:800;font-size:11pt}
.c-mid{position:absolute;left:18mm;right:64mm;top:78mm}
.c-exam{font-size:11pt;letter-spacing:.14em;text-transform:uppercase;opacity:.8;font-weight:600}
.cover h1{font-family:Georgia,"Times New Roman",serif;font-size:76pt;line-height:1;margin:6mm 0 2mm;font-weight:700}
.c-sub{font-size:20pt;font-weight:300;opacity:.95;border-top:1.2mm solid #8DB3E3;display:inline-block;padding-top:3mm}
.c-lede{font-size:11.5pt;line-height:1.55;opacity:.85;margin:10mm 0 12mm;max-width:118mm}
.c-stats{display:flex;gap:9mm}.c-stats b{display:block;font-size:17pt}.c-stats span{font-size:8.6pt;opacity:.75;text-transform:uppercase;letter-spacing:.08em}
.c-legend{position:absolute;left:18mm;bottom:34mm;display:grid;grid-template-columns:repeat(2,64mm);gap:3mm 6mm;font-size:9pt}
.lg{display:flex;align-items:center;gap:8px;opacity:.95}.lg b{margin-right:2px}
.sw{width:5mm;height:5mm;border-radius:1.2mm;display:inline-block;border:1px solid rgba(255,255,255,.5)}
.f-sw{background:#fff}.k-sw{background:#8DB3E3}.t-sw{background:#E58A6F}.p-sw{background:#E8C766}
.c-foot{position:absolute;left:18mm;bottom:14mm;right:64mm;font-size:8pt;opacity:.65}
.ch{border-bottom:.6mm solid var(--acc);padding-bottom:4mm;margin-bottom:4mm}
.ch-n{font-size:8.5pt;letter-spacing:.16em;text-transform:uppercase;color:var(--acc);font-weight:700}
h2{font-family:Georgia,serif;font-size:30pt;line-height:1.05;margin:1mm 0 3mm;color:var(--acc-2)}
.ch-meta{display:flex;flex-wrap:wrap;gap:2mm}.chip{background:var(--acc-soft);color:var(--acc-2);padding:.9mm 2.6mm;border-radius:10mm;font-size:8pt}
.ch-scope{margin:3mm 0 0;color:var(--muted);font-size:8.8pt}
h3{font-size:12pt;margin:4.5mm 0 2.2mm;color:var(--acc-2);display:flex;align-items:center;gap:2.5mm;break-after:avoid}
.num{width:6mm;height:6mm;border-radius:50%;background:var(--acc);color:#fff;font-size:9pt;display:grid;place-items:center;font-weight:700}
.h-sub{font-weight:400;font-size:8.6pt;color:var(--muted)}
.grid2,.grid3{display:grid;gap:2.4mm;margin-bottom:2.4mm}.grid2{grid-template-columns:1fr 1fr}.grid3{grid-template-columns:repeat(3,1fr)}.tight{margin:0;align-content:start}
.f{border:.3mm solid var(--line);border-left:1.1mm solid var(--acc);border-radius:1.6mm;background:#fff;padding:2mm 2.6mm}
.ft{font-size:7.6pt;text-transform:uppercase;letter-spacing:.08em;color:var(--acc);font-weight:700;margin-bottom:1mm}
.fe{font-size:10.2pt;line-height:1.7}.fe .katex{font-size:1.04em}
.fn{font-size:7.9pt;color:var(--muted);margin-top:1mm;line-height:1.35}
.box{position:relative;border-radius:1.8mm;padding:2.2mm 3mm 2mm;margin:0 0 2.4mm}.box p{margin:1.2mm 0 0}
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
.check{margin:0;padding-left:5mm}.check li{margin:0 0 1.2mm}
.pf{position:absolute;left:13mm;right:13mm;bottom:7mm;display:flex;justify-content:space-between;font-size:7.6pt;color:var(--muted);border-top:.3mm solid var(--line);padding-top:1.6mm}
`

const out = path.join(here, 'out')
fs.mkdirSync(out, { recursive: true })
fs.writeFileSync(path.join(out, 'sample.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><title>JEE Main Physics: Kinematics (design sample)</title><style>${katexCss}${css}</style><body>${math(cover + p1 + p2)}</body></html>`)
console.log('wrote', path.join(out, 'sample.html'), { tagged, papers })
