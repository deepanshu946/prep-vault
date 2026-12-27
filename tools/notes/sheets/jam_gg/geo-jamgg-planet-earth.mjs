import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Geology (GG) revision sheet for The Planet Earth: origin & solar system, Earth’s interior & seismic discontinuities, P/S waves, isostasy, plate tectonics, earthquakes, volcanism, geomagnetism, gravity, and radiometric dating.',
  refs: ['Holmes’ Principles of Physical Geology', 'Fowler: The Solid Earth', 'Condie: Plate Tectonics & Crustal Evolution', 'IIT JAM GG PYQs (2016–2026)'],
  scope: 'origin-structure-age (22 PYQs), magnetism-gravity-tectonics (25 PYQs), pt-density-dating (22 PYQs), volcanism-earthquakes (9 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '78 total · 40 MCQ · 6 MSQ · 32 NAT'],
  ['Top subtopics', 'Magnetism/Gravity/Tectonics (25) · Origin/Structure (22) · P-T/Density/Dating (22)'],
  ['NAT heavy', '41% numerical — master Airy root, lithostatic P, GAD inclination & half-life'],
  ['Core traps', 'Unit conversions (g/cc to kg/m³, km to m), tan I = 2 tan φ, decayed vs remaining fraction'],
])}

${MAP('Big-Picture Concept Map — The Planet Earth', `<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="pe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="118" height="60" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="67" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Origin &amp; Age</text>
  <text x="67" y="88" text-anchor="middle" font-size="9" fill="#4338ca">Nebular · 4.54 Ga</text>
  <text x="67" y="100" text-anchor="middle" font-size="8.5" fill="#64748b">22 PYQs</text>

  <line x1="126" y1="78" x2="148" y2="78" stroke="#475569" stroke-width="1.4" marker-end="url(#pe-arr)"/>

  <rect x="150" y="14" width="122" height="54" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="211" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Interior &amp; Seismic</text>
  <text x="211" y="51" text-anchor="middle" font-size="8.8" fill="#166534">Moho · Gutenberg · Vp/Vs</text>

  <rect x="150" y="88" width="122" height="54" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="211" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c2d12">P–T &amp; Dating</text>
  <text x="211" y="125" text-anchor="middle" font-size="8.8" fill="#c2410c">ρgh · t1/2 · Sm-Nd · C-14</text>

  <line x1="272" y1="41" x2="300" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#pe-arr)"/>
  <line x1="272" y1="115" x2="300" y2="94" stroke="#475569" stroke-width="1.4" marker-end="url(#pe-arr)"/>

  <rect x="302" y="48" width="124" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="364" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Gravity &amp; Isostasy</text>
  <text x="364" y="88" text-anchor="middle" font-size="9" fill="#1d4ed8">Airy · Pratt · Geoid</text>
  <text x="364" y="100" text-anchor="middle" font-size="8.5" fill="#64748b">25 PYQs</text>

  <line x1="426" y1="78" x2="448" y2="78" stroke="#475569" stroke-width="1.4" marker-end="url(#pe-arr)"/>

  <rect x="450" y="14" width="110" height="54" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="505" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Geomagnetism</text>
  <text x="505" y="51" text-anchor="middle" font-size="8.8" fill="#7e22ce">GAD · Polarity Stripes</text>

  <rect x="450" y="88" width="110" height="54" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="505" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Plate Tectonics</text>
  <text x="505" y="125" text-anchor="middle" font-size="8.8" fill="#b91c1c">Quakes · Volcanism</text>

  <line x1="560" y1="41" x2="584" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#pe-arr)"/>
  <line x1="560" y1="115" x2="584" y2="90" stroke="#475569" stroke-width="1.4" marker-end="url(#pe-arr)"/>

  <rect x="586" y="48" width="86" height="60" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
  <text x="629" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Dynamic</text>
  <text x="629" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Earth</text>
  <text x="629" y="102" text-anchor="middle" font-size="8" fill="#64748b">9 PYQs</text>
</svg>`, 'High-weightage JAM GG flow: physical structure and radiometric age feed directly into isostasy, geomagnetism, plate tectonics, and hazards.')}

