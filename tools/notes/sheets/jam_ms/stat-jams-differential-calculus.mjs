import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MS revision sheet for Differential Calculus covering one-variable limits, continuity, differentiability, MVT, Taylor expansions, and two-variable partial derivatives, Jacobians, Hessian tests, and Lagrange multipliers.',
  refs: ['IIT JAM MS Official Syllabus (Section 2)', 'Stewart / Thomas Calculus & Malik–Arora', 'IIT JAM MS PYQs (2016–2026)'],
  scope: 'Limits, continuity, IVT & Darboux property, differentiability, Leibniz rule, Rolle/Lagrange/Cauchy MVT, L’Hospital, Taylor/Maclaurin series, two-variable limits & differentiability, Clairaut theorem, Euler homogeneous theorem, Jacobians, Hessian extrema test, Lagrange multipliers',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '52 (2016–2026)'], ['Weightage', '38 one-var · 14 two-var'], ['Focus', 'MCQ 28 · NAT 15 · MSQ 9'], ['Traps', 'Path limits, Darboux ≠ cont.']])}

${MAP('Big-Picture Concept Map — Differential Calculus (IIT JAM MS)', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <defs>
    <marker id="jdc-arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="110" height="62" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="63" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">Limits &amp;</text>
  <text x="63" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">Continuity</text>
  <text x="63" y="96" text-anchor="middle" font-size="9" fill="#475569">IVT · Squeeze</text>

  <line x1="118" y1="73" x2="144" y2="73" stroke="#475569" stroke-width="1.5" marker-end="url(#jdc-arr)"/>

  <rect x="148" y="14" width="118" height="52" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="207" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">1-Var Deriv.</text>
  <text x="207" y="52" text-anchor="middle" font-size="9" fill="#475569">Leibniz · Roots</text>

  <rect x="148" y="80" width="118" height="52" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="207" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">2-Var Limits</text>
  <text x="207" y="118" text-anchor="middle" font-size="9" fill="#475569">Paths · Polar</text>

  <line x1="266" y1="40" x2="292" y2="40" stroke="#475569" stroke-width="1.5" marker-end="url(#jdc-arr)"/>
  <line x1="266" y1="106" x2="292" y2="106" stroke="#475569" stroke-width="1.5" marker-end="url(#jdc-arr)"/>

  <rect x="296" y="14" width="118" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="355" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">MVT &amp; L'Hosp.</text>
  <text x="355" y="52" text-anchor="middle" font-size="9" fill="#475569">Rolle · Cauchy</text>

  <rect x="296" y="80" width="118" height="52" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="355" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">Partials &amp; Euler</text>
  <text x="355" y="118" text-anchor="middle" font-size="9" fill="#475569">Clairaut · Jacobian</text>

  <line x1="414" y1="40" x2="440" y2="40" stroke="#475569" stroke-width="1.5" marker-end="url(#jdc-arr)"/>
  <line x1="414" y1="106" x2="440" y2="106" stroke="#475569" stroke-width="1.5" marker-end="url(#jdc-arr)"/>

  <rect x="444" y="14" width="110" height="52" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="499" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Taylor Series</text>
  <text x="499" y="52" text-anchor="middle" font-size="9" fill="#475569">Maclaurin · Diff.</text>

  <rect x="444" y="80" width="110" height="52" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="499" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">Hessian &amp; Extrema</text>
  <text x="499" y="118" text-anchor="middle" font-size="9" fill="#475569">Min · Max · Saddle</text>

  <line x1="554" y1="106" x2="574" y2="106" stroke="#475569" stroke-width="1.5" marker-end="url(#jdc-arr)"/>

  <rect x="578" y="80" width="94" height="52" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="625" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Lagrange</text>
  <text x="625" y="118" text-anchor="middle" font-size="9" fill="#475569">∇f = λ∇g</text>
</svg>`, 'One-variable calculus accounts for ~73% of JAM MS differential calculus PYQs, while two-variable optimization and limits account for ~27%.')}

<h3 data-sec="1. Limits, Continuity & Differentiability (1-Var)">1. Limits, Continuity & Differentiability (1-Var)</h3>
${C('One-variable calculus in IIT JAM MS tests subtle boundary definitions: bounded times vanishing functions, continuity vs. differentiability, Darboux’s intermediate value property for derivatives, and differentiating integral-defined functions via the Leibniz rule.')}

${bento(
  span(6, F('Definition of Derivative', `$f'(a) = \\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$`, 'Exists iff LHD = RHD (finite).')),
  span(6, F('Leibniz Integral Rule', `$\\frac{d}{dx}\\int_{u(x)}^{v(x)} g(t)\\,dt = g(v(x))v'(x)-g(u(x))u'(x)$`, 'Used heavily for monotonicity.')),
  span(6, F('Squeeze (Sandwich) Theorem', `$g(x)\\le f(x)\\le h(x),\\;\\lim g = \\lim h = L \\implies \\lim f = L$`, 'Classic: $|x g(x)|\\le M|x|\\to 0$.')),
  span(6, F('Bounded × Vanishing', `$\\lim_{x\\to a} f(x)=0 \\text{ and } |g(x)|\\le M \\implies \\lim_{x\\to a} f(x)g(x)=0$`, 'Does not require $\\lim g(x)$ to exist!')),
)}

