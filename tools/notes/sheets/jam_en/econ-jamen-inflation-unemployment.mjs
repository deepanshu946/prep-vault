import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Inflation & Unemployment: CPI vs WPI vs GDP Deflator, demand-pull & cost-push inflation, Fisher effect & costs of unanticipated inflation, types of unemployment (frictional, structural, cyclical, natural rate/NAIRU), Okun law, Original & Expectations-Augmented Phillips Curve (EAPC), adaptive vs rational expectations, and sacrifice ratio.',
  refs: ['N. Gregory Mankiw — Macroeconomics', 'Olivier Blanchard — Macroeconomics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Price indices (CPI, WPI, GDP deflator, Laspeyres vs Paasche), inflation types & distributional effects of unanticipated inflation, Fisher equation, unemployment types (frictional, structural, cyclical, seasonal, disguised), natural rate of unemployment (NAIRU), Okun law, Original Phillips Curve vs Expectations-Augmented Phillips Curve (SRPC vs vertical LRPC), adaptive vs rational expectations, sacrifice ratio',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '11 (8 MCQ · 1 MSQ · 2 NAT)'],
  ['Weightage', 'Consistent Macroeconomics unit (~4–5% of JAM EN)'],
  ['Top Subtopics', 'Inflation, Price Indices & Phillips Curve (8) · Unemployment & Okun Law (3)'],
  ['Frequent Traps', 'Frictional vs Structural definitions swapped · CPI includes imports, Deflator excludes · Adaptive θ=0 vs θ=1'],
])}

${MAP('Big-Picture Concept Map — Inflation, Unemployment & Phillips Curve', `<svg id="iu-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="iu-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="150" height="108" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="83" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Inflation &amp; Indices</text>
  <text x="83" y="60" text-anchor="middle" font-size="8.8" fill="#881337">CPI (Laspeyres, retail)</text>
  <text x="83" y="76" text-anchor="middle" font-size="8.8" fill="#881337">GDP Deflator (Paasche)</text>
  <text x="83" y="92" text-anchor="middle" font-size="8.8" fill="#881337">Fisher: i = r + πᵉ</text>
  <text x="83" y="108" text-anchor="middle" font-size="8.6" fill="#be123c">Debtors gain if π &gt; πᵉ</text>

  <line x1="158" y1="74" x2="184" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#iu-arr)"/>

  <rect x="188" y="20" width="166" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="271" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Phillips Curve (EAPC)</text>
  <text x="271" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">π = πᵉ − β(u − uₙ) + v</text>
  <text x="271" y="77" text-anchor="middle" font-size="8.8" fill="#0c4a6e">SRPC: downward sloping</text>
  <text x="271" y="93" text-anchor="middle" font-size="8.8" fill="#0c4a6e">LRPC: vertical at uₙ</text>
  <text x="271" y="109" text-anchor="middle" font-size="8.6" fill="#0369a1">No LR trade-off!</text>

  <line x1="354" y1="74" x2="380" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#iu-arr)"/>

  <rect x="384" y="20" width="142" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="455" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Expectations</text>
  <text x="455" y="60" text-anchor="middle" font-size="8.8" fill="#78350f">Adaptive: πᵉ = π(t−1)</text>
  <text x="455" y="76" text-anchor="middle" font-size="8.8" fill="#78350f">Anchored: πᵉ = π̄</text>
  <text x="455" y="92" text-anchor="middle" font-size="8.8" fill="#78350f">Rational (Lucas/Sargent)</text>
  <text x="455" y="108" text-anchor="middle" font-size="8.6" fill="#92400e">Sacrifice Ratio</text>

  <line x1="526" y1="74" x2="546" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#iu-arr)"/>

  <rect x="550" y="20" width="122" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="611" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Unemployment</text>
  <text x="611" y="60" text-anchor="middle" font-size="8.8" fill="#14532d">Frictional (search)</text>
  <text x="611" y="76" text-anchor="middle" font-size="8.8" fill="#14532d">Structural (mismatch)</text>
  <text x="611" y="92" text-anchor="middle" font-size="8.8" fill="#14532d">Cyclical (u − uₙ)</text>
  <text x="611" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#15803d">Okun: ΔY/Y ≈ −2Δu</text>
</svg>`, 'Core relationships connecting inflation measurement, expectations-augmented Phillips curve, unemployment types, and Okun law.')}

