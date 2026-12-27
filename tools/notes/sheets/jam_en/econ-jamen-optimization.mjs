import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Optimization: 1D & multivariable unconstrained extrema (Hessian test), constrained optimization (Lagrange multipliers, Bordered Hessian, Kuhn–Tucker / KKT conditions), Envelope Theorem, and Linear Programming (graphical corner-point method, Simplex tableau, Primal–Dual formulation, Weak/Strong Duality & Complementary Slackness).',
  refs: ['Knut Sydsæter & Peter Hammond — Essential Mathematics for Economic Analysis', 'Simon & Blume — Mathematics for Economists', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Unconstrained optimization (FOC, 1D & 2D Hessian SOC, global vs local extrema), equality-constrained Lagrange multipliers & Bordered Hessian, inequality-constrained Kuhn-Tucker (KKT) conditions, Envelope Theorem, Linear Programming (feasible region, corner points, Simplex tableau with slack/surplus/artificial variables, Primal-Dual conversion, Strong/Weak Duality, Complementary Slackness)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '12 (5 MCQ · 0 MSQ · 7 NAT)'],
  ['Weightage', 'Highest-NAT Mathematics unit (~5–6% of JAM EN)'],
  ['Top Subtopics', 'Linear Programming & Duality (7) · Constrained Lagrange/KKT (3) · Unconstrained (2)'],
  ['Frequent Traps', 'Global min vs local min on ℝ · Dual unbounded ⇒ Primal infeasible · Complementary slackness sign rules'],
])}

${MAP('Big-Picture Concept Map — Static Optimization & Linear Programming', `<svg id="opt-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="opt-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="150" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="83" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. Unconstrained</text>
  <text x="83" y="60" text-anchor="middle" font-size="8.8" fill="#0c4a6e">FOC: ∇f(x*) = 0</text>
  <text x="83" y="76" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Max: H is ND (fₓₓ&lt;0, |H|&gt;0)</text>
  <text x="83" y="92" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Min: H is PD (fₓₓ&gt;0, |H|&gt;0)</text>
  <text x="83" y="108" text-anchor="middle" font-size="8.6" fill="#0369a1">Saddle: |H| &lt; 0</text>

  <line x1="158" y1="74" x2="182" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#opt-arr)"/>

  <rect x="186" y="20" width="160" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="266" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">2. Constrained (NLP)</text>
  <text x="266" y="60" text-anchor="middle" font-size="8.8" fill="#14532d">Lagrange: ℒ = f + λ(c−g)</text>
  <text x="266" y="76" text-anchor="middle" font-size="8.8" fill="#14532d">Bordered Hessian |H̄|</text>
  <text x="266" y="92" text-anchor="middle" font-size="8.8" fill="#14532d">KKT: λ(c − g(x)) = 0</text>
  <text x="266" y="108" text-anchor="middle" font-size="8.6" fill="#15803d">λ = Shadow Price (∂V/∂c)</text>

  <line x1="346" y1="74" x2="370" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#opt-arr)"/>

  <rect x="374" y="20" width="144" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="446" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">3. Envelope Theorem</text>
  <text x="446" y="60" text-anchor="middle" font-size="8.8" fill="#78350f">V(a) = max f(x; a)</text>
  <text x="446" y="76" text-anchor="middle" font-size="8.8" fill="#78350f">dV/da = ∂ℒ/∂a | x*(a)</text>
  <text x="446" y="92" text-anchor="middle" font-size="8.8" fill="#78350f">Ignore indirect dx*/da!</text>
  <text x="446" y="108" text-anchor="middle" font-size="8.6" fill="#92400e">Hotelling · Shephard · Roy</text>

  <line x1="518" y1="74" x2="540" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#opt-arr)"/>

  <rect x="544" y="20" width="128" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="608" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">4. Linear Prog. (LP)</text>
  <text x="608" y="60" text-anchor="middle" font-size="8.8" fill="#4c1d95">Corner-Point Theorem</text>
  <text x="608" y="76" text-anchor="middle" font-size="8.8" fill="#4c1d95">Simplex (Slack/Artif.)</text>
  <text x="608" y="92" text-anchor="middle" font-size="8.8" fill="#4c1d95">Strong Duality: Z*=W*</text>
  <text x="608" y="108" text-anchor="middle" font-size="8.6" fill="#5b21b6">Comp. Slackness</text>
</svg>`, 'Unified optimization framework spanning unconstrained Hessian tests, Lagrange/KKT, Envelope Theorem, and Linear Programming duality.')}

