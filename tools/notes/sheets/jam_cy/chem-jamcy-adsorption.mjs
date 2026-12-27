import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Chemistry revision sheet for Surface Chemistry & Adsorption: physisorption vs chemisorption, Freundlich/Langmuir/BET isotherms, isosteric enthalpy, Gibbs adsorption equation, surface tension work, heterogeneous catalysis (LH & ER), and colloids/CMC/zeta potential.',
  refs: ['Atkins’ Physical Chemistry', 'Puri, Sharma & Pathania — Physical Chemistry', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'Adsorption thermodynamics, physisorption vs chemisorption, Freundlich/Langmuir/BET isotherms, dissociative & competitive adsorption, isosteric enthalpy, Gibbs adsorption & surface excess, heterogeneous catalysis (Langmuir–Hinshelwood & Eley–Rideal), colloids, CMC, micelles & zeta potential',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '9 tagged (2016–2026)'],
  ['Mix', '4 MCQ · 3 MSQ · 2 NAT'],
  ['Focus', 'Langmuir (5/9), Freundlich, isosteric ΔH, surface work'],
  ['Traps', 'Units of K, sign of ΔH_ads, θ vs (1−θ) in rate laws'],
])}

${MAP('Big-Picture Concept Map — Surface Chemistry & Adsorption', `<svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of surface chemistry and adsorption">
  <defs>
    <marker id="ads-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="46" width="112" height="50" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="64" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Thermodynamics</text>
  <text x="64" y="83" text-anchor="middle" font-size="9.5" fill="#312e81">ΔG &lt; 0 · ΔH &lt; 0</text>

  <line x1="120" y1="71" x2="148" y2="71" stroke="#475569" stroke-width="1.4" marker-end="url(#ads-arr)"/>

  <rect x="150" y="14" width="122" height="44" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.4"/>
  <text x="211" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="#164e63">Physisorption</text>
  <text x="211" y="48" text-anchor="middle" font-size="9" fill="#155e75">vdW · multilayer · rev.</text>

  <rect x="150" y="84" width="122" height="44" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
  <text x="211" y="103" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c2d12">Chemisorption</text>
  <text x="211" y="118" text-anchor="middle" font-size="9" fill="#9a3412">covalent · monolayer</text>

  <line x1="272" y1="36" x2="306" y2="62" stroke="#475569" stroke-width="1.3" marker-end="url(#ads-arr)"/>
  <line x1="272" y1="106" x2="306" y2="80" stroke="#475569" stroke-width="1.3" marker-end="url(#ads-arr)"/>

  <rect x="308" y="20" width="126" height="102" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="371" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Isotherms</text>
  <line x1="322" y1="47" x2="420" y2="47" stroke="#bbf7d0" stroke-width="1"/>
  <text x="371" y="64" text-anchor="middle" font-size="9.5" fill="#166534">Freundlich (emp.)</text>
  <text x="371" y="82" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">Langmuir (★ JAM)</text>
  <text x="371" y="100" text-anchor="middle" font-size="9.5" fill="#166534">BET (multilayer)</text>
  <text x="371" y="114" text-anchor="middle" font-size="8.5" fill="#15803d">θ = KP / (1 + KP)</text>

  <line x1="434" y1="46" x2="466" y2="36" stroke="#475569" stroke-width="1.3" marker-end="url(#ads-arr)"/>
  <line x1="434" y1="92" x2="466" y2="104" stroke="#475569" stroke-width="1.3" marker-end="url(#ads-arr)"/>

  <rect x="468" y="12" width="202" height="50" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="569" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">Heterogeneous Catalysis</text>
  <text x="569" y="49" text-anchor="middle" font-size="9.2" fill="#9d174d">Langmuir–Hinshelwood · Eley–Rideal</text>

  <rect x="468" y="78" width="202" height="52" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>
  <text x="569" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Gibbs &amp; Colloids</text>
  <text x="569" y="115" text-anchor="middle" font-size="9.2" fill="#334155">Surface excess Γ · CMC · ζ potential</text>
</svg>`, 'High-level roadmap: JAM CY prioritizes Langmuir isotherm derivations/MSQs, Freundlich plots, isosteric enthalpy NATs, and surface tension work.')}

<h3 data-sec="Thermodynamics of Adsorption">1. Fundamentals &amp; Thermodynamics of Adsorption</h3>
${C('<b>Adsorption</b> is the accumulation of molecular species (<b>adsorbate</b>) at the surface of a solid or liquid (<b>adsorbent</b>), driven by unbalanced residual surface forces. Unlike <b>absorption</b> (bulk penetration), adsorption is strictly an interfacial phenomenon. When a gas adsorbs spontaneously on a solid at constant $T$ and $P$, the translational freedom of gas molecules decreases drastically, so $\\Delta S_{\\text{ads}} &lt; 0$.')}

