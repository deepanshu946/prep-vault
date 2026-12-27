import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Consumer Theory: preference axioms, utility representations (Cobb–Douglas, Leontief, perfect substitutes, quasi-linear, Stone–Geary), Marshallian & Hicksian demands, Slutsky equation, CV/EV, elasticities, revealed preference (WARP/SARP), and choice under uncertainty.',
  refs: ['Hal R. Varian — Intermediate Microeconomics', 'Jehle & Reny — Advanced Microeconomic Theory', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Preferences & utility axioms, MRS, indifference curves, utility maximization & expenditure minimization, duality (Roy identity, Shephard lemma), Marshallian vs Hicksian demand, Slutsky equation & Giffen goods, Engel curves, elasticities, CV & EV, WARP/SARP revealed preference, expected utility & insurance',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '24 (12 MCQ · 2 MSQ · 10 NAT)'],
  ['Weightage', 'Highest-yield Microeconomics unit (~8–10% of JAM EN)'],
  ['Top Subtopics', 'Preferences & Utility (15) · Demand & Slutsky (8) · Revealed Preference (1)'],
  ['Frequent Traps', 'Corner solutions · Bad goods IC slope · CV vs EV · Income on Y-axis in Engel curve'],
])}

${MAP('Big-Picture Concept Map — Consumer Theory & Duality', `<svg id="ct-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ct-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="46" width="120" height="62" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="68" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Preferences (≿)</text>
  <text x="68" y="84" text-anchor="middle" font-size="9" fill="#334155">Complete, Transitive</text>
  <text x="68" y="97" text-anchor="middle" font-size="9" fill="#64748b">Monotone, Convex</text>

  <line x1="128" y1="77" x2="156" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#ct-arr)"/>

  <rect x="160" y="14" width="150" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="235" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Primal: Max u(x)</text>
  <text x="235" y="48" text-anchor="middle" font-size="9" fill="#0c4a6e">s.t. p·x ≤ m ⇒ x(p, m)</text>
  <text x="235" y="61" text-anchor="middle" font-size="8.8" fill="#0369a1">Indirect Utility v(p, m)</text>

  <rect x="160" y="86" width="150" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="235" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Dual: Min p·x</text>
  <text x="235" y="120" text-anchor="middle" font-size="9" fill="#4c1d95">s.t. u(x) ≥ ū ⇒ h(p, ū)</text>
  <text x="235" y="133" text-anchor="middle" font-size="8.8" fill="#5b21b6">Expenditure e(p, ū)</text>

  <line x1="235" y1="68" x2="235" y2="86" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="3,2"/>
  <line x1="310" y1="41" x2="346" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#ct-arr)"/>
  <line x1="310" y1="113" x2="346" y2="88" stroke="#475569" stroke-width="1.4" marker-end="url(#ct-arr)"/>

  <rect x="350" y="34" width="144" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="422" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Slutsky &amp; Welfare</text>
  <text x="422" y="72" text-anchor="middle" font-size="9" fill="#14532d">SE (≤ 0) + IE</text>
  <text x="422" y="87" text-anchor="middle" font-size="9" fill="#14532d">Roy &amp; Shephard</text>
  <text x="422" y="102" text-anchor="middle" font-size="9" fill="#14532d">CV, EV, Elasticities</text>

  <line x1="494" y1="58" x2="522" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#ct-arr)"/>
  <line x1="494" y1="96" x2="522" y2="112" stroke="#475569" stroke-width="1.4" marker-end="url(#ct-arr)"/>

  <rect x="526" y="14" width="146" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="599" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Revealed Preference</text>
  <text x="599" y="48" text-anchor="middle" font-size="9" fill="#78350f">WARP · SARP · GARP</text>
  <text x="599" y="61" text-anchor="middle" font-size="8.8" fill="#92400e">Choice-based Demand</text>

  <rect x="526" y="86" width="146" height="54" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="599" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Uncertainty &amp; Risk</text>
  <text x="599" y="120" text-anchor="middle" font-size="9" fill="#881337">Expected Utility (vNM)</text>
  <text x="599" y="133" text-anchor="middle" font-size="8.8" fill="#9f1239">Arrow–Pratt · Insurance</text>
</svg>`, 'Complete logical flow from preference axioms through primal/dual optimization to Slutsky decomposition, revealed preference, and choice under risk.')}

