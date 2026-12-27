import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM BT revision sheet on thermal expansion, calorimetry, heat transfer, kinetic theory of gases, laws of thermodynamics, Carnot cycles, and entropy.',
  refs: ['NCERT Class 11 Physics (Ch. 11–13)', 'IIT JAM BT Official PYQs (2016–2025)'],
  scope: 'Thermal expansion, calorimetry & latent heat, conduction/convection/radiation, Stefan–Boltzmann & Wien laws, ideal gas & KTG, Maxwell–Boltzmann speeds, degrees of freedom & equipartition, 1st & 2nd laws, thermodynamic processes, free expansion, Carnot engine, entropy',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '9 tagged (2016–2025)'],
  ['Weightage', 'KTG: 6 · Thermo: 2 · Thermal prop.: 1'],
  ['Formats', '5 MCQ · 3 NAT · 1 MSQ'],
  ['Top Traps', '°C vs K · free expansion · C_V vs C_P · sign of w'],
])}

${MAP('Big-Picture Concept Map — Thermal Physics', `<svg viewBox="0 0 680 145" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="jth-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="25" width="145" height="90" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="82.5" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Thermal Properties</text>
  <text x="82.5" y="69" text-anchor="middle" font-size="9.5" fill="#334155">Expansion (α, β, γ)</text>
  <text x="82.5" y="84" text-anchor="middle" font-size="9.5" fill="#334155">Calorimetry: Q = mcΔT</text>
  <text x="82.5" y="99" text-anchor="middle" font-size="9.5" fill="#334155">Phase change: Q = mL</text>

  <line x1="155" y1="70" x2="177" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#jth-arr)"/>

  <rect x="180" y="25" width="145" height="90" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="252.5" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Heat Transfer</text>
  <text x="252.5" y="69" text-anchor="middle" font-size="9.5" fill="#334155">Conduction: kAΔT/L</text>
  <text x="252.5" y="84" text-anchor="middle" font-size="9.5" fill="#334155">Convection &amp; Cooling</text>
  <text x="252.5" y="99" text-anchor="middle" font-size="9.5" fill="#334155">Stefan–Boltzmann, Wien</text>

  <line x1="325" y1="70" x2="347" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#jth-arr)"/>

  <rect x="350" y="25" width="145" height="90" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="422.5" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Kinetic Theory (KTG)</text>
  <text x="422.5" y="69" text-anchor="middle" font-size="9.5" fill="#334155">PV = nRT = NkBT</text>
  <text x="422.5" y="84" text-anchor="middle" font-size="9.5" fill="#334155">vp &lt; v̄ &lt; vrms</text>
  <text x="422.5" y="99" text-anchor="middle" font-size="9.5" fill="#334155">Equipartition: (f/2)kBT</text>

  <line x1="495" y1="70" x2="517" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#jth-arr)"/>

  <rect x="520" y="25" width="150" height="90" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="595" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">Thermodynamics</text>
  <text x="595" y="69" text-anchor="middle" font-size="9.5" fill="#334155">1st Law: ΔU = q − w</text>
  <text x="595" y="84" text-anchor="middle" font-size="9.5" fill="#334155">Carnot: η = 1 − TC/TH</text>
  <text x="595" y="99" text-anchor="middle" font-size="9.5" fill="#334155">Entropy: dS = δqrev/T</text>
</svg>`, 'Thermal Physics links macroscopic heat/work to microscopic molecular motion (KTG, 67% of JAM BT PYQs).')}

<h3 data-sec="Thermal Expansion & Calorimetry">1. Thermal Expansion &amp; Calorimetry</h3>
${C('Most substances expand on heating because atomic vibrations become asymmetric in an anharmonic potential well. For small temperature changes $\\Delta T$, fractional changes in length, area, and volume are linear in $\\Delta T$. Note that temperature <em>differences</em> satisfy $\\Delta T\\,({}^\\circ\\text{C}) = \\Delta T\\,(\\text{K})$, whereas absolute temperatures require $T(\\text{K}) = T({}^\\circ\\text{C}) + 273.15$.')}

