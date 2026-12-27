import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Paper-II Statistics revision for Moments, Skewness, and Kurtosis — raw-to-central conversions, Sheppard corrections, Pearson/Bowley/Kelly coefficients, and shape diagnostics.',
  refs: ['Gupta & Kapoor — Fundamentals of Mathematical Statistics', 'SSC CGL Tier-II Paper-II PYQs (2017–2026)'],
  scope: 'Moments (78 PYQs), Skewness (16 PYQs), Kurtosis (4 PYQs)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '98 total (78 Moments · 16 Skewness · 4 Kurtosis)'], ['Focus', 'μ′→μ conversions, Bowley/Pearson Sk, β₂ & γ₂'], ['Traps', 'Origin vs scale invariance, signs of μ₃, β₂ vs γ₂']])}
${MAP('Concept Map: Moments → Shape of a Distribution', `<svg id="ms-cmap" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ms-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="48" width="135" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="77" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Raw Moments (μ')</text>
  <text x="77" y="90" text-anchor="middle" font-size="9.5" fill="#334155">About origin A or 0</text>

  <line x1="145" y1="77" x2="180" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#ms-arr)"/>

  <rect x="182" y="48" width="145" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="254" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Central Moments (μ)</text>
  <text x="254" y="90" text-anchor="middle" font-size="9.5" fill="#334155">About mean x-bar</text>

  <line x1="327" y1="62" x2="368" y2="30" stroke="#475569" stroke-width="1.5" marker-end="url(#ms-arr)"/>
  <line x1="327" y1="77" x2="368" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#ms-arr)"/>
  <line x1="327" y1="92" x2="368" y2="124" stroke="#475569" stroke-width="1.5" marker-end="url(#ms-arr)"/>

  <rect x="370" y="8" width="140" height="40" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="440" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">μ1 = 0, μ2 = σ²</text>
  <text x="440" y="40" text-anchor="middle" font-size="9" fill="#52525b">Location &amp; Dispersion</text>

  <rect x="370" y="57" width="140" height="40" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.3"/>
  <text x="440" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c2d12">μ3 → Skewness</text>
  <text x="440" y="89" text-anchor="middle" font-size="9" fill="#52525b">Asymmetry (Tail direction)</text>

  <rect x="370" y="106" width="140" height="40" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="440" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">μ4 → Kurtosis</text>
  <text x="440" y="138" text-anchor="middle" font-size="9" fill="#52525b">Peakedness &amp; Tail weight</text>

  <line x1="510" y1="77" x2="542" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#ms-arr)"/>
  <line x1="510" y1="126" x2="542" y2="126" stroke="#475569" stroke-width="1.5" marker-end="url(#ms-arr)"/>

  <rect x="544" y="57" width="126" height="40" rx="7" fill="#f1f5f9" stroke="#64748b" stroke-width="1.3"/>
  <text x="607" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">β1, γ1</text>
  <text x="607" y="89" text-anchor="middle" font-size="9" fill="#334155">Pearson · Bowley · Kelly</text>

  <rect x="544" y="106" width="126" height="40" rx="7" fill="#f1f5f9" stroke="#64748b" stroke-width="1.3"/>
  <text x="607" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">β2, γ2 = β2 - 3</text>
  <text x="607" y="138" text-anchor="middle" font-size="9" fill="#334155">Lepto / Meso / Platy</text>
</svg>`, 'High-yield roadmap linking raw moments about any origin to central moments and dimensionless shape coefficients.')}