<h3 data-sec="Origin & Age of the Earth">1. Origin of Solar System, Earth &amp; Timescales</h3>
${C('Earth formed about <strong>4.54 ± 0.05 Ga</strong> ago via accretion within the protoplanetary solar nebula (Laplace–Kant nebular hypothesis). Refractory silicates and Fe–Ni metal condensed near the Sun to form the four <strong>terrestrial (inner) planets</strong> (Mercury, Venus, Earth, Mars), while volatile ices and gases condensed beyond the frost line to form the <strong>Jovian (outer) giants</strong> (Jupiter, Saturn, Uranus, Neptune). Early Earth underwent <strong>planetary differentiation</strong> (iron catastrophe), segregating dense Fe–Ni into the core and lighter silicates into the mantle and crust.')}

${VS('Terrestrial vs Jovian Planets',
  'Terrestrial (Inner) Planets', [
    'Mercury, Venus, Earth, Mars — high bulk density (3.9–5.5 g/cm³)',
    'Small radii, rocky silicate mantle, metallic Fe–Ni core',
    'Slow rotation, few or no moons, no ring systems',
    'Formed inside the frost line from refractory condensates',
  ],
  'Jovian (Outer) Planets', [
    'Jupiter, Saturn, Uranus, Neptune — low bulk density (0.7–1.6 g/cm³)',
    'Massive H/He gas giants or H₂O/NH₃/CH₄ ice giants',
    'Fast rotation, many moons, prominent ring systems',
    'Formed beyond the frost line where volatiles froze',
  ]
)}

${T(['Process / Event', 'Typical Duration', 'Scale Category'], [
  ['Supercontinent cycle (e.g., Pangea → break-up → assembly)', '300–500 Ma', 'Longest tectonic cycle'],
  ['Milankovitch orbital cycles (eccentricity / obliquity / precession)', '100 / 41 / 23 ka', 'Astronomical climate forcing'],
  ['Glacial–interglacial transition', '10–100 ka', 'Quaternary climate'],
  ['Bolide impact (ejecta / cratering)', 'seconds to minutes', 'Instantaneous geological'],
  ['Rainfall-induced landslide', 'seconds to hours', 'Rapid surface hazard'],
])}
${key('<strong>JAM GG 2026 MCQ pattern:</strong> Order geological events by duration: <em>Supercontinent cycle (&gt;10⁸ yr) &gt; Milankovitch cycle (10⁴–10⁵ yr) &gt; Rainfall-induced landslide (hrs) &gt; Bolide impact (sec)</em>.')}

<h3 data-sec="Interior of Earth & Seismic Discontinuities">2. Interior of the Earth &amp; Seismic Discontinuities</h3>
${C('Earth is layered both <strong>compositionally</strong> (crust, mantle, core) and <strong>rheologically</strong> (lithosphere, asthenosphere, mesosphere, outer liquid core, inner solid core). Sharp jumps in seismic velocity ($V_P, V_S$) mark first-order discontinuities, while the <strong>Low Velocity Zone (LVZ)</strong> at 100–220 km depth marks partial melting in the asthenosphere.')}