<h3 data-sec="1. Inflation Measurement, Causes & Effects">1. Price Indices &amp; Costs of Inflation</h3>
${MATRIX(['Index', 'Formula Type', 'Basket &amp; Scope', 'Bias / Key JAM EN Fact'], [
  ['<b>CPI</b> (Consumer Price Index)', 'Laspeyres: $\\frac{\\sum P_t Q_0}{\\sum P_0 Q_0} \\times 100$', 'Goods &amp; services <b>bought by consumers</b> (includes imports, excludes capital goods)', '<b>Overstates</b> true cost-of-living rise (substitution bias, new goods, quality).'],
  ['<b>GDP Deflator</b>', 'Paasche: $\\frac{\\sum P_t Q_t}{\\sum P_0 Q_t} \\times 100$', 'All final goods &amp; services <b>produced domestically</b> (excludes imports, includes capital/govt)', '<b>Understates</b> cost-of-living rise (uses current-year weights $Q_t$).'],
  ['<b>WPI</b> (India Wholesale)', 'Laspeyres (goods only)', 'Wholesale prices of primary articles, fuel &amp; manufactured goods (<b>excludes services</b>)', 'RBI uses <b>CPI-Combined</b> (4% ± 2%) as official inflation target since 2016.'],
])}

${bento(
  span(6, F('Fisher Equation', '$i = r + \\pi^e \\implies r_{\\text{realized}} = i - \\pi$', 'Unanticipated inflation ($\\pi > \\pi^e$) lowers realized $r$!')),
  span(6, F('Unanticipated Inflation Winners/Losers', '<b>Debtors (borrowers) GAIN</b>; <b>Creditors (lenders) &amp; fixed-income earners LOSE</b>', 'Anticipated inflation costs: shoe-leather, menu, tax distortion'))
)}

<h3 data-sec="2. Unemployment Types & Okun's Law">2. Unemployment Types &amp; Okun's Law</h3>
${T(['Type', 'Exact Definition (Watch JAM EN Swaps!)', 'Included in Natural Rate $u_n$?'], [
  ['<b>Frictional</b>', 'Short-term search unemployment between two jobs (worker quits first job to find a better second job; new graduates entering).', '<b>YES</b> ($u_n = u_{\\text{frict}} + u_{\\text{struct}}$)'],
  ['<b>Structural</b>', 'Long-term <b>mismatch between workers\' skills/location and available vacancies</b>, or wage rigidity (minimum wages, unions, efficiency wages).', '<b>YES</b>'],
  ['<b>Cyclical</b>', 'Deviation of actual unemployment from natural rate ($u - u_n$) caused by aggregate demand recessions.', '<b>NO</b> ($u = u_n$ at full employment)'],
  ['<b>Disguised</b>', 'Marginal product of extra workers is zero ($MP_L = 0$); common in Indian agriculture.', 'Hidden underemployment'],
])}

${bento(
  span(12, F("Okun's Law (Arthur Okun, 1962)", '$\\frac{Y^* - Y}{Y^*} = \\beta\\,(u - u_n) \\quad (\\text{standard } \\beta = 2) \\quad\\text{or}\\quad \\%\\Delta Y = 3\\% - 2\\,\\Delta u$', 'Every <b>1 percentage point</b> rise in unemployment above $u_n$ creates a <b>2% GDP gap</b> below full-employment output $Y^*$'))
)}

