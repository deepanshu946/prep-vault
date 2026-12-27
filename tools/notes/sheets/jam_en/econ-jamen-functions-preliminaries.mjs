import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Preliminaries & Functions: sets, inclusion–exclusion, relations & function mappings (injective, surjective, bijective), quadratic roots, convex sets & convex/concave/quasiconcave functions, sequences & series convergence, and complex numbers (De Moivre theorem).',
  refs: ['Knut Sydsæter & Peter Hammond — Essential Mathematics for Economic Analysis', 'Simon & Blume — Mathematics for Economists', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Set algebra & inclusion-exclusion principle, functions (domain, range, 1-1, onto, bijection, inverse), quadratic root conditions, convex sets (intersection vs union), convex/concave/quasiconcave/quasiconvex functions (1D & Hessian/bordered Hessian), monotonic & bounded sequences, standard limits (e, geometric/p-series), complex numbers (polar form, De Moivre theorem)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '11 (8 MCQ · 1 MSQ · 2 NAT)'],
  ['Weightage', 'Foundational Math unit (~4–5% of JAM EN)'],
  ['Top Subtopics', 'Sets & Functions (4) · Sequences & Complex Numbers (4) · Convexity & Concavity (3)'],
  ['Frequent Traps', 'Intersection of convex sets is convex, union need NOT be · Quasiconcave ≠ concave · Complex polar angle quadrant!'],
])}

${MAP('Big-Picture Concept Map — Mathematical Preliminaries for Economics', `<svg id="fp-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="fp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="152" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="84" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. Sets &amp; Functions</text>
  <text x="84" y="60" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Inclusion–Exclusion</text>
  <text x="84" y="76" text-anchor="middle" font-size="8.8" fill="#0c4a6e">1–1, Onto, Bijection</text>
  <text x="84" y="92" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Quadratic Roots (Δ)</text>
  <text x="84" y="108" text-anchor="middle" font-size="8.6" fill="#0369a1">Set Difference P − Q</text>

  <line x1="160" y1="74" x2="184" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#fp-arr)"/>

  <rect x="188" y="20" width="160" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="268" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">2. Convexity &amp; Concavity</text>
  <text x="268" y="60" text-anchor="middle" font-size="8.8" fill="#14532d">Convex Sets (∩ yes, ∪ no)</text>
  <text x="268" y="76" text-anchor="middle" font-size="8.8" fill="#14532d">Concave: f″ ≤ 0</text>
  <text x="268" y="92" text-anchor="middle" font-size="8.8" fill="#14532d">Quasiconcave: Upper set</text>
  <text x="268" y="108" text-anchor="middle" font-size="8.6" fill="#15803d">Concave ⇒ Quasiconcave</text>

  <line x1="348" y1="74" x2="372" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#fp-arr)"/>

  <rect x="376" y="20" width="144" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="448" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">3. Sequences &amp; Series</text>
  <text x="448" y="60" text-anchor="middle" font-size="8.8" fill="#78350f">Monotone + Bounded</text>
  <text x="448" y="76" text-anchor="middle" font-size="8.8" fill="#78350f">(1+1/n)ⁿ → e</text>
  <text x="448" y="92" text-anchor="middle" font-size="8.8" fill="#78350f">AP / GP / p-Series</text>
  <text x="448" y="108" text-anchor="middle" font-size="8.6" fill="#92400e">Cauchy Sequences</text>

  <line x1="520" y1="74" x2="542" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#fp-arr)"/>

  <rect x="546" y="20" width="126" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="609" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">4. Complex Numbers</text>
  <text x="609" y="60" text-anchor="middle" font-size="8.8" fill="#4c1d95">z = r(cosθ + i sinθ)</text>
  <text x="609" y="76" text-anchor="middle" font-size="8.8" fill="#4c1d95">De Moivre: zⁿ = rⁿeⁱⁿᶿ</text>
  <text x="609" y="92" text-anchor="middle" font-size="8.8" fill="#4c1d95">|z₁z₂| = |z₁||z₂|</text>
  <text x="609" y="108" text-anchor="middle" font-size="8.6" fill="#5b21b6">Conjugate z·z̄ = |z|²</text>
</svg>`, 'Four core mathematical pillars underlying microeconomic convexity, dynamic sequences, and complex roots.')}

