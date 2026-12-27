import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Paper-II revision for Data Collection, Classification, Frequency Distributions, and Diagrammatic Presentation (Histogram, Polygon, Ogive, Bar & Pie).',
  refs: ['S.C. Gupta & V.K. Kapoor — Fundamentals of Statistics', 'NCERT Class XI Statistics for Economics', 'SSC CGL Tier-II Paper-II PYQs 2017–2026'],
  scope: 'Primary vs Secondary Data, Questionnaires & Interviews, Sampling vs Census, Classification, Frequency Distributions (Sturges Rule, Boundaries, Relative & Cumulative Frequency), Histograms, Frequency Polygons, Ogives, Bar & Pie Charts',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '40 MCQs (39 frequency-distributions, 1 sampling-vs-census)'],
  ['Focus', 'Class boundaries, Sturges rule, relative/cumulative frequency, primary vs secondary data, histogram vs ogive'],
  ['Traps', 'Inclusive vs exclusive boundaries, unequal class-width histogram heights (frequency density), less-than vs more-than ogive'],
])}

${MAP('Data Presentation & Collection Concept Map', `<svg id="dp-map-svg" viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="dp-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="38" width="142" height="54" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="79" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">1. Data Collection</text>
  <text x="79" y="77" text-anchor="middle" font-size="9.5" fill="#334155">Primary vs Secondary</text>

  <line x1="150" y1="65" x2="178" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#dp-map-arr)"/>

  <rect x="180" y="38" width="144" height="54" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="252" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">2. Classification</text>
  <text x="252" y="77" text-anchor="middle" font-size="9.5" fill="#334155">One-way, Two-way, Tabular</text>

  <line x1="324" y1="65" x2="352" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#dp-map-arr)"/>

  <rect x="354" y="38" width="150" height="54" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="429" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#713f12">3. Frequency Table</text>
  <text x="429" y="77" text-anchor="middle" font-size="9.5" fill="#334155">Sturges, Limits, CF, RF</text>

  <line x1="504" y1="65" x2="532" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#dp-map-arr)"/>

  <rect x="534" y="38" width="138" height="54" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="603" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">4. Graphs &amp; Charts</text>
  <text x="603" y="77" text-anchor="middle" font-size="9.5" fill="#334155">Histogram, Ogive, Bar, Pie</text>

  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#64748b">SSC Paper-II Pattern: ~97% of questions come from Steps 1, 3, and 4 (definitions, NOT-true traps, boundaries, Sturges rule).</text>
</svg>`, 'End-to-end statistical data presentation pipeline tested in SSC CGL Tier-II Paper-II.')}

<h3 data-sec="Data Collection: Primary vs Secondary">1. Data Collection: Primary vs Secondary</h3>
${C('SSC frequently asks <b>which is NOT</b> a secondary source, a good questionnaire trait, or a verification check for secondary data. Lock down the distinctions below.')}

${VS(
  'Primary Data',
  [
    'Collected first-hand by the investigator for a specific inquiry.',
    'Sources: Direct personal interviews, indirect oral investigation, mailed questionnaires, schedules filled by enumerators, local correspondents.',
    'More reliable, accurate, and tailored; higher cost, time, and effort.',
  ],
  'Secondary Data',
  [
    'Already collected and published/unpublished by someone else.',
    'Sources: Census reports, RBI bulletins, newspapers, journals, government publications, trade records.',
    'Cheaper and faster; must be scrutinized before use.',
  ]
)}

${T(
  ['Aspect', 'Good Questionnaire / Schedule Trait', 'Before Using Secondary Data (Must Verify)'],
  [
    ['Design / Source', 'Short, simple, unambiguous, logical order of questions', 'Reliability of the collecting agency & methodology'],
    ['Bias / Suitability', 'Avoid leading, loaded, or personal/embarrassing questions', 'Suitability to the current study objective & definitions'],
    ['Answers / Accuracy', 'Use objective/multiple-choice options where possible; no double-barrelled items', 'Adequacy, accuracy, time period & units of measurement'],
    ['Scope', 'Include a polite covering letter & clear instructions', 'Need NOT verify: investigator’s personal background or printing cost'],
  ]
)}

