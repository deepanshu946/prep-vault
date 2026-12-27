import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield revision sheet for SSC CGL Paper-III (Finance & Economics): microeconomics, elasticity, market structures, national income, RBI monetary policy, budget deficits, Finance Commission (Art. 280), FRBM, and public debt.',
  refs: ['NCERT Macroeconomics & Microeconomics (Class XII)', 'Indian Economy — Ramesh Singh', 'SSC CGL Paper-III PYQs 2017–2026'],
  scope: 'Demand & Supply, Elasticity, Returns to Scale, Market Structures, National Income, Money & Banking, Public Finance, Budget Deficits, Finance Commission, FRBM, Public Debt',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '243 MCQs tagged (2017–2026); Demand & Supply leads (212), followed by Public Finance & Budget (11), Development & Governance (8), Money & Banking (5), National Income (4), International Trade (3).'],
  ['Focus', 'Determinants & shifts vs movements, elasticity formulas, market structure pricing rules, GDP/NNP conversions, RBI monetary tools, Fiscal vs Primary deficit, Art. 280 Finance Commission.'],
  ['Traps', 'Confusing movement along vs shift of curve, Nominal vs Real GDP, Repo vs Bank Rate, Revenue vs Capital expenditure, and Primary deficit formula (must subtract interest payments).'],
])}

${MAP('Concept Map — Economics & Public Finance', `<svg id="epf-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="epf-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="34" rx="7" fill="#1e293b"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Economics &amp; Public Finance</text>

  <line x1="270" y1="44" x2="88" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#epf-map-arr)"/>
  <line x1="305" y1="44" x2="256" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#epf-map-arr)"/>
  <line x1="375" y1="44" x2="424" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#epf-map-arr)"/>
  <line x1="410" y1="44" x2="592" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#epf-map-arr)"/>

  <rect x="12" y="75" width="152" height="66" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="88" y="95" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Microeconomics</text>
  <text x="88" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Demand &amp; Supply</text>
  <text x="88" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Elasticity · Markets</text>

  <rect x="180" y="75" width="152" height="66" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="256" y="95" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">National Income</text>
  <text x="256" y="112" text-anchor="middle" fill="#334155" font-size="9.5">GDP · GNP · NNP (FC)</text>
  <text x="256" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Real vs Nominal GDP</text>

  <rect x="348" y="75" width="152" height="66" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.2"/>
  <text x="424" y="95" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">Money &amp; Banking</text>
  <text x="424" y="112" text-anchor="middle" fill="#334155" font-size="9.5">RBI Tools · CRR · SLR</text>
  <text x="424" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Repo · M1 to M4</text>

  <rect x="516" y="75" width="152" height="66" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="592" y="95" text-anchor="middle" fill="#be185d" font-size="11" font-weight="700">Public Finance</text>
  <text x="592" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Budget &amp; Deficits</text>
  <text x="592" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Art. 280 · FRBM · Debt</text>
</svg>`, 'Core Paper-III pillar map linking micro, macro, monetary, and fiscal topics.')}

<h3 data-sec="Demand, Supply & Equilibrium">1. Demand, Supply &amp; Equilibrium</h3>
${C('The <strong>Law of Demand</strong> states an inverse relationship between price ($P$) and quantity demanded ($Q_d$), ceteris paribus. The <strong>Law of Supply</strong> states a direct relationship between $P$ and quantity supplied ($Q_s$). Change in own price causes a <em>movement along</em> the curve; change in any other determinant causes a <em>shift</em> of the entire curve.')}

${bento(
  span(6, F('Price Elasticity of Demand', '$E_d = -\\frac{\\%\\Delta Q_d}{\\%\\Delta P} = -\\frac{dQ}{dP} \\cdot \\frac{P}{Q}$', 'Point & arc elasticity; always reported positive.')),
  span(6, F('Income & Cross Elasticity', '$E_y = \\frac{\\%\\Delta Q}{\\%\\Delta Y},\\quad E_{xy} = \\frac{\\%\\Delta Q_x}{\\%\\Delta P_y}$', 'Normal: E_y > 0; Inferior: E_y < 0; Substitutes: E_{xy} > 0.'))
)}

