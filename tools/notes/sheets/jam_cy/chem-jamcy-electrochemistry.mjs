import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Chemistry revision sheet for Electrochemistry: conductance, Debye–Hückel–Onsager theory, transport numbers, Faraday electrolysis, Nernst equation, cell thermodynamics, activity coefficients, and titrations.',
  refs: ['Atkins’ Physical Chemistry', 'Puri, Sharma & Pathania', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'Conductance & molar conductivity, ionic mobility & Stokes law, Kohlrausch law, Debye–Hückel–Onsager equation, Ostwald dilution, Hittorf transport number, Faraday laws, galvanic cells, Nernst equation, cell thermodynamics, concentration cells & LJP, Debye–Hückel activity coefficients, conductometric & potentiometric titrations',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '19 tagged questions (12 NAT, 6 MCQ, 1 MSQ) — heavily numerical.'],
  ['Subtopic Split', 'EMF & Nernst (10), Conductance (7), Electrolysis (2).'],
  ['Top NAT Targets', 'ΔG°, ΔS° from dE°/dT, Stokes radius, pKₐ from Λₘ, Latimer E°, Q = It.'],
  ['Key Traps', 'SI unit of Λₘ (S m² mol⁻¹), c in mol m⁻³ vs mol L⁻¹, E° is intensive (use ΔG°).'],
])}