<h3 data-sec="1. Sets, Functions & Quadratic Roots">1. Sets, Mappings &amp; Quadratic Roots</h3>
${bento(
  span(12, F('3-Set Inclusion–Exclusion Principle', '$|A \\cup B \\cup C| = |A| + |B| + |C| - |A\\cap B| - |B\\cap C| - |C\\cap A| + |A\\cap B\\cap C|$', 'Only $A$: $|A| - |A\\cap B| - |A\\cap C| + |A\\cap B\\cap C|$')),
  span(6, F('Function Properties', '<b>Injective (1–1):</b> $f(x_1)=f(x_2)\\implies x_1=x_2$<br/><b>Surjective (Onto):</b> $\\mathrm{Range}(f) = \\text{Codomain}$', 'Bijective (1–1 &amp; onto) $\\iff$ invertible; strictly monotone $\\implies$ 1–1')),
  span(6, F('Quadratic $ax^2+bx+c=0$ Roots', '$\\Delta = b^2 - 4ac$; Sum $= -b/a$, Prod $= c/a$', 'Both roots $> 0$: $\\Delta \\ge 0, -b/a > 0, c/a > 0$'))
)}

<h3 data-sec="2. Convex Sets, Concavity & Quasiconcavity">2. Convex Sets &amp; Concave / Quasiconcave Functions</h3>
${C('A set $S \\subset \\mathbb{R}^n$ is <b>convex</b> if for all $x, y \\in S$ and $\\lambda \\in [0, 1]$, the line segment $\\lambda x + (1-\\lambda)y \\in S$. The <b>intersection of any collection of convex sets is ALWAYS convex</b>, whereas the union of convex sets need NOT be convex!')}

<div style="margin:10px 0;">
<svg id="fp-conv" viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Convex vs Non-Convex Set (JAM EN 2024 Q09) -->
  <g transform="translate(15,8)">
    <rect x="0" y="0" width="320" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Convex (y ≥ x²) vs Non-Convex (y ≤ x²) Region</text>
    <line x1="36" y1="106" x2="292" y2="106" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="106" x2="36" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- Parabola y = x^2 -->
    <path d="M36,106 Q135,104 236,30" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <!-- Lines x+y=1 and x+y=2 -->
    <line x1="36" y1="74" x2="128" y2="106" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
    <line x1="36" y1="42" x2="220" y2="106" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
    <!-- Labels -->
    <text x="96" y="54" font-size="8.5" font-weight="700" fill="#166534">S₁: y ≥ x² (CONVEX)</text>
    <text x="168" y="96" font-size="8.5" font-weight="700" fill="#be123c">S₂: y ≤ x² (NON-CONVEX)</text>
    <text x="242" y="34" font-size="8.5" fill="#0284c7">y = x²</text>
    <text x="294" y="110" font-size="8.5" fill="#334155">x</text>
    <text x="26" y="32" font-size="8.5" fill="#334155">y</text>
  </g>
  <!-- Right: Function Curvature Hierarchy -->
  <g transform="translate(350,8)">
    <rect x="0" y="0" width="316" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Concavity &amp; Quasiconcavity Rules</text>
    <text x="16" y="40" font-size="8.9" fill="#0f172a">• <b>Concave:</b> f(λx+(1−λ)y) ≥ λf(x)+(1−λ)f(y); f″ ≤ 0.</text>
    <text x="16" y="58" font-size="8.9" fill="#0f172a">• <b>Convex:</b> f(λx+(1−λ)y) ≤ λf(x)+(1−λ)f(y); f″ ≥ 0.</text>
    <text x="16" y="76" font-size="8.9" fill="#0f172a">• <b>Quasiconcave:</b> Upper contour set {x : f(x) ≥ c} convex.</text>
    <text x="16" y="94" font-size="8.9" font-weight="700" fill="#166534">• Concave ⇒ Quasiconcave (converse FALSE: e.g. x³!)</text>
    <text x="16" y="112" font-size="8.8" fill="#0369a1">• Strictly increasing transform preserves quasiconcavity.</text>
  </g>
