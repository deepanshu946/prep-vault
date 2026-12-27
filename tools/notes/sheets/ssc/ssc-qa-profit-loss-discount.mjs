import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Profit, Loss & Discount revision sheet: CP–MP–SP multiplier chain, markup–discount ratio shortcuts, successive discounts, VAT/tax, dishonest dealer, and buy-X-get-Y free tricks.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude', 'Kiran SSC Mathematics Chapterwise', 'SSC CGL PYQs 2017–2026'],
  scope: 'profit-and-loss (632 PYQs), successive-discount (25 PYQs), discount (9 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '666 tagged PYQs (2017–2026): Profit & Loss (632), Successive Discount (25), Discount (9).'],
  ['Focus', 'CP–MP–SP ratio method, successive discounts, markup + discount net %, VAT on discounted price, discarded/damaged items, and false-weight dealers.'],
  ['Traps', 'Calculating profit% on SP instead of CP; adding successive discounts directly (20%+10% ≠ 30%); applying VAT on MP instead of discounted SP.'],
])}

${MAP(
  'The CP → MP → SP Multiplier Chain',
  `<svg viewBox="0 0 680 135" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:inherit">
    <defs>
      <marker id="pld-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="pld-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
      </marker>
    </defs>
    <rect x="20" y="34" width="120" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="80" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">Cost Price</text>
    <text x="80" y="74" text-anchor="middle" font-size="11" fill="#3b82f6">Base = 100%</text>

    <line x1="142" y1="60" x2="218" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#pld-arr1)"/>
    <text x="180" y="48" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e40af">+Markup m%</text>
    <text x="180" y="76" text-anchor="middle" font-size="9.5" fill="#64748b">× (1 + m/100)</text>

    <rect x="220" y="34" width="130" height="52" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
    <text x="285" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#854d0e">Marked Price</text>
    <text x="285" y="74" text-anchor="middle" font-size="11" fill="#a16207">Tag / List Price</text>

    <line x1="352" y1="60" x2="428" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#pld-arr1)"/>
    <text x="390" y="48" text-anchor="middle" font-size="10.5" font-weight="600" fill="#dc2626">−Discount d%</text>
    <text x="390" y="76" text-anchor="middle" font-size="9.5" fill="#64748b">× (1 − d/100)</text>

    <rect x="430" y="34" width="120" height="52" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
    <text x="490" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">Selling Price</text>
    <text x="490" y="74" text-anchor="middle" font-size="11" fill="#15803d">After Discount</text>

    <line x1="552" y1="60" x2="594" y2="60" stroke="#16a34a" stroke-width="2" marker-end="url(#pld-arr2)"/>
    <text x="573" y="48" text-anchor="middle" font-size="9.5" font-weight="600" fill="#15803d">+VAT</text>

    <rect x="596" y="34" width="68" height="52" rx="10" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.8"/>
    <text x="630" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">Final</text>
    <text x="630" y="73" text-anchor="middle" font-size="11" fill="#6d28d9">Paid</text>

    <path d="M 80 88 Q 285 130 490 88" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="5,4" marker-end="url(#pld-arr2)"/>
    <text x="285" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Net Profit/Loss % = (SP − CP) / CP × 100</text>
  </svg>`,
  'Always read the arrow direction: Markup and Profit% act on CP; Discount% acts on MP; VAT/GST acts on the discounted SP.'
)}

