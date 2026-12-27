import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Economy revision: national income, Five-Year Plans, RBI monetary policy, budget & taxation, inflation, banking, and BOP.',
  refs: ['NCERT Class 11 Indian Economic Development', 'NCERT Class 12 Macroeconomics', 'SSC CGL PYQs 2017–2026 (641 MCQs)'],
  scope: 'Basic concepts, National income, Planning & NITI Aayog, Banking & money, Budget & taxation, Agriculture & industry, Poverty & unemployment',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '641 tagged MCQs (2017–26) — Basic concepts (524), Agriculture & industry (47), Planning (29), Poverty & unemployment (16), Budget & tax (13), Banking (7), National income (5).'],
  ['Focus', 'Definitions & models (Robbins, Mahalanobis, LPG 1991), fiscal deficit identities, RBI repo/CRR/SLR tools, FYP objectives, GST & budget classification.'],
  ['Traps', 'Confusing revenue vs capital receipts (disinvestment is capital!), GNP vs NNP, primary deficit vs fiscal deficit, and CPI vs WPI base years.'],
])}

${MAP('Indian Economy — Master Concept Map', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="eco-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="34" rx="6" fill="#1e293b"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">INDIAN ECONOMY (SSC GS)</text>

  <line x1="270" y1="44" x2="80" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#eco-map-arr)"/>
  <line x1="305" y1="44" x2="210" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#eco-map-arr)"/>
  <line x1="340" y1="44" x2="340" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#eco-map-arr)"/>
  <line x1="375" y1="44" x2="470" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#eco-map-arr)"/>
  <line x1="410" y1="44" x2="600" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#eco-map-arr)"/>

  <rect x="12" y="76" width="136" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="80" y="96" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">Macro Basics</text>
  <text x="80" y="112" text-anchor="middle" fill="#334155" font-size="9.2">GDP / GNP / NNP</text>
  <text x="80" y="125" text-anchor="middle" fill="#334155" font-size="9.2">HDI, Robbins, Micro</text>

  <rect x="156" y="76" width="112" height="58" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="212" y="96" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">Planning &amp; LPG</text>
  <text x="212" y="112" text-anchor="middle" fill="#334155" font-size="9.2">12 FYPs, 1991 NEP</text>
  <text x="212" y="125" text-anchor="middle" fill="#334155" font-size="9.2">NITI Aayog (2015)</text>

  <rect x="276" y="76" width="128" height="58" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="340" y="96" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="700">Money &amp; Banking</text>
  <text x="340" y="112" text-anchor="middle" fill="#334155" font-size="9.2">RBI, Repo, CRR, SLR</text>
  <text x="340" y="125" text-anchor="middle" fill="#334155" font-size="9.2">M1 to M4, Inflation</text>

  <rect x="412" y="76" width="120" height="58" rx="6" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.2"/>
  <text x="472" y="96" text-anchor="middle" fill="#be185d" font-size="10.5" font-weight="700">Fiscal &amp; Tax</text>
  <text x="472" y="112" text-anchor="middle" fill="#334155" font-size="9.2">Budget, Deficits</text>
  <text x="472" y="125" text-anchor="middle" fill="#334155" font-size="9.2">GST (101st Amend.)</text>

  <rect x="540" y="76" width="128" height="58" rx="6" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.2"/>
  <text x="604" y="96" text-anchor="middle" fill="#6d28d9" font-size="10.5" font-weight="700">Social &amp; External</text>
  <text x="604" y="112" text-anchor="middle" fill="#334155" font-size="9.2">Poverty, MGNREGA</text>
  <text x="604" y="125" text-anchor="middle" fill="#334155" font-size="9.2">BOP, FDI, Agri/Ind</text>
</svg>`, 'Every SSC CGL Economy question maps cleanly to one of these five pillars.')}

<h3 data-sec="Basic Concepts & HDI">1. Basic Concepts, Definitions &amp; HDI</h3>
${C('Economics studies how scarce resources with alternative uses are allocated to satisfy unlimited wants. SSC frequently asks textbook definitions, founders, and the Human Development Index (HDI).')}
${T(['Economist', 'Famous Definition / Work', 'Key Exam Tag'], [
  ['Adam Smith (1776)', 'Wealth of Nations — science of wealth', 'Father of Economics'],
  ['Alfred Marshall', 'Principles of Economics — material welfare', 'Welfare definition'],
  ['Lionel Robbins (1932)', 'Choice under scarcity & alternative uses', 'Scarcity definition'],
  ['John Maynard Keynes', 'General Theory (1936) — aggregate demand', 'Father of Macroeconomics'],
  ['Amartya Sen', 'Welfare economics & capability approach', 'Nobel Prize (1998)'],
])}
${bento(
  span(6, DEF('Micro vs Macro Economics', '<b>Micro</b> studies individual units (household, firm, price of wheat). <b>Macro</b> studies aggregates (GDP, inflation, unemployment, fiscal policy). Coined by Ragnar Frisch (1933).')),
  span(6, DEF('Three Sectors of Economy', '<b>Primary</b> (agriculture, mining, fishing), <b>Secondary</b> (manufacturing, construction), <b>Tertiary</b> (services — largest share of India’s GDP, &gt;50%).'))
)}
${T(['HDI Dimension (UNDP, 1990)', 'Indicator Measured', 'Introduced By'], [
  ['Health', 'Life expectancy at birth', 'Mahbub ul Haq &amp; Amartya Sen'],
  ['Knowledge (Education)', 'Mean years of schooling + Expected years of schooling', 'Range: 0 to 1 (geometric mean)'],
  ['Standard of Living', 'GNI per capita (PPP in constant USD)', 'Published annually in HDR'],
])}
${key('In India, the <b>mixed economy</b> model combines public sector planning with private enterprise (adopted in the Industrial Policy Resolution of 1948 &amp; 1956).')}

<h3 data-sec="National Income Accounting">2. National Income: GDP, GNP, NDP &amp; NNP</h3>
${C('National income measures the final value of goods and services produced in an economy during a financial year (1 April – 31 March). Intermediate goods are <b>excluded</b> to avoid double counting.')}
${bento(
  span(6, F('Core Aggregates', '$\\text{GNP} = \\text{GDP} + \\text{NFIA}$', 'NFIA = Net Factor Income from Abroad')),
  span(6, F('Gross to Net', '$\\text{NNP} = \\text{GNP} - \\text{Depreciation}$', 'Also: NDP = GDP − Depreciation'))
)}
${bento(
  span(6, F('Market Price vs Factor Cost', '$\\text{MP} = \\text{FC} + \\text{Indirect Taxes} - \\text{Subsidies}$', 'Net Indirect Tax (NIT) = IT − Subsidies')),
  span(6, F('GDP Deflator', '$\\text{Deflator} = \\frac{\\text{Nominal GDP}}{\\text{Real GDP}} \\times 100$', 'Measures economy-wide price change'))
)}
${MAP('Circular Flow of Income (Two-Sector Economy)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="eco-cf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="eco-cf-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/>
    </marker>
  </defs>
  <rect x="40" y="52" width="150" height="50" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="115" y="74" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">HOUSEHOLDS</text>
  <text x="115" y="90" text-anchor="middle" fill="#334155" font-size="9.5">Owners of Factors</text>

  <rect x="490" y="52" width="150" height="50" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.6"/>
  <text x="565" y="74" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">FIRMS</text>
  <text x="565" y="90" text-anchor="middle" fill="#334155" font-size="9.5">Producers of Goods</text>

  <path d="M 190 64 Q 340 16 488 64" fill="none" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#eco-cf-arr)"/>
  <text x="340" y="25" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="600">Factor Services (Land, Labour, Capital, Enterprise)</text>

  <path d="M 490 72 Q 340 42 192 72" fill="none" stroke="#047857" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#eco-cf-arr2)"/>
  <text x="340" y="53" text-anchor="middle" fill="#047857" font-size="9.5" font-weight="600">Factor Payments (Rent, Wages, Interest, Profit)</text>

  <path d="M 190 90 Q 340 118 488 90" fill="none" stroke="#047857" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#eco-cf-arr2)"/>
  <text x="340" y="114" text-anchor="middle" fill="#047857" font-size="9.5" font-weight="600">Consumption Expenditure (Money Flow)</text>

  <path d="M 490 98 Q 340 146 192 98" fill="none" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#eco-cf-arr)"/>
  <text x="340" y="142" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="600">Goods &amp; Services (Real Flow)</text>
</svg>`, 'Solid arrows show Real Flow; dashed arrows show Money Flow. Production = Income = Expenditure.')}
${key('<b>National Income (NI)</b> in India is <b>NNP at Factor Cost</b> (now officially reported by NSO using GVA at basic prices with base year <b>2011–12</b>). Three methods: <b>Product (Value Added)</b>, <b>Income</b>, and <b>Expenditure</b>.')}
${trap('Nominal GDP uses <b>current-year prices</b>; Real GDP uses <b>base-year prices</b>. Real GDP is the true indicator of economic growth because it removes inflation.')}

