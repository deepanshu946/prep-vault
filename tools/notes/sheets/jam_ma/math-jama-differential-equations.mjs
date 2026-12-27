import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Mathematics revision sheet for Ordinary Differential Equations — covering first-order methods, exactness & integrating factors, orthogonal trajectories, Wronskian, variation of parameters, and Cauchy–Euler equations.',
  refs: ['Simmons — Differential Equations with Applications', 'Boyce & DiPrima — Elementary Differential Equations', 'IIT JAM MA PYQs (2016–2026)'],
  scope: 'Separable, homogeneous, exact, integrating factors, linear, Bernoulli, Clairaut, orthogonal trajectories, Picard–Lindelöf, 2nd-order linear ODEs, Wronskian, Abel identity, undetermined coefficients, variation of parameters, Cauchy–Euler',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '62 total (39 1st-order · 23 2nd-order)'],
  ['Question split', '34 MCQ · 7 MSQ · 21 NAT'],
  ['Top NAT picks', 'Exactness params, Bernoulli IVP, Cauchy–Euler'],
  ['Top traps', 'Missing IF, resonance factor x, |φ′(1)| sign'],
])}

${MAP('Big-Picture ODE Concept Map', `<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="de-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="6" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="27" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Ordinary Differential Equations</text>

  <line x1="290" y1="38" x2="170" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#de-map-arr)"/>
  <line x1="390" y1="38" x2="510" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#de-map-arr)"/>

  <rect x="30" y="64" width="280" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="170" y="82" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">1st-Order ODEs (39 PYQs · 63%)</text>

  <rect x="370" y="64" width="280" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="510" y="82" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">2nd-Order Linear ODEs (23 PYQs · 37%)</text>

  <line x1="90" y1="92" x2="70" y2="108" stroke="#0284c7" stroke-width="1"/>
  <line x1="170" y1="92" x2="170" y2="108" stroke="#0284c7" stroke-width="1"/>
  <line x1="250" y1="92" x2="270" y2="108" stroke="#0284c7" stroke-width="1"/>

  <rect x="10" y="109" width="118" height="30" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="69" y="128" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">Separable &amp; Homog.</text>

  <rect x="134" y="109" width="90" height="30" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="179" y="128" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">Exact &amp; IF</text>

  <rect x="230" y="109" width="102" height="30" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="281" y="128" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">Linear / Bernoulli</text>

  <line x1="430" y1="92" x2="410" y2="108" stroke="#d97706" stroke-width="1"/>
  <line x1="510" y1="92" x2="510" y2="108" stroke="#d97706" stroke-width="1"/>
  <line x1="590" y1="92" x2="610" y2="108" stroke="#d97706" stroke-width="1"/>

  <rect x="352" y="109" width="110" height="30" rx="5" fill="#fffbeb" stroke="#d97706"/>
  <text x="407" y="128" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="600">Wronskian &amp; CF</text>

  <rect x="468" y="109" width="98" height="30" rx="5" fill="#fffbeb" stroke="#d97706"/>
  <text x="517" y="128" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="600">PI: UC &amp; VoP</text>

  <rect x="572" y="109" width="98" height="30" rx="5" fill="#fffbeb" stroke="#d97706"/>
  <text x="621" y="128" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="600">Cauchy–Euler</text>
</svg>`, 'JAM MA splits ODE questions roughly 63% first-order and 37% second-order linear.')}

