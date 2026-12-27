import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Paper-III revision for Financial Management: TVM, capital budgeting, WACC, leverage, capital structure, dividend models, working capital, ratio analysis, and banking essentials.',
  refs: ['Prasanna Chandra — Financial Management', 'I.M. Pandey — Financial Management', 'SSC CGL Tier-II Paper-III PYQs 2017–2026'],
  scope: 'Time value of money, NPV/IRR/PI/Payback, WACC & CAPM, DOL/DFL/DCL, NI/NOI/MM theories, Walter & Gordon models, working capital, financial ratios, RBI & payments banks',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '15 tagged (2017–2026), Paper-III MCQs: 12 banking & financial institutions + 3 core FM'],
  ['Focus', 'NPV vs IRR rules, WACC weights, DOL/DFL/DCL links, ratio benchmarks, RBI & payments bank rules'],
  ['Traps', 'Ignoring tax shield on Kd, confusing book vs market weights, mixing current ratio with quick ratio'],
])}

${MAP('Financial Management Concept Map', `<svg id="fm-map-svg" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Financial Management Concept Map">
  <defs>
    <marker id="fm-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="32" rx="6" fill="#1e293b"/>
  <text x="340" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Goal: Wealth Maximization</text>

  <line x1="270" y1="42" x2="100" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#fm-map-arr)"/>
  <line x1="340" y1="42" x2="340" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#fm-map-arr)"/>
  <line x1="410" y1="42" x2="580" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#fm-map-arr)"/>

  <rect x="18" y="70" width="164" height="30" rx="5" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="100" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">1. Investment Decision</text>
  <rect x="258" y="70" width="164" height="30" rx="5" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="340" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">2. Financing Decision</text>
  <rect x="498" y="70" width="164" height="30" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="580" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">3. Dividend Decision</text>

  <rect x="18" y="110" width="164" height="34" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="100" y="125" text-anchor="middle" font-size="9.5" fill="#334155">TVM · NPV · IRR · PI</text>
  <text x="100" y="138" text-anchor="middle" font-size="9.5" fill="#334155">Payback · Working Capital</text>

  <rect x="258" y="110" width="164" height="34" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="125" text-anchor="middle" font-size="9.5" fill="#334155">WACC · CAPM · Leverage</text>
  <text x="340" y="138" text-anchor="middle" font-size="9.5" fill="#334155">NI · NOI · MM Theory</text>

  <rect x="498" y="110" width="164" height="34" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="580" y="125" text-anchor="middle" font-size="9.5" fill="#334155">Walter · Gordon · MM</text>
  <text x="580" y="138" text-anchor="middle" font-size="9.5" fill="#334155">Ratio Analysis · Control</text>
</svg>`, 'Three core pillars of Financial Management all serve shareholder wealth maximization (maximizing share price / NPV).')}

<h3 data-sec="Time Value of Money (TVM)">1. Time Value of Money (TVM)</h3>
${C('A rupee today is worth more than a rupee tomorrow because of earning capacity, inflation, risk, and liquidity preference. Discounting brings future cash flows to today; compounding moves present cash flows forward.')}
${bento(
  span(6, F('Future Value (Compounding)', '$FV = PV(1 + r)^n$', 'Annual compounding; divide r by m and multiply n by m for m-times/year')),
  span(6, F('Present Value (Discounting)', '$PV = \\frac{FV}{(1 + r)^n}$', 'Discount factor DF = 1 / (1 + r)^n')),
  span(6, F('PV of Ordinary Annuity', '$PV_A = C \\times \\frac{1 - (1+r)^{-n}}{r}$', 'End-of-period equal cash flows C')),
  span(6, F('PV of Perpetuity', '$PV_P = \\frac{C}{r}$', 'Infinite constant stream; growing: C / (r - g)'))
)}
${key('For <b>Annuity Due</b> (beginning-of-period payments), simply multiply the ordinary annuity PV or FV by <code>(1 + r)</code>.')}
${trap('<b>Rule of 72</b> estimates doubling time as <code>72 / r</code> (r in %). Do not use it for exact compounding when options are close.')}