${bento(
  span(4, F('Linear Expansion', '$\\Delta L = \\alpha L_0 \\Delta T$', '$\\alpha$ in $\\text{K}^{-1}$')),
  span(4, F('Areal Expansion', '$\\Delta A = \\beta A_0 \\Delta T$', '$\\beta = 2\\alpha$ (isotropic)')),
  span(4, F('Volume Expansion', '$\\Delta V = \\gamma V_0 \\Delta T$', '$\\gamma = 3\\alpha$ (isotropic)')),
  span(6, F('Thermal Stress (Fixed Ends)', '$\\sigma = Y\\alpha\\Delta T$', '$Y$ = Young\'s modulus')),
  span(6, F('Apparent Liquid Expansion', '$\\gamma_{\\text{app}} = \\gamma_{\\text{liq}} - \\gamma_{\\text{vessel}}$', 'measured in a heated container')),
)}

${C('<strong>Calorimetry</strong> quantifies heat absorbed or released during temperature change (<em>sensible heat</em>) or phase transition (<em>latent heat</em>, at constant $T$). By conservation of energy in an insulated calorimeter, <strong>Heat Lost = Heat Gained</strong>.')}

${bento(
  span(6, F('Sensible Heat', '$Q = mc\\Delta T = nC\\Delta T$', '$c$ = specific heat; $C$ = molar heat capacity')),
  span(6, F('Latent Heat (Phase Change)', '$Q = mL$', '$T$ stays constant; $L_v \\gg L_f$ for water')),
)}

${DEF('Heating Curve of Water (1 atm)', `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="210" fill="#fafafa" rx="6"/>
  <line x1="65" y1="175" x2="645" y2="175" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="20" x2="65" y2="175" stroke="#334155" stroke-width="1.5"/>
  <text x="355" y="199" text-anchor="middle" font-size="11" fill="#334155">Heat Added, Q (kJ)</text>
  <text x="20" y="98" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 20 98)">Temperature (°C)</text>

  <!-- Dashed guides -->
  <line x1="65" y1="138" x2="210" y2="138" stroke="#cbd5e1" stroke-dasharray="4,3"/>
  <line x1="65" y1="68" x2="545" y2="68" stroke="#cbd5e1" stroke-dasharray="4,3"/>
  <text x="58" y="168" text-anchor="end" font-size="10" fill="#475569">−20</text>
  <text x="58" y="142" text-anchor="end" font-size="10" fill="#475569">0</text>
  <text x="58" y="72" text-anchor="end" font-size="10" fill="#475569">100</text>

  <!-- Curve -->
  <polyline points="80,165 130,138 210,138 310,68 545,68 620,28" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
  <!-- Highlight plateaus -->
  <line x1="130" y1="138" x2="210" y2="138" stroke="#dc2626" stroke-width="3.5"/>
  <line x1="310" y1="68" x2="545" y2="68" stroke="#ea580c" stroke-width="3.5"/>

  <!-- Labels -->
  <text x="98" y="146" font-size="9.5" fill="#1e40af" font-weight="600">Ice</text>
  <text x="170" y="128" text-anchor="middle" font-size="10" fill="#dc2626" font-weight="700">Melting (Lf)</text>
  <text x="170" y="153" text-anchor="middle" font-size="9" fill="#475569">334 kJ/kg</text>
  <text x="242" y="96" font-size="10" fill="#1e40af" font-weight="600">Liquid Water</text>
  <text x="242" y="110" font-size="8.5" fill="#475569">c = 4.2 kJ/(kg·K)</text>
  <text x="427" y="57" text-anchor="middle" font-size="10" fill="#ea580c" font-weight="700">Boiling / Vaporization (Lv)</text>
  <text x="427" y="84" text-anchor="middle" font-size="9" fill="#475569">2256 kJ/kg (constant 100 °C)</text>
  <text x="595" y="55" font-size="10" fill="#1e40af" font-weight="600">Steam</text>
</svg>`)}