<h3 data-sec="Core Formulas & Fraction Method">1. Core Formulas & Fraction Method</h3>
${C('Profit and loss are <strong>always</strong> measured as a percentage of <strong>Cost Price (CP)</strong> unless the question explicitly says "on selling price". Discount is always measured on <strong>Marked Price (MP)</strong>.')}
${bento(
  span(6, F('Profit & Loss %', '$P\\% = \\frac{\\text{SP}-\\text{CP}}{\\text{CP}}\\times 100,\\quad L\\% = \\frac{\\text{CP}-\\text{SP}}{\\text{CP}}\\times 100$', 'Base is always CP')),
  span(6, F('Discount & Discount %', '$D = \\text{MP} - \\text{SP},\\quad D\\% = \\frac{\\text{MP}-\\text{SP}}{\\text{MP}}\\times 100$', 'Base is always MP')),
  span(6, F('SP from CP', '$\\text{SP} = \\text{CP}\\times\\frac{100 + P\\%}{100}$ or $\\text{CP}\\times\\frac{100 - L\\%}{100}$', 'Direct multiplier')),
  span(6, F('CP from SP', '$\\text{CP} = \\text{SP}\\times\\frac{100}{100 + P\\%}$ or $\\text{SP}\\times\\frac{100}{100 - L\\%}$', 'Reverse multiplier'))
)}
${T(
  ['Fraction', 'Percent', 'Profit Multiplier (CP → SP)', 'Discount Multiplier (MP → SP)'],
  [
    ['$1/10$', '$10\\%$', '$10 \\to 11$', '$10 \\to 9$'],
    ['$1/8$', '$12.5\\%$', '$8 \\to 9$', '$8 \\to 7$'],
    ['$1/5$', '$20\\%$', '$5 \\to 6$', '$5 \\to 4$'],
    ['$1/4$', '$25\\%$', '$4 \\to 5$', '$4 \\to 3$'],
    ['$3/5$', '$60\\%$', '$5 \\to 8$', '$5 \\to 2$'],
    ['$1/6$', '$16\\frac{2}{3}\\%$', '$6 \\to 7$', '$6 \\to 5$'],
  ]
)}
${key('For speed in SSC CGL Tier-1, think in <strong>ratios</strong>: a $25\\%$ profit means $\\text{CP}:\\text{SP} = 4:5$. If $\\text{SP} = 1000$, then $5\\text{ units} = 1000 \\implies \\text{CP} = 800$ in 2 seconds.')}

<h3 data-sec="Markup, Discount & CP–MP Ratio">2. Markup, Discount & CP–MP Ratio</h3>
${C('When a shopkeeper marks goods up by $m\\%$ above CP and gives a discount of $d\\%$, both routes land on the <strong>same SP</strong>. Equating them gives the single highest-yield shortcut in SSC Profit & Loss.')}
${bento(
  span(6, F('Golden CP : MP Ratio', '$\\frac{\\text{CP}}{\\text{MP}} = \\frac{100 - d\\%}{100 + P\\%}$', 'Use $(100 - L\\%)$ for loss')),
  span(6, F('Net Profit % (Markup + Discount)', '$P\\% = m - d - \\frac{m \\cdot d}{100}$', 'Positive = profit, negative = loss'))
)}
${T(
  ['Given', 'Shortcut Formula', '10-Second Mental Check'],
  [
    ['$m\\%$ markup, $d\\%$ discount', 'Net $\\% = m - d - md/100$', '$m=40, d=25 \\implies 40-25-10 = +5\\%$'],
    ['$d\\%$ discount, $P\\%$ profit', '$\\text{CP}:\\text{MP} = (100-d):(100+P)$', '$d=20, P=20 \\implies 80:120 = 2:3$'],
    ['Markup % needed for $P\\%$ after $d\\%$', '$m = \\frac{P + d}{100 - d}\\times 100$', 'Just use the CP:MP ratio instead'],
    ['Error: $+x\\%$ instead of $-x\\%$ on SP', 'Abs diff $= 2x\\%$ of original; % inc $= \\frac{2x}{100-x}\\times 100$', '$x=10 \\implies \\frac{20}{90} = 22.22\\%$'],
  ]
)}
${trap('In "error" questions (e.g., increasing by $10\\%$ instead of decreasing by $10\\%$), the percentage increase is measured over the <strong>intended (lower) price</strong> ($90\\%$), NOT the original price ($100\\%$).')}

