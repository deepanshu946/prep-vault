import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-speed SSC CGL revision for VBODMAS, fraction–decimal conversions, recurring decimals, square/cube root estimation, and approximation tricks.',
  refs: ['RS Aggarwal Quantitative Aptitude', 'SSC CGL Tier-I & Tier-II PYQs 2017–2026'],
  scope: 'VBODMAS, fractions & decimals, recurring decimals, terminating vs non-terminating, square & cube roots, algebraic simplification, approximation',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '287 total: VBODMAS (240), Fractions & Decimals (40), Roots (4), Approx (2), Recurring (1).'],
  ['Focus', 'Operator precedence (vinculum, "of"), exact decimal-to-fraction swaps, mental square/cube roots, unit-digit & digital-sum checks.'],
  ['Traps', 'Solving ÷ before "of", miscounting bar digits in recurring decimals, wrong decimal shift in √(0.00xx), rounding too early.'],
])}

${MAP('Simplification & Approximation Roadmap', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="sa-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 1L10 5L0 9z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="120" height="84" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="68" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">1. VBODMAS</text>
  <text x="68" y="68" text-anchor="middle" font-size="10" fill="#475569">Bar → ( ) → of</text>
  <text x="68" y="84" text-anchor="middle" font-size="10" fill="#475569">÷ × + − (L to R)</text>
  <line x1="128" y1="62" x2="148" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#sa-arr)"/>

  <rect x="150" y="20" width="124" height="84" rx="10" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="212" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#164e63">2. Fractions</text>
  <text x="212" y="68" text-anchor="middle" font-size="10" fill="#475569">1/6, 1/8, 5/6 swaps</text>
  <text x="212" y="84" text-anchor="middle" font-size="10" fill="#475569">Terminating check</text>
  <line x1="274" y1="62" x2="294" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#sa-arr)"/>

  <rect x="296" y="20" width="124" height="84" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="358" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">3. Recurring</text>
  <text x="358" y="68" text-anchor="middle" font-size="10" fill="#475569">9 for bar digits</text>
  <text x="358" y="84" text-anchor="middle" font-size="10" fill="#475569">0 for non-bar</text>
  <line x1="420" y1="62" x2="440" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#sa-arr)"/>

  <rect x="442" y="20" width="112" height="84" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="498" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">4. Roots</text>
  <text x="498" y="68" text-anchor="middle" font-size="10" fill="#475569">Unit-digit split</text>
  <text x="498" y="84" text-anchor="middle" font-size="10" fill="#475569">Square &amp; Cube</text>
  <line x1="554" y1="62" x2="574" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#sa-arr)"/>

  <rect x="576" y="20" width="96" height="84" rx="10" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="624" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#831843">5. Approx</text>
  <text x="624" y="68" text-anchor="middle" font-size="10" fill="#475569">Friendly swaps</text>
  <text x="624" y="84" text-anchor="middle" font-size="10" fill="#475569">Digital sum</text>
</svg>`, 'Solve order from exact structural rules to fast mental checks.')}

<h3 data-sec="VBODMAS & Operator Precedence">1. VBODMAS & Operator Precedence</h3>
${C('More than 83% of SSC simplification PYQs test exact operator precedence. Always simplify from the <strong>vinculum (bar)</strong> outward, and treat <strong>"of"</strong> as tightly bound multiplication executed <em>before</em> division.')}

${MAP('VBODMAS Priority Ladder', `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="10" y="16" width="84" height="72" rx="8" fill="#1e1b4b"/>
  <text x="52" y="44" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">V</text>
  <text x="52" y="64" text-anchor="middle" font-size="10" fill="#c7d2fe">Vinculum</text>
  <text x="52" y="78" text-anchor="middle" font-size="9" fill="#a5b4fc">(overbar)</text>

  <rect x="106" y="16" width="84" height="72" rx="8" fill="#312e81"/>
  <text x="148" y="44" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">B</text>
  <text x="148" y="64" text-anchor="middle" font-size="10" fill="#c7d2fe">Brackets</text>
  <text x="148" y="78" text-anchor="middle" font-size="9" fill="#a5b4fc">( ) → { } → [ ]</text>

  <rect x="202" y="16" width="84" height="72" rx="8" fill="#4338ca"/>
  <text x="244" y="44" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">O</text>
  <text x="244" y="64" text-anchor="middle" font-size="10" fill="#e0e7ff">Of / Order</text>
  <text x="244" y="78" text-anchor="middle" font-size="9" fill="#c7d2fe">powers, roots</text>

  <rect x="298" y="16" width="84" height="72" rx="8" fill="#0891b2"/>
  <text x="340" y="44" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">D</text>
  <text x="340" y="64" text-anchor="middle" font-size="10" fill="#cffafe">Division</text>
  <text x="340" y="78" text-anchor="middle" font-size="9" fill="#a5f3fc">a ÷ b</text>

  <rect x="394" y="16" width="84" height="72" rx="8" fill="#0d9488"/>
  <text x="436" y="44" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">M</text>
  <text x="436" y="64" text-anchor="middle" font-size="10" fill="#ccfbf1">Multiply</text>
  <text x="436" y="78" text-anchor="middle" font-size="9" fill="#99f6e4">a × b</text>

  <rect x="490" y="16" width="84" height="72" rx="8" fill="#d97706"/>
  <text x="532" y="44" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">A</text>
  <text x="532" y="64" text-anchor="middle" font-size="10" fill="#fef3c7">Addition</text>
  <text x="532" y="78" text-anchor="middle" font-size="9" fill="#fde68a">a + b</text>

  <rect x="586" y="16" width="84" height="72" rx="8" fill="#dc2626"/>
  <text x="628" y="44" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">S</text>
  <text x="628" y="64" text-anchor="middle" font-size="10" fill="#fee2e2">Subtract</text>
  <text x="628" y="78" text-anchor="middle" font-size="9" fill="#fecaca">a − b</text>

  <text x="340" y="104" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">Equal precedence pairs (D, M) and (A, S) evaluate strictly LEFT → RIGHT.</text>
</svg>`, 'High-frequency SSC precedence rule: "of" always beats ÷.')}

${bento(
  span(6, F('Division vs "of"', '$a \\div b \\text{ of } c = \\frac{a}{b \\cdot c}$', 'Whereas $a \\div b \\times c = \\frac{a}{b} \\cdot c$')),
  span(6, F('Chained division', '$a \\div b \\div c = \\frac{a}{b \\cdot c}$', 'Left-to-right rule: divide by $b$, then by $c$'))
)}
${trap('A minus sign before a vinculum does <strong>not</strong> attach to the first term inside the bar: $10 - \\overline{6 - 2} = 10 - (6 - 2) = 6$, NOT $10 - (-6 - 2)$.')}

<h3 data-sec="Fractions, Decimals & Number Classification">2. Fractions, Decimals & Number Classification</h3>
${C('SSC frequently embeds repeating decimals as ordinary-looking rounded decimals (e.g., $0.1667 \\approx \\frac{1}{6}$, $0.8333 \\approx \\frac{5}{6}$) and asks to classify numbers as Natural, Whole, Integer, Rational, Irrational, or Terminating.')}

${T(['Fraction', 'Decimal', 'Fraction', 'Decimal', 'Fraction', 'Decimal'], [
  ['$\\frac{1}{2}$', '$0.5$', '$\\frac{1}{6}$', '$0.1666\\ldots$', '$\\frac{1}{9}$', '$0.1111\\ldots$'],
  ['$\\frac{1}{3}$', '$0.3333\\ldots$', '$\\frac{5}{6}$', '$0.8333\\ldots$', '$\\frac{2}{9}$', '$0.2222\\ldots$'],
  ['$\\frac{2}{3}$', '$0.6666\\ldots$', '$\\frac{1}{7}$', '$0.142857\\ldots$', '$\\frac{1}{11}$', '$0.0909\\ldots$'],
  ['$\\frac{1}{4}$', '$0.25$', '$\\frac{1}{8}$', '$0.125$', '$\\frac{3}{8}$', '$0.375$'],
  ['$\\frac{1}{5}$', '$0.2$', '$\\frac{5}{8}$', '$0.625$', '$\\frac{7}{8}$', '$0.875$'],
])}

${bento(
  span(6, F('Terminating Decimal Test', '$\\frac{p}{q} \\text{ (reduced): } q = 2^m \\cdot 5^n$', 'Any other prime factor (3, 7, 11…) makes it non-terminating repeating.')),
  span(6, F('Decimal Classification', '$0.875 = \\frac{875}{1000} = \\frac{7}{8}$', 'Rational + Terminating decimal (not an integer).'))
)}

${MAP('Real Number Classification', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="8" y="8" width="664" height="104" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="24" y="28" font-size="11" font-weight="700" fill="#334155">Real Numbers (R)</text>
  <rect x="24" y="38" width="440" height="62" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="38" y="55" font-size="10.5" font-weight="700" fill="#312e81">Rational (Q): p/q, terminating or repeating</text>
  <rect x="38" y="63" width="290" height="30" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="50" y="82" font-size="10" font-weight="600" fill="#1e3a8a">Integers (Z): …−2, −1, 0, 1, 2…</text>
  <rect x="195" y="67" width="126" height="22" rx="5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
  <text x="258" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Whole (W): 0,1,2…</text>
  <rect x="480" y="38" width="176" height="62" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="568" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Irrational (Q')</text>
  <text x="568" y="75" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Non-terminating,</text>
  <text x="568" y="89" text-anchor="middle" font-size="9.5" fill="#7f1d1d">non-repeating (√2, π)</text>
</svg>`, 'Natural (N = 1,2,3…) sits inside Whole (W). Always reduce p/q before testing termination.')}