${bento(
  span(6, F('Gibbs Criterion (Spontaneous)', '$\\Delta G_{\\text{ads}} = \\Delta H_{\\text{ads}} - T\\Delta S_{\\text{ads}} &lt; 0$', 'Requires ΔH_ads < 0 and |ΔH_ads| > |TΔS_ads|')),
  span(6, F('Isosteric Enthalpy (Clausius–Clapeyron)', '$\\ln\\!\\left(\\frac{P_2}{P_1}\\right) = -\\frac{\\Delta H_{\\text{ads}}}{R}\\!\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$', 'At constant surface coverage θ (constant volume adsorbed)')),
)}

${C('The <b>isosteric enthalpy of adsorption</b> ($\\Delta H_{\\text{ads}}$) is measured at <i>constant coverage</i> $\\theta$ (same amount adsorbed per unit mass of adsorbent). Since adsorption is exothermic, $\\Delta H_{\\text{ads}} &lt; 0$: increasing temperature $T_2 &gt; T_1$ requires a higher pressure $P_2 &gt; P_1$ to maintain the same coverage $\\theta$.')}

${trap('In the Clausius–Clapeyron form $\\ln(P_2/P_1) = -(\\Delta H_{\\text{ads}}/R)(1/T_2 - 1/T_1)$, do NOT confuse the sign! If $T_2 &gt; T_1$, then $(1/T_2 - 1/T_1) &lt; 0$. Since $P_2 &gt; P_1$, $\\ln(P_2/P_1) &gt; 0$, forcing $\\Delta H_{\\text{ads}} &lt; 0$ (exothermic). Always verify your final NAT answer is negative!')}

<h3 data-sec="Physisorption vs Chemisorption">2. Physisorption vs Chemisorption</h3>
${VS(
  'Physisorption (Physical Adsorption)',
  [
    '<b>Forces:</b> Weak van der Waals (dispersion / London) forces [JAM 2022].',
    '<b>Enthalpy ($\\Delta H_{\\text{ads}}$):</b> Low, $-20$ to $-40\\,\\text{kJ mol}^{-1}$.',
    '<b>Activation energy ($E_a$):</b> Practically zero; rapid even at low $T$.',
    '<b>Specificity:</b> Non-specific; occurs for all gases near liquefaction.',
    '<b>Layers:</b> Multilayer adsorption possible at high pressure.',
    '<b>Reversibility:</b> Reversible; decreases monotonically with rising $T$.',
  ],
  'Chemisorption (Chemical Adsorption)',
  [
    '<b>Forces:</b> Strong chemical (covalent / ionic) bond formation.',
    '<b>Enthalpy ($\\Delta H_{\\text{ads}}$):</b> High, $-80$ to $-400\\,\\text{kJ mol}^{-1}$.',
    '<b>Activation energy ($E_a$):</b> Significant ($E_a &gt; 0$); often called <i>activated adsorption</i>.',
    '<b>Specificity:</b> Highly specific; depends on chemical affinity.',
    '<b>Layers:</b> Strictly unimolecular (monolayer) only.',
    '<b>Reversibility:</b> Usually irreversible; isobar passes through a maximum.',
  ]
)}

${MAP('Potential Energy Curve: Physisorption vs Chemisorption', `<svg viewBox="0 0 680 190" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Potential energy diagram for physisorption and chemisorption">
  <!-- Axes -->
  <line x1="65" y1="18" x2="65" y2="165" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="65" y1="90" x2="640" y2="90" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,4"/>
  <line x1="65" y1="165" x2="640" y2="165" stroke="#1e293b" stroke-width="1.5"/>
  <text x="20" y="94" font-size="10.5" font-weight="600" fill="#1e293b" transform="rotate(-90 20 94)" text-anchor="middle">Potential Energy (V)</text>
  <text x="352" y="183" font-size="10.5" font-weight="600" fill="#1e293b" text-anchor="middle">Distance from Surface (r)</text>
  <text x="58" y="94" font-size="9" fill="#64748b" text-anchor="end">0</text>

  <!-- Physisorption curve (shallow well at larger r) -->
  <path d="M 215 18 Q 255 118 320 118 Q 410 118 620 91" fill="none" stroke="#0891b2" stroke-width="2.2"/>
  <text x="530" y="83" font-size="9.5" font-weight="600" fill="#0891b2">Physisorption (vdW)</text>

  <!-- Chemisorption curve (deep well at smaller r) -->
  <path d="M 105 18 Q 145 156 195 156 Q 235 156 268 74 Q 290 28 335 28 L 620 28" fill="none" stroke="#ea580c" stroke-width="2.2"/>
  <text x="520" y="22" font-size="9.5" font-weight="600" fill="#ea580c">Chemisorption (dissociated)</text>

  <!-- ΔH labels -->
  <line x1="320" y1="90" x2="320" y2="118" stroke="#0891b2" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="328" y="108" font-size="9" fill="#0e7490">ΔH_phys</text>

  <line x1="195" y1="90" x2="195" y2="156" stroke="#ea580c" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="202" y="135" font-size="9" fill="#c2410c">ΔH_chem</text>

  <!-- Crossover / Ea -->
  <circle cx="256" cy="100" r="3.5" fill="#dc2626"/>
  <line x1="256" y1="90" x2="256" y2="100" stroke="#dc2626" stroke-width="1.4"/>
  <text x="275" y="75" font-size="9" font-weight="600" fill="#b91c1c">Crossover (E_a)</text>
</svg>`, 'At large distances, physisorption dominates. Crossing into the deeper chemisorption well requires overcoming the activation barrier at the intersection point.')}