<h3 data-sec="Capital Budgeting (NPV, IRR, PI, Payback)">2. Capital Budgeting (NPV, IRR, PI, Payback)</h3>
${C('Capital budgeting evaluates long-term asset investments. Discounted cash flow (DCF) methods respect TVM and cash flows over the entire life; non-DCF methods ignore TVM.')}
${T(
  ['Method', 'Formula / Metric', 'Accept Rule', 'TVM?'],
  [
    ['<b>NPV</b>', '$\\sum \\frac{CF_t}{(1+k)^t} - I_0$', 'NPV &gt; 0', 'Yes'],
    ['<b>IRR</b>', 'Rate r where NPV(r) = 0', 'IRR &gt; WACC (k)', 'Yes'],
    ['<b>Profitability Index (PI)</b>', '$\\frac{PV(\\text{Inflows})}{I_0}$', 'PI &gt; 1', 'Yes'],
    ['<b>Payback Period</b>', 'Time to recover $I_0$', 'PB &lt; Target', 'No'],
    ['<b>ARR</b>', '$\\frac{\\text{Avg PAT}}{\\text{Avg Investment}}$', 'ARR &gt; Target', 'No'],
  ]
)}

${MAP('NPV Profile Curve (Project Value vs Discount Rate)', `<svg id="fm-npv-svg" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NPV Profile Curve">
  <defs>
    <marker id="fm-npv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="185" fill="#f8fafc" rx="6"/>
  <!-- Axes -->
  <line x1="90" y1="125" x2="620" y2="125" stroke="#334155" stroke-width="1.5" marker-end="url(#fm-npv-arr)"/>
  <line x1="90" y1="162" x2="90" y2="20" stroke="#334155" stroke-width="1.5" marker-end="url(#fm-npv-arr)"/>
  <!-- Labels -->
  <text x="80" y="25" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e293b">NPV</text>
  <text x="615" y="142" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e293b">Discount Rate (k)</text>
  <text x="78" y="129" text-anchor="end" font-size="10" fill="#475569">0</text>
  <!-- Shaded Accept / Reject zones -->
  <rect x="92" y="28" width="288" height="96" fill="#dcfce7" opacity="0.45"/>
  <text x="200" y="46" font-size="10" font-weight="700" fill="#166534">ACCEPT ZONE (NPV &gt; 0)</text>
  <rect x="380" y="126" width="210" height="34" fill="#fee2e2" opacity="0.5"/>
  <text x="485" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">REJECT (NPV &lt; 0)</text>
  <!-- Project A curve (steeper) -->
  <path d="M 90 38 Q 220 72 380 125 Q 470 150 560 165" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <!-- Project B curve (flatter) -->
  <path d="M 90 70 Q 250 92 435 125 Q 510 138 575 147" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="6,3"/>
  <!-- Crossover point -->
  <circle cx="248" cy="86" r="4.5" fill="#7c3aed"/>
  <text x="248" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6d28d9">Fisher Crossover</text>
  <!-- IRR points -->
  <circle cx="380" cy="125" r="4.5" fill="#2563eb"/>
  <text x="380" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">IRR (A)</text>
  <circle cx="435" cy="125" r="4.5" fill="#d97706"/>
  <text x="455" y="114" text-anchor="start" font-size="9.5" font-weight="700" fill="#b45309">IRR (B)</text>
  <!-- Legend -->
  <line x1="455" y1="36" x2="482" y2="36" stroke="#2563eb" stroke-width="2.5"/>
  <text x="488" y="40" font-size="9.5" fill="#1e293b">Project A (Higher NPV at low k)</text>
  <line x1="455" y1="54" x2="482" y2="54" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="488" y="58" font-size="9.5" fill="#1e293b">Project B (Higher IRR)</text>
</svg>`, 'For mutually exclusive projects, NPV and IRR can rank differently below the Fisher crossover rate — always trust NPV.')}

