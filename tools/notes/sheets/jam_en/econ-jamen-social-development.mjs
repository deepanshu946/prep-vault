import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Social Development, Human Capital & Inequality in India: UNDP Human Development Index (HDI geometric mean, IHDI, GII, GDI), Inequality metrics (Lorenz curve, Gini coefficient, Palma ratio, Atkinson index), NITI Aayog SDG India Index 2023–24 (SDG 10 Reduced Inequalities), State of Inequality in India Report (2022), Mid-Day Meal / PM POSHAN, RTE 2009, NEP 2020, and Health indicators (IMR, MMR, TFR).',
  refs: ['UNDP Human Development Report Technical Notes', 'NITI Aayog SDG India Index 2023–24', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Human Development Index (HDI post-2010 geometric mean, dimension index normalization), IHDI, GDI & GII, Lorenz curve, Gini coefficient & Palma ratio, NITI Aayog SDG India Index 2023–24 & SDG 10 indicators, State of Inequality in India Report (2022), Mid-Day Meal Scheme (Tamil Nadu origin, 1995 national launch, PM POSHAN), education indicators (GER, literacy, RTE 2009, NEP 2020), health indicators (IMR, MMR, TFR, NFHS-5, Ayushman Bharat)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '4 (2 MCQ · 1 MSQ · 1 NAT)'],
  ['Weightage', 'High-scoring Development + Policy unit (~2% of JAM EN)'],
  ['Top Subtopics', 'HDI Geometric Mean NAT (1) · SDG 10 & Inequality Report (2) · Mid-Day Meal Scheme (1)'],
  ['Frequent Traps', 'Post-2010 HDI uses GEOMETRIC mean (cube root), NOT arithmetic mean · Mid-Day Meal first started in Tamil Nadu · Wealth inequality >> Income inequality'],
])}

${MAP('Big-Picture Concept Map — Social Development, Human Capital & Inequality', `<svg id="sd-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="sd-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="154" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="85" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. UNDP HDI Suite</text>
  <text x="85" y="58" text-anchor="middle" font-size="8.6" fill="#0c4a6e">HDI = ∛(Iₕ · Iₑ · Iᵧ)</text>
  <text x="85" y="74" text-anchor="middle" font-size="8.6" fill="#0c4a6e">Health: Life Exp (20–85)</text>
  <text x="85" y="90" text-anchor="middle" font-size="8.6" fill="#0c4a6e">Edu: MYS &amp; EYS</text>
  <text x="85" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">Income: ln(GNI pc PPP)</text>

  <line x1="162" y1="74" x2="184" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-arr)"/>

  <rect x="188" y="20" width="152" height="108" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="264" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">2. Inequality Metrics</text>
  <text x="264" y="58" text-anchor="middle" font-size="8.6" fill="#881337">Lorenz Curve &amp; Gini G</text>
  <text x="264" y="74" text-anchor="middle" font-size="8.6" fill="#881337">Palma = Top 10% / Bot 40%</text>
  <text x="264" y="90" text-anchor="middle" font-size="8.6" fill="#881337">Kuznets Inverted-U</text>
  <text x="264" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#9f1239">State of Inequality (2022)</text>

  <line x1="340" y1="74" x2="362" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-arr)"/>

  <rect x="366" y="20" width="148" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="440" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">3. Education &amp; Nutrition</text>
  <text x="440" y="58" text-anchor="middle" font-size="8.6" fill="#14532d">Mid-Day Meal (TN → 1995)</text>
  <text x="440" y="74" text-anchor="middle" font-size="8.6" fill="#14532d">PM POSHAN (2021)</text>
  <text x="440" y="90" text-anchor="middle" font-size="8.6" fill="#14532d">RTE Act 2009 (Art 21A)</text>
  <text x="440" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">NEP 2020 (5+3+3+4)</text>

  <line x1="514" y1="74" x2="536" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-arr)"/>

  <rect x="540" y="20" width="132" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="606" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">4. Health &amp; SDGs</text>
  <text x="606" y="58" text-anchor="middle" font-size="8.6" fill="#78350f">TFR = 2.0 (NFHS-5)</text>
  <text x="606" y="74" text-anchor="middle" font-size="8.6" fill="#78350f">IMR, MMR, Stunting</text>
  <text x="606" y="90" text-anchor="middle" font-size="8.6" fill="#78350f">Ayushman Bharat (2018)</text>
  <text x="606" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">SDG 10 (NITI Aayog)</text>
</svg>`, 'Core pillars of human development, inequality measurement, and India\'s social sector programmes.')}

