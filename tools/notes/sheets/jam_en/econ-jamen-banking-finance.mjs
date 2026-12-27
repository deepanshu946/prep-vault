import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Banking, Finance & Fiscal Policy in India: RBI functions & monetary policy corridor (SDF < Repo < MSF = Bank Rate), CRR/SLR & money multiplier (M = m·H), Monetary Policy Committee (MPC) & Flexible Inflation Targeting (4% ± 2%), Taylor Rule, Financial Regulators (RBI, SEBI, IRDAI, PFRDA, IBBI), Narasimham Committee, Laffer Curve, Tax Buoyancy vs Elasticity, FRBM & Union Budget deficits.',
  refs: ['RBI Handbook of Statistics & Monetary Policy Framework', 'Uma Kapila — Indian Economy', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'RBI functions & monetary instruments (CRR, SLR, Repo, Reverse Repo, SDF, MSF, Bank Rate, OMO), LAF rate corridor ordering, money multiplier with currency-deposit ratio, MPC & inflation targeting (2015–16, 4% ± 2%), Taylor Rule, Indian financial regulators & statutory establishment years (RBI 1934, SEBI 1992, IRDAI 1999, PFRDA 2013, IBBI 2016), Narasimham Committee (1991), Laffer Curve, tax buoyancy vs tax elasticity, fiscal/revenue/primary deficits & FRBM, PSU dividends & disinvestment',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '19 (15 MCQ · 2 MSQ · 2 NAT)'],
  ['Weightage', 'SINGLE HIGHEST-YIELD Indian Economy chapter (~7–8% of JAM EN!)'],
  ['Top Subtopics', 'Banking, RBI, CRR/SLR & Regulators (11) · Fiscal, Tax Buoyancy, Laffer & Monetary Policy (8)'],
  ['Frequent Traps', 'LAF Corridor: SDF (or Rev. Repo) < Repo < MSF = Bank Rate · Inflation target = 4% ± 2% (2% to 6%) · Tax Buoyancy vs Elasticity · Statutory Act years'],
])}

${MAP('Big-Picture Concept Map — Indian Monetary, Banking & Fiscal Architecture', `<svg id="bf-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="bf-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="154" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="85" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. RBI &amp; Monetary Policy</text>
  <text x="85" y="58" text-anchor="middle" font-size="8.6" fill="#0c4a6e">MPC (6 members, 2016)</text>
  <text x="85" y="74" text-anchor="middle" font-size="8.6" fill="#0c4a6e">CPI Target: 4% ± 2%</text>
  <text x="85" y="90" text-anchor="middle" font-size="8.6" fill="#0c4a6e">LAF: SDF &lt; Repo &lt; MSF</text>
  <text x="85" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">Taylor Rule</text>

  <line x1="162" y1="74" x2="184" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#bf-arr)"/>

  <rect x="188" y="20" width="150" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="263" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">2. Money &amp; Reserves</text>
  <text x="263" y="58" text-anchor="middle" font-size="8.6" fill="#14532d">m = (1+c) / (c+r+e)</text>
  <text x="263" y="74" text-anchor="middle" font-size="8.6" fill="#14532d">CRR (cash at RBI, 0% int)</text>
  <text x="263" y="90" text-anchor="middle" font-size="8.6" fill="#14532d">SLR (liquid assets, G-Sec)</text>
  <text x="263" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">ΔM = m · ΔH</text>

  <line x1="338" y1="74" x2="360" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#bf-arr)"/>

  <rect x="364" y="20" width="148" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="438" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">3. Regulators</text>
  <text x="438" y="58" text-anchor="middle" font-size="8.6" fill="#4c1d95">RBI (1934) · SEBI (1992)</text>
  <text x="438" y="74" text-anchor="middle" font-size="8.6" fill="#4c1d95">IRDAI (1999) · PFRDA (13)</text>
  <text x="438" y="90" text-anchor="middle" font-size="8.6" fill="#4c1d95">IBBI (2016) · Narasimham</text>
  <text x="438" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#5b21b6">Statutory Acts</text>

  <line x1="512" y1="74" x2="534" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#bf-arr)"/>

  <rect x="538" y="20" width="134" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="605" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">4. Fiscal &amp; Tax</text>
  <text x="605" y="58" text-anchor="middle" font-size="8.6" fill="#78350f">Laffer Curve (T vs t)</text>
  <text x="605" y="74" text-anchor="middle" font-size="8.6" fill="#78350f">Tax Buoyancy &amp; Elast.</text>
  <text x="605" y="90" text-anchor="middle" font-size="8.6" fill="#78350f">FD, RD, PD &amp; FRBM</text>
  <text x="605" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">PSUs &amp; Exchequer</text>
</svg>`, 'Integration of RBI monetary tools, money creation, statutory financial regulators, and fiscal/taxation analytics.')}

