import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Civil revision sheet covering stones, bricks, lime, cement, mortar, concrete, timber, paints, steel, and bitumen with IS codes, Bogue curves, and PYQ traps.',
  refs: ['IS 1077 / IS 3495 (Bricks)', 'IS 269 / IS 4031 (Cement)', 'IS 1121 (Stones)', 'IS 456:2000 (Concrete)', 'SSC JE PYQs 2017–2024'],
  scope: 'bricks-and-stones (328 PYQs) · cement-and-mortar (48 PYQs) · timber-paints-and-misc (27 PYQs) · construction-management (16 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['419 PYQs', 'Bricks & stones dominate (~78%), followed by cement/mortar (~11%), timber/paints (~6%), and management (~4%).'],
  ['IS Limits', 'Exact cutoffs decide marks: brick absorption, OPC initial/final setting time, Le-Chatelier expansion, granite strength.'],
  ['Traps', 'Nominal (20×10×10) vs standard (19×9×9) brick, initial ≥ 30 min (not ≤ 30 min), sapwood vs heartwood, drier vs vehicle.'],
])}

${MAP('Building Materials Concept Map', `
<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Building Materials Concept Map">
  <defs>
    <marker id="bm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Building Materials</text>
  <line x1="340" y1="42" x2="340" y2="58" stroke="#475569" stroke-width="1.4"/>
  <line x1="70" y1="58" x2="610" y2="58" stroke="#475569" stroke-width="1.4"/>
  <line x1="70" y1="58" x2="70" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#bm-arr)"/>
  <line x1="205" y1="58" x2="205" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#bm-arr)"/>
  <line x1="340" y1="58" x2="340" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#bm-arr)"/>
  <line x1="475" y1="58" x2="475" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#bm-arr)"/>
  <line x1="610" y1="58" x2="610" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#bm-arr)"/>
  <rect x="10" y="76" width="120" height="50" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="70" y="96" text-anchor="middle" fill="#0c4a6e" font-size="10.5" font-weight="700">Stones</text>
  <text x="70" y="112" text-anchor="middle" fill="#0369a1" font-size="8.5">Rocks · IS 1121</text>
  <rect x="145" y="76" width="120" height="50" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="205" y="96" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="700">Bricks</text>
  <text x="205" y="112" text-anchor="middle" fill="#b45309" font-size="8.5">Clay · Tests · Classes</text>
  <rect x="280" y="76" width="120" height="50" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="340" y="96" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Lime &amp; Cement</text>
  <text x="340" y="112" text-anchor="middle" fill="#15803d" font-size="8.5">Bogue · OPC/PPC</text>
  <rect x="415" y="76" width="120" height="50" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="475" y="96" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="700">Mortar &amp; Concrete</text>
  <text x="475" y="112" text-anchor="middle" fill="#6d28d9" font-size="8.5">w/c · Slump · Grades</text>
  <rect x="550" y="76" width="120" height="50" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
  <text x="610" y="96" text-anchor="middle" fill="#881337" font-size="10.5" font-weight="700">Timber &amp; Misc</text>
  <text x="610" y="112" text-anchor="middle" fill="#be123c" font-size="8.5">Paints · Steel · Bitumen</text>
</svg>`, 'High-weightage revision map aligned to 419 SSC JE Civil PYQs (2017–2024).')}

