import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Mathematics revision guide for Multivariable Calculus: limits, continuity, partial and total differentiability, gradient, chain rule, Euler theorem, Taylor expansion, Hessian classification, and Lagrange multipliers.',
  refs: ['Thomas & Finney, Calculus (Ch. 14)', 'Apostol, Calculus Vol. 2', 'IIT JAM MA PYQs (2016–2026)'],
  scope: 'limit-continuity-mv (17 PYQs) · partial-total-derivatives (22 PYQs) · extrema-mv (12 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '51 (2016–2026)'],
  ['Mix', '23 MCQ · 12 MSQ · 16 NAT'],
  ['Focus', 'Partials (22) · Limits (17) · Extrema (12)'],
  ['Traps', 'f_xy ≠ f_yx · D_u f ≠ ∇f·u · D = 0'],
])}

${MAP('Big-Picture Concept Map — Functions of Several Variables', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mvf-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="108" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="62" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Limits &amp;</text>
  <text x="62" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Continuity</text>

  <line x1="116" y1="42" x2="140" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#mvf-arr)"/>

  <rect x="142" y="20" width="114" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="199" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Partial &amp; Mixed</text>
  <text x="199" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Derivatives</text>

  <line x1="256" y1="42" x2="280" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#mvf-arr)"/>

  <rect x="282" y="20" width="114" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="339" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Total</text>
  <text x="339" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Differentiability</text>

  <line x1="396" y1="42" x2="420" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#mvf-arr)"/>

  <rect x="422" y="20" width="114" height="44" rx="8" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="479" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">∇f, Dᵤf &amp;</text>
  <text x="479" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">Chain Rule</text>

  <line x1="536" y1="42" x2="560" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#mvf-arr)"/>

  <rect x="562" y="20" width="110" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="617" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Extrema &amp;</text>
  <text x="617" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Hessian</text>

  <line x1="479" y1="64" x2="479" y2="88" stroke="#475569" stroke-width="1.5" marker-end="url(#mvf-arr)"/>
  <line x1="339" y1="64" x2="339" y2="88" stroke="#475569" stroke-width="1.5" marker-end="url(#mvf-arr)"/>
  <line x1="617" y1="64" x2="617" y2="88" stroke="#475569" stroke-width="1.5" marker-end="url(#mvf-arr)"/>

  <rect x="275" y="90" width="128" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
  <text x="339" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Taylor Expansion</text>
  <text x="339" y="123" text-anchor="middle" font-size="9.5" fill="#475569">Quadratic form H_f</text>

  <rect x="420" y="90" width="118" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
  <text x="479" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Euler's Theorem</text>
  <text x="479" y="123" text-anchor="middle" font-size="9.5" fill="#475569">Homogeneous deg n</text>

  <rect x="556" y="90" width="118" height="42" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.3"/>
  <text x="615" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#881337">Lagrange Multipliers</text>
  <text x="615" y="123" text-anchor="middle" font-size="9.5" fill="#9f1239">∇f = λ∇g on g = c</text>

  <rect x="14" y="92" width="234" height="38" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.1"/>
  <text x="131" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">JAM MA Golden Rule</text>
  <text x="131" y="122" text-anchor="middle" font-size="9.5" fill="#713f12">Always test piecewise points by definition!</text>
</svg>`, 'Multivariable calculus builds strictly from simultaneous limits to differentiability, unlocking the gradient formula, Taylor remainder, Hessian test, and constrained optimization.')}

<h3 data-sec="Limits & Continuity in R²">1. Limits &amp; Continuity in $\\mathbb{R}^2$</h3>
${DEF('Simultaneous Limit &amp; Continuity', 'We say $\\lim_{(x,y)\\to(a,b)} f(x,y) = L$ if for every $\\varepsilon > 0$ there exists $\\delta > 0$ such that $0 < \\sqrt{(x-a)^2+(y-b)^2} < \\delta \\implies |f(x,y) - L| < \\varepsilon$. The function $f$ is <b>continuous</b> at $(a,b)$ if $\\lim_{(x,y)\\to(a,b)} f(x,y) = f(a,b)$.')}

${C('In $\\mathbb{R}^2$, approaching $(a,b)$ can occur along <b>infinitely many paths</b>—straight lines, parabolas, cubics, spirals. Agreement along all straight lines $y = mx$ does <b>NOT</b> guarantee the limit exists! Always check parabolic paths ($x = my^2$ or $y = mx^2$) that balance powers in the denominator.')}

${bento(
  span(6, F('Polar Coordinates Test', '$x = r\\cos\\theta,\\; y = r\\sin\\theta$', 'Limit $L$ exists iff $\\sup_{\\theta} |f(r\\cos\\theta, r\\sin\\theta) - L| \\to 0$ as $r \\to 0^+$.')),
  span(6, F('Degree Rule (Homogeneous)', '$f(x,y) = \\dfrac{P_m(x,y)}{Q_n(x,y)}$', 'If $Q_n$ vanishes only at $(0,0)$: $m > n \\implies L=0$; $m = n \\implies$ path-dependent (DNE unless constant).')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 160" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="6" y="6" width="212" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="112" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">1. Straight Lines (y = mx)</text>
  <line x1="26" y1="90" x2="198" y2="90" stroke="#94a3b8" stroke-width="1"/>
  <line x1="112" y1="36" x2="112" y2="142" stroke="#94a3b8" stroke-width="1"/>
  <line x1="42" y1="132" x2="182" y2="48" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="68" y1="42" x2="156" y2="138" stroke="#16a34a" stroke-width="1.8"/>
  <circle cx="112" cy="90" r="4" fill="#dc2626"/>
  <text x="166" y="45" font-size="9.5" fill="#2563eb" font-weight="600">y = x</text>
  <text x="148" y="136" font-size="9.5" fill="#16a34a" font-weight="600">y = -2x</text>
  <text x="112" y="148" text-anchor="middle" font-size="9" fill="#64748b">Same limit along all lines ≠ exists</text>

  <rect x="234" y="6" width="212" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">2. Parabolic Paths (x = my²)</text>
  <line x1="254" y1="90" x2="426" y2="90" stroke="#94a3b8" stroke-width="1"/>
  <line x1="340" y1="36" x2="340" y2="142" stroke="#94a3b8" stroke-width="1"/>
  <path d="M 412 42 Q 268 90 412 138" fill="none" stroke="#9333ea" stroke-width="1.8"/>
  <path d="M 284 42 Q 396 90 284 138" fill="none" stroke="#ea580c" stroke-width="1.8"/>
  <circle cx="340" cy="90" r="4" fill="#dc2626"/>
  <text x="392" y="58" font-size="9.5" fill="#9333ea" font-weight="600">x = y²</text>
  <text x="260" y="58" font-size="9.5" fill="#ea580c" font-weight="600">x = -y²</text>
  <text x="340" y="148" text-anchor="middle" font-size="9" fill="#64748b">Matches x² and y⁴ in x²+y⁴</text>

  <rect x="462" y="6" width="212" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="568" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">3. Polar Disk (r &lt; δ)</text>
  <line x1="482" y1="90" x2="654" y2="90" stroke="#94a3b8" stroke-width="1"/>
  <line x1="568" y1="36" x2="568" y2="142" stroke="#94a3b8" stroke-width="1"/>
  <circle cx="568" cy="90" r="38" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="568" y1="90" x2="596" y2="63" stroke="#dc2626" stroke-width="1.8"/>
  <circle cx="568" cy="90" r="3.5" fill="#dc2626"/>
  <text x="588" y="84" font-size="9.5" fill="#1e3a8a" font-weight="600">θ</text>
  <text x="572" y="66" font-size="9.5" fill="#dc2626" font-weight="600">r</text>
  <text x="568" y="148" text-anchor="middle" font-size="9" fill="#64748b">Uniform bound |f - L| ≤ g(r) → 0</text>
</svg>
</div>

${T(['Test / Relation', 'What it Proves', 'Classic Counterexample / JAM Trap'], [
  ['Two-path test gives $L_1 \\neq L_2$', 'Simultaneous limit <b>DNE</b>', '$\\frac{xy^2}{x^2+y^4}$: $0$ on lines $y=mx$, $\\frac{m}{m^2+1}$ on $x=my^2$'],
  ['Iterated limits $\\lim_x\\lim_y f \\neq \\lim_y\\lim_x f$', 'Simultaneous limit <b>DNE</b>', 'Equal iterated limits do NOT imply simultaneous limit exists'],
  ['$f$ continuous in $x$ and $y$ separately', 'Does <b>NOT</b> imply joint continuity', '$\\frac{xy}{x^2+y^2}$ (0 at origin): separately continuous, not jointly'],
  ['Squeeze / Polar: $|f(x,y)-L| \\le C r^\\alpha$, $\\alpha>0$', 'Simultaneous limit <b>equals $L$</b>', 'Must bound <b>uniformly</b> in $\\theta$ (independent of $\\theta$)'],
])}

${trap('In $f(x,y) = \\frac{x^2y}{x^4+y^2}$, polar coordinates give $\\frac{r\\cos^2\\theta\\sin\\theta}{r^2\\cos^4\\theta+\\sin^2\\theta}$, which is <b>NOT</b> uniformly bounded as $r\\to 0$ (take $\\sin\\theta = r\\cos^2\\theta$, i.e., $y=x^2$, giving $\\frac{1}{2}$). Never conclude $r\\cdot g(\\theta) \\to 0$ if $g(\\theta)$ is unbounded!')}

<h3 data-sec="Partial Derivatives & Differentiability">2. Partial Derivatives, Schwarz's Theorem &amp; Total Differentiability</h3>
${bento(
  span(6, F('First Partial Derivatives', '$f_x(a,b) = \\lim_{h\\to 0}\\dfrac{f(a+h,b)-f(a,b)}{h}$', 'Analogously $f_y(a,b)$ varies only $y$.')),
  span(6, F('Mixed Partials (Order Matters!)', '$f_{xy}(a,b) = \\dfrac{\\partial}{\\partial y}\\!\\left(\\dfrac{\\partial f}{\\partial x}\\right)\\!(a,b)$', 'Differentiate w.r.t. $x$ first, then evaluate $f_x(a,b+k)$ and differentiate w.r.t. $y$.')),
)}

${DEF('Total Differentiability (Fréchet)', '$f$ is <b>differentiable</b> at $(a,b)$ if both $f_x(a,b), f_y(a,b)$ exist and $$\\lim_{(h,k)\\to(0,0)} \\frac{f(a+h,b+k) - f(a,b) - h f_x(a,b) - k f_y(a,b)}{\\sqrt{h^2+k^2}} = 0.$$ Equivalently, $\\Delta f = f_x h + f_y k + \\varepsilon_1 h + \\varepsilon_2 k$ where $\\varepsilon_1, \\varepsilon_2 \\to 0$ as $(h,k)\\to(0,0)$. The tangent plane is $z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)$.')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mvf-harr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
    </marker>
  </defs>
  <rect x="10" y="34" width="128" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="74" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">f ∈ C¹ near (a,b)</text>
  <text x="74" y="69" text-anchor="middle" font-size="9.5" fill="#1d4ed8">fₓ, fᵧ continuous</text>

  <line x1="138" y1="57" x2="178" y2="57" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#mvf-harr)"/>
  <text x="158" y="48" text-anchor="middle" font-size="9" fill="#475569">suff.</text>

  <rect x="180" y="34" width="132" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="246" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Differentiable</text>
  <text x="246" y="69" text-anchor="middle" font-size="9.5" fill="#92400e">Tangent plane exists</text>

  <line x1="312" y1="45" x2="362" y2="28" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#mvf-harr)"/>
  <line x1="312" y1="57" x2="362" y2="57" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#mvf-harr)"/>
  <line x1="312" y1="69" x2="362" y2="92" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#mvf-harr)"/>

  <rect x="364" y="8" width="150" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="439" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Continuous at (a,b)</text>

  <rect x="364" y="44" width="150" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="439" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">All Dᵤf exist = ∇f·u</text>

  <rect x="364" y="80" width="150" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="439" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">fₓ, fᵧ exist at (a,b)</text>

  <rect x="528" y="26" width="142" height="72" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="599" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">NO Reverse Arrow!</text>
  <text x="599" y="61" text-anchor="middle" font-size="9" fill="#7f1d1d">fₓ, fᵧ exist ⇏ Continuous</text>
  <text x="599" y="75" text-anchor="middle" font-size="9" fill="#7f1d1d">All Dᵤf exist ⇏ Diff.</text>
  <text x="599" y="89" text-anchor="middle" font-size="9" fill="#7f1d1d">Diff. ⇏ C¹ (oscillating)</text>

  <text x="340" y="132" text-anchor="middle" font-size="9.5" fill="#475569">Note: Even continuity of just ONE of fₓ or fᵧ (plus existence of the other) is sufficient for differentiability!</text>
</svg>
</div>

${VS(
  ['Schwarz / Clairaut Theorem', 'If $f_x, f_y, f_{xy}, f_{yx}$ exist in a neighborhood of $(a,b)$ and $f_{xy}, f_{yx}$ are <b>continuous</b> at $(a,b)$, then $f_{xy}(a,b) = f_{yx}(a,b)$.'],
  ['Young\'s Theorem', 'If $f_x, f_y$ exist in a neighborhood of $(a,b)$ and are <b>differentiable</b> at $(a,b)$, then $f_{xy}(a,b) = f_{yx}(a,b)$.'],
)}

${key('The classic Schwarz counterexample is $f(x,y) = xy\\frac{x^2-y^2}{x^2+y^2}$ (0 at origin): $f_{xy}(0,0) = -1 \\neq 1 = f_{yx}(0,0)$. Always compute $f_x(0,y)$ and $f_y(x,0)$ by definition when a function is piecewise!')}

<h3 data-sec="Directional Derivatives, Gradient & Chain Rule">3. Directional Derivatives, Gradient &amp; Chain Rule</h3>
${bento(
  span(6, F('Directional Derivative (unit u)', '$D_{\\mathbf{u}} f(a,b) = \\lim_{t\\to 0}\\dfrac{f(a+tu_1, b+tu_2)-f(a,b)}{t}$', 'Requires $\\|\\mathbf{u}\\| = \\sqrt{u_1^2+u_2^2} = 1$.')),
  span(6, F('Gradient Formula (if diff.)', '$D_{\\mathbf{u}} f(a,b) = \\nabla f(a,b) \\cdot \\mathbf{u} = \\|\\nabla f\\|\\cos\\theta$', 'Gradient: $\\nabla f = (f_x, f_y)$ points in direction of steepest ascent.')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mvf-garr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="mvf-uarr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <ellipse cx="200" cy="86" rx="150" ry="62" fill="none" stroke="#cbd5e1" stroke-width="1.3"/>
  <ellipse cx="200" cy="86" rx="105" ry="43" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
  <ellipse cx="200" cy="86" rx="60" ry="25" fill="#eff6ff" stroke="#64748b" stroke-width="1.4"/>
  <text x="128" y="42" font-size="9.5" fill="#64748b">f = c₁</text>
  <text x="155" y="57" font-size="9.5" fill="#475569">f = c₂</text>
  <text x="180" y="89" font-size="9.5" fill="#1e3a8a" font-weight="600">f = c₃</text>

  <circle cx="290" cy="60" r="4" fill="#0f172a"/>
  <text x="297" y="56" font-size="10" font-weight="700" fill="#0f172a">P(a,b)</text>

  <!-- Tangent line -->
  <line x1="230" y1="30" x2="350" y2="90" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="342" y="99" font-size="9" fill="#475569">Tangent</text>

  <!-- Gradient vector orthogonal to tangent -->
  <line x1="290" y1="60" x2="255" y2="128" stroke="#dc2626" stroke-width="2.2" marker-end="url(#mvf-garr)"/>
  <text x="225" y="138" font-size="10.5" font-weight="700" fill="#dc2626">∇f(a,b)</text>

  <!-- Unit vector u -->
  <line x1="290" y1="60" x2="338" y2="112" stroke="#2563eb" stroke-width="2" marker-end="url(#mvf-uarr)"/>
  <text x="341" y="119" font-size="10.5" font-weight="700" fill="#2563eb">u</text>

  <text x="293" y="85" font-size="10" fill="#0f172a" font-weight="600">θ</text>

  <rect x="410" y="22" width="256" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="538" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Geometric Properties of ∇f</text>
  <text x="424" y="62" font-size="10" fill="#1e293b">• Orthogonal to level curve f(x,y) = c</text>
  <text x="424" y="80" font-size="10" fill="#1e293b">• Max Dᵤf = +‖∇f‖ when θ = 0 (u ∥ ∇f)</text>
  <text x="424" y="98" font-size="10" fill="#1e293b">• Min Dᵤf = −‖∇f‖ when θ = π (u ∥ −∇f)</text>
  <text x="424" y="116" font-size="10" fill="#1e293b">• Zero rate of change along tangent (θ = π/2)</text>
  <text x="424" y="134" font-size="9.5" fill="#991b1b" font-weight="600">Only valid when f is differentiable at P!</text>
</svg>
</div>

${bento(
  span(6, F('Multivariable Chain Rule', '$\\dfrac{dz}{dt} = \\dfrac{\\partial z}{\\partial x}\\dfrac{dx}{dt} + \\dfrac{\\partial z}{\\partial y}\\dfrac{dy}{dt}$', 'For $z = f(x(t), y(t))$ with $f$ differentiable.')),
  span(6, F('Implicit Differentiation', '$\\dfrac{dy}{dx} = -\\dfrac{F_x}{F_y} \\quad (F_y \\neq 0)$', 'From $F(x,y) = 0$; tangent line $F_x(x-a)+F_y(y-b)=0$.')),
)}

${F('Leibniz Integral Rule (Differentiation Under the Integral Sign)', '$\\dfrac{d}{dy}\\int_{a(y)}^{b(y)} f(x,y)\\,dx = f(b(y),y)b\'(y) - f(a(y),y)a\'(y) + \\int_{a(y)}^{b(y)} \\dfrac{\\partial f}{\\partial y}(x,y)\\,dx$', 'Frequently used in JAM MA for $u_g(x,y) = \\frac{1}{y}\\int_{-y}^{y} g(x+t)\\,dt$ type problems.')}

<h3 data-sec="Euler's Theorem & Taylor Expansion">4. Homogeneous Functions, Euler's Theorem &amp; Taylor Expansion</h3>
${DEF('Homogeneous Function of Degree $n$', 'A function $f(x,y)$ is homogeneous of degree $n$ if $f(tx, ty) = t^n f(x,y)$ for all $t > 0$ (and all $(x,y)$ in the domain).')}

${bento(
  span(6, F('Euler\'s Theorem (1st Order)', '$x f_x + y f_y = n f$', 'If $f$ is homogeneous of degree $n$ and $C^1$.')),
  span(6, F('Euler\'s Theorem (2nd Order)', '$x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$', 'Apply 1st order Euler to $f_x$ and $f_y$ (deg $n-1$).')),
)}

${C('<b>Composite Homogeneous Trick:</b> If $u = F(z)$ is homogeneous of degree $n$ (e.g., $z = \\sin^{-1}\\left(\\frac{x^2+y^2}{x+y}\\right) \\implies \\sin z$ has degree $1$), then:')}
${F('Composite Euler Identity', '$x\\dfrac{\\partial z}{\\partial x} + y\\dfrac{\\partial z}{\\partial y} = n\\dfrac{F(z)}{F\'(z)}$', 'For $z = \\tan^{-1}(u)$ with $u$ deg $n$: $x z_x + y z_y = n \\frac{\\tan z}{\\sec^2 z} = \\frac{n}{2}\\sin 2z$.')}

${F('2nd-Order Multivariable Taylor Expansion at (a,b)', '$f(a+h,b+k) = f(a,b) + (h f_x + k f_y) + \\dfrac{1}{2!}(h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy}) + R_2$', 'In matrix form: $f(\\mathbf{a}+\\mathbf{h}) = f(\\mathbf{a}) + \\nabla f(\\mathbf{a})\\cdot\\mathbf{h} + \\frac{1}{2}\\mathbf{h}^T H_f(\\mathbf{a})\\mathbf{h} + o(\\|\\mathbf{h}\\|^2)$.')}

<h3 data-sec="Local Extrema & Hessian Test">5. Local Extrema, Saddle Points &amp; Hessian Test</h3>
${STEPS('Finding &amp; Classifying Local Extrema', [
  '<b>Find critical points:</b> Solve $f_x(x,y) = 0$ and $f_y(x,y) = 0$ (also check points where $\\nabla f$ does not exist).',
  '<b>Compute Hessian matrix:</b> $H_f(a,b) = \\begin{pmatrix} r & s \\\\ s & t \\end{pmatrix}$ where $r = f_{xx},\\; s = f_{xy},\\; t = f_{yy}$ evaluated at $(a,b)$.',
  '<b>Compute discriminant:</b> $D = \\det(H_f) = rt - s^2 = f_{xx}f_{yy} - f_{xy}^2$.',
  '<b>Classify:</b> Use the table below. If $D = 0$, the test is inconclusive — test along curves through $(a,b)$ or inspect the sign of $f(a+h,b+k)-f(a,b)$.',
])}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Local Min -->
  <rect x="6" y="6" width="212" height="143" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="112" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Local Minimum</text>
  <ellipse cx="112" cy="78" rx="68" ry="36" fill="none" stroke="#86efac" stroke-width="1.5"/>
  <ellipse cx="112" cy="78" rx="44" ry="23" fill="none" stroke="#22c55e" stroke-width="1.5"/>
  <ellipse cx="112" cy="78" rx="20" ry="10" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
  <circle cx="112" cy="78" r="3" fill="#14532d"/>
  <text x="112" y="128" text-anchor="middle" font-size="10" font-weight="600" fill="#166534">D &gt; 0 and fₓₓ &gt; 0</text>
  <text x="112" y="142" text-anchor="middle" font-size="9" fill="#15803d">e.g. z = x² + y² (bowl up)</text>

  <!-- Local Max -->
  <rect x="234" y="6" width="212" height="143" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="340" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Local Maximum</text>
  <ellipse cx="340" cy="78" rx="68" ry="36" fill="none" stroke="#93c5fd" stroke-width="1.5"/>
  <ellipse cx="340" cy="78" rx="44" ry="23" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <ellipse cx="340" cy="78" rx="20" ry="10" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
  <circle cx="340" cy="78" r="3" fill="#1e3a8a"/>
  <text x="340" y="128" text-anchor="middle" font-size="10" font-weight="600" fill="#1e40af">D &gt; 0 and fₓₓ &lt; 0</text>
  <text x="340" y="142" text-anchor="middle" font-size="9" fill="#1d4ed8">e.g. z = −x² − y² (bowl down)</text>

  <!-- Saddle Point -->
  <rect x="462" y="6" width="212" height="143" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="568" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Saddle Point</text>
  <line x1="510" y1="44" x2="626" y2="112" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="626" y1="44" x2="510" y2="112" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <path d="M 526 42 Q 568 74 610 42" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <path d="M 526 114 Q 568 82 610 114" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <path d="M 508 56 Q 554 78 508 100" fill="none" stroke="#f97316" stroke-width="1.6"/>
  <path d="M 628 56 Q 582 78 628 100" fill="none" stroke="#f97316" stroke-width="1.6"/>
  <circle cx="568" cy="78" r="3.5" fill="#7f1d1d"/>
  <text x="568" y="128" text-anchor="middle" font-size="10" font-weight="600" fill="#991b1b">D &lt; 0</text>
  <text x="568" y="142" text-anchor="middle" font-size="9" fill="#b91c1c">e.g. z = x² − y² (hyperbolas)</text>
</svg>
</div>

${MATRIX('Second Derivative Test Summary', ['Condition', 'Hessian Definiteness', 'Classification at (a,b)'], [
  ['$D > 0,\\; f_{xx} > 0$', 'Positive definite', '<b>Strict local minimum</b>'],
  ['$D > 0,\\; f_{xx} < 0$', 'Negative definite', '<b>Strict local maximum</b>'],
  ['$D < 0$', 'Indefinite', '<b>Saddle point</b> (neither max nor min)'],
  ['$D = 0$', 'Semidefinite / singular', '<b>Inconclusive</b> — check $\\Delta f$ sign directly'],
])}

<h3 data-sec="Lagrange Multipliers">6. Constrained Extrema &amp; Lagrange Multipliers</h3>
${C('To optimize $f(x,y)$ subject to a smooth constraint $g(x,y) = c$ (with $\\nabla g \\neq \\mathbf{0}$), define the Lagrangian $\\mathcal{L}(x,y,\\lambda) = f(x,y) - \\lambda(g(x,y) - c)$ and solve $\\nabla f = \\lambda \\nabla g$, $g(x,y) = c$. For two constraints $g_1 = c_1, g_2 = c_2$, solve $\\nabla f = \\lambda \\nabla g_1 + \\mu \\nabla g_2$.')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 158" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mvf-larr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="mvf-larr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <!-- Level curves of f -->
  <ellipse cx="145" cy="88" rx="125" ry="58" fill="none" stroke="#cbd5e1" stroke-width="1.3"/>
  <ellipse cx="145" cy="88" rx="92" ry="42" fill="none" stroke="#93c5fd" stroke-width="1.5"/>
  <ellipse cx="145" cy="88" rx="56" ry="26" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="82" y="47" font-size="9.5" fill="#2563eb" font-weight="600">f = c (tangent)</text>

  <!-- Constraint curve g(x,y) = 0 -->
  <path d="M 210 18 Q 252 84 210 148" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <text x="234" y="28" font-size="10" fill="#15803d" font-weight="700">g(x,y) = 0</text>

  <!-- Optimal tangency point -->
  <circle cx="231" cy="70" r="4.5" fill="#0f172a"/>
  <text x="242" y="67" font-size="9.5" font-weight="700" fill="#0f172a">P*</text>

  <!-- Parallel gradients -->
  <line x1="231" y1="70" x2="294" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#mvf-larr1)"/>
  <text x="298" y="55" font-size="10" font-weight="700" fill="#dc2626">∇f</text>

  <line x1="231" y1="70" x2="274" y2="59" stroke="#16a34a" stroke-width="2.2" marker-end="url(#mvf-larr2)"/>
  <text x="266" y="80" font-size="10" font-weight="700" fill="#16a34a">∇g</text>

  <rect x="368" y="24" width="298" height="110" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.3"/>
  <text x="517" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Lagrange Tangency Condition</text>
  <text x="384" y="65" font-size="10" fill="#1e293b">At constrained extremum P*, level curve of f</text>
  <text x="384" y="81" font-size="10" fill="#1e293b">is tangent to g = 0 ⇒ normals are parallel:</text>
  <text x="517" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">∇f(P*) = λ ∇g(P*)</text>
  <text x="384" y="122" font-size="9.5" fill="#475569">Compact domain: compare all values at P* directly.</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Mixed Partial Derivative at Origin [JAM MA 2026 Q52 Archetype]',
  'Let $f(x,y) = 4x^2\\tan^{-1}\\!\\left(\\frac{y}{2x}\\right) + y^3\\tan^{-1}\\!\\left(\\frac{x}{4y^2}\\right)$ for $x \\neq 0$, and $0$ otherwise. Find $\\dfrac{\\partial}{\\partial y}\\!\\left(\\dfrac{\\partial f}{\\partial x}\\right)(0,0)$.',
  'First compute $f_x(0,y)$ by definition for $y \\neq 0$: $$f_x(0,y) = \\lim_{h\\to 0} \\frac{f(h,y) - f(0,y)}{h} = \\lim_{h\\to 0}\\left[4h\\tan^{-1}\\!\\left(\\frac{y}{2h}\\right) + y^3 \\frac{\\tan^{-1}(h/(4y^2))}{h}\\right] = 0 + y^3 \\cdot \\frac{1}{4y^2} = \\frac{y}{4}.$$ For $y=0$, $f_x(0,0) = \\lim_{h\\to 0} \\frac{0-0}{h} = 0$. Therefore $f_x(0,y) = \\frac{y}{4}$ for all $y$. Differentiating w.r.t. $y$ at $0$: $$f_{xy}(0,0) = \\lim_{k\\to 0}\\frac{f_x(0,k)-f_x(0,0)}{k} = \\frac{1}{4} = \\mathbf{0.25}.$$')}

${ex('2. Difference of Partials [JAM MA 2025 Q50 Archetype]',
  'Let $f(x,y) = \\dfrac{(x^2-y^2)xy}{x^2+y^2}$ for $(x,y)\\neq(0,0)$ and $0$ at $(0,0)$. Compute $f_y(1,0) - f_x(0,2)$.',
  'For $f_y(1,0)$: fix $x=1$, so $f(1,y) = \\frac{(1-y^2)y}{1+y^2}$, and $f(1,0)=0$. Then $$f_y(1,0) = \\lim_{k\\to 0}\\frac{f(1,k)-0}{k} = \\lim_{k\\to 0}\\frac{1-k^2}{1+k^2} = 1.$$ For $f_x(0,2)$: fix $y=2$, so $f(x,2) = \\frac{(x^2-4)(2x)}{x^2+4}$, and $f(0,2)=0$. Then $$f_x(0,2) = \\lim_{h\\to 0}\\frac{2(h^2-4)}{h^2+4} = -2.$$ Hence $f_y(1,0) - f_x(0,2) = 1 - (-2) = \\mathbf{3.00}$.')}

${ex('3. Parabolic Path Discontinuity [JAM MA 2025 Q31 Archetype]',
  'Analyze the limit and continuity at $(0,0)$ of $f(x,y) = \\dfrac{xy^2+y^5}{x^2+y^4}$ for $(x,y)\\neq(0,0)$, $f(0,0)=0$.',
  'Along any straight line $y = mx$: $f(x,mx) = \\frac{m^2 x^3 + m^5 x^5}{x^2 + m^4 x^4} = \\frac{x(m^2+m^5 x^2)}{1+m^4 x^2} \\to 0$ as $x \\to 0$. Along the parabola $x = my^2$: $$f(my^2, y) = \\frac{my^4 + y^5}{m^2 y^4 + y^4} = \\frac{m + y}{m^2 + 1} \\to \\frac{m}{m^2+1}.$$ Since this depends on $m$, the simultaneous limit at $(0,0)$ <b>DNE</b> and $f$ is <b>not continuous</b> (hence not differentiable) at $(0,0)$. However, $f_x(0,0)=f_y(0,0)=0$ exist.')}

${ex('4. Local Maximum of Exponential Product [JAM MA 2024 Q30 Archetype]',
  'Let $f(x,y) = 12xy e^{-(2x+3y-2)}$. Find the local maximum value $f(a,b)$.',
  'Compute first partials and set to $0$: $$f_x = 12y(1-2x)e^{-(2x+3y-2)} = 0, \\qquad f_y = 12x(1-3y)e^{-(2x+3y-2)} = 0.$$ The critical points are $(0,0)$ and $(a,b) = \\left(\\frac{1}{2}, \\frac{1}{3}\\right)$. Note $2a + 3b - 2 = 1 + 1 - 2 = 0$, so $e^0 = 1$. At $\\left(\\frac{1}{2}, \\frac{1}{3}\\right)$, $f_{xx} = -24b = -8 < 0$, $f_{yy} = -36a = -18 < 0$, $f_{xy} = 0$, so $D = (-8)(-18) = 144 > 0$. Thus $(a,b)$ is a local maximum with value $f\\!\\left(\\frac{1}{2},\\frac{1}{3}\\right) = 12\\left(\\frac{1}{2}\\right)\\left(\\frac{1}{3}\\right) e^0 = \\mathbf{2}$.')}

${ex('5. Parameter-Dependent Integral [JAM MA 2024 Q02 Archetype]',
  'For a $C^2$ function $g: \\mathbb{R}\\to\\mathbb{R}$, let $u_g(x,y) = \\dfrac{1}{y}\\int_{-y}^{y} g(x+t)\\,dt$ for $y > 0$. Express $\\frac{\\partial^2 u_g}{\\partial x^2}$ in terms of $u_g$ derivatives.',
  'Substitute $s = x+t$ so $u_g(x,y) = \\frac{1}{y}\\int_{x-y}^{x+y} g(s)\\,ds$, or simply rewrite $y u_g = \\int_{x-y}^{x+y} g(s)\\,ds$. Differentiating w.r.t. $x$: $y u_x = g(x+y) - g(x-y)$, and $y u_{xx} = g\'(x+y) - g\'(x-y)$. Differentiating w.r.t. $y$: $y u_y + u = g(x+y) + g(x-y)$, and differentiating again w.r.t. $y$: $y u_{yy} + 2 u_y = g\'(x+y) - g\'(x-y) = y u_{xx}$. Dividing by $y$: $$u_{xx} = u_{yy} + \\frac{2}{y}u_y.$$')}

${ex('6. Multiple Critical Points [JAM MA 2026 Q15 Archetype]',
  'Find and classify all critical points of $f(x,y) = (x^2-1)^2 + (y^2-1)^2$ on $\\mathbb{R}^2$.',
  'Setting $f_x = 4x(x^2-1) = 0$ and $f_y = 4y(y^2-1) = 0$ gives $3\\times 3 = 9$ critical points. The Hessian is diagonal: $H_f = \\operatorname{diag}(12x^2-4,\\; 12y^2-4)$.<br>• At $(\\pm 1, \\pm 1)$ (4 points): $H_f = \\operatorname{diag}(8, 8) \\implies$ <b>4 local (global) minima</b> with $f=0$.<br>• At $(0,0)$: $H_f = \\operatorname{diag}(-4,-4) \\implies$ <b>1 local maximum</b> with $f=2$.<br>• At $(0,\\pm 1)$ and $(\\pm 1, 0)$ (4 points): $D = (-4)(8) = -32 < 0 \\implies$ <b>4 saddle points</b> with $f=1$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the exam hall', [
  '<b>Limits:</b> Straight-line agreement never proves existence. Always test parabolas $x=my^2$, $y=mx^2$ or polar coordinates with a <b>uniform</b> bound in $\\theta$.',
  '<b>Piecewise partials:</b> Compute $f_x(0,y)$ and $f_y(x,0)$ directly from the limit definition; never trust formal differentiation at $(0,0)$.',
  '<b>Mixed partials:</b> $f_{xy} = f_{yx}$ requires Schwarz/Young hypotheses — verify continuity of $f_{xy}, f_{yx}$ before equating.',
  '<b>Gradient formula:</b> $D_{\\mathbf{u}}f = \\nabla f \\cdot \\mathbf{u}$ holds <b>only</b> when $f$ is differentiable at the point AND $\\|\\mathbf{u}\\| = 1$.',
  '<b>Extrema:</b> $D = rt - s^2 > 0, r > 0$ (min); $D > 0, r < 0$ (max); $D < 0$ (saddle); $D = 0$ (inconclusive, inspect $\\Delta f$ sign).',
  '<b>Lagrange multipliers:</b> Check both $\\nabla f = \\lambda \\nabla g$ and any boundary/singular points where $\\nabla g = \\mathbf{0}$.',
])}

{{CTA}}`
