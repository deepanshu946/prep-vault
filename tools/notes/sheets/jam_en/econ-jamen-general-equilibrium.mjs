import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for General Equilibrium & Welfare: Edgeworth box, contract curve & Pareto efficiency (exchange, production, product-mix), Walrasian equilibrium & Walras law, First & Second Fundamental Welfare Theorems, Social Welfare Functions (Benthamite, Rawlsian, Nash), and Arrow Impossibility Theorem.',
  refs: ['Hal R. Varian — Intermediate Microeconomics', 'Mas-Colell, Whinston & Green — Microeconomic Theory', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Pure exchange Edgeworth box, Pareto efficiency & contract curve, Walrasian (competitive) equilibrium, Walras law & excess demand, non-convex & corner exchange economies, production efficiency (MRTS) & PPF (MRT), top-level efficiency (MRS = MRT), First & Second Welfare Theorems, Social Welfare Functions (Utilitarian, Rawlsian, Cobb–Douglas), Arrow Impossibility Theorem',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '7 (4 MCQ · 1 MSQ · 2 NAT)'],
  ['Weightage', 'High-precision conceptual + algebra unit (~3–4% of JAM EN)'],
  ['Top Subtopics', 'Exchange & Production Equilibrium (6) · Welfare Theorems & SWF (1)'],
  ['Frequent Traps', 'Non-convex max{x,y} Pareto optima at corners · Relative prices only · SWF concavity vs inequality'],
])}

${MAP('Big-Picture Concept Map — General Equilibrium & Welfare Economics', `<svg id="ge-map" viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ge-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="132" height="66" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="74" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Pure Exchange</text>
  <text x="74" y="81" text-anchor="middle" font-size="9" fill="#334155">Edgeworth Box</text>
  <text x="74" y="96" text-anchor="middle" font-size="9" fill="#64748b">Endowments (ω₁, ω₂)</text>

  <line x1="140" y1="75" x2="168" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#ge-arr)"/>

  <rect x="172" y="14" width="150" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="247" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Pareto Efficiency</text>
  <text x="247" y="49" text-anchor="middle" font-size="9" fill="#0c4a6e">MRS(A) = MRS(B) (Contract)</text>
  <text x="247" y="62" text-anchor="middle" font-size="8.8" fill="#0369a1">MRTS(X) = MRTS(Y); MRS=MRT</text>

  <rect x="172" y="84" width="150" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="247" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Walrasian Equilibrium</text>
  <text x="247" y="119" text-anchor="middle" font-size="9" fill="#4c1d95">Market Clearing z(p*) = 0</text>
  <text x="247" y="132" text-anchor="middle" font-size="8.8" fill="#5b21b6">Walras Law: p · z(p) ≡ 0</text>

  <line x1="322" y1="41" x2="356" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#ge-arr)"/>
  <line x1="322" y1="111" x2="356" y2="86" stroke="#475569" stroke-width="1.4" marker-end="url(#ge-arr)"/>

  <rect x="360" y="32" width="146" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="433" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Welfare Theorems</text>
  <text x="433" y="70" text-anchor="middle" font-size="9" fill="#14532d">1st: WE ⇒ Pareto Efficient</text>
  <text x="433" y="85" text-anchor="middle" font-size="9" fill="#14532d">2nd: PE ⇒ WE + transfers</text>
  <text x="433" y="100" text-anchor="middle" font-size="9" fill="#14532d">(Needs convexity!)</text>

  <line x1="506" y1="75" x2="532" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#ge-arr)"/>

  <rect x="536" y="32" width="136" height="86" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="604" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Social Choice</text>
  <text x="604" y="70" text-anchor="middle" font-size="9" fill="#78350f">Benthamite ΣUᵢ</text>
  <text x="604" y="85" text-anchor="middle" font-size="9" fill="#78350f">Rawlsian min{Uᵢ}</text>
  <text x="604" y="100" text-anchor="middle" font-size="9" fill="#78350f">Arrow Impossibility</text>
</svg>`, 'Link from Edgeworth exchange & production efficiency to Walrasian equilibrium, Fundamental Welfare Theorems, and Social Welfare Functions.')}

<h3 data-sec="1. Pure Exchange Economy & Edgeworth Box">1. Pure Exchange Economy &amp; Edgeworth Box</h3>
${C('In a 2-agent ($A, B$), 2-good ($X, Y$) pure exchange economy with total endowments $\\bar X = \\omega_{AX} + \\omega_{BX}$ and $\\bar Y = \\omega_{AY} + \\omega_{BY}$, every point inside the Edgeworth box represents a <b>feasible allocation</b> $(x_A, y_A, x_B, y_B)$ with $x_A + x_B = \\bar X$ and $y_A + y_B = \\bar Y$.')}

