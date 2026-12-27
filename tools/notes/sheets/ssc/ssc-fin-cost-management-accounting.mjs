import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Paper-III revision for Cost Sheet, Elements of Cost, EOQ, Marginal Costing (BEP, P/V Ratio, MoS), Standard Costing Variances, and Budgeting.',
  refs: ['ICAI Cost & Management Accounting', 'M.N. Arora Cost Accounting', 'SSC CGL Tier-II Paper-III PYQs 2017–2026'],
  scope: 'Cost sheet & elements of cost, inventory valuation (FIFO/LIFO/WA), material/labour/overhead, EOQ, marginal costing & BEP, standard costing variances, budgeting',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '19 MCQs (18 Cost Sheet & Inventory, 1 Marginal Costing/BEP)'],
  ['Focus', 'Cost sheet stages, COGS, inventory valuation & exclusions, BEP/P/V/MoS formulas, EOQ, variances'],
  ['Traps', 'Excluded inventory costs (abnormal waste, storage, admin, selling), FIFO vs LIFO in inflation, adverse vs favourable variance signs'],
])}

${MAP(
  'Cost & Management Accounting — Concept Map',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="cma-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="220" y="10" width="240" height="34" rx="6" fill="#0f172a"/>
    <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Cost &amp; Management Accounting</text>

    <line x1="340" y1="44" x2="340" y2="62" stroke="#475569" stroke-width="1.5"/>
    <line x1="85" y1="62" x2="595" y2="62" stroke="#475569" stroke-width="1.5"/>

    <line x1="85" y1="62" x2="85" y2="80" stroke="#475569" stroke-width="1.5" marker-end="url(#cma-map-arr)"/>
    <line x1="255" y1="62" x2="255" y2="80" stroke="#475569" stroke-width="1.5" marker-end="url(#cma-map-arr)"/>
    <line x1="425" y1="62" x2="425" y2="80" stroke="#475569" stroke-width="1.5" marker-end="url(#cma-map-arr)"/>
    <line x1="595" y1="62" x2="595" y2="80" stroke="#475569" stroke-width="1.5" marker-end="url(#cma-map-arr)"/>

    <rect x="10" y="82" width="150" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="85" y="102" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Cost Sheet &amp; Elements</text>
    <text x="85" y="118" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Prime, Factory, COP,</text>
    <text x="85" y="131" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">COGS, Total Cost, Profit</text>

    <rect x="180" y="82" width="150" height="58" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <text x="255" y="102" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Material &amp; EOQ</text>
    <text x="255" y="118" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">FIFO / LIFO / Wtd Avg</text>
    <text x="255" y="131" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">EOQ, Stock Levels, OH</text>

    <rect x="350" y="82" width="150" height="58" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="425" y="102" text-anchor="middle" fill="#713f12" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Marginal &amp; CVP</text>
    <text x="425" y="118" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Contribution, P/V Ratio</text>
    <text x="425" y="131" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">BEP &amp; Margin of Safety</text>

    <rect x="520" y="82" width="150" height="58" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
    <text x="595" y="102" text-anchor="middle" fill="#831843" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Control &amp; Budgets</text>
    <text x="595" y="118" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Standard Cost Variances</text>
    <text x="595" y="131" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Fixed, Flex &amp; ZBB</text>
  </svg>`,
  'Four core pillars tested in SSC CGL Tier-II Paper-III Cost & Management Accounting.'
)}

<h3 data-sec="Cost sheet and elements of cost">1. Cost Sheet &amp; Elements of Cost</h3>
${C('<strong>Management Accounting</strong> provides internal accounting information to managers for decision-making, planning, and controlling operations (unlike Financial Accounting, which serves external users). A <strong>Cost Sheet</strong> aggregates the three elements of cost — Material, Labour, and Expenses — into sequential cost stages.')}

<div class="svg-wrap" style="margin:10px 0;">
  <svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="cma-cs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <rect x="6" y="24" width="98" height="62" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
    <text x="55" y="45" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Prime Cost</text>
    <text x="55" y="60" text-anchor="middle" fill="#334155" font-size="8.5" font-family="system-ui,sans-serif">DM + DL + DE</text>
    <text x="55" y="73" text-anchor="middle" fill="#64748b" font-size="8" font-family="system-ui,sans-serif">(Direct Costs)</text>

    <line x1="104" y1="55" x2="122" y2="55" stroke="#2563eb" stroke-width="1.4" marker-end="url(#cma-cs-arr)"/>
    <text x="113" y="48" text-anchor="middle" fill="#1d4ed8" font-size="8" font-weight="600" font-family="system-ui,sans-serif">+FOH</text>

    <rect x="124" y="24" width="98" height="62" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
    <text x="173" y="45" text-anchor="middle" fill="#0c4a6e" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Factory Cost</text>
    <text x="173" y="60" text-anchor="middle" fill="#334155" font-size="8.5" font-family="system-ui,sans-serif">Works Cost</text>
    <text x="173" y="73" text-anchor="middle" fill="#64748b" font-size="8" font-family="system-ui,sans-serif">+Op WIP -Cl WIP</text>

    <line x1="222" y1="55" x2="240" y2="55" stroke="#2563eb" stroke-width="1.4" marker-end="url(#cma-cs-arr)"/>
    <text x="231" y="48" text-anchor="middle" fill="#1d4ed8" font-size="8" font-weight="600" font-family="system-ui,sans-serif">+AOH</text>

    <rect x="242" y="24" width="98" height="62" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
    <text x="291" y="45" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Cost of Prod.</text>
    <text x="291" y="60" text-anchor="middle" fill="#334155" font-size="8.5" font-family="system-ui,sans-serif">Office Cost</text>
    <text x="291" y="73" text-anchor="middle" fill="#64748b" font-size="8" font-family="system-ui,sans-serif">(COP)</text>

    <line x1="340" y1="55" x2="358" y2="55" stroke="#2563eb" stroke-width="1.4" marker-end="url(#cma-cs-arr)"/>
    <text x="349" y="48" text-anchor="middle" fill="#1d4ed8" font-size="8" font-weight="600" font-family="system-ui,sans-serif">±FG</text>

    <rect x="360" y="24" width="98" height="62" rx="5" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.4"/>
    <text x="409" y="45" text-anchor="middle" fill="#713f12" font-size="10" font-weight="700" font-family="system-ui,sans-serif">COGS</text>
    <text x="409" y="60" text-anchor="middle" fill="#334155" font-size="8.5" font-family="system-ui,sans-serif">+Op FG -Cl FG</text>
    <text x="409" y="73" text-anchor="middle" fill="#64748b" font-size="8" font-family="system-ui,sans-serif">Cost of Goods</text>

    <line x1="458" y1="55" x2="476" y2="55" stroke="#2563eb" stroke-width="1.4" marker-end="url(#cma-cs-arr)"/>
    <text x="467" y="48" text-anchor="middle" fill="#1d4ed8" font-size="8" font-weight="600" font-family="system-ui,sans-serif">+S&amp;D</text>

    <rect x="478" y="24" width="94" height="62" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
    <text x="525" y="45" text-anchor="middle" fill="#7c2d12" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Total Cost</text>
    <text x="525" y="60" text-anchor="middle" fill="#334155" font-size="8.5" font-family="system-ui,sans-serif">Cost of Sales</text>
    <text x="525" y="73" text-anchor="middle" fill="#64748b" font-size="8" font-family="system-ui,sans-serif">(COGS + S&amp;D)</text>

    <line x1="572" y1="55" x2="590" y2="55" stroke="#2563eb" stroke-width="1.4" marker-end="url(#cma-cs-arr)"/>
    <text x="581" y="48" text-anchor="middle" fill="#1d4ed8" font-size="8" font-weight="600" font-family="system-ui,sans-serif">+P</text>

    <rect x="592" y="24" width="82" height="62" rx="5" fill="#0f172a"/>
    <text x="633" y="49" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Sales</text>
    <text x="633" y="65" text-anchor="middle" fill="#cbd5e1" font-size="8.5" font-family="system-ui,sans-serif">TC + Profit</text>

    <text x="340" y="109" text-anchor="middle" fill="#475569" font-size="9" font-family="system-ui,sans-serif">Cost Sheet Build-Up: DM = Direct Material, DL = Direct Labour, DE = Direct Expenses, FOH = Factory OH, AOH = Admin OH, S&amp;D = Selling &amp; Distribution</text>
  </svg>
</div>

${bento(
  span(6, F('Prime Cost', '$\\text{DM} + \\text{DL} + \\text{DE}$', 'all direct costs')),
  span(6, F('COGS Formula', '$\\text{Opening FG} + \\text{COP} - \\text{Closing FG}$', 'or Opening + Net Purchases + Direct Exp - Closing')),
)}

${T(
  ['Cost Classification', 'Meaning', 'Examples'],
  [
    ['Fixed Cost', 'Constant in total within relevant range; falls per unit as output rises', 'Factory rent, depreciation (SLM), insurance, salaries'],
    ['Variable Cost', 'Constant per unit; varies proportionally in total with output', 'Direct material, direct wages, power per unit'],
    ['Semi-Variable', 'Contains both fixed and variable components', 'Electricity bill (base + usage), telephone, maintenance'],
    ['Direct vs Indirect', 'Traceable to cost object vs shared across cost objects', 'Leather in shoe (direct) vs glue/supervision (indirect)'],
    ['Sunk Cost', 'Already incurred, irrelevant for future decisions', 'Book value of old machine'],
    ['Opportunity Cost', 'Benefit foregone from next best alternative', 'Rent foregone by using own building'],
  ]
)}

${trap('<strong>Excluded from Cost of Inventory (AS-2 / Ind AS 2) — Frequent SSC PYQ:</strong> Abnormal amounts of wasted material/labour/other production costs; storage costs (unless necessary before a further production stage); administrative overheads that do not bring inventories to their present location/condition; selling &amp; distribution costs.')}

<h3 data-sec="Material, labour and overhead">2. Material, Labour &amp; Overhead (incl. Inventory Valuation)</h3>
${C('SSC frequently tests <strong>inventory valuation methods</strong> (FIFO, LIFO, Weighted Average) and how rising or falling prices affect COGS and ending inventory. Remember: <strong>NRV</strong> (Net Realisable Value) and <strong>Standard Cost</strong> / <strong>Retail Method</strong> are non-historical-cost methods.')}

${T(
  ['Method', 'Rising Prices (Inflation)', 'Falling Prices (Deflation)', 'Note'],
  [
    ['FIFO (First-In, First-Out)', 'Lower COGS, Higher Closing Stock, Higher Profit', 'Higher COGS, Lower Closing Stock, Lower Profit', 'Allowed under AS-2 / Ind AS 2'],
    ['LIFO (Last-In, First-Out)', 'Higher COGS, Lower Closing Stock, Lower Profit', 'Lower COGS, Higher Closing Stock, Higher Profit', 'NOT allowed under AS-2 / Ind AS 2'],
    ['Weighted Average', 'Intermediate COGS &amp; Closing Stock', 'Intermediate COGS &amp; Closing Stock', 'Smooths price fluctuations; allowed'],
  ]
)}

${bento(
  span(4, F('Direct Material Used', '$\\text{Op. RM} + \\text{Purchases} - \\text{Cl. RM}$', 'add freight-in')),
  span(4, F('Labour Turnover (Sep.)', '$\\frac{\\text{Separations}}{\\text{Avg. Workers}} \\times 100$', 'also Replacement &amp; Flux')),
  span(4, F('Overhead Absorption Rate', '$\\frac{\\text{Budgeted Overhead}}{\\text{Budgeted Base}}$', 'units, hrs, or % of cost')),
)}

${key('<strong>Under/Over-absorption of Overhead:</strong> Absorbed OH &lt; Actual OH = <em>Under-absorption</em> (reduces profit if charged to Costing P&amp;L). Absorbed OH &gt; Actual OH = <em>Over-absorption</em> (increases profit).')}

<h3 data-sec="EOQ and stock levels">3. Economic Order Quantity (EOQ) &amp; Stock Levels</h3>
${C('<strong>EOQ</strong> (Wilson’s formula) finds the optimal order size that <strong>minimises total annual inventory cost</strong> (ordering cost + carrying cost). At EOQ, annual ordering cost equals annual carrying cost.')}

${bento(
  span(6, F('EOQ (Wilson Formula)', '$\\text{EOQ} = \\sqrt{\\frac{2AO}{C}}$', 'A = annual demand, O = cost/order, C = carrying cost/unit/yr')),
  span(6, F('Total Inventory Cost', '$\\frac{A}{Q}\\cdot O + \\frac{Q}{2}\\cdot C$', 'min when ordering cost = carrying cost')),
)}

${T(
  ['Stock Level', 'Formula', 'Purpose'],
  [
    ['Re-order Level (ROL)', 'Max Usage × Max Lead Time', 'Trigger point to place a fresh order'],
    ['Minimum Level', 'ROL − (Normal Usage × Normal Lead Time)', 'Safety buffer against stock-out'],
    ['Maximum Level', 'ROL + ROQ − (Min Usage × Min Lead Time)', 'Upper cap to avoid over-stocking'],
    ['Average Stock Level', '(Min Level + Max Level) / 2', 'Also = Min Level + (ROQ / 2)'],
  ]
)}

<h3 data-sec="Marginal costing and break-even">4. Marginal Costing, BEP, P/V Ratio &amp; MoS</h3>
${C('In <strong>marginal costing</strong>, only variable costs are treated as product costs; fixed costs are treated as <em>period costs</em> and charged directly to Profit &amp; Loss. The core equation is: <strong>Sales − Variable Cost = Contribution = Fixed Cost + Profit</strong>.')}

<div class="svg-wrap" style="margin:10px 0;">
  <svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="cma-bep-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Axes -->
    <line x1="70" y1="150" x2="600" y2="150" stroke="#334155" stroke-width="1.6" marker-end="url(#cma-bep-arr)"/>
    <line x1="70" y1="150" x2="70" y2="18" stroke="#334155" stroke-width="1.6" marker-end="url(#cma-bep-arr)"/>
    <text x="608" y="154" fill="#334155" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Output (Q)</text>
    <text x="64" y="15" text-anchor="end" fill="#334155" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Cost / Rev (Rs)</text>

    <!-- Profit & Loss shaded triangles -->
    <polygon points="70,150 70,108 265,92" fill="#fee2e2" opacity="0.55"/>
    <polygon points="265,92 520,30 520,71" fill="#dcfce7" opacity="0.65"/>

    <!-- Fixed Cost line -->
    <line x1="70" y1="108" x2="520" y2="108" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
    <text x="528" y="112" fill="#475569" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">Fixed Cost (FC)</text>

    <!-- Total Cost line -->
    <line x1="70" y1="108" x2="520" y2="71" stroke="#dc2626" stroke-width="2"/>
    <text x="528" y="74" fill="#dc2626" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">Total Cost (TC)</text>

    <!-- Total Revenue line -->
    <line x1="70" y1="150" x2="520" y2="30" stroke="#16a34a" stroke-width="2"/>
    <text x="528" y="34" fill="#16a34a" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">Total Sales (TR)</text>

    <!-- BEP point -->
    <line x1="265" y1="92" x2="265" y2="150" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4,3"/>
    <circle cx="265" cy="92" r="5" fill="#2563eb"/>
    <text x="265" y="80" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700" font-family="system-ui,sans-serif">BEP (TR = TC)</text>
    <text x="265" y="164" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">BEP Units</text>

    <!-- Loss & Profit labels -->
    <text x="148" y="124" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">LOSS</text>
    <text x="418" y="70" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">PROFIT</text>

    <!-- Margin of Safety bracket -->
    <line x1="265" y1="173" x2="520" y2="173" stroke="#7c3aed" stroke-width="1.6"/>
    <line x1="265" y1="168" x2="265" y2="178" stroke="#7c3aed" stroke-width="1.4"/>
    <line x1="520" y1="168" x2="520" y2="178" stroke="#7c3aed" stroke-width="1.4"/>
    <text x="392" y="182" text-anchor="middle" fill="#6d28d9" font-size="9" font-weight="700" font-family="system-ui,sans-serif">Margin of Safety (Actual Sales − BEP Sales)</text>
  </svg>
</div>

${bento(
  span(4, F('Contribution / unit', '$S - V$', 'also FC + Profit')),
  span(4, F('P/V Ratio (CSR)', '$\\frac{C}{S} \\times 100 = \\frac{\\Delta P}{\\Delta S} \\times 100$', 'Profit-Volume Ratio')),
  span(4, F('BEP (Units)', '$\\frac{\\text{FC}}{S - V}$', 'zero profit, zero loss')),
  span(4, F('BEP (Sales Rs)', '$\\frac{\\text{FC}}{\\text{P/V Ratio}}$', 'break-even revenue')),
  span(4, F('Margin of Safety', '$\\text{Actual Sales} - \\text{BEP Sales}$', 'also Profit / P/V Ratio')),
  span(4, F('Target Sales for Profit P', '$\\frac{\\text{FC} + P}{\\text{P/V Ratio}}$', 'in units: divide by C/unit')),
)}

${key('<strong>Angle of Incidence:</strong> Angle between Total Sales line and Total Cost line at BEP. A <em>larger</em> angle indicates a higher rate of profit after BEP (high P/V ratio).')}

<h3 data-sec="Standard costing variances">5. Standard Costing &amp; Variance Analysis</h3>
${C('<strong>Standard costing</strong> compares <em>standard (budgeted) cost</em> against <em>actual cost</em>. If Standard &gt; Actual, the variance is <strong>Favourable (F)</strong>; if Standard &lt; Actual, it is <strong>Adverse (A)</strong>.')}

<div class="svg-wrap" style="margin:10px 0;">
  <svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="cma-var-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="210" y="8" width="260" height="32" rx="6" fill="#0f172a"/>
    <text x="340" y="28" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700" font-family="system-ui,sans-serif">Total Cost Variance (SC − AC)</text>

    <line x1="340" y1="40" x2="340" y2="56" stroke="#475569" stroke-width="1.4"/>
    <line x1="120" y1="56" x2="560" y2="56" stroke="#475569" stroke-width="1.4"/>
    <line x1="120" y1="56" x2="120" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#cma-var-arr)"/>
    <line x1="340" y1="56" x2="340" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#cma-var-arr)"/>
    <line x1="560" y1="56" x2="560" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#cma-var-arr)"/>

    <rect x="20" y="72" width="200" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
    <text x="120" y="92" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Material Cost Variance</text>
    <text x="120" y="108" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Price (MPV) + Usage (MUV)</text>
    <text x="120" y="121" text-anchor="middle" fill="#64748b" font-size="8.5" font-family="system-ui,sans-serif">MUV = Mix (MMV) + Yield (MYV)</text>

    <rect x="240" y="72" width="200" height="58" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
    <text x="340" y="92" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Labour Cost Variance</text>
    <text x="340" y="108" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Rate (LRV) + Efficiency (LEV)</text>
    <text x="340" y="121" text-anchor="middle" fill="#64748b" font-size="8.5" font-family="system-ui,sans-serif">+ Idle Time Variance (always A)</text>

    <rect x="460" y="72" width="200" height="58" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
    <text x="560" y="92" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Overhead Variance</text>
    <text x="560" y="108" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Variable OH: Exp + Efficiency</text>
    <text x="560" y="121" text-anchor="middle" fill="#64748b" font-size="8.5" font-family="system-ui,sans-serif">Fixed OH: Exp + Volume</text>
  </svg>
</div>

${bento(
  span(6, F('Material Price Variance', '$(\\text{SP} - \\text{AP}) \\times \\text{AQ}$', 'price effect on actual qty')),
  span(6, F('Material Usage Variance', '$(\\text{SQ} - \\text{AQ}) \\times \\text{SP}$', 'qty effect at standard price')),
  span(6, F('Labour Rate Variance', '$(\\text{SR} - \\text{AR}) \\times \\text{AH}$', 'wage rate effect')),
  span(6, F('Labour Efficiency Variance', '$(\\text{SH} - \\text{AH}) \\times \\text{SR}$', 'hours effect at standard rate')),
)}

<h3 data-sec="Budgeting and budgetary control">6. Budgeting &amp; Budgetary Control</h3>
${C('A <strong>budget</strong> is a quantitative financial plan prepared prior to a defined period. <strong>Budgetary control</strong> compares actual results with budgets to take corrective action.')}

${T(
  ['Budget Type', 'Key Feature', 'When Used'],
  [
    ['Fixed Budget', 'Prepared for a single, fixed level of activity', 'Stable, predictable demand'],
    ['Flexible Budget', 'Adjusts for different levels of activity (separates FC &amp; VC)', 'Fluctuating output; best for control'],
    ['Zero-Based Budget (ZBB)', 'Every expense justified from zero each period (Peter Pyhrr)', 'Eliminates historical inertia'],
    ['Master Budget', 'Summary of all functional budgets (P&amp;L + Balance Sheet)', 'Top-level coordination'],
    ['Cash Budget', 'Projects cash inflows, outflows &amp; closing balance', 'Liquidity &amp; working capital planning'],
  ]
)}

${key('<strong>Materiality Convention (SSC PYQ):</strong> Only items significant enough to influence profitability or financial status merit separate reporting. <strong>FRBM Act, 2003:</strong> Assented 26 Aug 2003; commenced 5 July 2004; defines GDP at constant prices (real GDP) published by CSO/NSO.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Cost of Goods Sold (SSC CGL PYQ Archetype)',
  'Given: Opening FG = Rs 40,000; Cost of Production = Rs 2,10,000; Closing FG = Rs 55,000; Selling Overheads = Rs 15,000. Find COGS and Total Cost.',
  'COGS = Opening FG + COP − Closing FG = 40,000 + 2,10,000 − 55,000 = <strong>Rs 1,95,000</strong>. Total Cost (Cost of Sales) = COGS + Selling OH = 1,95,000 + 15,000 = <strong>Rs 2,10,000</strong>.'
)}
${ex(
  '2. Inventory Cost Exclusion (SSC CGL PYQ)',
  'Which of the following is excluded from the cost of inventory under AS-2 / Ind AS 2: (a) Import duties, (b) Freight inward, (c) Abnormal wastage of material, (d) Direct labour?',
  '<strong>(c) Abnormal wastage of material.</strong> Abnormal waste, general admin overheads, storage costs (unless necessary for production), and selling &amp; distribution costs are expensed as period costs.'
)}
${ex(
  '3. EOQ Calculation',
  'Annual demand A = 1,600 units, Ordering cost O = Rs 50/order, Carrying cost C = Rs 4/unit/year. Find EOQ and number of orders per year.',
  'EOQ = √(2 × 1,600 × 50 / 4) = √40,000 = <strong>200 units</strong>. Number of orders = A / EOQ = 1,600 / 200 = <strong>8 orders/year</strong>.'
)}
${ex(
  '4. BEP, P/V Ratio &amp; Margin of Safety',
  'Selling price = Rs 20/unit, Variable cost = Rs 12/unit, Fixed cost = Rs 40,000, Actual sales = Rs 1,40,000. Find P/V Ratio, BEP (Rs), and MoS (Rs).',
  'Contribution/unit = 20 − 12 = Rs 8. P/V Ratio = 8/20 × 100 = <strong>40%</strong>. BEP (Rs) = 40,000 / 0.40 = <strong>Rs 1,00,000</strong>. MoS = 1,40,000 − 1,00,000 = <strong>Rs 40,000</strong>.'
)}
${ex(
  '5. Material Variances',
  'Standard: 100 kg @ Rs 5/kg. Actual: 110 kg @ Rs 4.80/kg. Find Material Price Variance (MPV), Usage Variance (MUV), and Total Cost Variance (MCV).',
  'MPV = (5.00 − 4.80) × 110 = <strong>Rs 22 (F)</strong>. MUV = (100 − 110) × 5.00 = <strong>Rs 50 (A)</strong>. MCV = MPV + MUV = 22(F) + 50(A) = <strong>Rs 28 (A)</strong>. Check: SC (500) − AC (528) = −28 (A).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-hall quick checks', [
  'Cost Sheet order: Prime Cost → Factory/Works Cost → COP → COGS → Total Cost → Sales.',
  'COGS = Opening FG + COP − Closing FG (do NOT add Selling &amp; Distribution to COGS).',
  'Inventory exclusions: abnormal waste, storage (non-production), general admin OH, selling &amp; distribution.',
  'FIFO in inflation = lower COGS, higher closing stock, higher profit; LIFO is disallowed under AS-2/Ind AS 2.',
  'EOQ = √(2AO/C); at EOQ, annual ordering cost = annual carrying cost.',
  'P/V Ratio = C/S = ΔProfit/ΔSales; BEP(Rs) = FC / (P/V Ratio); MoS = Profit / (P/V Ratio).',
  'Variance sign rule: Standard &gt; Actual = Favourable (F); Standard &lt; Actual = Adverse (A).',
  'Fixed budget = 1 activity level; Flexible budget = multiple levels; ZBB = justify from zero (Peter Pyhrr).',
])}
{{CTA}}`
