import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL Partnership in minutes: profit-sharing equals Capital × Time, piecewise capital blocks, active-partner management fees, and reverse time-joining traps.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude (Partnership)', 'SSC CGL Tier-I & Tier-II PYQs 2017–2026'],
  scope: 'Simple & compound partnership, capital changes mid-year, active vs sleeping partners, charity/donation deductions, reverse capital & time ratios, profit reinvestment',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '110 MCQs (Tier-I & Tier-II, 2017–2026)'],
  ['Focus', 'P ∝ C × T · Mid-year changes · Working partner fee'],
  ['Traps', '"After k months" vs "for k months" · Remaining profit'],
])}

${MAP(
  'Partnership Concept Map',
  `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Partnership concept map">
    <defs>
      <marker id="ps-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="215" y="10" width="250" height="36" rx="8" fill="#1e293b"/>
    <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="13" font-weight="700">Profit = Capital × Time</text>

    <line x1="255" y1="46" x2="80" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-arr1)"/>
    <line x1="295" y1="46" x2="210" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-arr1)"/>
    <line x1="340" y1="46" x2="340" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-arr1)"/>
    <line x1="385" y1="46" x2="470" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-arr1)"/>
    <line x1="425" y1="46" x2="600" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-arr1)"/>

    <rect x="14" y="84" width="132" height="52" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
    <text x="80" y="106" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">Simple</text>
    <text x="80" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="10">Same time: P ∝ C</text>

    <rect x="152" y="84" width="116" height="52" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.4"/>
    <text x="210" y="106" text-anchor="middle" fill="#065f46" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">Compound</text>
    <text x="210" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="10">P ∝ C × T</text>

    <rect x="274" y="84" width="132" height="52" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>
    <text x="340" y="106" text-anchor="middle" fill="#92400e" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">Dynamic Capital</text>
    <text x="340" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="10">Sum of C·Δt blocks</text>

    <rect x="412" y="84" width="116" height="52" rx="6" fill="#fce7f3" stroke="#ec4899" stroke-width="1.4"/>
    <text x="470" y="106" text-anchor="middle" fill="#9d174d" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">Active Partner</text>
    <text x="470" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="10">Fee first, then split</text>

    <rect x="534" y="84" width="132" height="52" rx="6" fill="#f3e8ff" stroke="#a855f7" stroke-width="1.4"/>
    <text x="600" y="106" text-anchor="middle" fill="#6b21a8" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">Reverse / Join</text>
    <text x="600" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="10">C ∝ P/T · T ∝ P/C</text>
  </svg>`,
  'Every SSC partnership problem reduces to the ratio of Capital × Time units (after removing any fixed fee or charity).',
)}

<h3 data-sec="Fundamental Law & Ratios">1. Fundamental Law &amp; Ratios</h3>
${C('Profit earned by a partner is directly proportional to both the <b>capital invested ($C$)</b> and the <b>time period ($T$)</b> for which it remains in the business. Cancel common zeros and common time factors <em>before</em> multiplying to save 15–20 seconds per question.')}
${bento(
  span(6, F('Simple Partnership (Equal Time)', '$$P_1 : P_2 : P_3 = C_1 : C_2 : C_3$$', 'Used when everyone starts together and stays until the end.')),
  span(6, F('Compound Partnership (Unequal Time)', '$$P_1 : P_2 : P_3 = C_1 T_1 : C_2 T_2 : C_3 T_3$$', 'Always express every partner\'s time $T_i$ in the same unit (usually months).')),
)}
${T(
  ['Known Quantities', 'Direct Formula', 'SSC Speed Tip'],
  [
    ['$C_1, C_2$ and $T_1, T_2$', '$P_1 : P_2 = C_1 T_1 : C_2 T_2$', 'Reduce $C$ and $T$ ratios separately first'],
    ['$P_1, P_2$ and $T_1, T_2$', '$C_1 : C_2 = \\frac{P_1}{T_1} : \\frac{P_2}{T_2}$', 'Multiply both sides by $\\text{LCM}(T_1, T_2)$'],
    ['$P_1, P_2$ and $C_1, C_2$', '$T_1 : T_2 = \\frac{P_1}{C_1} : \\frac{P_2}{C_2}$', 'If B joins after $x$ months in a 12-mo year, $T_B = 12 - x$'],
    ['Single share from total $P$', '$\\text{Share}_i = \\frac{P_i}{\\sum P_j} \\times P$', 'Check sum of ratio parts for divisibility with $P$'],
  ],
)}
${key('If a problem says "ratios of capital are $2:3:5$" and no actual rupees are given, treat $2, 3, 5$ directly as the capitals. Never introduce an unnecessary variable $x$.')}

