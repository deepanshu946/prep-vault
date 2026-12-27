import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE revision sheet covering casting, welding, metal forming, machining & tool geometry, and non-traditional processes with formulas and speed tables.',
  refs: ['P.N. Rao, Manufacturing Technology', 'Kalpakjian & Schmid', 'SSC JE ME PYQs 2017–2024 (122 tagged)'],
  scope: 'Casting (gating, allowances, defects), Welding (arc, gas, resistance, TIG/MIG), Metal Forming (rolling, forging, extrusion), Machining (orthogonal cutting, Merchant, Taylor, grinding), Non-Traditional Machining',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '122 tagged (2017–2024) — heavily skewed to casting, welding, machining & forming basics.'],
  ['Focus', 'Pattern allowances, gating design, welding electrodes/flames, rolling draft, Merchant/Taylor equations, abrasives.'],
  ['Traps', 'TIG vs MIG electrodes, carburising vs oxidising flame, AC vs DC polarity, Chvorinov modulus ratio, Al₂O₃ vs SiC.'],
])}

${MAP('Manufacturing Processes Concept Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Manufacturing Processes Concept Map">
  <defs>
    <marker id="mfg-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="sans-serif">MANUFACTURING</text>
  <line x1="340" y1="42" x2="340" y2="58" stroke="#475569" stroke-width="1.5"/>
  <line x1="68" y1="58" x2="612" y2="58" stroke="#475569" stroke-width="1.5"/>
  <line x1="68" y1="58" x2="68" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mfg-map-arr)"/>
  <line x1="204" y1="58" x2="204" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mfg-map-arr)"/>
  <line x1="340" y1="58" x2="340" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mfg-map-arr)"/>
  <line x1="476" y1="58" x2="476" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mfg-map-arr)"/>
  <line x1="612" y1="58" x2="612" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mfg-map-arr)"/>

  <rect x="8" y="76" width="120" height="66" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="68" y="96" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700" font-family="sans-serif">Casting</text>
  <text x="68" y="112" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Moulding, Gating</text>
  <text x="68" y="126" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Riser, Defects</text>

  <rect x="144" y="76" width="120" height="66" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="204" y="96" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="sans-serif">Welding</text>
  <text x="204" y="112" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Arc, TIG/MIG</text>
  <text x="204" y="126" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Gas, Resistance</text>

  <rect x="280" y="76" width="120" height="66" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
  <text x="340" y="96" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700" font-family="sans-serif">Metal Forming</text>
  <text x="340" y="112" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Forging, Rolling</text>
  <text x="340" y="126" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Extrusion, Drawing</text>

  <rect x="416" y="76" width="120" height="66" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="476" y="96" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="700" font-family="sans-serif">Machining</text>
  <text x="476" y="112" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Merchant, Taylor</text>
  <text x="476" y="126" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Lathe, Mill, Grind</text>

  <rect x="552" y="76" width="120" height="66" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="612" y="96" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700" font-family="sans-serif">Non-Traditional</text>
  <text x="612" y="112" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">ECM, EDM, USM</text>
  <text x="612" y="126" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">LBM, AJM, WJM</text>
