import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL Data Interpretation (796 PYQs): tables, pie charts, bar/line/mixed graphs, and histograms using fraction-to-percent shortcuts, base-shift averaging, and option elimination.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude (DI)', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'Table, Pie Chart, Bar Chart, Mixed Charts, Line Chart, Histogram & Frequency Polygon',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '796 MCQs — Table (671), Pie (51), Bar (39), Mixed (26), Line (5), Histogram (4)'],
  ['Core Skills', 'Percentage change, central angle ↔ %, weighted/deviation average, ratio simplification'],
  ['Top Traps', 'Wrong base in "A is what % of B" vs "% more/less than B", units (₹000 / lakhs / crores), reading total vs subset'],
])}
${MAP('Data Interpretation Concept Map', `<svg viewBox="0 0 680 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11">
  <defs>
    <marker id="di-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="42" width="120" height="46" rx="8" fill="#1e293b" stroke="#0f172a"/>
  <text x="70" y="62" text-anchor="middle" fill="#ffffff" font-weight="bold">Data Interpretation</text>
  <text x="70" y="77" text-anchor="middle" fill="#cbd5e1" font-size="9.5">796 SSC PYQs</text>

  <line x1="130" y1="65" x2="170" y2="25" stroke="#475569" stroke-width="1.3" marker-end="url(#di-map-arr)"/>
  <line x1="130" y1="65" x2="170" y2="65" stroke="#475569" stroke-width="1.3" marker-end="url(#di-map-arr)"/>
  <line x1="130" y1="65" x2="170" y2="105" stroke="#475569" stroke-width="1.3" marker-end="url(#di-map-arr)"/>

  <rect x="174" y="8" width="142" height="34" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="245" y="23" text-anchor="middle" fill="#1e3a8a" font-weight="bold">Tables (671 PYQs)</text>
  <text x="245" y="36" text-anchor="middle" fill="#1e40af" font-size="9">84% of SSC DI questions</text>

  <rect x="174" y="48" width="142" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="245" y="63" text-anchor="middle" fill="#14532d" font-weight="bold">Pie Charts (51 PYQs)</text>
  <text x="245" y="76" text-anchor="middle" fill="#166534" font-size="9">100% = 360 deg (1% = 3.6 deg)</text>

  <rect x="174" y="88" width="142" height="34" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="245" y="103" text-anchor="middle" fill="#78350f" font-weight="bold">Bar / Line / Mixed (70)</text>
  <text x="245" y="116" text-anchor="middle" fill="#92400e" font-size="9">Trends, gap, growth rate</text>

  <line x1="316" y1="25" x2="365" y2="65" stroke="#475569" stroke-width="1.3" marker-end="url(#di-map-arr)"/>
  <line x1="316" y1="65" x2="365" y2="65" stroke="#475569" stroke-width="1.3" marker-end="url(#di-map-arr)"/>
  <line x1="316" y1="105" x2="365" y2="65" stroke="#475569" stroke-width="1.3" marker-end="url(#di-map-arr)"/>

  <rect x="370" y="32" width="145" height="66" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="442" y="51" text-anchor="middle" fill="#0f172a" font-weight="bold">4 Speed Engines</text>
  <text x="442" y="66" text-anchor="middle" fill="#334155" font-size="9.5">• Base-shift Average</text>
  <text x="442" y="79" text-anchor="middle" fill="#334155" font-size="9.5">• Fraction ↔ % Table</text>
  <text x="442" y="92" text-anchor="middle" fill="#334155" font-size="9.5">• Ratio &amp; Growth Cancel</text>

  <line x1="515" y1="65" x2="545" y2="65" stroke="#475569" stroke-width="1.3" marker-end="url(#di-map-arr)"/>

  <rect x="549" y="42" width="121" height="46" rx="8" fill="#fae8ff" stroke="#a855f7"/>
  <text x="609" y="62" text-anchor="middle" fill="#581c87" font-weight="bold">Histogram (4)</text>
  <text x="609" y="77" text-anchor="middle" fill="#6b21a8" font-size="9">Class intervals &amp; freq.</text>
</svg>`, 'Exam weightage across the six DI formats and the shared arithmetic toolkit.')}