<h3 data-sec="Freundlich &amp; Langmuir Isotherms">3. Freundlich &amp; Langmuir Adsorption Isotherms</h3>
${C('<b>Freundlich isotherm</b> is an empirical relation for adsorption on heterogeneous surfaces at moderate pressures. Here $x$ is the mass of adsorbate, $m$ is the mass of adsorbent, $P$ is pressure, and $k, n$ are empirical constants ($n &gt; 1$).')}

${bento(
  span(6, F('Freundlich Isotherm', '$\\frac{x}{m} = k\\,P^{1/n} \\quad (n &gt; 1)$', 'Empirical; valid over intermediate pressure range')),
  span(6, F('Freundlich Linear Form', '$\\log\\!\\left(\\frac{x}{m}\\right) = \\log k + \\frac{1}{n}\\log P$', 'Straight line: slope = 1/n, intercept = log k [JAM 2018]')),
)}

${C('<b>Langmuir isotherm</b> (1916) is the most heavily tested model in IIT JAM CY (5 out of 9 PYQs). It derives the fractional surface coverage $\\theta = \\frac{V}{V_m} = \\frac{N_{\\text{occ}}}{N}$ from kinetic equilibrium between adsorption and desorption.')}

${PTS('Five Core Assumptions of Langmuir Isotherm [JAM 2016, 2024 MSQ]', [
  '<b>Monolayer only:</b> Adsorption cannot proceed beyond a single molecular layer.',
  '<b>Uniform surface:</b> All $N$ adsorption sites are energetically equivalent (homogenous surface).',
  '<b>No lateral interactions:</b> Adsorbed molecules do not interact with each other (enthalpy $\\Delta H_{\\text{ads}}$ is independent of $\\theta$).',
  '<b>Dynamic equilibrium:</b> At equilibrium, rate of adsorption equals rate of desorption ($r_a = r_d$).',
  '<b>Localized adsorption:</b> Each site can hold at most one adsorbate molecule; gas behaves ideally.',
])}

${DERIVE('Kinetic Derivation of Langmuir Isotherm [JAM 2025]', [
  'Let $N$ be total surface sites and $\\theta$ the fractional coverage. Vacant sites $= N(1 - \\theta)$; occupied sites $= N\\theta$.',
  'Rate of adsorption: $r_a = k_a P N (1 - \\theta) \\propto P(1 - \\theta)$.',
  'Rate of desorption: $r_d = k_d N \\theta \\propto \\theta$.',
  'At dynamic equilibrium ($r_a = r_d$): $k_a P (1 - \\theta) = k_d \\theta \\implies \\theta = \\frac{k_a P}{k_d + k_a P} = \\frac{KP}{1 + KP}$, where $K = \\frac{k_a}{k_d}$.',
])}

${bento(
  span(6, F('Langmuir Fractional Coverage', '$\\theta = \\frac{KP}{1 + KP}, \\quad K = \\frac{k_a}{k_d}$', 'Units of K are inverse pressure (bar⁻¹ or atm⁻¹)')),
  span(6, F('Linearized Form (Hanes–Woolf)', '$\\frac{P}{V} = \\frac{1}{KV_m} + \\frac{P}{V_m}$', 'Slope = 1/V_m, intercept = 1/(KV_m)')),
  span(6, F('Dissociative Adsorption (A₂ → 2A_ads)', '$\\theta = \\frac{(KP)^{1/2}}{1 + (KP)^{1/2}}$', 'r_a = k_a P(1−θ)² ; r_d = k_d θ²')),
  span(6, F('Competitive Adsorption (A &amp; B)', '$\\theta_A = \\frac{K_A P_A}{1 + K_A P_A + K_B P_B}$', 'Both gases compete for the same N sites')),
)}