<h3 data-sec="Building Stones">1. Building Stones</h3>
${C('Rocks are classified <b>geologically</b> (igneous, sedimentary, metamorphic), <b>physically</b> (stratified, unstratified, foliated), and <b>chemically</b> (siliceous, argillaceous, calcareous). Good building stone has crushing strength ≥ 100 MPa (structural granite per IS 1121 Part 1 ≥ 100 MPa), water absorption ≤ 5%, and specific gravity ≥ 2.7.')}
${T(
  ['Rock Type', 'Examples', 'Key Metamorphic Pair / Note'],
  [
    ['<b>Igneous</b> (Unstratified)', 'Granite, Basalt, Trap, Gabbro, Peridotite, Diorite', 'Granite → <b>Gneiss</b>; Basalt → Schist'],
    ['<b>Sedimentary</b> (Stratified)', 'Sandstone, Limestone, Shale, Gypsum, Laterite', 'Sandstone → <b>Quartzite</b>; Limestone → <b>Marble</b>; Shale → <b>Slate</b>'],
    ['<b>Metamorphic</b> (Foliated)', 'Gneiss, Schist, Slate, Marble, Quartzite', 'High strength &amp; durability; Slate used for roofing'],
    ['<b>Calcareous</b>', 'Limestone, Marble, Dolomite (CaMg(CO<sub>3</sub>)<sub>2</sub>)', 'Dominated by lime / calcium carbonate'],
    ['<b>Siliceous / Argillaceous</b>', 'Granite, Quartzite / Slate, Laterite', 'Siliceous resists acids; Argillaceous resists fire'],
  ]
)}
${bento(
  span(6, F('Stone Tests (IS 1121)', '$\\text{Absorption} \\le 5\\%$ &nbsp;|&nbsp; $\\text{Attrition} \\le 2\\%$', 'Deval attrition test for wear; Dorry for hardness.')),
  span(6, F('Toughness Index', '$\\text{High} > 19$ &nbsp;|&nbsp; $\\text{Good} = 13\\text{–}19$', 'Page impact test; < 13 is brittle/low toughness.'))
)}
${key('<b>Smith\'s test</b> checks soluble/muddy matter in stone; <b>Acid test</b> (1% HCl) checks weather resistance; <b>Brard\'s test</b> checks frost resistance.')}
${trap('<b>Peridotite</b> is an <b>igneous</b> rock (not sedimentary), and <b>Diatomite</b> is a <b>sedimentary</b> rock (not metamorphic). <b>Dolomite</b> is calcium magnesium carbonate.')}

<h3 data-sec="Bricks: Dimensions, Composition & Tests">2. Bricks: Dimensions, Composition &amp; Tests</h3>
${C('Standard modular brick size is <b>19 × 9 × 9 cm</b>; nominal (with 1 cm mortar joint) is <b>20 × 10 × 10 cm</b>. Conventional brick size is 23 × 11.4 × 7.6 cm. Around <b>500 bricks</b> are required per 1 m³ of brick masonry.')}
${T(
  ['Ingredient', '% Content', 'Role / Excess Effect'],
  [
    ['<b>Silica</b> (SiO<sub>2</sub>)', '50–60%', 'Prevents cracking, shrinking, warping. Excess → brittle.'],
    ['<b>Alumina</b> (Al<sub>2</sub>O<sub>3</sub>)', '20–30%', 'Imparts plasticity for moulding. Excess → shrinks &amp; warps on drying.'],
    ['<b>Lime</b> (CaO)', '≤ 5%', 'Prevents shrinkage &amp; acts as flux. Excess → melts/distorts shape.'],
    ['<b>Iron Oxide</b> (Fe<sub>2</sub>O<sub>3</sub>)', '5–6%', 'Red colour &amp; strength. Excess → dark blue/blackish.'],
    ['<b>Magnesia</b> (MgO)', '&lt; 1%', 'Yellow tint &amp; reduces shrinkage. Excess → decay.'],
  ]
)}
${T(
  ['Brick Class', 'Min. Comp. Strength', 'Max. Water Absorption (24 hr)', 'Typical Use'],
  [
    ['<b>1st Class</b>', '10.5 MPa (105 kg/cm²)', '20% of dry weight', 'Superior, exposed brickwork'],
    ['<b>2nd Class</b>', '7.0 MPa (70 kg/cm²)', '22% of dry weight', 'Ordinary masonry, plastered'],
    ['<b>3rd Class</b>', '3.5 MPa (35 kg/cm²)', '25% of dry weight', 'Temporary, low-load structures'],
    ['<b>4th Class</b> (Jhama)', 'Over-burnt, distorted', '—', 'Aggregate in foundations/roads'],
  ]
)}
${bento(
  span(4, F('Hardness Test', 'Scratch with fingernail', 'No impression on good brick.')),
  span(4, F('Efflorescence', '$\\text{Slight} \\le 10\\%$ area', 'White salt deposit (alkalis).')),
  span(4, F('Soundness Test', 'Strike two bricks', 'Clear metallic ringing sound.'))
)}
${trap('<b>Harmful ingredients:</b> Alkalis cause <b>efflorescence</b>; pebbles cause uneven firing/cracking; limestone nodules (kankar) cause spalling after slaking; iron pyrites crystallize and disintegrate the brick.')}

