import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision on semiconductors, carrier transport, PN junctions, Zener regulators, optoelectronics, and BJT/MOSFET circuits — with 6 crisp diagrams and 6 worked PYQs.',
  refs: ['Boylestad & Nashelsky — Electronic Devices & Circuit Theory', 'Streetman & Banerjee — Solid State Electronic Devices', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Intrinsic & extrinsic semiconductors, Fermi level, mass-action law, drift-diffusion, Hall effect, PN junction, depletion width, built-in potential, Shockley I–V equation, Zener/tunnel/LED/photodiode/solar cell, BJT & MOSFET characteristics & biasing',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '29 (NAT: 17, MCQ: 9, MSQ: 3)'],
  ['Subtopic split', 'PN diode 11 · BJT 11 · Zener 7'],
  ['High-yield core', 'Shockley I–V, Zener regulator, BJT Q-point'],
  ['Common traps', 'Sat vs active check, Vᵢᵐⁱⁿ/Vᵢᵐᵃˣ, ηkT/q'],
])}

${MAP('Big-Picture Concept Map — Semiconductor Devices', `<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Semiconductor devices concept map">
  <defs>
    <marker id="sd-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="28" width="118" height="74" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="67" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">1. Bulk Material</text>
  <text x="67" y="71" text-anchor="middle" font-size="9.5" fill="#334155">Intrinsic / Extrinsic</text>
  <text x="67" y="86" text-anchor="middle" font-size="9.5" fill="#334155">Fermi level, np = nᵢ²</text>

  <line x1="126" y1="65" x2="148" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-map-arr)"/>

  <rect x="150" y="28" width="118" height="74" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="209" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#064e3b">2. Transport</text>
  <text x="209" y="71" text-anchor="middle" font-size="9.5" fill="#334155">Drift &amp; Diffusion</text>
  <text x="209" y="86" text-anchor="middle" font-size="9.5" fill="#334155">Einstein, Hall Effect</text>

  <line x1="268" y1="65" x2="290" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-map-arr)"/>

  <rect x="292" y="28" width="118" height="74" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="351" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">3. PN Junction</text>
  <text x="351" y="71" text-anchor="middle" font-size="9.5" fill="#334155">Depletion, V₀, Cⱼ</text>
  <text x="351" y="86" text-anchor="middle" font-size="9.5" fill="#334155">Shockley I–V, rₐc</text>

  <line x1="410" y1="65" x2="432" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-map-arr)"/>

  <rect x="434" y="28" width="114" height="74" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="491" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">4. Special Diodes</text>
  <text x="491" y="71" text-anchor="middle" font-size="9.5" fill="#334155">Zener, Tunnel</text>
  <text x="491" y="86" text-anchor="middle" font-size="9.5" fill="#334155">LED, PD, Solar Cell</text>

  <line x1="548" y1="65" x2="570" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-map-arr)"/>

  <rect x="572" y="28" width="100" height="74" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="622" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">5. Transistors</text>
  <text x="622" y="71" text-anchor="middle" font-size="9.5" fill="#334155">BJT Biasing</text>
  <text x="622" y="86" text-anchor="middle" font-size="9.5" fill="#334155">MOSFET I–V</text>

  <text x="340" y="126" text-anchor="middle" font-size="10" fill="#64748b">JAM PH focuses heavily on numerical circuit analysis: Shockley I–V, Zener ON-state bounds, and BJT active/saturation regimes.</text>
</svg>`, 'Flow from solid-state band theory to the three most-tested JAM PH device families: PN diode, Zener regulator, and BJT.')}

<h3 data-sec="Intrinsic & Extrinsic Semiconductors">1. Intrinsic &amp; Extrinsic Semiconductors</h3>
${C('At $T = 0\,\\text{K}$, a pure (intrinsic) semiconductor has a completely filled valence band ($E_V$) and an empty conduction band ($E_C$) separated by a forbidden gap $E_g$ ($\\text{Si}: 1.12\,\\text{eV}$, $\\text{Ge}: 0.66\,\\text{eV}$, $\\text{GaAs}: 1.42\,\\text{eV}$). Thermal excitation creates equal electron ($n$) and hole ($p$) densities: $n = p = n_i$. Doping with pentavalent donors ($\\text{P, As, Sb}$, density $N_D$) yields <b>n-type</b> material; trivalent acceptors ($\\text{B, Al, Ga, In}$, density $N_A$) yields <b>p-type</b> material.')}