<h3 data-sec="Successive Discounts & VAT">3. Successive Discounts & VAT</h3>
${C('Two successive discounts of $a\\%$ and $b\\%$ are applied one after another on the <strong>remaining price</strong>, never added directly. The same multiplicative rule applies to consecutive yearly gains/losses and VAT/GST added after discount.')}
<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;margin:10px 0;font-family:inherit">
  <rect x="20" y="16" width="640" height="26" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="340" y="33" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Initial Marked Price = 100%</text>

  <rect x="20" y="50" width="512" height="26" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <rect x="532" y="50" width="128" height="26" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="276" y="67" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">After 1st Discount (−20%) → 80%</text>
  <text x="596" y="67" text-anchor="middle" font-size="10.5" font-weight="600" fill="#991b1b">−20</text>

  <rect x="20" y="84" width="461" height="26" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.2"/>
  <rect x="481" y="84" width="51" height="26" rx="6" fill="#fecaca" stroke="#dc2626" stroke-width="1.2"/>
  <rect x="532" y="84" width="128" height="26" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2" opacity="0.55"/>
  <text x="250" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">Final Paid (after −10% of 80) = 72%</text>
  <text x="506" y="101" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">−8</text>
  <text x="596" y="101" text-anchor="middle" font-size="10" fill="#7f1d1d">Net −28%</text>
</svg>
${bento(
  span(6, F('Equivalent Single Discount', '$D_{\\text{eq}} = a + b - \\frac{ab}{100}$', 'For 3 discounts: apply in pairs or multiply')),
  span(6, F('Final Price with VAT / Tax', '$\\text{Paid} = \\text{MP}\\left(1 - \\frac{d}{100}\\right)\\left(1 + \\frac{t}{100}\\right)$', 'VAT is always on discounted SP'))
)}
${key('Order of successive discounts does <strong>not</strong> matter: $20\\%$ then $10\\%$ gives the exact same price as $10\\%$ then $20\\%$ ($0.8 \\times 0.9 = 0.72$). For 3 yearly changes ($+25\\%, -20\\%, +10\\%$), simply multiply: $\\frac{5}{4}\\times\\frac{4}{5}\\times\\frac{11}{10} = \\frac{11}{10} \\implies +10\\%$.')}

<h3 data-sec="Special SSC Archetypes">4. Special SSC Archetypes</h3>
${C('Beyond basic CP–SP–MP, SSC frequently tests four fast-to-solve archetypes. Memorize the direct ratio setup for each.')}
<svg viewBox="0 0 680 108" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;margin:8px 0;font-family:inherit">
  <rect x="20" y="18" width="190" height="72" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="115" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Dishonest Dealer</text>
  <text x="115" y="60" text-anchor="middle" font-size="10.5" fill="#334155">Claims 1000 g, gives 800 g</text>
  <text x="115" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16a34a">CP : SP = 800 : 1000 = 4 : 5</text>

  <rect x="245" y="18" width="190" height="72" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Buy X Get Y Free</text>
  <text x="340" y="60" text-anchor="middle" font-size="10.5" fill="#334155">Customer gets (X + Y) items</text>
  <text x="340" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">D% = Y / (X + Y) × 100</text>

  <rect x="470" y="18" width="190" height="72" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="565" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">Same SP, +x% and −x%</text>
  <text x="565" y="60" text-anchor="middle" font-size="10.5" fill="#334155">Two articles sold at equal SP</text>
  <text x="565" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Always Loss = (x/10)² %</text>