<h3 data-sec="1. UNDP Human Development Index (HDI) Methodology">1. UNDP Human Development Index (HDI)</h3>
${C('Conceived by <b>Mahbub ul Haq</b> and <b>Amartya Sen</b> (first published 1990). Since <b>2010</b>, UNDP aggregates the three normalized dimension indices using the <b>geometric mean</b> (penalizing unbalanced performance across dimensions, unlike the pre-2010 arithmetic mean).')}

${bento(
  span(6, F('Dimension Index Normalization', '$I_j = \\frac{\\text{Actual value} - \\text{Min value}}{\\text{Max value} - \\text{Min value}} \\in [0, 1]$', 'For GNI per capita (PPP USD), take natural logs: $\\frac{\\ln(y) - \\ln(100)}{\\ln(75000) - \\ln(100)}$')),
  span(6, F('Current UNDP HDI Formula (Post-2010)', '$\\mathrm{HDI} = \\big(I_{\\text{Health}} \\cdot I_{\\text{Education}} \\cdot I_{\\text{Income}}\\big)^{1/3}$', 'By AM–GM inequality, geometric mean $\\le$ arithmetic mean!'))
)}

${T(['HDI Dimension', 'Indicator(s)', 'UNDP Goalposts (Min – Max)', 'Notes'], [
  ['<b>Health</b>', 'Life expectancy at birth (years)', '20 – 85 years', 'Captures long and healthy life.'],
  ['<b>Education</b>', 'Mean Years of Schooling (MYS) &amp; Expected Years of Schooling (EYS)', 'MYS: 0 – 15 yrs · EYS: 0 – 18 yrs', '$I_{\\text{Edu}} = \\frac{I_{\\text{MYS}} + I_{\\text{EYS}}}{2}$ (arithmetic average of the two!).'],
  ['<b>Standard of Living</b>', 'GNI per capita (2017/2021 PPP USD)', 'USD 100 – USD 75,000', 'Logarithm reflects diminishing marginal utility of income.'],
  ['<b>Companion Indices</b>', 'IHDI · GDI · GII', 'IHDI $\\le$ HDI (equal only at zero inequality)', 'GII (Gender Inequality Index): lower = better; covers health, empowerment, labour market.'],
])}

<div style="margin:10px 0;">
<svg id="sd-hdi" viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="96" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">UNDP HDI Tiers &amp; Cutoff Benchmarks</text>
  <rect x="26" y="38" width="150" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48"/><text x="101" y="57" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">Low HD</text><text x="101" y="72" text-anchor="middle" font-size="8.5" fill="#881337">&lt; 0.550</text>
  <rect x="188" y="38" width="150" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="263" y="57" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">Medium HD (India)</text><text x="263" y="72" text-anchor="middle" font-size="8.5" fill="#78350f">0.550 – 0.699</text>
  <rect x="350" y="38" width="150" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="425" y="57" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">High HD</text><text x="425" y="72" text-anchor="middle" font-size="8.5" fill="#0c4a6e">0.700 – 0.799</text>
  <rect x="512" y="38" width="142" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="583" y="57" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">Very High HD</text><text x="583" y="72" text-anchor="middle" font-size="8.5" fill="#14532d">≥ 0.800</text>
  <text x="340" y="97" text-anchor="middle" font-size="8.4" fill="#475569">India sits in the Medium Human Development tier (~0.644 in HDR 2023–24, Rank 134/193).</text>
</svg>
</div>

<h3 data-sec="2. Inequality Measurement: Lorenz Curve, Gini & Palma Ratio">2. Inequality Measurement: Lorenz Curve, Gini &amp; Palma</h3>
${bento(
  span(6, F('Gini Coefficient (Lorenz Area)', '$G = \\frac{A}{A + B} = 2A \\in [0, 1]$', '$G = 0$: perfect equality; $G = 1$: complete inequality (one person holds all)')),
  span(6, F('Palma Ratio', '$\\text{Palma} = \\frac{\\text{Income share of Richest 10\\%}}{\\text{Income share of Poorest 40\\%}}$', 'Focuses on distribution tails; middle 50% share is empirically stable (~50%)'))
)}