<h3 data-sec="1. Preferences, Axioms & Indifference Curves">1. Preferences, Axioms &amp; Indifference Curves</h3>
${C('A consumer ranks consumption bundles $x, y \\in \\mathbb{R}^n_+$ using a preference relation $\\succsim$ ("at least as good as"). Strict preference is $x \\succ y$ and indifference is $x \\sim y$. Utility is <b>ordinal</b>: any strictly increasing transformation $f(u(x))$ represents the exact same preferences and yields the exact same MRS and demand functions.')}

${T(['Axiom / Property', 'Formal Definition', 'Geometric / Economic Meaning'], [
  ['Completeness', 'For all $x, y$, either $x \\succsim y$ or $y \\succsim x$ (or both)', 'Consumer can always rank any two bundles.'],
  ['Transitivity', '$x \\succsim y$ and $y \\succsim z \\implies x \\succsim z$', '<b>Indifference curves (ICs) can never cross.</b>'],
  ['Continuity', 'Upper &amp; lower contour sets are closed', 'Guarantees a continuous utility function $u(x)$ exists (Debreu). Lexicographic preferences fail this!'],
  ['Strict Monotonicity', '$x \\ge y, x \\neq y \\implies x \\succ y$', 'ICs are <b>downward sloping</b> and thin (no thick bands); budget is fully exhausted ($p \\cdot x = m$).'],
  ['Strict Convexity', '$x \\sim y, x \\neq y \\implies tx + (1-t)y \\succ x$ for $t \\in (0,1)$', 'Averages preferred to extremes; strictly diminishing MRS; <b>unique</b> optimal bundle.'],
])}

${bento(
  span(6, F('Marginal Rate of Substitution', '$\\mathrm{MRS}_{12} = -\\left.\\frac{dx_2}{dx_1}\\right|_{u=\\bar u} = \\frac{MU_1}{MU_2} = \\frac{\\partial u/\\partial x_1}{\\partial u/\\partial x_2}$', 'Willingness to give up x₂ for 1 more unit of x₁')),
  span(6, F('Ordinal Invariance of MRS', '$v(x) = f(u(x)),\\; f\' > 0 \\implies \\frac{v_1}{v_2} = \\frac{f\'(u)u_1}{f\'(u)u_2} = \\frac{u_1}{u_2}$', 'MRS &amp; demand unchanged under monotonic transforms'))
)}