<h3 data-sec="Speed Arithmetic Toolkit">1. Speed Arithmetic Toolkit</h3>
${C('DI is rarely conceptually hard—it is a <strong>calculation-speed test</strong>. Never compute full long division when ratio cancellation, deviation averaging, or fraction approximations give the unique option in 15 seconds.')}
${bento(
  span(6, F('A is what % of B?', '$\\dfrac{A}{B} \\times 100\\%$', 'Denominator is always the value after "of".')),
  span(6, F('% More / Less than B', '$\\dfrac{|A - B|}{B} \\times 100\\%$', 'Denominator is always the value after "than".')),
  span(6, F('Percentage Change (Growth)', '$\\dfrac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100\\%$', 'Divide by the earlier/base year value.')),
  span(6, F('Deviation Average Shortcut', '$\\bar{x} = a + \\dfrac{\\sum (x_i - a)}{n}$', 'Pick a clean middle base a; sum small signed offsets.')),
)}
${T(['Fraction', 'Percent', 'Fraction', 'Percent', 'Fraction', 'Percent'], [
  ['1/2', '50%', '1/6', '16.67%', '1/11', '9.09%'],
  ['1/3', '33.33%', '1/7', '14.28%', '1/12', '8.33%'],
  ['1/4', '25%', '1/8', '12.5%', '1/15', '6.67%'],
  ['1/5', '20%', '1/9', '11.11%', '1/16', '6.25%'],
  ['3/8', '37.5%', '5/8', '62.5%', '7/8', '87.5%'],
])}
${key('<strong>Option-first rule:</strong> Check the spread between MCQ options before calculating. If options are 18%, 22%, 26%, 31%, round aggressively (e.g., 498/2297 ≈ 500/2300 ≈ 21.7%). If options are 21.42%, 21.48%, 21.53%, compute to 3–4 significant digits.')}
${trap('Never swap <strong>"A is what % more than B"</strong> with <strong>"A is what % of B"</strong>. For A = 120, B = 100: A is 120% <em>of</em> B, but 20% <em>more than</em> B.')}

<h3 data-sec="Tables (671 PYQs)">2. Tables — The Dominant Format</h3>
${C('Over <strong>84%</strong> of SSC CGL DI questions are table-based. Typical asks: overall or row/column average, highest/lowest total or difference (e.g., unsold = production − sales), pass percentage (qualified ÷ appeared × 100), and ratio of row/column totals.')}
${bento(
  span(6, DEF('Row vs Column Sum', 'For <strong>difference of two averages</strong> with the same count n, compute (Sum₁ − Sum₂) ÷ n—subtract column-by-column first so big numbers cancel immediately!')),
  span(6, DEF('Unit Vigilance', 'Always check table headers for multipliers like <strong>(in ₹000)</strong>, <strong>(in lakhs)</strong>, or <strong>(in crores)</strong>. Ratios and percentages ignore common multipliers; absolute differences do not.')),
)}
${STEPS('5-Step Fast Table Scan', [
  '<strong>Read the question first</strong>—only touch the rows/columns the question actually asks for.',
  '<strong>Check units &amp; type</strong>: raw count vs percentage distribution vs ratio.',
  '<strong>For "overall average"</strong> across equal-size groups, average the group averages (no need to re-sum everything).',
  '<strong>For "highest average"</strong> with equal counts, just compare the <strong>row sums</strong>—skip dividing by n!',
  '<strong>For "least difference"</strong> (e.g., unsold = production − sales), compute row deltas mentally and eliminate obvious large gaps.',
])}

