import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Differential & Difference Equations: 1st-order ODEs (separable, homogeneous, exact, linear integrating factor, Bernoulli), geometric families of curves, 1st & 2nd-order linear difference equations (characteristic roots, stability conditions, cobweb & multiplier-accelerator models).',
  refs: ['Alpha C. Chiang — Fundamental Methods of Mathematical Economics', 'Knut Sydsæter & Peter Hammond — Essential Mathematics for Economic Analysis', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'First-order ODEs (separable, homogeneous y/x, exact M dx + N dy = 0, linear integrating factor, Bernoulli equation), forming ODEs from curve families, dynamic stability of continuous ODEs, first-order linear difference equations (cobweb model, telescoping products), second-order difference equations (distinct/repeated/complex roots), stability conditions (|r| < 1)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '7 (5 MCQ · 0 MSQ · 2 NAT)'],
  ['Weightage', 'Clean, formula-driven Math unit (~3% of JAM EN)'],
  ['Top Subtopics', '1st-Order ODEs: Exact, Homogeneous & Bernoulli (5) · 1st & 2nd-Order Difference Eqs (2)'],
  ['Frequent Traps', 'Bernoulli substitution v = y^(1−n) · Repeated root (A + Bn)rⁿ · Discrete stability |b| < 1 vs continuous a < 0'],
])}

${MAP('Big-Picture Concept Map — Continuous (ODE) vs Discrete (Difference) Dynamics', `<svg id="de-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="de-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="18" width="212" height="112" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="114" y="39" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Continuous Time: ODEs</text>
  <text x="114" y="57" text-anchor="middle" font-size="8.8" fill="#0c4a6e">• Separable: g(y)dy = f(x)dx</text>
  <text x="114" y="73" text-anchor="middle" font-size="8.8" fill="#0c4a6e">• Homogeneous: y = vx</text>
  <text x="114" y="89" text-anchor="middle" font-size="8.8" fill="#0c4a6e">• Exact: ∂M/∂y = ∂N/∂x</text>
  <text x="114" y="105" text-anchor="middle" font-size="8.8" fill="#0c4a6e">• Linear (IF) &amp; Bernoulli (yⁿ)</text>
  <text x="114" y="121" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0369a1">Stable iff Re(r) &lt; 0</text>

  <line x1="220" y1="74" x2="256" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#de-arr)"/>

  <rect x="260" y="18" width="206" height="112" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="363" y="39" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Discrete Time: Diff. Eqs</text>
  <text x="363" y="57" text-anchor="middle" font-size="8.8" fill="#14532d">• 1st Order: y(t+1) = ay(t) + c</text>
  <text x="363" y="73" text-anchor="middle" font-size="8.8" fill="#14532d">• Telescoping: xₙ = f(n)x(n−1)</text>
  <text x="363" y="89" text-anchor="middle" font-size="8.8" fill="#14532d">• 2nd Order: r² + a₁r + a₂ = 0</text>
  <text x="363" y="105" text-anchor="middle" font-size="8.8" fill="#14532d">• Repeated root: (A + Bn)rⁿ</text>
  <text x="363" y="121" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Stable iff |r| &lt; 1</text>

  <line x1="466" y1="74" x2="496" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#de-arr)"/>

  <rect x="500" y="18" width="172" height="112" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="586" y="39" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Econ Dynamics</text>
  <text x="586" y="59" text-anchor="middle" font-size="8.8" fill="#78350f">• Solow k̇ = sf(k)−(n+δ)k</text>
  <text x="586" y="76" text-anchor="middle" font-size="8.8" fill="#78350f">• Cobweb Price Cycle</text>
  <text x="586" y="93" text-anchor="middle" font-size="8.8" fill="#78350f">• Harrod–Domar Yₜ</text>
  <text x="586" y="110" text-anchor="middle" font-size="8.8" fill="#78350f">• Samuelson Multiplier</text>
</svg>`, 'Parallel structure of continuous differential equations and discrete difference equations with their stability thresholds.')}

<h3 data-sec="1. Five Types of First-Order ODEs">1. Five Types of First-Order ODEs</h3>
${MATRIX(['ODE Type', 'Standard Form', 'Solution Method'], [
  ['<b>1. Separable</b>', '$\\frac{dy}{dx} = f(x)\\,g(y)$', 'Separate &amp; integrate: $\\int \\frac{dy}{g(y)} = \\int f(x)\\,dx + C$.'],
  ['<b>2. Homogeneous</b>', '$\\frac{dy}{dx} = F\\!\\left(\\frac{y}{x}\\right)$', 'Substitute $y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$; becomes separable in $(v, x)$!'],
  ['<b>3. Exact</b>', '$M(x,y)\\,dx + N(x,y)\\,dy = 0$', 'Exact iff <b>$\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$</b>. Solution: $\\int M\\,dx + \\int (\\text{terms in } N \\text{ free of } x)\\,dy = C$.'],
  ['<b>4. Linear 1st Order</b>', '$\\frac{dy}{dx} + P(x)y = Q(x)$', 'Integrating Factor $\\mu(x) = e^{\\int P(x)\\,dx}$; solution $y\\,\\mu(x) = \\int Q(x)\\,\\mu(x)\\,dx + C$.'],
  ['<b>5. Bernoulli</b>', '$\\frac{dy}{dx} + P(x)y = Q(x)\\,y^n$', 'Divide by $y^n$ and substitute <b>$v = y^{1-n}$</b> ($\\frac{dv}{dx} = (1-n)y^{-n}\\frac{dy}{dx}$) $\\implies$ Linear in $v$!'],
])}

