import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Growth Models: Harrod–Domar (warranted vs natural growth, ICOR, knife-edge instability), Solow–Swan Neoclassical model (fundamental equation, steady state k*, y*, Golden Rule MPK = n+δ, technology & convergence, growth accounting), and Endogenous Growth models (AK model, Romer ideas/R&D, Lucas human capital).',
  refs: ['Charles I. Jones — Introduction to Economic Growth', 'N. Gregory Mankiw — Macroeconomics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Harrod-Domar model (g = s/v, ICOR, warranted vs natural vs actual growth, knife-edge), Solow-Swan model (per-worker k, y, fundamental law of motion, steady state, Golden Rule of capital accumulation, savings vs population shocks, technological progress & balanced growth path), growth accounting (Solow residual / TFP), convergence, AK endogenous growth model, Romer R&D model, Lucas human capital',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '15 (7 MCQ · 0 MSQ · 8 NAT)'],
  ['Weightage', 'High-NAT Macroeconomics powerhouse (~6–7% of JAM EN)'],
  ['Top Subtopics', 'Harrod–Domar, Solow & Growth Accounting (10) · AK & Romer Endogenous Growth (5)'],
  ['Frequent Traps', 'In Solow, s ↑ raises LEVEL y* not long-run growth g · In AK, s ↑ DOES raise g = sA−(n+δ) · Golden rule MPK = n+δ'],
])}

${MAP('Big-Picture Concept Map — Evolution of Economic Growth Models', `<svg id="gm-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="gm-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="148" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="82" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">1. Harrod–Domar</text>
  <text x="82" y="59" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">g = s / v (ICOR)</text>
  <text x="82" y="76" text-anchor="middle" font-size="8.6" fill="#78350f">Fixed K/Y (Leontief)</text>
  <text x="82" y="92" text-anchor="middle" font-size="8.6" fill="#78350f">Knife-edge: Gw = Gn</text>
  <text x="82" y="108" text-anchor="middle" font-size="8.6" fill="#be123c">No K–L substitution</text>

  <line x1="156" y1="74" x2="180" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#gm-arr)"/>

  <rect x="184" y="20" width="166" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="267" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">2. Solow–Swan Model</text>
  <text x="267" y="59" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">k̇ = s·f(k) − (n+δ)k</text>
  <text x="267" y="76" text-anchor="middle" font-size="8.6" fill="#0c4a6e">CRS + Diminishing MPK</text>
  <text x="267" y="92" text-anchor="middle" font-size="8.6" fill="#0c4a6e">Golden Rule: f′(k) = n+δ</text>
  <text x="267" y="108" text-anchor="middle" font-size="8.6" fill="#0369a1">LR g(y) = g(A) (Exog!)</text>

  <line x1="350" y1="74" x2="374" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#gm-arr)"/>

  <rect x="378" y="20" width="142" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="449" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">3. Growth Accounting</text>
  <text x="449" y="59" text-anchor="middle" font-size="8.8" font-weight="700" fill="#14532d">gY = gA + αgK + (1−α)gL</text>
  <text x="449" y="76" text-anchor="middle" font-size="8.6" fill="#14532d">Solow Residual = TFP</text>
  <text x="449" y="92" text-anchor="middle" font-size="8.6" fill="#14532d">Factor shares = α, 1−α</text>
  <text x="449" y="108" text-anchor="middle" font-size="8.6" fill="#15803d">Conditional Convergence</text>

  <line x1="520" y1="74" x2="542" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#gm-arr)"/>

  <rect x="546" y="20" width="126" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="609" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">4. Endogenous</text>
  <text x="609" y="59" text-anchor="middle" font-size="8.8" font-weight="700" fill="#4c1d95">AK: g = sA − (n+δ)</text>
  <text x="609" y="76" text-anchor="middle" font-size="8.6" fill="#4c1d95">No diminishing MPK</text>
  <text x="609" y="92" text-anchor="middle" font-size="8.6" fill="#4c1d95">Romer: Non-rival Ideas</text>
  <text x="609" y="108" text-anchor="middle" font-size="8.6" fill="#5b21b6">Policy affects LR g!</text>
</svg>`, 'Evolution from fixed-coefficient Harrod–Domar to neoclassical Solow convergence and endogenous AK / Romer growth.')}