${key('<b>Questionnaire vs Schedule:</b> A <i>questionnaire</i> is filled by the <b>respondent</b> (mailed/online). A <i>schedule</i> is filled by a trained <b>enumerator</b> interviewing the respondent.')}
${trap('A <b>structured interview</b> uses a fixed, predetermined set of questions in the same order. It is NOT flexible/open-ended like an unstructured interview.')}

<h3 data-sec="Sampling vs Census">2. Sampling vs Census</h3>
${C('When studying a population of size $N$, you can either enumerate every unit (<b>Census</b>) or a representative subset of size $n$ (<b>Sample</b>).')}

${T(
  ['Feature', 'Census (Complete Enumeration)', 'Sample Survey'],
  [
    ['Coverage', 'Every single unit of the population is studied', 'Only a selected fraction (subset) is studied'],
    ['Cost & Time', 'Very high cost, time-consuming, large staff needed', 'Lower cost, faster results, manageable fieldwork'],
    ['Error Type', 'Zero sampling error; higher non-sampling error', 'Has sampling error; lower non-sampling error'],
    ['Best Used When', 'Population is small or 100% accuracy is required (e.g., Decennial Census)', 'Population is large, infinite, or testing is destructive (e.g., blood test, bulb life)'],
  ]
)}

<h3 data-sec="Classification & Tabulation">3. Classification & Tabulation</h3>
${C('Classification arranges raw data into homogeneous groups based on a common characteristic before tabulation.')}

${MATRIX(
  'Types of Classification',
  ['Basis', 'Meaning', 'Example'],
  [
    ['Geographical (Spatial)', 'Based on area, state, country, region', 'Population by Indian states'],
    ['Chronological (Temporal)', 'Based on time (years, quarters, months)', 'GDP growth 2018–2026'],
    ['Qualitative (Attribute)', 'Based on non-measurable qualities (gender, literacy)', 'Employed vs Unemployed'],
    ['Quantitative (Numerical)', 'Based on measurable values (height, marks, income)', 'Marks in intervals 0–10, 10–20'],
    ['One-way Classification', 'Data classified by 1 attribute / factor', 'Students by gender'],
    ['Two-way Classification', 'Data classified simultaneously by 2 factors', 'Students by gender and stream'],
  ]
)}

${C('<b>Key Tabulation Rule:</b> A good statistical table has a Table Number, concise Title, <b>Stub</b> (row headings), <b>Caption</b> (column headings), Body (numerical entries), Headnote (units), Footnote, and Source note.')}

<h3 data-sec="Frequency Distributions & Formulas">4. Frequency Distributions & Formulas</h3>
${C('An <b>ungrouped</b> (discrete) frequency distribution pairs each exact value with its count—best when the number of distinct values is small. A <b>grouped</b> (continuous) frequency distribution groups values into class intervals.')}

${bento(
  span(6, F('Sturges Rule (Number of Classes)', '$k = 1 + 3.322 \\log_{10} N$', 'Round to nearest integer')),
  span(6, F('Class Width (Interval Size)', '$h = \\frac{\\text{Range}}{k} = \\frac{X_{\\max} - X_{\\min}}{k}$', 'Also called class size')),
  span(6, F('Class Mark (Mid-point)', '$x_i = \\frac{\\text{LCL} + \\text{UCL}}{2} = \\frac{\\text{LCB} + \\text{UCB}}{2}$', 'Same for limits & boundaries')),
  span(6, F('Relative Frequency', '$RF_i = \\frac{f_i}{N}$', 'Sum of all RF = 1 (or 100%)')),
  span(6, F('Correction Factor (Inclusive → Exclusive)', '$d = \\frac{\\text{LCL}_{i+1} - \\text{UCL}_i}{2}$', 'Usually $d = 0.5$ for integer data')),
  span(6, F('Frequency Density (Unequal Widths)', '$FD_i = \\frac{f_i}{h_i}$', 'Height of histogram rectangle')),
)}

${VS(
  'Inclusive Method (e.g., 60–62, 63–65)',
  [
    'Both lower and upper class limits are included in the class.',
    'Gaps exist between consecutive classes (62 to 63).',
    'Convert to exclusive boundaries using $d = 0.5$: <b>59.5–62.5</b>, <b>62.5–65.5</b>.',
    'Used mainly for discrete data (counts, integer scores).',
  ],
  'Exclusive Method (e.g., 60–70, 70–80)',
  [
    'Upper limit is excluded and becomes the next class’s lower limit.',
    'Continuous — no gap between consecutive classes.',
    'Class limits are already equal to class boundaries.',
    'Standard form for continuous data and drawing histograms/ogives.',
  ]
)}

