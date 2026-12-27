import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Physics cheatsheet covering SI units, mechanics, heat, optics, electricity & magnetism, sound, and modern physics.',
  refs: ['NCERT Class 9–12 Science & Physics', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'Units & measurements · Mechanics · Heat · Light & optics · Electricity & magnetism · Sound · Modern physics',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '260 tagged MCQs (2017–2026) — mechanics, heat, modern physics, optics, electricity, sound, units'],
  ['Focus', 'SI units & instruments, mirror/lens rules, Ohm’s law & parallel circuits, eye defects, wave speed, heat scales'],
  ['Traps', 'Concave vs convex sign convention, frequency stays constant on refraction, power in dioptres vs focal length in metres'],
])}

${MAP('SSC Physics Revision Map', `<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SSC Physics concept map">
  <defs>
    <marker id="phy-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="255" y="8" width="170" height="32" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="340" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="#1e1b4b">SSC Physics (260 PYQs)</text>

  <line x1="275" y1="40" x2="68" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#phy-map-arr)"/>
  <line x1="300" y1="40" x2="178" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#phy-map-arr)"/>
  <line x1="325" y1="40" x2="288" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#phy-map-arr)"/>
  <line x1="355" y1="40" x2="398" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#phy-map-arr)"/>
  <line x1="380" y1="40" x2="508" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#phy-map-arr)"/>
  <line x1="405" y1="40" x2="612" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#phy-map-arr)"/>

  <rect x="14" y="80" width="104" height="46" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="66" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Units &amp; Tools</text>
  <text x="66" y="116" text-anchor="middle" font-size="9.5" fill="#475569">7 SI · Instruments</text>

  <rect x="126" y="80" width="104" height="46" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="178" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Mechanics</text>
  <text x="178" y="116" text-anchor="middle" font-size="9.5" fill="#475569">Motion · Force · WEP</text>

  <rect x="238" y="80" width="100" height="46" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="288" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Heat</text>
  <text x="288" y="116" text-anchor="middle" font-size="9.5" fill="#475569">Scales · Modes</text>

  <rect x="346" y="80" width="104" height="46" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="398" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Light &amp; Optics</text>
  <text x="398" y="116" text-anchor="middle" font-size="9.5" fill="#475569">Mirrors · Lenses</text>

  <rect x="458" y="80" width="100" height="46" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="508" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Electricity</text>
  <text x="508" y="116" text-anchor="middle" font-size="9.5" fill="#475569">Ohm · Magnetism</text>

  <rect x="566" y="80" width="100" height="46" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="616" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Waves &amp; Mod.</text>
  <text x="616" y="116" text-anchor="middle" font-size="9.5" fill="#475569">Sound · Atoms</text>
</svg>`, 'High-yield topic hierarchy weighted by SSC CGL PYQ frequency.')}

<h3 data-sec="Units & Instruments">1. Units, Dimensions &amp; Measuring Instruments</h3>
${C('SSC frequently tests SI units of derived quantities and the exact purpose of common measuring instruments. Memorise the seven base SI quantities and the high-frequency derived pairs.')}
${T(
  ['Quantity', 'SI Unit', 'Symbol / Note', 'Instrument', 'Measures'],
  [
    ['Force / Weight', 'Newton', 'N (kg·m/s²)', 'Ammeter', 'Electric current (in series)'],
    ['Work / Energy / Heat', 'Joule', 'J (N·m)', 'Voltmeter', 'Potential difference (in parallel)'],
    ['Power', 'Watt', 'W (J/s); 1 hp = 746 W', 'Barometer', 'Atmospheric pressure'],
    ['Pressure', 'Pascal', 'Pa (N/m²)', 'Hygrometer', 'Relative humidity'],
    ['Frequency', 'Hertz', 'Hz (s⁻¹)', 'Lactometer', 'Purity / density of milk'],
    ['Electric Charge', 'Coulomb', 'C (A·s)', 'Anemometer', 'Wind speed'],
    ['Resistance', 'Ohm', 'Ω (V/A)', 'Fathometer', 'Ocean depth'],
    ['Magnetic Flux', 'Weber', 'Wb (Tesla = Wb/m²)', 'Seismograph', 'Earthquake waves'],
  ]
)}
${bento(
  span(4, F('1 Light Year', '$9.46 \\times 10^{15}\\text{ m}$', 'distance, NOT time')),
  span(4, F('1 Parsec', '$3.26\\text{ ly}$', 'largest unit of distance')),
  span(4, F('1 kWh', '$3.6 \\times 10^{6}\\text{ J}$', '1 commercial unit of energy')),
)}
${key('<strong>Base SI units (7):</strong> metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd). <strong>Scalar</strong> = magnitude only (mass, speed, energy, work, power). <strong>Vector</strong> = magnitude + direction (velocity, force, momentum, displacement, torque).')}