${MAP('Earth Interior Cross-Section & Major Seismic Discontinuities', `<svg viewBox="0 0 680 220" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Concentric wedge on left -->
  <g transform="translate(20, 12)">
    <path d="M 160 196 L 20 18 A 230 230 0 0 1 300 18 Z" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>
    <path d="M 160 196 L 34 36 A 208 208 0 0 1 286 36 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.2"/>
    <path d="M 160 196 L 78 92 A 136 136 0 0 1 242 92 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.3"/>
    <path d="M 160 196 L 122 148 A 62 62 0 0 1 198 148 Z" fill="#fde047" stroke="#a16207" stroke-width="1.3"/>
    <text x="160" y="31" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">Crust (0–35 km)</text>
    <text x="160" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">Mantle (35–2891 km)</text>
    <text x="160" y="80" text-anchor="middle" font-size="8" fill="#9a3412">Upper · TZ (410–660) · Lower</text>
    <text x="160" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">Outer Core</text>
    <text x="160" y="140" text-anchor="middle" font-size="8" fill="#7f1d1d">Liquid (Vs = 0)</text>
    <text x="160" y="176" text-anchor="middle" font-size="8.5" font-weight="700" fill="#713f12">Inner Core</text>
    <text x="160" y="187" text-anchor="middle" font-size="7.5" fill="#713f12">Solid Fe-Ni</text>
  </g>
  <!-- Right side discontinuity table labels -->
  <g transform="translate(345, 22)" font-size="9.5">
    <text x="0" y="10" font-size="11" font-weight="700" fill="#0f172a">Key Seismic Discontinuities</text>
    <line x1="0" y1="18" x2="310" y2="18" stroke="#cbd5e1" stroke-width="1"/>
    <text x="0" y="36" font-weight="700" fill="#4f46e5">Conrad (~15–20 km)</text>
    <text x="145" y="36" fill="#334155">Granitic upper → basaltic lower crust</text>
    <text x="0" y="58" font-weight="700" fill="#16a34a">Moho (~7–70 km)</text>
    <text x="145" y="58" fill="#334155">Crust → Mantle (Vp jumps ~6.5 → 8.1 km/s)</text>
    <text x="0" y="80" font-weight="700" fill="#ca8a04">410 km</text>
    <text x="145" y="80" fill="#334155">Olivine → Wadsleyite (exothermic)</text>
    <text x="0" y="102" font-weight="700" fill="#ea580c">660 km</text>
    <text x="145" y="102" fill="#334155">Ringwoodite → Bridgmanite + ferropericlase</text>
    <text x="0" y="124" font-weight="700" fill="#dc2626">Gutenberg (2891 km)</text>
    <text x="145" y="124" fill="#334155">Mantle → Liquid Outer Core (Vs → 0)</text>
    <text x="0" y="146" font-weight="700" fill="#9333ea">Lehmann (5150 km)</text>
    <text x="145" y="146" fill="#334155">Liquid Outer → Solid Inner Core</text>
    <text x="0" y="168" font-weight="700" fill="#0284c7">Repetti (~900 km)</text>
    <text x="145" y="168" fill="#334155">Minor lower-mantle boundary</text>
    <text x="0" y="188" font-size="8.5" fill="#64748b">Earth center: 6371 km · Core radius: 3480 km</text>
  </g>
</svg>`, 'PREM (Preliminary Reference Earth Model) layering showing compositional boundaries, phase transitions at 410/660 km, and the fluid outer core.')}

${T(['Layer', 'Depth (km)', 'Dominant Composition', 'Density (g/cm³)', 'State'], [
  ['Continental crust', '0–35 (to 70)', 'Granitic / intermediate (SIAL)', '2.6–2.9', 'Rigid solid'],
  ['Oceanic crust', '0–7', 'Basalt / gabbro (SIMA)', '2.9–3.0', 'Rigid solid'],
  ['Upper mantle', '35–410', 'Peridotite (olivine + pyroxene)', '3.3–3.5', 'Solid (LVZ ductile)'],
  ['Transition zone', '410–660', 'Wadsleyite / ringwoodite', '3.7–4.0', 'Solid'],
  ['Lower mantle', '660–2891', 'Bridgmanite + ferropericlase', '4.4–5.6', 'Solid'],
  ['Outer core', '2891–5150', 'Fe–Ni alloy (+ S, O, Si)', '9.9–12.2', 'Liquid'],
  ['Inner core', '5150–6371', 'Fe–Ni alloy (crystalline)', '12.8–13.1', 'Solid'],
])}
${trap('The <strong>Moho (Mohorovičić discontinuity)</strong> is shallower under oceans (~7–10 km) than under continents (~30–40 km) and deepest beneath mountain belts (~60–70 km). It separates crust from mantle — NOT lithosphere from asthenosphere.')}

<h3 data-sec="Seismic Waves (P, S, Surface)">3. Seismic Waves, Velocities &amp; Shadow Zones</h3>
${bento(
  span(6, F('P-Wave Velocity', '$V_P = \\sqrt{\\dfrac{K + \\frac{4}{3}\\mu}{\\rho}}$', 'Compressional; fastest; solids &amp; liquids')),
  span(6, F('S-Wave Velocity', '$V_S = \\sqrt{\\dfrac{\\mu}{\\rho}}$', 'Shear; solids only ($\\mu = 0$ in liquids)'))
)}
${bento(
  span(6, F('Velocity Ratio (Poisson Solid)', '$\\dfrac{V_P}{V_S} = \\sqrt{3} \\approx 1.732$', 'When $\\lambda = \\mu$, Poisson ratio $\\nu = 0.25$')),
  span(6, F('Epicentral Distance (Approx.)', '$D \\approx (t_S - t_P)\\,\\dfrac{V_P V_S}{V_P - V_S}$', 'From S–P arrival time lag'))
)}