<h3 data-sec="Raw &amp; Central Moments">1. Raw &amp; Central Moments</h3>
${C('Moments are arithmetic means of powers of deviations. They completely describe the location, spread, symmetry, and tail heaviness of a frequency distribution. In SSC CGL Tier-II, <strong>moments account for 78 of 98 PYQs</strong>.')}
${bento(
  span(6, F('r-th Raw Moment (about A)', '$$\\mu\'_r = \\frac{1}{N}\\sum f_i (x_i - A)^r$$', 'Special case A = 0 gives origin moments; μ′₁ = x̄ − A')),
  span(6, F('r-th Central Moment (about mean)', '$$\\mu_r = \\frac{1}{N}\\sum f_i (x_i - \\bar{x})^r$$', 'Always: μ₀ = 1, μ₁ = 0, μ₂ = σ²'))
)}
${bento(
  span(6, F('μ₂ from Raw Moments', '$$\\mu_2 = \\mu\'_2 - (\\mu\'_1)^2$$', 'Variance = E(X²) − [E(X)]²')),
  span(6, F('μ₃ from Raw Moments', '$$\\mu_3 = \\mu\'_3 - 3\\mu\'_2\\mu\'_1 + 2(\\mu\'_1)^3$$', 'Most-tested formula in SSC CGL Tier-II'))
)}
${bento(
  span(12, F('μ₄ from Raw Moments', '$$\\mu_4 = \\mu\'_4 - 4\\mu\'_3\\mu\'_1 + 6\\mu\'_2(\\mu\'_1)^2 - 3(\\mu\'_1)^4$$', 'Binomial coefficients alternate: 1, −4, +6, −3'))
)}
${T(
  ['Order (r)', 'Raw Moment Meaning', 'Central Moment Meaning', 'Key Fact'],
  [
    ['r = 0', '$\\mu\'_0 = 1$', '$\\mu_0 = 1$', 'Constant for any distribution'],
    ['r = 1', '$\\mu\'_1 = \\bar{x} - A$', '$\\mu_1 = 0$', 'Sum of deviations from mean is 0'],
    ['r = 2', '$\\mu\'_2$ (about A)', '$\\mu_2 = \\sigma^2$', 'Measures dispersion (variance)'],
    ['r = 3', '$\\mu\'_3$ (about A)', '$\\mu_3$', 'Measures skewness (0 if symmetric)'],
    ['r = 4', '$\\mu\'_4$ (about A)', '$\\mu_4$', 'Measures kurtosis (peakedness & tails)'],
  ]
)}
${key('For any symmetric distribution, <strong>all odd-order central moments vanish</strong>: $\\mu_1 = \\mu_3 = \\mu_5 = \\dots = 0$. The converse is not always true for $\\mu_3 = 0$, though in SSC MCQs $\\mu_3 = 0$ indicates zero skewness.')}

<h3 data-sec="Sheppard's Correction">2. Sheppard's Correction (Grouped Data)</h3>
${C('When continuous data is grouped into class intervals of equal width $h$, assuming frequencies are concentrated at midpoints introduces a <strong>grouping error</strong>. Sheppard’s corrections adjust the second and fourth central moments; odd moments need no correction.')}
${bento(
  span(4, F('2nd Moment', '$$\\mu_2(\\text{corr}) = \\mu_2 - \\frac{h^2}{12}$$', 'Always decreases variance')),
  span(4, F('3rd Moment', '$$\\mu_3(\\text{corr}) = \\mu_3$$', 'No correction needed')),
  span(4, F('4th Moment', '$$\\mu_4(\\text{corr}) = \\mu_4 - \\frac{h^2}{2}\\mu_2 + \\frac{7h^4}{240}$$', 'Valid for continuous unimodal tails'))
)}
${trap('Sheppard’s correction applies <strong>only to continuous grouped distributions</strong> with high-order contact at both tails (bell-shaped) and equal class width $h$. Never apply it to discrete data or J-/U-shaped curves.')}

