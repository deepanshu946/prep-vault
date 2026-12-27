import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Theory of Production and Cost: short-run TP/AP/MP stages, isoquants & MRTS, returns to scale, Euler theorem, elasticity of substitution (Cobb–Douglas, CES, Leontief, Linear), cost minimization & Shephard lemma, short-run vs long-run cost curves, envelope theorem, and shut-down conditions.',
  refs: ['Hal R. Varian — Intermediate Microeconomics', 'Koutsoyiannis — Modern Microeconomics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Production technology, TP/AP/MP relationships, isoquants, MRTS, returns to scale & homogeneity, output elasticities & Euler theorem, elasticity of substitution (σ), cost minimization, cost function properties & Shephard lemma, SR/LR cost curves (TFC, TVC, AFC, AVC, ATC, MC, LAC), economies/diseconomies of scale, shut-down & break-even points',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '21 (11 MCQ · 3 MSQ · 7 NAT)'],
  ['Weightage', 'Core Microeconomics unit (~7–9% of JAM EN)'],
  ['Top Subtopics', 'Costs & Cost Functions (12) · Production Technology & RTS (9)'],
  ['Frequent Traps', 'Cost function properties (concave in w,r) · Short-run fixed K cost · Elasticity of sub for log-linear Y'],
])}

${MAP('Big-Picture Concept Map — Production Technology & Cost Duality', `<svg id="pc-map" viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="pc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="126" height="66" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="71" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Production Q(K, L)</text>
  <text x="71" y="81" text-anchor="middle" font-size="9" fill="#334155">Short-Run: TP, AP, MP</text>
  <text x="71" y="96" text-anchor="middle" font-size="9" fill="#64748b">Long-Run: Isoquants</text>

  <line x1="134" y1="75" x2="162" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#pc-arr)"/>

  <rect x="166" y="14" width="148" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="240" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Scale &amp; Substitution</text>
  <text x="240" y="49" text-anchor="middle" font-size="9" fill="#0c4a6e">RTS (IRS / CRS / DRS)</text>
  <text x="240" y="62" text-anchor="middle" font-size="8.8" fill="#0369a1">MRTS · Elasticity σ</text>

  <rect x="166" y="84" width="148" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Cost Minimization</text>
  <text x="240" y="119" text-anchor="middle" font-size="9" fill="#4c1d95">MRTS = w/r (Expansion Path)</text>
  <text x="240" y="132" text-anchor="middle" font-size="8.8" fill="#5b21b6">Conditional Demands L*, K*</text>

  <line x1="314" y1="41" x2="348" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#pc-arr)"/>
  <line x1="314" y1="111" x2="348" y2="86" stroke="#475569" stroke-width="1.4" marker-end="url(#pc-arr)"/>

  <rect x="352" y="32" width="150" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="427" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Cost Function C(w, r, Q)</text>
  <text x="427" y="70" text-anchor="middle" font-size="9" fill="#14532d">HD1 &amp; Concave in (w, r)</text>
  <text x="427" y="85" text-anchor="middle" font-size="9" fill="#14532d">Shephard: ∂C/∂w = L*</text>
  <text x="427" y="100" text-anchor="middle" font-size="9" fill="#14532d">LAC Envelope of SACs</text>

  <line x1="502" y1="75" x2="528" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#pc-arr)"/>

  <rect x="532" y="32" width="140" height="86" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="602" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Firm Supply Rules</text>
  <text x="602" y="70" text-anchor="middle" font-size="9" fill="#78350f">MC cuts AVC, ATC at min</text>
  <text x="602" y="85" text-anchor="middle" font-size="9" fill="#78350f">SR Shut-down: P &lt; min AVC</text>
  <text x="602" y="100" text-anchor="middle" font-size="9" fill="#78350f">LR Exit: P &lt; min LAC</text>
</svg>`, 'Flow from short-run/long-run production technology to cost minimization, cost function duality, and competitive supply rules.')}

<h3 data-sec="1. Short-Run Production: TP, AP & MP">1. Short-Run Production: TP, AP &amp; MP</h3>
${C('With capital fixed at $K = \\bar K$, output is $Q = f(L, \\bar K)$. The <b>Law of Variable Proportions</b> (diminishing marginal returns) states that adding units of $L$ to a fixed input eventually causes $MP_L$ to decline.')}