<div class="fig">
<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Energy band diagrams for intrinsic, n-type, and p-type semiconductors">
  <!-- Intrinsic -->
  <text x="105" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Intrinsic (n = p = nᵢ)</text>
  <rect x="30" y="34" width="150" height="32" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="105" y="54" text-anchor="middle" font-size="10.5" fill="#1e3a8a">Conduction Band (Eᴄ)</text>
  <line x1="30" y1="66" x2="180" y2="66" stroke="#1e3a8a" stroke-width="1.8"/>
  <line x1="30" y1="106" x2="180" y2="106" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="184" y="110" font-size="10" font-weight="700" fill="#dc2626">Eғ</text>
  <rect x="30" y="146" width="150" height="32" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="105" y="166" text-anchor="middle" font-size="10.5" fill="#78350f">Valence Band (Eᵥ)</text>
  <line x1="30" y1="146" x2="180" y2="146" stroke="#78350f" stroke-width="1.8"/>
  <line x1="18" y1="68" x2="18" y2="144" stroke="#475569" stroke-width="1.2"/>
  <text x="12" y="110" text-anchor="middle" font-size="9.5" fill="#475569">E₉</text>

  <!-- n-type -->
  <text x="320" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n-type (Nᴅ ≫ Nᴀ)</text>
  <rect x="245" y="34" width="150" height="32" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="320" y="54" text-anchor="middle" font-size="10.5" fill="#1e3a8a">Conduction Band (Eᴄ)</text>
  <line x1="245" y1="66" x2="395" y2="66" stroke="#1e3a8a" stroke-width="1.8"/>
  <line x1="245" y1="78" x2="395" y2="78" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="399" y="81" font-size="10" font-weight="700" fill="#dc2626">Eғ</text>
  <line x1="245" y1="90" x2="395" y2="90" stroke="#059669" stroke-width="1.5" stroke-dasharray="2,3"/>
  <text x="320" y="102" text-anchor="middle" font-size="9.5" fill="#065f46">Donor level Eᴅ (0.01–0.05 eV)</text>
  <rect x="245" y="146" width="150" height="32" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="320" y="166" text-anchor="middle" font-size="10.5" fill="#78350f">Valence Band (Eᵥ)</text>
  <line x1="245" y1="146" x2="395" y2="146" stroke="#78350f" stroke-width="1.8"/>

  <!-- p-type -->
  <text x="535" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">p-type (Nᴀ ≫ Nᴅ)</text>
  <rect x="460" y="34" width="150" height="32" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="535" y="54" text-anchor="middle" font-size="10.5" fill="#1e3a8a">Conduction Band (Eᴄ)</text>
  <line x1="460" y1="66" x2="610" y2="66" stroke="#1e3a8a" stroke-width="1.8"/>
  <line x1="460" y1="122" x2="610" y2="122" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="2,3"/>
  <text x="535" y="116" text-anchor="middle" font-size="9.5" fill="#5b21b6">Acceptor level Eᴀ</text>
  <line x1="460" y1="134" x2="610" y2="134" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="614" y="137" font-size="10" font-weight="700" fill="#dc2626">Eғ</text>
  <rect x="460" y="146" width="150" height="32" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="535" y="166" text-anchor="middle" font-size="10.5" fill="#78350f">Valence Band (Eᵥ)</text>
  <line x1="460" y1="146" x2="610" y2="146" stroke="#78350f" stroke-width="1.8"/>
</svg>
</div>

${bento(
  span(6, F('Mass-Action Law', '$n \\cdot p = n_i^2 = N_c N_v e^{-E_g / k_B T}$', 'Valid in thermal equilibrium for both intrinsic &amp; non-degenerate extrinsic semiconductors')),
  span(6, F('Intrinsic Carrier Density', '$n_i \\propto T^{3/2} e^{-E_g / 2k_B T}$', 'Doubles roughly every ~10°C rise in Si')),
  span(6, F('Fermi Level (Intrinsic)', '$E_{Fi} = \\frac{E_C + E_V}{2} + \\frac{3}{4} k_B T \\ln\\!\\left(\\frac{m_h^*}{m_e^*}\\right)$', 'At mid-gap if effective masses are equal')),
  span(6, F('Fermi Level (n-type / p-type)', '$E_{Fn} = E_{Fi} + k_B T \\ln\\!\\left(\\frac{N_D}{n_i}\\right)$', 'p-type: $E_{Fp} = E_{Fi} - k_B T \\ln(N_A/n_i)$')),
)}
${key('Charge neutrality requires $p + N_D = n + N_A$ (for complete ionization). In n-type ($N_D \\gg n_i$), $n \\approx N_D$ and $p \\approx n_i^2 / N_D$. As $T \\to \\infty$, $n_i$ overwhelms doping and $E_F$ shifts back toward mid-gap $E_{Fi}$.')}