${NCERT('Water exhibits anomalous expansion between 0 °C and 4 °C: its density reaches a maximum at 4 °C (1000 kg m⁻³), allowing aquatic life to survive under frozen lakes.')}
${trap('In phase-change NAT problems, students often forget to add the latent heat term $mL_v$ after heating water to $100\\,^\\circ\\text{C}$. For water, $L_v \\approx 2256\\text{ kJ kg}^{-1}$ is nearly 7 times $L_f \\approx 334\\text{ kJ kg}^{-1}$!')}

<h3 data-sec="Heat Transfer">2. Heat Transfer: Conduction, Convection &amp; Radiation</h3>
${C('Heat flows spontaneously from higher temperature to lower temperature via three mechanisms: <strong>conduction</strong> (molecular collisions in solids without bulk motion), <strong>convection</strong> (bulk fluid motion driven by buoyancy or pumps), and <strong>radiation</strong> (electromagnetic waves requiring no medium).')}

${bento(
  span(6, F('Fourier\'s Law (Conduction)', '$H = \\frac{dQ}{dt} = -kA\\frac{dT}{dx} = \\frac{kA(T_H - T_C)}{L}$', '$R_{\\text{th}} = L/(kA)$')),
  span(6, F('Slabs in Series / Parallel', '$R_s = R_1 + R_2,\\quad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$', 'exact analogue of Ohm\'s law')),
  span(6, F('Stefan–Boltzmann Law', '$P = e\\sigma A T^4$', '$\\sigma = 5.67\\times 10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}$')),
  span(6, F('Wien\'s Displacement Law', '$\\lambda_m T = b \\approx 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$', 'peak shifts blue as $T$ rises')),
)}

${T(['Mechanism', 'Medium Needed?', 'Driving Law / Formula', 'Key Example'], [
  ['Conduction', 'Yes (solids best)', '$H = kA\\Delta T / L$', 'Metal rod heated at one end'],
  ['Convection', 'Yes (fluids)', '$H = hA(T_s - T_\\infty)$ (Newton\'s cooling)', 'Sea breeze, boiling water'],
  ['Radiation', 'No (vacuum OK)', '$P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)$', 'Sunlight, thermal IR camera'],
])}

${DEF('Blackbody Radiation Spectrum (Wien\'s Shift)', `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="205" fill="#fafafa" rx="6"/>
  <line x1="65" y1="170" x2="640" y2="170" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="18" x2="65" y2="170" stroke="#334155" stroke-width="1.5"/>
  <text x="352" y="194" text-anchor="middle" font-size="11" fill="#334155">Wavelength, λ (μm)</text>
  <text x="20" y="94" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 20 94)">Intensity, I(λ)</text>

  <!-- T3 = 6000 K (highest, leftmost peak) -->
  <path d="M 85,170 C 115,170 135,35 170,35 C 215,35 280,125 600,165" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <circle cx="170" cy="35" r="3.5" fill="#dc2626"/>
  <line x1="170" y1="35" x2="170" y2="170" stroke="#dc2626" stroke-dasharray="3,3" stroke-width="1"/>
  <text x="210" y="42" font-size="10.5" fill="#dc2626" font-weight="700">T₃ = 6000 K (peak λ₃)</text>

  <!-- T2 = 4500 K -->
  <path d="M 100,170 C 140,170 185,82 240,82 C 300,82 370,140 600,167" fill="none" stroke="#ea580c" stroke-width="2.5"/>
  <circle cx="240" cy="82" r="3.5" fill="#ea580c"/>
  <line x1="240" y1="82" x2="240" y2="170" stroke="#ea580c" stroke-dasharray="3,3" stroke-width="1"/>
  <text x="280" y="88" font-size="10.5" fill="#ea580c" font-weight="700">T₂ = 4500 K (peak λ₂)</text>

  <!-- T1 = 3000 K -->
  <path d="M 120,170 C 180,170 265,126 340,126 C 415,126 485,155 600,169" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="340" cy="126" r="3.5" fill="#2563eb"/>
  <line x1="340" y1="126" x2="340" y2="170" stroke="#2563eb" stroke-dasharray="3,3" stroke-width="1"/>
  <text x="380" y="128" font-size="10.5" fill="#2563eb" font-weight="700">T₁ = 3000 K (peak λ₁)</text>

  <!-- Shift arrow -->
  <text x="500" y="45" font-size="10" fill="#334155" font-weight="600">λm·T = constant</text>
  <text x="500" y="61" font-size="9.5" fill="#475569">Area under curve = σT⁴</text>
</svg>`)}