<h3 data-sec="Lime & Cement">3. Lime &amp; Cement</h3>
${C('<b>Fat lime</b> (≥ 95% CaO) slakes vigorously with 2–3× volume expansion — used for whitewashing and plaster. <b>Hydraulic lime</b> contains 5–30% clay and sets under water. Ordinary Portland Cement (OPC) is manufactured by burning calcareous (lime) and argillaceous (clay) materials at ~1400–1500 °C to form clinker, ground with <b>3–4% gypsum</b> (CaSO<sub>4</sub>·2H<sub>2</sub>O) to retard flash setting.')}
${T(
  ['Bogue Compound', 'Formula', 'Approx %', 'Key Property &amp; Heat of Hydration'],
  [
    ['<b>Tricalcium Silicate</b> (Alite)', 'C<sub>3</sub>S', '40–55%', '<b>Early strength</b> (7–28 days); ~500 J/g'],
    ['<b>Dicalcium Silicate</b> (Belite)', 'C<sub>2</sub>S', '20–30%', '<b>Ultimate strength</b> (after 28 days); lowest heat (~260 J/g)'],
    ['<b>Tricalcium Aluminate</b> (Celite)', 'C<sub>3</sub>A', '8–12%', '<b>Flash set</b>; highest heat (~865 J/g); least sulfate resistance'],
    ['<b>Tetracalcium Aluminoferrite</b>', 'C<sub>4</sub>AF', '8–10%', 'Grey colour; poor cementing value; ~420 J/g'],
  ]
)}

${MAP('Bogue Compounds: Strength vs. Time & Heat of Hydration', `
<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bogue Compounds Strength Development Curve">
  <defs>
    <marker id="bg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="60" y1="145" x2="640" y2="145" stroke="#334155" stroke-width="1.5" marker-end="url(#bg-arr)"/>
  <line x1="60" y1="145" x2="60" y2="15" stroke="#334155" stroke-width="1.5" marker-end="url(#bg-arr)"/>
  <text x="350" y="168" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Time (days)</text>
  <text x="18" y="80" text-anchor="middle" fill="#334155" font-size="10" font-weight="600" transform="rotate(-90 18 80)">Relative Strength</text>
  <!-- Ticks -->
  <text x="115" y="158" text-anchor="middle" fill="#64748b" font-size="8.5">1</text>
  <text x="200" y="158" text-anchor="middle" fill="#64748b" font-size="8.5">7</text>
  <text x="320" y="158" text-anchor="middle" fill="#64748b" font-size="8.5">28</text>
  <text x="460" y="158" text-anchor="middle" fill="#64748b" font-size="8.5">90</text>
  <text x="600" y="158" text-anchor="middle" fill="#64748b" font-size="8.5">365</text>
  <!-- Gridlines -->
  <line x1="200" y1="145" x2="200" y2="25" stroke="#e2e8f0" stroke-dasharray="3 3"/>
  <line x1="320" y1="145" x2="320" y2="25" stroke="#e2e8f0" stroke-dasharray="3 3"/>
  <!-- Curves -->
  <path d="M 60 145 Q 110 85 200 58 T 610 38" fill="none" stroke="#0284c7" stroke-width="2.4"/>
  <path d="M 60 145 Q 160 135 320 96 T 610 42" fill="none" stroke="#16a34a" stroke-width="2.4"/>
  <path d="M 60 145 Q 90 120 140 116 L 610 114" fill="none" stroke="#e11d48" stroke-width="2.0" stroke-dasharray="5 3"/>
  <path d="M 60 145 Q 100 134 180 132 L 610 130" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
  <!-- Labels -->
  <text x="235" y="47" fill="#0284c7" font-size="9.5" font-weight="700">C3S (Early strength, 500 J/g)</text>
  <text x="380" y="83" fill="#16a34a" font-size="9.5" font-weight="700">C2S (Ultimate strength, 260 J/g)</text>
  <text x="415" y="109" fill="#e11d48" font-size="9" font-weight="700">C3A (Flash set, 865 J/g)</text>
  <text x="440" y="127" fill="#64748b" font-size="9" font-weight="600">C4AF (420 J/g)</text>
</svg>`, 'Relative compressive strength contribution of Bogue compounds over curing time. Heat order: C3A > C3S > C4AF > C2S.')}