${MAP('P-Wave and S-Wave Shadow Zones', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(150, 92)">
    <circle cx="0" cy="0" r="80" fill="#fef3c7" stroke="#334155" stroke-width="1.6"/>
    <circle cx="0" cy="0" r="44" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.2"/>
    <circle cx="0" cy="0" r="18" fill="#fde047" stroke="#a16207" stroke-width="1"/>
    <!-- Earthquake focus at top -->
    <circle cx="0" cy="-80" r="5" fill="#dc2626"/>
    <text x="0" y="-89" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">Focus 0°</text>
    <!-- P-wave rays -->
    <path d="M 0 -80 Q -48 -35 -74 30" fill="none" stroke="#2563eb" stroke-width="1.3"/>
    <path d="M 0 -80 Q 48 -35 74 30" fill="none" stroke="#2563eb" stroke-width="1.3"/>
    <path d="M 0 -80 Q -15 0 -30 74" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
    <path d="M 0 -80 Q 15 0 30 74" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,2"/>
    <!-- Shadow zone arcs -->
    <path d="M -78 -18 A 80 80 0 0 0 -53 60" fill="none" stroke="#7c3aed" stroke-width="4" opacity="0.5"/>
    <path d="M 78 -18 A 80 80 0 0 1 53 60" fill="none" stroke="#7c3aed" stroke-width="4" opacity="0.5"/>
    <text x="-96" y="25" text-anchor="end" font-size="8.5" font-weight="700" fill="#6d28d9">P shadow</text>
    <text x="-96" y="36" text-anchor="end" font-size="8" fill="#6d28d9">103°–142°</text>
    <text x="96" y="25" text-anchor="start" font-size="8.5" font-weight="700" fill="#6d28d9">P shadow</text>
    <text x="96" y="36" text-anchor="start" font-size="8" fill="#6d28d9">103°–142°</text>
    <text x="0" y="90" text-anchor="middle" font-size="8" fill="#b91c1c">180° (P only)</text>
  </g>
  <g transform="translate(415, 28)" font-size="9.5">
    <text x="0" y="0" font-size="11" font-weight="700" fill="#0f172a">Why Shadow Zones Exist</text>
    <line x1="0" y1="8" x2="240" y2="8" stroke="#cbd5e1" stroke-width="1"/>
    <text x="0" y="28" font-weight="700" fill="#2563eb">P-wave shadow: 103° – 142°</text>
    <text x="0" y="42" font-size="8.8" fill="#334155">Refraction inward at Gutenberg boundary</text>
    <text x="0" y="54" font-size="8.8" fill="#334155">because Vp drops from 13.7 to 8.1 km/s.</text>
    <text x="0" y="78" font-weight="700" fill="#dc2626">S-wave shadow: 103° – 180°</text>
    <text x="0" y="92" font-size="8.8" fill="#334155">Complete absence of direct S waves</text>
    <text x="0" y="104" font-size="8.8" fill="#334155">proves the outer core is liquid (μ = 0).</text>
    <text x="0" y="128" font-weight="700" fill="#0f766e">Mantle plumes lower Vs</text>
    <text x="0" y="142" font-size="8.8" fill="#334155">Higher temperature reduces shear modulus μ</text>
    <text x="0" y="154" font-size="8.8" fill="#334155">more than density ρ → lower Vs.</text>
  </g>
</svg>`, 'P-wave refraction produces the 103°–142° shadow zone; S-wave extinction beyond 103° is the definitive proof of a molten outer core.')}

${key('In <strong>mantle plumes</strong>, $V_S$ is lower than in ambient mantle primarily because elevated temperature strongly decreases the shear modulus $\\mu$ (and promotes partial melting).')}

<h3 data-sec="Pressure, Density & Radiometric Dating">4. Lithostatic Pressure, Density &amp; Radiometric Dating</h3>
${bento(
  span(6, F('Lithostatic Pressure', '$P = \\rho g z$', '1 GPa = 10⁹ Pa ≈ 35 km crust')),
  span(6, F('Radioactive Decay Law', '$N(t) = N_0 e^{-\\lambda t}, \\quad t_{1/2} = \\dfrac{\\ln 2}{\\lambda}$', 'Remaining fraction $= (1/2)^n$'))
)}
${bento(
  span(6, F('Isochron Equation (Sm–Nd)', '$\\left(\\dfrac{^{143}\\text{Nd}}{^{144}\\text{Nd}}\\right)_m = \\left(\\dfrac{^{143}\\text{Nd}}{^{144}\\text{Nd}}\\right)_i + \\left(\\dfrac{^{147}\\text{Sm}}{^{144}\\text{Nd}}\\right)_m (e^{\\lambda t} - 1)$', 'Slope $= e^{\\lambda t} - 1$')),
  span(6, F('Epsilon Nd Notation', '$\\varepsilon_{\\text{Nd}}(t) = \\left[\\dfrac{(^{143}\\text{Nd}/^{144}\\text{Nd})_{\\text{sample},t}}{(^{143}\\text{Nd}/^{144}\\text{Nd})_{\\text{CHUR},t}} - 1\\right] \\times 10^4$', 'Parts per 10,000 vs CHUR'))
)}

${T(['Parent → Daughter', 'Half-life ($t_{1/2}$)', 'Typical Application'], [
  ['$^{14}$C → $^{14}$N', '5,730 yr', 'Holocene sediments, bomb-carbon spike (1963), archaeology'],
  ['$^{40}$K → $^{40}$Ar', '1.25 Ga', 'Volcanic ash, basalt, micas, feldspars'],
  ['$^{87}$Rb → $^{87}$Sr', '49.6 Ga', 'Felsic igneous &amp; metamorphic rocks (whole-rock isochron)'],
  ['$^{147}$Sm → $^{143}$Nd', '106 Ga', 'Mafic/ultramafic rocks, mantle evolution ($\\varepsilon_{\\text{Nd}}$)'],
  ['$^{238}$U → $^{206}$Pb', '4.47 Ga', 'Zircon geochronology, age of Earth / oldest crust'],
  ['$^{235}$U → $^{207}$Pb', '0.704 Ga', 'Concordia–discordia U–Pb dating'],
])}
${trap('Always check whether a NAT question asks for the <strong>fraction remaining</strong> $(1/2)^n$ or the <strong>fraction decayed</strong> $1 - (1/2)^n$. After 3 half-lives: remaining $= 0.125$, decayed $= 0.875$.')}

<h3 data-sec="Isostasy & Gravity">5. Isostasy (Airy &amp; Pratt) &amp; Earth’s Gravity</h3>
${C('Isostasy is the gravitational equilibrium between the lithosphere and the underlying ductile asthenosphere. Two classic end-member models explain topographic compensation: <strong>Airy (1855)</strong> assumes uniform crustal density with variable thickness (mountain roots), while <strong>Pratt (1855)</strong> assumes uniform depth of compensation with variable lateral density.')}

${MAP('Airy vs Pratt Isostasy Compensation Models', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Airy model on left -->
  <g transform="translate(15, 16)">
    <text x="145" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Airy Model (ρc constant, root r)</text>
    <!-- Mountain block -->
    <rect x="30" y="22" width="76" height="90" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.3"/>
    <text x="68" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">ρc</text>
    <text x="68" y="34" text-anchor="middle" font-size="7.5" fill="#1e3a8a">h (elev.)</text>
    <text x="68" y="104" text-anchor="middle" font-size="7.5" fill="#1e3a8a">r (root)</text>
    <!-- Sea-level block -->
    <rect x="116" y="42" width="76" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
    <text x="154" y="67" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">ρc</text>
    <!-- Ocean block -->
    <rect x="202" y="42" width="76" height="14" fill="#38bdf8" stroke="#0284c7" stroke-width="1"/>
    <rect x="202" y="56" width="76" height="20" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.3"/>
    <text x="240" y="70" text-anchor="middle" font-size="7.5" fill="#1e3a8a">ρc</text>
    <!-- Mantle line -->
    <line x1="15" y1="112" x2="290" y2="112" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="4,2"/>
    <text x="210" y="102" font-size="8.5" font-weight="700" fill="#b91c1c">Mantle (ρm)</text>
    <text x="145" y="128" text-anchor="middle" font-size="8.5" fill="#334155">r = h · ρc / (ρm − ρc)</text>
  </g>
  <!-- Divider -->
  <line x1="340" y1="14" x2="340" y2="142" stroke="#cbd5e1" stroke-width="1"/>
  <!-- Pratt model on right -->
  <g transform="translate(358, 16)">
    <text x="150" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Pratt Model (Depth D constant, ρ varies)</text>
    <rect x="26" y="22" width="78" height="90" fill="#bbf7d0" stroke="#15803d" stroke-width="1.3"/>
    <text x="65" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">ρ1 (low)</text>
    <rect x="114" y="42" width="78" height="70" fill="#86efac" stroke="#15803d" stroke-width="1.3"/>
    <text x="153" y="76" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">ρ2 (med)</text>
    <rect x="202" y="56" width="78" height="56" fill="#4ade80" stroke="#15803d" stroke-width="1.3"/>
    <text x="241" y="84" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">ρ3 (high)</text>
    <line x1="15" y1="112" x2="292" y2="112" stroke="#0f172a" stroke-width="1.6"/>
    <text x="150" y="128" text-anchor="middle" font-size="8.5" fill="#334155">ρ1(D + h) = ρ2 · D  (Level of compensation D)</text>
  </g>
</svg>`, 'Airy explains young mountain belts (Himalayas, Andes) with deep roots; Pratt explains mid-ocean ridges where lateral temperature changes alter density.')}