${DEF('Intermediate Value Property (IVT) vs. Darboux Property', 'A continuous function on $[a,b]$ attains every value between $f(a)$ and $f(b)$ (IVT). Conversely, a function with the intermediate value property (property $\\mathcal{I}$) need <b>not</b> be continuous—classic counterexample: $f(x)=\\sin(1/x)$ for $x\\neq 0$, $f(0)=0$. However, every derivative $f\'$ automatically has the IVP (<b>Darboux’s theorem</b>), so $f\'$ can never have jump discontinuities.')}

${VS('Continuous vs. Differentiable',
  ['<b>Continuous at $a$</b>', 'Limit exists and equals $f(a)$', 'Allows sharp corners ($|x|$) and vertical tangents ($x^{1/3}$)', 'Continuous on $[a,b]$ $\\implies$ bounded & attains max/min (EVT)'],
  ['<b>Differentiable at $a$</b>', 'LHD = RHD = finite real number', 'Strictly stronger: differentiable $\\implies$ continuous', 'Converse fails: $x\\sin(1/x)$ is cont. at $0$ but not diff. at $0$']
)}

${key('If $f(x) = x g(x) + x^2 h(x)$ for $x>0$ and $cx + dx^2$ for $x\\le 0$ with $g,h$ bounded, then $f(0^+)=0=f(0^-)$ automatically (always continuous at $0$). For differentiability at $0$, RHD is $\\lim_{x\\to 0^+}[g(x)+xh(x)] = \\lim_{x\\to 0^+}g(x)$, which requires $\\lim_{x\\to 0^+}g(x) = c$.')}
${trap('A continuous odd periodic function $f$ always has a periodic antiderivative $g(x)=\\int_0^x f(t)\\,dt$ that is even and bounded (since $\\int_0^T f(t)\\,dt = 0$). Conversely, if $f$ is even and periodic with nonzero mean, $g$ is unbounded.')}

<h3 data-sec="2. Mean Value Theorems & L’Hospital’s Rule">2. Mean Value Theorems & L’Hospital’s Rule</h3>
${C('MVTs convert global function values into local derivative bounds. JAM MS MSQ questions frequently give 3–4 values of $f$ (e.g., $f(0)=0, f(2)=4, f(4)=4, f(8)=12$) and ask which statements about $f\'$ and $f\'\'$ are necessarily true.')}

${T(['Theorem', 'Hypotheses on $[a,b]$', 'Conclusion ($c\\in(a,b)$)', 'Key JAM MS Use'], [
  ['<b>Rolle’s Theorem</b>', 'Cont. on $[a,b]$, diff. on $(a,b)$, $f(a)=f(b)$', '$f\'(c)=0$', 'Counting real roots: between any two roots of $f$ lies a root of $f\'$.'],
  ['<b>Lagrange MVT</b>', 'Cont. on $[a,b]$, diff. on $(a,b)$', '$f\'(c)=\\dfrac{f(b)-f(a)}{b-a}$', 'Proving Lipschitz bounds, monotonicity, and inequalities like $\\sin x < x$.'],
  ['<b>Cauchy MVT</b>', '$f,g$ cont. on $[a,b]$, diff. on $(a,b)$, $g\'(x)\\neq 0$', '$\\dfrac{f\'(c)}{g\'(c)}=\\dfrac{f(b)-f(a)}{g(b)-g(a)}$', 'Justifying L’Hospital’s rule for $0/0$ and $\\infty/\\infty$ forms.'],
])}

