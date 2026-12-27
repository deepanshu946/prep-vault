import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Paper-II revision for Index Numbers (Laspeyres, Paasche, Fisher, adequacy tests, base shifting, deflating) and Time Series Analysis (4 components, trend fitting, seasonal indices).',
  refs: ['Gupta & Kapoor — Fundamentals of Applied Statistics', 'SSC CGL Tier-II Paper-II PYQs 2017–2026'],
  scope: 'Index numbers, weighted & unweighted methods, TRT/FRT/CT tests, base shifting, splicing, deflating, time series components, secular trend, seasonal variation & moving averages',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '92 total (78 Index Numbers · 14 Time Series)'],
  ['Focus', 'Fisher’s Ideal Index, TRT/FRT/CT tests, Trend line slope conversion, Seasonal methods'],
  ['Traps', 'Laspeyres upward bias, Paasche downward bias, annual vs monthly trend slope (b/12 vs b/144)'],
])}

${MAP(
  'Index Numbers & Time Series — Concept Map',
  `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of Index Numbers and Time Series">
    <defs>
      <marker id="its-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="245" y="10" width="190" height="32" rx="6" fill="#0f172a"/>
    <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">Index Numbers &amp; Time Series</text>

    <line x1="295" y1="42" x2="170" y2="68" stroke="#475569" stroke-width="1.4" marker-end="url(#its-arr)"/>
    <line x1="385" y1="42" x2="510" y2="68" stroke="#475569" stroke-width="1.4" marker-end="url(#its-arr)"/>

    <rect x="35" y="70" width="270" height="28" rx="5" fill="#1d4ed8"/>
    <text x="170" y="88" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="600">Index Numbers (78 PYQs)</text>

    <rect x="375" y="70" width="270" height="28" rx="5" fill="#0f766e"/>
    <text x="510" y="88" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="600">Time Series Analysis (14 PYQs)</text>

    <line x1="95" y1="98" x2="70" y2="116" stroke="#64748b" stroke-width="1.1"/>
    <line x1="170" y1="98" x2="170" y2="116" stroke="#64748b" stroke-width="1.1"/>
    <line x1="245" y1="98" x2="270" y2="116" stroke="#64748b" stroke-width="1.1"/>

    <rect x="12" y="116" width="110" height="24" rx="4" fill="#dbeafe" stroke="#93c5fd"/>
    <text x="67" y="132" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">L, P, F, B, ME</text>

    <rect x="128" y="116" width="84" height="24" rx="4" fill="#dbeafe" stroke="#93c5fd"/>
    <text x="170" y="132" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">TRT, FRT, CT</text>

    <rect x="218" y="116" width="108" height="24" rx="4" fill="#dbeafe" stroke="#93c5fd"/>
    <text x="272" y="132" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">Shift · Splice · Deflate</text>

    <line x1="435" y1="98" x2="410" y2="116" stroke="#64748b" stroke-width="1.1"/>
    <line x1="510" y1="98" x2="510" y2="116" stroke="#64748b" stroke-width="1.1"/>
    <line x1="585" y1="98" x2="610" y2="116" stroke="#64748b" stroke-width="1.1"/>

    <rect x="354" y="116" width="112" height="24" rx="4" fill="#ccfbf1" stroke="#5eead4"/>
    <text x="410" y="132" text-anchor="middle" fill="#115e59" font-size="9.5" font-weight="600">T, S, C, I Models</text>

    <rect x="472" y="116" width="76" height="24" rx="4" fill="#ccfbf1" stroke="#5eead4"/>
    <text x="510" y="132" text-anchor="middle" fill="#115e59" font-size="9.5" font-weight="600">Trend Line</text>

    <rect x="554" y="116" width="114" height="24" rx="4" fill="#ccfbf1" stroke="#5eead4"/>
    <text x="611" y="132" text-anchor="middle" fill="#115e59" font-size="9.5" font-weight="600">Moving Avg &amp; Link Rel</text>
  </svg>`,
  'Complete syllabus structure weighted by SSC CGL Tier-II Paper-II PYQs.'
)}

<h3 data-sec="Index Numbers: Basics & Unweighted Methods">1. Index Numbers: Basics &amp; Unweighted Methods</h3>
${C('An <strong>index number</strong> is a specialized statistical average (called the <em>barometer of economic activity</em>) that measures the relative change in the level of a variable (price, quantity, or value) over time or space. Here $p_0, q_0$ denote base-year price and quantity, while $p_1, q_1$ denote current-year price and quantity.')}