${key('For a small excess temperature $(T - T_0) \\ll T_0$, Stefan–Boltzmann linearizes to <strong>Newton\'s Law of Cooling</strong>: $-dT/dt = k(T - T_0)$. Rate of cooling is proportional to temperature excess.')}

<h3 data-sec="Kinetic Theory of Gases & Equipartition">3. Kinetic Theory of Gases &amp; Equipartition</h3>
${C('Kinetic Theory of Gases (KTG) is the <strong>single highest-yield topic</strong> in JAM BT Thermal Physics (6 of 9 PYQs). An ideal gas consists of point particles in random elastic motion with negligible intermolecular forces. Macroscopic pressure arises from elastic collisions with container walls.')}

${bento(
  span(6, F('Ideal Gas Equation', '$PV = nRT = Nk_B T$', '$R = N_A k_B = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$')),
  span(6, F('Kinetic Pressure', '$P = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{1}{3}\\frac{Nm}{V}\\langle v^2\\rangle$', '$K_{\\text{avg}} = \\frac{3}{2}k_B T$ (monoatomic)')),
  span(4, F('Most Probable Speed', '$v_p = \\sqrt{\\frac{2k_B T}{m}}$', 'peak of MB curve')),
  span(4, F('Average Speed', '$\\bar{v} = \\sqrt{\\frac{8k_B T}{\\pi m}}$', '$\\approx 1.128\\,v_p$')),
  span(4, F('RMS Speed', '$v_{\\text{rms}} = \\sqrt{\\frac{3k_B T}{m}} = \\sqrt{\\frac{3RT}{M}}$', '$\\approx 1.225\\,v_p$')),
)}

${DEF('Maxwell–Boltzmann Speed Distribution', `<svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="200" fill="#fafafa" rx="6"/>
  <line x1="65" y1="165" x2="640" y2="165" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="18" x2="65" y2="165" stroke="#334155" stroke-width="1.5"/>
  <text x="352" y="190" text-anchor="middle" font-size="11" fill="#334155">Molecular Speed, v</text>
  <text x="20" y="92" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 20 92)">Probability, f(v)</text>

  <!-- T1 curve (narrower, taller) -->
  <path d="M 65,165 C 120,165 155,32 225,32 C 295,32 340,145 500,164" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="155" y="42" font-size="10.5" fill="#2563eb" font-weight="700">Lower T₁</text>

  <!-- T2 curve (broader, shorter) -->
  <path d="M 65,165 C 145,165 220,78 320,78 C 420,78 480,145 620,164" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6,4"/>
  <text x="415" y="82" font-size="10.5" fill="#dc2626" font-weight="700">Higher T₂ &gt; T₁</text>

  <!-- Speed markers for T1 -->
  <line x1="225" y1="32" x2="225" y2="165" stroke="#0f766e" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="225" y="179" text-anchor="middle" font-size="9.5" fill="#0f766e" font-weight="700">vp</text>
  <line x1="254" y1="44" x2="254" y2="165" stroke="#b45309" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="254" y="179" text-anchor="middle" font-size="9.5" fill="#b45309" font-weight="700">v̄</text>
  <line x1="278" y1="68" x2="278" y2="165" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="284" y="179" text-anchor="middle" font-size="9.5" fill="#7c3aed" font-weight="700">vrms</text>
</svg>`)}