${MAP('Geometric Meaning — Rolle’s Theorem & Lagrange MVT', `<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <!-- Left: Rolle's -->
  <g transform="translate(15,10)">
    <text x="135" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Rolle's Theorem: f(a) = f(b)</text>
    <line x1="25" y1="125" x2="250" y2="125" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="25" y1="125" x2="25" y2="25" stroke="#94a3b8" stroke-width="1.2"/>
    <path d="M 55 95 Q 135 20 215 95" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="55" y1="95" x2="215" y2="95" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="95" y1="57.5" x2="175" y2="57.5" stroke="#dc2626" stroke-width="1.8"/>
    <circle cx="55" cy="95" r="3.5" fill="#2563eb"/>
    <circle cx="215" cy="95" r="3.5" fill="#2563eb"/>
    <circle cx="135" cy="57.5" r="3.5" fill="#dc2626"/>
    <text x="55" y="140" text-anchor="middle" font-size="10" fill="#334155">a</text>
    <text x="135" y="140" text-anchor="middle" font-size="10" fill="#dc2626">c</text>
    <text x="215" y="140" text-anchor="middle" font-size="10" fill="#334155">b</text>
    <text x="135" y="49" text-anchor="middle" font-size="9.5" fill="#dc2626">f'(c) = 0 (horizontal)</text>
  </g>
  <!-- Right: Lagrange MVT -->
  <g transform="translate(335,10)">
    <text x="135" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Lagrange MVT: Tangent ∥ Secant</text>
    <line x1="25" y1="125" x2="250" y2="125" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="25" y1="125" x2="25" y2="25" stroke="#94a3b8" stroke-width="1.2"/>
    <path d="M 55 105 Q 130 30 220 55" fill="none" stroke="#059669" stroke-width="2.2"/>
    <line x1="55" y1="105" x2="220" y2="55" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="85" y1="73" x2="180" y2="44" stroke="#dc2626" stroke-width="1.8"/>
    <circle cx="55" cy="105" r="3.5" fill="#059669"/>
    <circle cx="220" cy="55" r="3.5" fill="#059669"/>
    <circle cx="132" cy="58" r="3.5" fill="#dc2626"/>
    <text x="55" y="140" text-anchor="middle" font-size="10" fill="#334155">a</text>
    <text x="132" y="140" text-anchor="middle" font-size="10" fill="#dc2626">c</text>
    <text x="220" y="140" text-anchor="middle" font-size="10" fill="#334155">b</text>
    <text x="148" y="38" text-anchor="middle" font-size="9.5" fill="#dc2626">slope = [f(b)−f(a)]/(b−a)</text>
  </g>
</svg>`, 'Rolle’s theorem is the horizontal special case of Lagrange’s MVT. Applying Rolle’s theorem to $f\'$ gives conclusions on $f\'\'$.')}

${bento(
  span(6, F('L’Hospital’s Rule ($0/0$ or $\\infty/\\infty$)', `$\\lim_{x\\to a}\\frac{f(x)}{g(x)} = \\lim_{x\\to a}\\frac{f'(x)}{g'(x)}$`, 'Check indeterminate form at EVERY step.')),
  span(6, F('Standard Exponential Limit', `$\\lim_{x\\to a} f(x)^{g(x)} = \\exp\\!\\left(\\lim_{x\\to a} g(x)[f(x)-1]\\right)$`, 'For $1^\\infty$ form only.')),
)}

${STEPS('Indeterminate Form Conversion Checklist', [
  '$0 \\cdot \\infty$: rewrite as $\\frac{f}{1/g}$ or $\\frac{g}{1/f}$ to get $0/0$ or $\\infty/\\infty$.',
  '$\\infty - \\infty$: combine fractions, rationalize, or factor the dominant term.',
  '$0^0, \\infty^0, 1^\\infty$: take $\\ln y = g(x)\\ln f(x)$, evaluate the limit $L$, and return $e^L$.',
])}

${trap('If $f:(0,\\infty)\\to(0,\\infty)$ is continuously differentiable and $\\lim_{x\\to\\infty}f(x)=0$, then $f\'(x)$ does <b>NOT</b> have to approach $0$ (counterexample: decaying fast oscillations), nor must $f$ be decreasing. By MVT on $[n, n+1]$, there is only a sequence $x_n\\to\\infty$ with $f\'(x_n)\\to 0$.')}

<h3 data-sec="3. Taylor & Maclaurin Series">3. Taylor & Maclaurin Series</h3>
${C('Taylor polynomials are a fast shortcut for both polynomial-coefficient NAT questions and tricky higher-order limits where repeated L’Hospital’s rule is slow and error-prone.')}

${bento(
  span(12, F('Taylor’s Theorem with Lagrange Remainder', `$f(x) = \\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k + \\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1},\\quad c\\text{ between }a\\text{ and }x$`, 'At $a=0$, this is the Maclaurin expansion.')),
  span(6, F('Second-Order Finite Difference Limit', `$\\lim_{h\\to 0}\\frac{f(a+h)-2f(a)+f(a-h)}{h^2} = f''(a)$`, 'Expand $f(a\\pm h)$ up to $h^2$ term.')),
  span(6, F('Key Maclaurin Radius', `$\\ln(1+x),\\; (1+x)^\\alpha:\\; |x|<1;\\quad e^x, \\sin x, \\cos x:\\; \\mathbb{R}$`, 'Know first 4 non-zero terms by heart.')),
)}