<h3 data-sec="Skewness &amp; Coefficients">3. Skewness &amp; Coefficients</h3>
${C('Skewness measures the <strong>lack of symmetry</strong> in a distribution. Always distinguish <strong>absolute measures</strong> (depend on units) from <strong>relative coefficients</strong> (pure, dimensionless numbers).')}
${MAP('Skewness Shapes: Mean, Median & Mode Order', `<svg id="ms-skew" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Panel 1: Positive Skew -->
  <rect x="8" y="8" width="212" height="138" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="114" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Positive Skew (Sk &gt; 0)</text>
  <line x1="22" y1="114" x2="206" y2="114" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 24 114 C 34 112, 46 38, 66 38 C 86 38, 102 88, 134 104 C 158 112, 182 113, 204 114" fill="#fee2e2" fill-opacity="0.7" stroke="#dc2626" stroke-width="2"/>
  <line x1="66" y1="38" x2="66" y2="114" stroke="#0f172a" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="86" y1="62" x2="86" y2="114" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="108" y1="84" x2="108" y2="114" stroke="#16a34a" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="66" y="126" text-anchor="middle" font-size="8.5" fill="#0f172a">Mo</text>
  <text x="86" y="126" text-anchor="middle" font-size="8.5" fill="#2563eb">Md</text>
  <text x="108" y="126" text-anchor="middle" font-size="8.5" fill="#16a34a">Mean</text>
  <text x="114" y="140" text-anchor="middle" font-size="9" fill="#475569">Mean &gt; Md &gt; Mo (Right tail)</text>

  <!-- Panel 2: Zero Skew -->
  <rect x="234" y="8" width="212" height="138" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">Zero Skew / Symmetric (Sk = 0)</text>
  <line x1="248" y1="114" x2="432" y2="114" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 250 114 C 282 112, 304 38, 340 38 C 376 38, 398 112, 430 114" fill="#dcfce7" fill-opacity="0.7" stroke="#16a34a" stroke-width="2"/>
  <line x1="340" y1="38" x2="340" y2="114" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="340" y="126" text-anchor="middle" font-size="8.5" fill="#0f172a">Mean = Md = Mo</text>
  <text x="340" y="140" text-anchor="middle" font-size="9" fill="#475569">μ3 = 0, Q3 - Md = Md - Q1</text>

  <!-- Panel 3: Negative Skew -->
  <rect x="460" y="8" width="212" height="138" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="566" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Negative Skew (Sk &lt; 0)</text>
  <line x1="474" y1="114" x2="658" y2="114" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 476 114 C 498 113, 522 112, 546 104 C 578 88, 594 38, 614 38 C 634 38, 646 112, 656 114" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
  <line x1="572" y1="84" x2="572" y2="114" stroke="#16a34a" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="594" y1="62" x2="594" y2="114" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="614" y1="38" x2="614" y2="114" stroke="#0f172a" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="572" y="126" text-anchor="middle" font-size="8.5" fill="#16a34a">Mean</text>
  <text x="594" y="126" text-anchor="middle" font-size="8.5" fill="#2563eb">Md</text>
  <text x="614" y="126" text-anchor="middle" font-size="8.5" fill="#0f172a">Mo</text>
  <text x="566" y="140" text-anchor="middle" font-size="9" fill="#475569">Mean &lt; Md &lt; Mo (Left tail)</text>
</svg>`, 'Tail direction determines the sign of skewness: long right tail = positive skew, long left tail = negative skew.')}

${bento(
  span(6, F('Karl Pearson’s 1st Formula', '$$Sk_P = \\frac{\\bar{x} - M_o}{\\sigma}$$', 'Range: theoretically unbounded (usually −3 to +3)')),
  span(6, F('Karl Pearson’s 2nd Formula', '$$Sk_P = \\frac{3(\\bar{x} - M_d)}{\\sigma}$$', 'Use when mode is ill-defined: Mo = 3Md − 2x̄'))
)}
${bento(
  span(6, F('Bowley’s Coefficient (Quartile)', '$$Sk_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1}$$', 'Range: −1 to +1; best for open-ended classes')),
  span(6, F('Kelly’s Coefficient (Percentile)', '$$Sk_K = \\frac{P_{90} + P_{10} - 2P_{50}}{P_{90} - P_{10}}$$', 'Equivalently using deciles: D₉, D₁, D₅'))
)}
${bento(
  span(6, F('Moment Coefficient β₁', '$$\\beta_1 = \\frac{\\mu_3^2}{\\mu_2^3}$$', 'Always ≥ 0 (cannot show sign of skew!)')),
  span(6, F('Moment Coefficient γ₁', '$$\\gamma_1 = \\pm\\sqrt{\\beta_1} = \\frac{\\mu_3}{\\sigma^3}$$', 'Retains the sign of μ₃'))
)}
${T(
  ['Type', 'Absolute Measures (have units)', 'Relative Measures (unit-free)'],
  [
    ['Mean–Mode', '$\\bar{x} - M_o$', '$Sk_P = (\\bar{x} - M_o)/\\sigma$'],
    ['Mean–Median', '$\\bar{x} - M_d$', '$Sk_P = 3(\\bar{x} - M_d)/\\sigma$'],
    ['Quartile', '$(Q_3 - Q_2) - (Q_2 - Q_1) = Q_3 + Q_1 - 2Q_2$', '$Sk_B = (Q_3 + Q_1 - 2Q_2)/(Q_3 - Q_1)$'],
    ['Percentile', '$P_{90} + P_{10} - 2P_{50}$', '$Sk_K = (P_{90} + P_{10} - 2P_{50})/(P_{90} - P_{10})$'],
  ]
)}

