import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete revision of Transport in Plants — membrane transport, water potential, osmosis, plasmolysis, apoplast vs symplast pathways, root pressure, transpiration pull, stomatal mechanics, and phloem mass flow.',
  refs: ['NCERT Class 11 Biology, Chapter 11: Transport in Plants', 'NEET UG PYQs (2017–2025)'],
  scope: 'Means of transport (diffusion, facilitated diffusion, active transport), water relations (water potential, osmosis, plasmolysis, imbibition), long-distance transport (apoplast vs symplast, root pressure, guttation), transpiration pull & cohesion-tension theory, stomatal opening, mineral uptake, phloem transport (pressure flow hypothesis & girdling experiment).',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '8 tagged (2020–2023)'],
  ['Weightage', '1–2 Qs per paper (4–8 marks)'],
  ['Focus', 'Water relations & xylem transport (6/8)'],
  ['Traps', 'Guttation vs transpiration, Ψw sign, active vs passive'],
])}

${MAP('Big-Picture Concept Map: Transport in Plants', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="tp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="120" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="68" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Means of Transport</text>
  <text x="68" y="58" text-anchor="middle" font-size="9.5" fill="#0369a1">Diffusion · Facilitated</text>

  <rect x="148" y="20" width="120" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="208" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Water Relations</text>
  <text x="208" y="58" text-anchor="middle" font-size="9.5" fill="#92400e">Ψw · Osmosis · Imbibition</text>

  <rect x="288" y="20" width="124" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="350" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Water Absorption</text>
  <text x="350" y="58" text-anchor="middle" font-size="9.5" fill="#166534">Apoplast vs Symplast</text>

  <rect x="432" y="20" width="116" height="52" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="490" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Xylem Transport</text>
  <text x="490" y="58" text-anchor="middle" font-size="9.5" fill="#5b21b6">Root P · Transpiration</text>

  <rect x="568" y="20" width="104" height="52" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="620" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Phloem Flow</text>
  <text x="620" y="58" text-anchor="middle" font-size="9.5" fill="#9f1239">Münch Mass Flow</text>

  <line x1="128" y1="46" x2="146" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#tp-arr)"/>
  <line x1="268" y1="46" x2="286" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#tp-arr)"/>
  <line x1="412" y1="46" x2="430" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#tp-arr)"/>
  <line x1="548" y1="46" x2="566" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#tp-arr)"/>

  <rect x="44" y="96" width="280" height="36" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="184" y="118" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Short-distance (cell to cell): Diffusion &amp; Active transport</text>

  <rect x="356" y="96" width="288" height="36" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="500" y="118" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Long-distance (mass/bulk flow): Xylem &amp; Phloem</text>
</svg>`, 'Flow of water, minerals, and food from short-distance cellular movement to long-distance vascular mass flow.')}

<h3 data-sec="Means of Transport">1. Means of Transport</h3>
${C('Plants move substances over short distances by <b>diffusion</b>, <b>cytoplasmic streaming</b> (supplemented by active transport), and over long distances via the vascular system (<b>translocation</b>).')}

${MATRIX(['Property', 'Simple Diffusion', 'Facilitated Diffusion', 'Active Transport'], [
  ['Requires special membrane proteins?', 'No', 'Yes (channels/carriers)', 'Yes (protein pumps)'],
  ['Highly selective?', 'No', 'Yes', 'Yes'],
  ['Transport saturates?', 'No', 'Yes', 'Yes'],
  ['Uphill transport (against gradient)?', 'No (downhill)', 'No (downhill)', '<b>Yes (uphill)</b>'],
  ['Requires ATP energy?', 'No (passive)', 'No (passive)', '<b>Yes (ATP)</b>'],
  ['Affected by inhibitors?', 'No', 'Yes', 'Yes'],
])}

${bento(
  span(6, DEF('Diffusion', 'Random passive movement of molecules from a region of <b>higher concentration to lower concentration</b>. Slow process; not dependent on a living system. Only means for <b>gaseous movement</b> within the plant body.')),
  span(6, DEF('Facilitated Diffusion', 'Passive movement of <b>hydrophilic substances</b> across membranes using specific transport proteins (porins, channels, carriers) down the concentration gradient. <b>No ATP</b> is required.')),
)}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="10" y="55" width="660" height="46" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="340" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">High Conc. (Outside / Lumen) — Passive Downhill vs Active Uphill</text>

  <!-- Simple diffusion -->
  <rect x="52" y="45" width="38" height="66" rx="6" fill="none" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <line x1="71" y1="30" x2="71" y2="122" stroke="#0284c7" stroke-width="2.5"/>
  <polygon points="71,128 66,118 76,118" fill="#0284c7"/>
  <text x="71" y="144" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0c4a6e">Simple Diffusion</text>

  <!-- Uniport -->
  <rect x="180" y="42" width="44" height="72" rx="10" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
  <line x1="202" y1="30" x2="202" y2="122" stroke="#15803d" stroke-width="2.5"/>
  <polygon points="202,128 197,118 207,118" fill="#15803d"/>
  <text x="202" y="144" text-anchor="middle" font-size="9.5" font-weight="600" fill="#14532d">Uniport</text>

  <!-- Symport -->
  <rect x="308" y="42" width="56" height="72" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <line x1="324" y1="30" x2="324" y2="122" stroke="#0369a1" stroke-width="2.2"/>
  <polygon points="324,128 319,118 329,118" fill="#0369a1"/>
  <line x1="348" y1="30" x2="348" y2="122" stroke="#0369a1" stroke-width="2.2"/>
  <polygon points="348,128 343,118 353,118" fill="#0369a1"/>
  <text x="336" y="144" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0c4a6e">Symport (same dir.)</text>

  <!-- Antiport -->
  <rect x="444" y="42" width="56" height="72" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
  <line x1="460" y1="30" x2="460" y2="122" stroke="#b45309" stroke-width="2.2"/>
  <polygon points="460,128 455,118 465,118" fill="#b45309"/>
  <line x1="484" y1="126" x2="484" y2="34" stroke="#b45309" stroke-width="2.2"/>
  <polygon points="484,28 479,38 489,38" fill="#b45309"/>
  <text x="472" y="144" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Antiport (opp. dir.)</text>

  <!-- Active transport -->
  <rect x="576" y="42" width="52" height="72" rx="10" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>
  <line x1="602" y1="126" x2="602" y2="34" stroke="#be123c" stroke-width="2.5"/>
  <polygon points="602,28 597,38 607,38" fill="#be123c"/>
  <text x="602" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#881337">ATP</text>
  <text x="602" y="144" text-anchor="middle" font-size="9.5" font-weight="600" fill="#881337">Active Pump</text>
</svg>
</div>

${NCERT('<b>Porins</b> are large pore-forming proteins in the outer membranes of plastids, mitochondria, and some bacteria that allow molecules up to the size of small proteins to pass through.')}
${trap('<b>Rate of facilitated diffusion</b> reaches a maximum (<b>saturation</b>) when all protein transporters are being used. Simple diffusion never saturates.')}

<h3 data-sec="Plant-Water Relations">2. Plant-Water Relations: Water Potential, Osmosis &amp; Plasmolysis</h3>
${C('Water potential ($\\Psi_w$) measures the free energy of water molecules per unit volume and predicts the direction of water movement. Water always moves from <b>higher $\\Psi_w$</b> (less negative) to <b>lower $\\Psi_w$</b> (more negative).')}

${bento(
  span(6, F('Water Potential Equation', '$\\Psi_w = \\Psi_s + \\Psi_p$', 'At standard temperature &amp; 1 atm, pure water has $\\Psi_w = 0$.')),
  span(6, F('Solute &amp; Pressure Potential', '$\\Psi_s &lt; 0 \\quad \\text{and} \\quad \\Psi_p \\ge 0$', 'Adding solutes always lowers $\\Psi_w$ (makes $\\Psi_s$ more negative).')),
)}

${T(['Term', 'Symbol', 'Value &amp; Meaning'], [
  ['Water potential', '$\\Psi_w$', 'Measured in Pascals (Pa). Pure water = 0 (maximum). Solutions have negative $\\Psi_w$.'],
  ['Solute potential', '$\\Psi_s$', 'Always negative. Magnitude increases (more negative) as more solute dissolves. At atmospheric pressure, $\\Psi_w = \\Psi_s$.'],
  ['Pressure potential', '$\\Psi_p$', 'Usually positive (turgor pressure in plant cells). Can be negative in xylem under tension (transpiration pull).'],
  ['Osmosis', '—', 'Net diffusion of water across a <b>semipermeable membrane</b> from higher $\\Psi_w$ to lower $\\Psi_w$ (hypotonic to hypertonic).'],
  ['Imbibition', '—', 'Special diffusion where solids (colloids: seeds, dry wood) absorb water and swell. Requires affinity between adsorbent and liquid.'],
])}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Flaccid -->
  <rect x="40" y="25" width="140" height="90" rx="14" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
  <rect x="52" y="35" width="116" height="70" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="110" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Flaccid Cell</text>
  <text x="110" y="83" text-anchor="middle" font-size="9.5" fill="#0369a1">Isotonic · Ψp = 0</text>
  <text x="110" y="135" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">No net water flow</text>

  <!-- Turgid -->
  <rect x="270" y="25" width="140" height="90" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>
  <rect x="276" y="31" width="128" height="78" rx="11" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Turgid Cell</text>
  <text x="340" y="83" text-anchor="middle" font-size="9.5" fill="#166534">Hypotonic · Ψp &gt; 0</text>
  <text x="340" y="135" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Water enters (endosmosis)</text>

  <!-- Plasmolysed -->
  <rect x="500" y="25" width="140" height="90" rx="14" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/>
  <rect x="530" y="45" width="80" height="50" rx="16" fill="#fecaca" stroke="#e11d48" stroke-width="1.5"/>
  <text x="570" y="67" text-anchor="middle" font-size="10.5" font-weight="700" fill="#881337">Plasmolysed</text>
  <text x="570" y="82" text-anchor="middle" font-size="9" fill="#9f1239">Hypertonic · Ψp &lt; 0</text>
  <text x="570" y="135" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Water leaves (exosmosis)</text>
</svg>
</div>

${key('In a <b>plasmolysed cell</b>, the space between the cell wall and the shrunken protoplast is occupied by the <b>hypertonic external solution</b> (NOT air or pure water). Plasmolysis is reversible (deplasmolysis) if placed in a hypotonic solution.')}
${trap('Adding more solutes to a solution <b>lowers</b> (makes more negative) its water potential $\\Psi_w$ and solute potential $\\Psi_s$. Never say it "increases $\\Psi_w$".')}

<h3 data-sec="Long-Distance Transport: Apoplast vs Symplast">3. Long-Distance Transport: Apoplast vs Symplast</h3>
${C('Mass or <b>bulk flow</b> moves water, minerals, and food together through the vascular system along a pressure gradient (either <b>positive hydrostatic pressure</b> as in a garden hose/phloem, or <b>negative hydrostatic pressure</b> as in suction through a straw/xylem).')}

${VS('Apoplast Pathway', [
  'System of adjacent <b>cell walls</b> and intercellular spaces (non-living).',
  'Continuous throughout the plant <b>EXCEPT</b> at the <b>Casparian strips</b> (suberin) of the endodermis.',
  'Movement is fast and purely passive (no barrier crossing).',
], 'Symplast Pathway', [
  'System of interconnected <b>protoplasts</b> linked by <b>plasmodesmata</b> (living).',
  'Water must enter through the cell membrane, then moves cytoplasm-to-cytoplasm.',
  'Relatively slower; may be aided by cytoplasmic streaming.',
])}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="tp-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="tp-s2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <!-- Tissue bands -->
  <rect x="20" y="25" width="90" height="90" fill="#f1f5f9" stroke="#94a3b8"/>
  <rect x="110" y="25" width="180" height="90" fill="#f8fafc" stroke="#94a3b8"/>
  <rect x="290" y="25" width="70" height="90" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <rect x="360" y="25" width="80" height="90" fill="#f1f5f9" stroke="#94a3b8"/>
  <rect x="440" y="25" width="120" height="90" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <rect x="560" y="25" width="100" height="90" fill="#f8fafc" stroke="#94a3b8"/>

  <!-- Casparian strip -->
  <rect x="320" y="25" width="10" height="90" fill="#b45309"/>
  <text x="325" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Casparian Strip</text>

  <!-- Apoplast path -->
  <path d="M 28 48 L 315 48" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 3" fill="none" marker-end="url(#tp-a2)"/>
  <path d="M 315 48 L 315 72 L 500 72" stroke="#16a34a" stroke-width="2.5" fill="none" marker-end="url(#tp-s2)"/>
  <!-- Symplast path -->
  <path d="M 28 92 L 495 92" stroke="#16a34a" stroke-width="2.5" fill="none" marker-end="url(#tp-s2)"/>

  <text x="65" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Epidermis</text>
  <text x="200" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Cortex</text>
  <text x="325" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#92400e">Endodermis</text>
  <text x="400" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Pericycle</text>
  <text x="500" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Xylem</text>
  <text x="610" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Phloem</text>

  <text x="150" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0284c7">Apoplast (blocked at endodermis)</text>
  <text x="180" y="106" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803d">Symplast (via plasmodesmata)</text>
</svg>
</div>

${NCERT('<b>Mycorrhiza</b> (symbiotic association of a fungus with root system, e.g., <i>Pinus</i> seeds cannot germinate and establish without mycorrhizae) provides huge surface area to absorb water and minerals (especially phosphorus).')}

<h3 data-sec="Water Movement Up a Plant: Root Pressure &amp; Transpiration Pull">4. Water Movement Up a Plant: Root Pressure &amp; Transpiration Pull</h3>
${STEPS([
  ['1. Root Pressure (Push)', 'Active transport of ions into root vascular tissue lowers $\\Psi_w$; water follows osmotically, creating a <b>positive pressure</b> (root pressure) in xylem. Responsible for <b>guttation</b> (loss of water in liquid droplets from leaf margins/tips of grasses at night/early morning via <b>hydathodes</b>).'],
  ['2. Limitation of Root Pressure', 'Only pushes water to <b>small heights</b> in herbaceous plants. Plays a minor role in overall water transport in tall trees; greatest contribution is re-establishing continuous chains of water molecules in xylem broken under high tension.'],
  ['3. Transpiration Pull (Cohesion-Tension Model)', 'Main driving force (accounts for <b>98%</b> of upward transport). Evaporation of water from leaves creates a <b>negative pressure (tension)</b> that pulls the continuous water column up the xylem at speeds up to <b>15 m/hr</b>.'],
  ['4. Lift Capacity &amp; Cooling', 'Forces generated by transpiration can lift a xylem-sized column of water over <b>130 m height</b>. Evaporative cooling cools leaf surfaces by <b>10 to 15°C</b>.'],
])}

${bento(
  span(4, DEF('Cohesion', 'Mutual attraction between water molecules (due to H-bonding).')),
  span(4, DEF('Adhesion', 'Attraction of water molecules to polar surfaces (e.g., tracheary elements / xylem walls).')),
  span(4, DEF('Surface Tension', 'Water molecules are attracted to each other in the liquid phase more than to water in the gas phase.')),
)}

${NCERT('Together, <b>cohesion, adhesion, and surface tension</b> give water <b>high tensile strength</b> (ability to resist a pulling force) and <b>high capillarity</b> (ability to rise in thin tubes like tracheids and vessels).')}

<h3 data-sec="Transpiration &amp; Stomatal Opening">5. Transpiration &amp; Stomatal Opening</h3>
${C('<b>Transpiration</b> is the evaporative loss of water through <b>stomata</b> in the leaves. Less than <b>1%</b> of the water reaching the leaves is used in photosynthesis and plant growth; most is lost by transpiration.')}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Open stoma -->
  <path d="M 160 22 C 110 22 95 118 160 118 C 145 90 145 50 160 22 Z" fill="#86efac" stroke="#15803d" stroke-width="2"/>
  <path d="M 190 22 C 240 22 255 118 190 118 C 205 90 205 50 190 22 Z" fill="#86efac" stroke="#15803d" stroke-width="2"/>
  <text x="175" y="73" text-anchor="middle" font-size="9" font-weight="700" fill="#14532d">Open</text>
  <text x="175" y="133" text-anchor="middle" font-size="9.5" font-weight="600" fill="#14532d">Turgid Guard Cells (K+ in, Ψp ↑)</text>

  <!-- Closed stoma -->
  <path d="M 485 22 C 455 22 448 118 485 118 C 483 90 483 50 485 22 Z" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
  <path d="M 495 22 C 525 22 532 118 495 118 C 497 90 497 50 495 22 Z" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
  <text x="490" y="133" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Flaccid Guard Cells (K+ out, Ψp ↓)</text>

  <!-- Microfibril note -->
  <rect x="275" y="42" width="145" height="54" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="347" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">Cellulose Microfibrils</text>
  <text x="347" y="76" text-anchor="middle" font-size="8.8" fill="#475569">Oriented radially (not</text>
  <text x="347" y="88" text-anchor="middle" font-size="8.8" fill="#475569">longitudinally) → easy opening</text>
</svg>
</div>

${T(['Feature', 'Dicot Leaf (Dorsiventral)', 'Monocot Leaf (Isobilateral)'], [
  ['Stomatal distribution', 'Greater number on <b>lower (abaxial)</b> surface', 'About equal on <b>both</b> surfaces'],
  ['Guard cell shape', '<b>Bean / kidney-shaped</b>', '<b>Dumb-bell shaped</b>'],
])}

${C('<b>Uptake of Mineral Ions:</b> Unlike water (passive), <b>most minerals are absorbed actively</b> (using ATP) by roots because (1) minerals are present in the soil as charged ions that cannot cross cell membranes passively, and (2) mineral concentration in the soil is usually <b>lower</b> than in the root. Endodermal membrane transport proteins act as <b>control points</b> adjusting the quantity and types of solutes reaching the xylem.')}

<h3 data-sec="Phloem Transport: Pressure Flow Hypothesis">6. Phloem Transport: Pressure Flow Hypothesis</h3>
${C('Food (primarily <b>sucrose</b>) is translocated by the vascular tissue <b>phloem</b> from a <b>source</b> (part that synthesises food, e.g., leaf) to a <b>sink</b> (part that needs/stores food, e.g., root, fruit). Because source-sink relationships reverse seasonally, phloem transport is <b>bidirectional</b> (unlike unidirectional xylem transport).')}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Xylem column -->
  <rect x="40" y="20" width="600" height="32" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="340" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">Xylem (Water returns from sink to source)</text>

  <!-- Phloem column -->
  <rect x="40" y="88" width="600" height="38" rx="4" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="120" y="111" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">SOURCE (High Ψp)</text>
  <text x="560" y="111" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">SINK (Low Ψp)</text>

  <!-- Mass flow arrow -->
  <line x1="205" y1="107" x2="468" y2="107" stroke="#be123c" stroke-width="3"/>
  <polygon points="476,107 464,101 464,113" fill="#be123c"/>
  <text x="340" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">Bulk / Mass Flow of Sucrose</text>

  <!-- Water arrows -->
  <line x1="120" y1="54" x2="120" y2="85" stroke="#0284c7" stroke-width="2"/>
  <polygon points="120,88 115,79 125,79" fill="#0284c7"/>
  <text x="155" y="73" font-size="9" fill="#0369a1">H₂O in</text>

  <line x1="560" y1="86" x2="560" y2="55" stroke="#0284c7" stroke-width="2"/>
  <polygon points="560,52 555,61 565,61" fill="#0284c7"/>
  <text x="595" y="73" font-size="9" fill="#0369a1">H₂O out</text>

  <text x="120" y="142" text-anchor="middle" font-size="9" fill="#475569">Active loading (ATP)</text>
  <text x="560" y="142" text-anchor="middle" font-size="9" fill="#475569">Active unloading (ATP)</text>
</svg>
</div>

${NCERT('<b>Girdling Experiment:</b> Removing a ring of bark down to the depth of the <b>phloem</b> layer causes the bark above the ring to swell due to accumulation of food moving downward. This proves that <b>phloem</b> is the tissue responsible for translocation of food in one direction (towards the roots).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2023 (q142) &amp; 2021 (q127) — Water Properties', 'Match List I with List II: A. Cohesion, B. Adhesion, C. Surface tension, D. Guttation. (I) More attraction in liquid phase, (II) Mutual attraction among water molecules, (III) Water loss in liquid phase, (IV) Attraction towards polar surfaces.', '<b>Answer: A–II, B–IV, C–I, D–III.</b> Cohesion = mutual attraction between water molecules; Adhesion = attraction to polar surfaces (xylem walls); Surface tension = more attraction in liquid phase than gas phase; Guttation = water loss in liquid form.')}
${ex('2. NEET 2023 (q118) — Transpiration Pull &amp; Cooling', 'Statement I: Forces generated by transpiration can lift a xylem-sized column of water over 130 m height. Statement II: Transpiration cools leaf surfaces sometimes 10 to 15 degrees by evaporative cooling.', '<b>Answer: Both Statement I and Statement II are correct.</b> Both numbers (130 m lift height and 10–15°C evaporative cooling) are verbatim NCERT Class 11 facts.')}
${ex('3. NEET 2023 (q103) — Mineral Uptake', 'Movement and accumulation of ions across a membrane against their concentration gradient can be explained by:', '<b>Answer: Active transport.</b> Moving ions uphill (against concentration gradient) requires specific protein pumps and <b>ATP energy</b>.')}
${ex('4. NEET 2022 (q141) — Solute &amp; Water Potential', 'Addition of more solutes in a given solution will:', '<b>Answer: Lower its water potential ($\\Psi_w$).</b> Adding solutes makes solute potential ($\\Psi_s$) more negative, decreasing $\\Psi_w = \\Psi_s + \\Psi_p$.')}
${ex('5. NEET 2022 (q114) — Girdling Experiment', '"Girdling Experiment" was performed by Plant Physiologists to identify the plant tissue through which:', '<b>Answer: Food is transported.</b> Removing the phloem ring blocks downward movement of sucrose, causing swelling above the girdle.')}
${ex('6. NEET 2020 (q40) — Guttation', 'The process responsible for facilitating loss of water in liquid form from the tip of grass blades at night and in early morning is:', '<b>Answer: Root pressure (Guttation).</b> Positive root pressure forces liquid water out of special vein openings (hydathodes) when evaporation is low.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Pure water $\\Psi_w = 0$</b>; adding solutes always makes $\\Psi_s$ and $\\Psi_w$ <b>more negative</b>.',
  '<b>Active transport</b> = uphill + ATP + selective + saturates; <b>Facilitated diffusion</b> = downhill + NO ATP + selective + saturates.',
  '<b>Casparian strip</b> (suberin) in endodermis blocks the <b>apoplast</b> pathway, forcing water into the <b>symplast</b>.',
  '<b>Guttation</b> = liquid water loss via hydathodes due to <b>root pressure</b>; <b>Transpiration</b> = vapour loss via stomata.',
  '<b>Transpiration pull</b> lifts water over <b>130 m</b> and cools leaf surfaces by <b>10–15°C</b>.',
  '<b>Münch Pressure-Flow:</b> sucrose loading/unloading is <b>active (ATP)</b>, while mass flow itself is driven by hydrostatic pressure gradient.',
  '<b>Girdling experiment</b> proves <b>phloem</b> translocates food.',
])}
{{CTA}}`