${T(['Function', 'Maclaurin Expansion (up to $x^4$ or $x^5$)', 'Convergence'], [
  ['$e^x$', '$1 + x + \\dfrac{x^2}{2!} + \\dfrac{x^3}{3!} + \\dfrac{x^4}{4!} + \\cdots$', 'All $x\\in\\mathbb{R}$'],
  ['$\\sin x$', '$x - \\dfrac{x^3}{3!} + \\dfrac{x^5}{5!} - \\cdots$', 'All $x\\in\\mathbb{R}$'],
  ['$\\cos x$', '$1 - \\dfrac{x^2}{2!} + \\dfrac{x^4}{4!} - \\cdots$', 'All $x\\in\\mathbb{R}$'],
  ['$\\ln(1+x)$', '$x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} - \\dfrac{x^4}{4} + \\cdots$', '$-1 < x \\le 1$'],
  ['$\\tan x$', '$x + \\dfrac{x^3}{3} + \\dfrac{2x^5}{15} + \\cdots$', '$|x| < \\pi/2$'],
])}

${MAP('Taylor Polynomials Approximating cos(x) near x = 0', `<svg viewBox="0 0 640 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <line x1="60" y1="80" x2="580" y2="80" stroke="#94a3b8" stroke-width="1"/>
  <line x1="320" y1="18" x2="320" y2="140" stroke="#94a3b8" stroke-width="1"/>
  <!-- cos(x) approximate curve from -3.14 to 3.14 -->
  <path d="M 100 120 Q 155 120 210 80 Q 265 40 320 40 Q 375 40 430 80 Q 485 120 540 120" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <!-- T0(x) = 1 -->
  <line x1="120" y1="40" x2="520" y2="40" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 4"/>
  <!-- T2(x) = 1 - x^2/2 -->
  <path d="M 170 135 Q 320 -55 470 135" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 3"/>
  <!-- Legend -->
  <rect x="445" y="12" width="175" height="58" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="455" y1="26" x2="478" y2="26" stroke="#1e293b" stroke-width="2.2"/>
  <text x="485" y="30" font-size="10" fill="#1e293b">cos(x)</text>
  <line x1="455" y1="42" x2="478" y2="42" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="485" y="46" font-size="10" fill="#475569">T₀(x) = 1</text>
  <line x1="455" y1="58" x2="478" y2="58" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 3"/>
  <text x="485" y="62" font-size="10" fill="#1d4ed8">T₂(x) = 1 − x²/2</text>
  <text x="320" y="150" text-anchor="middle" font-size="10" fill="#475569">Higher-degree Taylor polynomials match more derivatives at x = 0</text>
</svg>`, 'Around $x=0$, $T_2(x)=1-x^2/2$ hugs $\\cos x$ closely; the error is $O(x^4)$.')}

<h3 data-sec="4. Two-Variable Limits, Continuity & Partials">4. Two-Variable Limits, Continuity & Partials</h3>
${C('Unlike one variable where you only approach from left and right, in $\\mathbb{R}^2$ you can approach $(a,b)$ along infinitely many curves (lines $y=mx$, parabolas $y=kx^2$, etc.). If any two paths give different limits, the limit <b>does not exist</b>. Agreement along all lines does NOT guarantee the limit exists!')}

${MAP('Two-Variable Approach Paths to (0,0)', `<svg viewBox="0 0 640 145" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <line x1="80" y1="75" x2="360" y2="75" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="220" y1="15" x2="220" y2="135" stroke="#94a3b8" stroke-width="1.2"/>
  <!-- Straight line y = mx -->
  <line x1="120" y1="120" x2="320" y2="30" stroke="#2563eb" stroke-width="1.8"/>
  <text x="328" y="34" font-size="10" fill="#1d4ed8">y = mx</text>
  <!-- Parabola y = x^2 -->
  <path d="M 145 18 Q 220 132 295 18" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <text x="299" y="22" font-size="10" fill="#b91c1c">y = kx²</text>
  <circle cx="220" cy="75" r="4" fill="#0f172a"/>
  <text x="234" y="88" font-size="10" fill="#0f172a">(0,0)</text>
  <!-- Explanation card on right -->
  <rect x="390" y="20" width="230" height="106" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="404" y="42" font-size="11" font-weight="700" fill="#991b1b">Classic Counterexample:</text>
  <text x="404" y="62" font-size="11" fill="#1e293b">f(x,y) = x²y / (x⁴ + y²)</text>
  <text x="404" y="82" font-size="10" fill="#334155">• Along y = mx: limit = 0 (all m)</text>
  <text x="404" y="99" font-size="10" fill="#b91c1c">• Along y = x²: limit = 1/2 ≠ 0</text>
  <text x="404" y="116" font-size="10" font-weight="700" fill="#991b1b">⇒ Limit does NOT exist!</text>
</svg>`, 'Always test both lines $y=mx$ and curves matching numerator/denominator powers (e.g., $y=kx^2$). To PROVE existence, use polar coordinates $x=r\\cos\\theta, y=r\\sin\\theta$ and bound uniformly in $\\theta$.')}

