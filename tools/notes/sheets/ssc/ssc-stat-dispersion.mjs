import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Paper-II Statistics cheatsheet on Dispersion: absolute & relative measures, quartiles/deciles/percentiles, MD, variance, SD, combined variance, CV, Lorenz curve, and change of origin & scale.',
  refs: ['S.C. Gupta & V.K. Kapoor — Fundamentals of Mathematical Statistics', 'SSC CGL Tier-II Paper-II PYQs 2017–2026'],
  scope: 'Range & Quartile Deviation (32 PYQs), Standard Deviation & Variance (4 PYQs), Coefficient of Variation (4 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '40 tagged MCQs in SSC CGL Paper-II (2017–2026)'],
  ['Focus', 'Range & QD (80% weightage), Variance/SD, CV & Change of Origin/Scale'],
  ['Traps', 'Negative scale |a|, n vs n−1 denominator, MD minimum at Median, Absolute vs Relative'],
])}

${MAP(
  'Concept Map — Measures of Dispersion',
  `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="disp-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="245" y="10" width="190" height="34" rx="8" fill="#1e293b"/>
    <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Measures of Dispersion</text>

    <line x1="295" y1="44" x2="170" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#disp-map-arr)"/>
    <line x1="385" y1="44" x2="510" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#disp-map-arr)"/>

    <rect x="60" y="72" width="220" height="30" rx="6" fill="#0f766e"/>
    <text x="170" y="91" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="600">Absolute (Same Units as Data)</text>

    <rect x="400" y="72" width="220" height="30" rx="6" fill="#b45309"/>
    <text x="510" y="91" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="600">Relative (Unit-Free Ratios)</text>

    <line x1="115" y1="102" x2="72" y2="128" stroke="#0f766e" stroke-width="1.2" marker-end="url(#disp-map-arr)"/>
    <line x1="170" y1="102" x2="170" y2="128" stroke="#0f766e" stroke-width="1.2" marker-end="url(#disp-map-arr)"/>
    <line x1="225" y1="102" x2="268" y2="128" stroke="#0f766e" stroke-width="1.2" marker-end="url(#disp-map-arr)"/>

    <rect x="18" y="130" width="108" height="44" rx="6" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.2"/>
    <text x="72" y="148" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">Positional</text>
    <text x="72" y="164" text-anchor="middle" fill="#334155" font-size="10">Range, QD, IQR</text>

    <rect x="134" y="130" width="76" height="44" rx="6" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.2"/>
    <text x="172" y="148" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">Deviational</text>
    <text x="172" y="164" text-anchor="middle" fill="#334155" font-size="10">MD (Mean/Med)</text>

    <rect x="218" y="130" width="108" height="44" rx="6" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.2"/>
    <text x="272" y="148" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">Algebraic</text>
    <text x="272" y="164" text-anchor="middle" fill="#334155" font-size="10">Variance, SD</text>

    <line x1="455" y1="102" x2="408" y2="128" stroke="#b45309" stroke-width="1.2" marker-end="url(#disp-map-arr)"/>
    <line x1="510" y1="102" x2="510" y2="128" stroke="#b45309" stroke-width="1.2" marker-end="url(#disp-map-arr)"/>
    <line x1="565" y1="102" x2="612" y2="128" stroke="#b45309" stroke-width="1.2" marker-end="url(#disp-map-arr)"/>

    <rect x="352" y="130" width="104" height="44" rx="6" fill="#fffbeb" stroke="#b45309" stroke-width="1.2"/>
    <text x="404" y="148" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">Coeff. of Range</text>
    <text x="404" y="164" text-anchor="middle" fill="#334155" font-size="10">and Coeff. of QD</text>

    <rect x="464" y="130" width="94" height="44" rx="6" fill="#fffbeb" stroke="#b45309" stroke-width="1.2"/>
    <text x="511" y="148" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">Coeff. of MD</text>
    <text x="511" y="164" text-anchor="middle" fill="#334155" font-size="10">MD / Avg</text>

    <rect x="566" y="130" width="96" height="44" rx="6" fill="#fffbeb" stroke="#b45309" stroke-width="1.2"/>
    <text x="614" y="148" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">CV &amp; Lorenz</text>
    <text x="614" y="164" text-anchor="middle" fill="#334155" font-size="10">(SD/Mean) x 100</text>
  </svg>`,
  'Absolute measures carry the same units as the data; relative measures are pure unit-free numbers used to compare two datasets with different units or means.'
)}

