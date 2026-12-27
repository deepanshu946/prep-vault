import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Integral Calculus: standard indefinite & definite integrals, substitution, integration by parts (LIATE), Leibniz integral rule, area between curves, improper integrals, and economic applications (Consumer & Producer Surplus, Total Cost/Revenue from MC/MR, Present Value of continuous income streams, Gini coefficient).',
  refs: ['Knut Sydsæter & Peter Hammond — Essential Mathematics for Economic Analysis', 'Alpha C. Chiang — Fundamental Methods of Mathematical Economics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Indefinite & definite integrals, Fundamental Theorem of Calculus, substitution & integration by parts (LIATE), symmetry & King property, Leibniz rule for differentiating under the integral sign, area between curves, improper integrals, economic applications (CS, PS, capital formation, continuous present value, Lorenz curve & Gini coefficient)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '6 (1 MCQ · 0 MSQ · 5 NAT)'],
  ['Weightage', 'Pure NAT-heavy Math unit (~2–3% of JAM EN)'],
  ['Top Subtopics', 'Substitution & By-Parts (3) · Area Between Curves (2) · Consumer Surplus Integration (1)'],
  ['Frequent Traps', 'Change limits immediately on u-substitution · Area = ∫(upper − lower)dx · CS = ∫P(q)dq − P*Q*'],
])}

${MAP('Big-Picture Concept Map — Integral Calculus & Economic Applications', `<svg id="ic-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ic-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="154" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="85" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. Core Techniques</text>
  <text x="85" y="60" text-anchor="middle" font-size="8.8" fill="#0c4a6e">u-Substitution</text>
  <text x="85" y="76" text-anchor="middle" font-size="8.8" fill="#0c4a6e">By Parts (LIATE)</text>
  <text x="85" y="92" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Partial Fractions</text>
  <text x="85" y="108" text-anchor="middle" font-size="8.6" fill="#0369a1">Algebraic Factoring</text>

  <line x1="162" y1="74" x2="186" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ic-arr)"/>

  <rect x="190" y="20" width="156" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="268" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">2. Definite Properties</text>
  <text x="268" y="60" text-anchor="middle" font-size="8.8" fill="#14532d">FTC: ∫f′ = F(b) − F(a)</text>
  <text x="268" y="76" text-anchor="middle" font-size="8.8" fill="#14532d">Even / Odd Symmetry</text>
  <text x="268" y="92" text-anchor="middle" font-size="8.8" fill="#14532d">Leibniz Rule (d/dx ∫)</text>
  <text x="268" y="108" text-anchor="middle" font-size="8.6" fill="#15803d">Improper ∫(0→∞) e⁻ʳᵗ</text>

  <line x1="346" y1="74" x2="370" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ic-arr)"/>

  <rect x="374" y="20" width="142" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="445" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">3. Geometry &amp; Area</text>
  <text x="445" y="60" text-anchor="middle" font-size="8.8" fill="#78350f">Find Intersections</text>
  <text x="445" y="76" text-anchor="middle" font-size="8.8" fill="#78350f">∫(y(top) − y(bot)) dx</text>
  <text x="445" y="92" text-anchor="middle" font-size="8.8" fill="#78350f">Lorenz Curve Area</text>
  <text x="445" y="108" text-anchor="middle" font-size="8.6" fill="#92400e">Gini = 1 − 2∫L(p)dp</text>

  <line x1="516" y1="74" x2="538" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ic-arr)"/>

  <rect x="542" y="20" width="130" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="607" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">4. Econ Integrals</text>
  <text x="607" y="60" text-anchor="middle" font-size="8.8" fill="#4c1d95">Consumer Surplus</text>
  <text x="607" y="76" text-anchor="middle" font-size="8.8" fill="#4c1d95">Producer Surplus</text>
  <text x="607" y="92" text-anchor="middle" font-size="8.8" fill="#4c1d95">TC = FC + ∫MC dQ</text>
  <text x="607" y="108" text-anchor="middle" font-size="8.6" fill="#5b21b6">PV = ∫R(t)e⁻ʳᵗ dt</text>
</svg>`, 'Core integration methods linked directly to geometric area, Leibniz differentiation, and economic surplus & discounting.')}

<h3 data-sec="1. Integration Techniques & Definite Properties">1. Core Formulas, By Parts &amp; Leibniz Rule</h3>
${bento(
  span(6, F('Integration by Parts (LIATE)', '$\\int u\\,dv = uv - \\int v\\,du$', 'Choose $u$ by <b>L</b>og, <b>I</b>nv-trig, <b>A</b>lg, <b>T</b>rig, <b>E</b>xp')),
  span(6, F('Classic Exponential Integral', '$\\int u\\,e^u\\,du = (u - 1)e^u + C$', 'Also $\\int e^x[f(x)+f\'(x)]dx = e^x f(x) + C$')),
  span(12, F('Leibniz Rule (Differentiating Under Integral)', '$\\frac{d}{dx}\\int_{a(x)}^{b(x)} f(t)\\,dt = f(b(x))\\,b\'(x) - f(a(x))\\,a\'(x)$', 'Plus $\\int_{a(x)}^{b(x)} \\frac{\\partial f}{\\partial x}\\,dt$ if integrand also depends on $x$')),
  span(6, F('King Property &amp; Symmetry', '$\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$', 'On $[-a, a]$: odd $f \\implies 0$; even $f \\implies 2\\int_0^a f$')),
  span(6, F('Improper Exponential &amp; p-Integrals', '$\\int_0^\\infty e^{-rt}\\,dt = \\frac{1}{r} \\;(r>0)$ &nbsp;|&nbsp; $\\int_1^\\infty \\frac{dx}{x^p}$ conv. iff $p>1$', 'Continuous perpetuity of $R$: $PV = R/r$'))
)}

