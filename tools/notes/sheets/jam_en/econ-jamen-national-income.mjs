import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for National Income Accounting: circular flow, three equivalent GDP measurement methods (Production/GVA, Income, Expenditure), Domestic vs National & Market Price vs Factor Cost bridges, Personal & Disposable Income, Nominal vs Real GDP & Deflator, and Saving-Investment-Trade identities.',
  refs: ['N. Gregory Mankiw — Macroeconomics', 'Dornbusch, Fischer & Startz — Macroeconomics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Circular flow of income, value-added/income/expenditure methods of GDP, GDP vs GNP, NDP vs NNP, Market Price vs Factor Cost (NIT), Personal Income & Personal Disposable Income, nominal vs real GDP, GDP deflator & CAGR, what is excluded from GDP, sectoral saving-investment-CAB identities',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '10 (4 MCQ · 2 MSQ · 4 NAT)'],
  ['Weightage', 'Foundational Macroeconomics unit (~4–5% of JAM EN)'],
  ['Top Subtopics', 'National Income Bridges (5) · GDP Inclusions/Exclusions (3) · Real GDP & CAGR (2)'],
  ['Frequent Traps', 'NFIA sign (Receipts − Payments) · Used goods & transfers excluded · Foreigner rent in India = Indian GDP, foreign GNP'],
])}

${MAP('Big-Picture Concept Map — National Income Accounting System', `<svg id="ni-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ni-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="136" height="80" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="76" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">3 GDP Methods</text>
  <text x="76" y="72" text-anchor="middle" font-size="9" fill="#0c4a6e">1. Product (ΣGVA)</text>
  <text x="76" y="86" text-anchor="middle" font-size="9" fill="#0c4a6e">2. Income (W+R+i+π)</text>
  <text x="76" y="100" text-anchor="middle" font-size="9" fill="#0c4a6e">3. Expend (C+I+G+NX)</text>

  <line x1="144" y1="74" x2="174" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ni-arr)"/>

  <rect x="178" y="24" width="164" height="100" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="260" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">3 Conversion Bridges</text>
  <text x="260" y="63" text-anchor="middle" font-size="9" fill="#14532d">Gross − Dep = Net</text>
  <text x="260" y="80" text-anchor="middle" font-size="9" fill="#14532d">Domestic + NFIA = National</text>
  <text x="260" y="97" text-anchor="middle" font-size="9" fill="#14532d">MP − NIT = Factor Cost</text>
  <text x="260" y="114" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803d">NNP(FC) = National Income</text>

  <line x1="342" y1="74" x2="372" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ni-arr)"/>

  <rect x="376" y="16" width="138" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="445" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Household Income</text>
  <text x="445" y="51" text-anchor="middle" font-size="9" fill="#4c1d95">Private → Personal (PI)</text>
  <text x="445" y="63" text-anchor="middle" font-size="8.8" fill="#5b21b6">PDI = PI − Direct Tax</text>

  <rect x="376" y="82" width="138" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="445" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Real vs Nominal</text>
  <text x="445" y="117" text-anchor="middle" font-size="9" fill="#78350f">Deflator = Nom / Real</text>
  <text x="445" y="129" text-anchor="middle" font-size="8.8" fill="#92400e">CAGR &amp; Per Capita GDP</text>

  <line x1="514" y1="43" x2="540" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#ni-arr)"/>
  <line x1="514" y1="109" x2="540" y2="86" stroke="#475569" stroke-width="1.4" marker-end="url(#ni-arr)"/>

  <rect x="544" y="34" width="128" height="80" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="608" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Macro Identities</text>
  <text x="608" y="74" text-anchor="middle" font-size="9" fill="#881337">Sp + Sg = I + NX</text>
  <text x="608" y="90" text-anchor="middle" font-size="9" fill="#881337">(S − I) + (T − G) = NX</text>
  <text x="608" y="105" text-anchor="middle" font-size="8.5" fill="#be123c">Twin Deficits Link</text>
</svg>`, 'Complete accounting structure linking the 3 GDP methods, conversion bridges, household disposable income, and sectoral macro identities.')}