<h3 data-sec="Absolute vs Relative Dispersion">1. Absolute vs Relative Dispersion</h3>
${C('Dispersion measures how widely observations scatter around a central value. Two datasets can have the <b>exact same mean</b> yet completely different spreads — that difference is captured by dispersion.')}

<div class="fig" style="margin:10px 0 12px;text-align:center;">
  <svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <rect x="0" y="0" width="680" height="148" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
    <line x1="60" y1="115" x2="620" y2="115" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="340" y1="22" x2="340" y2="122" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="340" y="16" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Same Mean (50)</text>

    <path id="disp-spread-low" d="M 190 115 C 250 115, 290 34, 340 34 C 390 34, 430 115, 490 115" fill="#0f766e" fill-opacity="0.16" stroke="#0f766e" stroke-width="2.4"/>
    <text x="235" y="54" text-anchor="end" fill="#0f766e" font-size="11" font-weight="700">Low Spread (SD = 5)</text>
    <text x="235" y="68" text-anchor="end" fill="#334155" font-size="10">More consistent</text>

    <path id="disp-spread-high" d="M 75 115 C 165 115, 235 76, 340 76 C 445 76, 515 115, 605 115" fill="#dc2626" fill-opacity="0.12" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 3"/>
    <text x="510" y="76" text-anchor="start" fill="#dc2626" font-size="11" font-weight="700">High Spread (SD = 15)</text>
    <text x="510" y="90" text-anchor="start" fill="#334155" font-size="10">More variable</text>

    <text x="140" y="132" text-anchor="middle" fill="#475569" font-size="10">20</text>
    <text x="240" y="132" text-anchor="middle" fill="#475569" font-size="10">35</text>
    <text x="340" y="132" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">50</text>
    <text x="440" y="132" text-anchor="middle" fill="#475569" font-size="10">65</text>
    <text x="540" y="132" text-anchor="middle" fill="#475569" font-size="10">80</text>
  </svg>
  <div class="cap" style="font-size:10px;color:#475569;margin-top:4px;">Two distributions with identical mean (50) but different dispersion: the taller, narrower curve has smaller SD and higher consistency.</div>
</div>

${T(
  ['Measure', 'Type', 'Based on All Obs.?', 'Open-End Classes?', 'Relative Form'],
  [
    ['Range ($R$)', 'Absolute', 'No (only $L, S$)', 'No', '$\\frac{L-S}{L+S}$'],
    ['Quartile Deviation ($QD$)', 'Absolute', 'No (middle 50%)', '<b>Yes (Best)</b>', '$\\frac{Q_3-Q_1}{Q_3+Q_1}$'],
    ['Mean Deviation ($MD$)', 'Absolute', 'Yes', 'No', '$\\frac{MD}{\\bar{x}}$ or $\\frac{MD}{\\text{Med}}$'],
    ['Standard Deviation ($\\sigma$)', 'Absolute', 'Yes (most rigid)', 'No', '$CV = \\frac{\\sigma}{\\bar{x}}\\times 100$'],
    ['Lorenz Curve / Gini', 'Relative', 'Yes (graphical)', 'Yes', 'Area ratio $A/(A+B)$'],
  ]
)}

${key('In SSC exams, <b>which measure is best for open-end class intervals?</b> Always <b>Quartile Deviation (QD)</b>. Which measure is most affected by extreme values? <b>Range</b>. Which measure is algebraically most reliable? <b>Standard Deviation (SD)</b>.')}