<div style="margin:10px 0;">
<svg id="sd-lorenz" viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Lorenz Curve -->
  <g transform="translate(14,10)">
    <rect x="0" y="0" width="318" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="159" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Lorenz Curve &amp; Gini Coefficient (G = A / (A+B))</text>
    <rect x="46" y="26" width="214" height="78" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>
    <!-- Line of equality -->
    <line x1="46" y1="104" x2="260" y2="26" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4,2"/>
    <!-- Lorenz curve -->
    <path d="M46,104 Q165,98 260,26" fill="none" stroke="#e11d48" stroke-width="2.2"/>
    <path d="M46,104 L260,26 Q165,98 46,104 Z" fill="rgba(225,29,72,0.12)"/>
    <text x="148" y="66" font-size="10" font-weight="700" fill="#9f1239">A</text>
    <text x="205" y="92" font-size="10" font-weight="700" fill="#475569">B</text>
    <text x="153" y="117" text-anchor="middle" font-size="8.4" fill="#334155">Cumulative % of Population</text>
    <text x="22" y="68" text-anchor="middle" font-size="8" fill="#334155" transform="rotate(-90,22,68)">Cum % Income</text>
  </g>
  <!-- Right: State of Inequality in India & SDG 10 -->
  <g transform="translate(348,10)">
    <rect x="0" y="0" width="318" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="159" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Inequality in India: Key Report Facts</text>
    <text x="14" y="36" font-size="8.6" fill="#0f172a"><b>State of Inequality Report (May 2022, EAC-PM):</b></text>
    <text x="16" y="51" font-size="8.3" fill="#334155">• Monthly wage ₹25,000 puts a worker in <b>top 10%</b>.</text>
    <text x="16" y="65" font-size="8.3" fill="#334155">• Wealth concentration &gt;&gt; consumption/income Gini.</text>
    <text x="16" y="79" font-size="8.3" fill="#334155">• Urban inequality exceeds rural inequality (MPCE).</text>
    <text x="14" y="97" font-size="8.6" fill="#0369a1"><b>SDG India Index 2023–24 (SDG 10):</b></text>
    <text x="16" y="112" font-size="8.3" fill="#334155">• Tracks Gini, SC/ST/women representation &amp; crimes.</text>
  </g>
</svg>
</div>

<h3 data-sec="3. Education, Nutrition & Health Schemes in India">3. Social Sector Schemes &amp; Health Indicators</h3>
${MATRIX(['Programme / Policy', 'Launch / Origin', 'Core Provisions &amp; JAM EN Facts'], [
  ['<b>Mid-Day Meal Scheme</b><br/>(now <b>PM POSHAN</b>)', 'First in <b>Tamil Nadu</b> (Madras 1925; K. Kamaraj 1956); National launch <b>Aug 15, 1995</b>', 'Cooked nutritious meals for Classes I–VIII (plus Balvatika under PM POSHAN, 2021) in Govt/Govt-aided schools to boost enrolment, attendance, and nutrition.'],
  ['<b>Right to Education (RTE) Act</b>', '2009 (eff. Apr 1, 2010); 86th Amend. Art. 21A', 'Free and compulsory elementary education for ages <b>6–14 years</b>; 25% reservation in private unaided schools for EWS/disadvantaged groups.'],
  ['<b>National Education Policy (NEP)</b>', '2020 (Kasturirangan Comm.)', 'Replaces 10+2 with <b>5+3+3+4</b> structure; targets <b>50% Higher Ed GER by 2035</b> and 6% of GDP public spending on education.'],
  ['<b>Ayushman Bharat (PM-JAY)</b>', 'Sept 2018', '₹5 lakh/family/year cashless secondary &amp; tertiary health cover for bottom ~40% vulnerable families + Health &amp; Wellness Centres.'],
  ['<b>NITI Aayog SDG India Index 2023–24</b>', '4th Edition (July 2024)', 'Composite score <b>71</b> (up from 66 in 2020–21). <b>SDG 10 (Reduced Inequalities)</b> uses: household consumption Gini, SC/ST/women representation in Panchayats/Legislatures, transgender LFPR, crimes against SC/ST.'],
])}

