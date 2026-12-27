import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Fluid properties, hydrostatics, Bernoulli & flow meters, pipe losses, hydraulic turbines, centrifugal/reciprocating pumps, specific speed and cavitation — distilled for SSC JE Mechanical.',
  refs: ['R.K. Bansal — Fluid Mechanics & Hydraulic Machines', 'SSC JE ME PYQs 2017–2024 (1007 tagged)'],
  scope: 'Fluid properties · Manometry · Buoyancy · Bernoulli, Venturi & Orifice · Laminar/Turbulent flow · Pelton, Francis & Kaplan turbines · Centrifugal & Reciprocating pumps · Specific speed & Cavitation',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '1007 tagged (959 fluid properties, 24 turbines, 13 pumps, 11 flow measurement)'],
  ['Focus', 'Direct formula picks, turbine/pump classification, C_d ranking, centre of pressure, unit/dimension checks'],
  ['Traps', 'Gauge vs absolute vs vacuum pressure, kinematic vs dynamic viscosity units, turbine vs pump specific speed formulas'],
])}

${MAP('Concept Map — Fluid Mechanics to Fluid Machinery', `<svg id="fm-cmap" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11">
  <defs>
    <marker id="fm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="115" height="44" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="65" y="39" text-anchor="middle" font-weight="700" fill="#1e3a8a">Fluid Properties</text>
  <text x="65" y="54" text-anchor="middle" font-size="9.5" fill="#334155">Density, Viscosity, Cap.</text>

  <line x1="123" y1="42" x2="147" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#fm-arr)"/>

  <rect x="149" y="20" width="115" height="44" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="206" y="39" text-anchor="middle" font-weight="700" fill="#14532d">Hydrostatics</text>
  <text x="206" y="54" text-anchor="middle" font-size="9.5" fill="#334155">Manometry, Buoyancy</text>

  <line x1="264" y1="42" x2="288" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#fm-arr)"/>

  <rect x="290" y="20" width="120" height="44" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="350" y="39" text-anchor="middle" font-weight="700" fill="#713f12">Flow &amp; Energy</text>
  <text x="350" y="54" text-anchor="middle" font-size="9.5" fill="#334155">Bernoulli, Venturi, Pipe</text>

  <line x1="410" y1="42" x2="434" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#fm-arr)"/>

  <rect x="436" y="20" width="110" height="44" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="491" y="39" text-anchor="middle" font-weight="700" fill="#831843">Turbines</text>
  <text x="491" y="54" text-anchor="middle" font-size="9.5" fill="#334155">Pelton, Francis, Kaplan</text>

  <line x1="546" y1="42" x2="566" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#fm-arr)"/>

  <rect x="568" y="20" width="104" height="44" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="620" y="39" text-anchor="middle" font-weight="700" fill="#4c1d95">Pumps</text>
  <text x="620" y="54" text-anchor="middle" font-size="9.5" fill="#334155">Centrifugal, Recip.</text>

  <rect x="149" y="84" width="397" height="38" rx="6" fill="#f8fafc" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.2"/>
  <text x="347" y="101" text-anchor="middle" font-weight="700" fill="#0f172a">Common Bridge: Dimensionless Numbers &amp; Cavitation</text>
  <text x="347" y="114" text-anchor="middle" font-size="9.5" fill="#475569">Reynolds (Re) · Specific Speed (Ns) · Thoma Sigma · NPSH</text>

  <line x1="350" y1="64" x2="350" y2="82" stroke="#64748b" stroke-width="1.2" marker-end="url(#fm-arr)"/>
  <line x1="491" y1="64" x2="491" y2="82" stroke="#64748b" stroke-width="1.2" marker-end="url(#fm-arr)"/>
  <line x1="620" y1="64" x2="548" y2="103" stroke="#64748b" stroke-width="1.2" marker-end="url(#fm-arr)"/>
</svg>`, 'High-yield flow of SSC JE Fluid Machinery topics from basic properties to hydraulic machines.')}

