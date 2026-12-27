import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Chemistry revision of the liquid state: vapour pressure and Clausius–Clapeyron, surface tension, capillary rise, Laplace pressure, Kelvin equation, Gibbs adsorption isotherm, viscosity, Poiseuille & Stokes laws, Raoult’s law, colligative properties, and azeotropes.',
  refs: ['Atkins’ Physical Chemistry (11th Ed.)', 'Puri, Sharma & Pathania — Principles of Physical Chemistry', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'Vapour pressure, Clausius–Clapeyron equation, Trouton’s rule, surface tension & surface energy, contact angle & wetting, capillary rise, Young–Laplace pressure, Kelvin equation, Gibbs adsorption isotherm, viscosity (Newtonian & non-Newtonian), Arrhenius–Andrade temperature dependence, Poiseuille equation, Stokes law, Raoult’s & Henry’s laws, ideal/non-ideal solutions, azeotropes, colligative properties & van’t Hoff factor.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '5 direct (3 MCQ, 2 NAT)'],
  ['Weightage', '2–4 marks / paper'],
  ['High-Yield Focus', 'Surface tension, γ vs c, capillary rise, η vs T, Gibbs adsorption'],
  ['Top Traps', 'CGS vs SI units, θ_W vs θ_M, log vs ln in Szyszkowski, dγ/dc sign'],
])}