<h3 data-sec="Kurtosis (β₂ &amp; γ₂)">4. Kurtosis (β₂ &amp; γ₂)</h3>
${C('Kurtosis measures the <strong>peakedness and tail weight</strong> of a distribution relative to the normal curve. High kurtosis indicates heavier tails and more extreme outliers than a normal distribution.')}
${MAP('Kurtosis Types Relative to Normal Distribution (β₂ = 3)', `<svg id="ms-kurt" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="60" y1="126" x2="620" y2="126" stroke="#64748b" stroke-width="1.4"/>
  <!-- Platykurtic -->
  <path d="M 90 126 C 170 122, 230 82, 340 82 C 450 82, 510 122, 590 126" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="6,4"/>
  <!-- Mesokurtic (Normal) -->
  <path d="M 105 126 C 195 124, 260 54, 340 54 C 420 54, 485 124, 575 126" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <!-- Leptokurtic -->
  <path d="M 130 126 C 245 125, 298 20, 340 20 C 382 20, 435 125, 550 126" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <!-- Center axis -->
  <line x1="340" y1="14" x2="340" y2="126" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,3"/>
  <!-- Legend -->
  <rect x="445" y="16" width="215" height="62" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="458" y1="32" x2="482" y2="32" stroke="#dc2626" stroke-width="2.4"/>
  <text x="488" y="36" font-size="10" fill="#991b1b" font-weight="700">Leptokurtic (β2 &gt; 3, γ2 &gt; 0)</text>
  <line x1="458" y1="49" x2="482" y2="49" stroke="#2563eb" stroke-width="2.4"/>
  <text x="488" y="53" font-size="10" fill="#1e40af" font-weight="700">Mesokurtic (β2 = 3, γ2 = 0)</text>
  <line x1="458" y1="66" x2="482" y2="66" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,3"/>
  <text x="488" y="70" font-size="10" fill="#166534" font-weight="700">Platykurtic (β2 &lt; 3, γ2 &lt; 0)</text>
  <text x="340" y="143" text-anchor="middle" font-size="9.5" fill="#475569">Normal curve is the benchmark: β2 = 3 and excess kurtosis γ2 = 0</text>
</svg>`, 'Compare peak sharpness and tail thickness: higher β₂ means sharper peak and heavier tails (more outliers).')}

${bento(
  span(6, F('Pearson’s Kurtosis β₂', '$$\\beta_2 = \\frac{\\mu_4}{\\mu_2^2} = \\frac{\\mu_4}{\\sigma^4}$$', 'Normal distribution: β₂ = 3; always β₂ ≥ 1')),
  span(6, F('Excess Kurtosis γ₂', '$$\\gamma_2 = \\beta_2 - 3$$', 'Normal distribution: γ₂ = 0; can be negative'))
)}
${key('<strong>Fundamental inequality:</strong> For every probability distribution, $\\beta_2 \\ge \\beta_1 + 1$. Since $\\beta_1 \\ge 0$, it always follows that $\\beta_2 \\ge 1$ (equality holds for symmetric 2-point Bernoulli($p=0.5$)).')}

