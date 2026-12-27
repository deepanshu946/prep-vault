import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Poverty Estimation in India: Foster–Greer–Thorbecke (FGT) class (Headcount P₀, Poverty Gap P₁, Squared Poverty Gap P₂), Sen axioms (Focus, Monotonicity, Transfer), Indian Poverty Committees (Alagh 1979, Lakdawala 1993, Tendulkar 2009 implicit prices & MRP, Rangarajan 2014 MMRP), Reference Periods (URP vs MRP vs MMRP), NITI Aayog National MPI (2023 Progress Review), and official poverty underestimation biases.',
  refs: ['Planning Commission Expert Group Reports (Tendulkar 2009, Rangarajan 2014)', 'NITI Aayog National MPI Progress Review 2023', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Absolute vs relative poverty, FGT poverty indices (P0 headcount, P1 poverty gap, P2 squared poverty gap), Sen axioms (focus, monotonicity, Pigou–Dalton transfer, subgroup decomposability), Indian poverty committees (Dandekar-Rath 1971, Alagh 1979, Lakdawala 1993, Tendulkar 2009, Rangarajan 2014), NSSO recall periods (URP, MRP, MMRP), NITI Aayog National Multidimensional Poverty Index (MPI 2023: 3 dimensions, 12 indicators, 24.85% → 14.96%), underestimation biases in official poverty ratio',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '4 (2 MCQ · 1 MSQ · 1 NAT)'],
  ['Weightage', 'Guaranteed calculation + committee unit (~2% of JAM EN)'],
  ['Top Subtopics', 'FGT Squared Poverty Gap NAT (1) · Tendulkar Committee & Official Bias (2) · NITI Aayog MPI 2023 (1)'],
  ['Frequent Traps', 'FGT divides by TOTAL population N (not just poor q!) · Tendulkar (2009) introduced implicit prices + MRP · National MPI has 12 indicators (vs 10 in Global MPI)'],
])}

${MAP('Big-Picture Concept Map — Poverty Measurement & Indian Estimation', `<svg id="pov-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="pov-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="154" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="85" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. FGT Indices (Pα)</text>
  <text x="85" y="58" text-anchor="middle" font-size="8.6" fill="#0c4a6e">P₀ = q/N (Incidence)</text>
  <text x="85" y="74" text-anchor="middle" font-size="8.6" fill="#0c4a6e">P₁ = Poverty Gap (Depth)</text>
  <text x="85" y="90" text-anchor="middle" font-size="8.6" fill="#0c4a6e">P₂ = Squared Gap (Sev.)</text>
  <text x="85" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">Only P₂ passes Transfer!</text>

  <line x1="162" y1="74" x2="184" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#pov-arr)"/>

  <rect x="188" y="20" width="156" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="266" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">2. Indian Committees</text>
  <text x="266" y="58" text-anchor="middle" font-size="8.6" fill="#78350f">Alagh (79): 2400/2100 kcal</text>
  <text x="266" y="74" text-anchor="middle" font-size="8.6" fill="#78350f">Lakdawala (93): State CPI</text>
  <text x="266" y="90" text-anchor="middle" font-size="8.6" fill="#78350f">Tendulkar (09): MRP + Imp. P</text>
  <text x="266" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">Rangarajan (14): MMRP</text>

  <line x1="344" y1="74" x2="366" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#pov-arr)"/>

  <rect x="370" y="20" width="146" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="443" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">3. National MPI (2023)</text>
  <text x="443" y="58" text-anchor="middle" font-size="8.6" fill="#14532d">Alkire–Foster (M₀ = H·A)</text>
  <text x="443" y="74" text-anchor="middle" font-size="8.6" fill="#14532d">3 Dim · 12 Indicators</text>
  <text x="443" y="90" text-anchor="middle" font-size="8.6" fill="#14532d">Cutoff k ≥ 1/3 (33.33%)</text>
  <text x="443" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">24.85% → 14.96%</text>

  <line x1="516" y1="74" x2="538" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#pov-arr)"/>

  <rect x="542" y="20" width="130" height="108" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="607" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">4. Measurement Traps</text>
  <text x="607" y="58" text-anchor="middle" font-size="8.6" fill="#881337">URP vs MRP vs MMRP</text>
  <text x="607" y="74" text-anchor="middle" font-size="8.6" fill="#881337">NSSO vs NAS gap</text>
  <text x="607" y="90" text-anchor="middle" font-size="8.6" fill="#881337">Missing homeless</text>
  <text x="607" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#9f1239">Outdated price weights</text>
</svg>`, 'Complete framework from FGT poverty axioms to India\'s official expenditure committees and NITI Aayog\'s Multidimensional Poverty Index.')}