<div style="margin:10px 0;">
<svg id="sd-health" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">Key Demographic &amp; Health Benchmarks in India (NFHS-5 / SRS)</text>
  <rect x="24" y="34" width="146" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="97" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">TFR = 2.0</text><text x="97" y="68" text-anchor="middle" font-size="8.2" fill="#14532d">Below replacement (2.1)</text>
  <rect x="184" y="34" width="146" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="257" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">IMR ~28 / 1,000</text><text x="257" y="68" text-anchor="middle" font-size="8.2" fill="#0c4a6e">Deaths &lt;1 yr per 1k live</text>
  <rect x="344" y="34" width="146" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="417" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">MMR ~97 / 1 lakh</text><text x="417" y="68" text-anchor="middle" font-size="8.2" fill="#78350f">Met NHP target (&lt;100)</text>
  <rect x="504" y="34" width="150" height="44" rx="6" fill="#ede9fe" stroke="#7c3aed"/><text x="579" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Sex Ratio 1020</text><text x="579" y="68" text-anchor="middle" font-size="8.2" fill="#4c1d95">NFHS-5 (943 in 2011 C.)</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Computing UNDP HDI from Normalized Dimension Indices (JAM EN 2021 Q43 — NAT)',
  'A country\'s normalized dimension indices are: Standard of living $= 0.4$, Education $= 0.2$, Health $= 0.8$. Following the current UNDP methodology, find the Human Development Index (HDI) rounded to 1 decimal place.',
  'Current UNDP methodology (post-2010) uses the <b>geometric mean</b>:<br/>$\\mathrm{HDI} = (0.4 \\times 0.2 \\times 0.8)^{1/3} = (0.064)^{1/3} = (0.4^3)^{1/3} =$ <b>0.4</b>.<br/><i>Trap check:</i> Arithmetic mean would wrongly give $(0.4 + 0.2 + 0.8)/3 = 0.467$!')}

${ex('2. Origin of Mid-Day Meal Scheme (JAM EN 2025 Q27)',
  'Mid-day meal scheme for Indian school children was first introduced in which Indian state?',
  '<b>Tamil Nadu</b> (originally in Madras Municipal Corporation in 1925 and scaled statewide by CM K. Kamaraj in 1956, later expanded as the Nutritious Meal Programme by M.G. Ramachandran in 1982, before the Central Government launched it nationwide on August 15, 1995).')}

${ex('3. SDG 10 Indicators in NITI Aayog SDG India Index 2023–24 (JAM EN 2026 Q39 — MSQ)',
  'Which indicators are used by NITI Aayog\'s SDG India Index 2023–24 to measure performance toward SDG 10 (Reduced Inequalities)?',
  'SDG 10 ("Reduced Inequalities") tracks <b>economic and social/political inequality indicators</b> such as the <b>Gini coefficient</b> of household consumption expenditure, representation of women and SC/ST in State Legislatures &amp; Panchayati Raj Institutions, labour force participation of transgender persons, and rate of crimes against SC/ST communities (NOT environmental emissions or GDP growth rate).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>HDI Formula (post-2010):</b> Geometric mean $(I_H \\cdot I_E \\cdot I_Y)^{1/3}$ — never average them arithmetically!',
  '<b>Mid-Day Meal Scheme:</b> First introduced in <b>Tamil Nadu</b>; national launch <b>1995</b>; renamed <b>PM POSHAN</b> in 2021.',
  '<b>Gini &amp; Lorenz:</b> $G = A/(A+B) = 2A \\in [0, 1]$; if Lorenz Curve 1 lies strictly inside Lorenz Curve 2 everywhere, Distribution 1 strictly Lorenz-dominates (lower inequality for all Pigou–Dalton measures).',
  '<b>Palma Ratio:</b> Share of top 10% divided by share of bottom 40%.',
  '<b>NFHS-5 Highlights:</b> India\'s TFR fell to <b>2.0</b> (below replacement level 2.1); MMR fell below 100 per 1 lakh live births.',
])}
{{CTA}}`