<h3 data-sec="Carrier Transport & Hall Effect">2. Carrier Transport, Einstein Relation &amp; Hall Effect</h3>
${C('Total current density in a semiconductor is the sum of <b>drift</b> (due to electric field $E$) and <b>diffusion</b> (due to carrier concentration gradient $\\nabla n, \\nabla p$). The <b>Hall effect</b> measures carrier sign, concentration, and mobility by applying a perpendicular magnetic field $B$ to a current-carrying bar.')}
${bento(
  span(6, F('Drift Conductivity', '$\\sigma = q(n\\mu_n + p\\mu_p) = \\frac{1}{\\rho}$', '$\mu = \\frac{q\\tau}{m^*}$; in intrinsic Si, $\\sigma_i = q n_i(\\mu_n + \\mu_p)$')),
  span(6, F('Einstein Relation', '$\\frac{D_n}{\\mu_n} = \\frac{D_p}{\\mu_p} = \\frac{k_B T}{q} = V_T$', 'Thermal voltage $V_T \\approx 25.85\\,\\text{mV}$ ($\approx 26\\,\\text{mV}$) at $300\\,\\text{K}$')),
  span(6, F('Total Current Density', '$J_n = q n \\mu_n E + q D_n \\frac{dn}{dx}$', 'For holes: $J_p = q p \\mu_p E - q D_p \\frac{dp}{dx}$')),
  span(6, F('Hall Coefficient &amp; Voltage', '$R_H = \\frac{E_y}{J_x B_z} = \\pm\\frac{1}{nq},\\quad V_H = \\frac{I B}{n q t}$', '$R_H < 0$ for n-type, $R_H > 0$ for p-type; $\\mu_H = |R_H|\\sigma$')),
)}
${trap('In the Hall effect formula $V_H = \\frac{IB}{nqt}$, $t$ is the sample <b>thickness parallel to the magnetic field $B$</b>, not the width across which $V_H$ is measured!')}

<h3 data-sec="PN Junction, Depletion & Shockley I-V">3. PN Junction, Depletion Region &amp; Shockley I–V Equation</h3>
${C('When p-type and n-type regions meet, majority carriers diffuse across the junction, leaving behind immobile ionized acceptors ($-qN_A$) on the p-side and donors ($+qN_D$) on the n-side. This space-charge (depletion) region builds an internal electric field $E(x)$ directed from <b>n to p</b> that halts further net diffusion at equilibrium.')}

<div class="fig">
<svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PN junction depletion region and electric field profile">
  <!-- Semiconductor bar -->
  <rect x="60" y="28" width="210" height="68" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
  <rect x="270" y="28" width="310" height="68" fill="#dbeafe" stroke="#1e40af" stroke-width="1.5"/>
  <!-- Depletion zone overlay -->
  <rect x="210" y="28" width="60" height="68" fill="#fca5a5" fill-opacity="0.45" stroke="#dc2626" stroke-width="1" stroke-dasharray="4,3"/>
  <rect x="270" y="28" width="160" height="68" fill="#93c5fd" fill-opacity="0.45" stroke="#2563eb" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- Labels in bar -->
  <text x="130" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">p-side (Nᴀ high)</text>
  <text x="505" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">n-side (Nᴅ low)</text>
  <text x="240" y="66" text-anchor="middle" font-size="14" font-weight="700" fill="#991b1b">− − −</text>
  <text x="350" y="66" text-anchor="middle" font-size="14" font-weight="700" fill="#1e40af">+ + +</text>
  <!-- Junction line -->
  <line x1="270" y1="20" x2="270" y2="188" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,3"/>
  <text x="210" y="22" text-anchor="middle" font-size="10" fill="#991b1b">−xₚ</text>
  <text x="270" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">x = 0</text>
  <text x="430" y="22" text-anchor="middle" font-size="10" fill="#1e40af">+xₙ</text>
  <!-- Electric field plot -->
  <line x1="60" y1="128" x2="580" y2="128" stroke="#475569" stroke-width="1.2"/>
  <text x="52" y="131" text-anchor="end" font-size="10" fill="#475569">0</text>
  <text x="52" y="176" text-anchor="end" font-size="10" fill="#dc2626">−Eₘₐₓ</text>
  <text x="588" y="132" font-size="10" fill="#475569">x</text>
  <polyline points="60,128 210,128 270,176 430,128 580,128" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <polygon points="210,128 270,176 430,128" fill="#fecaca" fill-opacity="0.45"/>
  <text x="340" y="196" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">Space-charge neutrality: xₚ Nᴀ = xₙ Nᴅ  (depletion extends farther into the lightly doped side)</text>