<h3 data-sec="1. First-Order ODEs: Separable, Homogeneous & Autonomous">1. First-Order ODEs: Separable, Homogeneous &amp; Autonomous</h3>
${C('Always classify a first-order ODE before integrating. A 10-second structural check prevents wasted algebra during the exam.')}
${bento(
  span(6, F('Variables Separable', '$\\frac{dy}{dx} = g(x)h(y) \\implies \\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C$', 'Check equilibrium solutions $h(y_0)=0$ separately')),
  span(6, F('Reducible to Separable', '$\\frac{dy}{dx} = f(ax + by + c)$', 'Substitute $v = ax + by + c \\implies \\frac{dv}{dx} = a + b f(v)$')),
  span(6, F('Homogeneous ODE', '$\\frac{dy}{dx} = F\\!\\left(\\frac{y}{x}\\right)$', 'Set $y = vx \\implies v + x\\frac{dv}{dx} = F(v)$')),
  span(6, F('Non-Homog. to Homog.', '$\\frac{dy}{dx} = \\frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$', 'Shift origin to intersection $(h,k)$ if $a_1 b_2 \\neq a_2 b_1$')),
)}

${key('For autonomous equations $\\frac{dy}{dx} = f(y)$, never solve explicitly if the question only asks for $\\lim_{x\\to\\pm\\infty}\\varphi(x)$ or monotonicity. Just find the equilibria $f(y)=0$ and draw the phase line sign chart!')}

<div style="margin:10px 0">
<svg viewBox="0 0 680 142" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="de-ph-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="142" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="16" y="22" fill="#0f172a" font-size="11" font-weight="700">Autonomous Phase Line &amp; Solution Curves: dy/dx = (y − 1)(y − 3)  [JAM 2025 q14]</text>

  <!-- Left: Phase line -->
  <line x1="80" y1="126" x2="80" y2="34" stroke="#334155" stroke-width="2" marker-end="url(#de-ph-arr)"/>
  <text x="80" y="30" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">y</text>

  <circle cx="80" cy="56" r="4.5" fill="#dc2626"/>
  <text x="96" y="59" fill="#dc2626" font-size="9.5" font-weight="700">y = 3 (unstable)</text>
  <line x1="80" y1="50" x2="80" y2="41" stroke="#dc2626" stroke-width="2" marker-end="url(#de-ph-arr)"/>

  <text x="64" y="79" text-anchor="end" fill="#0369a1" font-size="9" font-weight="600">y′ &lt; 0</text>
  <line x1="80" y1="68" x2="80" y2="88" stroke="#0369a1" stroke-width="2" marker-end="url(#de-ph-arr)"/>

  <circle cx="80" cy="100" r="4.5" fill="#16a34a"/>
  <text x="96" y="103" fill="#16a34a" font-size="9.5" font-weight="700">y = 1 (stable)</text>
  <line x1="80" y1="118" x2="80" y2="108" stroke="#16a34a" stroke-width="2" marker-end="url(#de-ph-arr)"/>
  <text x="64" y="116" text-anchor="end" fill="#16a34a" font-size="9" font-weight="600">y′ &gt; 0</text>

  <!-- Right: Curves -->
  <line x1="250" y1="122" x2="640" y2="122" stroke="#64748b" stroke-width="1.2" marker-end="url(#de-ph-arr)"/>
  <text x="648" y="125" fill="#334155" font-size="9.5" font-weight="700">x</text>
  <line x1="390" y1="126" x2="390" y2="34" stroke="#64748b" stroke-width="1.2" marker-end="url(#de-ph-arr)"/>
  <text x="396" y="40" fill="#334155" font-size="9.5">y</text>

  <!-- Asymptotes -->
  <line x1="255" y1="56" x2="635" y2="56" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5,4"/>
  <text x="255" y="51" fill="#dc2626" font-size="9">y = 3</text>
  <line x1="255" y1="100" x2="635" y2="100" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="5,4"/>
  <text x="255" y="95" fill="#16a34a" font-size="9">y = 1</text>

  <!-- Solution curve through (0,2) -->
  <path d="M 255 59 C 330 60, 365 68, 390 78 C 415 88, 460 97, 635 98" fill="none" stroke="#0284c7" stroke-width="2.4"/>
  <circle cx="390" cy="78" r="3.8" fill="#0f172a"/>
  <text x="402" y="74" fill="#0f172a" font-size="9" font-weight="700">φ(0) = 2</text>
  <text x="505" y="90" fill="#0284c7" font-size="9" font-weight="600">lim x→+∞ φ(x) = 1</text>
  <text x="275" y="72" fill="#0284c7" font-size="9" font-weight="600">lim x→−∞ φ(x) = 3</text>
