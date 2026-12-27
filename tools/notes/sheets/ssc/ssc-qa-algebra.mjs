import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield algebraic identities, reciprocal powers, linear systems, quadratics, polynomials, and progressions — built for 20-second SSC CGL execution.',
  refs: ['NCERT Class 9–10 Algebra', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'Identities (675 PYQs), Linear Equations (53), Quadratic Equations (41), Polynomials (26), Progressions (11), Inequalities (1)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '807 total · Identities alone dominate with 675 questions (83.6%).'],
  ['Core Focus', 'Reciprocal chains (x + 1/x), cubic identities, unique/no/infinite solutions, Vieta roots, remainder theorem.'],
  ['Top Traps', 'Sign flips on (x − 1/x)², missing ± when taking square roots, confusing x = 1 vs x = −1 boundary cases.'],
])}
${MAP('Algebra Concept Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <defs>
    <marker id="alg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="34" rx="6" fill="#1e293b"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">SSC Algebra (807 PYQs)</text>
  <line x1="270" y1="44" x2="80" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#alg-arr)"/>
  <line x1="305" y1="44" x2="210" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#alg-arr)"/>
  <line x1="340" y1="44" x2="340" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#alg-arr)"/>
  <line x1="375" y1="44" x2="470" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#alg-arr)"/>
  <line x1="410" y1="44" x2="600" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#alg-arr)"/>
  <rect x="15" y="80" width="130" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="80" y="101" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">Identities (675)</text>
  <text x="80" y="117" text-anchor="middle" fill="#334155" font-size="9.5">Reciprocal powers</text>
  <text x="80" y="130" text-anchor="middle" fill="#334155" font-size="9.5">Cubic &amp; value-put</text>
  <rect x="155" y="80" width="110" height="58" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="210" y="101" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Linear Eq (53)</text>
  <text x="210" y="117" text-anchor="middle" fill="#334155" font-size="9.5">Consistency</text>
  <text x="210" y="130" text-anchor="middle" fill="#334155" font-size="9.5">Intercepts &amp; graphs</text>
  <rect x="275" y="80" width="130" height="58" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="340" y="101" text-anchor="middle" fill="#854d0e" font-size="11.5" font-weight="700">Quadratic (41)</text>
  <text x="340" y="117" text-anchor="middle" fill="#334155" font-size="9.5">Discriminant D</text>
  <text x="340" y="130" text-anchor="middle" fill="#334155" font-size="9.5">Vieta &amp; word probs</text>
  <rect x="415" y="80" width="110" height="58" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="1.3"/>
  <text x="470" y="101" text-anchor="middle" fill="#6b21a8" font-size="11.5" font-weight="700">Polynomials (26)</text>
  <text x="470" y="117" text-anchor="middle" fill="#334155" font-size="9.5">Remainder &amp; factor</text>
  <text x="470" y="130" text-anchor="middle" fill="#334155" font-size="9.5">Degree &amp; zeros</text>
  <rect x="535" y="80" width="130" height="58" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.3"/>
  <text x="600" y="101" text-anchor="middle" fill="#9f1239" font-size="11.5" font-weight="700">AP / GP / Ineq (12)</text>
  <text x="600" y="117" text-anchor="middle" fill="#334155" font-size="9.5">nth term &amp; sum</text>
  <text x="600" y="130" text-anchor="middle" fill="#334155" font-size="9.5">AM ≥ GM bounds</text>
</svg>`, 'Identities account for over four-fifths of all SSC Algebra PYQs; master reciprocal chains first.')}

<h3 data-sec="Core Algebraic Identities">1. Core Algebraic Identities</h3>
${C('These identities appear directly in simplification, substitution, and comparison questions. Memorise both expanded and factored forms so you can spot cancellations on sight.')}
${bento(
  span(6, F('Square identities', '$(a+b)^2 = a^2 + 2ab + b^2$<br>$(a-b)^2 = a^2 - 2ab + b^2$', 'Also: $(a+b)^2 + (a-b)^2 = 2(a^2+b^2)$ and $(a+b)^2 - (a-b)^2 = 4ab$')),
  span(6, F('Difference &amp; trinomial squares', '$a^2 - b^2 = (a+b)(a-b)$<br>$(a+b+c)^2 = a^2+b^2+c^2+2(ab+bc+ca)$', 'Componendo–dividendo friendly')),
)}
${bento(
  span(6, F('Cubic identities', '$(a+b)^3 = a^3+b^3+3ab(a+b)$<br>$(a-b)^3 = a^3-b^3-3ab(a-b)$', 'Used for $x^3 \\pm 1/x^3$')),
  span(6, F('Sum &amp; diff of cubes', '$a^3+b^3 = (a+b)(a^2-ab+b^2)$<br>$a^3-b^3 = (a-b)(a^2+ab+b^2)$', 'Look for $(a^2 \\mp ab + b^2)$ cancellations')),
)}
${F('Master 3-variable cubic identity', '$a^3 + b^3 + c^3 - 3abc = (a+b+c)\\bigl(a^2+b^2+c^2-ab-bc-ca\\bigr) = \\frac{1}{2}(a+b+c)\\bigl[(a-b)^2+(b-c)^2+(c-a)^2\\bigr]$', 'If $a+b+c = 0$ OR $a=b=c$, then $a^3+b^3+c^3 = 3abc$.')}
${key('When $a, b, c$ are consecutive numbers (AP with difference $d$), $a^2+b^2+c^2-ab-bc-ca = 3d^2$, so $a^3+b^3+c^3-3abc = 9bd^2$ (where $b$ is the middle term).')}
${trap('In $(a+b)^2 + (a-b)^2$, students mistakenly write $4ab$. Remember: <b>sum</b> gives $2(a^2+b^2)$; <b>difference</b> gives $4ab$.')}

<h3 data-sec="Reciprocal Power Chains">2. Reciprocal Power Chains (x + 1/x)</h3>
${C('This is the single most tested SSC CGL Algebra archetype. If you know $k = x + \\frac{1}{x}$ or $k = x - \\frac{1}{x}$, you can jump directly to any power up to $x^7$ without expanding.')}
${MAP('Reciprocal Ladder from k = x + 1/x', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <defs>
    <marker id="alg-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="10" y="25" width="105" height="62" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="62" y="48" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">x + 1/x = k</text>
  <text x="62" y="68" text-anchor="middle" fill="#334155" font-size="9.5">Base value</text>
  <line x1="115" y1="56" x2="140" y2="56" stroke="#2563eb" stroke-width="1.5" marker-end="url(#alg-r)"/>
  <rect x="144" y="25" width="115" height="62" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="201" y="48" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">x² + 1/x²</text>
  <text x="201" y="68" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="600">k² − 2</text>
  <line x1="259" y1="56" x2="284" y2="56" stroke="#2563eb" stroke-width="1.5" marker-end="url(#alg-r)"/>
  <rect x="288" y="25" width="115" height="62" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="345" y="48" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">x³ + 1/x³</text>
  <text x="345" y="68" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="600">k³ − 3k</text>
  <line x1="403" y1="56" x2="428" y2="56" stroke="#2563eb" stroke-width="1.5" marker-end="url(#alg-r)"/>
  <rect x="432" y="25" width="110" height="62" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="487" y="48" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">x⁴ + 1/x⁴</text>
  <text x="487" y="68" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="600">(k²−2)² − 2</text>
  <line x1="542" y1="56" x2="567" y2="56" stroke="#2563eb" stroke-width="1.5" marker-end="url(#alg-r)"/>
  <rect x="571" y="25" width="99" height="62" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="620" y="48" text-anchor="middle" fill="#854d0e" font-size="11" font-weight="700">x⁵ + 1/x⁵</text>
  <text x="620" y="66" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600">P₂·P₃ − k</text>
  <text x="620" y="80" text-anchor="middle" fill="#64748b" font-size="8.5">(Pₙ = xⁿ+1/xⁿ)</text>
</svg>`, 'For minus sign k = x − 1/x: x²+1/x² = k²+2, x³−1/x³ = k³+3k, x⁴+1/x⁴ = (k²+2)²−2.')}
${T(
  ['Given condition', 'Instant consequence', 'Exam shortcut'],
  [
    ['$x + \\frac{1}{x} = 2$', '$x = 1$', 'Every $x^n + \\frac{1}{x^m} = 2$'],
    ['$x + \\frac{1}{x} = -2$', '$x = -1$', 'Check even (+1) vs odd (−1) powers!'],
    ['$x + \\frac{1}{x} = 1$', '$x^3 = -1$', 'Replace $x^3$ with $-1$ everywhere'],
    ['$x + \\frac{1}{x} = -1$', '$x^3 = 1$', 'Replace $x^3$ with $+1$ everywhere'],
    ['$x + \\frac{1}{x} = \\sqrt{3}$', '$x^6 = -1$', 'Pair terms whose exponents differ by 6 → sum is 0'],
    ['$x + \\frac{1}{x} = k$', '$x - \\frac{1}{x} = \\pm\\sqrt{k^2 - 4}$', 'Sign switch between + and −'],
  ]
)}
${key('If the question asks for a ratio like $\\frac{2x}{x^2 - 1}$ given $x + \\frac{1}{x} = k$, divide numerator and denominator by $x$: $\\frac{2}{x - 1/x} = \\frac{2}{\\pm\\sqrt{k^2-4}}$.')}

