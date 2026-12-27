import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Differential Calculus: limits (L-Hopital, standard e-limits), continuity & greatest-integer discontinuities, differentiability & logarithmic differentiation, multivariable limits (two-path test), partial derivatives & differentiability, level curves, Implicit Function Theorem (comparative statics), and Homogeneous Functions & Euler Theorem.',
  refs: ['Knut Sydsæter & Peter Hammond — Essential Mathematics for Economic Analysis', 'Simon & Blume — Mathematics for Economists', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Limits & L-Hopital rule, continuity & greatest-integer [t] discontinuities, 1D differentiability (modulus/trig corners, logarithmic differentiation), multivariable limits & path dependence, partial derivatives & Schwarz theorem, level curves & gradient, Implicit Function Theorem & total differentials (comparative statics), homogeneous & homothetic functions, Euler theorem',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '14 (5 MCQ · 6 MSQ · 3 NAT)'],
  ['Weightage', 'Highest-MSQ Mathematics chapter (~5–6% of JAM EN)'],
  ['Top Subtopics', 'Limits & 1D Differentiation (7) · Partial Derivatives & 2D Limits (4) · Implicit & Homogeneous (3)'],
  ['Frequent Traps', '2D partials can exist even when f is discontinuous! · Logarithmic diff for x^(g(x)) · [g(x)] endpoint discontinuity'],
])}

${MAP('Big-Picture Concept Map — Single & Multivariable Differential Calculus', `<svg id="dc-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="dc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="152" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="84" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. 1D Limits &amp; Diff.</text>
  <text x="84" y="60" text-anchor="middle" font-size="8.8" fill="#0c4a6e">L'Hôpital (0/0, ∞/∞)</text>
  <text x="84" y="76" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Continuity &amp; [g(x)]</text>
  <text x="84" y="92" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Chain &amp; Log Diff</text>
  <text x="84" y="108" text-anchor="middle" font-size="8.6" fill="#0369a1">Modulus corners |x|</text>

  <line x1="160" y1="74" x2="184" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#dc-arr)"/>

  <rect x="188" y="20" width="160" height="108" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="268" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">2. Multivariable (ℝ²)</text>
  <text x="268" y="60" text-anchor="middle" font-size="8.8" fill="#881337">2-Path Limit Test</text>
  <text x="268" y="76" text-anchor="middle" font-size="8.8" fill="#881337">Partials fₓ, fᵧ at (0,0)</text>
  <text x="268" y="92" text-anchor="middle" font-size="8.8" fill="#881337">Total Diff: df = ∇f·dx</text>
  <text x="268" y="108" text-anchor="middle" font-size="8.6" fill="#be123c">Level Curves f(x,y)=c</text>

  <line x1="348" y1="74" x2="372" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#dc-arr)"/>

  <rect x="376" y="20" width="144" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="448" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">3. Implicit Functions</text>
  <text x="448" y="60" text-anchor="middle" font-size="8.8" fill="#14532d">F(x, y) = 0</text>
  <text x="448" y="76" text-anchor="middle" font-size="8.8" fill="#14532d">dy/dx = −Fₓ / Fᵧ</text>
  <text x="448" y="92" text-anchor="middle" font-size="8.8" fill="#14532d">Comparative Statics</text>
  <text x="448" y="108" text-anchor="middle" font-size="8.6" fill="#15803d">∂P*/∂I via D(P,I)=S</text>

  <line x1="520" y1="74" x2="542" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#dc-arr)"/>

  <rect x="546" y="20" width="126" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="609" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">4. Homogeneous</text>
  <text x="609" y="60" text-anchor="middle" font-size="8.8" fill="#4c1d95">f(tx,ty) = tᵏ f(x,y)</text>
  <text x="609" y="76" text-anchor="middle" font-size="8.8" fill="#4c1d95">Euler: xfₓ+yfᵧ = kf</text>
  <text x="609" y="92" text-anchor="middle" font-size="8.8" fill="#4c1d95">Partials: deg (k−1)</text>
  <text x="609" y="108" text-anchor="middle" font-size="8.6" fill="#5b21b6">Homothetic: g(f)</text>
</svg>`, 'Complete calculus roadmap for JAM EN: 1D limits, 2D continuity vs differentiability traps, implicit comparative statics, and Euler theorem.')}

<h3 data-sec="1. Single-Variable Limits, Continuity & Differentiation">1. Limits, Continuity &amp; Differentiation Rules</h3>
${bento(
  span(6, F('Standard Indeterminate Limits', '$\\lim_{x\\to\\infty}\\left(1+\\frac{a}{x}\\right)^{bx} = e^{ab} \\;;\\; \\lim_{x\\to 0}\\frac{\\sin x}{x} = 1 \\;;\\; \\lim_{x\\to 0}\\frac{e^x-1}{x}=1$', 'L\'Hôpital applies ONLY to $0/0$ or $\\infty/\\infty$')),
  span(6, F('Logarithmic Differentiation', '$y = u(x)^{v(x)} \\implies y\' = u^v\\left(v\'\\ln u + v\\frac{u\'}{u}\\right)$', 'Essential for $x^{ex}$, $x^x$, $(\\sin x)^x$!')),
  span(12, F('Continuity &amp; Differentiability Hierarchy (1D)', 'Differentiable $\\implies$ Continuous (converse FALSE: $|x|$ at $0$). &nbsp;|&nbsp; $[g(x)]$ jumps whenever $g(x) \\in \\mathbb{Z}$!', 'For $f(x) = |x| + |\\sin x|$ on $(-\\pi/2, \\pi/2)$: continuous everywhere, NOT differentiable at $x = 0$'))
)}