${bento(
  span(6, F('Simple Aggregative Price Index', '$P_{01} = \\frac{\\sum p_1}{\\sum p_0} \\times 100$', 'Unweighted; unit-dependent')),
  span(6, F('Simple Average of Price Relatives', '$P_{01} = \\frac{1}{n}\\sum \\left(\\frac{p_1}{p_0} \\times 100\\right)$', 'Arithmetic mean; unit-free'))
)}
${bento(
  span(6, F('GM of Price Relatives', '$P_{01} = \\operatorname{Antilog}\\!\\left[\\frac{1}{n}\\sum \\log\\!\\left(\\frac{p_1}{p_0}\\times 100\\right)\\right]$', 'Satisfies TRT &amp; unit-free')),
  span(6, F('Value Index Number', '$V_{01} = \\frac{\\sum p_1 q_1}{\\sum p_0 q_0} \\times 100$', 'Ratio of total current to base value'))
)}

${key('Simple Aggregative Index fails the <strong>Unit Test</strong> because changing a commodity from kg to grams multiplies its price contribution by 1000. Simple Average of Price Relatives is <strong>free from units</strong>.')}

<h3 data-sec="Weighted Aggregative Index Numbers">2. Weighted Aggregative Index Numbers</h3>
${C('Weighted indices assign economic importance (weights) using base-year quantities ($q_0$), current-year quantities ($q_1$), or both. Every major SSC numerical and theory question revolves around these five formulas.')}

${bento(
  span(6, F('Laspeyres (Base-year weight)', '$L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100$', 'Upward bias (overstates inflation)')),
  span(6, F('Paasche (Current-year weight)', '$P = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1} \\times 100$', 'Downward bias (understates inflation)'))
)}
${bento(
  span(4, F('Fisher’s Ideal Index', '$F = \\sqrt{L \\times P}$', 'Geometric mean of L &amp; P')),
  span(4, F('Bowley / Dorbish Index', '$B = \\frac{L + P}{2}$', 'Arithmetic mean of L &amp; P')),
  span(4, F('Marshall-Edgeworth', '$ME = \\frac{\\sum p_1(q_0+q_1)}{\\sum p_0(q_0+q_1)} \\times 100$', 'Sum of base &amp; current qty'))
)}

${T(
  ['Index Formula', 'Weight Used', 'Bias Tendency', 'SSC Key Property'],
  [
    ['Laspeyres ($L$)', '$q_0$', 'Upward ($L > F$)', 'Easy to compute; same $q_0$ reused every year'],
    ['Paasche ($P$)', '$q_1$', 'Downward ($P < F$)', 'Requires fresh current-year quantities $q_1$'],
    ['Fisher ($F$)', 'GM of $L, P$', 'Unbiased (ideal)', 'Lies strictly between $L$ and $P$ ($P < F < L$)'],
    ['Dorbish-Bowley ($B$)', 'AM of $L, P$', 'Slight bias', 'Always satisfies $B \\ge F$ (since AM $\\ge$ GM)'],
    ['Marshall-Edgeworth', '$q_0 + q_1$', 'Very small bias', 'Satisfies TRT; fails FRT'],
    ['Kelly’s Fixed-Weight', '$q$ (fixed)', 'Depends on $q$', '$\\frac{\\sum p_1 q}{\\sum p_0 q} \\times 100$; satisfies TRT'],
  ]
)}

${trap('Always check the inequality order: when prices and quantities move in opposite directions (normal demand), <strong>$P < F < L$</strong> and <strong>$F \\le B$</strong>. Also note Fisher’s is the <em>Geometric Mean</em>, while Dorbish-Bowley is the <em>Arithmetic Mean</em> of Laspeyres and Paasche.')}

<h3 data-sec="Consistency / Adequacy Tests">3. Consistency / Adequacy Tests</h3>
${C('Economists evaluate index formulas using four mathematical tests (Irving Fisher). Knowing which index passes which test is one of the highest-frequency SSC Paper-II question types.')}

${bento(
  span(4, F('Time Reversal Test (TRT)', '$P_{01} \\times P_{10} = 1$', 'Ignore factor of 100')),
  span(4, F('Factor Reversal Test (FRT)', '$P_{01} \\times Q_{01} = \\frac{\\sum p_1 q_1}{\\sum p_0 q_0}$', 'Equals Value Index $V_{01}$')),
  span(4, F('Circular Test (CT)', '$P_{01} \\times P_{12} \\times P_{20} = 1$', 'Extension of TRT to 3+ periods'))
)}