<div style="margin:10px 0;">
<svg id="ct-ics" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Panel 1: Cobb-Douglas -->
  <g transform="translate(12,10)">
    <rect x="0" y="0" width="154" height="135" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <text x="77" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Cobb–Douglas</text>
    <line x1="22" y1="108" x2="140" y2="108" stroke="#475569" stroke-width="1.2"/>
    <line x1="22" y1="108" x2="22" y2="28" stroke="#475569" stroke-width="1.2"/>
    <path d="M32,34 Q46,84 128,98" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <path d="M52,32 Q70,74 132,84" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="22" y1="42" x2="112" y2="108" stroke="#dc2626" stroke-width="1.4"/>
    <circle cx="67" cy="75" r="3" fill="#dc2626"/>
    <text x="142" y="112" font-size="8.5" fill="#334155">x₁</text>
    <text x="15" y="32" font-size="8.5" fill="#334155">x₂</text>
    <text x="77" y="126" text-anchor="middle" font-size="8.5" fill="#475569">Interior tangency</text>
  </g>
  <!-- Panel 2: Perfect Complements -->
  <g transform="translate(178,10)">
    <rect x="0" y="0" width="154" height="135" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <text x="77" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Perfect Complements</text>
    <line x1="22" y1="108" x2="140" y2="108" stroke="#475569" stroke-width="1.2"/>
    <line x1="22" y1="108" x2="22" y2="28" stroke="#475569" stroke-width="1.2"/>
    <polyline points="50,34 50,86 130,86" fill="none" stroke="#16a34a" stroke-width="1.8"/>
    <polyline points="74,34 74,64 130,64" fill="none" stroke="#16a34a" stroke-width="1.8"/>
    <line x1="22" y1="108" x2="110" y2="30" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
    <circle cx="74" cy="64" r="3" fill="#dc2626"/>
    <text x="142" y="112" font-size="8.5" fill="#334155">x₁</text>
    <text x="15" y="32" font-size="8.5" fill="#334155">x₂</text>
    <text x="77" y="126" text-anchor="middle" font-size="8.5" fill="#475569">Kink at ax₁ = bx₂</text>
  </g>
  <!-- Panel 3: Perfect Substitutes -->
  <g transform="translate(344,10)">
    <rect x="0" y="0" width="154" height="135" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <text x="77" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed">Perfect Substitutes</text>
    <line x1="22" y1="108" x2="140" y2="108" stroke="#475569" stroke-width="1.2"/>
    <line x1="22" y1="108" x2="22" y2="28" stroke="#475569" stroke-width="1.2"/>
    <line x1="22" y1="54" x2="86" y2="108" stroke="#7c3aed" stroke-width="1.8"/>
    <line x1="22" y1="32" x2="112" y2="108" stroke="#7c3aed" stroke-width="1.8"/>
    <line x1="22" y1="68" x2="112" y2="108" stroke="#dc2626" stroke-width="1.4"/>
    <circle cx="112" cy="108" r="3.2" fill="#dc2626"/>
    <text x="142" y="112" font-size="8.5" fill="#334155">x₁</text>
    <text x="15" y="32" font-size="8.5" fill="#334155">x₂</text>
    <text x="77" y="126" text-anchor="middle" font-size="8.5" fill="#475569">Corner solution</text>
  </g>
  <!-- Panel 4: Good (X) vs Bad (Y) -->
  <g transform="translate(510,10)">
    <rect x="0" y="0" width="158" height="135" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <text x="79" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">Good (x₁) vs Bad (x₂)</text>
    <line x1="22" y1="108" x2="142" y2="108" stroke="#475569" stroke-width="1.2"/>
    <line x1="22" y1="108" x2="22" y2="28" stroke="#475569" stroke-width="1.2"/>
    <path d="M32,96 Q68,80 120,38" fill="none" stroke="#e11d48" stroke-width="1.8"/>
    <path d="M58,100 Q92,86 134,54" fill="none" stroke="#e11d48" stroke-width="1.8"/>
    <line x1="68" y1="62" x2="96" y2="80" stroke="#16a34a" stroke-width="1.4" marker-end="url(#ct-arr)"/>
    <text x="108" y="92" font-size="8" font-weight="700" fill="#166534">Higher u</text>
    <text x="144" y="112" font-size="8.5" fill="#334155">x₁</text>
    <text x="15" y="32" font-size="8.5" fill="#334155">x₂</text>
    <text x="79" y="126" text-anchor="middle" font-size="8.5" fill="#475569">Upward-sloping IC!</text>
  </g>
</svg>
</div>

${trap('<b>Good vs Bad IC (JAM EN 2025 Q29):</b> When a <i>good</i> is on the X-axis and a <i>bad</i> is on the Y-axis, the indifference curve is <b>upward sloping</b> (more of the bad requires more of the good to stay indifferent), and utility increases as you move <b>south-east</b> (right &amp; down). If a good is a <i>neutral</i> on the Y-axis, ICs are vertical lines.')}

<h3 data-sec="2. Utility Forms & Marshallian Demand">2. Standard Utility Functions &amp; Marshallian Demand</h3>
${C('Given prices $(p_1, p_2)$ and income $m$, the consumer solves $\\max_{x_1, x_2 \\ge 0} u(x_1, x_2)$ subject to $p_1 x_1 + p_2 x_2 \\le m$. For strictly convex, smooth preferences with interior optimum, tangency gives $\\mathrm{MRS}_{12} = \\frac{p_1}{p_2}$.')}