<h3 data-sec="1. Fluid Properties">1. Fluid Properties</h3>
${C('SSC JE asks direct unit, dimension, and definition questions on viscosity, surface tension, capillarity, and compressibility. Know the exact SI vs CGS conversions cold.')}
${bento(
  span(4, F('Newton’s law of viscosity', '$\\tau = \\mu \\frac{du}{dy}$', 'Pa or N·s/m²; 1 Poise = 0.1 Pa·s')),
  span(4, F('Kinematic viscosity', '$\\nu = \\frac{\\mu}{\\rho}$', 'm²/s; 1 Stokes = 10⁻⁴ m²/s')),
  span(4, F('Bulk modulus', '$K = -V \\frac{dP}{dV} = \\frac{1}{\\beta}$', 'β = compressibility (Pa⁻¹)'))
)}
${bento(
  span(6, F('Capillary rise / depression', '$h = \\frac{4\\sigma \\cos\\theta}{\\rho g d}$', 'θ = 0° (water-glass), θ ≈ 130° (Hg-glass)')),
  span(6, F('Excess pressure (droplet / bubble / jet)', '$\\Delta P = \\frac{4\\sigma}{d} \\;\\vert\\; \\frac{8\\sigma}{d} \\;\\vert\\; \\frac{2\\sigma}{d}$', 'Droplet | Soap bubble | Liquid jet'))
)}
${T(
  ['Fluid Type', 'Constitutive Behavior', 'Example'],
  [
    ['Ideal fluid', 'Incompressible, non-viscous ($\\mu = 0$)', 'Theoretical baseline'],
    ['Newtonian', 'Linear $\\tau$ vs $du/dy$, passes through origin', 'Water, air, kerosene'],
    ['Pseudoplastic (shear thinning)', '$n < 1$, apparent $\\mu$ decreases with shear', 'Blood, milk, paints'],
    ['Dilatant (shear thickening)', '$n > 1$, apparent $\\mu$ increases with shear', 'Quicksand, starch paste'],
    ['Bingham plastic', 'Yield stress $\\tau_0$ required before flow', 'Toothpaste, sewage sludge'],
  ]
)}
${key('For liquids, dynamic viscosity <b>decreases</b> with temperature (cohesion drops). For gases, it <b>increases</b> with temperature (molecular momentum exchange rises).')}

<h3 data-sec="2. Manometry & Pressure">2. Manometry &amp; Pressure</h3>
${C('Hydrostatic pressure increases linearly with depth in a static incompressible fluid. Always convert to a single reference datum when solving U-tube manometers.')}
${bento(
  span(4, F('Hydrostatic pressure', '$P = \\rho g h$', 'h = pressure head (m)')),
  span(4, F('Absolute pressure', '$P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}$', 'Standard atm ≈ 101.325 kPa')),
  span(4, F('Vacuum pressure', '$P_{\\text{vac}} = P_{\\text{atm}} - P_{\\text{abs}}$', 'Negative gauge pressure'))
)}
${T(
  ['Device', 'What It Measures', 'Typical Range / Fluid'],
  [
    ['Piezometer', 'Low positive gauge pressure only', 'Open vertical tube; not for gases/vacuum'],
    ['U-tube manometer', 'Positive, negative, or moderate pressure', 'Heavy liquid (mercury, S = 13.6)'],
    ['Differential manometer', 'Pressure difference $P_A - P_B$ between two points', 'Inverted U-tube for small ΔP'],
    ['Bourdon tube gauge', 'High positive or vacuum gauge pressure', 'Mechanical elastic tube; calibrated to 0 atm'],
  ]
)}
${trap('<b>Negative gauge pressure</b> is explicitly called <b>vacuum pressure</b> in SSC JE. Never add vacuum pressure to atmospheric pressure — always subtract it.')}