</svg>
</div>

<h3 data-sec="3. Sequences, Series & Complex Numbers">3. Sequences, Series &amp; Complex Numbers</h3>
${bento(
  span(6, F('Monotone Convergence Theorem', 'Bounded + Monotone sequence $\\implies$ Convergent', 'Every convergent sequence is bounded &amp; Cauchy')),
  span(6, F('Classic Euler &amp; Ratio Limits', '$\\lim_{n\\to\\infty}\\left(1+\\frac{a}{n}\\right)^{bn} = e^{ab} \\;;\\; \\lim_{n\\to\\infty} n^{1/n} = 1$', 'Sequence $(1+1/n)^{n/2}$ increases monotonically to $\\sqrt{e}$')),
  span(6, F('De Moivre Theorem', '$z = r(\\cos\\theta + i\\sin\\theta) \\implies z^n = r^n(\\cos n\\theta + i\\sin n\\theta)$', 'Modulus $r = \\sqrt{x^2+y^2}$; check quadrant of $\\theta$!')),
  span(6, F('Series Convergence Benchmarks', 'GP: $\\sum r^n$ conv. iff $|r| < 1$ &nbsp;|&nbsp; p-series: $\\sum 1/n^p$ iff $p > 1$', 'Sum of first $n$ integers: $\\frac{n(n+1)}{2}$'))
)}

<div style="margin:10px 0;">
<svg id="fp-argand" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Argand Diagram -->
  <g transform="translate(15,8)">
    <rect x="0" y="0" width="320" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Argand Plane &amp; Quadrant Angle Rule</text>
    <line x1="160" y1="24" x2="160" y2="96" stroke="#475569" stroke-width="1.1"/>
    <line x1="40" y1="62" x2="280" y2="62" stroke="#475569" stroke-width="1.1"/>
    <!-- Vector in Q2 -->
    <line x1="160" y1="62" x2="96" y2="34" stroke="#7c3aed" stroke-width="2"/>
    <circle cx="96" cy="34" r="3.2" fill="#7c3aed"/>
    <text x="86" y="31" text-anchor="end" font-size="8.2" font-weight="700" fill="#5b21b6">z = (−3+√3 i)/2</text>
    <text x="116" y="54" font-size="8" fill="#0369a1">θ = 5π/6</text>
    <text x="276" y="58" text-anchor="end" font-size="8" fill="#334155">Re</text>
    <text x="166" y="32" font-size="8" fill="#334155">Im</text>
  </g>
  <!-- Right: Quick Quadrant Table -->
  <g transform="translate(350,8)">
    <rect x="0" y="0" width="316" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Principal Argument arg(x + iy) by Quadrant</text>
    <text x="20" y="38" font-size="8.8" fill="#0f172a">• Q1 (x &gt; 0, y &gt; 0):  θ = arctan(|y/x|)</text>
    <text x="20" y="55" font-size="8.8" fill="#0f172a">• Q2 (x &lt; 0, y &gt; 0):  θ = π − arctan(|y/x|)</text>
    <text x="20" y="72" font-size="8.8" fill="#0f172a">• Q3 (x &lt; 0, y &lt; 0):  θ = −π + arctan(|y/x|)</text>
    <text x="20" y="89" font-size="8.8" fill="#0f172a">• Q4 (x &gt; 0, y &lt; 0):  θ = −arctan(|y/x|)</text>
  </g>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="fp-inflect" viewBox="0 0 680 92" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Classic JAM EN Trap Functions on ℝ (JAM EN 2021 Q21 &amp; 2022 Q13)</text>
  <text x="26" y="44" font-size="8.9" fill="#0f172a">• <b>f(x) = x e⁻ˣ:</b> f″(x) = (x−2)e⁻ˣ ⇒ Concave on (−∞, 2), Convex on (2, ∞) ⇒ NEITHER globally convex nor concave!</text>
  <text x="26" y="61" font-size="8.9" fill="#0f172a">• <b>g(x) = x|x|:</b> Concave on (−∞, 0), Convex on (0, ∞) ⇒ Globally differentiable (g′=2|x|), NOT twice diff at 0; quasiconcave!</text>
  <text x="26" y="77" font-size="8.9" fill="#0369a1">• <b>h(x) = (x+1)/(x+2) on [0, ∞):</b> h′(x) = 1/(x+2)² &gt; 0 ⇒ 1–1 (injective), Range = [1/2, 1) ⇒ NOT onto ℝ!</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Three-Set Inclusion–Exclusion (JAM EN 2024 Q45)',
  '32 students register for at least one of English (16), Hindi (8), Math (18). Pairwise overlaps: $|E\\cap H|=4$, $|H\\cap M|=5$, $|E\\cap M|=5$. Find the number taking all three, and those taking ONLY Math.',
  '$32 = 16 + 8 + 18 - (4 + 5 + 5) + |E\\cap H\\cap M| = 28 + |E\\cap H\\cap M| \\implies |E\\cap H\\cap M| = 4$.<br/>Only Math $= |M| - |H\\cap M| - |E\\cap M| + |E\\cap H\\cap M| = 18 - 5 - 5 + 4 =$ <b>12</b>.')}