${bento(
  span(6, F('Average &amp; Marginal Product', '$AP_L = \\frac{Q}{L} \\quad;\\quad MP_L = \\frac{\\partial Q}{\\partial L}$', 'Output elasticity: $\\eta_L = \\frac{MP_L}{AP_L}$')),
  span(6, F('AP–MP Slope Identity', '$\\frac{d(AP_L)}{dL} = \\frac{1}{L}\\big(MP_L - AP_L\\big)$', '$AP_L$ rises iff $MP_L > AP_L$; peaks when $MP_L = AP_L$'))
)}

<div style="margin:10px 0;">
<svg id="pc-stages" viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: TP, AP, MP Stages -->
  <g transform="translate(14,10)">
    <rect x="0" y="0" width="322" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="161" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Three Stages of Short-Run Production</text>
    <!-- Stage shading -->
    <rect x="34" y="24" width="84" height="86" fill="rgba(2,132,199,0.07)"/>
    <rect x="118" y="24" width="94" height="86" fill="rgba(22,163,74,0.10)"/>
    <rect x="212" y="24" width="90" height="86" fill="rgba(225,29,72,0.08)"/>
    <line x1="34" y1="110" x2="306" y2="110" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="110" x2="34" y2="24" stroke="#475569" stroke-width="1.2"/>
    <line x1="118" y1="24" x2="118" y2="110" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="212" y1="24" x2="212" y2="110" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <!-- AP curve -->
    <path d="M34,110 Q86,44 118,46 Q170,50 288,88" fill="none" stroke="#0284c7" stroke-width="2"/>
    <!-- MP curve -->
    <path d="M34,110 Q66,24 94,30 Q145,54 212,110 Q245,124 282,126" fill="none" stroke="#dc2626" stroke-width="2"/>
    <circle cx="118" cy="46" r="3" fill="#0f172a"/>
    <circle cx="212" cy="110" r="3" fill="#dc2626"/>
    <text x="76" y="36" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0369a1">Stage I</text>
    <text x="165" y="36" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Stage II (Econ)</text>
    <text x="257" y="36" text-anchor="middle" font-size="8.5" font-weight="700" fill="#be123c">Stage III</text>
    <text x="278" y="82" font-size="8.5" font-weight="700" fill="#0284c7">AP</text>
    <text x="278" y="122" font-size="8.5" font-weight="700" fill="#dc2626">MP</text>
    <text x="118" y="124" text-anchor="middle" font-size="8" fill="#334155">MP=AP</text>
    <text x="212" y="124" text-anchor="middle" font-size="8" fill="#dc2626">MP=0</text>
  </g>
  <!-- Right: Isoquant & Isocost Tangency -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="318" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="159" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Cost Minimization: Isoquant–Isocost Tangency</text>
    <line x1="36" y1="110" x2="296" y2="110" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="110" x2="36" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- Isoquants -->
    <path d="M56,30 Q84,84 210,96" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
    <path d="M98,28 Q134,76 266,88" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
    <!-- Isocost lines -->
    <line x1="36" y1="54" x2="188" y2="110" stroke="#dc2626" stroke-width="1.5"/>
    <line x1="68" y1="28" x2="264" y2="100" stroke="#dc2626" stroke-width="1.5"/>
    <!-- Expansion path -->
    <line x1="36" y1="110" x2="230" y2="34" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4,2"/>
    <circle cx="110" cy="81" r="3.2" fill="#0f172a"/>
    <circle cx="164" cy="60" r="3.2" fill="#0f172a"/>
    <text x="242" y="38" font-size="8.5" font-weight="700" fill="#166534">Expansion Path</text>
    <text x="218" y="99" font-size="8.5" fill="#5b21b6">Q₁</text>
    <text x="272" y="90" font-size="8.5" fill="#5b21b6">Q₂</text>
    <text x="298" y="114" font-size="9" fill="#334155">L</text>
    <text x="28" y="31" font-size="9" fill="#334155">K</text>
    <text x="175" y="126" text-anchor="middle" font-size="8.5" fill="#475569">MRTS(L,K) = MPₗ / MPₖ = w / r</text>
  </g>
</svg>
</div>