<div style="margin:10px 0;">
<svg id="ic-area" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Area Between Two Curves (JAM EN 2023 Q47) -->
  <g transform="translate(15,8)">
    <rect x="0" y="0" width="320" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Area Bounded by y = 8√x and y = x² (0 ≤ x ≤ 4)</text>
    <line x1="36" y1="110" x2="292" y2="110" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="110" x2="36" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- Shaded lens between upper sqrt and lower parabola -->
    <path d="M36,110 Q90,48 232,36 Q160,104 36,110 Z" fill="rgba(2,132,199,0.16)"/>
    <path d="M36,110 Q90,48 232,36" fill="none" stroke="#0284c7" stroke-width="2"/>
    <path d="M36,110 Q160,104 232,36" fill="none" stroke="#dc2626" stroke-width="2"/>
    <circle cx="232" cy="36" r="3.5" fill="#0f172a"/>
    <text x="242" y="39" font-size="8.5" font-weight="700" fill="#0f172a">(4, 16)</text>
    <text x="106" y="54" font-size="8.2" font-weight="700" fill="#0284c7">y = 8√x</text>
    <text x="184" y="96" font-size="8.2" font-weight="700" fill="#dc2626">y = x²</text>
    <text x="140" y="79" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0369a1">Area = 64/3</text>
  </g>
  <!-- Right: Consumer Surplus with Exponential Demand (JAM EN 2024 Q46) -->
  <g transform="translate(350,8)">
    <rect x="0" y="0" width="316" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Consumer Surplus: p = e⁻ˣ/² at p* = 0.5</text>
    <line x1="36" y1="110" x2="292" y2="110" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="110" x2="36" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- CS shaded above p*=0.5 -->
    <path d="M36,34 Q100,60 174,72 L36,72 Z" fill="rgba(22,163,74,0.18)"/>
    <path d="M36,34 Q115,66 280,96" fill="none" stroke="#16a34a" stroke-width="2"/>
    <line x1="36" y1="72" x2="174" y2="72" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
    <line x1="174" y1="72" x2="174" y2="110" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
    <circle cx="174" cy="72" r="3.4" fill="#dc2626"/>
    <text x="86" y="64" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">CS = 1 − ln 2</text>
    <text x="28" y="38" text-anchor="end" font-size="8.2" fill="#334155">1</text>
    <text x="28" y="75" text-anchor="end" font-size="8.2" font-weight="700" fill="#dc2626">0.5</text>
    <text x="174" y="122" text-anchor="middle" font-size="8.2" font-weight="700" fill="#dc2626">x* = 2 ln 2</text>
  </g>
</svg>
</div>

<h3 data-sec="2. Economic Applications of Integration">2. Economic Applications of Integration</h3>
${T(['Economic Quantity', 'Integral Formula', 'Key Notes'], [
  ['<b>Consumer Surplus (CS)</b>', '$\\mathrm{CS} = \\int_0^{Q^*} P_d(q)\\,dq - P^* Q^*$', 'Area under inverse demand curve above market price $P^*$.'],
  ['<b>Producer Surplus (PS)</b>', '$\\mathrm{PS} = P^* Q^* - \\int_0^{Q^*} P_s(q)\\,dq$', 'Or $\\Delta PS = \\int_{P_1}^{P_2} Q_s(p)\\,dp$ (integrating along P-axis!).'],
  ['<b>Total Cost / Revenue</b>', '$TC(Q) = FC + \\int_0^Q MC(q)\\,dq$', 'Constant of integration = Fixed Cost ($FC = TC(0)$).'],
  ['<b>Capital Formation</b>', '$K(T) - K(0) = \\int_0^T I(t)\\,dt$', 'Net investment $I(t) = dK/dt$ integrates to capital change.'],
  ['<b>Continuous Present Value</b>', '$PV = \\int_0^T R(t)\\,e^{-rt}\\,dt$', 'Continuous discounting at force of interest $r$.'],
  ['<b>Gini Coefficient</b>', '$G = 1 - 2\\int_0^1 L(p)\\,dp$', '$L(p)$ = Lorenz curve ($0 \\le G \\le 1$; $0$ = perfect equality).'],
])}