</svg>
</div>

<h3 data-sec="2. Exact Equations & Integrating Factors">2. Exact Equations &amp; Integrating Factors</h3>
${DEF('Exact Differential Equation', 'The equation $M(x,y)\\,dx + N(x,y)\\,dy = 0$ is <strong>exact</strong> on a simply connected domain if there exists a potential function $w(x,y)$ such that $dw = M\\,dx + N\\,dy$. Equivalently: $\\dfrac{\\partial M}{\\partial y} = \\dfrac{\\partial N}{\\partial x}$.')}

${bento(
  span(12, F('General Solution of Exact ODE', '$w(x,y) = \\int M\\,dx\\; (y\\text{ const.}) + \\int \\left(\\text{terms in } N \\text{ free of } x\\right) dy = C$', 'Differentiate $w$ to verify $w_x = M,\\; w_y = N$')),
)}

${T(['Case', 'Condition', 'Integrating Factor (IF)'], [
  ['IF of $x$ alone', '$\\frac{1}{N}\\!\\left(M_y - N_x\\right) = f(x)$', '$\\mu(x) = e^{\\int f(x)\\,dx}$'],
  ['IF of $y$ alone', '$\\frac{1}{M}\\!\\left(N_x - M_y\\right) = g(y)$', '$\\mu(y) = e^{\\int g(y)\\,dy}$'],
  ['Homogeneous', '$M,N$ homog. & $Mx + Ny \\neq 0$', '$\\mu = \\frac{1}{Mx + Ny}$'],
  ['$y f(xy)dx + x g(xy)dy$', '$Mx - Ny \\neq 0$', '$\\mu = \\frac{1}{Mx - Ny}$'],
  ['Power form', '$x^a y^b(my\\,dx + nx\\,dy) + x^c y^d(py\\,dx + qx\\,dy)=0$', '$\\mu = x^h y^k$ (solve $h,k$)'],
])}

<div style="margin:10px 0">
<svg viewBox="0 0 680 124" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="de-if-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="124" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <rect x="14" y="42" width="128" height="40" rx="6" fill="#0f172a"/>
  <text x="78" y="59" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">M dx + N dy = 0</text>
  <text x="78" y="73" text-anchor="middle" fill="#94a3b8" font-size="9">Compute My and Nx</text>

  <line x1="142" y1="62" x2="174" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#de-if-arr)"/>

  <rect x="176" y="42" width="110" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="231" y="66" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="700">My = Nx ?</text>

  <!-- Yes path -->
  <line x1="231" y1="42" x2="231" y2="22" stroke="#16a34a" stroke-width="1.5"/>
  <line x1="231" y1="22" x2="338" y2="22" stroke="#16a34a" stroke-width="1.5" marker-end="url(#de-if-arr)"/>
  <text x="242" y="17" fill="#16a34a" font-size="9" font-weight="700">YES</text>
  <rect x="340" y="8" width="150" height="28" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="415" y="26" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="700">Exact: Integrate w(x,y) = C</text>

  <!-- No path -->
  <line x1="286" y1="62" x2="338" y2="62" stroke="#dc2626" stroke-width="1.5" marker-end="url(#de-if-arr)"/>
  <text x="303" y="56" fill="#dc2626" font-size="9" font-weight="700">NO</text>

  <rect x="340" y="42" width="150" height="40" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="415" y="59" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="700">(My − Nx)/N = f(x) ?</text>
  <text x="415" y="73" text-anchor="middle" fill="#78350f" font-size="9">or (Nx − My)/M = g(y) ?</text>

  <line x1="490" y1="62" x2="522" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#de-if-arr)"/>
  <rect x="524" y="42" width="142" height="40" rx="6" fill="#f1f5f9" stroke="#64748b"/>
  <text x="595" y="59" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="700">Multiply by μ</text>
  <text x="595" y="73" text-anchor="middle" fill="#475569" font-size="9">Re-check exactness</text>

  <line x1="415" y1="82" x2="415" y2="96" stroke="#64748b" stroke-width="1.2"/>
  <rect x="340" y="96" width="326" height="20" rx="4" fill="#fff1f2" stroke="#e11d48"/>
  <text x="503" y="110" text-anchor="middle" fill="#9f1239" font-size="9" font-weight="600">MSQ fact: If μ is an IF and w is potential, then μ·F(w) is ALSO an IF! [JAM 2025 q32]</text>