${MAP(
  'Adequacy Test Matrix — Which Index Passes?',
  `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Adequacy Test Matrix">
    <rect x="10" y="10" width="660" height="28" rx="4" fill="#1e293b"/>
    <text x="115" y="28" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">Index Formula</text>
    <text x="270" y="28" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">Unit Test</text>
    <text x="385" y="28" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">TRT</text>
    <text x="495" y="28" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">FRT</text>
    <text x="605" y="28" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">Circular (CT)</text>

    <rect x="10" y="40" width="660" height="20" fill="#f8fafc"/>
    <text x="24" y="54" fill="#0f172a" font-size="10" font-weight="600">Laspeyres / Paasche</text>
    <text x="270" y="54" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
    <text x="385" y="54" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">FAIL</text>
    <text x="495" y="54" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">FAIL</text>
    <text x="605" y="54" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">FAIL</text>

    <rect x="10" y="61" width="660" height="20" fill="#eff6ff"/>
    <text x="24" y="75" fill="#1e3a8a" font-size="10" font-weight="700">Fisher Ideal Index</text>
    <text x="270" y="75" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
    <text x="385" y="75" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
    <text x="495" y="75" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
    <text x="605" y="75" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">FAIL</text>

    <rect x="10" y="82" width="660" height="20" fill="#f8fafc"/>
    <text x="24" y="96" fill="#0f172a" font-size="10" font-weight="600">Marshall-Edgeworth</text>
    <text x="270" y="96" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
    <text x="385" y="96" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
    <text x="495" y="96" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">FAIL</text>
    <text x="605" y="96" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">FAIL</text>

    <rect x="10" y="103" width="660" height="20" fill="#f0fdf4"/>
    <text x="24" y="117" fill="#166534" font-size="10" font-weight="700">Simple Aggregative</text>
    <text x="270" y="117" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">FAIL</text>
    <text x="385" y="117" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
    <text x="495" y="117" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">FAIL</text>
    <text x="605" y="117" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>

    <rect x="10" y="124" width="660" height="20" fill="#f8fafc"/>
    <text x="24" y="138" fill="#0f172a" font-size="10" font-weight="600">Kelly Fixed-Weight</text>
    <text x="270" y="138" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
    <text x="385" y="138" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
    <text x="495" y="138" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">FAIL</text>
    <text x="605" y="138" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">PASS</text>
  </svg>`,
  'Fisher’s Ideal Index passes Unit, TRT, and FRT — but fails the Circular Test.'
)}

${key('The <strong>only</strong> weighted index that satisfies both <strong>TRT and FRT</strong> is Fisher’s Ideal Index. Weighted GM of price relatives with fixed weights and Simple Aggregative satisfy the Circular Test.')}

<h3 data-sec="Base Shifting, Splicing, Deflating & CPI">4. Base Shifting, Splicing, Deflating &amp; CPI</h3>
${C('These three operational tools adjust published index series for changing base years, combining overlapping series, or converting nominal wages into real purchasing power.')}

${bento(
  span(4, F('Base Shifting', '$I_{\\text{new}} = \\frac{I_{\\text{old}}}{I_{\\text{new base}}} \\times 100$', 'Re-center base year to 100')),
  span(4, F('Deflating (Real Income)', '$\\text{Real} = \\frac{\\text{Nominal Income}}{\\text{Price Index}} \\times 100$', 'Removes inflation effect')),
  span(4, F('Purchasing Power', '$PP = \\frac{100}{\\text{Price Index}}$', 'Value of 1 rupee'))
)}
${bento(
  span(6, F('Forward Splicing', '$I_{\\text{spliced}} = \\frac{I_{\\text{old}}(t_0) \\times I_{\\text{new}}(t)}{100}$', 'Link new series to old base')),
  span(6, F('Consumer Price Index (CPI)', '$\\text{CPI} = \\frac{\\sum W_i I_i}{\\sum W_i}$', 'Cost of Living / Family Budget'))
)}

<h3 data-sec="Time Series: Components & Decomposition">5. Time Series: Components &amp; Decomposition</h3>
${C('A <strong>time series</strong> is a set of observations recorded at successive intervals of time ($Y_t$). Its movement is decomposed into four distinct components: <strong>Secular Trend ($T$)</strong>, <strong>Seasonal Variation ($S$)</strong>, <strong>Cyclical Variation ($C$)</strong>, and <strong>Irregular / Random Variation ($I$)</strong>.')}

${bento(
  span(6, F('Additive Model', '$Y = T + S + C + I$', 'Independent components (same unit)')),
  span(6, F('Multiplicative Model', '$Y = T \\times S \\times C \\times I$', 'Proportional effects ($S, C, I$ as %/ratios)'))
)}