${T(
  ['Cement Test (IS 4031)', 'Apparatus', 'IS Specification (OPC)'],
  [
    ['<b>Standard Consistency</b>', 'Vicat apparatus (10 mm plunger)', 'P ≈ 26–33% (penetration 5–7 mm from bottom)'],
    ['<b>Initial Setting Time</b>', 'Vicat (1 mm sq. needle)', '<b>≥ 30 minutes</b> (low-heat: ≥ 60 min)'],
    ['<b>Final Setting Time</b>', 'Vicat (annular collar)', '<b>≤ 600 minutes</b> (10 hours)'],
    ['<b>Soundness</b> (free lime)', 'Le-Chatelier apparatus', 'Expansion <b>≤ 10 mm</b> (magnesia: Autoclave ≤ 0.8%)'],
    ['<b>Fineness</b> (specific surface)', 'Blaine air permeability / 90 µm sieve', 'OPC ≥ 225 m²/kg (RHC ≥ 325); residue ≤ 10%'],
  ]
)}
${key('<b>Special Cements:</b> Rapid Hardening Cement (RHC) has higher C<sub>3</sub>S &amp; finer grinding. Low Heat Cement has lower C<sub>3</sub>A/C<sub>3</sub>S &amp; higher C<sub>2</sub>S (used in dams). Sulfate Resisting Cement (SRC) limits C<sub>3</sub>A ≤ 5%.')}
${trap('OPC initial setting time is <b>NOT less than 30 minutes</b> (≥ 30 min) — a classic SSC JE option swap is writing “not more than 30 minutes”.')}

<h3 data-sec="Mortar & Concrete">4. Mortar &amp; Concrete</h3>
${C('Mortar binds masonry units and gives a uniform bed. Common mixes: <b>1:3</b> (rich, DPC/pointing), <b>1:4</b> (plastering/load-bearing), <b>1:6</b> (ordinary brick masonry). Concrete strength obeys <b>Abrams\' law</b>: lower water-cement (w/c) ratio gives higher strength, provided full compaction is achieved.')}
${bento(
  span(6, F('Normal Mix Ratios', 'M10 `1:3:6` · M15 `1:2:4` · M20 `1:1.5:3` · M25 `1:1:2`', 'Nominal mixes per IS 456:2000.')),
  span(6, F('Target Mean Strength', '$f_{ck}\' = f_{ck} + 1.65\\,s$', 'Characteristic strength = 95% pass rate.'))
)}

${MAP('Concrete Slump Test Profiles (Workability)', `
<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concrete Slump Test Types">
  <!-- Cone outline helper -->
  <!-- True Slump -->
  <g transform="translate(45,10)">
    <polygon points="30,10 90,10 110,85 10,85" fill="none" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.4"/>
    <polygon points="24,35 96,35 110,85 10,85" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="122" y1="10" x2="122" y2="35" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="118" y1="10" x2="126" y2="10" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="118" y1="35" x2="126" y2="35" stroke="#0f172a" stroke-width="1.2"/>
    <text x="128" y="26" fill="#0f172a" font-size="8.5" font-weight="600">slump</text>
    <text x="60" y="102" text-anchor="middle" fill="#0c4a6e" font-size="10" font-weight="700">True Slump</text>
  </g>
  <!-- Shear Slump -->
  <g transform="translate(260,10)">
    <polygon points="30,10 90,10 110,85 10,85" fill="none" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.4"/>
    <polygon points="28,32 72,32 108,85 10,85" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/>
    <text x="60" y="102" text-anchor="middle" fill="#78350f" font-size="10" font-weight="700">Shear Slump</text>
  </g>
  <!-- Collapse Slump -->
  <g transform="translate(475,10)">
    <polygon points="30,10 90,10 110,85 10,85" fill="none" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.4"/>
    <path d="M 0 85 Q 60 62 120 85 Z" fill="#fecdd3" stroke="#e11d48" stroke-width="1.6"/>
    <text x="60" y="102" text-anchor="middle" fill="#881337" font-size="10" font-weight="700">Collapse Slump</text>
  </g>
</svg>`, 'Slump cone: top dia 100 mm, bottom dia 200 mm, height 300 mm, filled in 4 layers × 25 blows.')}

${T(
  ['Workability Level', 'Slump (mm)', 'Compaction Factor', 'Typical Use'],
  [
    ['<b>Very Low</b>', '0–25', '0.78', 'Roads, vibrated pavements (use Vee-Bee)'],
    ['<b>Low</b>', '25–75', '0.85', 'Mass concrete, foundations'],
    ['<b>Medium</b>', '50–100', '0.92', 'Normal RCC slabs, beams, columns'],
    ['<b>High</b>', '100–175', '0.95', 'Congested reinforcement, pumping'],
  ]
)}