</svg>
</div>

${trap('In MSQ questions on integrating factors (like JAM 2025 q32 & 2026 q35), remember: integrating factors are <strong>never unique</strong>. If $\\mu(x,y)$ is an IF with potential $w(x,y)$, then $\\mu \\cdot F(w)$ is also an IF for any differentiable function $F$.')}

<h3 data-sec="3. Linear, Bernoulli & Clairaut Equations">3. Linear, Bernoulli &amp; Clairaut Equations</h3>
${bento(
  span(6, F('1st-Order Linear ODE', '$\\frac{dy}{dx} + P(x)y = Q(x)$', 'IF $= e^{\\int P(x)\\,dx}$; sol: $y\\cdot\\text{IF} = \\int Q(x)\\cdot\\text{IF}\\,dx + C$')),
  span(6, F('Bernoulli Equation', '$\\frac{dy}{dx} + P(x)y = Q(x)y^n$', 'Divide by $y^n$, set $v = y^{1-n}$ $\\implies$ linear in $v$')),
  span(6, F('Clairaut’s Equation', '$y = px + f(p),\\quad p = \\frac{dy}{dx}$', 'General sol: $y = Cx + f(C)$; singular sol: eliminate $p$ from $x + f\'(p)=0$')),
  span(6, F('Exact Inspection Forms', '$d(xy) = ydx + xdy$', '$d\\!\\left(\\frac{y}{x}\\right) = \\frac{xdy-ydx}{x^2},\\; d\\!\\left(\\tan^{-1}\\!\\frac{y}{x}\\right) = \\frac{xdy-ydx}{x^2+y^2}$')),
)}

${key('For Bernoulli with fractional power like $y\' - 2ye^x = 2e^x\\sqrt{y}$ (JAM 2025 q33), set $v = y^{1-1/2} = \\sqrt{y}$. Then $2v\' - 2e^x v = 2e^x$, which reduces to a trivial first-order linear ODE!')}

<h3 data-sec="4. Orthogonal Trajectories & Existence-Uniqueness">4. Orthogonal Trajectories &amp; Existence–Uniqueness</h3>
${STEPS('Finding Orthogonal Trajectories (OT)', [
  'Differentiate the given one-parameter family $F(x,y,c)=0$ with respect to $x$ and <strong>eliminate $c$</strong> to get $f(x,y,y\') = 0$.',
  'Replace $y\'$ with $-\\frac{1}{y\'}$ (Cartesian) or $\\frac{dr}{d\\theta}$ with $-r^2\\frac{d\\theta}{dr}$ (Polar).',
  'Solve the new ODE. The family of solutions intersects every member of the original family at $90^\\circ$.',
])}

