import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master laws of indices, nested square-root surds, rationalisation shortcuts, and logarithm identities for fast SSC CGL Quant simplification.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude', 'Kiran SSC Mathematics Chapterwise', 'SSC PYQs 2017–2026'],
  scope: 'Indices (152 PYQs), Surds (22 PYQs), Logarithms (core identities & base-change)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '174 tagged PYQs (2017–2026): Indices 152, Surds 22 — all MCQ format, high-speed 20–35 s items.'],
  ['Focus', 'Nested radicals √(a ± 2√b), rationalising conjugate fractions, laws of exponents, and BODMAS inside √(…).'],
  ['Traps', 'Negative sign after rationalising, confusing (aᵐ)ⁿ with aᵐⁿ, and forgetting √(x²) = |x| when simplifying differences.'],
])}

${MAP('Concept Map — Surds, Indices & Logarithms', `<svg viewBox="0 0 680 130" width="100%" height="130" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="sil-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="38" width="145" height="54" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="82" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Indices (Exponents)</text>
  <text x="82" y="79" text-anchor="middle" font-size="10" fill="#475569">Laws, Fractional &amp; Zero</text>

  <line x1="155" y1="65" x2="188" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#sil-arr)"/>

  <rect x="190" y="38" width="145" height="54" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="262" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">Surds (Radicals)</text>
  <text x="262" y="79" text-anchor="middle" font-size="10" fill="#475569">Like, Unlike &amp; Order</text>

  <line x1="335" y1="65" x2="368" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#sil-arr)"/>

  <rect x="370" y="38" width="145" height="54" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="442" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">Rationalisation</text>
  <text x="442" y="79" text-anchor="middle" font-size="10" fill="#475569">Conjugates &amp; Nested √</text>

  <line x1="515" y1="65" x2="548" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#sil-arr)"/>

  <rect x="550" y="38" width="120" height="54" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="610" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#831843">Logarithms</text>
  <text x="610" y="79" text-anchor="middle" font-size="10" fill="#475569">Inverse of Powers</text>
</svg>`, 'Indices form the backbone; fractional exponents become surds, rationalisation simplifies them, and logarithms invert them.')}

<h3 data-sec="Laws of Indices">1. Laws of Indices (Exponents)</h3>
${C('Indices represent repeated multiplication. In SSC CGL, almost every simplification or equation problem reduces bases to a common prime (2, 3, 5, 7) and equates exponents.')}
${bento(
  span(4, F('Product Law', '$a^m \\times a^n = a^{m+n}$', 'Same base: add powers')),
  span(4, F('Quotient Law', '$\\frac{a^m}{a^n} = a^{m-n}$', 'Same base: subtract powers')),
  span(4, F('Power of a Power', '$(a^m)^n = a^{mn}$', 'Multiply the exponents')),
  span(4, F('Product to a Power', '$(ab)^m = a^m b^m$', 'Distributes across ×')),
  span(4, F('Negative Exponent', '$a^{-m} = \\frac{1}{a^m}$', 'Flip base, make positive')),
  span(4, F('Zero & Fractional', '$a^0 = 1,\\; a^{m/n} = \\sqrt[n]{a^m}$', 'For $a \\neq 0$'))
)}
${trap('Never confuse $(a^m)^n = a^{mn}$ with the power tower $a^{m^n} = a^{(m^n)}$. Example: $(2^3)^2 = 2^6 = 64$, whereas $2^{3^2} = 2^9 = 512$.')}