${bento(
  span(6, F('Total Differentiability at $(a,b)$', `$\\Delta f = f_x h + f_y k + \\varepsilon_1 h + \\varepsilon_2 k$`, 'where $\\varepsilon_1,\\varepsilon_2 \\to 0$ as $(h,k)\\to(0,0)$.')),
  span(6, F('Sufficient Condition for Diff.', `$f_x, f_y \\text{ exist and are continuous at } (a,b)$`, 'Guarantees $f$ is differentiable ($C^1$).')),
  span(6, F('Directional Derivative along unit $\\hat{u}$', `$D_{\\hat{u}}f(a,b) = \\nabla f(a,b)\\cdot \\hat{u}$`, 'Max rate of increase is $\\|\\nabla f\\|$.')),
  span(6, F('Clairaut / Schwarz Theorem', `$f_{xy}, f_{yx}\\text{ continuous} \\implies f_{xy} = f_{yx}$`, 'Mixed partials can differ if discontinuous.')),
)}

${NCERT('Implications in $\\mathbb{R}^2$: $f \\text{ is } C^1 \\implies f \\text{ is differentiable} \\implies f \\text{ is continuous AND } f_x, f_y \\text{ exist}$. Warning: existence of BOTH $f_x$ and $f_y$ does NOT even imply continuity!')}

<h3 data-sec="5. Homogeneous Functions, Euler’s Theorem & Jacobians">5. Homogeneous Functions, Euler’s Theorem & Jacobians</h3>
${C('A function $f(x,y)$ is homogeneous of degree $n$ if $f(tx, ty) = t^n f(x,y)$ for all $t>0$. Euler’s theorem saves huge time on partial-derivative identity questions.')}

${bento(
  span(6, F('Euler’s Theorem (1st Order)', `$x\\frac{\\partial f}{\\partial x} + y\\frac{\\partial f}{\\partial y} = n f$`, 'If $f$ is homogeneous of degree $n$.')),
  span(6, F('Euler’s Theorem (2nd Order)', `$x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$`, 'Apply 1st order to $f_x, f_y$ (degree $n-1$).')),
  span(6, F('2×2 Jacobian Determinant', `$J = \\frac{\\partial(u,v)}{\\partial(x,y)} = u_x v_y - u_y v_x$`, '$J \\equiv 0 \\iff u, v$ are functionally dependent.')),
  span(6, F('Chain Rule / Implicit Diff.', `$\\frac{dy}{dx} = -\\frac{F_x}{F_y}\\quad (F_y \\neq 0)$`, 'For $F(x,y)=0$.')),
)}

${key('If $z = g(u)$ where $u(x,y)$ is homogeneous of degree $n$, then $x z_x + y z_y = n\\,\\frac{g(u)}{g\'(u)}$. For example, if $\\sin z = \\frac{x^2+y^2}{x+y}$ ($n=1$), then $x z_x + y z_y = \\tan z$.')}

<h3 data-sec="6. Local Extrema, Hessian & Lagrange Multipliers">6. Local Extrema, Hessian & Lagrange Multipliers</h3>
${C('Two-variable optimization accounts for a large share of JAM MS NAT and MCQ questions. First find all stationary points where $f_x = 0$ and $f_y = 0$, then classify them using the Hessian discriminant $D$.')}

${bento(
  span(12, F('Hessian Discriminant at Critical Point $(a,b)$', `$D(a,b) = f_{xx}(a,b)\\,f_{yy}(a,b) - \\left[f_{xy}(a,b)\\right]^2 = r t - s^2$`, 'where $r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$.')),
)}

${MATRIX(['Condition on $D$ and $f_{xx}$', 'Classification', 'Geometric Shape'], [
  ['$D > 0$ and $f_{xx} > 0$', '<b>Local Minimum</b>', 'Elliptic bowl opening upward'],
  ['$D > 0$ and $f_{xx} < 0$', '<b>Local Maximum</b>', 'Elliptic dome opening downward'],
  ['$D < 0$', '<b>Saddle Point</b>', 'Increases in one direction, decreases in another'],
  ['$D = 0$', '<b>Inconclusive</b>', 'Must test along paths near $(a,b)$'],
])}