${T(
  ['Factor', 'Effect on Demand', 'Curve Shift'],
  [
    ['Income rises (Normal good)', 'Increases', 'Rightward shift'],
    ['Income rises (Inferior good)', 'Decreases', 'Leftward shift'],
    ['Price of Substitute rises', 'Increases', 'Rightward shift'],
    ['Price of Complement rises', 'Decreases', 'Leftward shift'],
    ['Input cost / tax rises', 'Supply falls (not demand)', 'Supply shifts LEFT'],
    ['Technology improves', 'Supply rises (not demand)', 'Supply shifts RIGHT'],
  ]
)}

${MAP('Supply–Demand Equilibrium & Rightward Demand Shift', `<svg id="epf-sd" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="epf-sd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="epf-sd-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Left panel: axes -->
  <line x1="70" y1="150" x2="320" y2="150" stroke="#334155" stroke-width="1.6" marker-end="url(#epf-sd-axis)"/>
  <line x1="70" y1="150" x2="70" y2="20" stroke="#334155" stroke-width="1.6" marker-end="url(#epf-sd-axis)"/>
  <text x="326" y="154" fill="#334155" font-size="11" font-weight="600">Q</text>
  <text x="58" y="24" fill="#334155" font-size="11" font-weight="600">P</text>

  <!-- Supply curve S -->
  <line x1="95" y1="138" x2="285" y2="30" stroke="#2563eb" stroke-width="2.2"/>
  <text x="290" y="34" fill="#2563eb" font-size="11" font-weight="700">S</text>

  <!-- Demand D1 -->
  <line x1="95" y1="36" x2="245" y2="140" stroke="#dc2626" stroke-width="2"/>
  <text x="249" y="143" fill="#dc2626" font-size="10.5" font-weight="700">D1</text>

  <!-- Demand D2 shifted right -->
  <line x1="145" y1="32" x2="295" y2="136" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,3"/>
  <text x="299" y="139" fill="#16a34a" font-size="10.5" font-weight="700">D2</text>

  <!-- Shift arrow -->
  <line x1="168" y1="84" x2="208" y2="84" stroke="#16a34a" stroke-width="1.6" marker-end="url(#epf-sd-arr)"/>

  <!-- E1 intersection approx (176, 92) -->
  <circle cx="176" cy="92" r="4" fill="#dc2626"/>
  <line x1="70" y1="92" x2="176" y2="92" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <line x1="176" y1="92" x2="176" y2="150" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <text x="46" y="96" fill="#dc2626" font-size="10" font-weight="600">P1</text>
  <text x="170" y="165" fill="#dc2626" font-size="10" font-weight="600">Q1</text>
  <text x="155" y="84" fill="#dc2626" font-size="10" font-weight="700">E1</text>

  <!-- E2 intersection approx (208, 74) -->
  <circle cx="208" cy="74" r="4" fill="#16a34a"/>
  <line x1="70" y1="74" x2="208" y2="74" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <line x1="208" y1="74" x2="208" y2="150" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <text x="46" y="78" fill="#16a34a" font-size="10" font-weight="600">P2</text>
  <text x="202" y="165" fill="#16a34a" font-size="10" font-weight="600">Q2</text>
  <text x="214" y="70" fill="#16a34a" font-size="10" font-weight="700">E2</text>

  <!-- Right summary box -->
  <rect x="370" y="28" width="290" height="122" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="386" y="50" fill="#0f172a" font-size="11.5" font-weight="700">Quick Shift Rule (Exam Shortcut)</text>
  <text x="386" y="72" fill="#334155" font-size="10.5">• Demand right (D1 to D2): P rises, Q rises</text>
  <text x="386" y="92" fill="#334155" font-size="10.5">• Demand left: P falls, Q falls</text>
  <text x="386" y="112" fill="#334155" font-size="10.5">• Supply right: P falls, Q rises</text>
  <text x="386" y="132" fill="#334155" font-size="10.5">• Supply left: P rises, Q falls</text>
</svg>`, 'Rightward demand shift raises both equilibrium price (P1 to P2) and quantity (Q1 to Q2).')}