<h3 data-sec="Recurring Decimals to Fractions">3. Recurring Decimals to Fractions</h3>
${C('Write the number without decimal/bar, subtract the non-repeating part, then divide by one <strong>9</strong> per repeating digit followed by one <strong>0</strong> per non-repeating digit after the decimal point.')}

${bento(
  span(6, F('Pure recurring', '$0.\\overline{ab} = \\frac{ab}{99}$', 'Example: $0.\\overline{36} = \\frac{36}{99} = \\frac{4}{11}$')),
  span(6, F('Mixed recurring', '$0.a\\overline{bc} = \\frac{abc - a}{990}$', 'Example: $0.1\\overline{6} = \\frac{16 - 1}{90} = \\frac{15}{90} = \\frac{1}{6}$'))
)}
${key('For integers before the decimal point, keep them separate: $2.3\\overline{6} = 2 + \\frac{36 - 3}{90} = 2 + \\frac{11}{30} = \\frac{71}{30}$.')}

<h3 data-sec="Square & Cube Roots (Mental Speed)">4. Square & Cube Roots (Mental Speed)</h3>
${C('To extract perfect square roots in 5 seconds, pair the last two digits from the right. The unit digit gives two candidates; compare the leading digits against $n(n+1)$ to pick the exact one. For cube roots, group the last three digits — every digit 0–9 maps to a <strong>unique</strong> cube unit digit.')}