${bento(
  span(6, F('Airy Mountain Root', '$r = h \\cdot \\dfrac{\\rho_c}{\\rho_m - \\rho_c}$', 'For $\\rho_c=2700, \\rho_m=3300 \\Rightarrow r = 4.5h$')),
  span(6, F('Gravity vs Latitude (Normal)', '$g_p > g_e \\quad (\\Delta g \\approx 0.052\\text{ m/s}^2)$', 'Polar flattening + lower centrifugal force'))
)}
${PTS('Glacial Isostatic Rebound (e.g., Scandinavia)', [
  'After ice-sheet melting, unloading causes <strong>uplift</strong> of the crust and <strong>viscous inflow</strong> of asthenospheric mantle.',
  'Produces <strong>raised beaches</strong> (fossil shorelines above modern sea level) and negative free-air gravity anomalies that gradually decay toward zero.',
])}

<h3 data-sec="Plate Tectonics, Earthquakes & Volcanism">6. Plate Tectonics, Earthquakes &amp; Volcanism</h3>
${C('Earth’s rigid lithosphere (~100 km thick) is broken into ~7 major and several minor plates riding over the ductile asthenosphere. Almost all global seismicity and volcanism concentrate along <strong>active plate boundaries</strong> because differential stress and strain accumulate there until brittle failure releases elastic energy.')}