<h3 data-sec="1. Three Equivalent Methods of Measuring GDP">1. Three Equivalent Methods of Measuring GDP</h3>
${C('<b>Gross Domestic Product (GDP)</b> is the market value of all <b>final</b> goods and services produced <b>within the domestic territory</b> of a country during a given year, regardless of the producer\'s nationality.')}

${bento(
  span(6, F('Expenditure Method', '$GDP_{MP} = C + I + G + (X - M)$', '$I$ = gross fixed capital formation + inventory change + new housing')),
  span(6, F('Product / Value-Added Method', '$GDP_{MP} = \\sum (\\text{Gross Output} - \\text{Intermediate Cons.})$', 'Avoids double-counting; $GVA_{BP} + \\text{Net Product Taxes} = GDP_{MP}$')),
  span(12, F('Income Method', '$NDP_{FC} = \\text{Compensation of Employees} + \\text{Operating Surplus (Rent + Interest + Profit)} + \\text{Mixed Income}$', 'Add Depreciation + NIT to reach $GDP_{MP}$'))
)}

<div style="margin:10px 0;">
<svg id="ni-bridges" viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ni-arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="660" height="110" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="27" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">The 3-Step National Income Conversion Ladder</text>
  <!-- Box 1 -->
  <rect x="24" y="42" width="122" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="85" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">GDP (MP)</text>
  <text x="85" y="76" text-anchor="middle" font-size="8.5" fill="#0c4a6e">C + I + G + X − M</text>
  <!-- Arrow 1 -->
  <line x1="146" y1="64" x2="196" y2="64" stroke="#0369a1" stroke-width="1.6" marker-end="url(#ni-arr2)"/>
  <text x="171" y="55" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">+ NFIA</text>
  <!-- Box 2 -->
  <rect x="200" y="42" width="116" height="44" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="258" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">GNP (MP)</text>
  <text x="258" y="76" text-anchor="middle" font-size="8.5" fill="#4c1d95">Gross National</text>
  <!-- Arrow 2 -->
  <line x1="316" y1="64" x2="366" y2="64" stroke="#0369a1" stroke-width="1.6" marker-end="url(#ni-arr2)"/>
  <text x="341" y="55" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">− Dep</text>
  <!-- Box 3 -->
  <rect x="370" y="42" width="116" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="428" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">NNP (MP)</text>
  <text x="428" y="76" text-anchor="middle" font-size="8.5" fill="#78350f">Net National</text>
  <!-- Arrow 3 -->
  <line x1="486" y1="64" x2="536" y2="64" stroke="#0369a1" stroke-width="1.6" marker-end="url(#ni-arr2)"/>
  <text x="511" y="55" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">− NIT</text>
  <!-- Box 4 -->
  <rect x="540" y="42" width="118" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="599" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">NNP (FC)</text>
  <text x="599" y="76" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">= National Income</text>
  <text x="340" y="108" text-anchor="middle" font-size="8.8" fill="#475569">NFIA = Factor Receipts from Abroad − Factor Payments to Abroad   |   NIT = Indirect Taxes − Subsidies</text>
</svg>
</div>

<h3 data-sec="2. Included vs Excluded in GDP (JAM EN Favorites)">2. What Is Included vs Excluded from GDP</h3>
${VS(
  'INCLUDED in GDP',
  ['Newly constructed houses (counted in <b>Investment $I$</b>, NOT consumption).', 'Imputed rent of owner-occupied housing.', 'Brokerage/commission fees on sale of used goods or financial assets (current service).', 'Rent/profits earned by a <b>foreign citizen inside India</b> (part of Indian GDP, foreign GNP).', 'Unsold inventory additions produced in the current year (counted in $I$).'],
  'EXCLUDED from GDP',
  ['Sale of <b>second-hand / used goods</b> (e.g., buying a 50-year-old house — JAM EN 2025 Q19).', 'Pure financial transactions (buying stocks, bonds, mutual funds).', '<b>Transfer payments</b> (pensions, scholarships, unemployment doles — no production).', 'Intermediate goods (avoid double-counting) and non-market household chores.', 'Illegal/underground activities (smuggling, fake currency transport — JAM EN 2021 Q30).']
)}