${key('<b>Three Stages of Production:</b> Stage I ($AP_L$ rising, $MP_L > AP_L$, $MP_K < 0$ for CRS); <b>Stage II</b> ($0 \\le MP_L \\le AP_L$, both $MP_L, MP_K \\ge 0$) — the <b>only rational / economic stage</b>; Stage III ($MP_L < 0$, $TP_L$ falling).')}

<h3 data-sec="2. Isoquants, Returns to Scale & Elasticity of Substitution">2. Isoquants, Returns to Scale &amp; Elasticity of Substitution</h3>
${C('A production function $Q(K, L)$ is <b>homogeneous of degree $k$</b> if $Q(tK, tL) = t^k Q(K, L)$ for all $t > 0$. By <b>Euler\'s Theorem</b>, $K\\cdot MP_K + L\\cdot MP_L = k\\,Q$, so the sum of output elasticities equals the degree of homogeneity: $\\eta_K + \\eta_L = k$.')}

${bento(
  span(6, F('Returns to Scale (Homog. deg k)', '$k > 1 \\text{ (IRS)},\\; k = 1 \\text{ (CRS)},\\; k < 1 \\text{ (DRS)}$', 'For homothetic $Q = g(f(K,L))$: RTS can vary with Q')),
  span(6, F('Euler Output Elasticity Identity', '$\\eta_K + \\eta_L = \\frac{K\\,MP_K}{Q} + \\frac{L\\,MP_L}{Q} = k$', 'Under CRS ($k=1$), paying inputs their MP exhausts Q')),
  span(12, F('Elasticity of Substitution (σ)', '$\\sigma = \\frac{d\\ln(K/L)}{d\\ln(\\mathrm{MRTS}_{LK})} = \\frac{\\mathrm{MRTS}}{K/L}\\cdot\\frac{d(K/L)}{d(\\mathrm{MRTS})}$', 'Measures curvature of isoquants (ease of substituting K for L)'))
)}

${T(['Production Function', 'Degree $k$ (RTS)', '$\\mathrm{MRTS}_{LK}$', 'Elasticity of Sub. $\\sigma$', 'Long-Run Cost Function $C(w, r, Q)$'], [
  ['<b>Cobb–Douglas</b><br/>$A K^\\alpha L^\\beta$', '$\\alpha + \\beta$', '$\\frac{\\beta}{\\alpha}\\frac{K}{L}$', '$\\sigma = 1$', '$\\propto Q^{1/(\\alpha+\\beta)}\\, w^{\\beta/(\\alpha+\\beta)} r^{\\alpha/(\\alpha+\\beta)}$'],
  ['<b>CRS Cobb–Douglas</b><br/>$A K^\\alpha L^{1-\\alpha}$', '$1$ (CRS)', '$\\frac{1-\\alpha}{\\alpha}\\frac{K}{L}$', '$\\sigma = 1$', '$\\frac{Q}{A}\\left(\\frac{r}{\\alpha}\\right)^\\alpha \\left(\\frac{w}{1-\\alpha}\\right)^{1-\\alpha}$'],
  ['<b>Leontief</b><br/>$\\min\\{aK, bL\\}$', '$1$ (CRS)', 'Undefined at kink', '$\\sigma = 0$', '$Q\\left(\\frac{r}{a} + \\frac{w}{b}\\right)$'],
  ['<b>Linear (Perf. Subs)</b><br/>$aK + bL$', '$1$ (CRS)', '$b/a$ (const)', '$\\sigma = \\infty$', '$Q\\cdot \\min\\left\\{\\frac{r}{a},\\; \\frac{w}{b}\\right\\}$'],
  ['<b>CES</b><br/>$A[\\delta K^\\rho + (1-\\delta)L^\\rho]^{k/\\rho}$', '$k$', '$\\frac{1-\\delta}{\\delta}\\left(\\frac{K}{L}\\right)^{1-\\rho}$', '$\\sigma = \\frac{1}{1 - \\rho}$', '$Q^{1/k}$ times CES price index'],
])}

${trap('<b>Log-Linear Production Function (JAM EN 2024 Q03):</b> For $Y = a\\ln L + (1-a)\\ln K$, note $e^Y = L^a K^{1-a}$ is Cobb–Douglas! Since $\\mathrm{MRTS}_{LK} = \\frac{a/L}{(1-a)/K} = \\frac{a}{1-a}\\frac{K}{L}$ is linear in $K/L$, the elasticity of substitution is still <b>$\\sigma = 1$</b>!')}