<h3 data-sec="Pie Charts (51 PYQs)">3. Pie Charts — Degree ↔ Percent</h3>
${C('A pie chart represents <strong>100% = 360°</strong> of a whole. Whenever a question gives two pie charts with different totals, <strong>never compare percentages directly</strong>—convert to actual values first.')}
${MAP('Pie Chart Conversion Wheel', `<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11">
  <circle cx="95" cy="78" r="56" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <path d="M95,78 L95,22 A56,56 0 0,1 151,78 Z" fill="#3b82f6" opacity="0.85"/>
  <path d="M95,78 L151,78 A56,56 0 0,1 112,131 Z" fill="#10b981" opacity="0.85"/>
  <path d="M95,78 L112,131 A56,56 0 0,1 45,105 Z" fill="#f59e0b" opacity="0.85"/>
  <path d="M95,78 L45,105 A56,56 0 0,1 95,22 Z" fill="#8b5cf6" opacity="0.75"/>
  <text x="122" y="57" text-anchor="middle" fill="#fff" font-weight="bold" font-size="10">25%</text>
  <text x="121" y="103" text-anchor="middle" fill="#fff" font-weight="bold" font-size="10">20%</text>
  <text x="76" y="114" text-anchor="middle" fill="#fff" font-weight="bold" font-size="10">20%</text>
  <text x="68" y="62" text-anchor="middle" fill="#fff" font-weight="bold" font-size="10">35%</text>
  <text x="95" y="149" text-anchor="middle" fill="#334155" font-size="10" font-weight="bold">Total = 100% = 360 deg</text>

  <rect x="200" y="20" width="200" height="50" rx="7" fill="#eff6ff" stroke="#2563eb"/>
  <text x="300" y="40" text-anchor="middle" fill="#1e3a8a" font-weight="bold">Percent to Degrees</text>
  <text x="300" y="58" text-anchor="middle" fill="#1e40af" font-size="10.5">theta = P x 3.6 = P x 18 / 5</text>

  <rect x="200" y="84" width="200" height="50" rx="7" fill="#ecfdf5" stroke="#16a34a"/>
  <text x="300" y="104" text-anchor="middle" fill="#14532d" font-weight="bold">Degrees to Percent</text>
  <text x="300" y="122" text-anchor="middle" fill="#166534" font-size="10.5">P% = theta x 5 / 18</text>

  <rect x="430" y="20" width="195" height="114" rx="7" fill="#f8fafc" stroke="#64748b"/>
  <text x="527" y="40" text-anchor="middle" fill="#0f172a" font-weight="bold">Instant Benchmarks</text>
  <text x="448" y="60" fill="#334155" font-size="10">1%  =   3.6 deg  |  5%  =  18 deg</text>
  <text x="448" y="78" fill="#334155" font-size="10">10% =  36 deg    | 12.5%=  45 deg</text>
  <text x="448" y="96" fill="#334155" font-size="10">20% =  72 deg    | 25%  =  90 deg</text>
  <text x="448" y="114" fill="#334155" font-size="10">50% = 180 deg    | 100% = 360 deg</text>
</svg>`, 'Multiply % by 18/5 to get degrees; multiply degrees by 5/18 to get %.')}
${bento(
  span(6, F('Ratio Inside One Pie Chart', '$\\text{Value}_A : \\text{Value}_B = \\%_A : \\%_B = \\theta_A : \\theta_B$', 'The grand total cancels completely!')),
  span(6, F('Central Angle Difference', '$\\Delta \\theta = (\\%_A - \\%_B) \\times 3.6^\\circ$', 'Do not compute actual values just to find angle gap.')),
)}
${trap('If a pie chart shows <strong>degrees</strong> and the question asks for a ratio or % difference, you do <strong>not</strong> need the total population/budget—only use the total when an absolute value is asked.')}