<h3 data-sec="Five-Year Plans, LPG 1991 & NITI Aayog">3. Planning, Five-Year Plans &amp; LPG Reforms (1991)</h3>
${TIMELINE([
  ['1950', 'Planning Commission set up (extra-constitutional, advisory; PM as Chairman)'],
  ['1951–56', '1st FYP — Harrod-Domar model; Agriculture, irrigation, dams (Bhakra Nangal)'],
  ['1956–61', '2nd FYP — Mahalanobis model; Rapid industrialization &amp; heavy industries (PSU steel plants)'],
  ['1966–69', 'Plan Holiday (3 Annual Plans) — Green Revolution launched (M.S. Swaminathan)'],
  ['1991', 'New Economic Policy (LPG): Liberalization, Privatization, Globalization (Manmohan Singh)'],
  ['2015', 'NITI Aayog replaced Planning Commission (1 Jan 2015); cooperative federalism'],
])}
${T(['Plan', 'Period', 'Primary Focus / Key Feature'], [
  ['1st FYP', '1951–56', 'Agriculture &amp; community development (Harrod-Domar)'],
  ['2nd FYP', '1956–61', 'Heavy industries &amp; public sector (P.C. Mahalanobis)'],
  ['3rd FYP', '1961–66', 'Self-reliance; failed due to 1962/1965 wars &amp; drought'],
  ['4th FYP', '1969–74', 'Growth with stability; 14 banks nationalized (1969)'],
  ['5th FYP', '1974–78', 'Garibi Hatao (poverty eradication) &amp; self-reliance'],
  ['6th FYP', '1980–85', 'Poverty alleviation, employment &amp; modernization (NABARD 1982)'],
  ['8th FYP', '1992–97', 'Human resource development; post-LPG reform era'],
  ['11th FYP', '2007–12', 'Faster &amp; more inclusive growth'],
  ['12th FYP', '2012–17', 'Faster, more inclusive &amp; sustainable growth (last FYP)'],
])}
${VS('LPG Pillars of NEP 1991',
  '<b>Liberalization</b>: Dismantled License Raj, reduced MRTP limits, deregulated interest rates &amp; tariffs.',
  '<b>Privatization &amp; Globalization</b>: Disinvestment of PSUs, opening up to <b>FDI</b> (Foreign Direct Investment), rupee devaluation &amp; WTO integration.'
)}
${key('<b>NITI Aayog</b> (National Institution for Transforming India) is a think tank chaired by the PM, with a Governing Council comprising all CMs and Lt. Governors. Unlike the Planning Commission, it has <b>no power to allocate funds</b>.')}