<h3 data-sec="3. Cost Function Properties & Duality">3. Cost Minimization &amp; Cost Function Properties</h3>
${C('The long-run cost function $C(w, r, Q) = \\min_{K, L} (wL + rK)$ subject to $f(K, L) \\ge Q$ must satisfy <b>five axiomatic properties</b> (tested directly in JAM EN 2025 Q20):')}

${STEPS('Five Necessary &amp; Sufficient Properties of a Valid Cost Function C(w, r, Q)', [
  '<b>Non-negativity:</b> $C(w, r, Q) \\ge 0$ for all $w, r, Q > 0$.',
  '<b>Non-decreasing in $(w, r)$ and $Q$:</b> $\\frac{\\partial C}{\\partial w} \\ge 0$, $\\frac{\\partial C}{\\partial r} \\ge 0$, $\\frac{\\partial C}{\\partial Q} \\ge 0$.',
  '<b>Homogeneous of degree 1 (HD1) in input prices $(w, r)$:</b> $C(tw, tr, Q) = t\\,C(w, r, Q)$ — doubling all input prices doubles total cost (optimal input mix is HD0).',
  '<b>Concave in input prices $(w, r)$:</b> $\\frac{\\partial^2 C}{\\partial w^2} \\le 0$, $\\frac{\\partial^2 C}{\\partial r^2} \\le 0$, and Hessian $H_C$ is negative semi-definite (firm substitutes away from the more expensive input!).',
  '<b>Shephard\'s Lemma:</b> $L^c(w, r, Q) = \\frac{\\partial C}{\\partial w}$ and $K^c(w, r, Q) = \\frac{\\partial C}{\\partial r}$ give conditional factor demands.',
])}

${trap('<b>Spotting a Valid Cost Function (JAM EN 2025 Q20):</b> A cost function depends ONLY on $(w, r, Q)$ — never on output price $p$ or input quantities $K, L$! Check <b>HD1 in $(w, r)$</b> and <b>concavity</b>: e.g., $C = Q\\sqrt{wr}$ is valid (HD1, concave); $C = Q(w^2 + r^2)$ is INVALID (HD2, convex); $C = Q(w + r)^2$ is INVALID.')}

<h3 data-sec="4. Short-Run vs Long-Run Cost Curves & Envelope">4. Short-Run &amp; Long-Run Cost Curves</h3>
${bento(
  span(6, F('Total &amp; Average Costs', '$TC = TFC + TVC \\implies ATC = AFC + AVC$', 'AFC = TFC/Q is a rectangular hyperbola')),
  span(6, F('Marginal Cost &amp; Cost-Product Link', '$MC = \\frac{d(TC)}{dQ} = \\frac{d(TVC)}{dQ} = \\frac{w}{MP_L}$', 'Similarly $AVC = \\frac{w}{AP_L}$ (mirror images!)')),
  span(6, F('MC–AC Slope Identity', '$\\frac{d(AC)}{dQ} = \\frac{1}{Q}(MC - AC)$', 'MC intersects both AVC and ATC at their minima')),
  span(6, F('Scale Elasticity &amp; LAC', '$\\epsilon_C = \\frac{d\\ln C}{d\\ln Q} = \\frac{LMC}{LAC}$', '$\\epsilon_C < 1$: Economies (IRS); $\\epsilon_C > 1$: Diseconomies (DRS)'))
)}