${key('<b>Cumulative Frequency (CF):</b> <i>Less-than CF</i> adds frequencies from the <b>top down</b> (ends at $N$). <i>More-than CF</i> adds from the <b>bottom up</b> (starts at $N$).')}
${trap('For class interval <b>60–62</b> (inclusive integer classes), the class <i>boundaries</i> are <b>59.5 and 62.5</b>, NOT 60 and 62. And the class width is $62.5 - 59.5 = 3$, NOT $62 - 60 = 2$!')}

<h3 data-sec="Graphical Presentation: Histogram & Polygon">5. Graphical Presentation: Histogram & Frequency Polygon</h3>
${C('A <b>Histogram</b> uses adjacent rectangles with <b>no gaps</b> between them (continuous variable). A <b>Frequency Polygon</b> joins the mid-points (class marks) of the tops of the rectangles with straight lines, anchored to the x-axis at one class mark before the first and one after the last.')}

${MAP('Histogram Overlaid with Frequency Polygon', `<svg id="dp-hist-svg" viewBox="0 0 680 210" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="dp-hist-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="70" y1="170" x2="620" y2="170" stroke="#334155" stroke-width="1.5" marker-end="url(#dp-hist-ax)"/>
  <line x1="70" y1="170" x2="70" y2="20" stroke="#334155" stroke-width="1.5" marker-end="url(#dp-hist-ax)"/>
  <text x="628" y="174" font-size="10.5" font-weight="600" fill="#334155">Class</text>
  <text x="58" y="24" text-anchor="end" font-size="10.5" font-weight="600" fill="#334155">Freq</text>

  <!-- Horizontal gridlines -->
  <line x1="70" y1="140" x2="580" y2="140" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="70" y1="110" x2="580" y2="110" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="70" y1="80" x2="580" y2="80" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="70" y1="50" x2="580" y2="50" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>

  <text x="62" y="174" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
  <text x="62" y="143" text-anchor="end" font-size="9.5" fill="#64748b">5</text>
  <text x="62" y="113" text-anchor="end" font-size="9.5" fill="#64748b">10</text>
  <text x="62" y="83" text-anchor="end" font-size="9.5" fill="#64748b">15</text>
  <text x="62" y="53" text-anchor="end" font-size="9.5" fill="#64748b">20</text>

  <!-- Bars: widths 70px each starting at x=140 -->
  <rect x="140" y="134" width="70" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <rect x="210" y="98" width="70" height="72" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.4"/>
  <rect x="280" y="50" width="70" height="120" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
  <rect x="350" y="86" width="70" height="84" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.4"/>
  <rect x="420" y="128" width="70" height="42" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>

  <!-- Bar frequency labels -->
  <text x="175" y="156" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">6</text>
  <text x="245" y="138" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">12</text>
  <text x="315" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">20 (Mode)</text>
  <text x="385" y="132" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">14</text>
  <text x="455" y="153" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">7</text>

  <!-- Frequency Polygon -->
  <polyline points="105,170 175,134 245,98 315,50 385,86 455,128 525,170" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="105" cy="170" r="3.5" fill="#dc2626"/>
  <circle cx="175" cy="134" r="3.5" fill="#dc2626"/>
  <circle cx="245" cy="98" r="3.5" fill="#dc2626"/>
  <circle cx="315" cy="50" r="4" fill="#dc2626"/>
  <circle cx="385" cy="86" r="3.5" fill="#dc2626"/>
  <circle cx="455" cy="128" r="3.5" fill="#dc2626"/>
  <circle cx="525" cy="170" r="3.5" fill="#dc2626"/>

  <!-- X-axis class boundaries -->
  <text x="140" y="185" text-anchor="middle" font-size="9.5" fill="#475569">10</text>
  <text x="210" y="185" text-anchor="middle" font-size="9.5" fill="#475569">20</text>
  <text x="280" y="185" text-anchor="middle" font-size="9.5" fill="#475569">30</text>
  <text x="350" y="185" text-anchor="middle" font-size="9.5" fill="#475569">40</text>
  <text x="420" y="185" text-anchor="middle" font-size="9.5" fill="#475569">50</text>
  <text x="490" y="185" text-anchor="middle" font-size="9.5" fill="#475569">60</text>

  <!-- Legend -->
  <rect x="465" y="22" width="13" height="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1"/>
  <text x="484" y="31" font-size="9.5" fill="#334155">Histogram (area ∝ freq)</text>
  <line x1="465" y1="45" x2="478" y2="45" stroke="#dc2626" stroke-width="2.2"/>
  <text x="484" y="48" font-size="9.5" fill="#334155">Frequency Polygon</text>
</svg>`, 'Total area under the frequency polygon equals the total area of the histogram rectangles. The Mode is located graphically from the highest rectangle of a histogram.')}