${T(['Pressure Regime', 'Condition', 'Simplified Form', 'Effective Order'], [
  ['Low pressure', '$KP \\ll 1$', '$\\theta \\approx KP$', '1st order in $P$ (linear)'],
  ['Intermediate', '$KP \\sim 1$', '$\\theta = \\frac{KP}{1 + KP}$', 'Fractional ($0 &lt; \\text{order} &lt; 1$)'],
  ['High pressure', '$KP \\gg 1$', '$\\theta \\approx 1$ (saturation)', '0th order in $P$ (plateau)'],
])}

${MAP('Langmuir Saturation Curve &amp; Linearized Freundlich Plot', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Langmuir and Freundlich adsorption isotherm plots">
  <!-- Panel A: Langmuir -->
  <text x="170" y="18" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">(A) Langmuir Isotherm: θ vs P</text>
  <line x1="48" y1="150" x2="310" y2="150" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="48" y1="30" x2="48" y2="150" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="48" y1="42" x2="300" y2="42" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="40" y="46" font-size="9.5" fill="#475569" text-anchor="end">1</text>
  <text x="40" y="153" font-size="9.5" fill="#475569" text-anchor="end">0</text>
  <text x="20" y="90" font-size="10" font-weight="600" fill="#1e293b" transform="rotate(-90 20 90)" text-anchor="middle">θ = V/V_m</text>
  <text x="180" y="171" font-size="10" font-weight="600" fill="#1e293b" text-anchor="middle">Pressure (P)</text>

  <path d="M 48 150 Q 95 58 175 48 T 300 44" fill="none" stroke="#4f46e5" stroke-width="2.2"/>
  <path d="M 48 150 Q 125 88 210 66 T 300 54" fill="none" stroke="#0891b2" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="242" y="38" font-size="9" font-weight="600" fill="#4f46e5">T₁ (lower T)</text>
  <text x="242" y="71" font-size="9" font-weight="600" fill="#0891b2">T₂ (higher T)</text>
  <text x="115" y="138" font-size="8.5" fill="#64748b">θ ≈ KP</text>

  <!-- Divider -->
  <line x1="340" y1="22" x2="340" y2="170" stroke="#e2e8f0" stroke-width="1.2"/>

  <!-- Panel B: Freundlich -->
  <text x="510" y="18" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">(B) Freundlich Log Plot</text>
  <line x1="390" y1="150" x2="645" y2="150" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="390" y1="30" x2="390" y2="150" stroke="#1e293b" stroke-width="1.4"/>
  <text x="368" y="90" font-size="10" font-weight="600" fill="#1e293b" transform="rotate(-90 368 90)" text-anchor="middle">log(x/m)</text>
  <text x="518" y="171" font-size="10" font-weight="600" fill="#1e293b" text-anchor="middle">log P</text>

  <line x1="390" y1="120" x2="625" y2="48" stroke="#16a34a" stroke-width="2.2"/>
  <circle cx="390" cy="120" r="3" fill="#16a34a"/>
  <text x="398" y="132" font-size="9" fill="#15803d">intercept = log k</text>
  <line x1="480" y1="92" x2="560" y2="92" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="560" y1="92" x2="560" y2="68" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="566" y="83" font-size="9" font-weight="600" fill="#15803d">slope = 1/n</text>
</svg>`, 'At higher temperature T₂ > T₁, Langmuir equilibrium constant K decreases, lowering θ at the same pressure P.')}

<h3 data-sec="BET Multilayer Isotherm">4. BET Adsorption Isotherm &amp; IUPAC Types</h3>
${C('The <b>Brunauer–Emmett–Teller (BET)</b> isotherm extends Langmuir theory to <b>multilayer physisorption</b>. It assumes the first layer has enthalpy of adsorption $\\Delta H_1$, while the second and all subsequent layers have enthalpy equal to the enthalpy of liquefaction ($\\Delta H_L$). Here $P_0$ is the saturation vapour pressure of the liquid adsorbate, $V_m$ is the monolayer volume, and $c$ is a constant related to the net heat of adsorption.')}

${bento(
  span(12, F('BET Linearized Equation', '$\\frac{P}{V(P_0 - P)} = \\frac{1}{V_m c} + \\frac{c - 1}{V_m c}\\left(\\frac{P}{P_0}\\right)$', 'Valid typically for 0.05 < P/P₀ < 0.35 · c ≈ exp[(ΔH_des − ΔH_vap)/RT]')),
  span(6, F('Monolayer Volume from BET Plot', '$V_m = \\frac{1}{\\text{slope} + \\text{intercept}}$', 'Since slope = (c−1)/(V_m c) and int = 1/(V_m c)')),
  span(6, F('Specific Surface Area', '$S_{\\text{sp}} = \\frac{V_m}{22414\\,\\text{cm}^3} N_A \\, \\sigma_{\\text{mol}}$', 'σ_mol = cross-sectional area of one gas molecule (N₂: 16.2 Å²)')),
)}

${MAP('IUPAC Adsorption Isotherms (Types I–III) &amp; BET Plot', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IUPAC isotherm types and BET linear plot">
  <!-- Panel A: Types -->
  <text x="168" y="18" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">(A) IUPAC Isotherm Types</text>
  <line x1="46" y1="150" x2="305" y2="150" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="46" y1="28" x2="46" y2="150" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="290" y1="28" x2="290" y2="150" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="290" y="164" font-size="9" fill="#475569" text-anchor="middle">P₀</text>
  <text x="172" y="172" font-size="10" font-weight="600" fill="#1e293b" text-anchor="middle">Relative Pressure (P/P₀)</text>
  <text x="20" y="88" font-size="10" font-weight="600" fill="#1e293b" transform="rotate(-90 20 88)" text-anchor="middle">V_ads</text>

  <!-- Type I -->
  <path d="M 46 150 Q 65 92 140 90 L 285 88" fill="none" stroke="#4f46e5" stroke-width="2"/>
  <text x="205" y="82" font-size="8.8" font-weight="600" fill="#4f46e5">Type I (Langmuir)</text>

  <!-- Type II -->
  <path d="M 46 150 Q 65 72 135 66 Q 230 60 282 32" fill="none" stroke="#0891b2" stroke-width="2"/>
  <text x="145" y="54" font-size="8.8" font-weight="600" fill="#0891b2">Type II (BET, c &gt; 2)</text>

  <!-- Type III -->
  <path d="M 46 150 Q 170 146 245 102 Q 270 76 286 35" fill="none" stroke="#ea580c" stroke-width="2"/>
  <text x="195" y="132" font-size="8.8" font-weight="600" fill="#ea580c">Type III (c &lt; 2)</text>

  <line x1="340" y1="22" x2="340" y2="170" stroke="#e2e8f0" stroke-width="1.2"/>

  <!-- Panel B: BET plot -->
  <text x="510" y="18" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">(B) Linearized BET Plot</text>
  <line x1="392" y1="150" x2="642" y2="150" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="392" y1="28" x2="392" y2="150" stroke="#1e293b" stroke-width="1.4"/>
  <text x="366" y="88" font-size="9.5" font-weight="600" fill="#1e293b" transform="rotate(-90 366 88)" text-anchor="middle">P / [V(P₀ − P)]</text>
  <text x="518" y="172" font-size="10" font-weight="600" fill="#1e293b" text-anchor="middle">P / P₀</text>

  <line x1="392" y1="128" x2="615" y2="42" stroke="#16a34a" stroke-width="2.2"/>
  <circle cx="392" cy="128" r="3" fill="#16a34a"/>
  <text x="402" y="140" font-size="9" fill="#15803d">int = 1 / (V_m c)</text>
  <text x="515" y="66" font-size="9" font-weight="600" fill="#15803d">slope = (c − 1)/(V_m c)</text>
</svg>`, 'Type I corresponds to microporous solids (monolayer saturation); Type II is typical of non-porous/macroporous multilayer adsorption.')}