${key('<strong>Law of Variable Proportions</strong> operates in the <em>short run</em> (one variable factor). <strong>Returns to Scale</strong> operates in the <em>long run</em> (all factors vary proportionally). Diminishing returns to scale occur mainly due to <em>managerial diseconomies</em> and coordination limits.')}
${trap('Giffen goods (a special subset of inferior goods) violate the Law of Demand — price rise increases quantity demanded due to strong negative income effect outweighing the substitution effect.')}

<h3 data-sec="Elasticity & Market Structures">2. Elasticity &amp; Market Structures</h3>
${MAP('Price Elasticity Spectrum (Ed)', `<svg id="epf-el" viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <linearGradient id="epf-el-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="50%" stop-color="#d97706"/>
      <stop offset="100%" stop-color="#16a34a"/>
    </linearGradient>
  </defs>
  <rect x="40" y="34" width="600" height="12" rx="6" fill="url(#epf-el-grad)"/>

  <circle cx="40" cy="40" r="6" fill="#991b1b"/>
  <text x="40" y="22" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">Ed = 0</text>
  <text x="40" y="64" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Perfectly Inelastic</text>
  <text x="40" y="78" text-anchor="middle" fill="#64748b" font-size="9">Vertical curve</text>
  <text x="40" y="92" text-anchor="middle" fill="#64748b" font-size="9">(Salt, insulin)</text>

  <circle cx="190" cy="40" r="6" fill="#c2410c"/>
  <text x="190" y="22" text-anchor="middle" fill="#c2410c" font-size="11" font-weight="700">0 &lt; Ed &lt; 1</text>
  <text x="190" y="64" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Inelastic</text>
  <text x="190" y="78" text-anchor="middle" fill="#64748b" font-size="9">Steep curve</text>
  <text x="190" y="92" text-anchor="middle" fill="#64748b" font-size="9">(Necessities)</text>

  <circle cx="340" cy="40" r="6" fill="#b45309"/>
  <text x="340" y="22" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">Ed = 1</text>
  <text x="340" y="64" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Unitary Elastic</text>
  <text x="340" y="78" text-anchor="middle" fill="#64748b" font-size="9">Rect. hyperbola</text>
  <text x="340" y="92" text-anchor="middle" fill="#64748b" font-size="9">(TR constant)</text>

  <circle cx="490" cy="40" r="6" fill="#15803d"/>
  <text x="490" y="22" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Ed &gt; 1</text>
  <text x="490" y="64" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Elastic</text>
  <text x="490" y="78" text-anchor="middle" fill="#64748b" font-size="9">Flat curve</text>
  <text x="490" y="92" text-anchor="middle" fill="#64748b" font-size="9">(Luxuries)</text>

  <circle cx="640" cy="40" r="6" fill="#14532d"/>
  <text x="640" y="22" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Ed = inf</text>
  <text x="640" y="64" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Perfectly Elastic</text>
  <text x="640" y="78" text-anchor="middle" fill="#64748b" font-size="9">Horizontal curve</text>
  <text x="640" y="92" text-anchor="middle" fill="#64748b" font-size="9">(Perfect comp.)</text>
</svg>`, 'Total Revenue (TR) rises with a price cut when Ed > 1, stays flat at Ed = 1, and falls when Ed < 1.')}