${trap('<b>NPV vs IRR conflict:</b> NPV assumes reinvestment at <b>WACC (k)</b>; IRR assumes reinvestment at <b>IRR</b>. For mutually exclusive projects with scale or timing differences, NPV is theoretically superior.')}

<h3 data-sec="Cost of Capital (WACC & CAPM)">3. Cost of Capital (WACC &amp; CAPM)</h3>
${C('Cost of capital is the minimum required rate of return a firm must earn to maintain its market value. Debt is cheapest because interest is tax-deductible.')}
${bento(
  span(6, F('After-Tax Cost of Debt', '$K_d = I(1 - T)$', 'Interest tax shield lowers effective debt cost')),
  span(6, F('Cost of Preference Share', '$K_p = \\frac{D_p}{NP}$', 'No tax shield on preference dividend')),
  span(6, F('CAPM (Cost of Equity)', '$K_e = R_f + \\beta(R_m - R_f)$', 'Beta measures systematic (market) risk')),
  span(6, F('WACC (Overall Cost)', '$K_o = w_d K_d + w_p K_p + w_e K_e$', 'Sum of weights w = 1; use market weights'))
)}
${key('In the <b>Dividend Growth Model</b>: $K_e = \\frac{D_1}{P_0} + g$, where $D_1 = D_0(1+g)$ is the next expected dividend, not the last paid dividend $D_0$.')}

<h3 data-sec="Leverage Analysis (DOL, DFL, DCL)">4. Leverage Analysis (DOL, DFL, DCL)</h3>
${C('Leverage uses fixed costs (operating or financial) to magnify returns to equity shareholders—and simultaneously magnifies risk.')}
${bento(
  span(4, F('Operating (DOL)', '$\\frac{\\text{Contribution}}{\\text{EBIT}}$', '% change in EBIT / % change in Sales')),
  span(4, F('Financial (DFL)', '$\\frac{\\text{EBIT}}{\\text{EBT}}$', '% change in EPS / % change in EBIT')),
  span(4, F('Combined (DCL)', '$DOL \\times DFL$', '$\\frac{\\text{Contribution}}{\\text{EBT}}$'))
)}

${MAP('Leverage Income-Statement Tree', `<svg id="fm-lev-svg" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leverage Tree Diagram">
  <defs>
    <marker id="fm-lev-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Top row: income statement flow -->
  <rect x="20" y="24" width="105" height="36" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="72" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">Sales</text>
  <text x="72" y="53" text-anchor="middle" font-size="8.5" fill="#0369a1">− Variable Cost</text>
  <line x1="125" y1="42" x2="152" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#fm-lev-arr)"/>

  <rect x="155" y="24" width="110" height="36" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="210" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Contribution</text>
  <text x="210" y="53" text-anchor="middle" font-size="8.5" fill="#1d4ed8">− Fixed Cost (FC)</text>
  <line x1="265" y1="42" x2="292" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#fm-lev-arr)"/>

  <rect x="295" y="24" width="100" height="36" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="345" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">EBIT</text>
  <text x="345" y="53" text-anchor="middle" font-size="8.5" fill="#6d28d9">− Interest (I)</text>
  <line x1="395" y1="42" x2="422" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#fm-lev-arr)"/>

  <rect x="425" y="24" width="100" height="36" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="475" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">EBT</text>
  <text x="475" y="53" text-anchor="middle" font-size="8.5" fill="#b45309">− Tax &amp; Pref Div</text>
  <line x1="525" y1="42" x2="552" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#fm-lev-arr)"/>

  <rect x="555" y="24" width="105" height="36" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="607" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">EPS</text>
  <text x="607" y="53" text-anchor="middle" font-size="8.5" fill="#15803d">Equity Return</text>

  <!-- Brackets for DOL, DFL, DCL -->
  <path d="M 72 68 L 72 80 L 345 80 L 345 68" fill="none" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="132" y="71" width="150" height="19" rx="3" fill="#eff6ff" stroke="#2563eb"/>
  <text x="207" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">DOL (Business Risk)</text>

  <path d="M 345 68 L 345 80 L 607 80 L 607 68" fill="none" stroke="#d97706" stroke-width="1.5"/>
  <rect x="401" y="71" width="150" height="19" rx="3" fill="#fffbeb" stroke="#d97706"/>
  <text x="476" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">DFL (Financial Risk)</text>

  <path d="M 72 98 L 72 118 L 607 118 L 607 98" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <rect x="235" y="108" width="210" height="22" rx="4" fill="#1e293b"/>
  <text x="340" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">DCL = DOL × DFL (Total Risk)</text>
</svg>`, 'High fixed operating costs inflate DOL; high debt interest inflates DFL. Safe firms avoid combining high DOL with high DFL.')}