<h3 data-sec="Cumulative Frequency Curves (Ogives)">6. Cumulative Frequency Curves (Ogives)</h3>
${C('An <b>Ogive</b> plots cumulative frequency against class boundaries. The <b>Less-than Ogive</b> rises from left to right (uses upper boundaries); the <b>More-than Ogive</b> falls from left to right (uses lower boundaries). Their intersection directly gives the <b>Median</b> on the x-axis.')}

${MAP('Less-than & More-than Ogives Intersecting at the Median', `<svg id="dp-ogive-svg" viewBox="0 0 680 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="dp-ogive-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="80" y1="168" x2="590" y2="168" stroke="#334155" stroke-width="1.5" marker-end="url(#dp-ogive-ax)"/>
  <line x1="80" y1="168" x2="80" y2="20" stroke="#334155" stroke-width="1.5" marker-end="url(#dp-ogive-ax)"/>
  <text x="598" y="172" font-size="10.5" font-weight="600" fill="#334155">Boundary</text>
  <text x="68" y="24" text-anchor="end" font-size="10.5" font-weight="600" fill="#334155">CF</text>

  <!-- Y ticks -->
  <text x="72" y="172" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
  <text x="72" y="106" text-anchor="end" font-size="9.5" fill="#64748b">N/2 = 30</text>
  <text x="72" y="40" text-anchor="end" font-size="9.5" fill="#64748b">N = 60</text>

  <!-- Gridlines -->
  <line x1="80" y1="102" x2="540" y2="102" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="80" y1="36" x2="540" y2="36" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>

  <!-- Less-than Ogive (Blue, rising) -->
  <polyline points="110,168 180,155 250,130 320,102 390,62 460,44 530,36" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="110" cy="168" r="3" fill="#2563eb"/>
  <circle cx="180" cy="155" r="3" fill="#2563eb"/>
  <circle cx="250" cy="130" r="3" fill="#2563eb"/>
  <circle cx="320" cy="102" r="4.5" fill="#7c3aed" stroke="#fff" stroke-width="1.2"/>
  <circle cx="390" cy="62" r="3" fill="#2563eb"/>
  <circle cx="460" cy="44" r="3" fill="#2563eb"/>
  <circle cx="530" cy="36" r="3" fill="#2563eb"/>

  <!-- More-than Ogive (Green, falling) -->
  <polyline points="110,36 180,49 250,74 320,102 390,142 460,160 530,168" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="110" cy="36" r="3" fill="#16a34a"/>
  <circle cx="180" cy="49" r="3" fill="#16a34a"/>
  <circle cx="250" cy="74" r="3" fill="#16a34a"/>
  <circle cx="390" cy="142" r="3" fill="#16a34a"/>
  <circle cx="460" cy="160" r="3" fill="#16a34a"/>
  <circle cx="530" cy="168" r="3" fill="#16a34a"/>

  <!-- Median drop line -->
  <line x1="320" y1="102" x2="320" y2="168" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="320" y="185" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">Median = 35</text>

  <!-- X ticks -->
  <text x="110" y="184" text-anchor="middle" font-size="9.5" fill="#475569">10</text>
  <text x="180" y="184" text-anchor="middle" font-size="9.5" fill="#475569">20</text>
  <text x="250" y="184" text-anchor="middle" font-size="9.5" fill="#475569">30</text>
  <text x="390" y="184" text-anchor="middle" font-size="9.5" fill="#475569">40</text>
  <text x="460" y="184" text-anchor="middle" font-size="9.5" fill="#475569">50</text>
  <text x="530" y="184" text-anchor="middle" font-size="9.5" fill="#475569">60</text>

  <!-- Labels -->
  <text x="470" y="30" font-size="9.5" font-weight="600" fill="#1d4ed8">Less-than Ogive (rising)</text>
  <text x="440" y="155" font-size="9.5" font-weight="600" fill="#15803d">More-than Ogive (falling)</text>
</svg>`, 'Graphical rule: Histogram → Mode. Ogive (intersection at N/2) → Median, Quartiles (N/4, 3N/4), and Percentiles.')}