${MAP('Big-Picture Concept Map: IIT JAM CY Electrochemistry', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electrochemistry concept map">
  <defs>
    <marker id="jamcy-ec-arr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="18" width="142" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="81" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">Conductance &amp; Ions</text>
  <text x="81" y="56" text-anchor="middle" font-size="9.5" fill="#0369a1">κ, Λₘ, u, Kohlrausch, DHO</text>

  <rect x="182" y="18" width="142" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="253" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">Transport &amp; Electrolysis</text>
  <text x="253" y="56" text-anchor="middle" font-size="9.5" fill="#b45309">Hittorf t₊/t₋, Faraday Q=It</text>

  <rect x="354" y="18" width="148" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="428" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Galvanic Cells &amp; EMF</text>
  <text x="428" y="56" text-anchor="middle" font-size="9.5" fill="#15803d">Nernst, Latimer, Conc. Cells</text>

  <rect x="532" y="18" width="138" height="50" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="601" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">Thermodynamics</text>
  <text x="601" y="56" text-anchor="middle" font-size="9.5" fill="#6d28d9">ΔG°, ΔS°, ΔH°, K, γ±</text>

  <line x1="152" y1="43" x2="180" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#jamcy-ec-arr1)"/>
  <line x1="324" y1="43" x2="352" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#jamcy-ec-arr1)"/>
  <line x1="502" y1="43" x2="530" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#jamcy-ec-arr1)"/>

  <rect x="115" y="92" width="210" height="44" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.3"/>
  <text x="220" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Conductometric Titrations</text>
  <text x="220" y="126" text-anchor="middle" font-size="9.3" fill="#475569">Acid–Base slopes driven by Λ°(H⁺), Λ°(OH⁻)</text>

  <rect x="355" y="92" width="210" height="44" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.3"/>
  <text x="460" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Potentiometric Titrations</text>
  <text x="460" y="126" text-anchor="middle" font-size="9.3" fill="#475569">Equivalence point via peak in ΔE/ΔV</text>

  <path d="M 81 68 L 81 114 L 113 114" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#jamcy-ec-arr1)"/>
  <path d="M 428 68 L 428 84 L 460 84 L 460 90" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#jamcy-ec-arr1)"/>
</svg>`, 'Physical electrochemistry links ionic transport in solution to equilibrium thermodynamics and analytical titrations.')}

<h3 data-sec="Conductance & Ionic Mobility">1. Conductance, Molar Conductivity &amp; Ionic Mobility</h3>
${C('Electrolytic conductance obeys Ohm’s law. Measuring resistance $R$ of a solution in a cell of electrode area $A$ and separation $l$ defines the cell constant $G^* = l/A$, specific conductance (conductivity) $\\kappa$, and molar conductivity $\\Lambda_m$.')}

${bento(
  span(4, F('Conductance & Cell Constant', '$G = \\dfrac{1}{R}, \\quad G^* = \\dfrac{l}{A} = \\kappa R$', 'SI: $G$ in $\\text{S}$, $G^*$ in $\\text{m}^{-1}$')),
  span(4, F('Conductivity (Specific Cond.)', '$\\kappa = \\dfrac{1}{\\rho} = G \\cdot \\dfrac{l}{A} = \\dfrac{G^*}{R}$', 'SI: $\\text{S m}^{-1}$ (also $\\text{S cm}^{-1}$)')),
  span(4, F('Molar Conductivity', '$\\Lambda_m = \\dfrac{\\kappa}{c} = \\dfrac{\\kappa \\times 1000}{M}$', 'SI: $\\text{S m}^2\\,\\text{mol}^{-1}$ ($c$ in $\\text{mol m}^{-3}$)')),
  span(6, F('Ionic Mobility', '$u = \\dfrac{v}{E} = \\dfrac{\\lambda^0}{|z| F}$', 'SI: $\\text{m}^2\\,\\text{s}^{-1}\\,\\text{V}^{-1}$')),
  span(6, F('Stokes–Einstein Hydrodynamic Radius', '$u = \\dfrac{|z| e}{6\\pi \\eta r_h} \\implies r_h = \\dfrac{|z| e}{6\\pi \\eta u}$', '$\\eta$ = viscosity ($\text{Pa s}$), $e = 1.6\\times 10^{-19}\\,\\text{C}$'))
)}

${T(
  ['Quantity', 'Symbol', 'SI Unit', 'Common CGS Unit', 'Conversion'],
  [
    ['Resistance / Conductance', '$R$ / $G$', '$\\Omega$ / $\\text{S}$ ($\\Omega^{-1}$)', '$\\Omega$ / mho', '$1\\,\\text{S} = 1\\,\\text{mho}$'],
    ['Conductivity', '$\\kappa$', '$\\text{S m}^{-1}$', '$\\text{S cm}^{-1}$', '$1\\,\\text{S m}^{-1} = 10^{-2}\\,\\text{S cm}^{-1}$'],
    ['Molar conductivity', '$\\Lambda_m$', '$\\text{S m}^2\\,\\text{mol}^{-1}$', '$\\text{S cm}^2\\,\\text{mol}^{-1}$', '$1\\,\\text{S m}^2\\,\\text{mol}^{-1} = 10^4\\,\\text{S cm}^2\\,\\text{mol}^{-1}$'],
    ['Equivalent conductivity', '$\\Lambda_{\\text{eq}}$', '$\\text{S m}^2\\,\\text{eq}^{-1}$', '$\\text{S cm}^2\\,\\text{eq}^{-1}$', '$\\Lambda_m = z \\cdot \\Lambda_{\\text{eq}}$'],
  ]
)}

${key('<b>Dilution effect:</b> On dilution, $\\kappa$ <b>decreases</b> (fewer ions per unit volume), whereas $\\Lambda_m$ and $\\Lambda_{\\text{eq}}$ <b>increase</b> (more total volume per mole of electrolyte). For alkali cations in water at 298 K, hydrated size decreases down the group, so mobility follows $\\text{Li}^+ < \\text{Na}^+ < \\text{K}^+ < \\text{Ag}^+$ (due to smaller solvation shell / higher mobility). $\\text{H}^+$ and $\\text{OH}^-$ have abnormally high mobilities via the <b>Grotthuss proton-hopping mechanism</b>.')}
${trap('In IIT JAM NAT questions, always check whether molarity $M$ is in $\\text{mol L}^{-1}$ or $\\text{mol m}^{-3}$! Use $c\\,(\\text{mol m}^{-3}) = 1000 \\times M\\,(\\text{mol L}^{-1})$ so that $\\Lambda_m = \\kappa/c$ directly comes out in SI units $\\text{S m}^2\\,\\text{mol}^{-1}$.')}

<h3 data-sec="Kohlrausch, DHO & Ostwald Dilution">2. Kohlrausch Law, Debye–Hückel–Onsager &amp; Ostwald Dilution</h3>
${bento(
  span(6, F('Kohlrausch Law (Infinite Dilution)', '$\\Lambda_m^0 = \\nu_+ \\lambda_+^0 + \\nu_- \\lambda_-^0$', 'Valid for <b>both</b> strong and weak electrolytes')),
  span(6, F('Debye–Hückel–Onsager (Strong)', '$\\Lambda_m = \\Lambda_m^0 - (A + B\\Lambda_m^0)\\sqrt{c}$', 'Linear in $\\sqrt{c}$ at low $c$ ($A$: electrophoretic, $B$: relaxation)')),
  span(6, F('Degree of Dissociation (Weak)', '$\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^0}$', 'Assuming ionic mobilities constant with dilution')),
  span(6, F('Ostwald Dilution Law', '$K_a = \\dfrac{c\\alpha^2}{1-\\alpha} = \\dfrac{c\\,\\Lambda_m^2}{\\Lambda_m^0(\\Lambda_m^0 - \\Lambda_m)}$', 'For weak monoprotic acid HA; $\\text{p}K_a = -\\log_{10} K_a$'))
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Molar conductivity vs square root of concentration">
  <rect x="0" y="0" width="680" height="185" fill="#f8fafc" rx="8" stroke="#cbd5e1"/>
  <text x="340" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Molar Conductivity (Λₘ) vs √c: Strong vs Weak Electrolytes</text>
  <!-- Axes -->
  <line x1="80" y1="150" x2="360" y2="150" stroke="#334155" stroke-width="1.6"/>
  <line x1="80" y1="150" x2="80" y2="38" stroke="#334155" stroke-width="1.6"/>
  <text x="220" y="172" text-anchor="middle" font-size="11" fill="#334155">√c (mol¹/² L⁻¹/²)</text>
  <text x="34" y="96" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 34 96)">Λₘ (S cm² mol⁻¹)</text>

  <!-- Strong electrolyte line (KCl) -->
  <line x1="80" y1="62" x2="320" y2="92" stroke="#0284c7" stroke-width="2.4"/>
  <circle cx="80" cy="62" r="3.5" fill="#0284c7"/>
  <text x="72" y="65" text-anchor="end" font-size="10" font-weight="700" fill="#0284c7">Λₘ⁰</text>
  <text x="255" y="74" font-size="10.5" font-weight="700" fill="#0284c7">Strong (KCl, HCl)</text>
  <text x="255" y="87" font-size="9.2" fill="#0369a1">Slope = −(A + BΛₘ⁰)</text>

  <!-- Weak electrolyte curve (CH3COOH) -->
  <path d="M 88 46 Q 94 118, 150 132 T 320 142" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <text x="200" y="128" font-size="10.5" font-weight="700" fill="#dc2626">Weak (CH₃COOH)</text>
  <text x="200" y="140" font-size="9.2" fill="#b91c1c">Cannot extrapolate to c=0</text>

  <!-- Right summary box -->
  <rect x="395" y="42" width="265" height="118" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="527" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Why does Λₘ drop with √c?</text>
  <text x="410" y="84" font-size="10" fill="#334155">1. Asymmetry / Relaxation effect:</text>
  <text x="418" y="98" font-size="9.3" fill="#475569">Ionic atmosphere lags behind moving ion</text>
  <text x="410" y="118" font-size="10" fill="#334155">2. Electrophoretic effect:</text>
  <text x="418" y="132" font-size="9.3" fill="#475569">Solvent dragged by opposite-charge ions</text>
  <text x="410" y="150" font-size="9.3" font-weight="700" fill="#0284c7">Strong: both small → linear √c plot</text>
</svg>
</div>

${C('<b>Finding $\\Lambda_m^0$ of a weak electrolyte via Kohlrausch’s law:</b> Combine three strong electrolytes. Example for acetic acid: $\\Lambda_m^0(\\text{CH}_3\\text{COOH}) = \\Lambda_m^0(\\text{CH}_3\\text{COONa}) + \\Lambda_m^0(\\text{HCl}) - \\Lambda_m^0(\\text{NaCl})$.')}
${NCERT('For a sparingly soluble salt (e.g., AgCl, BaSO₄), $\\kappa_{\\text{salt}} = \\kappa_{\\text{soln}} - \\kappa_{\\text{water}}$, so solubility $s = \\dfrac{\\kappa_{\\text{salt}}}{\\Lambda_m^0}$ and $K_{sp} = s^2$ (for 1:1 salt).')}

<h3 data-sec="Transport Number (Hittorf Method)">3. Transport Number (Transference Number) &amp; Hittorf Cell</h3>
${DEF('Transport number $t_i$', 'The fraction of the total electric current carried by ion $i$ in an electrolytic solution: $t_+ + t_- = 1$.')}

${bento(
  span(4, F('From Ionic Mobility', '$t_+ = \\dfrac{u_+}{u_+ + u_-}, \\quad t_- = \\dfrac{u_-}{u_+ + u_-}$', 'For $z_+ = z_-$')),
  span(4, F('From Ionic Conductivity', '$t_+ = \\dfrac{\\nu_+ \\lambda_+^0}{\\Lambda_m^0}$', '$\\lambda_+^0 = t_+^0 \\Lambda_m^0$ (for 1:1)')),
  span(4, F('Hittorf Rule (Inert Electrodes)', '$\\dfrac{\\Delta n_{\\text{anode}}}{\\Delta n_{\\text{cathode}}} = \\dfrac{t_-}{t_+}$', 'Fall in anode $\\propto t_-$'))
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hittorf cell compartments schematic">
  <rect x="0" y="0" width="680" height="148" fill="#f8fafc" rx="8" stroke="#cbd5e1"/>
  <text x="340" y="21" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Hittorf Cell: Three Compartments During Electrolysis</text>

  <!-- Tank -->
  <rect x="65" y="34" width="550" height="82" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
  <line x1="248" y1="34" x2="248" y2="116" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 3"/>
  <line x1="432" y1="34" x2="432" y2="116" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 3"/>

  <!-- Electrodes -->
  <rect x="78" y="46" width="12" height="58" rx="2" fill="#dc2626"/>
  <text x="84" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Anode (+)</text>
  <rect x="590" y="46" width="12" height="58" rx="2" fill="#0284c7"/>
  <text x="596" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">Cathode (−)</text>

  <!-- Labels -->
  <text x="168" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Anode Compt.</text>
  <text x="168" y="72" text-anchor="middle" font-size="9.5" fill="#475569">Loss of M⁺ = t₊ eq</text>
  <text x="168" y="86" text-anchor="middle" font-size="9.5" fill="#475569">Gain of X⁻ = t₋ eq</text>
  <text x="168" y="104" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">Net fall ∝ t₊ (if inert)</text>

  <text x="340" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Middle Compt.</text>
  <text x="340" y="76" text-anchor="middle" font-size="9.5" fill="#475569">Concentration</text>
  <text x="340" y="90" text-anchor="middle" font-size="9.5" fill="#475569">UNCHANGED</text>

  <text x="512" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Cathode Compt.</text>
  <text x="512" y="72" text-anchor="middle" font-size="9.5" fill="#475569">Gain of M⁺ = t₊ eq</text>
  <text x="512" y="86" text-anchor="middle" font-size="9.5" fill="#475569">Loss of X⁻ = t₋ eq</text>
  <text x="512" y="104" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284c7">Net fall ∝ t₋ (if inert)</text>
</svg>
</div>

${C('<b>Moving Boundary Method:</b> $t_+ = \\dfrac{l A c F}{Q}$, where $l$ is boundary displacement, $A$ is tube cross-section, $c$ is concentration ($\text{mol m}^{-3}$), and $Q = It$ is charge passed. Note that for attackable electrodes (e.g., Ag electrodes in $\\text{AgNO}_3$), the anode dissolves 1 eq of $\\text{Ag}^+$, so anode concentration <i>increases</i> by $1 - t_+ = t_-$ eq.')}

<h3 data-sec="Faraday's Laws of Electrolysis">4. Faraday’s Laws of Electrolysis &amp; Stoichiometry</h3>
${bento(
  span(4, F('Total Charge Passed', '$Q = I \\cdot t$', 'SI: $1\\,\\text{C} = 1\\,\\text{A}\\cdot\\text{s}$')),
  span(4, F('First Law (Mass Deposited)', '$m = Z I t = \\dfrac{E \\cdot I \\cdot t}{F}$', '$E = M/n$, $F = 96485\\,\\text{C mol}^{-1}$')),
  span(4, F('Second Law (Cells in Series)', '$\\dfrac{m_1}{E_1} = \\dfrac{m_2}{E_2} = \\dfrac{Q}{F}$', 'Equal equivalents deposited'))
)}

${C('<b>Stoichiometric shortcut for gas evolution:</b> Always find moles of electrons $n_e = Q/F$, then use the half-reaction ratio. For example: $2\\text{Cl}^- \\to \\text{Cl}_2(g) + 2e^-$ gives $n(\\text{Cl}_2) = n_e/2$, and ideal gas volume $V = nRT/P$. For molten $Q\\text{Cl}$: $Q^+ + e^- \\to Q(s)$ (1 mol $Q$ per 1 mol $e^-$) and $\\frac{1}{2}\\text{Cl}_2$ per 1 mol $e^-$.')}

<h3 data-sec="Galvanic Cells & Nernst Equation">5. Galvanic Cells, Nernst Equation &amp; Standard Potentials</h3>

<div style="margin:10px 0;">
<svg viewBox="0 0 680 158" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Daniell galvanic cell with salt bridge">
  <rect x="0" y="0" width="680" height="158" fill="#f8fafc" rx="8" stroke="#cbd5e1"/>
  <!-- Left beaker (Anode) -->
  <rect x="90" y="54" width="150" height="78" rx="4" fill="#dbeafe" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="122" y="34" width="16" height="74" rx="2" fill="#64748b"/>
  <text x="130" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Zn(s) Anode (−)</text>
  <text x="188" y="96" text-anchor="middle" font-size="9.5" fill="#0c4a6e">Zn²⁺(aq)</text>
  <text x="188" y="110" text-anchor="middle" font-size="8.8" fill="#0369a1">Zn → Zn²⁺ + 2e⁻</text>

  <!-- Right beaker (Cathode) -->
  <rect x="440" y="54" width="150" height="78" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="542" y="34" width="16" height="74" rx="2" fill="#b45309"/>
  <text x="550" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Cu(s) Cathode (+)</text>
  <text x="492" y="96" text-anchor="middle" font-size="9.5" fill="#0c4a6e">Cu²⁺(aq)</text>
  <text x="492" y="110" text-anchor="middle" font-size="8.8" fill="#0369a1">Cu²⁺ + 2e⁻ → Cu</text>

  <!-- External wire + Voltmeter -->
  <path d="M 130 34 L 130 16 L 550 16 L 550 34" fill="none" stroke="#334155" stroke-width="2"/>
  <circle cx="340" cy="16" r="13" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="340" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">V</text>
  <text x="235" y="12" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">e⁻ flow →</text>
  <text x="445" y="12" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">→ e⁻ flow</text>

  <!-- Salt bridge -->
  <path d="M 215 90 L 215 44 L 465 44 L 465 90" fill="none" stroke="#d97706" stroke-width="14" stroke-linecap="round"/>
  <path d="M 215 90 L 215 44 L 465 44 L 465 90" fill="none" stroke="#fef3c7" stroke-width="10" stroke-linecap="round"/>
  <text x="340" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Salt Bridge (KCl / KNO₃)</text>
  <text x="340" y="68" text-anchor="middle" font-size="9" fill="#92400e">← Cl⁻ (to anode)  |  K⁺ → (to cathode)</text>
</svg>
</div>

${bento(
  span(4, F('Standard Cell EMF', '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$', 'Both as <b>reduction</b> potentials')),
  span(8, F('Nernst Equation', '$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{RT}{nF}\\ln Q = E^\\circ_{\\text{cell}} - \\dfrac{0.05916}{n}\\log_{10} Q$', 'At $298.15\\,\\text{K}$; pure solids/liquids have $a = 1$')),
  span(6, F('Combining Half-Cells (Latimer)', '$E^\\circ_3 = \\dfrac{n_1 E^\\circ_1 + n_2 E^\\circ_2}{n_1 + n_2}$', '<b>Never</b> add $E^\\circ$ directly — add $\\Delta G^\\circ$!')),
  span(6, F('Standard Hydrogen Electrode (SHE)', '$2\\text{H}^+(a=1) + 2e^- \\rightleftharpoons \\text{H}_2(1\\,\\text{bar})$', '$E^\\circ_{\\text{SHE}} = 0.000\\,\\text{V}$ at all $T$'))
)}

${key('<b>Salt bridge function:</b> Maintains electrical neutrality in both half-cells by allowing <b>ion flow</b> (never electron flow!) and minimizes the liquid junction potential (using KCl or $\\text{KNO}_3$ where $t_+ \\approx t_-$).')}
${trap('<b>$E^\\circ$ is intensive, $\\Delta G^\\circ$ is extensive:</b> When combining $\\text{Fe}^{3+} \\xrightarrow{E_1^\\circ} \\text{Fe}^{2+} \\xrightarrow{E_2^\\circ} \\text{Fe}$, you must compute $\\Delta G_3^\\circ = \\Delta G_1^\\circ + \\Delta G_2^\\circ$, giving $E_3^\\circ = (1\\cdot E_1^\\circ + 2\\cdot E_2^\\circ)/3$.')}

<h3 data-sec="Cell Thermodynamics">6. Cell Thermodynamics ($\Delta G, \Delta H, \Delta S, K$)</h3>
${bento(
  span(4, F('Gibbs Free Energy', '$\\Delta G = -nFE_{\\text{cell}}$', '$\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$')),
  span(4, F('Entropy Change', '$\\Delta S = nF\\left(\\dfrac{\\partial E}{\\partial T}\\right)_P$', '$\\Delta S^\\circ = nF\\left(\\dfrac{\\partial E^\\circ}{\\partial T}\\right)_P$')),
  span(4, F('Enthalpy (Gibbs–Helmholtz)', '$\\Delta H = -nF\\left[E - T\\left(\\dfrac{\\partial E}{\\partial T}\\right)_P\\right]$', 'Since $\\Delta H = \\Delta G + T\\Delta S$')),
  span(6, F('Equilibrium Constant', '$\\ln K = \\dfrac{nFE^\\circ}{RT}, \\quad \\log_{10} K = \\dfrac{nE^\\circ}{0.05916}$', 'At equilibrium, $E_{\\text{cell}} = 0$ and $Q = K$')),
  span(6, F('Spontaneity Criterion', '$E_{\\text{cell}} > 0 \\iff \\Delta G < 0$', 'Cell does reversible work $w_{\\max} = -nFE_{\\text{cell}}$'))
)}

<h3 data-sec="Concentration Cells & LJP">7. Concentration Cells &amp; Liquid Junction Potential (LJP)</h3>
${VS(
  'Electrode Concentration Cell',
  ['Same electrolyte, different electrode activity/pressure (e.g., $\\text{H}_2(P_1)|\\text{H}^+|\\text{H}_2(P_2)$).', '$E = \\dfrac{RT}{2F}\\ln\\dfrac{P_1}{P_2}$ (no liquid junction!).', 'Amalgam cells: $E = \\dfrac{RT}{nF}\\ln\\dfrac{a_1}{a_2}$.'],
  'Electrolyte Concentration Cell',
  ['Same electrodes, different solution activities $a_1, a_2$.', '<b>With salt bridge (no transference):</b> $E = \\dfrac{RT}{nF}\\ln\\dfrac{a_2}{a_1}$ (LJP $\\approx 0$).', '<b>Without salt bridge (with transference):</b> $E_t = 2 t_- \\dfrac{RT}{nF}\\ln\\dfrac{a_{\\pm,2}}{a_{\\pm,1}}$ (for 1:1, reversible to cation).']
)}

<h3 data-sec="Debye-Hückel Activity Coefficient">8. Debye–Hückel Theory &amp; Mean Ionic Activity Coefficients</h3>
${bento(
  span(4, F('Ionic Strength', '$I = \\dfrac{1}{2}\\sum_i m_i z_i^2$', '1:1 $= m$; 1:2 $= 3m$; 2:2 $= 4m$')),
  span(4, F('Mean Activity Coefficient', '$\\gamma_{\\pm} = (\\gamma_+^{\\nu_+} \\gamma_-^{\\nu_-})^{1/\\nu}$', '$\\nu = \\nu_+ + \\nu_-$')),
  span(4, F('Debye–Hückel Limiting Law', '$\\log_{10} \\gamma_{\\pm} = -A |z_+ z_-|\\sqrt{I}$', 'In water at 298 K: $A = 0.509$'))
)}

<h3 data-sec="Conductometric & Potentiometric Titrations">9. Conductometric &amp; Potentiometric Titrations</h3>
<div style="margin:10px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Conductometric titration curves">
  <rect x="0" y="0" width="680" height="155" fill="#f8fafc" rx="8" stroke="#cbd5e1"/>
  <!-- Panel 1: SA vs SB -->
  <text x="90" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">SA (HCl) vs SB (NaOH)</text>
  <line x1="28" y1="128" x2="152" y2="128" stroke="#334155" stroke-width="1.3"/>
  <line x1="28" y1="128" x2="28" y2="30" stroke="#334155" stroke-width="1.3"/>
  <polyline points="32,38 90,112 148,52" fill="none" stroke="#0284c7" stroke-width="2.2"/>
  <line x1="90" y1="112" x2="90" y2="128" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
  <text x="90" y="142" text-anchor="middle" font-size="8.8" fill="#475569">Eq. pt. (sharp min)</text>

  <!-- Panel 2: WA vs SB -->
  <text x="256" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">WA (AcOH) vs SB (NaOH)</text>
  <line x1="194" y1="128" x2="318" y2="128" stroke="#334155" stroke-width="1.3"/>
  <line x1="194" y1="128" x2="194" y2="30" stroke="#334155" stroke-width="1.3"/>
  <polyline points="198,108 214,116 256,82 314,36" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <line x1="256" y1="82" x2="256" y2="128" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
  <text x="256" y="142" text-anchor="middle" font-size="8.8" fill="#475569">Slight dip, rise, steep</text>

  <!-- Panel 3: SA vs WB -->
  <text x="422" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">SA (HCl) vs WB (NH₄OH)</text>
  <line x1="360" y1="128" x2="484" y2="128" stroke="#334155" stroke-width="1.3"/>
  <line x1="360" y1="128" x2="360" y2="30" stroke="#334155" stroke-width="1.3"/>
  <polyline points="364,38 422,108 480,104" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
  <line x1="422" y1="108" x2="422" y2="128" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
  <text x="422" y="142" text-anchor="middle" font-size="8.8" fill="#475569">Falls, then flat</text>

  <!-- Panel 4: WA vs WB -->
  <text x="588" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">WA (AcOH) vs WB (NH₄OH)</text>
  <line x1="526" y1="128" x2="650" y2="128" stroke="#334155" stroke-width="1.3"/>
  <line x1="526" y1="128" x2="526" y2="30" stroke="#334155" stroke-width="1.3"/>
  <polyline points="530,114 588,78 646,76" fill="none" stroke="#d97706" stroke-width="2.2"/>
  <line x1="588" y1="78" x2="588" y2="128" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
  <text x="588" y="142" text-anchor="middle" font-size="8.8" fill="#475569">Rises, then flat</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Potentiometric titration curve and first derivative">
  <rect x="0" y="0" width="680" height="130" fill="#f8fafc" rx="8" stroke="#cbd5e1"/>
  <!-- Left: E vs V -->
  <text x="165" y="19" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Potentiometric Curve (E vs V)</text>
  <line x1="45" y1="106" x2="290" y2="106" stroke="#334155" stroke-width="1.4"/>
  <line x1="45" y1="106" x2="45" y2="28" stroke="#334155" stroke-width="1.4"/>
  <path d="M 50 96 C 110 95, 145 92, 165 68 C 185 42, 220 38, 282 36" fill="none" stroke="#0284c7" stroke-width="2.4"/>
  <circle cx="165" cy="68" r="3.5" fill="#dc2626"/>
  <line x1="165" y1="68" x2="165" y2="106" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
  <text x="165" y="120" text-anchor="middle" font-size="9" fill="#475569">V_eq (inflection point)</text>

  <!-- Right: dE/dV vs V -->
  <text x="505" y="19" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">First Derivative (ΔE/ΔV vs V)</text>
  <line x1="385" y1="106" x2="630" y2="106" stroke="#334155" stroke-width="1.4"/>
  <line x1="385" y1="106" x2="385" y2="28" stroke="#334155" stroke-width="1.4"/>
  <path d="M 390 103 L 465 101 Q 492 98, 505 35 Q 518 98, 545 101 L 622 103" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="505" y1="35" x2="505" y2="106" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
  <text x="505" y="120" text-anchor="middle" font-size="9" fill="#475569">V_eq (sharp maximum)</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. IIT JAM CY 2026 (Q55, NAT) — Stokes Radius from Ionic Mobility',
  'The mobility of $\\text{Na}^+$ ions in water at 298 K is $5.19 \\times 10^{-8}\\,\\text{m}^2\\,\\text{s}^{-1}\\,\\text{V}^{-1}$. If the effective radius is $Y \\times 10^{-12}\\,\\text{m}$, find $Y$. ($e = 1.6 \\times 10^{-19}\\,\\text{C}$, $\\eta = 1\\,\\text{mPa s} = 10^{-3}\\,\\text{Pa s}$)',
  '$r = \\dfrac{|z| e}{6\\pi \\eta u} = \\dfrac{1 \\times 1.6 \\times 10^{-19}}{6 \\times 3.1416 \\times 10^{-3} \\times 5.19 \\times 10^{-8}} = \\dfrac{1.6 \\times 10^{-19}}{9.783 \\times 10^{-10}} = 1.635 \\times 10^{-10}\\,\\text{m} = \\mathbf{163.5\\,\\text{pm}}$. Thus $Y \\approx \\mathbf{163.5}$ (accepted: 162.5–164.5).')}

${ex('2. IIT JAM CY 2026 (Q54, NAT) — Standard Gibbs Energy (NADH Oxidation)',
  'At 298 K, $E^\\circ(\\text{NAD}^+/\\text{NADH}) = -0.320\\,\\text{V}$ and $E^\\circ(\\text{O}_2/\\text{H}_2\\text{O}) = 0.816\\,\\text{V}$ for $\\text{NADH} + \\text{H}^+ + \\frac{1}{2}\\text{O}_2 \\to \\text{NAD}^+ + \\text{H}_2\\text{O}$. Find $\\Delta G^\\circ$ (in $\\text{kJ mol}^{-1}$).',
  '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0.816 - (-0.320) = 1.136\\,\\text{V}$. Here $n = 2$ electrons transferred.<br>$\\Delta G^\\circ = -nFE^\\circ = -2 \\times 96485 \\times 1.136 = -219,214\\,\\text{J mol}^{-1} \\approx \\mathbf{-219.2\\,\\text{kJ mol}^{-1}}$.')}

${ex('3. IIT JAM CY 2025 (Q60, NAT) — $\\Delta S^\\circ$ from Temperature Coefficient',
  'For a $\\text{Cl}_2/\\text{Cl}^-$ and SHE cell ($n = 2$), $E^\\circ = 1.38\\,\\text{V}$ and $(\\partial E^\\circ/\\partial T)_P = -1.24\\,\\text{mV K}^{-1}$. Find $\\Delta S^\\circ$ (in $\\text{J K}^{-1}\\,\\text{mol}^{-1}$).',
  '$\\Delta S^\\circ = nF\\left(\\dfrac{\\partial E^\\circ}{\\partial T}\\right)_P = 2 \\times 96485 \\times (-1.24 \\times 10^{-3}) = \\mathbf{-239.3\\,\\text{J K}^{-1}\\,\\text{mol}^{-1}}$.')}

${ex('4. IIT JAM CY 2025 (Q59, NAT) — $\\text{p}K_a$ from Molar Conductivity',
  'A 0.02 M weak acid HA has $\\Lambda_m = 3.2\\,\\text{mS m}^2\\,\\text{mol}^{-1}$ and $\\Lambda_m^0 = 39\\,\\text{mS m}^2\\,\\text{mol}^{-1}$ at 298 K. Find $\\text{p}K_a$.',
  '$\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^0} = \\dfrac{3.2}{39} = 0.08205$.<br>$K_a = \\dfrac{c\\alpha^2}{1 - \\alpha} = \\dfrac{0.02 \\times (0.08205)^2}{1 - 0.08205} = 1.467 \\times 10^{-4} \\implies \\text{p}K_a = -\\log_{10}(1.467 \\times 10^{-4}) = \\mathbf{3.8}$.')}

${ex('5. IIT JAM CY 2024 (Q53, NAT) — Electrolysis Gas Volume',
  'Molten $Q\\text{Cl}$ ($M_Q = 40\\,\\text{g mol}^{-1}$) is electrolyzed; 40 g of $Q$ is deposited. Find the volume of $\\text{Cl}_2$ formed at 1 atm and 298 K ($R = 0.082\\,\\text{L atm mol}^{-1}\\,\\text{K}^{-1}$).',
  'Moles of $Q = 40/40 = 1\\,\\text{mol} \\implies n_e = 1\\,\\text{mol}$. At anode, $2\\text{Cl}^- \\to \\text{Cl}_2 + 2e^-$, so $n(\\text{Cl}_2) = 0.5\\,\\text{mol}$.<br>$V = \\dfrac{nRT}{P} = \\dfrac{0.5 \\times 0.082 \\times 298}{1} = \\mathbf{12.2\\,\\text{L}}$.')}

${ex('6. IIT JAM CY 2023 (Q47, NAT) — Combining Standard Reduction Potentials',
  'Given $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0.77\\,\\text{V}$ and $E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = -0.44\\,\\text{V}$, find $E^\\circ(\\text{Fe}^{3+}/\\text{Fe})$.',
  '$E^\\circ_3 = \\dfrac{n_1 E^\\circ_1 + n_2 E^\\circ_2}{n_1 + n_2} = \\dfrac{1(0.77) + 2(-0.44)}{3} = \\dfrac{0.77 - 0.88}{3} = \\dfrac{-0.11}{3} = \\mathbf{-0.037\\,\\text{V}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM CY exam', [
  'Always convert $\\Lambda_m$ to SI ($\\text{S m}^2\\,\\text{mol}^{-1}$) and viscosity $\\eta$ to $\\text{Pa s}$ ($1\\,\\text{mPa s} = 10^{-3}\\,\\text{Pa s}$).',
  'Recall $\\text{Li}^+ < \\text{Na}^+ < \\text{K}^+ < \\text{Ag}^+$ for aqueous mobility (hydration shell shrinks down the group).',
  'Never add $E^\\circ$ directly when combining half-cells — weight by $n_i$ (add $\\Delta G^\\circ$).',
  'Double-check signs: $\\Delta G^\\circ = -nFE^\\circ$, $\\Delta S^\\circ = +nF(\\partial E^\\circ/\\partial T)_P$, $\\Delta H^\\circ = -nF[E^\\circ - T(\\partial E^\\circ/\\partial T)_P]$.',
  'In Nernst equation, pure solids and pure liquids have activity $= 1$; at 298 K, $RT/F \\cdot \\ln(10) = 0.05916\\,\\text{V}$.',
  'Debye–Hückel limiting law in water at 298 K: $\\log_{10}\\gamma_{\\pm} = -0.509 |z_+ z_-|\\sqrt{I}$.',
])}
{{CTA}}`