${C('<strong>Law of Equipartition of Energy:</strong> In thermal equilibrium at absolute temperature $T$, each independent quadratic term in the energy (degree of freedom $f$) contributes $\\frac{1}{2}k_B T$ per molecule (or $\\frac{1}{2}RT$ per mole). By isotropy, $\\langle v_x^2\\rangle = \\langle v_y^2\\rangle = \\langle v_z^2\\rangle = \\frac{1}{3}\\langle v^2\\rangle = \\frac{k_B T}{m}$.')}

${MATRIX(['Gas Type', 'Degrees of Freedom (f)', 'Avg Energy / Molecule', 'C_V', 'C_P = C_V + R', 'γ = C_P / C_V'], [
  ['Monoatomic (He, Ar)', '3 (trans.)', '$\\frac{3}{2}k_B T$', '$\\frac{3}{2}R$', '$\\frac{5}{2}R$', '$5/3 = 1.67$'],
  ['Diatomic rigid (O₂, N₂)', '5 (3 trans. + 2 rot.)', '$\\frac{5}{2}k_B T$', '$\\frac{5}{2}R$', '$\\frac{7}{2}R$', '$7/5 = 1.40$'],
  ['Diatomic vibrating (high T)', '7 (3t + 2r + 2v)', '$\\frac{7}{2}k_B T$', '$\\frac{7}{2}R$', '$\\frac{9}{2}R$', '$9/7 = 1.29$'],
  ['Polyatomic non-linear', '6 (3 trans. + 3 rot.)', '$3k_B T$', '$3R$', '$4R$', '$4/3 = 1.33$'],
])}

${trap('Always check the factor of $1/3$ for a <em>single velocity component</em>: $\\frac{1}{2}m\\langle v_x^2\\rangle = \\frac{1}{2}k_B T \\implies \\langle v_x^2\\rangle = k_B T/m$, NOT $3k_B T/m$!')}

<h3 data-sec="First Law & Thermodynamic Processes">4. First Law of Thermodynamics &amp; Processes</h3>
${C('The <strong>First Law</strong> is conservation of energy: internal energy $U$ is a <em>state function</em>, while heat $q$ and work $w$ are <em>path functions</em>. In physics convention, $w = \\int P\\,dV$ is work done <em>by</em> the system so $\\Delta U = q - w$. In chemistry convention, $w$ is work done <em>on</em> the system so $\\Delta U = q + w$.')}

${bento(
  span(6, F('First Law (Physics)', '$\\Delta U = q - w,\\quad w = \\int_{V_1}^{V_2} P\\,dV$', '$w > 0$ for expansion')),
  span(6, F('Adiabatic Relation', '$PV^\\gamma = \\text{const},\\quad TV^{\\gamma-1} = \\text{const}$', '$q = 0 \\implies \\Delta U = -w$')),
)}

${T(['Process', 'Constant', 'Work Done (w by gas)', 'Heat (q)', 'ΔU'], [
  ['Isochoric', '$V$', '$0$', '$nC_V\\Delta T$', '$nC_V\\Delta T$'],
  ['Isobaric', '$P$', '$P\\Delta V = nR\\Delta T$', '$nC_P\\Delta T$', '$nC_V\\Delta T$'],
  ['Isothermal (ideal)', '$T$', '$nRT\\ln(V_2/V_1)$', '$w$', '$0$'],
  ['Adiabatic (rev.)', '$q = 0$', '$\\frac{P_1V_1 - P_2V_2}{\\gamma - 1}$', '$0$', '$-w$'],
  ['Free Expansion', '$P_{\\text{ext}}=0, q=0$', '$0$', '$0$', '$0\\ (\\Delta T = 0)$'],
])}