${MAP(
  'Time Series Decomposition — 4 Components',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four components of a time series">
    <rect x="14" y="14" width="152" height="126" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="90" y="34" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Secular Trend (T)</text>
    <line x1="30" y1="100" x2="150" y2="54" stroke="#2563eb" stroke-width="2.5"/>
    <text x="90" y="122" text-anchor="middle" fill="#334155" font-size="9">Long-term smooth</text>
    <text x="90" y="133" text-anchor="middle" fill="#334155" font-size="9">upward / downward</text>

    <rect x="180" y="14" width="152" height="126" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="256" y="34" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700">Seasonal (S)</text>
    <polyline points="196,88 214,56 232,88 250,56 268,88 286,56 304,88" fill="none" stroke="#059669" stroke-width="2.2"/>
    <text x="256" y="122" text-anchor="middle" fill="#334155" font-size="9">Periodic &amp; regular</text>
    <text x="256" y="133" text-anchor="middle" fill="#334155" font-size="9">Period up to 1 year</text>

    <rect x="346" y="14" width="152" height="126" rx="6" fill="#fff7ed" stroke="#fdba74"/>
    <text x="422" y="34" text-anchor="middle" fill="#9a3412" font-size="10.5" font-weight="700">Cyclical (C)</text>
    <path d="M 362 82 Q 392 46 422 82 T 482 82" fill="none" stroke="#ea580c" stroke-width="2.2"/>
    <text x="422" y="122" text-anchor="middle" fill="#334155" font-size="9">Business cycles</text>
    <text x="422" y="133" text-anchor="middle" fill="#334155" font-size="9">Period more than 1 year</text>

    <rect x="512" y="14" width="154" height="126" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="589" y="34" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">Irregular (I)</text>
    <polyline points="526,84 542,60 554,96 568,72 584,54 598,94 614,76 630,64 648,88" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="589" y="122" text-anchor="middle" fill="#334155" font-size="9">Random / erratic</text>
    <text x="589" y="133" text-anchor="middle" fill="#334155" font-size="9">Strikes, floods, wars</text>
  </svg>`,
  'Multiplicative model assumes Y = T × S × C × I and is the default in official economic indices.'
)}

<h3 data-sec="Trend Fitting & Seasonal Index Methods">6. Trend Fitting &amp; Seasonal Index Methods</h3>
${C('To isolate the <strong>Secular Trend ($T$)</strong>, we use Freehand curve, Semi-average, Moving average, or the <strong>Method of Least Squares</strong>. For the straight-line trend $Y = a + bt$ with coded origin $\\sum t = 0$ (sum of time deviations is zero):')}

${bento(
  span(4, F('Intercept ($a$)', '$a = \\frac{\\sum Y}{n}$', 'Mean of observed values')),
  span(4, F('Slope ($b$)', '$b = \\frac{\\sum tY}{\\sum t^2}$', 'Rate of change per unit time')),
  span(4, F('Annual to Monthly Trend', '$Y_m = \\frac{a}{12} + \\frac{b}{144}\\,t$', 'If $Y$ is annual total'))
)}

${MAP(
  'Linear Trend Line Fitting (Least Squares)',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linear trend line fitted to time series points">
    <line x1="65" y1="125" x2="625" y2="125" stroke="#475569" stroke-width="1.5"/>
    <line x1="65" y1="20" x2="65" y2="125" stroke="#475569" stroke-width="1.5"/>
    <text x="345" y="146" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Time (t) — coded origin at center (sum t = 0)</text>
    <text x="28" y="75" text-anchor="middle" fill="#334155" font-size="10" font-weight="600" transform="rotate(-90 28 75)">Value (Y)</text>

    <polyline points="110,104 190,82 270,92 350,66 430,72 510,48 590,42" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
    <circle cx="110" cy="104" r="4" fill="#0f766e"/>
    <circle cx="190" cy="82" r="4" fill="#0f766e"/>
    <circle cx="270" cy="92" r="4" fill="#0f766e"/>
    <circle cx="350" cy="66" r="4" fill="#0f766e"/>
    <circle cx="430" cy="72" r="4" fill="#0f766e"/>
    <circle cx="510" cy="48" r="4" fill="#0f766e"/>
    <circle cx="590" cy="42" r="4" fill="#0f766e"/>

    <line x1="90" y1="108" x2="605" y2="36" stroke="#1d4ed8" stroke-width="2.6"/>
    <text x="488" y="34" fill="#1d4ed8" font-size="10.5" font-weight="700">Trend Line: Y = a + bt</text>

    <line x1="350" y1="66" x2="350" y2="125" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
    <text x="350" y="136" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">t = 0</text>
    <text x="315" y="61" fill="#dc2626" font-size="9" font-weight="700">a = mean(Y)</text>
  </svg>`,
  'Minimizing sum of squared vertical residuals yields a straight line passing through (mean t, mean Y).'
)}