</svg>`, 'Five core SSC JE Manufacturing pillars linked from shaping liquid metal to precision material removal.')}

<h3 data-sec="Casting Processes &amp; Defects">1. Casting Processes &amp; Defects</h3>
${C('<strong>Casting</strong> pours molten metal into a refractory mould cavity. Sand casting uses silica sand (SiO<sub>2</sub>) + clay binder (bentonite, 6–10%) + moisture (3–6%). Green sand is moist and unbaked; dry sand is baked for higher strength and fewer gas defects. <strong>Investment (lost-wax) casting</strong> gives the best surface finish and dimensional accuracy; <strong>centrifugal casting</strong> produces hollow symmetrical parts (pipes) without a core.')}

${bento(
  span(4, F('Chvorinov’s Rule', '$t_s = B\\left(\\frac{V}{A}\\right)^n$', 'n ≈ 2; modulus M = V/A')),
  span(4, F('Pouring Velocity', '$v = \\sqrt{2gH_t}$', 'Hₜ = total head to gate')),
  span(4, F('Aspiration Condition', '$\\frac{A_2}{A_3} = \\sqrt{\\frac{h_3}{h_2}}$', 'tapered sprue prevents air draw')),
)}

${MAP('Gating System Anatomy', `<svg viewBox="0 0 680 205" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sand Casting Gating System">
  <rect x="30" y="38" width="620" height="142" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <line x1="30" y1="108" x2="650" y2="108" stroke="#475569" stroke-width="1.2" stroke-dasharray="6,4"/>
  <text x="42" y="54" fill="#334155" font-size="10" font-weight="700" font-family="sans-serif">COPE (Upper Flask)</text>
  <text x="42" y="170" fill="#334155" font-size="10" font-weight="700" font-family="sans-serif">DRAG (Lower Flask)</text>
  <text x="580" y="102" fill="#475569" font-size="9.5" font-family="sans-serif">Parting line</text>

  <!-- Pouring basin -->
  <path d="M 90 38 L 170 38 L 155 62 L 105 62 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
  <text x="130" y="25" text-anchor="middle" fill="#9a3412" font-size="10" font-weight="700" font-family="sans-serif">Pouring Basin</text>

  <!-- Tapered Sprue -->
  <path d="M 118 62 L 142 62 L 136 140 L 124 140 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
  <text x="90" y="104" text-anchor="end" fill="#9a3412" font-size="10" font-weight="700" font-family="sans-serif">Sprue</text>

  <!-- Sprue base well -->
  <rect x="115" y="140" width="32" height="16" rx="2" fill="#fdba74" stroke="#ea580c" stroke-width="1.5"/>
  <text x="131" y="170" text-anchor="middle" fill="#9a3412" font-size="9" font-family="sans-serif">Sprue well</text>

  <!-- Runner -->
  <rect x="147" y="136" width="153" height="12" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
  <text x="223" y="130" text-anchor="middle" fill="#9a3412" font-size="10" font-weight="700" font-family="sans-serif">Runner</text>

  <!-- Ingate -->
  <rect x="300" y="132" width="34" height="16" fill="#fdba74" stroke="#ea580c" stroke-width="1.5"/>
  <text x="317" y="160" text-anchor="middle" fill="#9a3412" font-size="9.5" font-weight="700" font-family="sans-serif">Gate</text>

  <!-- Casting cavity -->
  <rect x="334" y="88" width="176" height="62" rx="3" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>
  <text x="422" y="123" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700" font-family="sans-serif">Mould Cavity (Casting)</text>

  <!-- Riser -->
  <path d="M 456 88 L 456 32 L 494 32 L 494 88 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="475" y="23" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="700" font-family="sans-serif">Riser (Feeder)</text>
  <text x="530" y="60" fill="#854d0e" font-size="9" font-family="sans-serif">Compensates</text>
  <text x="530" y="72" fill="#854d0e" font-size="9" font-family="sans-serif">shrinkage</text>