<h3 data-sec="1. RBI Functions, LAF Corridor & Inflation Targeting">1. RBI Functions, LAF Corridor &amp; Taylor Rule</h3>
${bento(
  span(6, F('LAF Policy Rate Ordering (JAM EN 2026 Q18)', '$\\text{Reverse Repo} \\le \\text{SDF} < \\text{Repo Rate} < \\text{MSF} = \\text{Bank Rate}$', 'Corridor width: ±25 bps around Repo (SDF = Repo − 25 bps; MSF = Repo + 25 bps)')),
  span(6, F('Flexible Inflation Targeting (FIT, 2015–16)', '$\\text{CPI (Combined) Target} = 4\\% \\pm 2\\% \\quad\\text{(Tolerance band: } 2\\% \\text{ to } 6\\%\\text{)}$', 'Adopted via 2015 Monetary Policy Framework Agreement &amp; 2016 RBI Act amendment')),
  span(12, F('Taylor Rule (JAM EN 2026 Q16)', '$i_t = r^* + \\pi_t + 0.5(\\pi_t - \\pi^*) + 0.5(y_t - y^*)$', 'Central banks set nominal policy rate $i_t$ systematically in response to <b>inflation gap</b> and <b>output gap</b>'))
)}

<div style="margin:10px 0;">
<svg id="bf-corridor" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">RBI Liquidity Adjustment Facility (LAF) Interest Rate Corridor (Ascending Order)</text>
  <!-- Number line -->
  <line x1="46" y1="64" x2="634" y2="64" stroke="#64748b" stroke-width="2"/>
  <!-- Shaded active corridor -->
  <rect x="200" y="54" width="280" height="20" rx="4" fill="rgba(2,132,199,0.14)" stroke="#0284c7" stroke-width="1.2"/>
  <circle cx="96" cy="64" r="5" fill="#94a3b8"/>
  <circle cx="200" cy="64" r="5.5" fill="#16a34a"/>
  <circle cx="340" cy="64" r="6" fill="#0284c7"/>
  <circle cx="480" cy="64" r="5.5" fill="#dc2626"/>
  <circle cx="586" cy="64" r="5" fill="#dc2626"/>
  <text x="96" y="47" text-anchor="middle" font-size="8.6" font-weight="700" fill="#475569">Fixed Rev. Repo</text>
  <text x="200" y="47" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">SDF (Floor)</text>
  <text x="340" y="47" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">REPO RATE</text>
  <text x="480" y="47" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">MSF (Ceiling)</text>
  <text x="586" y="47" text-anchor="middle" font-size="8.6" font-weight="700" fill="#9f1239">Bank Rate</text>
  <text x="200" y="92" text-anchor="middle" font-size="8.2" fill="#166534">Repo − 0.25% (no collat.)</text>
  <text x="340" y="92" text-anchor="middle" font-size="8.2" fill="#0369a1">Policy Benchmark (MPC)</text>
  <text x="480" y="92" text-anchor="middle" font-size="8.2" fill="#dc2626">Repo + 0.25% (overnight)</text>
  <text x="586" y="92" text-anchor="middle" font-size="8.2" fill="#9f1239">= MSF (penal rate)</text>
</svg>
</div>