<h3 data-sec="Gibbs Adsorption &amp; Surface Excess">5. Gibbs Adsorption Equation &amp; Surface Work</h3>
${C('When a solute lowers the surface tension $\\gamma$ of a solvent ($d\\gamma/dc &lt; 0$), it accumulates at the interface — positive <b>surface excess</b> $\\Gamma_2 &gt; 0$ (e.g., soaps, surfactants, stearic acid). Conversely, strong electrolytes (e.g., NaCl) raise surface tension ($d\\gamma/dc &gt; 0$), giving negative adsorption ($\\Gamma_2 &lt; 0$).')}

${bento(
  span(6, F('Gibbs Adsorption Equation', '$\\Gamma_2 = -\\frac{c}{RT}\\left(\\frac{\\partial \\gamma}{\\partial c}\\right)_T$', 'Dilute ideal solution (replace c by activity a for real solutions)')),
  span(6, F('Surface Work &amp; Surface Pressure', '$w = \\gamma\\,\\Delta A, \\qquad \\pi = \\gamma_0 - \\gamma$', 'γ in N m⁻¹ = J m⁻² · π = film pressure [JAM 2020]')),
)}

${key('For a dilute monolayer spreading on water, $\\gamma_0$ is the surface tension of pure water ($0.072\\,\\text{N m}^{-1}$ at $25^\\circ\\text{C}$) and $\\gamma$ is the surface tension of the film-covered surface. The work required to change area by $\\Delta A$ is $w = \\gamma\\,\\Delta A$. Remember: $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$!')}