</svg>`, 'A tapered sprue prevents air aspiration; the riser must have a larger modulus (V/A) than the casting to solidify last.')}

${T(['Pattern Allowance', 'Direction', 'Typical Rule / Purpose'], [
  ['Shrinkage (Contraction)', 'Always +', 'Accounts for solid-state cooling (Cast iron ~1%, Steel ~2%, Al ~1.3%)'],
  ['Draft (Taper)', '± (1°–3°)', 'Easy vertical withdrawal of pattern from mould without breaking walls'],
  ['Machining (Finish)', 'Always +', 'Extra material left for finishing (1–5 mm depending on metal/size)'],
  ['Distortion (Camber)', 'Opposite', 'U/L-shaped thin sections are bent opposite to expected warping'],
  ['Shake (Rapping)', 'Always −', 'Pattern slightly enlarges cavity when rapped during removal'],
])}

${T(['Casting Defect', 'Primary Cause', 'Remedy'], [
  ['Blow holes / Gas porosity', 'Excess moisture, low permeability, trapped air', 'Proper venting, reduce moisture, bake core'],
  ['Shrinkage cavity', 'Insufficient feeding during solidification', 'Enlarge riser, add chills for directional solidification'],
  ['Hot tear', 'Restrained contraction at high temperature', 'Add fillets, use collapsible cores'],
  ['Misrun / Cold shut', 'Low pouring temp or slow pouring rate', 'Increase pouring temp, shorten flow path'],
  ['Scab / Wash', 'Erosion of sand mould by molten metal stream', 'Increase mould strength, soften gating corners'],
])}

${key('<strong>Gating ratio (Sprue : Runner : Gate):</strong> <em>Pressurised</em> (e.g. 1:0.75:0.5) reduces casting volume loss but causes high velocity &amp; turbulence (used for ferrous metals). <em>Unpressurised</em> (e.g. 1:2:4) minimises turbulence &amp; dross (used for Al, Mg).')}
${trap('Riser modulus must satisfy <strong>M<sub>riser</sub> &ge; 1.2 M<sub>casting</sub></strong> so the riser freezes last. <strong>Chills</strong> accelerate cooling locally; <strong>chaplets</strong> support cores against buoyancy.')}

<h3 data-sec="Welding Processes &amp; Metallurgy">2. Welding Processes &amp; Metallurgy</h3>
${C('<strong>Welding</strong> joins metals by coalescence using heat, pressure, or both. In electric arc welding, anode temperature is roughly <strong>3500–4000 °C</strong> (arc column ~5000–6000 °C). With <strong>DCSP (DCEN — Direct Current Electrode Negative)</strong>, ~2/3 of the heat goes to the workpiece (deep penetration). With <strong>DCRP (DCEP)</strong>, ~2/3 goes to the electrode (shallow penetration + cleaning action for Al/Mg).')}

${MAP('Fusion Weld Zones (Cross-Section)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Welding Cross Section Zones">
  <!-- Base metal -->
  <rect x="30" y="65" width="245" height="65" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
  <rect x="405" y="65" width="245" height="65" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
  <!-- HAZ -->
  <path d="M 225 65 L 275 65 L 275 130 L 245 130 Z" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>
  <path d="M 405 65 L 455 65 L 435 130 L 405 130 Z" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>
  <!-- Fusion Zone (Weld Metal) -->
  <path d="M 275 65 Q 340 28 405 65 L 405 130 Q 340 142 275 130 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.5"/>
  <!-- Labels -->
  <text x="125" y="102" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" font-family="sans-serif">Base Metal</text>
  <text x="555" y="102" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" font-family="sans-serif">Base Metal</text>
  <text x="340" y="90" text-anchor="middle" fill="#7f1d1d" font-size="11" font-weight="700" font-family="sans-serif">Weld Metal</text>
  <text x="340" y="106" text-anchor="middle" fill="#7f1d1d" font-size="9.5" font-family="sans-serif">(Fusion Zone)</text>
  <text x="255" y="54" text-anchor="middle" fill="#92400e" font-size="10" font-weight="700" font-family="sans-serif">HAZ</text>
  <text x="425" y="54" text-anchor="middle" fill="#92400e" font-size="10" font-weight="700" font-family="sans-serif">HAZ</text>
  <text x="340" y="22" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700" font-family="sans-serif">Reinforcement Crown</text>
</svg>`, 'HAZ (Heat-Affected Zone) does not melt, yet undergoes grain growth and phase changes — often the weakest zone for cracking.')}

${T(['Process', 'Electrode', 'Shielding / Heat Source', 'Best Application'], [
  ['SMAW (Stick)', 'Consumable, flux-coated', 'Flux coating decomposes into CO₂/slag', 'Field structural steel, repairs'],
  ['TIG (GTAW)', 'Non-consumable Tungsten', 'Inert gas (Argon, Helium)', 'Thin Al, Mg, SS, precision welds'],
  ['MIG (GMAW)', 'Consumable wire spool', 'Ar/He (Al, SS) or CO₂ (mild steel)', 'High-speed automated fabrication'],
  ['SAW (Submerged)', 'Consumable bare wire', 'Granular flux blanket (no spatter)', 'Thick plates, boilers, ship hulls'],
  ['Spot / Seam (RW)', 'Copper alloy electrodes', 'Joule heat: I²Rt + pressure', 'Thin sheet metal (auto bodies)'],
  ['Oxy-Acetylene', 'Separate filler rod (if used)', 'C₂H₂ + O₂ combustion (~3200 °C)', 'Gas welding, brazing, cutting'],
])}

${bento(
  span(4, F('Resistance Weld Heat', '$H = I^2 R t$', 'I = current, R = contact res., t = time')),
  span(4, F('Arc Power', '$P = V \\cdot I$', 'ηₕ ≈ 0.7–0.85 for SMAW')),
  span(4, F('Oxy-Acetylene Flames', '$\\text{O}_2 : \\text{C}_2\\text{H}_2$', 'Neutral 1:1 | Ox &gt;1 | Carb &lt;1')),
)}