<div style="margin:10px 0">
<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="0" y="0" width="680" height="128" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="16" y="20" fill="#0f172a" font-size="11" font-weight="700">Orthogonal Trajectories: Concentric Circles x² + y² = c² vs Radial Lines y = mx</text>
  <!-- Center (180, 72) -->
  <line x1="80" y1="72" x2="280" y2="72" stroke="#94a3b8" stroke-width="1"/>
  <line x1="180" y1="26" x2="180" y2="120" stroke="#94a3b8" stroke-width="1"/>
  <circle cx="180" cy="72" r="20" fill="none" stroke="#0284c7" stroke-width="1.6"/>
  <circle cx="180" cy="72" r="36" fill="none" stroke="#0284c7" stroke-width="1.6"/>
  <line x1="120" y1="108" x2="240" y2="36" stroke="#d97706" stroke-width="1.5"/>
  <line x1="128" y1="32" x2="232" y2="112" stroke="#d97706" stroke-width="1.5"/>
  <rect x="206" y="50" width="6" height="6" transform="rotate(-31 209 53)" fill="none" stroke="#0f172a" stroke-width="1"/>
  <text x="217" y="45" fill="#0f172a" font-size="8.5" font-weight="700">90°</text>

  <!-- Right: rule box -->
  <rect x="330" y="34" width="330" height="78" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="348" y="54" fill="#0369a1" font-size="10" font-weight="700">Cartesian rule:  dy/dx  →  − dx/dy</text>
  <text x="348" y="72" fill="#92400e" font-size="10" font-weight="700">Polar rule:        dr/dθ  →  − r² dθ/dr</text>
  <text x="348" y="92" fill="#475569" font-size="9.2">Self-orthogonal family: confocal parabolas y² = 4a(x + a)</text>
  <text x="348" y="105" fill="#475569" font-size="9.2">and confocal conics x²/(a²+λ) + y²/(b²+λ) = 1.</text>
</svg>
</div>

${NCERT('<strong>Picard–Lindelöf Theorem:</strong> For the IVP $y\' = f(x,y),\\; y(x_0) = y_0$, if $f$ and $\\partial f/\\partial y$ are continuous on a rectangle $R$ containing $(x_0, y_0)$, then a <strong>unique</strong> solution exists on some interval $|x - x_0| < h$.')}

<h3 data-sec="5. Second-Order Linear ODEs & Wronskian">5. Second-Order Linear ODEs &amp; Wronskian</h3>
${C('For $y\'\' + p(x)y\' + q(x)y = r(x)$, the general solution is $y = y_c + y_p$, where $y_c = C_1 y_1 + C_2 y_2$ solves the homogeneous equation and $y_p$ is any particular solution.')}
${bento(
  span(6, F('Wronskian', '$W(y_1, y_2) = y_1 y_2\' - y_2 y_1\'$', '$W \\neq 0 \\iff$ linearly independent solutions')),
  span(6, F('Abel’s Identity', '$W(x) = W(x_0)\\,\\exp\\!\\left(-\\int_{x_0}^x p(t)\\,dt\\right)$', 'Either $W \\equiv 0$ everywhere or $W \\neq 0$ everywhere')),
)}

${T(['Roots of Auxiliary Eq. $m^2 + am + b = 0$', 'Complementary Function $y_c$'], [
  ['Real &amp; distinct: $m_1 \\neq m_2$', '$y_c = C_1 e^{m_1 x} + C_2 e^{m_2 x}$'],
  ['Real &amp; repeated: $m_1 = m_2 = m$', '$y_c = (C_1 + C_2 x) e^{mx}$'],
  ['Complex conjugate: $\\alpha \\pm i\\beta$', '$y_c = e^{\\alpha x}(C_1 \\cos\\beta x + C_2 \\sin\\beta x)$'],
])}