<div style="margin:10px 0;">
<svg id="pc-costs" viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: SR Cost Curves -->
  <g transform="translate(14,10)">
    <rect x="0" y="0" width="322" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="161" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Short-Run Cost Curves (MC, ATC, AVC, AFC)</text>
    <line x1="34" y1="112" x2="300" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="112" x2="34" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- AFC -->
    <path d="M46,34 Q82,92 288,106" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3,2"/>
    <!-- AVC -->
    <path d="M54,84 Q120,96 146,84 Q202,64 268,36" fill="none" stroke="#16a34a" stroke-width="1.8"/>
    <!-- ATC -->
    <path d="M62,36 Q135,76 172,62 Q226,48 278,28" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <!-- MC -->
    <path d="M48,92 Q96,104 146,84 Q165,70 172,62 Q196,40 218,24" fill="none" stroke="#dc2626" stroke-width="2"/>
    <circle cx="146" cy="84" r="3" fill="#16a34a"/>
    <circle cx="172" cy="62" r="3" fill="#0284c7"/>
    <text x="224" y="30" font-size="8.5" font-weight="700" fill="#dc2626">MC</text>
    <text x="280" y="34" font-size="8.5" font-weight="700" fill="#0284c7">ATC</text>
    <text x="272" y="48" font-size="8.5" font-weight="700" fill="#16a34a">AVC</text>
    <text x="282" y="102" font-size="8" fill="#64748b">AFC</text>
    <text x="146" y="124" text-anchor="middle" font-size="8" fill="#166534">Shut-down</text>
    <text x="196" y="124" text-anchor="middle" font-size="8" fill="#0369a1">Break-even</text>
  </g>
  <!-- Right: LR Envelope -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="318" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="159" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Long-Run Envelope (LAC &amp; SACs)</text>
    <line x1="34" y1="112" x2="296" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="112" x2="34" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- SACs -->
    <path d="M54,42 Q88,82 126,56" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
    <path d="M122,56 Q162,92 202,56" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
    <path d="M196,54 Q236,82 274,40" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
    <!-- LAC envelope -->
    <path d="M50,52 Q162,102 276,50" fill="none" stroke="#d97706" stroke-width="2.2"/>
    <circle cx="162" cy="76" r="3.2" fill="#dc2626"/>
    <text x="162" y="124" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">MES (Min LAC)</text>
    <text x="86" y="102" text-anchor="middle" font-size="8" fill="#166534">Economies</text>
    <text x="238" y="102" text-anchor="middle" font-size="8" fill="#be123c">Diseconomies</text>
    <text x="278" y="54" font-size="8.5" font-weight="700" fill="#d97706">LAC</text>
  </g>
</svg>
</div>

${VS(
  'Economies of Scale (LAC Falling)',
  ['$LAC(Q)$ decreases as $Q$ rises; $LMC < LAC$.', 'Driven by IRS, specialization, indivisibilities, bulk discounts.', 'Tangent SAC is tangent on its <b>falling</b> branch (excess capacity relative to SAC minimum).'],
  'Diseconomies of Scale (LAC Rising)',
  ['$LAC(Q)$ increases as $Q$ rises; $LMC > LAC$.', 'Driven by managerial coordination limits, bureaucracy, DRS.', 'Tangent SAC is tangent on its <b>rising</b> branch; $STC(Q) \\ge LTC(Q)$ everywhere, with equality at the tangency output.']
)}

${trap('<b>Linear AVC Shortcut (JAM EN 2025 Q25):</b> If $AVC = kQ$ (an upward-sloping straight line through the origin), then $TVC = kQ^2 \\implies MC = 2kQ$ — an upward-sloping straight line through the origin with <b>twice the slope</b> of $AVC$! And for a competitive firm, <b>SR shut-down</b> is $P < \\min AVC$ (at $P = \\min AVC$, loss equals TFC).')}

<div style="margin:10px 0;">
<svg id="pc-rts-strip" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0369a1">Duality Cheat Strip — Returns to Scale vs Long-Run Cost Curve Shape</text>
  <rect x="24" y="34" width="198" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="123" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">IRS (k &gt; 1)</text><text x="123" y="68" text-anchor="middle" font-size="8.2" fill="#14532d">LAC falling · LMC &lt; LAC</text>
  <rect x="241" y="34" width="198" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="340" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">CRS (k = 1)</text><text x="340" y="68" text-anchor="middle" font-size="8.2" fill="#0c4a6e">LAC flat · LMC = LAC = const</text>
  <rect x="458" y="34" width="198" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48"/><text x="557" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">DRS (k &lt; 1)</text><text x="557" y="68" text-anchor="middle" font-size="8.2" fill="#881337">LAC rising · LMC &gt; LAC</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Long-Run Cost Minimization for CRS Cobb–Douglas (JAM EN 2024 Q41)',
  'A firm has $Q = 2\\sqrt{LK}$ with $w = 4$, $r = 16$, zero fixed cost. Find the long-run total cost of producing $Q = 10$ units.',
  'Tangency: $\\mathrm{MRTS}_{LK} = \\frac{MP_L}{MP_K} = \\frac{K}{L} = \\frac{w}{r} = \\frac{4}{16} = \\frac{1}{4} \\implies L = 4K$.<br/>Substitute into production function: $Q = 2\\sqrt{(4K)K} = 4K \\implies K^* = Q/4$, $L^* = Q$.<br/>Cost: $C(Q) = 4(Q) + 16(Q/4) = 8Q$. At $Q = 10$: $C(10) =$ <b>₹80</b>.')}