<h3 data-sec="Bar, Line &amp; Mixed Charts (70 PYQs)">4. Bar, Line &amp; Mixed Charts</h3>
${C('<strong>Bar charts (39 PYQs)</strong> compare discrete categories or multi-year groups. <strong>Line charts (5 PYQs)</strong> highlight trends and year-on-year growth. <strong>Mixed charts (26 PYQs)</strong> pair a pie/bar/line with a table—for example, total employees in a pie chart and male:female ratio in a table.')}
${MAP('Grouped Bar vs Line Trend Reading', `<svg viewBox="0 0 640 140" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10">
  <line x1="40" y1="110" x2="290" y2="110" stroke="#334155" stroke-width="1.4"/>
  <line x1="40" y1="18" x2="40" y2="110" stroke="#334155" stroke-width="1.4"/>
  <rect x="65" y="60" width="22" height="50" fill="#3b82f6"/>
  <rect x="90" y="42" width="22" height="68" fill="#93c5fd"/>
  <rect x="140" y="48" width="22" height="62" fill="#3b82f6"/>
  <rect x="165" y="32" width="22" height="78" fill="#93c5fd"/>
  <rect x="215" y="70" width="22" height="40" fill="#3b82f6"/>
  <rect x="240" y="55" width="22" height="55" fill="#93c5fd"/>
  <text x="88" y="124" text-anchor="middle" fill="#334155">Co. A</text>
  <text x="163" y="124" text-anchor="middle" fill="#334155">Co. B</text>
  <text x="238" y="124" text-anchor="middle" fill="#334155">Co. C</text>
  <text x="165" y="14" text-anchor="middle" fill="#0f172a" font-weight="bold">Grouped Bar: 2018 vs 2019</text>
  <rect x="195" y="128" width="8" height="8" fill="#3b82f6"/>
  <text x="206" y="136" fill="#475569" font-size="9">2018</text>
  <rect x="238" y="128" width="8" height="8" fill="#93c5fd"/>
  <text x="249" y="136" fill="#475569" font-size="9">2019</text>

  <line x1="360" y1="110" x2="610" y2="110" stroke="#334155" stroke-width="1.4"/>
  <line x1="360" y1="18" x2="360" y2="110" stroke="#334155" stroke-width="1.4"/>
  <polyline points="390,88 445,62 500,72 555,34 600,45" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <circle cx="390" cy="88" r="3.5" fill="#15803d"/>
  <circle cx="445" cy="62" r="3.5" fill="#15803d"/>
  <circle cx="500" cy="72" r="3.5" fill="#15803d"/>
  <circle cx="555" cy="34" r="3.5" fill="#15803d"/>
  <circle cx="600" cy="45" r="3.5" fill="#15803d"/>
  <text x="390" y="124" text-anchor="middle" fill="#334155">Y1</text>
  <text x="445" y="124" text-anchor="middle" fill="#334155">Y2</text>
  <text x="500" y="124" text-anchor="middle" fill="#334155">Y3</text>
  <text x="555" y="124" text-anchor="middle" fill="#334155">Y4</text>
  <text x="600" y="124" text-anchor="middle" fill="#334155">Y5</text>
  <text x="485" y="14" text-anchor="middle" fill="#0f172a" font-weight="bold">Line Chart: Steepest Slope = Max Gap</text>
</svg>`, 'For bar gaps between two years, add signed differences per company. For line charts, steepest upward segment gives max absolute rise.')}
${VS(['Absolute Increase', 'Percentage Increase'], [
  ['Looks at New − Old', 'Looks at (New − Old) ÷ Old × 100%'],
  ['Largest gap wins even on a big base', 'A small rise on a tiny base can win!'],
])}