</svg>
</div>

${bento(
  span(6, F('Built-in Potential', '$V_0 = V_T \\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right)$', 'Typical Si: $0.6$–$0.7\\,\\text{V}$; Ge: $0.2$–$0.3\\,\\text{V}$')),
  span(6, F('Total Depletion Width', '$W = x_p + x_n = \\sqrt{\\frac{2\\varepsilon}{q}\\left(\\frac{1}{N_A}+\\frac{1}{N_D}\\right)(V_0 - V)}$', 'Forward bias $V>0$ shrinks $W$; reverse bias $V<0$ widens $W$')),
  span(6, F('Width Ratio (Charge Balance)', '$x_p N_A = x_n N_D \\implies \\frac{x_n}{x_p} = \\frac{N_A}{N_D}$', 'If $N_A = 10 N_D$, then $x_n = 10 x_p$')),
  span(6, F('Peak Electric Field', '$E_{\\max} = \\frac{q N_A x_p}{\\varepsilon} = \\frac{q N_D x_n}{\\varepsilon} = \\frac{2(V_0 - V)}{W}$', 'Area under $|E(x)|$ triangle equals $V_0 - V$')),
  span(6, F('Shockley Diode Equation', '$I = I_0\\left(e^{V / (\\eta V_T)} - 1\\right)$', 'Ideality factor $\\eta = 1$ (ideal / Ge), $\\eta = 2$ (Si low bias)')),
  span(6, F('Dynamic (AC) Resistance', '$r_{ac} = \\left(\\frac{dI}{dV}\\right)^{-1} = \\frac{\\eta V_T}{I + I_0} \\approx \\frac{\\eta V_T}{I}$', 'At $300\\,\\text{K}$, $\\eta=1$: $r_{ac} \\approx \\frac{26\\,\\text{mV}}{I}$')),
)}
${NCERT('Junction (depletion) capacitance dominates in <b>reverse bias</b>: $C_j = \\frac{\\varepsilon A}{W} \\propto (V_0 + V_R)^{-1/2}$ (abrupt junction). Diffusion (storage) capacitance dominates in <b>forward bias</b>: $C_d \\propto I_F \\tau$.')}

<h3 data-sec="Diode I-V, Zener Regulator & Special Diodes">4. Diode I–V Characteristics, Zener Regulator &amp; Special Diodes</h3>
<div class="fig">
<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PN diode and Zener diode I-V characteristics">
  <!-- Axes -->
  <line x1="60" y1="120" x2="580" y2="120" stroke="#334155" stroke-width="1.5"/>
  <line x1="360" y1="18" x2="360" y2="202" stroke="#334155" stroke-width="1.5"/>
  <text x="588" y="124" font-size="11" font-weight="700" fill="#1e293b">V</text>
  <text x="366" y="26" font-size="11" font-weight="700" fill="#1e293b">I (mA)</text>
  <!-- Forward region -->
  <path d="M 360,120 L 420,119 Q 455,117 472,95 Q 486,65 498,24" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="458" y="138" text-anchor="middle" font-size="10" fill="#1e40af">Vᵧ ≈ 0.7 V (Si)</text>
  <line x1="455" y1="115" x2="455" y2="125" stroke="#1e40af" stroke-width="1.3"/>
  <text x="526" y="46" font-size="10.5" font-weight="700" fill="#1e40af">Forward Bias</text>
  <!-- Reverse & Zener breakdown -->
  <path d="M 360,120 L 185,124 Q 170,125 166,145 L 160,198" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <line x1="170" y1="115" x2="170" y2="125" stroke="#dc2626" stroke-width="1.5"/>
  <text x="170" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">−Vᴢ</text>
  <text x="270" y="138" text-anchor="middle" font-size="9.5" fill="#475569">−I₀ (reverse saturation)</text>
  <text x="112" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Zener Breakdown</text>
  <text x="112" y="182" text-anchor="middle" font-size="9.5" fill="#7f1d1d">(Iᴢᵐⁱⁿ to Iᴢᵐᵃˣ)</text>
  <line x1="160" y1="186" x2="360" y2="186" stroke="#dc2626" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="366" y="190" font-size="9.5" fill="#991b1b">−Iᴢᴍ</text>