<h3 data-sec="Dynamic Capital & Mid-Year Changes">2. Dynamic Capital &amp; Mid-Year Changes</h3>
${C('When a partner adds or withdraws capital during the year, split their timeline into constant-capital segments and sum the product $C \\times \\Delta t$ for each segment. The area of each rectangle in the timeline below equals that partner\'s profit-weight units.')}

${MAP(
  'Area Model: Piecewise Capital × Time (12-Month Year)',
  `<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Piecewise capital time blocks for A, B, and C">
    <line x1="90" y1="120" x2="640" y2="120" stroke="#475569" stroke-width="1.2"/>
    <text x="90" y="136" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10">0 mo</text>
    <text x="273" y="136" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10">4 mo</text>
    <text x="640" y="136" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10">12 mo</text>
    <line x1="273" y1="12" x2="273" y2="120" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>

    <text x="16" y="34" fill="#1e293b" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">A (+50%)</text>
    <rect x="90" y="18" width="183" height="24" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
    <text x="181" y="34" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="10.5">2 × 4 = 8</text>
    <rect x="273" y="14" width="367" height="28" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/>
    <text x="456" y="32" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700">3 × 8 = 24  →  Total = 32</text>

    <text x="16" y="70" fill="#1e293b" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">B (−1/3)</text>
    <rect x="90" y="52" width="183" height="26" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <text x="181" y="69" text-anchor="middle" fill="#92400e" font-family="system-ui, sans-serif" font-size="10.5">3 × 4 = 12</text>
    <rect x="273" y="56" width="367" height="22" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/>
    <text x="456" y="71" text-anchor="middle" fill="#92400e" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700">2 × 8 = 16  →  Total = 28</text>

    <text x="16" y="106" fill="#1e293b" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">C (same)</text>
    <rect x="90" y="88" width="550" height="24" rx="3" fill="#d1fae5" stroke="#059669" stroke-width="1.2"/>
    <text x="365" y="104" text-anchor="middle" fill="#065f46" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700">5 × 12 = 60  →  Total = 60</text>
  </svg>`,
  'Dividing every total (32 : 28 : 60) by 4 immediately gives the final profit ratio 8 : 7 : 15.',
)}

${STEPS('Fast Algorithm for Mid-Year Capital Changes', [
  '<b>Choose a clean base capital:</b> If percentages or fractions like $+50\\%$ or $-\\frac{1}{3}$ appear, scale the initial ratio so there are no decimals (e.g. $2:3:5$ already divides cleanly by $2$ and $3$).',
  '<b>Compute time segments:</b> For a 12-month year, a change "after 4 months" leaves $12 - 4 = 8$ months. For a 9-month firm, "after 3 months" leaves $9 - 3 = 6$ months.',
  '<b>Add, don\'t overwrite:</b> Sum $C_{\\text{old}} t_1 + C_{\\text{new}} t_2$ for each partner independently.',
  '<b>Cancel the GCD across all partners</b> before multiplying by the total profit.',
])}
${trap('<b>"Joined after 5 months" ≠ "worked for 5 months".</b> In a 1-year partnership, someone who joins after 5 months stays for $12 - 5 = 7$ months, NOT 5 months. Always double-check the total partnership duration (it can be 9 months, 1 year, 1.5 years, or 2 years).')}

