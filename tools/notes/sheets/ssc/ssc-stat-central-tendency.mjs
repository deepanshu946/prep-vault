import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master Arithmetic, Geometric & Harmonic Means, grouped Median/Mode, Ogives, and skewness rules — covering all 75 SSC CGL Tier-II Paper-II PYQs with speed shortcuts.',
  refs: ['S.C. Gupta & V.K. Kapoor, Fundamentals of Mathematical Statistics', 'SSC CGL Tier-II Paper-II (Statistics) PYQs 2017–2026'],
  scope: 'Mean (AM, GM, HM, Weighted, Combined), Median (Ungrouped, Grouped, Ogive), Mode (Grouped, Empirical Relation), Origin/Scale Shifts, Skewness',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '75 tagged (2017–2026): Mean 63 · Median 8 · Mode 4 — overwhelmingly calculation + property driven.'],
  ['Focus', 'AM–GM–HM inequality ($G^2 = AH$ for 2 terms), missing frequency in mean, grouped mode, ogive median.'],
  ['Traps', 'Using $G^2 = AH$ for $n > 2$ terms; forgetting inclusive-to-exclusive class boundary correction; confusing Mode with Ogive.'],
])}

${MAP(
  'Concept Map — Measures of Central Tendency',
  `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
    <defs>
      <marker id="ct-map-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0,1 L7,4 L0,7 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="240" y="10" width="200" height="36" rx="8" fill="#1e3a8a" stroke="#1e3a8a"/>
    <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Central Tendency</text>

    <line x1="270" y1="46" x2="115" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#ct-map-arr)"/>
    <line x1="340" y1="46" x2="340" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#ct-map-arr)"/>
    <line x1="410" y1="46" x2="565" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#ct-map-arr)"/>

    <rect x="25" y="80" width="180" height="40" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="115" y="98" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">Mathematical Averages</text>
    <text x="115" y="113" text-anchor="middle" fill="#334155" font-size="10.5">AM · GM · HM · Weighted</text>

    <rect x="250" y="80" width="180" height="40" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <text x="340" y="98" text-anchor="middle" fill="#14532d" font-size="12" font-weight="700">Positional Average</text>
    <text x="340" y="113" text-anchor="middle" fill="#334155" font-size="10.5">Median · Quartiles · Ogive</text>

    <rect x="475" y="80" width="180" height="40" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="565" y="98" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">Most Frequent Value</text>
    <text x="565" y="113" text-anchor="middle" fill="#334155" font-size="10.5">Mode · Histogram Peak</text>

    <rect x="25" y="138" width="180" height="34" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="115" y="159" text-anchor="middle" fill="#0f172a" font-size="10.5">AM ≥ GM ≥ HM (positive data)</text>

    <rect x="250" y="138" width="180" height="34" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="340" y="159" text-anchor="middle" fill="#0f172a" font-size="10.5">Min sum of |x − a| at Median</text>

    <rect x="475" y="138" width="180" height="34" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="565" y="159" text-anchor="middle" fill="#0f172a" font-size="10.5">Mode ≈ 3 Median − 2 Mean</text>

    <line x1="115" y1="120" x2="115" y2="136" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="340" y1="120" x2="340" y2="136" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="565" y1="120" x2="565" y2="136" stroke="#94a3b8" stroke-width="1.2"/>
  </svg>`,
  'Three families of central tendency measures tested in SSC CGL Tier-II Paper-II.'
)}

<h3 data-sec="Arithmetic Mean (AM)">1. Arithmetic Mean (AM)</h3>
${C('The arithmetic mean balances a distribution: the algebraic sum of deviations from AM is always zero, and the sum of squared deviations is minimized at AM.')}
${bento(
  span(6, F('Simple & Frequency AM', '$\\bar{x} = \\frac{\\sum x_i}{n} = \\frac{\\sum f_i x_i}{N}$', 'where $N = \\sum f_i$')),
  span(6, F('Assumed Mean (Step-Deviation)', '$\\bar{x} = A + h\\,\\frac{\\sum f_i u_i}{N}$', '$u_i = \\frac{x_i - A}{h}$')),
  span(6, F('Weighted Mean', '$\\bar{x}_w = \\frac{\\sum w_i x_i}{\\sum w_i}$', 'used for index numbers & ratios')),
  span(6, F('Combined Mean (2 Groups)', '$\\bar{x}_{12} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$', 'extends to $k$ groups')),
)}
${key('<strong>Two golden algebraic properties:</strong> (1) $\\sum f_i (x_i - \\bar{x}) = 0$. (2) $\\sum f_i (x_i - a)^2$ is strictly minimum when $a = \\bar{x}$.')}
${trap('When correcting a wrongly recorded observation: $\\text{Correct Mean} = \\bar{x} + \\frac{\\text{Correct} - \\text{Wrong}}{n}$. Always divide by $n$, never forget the sign.')}