${T(['Oxy-Acetylene Flame', 'O₂ : C₂H₂ Ratio', 'Temp', 'Use'], [
  ['Neutral', '1 : 1', '~3200 °C', 'Mild steel, stainless steel, copper, Al'],
  ['Oxidising', '> 1 (excess O₂)', '~3300 °C', 'Brass, bronze, copper alloys (prevents Zn loss)'],
  ['Carburising (Reducing)', '< 1 (excess C₂H₂)', '~3000 °C', 'High-carbon steel, hardfacing, nickel'],
])}

${trap('<strong>TIG uses non-consumable Tungsten</strong> with Argon/Helium; <strong>MIG uses consumable wire</strong>. <strong>Brazing</strong> uses filler T &gt; 450 °C (capillary action, no base melting); <strong>Soldering</strong> uses filler T &lt; 450 °C.')}

<h3 data-sec="Metal Forming Processes">3. Metal Forming Processes</h3>
${C('<strong>Metal forming</strong> plastically deforms a billet without melting. The dividing line between <strong>hot working</strong> and <strong>cold working</strong> is the <strong>recrystallisation temperature</strong> (typically 0.4–0.5 T<sub>m</sub> in Kelvin). Hot working gives zero strain hardening, lower flow stress, and finer equiaxed grains, but poor surface finish due to oxide scale. Cold working increases strength/hardness via strain hardening and delivers tight tolerances.')}

${bento(
  span(4, F('Max Draft (Rolling)', '$\\Delta h_{\\max} = \\mu^2 R$', 'μ = coeff. of friction, R = roll radius')),
  span(4, F('Angle of Bite', '$\\cos\\alpha = 1 - \\frac{\\Delta h}{2R}$', 'α ≤ tan⁻¹(μ) for gripping')),
  span(4, F('True Strain', '$\\varepsilon = \\ln\\left(\\frac{h_0}{h_f}\\right)$', 'volume conserved: A₀l₀ = Aₗlₗ')),
)}

${T(['Process', 'Stress State', 'Key Feature / Typical Product'], [
  ['Forging (Open/Closed)', 'Compressive', 'Best grain flow &amp; toughness (crankshafts, connecting rods)'],
  ['Rolling', 'Compressive + shear', 'Plates, sheets, I-beams, rails; flat &amp; shape rolling'],
  ['Extrusion (Direct/Indirect)', 'High triaxial compression', 'Complex constant cross-sections (Al window frames, tubes)'],
  ['Wire / Rod Drawing', 'Tensile (pulled)', 'Small-diameter wires, rods; limited by tensile necking'],
  ['Blanking / Piercing', 'Shearing', 'Blank = useful cut piece; Pierce = useful sheet with hole'],
  ['Deep Drawing', 'Radial tension + hoop comp.', 'Seamless cups, cans, kitchen sinks (watch earing/wrinkling)'],
])}

${key('In <strong>blanking</strong>, clearance is given on the <em>punch</em> (die = blank size). In <strong>piercing/punching</strong>, clearance is given on the <em>die</em> (punch = hole size).')}

<h3 data-sec="Machining &amp; Cutting Mechanics">4. Machining &amp; Cutting Mechanics</h3>
${C('In metal cutting, a hard wedge-shaped tool shears material as a chip along the shear plane (angle ϕ). The <strong>three main chip types</strong> are: (1) <em>Discontinuous</em> (brittle metals like cast iron, low speed), (2) <em>Continuous</em> (ductile metals, high speed, positive rake), and (3) <em>Continuous with Built-Up Edge (BUE)</em> (moderate speed, poor finish, high friction).')}