<div style="margin:10px 0;">
<svg id="ic-gini" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Lorenz Curve -->
  <g transform="translate(15,8)">
    <rect x="0" y="0" width="320" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Lorenz Curve &amp; Gini Coefficient</text>
    <rect x="66" y="24" width="188" height="68" fill="#ffffff" stroke="#64748b" stroke-width="1.1"/>
    <!-- Line of equality -->
    <line x1="66" y1="92" x2="254" y2="24" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>
    <!-- Lorenz curve -->
    <path d="M66,92 Q188,88 254,24" fill="none" stroke="#7c3aed" stroke-width="2"/>
    <text x="148" y="66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7c3aed">Area A</text>
    <text x="218" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Area B</text>
    <text x="160" y="102" text-anchor="middle" font-size="8" fill="#334155">Gini = A / (A + B) = 2A = 1 − 2B</text>
  </g>
  <!-- Right: Quick Integration Traps -->
  <g transform="translate(350,8)">
    <rect x="0" y="0" width="316" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">High-Yield Integration Shortcuts</text>
    <text x="18" y="38" font-size="8.8" fill="#0f172a">• Factor (x − 1) = (√x − 1)(√x + 1) to cancel denominators!</text>
    <text x="18" y="56" font-size="8.8" fill="#0f172a">• For ∫x⁵ e^(x³) dx: substitute u = x³ ⇒ (1/3)∫u eᵘ du.</text>
    <text x="18" y="74" font-size="8.8" fill="#0f172a">• Differentiate both sides when given ∫f = G(x) + C!</text>
    <text x="18" y="92" font-size="8.8" fill="#166534">• Always verify CS ≥ 0 and area ≥ 0.</text>
  </g>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Consumer Surplus for Exponential Demand (JAM EN 2024 Q46)',
  'Given inverse demand $p = e^{-x/2}$, find the consumer surplus at $p^* = 0.5$.',
  'At $p^* = 0.5$: $e^{-x^*/2} = 1/2 \\implies x^* = 2\\ln 2$.<br/>$\\mathrm{CS} = \\int_0^{2\\ln 2} e^{-x/2}\\,dx - 0.5(2\\ln 2) = \\left[-2e^{-x/2}\\right]_0^{2\\ln 2} - \\ln 2 = (-1 + 2) - \\ln 2 = 1 - 0.6931 \\approx$ <b>0.31</b>.')}

${ex('2. Area Bounded by Two Curves (JAM EN 2023 Q47)',
  'Let $E$ be the area bounded by $y = x^2$ and $y = 8\\sqrt{x}$ ($x \\ge 0$). Find $30E$.',
  'Intersection: $x^2 = 8\\sqrt{x} \\implies x^{3/2} = 8 \\implies x = 4$ (and $x = 0$). On $[0,4]$, $8\\sqrt{x} \\ge x^2$.<br/>$E = \\int_0^4 (8x^{1/2} - x^2)\\,dx = \\left[\\frac{16}{3}x^{3/2} - \\frac{x^3}{3}\\right]_0^4 = \\frac{128}{3} - \\frac{64}{3} = \\frac{64}{3}$.<br/>Therefore $30E = 30 \\times \\frac{64}{3} =$ <b>640</b>.')}

${ex('3. Algebraic Simplification Integral (JAM EN 2021 Q44)',
  'Evaluate $\\int_0^9 \\frac{x - 1}{1 + \\sqrt{x}}\\,dx$.',
  'Factor numerator: $x - 1 = (\\sqrt{x} - 1)(\\sqrt{x} + 1)$. Cancel $(1 + \\sqrt{x})$:<br/>$\\int_0^9 (\\sqrt{x} - 1)\\,dx = \\left[\\frac{2}{3}x^{3/2} - x\\right]_0^9 = \\frac{2}{3}(27) - 9 = 18 - 9 =$ <b>9</b>.')}

${ex('4. Substitution + By Parts (JAM EN 2026 Q10)',
  'Find the area under $f(x) = x^5 e^{x^3}$ between $x = 1$ and $x = 2$.',
  'Substitute $u = x^3 \\implies du = 3x^2 dx$, and $x^5 dx = \\frac{1}{3}u\\,du$. Limits: $u(1) = 1$, $u(2) = 8$.<br/>$\\frac{1}{3}\\int_1^8 u e^u\\,du = \\frac{1}{3}\\left[(u - 1)e^u\\right]_1^8 = \\frac{1}{3}\\big(7e^8 - 0\\big) =$ <b>$\\frac{7}{3}e^8$</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'When an exam question gives an antiderivative identity $\\int g(x)\\,dx = H(x) + C$ with unknown constants (JAM EN 2022 Q53, 2023 Q54), <b>differentiate both sides</b> to avoid messy integration!',
  'Always change definite integral limits immediately when doing $u$-substitution.',
  'For Consumer Surplus, remember to subtract the rectangle $P^* Q^*$; for Producer Surplus, subtract $\\int_0^{Q^*} P_s(q)\\,dq$ from $P^* Q^*$.',
  'Check curve ordering (which curve is on top) before computing $\\int_a^b (y_{\\text{top}} - y_{\\text{bot}})\\,dx$.',
])}
{{CTA}}`