<h3 data-sec="Money, Banking & RBI Monetary Policy">4. Money, Banking &amp; RBI Monetary Policy</h3>
${C('The <b>Reserve Bank of India (RBI)</b> was established on <b>1 April 1935</b> under the RBI Act, 1934 (Hilton Young Commission) and nationalized on <b>1 January 1949</b>. The Monetary Policy Committee (MPC, 6 members: 3 RBI + 3 Govt.) targets CPI inflation of <b>4% ± 2%</b>.')}
${MAP('RBI Monetary Policy Transmission', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="eco-mp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="14" y="28" width="128" height="60" rx="6" fill="#1e293b"/>
  <text x="78" y="53" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">RBI / MPC</text>
  <text x="78" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9">Raises Repo / CRR</text>

  <line x1="142" y1="58" x2="178" y2="58" stroke="#475569" stroke-width="1.5" marker-end="url(#eco-mp-arr)"/>

  <rect x="180" y="28" width="142" height="60" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="251" y="52" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">Commercial Banks</text>
  <text x="251" y="68" text-anchor="middle" fill="#334155" font-size="9">Costlier Borrowing</text>
  <text x="251" y="80" text-anchor="middle" fill="#334155" font-size="9">Less Excess Liquidity</text>

  <line x1="322" y1="58" x2="358" y2="58" stroke="#475569" stroke-width="1.5" marker-end="url(#eco-mp-arr)"/>

  <rect x="360" y="28" width="142" height="60" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="431" y="52" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">Credit &amp; Demand</text>
  <text x="431" y="68" text-anchor="middle" fill="#334155" font-size="9">Higher Loan Rates</text>
  <text x="431" y="80" text-anchor="middle" fill="#334155" font-size="9">Lower Money Supply</text>

  <line x1="502" y1="58" x2="538" y2="58" stroke="#475569" stroke-width="1.5" marker-end="url(#eco-mp-arr)"/>

  <rect x="540" y="28" width="126" height="60" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="603" y="52" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="700">Inflation Control</text>
  <text x="603" y="68" text-anchor="middle" fill="#334155" font-size="9">Prices Cool Down</text>
  <text x="603" y="80" text-anchor="middle" fill="#334155" font-size="9">(Hawkish / Tight)</text>
</svg>`, 'Reverse the direction for an expansionary (dovish) policy: cutting Repo/CRR boosts liquidity and growth.')}
${T(['Quantitative Tool', 'What It Is', 'If Raised → Effect'], [
  ['Repo Rate', 'Short-term rate at which banks borrow from RBI (with collateral)', 'Contracts money supply'],
  ['Reverse Repo / SDF', 'Rate at which RBI absorbs surplus liquidity from banks', 'Soaks up bank liquidity'],
  ['Bank Rate', 'Long-term lending rate of RBI without collateral', 'Higher loan costs'],
  ['CRR (Cash Reserve Ratio)', '% of NDTL kept as <b>cash</b> with RBI (earns no interest)', 'Reduces lending capacity'],
  ['SLR (Statutory Liquidity)', '% of NDTL kept by banks in liquid assets (cash/gold/G-Secs)', 'Reduces credit creation'],
  ['OMO (Open Market Ops)', 'RBI buys/sells government securities (G-Secs)', 'Selling G-Secs absorbs cash'],
])}
${bento(
  span(6, DEF('Money Supply Aggregates', '<b>M1</b> (Narrow): Currency + Demand deposits + Other RBI deposits. <b>M2</b>: M1 + Post office savings. <b>M3</b> (Broad): M1 + Time deposits (most used). <b>M4</b>: M3 + All post office deposits.')),
  span(6, DEF('Major Banking Milestones', '<b>1955</b>: SBI formed (Imperial Bank). <b>1969</b>: 14 banks nationalized. <b>1980</b>: 6 more nationalized. <b>1982</b>: NABARD (rural credit). <b>1990</b>: SIDBI (MSMEs).'))
)}

<h3 data-sec="Inflation & Supply-Demand">5. Inflation, Indices &amp; Supply-Demand</h3>
${C('Inflation is a sustained rise in the general price level, reducing the purchasing power of money. It benefits <b>debtors</b> (borrowers) and hurts <b>creditors</b> and fixed-income earners.')}
${MAP('Demand-Pull Inflation (Rightward Shift of AD)', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="eco-sd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
    <marker id="eco-sd-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <line x1="90" y1="125" x2="360" y2="125" stroke="#334155" stroke-width="1.5" marker-end="url(#eco-sd-arr)"/>
  <line x1="90" y1="125" x2="90" y2="15" stroke="#334155" stroke-width="1.5" marker-end="url(#eco-sd-arr)"/>
  <text x="225" y="143" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Real Output (Q)</text>
  <text x="48" y="70" text-anchor="middle" fill="#334155" font-size="10" font-weight="600" transform="rotate(-90 48 70)">Price Level (P)</text>

  <line x1="120" y1="112" x2="310" y2="25" stroke="#059669" stroke-width="2"/>
  <text x="322" y="29" fill="#047857" font-size="10" font-weight="700">AS</text>

  <line x1="125" y1="30" x2="275" y2="115" stroke="#2563eb" stroke-width="2"/>
  <text x="280" y="119" fill="#1d4ed8" font-size="10" font-weight="700">AD1</text>

  <line x1="185" y1="22" x2="335" y2="107" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="342" y="110" fill="#dc2626" font-size="10" font-weight="700">AD2</text>

  <line x1="188" y1="45" x2="236" y2="45" stroke="#dc2626" stroke-width="1.4" marker-end="url(#eco-sd-red)"/>
  <circle cx="204" cy="74" r="3.5" fill="#1d4ed8"/>
  <circle cx="242" cy="56" r="3.5" fill="#dc2626"/>
  <text x="192" y="88" fill="#1d4ed8" font-size="9">E1</text>
  <text x="252" y="53" fill="#dc2626" font-size="9">E2</text>

  <rect x="405" y="24" width="255" height="96" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="420" y="46" fill="#0f172a" font-size="10.5" font-weight="700">Key Inflation Types</text>
  <text x="420" y="64" fill="#334155" font-size="9.5">Demand-Pull: AD shifts right (too much money)</text>
  <text x="420" y="80" fill="#334155" font-size="9.5">Cost-Push: AS shifts left (oil/wage shock)</text>
  <text x="420" y="96" fill="#334155" font-size="9.5">Stagflation: High inflation + high unemployment</text>
  <text x="420" y="112" fill="#334155" font-size="9.5">Disinflation: Slowing rate of price rise</text>
</svg>`, 'Too much demand chasing too few goods pushes equilibrium from E1 to E2 (higher price level and output).')}
${T(['Index', 'Published By', 'Covers', 'Base Year / Use'], [
  ['CPI (Combined)', 'NSO (MoSPI)', 'Goods &amp; Services (retail)', '2012 — RBI official target'],
  ['WPI', 'OEA (Commerce Min.)', 'Goods only (wholesale)', '2011–12 — No services'],
  ['Phillips Curve', 'A.W. Phillips', 'Inflation vs Unemployment', 'Inverse trade-off (short run)'],
])}