<div style="margin:10px 0">
<svg viewBox="0 0 680 130" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="0" y="0" width="680" height="130" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="16" y="20" fill="#0f172a" font-size="11" font-weight="700">2nd-Order Constant-Coefficient Response Regimes: y″ + ay′ + by = 0</text>
  <line x1="44" y1="88" x2="430" y2="88" stroke="#64748b" stroke-width="1.2"/>
  <line x1="44" y1="118" x2="44" y2="30" stroke="#64748b" stroke-width="1.2"/>
  <text x="436" y="91" fill="#334155" font-size="9">x</text>
  <text x="38" y="34" text-anchor="end" fill="#334155" font-size="9">y</text>

  <!-- Overdamped (green) -->
  <path d="M 44 40 Q 120 74, 420 86" fill="none" stroke="#16a34a" stroke-width="2"/>
  <!-- Critically damped (amber) -->
  <path d="M 44 40 Q 85 82, 420 87" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Underdamped (blue) -->
  <path d="M 44 40 C 70 60, 82 114, 110 112 C 138 110, 152 66, 180 70 C 208 74, 224 98, 255 96 C 286 94, 305 83, 420 88" fill="none" stroke="#0284c7" stroke-width="2.2"/>

  <!-- Legend -->
  <rect x="458" y="36" width="204" height="76" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <line x1="472" y1="54" x2="496" y2="54" stroke="#16a34a" stroke-width="2.2"/>
  <text x="504" y="57" fill="#166534" font-size="9.5" font-weight="600">Overdamped (Δ &gt; 0)</text>
  <line x1="472" y1="74" x2="496" y2="74" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5,3"/>
  <text x="504" y="77" fill="#92400e" font-size="9.5" font-weight="600">Critically damped (Δ = 0)</text>
  <line x1="472" y1="94" x2="496" y2="94" stroke="#0284c7" stroke-width="2.2"/>
  <text x="504" y="97" fill="#0369a1" font-size="9.5" font-weight="600">Underdamped (Δ &lt; 0)</text>
</svg>
</div>

<h3 data-sec="6. Particular Integrals: Undetermined Coefficients & Variation of Parameters">6. Particular Integrals: Undetermined Coefficients &amp; Variation of Parameters</h3>
${T(['RHS Term $r(x)$', 'Trial $y_p$ (if NOT in $y_c$)', 'Operator $1/f(D)$ Shortcut'], [
  ['$e^{ax}$', '$A e^{ax}$', '$\\frac{e^{ax}}{f(a)}$ (if $f(a)\\neq 0$)'],
  ['$\\sin(bx)$ or $\\cos(bx)$', '$A\\cos bx + B\\sin bx$', 'Replace $D^2 \\to -b^2$'],
  ['Polynomial $P_n(x)$', '$A_n x^n + \\cdots + A_0$', 'Expand $[f(D)]^{-1}$ in powers of $D$'],
  ['$e^{ax} V(x)$', 'Shift rule', '$e^{ax}\\frac{1}{f(D+a)}V(x)$'],
])}

${bento(
  span(12, F('Variation of Parameters (for ANY $r(x)$)', '$y_p(x) = -y_1\\int \\frac{y_2 r(x)}{W}\\,dx + y_2\\int \\frac{y_1 r(x)}{W}\\,dx$', 'Here $y\'\' + p(x)y\' + q(x)y = r(x)$ MUST have leading coefficient $1$!')),
)}
${trap('Always check for <strong>resonance</strong> in Undetermined Coefficients: if $e^{ax}$ is already a root of multiplicity $k$ in $y_c$, multiply the trial $y_p$ by $x^k$! Also divide through by the coefficient of $y\'\'$ before applying Variation of Parameters.')}