<h3 data-sec="1. Harrod–Domar Growth Model">1. Harrod–Domar Model &amp; Knife-Edge Instability</h3>
${bento(
  span(6, F('Fundamental Harrod–Domar Equation', '$g = \\frac{\\Delta Y}{Y} = \\frac{s}{v} \\quad \\text{where } v = \\mathrm{ICOR} = \\frac{\\Delta K}{\\Delta Y}$', 'Fixed capital-output ratio $v$; higher $s$ or lower $v$ raises $g$')),
  span(6, F('Knife-Edge Equilibrium Condition', '$G_a = G_w = G_n \\quad\\text{where } G_w = \\frac{s}{v_r},\\; G_n = n + \\lambda$', 'Any $G_a \\neq G_w$ causes cumulative boom or depression!'))
)}

<h3 data-sec="2. Solow–Swan Neoclassical Growth Model">2. Solow–Swan Model &amp; Golden Rule</h3>
${C('With CRS production $Y = F(K, L)$, define per-worker capital $k = K/L$ and output $y = Y/L = f(k)$ satisfying $f\'(k) > 0$, $f\'\'(k) < 0$, and Inada conditions ($\\lim_{k\\to 0} f\'(k)=\\infty$, $\\lim_{k\\to\\infty} f\'(k)=0$).')}

${bento(
  span(12, F('Solow Fundamental Law of Motion', '$\\dot{k} = s\\,f(k) - (n + \\delta)\\,k \\quad\\text{(with tech growth } g\\text{: } \\dot{\\tilde k} = s\\,f(\\tilde k) - (n + g + \\delta)\\tilde k\\text{)}$', 'Steady state ($\\dot{k}=0$): $s\\,f(k^*) = (n + \\delta)k^*$')),
  span(6, F('Cobb–Douglas Steady State ($y = A k^\\alpha$)', '$k^* = \\left(\\frac{sA}{n + \\delta}\\right)^{\\frac{1}{1-\\alpha}} \\;;\\; y^* = A^{\\frac{1}{1-\\alpha}}\\left(\\frac{s}{n + \\delta}\\right)^{\\frac{\\alpha}{1-\\alpha}}$', 'Notice $\\alpha/(1-\\alpha)$ exponent on $s/(n+\\delta)$!')),
  span(6, F('Golden Rule of Capital Accumulation', '$\\max_{k^*} c^* = f(k^*) - (n + \\delta)k^* \\implies f\'(k_{\\text{gold}}) = n + \\delta$', 'With tech growth $g$: $MPK = n + g + \\delta$; for CD: $s_{\\text{gold}} = \\alpha$!'))
)}

<div style="margin:10px 0;">
<svg id="gm-solow" viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Solow Steady State & Savings Shock -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Solow Diagram: Steady State &amp; Savings Shock (s ↑)</text>
    <line x1="34" y1="112" x2="294" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="112" x2="34" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- Output f(k) -->
    <path d="M34,112 Q100,42 280,28" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <!-- s1 f(k) -->
    <path d="M34,112 Q115,66 280,54" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,2"/>
    <!-- s0 f(k) -->
    <path d="M34,112 Q120,82 280,74" fill="none" stroke="#0284c7" stroke-width="2"/>
    <!-- Break-even (n+δ)k -->
    <line x1="34" y1="112" x2="262" y2="34" stroke="#dc2626" stroke-width="1.8"/>
    <!-- Steady states -->
    <circle cx="142" cy="75" r="3.4" fill="#0284c7"/>
    <circle cx="192" cy="58" r="3.4" fill="#16a34a"/>
    <line x1="142" y1="75" x2="142" y2="112" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="2,2"/>
    <line x1="192" y1="58" x2="192" y2="112" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="2,2"/>
    <text x="278" y="26" font-size="8.2" font-weight="700" fill="#0f172a">f(k)</text>
    <text x="274" y="52" font-size="8.2" font-weight="700" fill="#16a34a">s₁f(k)</text>
    <text x="274" y="72" font-size="8.2" font-weight="700" fill="#0284c7">s₀f(k)</text>
    <text x="228" y="40" font-size="8.2" font-weight="700" fill="#dc2626">(n+δ)k</text>
    <text x="142" y="124" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0284c7">k₀*</text>
    <text x="192" y="124" text-anchor="middle" font-size="8.2" font-weight="700" fill="#16a34a">k₁*</text>
    <text x="296" y="116" font-size="8.5" fill="#334155">k</text>
  </g>
  <!-- Right: AK Model (Constant MPK) -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="316" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">AK Endogenous Growth: Perpetual Growth (sA &gt; n+δ)</text>
    <line x1="34" y1="112" x2="294" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="112" x2="34" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- sAk line (steeper) -->
    <line x1="34" y1="112" x2="262" y2="30" stroke="#7c3aed" stroke-width="2.2"/>
    <!-- (n+δ)k line (flatter) -->
    <line x1="34" y1="112" x2="278" y2="66" stroke="#dc2626" stroke-width="1.8"/>
    <text x="266" y="34" font-size="8.5" font-weight="700" fill="#7c3aed">sAk</text>
    <text x="264" y="64" font-size="8.5" font-weight="700" fill="#dc2626">(n+δ)k</text>
    <text x="166" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">k̇/k = sA − (n+δ) &gt; 0</text>
    <text x="166" y="98" text-anchor="middle" font-size="8.2" fill="#475569">No steady state; NO convergence!</text>
    <text x="296" y="116" font-size="8.5" fill="#334155">k</text>
  </g>