<h3 data-sec="Surds & Operations">2. Surds &amp; Like-Radical Operations</h3>
${C('A surd is an irrational root of a rational number, such as $\\sqrt{2}, \\sqrt{3}, \\sqrt[3]{5}$. Only <strong>like surds</strong> (same radicand and same order) can be added or subtracted directly.')}
${T(
  ['Operation', 'Rule', 'Quick Example'],
  [
    ['Add / Subtract', '$p\\sqrt{a} \\pm q\\sqrt{a} = (p \\pm q)\\sqrt{a}$', '$\\sqrt{3}(\\sqrt{12}-\\sqrt{27}) = \\sqrt{3}(2\\sqrt{3}-3\\sqrt{3}) = -3$'],
    ['Multiply', '$\\sqrt[n]{a} \\times \\sqrt[n]{b} = \\sqrt[n]{ab}$', '$\\sqrt{2} \\times \\sqrt{18} = \\sqrt{36} = 6$'],
    ['Divide', '$\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}} = \\sqrt[n]{\\frac{a}{b}}$', '$\\frac{\\sqrt{75}}{\\sqrt{3}} = \\sqrt{25} = 5$'],
    ['Square of Binomial', '$(\\sqrt{a} \\pm \\sqrt{b})^2 = (a+b) \\pm 2\\sqrt{ab}$', '$(\\sqrt{3}+\\sqrt{2})^2 = 5 + 2\\sqrt{6}$'],
    ['Difference of Squares', '$(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b}) = a - b$', '$(\\sqrt{5}+1)(\\sqrt{5}-1) = 4$'],
  ]
)}

${MAP('Comparing Surds by LCM of Orders', `<svg viewBox="0 0 680 110" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="25" width="130" height="58" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="85" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Step 1: Find LCM</text>
  <text x="85" y="67" text-anchor="middle" font-size="10" fill="#475569">LCM of orders (n, m)</text>

  <line x1="150" y1="54" x2="188" y2="54" stroke="#64748b" stroke-width="1.5" marker-end="url(#sil-arr)"/>

  <rect x="190" y="25" width="145" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="262" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Step 2: Match Order</text>
  <text x="262" y="67" text-anchor="middle" font-size="10" fill="#475569">Raise radicands to k</text>

  <line x1="335" y1="54" x2="373" y2="54" stroke="#64748b" stroke-width="1.5" marker-end="url(#sil-arr)"/>

  <rect x="375" y="25" width="140" height="58" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="445" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Step 3: Compare</text>
  <text x="445" y="67" text-anchor="middle" font-size="10" fill="#475569">Largest inside wins</text>

  <line x1="515" y1="54" x2="553" y2="54" stroke="#64748b" stroke-width="1.5" marker-end="url(#sil-arr)"/>

  <rect x="555" y="25" width="110" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="610" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Example</text>
  <text x="610" y="67" text-anchor="middle" font-size="10" fill="#475569">∛4 &gt; √2 (16 &gt; 8)</text>
</svg>`, 'For √2 and ∛4, LCM of (2, 3) is 6: √2 = ⁶√(2³) = ⁶√8 and ∛4 = ⁶√(4²) = ⁶√16, so ∛4 is larger.')}

<h3 data-sec="Rationalisation & Conjugate Tricks">3. Rationalisation &amp; Conjugate Shortcuts</h3>
${C('Rationalising removes radicals from the denominator by multiplying numerator and denominator by the <strong>conjugate</strong>.')}
${bento(
  span(6, F('Reciprocal Shortcut', '$\\frac{1}{\\sqrt{a} \\pm \\sqrt{b}} = \\frac{\\sqrt{a} \\mp \\sqrt{b}}{a - b}$', 'Instant when $a - b = 1$')),
  span(6, F('Sum of Conjugates', '$\\frac{\\sqrt{a}+\\sqrt{b}}{\\sqrt{a}-\\sqrt{b}} + \\frac{\\sqrt{a}-\\sqrt{b}}{\\sqrt{a}+\\sqrt{b}} = \\frac{2(a+b)}{a-b}$', 'Memorise for 5-second solves')),
  span(6, F('Difference of Conjugates', '$\\frac{\\sqrt{a}+\\sqrt{b}}{\\sqrt{a}-\\sqrt{b}} - \\frac{\\sqrt{a}-\\sqrt{b}}{\\sqrt{a}+\\sqrt{b}} = \\frac{4\\sqrt{ab}}{a-b}$', 'Watch sign of $a - b$')),
  span(6, F('Square Form', '$\\frac{\\sqrt{a}+\\sqrt{b}}{\\sqrt{a}-\\sqrt{b}} = \\frac{(a+b) + 2\\sqrt{ab}}{a-b}$', 'Single fraction rationalisation'))
)}
${key('If $a - b = 1$ (e.g., $\\sqrt{5} - 2$ since $5 - 4 = 1$), then $\\frac{1}{x} = \\sqrt{5} + 2$. So $x + \\frac{1}{x} = 2\\sqrt{5}$ and $x - \\frac{1}{x} = -4$.')}