<h3 data-sec="Range, Quartiles & Quartile Deviation">2. Range, Quartiles &amp; Quartile Deviation</h3>
${C('This single subtopic accounts for <b>32 out of 40 PYQs (80%)</b> in SSC CGL Paper-II. Always sort the data in <b>ascending order</b> before finding quartiles, deciles, or percentiles.')}

${bento(
  span(6, F('Range', '$R = L - S$', 'L = largest, S = smallest')),
  span(6, F('Coefficient of Range', '$\\text{Coeff. of } R = \\frac{L - S}{L + S}$', 'unit-free ratio')),
  span(6, F('Interquartile Range (IQR)', '$IQR = Q_3 - Q_1$', 'middle 50% spread')),
  span(6, F('Quartile Deviation (QD)', '$QD = \\frac{Q_3 - Q_1}{2}$', 'semi-interquartile range')),
  span(6, F('Coefficient of QD', '$\\text{Coeff. of } QD = \\frac{Q_3 - Q_1}{Q_3 + Q_1}$', 'relative measure of QD')),
  span(6, F('Percentile / Decile Position', '$Q_k = \\left(\\frac{k(n+1)}{4}\\right)^{\\text{th}}$', 'D_k uses /10, P_k uses /100')),
)}

${STEPS('How to compute Q₁, Q₂, Q₃, Dₖ, Pₖ for ungrouped data (n observations)', [
  'Arrange all $n$ observations strictly in <b>ascending order</b>.',
  'Find position $p = \\frac{k(n+1)}{m}$ where $m = 4$ (quartiles), $10$ (deciles), or $100$ (percentiles).',
  'If $p$ is an integer, take the $p^{\\text{th}}$ observation directly.',
  'If $p = i + f$ (decimal), interpolate: $\\text{Value} = x_i + f\\cdot(x_{i+1} - x_i)$.',
])}

${trap('For $Q_1, Q_3, D_8$ etc., students forget to sort the list first or confuse $n$ with $(n+1)$ in ungrouped data. Also: <b>half of $(P_{75} - P_{25})$</b> is simply <b>Quartile Deviation</b>, since $P_{75}=Q_3$ and $P_{25}=Q_1$.')}

<h3 data-sec="Mean Deviation (MD)">3. Mean Deviation (Mean Absolute Deviation)</h3>
${C('Mean Deviation is the arithmetic mean of the <b>absolute deviations</b> from a measure of central tendency ($A$ = Mean, Median, or Mode). Ignoring signs with modulus $|x_i - A|$ avoids cancellation.')}

${bento(
  span(6, F('MD (Ungrouped)', '$MD = \\frac{\\sum |x_i - A|}{n}$', 'A = mean, median, or mode')),
  span(6, F('MD (Grouped / Freq.)', '$MD = \\frac{\\sum f_i |x_i - A|}{N}$', 'where N = sum of f_i')),
  span(12, F('Coefficient of MD', '$\\text{Coeff. of } MD = \\frac{MD}{A}$', 'relative measure')),
)}

${key('<b>Minimum Property (Very High-Yield PYQ):</b> $\\sum |x_i - A|$ and hence <b>Mean Deviation ($MD$) is always minimum when deviations are taken from the Median</b>. For a symmetric / normal distribution, Mean = Median = Mode, so MD is minimum at all three (SSC commonly accepts <b>Median</b> as the canonical answer).')}

<h3 data-sec="Variance & Standard Deviation">4. Variance &amp; Standard Deviation</h3>
${C('Variance ($\\sigma^2$) is the average of squared deviations from the mean. Taking its positive square root gives Standard Deviation ($\\sigma$), bringing the measure back to the original data units.')}