${ex('2. De Moivre Power of Complex Number (JAM EN 2023 Q17)',
  'Given $2z = -3 + \\sqrt{3}i$, evaluate $2z^8$.',
  '$z = \\frac{-3 + \\sqrt{3}i}{2} = \\sqrt{3}\\left(-\\frac{\\sqrt{3}}{2} + \\frac{1}{2}i\\right) = \\sqrt{3}\\,e^{i 5\\pi/6}$ (Q2).<br/>$z^8 = (\\sqrt{3})^8 e^{i 40\\pi/6} = 81\\,e^{i(6\\pi + 2\\pi/3)} = 81\\left(-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i\\right)$.<br/>Therefore $2z^8 =$ <b>$81(-1 + \\sqrt{3}i)$</b>.')}

${ex('3. Functional Equation + Arithmetic Series (JAM EN 2022 Q44)',
  'Let $f(x) = ax + b$ with $a + b = 4$ and $f(x+y) = f(x) + f(y) - 2$. Find $\\sum_{n=1}^{50} f(n)$.',
  '$a(x+y) + b = (ax+b) + (ay+b) - 2 \\implies b = 2$. Since $a+b = 4$, $a = 2 \\implies f(x) = 2x + 2$.<br/>$\\sum_{n=1}^{50}(2n + 2) = 2\\cdot\\frac{50 \\times 51}{2} + 2(50) = 2550 + 100 =$ <b>2650</b>.')}

${ex('4. Convexity of Intersection Regions (JAM EN 2024 Q09)',
  'Let $S_1 = \\{(x,y)\\ge 0: 1\\le x+y\\le 2,\\; y \\ge x^2\\}$ and $S_2 = \\{(x,y)\\ge 0: 1\\le x+y\\le 2,\\; y \\le x^2\\}$. Which set is convex?',
  '$S_1$ is the intersection of half-spaces $x+y\\ge 1$, $x+y\\le 2$, $x\\ge 0$, $y\\ge 0$, and the epigraph $y \\ge x^2$ of the convex function $x^2$ — hence <b>$S_1$ is CONVEX</b>.<br/>$S_2$ uses $y \\le x^2$ (below a convex curve), so the chord between two boundary points lies outside $S_2$ — hence <b>$S_2$ is NOT convex</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'The <b>epigraph</b> $\\{y \\ge f(x)\\}$ of a convex function is a convex set; the <b>hypograph</b> $\\{y \\le f(x)\\}$ of a concave function is a convex set.',
  'Always check whether a function is onto the <b>stated codomain</b> (e.g., $\\mathbb{R}$) vs its range!',
  'Sequence $a_n = (1 + 1/n)^{n/2}$ is strictly increasing, bounded above, and converges to $\\sqrt{e}$.',
  'For complex numbers, always plot $(x, y)$ to get the exact quadrant angle $\\theta$ before applying De Moivre\'s theorem.',
  'Every monotonic function on $\\mathbb{R}$ is BOTH quasiconcave and quasiconvex.',
])}
{{CTA}}`