${DEF('P–V Diagram Comparing Thermodynamic Expansion (V₁ → V₂)', `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="210" fill="#fafafa" rx="6"/>
  <line x1="70" y1="175" x2="620" y2="175" stroke="#334155" stroke-width="1.5"/>
  <line x1="70" y1="20" x2="70" y2="175" stroke="#334155" stroke-width="1.5"/>
  <text x="345" y="199" text-anchor="middle" font-size="11" fill="#334155">Volume, V</text>
  <text x="24" y="98" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 24 98)">Pressure, P</text>

  <!-- Starting point -->
  <circle cx="160" cy="50" r="4.5" fill="#0f172a"/>
  <text x="148" y="42" text-anchor="end" font-size="10" fill="#0f172a" font-weight="700">(P₁, V₁)</text>

  <!-- Isobaric -->
  <line x1="160" y1="50" x2="460" y2="50" stroke="#dc2626" stroke-width="2.5"/>
  <text x="470" y="54" font-size="10.5" fill="#dc2626" font-weight="700">Isobaric (P = const, max w)</text>

  <!-- Isothermal -->
  <path d="M 160,50 Q 270,95 460,115" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="470" y="118" font-size="10.5" fill="#2563eb" font-weight="700">Isothermal (PV = const)</text>

  <!-- Adiabatic (steeper than isothermal) -->
  <path d="M 160,50 Q 235,125 460,152" fill="none" stroke="#10b981" stroke-width="2.5"/>
  <text x="470" y="155" font-size="10.5" fill="#065f46" font-weight="700">Adiabatic (PVᵞ = const, steeper)</text>

  <!-- Isochoric -->
  <line x1="160" y1="50" x2="160" y2="155" stroke="#8b5cf6" stroke-width="2.5" stroke-dasharray="5,3"/>
  <text x="168" y="150" font-size="10" fill="#6d28d9" font-weight="700">Isochoric (w = 0)</text>

  <!-- V2 marker -->
  <line x1="460" y1="50" x2="460" y2="175" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <text x="160" y="188" text-anchor="middle" font-size="9.5" fill="#475569">V₁</text>
  <text x="460" y="188" text-anchor="middle" font-size="9.5" fill="#475569">V₂</text>
</svg>`)}

${key('For the same volume expansion $V_1 \\to V_2$, work done follows $w_{\\text{isobaric}} > w_{\\text{isothermal}} > w_{\\text{adiabatic}} > w_{\\text{isochoric}} = 0$. The adiabatic curve is steeper than the isothermal curve by a factor of $\\gamma$.')}

<h3 data-sec="Second Law, Carnot Engine & Entropy">5. Second Law, Carnot Engine &amp; Entropy</h3>
${C('The <strong>Second Law</strong> forbids 100% conversion of heat into work in a cyclic process (Kelvin–Planck) and forbids spontaneous heat flow from cold to hot without external work (Clausius). The <strong>Carnot engine</strong> sets the theoretical maximum efficiency between two reservoirs at absolute temperatures $T_H$ and $T_C$.')}

${bento(
  span(6, F('Carnot Efficiency', '$\\eta = \\frac{W}{Q_H} = 1 - \\frac{Q_C}{Q_H} = 1 - \\frac{T_C}{T_H}$', 'temperatures MUST be in Kelvin')),
  span(6, F('Entropy Change', '$\\Delta S = \\int \\frac{\\delta q_{\\text{rev}}}{T}$', 'state function; $\\Delta S_{\\text{univ}} \\ge 0$')),
  span(6, F('Heating at Constant P', '$\\Delta S = nC_P \\ln\\left(\\frac{T_2}{T_1}\\right)$', 'solid/liquid with constant $C_P$')),
  span(6, F('Ideal Gas Entropy Change', '$\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}$', 'general reversible/irreversible path')),
)}