${bento(
  span(6, F('Population Variance', '$\\sigma^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n}$', 'mean of squared deviations')),
  span(6, F('Computational Formula', '$\\sigma^2 = \\frac{\\sum x_i^2}{n} - \\left(\\frac{\\sum x_i}{n}\\right)^2$', 'fastest for raw data')),
  span(6, F('Sample Variance (s²)', '$s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1}$', 'unbiased (Bessel correction)')),
  span(6, F('Standard Deviation', '$\\sigma = \\sqrt{\\sigma^2}$', 'always >= 0')),
  span(12, F('Combined Variance (2 groups)', '$\\sigma_{12}^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}$', 'd_1 = mean_1 - mean_12, d_2 = mean_2 - mean_12')),
)}

${key('<b>Quick Shortcuts:</b><br>• First $n$ natural numbers $1, 2, \\dots, n$: $\\sigma^2 = \\frac{n^2 - 1}{12}$, $\\sigma = \\sqrt{\\frac{n^2 - 1}{12}}$.<br>• Sum of squared deviations $\\sum (x_i - A)^2$ is <b>minimum when $A = \\bar{x}$ (Arithmetic Mean)</b>.<br>• If all observations are equal (constant series), $R = QD = MD = \\sigma = 0$.')}

${trap('Variance of a sample of size $n$ is always <b>larger</b> when using $(n-1)$ than when using $n$. Check carefully whether the question says <i>population variance</i> ($n$) or <i>sample variance</i> ($n-1$).')}

<h3 data-sec="Empirical Rule & Normal Relationships">5. Empirical Rule &amp; Normal Distribution Relations</h3>
${C('For a moderately skewed or symmetric (normal) distribution, all three measures of dispersion are tied together by a crisp fixed ratio that SSC loves to test directly as 1-mark MCQs.')}

<div class="fig" style="margin:10px 0 12px;text-align:center;">
  <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
    <!-- 3 sigma outer band -->
    <path d="M 70 135 L 70 132 C 120 132, 160 126, 200 105 C 245 78, 285 28, 340 28 C 395 28, 435 78, 480 105 C 520 126, 560 132, 610 132 L 610 135 Z" fill="#dbeafe" stroke="none"/>
    <!-- 2 sigma band -->
    <path d="M 160 135 L 160 120 C 185 112, 205 100, 230 82 C 268 52, 300 28, 340 28 C 380 28, 412 52, 450 82 C 475 100, 495 112, 520 120 L 520 135 Z" fill="#93c5fd" stroke="none"/>
    <!-- 1 sigma inner band -->
    <path d="M 250 135 L 250 66 C 280 42, 310 28, 340 28 C 370 28, 400 42, 430 66 L 430 135 Z" fill="#3b82f6" fill-opacity="0.72" stroke="none"/>
    <!-- Bell curve outline -->
    <path id="disp-emp-curve" d="M 60 135 C 120 135, 165 128, 215 95 C 260 64, 295 28, 340 28 C 385 28, 420 64, 465 95 C 515 128, 560 135, 620 135" fill="none" stroke="#1e3a8a" stroke-width="2.4"/>
    <line x1="50" y1="135" x2="630" y2="135" stroke="#334155" stroke-width="1.4"/>
    <!-- Vertical sigma guides -->
    <line x1="340" y1="28" x2="340" y2="141" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3 2"/>
    <line x1="250" y1="66" x2="250" y2="141" stroke="#1e3a8a" stroke-width="1.1" stroke-dasharray="3 2"/>
    <line x1="430" y1="66" x2="430" y2="141" stroke="#1e3a8a" stroke-width="1.1" stroke-dasharray="3 2"/>
    <line x1="160" y1="120" x2="160" y2="141" stroke="#1e3a8a" stroke-width="1.1" stroke-dasharray="3 2"/>
    <line x1="520" y1="120" x2="520" y2="141" stroke="#1e3a8a" stroke-width="1.1" stroke-dasharray="3 2"/>

    <!-- Percentage labels -->
    <text x="340" y="92" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">68.27%</text>
    <text x="340" y="107" text-anchor="middle" fill="#eff6ff" font-size="10">(34.1% each side)</text>
    <text x="205" y="122" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">13.6%</text>
    <text x="475" y="122" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">13.6%</text>
    <text x="118" y="128" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="700">2.1%</text>
    <text x="562" y="128" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="700">2.1%</text>

    <!-- Bottom axis ticks -->
    <text x="70" y="153" text-anchor="middle" fill="#334155" font-size="10">μ - 3σ</text>
    <text x="160" y="153" text-anchor="middle" fill="#334155" font-size="10">μ - 2σ</text>
    <text x="250" y="153" text-anchor="middle" fill="#334155" font-size="10">μ - σ</text>
    <text x="340" y="153" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">μ</text>
    <text x="430" y="153" text-anchor="middle" fill="#334155" font-size="10">μ + σ</text>
    <text x="520" y="153" text-anchor="middle" fill="#334155" font-size="10">μ + 2σ</text>
    <text x="610" y="153" text-anchor="middle" fill="#334155" font-size="10">μ + 3σ</text>

    <!-- Range brackets -->
    <text x="340" y="172" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="600">±1σ: 68.27%   |   ±2σ: 95.45%   |   ±3σ: 99.73%   |   Normal Ratio  QD : MD : SD = 10 : 12 : 15</text>
  </svg>
  <div class="cap" style="font-size:10px;color:#475569;margin-top:4px;">Empirical (68–95–99.7) Rule for a Normal Distribution. Note that QD ≈ (2/3)σ and MD ≈ (4/5)σ.</div>