${bento(
  span(6, T(['Square ends in', 'Root ends in', 'Cube ends in', 'Root ends in'], [
    ['1', '1 or 9', '1, 4, 5, 6, 9, 0', 'Same digit'],
    ['4', '2 or 8', '2', '8'],
    ['5', '5', '8', '2'],
    ['6', '4 or 6', '3', '7'],
    ['9', '3 or 7', '7', '3'],
  ])),
  span(6, F('Decimal shift rule', '$\\sqrt{0.00ab} = 0.0\\sqrt{ab}$', 'Decimal places halve for $\\sqrt{\\phantom{x}}$ and divide by 3 for $\\sqrt[3]{\\phantom{x}}$.'))
)}

${MAP('Fast Root Extraction: √7921', `<svg viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="14" y="14" width="142" height="68" rx="9" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="85" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#312e81">79 | 21</text>
  <text x="85" y="64" text-anchor="middle" font-size="10" fill="#475569">Split last 2 digits</text>

  <rect x="180" y="14" width="148" height="68" rx="9" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="254" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#164e63">Unit digit 1 → 1 or 9</text>
  <text x="254" y="62" text-anchor="middle" font-size="10" fill="#475569">8² = 64 ≤ 79 &lt; 81 = 9²</text>

  <rect x="352" y="14" width="154" height="68" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="429" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Compare 79 vs 8×9 = 72</text>
  <text x="429" y="62" text-anchor="middle" font-size="10" fill="#475569">79 &gt; 72 → pick LARGER (9)</text>

  <rect x="530" y="14" width="136" height="68" rx="9" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="598" y="42" text-anchor="middle" font-size="16" font-weight="800" fill="#14532d">√7921 = 89</text>
  <text x="598" y="64" text-anchor="middle" font-size="10" fill="#166534">Check: 89² = 7921</text>
</svg>`, 'Works for every 4- and 5-digit perfect square in SSC CGL.')}