${DEF('Carnot Cycle on a P–V Diagram', `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="210" fill="#fafafa" rx="6"/>
  <line x1="80" y1="175" x2="580" y2="175" stroke="#334155" stroke-width="1.5"/>
  <line x1="80" y1="20" x2="80" y2="175" stroke="#334155" stroke-width="1.5"/>
  <text x="330" y="199" text-anchor="middle" font-size="11" fill="#334155">Volume, V</text>
  <text x="35" y="98" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 35 98)">Pressure, P</text>

  <!-- Enclosed Carnot loop shaded -->
  <path d="M 165,45 Q 255,62 335,76 Q 380,115 445,148 Q 340,136 245,120 Q 200,82 165,45 Z" fill="#dbeafe" fill-opacity="0.65" stroke="none"/>

  <!-- A->B Isothermal exp (TH) -->
  <path d="M 165,45 Q 255,62 335,76" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <!-- B->C Adiabatic exp -->
  <path d="M 335,76 Q 380,115 445,148" fill="none" stroke="#10b981" stroke-width="2.5"/>
  <!-- C->D Isothermal comp (TC) -->
  <path d="M 445,148 Q 340,136 245,120" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <!-- D->A Adiabatic comp -->
  <path d="M 245,120 Q 200,82 165,45" fill="none" stroke="#10b981" stroke-width="2.5"/>

  <!-- Vertices -->
  <circle cx="165" cy="45" r="4" fill="#0f172a"/><text x="155" y="40" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">A</text>
  <circle cx="335" cy="76" r="4" fill="#0f172a"/><text x="345" y="72" font-size="11" font-weight="700" fill="#0f172a">B</text>
  <circle cx="445" cy="148" r="4" fill="#0f172a"/><text x="455" y="152" font-size="11" font-weight="700" fill="#0f172a">C</text>
  <circle cx="245" cy="120" r="4" fill="#0f172a"/><text x="234" y="128" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">D</text>

  <!-- Annotations -->
  <text x="255" y="48" text-anchor="middle" font-size="10" fill="#dc2626" font-weight="700">1. Isothermal Exp (TH, +QH)</text>
  <text x="425" y="102" font-size="9.5" fill="#065f46" font-weight="600">2. Adiabatic Exp</text>
  <text x="345" y="156" text-anchor="middle" font-size="10" fill="#2563eb" font-weight="700">3. Isothermal Comp (TC, −QC)</text>
  <text x="152" y="96" font-size="9.5" fill="#065f46" font-weight="600">4. Adiabatic</text>
  <text x="295" y="104" text-anchor="middle" font-size="10.5" fill="#1e40af" font-weight="700">Net W = QH − QC</text>
</svg>`)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Adiabatic Free Expansion (JAM BT 2025 Q29)',
  'Which of the following conditions is CORRECT for free expansion of an ideal gas under adiabatic condition? ($q$ = heat, $\\Delta T$ = temperature difference, $w$ = work)',
  'In an <strong>adiabatic</strong> process, $q = 0$. In <strong>free expansion</strong> (against vacuum, $P_{\\text{ext}} = 0$), $w = 0$. By the first law, $\\Delta U = q - w = 0$. Since $U$ of an ideal gas depends only on $T$, $\\Delta T = 0$. Hence <strong>$q = 0,\\; \\Delta T = 0,\\; w = 0$</strong>.'
)}
${ex('2. Isothermal Compression / Boyle\'s Law (JAM BT 2024 Q42)',
  'A cylinder contains 50 L of an ideal gas at a pressure of 50 atm. Assuming that the temperature remains unchanged, the volume of the gas at 1 atm is ______ L.',
  'At constant $T$ and $n$, Boyle\'s law gives $P_1 V_1 = P_2 V_2$. Therefore $V_2 = \\frac{P_1 V_1}{P_2} = \\frac{50 \\times 50}{1} = \\mathbf{2500\\text{ L}}$.'
)}
${ex('3. Calorimetry with Phase Change (JAM BT 2023 Q53)',
  'Heat required to convert 2 kg of water at 20 °C to steam at 100 °C (1 atm) is ______ kJ. ($c = 4.2\\text{ kJ kg}^{-1}\\text{K}^{-1}$, $L_v = 2256\\text{ kJ kg}^{-1}$)',
  'Step 1 (raise $T$ from 20 °C to 100 °C): $Q_1 = mc\\Delta T = 2 \\times 4.2 \\times (100 - 20) = 672\\text{ kJ}$.<br/>Step 2 (vaporize at 100 °C): $Q_2 = mL_v = 2 \\times 2256 = 4512\\text{ kJ}$.<br/>Total heat: $Q = Q_1 + Q_2 = 672 + 4512 = \\mathbf{5184\\text{ kJ}}$.'
)}
${ex('4. Single-Component Mean Square Speed (JAM BT 2020 Q22)',
  'For monoatomic ideal gas molecules of equal mass $m$ in thermal equilibrium at temperature $T$, which relation holds for $v_x$?',
  'By equipartition, each translational degree of freedom has average kinetic energy $\\frac{1}{2}k_B T$. Thus $\\frac{1}{2}m\\langle v_x^2\\rangle = \\frac{1}{2}k_B T \\implies \\mathbf{\\langle v_x^2\\rangle = \\frac{k_B T}{m}}$ (and $\\langle v^2\\rangle = \\frac{3k_B T}{m}$).'
)}
${ex('5. Average Energy of a Diatomic Molecule (JAM BT 2019 Q26)',
  'According to the kinetic theory of gases, the average energy of a diatomic molecule in an ideal gas depends on _______.',
  'For a rigid diatomic molecule ($f = 5$: 3 translational + 2 rotational), $\\langle E\\rangle = \\frac{5}{2}k_B T$. Thus it depends <strong>only on the absolute temperature $T$</strong> (independent of molecular mass, pressure, or volume).'
)}
${ex('6. Entropy Change of Water at Constant P (JAM BT 2016 Q59)',
  'At constant pressure, 200 g of water is heated from 10 °C to 22 °C. Molar heat capacity $C_P = 75.3\\text{ J K}^{-1}\\text{mol}^{-1}$. Find the increase in entropy ($\\text{J K}^{-1}$).',
  'Moles of water: $n = \\frac{200}{18} = 11.11\\text{ mol}$. Temperatures in Kelvin: $T_1 = 283.15\\text{ K}$, $T_2 = 295.15\\text{ K}$.<br/>$\\Delta S = n C_P \\ln(T_2/T_1) = 11.11 \\times 75.3 \\times \\ln(295.15/283.15) = 836.67 \\times 0.04151 \\approx \\mathbf{34.7\\text{ J K}^{-1}}$ (accepted range: 34.0–35.0).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Convert all temperatures to <strong>Kelvin</strong> in $PV=nRT$, Carnot $\\eta$, Stefan–Boltzmann $T^4$, Wien $\\lambda_m T$, and entropy $\\ln(T_2/T_1)$.',
  'Remember $\\Delta T$ in °C equals $\\Delta T$ in K — only for <em>differences</em>, never for ratios or $T^4$.',
  'For water heating to steam, ALWAYS add sensible heat ($mc\\Delta T$) + latent heat ($mL_v$).',
  'Know speed ordering: $v_p : \\bar{v} : v_{\\text{rms}} = \\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3} \\approx 1 : 1.13 : 1.22$.',
  'Free expansion of an ideal gas under adiabatic conditions: $q = 0, w = 0, \\Delta U = 0, \\Delta T = 0$.',
  'Equipartition: monoatomic $f=3$ ($\\gamma=5/3$), rigid diatomic $f=5$ ($\\gamma=7/5$), polyatomic $f=6$ ($\\gamma=4/3$).',
])}
{{CTA}}`