</div>

${bento(
  span(4, F('QD vs SD', '$QD \\approx \\frac{2}{3}\\sigma$', '6 QD = 4 SD')),
  span(4, F('MD vs SD', '$MD \\approx \\frac{4}{5}\\sigma$', '5 MD = 4 SD')),
  span(4, F('Normal Ratio', '$QD : MD : SD = 10 : 12 : 15$', '6 QD = 5 MD = 4 SD')),
)}

<h3 data-sec="Coefficient of Variation & Lorenz Curve">6. Coefficient of Variation (CV) &amp; Lorenz Curve</h3>
${C('Relative dispersion lets you compare variability across two series measured in <b>different units</b> (e.g., height in cm vs weight in kg) or with <b>different means</b>. Lower CV = <b>more consistent / stable / homogeneous</b>.')}

${bento(
  span(6, F('Coefficient of Variation', '$CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\%$', 'always unit-free')),
  span(6, F('Coefficient of Dispersion (SD)', '$\\text{CD} = \\frac{\\sigma}{\\bar{x}}$', 'CV without the ×100')),
)}

<div class="fig" style="margin:10px 0 12px;text-align:center;">
  <svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
    <!-- Left plot: Lorenz Curve -->
    <g id="disp-lorenz-plot" transform="translate(95, 22)">
      <line x1="0" y1="130" x2="170" y2="130" stroke="#334155" stroke-width="1.5"/>
      <line x1="0" y1="0" x2="0" y2="130" stroke="#334155" stroke-width="1.5"/>
      <line x1="170" y1="0" x2="170" y2="130" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="0" y1="0" x2="170" y2="0" stroke="#cbd5e1" stroke-width="1"/>

      <!-- Area A shading -->
      <path d="M 0 130 L 170 0 C 130 68, 82 114, 0 130 Z" fill="#f59e0b" fill-opacity="0.28"/>
      <!-- Line of equal distribution -->
      <line x1="0" y1="130" x2="170" y2="0" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3"/>
      <!-- Actual Lorenz Curve -->
      <path d="M 0 130 C 82 114, 130 68, 170 0" fill="none" stroke="#b45309" stroke-width="2.5"/>

      <text x="92" y="84" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">A</text>
      <text x="142" y="114" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">B</text>
      <text x="58" y="54" text-anchor="middle" fill="#0f766e" font-size="9.5" font-weight="700" transform="rotate(-37 58 54)">Line of Equality</text>

      <text x="0" y="144" text-anchor="middle" fill="#475569" font-size="9.5">0%</text>
      <text x="170" y="144" text-anchor="middle" fill="#475569" font-size="9.5">100%</text>
      <text x="85" y="156" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Cumulative % of Population</text>
      <text x="-10" y="132" text-anchor="end" fill="#475569" font-size="9.5">0%</text>
      <text x="-10" y="6" text-anchor="end" fill="#475569" font-size="9.5">100%</text>
      <text x="-40" y="65" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" transform="rotate(-90 -40 65)">Cumulative % Income</text>
    </g>

    <!-- Right summary box -->
    <rect x="330" y="34" width="315" height="118" rx="7" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="348" y="58" fill="#0f172a" font-size="12" font-weight="700">Reading the Lorenz Curve</text>
    <text x="348" y="79" fill="#334155" font-size="10.5">• Diagonal = perfect equality (Gini = 0)</text>
    <text x="348" y="98" fill="#334155" font-size="10.5">• Farther curve bows right → greater inequality</text>
    <text x="348" y="117" fill="#334155" font-size="10.5">• Gini Coefficient = A / (A + B), range [0, 1]</text>
    <text x="348" y="136" fill="#b45309" font-size="10.5" font-weight="600">• Gini = 1 means one person holds all income</text>
  </svg>
  <div class="cap" style="font-size:10px;color:#475569;margin-top:4px;">Lorenz Curve plots cumulative % of population against cumulative % of income/wealth to measure inequality graphically.</div>