<h3 data-sec="Heterogeneous Catalysis">6. Heterogeneous Catalysis: LH &amp; ER Mechanisms</h3>
${C('Solid catalysts accelerate gas-phase reactions by adsorbing reactants and providing a lower activation energy pathway. Two canonical mechanisms govern surface-catalyzed bimolecular reactions $A + B \\to P$:')}

${MAP('Langmuir–Hinshelwood (LH) vs Eley–Rideal (ER) Mechanisms', `<svg viewBox="0 0 680 162" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Langmuir-Hinshelwood and Eley-Rideal catalysis mechanisms">
  <!-- Panel A: LH -->
  <text x="165" y="20" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">(A) Langmuir–Hinshelwood (LH)</text>
  <rect x="40" y="106" width="250" height="22" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
  <text x="165" y="121" font-size="9.5" font-weight="600" fill="#1e293b" text-anchor="middle">Catalyst Surface</text>

  <circle cx="122" cy="86" r="15" fill="#4f46e5"/>
  <text x="122" y="90" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle">A</text>
  <line x1="122" y1="101" x2="122" y2="106" stroke="#1e293b" stroke-width="2"/>

  <circle cx="206" cy="86" r="15" fill="#0891b2"/>
  <text x="206" y="90" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle">B</text>
  <line x1="206" y1="101" x2="206" y2="106" stroke="#1e293b" stroke-width="2"/>

  <path d="M 141 86 L 187 86" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2"/>
  <text x="164" y="60" font-size="9.2" font-weight="600" fill="#b91c1c" text-anchor="middle">Both A &amp; B adsorbed</text>
  <text x="165" y="148" font-size="9.5" fill="#334155" text-anchor="middle">r = k · θ_A · θ_B</text>

  <line x1="340" y1="18" x2="340" y2="152" stroke="#e2e8f0" stroke-width="1.2"/>

  <!-- Panel B: ER -->
  <text x="515" y="20" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">(B) Eley–Rideal (ER)</text>
  <rect x="390" y="106" width="250" height="22" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
  <text x="515" y="121" font-size="9.5" font-weight="600" fill="#1e293b" text-anchor="middle">Catalyst Surface</text>

  <circle cx="515" cy="86" r="15" fill="#4f46e5"/>
  <text x="515" y="90" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle">A</text>
  <line x1="515" y1="101" x2="515" y2="106" stroke="#1e293b" stroke-width="2"/>

  <circle cx="515" cy="42" r="14" fill="#ea580c"/>
  <text x="515" y="46" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle">B</text>
  <line x1="515" y1="56" x2="515" y2="69" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="576" y="46" font-size="9" font-weight="600" fill="#9a3412">Gas phase B</text>
  <text x="515" y="148" font-size="9.5" fill="#334155" text-anchor="middle">r = k · θ_A · P_B</text>
</svg>`, 'In LH kinetics, the rate passes through a maximum as P_A increases (self-poisoning at high P_A displaces B). In ER kinetics, rate is strictly 1st order in P_B.')}

${bento(
  span(6, F('LH Rate Law', '$r = k\\,\\frac{K_A P_A\\,K_B P_B}{(1 + K_A P_A + K_B P_B)^2}$', 'Rate peaks when θ_A = θ_B = 0.5')),
  span(6, F('ER Rate Law', '$r = k\\,\\frac{K_A P_A\\,P_B}{1 + K_A P_A}$', 'Linear in P_B; saturates in P_A at high pressure')),
)}

<h3 data-sec="Colloids, CMC &amp; Zeta Potential">7. Colloids, Micelles, CMC &amp; Zeta Potential</h3>
${C('<b>Associated colloids (micelles)</b> form when amphiphilic surfactant molecules self-assemble above a threshold concentration called the <b>Critical Micelle Concentration (CMC)</b> and above the <b>Krafft temperature ($T_K$)</b>. For non-ionic surfactants, phase separation occurs above the <b>cloud point</b>.')}