<h3 data-sec="3. Phillips Curve (SRPC vs LRPC) & Expectations">3. Expectations-Augmented Phillips Curve (EAPC)</h3>
${bento(
  span(12, F('Expectations-Augmented Phillips Curve (Friedman–Phelps)', '$\\pi_t = \\pi_t^e - \\beta\\,(u_t - u_n) + v_t \\quad (\\beta > 0)$', '$v_t$ = supply shock; $u_n$ = NAIRU (Non-Accelerating Inflation Rate of Unemployment)')),
  span(6, F('General Expectations Formula', '$\\pi_t^e = (1 - \\theta)\\bar\\pi + \\theta\\,\\pi_{t-1},\\quad \\theta \\in [0, 1]$', '$\\theta = 0$: anchored ($\\pi^e = \\bar\\pi$); $\\theta = 1$: accelerationist ($\\Delta\\pi = -\\beta(u - u_n)$)')),
  span(6, F('Sacrifice Ratio', '$\\text{Sacrifice Ratio} = \\frac{\\text{Cumulative }\\%\\text{ GDP loss}}{\\text{1\\% permanent reduction in } \\pi}$', 'Lower under credible disinflation / rational expectations'))
)}

<div style="margin:10px 0;">
<svg id="iu-pc" viewBox="0 0 680 152" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: SRPC vs Vertical LRPC -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">SRPC Shifts vs Vertical LRPC at NAIRU (uₙ)</text>
    <line x1="36" y1="110" x2="294" y2="110" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="110" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- Vertical LRPC -->
    <line x1="156" y1="26" x2="156" y2="110" stroke="#0f172a" stroke-width="2"/>
    <!-- SRPC1 (low pi^e) -->
    <path d="M88,46 Q142,84 264,100" fill="none" stroke="#0284c7" stroke-width="2"/>
    <!-- SRPC2 (high pi^e) -->
    <path d="M100,28 Q154,60 274,78" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
    <!-- Points A -> B -> C -->
    <circle cx="156" cy="83" r="3.4" fill="#0284c7"/>
    <circle cx="116" cy="64" r="3.4" fill="#d97706"/>
    <circle cx="156" cy="56" r="3.4" fill="#dc2626"/>
    <text x="164" y="88" font-size="8.5" font-weight="700" fill="#0284c7">A</text>
    <text x="106" y="62" font-size="8.5" font-weight="700" fill="#92400e">B</text>
    <text x="164" y="54" font-size="8.5" font-weight="700" fill="#dc2626">C</text>
    <text x="162" y="34" font-size="8.5" font-weight="700" fill="#0f172a">LRPC</text>
    <text x="266" y="102" font-size="8" font-weight="700" fill="#0284c7">SRPC₁</text>
    <text x="266" y="74" font-size="8" font-weight="700" fill="#dc2626">SRPC₂</text>
    <text x="156" y="122" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">uₙ</text>
    <text x="26" y="30" font-size="8.5" fill="#334155">π</text>
    <text x="296" y="114" font-size="8.5" fill="#334155">u</text>
  </g>
  <!-- Right: Adaptive vs Rational Expectations -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="316" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Expectations Regimes (θ in EAPC)</text>
    <text x="16" y="40" font-size="8.9" fill="#0f172a">• <b>θ = 0 (Anchored):</b> πᵉ = π̄; stable trade-off between</text>
    <text x="24" y="54" font-size="8.9" fill="#334155">inflation level π and u (original 1958 Phillips curve).</text>
    <text x="16" y="74" font-size="8.9" fill="#0f172a">• <b>θ = 1 (Adaptive):</b> πᵉ = π(t−1) ⇒ Δπ = −β(u − uₙ);</text>
    <text x="24" y="88" font-size="8.9" fill="#be123c">holding u &lt; uₙ causes ACCELERATING inflation!</text>
    <text x="16" y="108" font-size="8.9" fill="#0f172a">• <b>Rational Expectations:</b> No systematic forecast errors;</text>
    <text x="24" y="122" font-size="8.9" fill="#166534">anticipated policy moves A → C directly (costless!).</text>
  </g>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="iu-okun" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Unexpected AD Fall on a Fixed-Expectations SRPC (JAM EN 2024 Q27)</text>
  <text x="340" y="46" text-anchor="middle" font-size="9.2" fill="#0f172a">AD shifts LEFT  ⇒  Output Y ↓,  Unemployment u ↑  (move DOWN-RIGHT along SRPC)</text>
  <text x="340" y="66" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">⇒  Aggregate Price Level / Inflation FALLS and Unemployment Rate RISES!</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="iu-okun-strip" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#9f1239">Macro Triad Cheat Strip — Phillips Curve, Okun's Law &amp; Sacrifice Ratio</text>
  <rect x="24" y="34" width="198" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48"/><text x="123" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">Phillips Curve</text><text x="123" y="68" text-anchor="middle" font-size="8.2" fill="#881337">π = πᵉ − β(u − uₙ) + v</text>
  <rect x="241" y="34" width="198" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="340" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">Okun's Law</text><text x="340" y="68" text-anchor="middle" font-size="8.2" fill="#0c4a6e">Δu = −β(gᵧ − ḡ) (output ↔ u)</text>
  <rect x="458" y="34" width="198" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="557" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">Sacrifice Ratio</text><text x="557" y="68" text-anchor="middle" font-size="8.2" fill="#78350f">% GDP lost per 1% cut in π</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Expectations-Augmented Phillips Curve Numerical (JAM EN 2026 Q48)',
  'Expected inflation $\\pi^e = 5\\%$, natural rate $u_n = 4\\%$, responsiveness $\\beta = 0.5$. If actual unemployment $u = 5\\%$, find actual inflation $\\pi$.',
  '$\\pi = \\pi^e - \\beta(u - u_n) = 5\\% - 0.5(5\\% - 4\\%) = 5\\% - 0.5\\% =$ <b>4.5%</b>.')}