<h3 data-sec="Capital Structure Theories">5. Capital Structure Theories (NI, NOI, MM)</h3>
${T(
  ['Theory', 'Relevance to Firm Value (V)', 'Core Mechanism / Formula'],
  [
    ['<b>Net Income (NI)</b> — Durand', '<b>Relevant</b> (more debt raises V)', '$K_d$ and $K_e$ stay constant; WACC falls with debt'],
    ['<b>Net Operating Income (NOI)</b>', '<b>Irrelevant</b> (V is constant)', 'Cheap debt raises $K_e$ proportionally; WACC constant'],
    ['<b>Traditional Approach</b>', '<b>Relevant</b> (optimal range exists)', 'Moderate debt lowers WACC; excess debt spikes risk'],
    ['<b>MM Without Tax (1958)</b>', '<b>Irrelevant</b> ($V_L = V_U$)', 'Homemade leverage arbitrage equalizes firm values'],
    ['<b>MM With Tax (1963)</b>', '<b>Relevant</b> ($V_L = V_U + T \\cdot D$)', 'Interest tax shield creates value; 100% debt optimal in theory'],
  ]
)}

<h3 data-sec="Dividend Policy Models (Walter & Gordon)">6. Dividend Policy Models (Walter &amp; Gordon)</h3>
${bento(
  span(6, F("Walter's Model", '$P = \\frac{D + \\frac{r}{K_e}(E - D)}{K_e}$', 'Relates internal return r vs cost of equity K_e')),
  span(6, F("Gordon's Model", '$P = \\frac{E(1 - b)}{K_e - br}$', 'Retention ratio b; growth g = b × r'))
)}
${T(
  ['Firm Type', 'Condition', 'Optimal Payout (Walter &amp; Gordon)'],
  [
    ['<b>Growth Firm</b>', '$r > K_e$', '<b>0% payout</b> (retain 100% — firm earns more than investors)'],
    ['<b>Normal Firm</b>', '$r = K_e$', '<b>Indifferent</b> (dividend policy does not affect share price)'],
    ['<b>Declining Firm</b>', '$r < K_e$', '<b>100% payout</b> (distribute all earnings to shareholders)'],
  ]
)}
${key('<b>MM Dividend Irrelevance:</b> In perfect markets (no taxes, no flotation costs), dividend policy does not affect firm value — investors are indifferent between dividends and capital gains.')}

<h3 data-sec="Working Capital & Ratio Analysis">7. Working Capital &amp; Ratio Analysis</h3>
${C('Net Working Capital is <b>Current Assets minus Current Liabilities (CA − CL)</b>. Gross working capital is simply total current assets. The cash conversion cycle measures how fast cash invested in inventory returns as cash.')}
${bento(
  span(6, F('Operating Cycle', '$\\text{Inv Days} + \\text{Rec Days}$', 'Raw material to cash collection')),
  span(6, F('Cash Conversion Cycle', '$\\text{Operating Cycle} - \\text{Pay Days}$', 'Shorter CCC = better liquidity'))
)}