${T(['RBI Functions (What RBI DOES vs DOES NOT Do — JAM EN 2025 Q10)', 'Key Details'], [
  ['<b>Core Functions</b>', 'Issuer of currency (all notes except ₹1 note &amp; coins, issued by Ministry of Finance); Banker to the Government (Centre &amp; States); Banker\'s Bank &amp; Lender of Last Resort; Custodian of Forex Reserves; Controller of Credit &amp; Payment Systems (NEFT/RTGS/UPI via NPCI).'],
  ['<b>NOT RBI Functions</b>', '<b>Does NOT</b> accept deposits from or lend directly to the general public; <b>does NOT</b> regulate capital markets (SEBI), insurance (IRDAI), or pensions (PFRDA); <b>does NOT</b> collect taxes or frame Union Budget.'],
  ['<b>Monetary Policy Committee (MPC)</b>', '<b>6 members</b> (3 RBI: Governor as ex-officio Chair, Deputy Governor, 1 ED + 3 Govt-appointed external experts for 4 yrs); meets at least 4 times/yr; RBI Governor has a <b>casting vote</b> in a tie; failure = CPI outside 2–6% for <b>3 consecutive quarters</b>.'],
])}

<h3 data-sec="2. CRR, SLR & Money Multiplier">2. CRR, SLR &amp; Money Multiplier</h3>
${bento(
  span(6, F('Money Multiplier (with Currency &amp; Excess Res.)', '$m = \\frac{1 + c}{c + r + e} \\implies \\Delta M = m\\cdot \\Delta H$', '$c = C/D$ (currency-deposit), $r = \\text{CRR}$, $e = \\text{excess reserve ratio}$')),
  span(6, F('Simple Deposit Multiplier (c = 0, e = 0)', '$m_D = \\frac{1}{\\text{CRR}} \\quad;\\quad \\text{High-Powered Money } H = C + R$', 'Higher CRR or higher $c$ strictly <b>reduces</b> money multiplier $m$'))
)}

${VS(
  'Cash Reserve Ratio (CRR)',
  ['Minimum fraction of bank NDTL kept as <b>cash with RBI</b>.', 'Earns <b>ZERO interest</b> from RBI.', 'Direct, powerful quantitative tool; cut in CRR immediately boosts bank liquidity &amp; money multiplier.'],
  'Statutory Liquidity Ratio (SLR)',
  ['Minimum fraction of NDTL kept <b>by the bank itself</b> in liquid assets: cash, gold, or approved <b>Government Securities (G-Secs)</b>.', '<b>Earns interest/return</b> (coupon on G-Secs).', 'Ensures bank solvency and creates a captive market for government borrowing.']
)}

<h3 data-sec="3. Indian Financial Regulators & Committees">3. Financial Regulators &amp; Reform Committees</h3>
${MATRIX(['Regulator', 'Statutory Act / Est. Year', 'Sector Regulated', 'Headquarters'], [
  ['<b>RBI</b> (Reserve Bank of India)', 'RBI Act, <b>1934</b> (ops Apr 1, 1935; nationalised 1949)', 'Banking, NBFCs, Money &amp; Forex Markets, Monetary Policy', 'Mumbai'],
  ['<b>SEBI</b> (Securities &amp; Exchange Board)', 'Non-stat. 1988; Statutory via SEBI Act, <b>1992</b>', 'Capital Markets (Stock Exchanges, Mutual Funds, FPIs)', 'Mumbai'],
  ['<b>IRDAI</b> (Insurance Regulatory &amp; Dev.)', 'IRDA Act, <b>1999</b>', 'Life, General &amp; Health Insurance', 'Hyderabad'],
  ['<b>PFRDA</b> (Pension Fund Regulatory)', 'PFRDA Act, <b>2013</b>', 'National Pension System (NPS) &amp; Pension Funds', 'New Delhi'],
  ['<b>IBBI</b> (Insolvency &amp; Bankruptcy Board)', 'IBC, <b>2016</b>', 'Insolvency Professionals, Corporate Resolution (CIRP)', 'New Delhi'],
])}

${key('<b>Narasimham Committee (1991 — JAM EN 2025 Q02):</b> Set up in 1991 to examine the structure, organization, and functions of the Indian financial system. Recommended phased reduction of SLR &amp; CRR, interest rate deregulation, 8% Basel CAR norms, prudential income-recognition/NPA norms, entry of new private banks, and 4-tier banking structure. (Narasimham II in 1998 focused on bank mergers, narrow banking, and Asset Reconstruction Companies.)')}