</div>

<h3 data-sec="Change of Origin & Scale">7. Effect of Change of Origin &amp; Scale</h3>
${C('Let $Y = aX + b$, where $b$ is the <b>change of origin</b> (shift) and $a$ is the <b>change of scale</b> (stretch/shrink). <b>Every measure of absolute dispersion is completely independent of origin ($b$) and scales by $|a|$.</b>')}

${bento(
  span(6, F('Mean Transformation', '$\\bar{Y} = a\\bar{X} + b$', 'affected by BOTH origin & scale')),
  span(6, F('Range, QD, MD, SD', '$D(Y) = |a|\\cdot D(X)$', 'independent of origin b')),
  span(6, F('Variance', '$\\text{Var}(Y) = a^2\\,\\text{Var}(X)$', 'scales by a² (always >= 0)')),
  span(6, F('Coefficient of Variation', '$CV(Y) = \\frac{|a|\\,\\sigma_X}{|a\\bar{X}+b|}\\times 100$', 'affected by origin b')),
)}

${T(
  ['Statistic', 'Add/Subtract $b$ (Origin)', 'Multiply by $a$ (Scale)', 'Both: $Y = aX + b$'],
  [
    ['Mean, Median, Mode', 'Shifts by $+b$', 'Scales by $a$', '$a\\cdot\\text{Stat}(X) + b$'],
    ['Range, QD, MD, SD', '<b>No change</b>', 'Scales by $|a|$', '$|a|\\cdot D(X)$'],
    ['Variance ($\\sigma^2$)', '<b>No change</b>', 'Scales by $a^2$', '$a^2\\,\\text{Var}(X)$'],
    ['CV ($\\sigma/\\bar{x}\\times 100$)', 'Changes (denom changes)', '<b>No change</b> (if $b=0$)', 'Must recompute'],
  ]
)}

${trap('If $Y = -3X + 5$ and $MD(X) = 4$, then $MD(Y) = |-3|\\times 4 = \\mathbf{12}$, <b>NOT</b> $-12$ and <b>NOT</b> $17$. Dispersion can <b>never</b> be negative!')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Quartile Deviation from Given Quartiles (SSC CGL 2025 Tier-II PYQ)',
  'In a dataset, the first and third quartiles are $Q_1 = 268.25$ and $Q_3 = 290.75$. Find the Quartile Deviation.',
  '$QD = \\dfrac{Q_3 - Q_1}{2} = \\dfrac{290.75 - 268.25}{2} = \\dfrac{22.50}{2} = \\mathbf{11.25}$.'
)}