<h3 data-sec="1. Foster–Greer–Thorbecke (FGT) Class & Sen Axioms">1. FGT Poverty Indices ($P_0, P_1, P_2$) &amp; Axioms</h3>
${bento(
  span(12, F('General FGT Poverty Formula (Poverty Line Z, Total Pop N, Poor Count q)', '$P_\\alpha = \\frac{1}{N} \\sum_{i=1}^{q} \\left(\\frac{Z - y_i}{Z}\\right)^\\alpha \\quad\\text{where } y_1 \\le y_2 \\le \\dots \\le y_q < Z$', 'Sum ONLY over the $q$ poor households ($y_i < Z$), but ALWAYS divide by TOTAL population $N$!')),
  span(4, F('Headcount Ratio ($\\alpha = 0$)', '$P_0 = H = \\frac{q}{N}$', 'Measures <b>incidence</b> only')),
  span(4, F('Poverty Gap Ratio ($\\alpha = 1$)', '$P_1 = \\frac{1}{N}\\sum_{i=1}^q \\frac{Z - y_i}{Z}$', 'Measures <b>depth</b> (budget to eradicate)')),
  span(4, F('Squared Poverty Gap ($\\alpha = 2$)', '$P_2 = \\frac{1}{N}\\sum_{i=1}^q \\left(\\frac{Z - y_i}{Z}\\right)^2$', 'Measures <b>severity</b> (inequality among poor)'))
)}

${MATRIX(['Sen Poverty Axiom', 'Meaning', 'Headcount ($P_0$)', 'Poverty Gap ($P_1$)', 'Squared Gap ($P_2$)'], [
  ['<b>Focus Axiom</b>', 'Invariant to income changes of the non-poor ($y_j \\ge Z$)', 'Yes', 'Yes', 'Yes'],
  ['<b>Weak Monotonicity</b>', 'Fall in a poor person\'s income strictly raises poverty', '<b>NO!</b>', 'Yes', 'Yes'],
  ['<b>Pigou–Dalton Transfer</b>', 'Transfer from poorer to less-poor (both remain poor) raises poverty', '<b>NO!</b>', '<b>NO!</b>', '<b>YES!</b>'],
  ['<b>Subgroup Decomposability</b>', 'Overall $P_\\alpha$ = pop-weighted sum of regional $P_\\alpha$', 'Yes', 'Yes', 'Yes'],
])}

<div style="margin:10px 0;">
<svg id="pov-fgt" viewBox="0 0 680 118" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="102" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Visualizing the FGT Poverty Gap for Each Household i (Poverty Line Z)</text>
  <line x1="40" y1="88" x2="640" y2="88" stroke="#475569" stroke-width="1.2"/>
  <line x1="40" y1="44" x2="640" y2="44" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3"/>
  <text x="636" y="39" text-anchor="end" font-size="8.8" font-weight="700" fill="#dc2626">Poverty Line Z</text>
  <!-- Poor bars + shaded gaps -->
  <rect x="66" y="72" width="44" height="16" fill="#0284c7"/><rect x="66" y="44" width="44" height="28" fill="rgba(225,29,72,0.20)" stroke="#e11d48" stroke-dasharray="2,2"/>
  <rect x="130" y="64" width="44" height="24" fill="#0284c7"/><rect x="130" y="44" width="44" height="20" fill="rgba(225,29,72,0.20)" stroke="#e11d48" stroke-dasharray="2,2"/>
  <rect x="194" y="54" width="44" height="34" fill="#0284c7"/><rect x="194" y="44" width="44" height="10" fill="rgba(225,29,72,0.20)" stroke="#e11d48" stroke-dasharray="2,2"/>
  <!-- Non-poor bars -->
  <rect x="278" y="36" width="44" height="52" fill="#16a34a"/>
  <rect x="342" y="28" width="44" height="60" fill="#16a34a"/>
  <text x="152" y="102" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be123c">Poor (y &lt; Z): contribute (Z − y)/Z</text>
  <text x="332" y="102" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">Non-Poor (y ≥ Z): contribute 0</text>
  <text x="518" y="68" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">Always divide by TOTAL N!</text>
  <text x="518" y="82" text-anchor="middle" font-size="8.2" fill="#475569">0 ≤ P₂ ≤ P₁ ≤ P₀ ≤ 1</text>
</svg>
</div>