<h3 data-sec="Mechanics">2. Mechanics: Motion, Laws, Gravitation &amp; Energy</h3>
${C('Mechanics accounts for the largest share of SSC physics questions. Focus on kinematic equations for vertical throw, Newton’s three laws with everyday examples, and conservation of momentum/energy.')}
${bento(
  span(6, F('Kinematic Equations', '$v = u + at,\\; v^2 = u^2 + 2as$', '$s = ut + \\frac{1}{2}at^2$')),
  span(6, F('Max Height (vertical throw)', '$H = \\dfrac{u^2}{2g}$', 'at peak $v = 0$')),
  span(6, F('Newton’s 2nd Law', '$F = ma = \\dfrac{\\Delta p}{\\Delta t}$', '$p = mv$ (momentum)')),
  span(6, F('Work, KE &amp; PE', '$W = Fs\\cos\\theta,\\; KE = \\frac{1}{2}mv^2$', '$PE = mgh$')),
  span(6, F('Gravitation', '$F = \\dfrac{Gm_1 m_2}{r^2}$', '$g = 9.8\\text{ m/s}^2$ on Earth')),
  span(6, F('Pressure in Fluid', '$P = \\rho gh$', 'Archimedes: $F_b = \\rho V g$')),
)}
${T(
  ['Concept / Law', 'Core Statement', 'Classic SSC Example'],
  [
    ['1st Law (Inertia)', 'Body retains state of rest or uniform motion unless acted upon by net force.', 'Passenger leans forward when bus brakes suddenly.'],
    ['2nd Law', 'Rate of change of momentum is proportional to applied force.', 'Cricketer lowers hands while catching to increase time.'],
    ['3rd Law', 'Every action has an equal and opposite reaction.', 'Recoil of a gun; rocket propulsion; walking.'],
    ['Escape velocity', '$v_e = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$ on Earth.', 'Independent of mass of the escaping body.'],
    ['Apparent weight', '$g_{\\text{Moon}} = g_{\\text{Earth}}/6$; $g$ is max at poles, min at equator.', 'Same mass everywhere; weight changes with $g$.'],
  ]
)}
${trap('At the highest point of a projectile thrown vertically upwards, velocity $v = 0$ but acceleration is still $g = 9.8\\text{ m/s}^2$ downwards — never zero!')}