<h3 data-sec="4. Fiscal Policy, Laffer Curve, Tax Buoyancy & Deficits">4. Fiscal Policy: Laffer Curve, Tax Buoyancy &amp; Deficits</h3>
${bento(
  span(6, F('Tax Buoyancy (JAM EN 2025 Q28)', '$\\text{Tax Buoyancy} = \\frac{\\%\\Delta \\text{Total Tax Revenue}}{\\%\\Delta \\text{GDP (or Tax Base)}}$', 'Includes BOTH automatic growth AND discretionary tax rate/base changes!')),
  span(6, F('Tax Elasticity', '$\\text{Tax Elasticity} = \\frac{\\%\\Delta \\text{Tax Revenue (at constant tax laws)}}{\\%\\Delta \\text{GDP}}$', 'Pure automatic responsiveness; excludes discretionary policy changes')),
  span(12, F('Union Budget Deficit Identities', '$\\text{FD} = \\text{Total Exp} - (\\text{Rev. Receipts} + \\text{Non-Debt Cap. Receipts}) \\;;\\; \\text{PD} = \\text{FD} - \\text{Interest Payments}$', 'Revenue Deficit $\\text{RD} = \\text{Rev. Exp} - \\text{Rev. Receipts}$; Effective RD $= \\text{RD} - \\text{Grants for Capital Assets}$'))
)}

<div style="margin:10px 0;">
<svg id="bf-laffer" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Laffer Curve -->
  <g transform="translate(14,10)">
    <rect x="0" y="0" width="318" height="120" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="159" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Laffer Curve: Tax Revenue (T) vs Tax Rate (t)</text>
    <line x1="36" y1="98" x2="294" y2="98" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="98" x2="36" y2="26" stroke="#475569" stroke-width="1.2"/>
    <path d="M36,98 Q160,10 284,98" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="2.2"/>
    <line x1="160" y1="34" x2="160" y2="98" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3,2"/>
    <circle cx="160" cy="54" r="3.5" fill="#0284c7"/>
    <text x="160" y="110" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">t* (Max Rev)</text>
    <text x="98" y="84" text-anchor="middle" font-size="8" fill="#166534">Normal Range</text>
    <text x="224" y="84" text-anchor="middle" font-size="8" fill="#be123c">Prohibitive Range</text>
    <text x="36" y="110" text-anchor="middle" font-size="8" fill="#475569">0%</text>
    <text x="284" y="110" text-anchor="middle" font-size="8" fill="#475569">100%</text>
    <text x="24" y="34" font-size="8.5" fill="#334155">T</text>
  </g>
  <!-- Right: PSU Impact on Government Exchequer -->
  <g transform="translate(348,10)">
    <rect x="0" y="0" width="318" height="120" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="159" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">How PSUs Affect the Government Exchequer</text>
    <text x="14" y="38" font-size="8.8" fill="#14532d"><b>Inflows (+):</b> Corporate taxes, excise/GST, <b>dividends</b></text>
    <text x="24" y="52" font-size="8.6" fill="#14532d">(non-tax rev.), interest on loans, <b>disinvestment</b></text>
    <text x="24" y="66" font-size="8.6" fill="#14532d">proceeds (non-debt capital receipts).</text>
    <text x="14" y="86" font-size="8.8" fill="#be123c"><b>Outflows (−):</b> Equity infusions, budgetary support,</text>
    <text x="24" y="100" font-size="8.6" fill="#be123c">subsidies &amp; loss-making PSU bailouts.</text>
    <text x="159" y="114" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0369a1">(Tested in JAM EN 2025 Q17!)</text>
  </g>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="bf-reg" viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="78" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#5b21b6">Quick Memory Strip — Statutory Years of Financial Regulators (JAM EN 2023 Q27 &amp; 2026 Q40)</text>
  <rect x="26" y="34" width="114" height="38" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="83" y="51" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">RBI</text><text x="83" y="65" text-anchor="middle" font-size="8.4" fill="#0c4a6e">Act 1934</text>
  <rect x="154" y="34" width="114" height="38" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="211" y="51" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">SEBI</text><text x="211" y="65" text-anchor="middle" font-size="8.4" fill="#14532d">Act 1992</text>
  <rect x="282" y="34" width="114" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="339" y="51" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">IRDAI</text><text x="339" y="65" text-anchor="middle" font-size="8.4" fill="#78350f">Act 1999</text>
  <rect x="410" y="34" width="114" height="38" rx="6" fill="#ede9fe" stroke="#7c3aed"/><text x="467" y="51" text-anchor="middle" font-size="9.2" font-weight="700" fill="#5b21b6">PFRDA</text><text x="467" y="65" text-anchor="middle" font-size="8.4" fill="#4c1d95">Act 2013</text>
  <rect x="538" y="34" width="114" height="38" rx="6" fill="#ffe4e6" stroke="#e11d48"/><text x="595" y="51" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">IBBI</text><text x="595" y="65" text-anchor="middle" font-size="8.4" fill="#881337">IBC 2016</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Money Multiplier &amp; High-Powered Money Injection (JAM EN 2024 Q43 — NAT)',
  'Suppose $\\text{CRR} = 5\\%$, commercial banks hold zero excess reserves ($e = 0$), and the cash-to-deposit ratio is $c = 5\\%$. To increase the money supply by ₹10,500 crores, how much high-powered money $\\Delta H$ (in ₹ crores) should the central bank inject?',
  'Compute the money multiplier: $m = \\frac{1 + c}{c + r + e} = \\frac{1 + 0.05}{0.05 + 0.05 + 0} = \\frac{1.05}{0.10} = 10.5$.<br/>Since $\\Delta M = m\\cdot \\Delta H$: $\\Delta H = \\frac{10{,}500}{10.5} =$ <b>1000</b> (₹1,000 crores).')}