<h3 data-sec="2. Official Poverty Estimation Committees in India">2. Evolution of Poverty Committees in India</h3>
${MATRIX(['Committee &amp; Year', 'Norm / Methodology', 'Recall Period', 'Key Innovation / Poverty Line'], [
  ['<b>Alagh Committee</b> (1979)', 'Calorie-based: <b>2400 kcal (Rural) / 2100 kcal (Urban)</b> per person/day', 'URP (30-day)', 'First official Planning Commission poverty line; linked calories to MPCE.'],
  ['<b>Lakdawala Committee</b> (1993)', 'Retained Alagh calorie basket; updated with state-specific CPI-AL &amp; CPI-IW', 'URP (30-day)', 'Discontinued NAS-adjustment scaling; created state-specific poverty lines.'],
  ['<b>Tendulkar Committee</b> (2009)<br/><i>(JAM EN 2023 Q08!)</i>', '<b>Moved away from calorie norm</b>; uniform basket including private health &amp; education; <b>implicit prices</b> from NSSO quantity &amp; value data', '<b>MRP</b> (first time!)', '2011–12 line: <b>₹816/mo (R) / ₹1,000/mo (U)</b>; All-India poverty = <b>21.9%</b> (2011–12).'],
  ['<b>Rangarajan Committee</b> (2014)', 'Separate rural/urban baskets (2155/2090 kcal + protein + fat + non-food)', '<b>MMRP</b>', '2011–12 line: <b>₹972/mo (R) / ₹1,407/mo (U)</b>; All-India poverty = <b>29.5%</b> (higher than Tendulkar).'],
])}

${DEF('NSSO Recall Periods (URP vs MRP vs MMRP)', '• <b>URP (Uniform Reference Period):</b> All consumption items recalled over the past <b>30 days</b>.<br/>• <b>MRP (Mixed Reference Period — Tendulkar):</b> <b>365 days</b> for 5 infrequent non-food items (clothing, footwear, durables, education, institutional medical) + <b>30 days</b> for all other items.<br/>• <b>MMRP (Modified Mixed Reference Period — Rangarajan):</b> <b>7 days</b> for perishable food items (fruits, vegetables, meat, eggs, spices, pan/tobacco), <b>365 days</b> for 5 low-frequency items, and <b>30 days</b> for the rest.')}

<h3 data-sec="3. NITI Aayog National Multidimensional Poverty Index (MPI)">3. NITI Aayog National MPI (Progress Review 2023)</h3>
${C('Built on the <b>Alkire–Foster</b> methodology with <b>3 equally weighted dimensions (1/3 each)</b> and <b>12 indicators</b> (10 Global MPI indicators + 2 India-specific indicators: <b>Maternal Health</b> and <b>Bank Account</b>). A household is multidimensionally poor if its weighted deprivation score $c_i \\ge 1/3$ ($33.33\\%$).')}

${bento(
  span(6, F('MPI Index Identity (Alkire–Foster)', '$\\mathrm{MPI} = H \\times A$', '$H$ = Headcount Ratio (% poor); $A$ = Intensity (avg. deprivation score among poor)')),
  span(6, F('National MPI 2023 Progress (NFHS-4 → NFHS-5)', '$H: 24.85\\% \\;(2015\\text{–}16) \\;\\longrightarrow\\; 14.96\\% \\;(2019\\text{–}21)$', '<b>13.5 crore (135 million)</b> people exited multidimensional poverty!'))
)}