${MATRIX(['Utility Function $u(x_1, x_2)$', 'Marshallian Demand $x_1^*(p,m),\\; x_2^*(p,m)$', 'Key JAM EN Properties'], [
  ['<b>Cobb–Douglas</b><br/>$x_1^\\alpha x_2^\\beta$ ($\\alpha,\\beta>0$)', '$x_1^* = \\frac{\\alpha}{\\alpha+\\beta}\\frac{m}{p_1},\\; x_2^* = \\frac{\\beta}{\\alpha+\\beta}\\frac{m}{p_2}$', 'Constant budget shares; $e_p = -1$, $e_m = 1$, $e_{12} = 0$; linear Engel curves through origin.'],
  ['<b>Perfect Complements</b><br/>$\\min\\{ax_1, bx_2\\}$', '$x_1^* = \\frac{bm}{bp_1 + ap_2},\\; x_2^* = \\frac{am}{bp_1 + ap_2}$', 'Always at kink $ax_1 = bx_2$; <b>zero substitution effect</b>; Engel curve slope (m on Y) = $p_1 + \\frac{a}{b}p_2$.'],
  ['<b>Perfect Substitutes</b><br/>$ax_1 + bx_2$', 'If $\\frac{a}{p_1} > \\frac{b}{p_2}$: $x_1^* = \\frac{m}{p_1}, x_2^* = 0$<br/>If $\\frac{a}{p_1} < \\frac{b}{p_2}$: $x_1^* = 0, x_2^* = \\frac{m}{p_2}$', 'Compare bang-per-buck $a/p_1$ vs $b/p_2$; if equal, any bundle on budget line is optimal.'],
  ['<b>Quasi-Linear</b><br/>$v(x_1) + x_2$ (e.g. $\\sqrt{x_1}+x_2$)', 'Solve $v\'(x_1^*) = \\frac{p_1}{p_2}$; $x_2^* = \\frac{m - p_1 x_1^*}{p_2}$ (if $m \\ge p_1 x_1^*$)', '<b>Zero income effect</b> on $x_1$ once interior! $CV = EV = \\Delta CS$. All extra income goes to $x_2$.'],
  ['<b>Stone–Geary</b><br/>$(x_1 - \\gamma_1)^\\alpha (x_2 - \\gamma_2)^{1-\\alpha}$', '$x_1^* = \\gamma_1 + \\frac{\\alpha}{p_1}(m - p_1\\gamma_1 - p_2\\gamma_2)$', 'Buy subsistence $(\\gamma_1, \\gamma_2)$ first, then split supernumerary income $m - p\\cdot\\gamma$ in Cobb–Douglas shares.'],
  ['<b>CES</b><br/>$(x_1^\\rho + x_2^\\rho)^{1/\\rho}$', '$x_i^* = \\frac{p_i^{-\\sigma}}{p_1^{1-\\sigma} + p_2^{1-\\sigma}}\\, m$, $\\sigma = \\frac{1}{1-\\rho}$', '$\\rho \\to 1$: perf. subs ($\\sigma=\\infty$); $\\rho \\to 0$: Cobb–Douglas ($\\sigma=1$); $\\rho \\to -\\infty$: Leontief ($\\sigma=0$).'],
])}

${key('<b>Quasi-Linear Trap (JAM EN 2025 Q21):</b> For $U(x, y) = y + \\sqrt{x}$, interior demand is $x^* = \\left(\\frac{p_y}{2p_x}\\right)^2$, which is completely <b>independent of income $m$</b> (provided $m \\ge p_x x^*$). If $m < p_x x^*$, the consumer hits a corner: $x^* = m/p_x, y^* = 0$.')}

<h3 data-sec="3. Duality, Slutsky Equation & Welfare (CV / EV)">3. Duality, Slutsky Equation &amp; Welfare Measures</h3>
${C('The <b>Indirect Utility Function</b> $v(p, m) = u(x^*(p,m))$ is homogeneous of degree 0 in $(p,m)$, non-increasing in $p$, strictly increasing in $m$, and quasi-convex in $p$. The <b>Expenditure Function</b> $e(p, \\bar u) = p \\cdot h(p, \\bar u)$ is homogeneous of degree 1 in $p$, non-decreasing in $p$, strictly increasing in $\\bar u$, and <b>concave</b> in $p$.')}