</svg>
${T(
  ['Archetype', 'Direct Formula / Rule', 'Watch Out'],
  [
    ['CP of $a$ articles = SP of $b$ articles', '$\\text{Profit/Loss } \\% = \\frac{a - b}{b}\\times 100$', 'Denominator is $b$ (SP count), not $a$'],
    ['Same CP, $+x\\%$ and $-x\\%$', 'No profit, no loss ($0\\%$)', 'Only when <strong>CP</strong> is equal'],
    ['Same SP, $+x\\%$ and $-x\\%$', 'Net <strong>Loss</strong> $= \\frac{x^2}{100}\\%$', 'Only when <strong>SP</strong> is equal'],
    ['Total bought $N$, some discarded', 'Overall $P/L = \\text{Total SP} - \\text{Total CP}$', 'Include cost of discarded items in CP'],
    ['Dishonest weight + profit $P\\%$', '$\\text{Net } \\frac{\\text{SP}}{\\text{CP}} = \\frac{\\text{Claimed Wt}}{\\text{Actual Wt}} \\times \\frac{100+P}{100}$', 'Multiply the two ratios cleanly'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Discount + VAT on Marked Price (SSC CGL 2025)',
  'A store offers a 25% discount and charges 5% VAT on the discounted price. If the marked price is Rs. 1600, what is the final amount paid?',
  'Discounted SP $= 1600 \\times 0.75 = 1200$.<br>Final Paid (with 5% VAT) $= 1200 \\times 1.05 = \\mathbf{\\text{Rs. }1260}$.'
)}
${ex(
  '2. Markup + Discount with Absolute Gain (SSC CGL 2025)',
  'A trader marks his goods 40% above CP and gives a 25% discount. If he gains Rs. 75, find the CP.',
  'Net profit $\\% = 40 - 25 - \\frac{40\\times 25}{100} = 15 - 10 = 5\\%$.<br>So $5\\%\\text{ of CP} = 75 \\implies \\text{CP} = 75 \\times 20 = \\mathbf{\\text{Rs. }1500}$.'
)}
${ex(
  '3. Markup + Successive Discounts (SSC CGL 2025)',
  'An item is marked 60% above CP, then sold after two successive discounts of 25% and 10% for Rs. 2,430. What is the CP?',
  'Chain: $\\text{CP}\\times 1.6 \\times 0.75 \\times 0.9 = 2430$.<br>In fractions: $\\text{CP}\\times \\frac{8}{5}\\times \\frac{3}{4}\\times \\frac{9}{10} = \\text{CP}\\times \\frac{27}{25} = 2430$.<br>$\\text{CP} = 2430 \\times \\frac{25}{27} = 90 \\times 25 = \\mathbf{\\text{Rs. }2250}$.'
)}
${ex(
  '4. Discarded Items — Overall Gain or Loss (SSC CGL 2025)',
  'A man buys 8 shirts for Rs. 4,000 and sells 6 of them for Rs. 3,900. He discards the remaining 2 shirts. Find his overall gain or loss.',
  'Total CP $= \\text{Rs. }4000$ (all 8 shirts must be counted). Total SP $= \\text{Rs. }3900$.<br>Overall Loss $= 4000 - 3900 = \\text{Rs. }100 \\implies \\frac{100}{4000}\\times 100 = \\mathbf{2.5\\%\\text{ loss}}$.'
)}
${ex(
  '5. Consecutive Yearly Changes (SSC CGL 2025)',
  'A business gains 25% in year 1, loses 20% in year 2, and gains 10% in year 3. What is the overall gain or loss %?',
  'Multiply factors: $\\frac{5}{4}\\times\\frac{4}{5}\\times\\frac{11}{10} = \\frac{11}{10} = 1.10 \\implies \\mathbf{10\\%\\text{ overall gain}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before locking an answer', [
  'Profit% and Loss% base is <strong>CP</strong>; Discount% base is <strong>MP</strong>; VAT/GST base is <strong>discounted SP</strong>.',
  'Never add successive discounts: $a\\%$ then $b\\%$ is $a + b - ab/100$, always <em>less</em> than $a + b$.',
  'Memorize $\\text{CP}:\\text{MP} = (100 - d):(100 + P)$ — solves 70% of markup-discount PYQs in one line.',
  'Same SP at $+x\\%$ and $-x\\%$ is <strong>always a loss</strong> of $x^2/100\\%$; same CP gives $0\\%$.',
  'Buy $X$ Get $Y$ Free $\\implies D\\% = \\frac{Y}{X+Y}\\times 100$ (always divide by <em>total</em> items taken home).',
  'Always include damaged, unsold, or discarded items inside total CP.',
])}
{{CTA}}`