${MAP('Electrical Double Layer (Zeta Potential) &amp; CMC Breakpoint', `<svg viewBox="0 0 680 176" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zeta potential double layer and CMC property curves">
  <!-- Panel A: Double Layer -->
  <text x="165" y="18" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">(A) Electrical Double Layer &amp; ζ Potential</text>
  <rect x="44" y="34" width="28" height="114" fill="#334155"/>
  <text x="58" y="94" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">−</text>
  <rect x="72" y="34" width="38" height="114" fill="#dbeafe" opacity="0.7"/>
  <line x1="110" y1="34" x2="110" y2="148" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="91" y="159" font-size="8.2" fill="#1d4ed8" text-anchor="middle">Stern</text>
  <text x="135" y="159" font-size="8.2" fill="#475569" text-anchor="middle">Slipping plane</text>

  <!-- Potential curve -->
  <path d="M 72 44 Q 90 66 110 82 Q 165 118 285 138" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <circle cx="110" cy="82" r="3.5" fill="#dc2626"/>
  <text x="118" y="79" font-size="9.5" font-weight="700" fill="#b91c1c">ζ (zeta potential)</text>
  <text x="235" y="128" font-size="8.5" fill="#475569">Diffuse layer</text>

  <line x1="340" y1="18" x2="340" y2="162" stroke="#e2e8f0" stroke-width="1.2"/>

  <!-- Panel B: CMC -->
  <text x="515" y="18" font-size="11" font-weight="700" fill="#1e293b" text-anchor="middle">(B) Surfactant Properties vs [Surfactant]</text>
  <line x1="388" y1="146" x2="646" y2="146" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="388" y1="30" x2="388" y2="146" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="500" y1="30" x2="500" y2="146" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="500" y="160" font-size="9.2" font-weight="700" fill="#b91c1c" text-anchor="middle">CMC</text>

  <!-- Surface tension -->
  <path d="M 388 46 L 500 94 L 635 96" fill="none" stroke="#0891b2" stroke-width="2"/>
  <text x="598" y="89" font-size="8.6" font-weight="600" fill="#0891b2">γ (surface tension)</text>

  <!-- Molar conductivity -->
  <path d="M 388 58 L 500 66 L 635 128" fill="none" stroke="#4f46e5" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="560" y="136" font-size="8.6" font-weight="600" fill="#4f46e5">Λ_m</text>
</svg>`, 'Above CMC, surface tension γ plateaus while molar conductivity Λ_m drops sharply due to heavy, lower-mobility micelle formation.')}

${PTS('Schulze–Hardy Rule &amp; Electrokinetic Stability', [
  '<b>Zeta potential ($\\zeta$):</b> Potential difference between the fixed <b>Stern layer</b> (slipping plane) and the bulk solution. High $|\\zeta|$ prevents coagulation via electrostatic repulsion.',
  '<b>Schulze–Hardy rule:</b> Coagulating power of an oppositely charged ion increases steeply with its valency: $\\text{Al}^{3+} &gt; \\text{Ba}^{2+} &gt; \\text{Na}^+$ for negative sols (e.g., $\\text{As}_2\\text{S}_3$); $[\\text{Fe(CN)}_6]^{4-} &gt; \\text{PO}_4^{3-} &gt; \\text{SO}_4^{2-} &gt; \\text{Cl}^-$ for positive sols (e.g., $\\text{Fe(OH)}_3$).',
])}

<h3 data-sec="Worked examples">Worked examples (IIT JAM CY PYQs)</h3>

${ex(
  '1. Isosteric Enthalpy of Adsorption [JAM CY 2021 · NAT]',
  'Adsorption of a toxic gas on 1.0 g activated charcoal is $0.75\\,\\text{cm}^3$ both at $2.5\\,\\text{atm}, 140\\,\\text{K}$ and at $30.0\\,\\text{atm}, 280\\,\\text{K}$. Find the isosteric enthalpy of adsorption (in $\\text{kJ mol}^{-1}$). ($R = 8.314\\,\\text{J K}^{-1}\\text{mol}^{-1}$)',
  'Constant volume adsorbed $\\implies$ apply Clausius–Clapeyron equation:<br/>$\\ln\\!\\left(\\frac{30.0}{2.5}\\right) = -\\frac{\\Delta H_{\\text{ads}}}{8.314}\\left(\\frac{1}{280} - \\frac{1}{140}\\right)$<br/>$\\ln(12) = 2.4849 = -\\frac{\\Delta H_{\\text{ads}}}{8.314}\\left(-\\frac{1}{280}\\right) = \\frac{\\Delta H_{\\text{ads}}}{2327.92}$<br/>Since adsorption is exothermic: $\\Delta H_{\\text{ads}} = -2.4849 \\times 2327.92 \\approx -5785\\,\\text{J mol}^{-1} = \\mathbf{-5.78\\,\\text{kJ mol}^{-1}}$ (key: $-5.81$ to $-5.75$).'
)}