${bento(
  span(6, F("Roy's Identity", '$x_i^*(p, m) = -\\frac{\\partial v(p, m) / \\partial p_i}{\\partial v(p, m) / \\partial m}$', 'Recovers Marshallian demand from v(p, m)')),
  span(6, F("Shephard's Lemma", '$h_i(p, \\bar u) = \\frac{\\partial e(p, \\bar u)}{\\partial p_i}$', 'Recovers Hicksian (compensated) demand from e(p, ū)')),
  span(12, F('Slutsky Equation (Hicksian Form)', '$\\frac{\\partial x_i(p, m)}{\\partial p_j} = \\underbrace{\\frac{\\partial h_i(p, u)}{\\partial p_j}}_{\\text{Substitution Effect (SE)}} - \\underbrace{x_j(p, m)\\frac{\\partial x_i(p, m)}{\\partial m}}_{\\text{Income Effect (IE)}}$', 'Own-price SE is ALWAYS ≤ 0 (concavity of e); cross-price SE is symmetric: ∂hᵢ/∂pⱼ = ∂hⱼ/∂pᵢ')),
  span(6, F('Compensating Variation (CV)', '$\\mathrm{CV} = e(p^1, u^0) - e(p^0, u^0) = e(p^1, u^0) - m$', 'Extra income needed at NEW prices to restore OLD utility u⁰')),
  span(6, F('Equivalent Variation (EV)', '$\\mathrm{EV} = e(p^1, u^1) - e(p^0, u^1) = m - e(p^0, u^1)$', 'Income cut at OLD prices equivalent to the price rise'))
)}

<div style="margin:10px 0;">
<svg id="ct-slutsky" viewBox="0 0 680 158" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Slutsky Decomposition -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="138" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Hicksian Decomposition (Price of x₁ Rises)</text>
    <line x1="30" y1="112" x2="295" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="30" y1="112" x2="30" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- Budget lines -->
    <line x1="30" y1="36" x2="270" y2="112" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="30" y1="36" x2="155" y2="112" stroke="#dc2626" stroke-width="1.6"/>
    <!-- Compensated budget line parallel to new, tangent to old IC -->
    <line x1="50" y1="26" x2="195" y2="112" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4,3"/>
    <!-- ICs -->
    <path d="M90,32 Q125,68 250,86" fill="none" stroke="#0284c7" stroke-width="1.7"/>
    <path d="M54,44 Q82,78 165,98" fill="none" stroke="#dc2626" stroke-width="1.7"/>
    <!-- Points A, B, C -->
    <circle cx="155" cy="75" r="3.5" fill="#0284c7"/>
    <circle cx="112" cy="62" r="3.5" fill="#16a34a"/>
    <circle cx="84" cy="70" r="3.5" fill="#dc2626"/>
    <text x="163" y="73" font-size="9" font-weight="700" fill="#0284c7">A</text>
    <text x="116" y="57" font-size="9" font-weight="700" fill="#16a34a">B</text>
    <text x="72" y="68" font-size="9" font-weight="700" fill="#dc2626">C</text>
    <!-- Bottom arrows -->
    <text x="134" y="126" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">SE (A→B)</text>
    <text x="80" y="126" text-anchor="middle" font-size="8.5" font-weight="700" fill="#be123c">IE (B→C)</text>
    <text x="298" y="116" font-size="9" fill="#334155">x₁</text>
    <text x="22" y="31" font-size="9" fill="#334155">x₂</text>
  </g>
  <!-- Right: Normal vs Inferior vs Giffen table graphic -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="318" height="138" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="159" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Price Rise (Δp₁ &gt; 0): Sign Classification</text>
    <rect x="14" y="28" width="290" height="28" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
    <text x="24" y="46" font-size="9.5" font-weight="700" fill="#166534">Normal Good:</text>
    <text x="112" y="46" font-size="9" fill="#14532d">SE &lt; 0, IE &lt; 0 ⇒ Total &lt; 0 (Law of Demand)</text>

    <rect x="14" y="64" width="290" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
    <text x="24" y="82" font-size="9.5" font-weight="700" fill="#92400e">Inferior (non-Giffen):</text>
    <text x="142" y="82" font-size="9" fill="#78350f">SE &lt; 0, IE &gt; 0, |SE| &gt; |IE| ⇒ Total &lt; 0</text>

    <rect x="14" y="100" width="290" height="28" rx="5" fill="#ffe4e6" stroke="#e11d48" stroke-width="1"/>
    <text x="24" y="118" font-size="9.5" font-weight="700" fill="#9f1239">Giffen Good:</text>
    <text x="112" y="118" font-size="9" fill="#881337">SE &lt; 0, IE &gt; 0, |IE| &gt; |SE| ⇒ Total &gt; 0!</text>
  </g>