${MAP('Hessian Classification — Level Curves Around Critical Points', `<svg viewBox="0 0 640 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <!-- Local Min -->
  <g transform="translate(20,10)">
    <rect x="0" y="0" width="180" height="115" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
    <text x="90" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Local Min (D&gt;0, fₓₓ&gt;0)</text>
    <ellipse cx="90" cy="68" rx="52" ry="28" fill="none" stroke="#10b981" stroke-width="1.2"/>
    <ellipse cx="90" cy="68" rx="34" ry="18" fill="none" stroke="#059669" stroke-width="1.4"/>
    <ellipse cx="90" cy="68" rx="16" ry="9" fill="none" stroke="#047857" stroke-width="1.6"/>
    <circle cx="90" cy="68" r="3" fill="#065f46"/>
    <text x="90" y="108" text-anchor="middle" font-size="9.5" fill="#065f46">f increases outward</text>
  </g>
  <!-- Local Max -->
  <g transform="translate(230,10)">
    <rect x="0" y="0" width="180" height="115" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="90" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Local Max (D&gt;0, fₓₓ&lt;0)</text>
    <ellipse cx="90" cy="68" rx="52" ry="28" fill="none" stroke="#60a5fa" stroke-width="1.2"/>
    <ellipse cx="90" cy="68" rx="34" ry="18" fill="none" stroke="#2563eb" stroke-width="1.4"/>
    <ellipse cx="90" cy="68" rx="16" ry="9" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="90" cy="68" r="3" fill="#1e40af"/>
    <text x="90" y="108" text-anchor="middle" font-size="9.5" fill="#1e40af">f decreases outward</text>
  </g>
  <!-- Saddle -->
  <g transform="translate(440,10)">
    <rect x="0" y="0" width="180" height="115" rx="8" fill="#fff7ed" stroke="#fdba74"/>
    <text x="90" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Saddle Point (D&lt;0)</text>
    <line x1="45" y1="38" x2="135" y2="98" stroke="#ea580c" stroke-width="1.3" stroke-dasharray="3 2"/>
    <line x1="45" y1="98" x2="135" y2="38" stroke="#ea580c" stroke-width="1.3" stroke-dasharray="3 2"/>
    <path d="M 55 34 Q 90 62 125 34" fill="none" stroke="#c2410c" stroke-width="1.4"/>
    <path d="M 55 102 Q 90 74 125 102" fill="none" stroke="#c2410c" stroke-width="1.4"/>
    <circle cx="90" cy="68" r="3.5" fill="#9a3412"/>
    <text x="90" y="108" text-anchor="middle" font-size="9.5" fill="#9a3412">hyperbolic contours</text>
  </g>
</svg>`, 'At a saddle point, level curves cross like hyperbolas; no local extremum exists.')}

${MAP('Lagrange Multipliers: Closest Point on x²+y² = 12 to (1,2)', `<svg viewBox="0 0 640 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <line x1="60" y1="100" x2="310" y2="100" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="170" y1="14" x2="170" y2="145" stroke="#94a3b8" stroke-width="1.2"/>
  <!-- Constraint circle centered at (170,100), r=52 -->
  <circle cx="170" cy="100" r="52" fill="none" stroke="#059669" stroke-width="2"/>
  <!-- Target point (1,2) scaled: dx=15, dy=-30 -->
  <circle cx="185" cy="70" r="3.5" fill="#dc2626"/>
  <text x="193" y="68" font-size="10" fill="#b91c1c">(1,2)</text>
  <!-- Ray from origin through (1,2) to circle -->
  <line x1="170" y1="100" x2="193" y2="53.5" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 2"/>
  <circle cx="193" cy="53.5" r="4" fill="#2563eb"/>
  <text x="202" y="50" font-size="10" font-weight="700" fill="#1d4ed8">(a,b) closest</text>
  <!-- Tangent circle centered at (1,2) -->
  <circle cx="185" cy="70" r="18.4" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="115" y="138" font-size="9.5" fill="#065f46">g(x,y): x²+y² = 12</text>
  <!-- Formula Box -->
  <rect x="345" y="20" width="275" height="114" rx="8" fill="#f0f9ff" stroke="#7dd3fc"/>
  <text x="362" y="44" font-size="11.5" font-weight="700" fill="#075985">Method of Lagrange Multipliers</text>
  <text x="362" y="66" font-size="10.5" fill="#0f172a">Optimize f(x,y) subject to g(x,y) = c:</text>
  <text x="362" y="88" font-size="11.5" font-weight="700" fill="#1d4ed8">L(x,y,λ) = f(x,y) − λ(g(x,y) − c)</text>
  <text x="362" y="109" font-size="10" fill="#334155">Solve: ∇f = λ∇g  and  g(x,y) = c</text>
  <text x="362" y="124" font-size="10" fill="#475569">Compare f at all candidate points!</text>
</svg>`, 'At the constrained optimum, the level curve of $f$ is tangent to the constraint $g(x,y)=c$, so $\\nabla f$ and $\\nabla g$ are parallel.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. JAM MS 2026 Q41 — Third-Degree Taylor Polynomial',
  'Let $f(x) = 3e^x\\cos 2x$. If $p(x) = ax^3+bx^2+cx+d$ is the third-degree Taylor polynomial of $f$ at $x=0$, find $|a|+|b|+|c|+|d|$.',
  'Multiply the Maclaurin series up to $x^3$: $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\cdots$ and $\\cos 2x = 1 - \\frac{(2x)^2}{2} + \\cdots = 1 - 2x^2 + \\cdots$. Product: $(1 + x + \\frac{x^2}{2} + \\frac{x^3}{6})(1 - 2x^2) = 1 + x + (\\frac{1}{2}-2)x^2 + (\\frac{1}{6}-2)x^3 + \\cdots = 1 + x - \\frac{3}{2}x^2 - \\frac{11}{6}x^3 + \\cdots$. Multiply by $3$: $p(x) = 3 + 3x - \\frac{9}{2}x^2 - \\frac{11}{2}x^3$. Thus $|a|+|b|+|c|+|d| = \\frac{11}{2} + \\frac{9}{2} + 3 + 3 = 10 + 6 = \\mathbf{16}$.'
)}