${MAP('Three Types of Plate Boundaries', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Divergent -->
  <g transform="translate(10, 12)">
    <rect x="0" y="0" width="206" height="114" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
    <text x="103" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Divergent (MOR / Rift)</text>
    <rect x="14" y="54" width="76" height="22" fill="#94a3b8"/>
    <rect x="116" y="54" width="76" height="22" fill="#94a3b8"/>
    <polygon points="88,76 118,76 103,46" fill="#ef4444"/>
    <text x="48" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">←</text>
    <text x="158" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">→</text>
    <text x="103" y="96" text-anchor="middle" font-size="8.2" fill="#334155">Shallow quakes · Basalt</text>
    <text x="103" y="107" text-anchor="middle" font-size="8" fill="#64748b">Normal faults · New crust</text>
  </g>
  <!-- Convergent -->
  <g transform="translate(237, 12)">
    <rect x="0" y="0" width="206" height="114" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
    <text x="103" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Convergent (Subduction)</text>
    <rect x="14" y="48" width="90" height="20" fill="#64748b"/>
    <path d="M 104 48 L 192 48 L 192 68 L 104 68 Z" fill="#a8a29e"/>
    <polygon points="80,68 106,68 138,94 114,94" fill="#64748b"/>
    <polygon points="145,48 153,34 161,48" fill="#dc2626"/>
    <text x="58" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">→</text>
    <text x="152" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">←</text>
    <text x="103" y="96" text-anchor="middle" font-size="8.2" fill="#334155">Shallow to deep (Wadati–Benioff)</text>
    <text x="103" y="107" text-anchor="middle" font-size="8" fill="#64748b">Thrust faults · Andesite/Arcs</text>
  </g>
  <!-- Transform -->
  <g transform="translate(464, 12)">
    <rect x="0" y="0" width="206" height="114" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
    <text x="103" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Transform (Strike-Slip)</text>
    <rect x="14" y="40" width="84" height="22" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
    <rect x="108" y="54" width="84" height="22" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
    <line x1="103" y1="30" x2="103" y2="82" stroke="#15803d" stroke-width="2" stroke-dasharray="3,2"/>
    <text x="56" y="36" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">↑</text>
    <text x="150" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">↓</text>
    <text x="103" y="96" text-anchor="middle" font-size="8.2" fill="#334155">Shallow quakes · Little magma</text>
    <text x="103" y="107" text-anchor="middle" font-size="8" fill="#64748b">San Andreas · Ridge offsets</text>
  </g>
</svg>`, 'Plate-boundary trio: stress regime, fault style, earthquake focal depth, and dominant magma type.')}

${T(['Earthquake / Volcanism Concept', 'Key Relation / Fact'], [
  ['Richter / Local Magnitude ($M_L$)', 'Logarithmic: $+1$ unit in $M$ = $10\\times$ wave amplitude, $\\approx 31.6\\times$ energy ($E$)'],
  ['Energy–Magnitude relation', '$\\log_{10} E = 4.8 + 1.5 M$ (in Joules)'],
  ['Mercalli scale (MMI)', 'Qualitative intensity (I–XII) based on observed damage &amp; shaking'],
  ['Wadati–Benioff zone', 'Dipping plane of shallow→deep earthquakes (to ~670 km) marking subducting slab'],
  ['Volcano types', 'Shield (basalt, low viscosity) · Stratovolcano (andesite, explosive) · Caldera (rhyolite)'],
])}

<h3 data-sec="Geomagnetism & Seafloor Spreading">7. Geomagnetism, GAD Model &amp; Polarity Stripes</h3>
${C('Earth’s main magnetic field is generated by convective motion of liquid Fe–Ni in the outer core (<strong>geodynamo</strong>). Over geological time (&gt;10⁴ yr), the time-averaged field closely approximates a <strong>Geocentric Axial Dipole (GAD)</strong> aligned with the spin axis.')}

${bento(
  span(6, F('GAD Inclination Law', '$\\tan I = 2 \\tan \\phi$', '$I$ = inclination, $\\phi$ = latitude')),
  span(6, F('Seafloor Spreading Rate', '$v = \\dfrac{\\text{distance from ridge}}{\\text{age of anomaly}}$', 'Half-rate per flank; full rate $= 2v$'))
)}

${MAP('Geocentric Axial Dipole (GAD) Field & Magnetic Inclination', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(150, 74)">
    <circle cx="0" cy="0" r="54" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.5"/>
    <line x1="0" y1="-64" x2="0" y2="64" stroke="#334155" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="-64" y1="0" x2="64" y2="0" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <!-- Dipole field lines -->
    <path d="M 0 -54 C -92 -54 -92 54 0 54" fill="none" stroke="#2563eb" stroke-width="1.3"/>
    <path d="M 0 -54 C 92 -54 92 54 0 54" fill="none" stroke="#2563eb" stroke-width="1.3"/>
    <text x="0" y="-66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">N (I = +90°)</text>
    <text x="0" y="72" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">S (I = −90°)</text>
    <text x="72" y="4" text-anchor="start" font-size="8.5" font-weight="700" fill="#0f766e">Equator (I = 0°)</text>
  </g>
  <g transform="translate(360, 24)" font-size="9.2">
    <text x="0" y="0" font-size="11" font-weight="700" fill="#0f172a">Seafloor Magnetic Stripes (Vine–Matthews–Morley)</text>
    <line x1="0" y1="8" x2="300" y2="8" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Stripes -->
    <rect x="0" y="24" width="28" height="28" fill="#1e293b"/>
    <rect x="28" y="24" width="28" height="28" fill="#e2e8f0"/>
    <rect x="56" y="24" width="28" height="28" fill="#1e293b"/>
    <rect x="84" y="24" width="28" height="28" fill="#e2e8f0"/>
    <rect x="112" y="24" width="38" height="28" fill="#dc2626"/>
    <rect x="150" y="24" width="28" height="28" fill="#e2e8f0"/>
    <rect x="178" y="24" width="28" height="28" fill="#1e293b"/>
    <rect x="206" y="24" width="28" height="28" fill="#e2e8f0"/>
    <rect x="234" y="24" width="28" height="28" fill="#1e293b"/>
    <text x="131" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">MOR</text>
    <text x="0" y="68" font-size="8.5" fill="#334155">Symmetrical alternating normal (dark) and reversed (light)</text>
    <text x="0" y="81" font-size="8.5" fill="#334155">stripes prove BOTH: (1) seafloor spreading at mid-ocean</text>
    <text x="0" y="94" font-size="8.5" fill="#334155">ridges AND (2) periodic geomagnetic polarity reversals.</text>
    <text x="0" y="111" font-size="8.5" font-weight="700" fill="#1e3a8a">Thermoremanent magnetization (TRM) locks below Curie T.</text>
  </g>
</svg>`, 'GAD field lines give vertical dip at the poles and horizontal at the equator; symmetric basaltic stripes record seafloor spreading + polarity reversals.')}