<h3 data-sec="Union Budget, Fiscal Policy & Taxation">6. Union Budget, Fiscal Deficits &amp; Taxation</h3>
${C('Under <b>Article 112</b>, the Union Budget is the <i>Annual Financial Statement</i>. Receipts and expenditure are split into <b>Revenue</b> (recurring, no asset/liability change) and <b>Capital</b> (changes assets or liabilities).')}
${MAP('Union Budget Structure', `<svg viewBox="0 0 680 125" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="240" y="8" width="200" height="28" rx="5" fill="#1e293b"/>
  <text x="340" y="26" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">UNION BUDGET (Art. 112)</text>

  <line x1="290" y1="36" x2="165" y2="54" stroke="#475569" stroke-width="1.2"/>
  <line x1="390" y1="36" x2="515" y2="54" stroke="#475569" stroke-width="1.2"/>

  <rect x="20" y="54" width="300" height="60" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="170" y="72" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="700">RECEIPTS (Inflows)</text>
  <text x="95" y="90" text-anchor="middle" fill="#334155" font-size="9.2" font-weight="600">Revenue Receipts</text>
  <text x="95" y="104" text-anchor="middle" fill="#475569" font-size="8.6">Taxes, Dividends, Fees</text>
  <line x1="170" y1="78" x2="170" y2="108" stroke="#10b981" stroke-width="1"/>
  <text x="245" y="90" text-anchor="middle" fill="#334155" font-size="9.2" font-weight="600">Capital Receipts</text>
  <text x="245" y="104" text-anchor="middle" fill="#475569" font-size="8.6">Borrowings, Disinvestment</text>

  <rect x="360" y="54" width="300" height="60" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
  <text x="510" y="72" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="700">EXPENDITURE (Outflows)</text>
  <text x="435" y="90" text-anchor="middle" fill="#334155" font-size="9.2" font-weight="600">Revenue Expenditure</text>
  <text x="435" y="104" text-anchor="middle" fill="#475569" font-size="8.6">Salaries, Interest, Subsidies</text>
  <line x1="510" y1="78" x2="510" y2="108" stroke="#ef4444" stroke-width="1"/>
  <text x="585" y="90" text-anchor="middle" fill="#334155" font-size="9.2" font-weight="600">Capital Expenditure</text>
  <text x="585" y="104" text-anchor="middle" fill="#475569" font-size="8.6">Highways, Loans Given, PSUs</text>
</svg>`, 'Disinvestment reduces government assets, so it is ALWAYS a Capital Receipt — a classic SSC trap.')}
${bento(
  span(4, F('Revenue Deficit', '$\\text{Rev. Exp} - \\text{Rev. Rec}$', 'Borrowing for day-to-day costs')),
  span(4, F('Fiscal Deficit', '$\\text{Total Exp} - \\text{Non-debt Rec}$', 'Equals total govt. borrowing')),
  span(4, F('Primary Deficit', '$\\text{Fiscal Def.} - \\text{Interest Paid}$', 'Borrowing excl. past debt interest'))
)}
${T(['Tax Concept', 'Key Fact for SSC CGL'], [
  ['Direct Tax', 'Burden cannot be shifted: Income Tax, Corporate Tax, Capital Gains Tax (progressive).'],
  ['Indirect Tax', 'Burden shifted to consumer: <b>GST</b>, Customs Duty, Excise (often regressive).'],
  ['GST (101st Amend.)', 'Implemented <b>1 July 2017</b>; destination-based indirect tax; Art. 279A (GST Council).'],
  ['Railway Fares Tax', 'Levied &amp; collected by Union, assigned to States (<b>Article 269</b>).'],
  ['Finance Commission', '<b>Article 280</b>; recommends vertical &amp; horizontal tax devolution (every 5 years).'],
])}