<h3 data-sec="Nested Square Roots">4. Nested Square Roots: √(a ± 2√b)</h3>
${C('This is the single highest-frequency surd archetype in SSC CGL 2025. Rewrite the inside as $(x + y) \\pm 2\\sqrt{xy}$ so it becomes $(\\sqrt{x} \\pm \\sqrt{y})^2$.')}
${bento(
  span(6, F('Standard Nested Root', '$\\sqrt{(x+y) \\pm 2\\sqrt{xy}} = \\sqrt{x} \\pm \\sqrt{y}$', 'Require $x \\ge y$ for the $-$ sign')),
  span(6, F('No Coefficient 2?', '$\\sqrt{a + 4\\sqrt{b}} = \\sqrt{a + 2\\sqrt{4b}}$', 'Push extra factor inside root'))
)}

${MAP('Visualising √(7 + 4√3) → 2 + √3', `<svg viewBox="0 0 680 108" width="100%" height="108" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="24" width="140" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="90" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">√(7 + 4√3)</text>
  <text x="90" y="66" text-anchor="middle" font-size="10" fill="#475569">Factor 4 = 2 × 2</text>

  <line x1="160" y1="53" x2="195" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#sil-arr)"/>

  <rect x="197" y="24" width="150" height="58" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="272" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">√(7 + 2√12)</text>
  <text x="272" y="66" text-anchor="middle" font-size="10" fill="#475569">Find x+y=7, xy=12</text>

  <line x1="347" y1="53" x2="382" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#sil-arr)"/>

  <rect x="384" y="24" width="145" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="456" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">√4 + √3</text>
  <text x="456" y="66" text-anchor="middle" font-size="10" fill="#475569">Pair is (x=4, y=3)</text>

  <line x1="529" y1="53" x2="564" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#sil-arr)"/>

  <rect x="566" y="24" width="96" height="58" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="614" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="#831843">2 + √3</text>
</svg>`, 'Always isolate a single 2 outside the inner radical before splitting the sum and product.')}

${trap('Always write the <strong>larger</strong> number first in the minus case: $\\sqrt{5 - 2\\sqrt{6}} = \\sqrt{3} - \\sqrt{2}$, NOT $\\sqrt{2} - \\sqrt{3}$ (principal square root is always $\\ge 0$).')}

<h3 data-sec="Infinite Surd Series">5. Infinite Surd Series Shortcuts</h3>
${T(
  ['Series Form', 'Direct Formula', 'Example'],
  [
    ['$\\sqrt{a + \\sqrt{a + \\sqrt{a + \\cdots}}}$', '$\\frac{\\sqrt{4a+1} + 1}{2}$; if $a = n(n+1) \\Rightarrow n+1$', '$a=12=3\\times 4 \\Rightarrow 4$'],
    ['$\\sqrt{a - \\sqrt{a - \\sqrt{a - \\cdots}}}$', '$\\frac{\\sqrt{4a+1} - 1}{2}$; if $a = n(n+1) \\Rightarrow n$', '$a=12=3\\times 4 \\Rightarrow 3$'],
    ['$\\sqrt{a\\sqrt{a\\sqrt{a\\cdots}}}$ (infinite)', '$a$', '$\\sqrt{7\\sqrt{7\\cdots}} = 7$'],
    ['$\\sqrt{a\\sqrt{a\\cdots\\sqrt{a}}}$ ($n$ times)', '$a^{1 - \\frac{1}{2^n}} = a^{\\frac{2^n - 1}{2^n}}$', '$3$ roots of $2 \\Rightarrow 2^{7/8}$'],
  ]
)}