<h3 data-sec="3. Personal Income, Disposable Income & Real GDP">3. Personal Income, GDP Deflator &amp; Sectoral Identities</h3>
${bento(
  span(12, F('Personal &amp; Disposable Income Chain', '$\\text{Personal Income (PI)} = \\text{Private Income} - \\text{Corporate Tax} - \\text{Retained Earnings} \\quad;\\quad \\text{PDI} = \\text{PI} - \\text{Household Direct Taxes}$', 'Or from NI: $\\text{PI} = \\text{NI} - \\text{Undist. Corp Profits} - \\text{Corp Tax} - \\text{Net Int. Paid by HH} + \\text{Transfers}$')),
  span(6, F('GDP Deflator (Paasche Index)', '$\\text{GDP Deflator} = \\frac{\\text{Nominal GDP}}{\\text{Real GDP}} \\times 100 = \\frac{\\sum P_t Q_t}{\\sum P_0 Q_t} \\times 100$', 'Current-year quantity weights; covers ALL domestic output')),
  span(6, F('Compound Annual Growth Rate (CAGR)', '$g = \\left(\\frac{y_T}{y_0}\\right)^{1/T} - 1 \\approx \\frac{\\ln(y_T/y_0)}{T}$', 'Per-capita growth: $g_{Y/N} \\approx g_Y - g_N$')),
  span(12, F('Open-Economy Saving–Investment Identity', '$\\underbrace{(Y - T - C)}_{S_{\\text{private}}} + \\underbrace{(T - G)}_{S_{\\text{public}}} = I + NX \\iff (S - I) = NX = \\text{CAB}$', 'If $S < I$, country runs a trade deficit ($NX < 0$) financed by net capital inflows'))
)}

<div style="margin:10px 0;">
<svg id="ni-circ" viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="8" width="320" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="170" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Leakages = Injections Equilibrium</text>
  <rect x="26" y="40" width="128" height="68" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.3"/>
  <text x="90" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">Leakages (Outflows)</text>
  <text x="90" y="74" text-anchor="middle" font-size="9" fill="#881337">• Private Saving (S)</text>
  <text x="90" y="88" text-anchor="middle" font-size="9" fill="#881337">• Net Taxes (T)</text>
  <text x="90" y="102" text-anchor="middle" font-size="9" fill="#881337">• Imports (M)</text>
  <text x="170" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">=</text>
  <rect x="186" y="40" width="128" height="68" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="250" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Injections (Inflows)</text>
  <text x="250" y="74" text-anchor="middle" font-size="9" fill="#14532d">• Investment (I)</text>
  <text x="250" y="88" text-anchor="middle" font-size="9" fill="#14532d">• Govt Spending (G)</text>
  <text x="250" y="102" text-anchor="middle" font-size="9" fill="#14532d">• Exports (X)</text>

  <rect x="348" y="8" width="322" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="509" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">GDP vs GNP Territory Rule (JAM EN 2025 Q07)</text>
  <text x="362" y="46" font-size="9" fill="#0f172a">• <b>GDP</b> = Geographic boundary (WHERE produced).</text>
  <text x="362" y="63" font-size="9" fill="#0f172a">• <b>GNP</b> = Nationality / Residency (WHO owns factor).</text>
  <text x="362" y="82" font-size="8.8" fill="#0369a1">Example: Japanese citizen rents out flat in India:</text>
  <text x="370" y="97" font-size="8.8" font-weight="700" fill="#166534">→ Part of India's GDP &amp; Japan's GNP!</text>
  <text x="370" y="112" font-size="8.5" fill="#475569">→ Counted as factor payment TO ROW for India.</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="ni-deflator" viewBox="0 0 680 108" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="96" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">GDP Deflator vs CPI (Key Exam Contrasts)</text>
  <rect x="24" y="34" width="302" height="58" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="175" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">GDP Deflator (Paasche-type)</text>
  <text x="175" y="65" text-anchor="middle" font-size="8.6" fill="#0c4a6e">All domestically produced goods &amp; services (incl. capital)</text>
  <text x="175" y="79" text-anchor="middle" font-size="8.6" fill="#0c4a6e">Excludes imports · Changing basket (understates inflation)</text>

  <rect x="354" y="34" width="302" height="58" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="505" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Consumer Price Index — CPI (Laspeyres-type)</text>
  <text x="505" y="65" text-anchor="middle" font-size="8.6" fill="#78350f">Goods &amp; services bought by typical urban/rural consumer</text>
  <text x="505" y="79" text-anchor="middle" font-size="8.6" fill="#78350f">Includes imports · Fixed base basket (overstates inflation)</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. GDP to NNP Bridge with NFIA &amp; Depreciation (JAM EN 2026 Q46)',
  'Given $GDP = 7500$, factor receipts from ROW $= 200$, factor payments to ROW $= 220$, and Depreciation $= 800$. Find Net National Product ($NNP$).',
  '$\\text{NFIA} = \\text{Receipts} - \\text{Payments} = 200 - 220 = -20$.<br/>$GNP = GDP + \\text{NFIA} = 7500 + (-20) = 7480$.<br/>$NNP = GNP - \\text{Depreciation} = 7480 - 800 =$ <b>6680</b>.')}