<h3 data-sec="Poverty, Unemployment & External Sector">7. Poverty, Unemployment, Agriculture &amp; BOP</h3>
${T(['Topic', 'High-Yield Facts'], [
  ['Poverty Committees', '<b>Lakdawala</b>, <b>Tendulkar (2009)</b>, <b>Rangarajan (2014)</b>. NITI Aayog uses <b>Multidimensional Poverty Index (MPI)</b>.'],
  ['Unemployment Types', '<b>Disguised</b> (agriculture: marginal productivity = 0), <b>Seasonal</b> (agri off-season), <b>Structural</b> (skill mismatch), <b>Cyclical</b> (recession).'],
  ['MGNREGA (2005)', 'Guarantees <b>100 days</b> of unskilled wage employment per rural household per year.'],
  ['Balance of Payments', '<b>Current Account</b> (goods, services, remittances) + <b>Capital Account</b> (FDI, FPI, ECB, loans).'],
  ['FDI vs FPI', '<b>FDI</b>: long-term, management control (part of Globalization). <b>FPI</b>: short-term portfolio (shares/bonds).'],
])}
${MATRIX('Quick Comparison: Direct vs Indirect Tax &amp; Repo vs CRR', [
  ['Parameter', 'Direct Tax', 'Indirect Tax'],
  ['Incidence / Impact', 'Same person', 'Shifted to buyer'],
  ['Examples', 'Income, Corporate', 'GST, Customs'],
  ['Nature', 'Progressive', 'Regressive / Flat'],
])}
${trap('<b>Disguised unemployment</b> is NOT zero workers — it means more workers are employed than needed, so removing a few causes <b>zero drop in total output</b> (marginal productivity is zero).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. NEP 1991 — Liberalization (SSC CGL 2026 T2)',
  'What was a primary objective of "Liberalization" within the New Economic Policy (NEP) of 1991?',
  'Removing licensing bottlenecks (License Raj), reducing tariffs/quotas, and deregulating markets to promote private sector efficiency and competition. (FDI belongs primarily to the <b>Globalization</b> pillar.)'
)}
${ex(
  '2. HDI Knowledge Dimension (SSC CGL 2026 T2)',
  'Which indicator measures the "Knowledge" dimension of the Human Development Index (HDI)?',
  '<b>Mean years of schooling</b> (adults aged 25+) and <b>Expected years of schooling</b> (children entering school). Health uses life expectancy at birth; Standard of living uses GNI per capita (PPP).'
)}
${ex(
  '3. Fiscal vs Primary Deficit (SSC CGL 2026 T2)',
  'Which indicator best captures the government’s borrowing requirement excluding interest payments on past debt?',
  '<b>Primary Deficit</b> = Fiscal Deficit − Interest Payments. If Primary Deficit is zero, the government is borrowing solely to pay interest on past debt.'
)}
${ex(
  '4. Second Five-Year Plan (SSC CGL 2026 T2)',
  'The Second Five-Year Plan (1956–1961), based on the Mahalanobis Model, primarily focused on what?',
  '<b>Rapid industrialization</b> with emphasis on <b>heavy and basic industries</b> in the public sector (e.g., Bhilai, Durgapur, and Rourkela steel plants).'
)}
${ex(
  '5. Budget Receipts Classification (SSC CGL 2025 T1)',
  'Statement 1: Income tax and PSU dividends are revenue receipts. Statement 2: Disinvestment in PSUs is also a revenue receipt. Which is correct?',
  '<b>Only Statement 1 is correct.</b> Income tax and dividends are recurring revenue receipts. Disinvestment sells government equity (reduces assets), so it is a <b>capital receipt</b>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-hall rapid check', [
  '<b>Scarcity definition</b> = Lionel Robbins; <b>Wealth</b> = Adam Smith; <b>Macro</b> = J.M. Keynes.',
  '<b>GNP</b> = GDP + NFIA; <b>NNP</b> = GNP − Depreciation; <b>NI</b> = NNP at Factor Cost.',
  '<b>2nd FYP</b> = Mahalanobis (heavy industry); <b>5th</b> = Garibi Hatao; <b>6th</b> = Poverty alleviation &amp; NABARD (1982); <b>12th</b> = Last FYP (2012–17).',
  '<b>NITI Aayog</b> = 1 Jan 2015; no fund-allocation power; advisory think tank.',
  '<b>RBI</b> = 1 Apr 1935 (nationalized 1949); MPC targets <b>4% ± 2% CPI</b>.',
  '<b>Disinvestment</b> &amp; <b>Borrowings</b> = Capital Receipts; <b>Tax</b> &amp; <b>Dividends</b> = Revenue Receipts.',
  '<b>Primary Deficit</b> = Fiscal Deficit − Interest Payments; <b>GST</b> = 101st Amendment (1 July 2017).',
])}
{{CTA}}`