<h3 data-sec="Geometric & Harmonic Means">2. Geometric Mean (GM) & Harmonic Mean (HM)</h3>
${C('GM is the right average for <strong>rates of growth, ratios, and percentages</strong>; HM is the right average for <strong>constant-distance speeds and unit prices</strong> (rates per unit).')}
${bento(
  span(6, F('Geometric Mean (GM)', '$G = \\left(\\prod_{i=1}^{n} x_i\\right)^{1/n} = \\operatorname{antilog}\\!\\left(\\frac{\\sum \\log x_i}{n}\\right)$', 'positive values only')),
  span(6, F('Harmonic Mean (HM)', '$H = \\frac{n}{\\sum_{i=1}^{n} \\frac{1}{x_i}} = \\frac{N}{\\sum \\frac{f_i}{x_i}}$', 'no observation may be $0$')),
  span(6, F('AM–GM–HM Inequality', '$\\text{AM} \\ge \\text{GM} \\ge \\text{HM}$', 'equality iff all $x_i$ are identical')),
  span(6, F('Two-Observation Relation', '$G^2 = A \\times H$', 'exact ONLY for $n = 2$ (or symmetric pairs)')),
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="10" y="10" width="660" height="100" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="30" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">Ordering of Means for Positive Unequal Data (Example: 4 and 16)</text>
  <line x1="70" y1="70" x2="610" y2="70" stroke="#94a3b8" stroke-width="2"/>
  <circle cx="155" cy="70" r="8" fill="#d97706"/>
  <text x="155" y="54" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">HM = 6.4</text>
  <text x="155" y="92" text-anchor="middle" fill="#475569" font-size="10">2ab / (a + b)</text>

  <circle cx="305" cy="70" r="8" fill="#16a34a"/>
  <text x="305" y="54" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">GM = 8</text>
  <text x="305" y="92" text-anchor="middle" fill="#475569" font-size="10">√(ab)</text>

  <circle cx="485" cy="70" r="8" fill="#2563eb"/>
  <text x="485" y="54" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">AM = 10</text>
  <text x="485" y="92" text-anchor="middle" fill="#475569" font-size="10">(a + b) / 2</text>

  <text x="230" y="64" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">&lt;</text>
  <text x="395" y="64" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">&lt;</text>
  <text x="580" y="92" text-anchor="end" fill="#64748b" font-size="9.5">Check: 8 × 8 = 10 × 6.4 = 64</text>
</svg>
</div>

${T(
  ['Measure', 'Best Used For', 'Zero / Negative Values?', 'Extreme Outliers?'],
  [
    ['AM', 'Absolute totals, marks, income', 'Allowed', 'Highly sensitive'],
    ['GM', 'Compounded growth, ratios, indices', 'Undefined if $\\le 0$', 'Less sensitive than AM'],
    ['HM', 'Average speed (equal distance), rates', 'Undefined if any $x_i = 0$', 'Pulled toward small values'],
    ['Median', 'Skewed income, open-ended classes', 'Allowed', 'Resistant (unaffected)'],
    ['Mode', 'Categorical/modal size (shoes, collar)', 'Allowed', 'Resistant (unaffected)'],
  ]
)}

<h3 data-sec="Median & Ogive">3. Median & Cumulative Frequency (Ogive)</h3>
${C('Sort the data in ascending order first. Median splits the total frequency into two equal halves ($50\\%$ below, $50\\%$ above) and uniquely minimizes the sum of absolute deviations $\\sum |x_i - a|$.')}
${bento(
  span(6, F('Ungrouped Median', '$M_d = \\begin{cases} x_{(n+1)/2} & n\\text{ odd} \\\\ \\frac{x_{n/2} + x_{n/2+1}}{2} & n\\text{ even} \\end{cases}$', 'after sorting')),
  span(6, F('Grouped Median', '$M_d = L + \\frac{\\frac{N}{2} - cf}{f} \\times h$', 'continuous class boundary $L$')),
)}
${key('For a continuous uniform distribution $U(a,b)$, $\\text{Mean} = \\text{Median} = \\frac{a+b}{2}$. For a Normal distribution $N(\\mu, \\sigma^2)$, $\\text{Mean} = \\text{Median} = \\text{Mode} = \\mu$.')}

<div style="margin:10px 0">
<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="10" y="6" width="660" height="178" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="340" y="25" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">Locating Median via Less-Than &amp; More-Than Ogives</text>
  <line x1="75" y1="150" x2="610" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="75" y1="40" x2="75" y2="150" stroke="#334155" stroke-width="1.5"/>

  <text x="68" y="47" text-anchor="end" fill="#475569" font-size="10">N</text>
  <text x="68" y="98" text-anchor="end" fill="#1e3a8a" font-size="10" font-weight="700">N/2</text>
  <text x="68" y="153" text-anchor="end" fill="#475569" font-size="10">0</text>
  <text x="595" y="166" text-anchor="end" fill="#475569" font-size="10">Class Boundaries (x)</text>

  <path d="M95,148 C180,145 250,125 320,95 C390,65 460,46 565,43" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <path d="M95,43 C180,46 250,65 320,95 C390,125 460,145 565,148" fill="none" stroke="#16a34a" stroke-width="2.5"/>

  <line x1="75" y1="95" x2="320" y2="95" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="320" y1="95" x2="320" y2="150" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <circle cx="320" cy="95" r="5" fill="#dc2626"/>

  <text x="320" y="166" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">Median</text>
  <text x="530" y="59" text-anchor="middle" fill="#2563eb" font-size="10.5" font-weight="600">Less-than Ogive</text>
  <text x="520" y="138" text-anchor="middle" fill="#16a34a" font-size="10.5" font-weight="600">More-than Ogive</text>
</svg>
</div>

${trap('<strong>Classic SSC PYQ:</strong> Ogives locate <em>Median, Quartiles, Deciles, and Percentiles</em> — they are <strong>NOT</strong> useful for locating the <strong>Mode</strong> (Mode is located using a Histogram).')}

<h3 data-sec="Mode & Empirical Relation">4. Mode & Karl Pearson’s Empirical Relation</h3>
${C('The modal class is the class with the highest frequency $f_1$. Mode requires equal class widths (adjust frequency density if unequal).')}
${bento(
  span(6, F('Grouped Mode', '$M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h$', '$f_0$: prev, $f_2$: next')),
  span(6, F('Empirical Relation (Moderately Skewed)', '$\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$', 'equivalently $\\bar{x} - M_o = 3(\\bar{x} - M_d)$')),
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <!-- Panel 1: Positive Skew -->
  <rect x="8" y="6" width="212" height="142" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="114" y="24" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Positively Skewed (Right)</text>
  <line x1="22" y1="115" x2="206" y2="115" stroke="#64748b" stroke-width="1"/>
  <path d="M26,115 C42,112 56,42 74,42 C96,42 128,108 202,114" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <line x1="74" y1="42" x2="74" y2="115" stroke="#d97706" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="96" y1="68" x2="96" y2="115" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="120" y1="90" x2="120" y2="115" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="114" y="135" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Mode &lt; Median &lt; Mean</text>

  <!-- Panel 2: Symmetric -->
  <rect x="234" y="6" width="212" height="142" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Symmetric (Normal)</text>
  <line x1="248" y1="115" x2="432" y2="115" stroke="#64748b" stroke-width="1"/>
  <path d="M254,114 C290,112 314,42 340,42 C366,42 390,112 426,114" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <line x1="340" y1="42" x2="340" y2="115" stroke="#14532d" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="340" y="135" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Mean = Median = Mode</text>

  <!-- Panel 3: Negative Skew -->
  <rect x="460" y="6" width="212" height="142" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="566" y="24" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Negatively Skewed (Left)</text>
  <line x1="474" y1="115" x2="658" y2="115" stroke="#64748b" stroke-width="1"/>
  <path d="M478,114 C552,108 584,42 606,42 C624,42 638,112 654,115" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <line x1="606" y1="42" x2="606" y2="115" stroke="#d97706" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="584" y1="68" x2="584" y2="115" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="560" y1="90" x2="560" y2="115" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="566" y="135" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Mean &lt; Median &lt; Mode</text>
</svg>
</div>

<h3 data-sec="Change of Origin & Scale">5. Effect of Change of Origin & Scale</h3>
${C('All three measures (Mean, Median, Mode) are <strong>linearly affected</strong> by both change of origin ($+a$) and change of scale ($\\times b$): if $y = a + bx$, then each measure transforms by the exact same rule.')}
${T(
  ['Transformation', 'New Mean', 'New Median', 'New Mode'],
  [
    ['$y = x + a$ (origin)', '$\\bar{x} + a$', '$M_d + a$', '$M_o + a$'],
    ['$y = bx$ (scale)', '$b\\bar{x}$', '$bM_d$', '$bM_o$'],
    ['$y = a + bx$ (both)', '$a + b\\bar{x}$', '$a + bM_d$', '$a + bM_o$'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. AM–GM–HM Identity [SSC CGL 2025 Tier-II P2]',
  'If the arithmetic mean is $25$ and geometric mean is $15$, then the harmonic mean is:',
  'Using $G^2 = A \\times H \\implies 15^2 = 25 \\times H \\implies H = \\frac{225}{25} = \\mathbf{9}$.'
)}
${ex(
  '2. Geometric Mean of Fractions [SSC CGL 2025 Tier-II P2]',
  'Find the geometric mean of $\\frac{1}{4}, \\frac{1}{8}, \\frac{1}{16}$.',
  '$G = \\left(\\frac{1}{4} \\cdot \\frac{1}{8} \\cdot \\frac{1}{16}\\right)^{1/3} = \\left(2^{-2} \\cdot 2^{-3} \\cdot 2^{-4}\\right)^{1/3} = (2^{-9})^{1/3} = 2^{-3} = \\mathbf{\\frac{1}{8}}$.'
)}
${ex(
  '3. Missing Value in Frequency Mean [SSC CGL 2025 Tier-II P2]',
  'Mean is $9.41$ for $X: 5, 8, 9, k, 13$ with $f: 8, 20, 30, 25, 17$. Find $k$.',
  '$N = 8+20+30+25+17 = 100$. So $\\sum fX = 9.41 \\times 100 = 941$.<br>Known sum $= 40 + 160 + 270 + 221 = 691$.<br>$25k = 941 - 691 = 250 \\implies k = \\mathbf{10}$.'
)}
${ex(
  '4. Grouped Mode [SSC CGL 2025 Tier-II P2]',
  'Modal class is $10\\text{–}15$ with $f_1 = 25$, preceding $f_0 = 10$, succeeding $f_2 = 15$. Find the mode.',
  '$M_o = 10 + \\frac{25 - 10}{2(25) - 10 - 15} \\times 5 = 10 + \\frac{15}{25} \\times 5 = 10 + 3 = \\mathbf{13}$.'
)}
${ex(
  '5. Even-n Median & Uniform PDF [SSC CGL 2023 Tier-II P2]',
  'Find the median of $24$ sorted observations whose $12\\text{th}$ and $13\\text{th}$ values are $29$ and $30$. Also find the median of $U(1, 5)$.',
  'For $n=24$ (even): $M_d = \\frac{x_{12} + x_{13}}{2} = \\frac{29+30}{2} = \\mathbf{29.5}$.<br>For $U(1,5)$: $M_d = \\frac{1+5}{2} = \\mathbf{3}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam-hall checks', [
  'Check whether class intervals are exclusive ($10\\text{–}15$) or inclusive ($10\\text{–}14$); convert inclusive by $\\pm 0.5$ before applying grouped Median/Mode.',
  'Always sort ungrouped data before picking the middle term(s) for Median.',
  'Remember: $G^2 = AH$ works for $n=2$ (and symmetric cases), never assume it blindly for arbitrary $n>2$.',
  'Mean is pulled toward the tail of a skewed distribution; Median always sits between Mean and Mode.',
  'Ogives give Median/Quartiles/Percentiles; Histogram gives Mode.',
])}
{{CTA}}`