${ex('2. RBI Policy Rate Magnitude Ordering (JAM EN 2026 Q18)',
  'In the context of RBI\'s monetary policy, what is the correct ascending order of magnitude among Reverse Repo / SDF, Repo Rate, and MSF / Bank Rate?',
  'Under RBI\'s LAF corridor, <b>Reverse Repo $\\le$ SDF &lt; Repo Rate &lt; MSF = Bank Rate</b>. (SDF is the floor at Repo − 25 bps; MSF is the ceiling at Repo + 25 bps.)')}

${ex('3. Inflation Targeting, Taylor Rule &amp; Laffer Curve (JAM EN 2025 Q03, 2026 Q08 &amp; Q16)',
  '(a) What inflation tolerance band did RBI\'s 2015 inflation targeting policy prescribe? (b) What is the Taylor Rule used for? (c) Which curve links tax revenue and tax rate?',
  '(a) <b>2% to 6%</b> (4% ± 2% CPI Combined).<br/>(b) Central banks use the <b>Taylor Rule</b> to set the short-term nominal policy interest rate in response to inflation deviations from target and the output gap.<br/>(c) The <b>Laffer Curve</b> (inverted U-shape).')}

${ex('4. Statutory Financial Regulators Matching (JAM EN 2023 Q27 &amp; 2026 Q40)',
  'Match each Indian statutory financial regulator with the year of its Parliamentary Act: (a) RBI, (b) SEBI, (c) IRDAI, (d) IBBI.',
  '<b>RBI → 1934</b> (RBI Act) · <b>SEBI → 1992</b> (SEBI Act) · <b>IRDAI → 1999</b> (IRDA Act) · <b>IBBI → 2016</b> (Insolvency &amp; Bankruptcy Code). Note: Organizations like NITI Aayog or NPCI/banks are NOT statutory financial regulators.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>Money Multiplier:</b> $m = \\frac{1+c}{c+r+e}$ — ALWAYS plug $c$ and $r$ as decimals (e.g., $0.05$, not $5$!).',
  '<b>LAF Corridor:</b> Reverse Repo $\\le$ SDF (floor) &lt; Repo Rate &lt; MSF (ceiling) = Bank Rate.',
  '<b>Inflation Targeting:</b> CPI Combined <b>4% ± 2% (2%–6%)</b>; MPC has 6 members (3 RBI + 3 external); RBI Governor has casting vote.',
  '<b>Tax Buoyancy vs Elasticity:</b> Buoyancy = total $\\%\\Delta T / \\%\\Delta \\text{GDP}$ (includes discretionary policy changes); Elasticity holds tax laws constant.',
  '<b>Statutory Years:</b> RBI 1934, SEBI 1992, IRDAI 1999, PFRDA 2013, IBBI 2016; <b>Narasimham Committee = 1991</b> (financial system reforms).',
  '<b>Laffer Curve:</b> Inverted U-shape between tax rate $t$ and tax revenue $T$; zero revenue at $t = 0\\%$ and $t = 100\\%$.',
])}
{{CTA}}`