${MAP('Market Structures Matrix — Pricing Power vs Seller Count', `<svg id="epf-mkt" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="14" y="14" width="154" height="92" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="91" y="34" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Perfect Competition</text>
  <text x="91" y="54" text-anchor="middle" fill="#334155" font-size="9.5">Sellers: Very Many</text>
  <text x="91" y="70" text-anchor="middle" fill="#334155" font-size="9.5">Product: Homogeneous</text>
  <text x="91" y="88" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="700">Price Taker (P = AR = MR)</text>

  <rect x="180" y="14" width="154" height="92" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="257" y="34" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Monopolistic Comp.</text>
  <text x="257" y="54" text-anchor="middle" fill="#334155" font-size="9.5">Sellers: Many</text>
  <text x="257" y="70" text-anchor="middle" fill="#334155" font-size="9.5">Product: Differentiated</text>
  <text x="257" y="88" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="700">Some Control (Ads matter)</text>

  <rect x="346" y="14" width="154" height="92" rx="7" fill="#fffbeb" stroke="#d97706" stroke-width="1.3"/>
  <text x="423" y="34" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">Oligopoly</text>
  <text x="423" y="54" text-anchor="middle" fill="#334155" font-size="9.5">Sellers: Few Large Firms</text>
  <text x="423" y="70" text-anchor="middle" fill="#334155" font-size="9.5">Kinked Demand Curve</text>
  <text x="423" y="88" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="700">Interdependence &amp; Cartels</text>

  <rect x="512" y="14" width="154" height="92" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="589" y="34" text-anchor="middle" fill="#be185d" font-size="11" font-weight="700">Monopoly</text>
  <text x="589" y="54" text-anchor="middle" fill="#334155" font-size="9.5">Sellers: Single Firm</text>
  <text x="589" y="70" text-anchor="middle" fill="#334155" font-size="9.5">Product: No Close Sub.</text>
  <text x="589" y="88" text-anchor="middle" fill="#9d174d" font-size="9.5" font-weight="700">Price Maker (P &gt; MR = MC)</text>
</svg>`, 'Profit-maximization holds at MR = MC in every market structure; long-run normal profit occurs under perfect & monopolistic competition.')}

${T(
  ['Market Type', 'Entry Barriers', 'Long-Run Profit', 'Classic Example'],
  [
    ['Perfect Competition', 'Free entry/exit', 'Normal profit only', 'Agricultural mandi'],
    ['Monopolistic Comp.', 'Low barriers', 'Normal profit only', 'Soaps, restaurants'],
    ['Oligopoly', 'High barriers', 'Super-normal possible', 'Telecom, OPEC, autos'],
    ['Monopoly', 'Blocked / legal', 'Super-normal profit', 'Railways (public utility)'],
  ]
)}

<h3 data-sec="National Income & Macro Concepts">3. National Income &amp; Macro Concepts</h3>
${C('National income measures the flow of final goods and services produced in an accounting year (April 1 – March 31 in India). Intermediate goods are excluded to avoid double counting. Official estimates in India are compiled by the <strong>National Statistical Office (NSO)</strong> under MoSPI.')}

${bento(
  span(4, F('GNP from GDP', '$\\text{GNP} = \\text{GDP} + \\text{NFIA}$', 'NFIA = Net Factor Income from Abroad.')),
  span(4, F('Net from Gross', '$\\text{NDP} = \\text{GDP} - \\text{Dep}$', 'Depreciation = consumption of fixed capital.')),
  span(4, F('Factor Cost from Market', '$\\text{FC} = \\text{MP} - \\text{NIT}$', 'NIT = Indirect Taxes − Subsidies.'))
)}

${T(
  ['Concept', 'Meaning / Valuation', 'SSC High-Yield Fact'],
  [
    ['Nominal GDP', 'Valued at current-year prices', 'Includes inflation effect'],
    ['Real GDP', 'Valued at constant (base-year) prices', 'True measure of real growth'],
    ['GDP Deflator', '(Nominal GDP / Real GDP) × 100', 'Broadest inflation gauge'],
    ['NNP at FC', 'GNP(MP) − Depreciation − NIT', 'Official National Income'],
    ['Personal Income', 'NI − Undistributed Profit − Corp. Tax + Transfers', 'Actual receipts of households'],
  ]
)}

${key('Three identical measurement methods: <strong>Value-Added (Product) Method</strong>, <strong>Income Method</strong> (Rent + Wages + Interest + Profit), and <strong>Expenditure Method</strong> ($Y = C + I + G + (X - M)$).')}