</svg>
</div>

<h3 data-sec="3. Growth Accounting & Endogenous Growth (AK & Romer)">3. Growth Accounting &amp; Endogenous Growth</h3>
${bento(
  span(12, F('Growth Accounting (Solow Residual)', '$g_Y = g_A + \\alpha\\,g_K + \\beta\\,g_H + (1 - \\alpha - \\beta)\\,g_L$', 'Under perfect competition, factor income shares equal output exponents ($\\alpha$ for $K$, $1-\\alpha$ for $L$)')),
  span(6, F('AK Model Growth Rate', '$g_y = g_k = sA - (n + \\delta)$', 'Higher $s$ permanently raises growth rate $g_y$!')),
  span(6, F('Romer (1990) Ideas / R&amp;D Model', '$Y = A L_Y \\;;\\; \\Delta A = \\bar\\delta L_A A \\implies g_A = \\bar\\delta L_A$', 'Ideas are <b>non-rival &amp; partially excludable</b> $\\implies$ IRS!'))
)}

${VS(
  'Solow Neoclassical Model',
  ['Exogenous technical change $g_A$; diminishing returns to $K$ ($\\alpha < 1$).', 'Higher savings $s$ raises <b>steady-state level $y^*$</b>, NOT long-run growth rate (temporary growth boost only).', 'Predicts <b>conditional convergence</b>: poorer countries with identical $(s, n, \\delta, A)$ grow faster.'],
  'Endogenous Growth (AK, Romer, Lucas)',
  ['Technical change endogenized via <b>R&amp;D / ideas (Romer)</b>, <b>human capital (Lucas)</b>, or learning-by-doing (Arrow).', 'Non-rivalry of ideas generates <b>increasing returns to scale</b> &amp; imperfect competition (patents/monopoly rents finance R&amp;D).', 'Savings, R&amp;D subsidies, and education policies <b>permanently raise long-run growth rate</b>; no automatic convergence.']
)}

<div style="margin:10px 0;">
<svg id="gm-bal" viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Balanced Growth Path (BGP) &amp; Kaldor Stylized Facts in Solow (with Labor-Augmenting Tech g)</text>
  <text x="26" y="45" font-size="9" fill="#0f172a">• Per-worker output (Y/L), capital (K/L), and real wage (w) all grow at rate <b>g</b> (tech progress rate).</text>
  <text x="26" y="63" font-size="9" fill="#0f172a">• Aggregate output (Y) and aggregate capital (K) grow at rate <b>n + g</b>.</text>
  <text x="26" y="80" font-size="9" fill="#0369a1">• Capital-output ratio (K/Y), real interest rate (r = MPK − δ), and factor shares (α, 1−α) remain <b>CONSTANT</b>!</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="gm-conv-strip" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0369a1">Quick Decision Strip — Effect of Higher Savings Rate (s ↑) Across Growth Models</text>
  <rect x="24" y="34" width="198" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="123" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">Harrod–Domar</text><text x="123" y="68" text-anchor="middle" font-size="8.2" fill="#78350f">Raises Gw = s/v (knife-edge!)</text>
  <rect x="241" y="34" width="198" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="340" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">Solow–Swan</text><text x="340" y="68" text-anchor="middle" font-size="8.2" fill="#0c4a6e">Raises LEVEL y* · LR g stays gA</text>
  <rect x="458" y="34" width="198" height="44" rx="6" fill="#ede9fe" stroke="#7c3aed"/><text x="557" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#5b21b6">AK Endogenous</text><text x="557" y="68" text-anchor="middle" font-size="8.2" fill="#4c1d95">Permanently raises LR g = sA−(n+δ)</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Solow Steady-State Capital–Labour Ratio (JAM EN 2026 Q59)',
  'Production function $Y = K^{0.5}L^{0.5}$, $s = 20\\%$, $\\delta = 7\\%$, $n = 3\\%$. Find steady-state $k^*$.',
  'Per-worker output $y = k^{0.5}$. Steady state: $s k^{0.5} = (n + \\delta)k \\implies k^{0.5} = \\frac{s}{n + \\delta} = \\frac{0.20}{0.03 + 0.07} = \\frac{0.20}{0.10} = 2$.<br/>Square both sides: $k^* = 2^2 =$ <b>4</b>.')}