</svg>
</div>

<div class="fig">
<svg viewBox="0 0 640 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zener diode voltage regulator circuit">
  <!-- Input -->
  <circle cx="70" cy="48" r="5" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="70" cy="148" r="5" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
  <text x="36" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">+ Vᵢ −</text>
  <!-- Top wire & Rs -->
  <line x1="75" y1="48" x2="170" y2="48" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="170" y="36" width="90" height="24" fill="#fef3c7" stroke="#b45309" stroke-width="1.8" rx="3"/>
  <text x="215" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Rₛ</text>
  <line x1="260" y1="48" x2="490" y2="48" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Bottom wire -->
  <line x1="75" y1="148" x2="490" y2="148" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Currents -->
  <text x="130" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">I →</text>
  <text x="334" y="72" font-size="10.5" font-weight="700" fill="#dc2626">Iᴢ ↓</text>
  <text x="466" y="72" font-size="10.5" font-weight="700" fill="#059669">Iʟ ↓</text>
  <!-- Zener branch (reverse biased, cathode up) -->
  <line x1="360" y1="48" x2="360" y2="82" stroke="#0f172a" stroke-width="1.8"/>
  <polygon points="342,114 378,114 360,84" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/>
  <polyline points="338,89 342,83 378,83 382,77" fill="none" stroke="#dc2626" stroke-width="2"/>
  <line x1="360" y1="114" x2="360" y2="148" stroke="#0f172a" stroke-width="1.8"/>
  <text x="394" y="102" font-size="11" font-weight="700" fill="#991b1b">Vᴢ</text>
  <!-- Load RL branch -->
  <line x1="490" y1="48" x2="490" y2="74" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="476" y="74" width="28" height="48" fill="#d1fae5" stroke="#059669" stroke-width="1.8" rx="3"/>
  <text x="490" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Rʟ</text>
  <line x1="490" y1="122" x2="490" y2="148" stroke="#0f172a" stroke-width="1.8"/>
  <text x="538" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Vᴏ = Vᴢ</text>
  <text x="320" y="174" text-anchor="middle" font-size="10.5" fill="#334155">When ON:  I = (Vᵢ − Vᴢ)/Rₛ = Iᴢ + Iʟ,   Iʟ = Vᴢ/Rʟ,   0 ≤ Iᴢ ≤ Iᴢᵐᵃˣ</text>
</svg>
</div>

${bento(
  span(6, F('Zener ON-State Window ($V_i$)', '$V_i^{\\min} = V_Z\\left(1 + \\frac{R_s}{R_L}\\right)$', 'Max: $V_i^{\\max} = V_Z + R_s\\left(I_Z^{\\max} + \\frac{V_Z}{R_L}\\right)$')),
  span(6, F('Zener Power Rating', '$P_{ZM} = V_Z \\cdot I_{ZM}$', 'If $V_i < V_i^{\\min}$, Zener is <b>OFF</b>: $V_o = V_i \\frac{R_L}{R_s + R_L}$')),
)}