${bento(
  span(6, F('Pareto Efficiency (Interior)', '$\\mathrm{MRS}^A_{XY} = \\mathrm{MRS}^B_{XY}$', 'Locus of all PE allocations = Pareto Set (Contract Curve)')),
  span(6, F('Walrasian Equilibrium Condition', '$\\mathrm{MRS}^A_{XY} = \\mathrm{MRS}^B_{XY} = \\frac{p_x}{p_y}$', 'Plus feasibility: $x_A(p) + x_B(p) = \\bar X$')),
  span(12, F("Walras' Law (Identity for ALL p > 0)", '$p_x\\,z_x(p) + p_y\\,z_y(p) \\equiv 0 \\quad \\text{where } z_i(p) = x_{Ai}(p) + x_{Bi}(p) - \\bar X_i$', 'If N − 1 markets clear, the N-th market MUST clear automatically!'))
)}

<div style="margin:10px 0;">
<svg id="ge-edgeworth" viewBox="0 0 680 164" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Edgeworth Box -->
  <g transform="translate(16,10)">
    <rect x="34" y="18" width="268" height="114" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
    <!-- Contract curve -->
    <path d="M34,132 Q125,92 170,74 Q220,56 302,18" fill="none" stroke="#16a34a" stroke-width="2.2"/>
    <!-- Agent A ICs (convex to bottom-left) -->
    <path d="M84,26 Q116,90 218,124" fill="none" stroke="#0284c7" stroke-width="1.6"/>
    <!-- Agent B ICs (convex to top-right) -->
    <path d="M116,24 Q200,56 254,124" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <!-- Budget line from endowment W through E -->
    <line x1="94" y1="126" x2="226" y2="24" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4,2"/>
    <!-- Endowment W -->
    <circle cx="115" cy="110" r="3.5" fill="#7c3aed"/>
    <text x="100" y="106" font-size="9" font-weight="700" fill="#5b21b6">ω</text>
    <!-- Equilibrium E -->
    <circle cx="166" cy="71" r="4" fill="#0f172a"/>
    <text x="174" y="70" font-size="9.5" font-weight="700" fill="#0f172a">E (WE)</text>
    <!-- Labels -->
    <text x="26" y="144" font-size="9.5" font-weight="700" fill="#0284c7">Oₐ</text>
    <text x="304" y="16" font-size="9.5" font-weight="700" fill="#dc2626">Oᵦ</text>
    <text x="168" y="146" text-anchor="middle" font-size="9" fill="#0284c7">Good X (Agent A →)</text>
    <text x="168" y="11" text-anchor="middle" font-size="9" fill="#dc2626">← Good X (Agent B)</text>
    <text x="250" y="42" font-size="8.5" font-weight="700" fill="#166534">Contract Curve</text>
  </g>
  <!-- Right: PPF & Top-Level Efficiency -->
  <g transform="translate(352,10)">
    <rect x="0" y="0" width="314" height="144" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="157" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Product-Mix Efficiency: MRS = MRT</text>
    <line x1="36" y1="118" x2="288" y2="118" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="118" x2="36" y2="28" stroke="#475569" stroke-width="1.2"/>
    <!-- Concave PPF -->
    <path d="M36,36 Q180,44 252,118" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="2"/>
    <!-- Community IC tangent to PPF -->
    <path d="M98,28 Q144,68 238,88" fill="none" stroke="#16a34a" stroke-width="1.8"/>
    <!-- Common tangent line (price ratio) -->
    <line x1="94" y1="36" x2="236" y2="96" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,2"/>
    <circle cx="164" cy="66" r="3.8" fill="#dc2626"/>
    <text x="174" y="61" font-size="9" font-weight="700" fill="#dc2626">MRS = MRT = pₓ/pᵧ</text>
    <text x="242" y="106" font-size="8.5" font-weight="700" fill="#0369a1">PPF</text>
    <text x="290" y="122" font-size="9" fill="#334155">X</text>
    <text x="28" y="33" font-size="9" fill="#334155">Y</text>
    <text x="157" y="135" text-anchor="middle" font-size="8.5" fill="#475569">MRT = MC(X) / MC(Y)</text>
  </g>
</svg>
</div>