<h3 data-sec="3. Hydrostatic Forces & Buoyancy">3. Hydrostatic Forces &amp; Buoyancy</h3>
${C('For any submerged plane surface, the centre of pressure (h*) always lies <b>below</b> the centroid (h̄) because pressure increases with depth. Only for a horizontal surface does h* = h̄.')}
${bento(
  span(4, F('Total hydrostatic force', '$F = \\rho g A \\bar{h}$', 'A = area, h̄ = centroid depth')),
  span(4, F('Centre of pressure (inclined θ)', '$h^* = \\bar{h} + \\frac{I_G \\sin^2\\theta}{A \\bar{h}}$', 'Vertical: sin²θ = 1')),
  span(4, F('Metacentric height', '$GM = \\frac{I}{V_d} - BG$', 'Stable if GM > 0 (M above G)'))
)}
${T(
  ['Vertical Plane Shape (top edge at surface)', 'Centroid $\\bar{h}$', 'Centre of Pressure $h^*$'],
  [
    ['Rectangle (depth $d$)', '$d/2$', '$2d/3$'],
    ['Triangle (apex at top, height $h$)', '$2h/3$', '$3h/4$'],
    ['Triangle (base at top, height $h$)', '$h/3$', '$h/2$'],
    ['Circle (diameter $d$)', '$d/2$', '$5d/8$'],
  ]
)}
${key('Archimedes’ principle: Buoyant force = weight of displaced fluid, acting through the <b>centre of buoyancy (B)</b>. For floating equilibrium: stable if M is above G ($GM > 0$), neutral if M = G, unstable if M is below G.')}

<h3 data-sec="4. Bernoulli, Venturi & Orifice">4. Bernoulli, Venturi &amp; Orifice</h3>
${C('Bernoulli’s equation states conservation of total energy per unit weight along a streamline for steady, incompressible, inviscid (ideal) flow. Flow meters convert pressure drop into discharge.')}
${bento(
  span(6, F('Bernoulli’s equation', '$\\frac{P}{\\rho g} + \\frac{v^2}{2g} + z = \\text{const}$', 'Pressure head + Kinetic head + Datum head')),
  span(6, F('Venturimeter discharge', '$Q = C_d \\frac{A_1 A_2 \\sqrt{2gh}}{\\sqrt{A_1^2 - A_2^2}}$', 'h = differential piezometric head'))
)}
${MAP('Diagram — Venturimeter Profile & Pressure Recovery', `<svg id="fm-venturi" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10.5">
  <defs>
    <marker id="fm-varr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <!-- Venturi walls -->
  <path d="M 40 55 L 160 55 L 270 82 L 340 82 L 540 55 L 640 55" fill="none" stroke="#1e293b" stroke-width="2.5"/>
  <path d="M 40 125 L 160 125 L 270 98 L 340 98 L 540 125 L 640 125" fill="none" stroke="#1e293b" stroke-width="2.5"/>
  <!-- Piezometer tubes -->
  <rect x="120" y="14" width="12" height="41" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <rect x="299" y="42" width="12" height="40" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <!-- Head difference line -->
  <line x1="132" y1="18" x2="335" y2="18" stroke="#dc2626" stroke-dasharray="4 3" stroke-width="1"/>
  <line x1="311" y1="46" x2="335" y2="46" stroke="#dc2626" stroke-dasharray="4 3" stroke-width="1"/>
  <line x1="330" y1="18" x2="330" y2="46" stroke="#dc2626" stroke-width="1.5"/>
  <text x="338" y="36" fill="#dc2626" font-weight="700">h (head drop)</text>
  <!-- Flow arrows -->
  <line x1="55" y1="90" x2="105" y2="90" stroke="#0284c7" stroke-width="2" marker-end="url(#fm-varr)"/>
  <line x1="255" y1="90" x2="330" y2="90" stroke="#0284c7" stroke-width="2" marker-end="url(#fm-varr)"/>
  <line x1="560" y1="90" x2="620" y2="90" stroke="#0284c7" stroke-width="2" marker-end="url(#fm-varr)"/>
  <!-- Labels -->
  <text x="126" y="142" text-anchor="middle" font-weight="700" fill="#0f172a">Section 1 (Inlet)</text>
  <text x="215" y="142" text-anchor="middle" fill="#475569">Convergent (20 deg)</text>
  <text x="305" y="142" text-anchor="middle" font-weight="700" fill="#0f172a">Throat (2)</text>
  <text x="440" y="142" text-anchor="middle" fill="#475569">Divergent cone (5 to 7 deg)</text>
  <text x="585" y="142" text-anchor="middle" fill="#0f172a">Outlet</text>
  <text x="198" y="93" text-anchor="middle" font-size="9.5" fill="#0369a1">P1 high, V1 low</text>
  <text x="305" y="75" text-anchor="middle" font-size="9" fill="#0369a1">V2 max</text>
</svg>`, 'Convergent angle is kept ~20–22°; divergent angle is small (5–7°) to prevent boundary layer separation and eddy loss.')}
${T(
  ['Flow Meter', 'Typical $C_d$', 'Key SSC JE Distinction'],
  [
    ['Venturimeter', '0.95 – 0.98', 'Highest $C_d$, lowest permanent head loss, expensive'],
    ['Flow Nozzle', '0.90 – 0.95', 'Intermediate cost and loss'],
    ['Orifice meter', '0.60 – 0.65', '<b>Minimum $C_d$</b>, highest head loss, cheapest'],
    ['Mouthpiece (internal/Borda)', '0.50 (free) / 0.71 (full)', 'Discharge coefficients vary with length ratio $L/d$'],
    ['Pitot tube', '$C_v \\approx 0.98$', 'Measures <b>stagnation/local velocity</b>: $v = C_v \\sqrt{2gh}$'],
  ]
)}
${trap('Orifice relation: $C_d = C_c \\times C_v$. For a sharp-edged orifice, $C_c \\approx 0.62$, $C_v \\approx 0.98$, so $C_d \\approx 0.61$ (minimum among standard meters).')}