<h3 data-sec="Bar Chart vs Pie Chart">7. Bar Chart vs Pie Chart (1D & 2D Diagrams)</h3>
${C('Use a <b>Bar Chart</b> (1D diagram, equal gaps between bars) to compare discrete categories by length/height. Use a <b>Pie Chart</b> (2D circular diagram) to show parts of a whole where central angle $\\theta_i = \\frac{f_i}{N} \\times 360^\\circ$.')}

${MAP('Visual Comparison: Bar Chart vs Pie Chart', `<svg id="dp-barpie-svg" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Left: Bar Chart -->
  <text x="170" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Bar Chart (Discrete Gaps)</text>
  <line x1="45" y1="145" x2="310" y2="145" stroke="#334155" stroke-width="1.4"/>
  <line x1="45" y1="145" x2="45" y2="35" stroke="#334155" stroke-width="1.4"/>
  <rect x="65" y="75" width="42" height="70" rx="2" fill="#2563eb"/>
  <rect x="128" y="45" width="42" height="100" rx="2" fill="#16a34a"/>
  <rect x="191" y="95" width="42" height="50" rx="2" fill="#ca8a04"/>
  <rect x="254" y="115" width="42" height="30" rx="2" fill="#dc2626"/>
  <text x="86" y="160" text-anchor="middle" font-size="9.5" fill="#334155">Cat A</text>
  <text x="149" y="160" text-anchor="middle" font-size="9.5" fill="#334155">Cat B</text>
  <text x="212" y="160" text-anchor="middle" font-size="9.5" fill="#334155">Cat C</text>
  <text x="275" y="160" text-anchor="middle" font-size="9.5" fill="#334155">Cat D</text>
  <text x="86" y="69" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e3a8a">28%</text>
  <text x="149" y="39" text-anchor="middle" font-size="9.5" font-weight="600" fill="#14532d">40%</text>
  <text x="212" y="89" text-anchor="middle" font-size="9.5" font-weight="600" fill="#713f12">20%</text>
  <text x="275" y="109" text-anchor="middle" font-size="9.5" font-weight="600" fill="#991b1b">12%</text>

  <!-- Divider -->
  <line x1="340" y1="20" x2="340" y2="168" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,4"/>

  <!-- Right: Pie Chart (cx=460, cy=96, r=58) -->
  <text x="510" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Pie Chart (Total = 360°)</text>
  <!-- A: 28% (100.8 deg), start 0 deg (460,38) -> (517.0, 106.9) -->
  <path d="M460,96 L460,38 A58,58 0 0,1 517.0,106.9 Z" fill="#2563eb" stroke="#fff" stroke-width="1.5"/>
  <!-- B: 40% (144 deg), end 244.8 deg -> (407.5, 120.7) -->
  <path d="M460,96 L517.0,106.9 A58,58 0 0,1 407.5,120.7 Z" fill="#16a34a" stroke="#fff" stroke-width="1.5"/>
  <!-- C: 20% (72 deg), end 316.8 deg -> (420.3, 53.7) -->
  <path d="M460,96 L407.5,120.7 A58,58 0 0,1 420.3,53.7 Z" fill="#ca8a04" stroke="#fff" stroke-width="1.5"/>
  <!-- D: 12% (43.2 deg), end 360 deg -> (460,38) -->
  <path d="M460,96 L420.3,53.7 A58,58 0 0,1 460,38 Z" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>

  <!-- Pie Legend -->
  <rect x="540" y="55" width="11" height="11" rx="2" fill="#2563eb"/>
  <text x="556" y="64" font-size="9.5" fill="#334155">Cat A: 28% (101°)</text>
  <rect x="540" y="76" width="11" height="11" rx="2" fill="#16a34a"/>
  <text x="556" y="85" font-size="9.5" fill="#334155">Cat B: 40% (144°)</text>
  <rect x="540" y="97" width="11" height="11" rx="2" fill="#ca8a04"/>
  <text x="556" y="106" font-size="9.5" fill="#334155">Cat C: 20% (72°)</text>
  <rect x="540" y="118" width="11" height="11" rx="2" fill="#dc2626"/>
  <text x="556" y="127" font-size="9.5" fill="#334155">Cat D: 12% (43°)</text>
</svg>`, 'Conversion shortcut: 1% = 3.6° in a pie chart. Multiply percentage by 3.6 to get the sector angle in 2 seconds.')}