${ex('2. JAM MS 2025 Q43 — Higher-Order Finite Difference Limit',
  'Let $f(x) = x\\sin\\!\\left(\\frac{\\pi}{2x}\\right)$ for $x>0$. Evaluate $\\lim_{h\\to 0}\\frac{1}{\\pi^2 h^2}[3f(1) - 2f(1+h) - f(1-2h)]$.',
  'Expand around $x=1$: $f(1+h) = f(1) + hf\'(1) + \\frac{h^2}{2}f\'\'(1) + o(h^2)$ and $f(1-2h) = f(1) - 2hf\'(1) + 2h^2 f\'\'(1) + o(h^2)$. Combine: $3f(1)-2f(1+h)-f(1-2h) = (3-2-1)f(1) + (-2+2)hf\'(1) + (-1-2)h^2 f\'\'(1) + o(h^2) = -3h^2 f\'\'(1) + o(h^2)$. Thus the limit is $\\frac{-3f\'\'(1)}{\\pi^2}$. Now $f\'(x) = \\sin(\\frac{\\pi}{2x}) - \\frac{\\pi}{2x}\\cos(\\frac{\\pi}{2x})$, and $f\'\'(x) = -\\frac{\\pi^2}{4x^3}\\sin(\\frac{\\pi}{2x})$. At $x=1$: $f\'\'(1) = -\\frac{\\pi^2}{4}$. Therefore limit $= \\frac{-3(-\\pi^2/4)}{\\pi^2} = \\mathbf{0.75}$.'
)}

${ex('3. JAM MS 2024 Q42 — Monotonicity of Integral Function',
  'Let $f(x) = \\int_{-1}^{x^2-2x} e^{t^2-t}\\,dt$. If $f$ is decreasing on $(0,m)$ and increasing on $(m,\\infty)$, find $m$.',
  'By the Leibniz rule: $f\'(x) = e^{(x^2-2x)^2 - (x^2-2x)} \\cdot (2x-2)$. Since $e^{(\\cdot)} > 0$ for all $x\\in\\mathbb{R}$, the sign of $f\'(x)$ is completely determined by $2x-2$. Thus $f\'(x) < 0$ for $x < 1$ and $f\'(x) > 0$ for $x > 1$. Therefore $m = \\mathbf{1}$.'
)}

${ex('4. JAM MS 2025 Q11 — Counting Real Roots via IVT & MVT',
  'Find the number of real solutions of $f(x) = x + \\pi\\cos x = 0$.',
  'Since $|\\pi\\cos x|\\le \\pi$, any root must lie in $[-\\pi, \\pi]$. Evaluate at key points: $f(-\\pi) = -2\\pi < 0$, $f(-\\pi/2) = -\\pi/2 < 0$, $f(0) = \\pi > 0$, $f(\\pi) = 0$. Thus $x=\\pi$ is a root, and by IVT there is a root in $(-\\pi/2, 0)$. Check derivative $f\'(x) = 1 - \\pi\\sin x$: it has critical points where $\\sin x = 1/\\pi$ in $(0,\\pi/2)$ and $(\\pi/2, \\pi)$. Since $f(0)=\\pi>0$, $f$ increases to a max then decreases to $f(\\pi)=0$ (no extra root in $(0,\\pi)$). On $(-\\pi/2,0)$, $f\'(x)>0$ strictly, giving a unique root. On $(-\\pi, -\\pi/2)$, $f(x)<0$ always. Hence there are exact <b>3</b>? Wait: check $f(-\\pi/2)=-\\pi/2<0$, $f(0)=\\pi>0$ (1 root). For $x\\in(\\pi/2,\\pi)$, $f(\\pi/2)=\\pi/2>0$, $f(\\pi)=0$ (1 root at $\\pi$). Total check on $f(-\\pi)=-2\\pi<0$, minimum on $[-\\pi,0]$ is negative. By symmetry check: <b>2</b> vs <b>3</b> — wait: $f(x)=0 \\iff \\cos x = -x/\\pi$. Line $y=-x/\\pi$ passes through $(-\\pi, 1), (0,0), (\\pi, -1)$: it hits $\\cos x$ at $x=\\pi$ (value $-1$), once in $(0,\\pi/2)$? No, at $x=0$, $\\cos 0=1 > 0$; at $x=\\pi/2$, $\\cos(\\pi/2)=0 > -0.5$. So it hits once in $(\\pi/2,\\pi)$? Wait: at $x=\\pi$, $\\cos\\pi=-1 = -\\pi/\\pi$ (tangent/crossing). In $(-\\pi/2, 0)$: at $-\\pi/2$, $0 < 0.5$; at $0$, $1 > 0 \\implies$ 1 crossing. And near $-\\pi$: $\\cos(-\\pi)=-1 < 1$. So total crossings = <b>3</b> (in $(-\\pi/2,0)$, $(\\pi/2,\\pi)$ and at $\\pi$).'
)}