<h3 data-sec="5. Laminar & Turbulent Flow">5. Laminar &amp; Turbulent Flow</h3>
${C('Reynolds number ($Re$) determines whether pipe flow is laminar or turbulent. Know the exact threshold values and Darcy-Weisbach friction factor formulas.')}
${bento(
  span(4, F('Reynolds number (pipe)', '$Re = \\frac{\\rho V D}{\\mu} = \\frac{V D}{\\nu}$', 'Re < 2000 laminar; > 4000 turbulent')),
  span(4, F('Darcy-Weisbach head loss', '$h_f = \\frac{f L V^2}{2 g D} = \\frac{4 f\' L V^2}{2 g D}$', 'f = Darcy factor = 4 × f\' (Fanning)')),
  span(4, F('Laminar friction factor', '$f = \\frac{64}{Re} \\quad \\left(f\' = \\frac{16}{Re}\\right)$', 'Hagen-Poiseuille: $h_f \\propto Q$'))
)}
${MAP('Diagram — Velocity Profile in Circular Pipe (Laminar vs Turbulent)', `<svg id="fm-velprof" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10.5">
  <!-- Laminar box -->
  <rect x="20" y="18" width="290" height="96" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <line x1="60" y1="30" x2="280" y2="30" stroke="#1e293b" stroke-width="2"/>
  <line x1="60" y1="102" x2="280" y2="102" stroke="#1e293b" stroke-width="2"/>
  <line x1="60" y1="66" x2="280" y2="66" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1"/>
  <!-- Parabolic profile -->
  <path d="M 80 30 Q 260 66 80 102" fill="#dbeafe" fill-opacity="0.6" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="80" y1="30" x2="80" y2="102" stroke="#475569" stroke-width="1"/>
  <line x1="80" y1="66" x2="170" y2="66" stroke="#2563eb" stroke-width="1.5"/>
  <text x="165" y="14" text-anchor="middle" font-weight="700" fill="#1e3a8a">Laminar (Re &lt; 2000) — Parabolic</text>
  <text x="195" y="61" fill="#1e3a8a" font-weight="700">U max = 2 V avg</text>
  <text x="165" y="128" text-anchor="middle" fill="#475569">Shear stress is linear (zero at centre)</text>

  <!-- Turbulent box -->
  <rect x="370" y="18" width="290" height="96" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <line x1="410" y1="30" x2="630" y2="30" stroke="#1e293b" stroke-width="2"/>
  <line x1="410" y1="102" x2="630" y2="102" stroke="#1e293b" stroke-width="2"/>
  <line x1="410" y1="66" x2="630" y2="66" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1"/>
  <!-- Flatter turbulent profile -->
  <path d="M 430 30 C 520 34, 520 98, 430 102" fill="#dcfce7" fill-opacity="0.6" stroke="#16a34a" stroke-width="2.2"/>
  <line x1="430" y1="30" x2="430" y2="102" stroke="#475569" stroke-width="1"/>
  <line x1="430" y1="66" x2="498" y2="66" stroke="#16a34a" stroke-width="1.5"/>
  <text x="515" y="14" text-anchor="middle" font-weight="700" fill="#14532d">Turbulent (Re &gt; 4000) — Logarithmic</text>
  <text x="515" y="61" fill="#14532d" font-weight="700">Flatter core (n = 1/7)</text>
  <text x="515" y="128" text-anchor="middle" fill="#475569">High wall gradient, greater friction loss</text>
</svg>`, 'For laminar pipe flow, U_max / V_avg = 2.0 (between parallel plates it is 1.5).')}