</svg>
</div>

${key('<b>CV, CS, EV Ordering (for a Price Increase on a Normal Good):</b> $\\mathrm{EV} < \\Delta \\mathrm{CS} < \\mathrm{CV}$. For a <b>quasi-linear</b> utility (zero income effect), $\\mathrm{EV} = \\Delta \\mathrm{CS} = \\mathrm{CV}$. Every Giffen good MUST be strongly inferior, but an inferior good need not be Giffen.')}

<h3 data-sec="4. Elasticities, Total Revenue & Engel Curves">4. Elasticities, Total Revenue &amp; Engel Curves</h3>
${bento(
  span(6, F('Own-Price Elasticity', '$e_p = \\frac{\\partial Q}{\\partial P}\\frac{P}{Q} = \\frac{d\\ln Q}{d\\ln P}$', 'For $Q^a P^b = c$: $|e_p| = b/a$ (constant!)')),
  span(6, F('Revenue–Elasticity Relation', '$\\frac{\\partial R}{\\partial P} = Q\\,(1 + e_p) = Q\\,(1 - |e_p|)$', '$\\partial R/\\partial P < 0 \\iff |e_p| > 1$ (elastic)')),
  span(6, F('Engel Aggregation', '$\\sum_{i=1}^n s_i\\, e_{m,i} = 1$, where $s_i = \\frac{p_i x_i}{m}$', 'Not all goods can be inferior or luxuries')),
  span(6, F('Cournot &amp; Homogeneity Identities', '$\\sum_i s_i e_{ij} = -s_j \\quad;\\quad \\sum_j e_{ij} + e_{m,i} = 0$', 'Euler theorem on deg-0 Marshallian demand'))
)}

${T(['Good Classification', 'Income Elasticity $e_m$', 'Engel Curve (Income $m$ on Y-axis, $x$ on X-axis)'], [
  ['<b>Normal Good</b>', '$e_m > 0$', 'Upward sloping (positive slope $dm/dx > 0$).'],
  ['<b>Necessity</b>', '$0 < e_m < 1$', 'Upward sloping, steeper than ray from origin (budget share falls as $m$ rises).'],
  ['<b>Luxury Good</b>', '$e_m > 1$', 'Upward sloping, flatter than ray from origin (budget share rises as $m$ rises).'],
  ['<b>Inferior Good</b>', '$e_m < 0$', 'Backward-bending / downward sloping ($dx/dm < 0$).'],
  ['<b>Homothetic Prefs</b>', '$e_m = 1$ (always)', 'Straight ray through the origin (Cobb–Douglas, CES, Leontief).'],
])}

<h3 data-sec="5. Revealed Preference (WARP & SARP) & Uncertainty">5. Revealed Preference &amp; Choice Under Uncertainty</h3>
${VS(
  'Revealed Preference (Samuelson)',
  ['<b>Directly Revealed Preferred ($x^0 R^D x^1$):</b> $p^0 \\cdot x^0 \\ge p^0 \\cdot x^1$ with $x^0 \\neq x^1$ (bundle $x^1$ was affordable when $x^0$ was chosen).', '<b>WARP:</b> If $x^0 R^D x^1$, then we cannot have $p^1 \\cdot x^1 \\ge p^1 \\cdot x^0$. Necessary &amp; sufficient for 2 goods; derives the <b>Law of Demand</b> (negative compensated price effect).', '<b>SARP:</b> Rules out indirect cycles ($x^0 R x^k$ rules out $x^k R^D x^0$). Necessary &amp; sufficient for rationalizing data by a strictly convex utility function.'],
  'Choice Under Uncertainty (vNM Expected Utility)',
  ['<b>Expected Utility:</b> $EU = \\sum_i \\pi_i u(W_i)$. Unique up to <i>positive affine</i> transformations $a + b\\,u(W)$ ($b > 0$).', '<b>Risk Aversion:</b> $u\'\'(W) < 0$ (concave) $\\iff E[u(W)] < u(E[W])$. Risk neutral: $u\'\' = 0$; Risk loving: $u\'\' > 0$.', '<b>Arrow–Pratt Measures:</b> $R_A(W) = -\\frac{u\'\'(W)}{u\'(W)}$ (CARA: $-e^{-aW}$), $R_R(W) = -\\frac{W u\'\'(W)}{u\'(W)}$ (CRRA: $\\ln W$ or $\\frac{W^{1-\\gamma}}{1-\\gamma}$).']
)}