<h3 data-sec="2. Difference Equations (1st & 2nd Order)">2. Linear Difference Equations &amp; Stability</h3>
${bento(
  span(6, F('1st-Order Linear Difference Eq.', '$y_{t+1} = a\\,y_t + c \\implies y_t = (y_0 - y^*)a^t + y^*$', 'Particular eq. $y^* = \\frac{c}{1-a}$ ($a\\neq 1$); if $a=1$, $y_t = y_0 + ct$')),
  span(6, F('2nd-Order Characteristic Equation', '$y_{n+2} + a_1 y_{n+1} + a_2 y_n = 0 \\implies r^2 + a_1 r + a_2 = 0$', 'Distinct: $A r_1^n + B r_2^n$; Repeated: $(A + Bn)r^n$')),
  span(12, F('Stability & Oscillation Rules for $y_t = A\\,b^t + y^*$', '$|b| < 1$: <b>Convergent</b> &nbsp;|&nbsp; $|b| > 1$: <b>Divergent</b> &nbsp;|&nbsp; $b > 0$: <b>Monotonic</b> &nbsp;|&nbsp; $b < 0$: <b>Oscillatory</b> (alternating sign!)', 'For 2nd order: globally stable iff BOTH roots satisfy $|r_1| < 1$ and $|r_2| < 1$'))
)}

<div style="margin:10px 0;">
<svg id="de-stab" viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Panel 1: 0 < b < 1 -->
  <g transform="translate(12,8)">
    <rect x="0" y="0" width="156" height="128" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <text x="78" y="16" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">0 &lt; b &lt; 1</text>
    <line x1="18" y1="78" x2="142" y2="78" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <path d="M24,30 Q62,68 136,76" fill="none" stroke="#16a34a" stroke-width="2"/>
    <text x="78" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Monotonic</text>
    <text x="78" y="116" text-anchor="middle" font-size="8.2" fill="#475569">Convergent</text>
  </g>
  <!-- Panel 2: -1 < b < 0 -->
  <g transform="translate(178,8)">
    <rect x="0" y="0" width="156" height="128" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <text x="78" y="16" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">−1 &lt; b &lt; 0</text>
    <line x1="18" y1="62" x2="142" y2="62" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <polyline points="24,28 46,88 68,42 90,76 112,54 134,66" fill="none" stroke="#0284c7" stroke-width="2"/>
    <text x="78" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0369a1">Damped Oscillation</text>
    <text x="78" y="116" text-anchor="middle" font-size="8.2" fill="#475569">Convergent Cobweb</text>
  </g>
  <!-- Panel 3: b > 1 -->
  <g transform="translate(344,8)">
    <rect x="0" y="0" width="156" height="128" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <text x="78" y="16" text-anchor="middle" font-size="9" font-weight="700" fill="#be123c">b &gt; 1</text>
    <line x1="18" y1="84" x2="142" y2="84" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <path d="M24,80 Q92,76 136,28" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="78" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#be123c">Monotonic</text>
    <text x="78" y="116" text-anchor="middle" font-size="8.2" fill="#475569">Divergent</text>
  </g>
  <!-- Panel 4: b < -1 -->
  <g transform="translate(510,8)">
    <rect x="0" y="0" width="158" height="128" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <text x="79" y="16" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">b &lt; −1</text>
    <line x1="18" y1="62" x2="144" y2="62" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <polyline points="24,58 46,68 68,50 90,78 112,38 134,90" fill="none" stroke="#d97706" stroke-width="2"/>
    <text x="79" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">Explosive Oscillation</text>
    <text x="79" y="116" text-anchor="middle" font-size="8.2" fill="#475569">Divergent Cobweb</text>
  </g>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="de-cobweb" viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Cobweb Model &amp; Forming ODEs from Curve Families (JAM EN 2024 Q29)</text>
  <text x="26" y="45" font-size="8.9" fill="#0f172a">• <b>Cobweb Model:</b> Qᵈ(t) = α − βP(t), Qˢ(t) = −γ + δP(t−1) ⇒ P(t) = −(δ/β)P(t−1) + (α+γ)/β; stable iff <b>δ &lt; β</b> (flatter D than S)!</text>
  <text x="26" y="64" font-size="8.9" fill="#0f172a">• <b>Circle Family (center on Y-axis, radius 3):</b> x² + (y − c)² = 9 ⇒ differentiate: x + (y−c)y′ = 0 ⇒ y − c = −x/y′.</text>
  <text x="26" y="80" font-size="8.9" font-weight="700" fill="#166534">  Substitute back: x² + (x/y′)² = 9 ⇒ x²(1 + (y′)²) = 9(y′)²!</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="de-roots" viewBox="0 0 680 86" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="74" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Quick Checklist: Exact vs Homogeneous vs Bernoulli Recognition</text>
  <text x="26" y="44" font-size="8.9" fill="#0f172a">• Same total polynomial degree in M(x,y) and N(x,y)? ⇒ Try <b>Exact (Mᵧ = Nₓ)</b> first, then <b>Homogeneous (y = vx)</b>!</text>
  <text x="26" y="64" font-size="8.9" fill="#0f172a">• Form y′ + P(x)y = Q(x)yⁿ (n ≠ 0, 1)? ⇒ <b>Bernoulli</b>: set v = y¹⁻ⁿ to convert to linear ODE immediately!</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Bernoulli ODE with Initial Value (JAM EN 2021 Q54)',
  'Solve $\\frac{dy}{dx} + y = y^2$ ($y > 0$) with $y(\\ln 2) = 1/3$. Find $y(\\ln 3)$.',
  'Divide by $y^2$: $y^{-2}y\' + y^{-1} = 1$. Set $v = y^{-1} \\implies -v\' + v = 1 \\implies v\' - v = -1$.<br/>Integrating factor $e^{-x}$: $(v e^{-x})\' = -e^{-x} \\implies v e^{-x} = e^{-x} + C \\implies v = 1 + Ce^x \\implies y = \\frac{1}{1 + Ce^x}$.<br/>$y(\\ln 2) = \\frac{1}{1 + 2C} = \\frac{1}{3} \\implies C = 1$. Hence $y(\\ln 3) = \\frac{1}{1 + 3} =$ <b>0.25</b>.')}