<h3 data-sec="1. Unconstrained & Constrained (Lagrange / KKT) Optimization">1. Unconstrained, Lagrange &amp; KKT Conditions</h3>
${bento(
  span(6, F('2D Unconstrained Hessian Test', '$H = \\begin{pmatrix}f_{xx} & f_{xy}\\\\ f_{xy} & f_{yy}\\end{pmatrix},\\; |H| = f_{xx}f_{yy} - f_{xy}^2$', 'Max: $f_{xx} < 0, |H| > 0$; Min: $f_{xx} > 0, |H| > 0$; Saddle: $|H| < 0$')),
  span(6, F('2-Var Bordered Hessian (1 Constraint)', '$|\\bar H| = \\det\\begin{pmatrix}0 & g_x & g_y\\\\ g_x & \\mathcal{L}_{xx} & \\mathcal{L}_{xy}\\\\ g_y & \\mathcal{L}_{xy} & \\mathcal{L}_{yy}\\end{pmatrix}$', '<b>Max: $|\\bar H| > 0$</b>; <b>Min: $|\\bar H| < 0$</b> (opposite of 2D Hessian!)')),
  span(12, F('Kuhn–Tucker (KKT) Conditions for $\\max f(x)$ s.t. $g(x) \\le c,\\; x \\ge 0$', '$\\frac{\\partial \\mathcal{L}}{\\partial x_i} \\le 0,\\; x_i \\ge 0,\\; x_i\\frac{\\partial \\mathcal{L}}{\\partial x_i} = 0 \\quad;\\quad g(x) \\le c,\\; \\lambda \\ge 0,\\; \\lambda(c - g(x)) = 0$', 'If $f$ is concave and $g$ is convex (Slater condition), KKT conditions are <b>necessary AND sufficient</b> for a global max!'))
)}

<h3 data-sec="2. Linear Programming & Primal–Dual Duality">2. Linear Programming, Simplex &amp; Duality</h3>
${VS(
  'Primal LP (Canonical Max)',
  ['$\\max Z = c^T x$ subject to $Ax \\le b,\\; x \\ge 0$.', '<b>Fundamental Theorem of LP:</b> If a finite optimum exists, it is attained at a <b>corner point (BFS)</b> of the convex feasible polytope.', '<b>Simplex Tableau:</b> $\\le$ adds <b>slack</b> $+S_i$; $\\ge$ subtracts <b>surplus</b> $-S_i$ and adds <b>artificial</b> $+A_i$ (Big-M penalty).'],
  'Dual LP (Canonical Min)',
  ['$\\min W = b^T w$ subject to $A^T w \\ge c,\\; w \\ge 0$.', '<b>Weak Duality:</b> $c^T x \\le b^T w$ for ALL feasible $(x, w)$.', '<b>Strong Duality:</b> At optimum, <b>$Z^* = W^*$</b>! If Dual is <b>unbounded</b>, Primal MUST be <b>infeasible</b> (JAM EN 2023 Q03)!']
)}

<div style="margin:10px 0;">
<svg id="opt-lp" viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Graphical LP Feasible Region -->
  <g transform="translate(15,8)">
    <rect x="0" y="0" width="320" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Graphical LP: Max Z = −0.2x₁ + x₂ (JAM EN 2022 Q58)</text>
    <line x1="36" y1="108" x2="294" y2="108" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="108" x2="36" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- Feasible polygon -->
    <polygon points="36,108 36,52 106,68 176,108" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.6"/>
    <!-- Constraint lines -->
    <line x1="36" y1="52" x2="280" y2="108" stroke="#0284c7" stroke-width="1.5"/>
    <line x1="36" y1="28" x2="176" y2="108" stroke="#16a34a" stroke-width="1.5"/>
    <!-- Optimal corner (0, 14) -->
    <circle cx="36" cy="52" r="4" fill="#dc2626"/>
    <text x="44" y="48" font-size="8.5" font-weight="700" fill="#dc2626">Opt (0, 14) ⇒ Z* = 14</text>
    <text x="190" y="84" font-size="8" fill="#0284c7">2x₁ + 5x₂ = 70</text>
    <text x="136" y="54" font-size="8" fill="#166534">x₁ + x₂ = 20</text>
    <text x="296" y="112" font-size="8.5" fill="#334155">x₁</text>
    <text x="26" y="32" font-size="8.5" fill="#334155">x₂</text>
  </g>
  <!-- Right: Primal-Dual Possibility Table -->
  <g transform="translate(350,8)">
    <rect x="0" y="0" width="316" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">LP Duality &amp; Complementary Slackness (CS)</text>
    <text x="16" y="38" font-size="8.8" fill="#0f172a">• <b>Primal Optimal</b> ⇔ <b>Dual Optimal</b> (Z* = W*).</text>
    <text x="16" y="55" font-size="8.8" fill="#be123c">• <b>Dual Unbounded</b> ⇒ <b>Primal Infeasible</b> (S = ∅)!</text>
    <text x="16" y="72" font-size="8.8" fill="#be123c">• <b>Primal Unbounded</b> ⇒ <b>Dual Infeasible</b>!</text>
    <text x="16" y="92" font-size="8.8" font-weight="700" fill="#166534">• Complementary Slackness (FAST Dual Solve!):</text>
    <text x="24" y="106" font-size="8.5" fill="#14532d">1. If primal var xⱼ* &gt; 0 ⇒ j-th dual constraint is TIGHT (=).</text>
    <text x="24" y="119" font-size="8.5" fill="#14532d">2. If i-th primal constraint has SLACK (&lt;) ⇒ dual wᵢ* = 0!</text>
  </g>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="opt-env" viewBox="0 0 680 86" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="74" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Algebraic Shortcut Inequalities for Constrained NATs (Save 3 Minutes!)</text>
  <text x="26" y="44" font-size="8.9" fill="#0f172a">• <b>Cauchy–Schwarz:</b> (ax + by)² ≤ (a² + b²)(x² + y²)  ⇒ Instant max/min of linear objective on circles/ellipses!</text>
  <text x="26" y="64" font-size="8.9" fill="#0f172a">• <b>AM–GM Inequality:</b> a²x² + b²y² ≥ 2|ab·xy|  ⇒ Instant extrema of xy on ellipses like 9x² + 4y² ≤ 36!</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Two-Good Monopoly Unconstrained Maximization (JAM EN 2026 Q52)',
  'Maximize $\\pi(x, y) = 25x + 13y - 2.5x^2 - y^2 + xy - 10$.',
  'FOCs: $\\pi_x = 25 - 5x + y = 0 \\implies y = 5x - 25$; $\\pi_y = 13 - 2y + x = 0$.<br/>Substitute: $13 - 2(5x - 25) + x = 0 \\implies 63 - 9x = 0 \\implies x^* = 7,\\; y^* = 10$.<br/>SOC: $\\pi_{xx} = -5 < 0$, $|H| = (-5)(-2) - 1^2 = 9 > 0$ (strict global max).<br/>$\\pi(7, 10) = 175 + 130 - 122.5 - 100 + 70 - 10 =$ <b>142.5</b>.')}