<div style="margin:10px 0;">
<svg id="pov-mpi" viewBox="0 0 680 126" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="212" height="110" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
  <text x="114" y="27" text-anchor="middle" font-size="9.8" font-weight="700" fill="#9f1239">Health (Weight: 1/3)</text>
  <text x="20" y="47" font-size="8.5" fill="#881337">• Nutrition (1/6)</text>
  <text x="20" y="65" font-size="8.5" fill="#881337">• Child &amp; Adolescent Mortality (1/12)</text>
  <text x="20" y="83" font-size="8.5" font-weight="700" fill="#be123c">• Maternal Health (1/12)*</text>
  <text x="20" y="103" font-size="8" fill="#64748b">(*India-specific addition)</text>

  <rect x="234" y="8" width="212" height="110" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="340" y="27" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0369a1">Education (Weight: 1/3)</text>
  <text x="246" y="50" font-size="8.5" fill="#0c4a6e">• Years of Schooling (1/6)</text>
  <text x="246" y="70" font-size="8.5" fill="#0c4a6e">• School Attendance (1/6)</text>
  <text x="246" y="96" font-size="8.2" fill="#0369a1">2023 Review: Rural H fell</text>
  <text x="246" y="110" font-size="8.2" font-weight="700" fill="#0369a1">32.59% → 19.28% (fastest!)</text>

  <rect x="460" y="8" width="212" height="110" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="566" y="27" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">Standard of Living (1/3)</text>
  <text x="472" y="46" font-size="8.4" fill="#14532d">• Cooking Fuel · Sanitation (1/21 ea)</text>
  <text x="472" y="62" font-size="8.4" fill="#14532d">• Drinking Water · Electricity</text>
  <text x="472" y="78" font-size="8.4" fill="#14532d">• Housing · Assets</text>
  <text x="472" y="96" font-size="8.4" font-weight="700" fill="#166534">• Bank Account (1/21)*</text>
  <text x="472" y="111" font-size="8" fill="#475569">7 indicators × 1/21 = 1/3</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="pov-bias" viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="340" y="24" text-anchor="middle" font-size="9.8" font-weight="700" fill="#92400e">Why Official Indian Poverty Ratios Can Be Underestimated (JAM EN 2021 Q06)</text>
  <text x="24" y="44" font-size="8.6" fill="#78350f">1. <b>Exclusion of homeless &amp; institutional populations:</b> NSSO household surveys only sample dwellings/households.</text>
  <text x="24" y="61" font-size="8.6" fill="#78350f">2. <b>Price index &amp; basket lag:</b> Official CPI updates understate rapid inflation in private healthcare, education &amp; urban rent.</text>
  <text x="24" y="78" font-size="8.6" fill="#78350f">3. <b>Intra-household inequality &amp; recall bias:</b> Equal sharing assumed inside households; switching URP → MRP/MMRP lowers measured H.</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Squared Poverty Gap Ratio $P_2$ Calculation (JAM EN 2022 Q42 — NAT style)',
  'Suppose 10 households have MPCE (in ₹): $800, 1000, 1200, 1400, 1800, 2100, 2400, 2800, 3200, 4000$. Given poverty line $Z = 2000$, compute (a) Headcount $P_0$, (b) Poverty Gap $P_1$, and (c) Squared Poverty Gap $P_2$.',
  'Poor households ($y_i < 2000$): $q = 5$ out of $N = 10$. Normalized gaps $g_i = (2000 - y_i)/2000$:<br/>• $y_1 = 800 \\implies g_1 = 0.6$, $g_1^2 = 0.36$<br/>• $y_2 = 1000 \\implies g_2 = 0.5$, $g_2^2 = 0.25$<br/>• $y_3 = 1200 \\implies g_3 = 0.4$, $g_3^2 = 0.16$<br/>• $y_4 = 1400 \\implies g_4 = 0.3$, $g_4^2 = 0.09$<br/>• $y_5 = 1800 \\implies g_5 = 0.1$, $g_5^2 = 0.01$<br/>Sums: $\\sum g_i = 1.9$, $\\sum g_i^2 = 0.87$. Divide by $N = 10$: $P_0 = \\mathbf{0.50}$, $P_1 = \\mathbf{0.19}$, $P_2 = \\mathbf{0.087}$.')}

${ex('2. Tendulkar Committee Innovations (JAM EN 2023 Q08)',
  'Which committee for the first time recommended (i) using implicit prices derived from quantity &amp; value data in NSSO CES to compute/update poverty lines, and (ii) using Mixed Reference Period (MRP)?',
  'The <b>Suresh Tendulkar Committee (2009)</b>. (Alagh 1979 &amp; Lakdawala 1993 used URP and calorie norms; Rangarajan 2014 shifted further to MMRP.)')}

${ex('3. NITI Aayog National MPI Progress Review 2023 (JAM EN 2024 Q40 — MSQ)',
  'State the key verified headline findings of NITI Aayog\'s <i>National Multidimensional Poverty Index: A Progress Review 2023</i>.',
  '• India\'s MPI headcount fell from <b>24.85% (2015–16) to 14.96% (2019–21)</b> — a decline of <b>9.89 percentage points</b>.<br/>• <b>13.5 crore (135 million)</b> people escaped multidimensional poverty.<br/>• Rural areas saw the steepest drop (<b>32.59% → 19.28%</b>), outpacing urban decline (8.65% → 5.27%).<br/>• <b>Uttar Pradesh</b> registered the largest absolute decline in number of poor (3.43 crore), followed by Bihar and Madhya Pradesh; MPI value halved from 0.117 to 0.066.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>FGT Golden Rule:</b> $P_\\alpha = \\frac{1}{N}\\sum_{i=1}^q \\left(\\frac{Z-y_i}{Z}\\right)^\\alpha$ — ALWAYS divide by TOTAL population $N$, never by $q$!',
  '<b>Ordering &amp; Axioms:</b> $0 \\le P_2 \\le P_1 \\le P_0 \\le 1$. Only $P_2$ satisfies ALL THREE Sen axioms (Focus, Monotonicity, and Pigou–Dalton Transfer).',
  '<b>Committee Match:</b> Alagh (1979, 2400/2100 kcal) · Lakdawala (1993, state CPI) · <b>Tendulkar (2009, implicit prices + MRP)</b> · Rangarajan (2014, MMRP).',
  '<b>National MPI (NITI Aayog):</b> 3 dimensions (1/3 each), <b>12 indicators</b> (adds Maternal Health &amp; Bank Account), cutoff $k = 1/3$, $H$ fell <b>24.85% → 14.96%</b>.',
  '<b>URP vs MRP vs MMRP:</b> Switching from URP (30-day) to MRP/MMRP captures more food/non-food spending and typically yields a <b>lower</b> headcount poverty ratio.',
])}
{{CTA}}`