<h3 data-sec="Timber: Structure, Defects & Seasoning">5. Timber: Structure, Defects &amp; Seasoning</h3>
${C('<b>Exogenous</b> trees (teak, sal, deodar, mango) grow outward in concentric annual rings and are used for engineering works. <b>Endogenous</b> trees (bamboo, palm, cane) grow inward. <b>Heartwood</b> is dark, dense, and durable; <b>sapwood</b> is outer, lighter, and conducts sap.')}

${MAP('Cross-Section of an Exogenous Tree Trunk', `
<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timber Cross Section">
  <g transform="translate(150,78)">
    <!-- Outer bark -->
    <circle cx="0" cy="0" r="66" fill="#78350f" stroke="#451a03" stroke-width="1.5"/>
    <!-- Inner bark -->
    <circle cx="0" cy="0" r="59" fill="#b45309"/>
    <!-- Cambium layer -->
    <circle cx="0" cy="0" r="53" fill="#fde68a"/>
    <!-- Sapwood -->
    <circle cx="0" cy="0" r="46" fill="#fef3c7" stroke="#d97706" stroke-width="0.8"/>
    <!-- Heartwood -->
    <circle cx="0" cy="0" r="28" fill="#d97706" stroke="#92400e" stroke-width="0.8"/>
    <!-- Pith -->
    <circle cx="0" cy="0" r="7" fill="#451a03"/>
    <!-- Medullary rays -->
    <line x1="7" y1="0" x2="53" y2="0" stroke="#78350f" stroke-width="1" stroke-dasharray="2 2"/>
    <line x1="-5" y1="-5" x2="-37" y2="-37" stroke="#78350f" stroke-width="1" stroke-dasharray="2 2"/>
    <line x1="0" y1="7" x2="0" y2="53" stroke="#78350f" stroke-width="1" stroke-dasharray="2 2"/>
  </g>
  <!-- Leader lines & labels -->
  <g font-size="9.5" fill="#1e293b" font-weight="600">
    <line x1="216" y1="55" x2="290" y2="28" stroke="#475569" stroke-width="1"/>
    <text x="296" y="31">Outer &amp; Inner Bark (protection)</text>
    <line x1="201" y1="68" x2="290" y2="54" stroke="#475569" stroke-width="1"/>
    <text x="296" y="57">Cambium Layer (turns to sapwood)</text>
    <line x1="188" y1="84" x2="290" y2="80" stroke="#475569" stroke-width="1"/>
    <text x="296" y="83">Sapwood (outer living rings)</text>
    <line x1="172" y1="92" x2="290" y2="106" stroke="#475569" stroke-width="1"/>
    <text x="296" y="109">Heartwood (structural strength)</text>
    <line x1="154" y1="84" x2="290" y2="132" stroke="#475569" stroke-width="1"/>
    <text x="296" y="135">Pith &amp; Medullary Rays (radial ties)</text>
  </g>
</svg>`, 'Cross-section of an exogenous tree showing concentric growth rings from pith to bark.')}

${T(
  ['Defect', 'Cause / Appearance'],
  [
    ['<b>Rind gall</b>', 'Swelling caused by sapwood growing over wounds after irregular branch cutting'],
    ['<b>Knots</b>', 'Bases of broken branches embedded in the trunk (reduces tensile strength)'],
    ['<b>Shakes</b> (Heart, Star, Cup, Ring)', 'Cracks separating fibres: heart (from pith), star (radial outer), cup/ring (along annual rings)'],
    ['<b>Dry rot / Wet rot</b>', 'Fungal decay in damp/unventilated air (dry) or alternate wet-dry cycles (wet)'],
  ]
)}
${key('<b>Seasoning</b> reduces moisture content to <b>10–12%</b> (prevents warping/decay). <b>Kiln seasoning</b> is fastest &amp; uniform. <b>ASCU</b> (arsenic, copper, potassium dichromate) and <b>Creosote</b> are common timber preservatives.')}