${ex('2. Telescoping First-Order Difference Equation (JAM EN 2021 Q45)',
  'Given $x_n = \\left(\\frac{n+1}{n}\\right)x_{n-1}$ ($n \\ge 1$) with $x_0 = 2$. Find $x_{100} - x_{50}$.',
  'Unroll the recurrence: $x_n = \\frac{n+1}{n}\\cdot\\frac{n}{n-1}\\cdots\\frac{2}{1}\\,x_0 = (n + 1)\\,x_0 = 2(n + 1)$.<br/>$x_{100} - x_{50} = 2(101) - 2(51) = 202 - 102 =$ <b>100</b>.')}

${ex('3. Second-Order Difference Equation with Repeated Root (JAM EN 2022 Q16)',
  'Solve $y_{n+2} - 4y_{n+1} + 4y_n = 0$ with $y_0 = 1$ and $y_1 = 4$.',
  'Characteristic equation: $r^2 - 4r + 4 = (r - 2)^2 = 0 \\implies r = 2$ (repeated root).<br/>General solution: $y_n = (A + Bn)2^n$.<br/>$y_0 = A = 1$; $y_1 = (1 + B)2 = 4 \\implies B = 1$. Solution: <b>$y_n = (1 + n)2^n$</b>.')}

${ex('4. Exact Differential Equation (JAM EN 2021 Q08)',
  'Classify and solve $(3x^2 y + y^3)\\,dx + (x^3 + 3xy^2)\\,dy = 0$.',
  'Check exactness: $\\frac{\\partial M}{\\partial y} = 3x^2 + 3y^2$ and $\\frac{\\partial N}{\\partial x} = 3x^2 + 3y^2$. Equal $\\implies$ <b>Exact ODE</b>!<br/>Integrate: $\\int (3x^2 y + y^3)\\,dx = x^3 y + xy^3 = C$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'Always test <b>exactness</b> ($M_y = N_x$) first — it takes 5 seconds and solves the ODE in one line!',
  'For homogeneous ODEs like $x\\,dy/dx = y\\ln(y/x)$ (JAM EN 2023 Q16), set $v = y/x$ so $x\\,dv/dx = v(\\ln v - 1)$.',
  'For 2nd-order difference equations with repeated root $r$, ALWAYS multiply the second constant by $n$: $(A + Bn)r^n$.',
  'Remember the stability divide: continuous $y(t) = A e^{rt}$ converges iff $r < 0$; discrete $y_t = A r^t$ converges iff $|r| < 1$.',
])}
{{CTA}}`