${MAP(
  'Big-Picture Concept Map — Liquid State (IIT JAM CY)',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="lq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="240" y="10" width="200" height="36" rx="8" fill="#1e293b"/>
    <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">INTERMOLECULAR FORCES</text>

    <line x1="270" y1="46" x2="88" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#lq-arr)"/>
    <line x1="315" y1="46" x2="255" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#lq-arr)"/>
    <line x1="365" y1="46" x2="425" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#lq-arr)"/>
    <line x1="410" y1="46" x2="592" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#lq-arr)"/>

    <rect x="10" y="78" width="156" height="64" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
    <text x="88" y="99" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">Vapour Pressure</text>
    <text x="88" y="116" text-anchor="middle" fill="#334155" font-size="10">Clausius–Clapeyron</text>
    <text x="88" y="131" text-anchor="middle" fill="#334155" font-size="10">Boiling pt &amp; Trouton’s rule</text>

    <rect x="178" y="78" width="156" height="64" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
    <text x="256" y="99" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Surface Tension (γ)</text>
    <text x="256" y="116" text-anchor="middle" fill="#334155" font-size="10">Capillary rise &amp; Laplace</text>
    <text x="256" y="131" text-anchor="middle" fill="#334155" font-size="10">Kelvin &amp; Gibbs isotherm</text>

    <rect x="346" y="78" width="156" height="64" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
    <text x="424" y="99" text-anchor="middle" fill="#9a3412" font-size="11.5" font-weight="700">Viscosity (η)</text>
    <text x="424" y="116" text-anchor="middle" fill="#334155" font-size="10">Poiseuille &amp; Stokes law</text>
    <text x="424" y="131" text-anchor="middle" fill="#334155" font-size="10">Arrhenius–Andrade η(T)</text>

    <rect x="514" y="78" width="156" height="64" rx="7" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.4"/>
    <text x="592" y="99" text-anchor="middle" fill="#5b21b6" font-size="11.5" font-weight="700">Solutions</text>
    <text x="592" y="116" text-anchor="middle" fill="#334155" font-size="10">Raoult’s law &amp; azeotropes</text>
    <text x="592" y="131" text-anchor="middle" fill="#334155" font-size="10">Colligative properties (i)</text>
  </svg>`,
  'Stronger intermolecular forces (H-bonding, dipole–dipole, London dispersion) increase surface tension γ, viscosity η, and ΔH_vap, while lowering equilibrium vapour pressure P*.'
)}

<h3 data-sec="1. Vapour Pressure & Clausius–Clapeyron">1. Vapour Pressure &amp; Clausius–Clapeyron</h3>
${C('Equilibrium vapour pressure $P^*(T)$ is the pressure exerted by a vapour in dynamic equilibrium with its liquid at temperature $T$ in a closed container. It is an <b>intensive property</b> — independent of the amount of liquid or container volume as long as both phases coexist. Stronger intermolecular forces raise the molar enthalpy of vaporization $\\Delta_{\\text{vap}}H_m$ and lower $P^*(T)$.')}

${bento(
  span(6, F('Clausius–Clapeyron (Differential)', '\\frac{d\\ln P}{dT} = \\frac{\\Delta_{\\text{vap}}H_m}{R T^2}', 'Assumes ideal vapour & V_m(v) ≫ V_m(l)')),
  span(6, F('Clausius–Clapeyron (Integrated)', '\\ln\\!\\left(\\frac{P_2}{P_1}\\right) = -\\frac{\\Delta_{\\text{vap}}H_m}{R}\\!\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)', 'Slope of ln P vs 1/T = −ΔH_vap / R')),
  span(6, F('Base-10 Log Form', '\\log_{10}\\!\\left(\\frac{P_2}{P_1}\\right) = \\frac{\\Delta_{\\text{vap}}H_m}{2.303\\,R}\\!\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)', 'Slope = −ΔH_vap / (2.303 R)')),
  span(6, F('Trouton’s Rule (Non-associated)', '\\Delta_{\\text{vap}}S_m = \\frac{\\Delta_{\\text{vap}}H_m}{T_b} \\approx 85\\text{–}88\\text{ J K}^{-1}\\text{mol}^{-1}', 'Fails for H-bonded liquids (e.g. H2O ≈ 109)')),
)}

${T(
  ['System / Exception', 'ΔS_vap (J K⁻¹ mol⁻¹)', 'Physical Reason'],
  [
    ['Non-polar liquids (C6H6, CCl4)', '≈ 85–88', 'Follows Trouton’s rule (similar order-to-disorder transition)'],
    ['H-bonded liquids (H2O, NH3, EtOH)', '> 90 (H2O ≈ 109)', 'Extra ordering in liquid phase via H-bonds → larger entropy jump'],
    ['Carboxylic acids (CH3COOH, HCOOH)', '< 85 (≈ 62)', 'Dimerization persists in vapour phase → smaller entropy gain'],
    ['Very low T_b liquids (H2, He)', '< 85', 'Quantum effects / reduced molar volume ratio'],
  ]
)}

${key('Normal boiling point $T_b$ is where $P^*(T_b) = 1\\text{ atm}$ ($760\\text{ torr}$). Standard boiling point is defined at $1\\text{ bar} = 10^5\\text{ Pa}$ (slightly lower than normal $T_b$ for water: $99.6^\\circ\\text{C}$ vs $100.0^\\circ\\text{C}$).')}
${trap('Always convert $T$ to <b>Kelvin</b> and match units of $\\Delta_{\\text{vap}}H_m$ (typically $\\text{kJ mol}^{-1}$) with $R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$ ($10^3$ factor trap).')}

<h3 data-sec="2. Surface Tension, Contact Angle & Capillary Rise">2. Surface Tension, Contact Angle &amp; Capillary Rise</h3>
${DEF('Surface Tension (γ)', 'Work required to increase the surface area of a liquid by unit amount at constant $T$ and $P$: $\\gamma = (\\partial G / \\partial A)_{T,P}$. Equivalent to force per unit length acting tangentially along a line in the surface. Units: $\\text{N m}^{-1} = \\text{J m}^{-2}$ (SI), $\\text{dyne cm}^{-1} = \\text{erg cm}^{-2}$ (CGS). Conversion: $1\\text{ N m}^{-1} = 10^3\\text{ dyne cm}^{-1}$.')}

${C('Inside the bulk, a molecule experiences symmetric attractive forces from all sides (net force = 0). A molecule at the surface lacks neighbours above it, so it feels a net inward pull. This inward pull minimizes surface area (hence free droplets are spherical) and creates excess Gibbs energy at the interface.')}

<div class="fig" style="margin:10px 0;">
  <svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <!-- Left panel: Water (concave) -->
    <rect x="20" y="15" width="300" height="155" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="170" y="34" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">Water in Glass Capillary (Capillary W)</text>
    <!-- Glass walls -->
    <rect x="115" y="45" width="10" height="105" fill="#94a3b8"/>
    <rect x="215" y="45" width="10" height="105" fill="#94a3b8"/>
    <!-- Water column with concave meniscus -->
    <path d="M 125 78 Q 170 105 215 78 L 215 150 L 125 150 Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
    <!-- Outer water level -->
    <line x1="55" y1="125" x2="115" y2="125" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="225" y1="125" x2="285" y2="125" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>
    <!-- Height h arrow -->
    <line x1="88" y1="91" x2="88" y2="124" stroke="#dc2626" stroke-width="1.5"/>
    <text x="72" y="112" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">h &gt; 0</text>
    <!-- Contact angle tangent -->
    <line x1="125" y1="78" x2="146" y2="95" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3 2"/>
    <text x="148" y="69" fill="#1e40af" font-size="10.5" font-weight="700">θ_W &lt; 90°</text>
    <text x="170" y="164" text-anchor="middle" fill="#334155" font-size="10">Adhesion &gt; Cohesion • Concave • Rise</text>

    <!-- Right panel: Mercury (convex) -->
    <rect x="360" y="15" width="300" height="155" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="510" y="34" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">Mercury in Glass Capillary (Capillary M)</text>
    <!-- Glass walls -->
    <rect x="455" y="45" width="10" height="105" fill="#94a3b8"/>
    <rect x="555" y="45" width="10" height="105" fill="#94a3b8"/>
    <!-- Outer mercury level -->
    <line x1="395" y1="88" x2="455" y2="88" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="565" y1="88" x2="625" y2="88" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3"/>
    <!-- Mercury column with convex meniscus -->
    <path d="M 465 118 Q 510 92 555 118 L 555 150 L 465 150 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
    <!-- Depression h arrow -->
    <line x1="428" y1="89" x2="428" y2="106" stroke="#dc2626" stroke-width="1.5"/>
    <text x="412" y="102" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">h &lt; 0</text>
    <!-- Contact angle label -->
    <text x="492" y="83" fill="#334155" font-size="10.5" font-weight="700">θ_M &gt; 90°</text>
    <text x="510" y="164" text-anchor="middle" fill="#334155" font-size="10">Cohesion &gt; Adhesion • Convex • Depression</text>
  </svg>
  <div class="cap">Capillary behaviour &amp; contact angle (JAM CY 2022 Q26): Water wets glass (θ_W &lt; 90°, capillary rise); mercury does not wet glass (θ_M &gt; 90°, capillary depression).</div>
</div>

${bento(
  span(6, F('Capillary Rise (Jurin’s Law)', 'h = \\frac{2\\gamma \\cos\\theta}{\\Delta\\rho\\, g\\, r}', 'For complete wetting, θ = 0° ⇒ cos θ = 1')),
  span(6, F('Young–Laplace (Spherical Drop)', '\\Delta P = P_{\\text{in}} - P_{\\text{out}} = \\frac{2\\gamma}{r}', 'Bubble (2 surfaces): ΔP = 4γ/r')),
  span(6, F('Young’s Equation (Contact Angle)', '\\gamma_{SV} - \\gamma_{SL} = \\gamma_{LV}\\cos\\theta', 'θ < 90° wetting; θ > 90° non-wetting')),
  span(6, F('Kelvin Equation (Curved Interface)', '\\ln\\!\\left(\\frac{P}{P^*}\\right) = \\frac{2\\gamma V_m}{r R T}', 'Positive r for drop (P > P*); negative r for concave meniscus')),
)}

${T(
  ['System', 'Contact Angle θ', 'Meniscus Shape', 'Capillary Effect', 'Pressure Inside Curvature'],
  [
    ['Water–glass (pure)', '≈ 0° (strictly < 90°)', 'Concave upward', 'Rise (h > 0)', 'P_liquid < P_atm just below meniscus'],
    ['Mercury–glass', '≈ 135°–140° (> 90°)', 'Convex upward', 'Depression (h < 0)', 'P_liquid > P_atm just below meniscus'],
    ['Silver–water', '≈ 90°', 'Flat', 'No rise/depression', 'P_liquid = P_atm'],
  ]
)}

${trap('In capillary rise problems (like <b>JAM CY 2023 Q53</b>), watch the units closely! If $\\gamma$ is in $\\text{dyne cm}^{-1}$, $\\Delta\\rho$ in $\\text{g cm}^{-3}$, and $g = 980\\text{ cm s}^{-2}$, then $h$ and $r$ are directly in <b>cm</b>. Do NOT mix SI and CGS units.')}

<h3 data-sec="3. Surface Tension vs Concentration & Gibbs Adsorption">3. Surface Tension vs Concentration &amp; Gibbs Adsorption</h3>
${C('How a solute changes the surface tension $\\gamma$ of water is determined by whether it <b>accumulates at the surface</b> (positive surface excess, $\\Gamma_2 > 0$) or is <b>repelled from the surface into the bulk</b> (negative surface excess, $\\Gamma_2 < 0$). This is quantified by the <b>Gibbs adsorption isotherm</b>:')}

${bento(
  span(6, F('Gibbs Adsorption Isotherm', '\\Gamma_2 = -\\frac{c}{RT}\\left(\\frac{\\partial \\gamma}{\\partial c}\\right)_T', 'Dilute solution form (a ≈ c)')),
  span(6, F('Szyszkowski Equation (JAM 2021)', '\\gamma^* - \\gamma = A\\,\\log_{10}(1 + Bc)', 'Differentiate carefully! log10(x) = ln(x)/2.303')),
)}

<div class="fig" style="margin:10px 0;">
  <svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <!-- Panel I: Electrolyte (NaCl) -->
    <rect x="12" y="15" width="208" height="145" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="116" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Type I: Electrolyte (NaCl)</text>
    <line x1="42" y1="132" x2="196" y2="132" stroke="#475569" stroke-width="1.4"/>
    <line x1="42" y1="132" x2="42" y2="48" stroke="#475569" stroke-width="1.4"/>
    <text x="30" y="56" fill="#475569" font-size="10">γ</text>
    <text x="188" y="146" fill="#475569" font-size="10">c</text>
    <text x="33" y="96" fill="#64748b" font-size="9">γ*</text>
    <line x1="42" y1="92" x2="190" y2="62" stroke="#2563eb" stroke-width="2.4"/>
    <text x="116" y="118" text-anchor="middle" fill="#1e40af" font-size="9.5">dγ/dc &gt; 0 ⇒ Γ &lt; 0</text>
    <text x="116" y="153" text-anchor="middle" fill="#334155" font-size="9.5">Slight linear increase</text>

    <!-- Panel II: Weakly surface-active (n-propanol) -->
    <rect x="236" y="15" width="208" height="145" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="340" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Type II: n-Propanol (Alcohol)</text>
    <line x1="266" y1="132" x2="420" y2="132" stroke="#475569" stroke-width="1.4"/>
    <line x1="266" y1="132" x2="266" y2="48" stroke="#475569" stroke-width="1.4"/>
    <text x="254" y="56" fill="#475569" font-size="10">γ</text>
    <text x="412" y="146" fill="#475569" font-size="10">c</text>
    <text x="257" y="64" fill="#64748b" font-size="9">γ*</text>
    <path d="M 266 60 Q 320 96 414 114" fill="none" stroke="#16a34a" stroke-width="2.4"/>
    <text x="348" y="82" text-anchor="middle" fill="#166534" font-size="9.5">dγ/dc &lt; 0 ⇒ Γ &gt; 0</text>
    <text x="340" y="153" text-anchor="middle" fill="#334155" font-size="9.5">Gradual monotonic decrease</text>

    <!-- Panel III: Surfactant (CMC) -->
    <rect x="460" y="15" width="208" height="145" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="564" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Type III: Surfactant (Soap/SDS)</text>
    <line x1="490" y1="132" x2="644" y2="132" stroke="#475569" stroke-width="1.4"/>
    <line x1="490" y1="132" x2="490" y2="48" stroke="#475569" stroke-width="1.4"/>
    <text x="478" y="56" fill="#475569" font-size="10">γ</text>
    <text x="636" y="146" fill="#475569" font-size="10">c</text>
    <text x="481" y="64" fill="#64748b" font-size="9">γ*</text>
    <path d="M 490 58 C 512 104 532 114 550 116 L 638 116" fill="none" stroke="#dc2626" stroke-width="2.4"/>
    <line x1="550" y1="54" x2="550" y2="132" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 3"/>
    <text x="566" y="68" fill="#dc2626" font-size="9.5" font-weight="700">CMC</text>
    <text x="564" y="153" text-anchor="middle" fill="#334155" font-size="9.5">Sharp drop, then plateau</text>
  </svg>
  <div class="cap">Three classic γ vs c curves in water (JAM CY 2025 Q10): NaCl increases γ slightly (negative adsorption); n-propanol lowers γ smoothly; surfactants drop γ sharply until the Critical Micelle Concentration (CMC), then plateau.</div>
</div>

${key('At the <b>CMC</b>, the surface becomes saturated with a surfactant monolayer. Adding more surfactant forms <b>micelles</b> in the bulk rather than going to the surface, so $\\gamma$ becomes nearly constant above CMC.')}

<h3 data-sec="4. Viscosity, Poiseuille & Stokes Laws">4. Viscosity, Poiseuille &amp; Stokes Laws</h3>
${DEF('Coefficient of Viscosity (η)', 'Internal friction resisting relative motion between adjacent liquid layers: $F = -\\eta A \\frac{dv}{dx}$. SI unit: $\\text{Pa}\\cdot\\text{s} = \\text{kg m}^{-1}\\text{s}^{-1}$. CGS unit: $\\text{poise (P)} = \\text{g cm}^{-1}\\text{s}^{-1}$. Conversion: $1\\text{ Pa}\\cdot\\text{s} = 10\\text{ P} = 10^3\\text{ cP}$. Fluidity: $\\phi = 1/\\eta$.')}

${bento(
  span(6, F('Poiseuille’s Equation (Laminar Flow)', 'V = \\frac{\\pi P r^4 t}{8\\eta l}', 'Flow rate Q = V/t ∝ r⁴ (strong radius dependence)')),
  span(6, F('Stokes’ Law (Sphere in Fluid)', 'F_d = 6\\pi \\eta r v_t,\\quad v_t = \\frac{2 r^2 (\\rho_s - \\rho_l) g}{9\\eta}', 'Used to measure η via falling-ball viscometer')),
  span(6, F('Ostwald Viscometer Ratio', '\\frac{\\eta_1}{\\eta_2} = \\frac{\\rho_1 t_1}{\\rho_2 t_2}', 'Same viscometer, volume, and temperature')),
  span(6, F('Arrhenius–Andrade Equation', '\\eta = A\\, e^{E_a / (RT)}', 'ln η = ln A + E_a/(RT) — decreases exponentially with T')),
)}

<div class="fig" style="margin:10px 0;">
  <svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <!-- Left: η vs T -->
    <rect x="18" y="12" width="310" height="140" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="173" y="30" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Viscosity of Water vs Temperature (1 atm)</text>
    <line x1="60" y1="126" x2="298" y2="126" stroke="#475569" stroke-width="1.4"/>
    <line x1="60" y1="126" x2="60" y2="42" stroke="#475569" stroke-width="1.4"/>
    <text x="44" y="48" fill="#475569" font-size="10.5">η</text>
    <text x="292" y="141" fill="#475569" font-size="10.5">T</text>
    <path d="M 72 48 C 95 92 145 112 285 120" fill="none" stroke="#ea580c" stroke-width="2.5"/>
    <text x="195" y="72" fill="#9a3412" font-size="10">Exponential decay</text>
    <text x="195" y="86" fill="#9a3412" font-size="10">(concave upward)</text>

    <!-- Right: ln η vs 1/T -->
    <rect x="352" y="12" width="310" height="140" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="507" y="30" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Arrhenius–Andrade Linear Plot</text>
    <line x1="394" y1="126" x2="632" y2="126" stroke="#475569" stroke-width="1.4"/>
    <line x1="394" y1="126" x2="394" y2="42" stroke="#475569" stroke-width="1.4"/>
    <text x="372" y="48" fill="#475569" font-size="10">ln η</text>
    <text x="615" y="141" fill="#475569" font-size="10">1/T</text>
    <line x1="412" y1="114" x2="612" y2="52" stroke="#2563eb" stroke-width="2.5"/>
    <text x="512" y="71" fill="#1e40af" font-size="10">Slope = +E_a / R</text>
    <text x="512" y="106" fill="#334155" font-size="9.5">Intercept = ln A</text>
  </svg>
  <div class="cap">Temperature dependence of liquid viscosity (JAM CY 2023 Q05): As T increases, molecules gain kinetic energy to overcome intermolecular barriers, so η decreases exponentially (concave-up curve). In contrast, gas viscosity increases with T (∝ √T).</div>
</div>

${VS(
  'Liquids vs Gases — Viscosity',
  'Liquids (η)',
  ['Origin: intermolecular attractive forces', 'T ↑ ⇒ η ↓ exponentially (e^{E_a/RT})', 'P ↑ ⇒ η ↑ slightly (weak effect)'],
  'Gases (η)',
  ['Origin: momentum transfer via collisions', 'T ↑ ⇒ η ↑ (η ∝ √T)', 'P ↑ ⇒ η nearly independent (moderate P)']
)}

<h3 data-sec="5. Raoult’s Law, Deviations & Azeotropes">5. Raoult’s Law, Deviations &amp; Azeotropes</h3>
${bento(
  span(6, F('Raoult’s Law (Ideal Solution)', 'P_A = x_A P_A^*,\\quad P_{\\text{total}} = x_A P_A^* + x_B P_B^*', 'Δ_mix H = 0, Δ_mix V = 0')),
  span(6, F('Henry’s Law (Volatile Solute)', 'P_B = K_H x_B', 'Solute follows Henry’s law; solvent follows Raoult’s law in dilute solutions')),
)}

${T(
  ['Property', 'Ideal Solution', 'Positive Deviation', 'Negative Deviation'],
  [
    ['Intermolecular forces', 'A–B = A–A, B–B', 'A–B < A–A, B–B', 'A–B > A–A, B–B'],
    ['Δ_mix H & Δ_mix V', '0, 0', '> 0 (endothermic), > 0', '< 0 (exothermic), < 0'],
    ['Vapour pressure P', 'P = P_ideal', 'P > P_ideal', 'P < P_ideal'],
    ['Azeotrope type', 'None', 'Minimum-boiling azeotrope', 'Maximum-boiling azeotrope'],
    ['Classic examples', 'Benzene + toluene; n-hexane + n-heptane', 'Ethanol + water; acetone + CS2', 'HCl + water; HNO3 + water; CHCl3 + acetone'],
  ]
)}

<div class="fig" style="margin:10px 0;">
  <svg viewBox="0 0 680 160" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <!-- Left: Positive deviation -->
    <rect x="18" y="12" width="310" height="136" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="173" y="30" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Positive Deviation (P &gt; P_ideal)</text>
    <line x1="56" y1="122" x2="296" y2="122" stroke="#475569" stroke-width="1.3"/>
    <line x1="56" y1="122" x2="56" y2="42" stroke="#475569" stroke-width="1.3"/>
    <line x1="296" y1="122" x2="296" y2="42" stroke="#475569" stroke-width="1.3"/>
    <!-- Ideal dashed line -->
    <line x1="56" y1="88" x2="296" y2="62" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <!-- Positive curve -->
    <path d="M 56 88 Q 165 34 296 62" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <circle cx="195" cy="49" r="3.5" fill="#dc2626"/>
    <text x="195" y="42" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">Min-boiling az.</text>
    <text x="56" y="137" text-anchor="middle" fill="#475569" font-size="9.5">x_A = 0</text>
    <text x="296" y="137" text-anchor="middle" fill="#475569" font-size="9.5">x_A = 1</text>

    <!-- Right: Negative deviation -->
    <rect x="352" y="12" width="310" height="136" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="507" y="30" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Negative Deviation (P &lt; P_ideal)</text>
    <line x1="390" y1="122" x2="630" y2="122" stroke="#475569" stroke-width="1.3"/>
    <line x1="390" y1="122" x2="390" y2="42" stroke="#475569" stroke-width="1.3"/>
    <line x1="630" y1="122" x2="630" y2="42" stroke="#475569" stroke-width="1.3"/>
    <!-- Ideal dashed line -->
    <line x1="390" y1="88" x2="630" y2="62" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <!-- Negative curve -->
    <path d="M 390 88 Q 515 128 630 62" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <circle cx="508" cy="100" r="3.5" fill="#2563eb"/>
    <text x="508" y="114" text-anchor="middle" fill="#1e40af" font-size="9" font-weight="700">Max-boiling az.</text>
    <text x="390" y="137" text-anchor="middle" fill="#475569" font-size="9.5">x_A = 0</text>
    <text x="630" y="137" text-anchor="middle" fill="#475569" font-size="9.5">x_A = 1</text>
  </svg>
  <div class="cap">Non-ideal vapour pressure diagrams showing minimum-boiling (positive deviation, e.g. 95.6% ethanol–water) and maximum-boiling (negative deviation, e.g. 20.2% HCl–water) azeotropes. At the azeotropic point, x_i = y_i and components cannot be separated by simple fractional distillation.</div>
</div>

<h3 data-sec="6. Colligative Properties & van’t Hoff Factor">6. Colligative Properties &amp; van’t Hoff Factor</h3>
${C('Colligative properties depend solely on the <b>number of solute particles</b> per unit solvent (not their chemical identity). For electrolytes or associating solutes, multiply by the <b>van’t Hoff factor</b> $i$.')}

${bento(
  span(6, F('Relative Lowering of VP', '\\frac{P_1^* - P_1}{P_1^*} = i\\, x_2', 'Exact for ideal dilute solutions')),
  span(6, F('Boiling Point Elevation', '\\Delta T_b = i\\, K_b m,\\quad K_b = \\frac{R T_b^2 M_1}{1000\\,\\Delta_{\\text{vap}}H_m}', 'Kb (water) = 0.52 K kg mol⁻¹')),
  span(6, F('Freezing Point Depression', '\\Delta T_f = i\\, K_f m,\\quad K_f = \\frac{R T_f^2 M_1}{1000\\,\\Delta_{\\text{fus}}H_m}', 'Kf (water) = 1.86 K kg mol⁻¹')),
  span(6, F('Osmotic Pressure (van’t Hoff)', '\\Pi = i\\, c R T', 'Best method for molar mass of polymers/proteins')),
)}

${bento(
  span(6, F('Dissociation (1 → n particles)', 'i = 1 + (n - 1)\\alpha', 'α = degree of dissociation (i > 1)')),
  span(6, F('Association (n → 1 particle)', 'i = 1 - \\alpha\\!\\left(1 - \\frac{1}{n}\\right)', 'α = degree of association (i < 1)')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Capillary Rise — Internal Radius [JAM CY 2023 Q53 | NAT]',
  'When a glass capillary tube is dipped in water, a 1.0 cm rise is observed at 18 °C. Find the internal radius of the capillary (in cm). [Given: $\\gamma = 73.2\\text{ dyne cm}^{-1}$, $\\Delta\\rho = 0.996\\text{ g cm}^{-3}$, $g = 980\\text{ cm s}^{-2}$, complete wetting $\\theta = 0^\\circ$.]',
  'In CGS units, $h = \\dfrac{2\\gamma\\cos\\theta}{\\Delta\\rho\\, g\\, r} \\implies r = \\dfrac{2\\gamma}{\\Delta\\rho\\, g\\, h}$.<br>Substituting values: $r = \\dfrac{2 \\times 73.2}{0.996 \\times 980 \\times 1.0} = \\dfrac{146.4}{976.08} \\approx \\mathbf{0.150\\text{ cm}}$.'
)}

${ex(
  '2. Gibbs Adsorption Isotherm [JAM CY 2021 Q54 | NAT]',
  'The surface tension of an aqueous solution containing $c = 0.02\\text{ mol L}^{-1}$ of an organic acid is $\\gamma^* - \\gamma = A\\log_{10}(1 + Bc)$, where $A = 0.03\\text{ N m}^{-1}$ and $B = 50\\text{ L mol}^{-1}$. Calculate the surface excess $\\Gamma_2$ (in $\\mu\\text{mol m}^{-2}$) at $T = 300\\text{ K}$. [$R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$]',
  'Convert $\\log_{10}$ to natural log: $\\gamma = \\gamma^* - \\dfrac{A}{2.303}\\ln(1 + Bc)$.<br>Differentiate: $\\dfrac{d\\gamma}{dc} = -\\dfrac{AB}{2.303(1 + Bc)}$.<br>By Gibbs isotherm: $\\Gamma_2 = -\\dfrac{c}{RT}\\dfrac{d\\gamma}{dc} = \\dfrac{A}{2.303\\,RT}\\cdot\\dfrac{Bc}{1 + Bc}$.<br>Here $Bc = 50 \\times 0.02 = 1$, so $\\dfrac{Bc}{1+Bc} = 0.5$.<br>$\\Gamma_2 = \\dfrac{0.03}{2.303 \\times 8.314 \\times 300} \\times 0.5 = 2.61 \\times 10^{-6}\\text{ mol m}^{-2} = \\mathbf{2.61\\,\\mu\\text{mol m}^{-2}}$.'
)}

${ex(
  '3. Contact Angles in Water & Mercury [JAM CY 2022 Q26 | MCQ]',
  'Capillary W contains water and capillary M contains mercury. The contact angles with the glass wall are $\\theta_W$ and $\\theta_M$. What condition do they satisfy?',
  'Water wets glass (adhesive > cohesive) forming a <b>concave</b> meniscus, so $\\theta_W < 90^\\circ$. Mercury does not wet glass (cohesive > adhesive) forming a <b>convex</b> meniscus, so $\\theta_M > 90^\\circ$.<br>Answer: <b>$\\theta_W < 90^\\circ$ and $\\theta_M > 90^\\circ$</b>.'
)}

${ex(
  '4. Surface Tension vs Concentration [JAM CY 2025 Q10 | MCQ]',
  'Match the three $\\gamma$ vs $c$ curves for aqueous solutions of: (a) NaCl, (b) n-propanol, (c) surfactant.',
  '<b>NaCl (Type I):</b> Ions are strongly hydrated and prefer the bulk → negative adsorption ($\\Gamma < 0$) → slight linear <b>increase</b> in $\\gamma$.<br><b>n-Propanol (Type II):</b> Amphiphilic molecule accumulates at the interface → smooth monotonic <b>decrease</b> in $\\gamma$.<br><b>Surfactant (Type III):</b> Sharp <b>decrease</b> in $\\gamma$ up to the CMC, then flat plateau above CMC due to micelle formation.'
)}

${ex(
  '5. Viscosity vs Temperature [JAM CY 2023 Q05 | MCQ]',
  'Which diagram best describes the variation of viscosity ($\\eta$) of water with temperature at 1 atm?',
  'By the Arrhenius–Andrade law, $\\eta = A e^{E_a/RT}$. As $T$ increases, intermolecular H-bonds break more readily and $\\eta$ drops <b>exponentially</b> (a smooth, strictly decreasing, <b>concave-upward</b> curve approaching zero asymptotically).'
)}

${ex(
  '6. Clausius–Clapeyron Numerical [Standard JAM Archetype]',
  'A liquid has vapour pressure $P_1 = 200\\text{ torr}$ at $300\\text{ K}$ and $\\Delta_{\\text{vap}}H_m = 40.0\\text{ kJ mol}^{-1}$. Find its vapour pressure at $320\\text{ K}$.',
  '$\\ln\\!\\left(\\dfrac{P_2}{200}\\right) = -\\dfrac{40000}{8.314}\\left(\\dfrac{1}{320} - \\dfrac{1}{300}\\right) = -4811.2 \\times (-2.0833 \\times 10^{-4}) = +1.0023$.<br>$P_2 = 200 \\times e^{1.0023} \\approx 200 \\times 2.725 = \\mathbf{545\\text{ torr}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the JAM CY hall', [
  'Check unit consistency: CGS ($\\gamma$ in dyne/cm, $\\rho$ in g/cm³, $g = 980$ cm/s²) vs SI ($\\text{N m}^{-1}$, $\\text{kg m}^{-3}$, $g = 9.81$ m/s²).',
  'Remember $1\\text{ N m}^{-1} = 10^3\\text{ dyne cm}^{-1}$ and $1\\text{ Pa}\\cdot\\text{s} = 10\\text{ poise}$.',
  'In Szyszkowski equation, always divide by $2.303$ when converting $\\log_{10}$ to $\\ln$ before differentiating for Gibbs adsorption isotherm.',
  'Water–glass: concave meniscus, $\\theta_W < 90^\\circ$, rise. Mercury–glass: convex meniscus, $\\theta_M > 90^\\circ$, depression.',
  'Three $\\gamma(c)$ curves: NaCl rises slightly; alcohols fall smoothly; surfactants drop sharply then plateau at CMC.',
  'Liquid $\\eta(T)$ falls exponentially (concave up); gas $\\eta(T)$ rises as $\\sqrt{T}$.',
  'Poiseuille flow rate $Q \\propto r^4$: halving radius cuts flow rate by a factor of $16$.',
  'Positive deviation $\\implies$ min-boiling azeotrope; negative deviation $\\implies$ max-boiling azeotrope.',
])}
{{CTA}}`