<h3 data-sec="2. Multivariable Limits, Partials & Differentiability">2. Multivariable Continuity vs Partial Derivatives (MSQ Favorite!)</h3>
${C('In $\\mathbb{R}^2$, the existence of partial derivatives $f_x(0,0)$ and $f_y(0,0)$ does <b>NOT</b> imply continuity or differentiability at $(0,0)$!')}

<div style="margin:10px 0;">
<svg id="dc-imply" viewBox="0 0 680 116" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="dc-arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#166534"/>
    </marker>
  </defs>
  <rect x="10" y="6" width="660" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Multivariable Implication Chain (Memorize for JAM EN MSQs!)</text>
  <rect x="24" y="38" width="144" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="96" y="57" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">C¹ (Partials Cont.)</text>
  <text x="96" y="72" text-anchor="middle" font-size="8.2" fill="#14532d">Sufficient condition</text>

  <line x1="168" y1="60" x2="206" y2="60" stroke="#166534" stroke-width="1.6" marker-end="url(#dc-arr2)"/>

  <rect x="210" y="38" width="136" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="278" y="57" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">Differentiable</text>
  <text x="278" y="72" text-anchor="middle" font-size="8.2" fill="#0c4a6e">Linear approx holds</text>

  <line x1="346" y1="50" x2="394" y2="42" stroke="#166534" stroke-width="1.5" marker-end="url(#dc-arr2)"/>
  <line x1="346" y1="70" x2="394" y2="78" stroke="#166534" stroke-width="1.5" marker-end="url(#dc-arr2)"/>

  <rect x="398" y="28" width="256" height="30" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="526" y="47" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400e">Continuous at (a,b)  (Does NOT imply Partials!)</text>

  <rect x="398" y="64" width="256" height="30" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
  <text x="526" y="83" text-anchor="middle" font-size="8.8" font-weight="700" fill="#9f1239">All Directional / Partial Derivs Exist (Does NOT imply Cont!)</text>
</svg>
</div>

${STEPS('Two-Path Test for 2D Limits at (0,0)', [
  'Test along lines $y = mx$: if the limit depends on $m$, the limit <b>does NOT exist</b> (discontinuous!).',
  'Test along parabolas $y = kx^2$ (classic JAM EN 2024 Q38: $f(x,y) = \\frac{x^2 y}{x^4 + y^2}$ gives $0$ along EVERY line $y=mx$, yet gives $\\frac{k}{1+k^2} \\neq 0$ along $y = kx^2$ $\\implies$ discontinuous!).',
  'Compute partials at $(0,0)$ directly from the limit definition: $f_x(0,0) = \\lim_{h\\to 0}\\frac{f(h,0)-f(0,0)}{h}$ and $f_y(0,0) = \\lim_{k\\to 0}\\frac{f(0,k)-f(0,0)}{k}$.',
])}

<h3 data-sec="3. Implicit Functions, Comparative Statics & Homogeneous Functions">3. Implicit Functions &amp; Homogeneous Functions</h3>
${bento(
  span(6, F('Implicit Function Theorem', '$F(x, y) = 0 \\implies \\frac{dy}{dx} = -\\frac{F_x}{F_y} \\quad (F_y \\neq 0)$', 'For $D(P, I) = S(P, A)$: $\\frac{\\partial P^*}{\\partial I} = \\frac{-D_I}{D_P - S_P}$')),
  span(6, F('Homogeneous Function (Degree k)', '$f(tx, ty) = t^k f(x, y) \\quad (\\forall t > 0)$', 'Ratios of equal-degree polynomials are degree $0$!')),
  span(12, F("Euler's Theorem (1st & 2nd Order)", '$x f_x + y f_y = k\\,f(x, y) \\quad;\\quad x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = k(k-1)f(x, y)$', 'Partial derivatives $f_x, f_y$ of a degree-$k$ homogeneous function are homogeneous of degree <b>$k - 1$</b>'))
)}