${ex(
  '2. Quartile Deviation from Raw Data (SSC CGL 2023 Tier-II PYQ)',
  'Calories per serving of 7 cereals: $100, 80, 100, 130, 110, 200, 190$. Find the Quartile Deviation.',
  '<b>Step 1 (Sort):</b> $80,\\ 100,\\ 100,\\ 110,\\ 130,\\ 190,\\ 200$ ($n = 7$).<br>' +
  '<b>Step 2 (Quartiles):</b> $Q_1 = \\left(\\frac{7+1}{4}\\right)^{\\text{th}} = 2^{\\text{nd}} = 100$; $Q_3 = \\left(\\frac{3(7+1)}{4}\\right)^{\\text{th}} = 6^{\\text{th}} = 190$.<br>' +
  '<b>Step 3 (QD):</b> $QD = \\dfrac{190 - 100}{2} = \\mathbf{45}$.'
)}

${ex(
  '3. Mean Absolute Deviation from Mean (SSC CGL 2025 Tier-II PYQ)',
  'Find the mean absolute deviation of $25, 30, 27, 40, 35$ about their mean.',
  '<b>Mean:</b> $\\bar{x} = \\dfrac{25+30+27+40+35}{5} = \\dfrac{157}{5} = 31.4$.<br>' +
  '<b>$|x_i - \\bar{x}|$:</b> $6.4,\\ 1.4,\\ 4.4,\\ 8.6,\\ 3.6 \\Rightarrow \\sum |x_i - \\bar{x}| = 24.4$.<br>' +
  '<b>MD:</b> $MD = \\dfrac{24.4}{5} = \\mathbf{4.88}$.'
)}

${ex(
  '4. Coefficient of Dispersion / Variation (SSC CGL 2023 Tier-II PYQ)',
  'For a set of observations, mean $\\bar{x} = 8$ and standard deviation $\\sigma = 3$. Find the coefficient of dispersion (based on SD).',
  '<b>Coefficient of Dispersion:</b> $\\text{CD} = \\dfrac{\\sigma}{\\bar{x}} = \\dfrac{3}{8} = \\mathbf{0.375}$.<br>' +
  '<i>(If the question asks for Coefficient of Variation in %, multiply by 100: $CV = 37.5\\%$.)</i>'
)}

${ex(
  '5. Change of Origin & Scale on MD (SSC CGL 2023 Tier-II PYQ)',
  'If the mean deviation of $X$ from its mean is $m$, what is the mean deviation of $Y = aX + b$?',
  'Mean deviation is independent of the change of origin ($b$) and scales by the absolute value of the scale factor ($|a|$).<br>' +
  'Hence, $MD(Y) = \\mathbf{|a|\\cdot m}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick Check Before You Click Submit', [
  '<b>Sort first</b> before computing any $Q_k$, $D_k$, $P_k$, or Median.',
  '<b>Half of $(P_{75} - P_{25})$</b> = Semi-interquartile range = <b>Quartile Deviation (QD)</b>.',
  '<b>Best measure for open-end classes:</b> Quartile Deviation ($QD$).',
  '<b>MD is minimum</b> when taken from <b>Median</b>; <b>$\\sum(x_i - A)^2$ is minimum</b> at <b>Mean</b>.',
  '<b>Normal distribution ratio:</b> $QD : MD : SD = 10 : 12 : 15$ ($6QD = 5MD = 4SD$).',
  '<b>Origin & scale:</b> $D(aX+b) = |a|\\,D(X)$ and $\\text{Var}(aX+b) = a^2\\,\\text{Var}(X)$. Never leave a negative dispersion!',
  '<b>Consistency comparison:</b> Lower <b>CV</b> = more consistent / uniform / stable.',
])}

{{CTA}}`
