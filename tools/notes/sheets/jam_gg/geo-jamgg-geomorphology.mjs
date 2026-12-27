import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM GG revision sheet for Geomorphology: weathering and mass wasting, Davis cycle of erosion, fluvial hydraulics and drainage morphometry, plus glacial, aeolian, karst, and coastal landforms.',
  refs: ['Thornbury — Principles of Geomorphology', 'Huggett — Fundamentals of Geomorphology', 'Savindra Singh — Geomorphology', 'IIT JAM GG PYQs (2016–2026)'],
  scope: 'Weathering & soil, mass wasting, Davis/Penck cycles, open-channel hydraulics, stream ordering & morphometry, drainage patterns, fluvial, glacial, aeolian, karst, and coastal landforms',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '25 questions (14 MCQ, 5 MSQ, 6 NAT)'],
  ['Top Subtopics', 'Rivers & Drainage (10), Landform Processes (9)'],
  ['NAT Focus', 'Froude No., Stream Power, Drainage Density, Wave Speed'],
  ['High-Yield Traps', 'Strahler vs Shreve order, deep vs shallow waves, dune winds'],
])}

${MAP('Big-Picture Concept Map: Geomorphology & Surface Processes', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="gm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="18" width="130" height="44" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="75" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Endogenic Forces</text>
  <text x="75" y="52" text-anchor="middle" font-size="9.5" fill="#78350f">Uplift, Folding, Faulting</text>

  <rect x="10" y="92" width="130" height="44" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="75" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Exogenic Forces</text>
  <text x="75" y="126" text-anchor="middle" font-size="9.5" fill="#1e3a8a">Solar Energy + Gravity</text>

  <line x1="140" y1="40" x2="188" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#gm-arr)"/>
  <line x1="140" y1="114" x2="188" y2="88" stroke="#475569" stroke-width="1.4" marker-end="url(#gm-arr)"/>

  <rect x="192" y="50" width="142" height="54" rx="7" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="263" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Weathering &amp; Soil</text>
  <text x="263" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Physical, Chemical, Bio</text>
  <text x="263" y="99" text-anchor="middle" font-size="9" fill="#64748b">→ Mass Wasting</text>

  <line x1="334" y1="77" x2="372" y2="77" stroke="#475569" stroke-width="1.4" marker-end="url(#gm-arr)"/>

  <rect x="376" y="12" width="148" height="130" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="450" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Geomorphic Agents</text>
  <text x="450" y="49" text-anchor="middle" font-size="9.5" fill="#064e3b">• Fluvial (Rivers &amp; Basins)</text>
  <text x="450" y="67" text-anchor="middle" font-size="9.5" fill="#064e3b">• Glacial (Ice Sheets/Valleys)</text>
  <text x="450" y="85" text-anchor="middle" font-size="9.5" fill="#064e3b">• Aeolian (Wind &amp; Dunes)</text>
  <text x="450" y="103" text-anchor="middle" font-size="9.5" fill="#064e3b">• Karst (Groundwater/CaCO₃)</text>
  <text x="450" y="121" text-anchor="middle" font-size="9.5" fill="#064e3b">• Coastal (Waves &amp; Currents)</text>

  <line x1="524" y1="77" x2="554" y2="77" stroke="#475569" stroke-width="1.4" marker-end="url(#gm-arr)"/>

  <rect x="558" y="42" width="112" height="70" rx="7" fill="#fae8ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="614" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#6b21a8">Landforms</text>
  <text x="614" y="81" text-anchor="middle" font-size="9.5" fill="#581c87">Erosional vs</text>
  <text x="614" y="94" text-anchor="middle" font-size="9.5" fill="#581c87">Depositional</text>
  <text x="614" y="106" text-anchor="middle" font-size="9" fill="#7e22ce">Cycle of Erosion</text>
</svg>`, 'Landscape evolution is driven by the interplay of internal uplift (structure), geomorphic agents (process), and duration (stage).')}

<h3 data-sec="Weathering, Soil & Mass Wasting">1. Weathering, Soil Profile &amp; Mass Wasting</h3>
${C('Weathering is the <strong>in-situ</strong> physical disintegration and chemical decomposition of rock at or near the Earth’s surface, with zero significant transport. Once gravity moves the weathered regolith downslope, the process becomes <strong>mass wasting</strong>.')}
${T(['Type', 'Mechanism &amp; Key Processes', 'Dominant Environment / Example'], [
  ['Physical (Mechanical)', 'Frost wedging (freeze–thaw), thermal expansion/insolation, pressure release (exfoliation/unloading), salt crystal growth, root wedging.', 'Arid, alpine, periglacial; granite domes, talus/scree, tors, bornhardts.'],
  ['Chemical', 'Hydrolysis (feldspars → clay), oxidation (Fe²⁺ → Fe³⁺), carbonation (CaCO₃ + H₂CO₃ → Ca²⁺ + 2HCO₃⁻), dissolution, hydration.', 'Warm, humid tropical/subtropical; saprolite, karst, laterite, spheroidal weathering.'],
  ['Biological', 'Root respiration (CO₂ → H₂CO₃), organic acids (chelation), burrowing organisms, lichen etching.', 'Vegetated soils and forest floors; accelerates both physical and chemical attack.'],
])}
${bento(
  span(6, F('Goldich Stability Series', '$\\text{Olivine} < \\text{Pyroxene} < \\text{Amphibole} < \\text{Biotite} < \\text{K-feldspar} < \\text{Muscovite} < \\text{Quartz}$', 'Least stable → Most stable (mirrors Bowen’s reaction series in reverse).')),
  span(6, F('Weathering-Dominated Landforms', '$\\text{Tors, Exfoliation domes, Saprolite, Inselbergs, Tafoni, Corestones}$', 'High-yield JAM GG MSQ: distinguish from fluvial/glacial erosional forms.')),
)}
${C('<strong>Idealized Soil Profile (Master Horizons):</strong> <strong>O</strong> (organic litter/humus) → <strong>A</strong> (topsoil, dark mineral + humus, zone of eluviation) → <strong>E</strong> (eluviated/leached light zone) → <strong>B</strong> (subsoil, zone of illuviation/accumulation of clay, Fe/Al oxides) → <strong>C</strong> (partially weathered parent material/saprolite) → <strong>R</strong> (unweathered bedrock).')}
${MATRIX(['Mass-Wasting Type', 'Material', 'Motion / Velocity', 'Trigger / Key Feature'], [
  ['Rockfall / Topple', 'Bedrock blocks', 'Free fall / very rapid', 'Steep cliffs, frost wedging; builds talus cones.'],
  ['Rotational Slide (Slump)', 'Cohesive soil/clay', 'Curved listric plane / slow–mod.', 'Backward-tilted head, hummocky toe, concave scarp.'],
  ['Translational Slide', 'Rock/debris along bedding', 'Planar slip / rapid', 'Dip-slope bedding planes, joints, foliation.'],
  ['Debris Flow / Lahar', 'Water-saturated coarse mix', 'Viscous flow / rapid', 'Intense rainfall, volcanic ash (lahar).'],
  ['Earthflow / Mudflow', 'Fine silt–clay + water', 'Fluidized flow / mod.–rapid', 'Unconsolidated clay-rich slopes, arid cloudbursts.'],
  ['Creep / Solifluction', 'Soil / active layer', 'Extremely slow (mm/yr)', 'Freeze–thaw, wet–dry; curved tree trunks, tilted fences.'],
])}
${key('Mass-wasting processes are controlled by the <strong>Factor of Safety</strong>: $FS = \\frac{\\text{Shear strength}}{\\text{Shear stress}}$. Slope failure occurs when $FS &lt; 1$. Water reduces effective normal stress via pore pressure ($\\sigma\' = \\sigma - u$), triggering slides.')}
${trap('In JAM GG MSQs, <em>mass wasting</em> is gravity-driven downslope movement without a fluid transport medium (unlike fluvial/glacial erosion), though water acts as a lubricant and increases shear stress by adding weight.')}

<h3 data-sec="Davis Cycle of Erosion">2. Geomorphic Cycles of Erosion (Davis, Penck &amp; King)</h3>
${C('William Morris Davis (1899) proposed the <strong>Geographical Cycle</strong> where landscapes evolve as a function of <strong>Structure, Process, and Stage</strong> (<em>time</em>). He assumed rapid initial uplift followed by long tectonic stability.')}
${MAP('Davis Cycle of Erosion: Youth → Maturity → Old Age', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Frame -->
  <line x1="45" y1="128" x2="655" y2="128" stroke="#334155" stroke-width="1.3"/>
  <line x1="45" y1="18" x2="45" y2="128" stroke="#334155" stroke-width="1.3"/>
  <text x="16" y="75" text-anchor="middle" font-size="10" font-weight="600" fill="#334155" transform="rotate(-90 16 75)">Elevation</text>
  <!-- Stage dividers -->
  <line x1="200" y1="22" x2="200" y2="128" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <line x1="415" y1="22" x2="415" y2="128" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <!-- Upper curve: divides/interfluves -->
  <path d="M 45 36 Q 115 30 160 28 Q 230 28 310 58 Q 380 86 460 106 Q 550 118 645 120" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <!-- Lower curve: valley floors -->
  <path d="M 45 36 Q 90 88 155 104 Q 250 115 380 120 Q 510 123 645 124" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <!-- Relief double arrow -->
  <line x1="215" y1="36" x2="215" y2="108" stroke="#059669" stroke-width="1.5"/>
  <polygon points="215,32 211,40 219,40" fill="#059669"/>
  <polygon points="215,112 211,104 219,104" fill="#059669"/>
  <text x="223" y="74" font-size="9" font-weight="700" fill="#065f46">Max Relief</text>
  <!-- Labels -->
  <text x="122" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">YOUTH</text>
  <text x="307" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">MATURITY</text>
  <text x="530" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">OLD AGE</text>
  <text x="120" y="23" text-anchor="middle" font-size="8.8" fill="#475569">V-shaped valleys, waterfalls</text>
  <text x="315" y="23" text-anchor="middle" font-size="8.8" fill="#475569">Graded profile, meanders</text>
  <text x="530" y="96" text-anchor="middle" font-size="8.8" fill="#475569">Peneplain + Monadnocks</text>
  <!-- Legend -->
  <line x1="470" y1="30" x2="494" y2="30" stroke="#dc2626" stroke-width="2.2"/>
  <text x="499" y="33" font-size="9" fill="#991b1b">Upper curve (divides)</text>
  <line x1="470" y1="45" x2="494" y2="45" stroke="#2563eb" stroke-width="2.2"/>
  <text x="499" y="48" font-size="9" fill="#1e40af">Lower curve (valley floor)</text>
  <text x="645" y="116" text-anchor="end" font-size="8.2" fill="#475569">Base level</text>
</svg>`, 'Available relief = vertical distance between the upper curve (interfluve summits) and lower curve (valley floors). It peaks at early maturity.')}
${VS('Davis vs Penck vs King Models',
  ['<strong>Davis (Slope Decline):</strong> Rapid uplift → tectonic standstill. Upper slopes flatten downward; end-product is a <strong>peneplain</strong> with residual <strong>monadnocks</strong>.'],
  ['<strong>Penck (Slope Replacement):</strong> Uplift and denudation are simultaneous (<em>aufsteigende, gleichförmige, absteigende</em>). Lower slopes replace steeper ones. <strong>King (Pediplanation):</strong> Parallel retreat of scarp faces in semi-arid climates produces a <strong>pediplain</strong> with <strong>inselbergs/bornhardts</strong>.'],
)}