<h3 data-sec="Heat & Thermodynamics">3. Heat, Temperature Scales &amp; Transfer</h3>
${C('Convert freely between Celsius, Fahrenheit, and Kelvin, and remember how latent heat keeps temperature constant during a phase change.')}
${bento(
  span(6, F('Scale Conversion', '$\\dfrac{C}{5} = \\dfrac{F - 32}{9} = \\dfrac{K - 273}{5}$', '$-40^\\circ\\text{C} = -40^\\circ\\text{F}$')),
  span(6, F('Sensible &amp; Latent Heat', '$Q = mc\\Delta T,\\quad Q = mL$', 'no $\\Delta T$ during phase change')),
)}
${MAP('Modes of Heat Transfer &amp; Phase Changes', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Modes of heat transfer diagram">
  <defs>
    <marker id="phy-heat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="20" y="18" width="190" height="84" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="115" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Conduction</text>
  <text x="115" y="58" text-anchor="middle" font-size="10" fill="#92400e">Solids (particle vibration)</text>
  <text x="115" y="74" text-anchor="middle" font-size="10" fill="#92400e">Needs medium · No mass flow</text>
  <text x="115" y="90" text-anchor="middle" font-size="9.5" fill="#78350f">Ex: metal spoon in hot tea</text>

  <rect x="245" y="18" width="190" height="84" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="340" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">Convection</text>
  <text x="340" y="58" text-anchor="middle" font-size="10" fill="#075985">Liquids &amp; gases</text>
  <text x="340" y="74" text-anchor="middle" font-size="10" fill="#075985">Actual bulk flow of fluid</text>
  <text x="340" y="90" text-anchor="middle" font-size="9.5" fill="#0c4a6e">Ex: sea breeze, boiling water</text>

  <rect x="470" y="18" width="190" height="84" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="565" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">Radiation</text>
  <text x="565" y="58" text-anchor="middle" font-size="10" fill="#991b1b">No medium needed (vacuum OK)</text>
  <text x="565" y="74" text-anchor="middle" font-size="10" fill="#991b1b">EM waves (speed of light)</text>
  <text x="565" y="90" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Ex: sunlight reaching Earth</text>

  <line x1="210" y1="60" x2="242" y2="60" stroke="#b45309" stroke-width="1.3" marker-end="url(#phy-heat-arr)"/>
  <line x1="435" y1="60" x2="467" y2="60" stroke="#b45309" stroke-width="1.3" marker-end="url(#phy-heat-arr)"/>
</svg>`, 'Compare medium requirement and speed: Radiation is fastest; conduction dominates in solids.')}
${T(
  ['Fact', 'Value / Rule'],
  [
    ['Anomalous expansion of water', 'Maximum density at $4^\\circ\\text{C}$; ice floats because it is less dense than liquid water.'],
    ['Specific heat of water', 'Very high ($4186\\text{ J/kg·K}$) → used as coolant in engines &amp; moderates coastal climate.'],
    ['Black body / good absorber', 'Good absorbers are good emitters (Kirchhoff’s law); silvered surfaces reduce radiation.'],
    ['Boiling point &amp; pressure', 'Increases with pressure (pressure cooker); decreases at high altitude.'],
  ]
)}

<h3 data-sec="Light & Optics">4. Light, Spherical Mirrors, Lenses &amp; Eye Defects</h3>
${C('Speed of light in vacuum is $c = 3 \\times 10^8\\text{ m/s}$. A minimum of <strong>2 rays</strong> is required to locate the image formed by a spherical mirror. In refraction, frequency stays constant while speed and wavelength change.')}
${bento(
  span(4, F('Mirror Formula', '$\\dfrac{1}{f} = \\dfrac{1}{v} + \\dfrac{1}{u}$', '$R = 2f$')),
  span(4, F('Lens Formula', '$\\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u}$', '$m = \\dfrac{v}{u}$')),
  span(4, F('Power of Lens', '$P = \\dfrac{1}{f\\text{ (m)}}$', 'unit: Dioptre (D)')),
)}
${MAP('Concave Mirror Ray Diagram — Object at Centre of Curvature (C)', `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concave mirror ray diagram with object at C">
  <defs>
    <marker id="phy-ray-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="phy-ray-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <line x1="40" y1="90" x2="630" y2="90" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <path d="M 555 20 Q 595 90 555 160" fill="none" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="566" y1="30" x2="574" y2="25" stroke="#475569" stroke-width="1"/>
  <line x1="578" y1="60" x2="587" y2="55" stroke="#475569" stroke-width="1"/>
  <line x1="580" y1="90" x2="589" y2="85" stroke="#475569" stroke-width="1"/>
  <line x1="578" y1="120" x2="587" y2="115" stroke="#475569" stroke-width="1"/>
  <line x1="566" y1="150" x2="574" y2="145" stroke="#475569" stroke-width="1"/>

  <circle cx="575" cy="90" r="3" fill="#0f172a"/>
  <text x="588" y="106" font-size="11" font-weight="700" fill="#0f172a">P</text>
  <circle cx="430" cy="90" r="3" fill="#0f172a"/>
  <text x="426" y="106" font-size="11" font-weight="700" fill="#0f172a">F</text>
  <circle cx="285" cy="90" r="3" fill="#0f172a"/>
  <text x="272" y="106" font-size="11" font-weight="700" fill="#0f172a">C</text>

  <line x1="285" y1="90" x2="285" y2="42" stroke="#16a34a" stroke-width="2.5"/>
  <polygon points="285,38 280,48 290,48" fill="#16a34a"/>
  <text x="260" y="34" font-size="10.5" font-weight="700" fill="#15803d">Object AB</text>

  <line x1="285" y1="138" x2="285" y2="90" stroke="#7c3aed" stroke-width="2.5"/>
  <polygon points="285,142 280,132 290,132" fill="#7c3aed"/>
  <text x="245" y="156" font-size="10.5" font-weight="700" fill="#6d28d9">Image (Real, Inverted, Same Size)</text>

  <line x1="285" y1="42" x2="565" y2="42" stroke="#2563eb" stroke-width="1.5" marker-end="url(#phy-ray-arr)"/>
  <line x1="565" y1="42" x2="285" y2="138" stroke="#2563eb" stroke-width="1.5" marker-end="url(#phy-ray-arr)"/>

  <line x1="285" y1="42" x2="565" y2="138" stroke="#dc2626" stroke-width="1.5" marker-end="url(#phy-ray-arr2)"/>
  <line x1="565" y1="138" x2="285" y2="138" stroke="#dc2626" stroke-width="1.5" marker-end="url(#phy-ray-arr2)"/>
</svg>`, 'When object is at C, image forms at C: real, inverted, and same size (m = −1).')}
${T(
  ['Object Position (Concave Mirror)', 'Image Position', 'Nature &amp; Size', 'Common Use'],
  [
    ['At infinity', 'At focus (F)', 'Real, inverted, point-sized', 'Solar furnace / dish'],
    ['Beyond C', 'Between F &amp; C', 'Real, inverted, diminished', '—'],
    ['At C', 'At C', 'Real, inverted, same size', 'Laboratory optics'],
    ['Between F &amp; C', 'Beyond C', 'Real, inverted, enlarged', 'Projector / headlight'],
    ['Between P &amp; F', 'Behind mirror', 'Virtual, erect, enlarged', 'Shaving / dentist mirror'],
  ]
)}
${T(
  ['Eye Defect / Phenomenon', 'Cause / Detail', 'Correction / Colour Order'],
  [
    ['Myopia (Near-sightedness)', 'Image forms in front of retina; far objects blurry.', 'Concave lens (negative power, e.g. −2.5 D)'],
    ['Hypermetropia (Far-sightedness)', 'Image forms behind retina; near objects blurry.', 'Convex lens (positive power)'],
    ['Presbyopia', 'Weakening ciliary muscles with age.', 'Bifocal lens (upper concave, lower convex)'],
    ['Primary rainbow', '1 total internal reflection + 2 refractions.', 'Outer: Red · Inner: Violet'],
    ['Secondary rainbow', '2 total internal reflections + 2 refractions.', 'Reversed! Outer: Violet · Inner: Red'],
  ]
)}
${trap('Convex mirror (rear-view) <strong>always</strong> forms a virtual, erect, and diminished image. A negative power ($P < 0$) always means a <strong>concave (diverging) lens</strong> used for myopia.')}

<h3 data-sec="Electricity & Magnetism">5. Electricity, Circuits &amp; Magnetism</h3>
${C('Current is the rate of flow of charge ($I = Q/t$). In series, current is the same and resistances add; in parallel, voltage is the same and reciprocal resistances add.')}
${bento(
  span(4, F('Ohm’s Law', '$V = IR$', 'slope of V–I = $R$')),
  span(4, F('Resistivity', '$R = \\rho\\dfrac{l}{A}$', '$\\rho$ depends only on material')),
  span(4, F('Electric Power', '$P = VI = I^2R = \\dfrac{V^2}{R}$', 'Heat $H = I^2Rt$')),
)}
${MAP('Series vs Parallel Resistors', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Series and parallel resistor circuits">
  <rect x="16" y="10" width="310" height="108" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="171" y="29" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Series: R = R1 + R2 (same I)</text>
  <line x1="56" y1="68" x2="105" y2="68" stroke="#1e293b" stroke-width="1.8"/>
  <rect x="105" y="56" width="52" height="24" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="131" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">R1</text>
  <line x1="157" y1="68" x2="185" y2="68" stroke="#1e293b" stroke-width="1.8"/>
  <rect x="185" y="56" width="52" height="24" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="211" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">R2</text>
  <line x1="237" y1="68" x2="286" y2="68" stroke="#1e293b" stroke-width="1.8"/>
  <text x="171" y="102" text-anchor="middle" font-size="9.5" fill="#475569">V = V1 + V2 · Total R increases</text>

  <rect x="354" y="10" width="310" height="108" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="509" y="29" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Parallel: 1/R = 1/R1 + 1/R2 (same V)</text>
  <line x1="394" y1="68" x2="438" y2="68" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="438" y1="48" x2="438" y2="88" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="438" y1="48" x2="482" y2="48" stroke="#1e293b" stroke-width="1.5"/>
  <rect x="482" y="38" width="54" height="20" rx="3" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="509" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">R1 (2 Ω)</text>
  <line x1="536" y1="48" x2="580" y2="48" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="438" y1="88" x2="482" y2="88" stroke="#1e293b" stroke-width="1.5"/>
  <rect x="482" y="78" width="54" height="20" rx="3" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="509" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">R2 (4 Ω)</text>
  <line x1="536" y1="88" x2="580" y2="88" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="580" y1="48" x2="580" y2="88" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="580" y1="68" x2="624" y2="68" stroke="#1e293b" stroke-width="1.8"/>
  <text x="509" y="109" text-anchor="middle" font-size="9.5" fill="#475569">I = I1 + I2 · Total R &lt; smallest R</text>
</svg>`, 'Household appliances are wired in parallel so each gets full 220 V and works independently.')}
${T(
  ['Rule / Device', 'Key Principle / Application'],
  [
    ['Electric fuse', 'Low melting point, high resistance (Sn-Pb alloy); connected in series with live wire.'],
    ['Fleming’s Left-Hand Rule', 'Direction of force on current-carrying conductor (used in electric motors).'],
    ['Fleming’s Right-Hand Rule', 'Direction of induced current (used in electric generators).'],
    ['Transformer', 'Works only on AC (mutual induction); steps voltage up or down.'],
    ['Magnetic field lines', 'Closed loops: N → S outside magnet, S → N inside; never intersect.'],
  ]
)}