<div style="margin:10px 0;">
<svg id="dc-comp" viewBox="0 0 680 100" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="88" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Comparative Statics via Implicit Differentiation (JAM EN 2022 Q36)</text>
  <text x="26" y="45" font-size="9" fill="#0f172a">Equilibrium: f(P, I) − g(P, A) = 0, with f(P) &lt; 0 (downward D), g(P) &gt; 0 (upward S) ⇒ Denominator (f(P) − g(P)) &lt; 0.</text>
  <text x="26" y="64" font-size="9" font-weight="700" fill="#0369a1">• ∂P*/∂I = −f(I) / (f(P) − g(P))  ⇒ Same sign as f(I) (positive for normal good!)</text>
  <text x="26" y="81" font-size="9" font-weight="700" fill="#7c3aed">• ∂P*/∂A = +g(A) / (f(P) − g(P)) ⇒ Opposite sign to g(A) (supply rise lowers P*!)</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="dc-level" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Level Curve Check (JAM EN 2023 Q05)</text>
  <text x="26" y="44" font-size="9" fill="#0f172a">A curve g(x, y) = c₀ is a <b>level curve</b> of f(x, y) iff f(x, y) reduces to a CONSTANT when g(x, y) = c₀ is substituted!</text>
  <text x="26" y="64" font-size="9" fill="#166534">Example: In f(x,y) = √(x²+y²) − (x²+y²) + 2, setting x²+y² = 6 gives √6 − 6 + 2 = const ⇒ YES, it is a level curve!</text>
  <text x="26" y="79" font-size="8.6" fill="#475569">Gradient ∇f = (fₓ, fᵧ) is ALWAYS perpendicular (orthogonal) to the level curve at every point.</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Chain Rule Evaluation (JAM EN 2026 Q50)',
  'Find $f\'(2)$ for $f(x) = (3x^3 + 2x^2 + x + 1)^2$.',
  'Let $u(x) = 3x^3 + 2x^2 + x + 1$. Then $u(2) = 24 + 8 + 2 + 1 = 35$, and $u\'(x) = 9x^2 + 4x + 1 \\implies u\'(2) = 36 + 8 + 1 = 45$.<br/>$f\'(2) = 2\\,u(2)\\,u\'(2) = 2(35)(45) =$ <b>3150</b>.')}

${ex('2. Logarithmic Differentiation (JAM EN 2025 Q51)',
  'Find $dy/dx$ at $x = 1$ for $y = x^{ex}$.',
  'Take natural log: $\\ln y = ex\\ln x$. Differentiate: $\\frac{y\'}{y} = e\\left(\\ln x + x\\cdot\\frac{1}{x}\\right) = e(\\ln x + 1)$.<br/>At $x = 1$, $y(1) = 1^e = 1$ and $\\ln 1 = 0$, so $y\'(1) = 1 \\cdot e(0 + 1) = e \\approx$ <b>2.72</b>.')}

${ex('3. Greatest-Integer Function Discontinuities (JAM EN 2023 Q46)',
  'Find the number of points of discontinuity of $f(x) = [x^2 - 3x + 2]$ on $x \\in [0, 4]$.',
  'Let $g(x) = x^2 - 3x + 2 = (x - 1.5)^2 - 0.25$.<br/>• On $[0, 1.5]$: $g$ decreases strictly from $2$ to $-0.25$. At $x = 0$, $g(0)=2$ and $g(0^+) < 2 \\implies$ discontinuous at $x=0$ (1), plus integer crossings $g=1, 0$ (2).<br/>• On $[1.5, 4]$: $g$ increases strictly from $-0.25$ to $6$, hitting integers $0, 1, 2, 3, 4, 5, 6$ (7 points, including $x=4$ since $g(4^-)<6$).<br/>Total points of discontinuity $= 1 + 2 + 7 =$ <b>10</b>.')}

${ex('4. Path-Dependent 2D Limit with Zero Partials (JAM EN 2024 Q38)',
  'For $f(x,y) = \\frac{x^2 y}{x^4 + y^2}$ ($(x,y)\\neq(0,0)$) and $f(0,0)=0$, check continuity, directional derivatives, and partial derivatives at $(0,0)$.',
  'Along every line $y = mx$: $f(x, mx) = \\frac{mx^3}{x^4 + m^2 x^2} = \\frac{mx}{x^2 + m^2} \\to 0$. All directional derivatives &amp; partials exist: $f_x(0,0) = f_y(0,0) = 0$.<br/>Along parabola $y = x^2$: $f(x, x^2) = \\frac{x^4}{2x^4} = \\frac{1}{2} \\neq 0$. Thus $f$ is <b>NOT continuous</b> (and hence NOT differentiable) at $(0,0)$!')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'For $f(x,y) = \\frac{x^2 y}{x^4+y^2}$ at $(0,0)$: partials &amp; all directional derivatives exist, yet $f$ is <b>discontinuous</b> (check $y = x^2$!).',
  'For $y = u(x)^{v(x)}$, ALWAYS take $\\ln y = v(x)\\ln u(x)$ first.',
  'Second derivative via implicit differentiation ($x^3 + 3y^2 = 4$): differentiate $3x^2 + 6yy\' = 0$ once more to get $6x + 6(y\')^2 + 6yy\'\' = 0$.',
  'Homogeneous test: plug $(tx, ty)$ and check if $t^k$ factors out cleanly; remember $\\ln(x/y)$ is homogeneous of degree $0$, while $\\ln(x) + \\ln(y)$ is NOT homogeneous!',
  'On $[a, b]$, $[g(x)]$ is discontinuous at endpoint $a$ if $g(a) \\in \\mathbb{Z}$ and $g$ decreases immediately to the right of $a$.',
])}
{{CTA}}`