<h3 data-sec="Active vs Sleeping Partner & Deductions">3. Active vs Sleeping Partner &amp; Deductions</h3>
${C('An <b>active (working) partner</b> manages the business and draws a fixed salary, a percentage of <em>total</em> profit as a management fee, or adds skilled labor valued in rupees. A <b>sleeping (passive) partner</b> only invests money.')}

${MAP(
  'Profit-Split Waterfall: Management Fee & Charity First',
  `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Profit split waterfall diagram">
    <defs>
      <marker id="ps-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="14" y="24" width="142" height="58" rx="6" fill="#1e293b"/>
    <text x="85" y="49" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">100% Total Profit</text>
    <text x="85" y="67" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="10">Gross annual gain</text>

    <line x1="156" y1="53" x2="188" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-arr2)"/>

    <rect x="192" y="24" width="150" height="58" rx="6" fill="#fee2e2" stroke="#ef4444" stroke-width="1.4"/>
    <text x="267" y="49" text-anchor="middle" fill="#991b1b" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">Deduct First</text>
    <text x="267" y="67" text-anchor="middle" fill="#7f1d1d" font-family="system-ui, sans-serif" font-size="10">Fee / Salary / Charity</text>

    <line x1="342" y1="53" x2="374" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-arr2)"/>

    <rect x="378" y="24" width="142" height="58" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>
    <text x="449" y="49" text-anchor="middle" fill="#92400e" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">Remaining Pool</text>
    <text x="449" y="67" text-anchor="middle" fill="#78350f" font-family="system-ui, sans-serif" font-size="10">(100 − fee)% of P</text>

    <line x1="520" y1="53" x2="552" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-arr2)"/>

    <rect x="556" y="24" width="110" height="58" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
    <text x="611" y="49" text-anchor="middle" fill="#166534" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">C × T Split</text>
    <text x="611" y="67" text-anchor="middle" fill="#14532d" font-family="system-ui, sans-serif" font-size="10">Active adds fee</text>
  </svg>`,
  'Only the remaining profit after management fee/charity is split in the Capital × Time ratio.',
)}

${VS(
  'Management Fee (% of Total Profit)',
  'Skilled Labor Added to Capital',
  'Active partner gets $m\\%$ of total profit $P$ first. Remaining $(100-m)\\%$ of $P$ is divided in $C \\times T$ ratio. Active partner\'s total = $m\\% P + \\text{ratio share}$.',
  'Active partner\'s labor value $L$ is added directly to their capital: $C_{\\text{eff}} = C_A + L$. Then split 100% of profit in $(C_A + L) : C_B$.',
)}
${trap('When finding the <b>sleeping partner\'s</b> share after an active partner takes a 15% management fee, multiply the sleeping partner\'s ratio fraction by <b>85% of $P$</b>, not 100% of $P$.')}