${T(['Device', 'Bias / Mechanism', 'Key Feature / Formula', 'Primary Use'], [
  ['<b>Zener Diode</b>', 'Reverse breakdown (heavily doped)', 'Constant $V_Z$ ($<6\\,\\text{V}$ Zener tunneling; $>6\\,\\text{V}$ avalanche)', 'Voltage regulation, clippers'],
  ['<b>Tunnel Diode</b>', 'Degenerate PN, forward bias', 'Negative differential resistance ($dI/dV < 0$)', 'High-freq oscillators, switching'],
  ['<b>LED</b>', 'Forward bias, direct bandgap', '$\\lambda \\approx \\frac{1240\\,\\text{nm}}{E_g\\,(\\text{eV})}$ (GaAs, GaP, InGaN)', 'Optical indicators, displays'],
  ['<b>Photodiode</b>', 'Reverse bias (3rd quadrant)', '$I_{\\text{total}} = -(I_0 + I_L)$; linear in light intensity', 'Photodetectors, fiber receivers'],
  ['<b>Solar Cell</b>', 'Zero/forward bias (4th quadrant)', '$V_{oc} = V_T \\ln(1 + I_L/I_0)$, $\\text{FF} = \\frac{V_m I_m}{V_{oc} I_{sc}}$', 'Photovoltaic power generation'],
])}

<h3 data-sec="BJT Characteristics & Biasing">5. Bipolar Junction Transistor (BJT) &amp; Biasing</h3>
${C('A BJT consists of two back-to-back PN junctions (Emitter–Base and Collector–Base). For an <b>NPN</b> transistor in the <b>active</b> (amplifier) region, EB is forward biased ($V_{BE} \\approx 0.7\,\\text{V}$) and CB is reverse biased ($V_{CB} > 0$). In <b>saturation</b>, both junctions are forward biased and $V_{CE} \\approx V_{CE}^{\\text{sat}} \\approx 0.2\,\\text{V}$ (so $I_C < \\beta I_B$).')}

<div class="fig">
<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BJT common-emitter output characteristics and DC load line">
  <!-- Axes -->
  <line x1="64" y1="184" x2="590" y2="184" stroke="#334155" stroke-width="1.6"/>
  <line x1="64" y1="22" x2="64" y2="184" stroke="#334155" stroke-width="1.6"/>
  <text x="598" y="188" font-size="11" font-weight="700" fill="#1e293b">Vᴄᴇ (V)</text>
  <text x="56" y="20" text-anchor="end" font-size="11" font-weight="700" fill="#1e293b">Iᴄ (mA)</text>
  <!-- Saturation shading -->
  <rect x="64" y="24" width="38" height="160" fill="#fef3c7" fill-opacity="0.7"/>
  <text x="83" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Sat</text>
  <!-- Cutoff shading -->
  <rect x="64" y="168" width="516" height="16" fill="#f1f5f9"/>
  <text x="480" y="180" font-size="9" fill="#475569">Cutoff (Iʙ = 0)</text>
  <!-- IB curves -->
  <path d="M 64,184 Q 82,140 105,138 L 540,128" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="546" y="131" font-size="9.5" fill="#1e40af">Iʙ₁</text>
  <path d="M 64,184 Q 82,102 105,98 L 540,86" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="546" y="89" font-size="9.5" fill="#1e40af">Iʙ₂</text>
  <path d="M 64,184 Q 82,64 105,58 L 540,46" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="546" y="49" font-size="9.5" fill="#1e40af">Iʙ₃</text>
  <!-- DC Load line -->
  <line x1="64" y1="32" x2="500" y2="184" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,4"/>
  <text x="500" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Vᴄᴄ</text>
  <text x="58" y="36" text-anchor="end" font-size="9.5" font-weight="700" fill="#991b1b">Vᴄᴄ/Rᴄ</text>
  <!-- Q point -->
  <circle cx="282" cy="108" r="5" fill="#dc2626"/>
  <text x="292" y="102" font-size="10.5" font-weight="700" fill="#991b1b">Q-point</text>
  <text x="330" y="208" text-anchor="middle" font-size="10" fill="#475569">Active region: Iᴄ = β Iʙ   |   Saturation boundary: Iᴄ(sat) = (Vᴄᴄ − Vᴄᴇ,sat) / Rᴄ</text>
</svg>
</div>