<h3 data-sec="Money, Banking & Monetary Policy">4. Money, Banking &amp; Monetary Policy</h3>
${C('The <strong>Reserve Bank of India (RBI)</strong>, established on 1 April 1935 (nationalised 1949), regulates money supply via the 6-member <strong>Monetary Policy Committee (MPC)</strong>. Its primary objective is price stability (CPI inflation target: 4% ± 2%) while keeping growth in mind.')}

${T(
  ['RBI Tool', 'Mechanism', 'When RBI Raises It'],
  [
    ['Repo Rate', 'Short-term lending rate to banks against G-Secs', 'Borrowing cost rises; controls inflation'],
    ['Reverse Repo / SDF', 'Rate at which RBI absorbs excess bank liquidity', 'Drains liquidity from banks'],
    ['Bank Rate', 'Long-term lending rate (no collateral)', 'Penalises shortfalls; tightens credit'],
    ['CRR', '% of NDTL kept as cash with RBI (no interest)', 'Reduces banks’ lendable funds'],
    ['SLR', '% of NDTL kept in liquid assets (cash/gold/G-Secs)', 'Reduces credit expansion capacity'],
    ['OMO', 'Buying / selling Govt. securities in open market', 'Selling G-Secs absorbs liquidity'],
  ]
)}

${bento(
  span(6, F('Money Supply Aggregates', '$M_1 = C + DD + OD,\\quad M_3 = M_1 + TD$', 'M1 = narrow money; M3 = broad money (most used).')),
  span(6, F('Money Multiplier', '$m = \\frac{1}{\\text{CRR} + \\text{SLR}}$', 'Higher reserve ratios lower credit creation.'))
)}

${trap('<strong>Regional Rural Banks (RRBs)</strong> were set up (1975, Narasimham Committee) to end remote-area debt culture and close the rural credit gap. Ownership: Central Govt 50%, Sponsor Bank 35%, State Govt 15%.')}

<h3 data-sec="Public Finance, Budget & Deficits">5. Public Finance, Budget &amp; Deficits</h3>
${C('Under <strong>Article 112</strong> of the Constitution, the Union Budget is officially termed the <em>Annual Financial Statement</em>. It separates receipts and expenditure into <strong>Revenue Account</strong> (recurring, no asset/liability change) and <strong>Capital Account</strong> (creates/reduces assets or liabilities).')}

${bento(
  span(4, F('Revenue Deficit', '$\\text{RD} = \\text{Rev. Exp} - \\text{Rev. Rec}$', 'Borrowing for day-to-day consumption.')),
  span(4, F('Fiscal Deficit', '$\\text{FD} = \\text{Total Exp} - \\text{Non-debt Rec}$', 'Total borrowing requirement of Govt.')),
  span(4, F('Primary Deficit', '$\\text{PD} = \\text{FD} - \\text{Interest Payments}$', 'Current year’s fiscal gap ex-past debt.'))
)}

${T(
  ['Component', 'Revenue Account (Examples)', 'Capital Account (Examples)'],
  [
    ['Receipts', 'Income tax, GST, Corporate tax, Dividends, Fees', 'Market borrowings, Disinvestment, Loan recoveries'],
    ['Expenditure', 'Salaries, Pensions, Subsidies, Interest payments', 'Highways, Railways, Capital loans to States, Defence capex'],
  ]
)}

<h3 data-sec="Finance Commission, FRBM & Public Debt">6. Finance Commission, FRBM &amp; Public Debt</h3>
${C('<strong>Article 280</strong> empowers the <strong>President of India</strong> to constitute the <strong>Finance Commission</strong> every 5 years (a quasi-judicial body). It recommends vertical and horizontal devolution of central taxes to States and grants-in-aid under Article 275.')}