${MAP('Single-Point Cutting Tool Geometry (ASA System)', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single Point Cutting Tool Orthogonal Angles">
  <!-- Workpiece -->
  <rect x="40" y="108" width="290" height="52" fill="#e2e8f0" stroke="#475569" stroke-width="1.3"/>
  <rect x="40" y="76" width="215" height="32" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>
  <text x="145" y="96" text-anchor="middle" fill="#1e293b" font-size="10" font-weight="700" font-family="sans-serif">Uncut Layer (t₁)</text>
  <text x="180" y="140" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" font-family="sans-serif">Workpiece (Machined Surface)</text>

  <!-- Chip flowing up rake face -->
  <path d="M 255 108 L 288 38 L 325 46 L 290 108 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="318" y="34" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="700" font-family="sans-serif">Chip (t₂)</text>

  <!-- Tool wedge -->
  <path d="M 255 108 L 292 38 L 415 38 L 415 118 L 255 108 Z" fill="#fecaca" stroke="#991b1b" stroke-width="1.6"/>
  <text x="355" y="76" text-anchor="middle" fill="#7f1d1d" font-size="11" font-weight="700" font-family="sans-serif">Cutting Tool</text>

  <!-- Reference vertical line -->
  <line x1="255" y1="108" x2="255" y2="30" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Shear plane -->
  <line x1="255" y1="108" x2="205" y2="76" stroke="#059669" stroke-width="1.6" stroke-dasharray="4,2"/>

  <!-- Angle labels on right legend box -->
  <rect x="445" y="28" width="215" height="132" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="460" y="48" fill="#0f172a" font-size="10.5" font-weight="700" font-family="sans-serif">Key Orthogonal Angles</text>
  <text x="460" y="68" fill="#2563eb" font-size="9.8" font-family="sans-serif">• Rake angle (α): vertical to rake face</text>
  <text x="460" y="86" fill="#059669" font-size="9.8" font-family="sans-serif">• Shear angle (φ): horiz. to shear plane</text>
  <text x="460" y="104" fill="#991b1b" font-size="9.8" font-family="sans-serif">• Clearance (γ): machined surf. to flank</text>
  <text x="460" y="122" fill="#334155" font-size="9.8" font-family="sans-serif">• Wedge angle (β): α + β + γ = 90°</text>
  <text x="460" y="142" fill="#64748b" font-size="9.2" font-family="sans-serif">Cutting speed V moves workpiece →</text>
</svg>`, 'Positive rake lowers cutting force; excessive rake weakens the wedge angle (β = 90° − α − γ).')}

${bento(
  span(4, F('Chip Thickness Ratio', '$r = \\frac{t_1}{t_2} = \\frac{l_2}{l_1} < 1$', 'always less than 1')),
  span(4, F('Shear Angle Relation', '$\\tan\\phi = \\frac{r\\cos\\alpha}{1 - r\\sin\\alpha}$', 'r = chip ratio, α = rake')),
  span(4, F('Merchant’s Equation', '$2\\phi + \\beta - \\alpha = 90^\\circ$', 'β = friction angle = tan⁻¹μ')),
)}

${bento(
  span(6, F('Taylor’s Tool Life', '$V T^n = C$', 'n ≈ 0.1–0.15 (HSS), 0.2–0.4 (Carbide), 0.5–0.7 (Ceramic)')),
  span(6, F('Specific Cutting Energy', '$u = \\frac{F_c}{t_1 b}$', 'Cutting power P = F꜀ × V')),
)}

${T(['Operation / Tool', 'SSC High-Yield Fact'], [
  ['Lathe types', 'Engine, turret, capstan, toolroom, CNC, automatic — <em>NOT</em> planer/shaper'],
  ['Straddle Milling', 'Two side milling cutters on same arbor machining parallel vertical faces simultaneously'],
  ['Slotting', 'Reciprocating vertical ram machine used for keyways, internal splines &amp; grooves'],
  ['Grinding: Al₂O₃', 'Aluminium oxide — used for <strong>high tensile strength</strong> materials (steel, wrought iron)'],
  ['Grinding: SiC', 'Silicon carbide — used for <strong>low tensile / brittle</strong> materials (cast iron, brass, carbide)'],
])}

${trap('Always check Taylor’s exponent <strong>n</strong>: cutting speed <strong>V</strong> has the <em>largest</em> impact on tool life (T), followed by feed (f), then depth of cut (d).')}

<h3 data-sec="Non-Traditional Machining">5. Non-Traditional Machining (NTM)</h3>
${C('Used for super-hard, brittle, or complex micro-geometries where conventional cutting tools fail. Processes are classified by energy source: <strong>mechanical</strong> (USM, AJM, WJM), <strong>thermal</strong> (EDM, LBM, EBM), and <strong>chemical/electrochemical</strong> (ECM, CHM).')}

${T(['Process', 'Energy / Mechanism', 'Workpiece Suitability', 'Key Advantage / Note'], [
  ['ECM', 'Electrochemical dissolution (Faraday)', 'Conductive metals only', 'Zero tool wear, stress-free, highest MRR'],
  ['EDM', 'Thermal sparks in dielectric (kerosene)', 'Conductive metals only', 'Hardened dies, sharp internal corners'],
  ['USM', 'Mechanical ultrasonic vibration + abrasive', 'Brittle, non-conductive (glass, ceramic)', 'No thermal damage, delicate cavities'],
  ['AJM / WJM', 'High-velocity abrasive / water jet', 'Brittle / soft polymers, composites', 'Minimal heat-affected zone'],
  ['LBM / EBM', 'Focused laser / electron beam', 'Metals &amp; non-metals (micro-holes)', 'Extremely narrow kerf; EBM needs vacuum'],
])}

${key('<strong>Remember:</strong> Both <strong>EDM</strong> and <strong>ECM</strong> require an <em>electrically conductive</em> workpiece. <strong>USM</strong> and <strong>LBM</strong> work on non-conductors like glass and ceramics.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Chvorinov’s Solidification Time (SSC JE Archetype)',
  'A spherical casting of radius R and a cylindrical casting of diameter D = 2R and height H = 2R are poured under identical conditions. Find the ratio of their solidification times t<sub>sphere</sub> / t<sub>cylinder</sub>.',
  'For sphere: V/A = (4/3 πR³) / (4πR²) = R/3. For cylinder (D = H = 2R): V/A = (πR²·2R) / (2πR² + 2πR·2R) = 2πR³/6πR² = R/3. Both have the <strong>same modulus</strong>, so t<sub>sphere</sub> / t<sub>cylinder</sub> = (1)² = <strong>1 : 1</strong>.'
)}

${ex('2. Rolling Maximum Draft',
  'A steel strip is rolled using rollers of diameter 500 mm. If the coefficient of friction between roll and strip is 0.2, what is the maximum draft per pass?',
  'Roll radius R = 500/2 = 250 mm. Δh<sub>max</sub> = μ²R = (0.2)² × 250 = 0.04 × 250 = <strong>10 mm</strong>.'
)}

${ex('3. Merchant’s Shear Angle',
  'In orthogonal cutting, rake angle α = 15° and friction angle β = 35°. Estimate the shear angle φ using Merchant’s first theory.',
  '2φ + β − α = 90° ⇒ 2φ = 90° − 35° + 15° = 70° ⇒ φ = <strong>35°</strong>.'
)}

${ex('4. Taylor’s Tool Life Equation',
  'A carbide tool (n = 0.25) gives a tool life of 64 min at V = 100 m/min. What is the tool life if cutting speed is doubled to 200 m/min?',
  'V₁T₁<sup>n</sup> = V₂T₂<sup>n</sup> ⇒ (200/100) = (64/T₂)<sup>0.25</sup> ⇒ 2⁴ = 64/T₂ ⇒ 16 = 64/T₂ ⇒ T₂ = <strong>4 min</strong>.'
)}

${ex('5. Welding Process &amp; Shielding Gas (2024 PYQ)',
  'Which welding process uses a non-consumable tungsten electrode with an inert shielding gas like Argon?',
  '<strong>TIG (GTAW — Gas Tungsten Arc Welding)</strong>. Unlike MIG (which uses a consumable wire electrode), TIG uses a permanent tungsten electrode with an optional separate filler rod.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('SSC JE Manufacturing Quick Check', [
  'Pattern allowances: Shrinkage (+), Draft (±), Machining (+), Distortion (opposite), Shake (−).',
  'Chvorinov: tₛ = B(V/A)²; riser modulus ≥ 1.2 × casting modulus.',
  'TIG = non-consumable Tungsten + Ar/He; MIG = consumable wire + Ar/He/CO₂; SMAW = flux-coated consumable.',
  'DCSP (DCEN): 2/3 heat at workpiece (deep penetration). DCRP (DCEP): 2/3 heat at electrode (cleaning action).',
  'Flames: Neutral (1:1, mild steel), Oxidising (>1, brass), Carburising (<1, high-C steel).',
  'Rolling: Δhₘₐₓ = μ²R; Blanking clearance on punch, Piercing clearance on die.',
  'Merchant: 2φ + β − α = 90°; Taylor: VTⁿ = C; Grinders: Al₂O₃ (high tensile steel), SiC (brittle/low tensile CI).',
  'NTM: ECM/EDM need conductive workpieces; USM is best for brittle non-conductors (glass/ceramics).',
])}
{{CTA}}`