<h3 data-sec="Worked examples">Worked examples (JAM GG PYQs)</h3>
${ex('1. Airy Mountain Root (JAM GG 2026 Q53)',
  'A mountain of height $h = 5\\text{ km}$ is in static equilibrium with a crustal block of zero elevation. If $\\rho_c = 2700$ and $\\rho_m = 3300\\text{ kg/m}^3$, find the root thickness $r$ (in km).',
  '$r = h \\cdot \\dfrac{\\rho_c}{\\rho_m - \\rho_c} = 5 \\times \\dfrac{2700}{3300 - 2700} = 5 \\times \\dfrac{2700}{600} = 5 \\times 4.5 = \\mathbf{22.5\\text{ km}}$.'
)}
${ex('2. GAD Magnetic Inclination (JAM GG 2026 Q56)',
  'For a perfect Geocentric Axial Dipole (GAD) model at latitude $\\phi = 30^\\circ\\text{N}$, find the inclination $I$ (in degrees) of a freely suspended magnetic needle.',
  '$\\tan I = 2 \\tan 30^\\circ = 2 \\times \\dfrac{1}{\\sqrt{3}} = 1.1547 \\implies I = \\arctan(1.1547) \\approx \\mathbf{49.1^\\circ \\approx 49^\\circ}$.'
)}
${ex('3. Lithostatic Pressure (JAM GG 2026 Q42)',
  'Calculate the lithostatic pressure at the base of a $35\\text{ km}$ thick continental crust of average density $2.8\\text{ g/cc}$ ($g = 9.8\\text{ m/s}^2$). Express in $\\times 10^8\\text{ Pa}$.',
  'Convert units: $\\rho = 2800\\text{ kg/m}^3$, $z = 35{,}000\\text{ m}$.<br>$P = \\rho g z = 2800 \\times 9.8 \\times 35{,}000 = 9.604 \\times 10^8\\text{ Pa} \\approx \\mathbf{9.6 \\times 10^8\\text{ Pa}}$.'
)}
${ex('4. Radioactive Decay Fraction (JAM GG 2026 Q41)',
  'One mole of a parent nuclide undergoes radioactive decay. Find the fraction of atoms that has decayed after three half-lives.',
  'Remaining fraction $= (1/2)^3 = 1/8 = 0.125$.<br>Fraction decayed $= 1 - 0.125 = \\mathbf{0.875}$.'
)}
${ex('5. Bomb-Carbon Sedimentation Rate (JAM GG 2026 Q57)',
  'In a lake sediment core with uniform sedimentation, the maximum $^{14}\\text{C}$ bomb-carbon peak is at $45\\text{ cm}$ depth. Taking time elapsed since the 1963 bomb spike as $\\sim 45$ years, find the sedimentation rate in mm/yr.',
  '$\\text{Rate} = \\dfrac{45\\text{ cm}}{45\\text{ yr}} = 1\\text{ cm/yr} = \\mathbf{10\\text{ mm/yr}}$.'
)}
${ex('6. Continental Margin Subsidence Rate (JAM GG 2026 Q50)',
  'A coral reef deposit of thickness $3\\text{ km}$ formed at a continental margin since $120\\text{ Ma}$ with no sea-level change. Find the average subsidence rate in mm/yr.',
  '$\\text{Thickness} = 3\\text{ km} = 3 \\times 10^6\\text{ mm}$; $\\text{Time} = 1.2 \\times 10^8\\text{ yr}$.<br>$\\text{Rate} = \\dfrac{3 \\times 10^6}{1.2 \\times 10^8} = \\mathbf{0.025\\text{ mm/yr}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM GG exam', [
  'Convert every density to $\\text{kg/m}^3$ ($\\times 1000$ from g/cc) and depth to meters ($\\times 1000$ from km) before using $P = \\rho g z$.',
  'Memorize the key discontinuity depths: Moho (~35 km), 410 km, 660 km, Gutenberg (2891 km), Lehmann (5150 km), center (6371 km).',
  'Shadow zones: P-wave 103°–142° (refraction); S-wave 103°–180° (liquid outer core).',
  'Check Airy root formula: $r = h \\cdot \\rho_c / (\\rho_m - \\rho_c)$ — typically $4.5h$ to $5h$ for continental mountains.',
  'GAD dipole formula: $\\tan I = 2 \\tan \\phi$. Remember $I$ is positive in Northern Hemisphere, negative in Southern.',
  'In radioactive decay NATs, re-read whether the stem asks for <em>remaining</em> or <em>decayed</em> fraction.',
])}
{{CTA}}`