${ex(
  '2. Surface Work &amp; Surface Tension [JAM CY 2020 · NAT]',
  'A film of stearic acid partially covers the water surface in a container. The work needed to decrease this coverage by $1\\,\\text{cm}^2$ is $25.0 \\times 10^{-7}\\,\\text{J}$. Find the surface tension of the film (in $\\text{N m}^{-1}$). ($\gamma_{\\text{water}} = 0.072\\,\\text{N m}^{-1}$)',
  'Decreasing film coverage by $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$ exposes $1\\,\\text{cm}^2$ of pure water while reducing film area by $1\\,\\text{cm}^2$.<br/>$w = (\\gamma_{\\text{water}} - \\gamma_{\\text{film}})\\Delta A \\implies 25.0 \\times 10^{-7} = (0.072 - \\gamma_{\\text{film}}) \\times 10^{-4}$<br/>$0.072 - \\gamma_{\\text{film}} = 0.025 \\implies \\gamma_{\\text{film}} = 0.072 - 0.025 = \\mathbf{0.047\\,\\text{N m}^{-1}}$ (key: $0.04$ to $0.05$).'
)}

${ex(
  '3. Langmuir Equilibrium Coverage [JAM CY 2023 · MCQ]',
  'Adsorption of a gas follows the Langmuir isotherm. If $k_a/k_d = 1.0\\,\\text{bar}^{-1}$, the fraction of adsorption sites occupied at equilibrium under $2.0\\,\\text{bar}$ pressure at $25^\\circ\\text{C}$ is:',
  '$K = \\frac{k_a}{k_d} = 1.0\\,\\text{bar}^{-1}, \\quad P = 2.0\\,\\text{bar}$<br/>$\\theta = \\frac{KP}{1 + KP} = \\frac{1.0 \\times 2.0}{1 + 1.0 \\times 2.0} = \\mathbf{\\frac{2}{3} \\approx 0.67}$.'
)}

${ex(
  '4. Rate of Adsorption in Langmuir Model [JAM CY 2025 · MCQ]',
  'Consider Langmuir adsorption on a uniform surface having $N$ sites. If fractional coverage is $\\theta$, the rate of adsorption of the gas is proportional to:',
  'Adsorption requires a gas molecule colliding with an <b>unoccupied</b> site. Number of vacant sites $= N(1 - \\theta)$, and collision frequency $\\propto P$.<br/>Therefore, $r_a = k_a P N (1 - \\theta) \\propto \\mathbf{P(1 - \\theta)}$ (and at constant $P$, proportional to $1 - \\theta$).'
)}

${ex(
  '5. Langmuir Assumptions [JAM CY 2024 · MSQ]',
  'Identify the correct assumption(s) required to derive the Langmuir adsorption isotherm:',
  'Correct: <b>(a)</b> Adsorption stops at a monolayer; <b>(b)</b> All adsorption sites are energetically equivalent; <b>(c)</b> No lateral interactions between adsorbed molecules.<br/>Incorrect trap statement: “Enthalpy of adsorption decreases linearly with $\\theta$” (that is the <i>Temkin</i> isotherm, NOT Langmuir!).'
)}

${ex(
  '6. Langmuir Isotherm Limiting Behaviour [JAM CY 2026 · MSQ]',
  'For $\\theta = \\frac{Kp}{1+Kp}$, which statement(s) hold true?',
  '<b>(a)</b> At low $p$ ($Kp \\ll 1$), $\\theta \\approx Kp$ (linear).<br/><b>(b)</b> At high $p$ ($Kp \\gg 1$), $\\theta \\to 1$ (surface saturation).<br/><b>(c)</b> Plot of $1/\\theta$ vs $1/p$ is linear with slope $1/K$ and intercept $1$.<br/>All three statements are strictly TRUE.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the IIT JAM CY exam', [
  '<b>Sign of $\\Delta H_{\\text{ads}}$:</b> Always negative (exothermic). Double-check $(1/T_2 - 1/T_1)$ in Clausius–Clapeyron NATs.',
  '<b>Unit conversion:</b> $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$ in surface work problems ($w = \\gamma \\Delta A$).',
  '<b>Langmuir rate laws:</b> Adsorption $\\propto P(1-\\theta)$ (non-dissociative) or $P(1-\\theta)^2$ (dissociative). Desorption $\\propto \\theta$ or $\\theta^2$.',
  '<b>Slope/Intercept checks:</b> Freundlich $\\log(x/m)$ vs $\\log P$ has slope $1/n$; Langmuir $P/V$ vs $P$ has slope $1/V_m$ and intercept $1/(KV_m)$.',
  '<b>Catalysis:</b> LH rate has a $(1 + K_A P_A + K_B P_B)^2$ denominator and exhibits a rate maximum; ER has $(1 + K_A P_A)$ and stays 1st order in $P_B$.',
  '<b>Colloids:</b> Remember CMC (concentration), Krafft temperature (ionic surfactants), cloud point (non-ionic), and Schulze–Hardy valency rule.',
])}
{{CTA}}`