<h3 data-sec="Sound & Waves">6. Sound, EM Spectrum &amp; Wave Properties</h3>
${C('Sound is a <strong>longitudinal mechanical wave</strong> that requires a medium (cannot travel in vacuum). Speed of sound is fastest in solids, slower in liquids, slowest in gases ($v_{\\text{air}} \\approx 343\\text{ m/s}$ at $20^\\circ\\text{C}$).')}
${bento(
  span(6, F('Wave Equation', '$v = f\\lambda$', 'on air→water: $f$ same, $v$ &amp; $\\lambda$ ↑')),
  span(6, F('Min Echo Distance', '$d = 17.2\\text{ m}$', 'persistence of hearing $= 0.1\\text{ s}$')),
)}
${MAP('EM Spectrum (Decreasing Wavelength / Increasing Frequency)', `<svg viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electromagnetic spectrum">
  <rect x="20" y="20" width="90" height="44" fill="#fee2e2" stroke="#dc2626"/>
  <text x="65" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Radio</text>
  <rect x="110" y="20" width="90" height="44" fill="#ffedd5" stroke="#ea580c"/>
  <text x="155" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c2d12">Micro</text>
  <rect x="200" y="20" width="90" height="44" fill="#fef3c7" stroke="#d97706"/>
  <text x="245" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Infrared</text>
  <rect x="290" y="20" width="100" height="44" fill="#dcfce7" stroke="#16a34a"/>
  <text x="340" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Visible</text>
  <rect x="390" y="20" width="90" height="44" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="435" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">UV</text>
  <rect x="480" y="20" width="90" height="44" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="525" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">X-rays</text>
  <rect x="570" y="20" width="90" height="44" fill="#f3e8ff" stroke="#9333ea"/>
  <text x="615" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Gamma</text>
  <text x="20" y="82" font-size="10" fill="#475569">Long λ · Low Energy</text>
  <text x="660" y="82" text-anchor="end" font-size="10" fill="#475569">Short λ · High Energy (most penetrating)</text>
</svg>`, 'All EM waves are transverse and travel at c = 3 × 10⁸ m/s in vacuum.')}
${T(
  ['Sound Range', 'Frequency', 'Notes / Example'],
  [
    ['Infrasonic', 'Below $20\\text{ Hz}$', 'Earthquake waves, elephants, whales.'],
    ['Audible (Human)', '$20\\text{ Hz}$ – $20\\,000\\text{ Hz}$', 'Pitch depends on frequency; loudness on amplitude (dB).'],
    ['Ultrasonic', 'Above $20\\,000\\text{ Hz}$', 'Bats, SONAR, medical ultrasound.'],
    ['Doppler Effect', 'Same speed, same direction', 'Zero relative velocity → perceived frequency unchanged.'],
  ]
)}