${T(
  ['Diagram', 'Dimensionality', 'Best Used For', 'Key SSC Fact'],
  [
    ['Bar / Multiple Bar', '1D (length only)', 'Comparing discrete categories', 'Width is arbitrary; equal gaps between bars'],
    ['Pie Chart', '2D (area / angle)', 'Component share of a single total', 'Sector angle = (value / total) × 360°'],
    ['Histogram', '2D (area ∝ freq)', 'Continuous frequency distribution', 'No gaps; used to locate Mode graphically'],
    ['Frequency Polygon', 'Line graph', 'Comparing 2+ distributions together', 'Area equals histogram area'],
    ['Ogive', 'Cumulative curve', 'Finding Median & Quartiles', 'Intersection of less-than & more-than = Median'],
    ['Lorenz Curve', 'Cumulative % curve', 'Measuring inequality / dispersion', 'Further from line of equality = more inequality'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Sturges Rule — Number of Classes (SSC CGL 2025 T2P2)',
  'Usually, the formula to determine the number of classes $k$ for $N$ observations is given by?',
  'By <b>Sturges Rule</b>: $k = 1 + 3.322 \\log_{10} N$. For example, if $N = 100$, then $k = 1 + 3.322(2) = 7.644 \\approx 8$ classes.'
)}

${ex(
  '2. Class Boundaries of an Inclusive Interval (SSC CGL 2023 T2P2)',
  'What are the class boundaries for the class interval <b>60–62</b> in an inclusive frequency distribution of integer scores?',
  'Correction factor $d = \\frac{63 - 62}{2} = 0.5$.<br>Lower Class Boundary = $60 - 0.5 = \\mathbf{59.5}$.<br>Upper Class Boundary = $62 + 0.5 = \\mathbf{62.5}$.<br>Class width = $62.5 - 59.5 = 3$.'
)}

${ex(
  '3. Relative Frequency & Pie Angle',
  'In a class of $N = 80$ students, 18 students score in the interval 40–50. Find the relative frequency and corresponding pie-chart angle.',
  '$RF = \\frac{f}{N} = \\frac{18}{80} = \\mathbf{0.225}$ (or $22.5\\%$).<br>Pie angle = $0.225 \\times 360^\\circ = \\mathbf{81^\\circ}$.'
)}

${ex(
  '4. Primary vs Secondary Data (SSC CGL 2025 T2P2)',
  'Which of the following is NOT a secondary source of data: (A) Census report, (B) RBI bulletin, (C) Direct personal interview by the researcher, (D) Published journal?',
  '<b>(C) Direct personal interview by the researcher.</b> Collecting fresh data directly from respondents is a <i>primary</i> source; the others are pre-existing published sources.'
)}

${ex(
  '5. Two-Way Classification (SSC CGL 2023 T2P2)',
  'In two-way classification, how many factors affect the values of the response variable?',
  '<b>Two (2) factors</b> simultaneously (e.g., classifying employees by both <i>department</i> and <i>gender</i>). A contingency table is the standard two-way tabular format.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam-hall verification', [
  'Sturges rule: $k = 1 + 3.322 \\log_{10} N$ (always check base-10 log).',
  'Inclusive to exclusive boundary: subtract $0.5$ from LCL, add $0.5$ to UCL (for integer gaps of 1).',
  'Relative frequency = $f_i / N$; always sums to 1 (or 100%).',
  'Histogram with unequal class widths: plot <b>frequency density</b> ($f_i / h_i$), not raw frequency.',
  'Graphical location: Histogram → <b>Mode</b>; intersecting Ogives → <b>Median</b>.',
  'Pie chart conversion: multiply percentage by $3.6^\\circ$ (e.g., 25% = 90°).',
  'Primary data = first-hand (questionnaire by respondent, schedule by enumerator); Secondary = already published.',
  'Structured interview = fixed questions & order; Questionnaire = short, unbiased, no leading questions.',
])}

{{CTA}}`