${ex('2. Okun\'s Law Output Gap Calculation (JAM EN 2021 Q42)',
  'Full-employment output $Y^* = ₹1\\text{ trillion}$ ($1000\\text{ billion}$), natural unemployment $u_n = 6\\%$, actual unemployment $u = 8\\%$. Using Okun\'s Law ($\\beta = 2$), find the absolute output gap in billion Rupees.',
  '$\\frac{Y^* - Y}{Y^*} = 2(u - u_n) = 2(8\\% - 6\\%) = 4\\% = 0.04$.<br/>Absolute gap $= 0.04 \\times 1000\\text{ billion} =$ <b>40 billion Rupees</b>.')}

${ex('3. Frictional vs Structural Unemployment Trap (JAM EN 2023 Q24)',
  'Evaluate S1: "Structural unemployment arises between two jobs when a worker quits to find a second job" and S2: "Frictional unemployment arises from mismatch of vacancies and skills."',
  '<b>BOTH S1 and S2 are FALSE!</b> The definitions are intentionally swapped: job-search transitions = <b>Frictional</b>; skill/geographic mismatch = <b>Structural</b>.')}

${ex('4. GDP Deflator Inflation Rate from Two-Good Basket (JAM EN 2023 Q22 style)',
  'Base year (2010): Apples $P=10, Q=50$; Bananas $P=5, Q=100$. Year 2011: Apples $P=12, Q=60$; Bananas $P=6, Q=120$. Find GDP deflator inflation rate.',
  'Nominal GDP (2011) $= 12(60) + 6(120) = 720 + 720 = 1440$.<br/>Real GDP (2011 at 2010 prices) $= 10(60) + 5(120) = 600 + 600 = 1200$.<br/>GDP Deflator (2011) $= \\frac{1440}{1200} \\times 100 = 120$ (Base $= 100$) $\\implies$ Inflation $= \\mathbf{20\\%}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>CPI vs GDP Deflator (JAM EN 2025 Q08):</b> CPI covers goods &amp; services <b>bought by consumers</b> (including imports); GDP Deflator covers goods &amp; services <b>produced domestically</b>.',
  '<b>Okun\'s Law:</b> Arthur Okun (1962) established the negative link between unemployment and output: $\\frac{Y^* - Y}{Y^*} = 2(u - u_n)$.',
  '<b>Unanticipated inflation</b> redistributes real wealth from <b>creditors to debtors</b> (realized real interest rate $r = i - \\pi$ falls).',
  'In EAPC $\\pi_t = \\pi_t^e - \\beta(u_t - u_n)$, the <b>long-run Phillips curve is vertical</b> at $u_n$ (NAIRU) — no permanent inflation–unemployment trade-off.',
  'Never confuse <b>Frictional</b> (between-jobs search) with <b>Structural</b> (skill/location mismatch).',
])}
{{CTA}}`