${ex('2. Marginal Cost of Symmetric Cobb–Douglas (JAM EN 2023 Q48)',
  'A firm has $y = K^{0.5}L^{0.5}$ with $w = 4$ and $r = 4$. Find its long-run marginal cost.',
  'For $y = K^{0.5}L^{0.5}$, $C(w, r, y) = 2\\sqrt{wr}\\,y = 2\\sqrt{4 \\times 4}\\,y = 8y$.<br/>Since CRS implies constant MC: $MC = \\frac{dC}{dy} =$ <b>8</b>.')}

${ex('3. Quadratic Cost Interpolation (JAM EN 2024 Q48)',
  'A firm has $TC(Q) = aQ^2 + bQ + c$ with $TC(1) = 4$, $TC(2) = 13$, $TC(3) = 32$. Find $TC(4)$.',
  'First differences: $13 - 4 = 9$, $32 - 13 = 19$. Second difference $= 19 - 9 = 10 = 2a \\implies a = 5$.<br/>Solve $5 + b + c = 4$ and $20 + 2b + c = 13 \\implies b = -6$, $c = 5$.<br/>So $TC(4) = 5(16) - 6(4) + 5 = 80 - 24 + 5 =$ <b>61</b>.')}

${ex('4. Single-Input Cost Function &amp; Convexity (JAM EN 2026 Q28)',
  'Given $Q = L^{0.25}$ with wage $w > 0$ and fixed cost $C_1$ when $Q = 0$. Find $TC(Q)$, $MC(Q)$, and check returns to scale.',
  'Invert production function: $L = Q^4 \\implies TC(Q) = C_1 + wQ^4$.<br/>$MC(Q) = 4wQ^3 > 0$, $MC\'(Q) = 12wQ^2 > 0$ (strictly increasing &amp; convex MC), reflecting <b>diminishing returns</b> ($k = 0.25 < 1$).')}

${ex('5. Euler Theorem for Homogeneous Production Function (JAM EN 2024 Q26)',
  'For $Q(K, L) = (2\\sqrt{K} + 3\\sqrt{L})^2$, find the sum of output elasticities $\\eta_K + \\eta_L$.',
  'Test homogeneity: $Q(tK, tL) = (2\\sqrt{tK} + 3\\sqrt{tL})^2 = (\\sqrt{t})^2 (2\\sqrt{K} + 3\\sqrt{L})^2 = t^1 Q(K, L)$.<br/>Degree of homogeneity $k = 1 \\implies$ by Euler\'s theorem, $\\eta_K + \\eta_L =$ <b>1</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'In the short run with fixed $K$, for $Q = A K^{0.5} L^{0.5}$, $L = \\frac{Q^2}{A^2 K}$, so $TVC = \\frac{w}{A^2 K}Q^2$ (quadratic!) and $MC = 2\\cdot AVC$.',
  'MC intersects both AVC and ATC at their respective minimum points; $AP_L$ peaks where $MP_L = AP_L$.',
  'A valid cost function $C(w, r, Q)$ is ALWAYS <b>HD1 and concave in $(w, r)$</b>, and independent of output price $P$.',
  'By Shephard\'s Lemma, $L^c = \\partial C/\\partial w$ and $K^c = \\partial C/\\partial r$; by concavity, $\\partial L^c/\\partial w \\le 0$.',
  'Short-run shut-down: $P < \\min AVC$; competitive SR supply curve is $MC$ above $\\min AVC$. Long-run exit: $P < \\min LAC$.',
  'Sum of output elasticities $\\eta_K + \\eta_L = k$ (degree of homogeneity); for $Y = a\\ln L + (1-a)\\ln K$, $\\sigma = 1$.',
])}
{{CTA}}`