<h3 data-sec="Reinvestment & Compound Profit">4. Reinvestment &amp; Compound Profit</h3>
${C('Occasional SSC questions combine partnership with profit reinvestment. If a fixed profit rate $r\\%$ is earned each year and reinvested into the business, the total value compounds just like compound interest.')}
${bento(
  span(6, F('Value After n Years', '$$V_n = C \\left(1 + \\frac{r}{100}\\right)^n$$', 'For 2 years at 10%: $V_2 = C \\times 1.1 \\times 1.1 = 1.21C$.')),
  span(6, F('Charity / Tax Deduction', '$$P_{\\text{dist}} = P \\left(1 - \\frac{d}{100}\\right)$$', 'Work backward from a partner\'s share: find $P_{\\text{dist}}$ first, then divide by $(1 - d/100)$.')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Dynamic Capital Ratio (SSC CGL Tier-II 2026)',
  'A, B, and C invest in a business in the ratio $2:3:5$. After 4 months, A increases his capital by $50\\%$, B decreases his capital by $\\frac{1}{3}$, and C leaves it unchanged. At the end of the year, if the total profit is Rs. $33{,}000$, find B\'s share.',
  'A\'s units $= 2\\times 4 + 3\\times 8 = 8 + 24 = 32$.<br>B\'s units $= 3\\times 4 + 2\\times 8 = 12 + 16 = 28$.<br>C\'s units $= 5\\times 12 = 60$.<br>Ratio $= 32 : 28 : 60 = 8 : 7 : 15$ (sum $= 30$).<br>B\'s share $= \\frac{7}{30} \\times 33{,}000 = \\mathbf{Rs.\\;7{,}700}$.',
)}
${ex(
  '2. Late Joining Partner (SSC CGL Tier-I 2025)',
  'P starts a business with Rs. $8{,}000$. Q joins after 5 months with Rs. $12{,}000$. If the profit at the end of the year is Rs. $6{,}800$, what is Q\'s share (approx.)?',
  'Cancel 3 zeros: $C_P : C_Q = 8 : 12 = 2 : 3$.<br>Time: $T_P = 12$ months, $T_Q = 12 - 5 = 7$ months.<br>Profit ratio $= (2\\times 12) : (3\\times 7) = 24 : 21 = 8 : 7$ (sum $= 15$).<br>Q\'s share $= \\frac{7}{15} \\times 6{,}800 = \\frac{47{,}600}{15} \\approx \\mathbf{Rs.\\;3{,}173}$.',
)}
${ex(
  '3. Active Partner Management Fee (SSC CGL Tier-I 2025)',
  'X, Y, and Z invest in the ratio $2:3:5$. X manages the business and gets $15\\%$ of the total annual profit as a management fee. If the total profit is Rs. $4{,}00{,}000$, how much did Y receive?',
  'Management fee $= 15\\%$ of $4{,}00{,}000 = 60{,}000$.<br>Remaining distributable profit $= 85\\%$ of $4{,}00{,}000 = 3{,}40{,}000$.<br>Sum of ratio $= 2 + 3 + 5 = 10$.<br>Y\'s share $= \\frac{3}{10} \\times 3{,}40{,}000 = \\mathbf{Rs.\\;1{,}02{,}000}$.',
)}
${ex(
  '4. Skilled Labor Equivalent (SSC CGL Tier-I 2025)',
  'A brings Rs. $1{,}50{,}000$ and B brings Rs. $2{,}00{,}000$. A also contributes skilled labor equivalent to Rs. $50{,}000$. If the annual profit is Rs. $1{,}20{,}000$, find A\'s share.',
  'Effective capital of A $= 1{,}50{,}000 + 50{,}000 = 2{,}00{,}000$.<br>Effective ratio $A : B = 2{,}00{,}000 : 2{,}00{,}000 = 1 : 1$.<br>A\'s share $= \\frac{1}{2} \\times 1{,}20{,}000 = \\mathbf{Rs.\\;60{,}000}$.',
)}
${ex(
  '5. Profit Reinvestment (SSC CGL Tier-I 2025)',
  'A man earns $10\\%$ of his investment as profit. If he invests Rs. $5{,}000$ and reinvests the profit, what is the total value after the second year at the same profit rate?',
  '$V_2 = 5{,}000 \\times \\left(1 + \\frac{10}{100}\\right)^2 = 5{,}000 \\times 1.1 \\times 1.1 = 5{,}000 \\times 1.21 = \\mathbf{Rs.\\;6{,}050}$.',
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before You Mark the Answer', [
  '<b>Units match?</b> Convert years and months into the same unit (usually months) before multiplying $C \\times T$.',
  '<b>Total duration checked?</b> Verify whether the firm lasted 9 months, 12 months, 18 months, or 24 months.',
  '<b>"After" vs "for"?</b> "Joined after 5 months" in a 1-year firm means $T = 7$, not $5$.',
  '<b>Fee / charity deducted first?</b> Split only the <em>remaining</em> profit in the $C \\times T$ ratio; add the fee back only for the active partner.',
  '<b>Asked for share or total?</b> Check if the question asks for a single partner\'s profit, the <em>difference</em> between two shares, or the total profit.',
])}
{{CTA}}`