<h3 data-sec="Modern Physics">7. Modern Physics: Atoms, Radioactivity &amp; Semiconductors</h3>
${T(
  ['Topic', 'High-Yield SSC Facts'],
  [
    ['Radioactivity', '$\\alpha$ (He²⁺, heaviest, max ionising), $\\beta$ (fast e⁻), $\\gamma$ (EM wave, max penetrating power).'],
    ['Nuclear Fission', 'Heavy nucleus (U-235) splits into lighter nuclei → nuclear reactors &amp; atom bomb.'],
    ['Nuclear Fusion', 'Light nuclei (H) combine → energy of the Sun, stars &amp; hydrogen bomb.'],
    ['Photoelectric effect', 'Explained by Einstein (1905); energy of photon $E = h\\nu$.'],
    ['Semiconductors', 'Si, Ge. Resistance decreases with temperature; used in diodes, transistors, solar cells.'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Parallel Resistors (SSC CGL 2025)',
  'Two resistors of $2\\,\\Omega$ and $4\\,\\Omega$ are connected in parallel to a $6\\text{ V}$ battery. Find the total current.',
  'Equivalent resistance: $\\dfrac{1}{R} = \\dfrac{1}{2} + \\dfrac{1}{4} = \\dfrac{3}{4} \\Rightarrow R = \\dfrac{4}{3}\\,\\Omega$. Total current: $I = \\dfrac{V}{R} = \\dfrac{6}{4/3} = 4.5\\text{ A}$.'
)}
${ex(
  '2. Vertical Throw Max Height (SSC CGL 2025)',
  'A ball is thrown vertically upwards with $u = 10\\text{ m/s}$ ($g = 9.8\\text{ m/s}^2$). Find the maximum height reached.',
  'At max height $v = 0$. Using $v^2 = u^2 - 2gH$: $H = \\dfrac{u^2}{2g} = \\dfrac{100}{19.6} \\approx 5.10\\text{ m}$.'
)}
${ex(
  '3. Lens Power &amp; Eye Defect (SSC CGL 2025)',
  'A person needs spectacles of power $-2.5\\text{ D}$. Which defect do they have, and what is the focal length?',
  'Negative power means a <strong>concave (diverging) lens</strong>, used to correct <strong>myopia (near-sightedness)</strong>. Focal length $f = 1/P = -1/2.5 = -0.4\\text{ m} = -40\\text{ cm}$.'
)}
${ex(
  '4. Sound Wave Air to Water (SSC CGL 2025)',
  'A sound wave travels from air into water. How do its speed and wavelength change?',
  'Speed of sound is higher in water (liquid) than in air (gas). Since frequency $f$ depends only on the source and stays constant, by $v = f\\lambda$, <strong>both speed and wavelength increase</strong>.'
)}
${ex(
  '5. Concave Mirror at Centre of Curvature (SSC CGL 2025)',
  'How does a concave mirror form an image when an object is placed at its centre of curvature ($C$)?',
  'At $u = -2f = -R$, the image forms at $C$ itself ($v = -2f$): <strong>real, inverted, and of the same size</strong> as the object.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-day quick check', [
  'Light year and parsec measure <strong>distance</strong>, never time.',
  'Concave mirror at C → real, inverted, same size; between P &amp; F → virtual, erect, enlarged.',
  'Myopia = concave lens ($P < 0$); Hypermetropia = convex lens ($P > 0$).',
  'Secondary rainbow reverses primary order: outer Violet, inner Red.',
  'Human audible range: $20\\text{ Hz}$ to $20\\,000\\text{ Hz}$.',
  'Parallel circuit: total $R$ is smaller than the smallest individual resistor.',
  'Source and listener moving with same speed in same direction → no Doppler shift.',
])}
{{CTA}}`