<div style="margin:10px 0;">
<svg id="ct-risk" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Risk Aversion & Risk Premium -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Concave Utility: Certainty Equivalent &amp; Risk Premium</text>
    <line x1="34" y1="104" x2="298" y2="104" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="104" x2="34" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- Concave u(W) -->
    <path d="M40,98 Q100,42 282,30" fill="none" stroke="#7c3aed" stroke-width="2"/>
    <!-- Chord between W1 and W2 -->
    <line x1="68" y1="80" x2="252" y2="34" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,2"/>
    <!-- E[W] vertical -->
    <line x1="160" y1="57" x2="160" y2="104" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
    <!-- CE vertical -->
    <line x1="115" y1="57" x2="115" y2="104" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,2"/>
    <!-- Horizontal EU line -->
    <line x1="34" y1="57" x2="160" y2="57" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="2,2"/>
    <circle cx="160" cy="57" r="3" fill="#dc2626"/>
    <circle cx="115" cy="57" r="3" fill="#16a34a"/>
    <text x="68" y="116" text-anchor="middle" font-size="8.5" fill="#334155">W₁</text>
    <text x="115" y="116" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">CE</text>
    <text x="160" y="116" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">E[W]</text>
    <text x="252" y="116" text-anchor="middle" font-size="8.5" fill="#334155">W₂</text>
    <text x="28" y="60" text-anchor="end" font-size="8" fill="#0369a1">EU</text>
    <text x="138" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="#9f1239">RP</text>
    <text x="285" y="42" font-size="9" font-weight="700" fill="#5b21b6">u(W)</text>
  </g>
  <!-- Right: Insurance Key Facts -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="318" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="159" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Insurance &amp; Certainty Equivalent Formulas</text>
    <text x="16" y="38" font-size="9.2" fill="#0f172a">• Certainty Equivalent (CE): u(CE) = E[u(W)]</text>
    <text x="16" y="56" font-size="9.2" fill="#0f172a">• Risk Premium (RP): RP = E[W] − CE (&gt; 0 if risk-averse)</text>
    <text x="16" y="74" font-size="9.2" fill="#0f172a">• Actuarially Fair Premium: π = p · L (prob × loss)</text>
    <text x="16" y="92" font-size="9.2" font-weight="700" fill="#166534">• Full Insurance Theorem: Risk-averse agent buys FULL</text>
    <text x="24" y="106" font-size="9" fill="#14532d">coverage at actuarially fair odds; Max WTP = W₀ − CE.</text>
    <text x="16" y="121" font-size="8.8" fill="#92400e">• Loaded premium (γ &gt; p): buys partial insurance.</text>
  </g>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Compensating Variation for Cobb–Douglas (JAM EN 2026 Q55)',
  'A consumer has $u(x_1, x_2) = x_1 x_2$, $p_1 = 1$, $p_2 = 1$, and $m = 100$. If $p_2$ doubles to $2$ keeping $p_1 = 1$, find the Compensating Variation (CV).',
  'Initially: $x_1^0 = \\frac{100}{2(1)} = 50$, $x_2^0 = 50 \\implies u^0 = 50 \\times 50 = 2500$.<br/>For $u = x_1 x_2$, expenditure function is $e(p_1, p_2, u) = 2\\sqrt{p_1 p_2 u}$.<br/>At new prices $(1, 2)$: $e(1, 2, 2500) = 2\\sqrt{1 \\cdot 2 \\cdot 2500} = 100\\sqrt{2} \\approx 141.42$.<br/>$\\mathrm{CV} = e(p^1, u^0) - m = 141.42 - 100 =$ <b>₹41.42</b>.')}