<h3 data-sec="CV &amp; Origin/Scale Invariance">5. CV &amp; Change of Origin / Scale</h3>
${C('Coefficient of Variation (CV) frequently appears alongside moments in Tier-II papers. Under a linear change $U = \\frac{X - a}{h}$, remember which statistics shift, scale, or stay completely invariant.')}
${bento(
  span(6, F('Coefficient of Variation', '$$CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\%$$', 'Lower CV = more consistent dataset')),
  span(6, F('Standardised Moment Rule', '$$\\mu_r(X) = h^r \\mu_r(U)$$', 'Independent of origin shift a!'))
)}
${MAP('Effect of Linear Transformation Y = a + bX', `<svg id="ms-trans" viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="10" y="12" width="155" height="86" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="87" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Mean &amp; Median</text>
  <text x="87" y="56" text-anchor="middle" font-size="10" fill="#334155">Origin (a): YES (+a)</text>
  <text x="87" y="76" text-anchor="middle" font-size="10" fill="#334155">Scale (b): YES (× b)</text>

  <rect x="178" y="12" width="155" height="86" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="255" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">σ &amp; Central μr</text>
  <text x="255" y="56" text-anchor="middle" font-size="10" fill="#334155">Origin (a): NO</text>
  <text x="255" y="76" text-anchor="middle" font-size="10" fill="#334155">Scale (b): |b| (or b^r)</text>

  <rect x="346" y="12" width="155" height="86" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="423" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Sk &amp; γ1 (sign)</text>
  <text x="423" y="56" text-anchor="middle" font-size="10" fill="#334155">Origin (a): NO</text>
  <text x="423" y="76" text-anchor="middle" font-size="10" fill="#334155">Scale (b&gt;0): NO</text>

  <rect x="514" y="12" width="155" height="86" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="591" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">β1, β2 &amp; γ2</text>
  <text x="591" y="56" text-anchor="middle" font-size="10" fill="#334155">Origin (a): NO</text>
  <text x="591" y="76" text-anchor="middle" font-size="10" fill="#334155">Scale (b): NO (Invariant)</text>
</svg>`, 'If b < 0, skewness coefficients flip sign (γ₁ → −γ₁), while β₁, β₂, and γ₂ remain strictly unchanged.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Central Moment μ₃ from Raw Moments (SSC CGL T2 2025)', 'The first four moments of a distribution about $X = 2$ are $-2, 12, -20$ and $100$. Find $\\mu_3$.', '$\\mu_3 = \\mu\'_3 - 3\\mu\'_2\\mu\'_1 + 2(\\mu\'_1)^3 = (-20) - 3(12)(-2) + 2(-2)^3 = -20 + 72 - 16 = \\mathbf{36}$.')}
${ex('2. Bowley’s Skewness Coefficient (SSC CGL T2 2025)', 'If Bowley’s coefficient of skewness is $0.5$, $Q_3 = 10$ and $Q_1 = 5$, find the second quartile $Q_2$.', '$Sk_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1} \\Rightarrow 0.5 = \\frac{10 + 5 - 2Q_2}{10 - 5} \\Rightarrow 2.5 = 15 - 2Q_2 \\Rightarrow 2Q_2 = 12.5 \\Rightarrow Q_2 = \\mathbf{6.25}$.')}
${ex('3. Second-Order Moment About an Origin (SSC CGL T2 2025)', 'For the numbers $2, 3, 7, 8, 10$, find the second-order moment about the origin $A = 4$.', 'Deviations $(x - 4)$: $-2, -1, 3, 4, 6$. Squares: $4, 1, 9, 16, 36$. Sum $= 66$. Thus $\\mu\'_2 = \\frac{66}{5} = \\mathbf{13.2}$.')}
${ex('4. Mean from CV &amp; SD (SSC CGL T2 2025)', 'The coefficient of variation and standard deviation for a dataset are $23$ and $11$. Find the approximate mean.', '$CV = \\frac{\\sigma}{\\bar{x}} \\times 100 \\Rightarrow \\bar{x} = \\frac{11}{23} \\times 100 = \\frac{1100}{23} \\approx \\mathbf{47.83}$.')}
${ex('5. Kurtosis of Standard Normal Distribution (SSC CGL T2 2025)', 'What is the coefficient of kurtosis ($\\beta_2$) of the standard normal distribution $N(0,1)$?', 'For any normal distribution (including standard normal), $\\beta_2 = \\mathbf{3}$ and excess kurtosis $\\gamma_2 = \\beta_2 - 3 = \\mathbf{0}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Rapid revision before Paper-II', [
  'Always verify whether a question asks for <strong>raw</strong> ($\\mu\'_r$ about $A$) or <strong>central</strong> ($\\mu_r$ about $\\bar{x}$) moments.',
  'Memorise $\\mu_3 = \\mu\'_3 - 3\\mu\'_2\\mu\'_1 + 2(\\mu\'_1)^3$ cold — it is the single highest-yield formula in this chapter.',
  'Check whether skewness is <strong>absolute</strong> ($Q_3+Q_1-2Q_2$, $\\bar{x}-M_o$) or <strong>relative</strong> (divided by $\\sigma$ or $Q_3-Q_1$).',
  'For open-ended classes, use <strong>Bowley’s</strong> skewness coefficient ($Sk_B$), not Pearson’s.',
  'Normal curve benchmark: $\\beta_1 = 0$, $\\gamma_1 = 0$, $\\beta_2 = 3$, $\\gamma_2 = 0$.',
  'Never confuse $\\beta_2$ (3 for normal) with excess kurtosis $\\gamma_2 = \\beta_2 - 3$ (0 for normal).',
])}
{{CTA}}`