${bento(
  span(6, F('Current Gains ($\\alpha, \\beta$)', '$I_E = I_B + I_C,\\quad \\beta = \\frac{I_C}{I_B} = \\frac{\\alpha}{1-\\alpha}$', 'Typical $\\beta \\approx 50$–$200$, $\\alpha = I_C/I_E \\approx 0.98$–$0.995$')),
  span(6, F('Thevenin Voltage-Divider Bias', '$V_{TH} = V_{CC}\\frac{R_2}{R_1+R_2},\\quad R_{TH} = R_1 \\parallel R_2$', 'Base current: $I_B = \\frac{V_{TH} - V_{BE}}{R_{TH} + (\\beta + 1)R_E}$')),
  span(6, F('DC Load Line (CE)', '$V_{CE} = V_{CC} - I_C R_C - I_E R_E$', 'Collector voltage: $V_C = V_{CC} - I_C R_C$')),
  span(6, F('Saturation Check', '$I_{B,\\min} = \\frac{I_{C,\\text{sat}}}{\\beta},\\quad R_{BB,\\max} = \\frac{V_{BB}-V_{BE}}{I_{B,\\min}}$', 'If $I_B \\ge I_{B,\\min}$, BJT is in <b>saturation</b>')),
)}

<h3 data-sec="MOSFET Characteristics & Comparison">6. MOSFET Characteristics &amp; BJT vs MOSFET</h3>
${C('A <b>MOSFET</b> (Metal-Oxide-Semiconductor Field-Effect Transistor) is a voltage-controlled, unipolar device with virtually infinite input impedance ($I_G = 0$). For an n-channel enhancement MOSFET with threshold voltage $V_{th}$ and transconductance parameter $k_n = \\mu_n C_{ox} (W/L)$:')}
${bento(
  span(6, F('Triode / Linear Region', '$I_D = k_n\\left[(V_{GS}-V_{th})V_{DS} - \\frac{V_{DS}^2}{2}\\right]$', 'Condition: $V_{GS} > V_{th}$ and $V_{DS} < V_{GS} - V_{th}$')),
  span(6, F('Saturation Region', '$I_D = \\frac{k_n}{2}(V_{GS}-V_{th})^2,\\quad g_m = \\frac{\\partial I_D}{\\partial V_{GS}} = k_n(V_{GS}-V_{th})$', 'Condition: $V_{GS} > V_{th}$ and $V_{DS} \\ge V_{GS} - V_{th}$')),
)}
${VS('BJT vs MOSFET', ['<b>Control:</b> Current-controlled ($I_B$)', '<b>Carriers:</b> Bipolar (electrons &amp; holes)', '<b>Input Z:</b> Low–Moderate ($r_\\pi$)', '<b>Switch:</b> $V_{CE}^{\\text{sat}} \\approx 0.2\,\\text{V}$'], ['<b>Control:</b> Voltage-controlled ($V_{GS}$)', '<b>Carriers:</b> Unipolar (majority only)', '<b>Input Z:</b> Very high ($\\text{SiO}_2$ gate, $I_G \\approx 0$)', '<b>Switch:</b> Resistive channel $R_{DS(\\text{on})}$'])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Depletion Width Asymmetry (JAM 2024 Q41)',
'A p-n junction has $N_A = 10^{23}\\,\\text{m}^{-3}$ on the p-side and $N_D = 10^{22}\\,\\text{m}^{-3}$ on the n-side. If $x_p = 0.16\\,\\mu\\text{m}$, find $x_n$.',
'By space-charge neutrality: $x_p N_A = x_n N_D \\implies x_n = x_p \\frac{N_A}{N_D} = 0.16 \\times \\frac{10^{23}}{10^{22}} = \\mathbf{1.6\\,\\mu\\text{m}}$.')}

${ex('2. Dynamic Resistance of Ideal Diode (JAM 2025 Q45)',
'An ideal p-n junction diode ($\\eta = 1$) at room temperature ($k_B T = 26\\,\\text{meV}$) carries $I = 26\\,\\text{mA}$ at $1.0\\,\\text{V}$. Find $r_{ac}$.',
'Since $I \\gg I_0$, $r_{ac} = \\frac{\\eta V_T}{I} = \\frac{1 \\times 26\\,\\text{mV}}{26\\,\\text{mA}} = \\mathbf{1.00\\,\\Omega}$.')}

${ex('3. Forward vs Reverse Bias Ratio (JAM 2022 Q50)',
'For a p-n junction at $T = 300\\,\\text{K}$, the reverse saturation current density is $-20\\,\\mu\\text{A/cm}^2$. A magnitude of $10\\,\\mu\\text{A/cm}^2$ is achieved at forward bias $V_F$ and reverse bias $V_R$. Find $|V_F / V_R|$.',
'From $J = J_0(e^{V/V_T} - 1)$: Forward gives $10 = 20(e^{V_F/V_T} - 1) \\implies e^{V_F/V_T} = 1.5 \\implies V_F/V_T = \\ln(1.5) = +0.4055$. Reverse gives $-10 = 20(e^{V_R/V_T} - 1) \\implies e^{V_R/V_T} = 0.5 \\implies V_R/V_T = \\ln(0.5) = -0.6931$. Thus $|V_F/V_R| = 0.4055 / 0.6931 \\approx \\mathbf{0.585}$.')}