${T(
  ['Framework / Concept', 'Key Provision / Fact'],
  [
    ['Finance Commission (Art. 280)', 'Constituted by President; Chairman + 4 members. 15th FC (N.K. Singh): 41% vertical share. 16th FC chaired by Arvind Panagariya.'],
    ['FRBM Act, 2003', 'Mandated fiscal discipline: eliminate Revenue Deficit and cap Fiscal Deficit (originally 3% of GDP). Escape clause allows ±0.5% deviation.'],
    ['Public Debt (Art. 292 / 293)', 'Internal debt (G-Secs, T-Bills, small savings) dominates India’s debt profile; external debt is a small fraction.'],
    ['1991 LPG Reforms', 'Balance-of-payments crisis triggered Liberalisation, Privatisation, Globalisation — landmark year for India’s economic policy.'],
    ['Poverty & Governance', 'Key causes: low resource endowment, income/asset inequality, poor access to social services.'],
  ]
)}

${key('Fiscal Policy (taxes &amp; govt spending) is run by the <strong>Ministry of Finance</strong>. Monetary Policy (interest rates &amp; liquidity) is run by the <strong>RBI / MPC</strong>. They act as twin levers of macroeconomic stability.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Determinants of Demand (SSC CGL 2023)',
  'Which of the following is NOT regarded as a determinant of demand for a commodity?',
  '<strong>Answer: Cost of production / Input prices.</strong> Own price, consumer income, prices of related goods, and tastes/preferences determine demand. Input prices determine <em>supply</em>, not demand.')}

${ex('2. Finance Commission (SSC CGL 2023)',
  'The Finance Commission is constituted by the ______ under Article 280 of the Indian Constitution to recommend distribution of tax revenues between the Union and the States.',
  '<strong>Answer: President of India.</strong> It is constituted every 5 years (or earlier if necessary) and submits its report to the President, who lays it before both Houses of Parliament.')}

${ex('3. National Income Valuation (SSC CGL 2023)',
  'The money value of all final goods and services produced in an economy during a year, estimated at some fixed (base-year) prices, is regarded as ______.',
  '<strong>Answer: Real GDP (GDP at constant prices).</strong> Valuing output at current-year prices gives Nominal GDP, which mixes real output growth with inflation.')}

${ex('4. Fiscal vs Primary Deficit (PYQ Archetype)',
  'If Total Expenditure = ₹45 lakh crore, Revenue Receipts = ₹26 lakh crore, Non-debt Capital Receipts = ₹2 lakh crore, and Interest Payments = ₹10 lakh crore, find Fiscal Deficit and Primary Deficit.',
  '<strong>Solution:</strong> Non-debt Receipts = 26 + 2 = ₹28 lakh crore.<br>FD = 45 − 28 = <strong>₹17 lakh crore</strong>.<br>PD = FD − Interest = 17 − 10 = <strong>₹7 lakh crore</strong>.')}

${ex('5. Elasticity & Total Revenue (PYQ Archetype)',
  'A firm raises the price of its product by 10% and quantity demanded drops by 25%. Compute Ed and state the effect on Total Revenue.',
  '<strong>Solution:</strong> Ed = 25% / 10% = <strong>2.5 (> 1, Elastic)</strong>. Because demand is elastic, raising price causes Total Revenue to <strong>fall</strong>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('SSC CGL Paper-III Rapid Recall', [
  'Movement along curve = own price change; shift of curve = any non-price determinant.',
  'Ed = 0 (vertical), Ed = 1 (rectangular hyperbola, TR flat), Ed = infinity (horizontal).',
  'Profit maximisation rule in ALL markets: MR = MC (with MC rising).',
  'National Income = NNP at Factor Cost = GNP(MP) − Depreciation − NIT.',
  'Real GDP uses base-year prices; Nominal GDP uses current-year prices.',
  'RBI Repo/CRR/SLR rise → liquidity contracts → inflation cools.',
  'Primary Deficit = Fiscal Deficit − Interest Payments (never subtract total revenue deficit).',
  'Article 280 = Finance Commission (President); Article 112 = Union Budget.',
  'FRBM Act 2003 = fiscal deficit discipline (3% benchmark, ±0.5% escape clause).',
  '1991 = landmark year of LPG economic reforms in India.',
])}
{{CTA}}`