${MAP('Key Financial Ratios Dashboard', `<svg id="fm-rat-svg" viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Financial Ratios Dashboard">
  <!-- 4 cards -->
  <rect x="10" y="10" width="158" height="136" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <rect x="10" y="10" width="158" height="26" rx="6" fill="#1d4ed8"/>
  <text x="89" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">LIQUIDITY</text>
  <text x="22" y="56" font-size="9.5" font-weight="700" fill="#1e3a8a">Current Ratio</text>
  <text x="22" y="70" font-size="9" fill="#334155">CA / CL  (Ideal 2:1)</text>
  <text x="22" y="96" font-size="9.5" font-weight="700" fill="#1e3a8a">Quick (Acid-Test)</text>
  <text x="22" y="110" font-size="9" fill="#334155">(CA − Inv − Pre) / CL</text>
  <text x="22" y="128" font-size="8.5" font-weight="700" fill="#1d4ed8">Ideal Benchmark: 1:1</text>

  <rect x="178" y="10" width="158" height="136" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <rect x="178" y="10" width="158" height="26" rx="6" fill="#15803d"/>
  <text x="257" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">SOLVENCY</text>
  <text x="190" y="56" font-size="9.5" font-weight="700" fill="#14532d">Debt-Equity Ratio</text>
  <text x="190" y="70" font-size="9" fill="#334155">Total Debt / Equity (2:1)</text>
  <text x="190" y="96" font-size="9.5" font-weight="700" fill="#14532d">Interest Coverage</text>
  <text x="190" y="110" font-size="9" fill="#334155">EBIT / Interest</text>
  <text x="190" y="128" font-size="8.5" font-weight="700" fill="#15803d">Higher = Safer Debt</text>

  <rect x="346" y="10" width="158" height="136" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <rect x="346" y="10" width="158" height="26" rx="6" fill="#b45309"/>
  <text x="425" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">PROFITABILITY</text>
  <text x="358" y="56" font-size="9.5" font-weight="700" fill="#78350f">Net Profit Margin</text>
  <text x="358" y="70" font-size="9" fill="#334155">PAT / Sales × 100</text>
  <text x="358" y="96" font-size="9.5" font-weight="700" fill="#78350f">ROE (DuPont)</text>
  <text x="358" y="110" font-size="9" fill="#334155">NPM × Asset Turn × EM</text>
  <text x="358" y="128" font-size="8.5" font-weight="700" fill="#b45309">ROCE = EBIT / Cap Emp</text>

  <rect x="514" y="10" width="156" height="136" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
  <rect x="514" y="10" width="156" height="26" rx="6" fill="#6d28d9"/>
  <text x="592" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">ACTIVITY</text>
  <text x="526" y="56" font-size="9.5" font-weight="700" fill="#4c1d95">Inventory Turnover</text>
  <text x="526" y="70" font-size="9" fill="#334155">COGS / Avg Inventory</text>
  <text x="526" y="96" font-size="9.5" font-weight="700" fill="#4c1d95">Debtors Turnover</text>
  <text x="526" y="110" font-size="9" fill="#334155">Credit Sales / Avg Rec</text>
  <text x="526" y="128" font-size="8.5" font-weight="700" fill="#6d28d9">Higher = Faster Cycle</text>
</svg>`, 'DuPont identity splits ROE into Margin × Efficiency (Asset Turnover) × Leverage (Equity Multiplier).')}