<h3 data-sec="Fluvial Hydraulics & Transport">3. Fluvial Hydraulics, Stream Power &amp; Sediment Transport</h3>
${C('Open-channel flow dominates JAM GG NAT questions. Know the exact definitions of Froude number, Reynolds number, discharge continuity, and stream power—and watch units carefully.')}
${bento(
  span(6, F('Froude Number (Flow Regime)', '$Fr = \\dfrac{V}{\\sqrt{g\\,d}}$', '$Fr &lt; 1$ subcritical; $Fr = 1$ critical; $Fr &gt; 1$ supercritical. $d$ = mean depth.')),
  span(6, F('Discharge &amp; Continuity', '$Q = A \\cdot V = w \\cdot d \\cdot V$', 'Units: $\\text{m}^3/\\text{s}$. Constant along steady reach without tributaries.')),
  span(6, F('Total Stream Power', '$\\Omega = \\rho g Q S$', 'Watts per metre ($\\text{W/m}$). $S = \\Delta h / \\Delta L$ (dimensionless slope).')),
  span(6, F('Specific Stream Power', '$\\omega = \\dfrac{\\Omega}{w} = \\dfrac{\\rho g Q S}{w}$', 'Units: $\\text{W/m}^2$. Controls channel incision &amp; bedload capacity.')),
  span(6, F('Reynolds Number', '$Re = \\dfrac{\\rho V R_h}{\\mu} = \\dfrac{V R_h}{\\nu}$', '$Re &lt; 500$ laminar; $Re &gt; 2000$ turbulent (open channels).')),
  span(6, F('Manning’s Velocity', '$V = \\dfrac{1}{n} R_h^{2/3} S^{1/2}$', '$R_h = A/P$ (hydraulic radius); $n$ = Manning roughness coeff.')),
)}
${C('<strong>Sediment Transport Mechanisms in Rivers:</strong>')}
${PTS('Load Types (JAM GG PYQ Favorite)', [
  '<strong>Bedload (traction load):</strong> moves along the bed by <em>rolling, sliding (creep), and saltation</em> (bouncing hops). <em>Suspension</em> and <em>solution</em> are NOT bedload mechanisms.',
  '<strong>Suspended load:</strong> fine silt and clay held in the water column by upward turbulent eddies.',
  '<strong>Dissolved load:</strong> ions ($\\text{Ca}^{2+}, \\text{HCO}_3^-, \\text{Na}^+, \\text{SiO}_2$) transported in chemical solution.',
])}
${MAP('Hjulström Curve: Erosion, Transport & Deposition Thresholds', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="65" y="18" width="560" height="106" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <!-- Axes -->
  <line x1="65" y1="124" x2="625" y2="124" stroke="#334155" stroke-width="1.3"/>
  <line x1="65" y1="18" x2="65" y2="124" stroke="#334155" stroke-width="1.3"/>
  <!-- Shaded regions -->
  <path d="M 65 42 Q 160 66 260 88 Q 350 92 440 72 Q 540 48 625 28 L 625 18 L 65 18 Z" fill="#fee2e2" opacity="0.65"/>
  <path d="M 65 42 Q 160 66 260 88 Q 350 92 440 72 Q 540 48 625 28 L 625 58 Q 520 76 410 96 Q 290 112 160 120 L 65 123 Z" fill="#fef9c3" opacity="0.65"/>
  <path d="M 65 123 L 160 120 Q 290 112 410 96 Q 520 76 625 58 L 625 124 Z" fill="#dbeafe" opacity="0.65"/>
  <!-- Curves -->
  <path d="M 65 42 Q 160 66 260 88 Q 350 92 440 72 Q 540 48 625 28" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <path d="M 160 120 Q 290 112 410 96 Q 520 76 625 58" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <!-- Zone labels -->
  <text x="345" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">EROSION</text>
  <text x="360" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">TRANSPORT</text>
  <text x="495" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">DEPOSITION</text>
  <!-- Minimum erosion velocity callout -->
  <circle cx="290" cy="90" r="4" fill="#dc2626"/>
  <text x="290" y="79" text-anchor="middle" font-size="8.5" font-weight="600" fill="#7f1d1d">Min ~0.2 m/s (fine sand)</text>
  <!-- X-axis grain sizes -->
  <text x="115" y="139" text-anchor="middle" font-size="9.5" fill="#334155">Clay</text>
  <text x="215" y="139" text-anchor="middle" font-size="9.5" fill="#334155">Silt</text>
  <text x="345" y="139" text-anchor="middle" font-size="9.5" fill="#334155">Sand</text>
  <text x="495" y="139" text-anchor="middle" font-size="9.5" fill="#334155">Gravel / Pebble</text>
  <text x="595" y="139" text-anchor="middle" font-size="9.5" fill="#334155">Boulder</text>
  <text x="345" y="151" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">Particle Diameter (log scale) →</text>
  <text x="22" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569" transform="rotate(-90 22 72)">Flow Velocity (log)</text>
</svg>`, 'Cohesive clay requires unexpectedly HIGH velocity to erode because of electrostatic inter-particle attraction, even though it stays in suspension at very low speeds.')}

<h3 data-sec="Drainage Patterns, Stream Order & Morphometry">4. Drainage Patterns, Stream Order &amp; Basin Morphometry</h3>
${C('Drainage patterns act as a direct window into underlying <strong>lithology, geological structure, and slope</strong>.')}
${MAP('Four Classic Drainage Patterns (Plan View)', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Panel 1: Dendritic -->
  <rect x="8" y="8" width="155" height="106" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <path d="M 85 104 L 85 20 M 85 84 L 50 54 M 85 72 L 122 44 M 85 52 L 58 28 M 68 70 L 42 74 M 103 58 L 130 62" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>
  <text x="85" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Dendritic</text>
  <text x="85" y="139" text-anchor="middle" font-size="8.2" fill="#475569">Uniform rock / flat</text>

  <!-- Panel 2: Trellis -->
  <rect x="178" y="8" width="155" height="106" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <path d="M 205 104 L 205 18 M 255 104 L 255 18 M 305 104 L 305 18 M 192 42 L 320 42 M 192 78 L 320 78" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>
  <text x="255" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Trellis</text>
  <text x="255" y="139" text-anchor="middle" font-size="8.2" fill="#475569">Folded beds / ridges</text>

  <!-- Panel 3: Radial -->
  <rect x="348" y="8" width="155" height="106" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="425" cy="61" r="10" fill="none" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <path d="M 425 51 L 425 18 M 425 71 L 425 104 M 415 61 L 368 61 M 435 61 L 482 61 M 418 54 L 385 25 M 432 54 L 465 25 M 418 68 L 385 97 M 432 68 L 465 97" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>
  <text x="425" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Radial</text>
  <text x="425" y="139" text-anchor="middle" font-size="8.2" fill="#475569">Volcano / structural dome</text>

  <!-- Panel 4: Annular / Rectangular -->
  <rect x="518" y="8" width="154" height="106" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="595" cy="61" r="34" fill="none" stroke="#1d4ed8" stroke-width="1.9"/>
  <circle cx="595" cy="61" r="20" fill="none" stroke="#1d4ed8" stroke-width="1.9"/>
  <path d="M 595 27 L 595 16 M 629 61 L 642 61 M 595 81 L 595 95 M 575 61 L 561 61" fill="none" stroke="#1d4ed8" stroke-width="1.9" stroke-linecap="round"/>
  <text x="595" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Annular</text>
  <text x="595" y="139" text-anchor="middle" font-size="8.2" fill="#475569">Circular segments / dome</text>
</svg>`, 'Also know: <strong>Rectangular</strong> (orthogonal joints/faults), <strong>Centripetal</strong> (inward into basin/playa), <strong>Parallel</strong> (steep uniform slope), and <strong>Deranged</strong> (glaciated irregular terrain).')}
${MAP('Strahler vs Shreve Stream Ordering', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Strahler -->
  <rect x="12" y="8" width="320" height="110" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="172" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Strahler Ordering (JAM GG Standard)</text>
  <line x1="70" y1="42" x2="115" y2="62" stroke="#1d4ed8" stroke-width="1.8"/>
  <line x1="70" y1="82" x2="115" y2="62" stroke="#1d4ed8" stroke-width="1.8"/>
  <line x1="115" y1="62" x2="185" y2="62" stroke="#1d4ed8" stroke-width="2.6"/>
  <line x1="145" y1="98" x2="185" y2="62" stroke="#1d4ed8" stroke-width="1.8"/>
  <line x1="185" y1="62" x2="255" y2="62" stroke="#1d4ed8" stroke-width="2.6"/>
  <line x1="255" y1="38" x2="255" y2="62" stroke="#1d4ed8" stroke-width="1.8"/>
  <line x1="255" y1="62" x2="310" y2="62" stroke="#059669" stroke-width="2.8"/>
  <text x="64" y="42" text-anchor="end" font-size="10" font-weight="700" fill="#1e40af">1</text>
  <text x="64" y="86" text-anchor="end" font-size="10" font-weight="700" fill="#1e40af">1</text>
  <text x="148" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">2</text>
  <text x="138" y="103" text-anchor="end" font-size="10" font-weight="700" fill="#1e40af">1</text>
  <text x="218" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">2</text>
  <text x="263" y="44" font-size="10" font-weight="700" fill="#1e40af">1</text>
  <text x="282" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">2</text>
  <text x="172" y="109" text-anchor="middle" font-size="8.6" fill="#475569">Rule: k + k → k+1 ; k + j (j &lt; k) → k</text>

  <!-- Shreve -->
  <rect x="348" y="8" width="320" height="110" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="508" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Shreve Magnitude (Additive)</text>
  <line x1="406" y1="42" x2="451" y2="62" stroke="#9333ea" stroke-width="1.8"/>
  <line x1="406" y1="82" x2="451" y2="62" stroke="#9333ea" stroke-width="1.8"/>
  <line x1="451" y1="62" x2="521" y2="62" stroke="#9333ea" stroke-width="2.6"/>
  <line x1="481" y1="98" x2="521" y2="62" stroke="#9333ea" stroke-width="1.8"/>
  <line x1="521" y1="62" x2="591" y2="62" stroke="#9333ea" stroke-width="2.8"/>
  <line x1="591" y1="38" x2="591" y2="62" stroke="#9333ea" stroke-width="1.8"/>
  <line x1="591" y1="62" x2="646" y2="62" stroke="#c026d3" stroke-width="3.2"/>
  <text x="400" y="42" text-anchor="end" font-size="10" font-weight="700" fill="#6b21a8">1</text>
  <text x="400" y="86" text-anchor="end" font-size="10" font-weight="700" fill="#6b21a8">1</text>
  <text x="484" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#6b21a8">2</text>
  <text x="474" y="103" text-anchor="end" font-size="10" font-weight="700" fill="#6b21a8">1</text>
  <text x="554" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#6b21a8">3</text>
  <text x="599" y="44" font-size="10" font-weight="700" fill="#6b21a8">1</text>
  <text x="618" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#a21caf">4</text>
  <text x="508" y="109" text-anchor="middle" font-size="8.6" fill="#475569">Rule: m₁ + m₂ → m₁ + m₂ (total sources)</text>
</svg>`, 'In Strahler ordering, a 1st-order tributary joining a 2nd-order stream does NOT raise the order—only two equal-order streams increase the order by 1.')}
${bento(
  span(6, F('Drainage Density ($D_d$)', '$D_d = \\dfrac{\\sum L_u}{A}$', 'Units: $\\text{km}^{-1}$. High $D_d$ = impermeable rock, sparse vegetation, steep slope, high runoff.')),
  span(6, F('Bifurcation Ratio ($R_b$)', '$R_b = \\dfrac{N_u}{N_{u+1}}$', 'Usually 3–5 in uniform rocks. Higher $R_b$ indicates strong structural control.')),
  span(6, F('Stream Frequency ($F_s$)', '$F_s = \\dfrac{\\sum N_u}{A}$', 'Number of stream segments per unit basin area ($\\text{km}^{-2}$).')),
  span(6, F('Relief Ratio &amp; Elongation', '$R_h = \\dfrac{H}{L_b}, \\quad R_e = \\dfrac{2\\sqrt{A/\\pi}}{L_b}$', '$R_e \\approx 1$ circular basin (high peak flood); low $R_e$ elongated basin.')),
)}

<h3 data-sec="Fluvial, Glacial, Aeolian, Karst & Coastal Landforms">5. Landforms by Geomorphic Agent (Erosional vs Depositional)</h3>
${C('Matching landforms to their geomorphic agent and distinguishing <strong>erosional</strong> from <strong>depositional</strong> features is one of the most repeated MCQ themes in JAM GG.')}
${MATRIX(['Agent', 'Key Erosional Landforms', 'Key Depositional Landforms'], [
  ['Fluvial (Rivers)', 'V-shaped valley, gorge/canyon, waterfall, pothole, plunge pool, river terrace (paired/unpaired), entrenched meander, pediment.', 'Alluvial fan, bajada, point bar, natural levee, oxbow lake, floodplain, braided bar, delta (arcuate, bird’s-foot, cuspate).'],
  ['Glacial (Ice)', 'Cirque (corrie), arête, horn (pyramidal peak), U-shaped valley (trough), hanging valley, fjord, roche moutonnée, striations, glacial polish.', 'Moraines (lateral, medial, terminal, recessional, ground), drumlin (inverted spoon), esker (sinuous ridge), kame, kettle, outwash plain (sandur), erratic.'],
  ['Aeolian (Wind)', 'Yardang, zeugen, mushroom rock (pedestal), ventifact / dreikanter, deflation hollow (blowout), desert pavement (reg/serir), inselberg.', 'Dunes (barchan, transverse, longitudinal/seif, star, parabolic, reversing), loess plateau, sand sheet, ripples.'],
  ['Karst (Groundwater)', 'Lapies (karren), sinkhole (doline), uvala, polje, ponor (swallow hole), blind valley, natural bridge, limestone cave/cavern.', 'Speleothems: stalactite (ceiling), stalagmite (floor), column/pillar, flowstone, travertine, tufa.'],
  ['Coastal (Waves)', 'Wave-cut cliff, wave-cut notch, wave-cut platform, sea cave, sea arch, sea stack, stump, headland.', 'Beach, berm, spit, tombolo, barrier bar/island, baymouth bar, lagoon, cuspate foreland.'],
])}
${MAP('Aeolian Dune Types & Wind Regimes', `<svg viewBox="0 0 680 126" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Barchan -->
  <rect x="8" y="8" width="156" height="110" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
  <path d="M 38 78 Q 86 24 134 78 Q 86 58 38 78 Z" fill="#f59e0b" opacity="0.8"/>
  <text x="86" y="34" text-anchor="middle" font-size="8.5" fill="#78350f">Wind →</text>
  <text x="86" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Barchan</text>
  <text x="86" y="108" text-anchor="middle" font-size="8" fill="#92400e">1-way wind; low sand</text>

  <!-- Transverse -->
  <rect x="178" y="8" width="156" height="110" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
  <path d="M 198 38 Q 256 28 314 38 M 198 58 Q 256 48 314 58 M 198 78 Q 256 68 314 78" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
  <text x="256" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Transverse</text>
  <text x="256" y="108" text-anchor="middle" font-size="8" fill="#92400e">1-way wind; abundant sand</text>

  <!-- Longitudinal / Seif -->
  <rect x="348" y="8" width="156" height="110" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
  <path d="M 378 26 L 378 80 M 414 26 L 414 80 M 450 26 L 450 80 M 486 26 L 486 80" fill="none" stroke="#d97706" stroke-width="4.5" stroke-linecap="round"/>
  <text x="426" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Longitudinal (Seif)</text>
  <text x="426" y="108" text-anchor="middle" font-size="8" fill="#92400e">Bidirectional / oblique wind</text>

  <!-- Star -->
  <rect x="518" y="8" width="154" height="110" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
  <path d="M 595 54 L 595 22 M 595 54 L 626 42 M 595 54 L 615 78 M 595 54 L 570 76 M 595 54 L 562 40" fill="none" stroke="#d97706" stroke-width="4.2" stroke-linecap="round"/>
  <text x="595" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Star Dune</text>
  <text x="595" y="108" text-anchor="middle" font-size="8" fill="#92400e">Multi-directional winds</text>
</svg>`, 'For <strong>reversing dunes</strong>: winds of similar intensity blow in nearly opposite directions in alternate seasons. For <strong>parabolic dunes</strong>: horns point <em>upwind</em> (anchored by vegetation), opposite to barchans.')}

<h3 data-sec="Coastal Wave Mechanics">6. Coastal Wave Mechanics</h3>
${bento(
  span(6, F('Deep-Water Wave ($h &gt; \\lambda/2$)', '$c = \\sqrt{\\dfrac{g\\lambda}{2\\pi}} = \\dfrac{g T}{2\\pi}$', 'Speed depends on wavelength $\\lambda$ (or period $T$), NOT water depth $h$.')),
  span(6, F('Shallow-Water Wave ($h &lt; \\lambda/20$)', '$c = \\sqrt{g\\,h}$', 'Speed depends ONLY on water depth $h$. Waves refract toward headlands.')),
  span(12, F('General Dispersion Relation (Intermediate Depth)', '$c = \\sqrt{\\dfrac{g\\lambda}{2\\pi} \\tanh\\!\\left(\\dfrac{2\\pi h}{\\lambda}\\right)}$', 'Always check $h/\\lambda$ first! If $h/\\lambda = 0.375$ (intermediate), use the $\\tanh$ formula.')),
)}
${trap('In JAM GG 2023 Q43 ($\\lambda = 200\\text{ m}, h = 75\\text{ m}$), $h/\\lambda = 0.375$, which is between $0.05$ and $0.5$! Using the deep-water formula gives $17.84\\text{ m/s}$ (accepted range $17.5$–$18.0\\text{ m/s}$), because $\\tanh(2\\pi \\times 0.375) = \\tanh(2.356) \\approx 0.982$, giving $\\sqrt{0.982} \\times 17.84 = 17.68\\text{ m/s}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Froude Number & Open-Channel Velocity (JAM GG 2024 Q47, NAT)',
  'The mean flow velocity of water in an open channel having an average depth of $0.2\\text{ m}$, and with Froude Number $4$, is ___ $\\text{m/s}$. (Use $g = 9.8\\text{ m s}^{-2}$)',
  '$Fr = \\dfrac{V}{\\sqrt{g\\,d}} \\implies V = Fr\\sqrt{g\\,d} = 4\\sqrt{9.8 \\times 0.2} = 4\\sqrt{1.96} = 4 \\times 1.4 = \\mathbf{5.6\\text{ m/s}}$.')}

${ex('2. Drainage Density & Basin Area (JAM GG 2022 Q42, NAT)',
  'Within a 4th-order drainage basin, the total lengths of the 1st, 2nd, 3rd, and 4th order streams are $10.5$, $7.5$, $5.5$, and $1.5\\text{ km}$, respectively. If $D_d = 0.5\\text{ km}^{-1}$, find the basin area in $\\text{km}^2$.',
  'Total stream length: $\\sum L = 10.5 + 7.5 + 5.5 + 1.5 = 25\\text{ km}$.<br/>$D_d = \\dfrac{\\sum L}{A} \\implies A = \\dfrac{25}{0.5} = \\mathbf{50\\text{ km}^2}$.')}

${ex('3. Ocean Wave Velocity (JAM GG 2023 Q43, NAT)',
  'An ocean wave with wavelength $\\lambda = 200\\text{ m}$ approaches the coast. If water depth $h = 75\\text{ m}$, find wave velocity $c$ in $\\text{m/s}$ ($g = 10\\text{ m/s}^2$).',
  'Check $h/\\lambda = 75/200 = 0.375$ (intermediate, close to deep water).<br/>$c = \\sqrt{\\dfrac{g\\lambda}{2\\pi}\\tanh\\!\\left(\\dfrac{2\\pi h}{\\lambda}\\right)} = \\sqrt{\\dfrac{10\\times 200}{6.283}\\tanh(2.356)} = \\sqrt{318.3 \\times 0.982} = \\mathbf{17.68\\text{ m/s}}$ (accepted: $17.5$–$18.0$).')}

${ex('4. Stream Power Ratio (JAM GG 2023 Q52, NAT)',
  'If average discharge increases from $Q_{AB} = 200\\text{ m}^3/\\text{s}$ to $Q_{CD} = 300\\text{ m}^3/\\text{s}$, and slope decreases by a factor of $0.5$ between reach AB and reach CD, by what factor does stream power change?',
  '$\\Omega = \\rho g Q S \\implies \\dfrac{\\Omega_{CD}}{\\Omega_{AB}} = \\dfrac{Q_{CD}}{Q_{AB}} \\cdot \\dfrac{S_{CD}}{S_{AB}} = \\dfrac{300}{200} \\times 0.5 = 1.5 \\times 0.5 = \\mathbf{0.75}$.')}

${ex('5. Reversing Dunes (JAM GG 2026 Q24, MCQ)',
  'In an arid environment, winds of similar intensity blow in nearly opposite directions in alternate seasons. Which dune type is most likely to form?',
  'Winds of equal strength from nearly opposite directions push the dune crest back and forth seasonally, producing a <strong>reversing dune</strong>.')}

${ex('6. Landform–Environment Matching (JAM GG 2024 Q17, MCQ)',
  'Match: P. Dreikanter, Q. Cirque, R. Natural levee, S. Berm with: 1. Glacial, 2. Beach, 3. Eolian, 4. Fluvial.',
  '<strong>P–3</strong> (dreikanter = 3-faceted wind-abraded ventifact), <strong>Q–1</strong> (cirque = glacial bowl), <strong>R–4</strong> (natural levee = fluvial overbank ridge), <strong>S–2</strong> (berm = horizontal beach platform).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM GG Exam', [
  'Always check $h/\\lambda$ before picking deep ($\\sqrt{g\\lambda/2\\pi}$), shallow ($\\sqrt{gh}$), or intermediate wave speed.',
  'In Strahler stream ordering, only <em>equal-order</em> junctions increment order ($k + k \\to k+1$).',
  'Bedload = traction (rolling, sliding) + saltation. Suspension and solution are NOT bedload.',
  'High drainage density ($D_d$) = impermeable bedrock, sparse vegetation, steep slope, high runoff.',
  'Remember reversing dunes (opposite seasonal winds), barchans (unidirectional, horns downwind), parabolic (horns upwind).',
  'Goldich stability series is the exact reverse of Bowen’s reaction series: olivine weathers fastest, quartz slowest.',
])}
{{CTA}}`
