import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MS revision sheet for Integral Calculus: definite integrals, FTC, Leibniz rule, improper integrals, Gamma & Beta functions, double & triple integrals, Jacobians, and geometric applications.',
  refs: ['Thomas’ Calculus (Ch. 5, 6, 8, 15)', 'Apostol Vol. I & II', 'IIT JAM MS Official PYQs (2016–2026)'],
  scope: 'Riemann sums, definite integrals, FTC, Leibniz rule, improper integrals, Beta & Gamma functions, double/triple integrals, change of order, polar/cylindrical/spherical Jacobians, area, arc length, volume of revolution',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '27 (2016–2026)'], ['Weightage', '17 NAT · 9 MCQ · 1 MSQ'], ['Focus', 'Multiple integrals (20/27)'], ['Traps', 'Moving limits, order flip, Jacobians']])}

${MAP('Big-Picture Concept Map — JAM MS Integral Calculus', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map for Integral Calculus">
  <defs>
    <marker id="ic-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="52" width="128" height="46" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="74" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Definite Integrals</text>
  <text x="74" y="87" text-anchor="middle" font-size="9.5" fill="#0369a1">Riemann · FTC · Leibniz</text>

  <line x1="138" y1="62" x2="178" y2="34" stroke="#475569" stroke-width="1.4" marker-end="url(#ic-arr)"/>
  <line x1="138" y1="88" x2="178" y2="114" stroke="#475569" stroke-width="1.4" marker-end="url(#ic-arr)"/>

  <rect x="180" y="10" width="142" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="251" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Improper Integrals</text>
  <text x="251" y="45" text-anchor="middle" font-size="9.5" fill="#92400e">p-test · Comparison · Abel</text>

  <rect x="180" y="92" width="142" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="251" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Multiple Integrals</text>
  <text x="251" y="127" text-anchor="middle" font-size="9.5" fill="#166534">Fubini · Order Flip · 2D/3D</text>

  <line x1="322" y1="33" x2="364" y2="33" stroke="#475569" stroke-width="1.4" marker-end="url(#ic-arr)"/>
  <line x1="322" y1="115" x2="364" y2="115" stroke="#475569" stroke-width="1.4" marker-end="url(#ic-arr)"/>

  <rect x="366" y="10" width="136" height="46" rx="8" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.5"/>
  <text x="434" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">Gamma &amp; Beta</text>
  <text x="434" y="45" text-anchor="middle" font-size="9.5" fill="#6b21a8">Γ(n) · B(m,n) · Reflection</text>

  <rect x="366" y="92" width="136" height="46" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="434" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Jacobians</text>
  <text x="434" y="127" text-anchor="middle" font-size="9.5" fill="#9f1239">Polar · Cylindrical · Sph.</text>

  <line x1="502" y1="33" x2="540" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#ic-arr)"/>
  <line x1="502" y1="115" x2="540" y2="88" stroke="#475569" stroke-width="1.4" marker-end="url(#ic-arr)"/>

  <rect x="542" y="50" width="128" height="50" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
  <text x="606" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Applications</text>
  <text x="606" y="86" text-anchor="middle" font-size="9.5" fill="#334155">Area · Arc Length · Vol.</text>
</svg>`, 'In IIT JAM MS, multiple integrals and their geometric applications account for 74% (20/27) of all Integral Calculus PYQs.')}

<h3 data-sec="Definite Integrals &amp; Riemann Sums">1. Definite Integrals &amp; Riemann Sums</h3>
${C('A definite integral is the limit of a Riemann sum over a partition whose mesh goes to zero. JAM MS frequently asks you to convert a limit of a sum into an integral on $[0,1]$ or $[a,b]$ by factoring out $\\frac{1}{n}$ and writing $\\frac{k}{n} = x$.')}
${bento(
  span(6, F('Riemann Sum Limit', '$\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{k=1}^{n} f\\!\\left(\\frac{k}{n}\\right) = \\int_{0}^{1} f(x)\\,dx$', 'Replace $k/n \\to x$, $1/n \\to dx$')),
  span(6, F('Shifted Interval', '$\\lim_{n\\to\\infty} \\frac{b-a}{n}\\sum_{k=1}^{n} f\\!\\left(a + k\\frac{b-a}{n}\\right) = \\int_{a}^{b} f(x)\\,dx$', 'Handles sums like $(2 + k/n)^2$ on $[2,3]$')),
  span(6, F('King’s Property', '$\\int_{a}^{b} f(x)\\,dx = \\int_{a}^{b} f(a+b-x)\\,dx$', 'Powerful for symmetric trig/log integrals')),
  span(6, F('Even / Odd Symmetry', '$\\int_{-a}^{a} f(x)\\,dx = 2\\int_{0}^{a} f(x)\\,dx\\text{ (even)},\\quad 0\\text{ (odd)}$', 'Always check parity first'))
)}
${key('If a prefactor is $\\frac{c}{n+d}$ instead of $\\frac{c}{n}$, write $\\frac{c}{n+d} = \\frac{n}{n+d}\\cdot\\frac{c}{n}$ and note $\\lim_{n\\to\\infty}\\frac{n}{n+d} = 1$. Similarly, dropping finitely many terms (e.g., $k=0$ or $k=n$) does not change the limit.')}
${trap('For $\\sum_{k=1}^{pn} f(k/n)\\cdot(1/n)$, the upper limit is $p$, NOT $1$. The ratio $\\frac{\\text{upper index}}{n}$ always sets the upper bound of integration.')}

<h3 data-sec="FTC &amp; Leibniz Rule">2. Fundamental Theorem of Calculus &amp; Leibniz Rule</h3>
${C('FTC links differentiation and integration, while the Leibniz integral rule differentiates an integral whose limits and/or integrand depend on the parameter $x$.')}
${bento(
  span(6, F('FTC Part I', '$\\frac{d}{dx}\\int_{a}^{x} f(t)\\,dt = f(x)$', 'Requires $f$ continuous at $x$')),
  span(6, F('FTC Part II', '$\\int_{a}^{b} F\'(x)\\,dx = F(b) - F(a)$', 'Any antiderivative $F$ works')),
  span(12, F('Leibniz Rule (General)', '$\\frac{d}{dx}\\int_{u(x)}^{v(x)} f(x,t)\\,dt = f(x,v(x))\\,v\'(x) - f(x,u(x))\\,u\'(x) + \\int_{u(x)}^{v(x)} \\frac{\\partial f}{\\partial x}(x,t)\\,dt$', 'Pull factors depending only on $x$ outside first whenever possible!'))
)}

<div class="svg-wrap" style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leibniz rule moving limits diagram">
  <line x1="50" y1="125" x2="310" y2="125" stroke="#334155" stroke-width="1.5"/>
  <line x1="50" y1="125" x2="50" y2="20" stroke="#334155" stroke-width="1.5"/>
  <path d="M 70 95 Q 140 30, 210 65 T 295 45" fill="none" stroke="#0284c7" stroke-width="2.2"/>
  <rect x="110" y="57" width="120" height="68" fill="#bae6fd" opacity="0.45"/>
  <rect x="230" y="59" width="22" height="66" fill="#fde68a" stroke="#d97706" stroke-width="1"/>
  <rect x="96" y="69" width="14" height="56" fill="#fecdd3" stroke="#e11d48" stroke-width="1"/>
  <text x="170" y="96" text-anchor="middle" font-size="10" font-weight="600" fill="#0c4a6e">Area F(x)</text>
  <text x="103" y="140" text-anchor="middle" font-size="9.5" fill="#9f1239">u(x)</text>
  <text x="241" y="140" text-anchor="middle" font-size="9.5" fill="#92400e">v(x)</text>
  <text x="180" y="152" text-anchor="middle" font-size="9.5" fill="#475569">t-axis (moving boundaries)</text>
  <text x="295" y="37" text-anchor="end" font-size="10" font-weight="600" fill="#0284c7">f(x, t)</text>

  <rect x="355" y="24" width="305" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="372" y="47" font-size="11" font-weight="700" fill="#0f172a">3 Contributions to F&#8242;(x)</text>
  <rect x="372" y="59" width="12" height="12" fill="#fde68a" stroke="#d97706"/>
  <text x="392" y="69" font-size="10" fill="#334155">Right edge gain: +f(x, v(x)) · v&#8242;(x)</text>
  <rect x="372" y="80" width="12" height="12" fill="#fecdd3" stroke="#e11d48"/>
  <text x="392" y="90" font-size="10" fill="#334155">Left edge loss: −f(x, u(x)) · u&#8242;(x)</text>
  <rect x="372" y="101" width="12" height="12" fill="#bae6fd" stroke="#0284c7"/>
  <text x="392" y="111" font-size="10" fill="#334155">Interior shift: ∫ (∂f/∂x)(x, t) dt</text>
</svg>
</div>

${trap('In JAM MS 2022 Q14, $F(x) = \\int_{x^2}^{x+2} e^x [t]\\,dt$ contains the floor function $[t]$, which is discontinuous at integers. Pull $e^x$ out as $e^x \\int_{x^2}^{x+2} [t]\\,dt$, split the integral at integer points (e.g., $t = 1, 2, 3$), and differentiate piecewise near $x = 1$ — do NOT blindly apply Leibniz across jumps!')}

<h3 data-sec="Improper Integrals &amp; Convergence Tests">3. Improper Integrals &amp; Convergence Tests</h3>
${C('An improper integral either has an infinite limit (Type I) or an unbounded integrand at an endpoint/interior point (Type II). Always split integrals that have multiple singularities or span $(-\\infty, \\infty)$.')}
${T(['Integral Form', 'Converges iff', 'Diverges iff', 'Example'], [
  ['$\\int_{a}^{\\infty} \\frac{dx}{x^p}\\ (a>0)$', '$p > 1$', '$p \\le 1$', '$\\int_1^\\infty x^{-2}dx = 1$'],
  ['$\\int_{0}^{a} \\frac{dx}{x^p}\\ (a>0)$', '$p < 1$', '$p \\ge 1$', '$\\int_0^1 x^{-1/2}dx = 2$'],
  ['$\\int_{0}^{\\infty} \\frac{dx}{x^p}$', 'NEVER', 'All $p \\in \\mathbb{R}$', 'Split at $x=1$!'],
  ['$\\int_{a}^{\\infty} \\frac{dx}{x(\\ln x)^p}\\ (a>1)$', '$p > 1$', '$p \\le 1$', 'Log-scale benchmark'],
  ['$\\int_{0}^{a} \\frac{dx}{x|\\ln x|^p}\\ (0<a<1)$', '$p > 1$', '$p \\le 1$', 'Sub $t = -\\ln x$'],
])}

<div class="svg-wrap" style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="p-test convergence regions">
  <line x1="60" y1="60" x2="620" y2="60" stroke="#334155" stroke-width="1.8"/>
  <rect x="60" y="28" width="280" height="22" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="200" y="43" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">∫₀¹ x⁻ᵖ dx CONVERGES (p &lt; 1)</text>
  <rect x="340" y="28" width="280" height="22" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="480" y="43" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">∫₀¹ x⁻ᵖ dx DIVERGES (p ≥ 1)</text>

  <rect x="60" y="70" width="280" height="22" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="200" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">∫₁^∞ x⁻ᵖ dx DIVERGES (p ≤ 1)</text>
  <rect x="340" y="70" width="280" height="22" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="480" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">∫₁^∞ x⁻ᵖ dx CONVERGES (p &gt; 1)</text>

  <circle cx="340" cy="60" r="5" fill="#0f172a"/>
  <text x="340" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">p = 1 (both diverge)</text>
  <text x="60" y="109" text-anchor="start" font-size="9.5" fill="#475569">p → −∞</text>
  <text x="620" y="109" text-anchor="end" font-size="9.5" fill="#475569">p → +∞</text>
</svg>
</div>

${bento(
  span(6, DEF('Limit Comparison Test', 'For $f, g > 0$ on $[a,\\infty)$, if $\\lim_{x\\to\\infty} \\frac{f(x)}{g(x)} = L \\in (0, \\infty)$, then $\\int_a^\\infty f$ and $\\int_a^\\infty g$ either both converge or both diverge.')),
  span(6, DEF('Absolute Convergence &amp; Dirichlet', 'If $\\int_a^\\infty |f(x)|\\,dx$ converges, then $\\int_a^\\infty f(x)\\,dx$ converges. For $\\int_a^\\infty \\frac{\\sin x}{x^p}\\,dx$, it converges for all $p > 0$ (conditionally for $0 < p \\le 1$).'))
)}
${NCERT('In JAM MS 2024 Q15: for $I_1 = \\int_1^\\infty \\frac{t\\sin t}{e^t}\\,dt$, $|t\\sin t/e^t| \\le t e^{-t}$, which converges absolutely. For $I_2 = \\int_1^\\infty \\frac{1}{\\sqrt{t}}\\ln\\!\\left(1 + \\frac{1}{t}\\right)dt$, since $\\ln(1+1/t) \\sim 1/t$, the integrand behaves like $t^{-3/2}$ ($p = 3/2 > 1$), so $I_2$ converges too.')}

<h3 data-sec="Gamma &amp; Beta Functions">4. Gamma &amp; Beta Functions</h3>
${C('Gamma and Beta integrals evaluate countless improper and trigonometric integrals instantly without integration by parts.')}
${bento(
  span(6, F('Gamma Function ($\\alpha > 0$)', '$\\Gamma(\\alpha) = \\int_{0}^{\\infty} x^{\\alpha - 1} e^{-x}\\,dx$', '$\\Gamma(\\alpha+1) = \\alpha\\Gamma(\\alpha)$, $\\Gamma(n) = (n-1)!$')),
  span(6, F('Beta Function ($m,n > 0$)', '$B(m,n) = \\int_{0}^{1} x^{m-1}(1-x)^{n-1}\\,dx$', 'Symmetric: $B(m,n) = B(n,m)$')),
  span(6, F('Beta–Gamma Link', '$B(m,n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$', 'Most used identity in JAM')),
  span(6, F('Half-Integer Value', '$\\Gamma\\!\\left(\\tfrac{1}{2}\\right) = \\sqrt{\\pi}$', '$\\Gamma\\!\\left(\\tfrac{3}{2}\\right) = \\tfrac{\\sqrt{\\pi}}{2}$, $\\Gamma\\!\\left(\\tfrac{5}{2}\\right) = \\tfrac{3\\sqrt{\\pi}}{4}$')),
  span(6, F('Trig Form of Beta', '$\\int_{0}^{\\pi/2} \\sin^{p}\\theta\\cos^{q}\\theta\\,d\\theta = \\frac{1}{2} B\\!\\left(\\frac{p+1}{2},\\frac{q+1}{2}\\right)$', 'Valid for $p > -1, q > -1$')),
  span(6, F('Rational Form of Beta', '$\\int_{0}^{\\infty} \\frac{x^{m-1}}{(1+x)^{m+n}}\\,dx = B(m,n)$', 'Substitute $x = t/(1-t)$')),
  span(6, F('Euler Reflection Formula', '$\\Gamma(x)\\Gamma(1-x) = \\frac{\\pi}{\\sin(\\pi x)}$', 'For $0 < x < 1$')),
  span(6, F('Legendre Duplication', '$\\Gamma(x)\\Gamma\\!\\left(x + \\tfrac{1}{2}\\right) = 2^{1-2x}\\sqrt{\\pi}\\,\\Gamma(2x)$', 'Useful for ratios of Gamma values'))
)}
${key('For probability density normalization in JAM MS, recognize the Gamma PDF kernel $x^{\\alpha-1} e^{-x/\\beta}$ (integrates to $\\beta^\\alpha \\Gamma(\\alpha)$) and the Beta PDF kernel $x^{\\alpha-1}(1-x)^{\\beta-1}$ (integrates to $B(\\alpha,\\beta)$).')}

<h3 data-sec="Double Integrals &amp; Change of Order">5. Double Integrals &amp; Change of Order</h3>
${C('By Fubini’s theorem, if $f$ is continuous (or non-negative) on a bounded region $D$, the double integral equals either iterated integral. Always sketch $D$ before swapping the order of integration.')}
${STEPS('How to Change Order of Integration', [
  'Read the outer limits (constants) and inner limits (functions of the outer variable).',
  'Sketch every boundary curve and mark all intersection points accurately.',
  'Switch strips: vertical ($dy\\,dx$) $\\leftrightarrow$ horizontal ($dx\\,dy$). Split $D$ into sub-regions if the entry/exit curve changes.',
  'Re-read the new constant outer limits and function inner limits.'
])}

<div class="svg-wrap" style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Change of order of integration strips">
  <line x1="60" y1="125" x2="270" y2="125" stroke="#334155" stroke-width="1.4"/>
  <line x1="60" y1="125" x2="60" y2="20" stroke="#334155" stroke-width="1.4"/>
  <polygon points="60,125 220,125 220,35" fill="#e0f2fe" opacity="0.7" stroke="#0284c7" stroke-width="1.6"/>
  <rect x="135" y="83" width="10" height="42" fill="#0284c7" opacity="0.65"/>
  <text x="140" y="142" text-anchor="middle" font-size="10" font-weight="600" fill="#0c4a6e">dy dx (vertical strip)</text>
  <text x="140" y="75" text-anchor="middle" font-size="9" fill="#0369a1">y: 0 → x/2</text>
  <text x="220" y="138" text-anchor="middle" font-size="9" fill="#334155">2</text>
  <text x="48" y="39" text-anchor="end" font-size="9" fill="#334155">1</text>

  <text x="340" y="80" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">⇔</text>

  <line x1="410" y1="125" x2="620" y2="125" stroke="#334155" stroke-width="1.4"/>
  <line x1="410" y1="125" x2="410" y2="20" stroke="#334155" stroke-width="1.4"/>
  <polygon points="410,125 570,125 570,35" fill="#fef3c7" opacity="0.7" stroke="#d97706" stroke-width="1.6"/>
  <rect x="478" y="78" width="92" height="10" fill="#d97706" opacity="0.65"/>
  <text x="490" y="142" text-anchor="middle" font-size="10" font-weight="600" fill="#78350f">dx dy (horizontal strip)</text>
  <text x="524" y="70" text-anchor="middle" font-size="9" fill="#92400e">x: 2y → 2</text>
  <text x="570" y="138" text-anchor="middle" font-size="9" fill="#334155">2</text>
  <text x="398" y="39" text-anchor="end" font-size="9" fill="#334155">1</text>
</svg>
</div>

<h3 data-sec="Change of Variables &amp; Jacobians">6. Change of Variables &amp; Jacobians</h3>
${C('When the domain $D$ is circular, elliptical, or a parallelogram, transform $(x,y) = T(u,v)$ and multiply by the absolute value of the Jacobian determinant $|J|$.')}
${bento(
  span(6, F('2D Transformation', '$\\iint_{D} f(x,y)\\,dx\\,dy = \\iint_{R} f(x(u,v), y(u,v))\\,\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv$', 'Always take $|J|$ (positive)')),
  span(6, F('Jacobian Determinant', '$J = \\det\\begin{pmatrix} x_u & x_v \\\\ y_u & y_v \\end{pmatrix} = x_u y_v - x_v y_u$', 'If $u,v$ given in terms of $x,y$: $J = \\left|\\frac{\\partial(u,v)}{\\partial(x,y)}\\right|^{-1}$'))
)}
${T(['Coordinate System', 'Transformation', 'Jacobian |J|', 'Volume / Area Element'], [
  ['Polar (2D)', '$x = r\\cos\\theta,\\ y = r\\sin\\theta$', '$r$', '$r\\,dr\\,d\\theta$'],
  ['Elliptic Polar (2D)', '$x = ar\\cos\\theta,\\ y = br\\sin\\theta$', '$abr$', '$abr\\,dr\\,d\\theta$'],
  ['Cylindrical (3D)', '$x = r\\cos\\theta,\\ y = r\\sin\\theta,\\ z = z$', '$r$', '$r\\,dr\\,d\\theta\\,dz$'],
  ['Spherical (3D)', '$x = \\rho\\sin\\phi\\cos\\theta,\\ y = \\rho\\sin\\phi\\sin\\theta,\\ z = \\rho\\cos\\phi$', '$\\rho^2\\sin\\phi$', '$\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$'],
])}

<div class="svg-wrap" style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Polar and spherical coordinates diagram">
  <!-- Polar -->
  <line x1="70" y1="125" x2="250" y2="125" stroke="#334155" stroke-width="1.3"/>
  <line x1="70" y1="125" x2="70" y2="22" stroke="#334155" stroke-width="1.3"/>
  <line x1="70" y1="125" x2="188" y2="48" stroke="#0284c7" stroke-width="2"/>
  <line x1="188" y1="48" x2="188" y2="125" stroke="#94a3b8" stroke-dasharray="4,3" stroke-width="1.2"/>
  <path d="M 110 125 A 40 40 0 0 0 103 103" fill="none" stroke="#d97706" stroke-width="1.5"/>
  <circle cx="188" cy="48" r="4" fill="#0284c7"/>
  <text x="122" y="114" font-size="10" fill="#92400e">θ</text>
  <text x="122" y="79" font-size="10" font-weight="700" fill="#0284c7">r</text>
  <text x="196" y="46" font-size="9.5" fill="#0f172a">(r, θ)</text>
  <text x="160" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Polar: dA = r dr dθ</text>

  <!-- Spherical -->
  <line x1="470" y1="115" x2="600" y2="115" stroke="#334155" stroke-width="1.3"/>
  <line x1="470" y1="115" x2="470" y2="18" stroke="#334155" stroke-width="1.3"/>
  <line x1="470" y1="115" x2="412" y2="140" stroke="#334155" stroke-width="1.3"/>
  <line x1="470" y1="115" x2="548" y2="44" stroke="#7e22ce" stroke-width="2"/>
  <line x1="548" y1="44" x2="548" y2="125" stroke="#94a3b8" stroke-dasharray="4,3" stroke-width="1.2"/>
  <line x1="470" y1="115" x2="548" y2="125" stroke="#16a34a" stroke-dasharray="4,3" stroke-width="1.4"/>
  <path d="M 470 77 A 38 38 0 0 1 498 89" fill="none" stroke="#e11d48" stroke-width="1.5"/>
  <circle cx="548" cy="44" r="4" fill="#7e22ce"/>
  <text x="462" y="24" text-anchor="end" font-size="9.5" fill="#334155">z</text>
  <text x="605" y="118" font-size="9.5" fill="#334155">y</text>
  <text x="404" y="143" font-size="9.5" fill="#334155">x</text>
  <text x="488" y="75" font-size="10" fill="#9f1239">φ</text>
  <text x="512" y="70" font-size="10" font-weight="700" fill="#7e22ce">ρ</text>
  <text x="512" y="131" font-size="9" fill="#166534">ρ sin φ</text>
  <text x="515" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Spherical: dV = ρ² sin φ dρ dφ dθ</text>
</svg>
</div>

<h3 data-sec="Applications: Area, Arc Length &amp; Volume">7. Applications: Area, Arc Length &amp; Volume</h3>
${bento(
  span(6, F('Area Between Curves', '$A = \\int_{a}^{b} |f(x) - g(x)|\\,dx$', 'Split at every intersection point')),
  span(6, F('Arc Length of $y = f(x)$', '$L = \\int_{a}^{b} \\sqrt{1 + [f\'(x)]^2}\\,dx$', 'For $f(t)=\\int_a^t g(x)dx$, $f\'(t)=g(t)$')),
  span(6, F('Volume (Washer Method, x-axis)', '$V = \\pi \\int_{a}^{b} \\left(R(x)^2 - r(x)^2\\right) dx$', '$R$ = outer radius, $r$ = inner radius')),
  span(6, F('Volume (Shell Method, y-axis)', '$V = 2\\pi \\int_{a}^{b} x\\,|f(x) - g(x)|\\,dx$', 'Often avoids solving for $x(y)$'))
)}

<div class="svg-wrap" style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Area between sin x and cos x on 0 to pi">
  <line x1="60" y1="80" x2="620" y2="80" stroke="#334155" stroke-width="1.3"/>
  <line x1="60" y1="128" x2="60" y2="20" stroke="#334155" stroke-width="1.3"/>
  <!-- sin(x) curve scaled: x in [0,pi] -> [60, 580], y in [-1,1] -> [120, 40] -->
  <path d="M 60 80 Q 190 0, 320 40 T 580 80" fill="none" stroke="#0284c7" stroke-width="2"/>
  <path d="M 60 40 Q 190 40, 320 80 T 580 120" fill="none" stroke="#d97706" stroke-width="2"/>
  <!-- shaded region approximation -->
  <polygon points="60,40 125,49 190,62 125,68 60,80" fill="#e0f2fe" opacity="0.55"/>
  <polygon points="190,62 255,46 320,40 450,48 580,80 580,120 450,108 320,80 255,70" fill="#fef3c7" opacity="0.45"/>
  <circle cx="190" cy="62" r="4" fill="#0f172a"/>
  <text x="190" y="135" text-anchor="middle" font-size="9.5" fill="#0f172a">π/4</text>
  <text x="60" y="135" text-anchor="middle" font-size="9.5" fill="#334155">0</text>
  <text x="580" y="135" text-anchor="middle" font-size="9.5" fill="#334155">π</text>
  <text x="320" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">sin x</text>
  <text x="480" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">cos x</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. [JAM MS 2026 Q51] Area in First Quadrant',
  'Find the area of the region in the first quadrant bounded by the parabola $y^2 = 36x$, the line $y = 3x - 9$, and the $x$-axis.',
  'Intersection in Q1: $y^2 = 36\\left(\\frac{y+9}{3}\\right) = 12y + 108 \\implies y^2 - 12y - 108 = 0 \\implies (y-18)(y+6)=0 \\implies y = 18$. Integrating horizontally ($dx\\,dy$):<br>$$A = \\int_{0}^{18} \\left(\\frac{y+9}{3} - \\frac{y^2}{36}\\right)dy = \\left[\\frac{y^2}{6} + 3y - \\frac{y^3}{108}\\right]_{0}^{18} = 54 + 54 - 54 = \\mathbf{54}.$$')}

${ex('2. [JAM MS 2025 Q53] Volume of Ellipsoid Slice',
  'Let $V$ be the volume of $\\{(x,y,z) : x^2 + y^2 + z^2/4 \\le 1,\\ |z| \\le 1\\}$. Find $V/\\pi$ (2 decimal places).',
  'For each fixed $z \\in [-1, 1]$, the cross-section is a disk of radius squared $r^2 = 1 - z^2/4$, so area $= \\pi(1 - z^2/4)$. By symmetry:<br>$$\\frac{V}{\\pi} = 2\\int_{0}^{1} \\left(1 - \\frac{z^2}{4}\\right)dz = 2\\left[z - \\frac{z^3}{12}\\right]_{0}^{1} = 2\\left(\\frac{11}{12}\\right) = \\frac{11}{6} \\approx \\mathbf{1.83}.$$')}

${ex('3. [JAM MS 2023 Q26] Volume of Cylinder Under a Plane',
  'Find the volume of $R = \\{(x,y,z) \\in \\mathbb{R}^3 : x^2 + y^2 \\le 4,\\ 0 \\le z \\le 4 - y\\}$.',
  'Use polar coordinates on the disk $r \\le 2$:<br>$$V = \\int_{0}^{2\\pi}\\int_{0}^{2} (4 - r\\sin\\theta)\\,r\\,dr\\,d\\theta = \\int_{0}^{2\\pi} 8\\,d\\theta - 0 = \\mathbf{16\\pi}.$$ (The $\\sin\\theta$ term vanishes over $[0,2\\pi]$.)')}

${ex('4. [JAM MS 2022 Q52] Double Integral via Change of Variables',
  'Evaluate $I = \\int_{0}^{2}\\int_{0}^{2-x} (x+y)^2 e^{2y/(x+y)}\\,dy\\,dx$.',
  'Set $u = x+y$ and $v = \\frac{y}{x+y}$, so $y = uv$ and $x = u(1-v)$. The Jacobian is $J = \\det\\begin{pmatrix} 1-v & -u \\\\ v & u \\end{pmatrix} = u$. The triangle maps to $u \\in [0,2],\\ v \\in [0,1]$:<br>$$I = \\int_{0}^{2} u^3\\,du \\int_{0}^{1} e^{2v}\\,dv = \\left[\\frac{u^4}{4}\\right]_{0}^{2} \\left[\\frac{e^{2v}}{2}\\right]_{0}^{1} = 4 \\cdot \\frac{e^2 - 1}{2} = 2(e^2 - 1) \\approx \\mathbf{12.78}.$$')}

${ex('5. [JAM MS 2022 Q13] Arc Length with FTC',
  'Let $f(t) = \\int_{1}^{t} \\sqrt{x^2 e^{x^2} - 1}\\,dx$ on $[1,2]$. Find the arc length of the graph of $f$.',
  'By FTC, $f\'(t) = \\sqrt{t^2 e^{t^2} - 1}$, so $1 + [f\'(t)]^2 = t^2 e^{t^2}$:<br>$$L = \\int_{1}^{2} t e^{t^2/2}\\,dt\\text{ — wait: }\\sqrt{t^2 e^{t^2}} = t e^{t^2/2}\\text{? No, }\\sqrt{e^{t^2}} = e^{t^2/2}!$$<br>Wait: $\\sqrt{t^2 e^{t^2}} = t e^{t^2/2}$! Let $w = t^2/2$, $dw = t\\,dt$, so $L = \\int_{1/2}^{2} e^w\\,dw = e^2 - e^{1/2} = \\mathbf{e^2 - \\sqrt{e}}$.')}

${ex('6. [JAM MS 2021 Q57] Area Between $\\sin x$ and $\\cos x$',
  'Let $S = \\{(x,y) : 0 \\le x \\le \\pi,\\ \\min\\{\\sin x, \\cos x\\} \\le y \\le \\max\\{\\sin x, \\cos x\\}\\}$. If $\\alpha$ is the area of $S$, find $2\\sqrt{2}\\alpha$.',
  'The curves intersect at $x = \\pi/4$. On $[0,\\pi/4]$, $\\cos x \\ge \\sin x$; on $[\\pi/4, \\pi]$, $\\sin x \\ge \\cos x$:<br>$$\\alpha = \\int_{0}^{\\pi/4}(\\cos x - \\sin x)\\,dx + \\int_{\\pi/4}^{\\pi}(\\sin x - \\cos x)\\,dx = (\\sqrt{2} - 1) + (\\sqrt{2} + 1) = 2\\sqrt{2}.$$ Thus $2\\sqrt{2}\\alpha = (2\\sqrt{2})^2 = \\mathbf{8}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check whether the integrand has a discontinuity or jump (like $[t]$) before applying FTC or Leibniz rule.',
  'Always sketch the 2D region before changing the order of integration or setting up a solid of revolution.',
  'For $\\int_0^\\infty x^{-p}\\,dx$, remember it ALWAYS diverges — split at $x = 1$.',
  'Verify the Jacobian factor: $r$ for polar/cylindrical, $\\rho^2\\sin\\phi$ for spherical.',
  'Use odd/even symmetry over symmetric domains ($[-a,a]$, disks, spheres) to kill zero terms in 2 seconds.',
  'Memorize $\\Gamma(1/2) = \\sqrt{\\pi}$, $B(m,n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$, and the trig form of Beta.'
])}
{{CTA}}`