<h3 data-sec="7. Cauchy–Euler (Equidimensional) Equations">7. Cauchy–Euler (Equidimensional) Equations</h3>
${DEF('Cauchy–Euler Equation', 'A linear ODE of the form $x^2 y\'\' + ax y\' + by = g(x)$ ($x > 0$). Substitute $x = e^t$ ($t = \\ln x$) to convert it into a <strong>constant-coefficient</strong> linear ODE in $t$.')}
${bento(
  span(6, F('Operator Substitution', '$x\\frac{dy}{dx} = Dy,\\quad x^2\\frac{d^2y}{dx^2} = D(D-1)y$', 'Here $D = \\frac{d}{dt}$')),
  span(6, F('Indicial Equation', '$m(m-1) + am + b = 0$', 'Roots give $x^{m_1}, x^{m_2}$ (or $x^m\\ln x$ if repeated)')),
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="de-eu-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="96" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <rect x="16" y="20" width="210" height="56" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="121" y="42" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">x-domain (x &gt; 0)</text>
  <text x="121" y="60" text-anchor="middle" fill="#78350f" font-size="9.5">x²y″ + axy′ + by = g(x)</text>

  <line x1="226" y1="48" x2="294" y2="48" stroke="#0284c7" stroke-width="2" marker-end="url(#de-eu-arr)"/>
  <text x="260" y="40" text-anchor="middle" fill="#0369a1" font-size="9" font-weight="700">x = eᵗ</text>

  <rect x="296" y="20" width="210" height="56" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="401" y="42" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="700">t-domain (t = ln x)</text>
  <text x="401" y="60" text-anchor="middle" fill="#0c4a6e" font-size="9.5">[D(D−1) + aD + b]y = g(eᵗ)</text>

  <line x1="506" y1="48" x2="544" y2="48" stroke="#0284c7" stroke-width="2" marker-end="url(#de-eu-arr)"/>
  <rect x="546" y="20" width="118" height="56" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="605" y="42" text-anchor="middle" fill="#166534" font-size="10" font-weight="700">Back-substitute</text>
  <text x="605" y="60" text-anchor="middle" fill="#14532d" font-size="9.5">eᵗ → x,  t → ln x</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Exactness Parameters [JAM MA 2026 q45 · NAT]',
  'If $(y^3 + \\alpha xy^4 - 5x + \\cos 2y)dx + (3xy^2 + 20x^2 y^3 + \\beta x \\sin 2y)dy = 0$ is exact, find $\\alpha + \\beta$.',
  'Compute $M_y = 3y^2 + 4\\alpha xy^3 - 2\\sin 2y$ and $N_x = 3y^2 + 40xy^3 + \\beta\\sin 2y$.<br>For exactness, $M_y = N_x \\implies 4\\alpha = 40 \\implies \\alpha = 10$, and $\\beta = -2$.<br>Therefore $\\alpha + \\beta = 10 + (-2) = \\mathbf{8.0}$.')}

${ex('2. Bernoulli Equation IVP [JAM MA 2026 q18 · MCQ]',
  'Solve $(\\cos x)\\frac{dy}{dx} - y = 2y^2(\\sin x - 1)\\cos x$ with $\\phi(0) = \\frac{1}{2}$ and find $\\phi(\\pi/4)$.',
  'Divide by $y^2\\cos x$: $y^{-2}y\' - (\\sec x)y^{-1} = 2(\\sin x - 1)$. Set $v = y^{-1}$ so $v\' = -y^{-2}y\'$:<br>$v\' + (\\sec x)v = 2(1 - \\sin x)$. IF $= e^{\\int \\sec x\\,dx} = \\sec x + \\tan x$.<br>Note $(\\sec x + \\tan x)(1 - \\sin x) = \\cos x$. Integrating gives $v(\\sec x + \\tan x) = 2\\sin x + C$.<br>At $x=0$, $v=2 \\implies C = 2$. At $x=\\pi/4$: $v(\\sqrt{2}+1) = \\sqrt{2}+2 \\implies y = \\phi(\\pi/4) = \\frac{\\sqrt{2}+1}{\\sqrt{2}+2} = \\mathbf{\\frac{1}{\\sqrt{2}}}$.')}

${ex('3. Orthogonal Trajectories [JAM MA 2026 q16 · MCQ]',
  'Find the orthogonal trajectories of $y = -3x - 3 + me^x$.',
  'Differentiate: $y\' = -3 + me^x = y + 3x$ (since $me^x = y + 3x + 3$).<br>Replace $y\' \\to -\\frac{dx}{dy}$: $\\frac{dx}{dy} + \\frac{1}{y+3x} = 0$, or solve $\\frac{dy}{dx} = -\\frac{1}{y+3x}$.<br>Let $u = y + 3x$: $u\' = 3 - \\frac{1}{u} = \\frac{3u-1}{u}$, which is separable and integrates directly to $3x + y + \\frac{1}{3}\\ln|3u-1| = C$.')}