${ex('2. Constrained Extrema on Circle &amp; Ellipse (JAM EN 2026 Q49 &amp; 2021 Q55)',
  '(a) Maximize $x + y$ s.t. $x^2 + y^2 = 2$. (b) Minimize $2xy$ s.t. $9x^2 + 4y^2 \\le 36$.',
  '(a) By Cauchy–Schwarz: $(x + y)^2 \\le (1^2 + 1^2)(x^2 + y^2) = 4 \\implies \\max(x+y) =$ <b>2</b> (at $x=y=1$).<br/>(b) By AM–GM: $36 \\ge 9x^2 + 4y^2 \\ge 2\\sqrt{36x^2 y^2} = 12|xy| \\implies |xy| \\le 3 \\implies \\min(2xy) =$ <b>−6</b> (at $3x = -2y$).')}

${ex('3. Finding Dual Optimal Solution via Complementary Slackness (JAM EN 2021 Q22)',
  'Primal: $\\min x_1 + 5x_2 + 2x_3$ s.t. $x_1 - x_2 \\le 1$, $x_1 + x_2 + x_3 \\ge 3$, $x_i \\ge 0$. Given optimal $x^* = (1, 0, 2)$, find dual optimum $(\\lambda_1^*, \\lambda_2^*)$.',
  'Write constraints as $\\ge$: $-x_1 + x_2 \\ge -1$ (dual $\\lambda_1 \\ge 0$) and $x_1 + x_2 + x_3 \\ge 3$ (dual $\\lambda_2 \\ge 0$).<br/>Dual constraints for $x_1, x_3 > 0$ MUST be tight: $-\\lambda_1 + \\lambda_2 = 1$ (from $x_1$) and $\\lambda_2 = 2$ (from $x_3$).<br/>Solve immediately: $\\lambda_2^* = 2$ and $\\lambda_1^* = 1$! Verify $Z^* = 1 + 0 + 4 = 5 = -1(1) + 3(2) = W^*$.')}

${ex('4. Optimal Basic Feasible Solution Parameter (JAM EN 2021 Q56)',
  'Maximize $Z = x_1 + 2x_2 + 3x_3$ s.t. $2x_1 - x_2 + x_3 = 9$, $x_1 + 2x_2 - \\beta x_3 = 1$, $x_i \\ge 0$. If $x_1, x_3$ form the optimal BFS with $Z^* = 7$, find $\\beta$.',
  'Non-basic variable $x_2 = 0$. So $2x_1 + x_3 = 9$ and $x_1 + 3x_3 = 7$.<br/>Subtract: $5x_3 = 5 \\implies x_3 = 1$, $x_1 = 4$.<br/>Plug into second constraint: $4 + 0 - \\beta(1) = 1 \\implies \\beta =$ <b>3</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>Global vs Local Min (JAM EN 2023 Q59):</b> For a quartic $f(x) = x^4 + 2x^3 + kx^2 - k$, ALWAYS check ALL roots of $f\'(x) = 0$ — the other local minimum may be strictly lower (the true global minimum)!',
  '<b>Bordered Hessian sign flip:</b> For 1 constraint in 2 variables, $|\\bar H| > 0$ is a <b>Maximum</b> and $|\\bar H| < 0$ is a <b>Minimum</b>.',
  '<b>Complementary Slackness</b> solves every JAM EN LP dual question in under 30 seconds: positive primal variable $\\implies$ tight dual constraint; slack primal constraint $\\implies$ zero dual variable.',
  'If the dual LP is <b>unbounded</b>, the primal feasible set MUST be <b>empty (infeasible)</b>.',
])}
{{CTA}}`