<h3 data-sec="Algebraic Identities & Approximation Shortcuts">5. Algebraic Identities & Approximation Shortcuts</h3>
${C('Never multiply large 3-digit decimals directly. Spot algebraic patterns ($a^2 - b^2$, $a^3 \\pm b^3$) and use <strong>digital sum (mod 9)</strong> or <strong>last-digit elimination</strong> whenever options differ in unit digits.')}

${bento(
  span(4, F('Difference of squares', '$a^2 - b^2 = (a-b)(a+b)$', 'Spots $5.4^2 - 4.6^2 = 0.8 \\times 10$')),
  span(4, F('Sum/Diff of cubes', '$\\frac{a^3 \\pm b^3}{a^2 \\mp ab + b^2} = a \\pm b$', 'Instant 2-second cancellation')),
  span(4, F('Digital sum (mod 9)', '$\\text{DS}(A \\times B) \\equiv \\text{DS}(A) \\cdot \\text{DS}(B)$', 'Exact check; treat 9 as 0'))
)}
${key('For <strong>approximation</strong>, swap repeating decimals to exact fractions first ($0.1667 = \\frac{1}{6}$, $0.2222 = \\frac{2}{9}$, $0.6667 = \\frac{2}{3}$, $0.125 = \\frac{1}{8}$) so factors cancel cleanly before dividing.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Approximation with fraction swaps (SSC CGL 2026 T2)', 'Evaluate approximately: $\\dfrac{0.1667 \\times 0.8333 \\times 0.3333}{0.2222 \\times 0.6667 \\times 0.1250}$.', 'Replace with exact fractions: $\\dfrac{\\frac{1}{6} \\times \\frac{5}{6} \\times \\frac{1}{3}}{\\frac{2}{9} \\times \\frac{2}{3} \\times \\frac{1}{8}} = \\dfrac{\\frac{5}{108}}{\\frac{4}{216}} = \\dfrac{5}{108} \\times \\dfrac{216}{4} = \\dfrac{5 \\times 2}{4} = \\mathbf{2.5}$.')}

${ex('2. Mental square roots in BODMAS (SSC CGL 2025 T1)', 'Solve: $(\\sqrt{7921} - \\sqrt{2070.25}) \\times \\frac{1}{4}$.', '$\\sqrt{7921} = 89$. For $\\sqrt{207025}$: ends in 25 → last digit $5$; $2070 = 45 \\times 46$, so $\\sqrt{2070.25} = 45.5$. Expression $= (89 - 45.5) \\times \\frac{1}{4} = \\frac{43.5}{4} = \\mathbf{10.875}$.')}

${ex('3. Decimal + square simplification (SSC CGL 2025 T1)', 'Simplify: $\\dfrac{0.01404}{24^2 + 6^2 - 144}$.', 'Denominator $= 576 + 36 - 144 = 468$. Now $\\dfrac{1404}{468} = 3$ (since $468 \\times 3 = 1404$). Restore decimal shift ($10^{-5}$): $\\mathbf{0.00003}$ (or $3 \\times 10^{-5}$).')}

${ex('4. Root proportion (SSC CGL 2025 T1)', 'Find $?$: $\\dfrac{?}{\\sqrt{81}} = \\dfrac{\\sqrt{121}}{10 + 1}$.', '$\\dfrac{?}{9} = \\dfrac{11}{11} = 1 \\implies ? = \\mathbf{9}$.')}

${ex('5. Recurring decimal conversion', 'Express $0.2\\overline{36}$ as a fraction in lowest terms.', '$\\dfrac{236 - 2}{990} = \\dfrac{234}{990}$. Divide by $18$: $\\mathbf{\\frac{13}{55}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam-hall check', [
  'Simplify <strong>Vinculum → Brackets → of → ÷ / × (L→R) → + / − (L→R)</strong>.',
  'Memorize decimal swaps for $\\frac{1}{6}, \\frac{5}{6}, \\frac{1}{7}, \\frac{1}{8}, \\frac{3}{8}, \\frac{5}{8}, \\frac{7}{8}, \\frac{1}{9}, \\frac{1}{11}$.',
  'Always reduce $\\frac{p}{q}$ before checking if $q = 2^m 5^n$ (terminating decimal).',
  'In recurring decimals, count 9s = digits <em>under</em> bar, 0s = digits <em>not under</em> bar after decimal.',
  'Half the decimal places for $\\sqrt{\\phantom{x}}$; check unit digit and $n(n+1)$ threshold.',
])}
{{CTA}}`