${ex('2. AK Model Savings Rate Calculation (JAM EN 2026 Q47)',
  'In an AK model, per-capita output growth $g_y = 4\\%$, population growth $n = 2\\%$, depreciation $\\delta = 4\\%$, and $A = 0.5$. Find savings rate $s$ (in %).',
  'From $g_y = sA - (n + \\delta)$: $0.04 = s(0.5) - (0.02 + 0.04) \\implies 0.5s = 0.10 \\implies s = 0.20 =$ <b>20%</b>.')}

${ex('3. Discrete Harrod–Domar Difference Equation (JAM EN 2026 Q57)',
  'Closed economy with $S_t = aY_t$ and $I_t = g(Y_t - Y_{t-1})$. Given $Y_0 = 100$, $a = 0.5$, $g = 0.6$, find $Y_2$.',
  'Equilibrium $S_t = I_t \\implies a Y_t = g(Y_t - Y_{t-1}) \\implies (g - a)Y_t = g Y_{t-1} \\implies Y_t = \\frac{g}{g - a}Y_{t-1} = \\frac{0.6}{0.1}Y_{t-1} = 6Y_{t-1}$.<br/>Thus $Y_1 = 6(100) = 600$ and $Y_2 = 6(600) =$ <b>3600</b>.')}

${ex('4. Harrod–Domar ICOR Calculation (JAM EN 2025 Q44)',
  'GDP growth rate is $8\\%$ and savings rate is $40\\%$. Find the Incremental Capital–Output Ratio (ICOR).',
  '$g = \\frac{s}{v} \\implies \\mathrm{ICOR}\\; v = \\frac{s}{g} = \\frac{40\\%}{8\\%} =$ <b>5</b>.')}

${ex('5. Income Catch-Up Time Between India &amp; USA (JAM EN 2022 Q52)',
  'In 2019–20, per capita GDP of USA is USD 41,099 (growing at $1.8\\%$) and India is USD 1,570 (growing at $8.8\\%$). In how many years will India catch up?',
  'Solve $1570(1.088)^t = 41099(1.018)^t \\implies \\left(\\frac{1.088}{1.018}\\right)^t = \\frac{41099}{1570} = 26.178$.<br/>$t = \\frac{\\ln(26.178)}{\\ln(1.06876)} = \\frac{3.265}{0.0665} \\approx$ <b>49.1 years</b> (around <b>49 years</b>).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>Solow Golden Rule:</b> $MPK = n + \\delta$ (or $n + g + \\delta$ with tech). If $k^* > k_{\\text{gold}}$, the economy is <b>dynamically inefficient</b> (cutting $s$ raises consumption permanently!).',
  '<b>Solow vs AK:</b> In Solow, $\\uparrow s$ raises steady-state <b>level</b> $y^*$ only (long-run $g_y$ stays $0$ or $g_A$); in AK, $\\uparrow s$ permanently raises <b>growth rate</b> $g_y = sA - (n+\\delta)$.',
  'For $Y = A K^\\alpha L^{1-\\alpha}$ under perfect competition, labor\'s share of income is $(1 - \\alpha)$ and capital\'s share is $\\alpha$ (independent of $A$!).',
  'In growth accounting with human capital $Y = A K^\\alpha H^\\beta L^{1-\\alpha-\\beta}$: $g_Y = g_A + \\alpha g_K + \\beta g_H + (1-\\alpha-\\beta)g_L$.',
  'Romer\'s model endogenizes tech change through <b>non-rival ideas</b> produced by profit-seeking R&amp;D firms.',
])}
{{CTA}}`