${STEPS('Standard JAM EN Recipe for Solving Walrasian Equilibrium', [
  '<b>Normalize one price to 1</b> (e.g., set $p_y = 1$ and $p_x = p$) — demand depends only on relative prices (HD0).',
  'Compute each agent\'s endowment income: $m_A = p\\,\\omega_{AX} + \\omega_{AY}$ and $m_B = p\\,\\omega_{BX} + \\omega_{BY}$.',
  'Derive Marshallian demands $x_A(p, m_A)$ and $x_B(p, m_B)$ (watch out for Leontief kinks or corner solutions!).',
  'Clear <b>ONE</b> market: $x_A(p) + x_B(p) = \\bar X$ and solve for $p = p_x / p_y$. By Walras\' Law, the Y-market automatically clears.',
])}

${trap('<b>Non-Convex Preferences $u_i(x_i, y_i) = \\max\\{x_i, y_i\\}$ (JAM EN 2023 Q11 &amp; Q32):</b> ICs are <b>concave</b> (bent outward), so agents want to specialize in ONE good! Any interior allocation where an agent consumes positive amounts of BOTH goods is <b>Pareto inefficient</b> (trading one good for the other raises both utilities). Pareto optimal allocations lie on the <b>boundary</b> of the Edgeworth box where at least one agent consumes $(0, y)$ or $(x, 0)$!')}

<h3 data-sec="2. Three Marginal Conditions of General Equilibrium">2. Three Efficiency Conditions (Exchange + Production)</h3>
${T(['Efficiency Dimension', 'Mathematical Condition', 'Geometric Meaning', 'Competitive Market Mechanism'], [
  ['<b>1. Exchange Efficiency</b>', '$\\mathrm{MRS}^A_{XY} = \\mathrm{MRS}^B_{XY}$', 'Tangency of ICs in consumption Edgeworth box', 'Both consumers face the same $p_x / p_y$.'],
  ['<b>2. Production Efficiency</b>', '$\\mathrm{MRTS}^X_{LK} = \\mathrm{MRTS}^Y_{LK}$', 'Tangency of isoquants in production Edgeworth box; economy is ON its PPF', 'Both firms face the same factor price ratio $w / r$.'],
  ['<b>3. Product-Mix (Top-Level)</b>', '$\\mathrm{MRS}_{XY} = \\mathrm{MRT}_{XY} = \\frac{MC_X}{MC_Y}$', 'IC tangent to PPF at output bundle', 'Consumers set $\\mathrm{MRS} = p_x/p_y$ and competitive firms set $p_i = MC_i$.'],
])}

<h3 data-sec="3. Fundamental Theorems of Welfare Economics">3. First &amp; Second Fundamental Welfare Theorems</h3>
${VS(
  'First Welfare Theorem ("Invisible Hand")',
  ['<b>Statement:</b> Every Walrasian (competitive) equilibrium allocation is <b>Pareto efficient</b>.', '<b>Required assumption:</b> Only <b>local non-satiation</b> (LNS) of preferences + complete markets + price-taking (no externalities, market power, or asymmetric info).', '<b>Does NOT need convexity!</b> Says nothing about equity/fairness — a dictator holding everything is Pareto efficient.'],
  'Second Welfare Theorem (Separation of Equity & Efficiency)',
  ['<b>Statement:</b> Any Pareto efficient allocation can be supported as a Walrasian equilibrium after suitable <b>lump-sum transfers</b> of endowments.', '<b>Required assumptions:</b> <b>Convex</b> preferences, convex production sets, and non-distortionary lump-sum transfers (not distortionary income/commodity taxes!).', '<b>Fails if:</b> Increasing returns to scale (non-convex technology) or non-convex preferences exist.']
)}