${T(
  ['Seasonal Index Method', 'Core Formula / Assumption', 'Key SSC Note'],
  [
    ['Simple Average Method', 'SI = (Monthly Avg / Grand Avg) × 100', 'Ignores trend completely'],
    ['Ratio-to-Trend Method', 'SI = Avg of (Y / T) × 100', 'Assumes seasonal variation is multiplicative'],
    ['Ratio-to-Moving-Average', 'SI = Avg of (Y / MA) × 100', 'Most widely used; eliminates T and C'],
    ['Link Relative Method', 'LR = (Current month / Previous month) × 100', 'Chain relatives adjusted for trend'],
  ]
)}

${trap('If $Y = a + bt$ represents <strong>annual totals</strong> with year as the unit of time, then the <strong>monthly increment</strong> is $b/144$ (not $b/12$), because both the total ($Y/12$) and the time step ($t/12$) are divided by 12. If $Y$ is <strong>monthly average</strong>, then the monthly increment is $b/12$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Fisher’s Ideal Index from Laspeyres &amp; Paasche',
  'If Laspeyres price index is $L = 121$ and Paasche price index is $P = 100$, find Fisher’s Ideal Index ($F$) and Dorbish-Bowley Index ($B$).',
  '$F = \\sqrt{L \\times P} = \\sqrt{121 \\times 100} = 11 \\times 10 = \\mathbf{110}$.<br>$B = \\frac{L + P}{2} = \\frac{121 + 100}{2} = \\mathbf{110.5}$. Notice $P(100) < F(110) < B(110.5) < L(121)$.'
)}
${ex(
  '2. First-order and Second-order Differences (SSC CGL 2025 PYQ)',
  'For the time series $150, 140, 160, 170, 180$ at periods $1, 2, 3, 4, 5$, compute the first-order and second-order differences for period 3.',
  'First-order differences: $\\Delta y_2 = 140-150 = -10$, $\\Delta y_3 = 160-140 = \\mathbf{20}$.<br>Second-order difference at period 3: $\\Delta^2 y_3 = \\Delta y_3 - \\Delta y_2 = 20 - (-10) = \\mathbf{30}$.'
)}
${ex(
  '3. Annual to Monthly Trend Slope Conversion (SSC CGL 2025 PYQ)',
  'A straight-line trend fitted to annual sales totals is $Y = 240 + 28.8t$ (year as unit of time). Find the monthly trend equation.',
  'Since $Y$ is an annual total: $a_m = 240/12 = 20$, and monthly increment $b_m = 28.8/144 = \\mathbf{0.2}$.<br>Monthly trend equation: $Y_m = 20 + 0.2t$.'
)}
${ex(
  '4. Deflating Nominal Wages (Real Wage Index)',
  'A worker’s monthly salary rose from Rs. 20,000 in 2020 (CPI = 100) to Rs. 30,000 in 2025 (CPI = 160). Find the real wage in 2025.',
  '$\\text{Real Wage} = \\frac{\\text{Nominal Wage}}{\\text{CPI}} \\times 100 = \\frac{30000}{160} \\times 100 = \\mathbf{Rs.\\;18,750}$.<br>Although nominal salary increased, real purchasing power fell.'
)}
${ex(
  '5. Base Shifting Quick Calculation',
  'Index numbers for 2021, 2022, 2023 with base 2020 = 100 are 100, 125, 150. Shift the base year to 2022.',
  'New index for 2023 = $\\frac{150}{125} \\times 100 = \\mathbf{120}$. New index for 2021 = $\\frac{100}{125} \\times 100 = \\mathbf{80}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-day quick check', [
  'Fisher Ideal Index = $\\sqrt{L \\times P}$; passes <strong>Unit, TRT, and FRT</strong>, fails <strong>Circular Test (CT)</strong>.',
  'Order when prices &amp; quantities move inversely: $P < F < L$ and $F \\le B$.',
  'Simple Aggregative Index fails the <strong>Unit Test</strong>; Simple Average of Price Relatives passes it.',
  'Link Relative = $(\\text{Current month} / \\text{Previous month}) \\times 100$.',
  'Ratio-to-Moving-Average assumes <strong>multiplicative</strong> model $Y = T \\times S \\times C \\times I$.',
  'Annual total trend $Y = a + bt$ $\\Rightarrow$ monthly increment = $b/144$ (if $Y$ is monthly avg, $b/12$).',
  'Deflated (Real) Income = $(\\text{Nominal Income} / \\text{Price Index}) \\times 100$.',
])}
{{CTA}}`