<h3 data-sec="Logarithm Essentials">6. Logarithm Essentials</h3>
${C('If $a^x = N$ (with $a > 0, a \\neq 1, N > 0$), then $\\log_a N = x$. Logarithms turn multiplication into addition and powers into simple factors.')}
${bento(
  span(4, F('Product Rule', '$\\log_a(mn) = \\log_a m + \\log_a n$', 'Splits products')),
  span(4, F('Quotient Rule', '$\\log_a\\left(\\frac{m}{n}\\right) = \\log_a m - \\log_a n$', 'Splits ratios')),
  span(4, F('Power Rule', '$\\log_a(m^k) = k\\log_a m$', 'Brings exponent down')),
  span(6, F('Base-Change Formula', '$\\log_a b = \\frac{\\log_c b}{\\log_c a}$', 'Thus $\\log_a b \\cdot \\log_b a = 1$')),
  span(6, F('Basic Identities', '$\\log_a 1 = 0,\\quad \\log_a a = 1$', 'Also $a^{\\log_a x} = x$'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. SSC CGL 2025 — BODMAS Inside Square Root',
  'Solve: $\\sqrt{7 \\times 447 \\div 21 + 73 - 26}$',
  'Evaluate $\\div$ and $\\times$ left-to-right first: $7 \\times \\frac{447}{21} = \\frac{447}{3} = 149$. Now $149 + 73 - 26 = 222 - 26 = 196$. Therefore $\\sqrt{196} = \\mathbf{14}$.')}

${ex('2. SSC CGL 2025 — Rationalisation with Negative Denominator',
  'Rationalize: $\\frac{\\sqrt{2} + \\sqrt{3}}{\\sqrt{2} - \\sqrt{3}}$',
  'Multiply top and bottom by $(\\sqrt{2}+\\sqrt{3})$: $\\frac{(\\sqrt{2}+\\sqrt{3})^2}{2 - 3} = \\frac{5 + 2\\sqrt{6}}{-1} = \\mathbf{-5 - 2\\sqrt{6}}$. Watch the negative denominator sign!')}

${ex('3. SSC CGL 2025 — Like Surds Distribution',
  'Simplify: $\\sqrt{3}(\\sqrt{12} - \\sqrt{27})$',
  'Rewrite as like surds: $\\sqrt{12} = 2\\sqrt{3}$ and $\\sqrt{27} = 3\\sqrt{3}$. Inside bracket: $2\\sqrt{3} - 3\\sqrt{3} = -\\sqrt{3}$. Multiply: $\\sqrt{3}(-\\sqrt{3}) = \\mathbf{-3}$.')}

${ex('4. SSC CGL 2025 — Sum of Nested Roots',
  'Simplify: $\\frac{\\sqrt{5 + 2\\sqrt{6}} + \\sqrt{5 - 2\\sqrt{6}}}{\\sqrt{2}}$',
  'Split $5 = 3 + 2$ and $6 = 3 \\times 2$: $\\sqrt{5+2\\sqrt{6}} = \\sqrt{3}+\\sqrt{2}$ and $\\sqrt{5-2\\sqrt{6}} = \\sqrt{3}-\\sqrt{2}$. Sum $= 2\\sqrt{3}$. Divide by $\\sqrt{2}$: $\\frac{2\\sqrt{3}}{\\sqrt{2}} = \\mathbf{\\sqrt{6}}$.')}

${ex('5. SSC CGL 2025 — Coefficient Matching',
  'What will come in place of $?$ to satisfy: $(\\sqrt{5} - 1)^2 = ? - 2\\sqrt{5}$',
  'Expand LHS: $(\\sqrt{5})^2 + 1^2 - 2\\sqrt{5} = 5 + 1 - 2\\sqrt{5} = 6 - 2\\sqrt{5}$. Comparing with $? - 2\\sqrt{5}$ gives $? = \\mathbf{6}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam-hall check', [
  'Always follow BODMAS strictly inside $\\sqrt{\\cdots}$ before taking the root.',
  'Isolate exactly one $2$ before splitting $\\sqrt{a \\pm 2\\sqrt{b}}$ into $\\sqrt{x} \\pm \\sqrt{y}$.',
  'In $\\sqrt{x} - \\sqrt{y}$, keep the larger term first so the principal root stays non-negative.',
  'When rationalising $\\frac{\\sqrt{a}+\\sqrt{b}}{\\sqrt{a}-\\sqrt{b}}$ with $a < b$, remember the denominator $a - b$ is negative.',
  'Memorise $\\log 2 \\approx 0.3010$, $\\log 3 \\approx 0.4771$, $\\log 10 = 1$, and base-change $\\log_a b \\cdot \\log_b a = 1$.',
])}
{{CTA}}`