<div style="margin:10px 0;">
<svg id="ge-swf" viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: UPF & Social Welfare Optima -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Utility Possibility Frontier (UPF) &amp; SWF</text>
    <line x1="34" y1="104" x2="294" y2="104" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="104" x2="34" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- UPF -->
    <path d="M34,34 Q180,40 248,104" fill="rgba(124,58,237,0.07)" stroke="#7c3aed" stroke-width="2"/>
    <!-- Benthamite (straight line slope -1) -->
    <line x1="106" y1="26" x2="226" y2="96" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4,2"/>
    <!-- Rawlsian (L-shaped on 45-deg line) -->
    <polyline points="122,28 122,60 218,60" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <line x1="34" y1="104" x2="176" y2="30" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
    <circle cx="122" cy="60" r="3.2" fill="#16a34a"/>
    <circle cx="164" cy="60" r="3.2" fill="#0284c7"/>
    <text x="108" y="54" text-anchor="end" font-size="8.2" font-weight="700" fill="#166534">Rawls</text>
    <text x="174" y="57" font-size="8.2" font-weight="700" fill="#0369a1">Bentham</text>
    <text x="296" y="108" font-size="8.5" fill="#334155">U₁</text>
    <text x="24" y="32" font-size="8.5" fill="#334155">U₂</text>
    <text x="160" y="118" text-anchor="middle" font-size="8.2" fill="#475569">Bliss Point = Tangency of SWF to UPF</text>
  </g>
  <!-- Right: Arrow's Impossibility Theorem -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="316" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Arrow's Impossibility Theorem (≥ 3 Alternatives)</text>
    <text x="14" y="37" font-size="9" fill="#0f172a">No social welfare ordering satisfies ALL 4 axioms:</text>
    <text x="18" y="54" font-size="8.8" fill="#334155">1. Unrestricted Domain (U): Any individual rankings allowed</text>
    <text x="18" y="69" font-size="8.8" fill="#334155">2. Weak Pareto (P): Everyone prefers x to y ⇒ society does</text>
    <text x="18" y="84" font-size="8.8" fill="#334155">3. Independence of Irrelevant Alternatives (IIA)</text>
    <text x="18" y="99" font-size="8.8" fill="#334155">4. Non-Dictatorship (D): No single individual dictates all</text>
    <text x="158" y="116" text-anchor="middle" font-size="8.5" font-weight="700" fill="#be123c">Condorcet Paradox: Majority voting can cycle!</text>
  </g>
</svg>
</div>

<h3 data-sec="4. Social Welfare Functions (SWF)">4. Social Welfare Functions (Bergson–Samuelson)</h3>
${T(['Social Welfare Function', 'Formula $W(U_1, \\dots, U_m)$', 'Inequality Aversion &amp; Key Property'], [
  ['<b>Utilitarian (Benthamite)</b>', '$W = \\sum_{i=1}^m U_i$', 'Zero inequality aversion; linear social ICs (slope $-1$); maximizes total utility regardless of distribution.'],
  ['<b>Rawlsian (Maximin)</b>', '$W = \\min\\{U_1, U_2, \\dots, U_m\\}$', 'Infinite inequality aversion; L-shaped social ICs; cares only about the worst-off individual.'],
  ['<b>Nash / Cobb–Douglas</b>', '$W = \\prod_{i=1}^m U_i^{\\alpha_i}$', 'Intermediate inequality aversion; strictly quasi-concave; invariant to individual utility scaling.'],
  ['<b>Weighted Utilitarian</b>', '$W = \\sum_{i=1}^m a_i U_i$ ($a_i > 0$)', 'Maximizing $W$ over feasible allocations ALWAYS yields a <b>Pareto efficient</b> allocation (monotonicity).'],
])}

${key('<b>SWF &amp; Pareto Efficiency (JAM EN 2026 Q15):</b> Any Bergson–Samuelson SWF $W = f(U_1, \\dots, U_m)$ that is <b>strictly increasing</b> in every $U_i$ guarantees that its maximum on the UPF is Pareto efficient. Note that $W$ requires <i>interpersonal utility comparisons</i> (cardinal utility), unlike Pareto efficiency which is purely ordinal.')}

<div style="margin:10px 0;">
<svg id="ge-three-eff" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">Three Marginal Efficiency Conditions of Competitive General Equilibrium</text>
  <rect x="24" y="34" width="198" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="123" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">1. Exchange</text><text x="123" y="68" text-anchor="middle" font-size="8.2" fill="#0c4a6e">MRS(A) = MRS(B) = pₓ/pᵧ</text>
  <rect x="241" y="34" width="198" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="340" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">2. Production</text><text x="340" y="68" text-anchor="middle" font-size="8.2" fill="#14532d">MRTS(X) = MRTS(Y) = w/r</text>
  <rect x="458" y="34" width="198" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="557" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">3. Product-Mix</text><text x="557" y="68" text-anchor="middle" font-size="8.2" fill="#78350f">MRS = MRT = MC(X)/MC(Y)</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Walrasian Price Ratio for Cobb–Douglas Exchange (JAM EN 2024 Q60)',
  'Two consumers A and B have $U_A = 2X^{0.4}Y^{0.6}$ and $U_B = X^{0.3}Y^{0.7}$. Each is initially endowed with $(50, 20)$ of $(X, Y)$. Find the equilibrium price ratio $p_x / p_y$.',
  'Total endowments: $\\bar X = 100$, $\\bar Y = 40$. Both agents have endowment income $m = 50p_x + 20p_y$.<br/>Demands for $X$: $x_A = \\frac{0.4m}{p_x}$, $x_B = \\frac{0.3m}{p_x}$.<br/>Market clearing for $X$: $x_A + x_B = \\frac{0.7(50p_x + 20p_y)}{p_x} = 100 \\implies 35 + 14\\frac{p_y}{p_x} = 100$.<br/>Hence $14\\frac{p_y}{p_x} = 65 \\implies \\frac{p_x}{p_y} = \\frac{14}{65} \\approx$ <b>0.215</b>.')}