${ex('4. 2nd-Order Linear with Resonance [JAM MA 2026 q51 · NAT]',
  'Given $y(x) = C_1 e^{-x} + C_2 e^{2x} + \\alpha x e^{-x}$ is the general solution of $y\'\' + \\beta y\' + \\gamma y = -e^{-x}$, find $\\alpha(\\beta + \\gamma)$.',
  'Roots of $m^2 + \\beta m + \\gamma = 0$ are $-1$ and $2$, so $(m+1)(m-2) = m^2 - m - 2 = 0 \\implies \\beta = -1,\\; \\gamma = -2$.<br>Substitute $y_p = \\alpha x e^{-x}$: $y_p\' = \\alpha(1-x)e^{-x}$, $y_p\'\' = \\alpha(x-2)e^{-x}$.<br>$y_p\'\' - y_p\' - 2y_p = -3\\alpha e^{-x} = -e^{-x} \\implies \\alpha = \\frac{1}{3}$.<br>Thus $\\alpha(\\beta + \\gamma) = \\frac{1}{3}(-1 - 2) = \\mathbf{-1.0}$.')}

${ex('5. 1st-Order Linear ODE [JAM MA 2025 q56 · NAT]',
  'Let $\\varphi$ solve $y\' + 2xy = 2 + 4x^2$ with $\\varphi(0) = 0$. Find $\\varphi(2)$.',
  'Notice by inspection that $y = 2x$ gives $y\' + 2xy = 2 + 4x^2$! Also $\\varphi(0) = 0$.<br>By uniqueness, $\\varphi(x) = 2x$ (no integration needed!). Hence $\\varphi(2) = \\mathbf{4.00}$.')}

${ex('6. Cauchy–Euler BVP [JAM MA 2025 q55 · NAT]',
  'Solve $x^2 y\'\' - xy\' + y = 6x\\ln x$ with $\\varphi(1)=-3$, $\\varphi(e)=0$. Find $|\\varphi\'(1)|$.',
  'Set $x = e^t$: $[D(D-1) - D + 1]y = (D-1)^2 y = 6t e^t$.<br>CF: $(C_1 + C_2 t)e^t$. PI: $\\frac{1}{(D-1)^2}(6te^t) = e^t\\frac{1}{D^2}(6t) = t^3 e^t$.<br>So $\\varphi(x) = x(C_1 + C_2\\ln x + (\\ln x)^3)$. From $\\varphi(1)=-3 \\implies C_1=-3$. From $\\varphi(e)=0 \\implies -3 + C_2 + 1 = 0 \\implies C_2 = 2$.<br>Thus $\\varphi\'(1) = C_1 + C_2 = -3 + 2 = -1 \\implies |\\varphi\'(1)| = \\mathbf{1.00}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check if an ODE is <strong>exact</strong> ($M_y = N_x$) before trying any substitution; memorize the 4 standard IF rules.',
  'Always inspect linear ODEs for a trivial polynomial solution (like $y = 2x$ in JAM 2025 q56) to save 3 minutes.',
  'In Bernoulli equations, substitute $v = y^{1-n}$ and watch the sign of $v\'$.',
  'For autonomous ODEs, draw the phase line directly — never integrate if only limits/stability are asked.',
  'In Variation of Parameters, normalize the coefficient of $y\'\'$ to $1$ before plugging into $W$.',
  'For Cauchy–Euler equations, remember $x^2 y\'\' = D(D-1)y$ (NOT $D^2 y$) where $D = d/dt$, $t = \\ln x$.',
])}

{{CTA}}`