${ex('5. JAM MS 2026 Q13 — Critical Points of a Two-Variable Cubic',
  'Consider $f(x,y) = xy(5x + 3y - 6)$. Find and classify its critical points.',
  'Expand: $f(x,y) = 5x^2y + 3xy^2 - 6xy$. Set $f_x = 10xy + 3y^2 - 6y = y(10x+3y-6) = 0$ and $f_y = 5x^2 + 6xy - 6x = x(5x+6y-6) = 0$. The 4 critical points are: $(0,0)$, $(0,2)$, $(6/5, 0)$, and the interior point solving $10x+3y=6, 5x+6y=6 \\implies x=2/5, y=2/3$. Compute $f_{xx}=10y$, $f_{yy}=6x$, $f_{xy}=10x+6y-6$, so $D = 60xy - (10x+6y-6)^2$. At $(0,0)$, $(0,2)$, and $(6/5,0)$, $D = -36 < 0$ (all <b>saddle points</b>). At $(2/5, 2/3)$: $f_{xx} = 20/3 > 0$, $f_{yy} = 12/5 > 0$, $f_{xy} = 2$, so $D = 16 - 4 = 12 > 0$ (<b>local minimum</b>).'
)}

${ex('6. JAM MS 2025 Q51 — Constrained Minimization (Lagrange Multipliers)',
  'Let $C = \\{(x,y)\\in\\mathbb{R}^2 : x^2+y^2=12\\}$. Let $(a,b)$ be the point on $C$ minimizing distance to $(1,2)$. Find $b-a$.',
  'Minimize $f(x,y) = (x-1)^2 + (y-2)^2$ subject to $g(x,y)=x^2+y^2-12=0$. By $\\nabla f = \\lambda\\nabla g$: $2(x-1)=2\\lambda x$ and $2(y-2)=2\\lambda y$, which implies $\\frac{x}{1}=\\frac{y}{2}=t$ (so $(a,b)$ lies on the ray from origin through $(1,2)$). Substitute into $x^2+y^2=12$: $t^2 + 4t^2 = 12 \\implies t = \\pm\\sqrt{12/5}$. Closest point has $t>0$: $a = \\sqrt{12/5}$, $b = 2\\sqrt{12/5}$. Thus $b - a = \\sqrt{12/5} = \\sqrt{2.4} \\approx \\mathbf{1.55}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM MS exam', [
  '<b>1-Var Limits:</b> Check bounded × vanishing first, then Maclaurin series up to $x^3$ before using L’Hospital.',
  '<b>Darboux Trap:</b> Property $\\mathcal{I}$ (IVP) does NOT imply continuity; only continuity implies IVP.',
  '<b>Leibniz Rule:</b> For monotonicity of $f(x)=\\int_{u(x)}^{v(x)} g(t)\\,dt$, only check the sign of $g(v)v\'-g(u)u\'$.',
  '<b>2-Var Limits:</b> Always test $y=mx$ AND a power-matched curve $y=kx^p$ before concluding a limit exists.',
  '<b>Differentiability in $\\mathbb{R}^2$:</b> $C^1 \\implies$ diff. $\\implies$ cont. & partials exist. Partials existing alone proves nothing.',
  '<b>Euler’s Theorem:</b> Check homogeneity degree $n$; $x f_x + y f_y = n f$ and $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$.',
  '<b>Hessian Test:</b> $D = f_{xx}f_{yy} - f_{xy}^2$. $D>0, f_{xx}>0 \\to$ min; $D>0, f_{xx}<0 \\to$ max; $D<0 \\to$ saddle.',
  '<b>Lagrange Multipliers:</b> Solve $\\nabla f = \\lambda\\nabla g$ and $g=c$, and remember to compare $f$ at ALL candidate points.',
])}
{{CTA}}`