<h3 data-sec="Histogram &amp; Frequency Polygon (4 PYQs)">5. Histogram &amp; Frequency Polygon</h3>
${C('Unlike a bar chart, a <strong>histogram</strong> has <strong>no gaps</strong> between bars because the x-axis represents continuous class intervals (e.g., 10–20, 20–30). A <strong>frequency polygon</strong> joins the midpoints (class marks) of the tops of consecutive bars.')}
${MAP('Histogram and Frequency Polygon', `<svg viewBox="0 0 640 135" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10">
  <line x1="60" y1="108" x2="430" y2="108" stroke="#334155" stroke-width="1.4"/>
  <line x1="60" y1="16" x2="60" y2="108" stroke="#334155" stroke-width="1.4"/>
  <rect x="100" y="72" width="60" height="36" fill="#dbeafe" stroke="#2563eb"/>
  <rect x="160" y="38" width="60" height="70" fill="#bfdbfe" stroke="#2563eb"/>
  <rect x="220" y="24" width="60" height="84" fill="#93c5fd" stroke="#2563eb"/>
  <rect x="280" y="54" width="60" height="54" fill="#bfdbfe" stroke="#2563eb"/>
  <rect x="340" y="84" width="60" height="24" fill="#dbeafe" stroke="#2563eb"/>
  <polyline points="70,108 130,72 190,38 250,24 310,54 370,84 430,108" fill="none" stroke="#dc2626" stroke-width="2"/>
  <circle cx="130" cy="72" r="3" fill="#dc2626"/>
  <circle cx="190" cy="38" r="3" fill="#dc2626"/>
  <circle cx="250" cy="24" r="3" fill="#dc2626"/>
  <circle cx="310" cy="54" r="3" fill="#dc2626"/>
  <circle cx="370" cy="84" r="3" fill="#dc2626"/>
  <text x="100" y="122" text-anchor="middle" fill="#334155">10</text>
  <text x="160" y="122" text-anchor="middle" fill="#334155">20</text>
  <text x="220" y="122" text-anchor="middle" fill="#334155">30</text>
  <text x="280" y="122" text-anchor="middle" fill="#334155">40</text>
  <text x="340" y="122" text-anchor="middle" fill="#334155">50</text>
  <text x="400" y="122" text-anchor="middle" fill="#334155">60</text>
  <rect x="460" y="24" width="165" height="82" rx="7" fill="#f8fafc" stroke="#64748b"/>
  <text x="542" y="42" text-anchor="middle" fill="#0f172a" font-weight="bold">Key Formulas</text>
  <text x="472" y="61" fill="#334155" font-size="9.5">Class Mark = (L + U) / 2</text>
  <text x="472" y="78" fill="#334155" font-size="9.5">Bar Area = Freq. (equal width)</text>
  <text x="472" y="95" fill="#334155" font-size="9.5">Area(Polygon) = Area(Histogram)</text>
</svg>`, 'Polygon endpoints touch the x-axis at the midpoints of the zero-frequency classes just outside the histogram.')}
${key('For SSC CGL questions like <em>"percentage of workers earning less than ₹400"</em>, simply add the heights (frequencies) of all bars to the left of 400 and divide by the sum of all bar heights.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Table — Overall Average (SSC CGL 2025)', 'Weekly fuel usage (litres):<br>Truck 1: Mon 18, Tue 20, Wed 22, Thu 21, Fri 19.<br>Truck 2: Mon 25, Tue 24, Wed 26, Thu 23, Fri 24.<br>What is the overall average daily fuel usage for both trucks?', 'Use deviation averaging! Truck 1 (base 20): offsets (−2, 0, +2, +1, −1) sum to 0 ⇒ avg = <strong>20 L</strong>.<br>Truck 2 (base 24): offsets (+1, 0, +2, −1, 0) sum to +2 ⇒ avg = 24 + 2/5 = <strong>24.4 L</strong>.<br>Equal days (5 each) ⇒ overall average = (20 + 24.4) / 2 = <strong>22.2 L</strong>.')}
${ex('2. Table — Monthly Average (SSC CGL 2025)', 'Sales of Q (in ₹000): Jan 65, Feb 68, Mar 62, Apr 64. What are the average monthly sales of Q?', 'Pick base = 65. Offsets: (0, +3, −3, −1) ⇒ sum = −1.<br>Avg = 65 + (−1)/4 = <strong>64.75</strong> (i.e., <strong>₹64,750</strong>). Check the ₹000 header!')}
${ex('3. Table — Highest Average Shortcut (SSC CGL 2025)', 'Units sold in Jan, Feb, Mar: Product A (100, 120, 110), B (90, 85, 95), C (150, 160, 155). Which product had the highest average units sold?', 'Same number of months (3), so skip dividing by 3. Row sums: A = 330, B = 270, C = <strong>465</strong> ⇒ <strong>Product C</strong> (avg = 155).')}
${ex('4. Pie Chart — Central Angle to Count (SSC CGL Archetype)', 'A pie chart shows 1,800 graduate students across institutes. Institute X occupies 72°. How many students are in Institute X?', '72° / 360° = <strong>1/5 = 20%</strong>. Students in X = (1/5) × 1,800 = <strong>360 students</strong>.')}
${ex('5. Mixed Chart — Pie + Ratio Table (SSC CGL Archetype)', 'Total employees = 2,000. Company D has 22% of employees in the pie chart. Table gives Male : Female in Company D = 6 : 5. Find the number of male employees in Company D.', 'Employees in D = 22% of 2,000 = <strong>440</strong>.<br>Male share = 6 / (6 + 5) = 6/11 ⇒ Males = (6/11) × 440 = 6 × 40 = <strong>240</strong>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before clicking submit on any DI MCQ', [
  'Did I read the <strong>unit header</strong> (₹000, lakhs, crores, thousands, or %)?',
  'Did I use the <strong>correct denominator</strong> ("of B" vs "more/less than B")?',
  'For Pie Charts: did I use <strong>1% = 3.6° = 18/5 deg</strong> (and never mix % from two different totals)?',
  'For equal-count averages: did I try <strong>deviation average</strong> or compare <strong>sums directly</strong>?',
  'For Histograms: did I include the correct boundary class for "less than X" / "at least X"?',
])}
{{CTA}}`