<h3 data-sec="6. Hydraulic Turbines">6. Hydraulic Turbines</h3>
${C('SSC JE repeatedly tests turbine pairing: impulse vs reaction, flow direction relative to shaft axis, head range, and specific speed. Note: steam turbine speed is held constant via <b>governing</b> (throttle governing in small steam turbines).')}
${MAP('Diagram — Hydraulic Turbine Classification & Flow Direction', `<svg id="fm-turb" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10.5">
  <!-- Pelton -->
  <rect x="14" y="16" width="204" height="118" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="116" y="34" text-anchor="middle" font-weight="700" fill="#1e3a8a">PELTON (Impulse)</text>
  <circle cx="116" cy="76" r="24" fill="#fff" stroke="#2563eb" stroke-width="2"/>
  <circle cx="116" cy="76" r="5" fill="#2563eb"/>
  <line x1="56" y1="52" x2="104" y2="52" stroke="#dc2626" stroke-width="2.5"/>
  <text x="50" y="55" text-anchor="end" fill="#dc2626" font-weight="700">Jet</text>
  <text x="116" y="114" text-anchor="middle" font-size="9.5" fill="#334155">Tangential · High Head (&gt;250 m)</text>
  <text x="116" y="127" text-anchor="middle" font-size="9.5" fill="#1e40af" font-weight="700">Ns: 10–35 (single jet)</text>

  <!-- Francis -->
  <rect x="238" y="16" width="204" height="118" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="340" y="34" text-anchor="middle" font-weight="700" fill="#713f12">FRANCIS (Reaction)</text>
  <circle cx="340" cy="76" r="26" fill="#fff" stroke="#ca8a04" stroke-width="2"/>
  <circle cx="340" cy="76" r="10" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
  <line x1="292" y1="76" x2="313" y2="76" stroke="#dc2626" stroke-width="2"/>
  <line x1="388" y1="76" x2="367" y2="76" stroke="#dc2626" stroke-width="2"/>
  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#334155">Mixed / Radial In · Med (60–250 m)</text>
  <text x="340" y="127" text-anchor="middle" font-size="9.5" fill="#854d0e" font-weight="700">Ns: 60–300</text>

  <!-- Kaplan -->
  <rect x="462" y="16" width="204" height="118" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="564" y="34" text-anchor="middle" font-weight="700" fill="#14532d">KAPLAN (Reaction)</text>
  <rect x="524" y="54" width="80" height="44" rx="4" fill="#fff" stroke="#16a34a" stroke-width="1.8"/>
  <line x1="564" y1="48" x2="564" y2="104" stroke="#16a34a" stroke-width="2.5"/>
  <line x1="542" y1="68" x2="586" y2="84" stroke="#15803d" stroke-width="3"/>
  <line x1="538" y1="46" x2="538" y2="62" stroke="#dc2626" stroke-width="2"/>
  <line x1="590" y1="46" x2="590" y2="62" stroke="#dc2626" stroke-width="2"/>
  <text x="564" y="114" text-anchor="middle" font-size="9.5" fill="#334155">Axial (parallel) · Low (&lt;30 m)</text>
  <text x="564" y="127" text-anchor="middle" font-size="9.5" fill="#166534" font-weight="700">Ns: 300–1000</text>
</svg>`, 'Flow direction rule: Pelton = tangential, Francis = mixed (radial in, axial out), Kaplan/Propeller = purely axial (parallel to shaft axis).')}
${T(
  ['Feature', 'Pelton Wheel', 'Francis Turbine', 'Kaplan Turbine'],
  [
    ['Type', 'Impulse (atmospheric)', 'Reaction (enclosed)', 'Reaction (enclosed)'],
    ['Discharge', 'Low', 'Medium', 'High'],
    ['Draft tube needed?', 'No', 'Yes', 'Yes'],
    ['Adjustable blades?', 'Spear/nozzle control', 'Guide vanes only', 'Both guide &amp; runner vanes'],
  ]
)}