${ex('2. Private Income to Personal Disposable Income (JAM EN 2022 Q49)',
  'Given Private Income $= 175$, Retained Earnings $= 10$, Corporate Tax $= 25$, Household Direct Taxes $= 28$ (in ₹ Lakh Crores). Find Personal Disposable Income (PDI).',
  '$\\text{Personal Income (PI)} = \\text{Private Income} - \\text{Retained Earnings} - \\text{Corporate Tax} = 175 - 10 - 25 = 140$.<br/>$\\text{PDI} = \\text{PI} - \\text{Household Direct Taxes} = 140 - 28 =$ <b>112</b> ₹ Lakh Crores.')}

${ex('3. Expenditure Identity &amp; Solving for Imports (JAM EN 2021 Q50 style)',
  'If $GDP_{MP} = 100{,}000$, $C = 65{,}000$, $I = 22{,}000$, $G = 15{,}000$, and Exports $X = 17{,}895$, find Imports $M$.',
  'From $GDP = C + I + G + X - M$: $M = C + I + G + X - GDP$.<br/>$M = 65{,}000 + 22{,}000 + 15{,}000 + 17{,}895 - 100{,}000 =$ <b>19,895</b>.')}

${ex('4. Compound Annual Growth Rate of Per Capita GDP (JAM EN 2023 Q44 style)',
  'Per capita real GDP rises from ₹10,000 in 2010 to ₹12,801 in 2020 (10 years). Find the CAGR (in %).',
  '$g = \\left(\\frac{12801}{10000}\\right)^{1/10} - 1 = (1.2801)^{0.1} - 1 = 1.0250 - 1 =$ <b>2.50%</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>Three magic bridges:</b> Gross − Dep = Net; Domestic + NFIA = National; MP − NIT = FC (where NIT = Indirect Taxes − Subsidies).',
  'Buying a <b>new house</b> is Investment ($I$); buying a <b>50-year-old house</b> adds ₹0 to GDP/Investment.',
  '<b>Foreigner earning rent in India</b> is counted in India\'s GDP and the foreigner\'s home GNP.',
  'GDP Deflator uses <b>current-year quantities</b> (Paasche); CPI uses <b>base-year quantities</b> (Laspeyres) and includes imported consumer goods.',
  'Always check the sectoral identity: $S_{\\text{private}} + S_{\\text{public}} = I + NX$, i.e., $(Y - T - C) + (T - G) = I + NX$.',
])}
{{CTA}}`