<h3 data-sec="Paints, Varnishes, Steel & Bitumen">6. Paints, Varnishes, Steel &amp; Bitumen</h3>
${T(
  ['Paint Constituent', 'Function', 'Common Examples'],
  [
    ['<b>Base</b>', 'Opaque body; reduces shrinkage', 'White lead, Red lead, Zinc white, Titanium white'],
    ['<b>Vehicle (Binder)</b>', 'Holds base &amp; forms protective film', 'Linseed oil, Poppy oil, Tung oil'],
    ['<b>Solvent (Thinner)</b>', 'Reduces viscosity for easy brushing', 'Turpentine, Naphtha, White spirit'],
    ['<b>Drier</b>', 'Accelerates oxidation/drying of oil', '<b>Litharge</b>, Red lead, Lead acetate, Manganese dioxide'],
    ['<b>Extender (Inert filler)</b>', 'Reduces cost &amp; prevents cracking', 'Chalk, Gypsum, Barytes, Silica'],
  ]
)}
${bento(
  span(6, F('Steel Carbon Content', 'Mild: `0.15–0.25%` · Medium: `0.25–0.6%` · High: `0.6–1.5%`', 'Cast iron: 2–4% C; Wrought iron: < 0.15% C (purest).')),
  span(6, F('Bitumen Tests', 'Penetration (grade) · Ductility (min 75 cm) · Ring &amp; Ball (softening)', 'Bitumen = soluble in CS<sub>2</sub>; Tar = destructive distillation of coal.'))
)}
${trap('<b>Litharge</b> (PbO) and <b>red lead</b> act as <b>driers</b> in varnish/oil paint (not thinners). As per IS 1200 (Part 15), painting coefficient for <b>fully glazed steel doors</b> is <b>0.5</b> (each side).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Stone Strength (IS 1121 Part 1)',
  'The compressive strength of structural granite when tested as per IS 1121 (Part I) shall not be less than?',
  '<b>100 MPa</b> (1000 kg/cm²). Structural granite is an igneous siliceous rock with high crushing strength and very low water absorption (&lt; 1%).')}
${ex('2. Timber Defect Identification',
  'Which defect is characterized by swelling caused by the growth of layers of sapwood over wounds after a branch is cut irregularly?',
  '<b>Rind gall.</b> (Knots are branch bases inside the trunk; shakes are longitudinal/radial cracks.)')}
${ex('3. Rock Mineral Composition',
  'Which rock mineral has the chemical composition calcium magnesium carbonate?',
  '<b>Dolomite</b> — CaMg(CO<sub>3</sub>)<sub>2</sub>. (Limestone/Calcite is CaCO<sub>3</sub>; Gypsum is CaSO<sub>4</sub>·2H<sub>2</sub>O.)')}
${ex('4. OPC Setting Time Trap',
  'Identify the correct IS specification for ordinary Portland cement (OPC).<br>(A) Initial setting time not more than 30 min &nbsp; (B) Initial setting time not less than 30 min &nbsp; (C) Final setting time not less than 10 hours',
  '<b>(B) Initial setting time not less than 30 minutes.</b> Final setting time must be <b>not more than 10 hours (600 min)</b>.')}
${ex('5. Varnish Drier &amp; Paint Coefficient',
  'Name a common drier used in varnish, and state the IS 1200 paint multiplying factor for a fully glazed steel door.',
  'Drier: <b>Litharge</b> (or lead acetate / manganese dioxide). Fully glazed steel door paint coefficient: <b>0.5</b> (each side).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the SSC JE exam', [
  '<b>Brick sizes:</b> Standard 19×9×9 cm; Nominal 20×10×10 cm; 500 bricks per m³.',
  '<b>Brick classes:</b> 1st ≥ 10.5 MPa / ≤ 20% absorption; 2nd ≥ 7.0 MPa / ≤ 22%; 3rd ≥ 3.5 MPa / ≤ 25%.',
  '<b>Bogue heat order:</b> C<sub>3</sub>A (865) &gt; C<sub>3</sub>S (500) &gt; C<sub>4</sub>AF (420) &gt; C<sub>2</sub>S (260 J/g).',
  '<b>OPC IS limits:</b> Initial ≥ 30 min; Final ≤ 600 min; Le-Chatelier ≤ 10 mm; Autoclave ≤ 0.8%.',
  '<b>Iron/Steel C%:</b> Wrought (&lt;0.15%) &lt; Mild (0.15–0.25%) &lt; Medium (0.25–0.6%) &lt; High (0.6–1.5%) &lt; Cast (2–4%).',
  '<b>Rock pairs:</b> Granite→Gneiss, Sandstone→Quartzite, Limestone→Marble, Shale→Slate.',
  '<b>Timber:</b> Heartwood = strength; Sapwood = sap conduction; Rind gall = swelling over cut branch wound.',
])}
{{CTA}}`