<h3 data-sec="7. Centrifugal & Reciprocating Pumps">7. Centrifugal &amp; Reciprocating Pumps</h3>
${C('Centrifugal pumps convert rotational KE to pressure energy via impeller and volute casing (requires <b>priming</b>). Reciprocating pumps are positive-displacement machines best for low discharge and very high head.')}
${bento(
  span(4, F('Manometric efficiency', '$\\eta_{\\text{mano}} = \\frac{g H_m}{V_{w2} u_2}$', 'H_m = manometric head')),
  span(4, F('Reciprocating Q (single-acting)', '$Q = \\frac{A L N}{60}$', 'Double-acting: 2ALN/60')),
  span(4, F('Slip (%)', '$\\text{Slip} = Q_{\\text{th}} - Q_{\\text{act}}$', 'Negative slip if suction pipe is long'))
)}
${MAP('Diagram — Centrifugal Pump Head-Discharge (H-Q) Characteristic Curve', `<svg id="fm-pump" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10.5">
  <!-- Axes -->
  <line x1="70" y1="120" x2="430" y2="120" stroke="#0f172a" stroke-width="2"/>
  <line x1="70" y1="120" x2="70" y2="18" stroke="#0f172a" stroke-width="2"/>
  <text x="250" y="139" text-anchor="middle" font-weight="700" fill="#0f172a">Discharge Q</text>
  <text x="26" y="69" text-anchor="middle" font-weight="700" fill="#0f172a" transform="rotate(-90 26 69)">Head H</text>
  <!-- Pump H-Q curve -->
  <path d="M 70 36 Q 230 34 395 102" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="398" y="98" fill="#2563eb" font-weight="700">Pump H-Q</text>
  <!-- System curve -->
  <path d="M 70 98 Q 220 96 365 24" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="368" y="28" fill="#dc2626" font-weight="700">System curve</text>
  <!-- Operating point -->
  <circle cx="268" cy="60" r="5" fill="#16a34a" stroke="#fff" stroke-width="1.5"/>
  <line x1="268" y1="60" x2="268" y2="120" stroke="#16a34a" stroke-dasharray="3 2" stroke-width="1"/>
  <text x="268" y="50" text-anchor="middle" font-weight="700" fill="#15803d">BEP / Op. Pt</text>
  <!-- Side summary box -->
  <rect x="475" y="22" width="188" height="96" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="569" y="40" text-anchor="middle" font-weight="700" fill="#4c1d95">Pump Blade Angles</text>
  <text x="488" y="60" font-size="9.5" fill="#334155">Backward (beta2 &lt; 90): Stable,</text>
  <text x="488" y="73" font-size="9.5" fill="#334155">  max efficiency (most common)</text>
  <text x="488" y="91" font-size="9.5" fill="#334155">Radial (beta2 = 90): Flat H-Q</text>
  <text x="488" y="107" font-size="9.5" fill="#334155">Forward (beta2 &gt; 90): Unstable</text>
</svg>`, 'Operating point is where the pump H–Q curve intersects the system head curve.')}
${VS('Centrifugal vs Reciprocating Pump',
  ['Steady, uniform discharge', 'High discharge, low–medium head', 'Requires priming; no air vessels', 'Best for water supply, irrigation'],
  ['Pulsating discharge (use air vessel)', 'Low discharge, very high head', 'Self-priming; positive displacement', 'Best for boiler feed, high-pressure oil']
)}