${ex('2. Mixed Cobb–Douglas &amp; Leontief Exchange Equilibrium (JAM EN 2021 Q51)',
  'Amar has $U_A = f_A^2 w_A$ with endowment $(2, 5)$; Barun has $U_B = \\min\\{f_B, w_B\\}$ with endowment $(8, 5)$. Normalize $p_w = 1$. Find the equilibrium price of food $p_f$.',
  'Total endowments: $\\bar F = 10$, $\\bar W = 10$. Let $p_f = p, p_w = 1$.<br/>Amar ($2/3$ on food, $1/3$ on water): $w_A = \\frac{1}{3}(2p + 5)$.<br/>Barun ($f_B = w_B$): $w_B = \\frac{8p + 5}{p + 1}$.<br/>Clear water market: $\\frac{2p+5}{3} + \\frac{8p+5}{p+1} = 10 \\implies (2p+5)(p+1) + 3(8p+5) = 30(p+1) \\implies 2p^2 + p - 10 = 0 \\implies (2p+5)(p-2) = 0$. Since $p > 0$, $p_f =$ <b>2</b>.')}

${ex('3. Contract Curve with a Bad Commodity (JAM EN 2022 Q26)',
  'Ravi has $U_R = \\beta\\ln(xy)$ and Suraj has $U_S = (x/y)^\\alpha$ ($\\alpha, \\beta > 0$) with total endowments $(A, B)$. Describe the contract curve.',
  'For Ravi, both $x$ and $y$ are goods ($\\partial U_R/\\partial x > 0, \\partial U_R/\\partial y > 0$).<br/>For Suraj, $x$ is a good ($\\partial U_S/\\partial x > 0$) while $y$ is a <b>bad</b> ($\\partial U_S/\\partial y < 0$)!<br/>Therefore, giving Suraj any $y > 0$ is Pareto dominated by transferring all $y$ to Ravi (both become strictly better off!). Thus the contract curve is the <b>top edge $y_S = 0$ (i.e., $y_R = B$)</b>.')}

${ex('4. Non-Convex Exchange Economy $u_i = \\max\\{x_i, y_i\\}$ (JAM EN 2023 Q32)',
  'Two agents have $u_i(x_i, y_i) = \\max\\{x_i, y_i\\}$ with aggregate endowment $(30, 10)$. Check whether $(20, 5; 10, 5)$ or $(30, 0; 0, 10)$ is Pareto optimal.',
  'At $(30, 0; 0, 10)$, utilities are $(30, 10)$. Raising Agent 2\'s utility above $10$ requires giving Agent 2 strictly more than $10$ units of $X$ (since total $Y = 10$), which forces $x_1 < 20$ and strictly lowers Agent 1\'s utility below $30$. Hence <b>$(30, 0; 0, 10)$ is Pareto optimal</b>.<br/>In contrast, $(20, 5; 10, 5)$ gives utilities $(20, 10)$ and is strictly Pareto dominated by $(25, 0; 5, 10)$, which yields $(25, 10)$ (strictly higher for Agent 1, unchanged for Agent 2). Thus allocations with wasted positive $y_i$ alongside $x_i > y_i$ are <b>NOT Pareto optimal</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'Walrasian equilibrium determines <b>relative prices only</b> ($p_x/p_y$); always normalize one price to $1$.',
  'By <b>Walras\' Law</b>, $p \\cdot z(p) \\equiv 0$ holds for EVERY price vector $p > 0$ (not just at equilibrium!).',
  'First Welfare Theorem needs only <b>local non-satiation</b> (no convexity); Second Welfare Theorem requires <b>convexity</b> + lump-sum transfers.',
  'Watch for non-standard utilities in Edgeworth boxes: bad goods ($x/y$) push the contract curve to an edge; $\\max\\{x,y\\}$ pushes Pareto optima to boundaries.',
  'Benthamite SWF maximizes $\\sum U_i$; Rawlsian maximizes $\\min\\{U_i\\}$; Arrow\'s theorem proves no voting rule satisfies U + P + IIA + D for $\\ge 3$ options.',
])}
{{CTA}}`