<h3 data-sec="Linear Equations & Consistency">3. Linear Equations &amp; Consistency</h3>
${C('For a system of two linear equations $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$, SSC tests the exact ratio conditions for unique, infinite, or no solution, plus x/y-intercepts.')}
${T(
  ['Ratio condition', 'Graphical meaning', 'Number of solutions', 'System type'],
  [
    ['$\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}$', 'Intersecting lines', 'Exactly 1 (Unique)', 'Consistent'],
    ['$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$', 'Coincident lines', 'Infinitely many', 'Consistent (Dependent)'],
    ['$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$', 'Parallel lines', '0 (No solution)', 'Inconsistent'],
  ]
)}
${MAP('Three Graphical Cases of Two Linear Equations', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="200" height="108" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="25" y1="88" x2="175" y2="88" stroke="#94a3b8" stroke-width="1"/>
    <line x1="35" y1="18" x2="35" y2="96" stroke="#94a3b8" stroke-width="1"/>
    <line x1="45" y1="78" x2="160" y2="25" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="45" y1="30" x2="160" y2="80" stroke="#e11d48" stroke-width="2.2"/>
    <circle cx="101" cy="52" r="4" fill="#0f172a"/>
    <text x="100" y="102" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">Unique (Intersecting)</text>
  </g>
  <g transform="translate(240,10)">
    <rect x="0" y="0" width="200" height="108" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="25" y1="88" x2="175" y2="88" stroke="#94a3b8" stroke-width="1"/>
    <line x1="35" y1="18" x2="35" y2="96" stroke="#94a3b8" stroke-width="1"/>
    <line x1="45" y1="75" x2="165" y2="22" stroke="#16a34a" stroke-width="4.5" opacity="0.45"/>
    <line x1="45" y1="75" x2="165" y2="22" stroke="#15803d" stroke-width="1.8" stroke-dasharray="6,4"/>
    <text x="100" y="102" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">Infinite (Coincident)</text>
  </g>
  <g transform="translate(465,10)">
    <rect x="0" y="0" width="200" height="108" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="25" y1="88" x2="175" y2="88" stroke="#94a3b8" stroke-width="1"/>
    <line x1="35" y1="18" x2="35" y2="96" stroke="#94a3b8" stroke-width="1"/>
    <line x1="45" y1="62" x2="160" y2="22" stroke="#ea580c" stroke-width="2.2"/>
    <line x1="45" y1="80" x2="160" y2="40" stroke="#7c3aed" stroke-width="2.2"/>
    <text x="100" y="102" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">No Solution (Parallel)</text>
  </g>
</svg>`, 'For intercepts of Ax + By = C: set y = 0 for x-intercept (C/A, 0), and x = 0 for y-intercept (0, C/B).')}

<h3 data-sec="Quadratic Equations & Vieta's Formulas">4. Quadratic Equations &amp; Vieta's Formulas</h3>
${C('For $ax^2 + bx + c = 0$ ($a \\neq 0$), the discriminant $D = b^2 - 4ac$ determines the nature of roots $\\alpha, \\beta$.')}
${bento(
  span(6, F('Quadratic formula', '$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$', 'Axis of symmetry: $x = -b/(2a)$')),
  span(6, F('Vieta&apos;s relations', '$\\alpha + \\beta = -\\dfrac{b}{a}, \\quad \\alpha\\beta = \\dfrac{c}{a}$', 'Form eq: $x^2 - (S)x + P = 0$')),
)}
${T(
  ['Discriminant $D = b^2 - 4ac$', 'Nature of roots'],
  [
    ['$D > 0$ (perfect square)', 'Real, distinct, and rational (when $a,b,c \\in \\mathbb{Q}$)'],
    ['$D > 0$ (not a square)', 'Real, distinct, and irrational (conjugate pair)'],
    ['$D = 0$', 'Real and equal ($\\alpha = \\beta = -b/2a$)'],
    ['$D < 0$', 'No real roots (complex conjugate pair)'],
  ]
)}
${key('For extreme value (max/min) of $f(x) = ax^2 + bx + c$: at $x = -b/(2a)$, value is $\\frac{4ac - b^2}{4a}$ — minimum if $a > 0$, maximum if $a < 0$.')}

<h3 data-sec="Polynomials & Progressions">5. Polynomials, Progressions &amp; Inequalities</h3>
${bento(
  span(6, DEF('Remainder &amp; Factor Theorem', 'When $P(x)$ is divided by $(x - a)$, the remainder is $P(a)$. If $P(a) = 0$, then $(x - a)$ is a factor of $P(x)$.')),
  span(6, DEF('Value-Putting Shortcut', 'In symmetric identity MCQs with 2+ variables and 1 constraint, plug simple numbers (e.g. $c=0, a=b=1$) avoiding $0/0$ denominators.')),
)}
${T(
  ['Progression', 'nth term ($T_n$)', 'Sum of $n$ terms ($S_n$)', 'Mean'],
  [
    ['Arithmetic (AP)', '$a + (n-1)d$', '$\\frac{n}{2}[2a+(n-1)d] = \\frac{n}{2}(a+l)$', '$\\text{AM} = \\frac{a+b}{2}$'],
    ['Geometric (GP)', '$ar^{n-1}$', '$\\frac{a(r^n-1)}{r-1}$ ($r \\neq 1$); $S_\\infty = \\frac{a}{1-r}$ ($|r|<1$)', '$\\text{GM} = \\sqrt{ab}$'],
  ]
)}
${key('<b>Inequality tip (AM ≥ GM):</b> For any positive real $x$, $x + \\frac{1}{x} \\ge 2$ (equality at $x=1$). More generally, for $a, b > 0$, $\\frac{a+b}{2} \\ge \\sqrt{ab}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Reciprocal Cube [SSC CGL Tier-2 2026]', 'If $x + \\dfrac{1}{x} = 2\\sqrt{3}$, find $x^3 + \\dfrac{1}{x^3}$.', 'Use $x^3 + \\frac{1}{x^3} = k^3 - 3k$ with $k = 2\\sqrt{3}$:<br>$(2\\sqrt{3})^3 - 3(2\\sqrt{3}) = 24\\sqrt{3} - 6\\sqrt{3} = \\mathbf{18\\sqrt{3}}$.')}
${ex('2. No Solution Condition [SSC CGL Tier-2 2026]', 'If $3x - ky + 8 = 0$ and $9x - 18y + 20 = 0$ have no solution, find $k$.', 'For no solution: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$.<br>$\\frac{3}{9} = \\frac{-k}{-18} \\Rightarrow \\frac{1}{3} = \\frac{k}{18} \\Rightarrow k = \\mathbf{6}$. Check: $\\frac{c_1}{c_2} = \\frac{8}{20} = \\frac{2}{5} \\neq \\frac{1}{3}$ ✓.')}
${ex('3. Boundary Case x + 1/x = −2 [SSC CGL 2025]', 'Given $x + \\dfrac{1}{x} = -2$, find $x^6 + \\dfrac{1}{x^6} - 3\\left(x^4 + \\dfrac{1}{x^4}\\right) + 4\\left(x^2 + \\dfrac{1}{x^2}\\right)$.', 'Since $x + \\frac{1}{x} = -2$, we have $x = -1$. Every even power of $(-1)$ is $+1$, so each bracket equals $1+1=2$.<br>Value $= 2 - 3(2) + 4(2) = 2 - 6 + 8 = \\mathbf{4}$.')}
${ex('4. Quadratic Word Problem [SSC CGL 2025]', 'A rectangular field has area $600\\text{ m}^2$. Increasing length by $10$ m and decreasing width by $2$ m keeps the area same. Find original dimensions.', 'Let $L \\cdot W = 600$ and $(L+10)(W-2) = 600 \\Rightarrow -2L + 10W - 20 = 0 \\Rightarrow L = 5W - 10$.<br>Substitute: $(5W-10)W = 600 \\Rightarrow W^2 - 2W - 120 = 0 \\Rightarrow (W-12)(W+10)=0 \\Rightarrow W=12,\\; L=\\mathbf{50\\text{ m} \\times 12\\text{ m}}$.')}
${ex('5. Dividing by x [SSC CGL 2025]', 'Given $x + \\dfrac{1}{x} = 5$, find $\\dfrac{2x}{x^2 - 1}$.', 'Divide numerator and denominator by $x$: $\\dfrac{2}{x - \\frac{1}{x}}$.<br>$x - \\frac{1}{x} = \\pm\\sqrt{5^2 - 4} = \\pm\\sqrt{21}$. Thus value is $\\mathbf{\\pm\\dfrac{2}{\\sqrt{21}}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before you click Submit', [
  'Check whether the question asks for $x^2 + 1/x^2$ ($k^2 - 2$) vs $x^2 - 1/x^2$ ($k\\sqrt{k^2 - 4}$).',
  'For $x + 1/x = -2$, remember $x = -1$: odd powers give $-1$, even powers give $+1$.',
  'Always verify $c_1/c_2 \\neq a_1/a_2$ when solving "no solution" linear system questions.',
  'In word problems leading to quadratics, reject negative lengths/ages immediately.',
  'For $P(x)$ divided by $(ax + b)$, plug $x = -b/a$ (watch the sign!).',
])}
{{CTA}}`