${ex('4. Zener Regulator ON-State Window (JAM 2022 Q25)',
'Given $R_s = 125\\,\\Omega$, $R_L = 470\\,\\Omega$, $V_Z = 9\\,\\text{V}$, and $I_Z^{\\max} = 65\\,\\text{mA}$, find $V_i^{\\min}$ and $V_i^{\\max}$ for the Zener to remain ON.',
'$I_L = \\frac{V_Z}{R_L} = \\frac{9}{470} = 19.15\\,\\text{mA}$.<br>$V_i^{\\min} = V_Z + I_L R_s = 9 + (0.01915)(125) \\approx \\mathbf{11.4\\,\\text{V}}$.<br>$V_i^{\\max} = V_Z + (I_L + I_Z^{\\max}) R_s = 9 + (0.01915 + 0.065)(125) \\approx \\mathbf{19.5\\,\\text{V}}$.')}

${ex('5. BJT Voltage-Divider Bias (JAM 2023 Q22)',
'In a voltage-divider CE circuit, $V_{CC} = 15\\,\\text{V}$, $R_1 = 100\\,\\text{k}\\Omega$, $R_2 = 50\\,\\text{k}\\Omega$, $R_C = 4.7\\,\\text{k}\\Omega$, $R_E = 3.3\\,\\text{k}\\Omega$, $\\beta = 100$, and $V_{BE} = 0.7\\,\\text{V}$. Find $V_C$.',
'$V_{TH} = 15 \\times \\frac{50}{150} = 5\\,\\text{V}$, $R_{TH} = 100 \\parallel 50 = 33.33\\,\\text{k}\\Omega$.<br>$I_B = \\frac{5 - 0.7}{33.33 + 101(3.3)} = \\frac{4.3}{366.63} = 0.01173\\,\\text{mA}$.<br>$I_C = \\beta I_B = 1.173\\,\\text{mA} \\implies V_C = V_{CC} - I_C R_C = 15 - (1.173)(4.7) \\approx \\mathbf{9.49\\,\\text{V}}$.')}

${ex('6. BJT Saturation — Maximum $R_{BB}$ (JAM 2025 Q51)',
'An NPN CE stage is in saturation with $V_{CE}^{\\text{sat}} = 0.2\\,\\text{V}$, $\\beta = 100$. To just maintain saturation when $I_{C,\\text{sat}} = (V_{CC}-0.2)/R_C$, find the maximum base resistor $R_{BB}$.',
'At the edge of saturation, $I_{B,\\min} = I_{C,\\text{sat}} / \\beta$. Therefore $R_{BB,\\max} = \\frac{V_{BB} - V_{BE}}{I_{B,\\min}} = \\frac{\\beta (V_{BB} - V_{BE})}{I_{C,\\text{sat}}}$. (In JAM 2025 Q51, substituting the circuit values yields $\\mathbf{20\\,\\text{k}\\Omega}$.)')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the exam', [
  '<b>Depletion width:</b> Always remember $x_p N_A = x_n N_D$ — the lightly doped side is wider.',
  '<b>Thermal voltage:</b> $V_T \\approx 26\\,\\text{mV}$ at $300\\,\\text{K}$; dynamic resistance is $r_{ac} = \\eta V_T / I$.',
  '<b>Zener check:</b> First remove the Zener and compute $V_{TH}$ across $R_L$; the Zener is ON <i>only if</i> $V_{TH} \\ge V_Z$.',
  '<b>BJT check:</b> Never assume $I_C = \\beta I_B$ blindly — verify $V_{CE} > V_{CE}^{\\text{sat}}$ (active) or $I_B \\ge I_{C,\\text{sat}}/\\beta$ (saturation).',
  '<b>MOSFET pinch-off:</b> Saturation starts at $V_{DS} = V_{GS} - V_{th}$; remember $I_D$ is quadratic in $(V_{GS}-V_{th})$.',
])}
{{CTA}}`