<h3 data-sec="8. Specific Speed & Cavitation">8. Specific Speed &amp; Cavitation</h3>
${C('Specific speed ($N_s$) is the speed of a geometrically similar unit machine. Cavitation occurs when local static pressure drops to or below the liquid’s <b>vapour pressure</b> ($P_v$).')}
${bento(
  span(6, F('Turbine specific speed', '$N_s = \\frac{N \\sqrt{P}}{H^{5/4}}$', 'P in kW, H in m, N in rpm')),
  span(6, F('Pump specific speed', '$N_s = \\frac{N \\sqrt{Q}}{H^{3/4}}$', 'Q in m³/s, H in m, N in rpm'))
)}
${bento(
  span(6, F('NPSH (Net Positive Suction Head)', '$\\text{NPSH} = \\frac{P_s}{\\rho g} + \\frac{v_s^2}{2g} - \\frac{P_v}{\\rho g}$', 'Avoid cavitation: NPSH_avail > NPSH_req')),
  span(6, F('Thoma cavitation number', '$\\sigma = \\frac{H_{\\text{atm}} - H_v - H_s}{H}$', 'Safe if σ > σ_critical'))
)}
${trap('<b>Turbine vs Pump $N_s$</b>: Turbines use <b>Power $P$</b> and exponent <b>$H^{5/4}$</b>. Pumps use <b>Discharge $Q$</b> and exponent <b>$H^{3/4}$</b>. Mixing these is a classic SSC JE negative-mark trap.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Negative Gauge Pressure (SSC JE 2024 Archetype)',
  'If atmospheric pressure is 101.3 kPa and a vessel reads a vacuum pressure of 25 kPa, what is the absolute pressure inside the vessel?',
  'Vacuum pressure = negative gauge pressure. $P_{\\text{abs}} = P_{\\text{atm}} - P_{\\text{vac}} = 101.3 - 25 = \\mathbf{76.3\\text{ kPa}}$.')}
${ex('2. Centre of Pressure of Vertical Rectangle',
  'A rectangular plate 2 m wide and 3 m deep is immersed vertically in water with its top edge at the free surface. Find the depth of centre of pressure ($h^*$).',
  'For a vertical rectangle with top edge at surface, $h^* = \\frac{2d}{3} = \\frac{2 \\times 3}{3} = \\mathbf{2.0\\text{ m}}$.')}
${ex('3. Minimum Coefficient of Discharge',
  'Among a venturimeter, flow nozzle, mouthpiece, and sharp-edged orifice meter, which has the minimum $C_d$?',
  '<b>Orifice meter</b> ($C_d \\approx 0.60$–$0.65$), compared to venturimeter ($0.95$–$0.98$) and flow nozzle ($0.90$–$0.95$).')}
${ex('4. Axial-Flow Turbine Identification',
  'In which hydraulic turbine does water flow parallel to the axis of rotation of the shaft?',
  '<b>Kaplan turbine</b> (and propeller turbine). Pelton is tangential; Francis is mixed/radial inward.')}
${ex('5. Laminar Pipe Friction Factor',
  'For steady laminar flow in a circular pipe with Reynolds number $Re = 1600$, find the Darcy friction factor $f$.',
  '$f = \\frac{64}{Re} = \\frac{64}{1600} = \\mathbf{0.04}$. (If asked for Fanning $f\'$, divide by 4 → $0.01$.)')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Rapid SSC JE Revision Check', [
  '1 Poise = 0.1 Pa·s; 1 Stokes = 10⁻⁴ m²/s; water density = 1000 kg/m³; mercury S = 13.6.',
  'Excess pressure: droplet $4\\sigma/d$, soap bubble $8\\sigma/d$, jet $2\\sigma/d$.',
  'Negative gauge pressure = vacuum pressure ($P_{\\text{abs}} = P_{\\text{atm}} - P_{\\text{vac}}$).',
  'Centre of pressure for vertical rectangle = $2d/3$; circle = $5d/8$; triangle (apex up) = $3h/4$.',
  'Venturimeter has highest $C_d$ (0.95–0.98); sharp-edged orifice has lowest $C_d$ (0.60–0.65).',
  'Laminar pipe: $Re < 2000$, $f = 64/Re$, $U_{\\max} = 2V_{\\text{avg}}$.',
  'Pelton = impulse, tangential, high head; Francis = reaction, mixed, medium head; Kaplan = reaction, axial, low head.',
  'Specific speed: turbine uses $\\sqrt{P}/H^{5/4}$; pump uses $\\sqrt{Q}/H^{3/4}$.',
  'Cavitation starts when local pressure ≤ vapour pressure; prevent by lowering suction lift or keeping NPSH_avail > NPSH_req.',
])}
{{CTA}}`