${ex('2. Engel Curve Slope for Leontief Preferences (JAM EN 2026 Q45)',
  'Given $u(x_1, x_2) = \\min\\{x_1, x_2\\}$ with $p_1 = 1$ and $p_2 = 2$. With income $m$ measured on the vertical axis, find the slope of the Engel curve for $x_1$.',
  'At the kink, $x_1 = x_2$. Substituting into the budget constraint: $p_1 x_1 + p_2 x_1 = m \\implies (1 + 2)x_1 = m \\implies m = 3x_1$.<br/>With $m$ on the vertical axis and $x_1$ on the horizontal axis, slope $\\frac{dm}{dx_1} =$ <b>3</b>.')}

${ex('3. Own-Price Elasticity of Isoelastic Demand (JAM EN 2025 Q57 &amp; 2026 Q30)',
  'Find $|e_p|$ for the demand curve $P^2 Q^5 = 392.67$ (and in general for $q^a p^b = c$).',
  'Take logs: $2\\ln P + 5\\ln Q = \\ln(392.67) \\implies \\ln Q = \\text{const} - \\frac{2}{5}\\ln P$.<br/>Therefore $e_p = \\frac{d\\ln Q}{d\\ln P} = -\\frac{2}{5} \\implies |e_p| =$ <b>0.4</b> (and in general $|e_p| = b/a$).')}

${ex('4. Shifted Cobb–Douglas / Stone–Geary Optimization (JAM EN 2024 Q54)',
  'Given $u(x_1, x_2) = (2x_1 - 1)^{0.25}(x_2 - 4)^{0.75}$, $p_1 = 2$, $p_2 = 1$, $m = 73$. Find $x_1 + x_2$.',
  'Substitute $z_1 = 2x_1 - 1 \\implies x_1 = \\frac{z_1 + 1}{2}$, and $z_2 = x_2 - 4 \\implies x_2 = z_2 + 4$.<br/>Budget: $2\\left(\\frac{z_1+1}{2}\\right) + 1(z_2 + 4) = 73 \\implies z_1 + z_2 = 68$.<br/>Cobb–Douglas shares: $z_1 = 0.25(68) = 17 \\implies x_1 = 9$; $z_2 = 0.75(68) = 51 \\implies x_2 = 55$.<br/>Hence $x_1 + x_2 = 9 + 55 =$ <b>64</b>.')}

${ex('5. Insurance &amp; Maximum Willingness to Pay (JAM EN 2024 Q51 style)',
  'An individual has wealth ₹2,00,000 including a ₹40,000 phone with a 20% theft probability and utility $u(W) = \\sqrt{W}$. Find the actuarially fair premium and maximum willingness to pay (WTP) for full insurance.',
  'Actuarially fair premium $= 0.20 \\times 40{,}000 =$ <b>₹8,000</b>.<br/>Expected utility without insurance: $EU = 0.8\\sqrt{200000} + 0.2\\sqrt{160000} = 0.8(447.2136) + 0.2(400) = 437.7709$.<br/>Certainty equivalent: $\\mathrm{CE} = (437.7709)^2 \\approx 1{,}91{,}643.3$.<br/>Max WTP $= W_0 - \\mathrm{CE} = 2{,}00{,}000 - 1{,}91{,}643.3 \\approx$ <b>₹8,356.7</b> (Risk Premium $= \\text{WTP} - 8000 \\approx$ ₹356.7).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'Check whether preferences are <b>strictly convex</b> before equating $\\mathrm{MRS} = p_1/p_2$; for linear, concave, or Leontief utilities, check corners or kinks!',
  'Always verify which axis holds income $m$ in an Engel curve question: if $m$ is on the Y-axis, slope is $dm/dx = 1/(dx/dm)$.',
  'For $q^a p^b = c$, $|e_p| = b/a$ immediately; $\\partial R/\\partial p < 0 \\iff |e_p| > 1$ (elastic).',
  'In Slutsky, own-price substitution effect is <b>always non-positive</b>; Giffen goods must be inferior with $|\\mathrm{IE}| > |\\mathrm{SE}|$.',
  'Remember: $e(p, u)$ is <b>concave</b> and homogeneous of degree 1 in $p$; $v(p, m)$ is <b>quasi-convex</b> and homogeneous of degree 0 in $(p, m)$.',
  'For risk aversion ($u\'\' < 0$), $E[u(W)] < u(E[W])$, $\\mathrm{CE} < E[W]$, and an agent always buys <b>full insurance</b> when premiums are actuarially fair.',
])}
{{CTA}}`