<h3 data-sec="Banking & Financial Institutions (PYQ High-Yield)">8. Banking &amp; Financial Institutions (PYQ High-Yield)</h3>
${C('Most tagged PYQs (12 of 15) in this SSC Paper-III chapter test RBI supervisory functions, commercial bank agency vs utility functions, Payments Banks, RRBs, and GIFT City.')}
${T(
  ['Entity / Concept', 'Key SSC Exam Facts'],
  [
    ['<b>Payments Banks</b>', 'RBI guidelines: 27 Nov 2014. <b>Cannot</b> issue credit cards or give loans. Demand deposits capped at Rs 2 lakh/customer. First operational: <b>Airtel Payments Bank</b> (Nov 2016 pilot).'],
    ['<b>Commercial Bank Functions</b>', '<b>Primary:</b> Accepting deposits, granting loans. <b>Secondary — Agency:</b> Collecting cheques, standing instructions, acting as trustee. <b>General Utility:</b> Lockers, DD, underwriting.'],
    ['<b>RBI Supervisory Functions</b>', 'Licensing banks, inspection/audit, regulating branches, approving mergers, enforcing CRR/SLR compliance.'],
    ['<b>GIFT City (IFSC)</b>', '<b>Gujarat International Finance Tec-City</b> — India’s first International Financial Services Centre (Gandhinagar).'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Payments Bank Restrictions (SSC CGL 2020/2023 PYQ)',
  'As per RBI guidelines, a Payments Bank CANNOT perform which of the following activities?',
  '<b>Answer: Issuing loans and credit cards.</b> Payments banks accept demand deposits (up to Rs 2 lakh) and provide remittance/ATM/debit card services, but they are strictly prohibited from lending or issuing credit cards.'
)}

${ex('2. Capital Budgeting — NPV Calculation',
  'A project costs ₹1,00,000 and yields ₹60,000 in Year 1 and ₹60,000 in Year 2. If WACC is 10%, find NPV.',
  '$PV = \\frac{60{,}000}{1.1} + \\frac{60{,}000}{1.21} = 54{,}545 + 49{,}587 = ₹1{,}04{,}132$.<br>$NPV = 1{,}04{,}132 - 1{,}00{,}000 = \\mathbf{+₹4{,}132}$. Since NPV &gt; 0, <b>Accept</b>.'
)}

${ex('3. After-Tax WACC Shortcut',
  'A firm has 40% debt (pre-tax cost 10%, tax rate 30%) and 60% equity (cost 15%). Compute WACC.',
  '$K_d = 10\\%(1 - 0.30) = 7\\%$.<br>$WACC = (0.40 \\times 7\\%) + (0.60 \\times 15\\%) = 2.8\\% + 9.0\\% = \\mathbf{11.8\\%}$.'
)}

${ex('4. Combined Leverage (DOL × DFL)',
  'Contribution = ₹3,00,000, Fixed Cost = ₹1,00,000, Interest = ₹50,000. Find DCL.',
  '$EBIT = 3{,}00{,}000 - 1{,}00{,}000 = ₹2{,}00{,}000$; $EBT = 2{,}00{,}000 - 50{,}000 = ₹1{,}50{,}000$.<br>$DOL = 3/2 = 1.5$, $DFL = 2/1.5 = 1.33$. $DCL = \\frac{\\text{Contribution}}{EBT} = \\frac{3{,}00{,}000}{1{,}50{,}000} = \\mathbf{2.0}$.'
)}

${ex('5. Quick Ratio Trap (Inventory Exclusion)',
  'Current Assets = ₹4,00,000, Inventory = ₹1,20,000, Prepaid Expenses = ₹30,000, Current Liabilities = ₹2,00,000. Find Current Ratio and Quick Ratio.',
  'Current Ratio $= 4{,}00{,}000 / 2{,}00{,}000 = \\mathbf{2:1}$.<br>Quick Assets $= 4{,}00{,}000 - 1{,}20{,}000 - 30{,}000 = ₹2{,}50{,}000$. Quick Ratio $= 2{,}50{,}000 / 2{,}00{,}000 = \\mathbf{1.25:1}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick pre-exam verification', [
  '<b>NPV &gt; 0</b> ⇔ <b>PI &gt; 1</b> ⇔ <b>IRR &gt; WACC</b> for independent projects; trust <b>NPV</b> if mutually exclusive.',
  'Always multiply pre-tax debt cost by <b>(1 − T)</b>; never apply tax shield to preference or equity dividends.',
  '<b>DCL = DOL × DFL = Contribution / EBT</b>.',
  '<b>MM with tax:</b> $V_L = V_U + T \\cdot D$.',
  '<b>Walter/Gordon:</b> $r > K_e \\Rightarrow 0\\%$ payout; $r < K_e \\Rightarrow 100\\%$ payout.',
  '<b>Payments Banks:</b> no lending, no credit cards; Airtel was the first operational (Nov 2016 pilot).',
])}
{{CTA}}`
