import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete revision of clastic & carbonate sedimentology: grain-size statistics, flow regimes, sedimentary structures, QFL & Dunham classification, depositional facies, and diagenesis.',
  refs: ['Boggs — Principles of Sedimentology and Stratigraphy', 'Tucker — Sedimentary Petrology', 'IIT JAM GG PYQs (2016–2026)'],
  scope: 'Udden-Wentworth & phi scale, sorting/roundness/sphericity, fluid flow & bedforms, primary & secondary structures (way-up & paleocurrents), sandstone (Folk/Pettijohn) & limestone (Dunham/Folk) classification, depositional environments & Bouma sequence, diagenesis',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '34 (19 MCQ · 9 MSQ · 6 NAT)'],
  ['Subtopic Split', 'Structures/Texture 16 · Facies 13 · Rocks 5'],
  ['NAT Focus', 'φ-scale, Stokes law, Froude number (Fr)'],
  ['Top Traps', 'Packstone vs wackestone; tool vs scour marks'],
])}

${MAP('Big-Picture Concept Map: From Source to Rock', `
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sedimentary petrology workflow">
  <defs>
    <marker id="sp-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="104" height="58" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="60" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Weathering</text>
  <text x="60" y="64" text-anchor="middle" font-size="9.5" fill="#475569">&amp; Provenance</text>

  <line x1="112" y1="53" x2="128" y2="53" stroke="#475569" stroke-width="1.4" marker-end="url(#sp-arr)"/>

  <rect x="130" y="24" width="104" height="58" rx="7" fill="#ecfeff" stroke="#0891b2" stroke-width="1.3"/>
  <text x="182" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">Transport</text>
  <text x="182" y="64" text-anchor="middle" font-size="9.5" fill="#475569">Re · Fr · Stokes</text>

  <line x1="234" y1="53" x2="250" y2="53" stroke="#475569" stroke-width="1.4" marker-end="url(#sp-arr)"/>

  <rect x="252" y="24" width="118" height="58" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="311" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Deposition</text>
  <text x="311" y="64" text-anchor="middle" font-size="9.5" fill="#475569">Bedforms · Facies</text>

  <line x1="370" y1="53" x2="386" y2="53" stroke="#475569" stroke-width="1.4" marker-end="url(#sp-arr)"/>

  <rect x="388" y="24" width="132" height="58" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="454" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Textures &amp; Struct.</text>
  <text x="454" y="64" text-anchor="middle" font-size="9.5" fill="#475569">φ · Sorting · Way-up</text>

  <line x1="520" y1="53" x2="536" y2="53" stroke="#475569" stroke-width="1.4" marker-end="url(#sp-arr)"/>

  <rect x="538" y="24" width="134" height="58" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="605" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Diagenesis</text>
  <text x="605" y="64" text-anchor="middle" font-size="9.5" fill="#475569">Cement · Stylolite</text>

  <text x="340" y="108" text-anchor="middle" font-size="10" fill="#64748b">Clastic: QFL / Folk / Pettijohn · Carbonate: Dunham (texture) &amp; Folk (allochem + orthochem)</text>
</svg>
`, 'End-to-end process-response framework linking sediment mechanics to rock classification.')}

<h3 data-sec="Grain Size & Settling">1. Grain Size (Udden-Wentworth &amp; φ Scale) &amp; Stokes' Law</h3>
${C('The <b>Udden-Wentworth scale</b> partitions clastic sediments logarithmically by grain diameter $d$ (in mm). Krumbein’s dimensionless <b>phi ($\\phi$) scale</b> converts geometric steps into linear integer units for statistical plotting.')}
${bento(
  span(6, F('Krumbein Phi Scale', '$\\phi = -\\log_2 d_{\\text{mm}} \\iff d = 2^{-\\phi}\\text{ mm}$', 'Finer grains = larger positive φ; coarser = negative φ')),
  span(6, F('Stokes’ Law (Settling)', '$v_t = \\dfrac{g(\\rho_s - \\rho_f)d^2}{18\\mu}$', 'Valid for laminar flow (Re &lt; 0.5), smooth spheres')),
  span(6, F('Equal-Settling Ratio', '$\\dfrac{d_2}{d_1} = \\sqrt{\\dfrac{\\rho_1 - \\rho_f}{\\rho_2 - \\rho_f}}$', 'Hydraulic equivalence at same terminal velocity')),
  span(6, F('Graphic Mean Size', '$M_z = \\dfrac{\\phi_{16} + \\phi_{50} + \\phi_{84}}{3}$', 'Folk &amp; Ward (1957) cumulative-curve formula')),
)}
${T(
  ['Class', 'Size Range (mm)', 'φ Range', 'Consolidated Rock'],
  [
    ['Boulder', '&gt; 256', '&lt; −8', 'Conglomerate / Breccia'],
    ['Cobble', '64 – 256', '−6 to −8', 'Conglomerate / Breccia'],
    ['Pebble', '4 – 64', '−2 to −6', 'Conglomerate / Breccia'],
    ['Granule', '2 – 4', '−1 to −2', 'Conglomerate / Breccia'],
    ['Sand (VC → VF)', '0.0625 – 2 (1/16–2)', '4 to −1', 'Sandstone'],
    ['Silt', '0.004 – 0.0625 (1/256–1/16)', '8 to 4', 'Siltstone'],
    ['Clay', '&lt; 0.004 (&lt; 1/256)', '&gt; 8', 'Claystone / Shale'],
  ]
)}
${key('Quick φ-to-mm anchors: $d=2\\text{ mm}\\to\\phi=-1$; $d=1\\text{ mm}\\to\\phi=0$; $d=0.5\\text{ mm}\\to\\phi=1$; $d=0.25\\text{ mm}\\to\\phi=2$; $d=0.125\\text{ mm}\\to\\phi=3$; $d=0.0625\\text{ mm}\\to\\phi=4$.')}
${trap('Each $+1$ increase in $\\phi$ <b>halves</b> the diameter $d$. Do not drop the negative sign in $\\phi=-\\log_2 d$.')}

<h3 data-sec="Fabric, Shape & Maturity">2. Sorting, Roundness, Sphericity &amp; Maturity</h3>
${C('<b>Sorting</b> measures the dispersion of grain sizes (standard deviation $\\sigma_I$ in $\\phi$ units). <b>Roundness</b> reflects sharpness of corners (controlled by abrasion &amp; transport distance). <b>Sphericity</b> measures how closely a grain’s 3D shape approaches a sphere (inherited largely from parent mineralogy/cleavage).')}

<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sorting, roundness and sphericity">
  <rect x="8" y="8" width="210" height="130" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="113" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Sorting (σI in φ)</text>
  <circle cx="48" cy="64" r="10" fill="#93c5fd" stroke="#1d4ed8"/><circle cx="72" cy="64" r="10" fill="#93c5fd" stroke="#1d4ed8"/>
  <circle cx="60" cy="84" r="10" fill="#93c5fd" stroke="#1d4ed8"/><circle cx="84" cy="84" r="10" fill="#93c5fd" stroke="#1d4ed8"/>
  <text x="66" y="114" text-anchor="middle" font-size="9.5" fill="#1e3a8a">Well sorted</text>
  <text x="66" y="126" text-anchor="middle" font-size="9" fill="#64748b">(&lt; 0.50 φ)</text>
  <circle cx="152" cy="58" r="14" fill="#fca5a5" stroke="#b91c1c"/><circle cx="176" cy="70" r="6" fill="#fca5a5" stroke="#b91c1c"/>
  <circle cx="144" cy="86" r="8" fill="#fca5a5" stroke="#b91c1c"/><circle cx="168" cy="92" r="11" fill="#fca5a5" stroke="#b91c1c"/>
  <circle cx="188" cy="54" r="4" fill="#fca5a5" stroke="#b91c1c"/>
  <text x="166" y="114" text-anchor="middle" font-size="9.5" fill="#991b1b">Poorly sorted</text>
  <text x="166" y="126" text-anchor="middle" font-size="9" fill="#64748b">(&gt; 1.00 φ)</text>

  <rect x="234" y="8" width="212" height="130" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Roundness vs Sphericity</text>
  <polygon points="266,52 290,46 296,70 270,74 260,64" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/>
  <text x="278" y="92" text-anchor="middle" font-size="9" fill="#78350f">Angular,</text>
  <text x="278" y="103" text-anchor="middle" font-size="9" fill="#78350f">high sphericity</text>
  <ellipse cx="348" cy="60" rx="18" ry="9" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/>
  <text x="348" y="92" text-anchor="middle" font-size="9" fill="#14532d">Rounded,</text>
  <text x="348" y="103" text-anchor="middle" font-size="9" fill="#14532d">low sphericity</text>
  <circle cx="412" cy="60" r="14" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.2"/>
  <text x="412" y="92" text-anchor="middle" font-size="9" fill="#1e3a8a">Well-rounded,</text>
  <text x="412" y="103" text-anchor="middle" font-size="9" fill="#1e3a8a">high sphericity</text>
  <text x="340" y="124" text-anchor="middle" font-size="9" fill="#64748b">High sphericity ≠ high roundness</text>

  <rect x="462" y="8" width="210" height="130" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="567" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Grain Contacts (Compaction)</text>
  <circle cx="492" cy="62" r="10" fill="none" stroke="#475569" stroke-width="1.4"/><circle cx="512" cy="62" r="10" fill="none" stroke="#475569" stroke-width="1.4"/>
  <text x="502" y="88" text-anchor="middle" font-size="8.5" fill="#475569">Tangential</text>
  <path d="M538,52 L554,52 L554,72 L538,72 Z M556,52 L572,52 L572,72 L556,72 Z" fill="none" stroke="#475569" stroke-width="1.4"/>
  <text x="555" y="88" text-anchor="middle" font-size="8.5" fill="#475569">Long</text>
  <path d="M588,52 Q602,62 588,72 L608,72 Q600,62 608,52 Z" fill="none" stroke="#0f766e" stroke-width="1.4"/>
  <text x="600" y="88" text-anchor="middle" font-size="8.5" fill="#0f766e">Concavo-</text>
  <text x="600" y="98" text-anchor="middle" font-size="8.5" fill="#0f766e">convex</text>
  <path d="M624,52 L636,52 L633,57 L639,62 L633,67 L636,72 L624,72 Z" fill="none" stroke="#b91c1c" stroke-width="1.4"/>
  <text x="642" y="88" text-anchor="middle" font-size="8.5" fill="#b91c1c">Sutured</text>
  <text x="567" y="124" text-anchor="middle" font-size="9" fill="#64748b">Increasing burial &amp; pressure solution →</text>
</svg>

${VS(
  'Textural vs Mineralogical Maturity',
  '<b>Textural maturity</b> (Folk): Immature (&gt;5% clay) → Submature (&lt;5% clay, poorly sorted) → Mature (well-sorted, subangular) → Supermature (well-sorted, well-rounded). Controlled by hydraulic energy.',
  '<b>Mineralogical maturity</b>: Ratio of ultra-stable quartz + chert to unstable feldspar + lithic fragments ($\\text{Q}/(\\text{F}+\\text{L})$). Controlled by chemical weathering &amp; recycling.'
)}

<h3 data-sec="Flow Regimes & Bedforms">3. Fluid Dynamics, Flow Regimes &amp; Bedforms</h3>
${C('Open-channel sediment transport is governed by the <b>Reynolds number ($Re$)</b> (laminar vs turbulent flow) and the <b>Froude number ($Fr$)</b> (subcritical/lower vs supercritical/upper flow regime).')}
${bento(
  span(6, F('Froude Number (Open Channel)', '$Fr = \\dfrac{U}{\\sqrt{gD}}$', 'U = flow velocity, D = flow depth, g = 9.81 or 10 m/s²')),
  span(6, F('Reynolds Number', '$Re = \\dfrac{\\rho U D}{\\mu}$', '&lt; 500 laminar · &gt; 2000 turbulent')),
)}

<svg viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flow regime bedform progression">
  <rect x="8" y="16" width="322" height="90" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="169" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">LOWER FLOW REGIME (Fr &lt; 1 · Subcritical)</text>
  <rect x="20" y="46" width="90" height="46" rx="4" fill="#fff" stroke="#93c5fd"/>
  <text x="65" y="66" text-anchor="middle" font-size="10" font-weight="600" fill="#1e40af">Ripples</text>
  <text x="65" y="80" text-anchor="middle" font-size="8.5" fill="#64748b">d &lt; 0.6 mm</text>
  <rect x="122" y="46" width="94" height="46" rx="4" fill="#fff" stroke="#93c5fd"/>
  <text x="169" y="66" text-anchor="middle" font-size="10" font-weight="600" fill="#1e40af">Dunes /</text>
  <text x="169" y="80" text-anchor="middle" font-size="8.5" fill="#64748b">Megaripples</text>
  <rect x="228" y="46" width="90" height="46" rx="4" fill="#fff" stroke="#93c5fd"/>
  <text x="273" y="66" text-anchor="middle" font-size="10" font-weight="600" fill="#1e40af">Washed-out</text>
  <text x="273" y="80" text-anchor="middle" font-size="8.5" fill="#64748b">dunes</text>

  <line x1="339" y1="10" x2="339" y2="112" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="339" y="121" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Fr = 1 (U = √gD)</text>

  <rect x="348" y="16" width="324" height="90" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
  <text x="510" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">UPPER FLOW REGIME (Fr &gt; 1 · Supercritical)</text>
  <rect x="360" y="46" width="92" height="46" rx="4" fill="#fff" stroke="#fca5a5"/>
  <text x="406" y="66" text-anchor="middle" font-size="10" font-weight="600" fill="#b91c1c">Upper Plane</text>
  <text x="406" y="80" text-anchor="middle" font-size="8.5" fill="#64748b">Bed (lineation)</text>
  <rect x="464" y="46" width="92" height="46" rx="4" fill="#fff" stroke="#fca5a5"/>
  <text x="510" y="66" text-anchor="middle" font-size="10" font-weight="600" fill="#b91c1c">Antidunes</text>
  <text x="510" y="80" text-anchor="middle" font-size="8.5" fill="#64748b">Upstream dip</text>
  <rect x="568" y="46" width="92" height="46" rx="4" fill="#fff" stroke="#fca5a5"/>
  <text x="614" y="66" text-anchor="middle" font-size="10" font-weight="600" fill="#b91c1c">Chutes &amp;</text>
  <text x="614" y="80" text-anchor="middle" font-size="8.5" fill="#64748b">Pools</text>
</svg>
${key('For <b>antidunes</b> to form, flow must be supercritical ($Fr \\ge 1$), so $U_{\\min} = \\sqrt{gD}$. Antidunes are <b>in phase</b> with standing surface waves and migrate upstream.')}

<h3 data-sec="Sedimentary Structures">4. Primary &amp; Secondary Structures (Way-Up &amp; Paleocurrents)</h3>
${C('Primary sedimentary structures record depositional processes, <b>paleocurrent direction</b>, and stratigraphic <b>younging (way-up)</b>. Secondary structures form post-depositionally via compaction, liquefaction, desiccation, or pressure solution.')}

<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Way-up criteria schematic">
  <rect x="8" y="8" width="158" height="114" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="87" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Cross-bedding</text>
  <line x1="20" y1="42" x2="154" y2="42" stroke="#334155" stroke-width="1.4"/>
  <path d="M26,86 Q44,86 64,42 M52,86 Q70,86 90,42 M78,86 Q96,86 116,42 M104,86 Q122,86 142,42" fill="none" stroke="#2563eb" stroke-width="1.4"/>
  <line x1="20" y1="86" x2="154" y2="86" stroke="#334155" stroke-width="1.4"/>
  <text x="87" y="101" text-anchor="middle" font-size="8.5" fill="#1e3a8a">Truncated at TOP</text>
  <text x="87" y="113" text-anchor="middle" font-size="8.5" fill="#475569">Asymptotic at BASE</text>

  <rect x="176" y="8" width="158" height="114" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="255" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Normal Graded Bed</text>
  <rect x="198" y="38" width="114" height="50" fill="#fef3c7" stroke="#92400e"/>
  <circle cx="212" cy="78" r="5" fill="#78350f"/><circle cx="232" cy="78" r="5" fill="#78350f"/>
  <circle cx="252" cy="78" r="5" fill="#78350f"/><circle cx="272" cy="78" r="5" fill="#78350f"/><circle cx="294" cy="78" r="5" fill="#78350f"/>
  <circle cx="218" cy="63" r="3" fill="#b45309"/><circle cx="242" cy="63" r="3" fill="#b45309"/>
  <circle cx="268" cy="63" r="3" fill="#b45309"/><circle cx="290" cy="63" r="3" fill="#b45309"/>
  <circle cx="222" cy="48" r="1.4" fill="#d97706"/><circle cx="248" cy="48" r="1.4" fill="#d97706"/><circle cx="276" cy="48" r="1.4" fill="#d97706"/>
  <text x="255" y="101" text-anchor="middle" font-size="8.5" fill="#92400e">Fining-upward (normal)</text>
  <text x="255" y="113" text-anchor="middle" font-size="8.5" fill="#475569">Coarse at base</text>

  <rect x="344" y="8" width="158" height="114" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="423" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Flute Cast (Sole Mark)</text>
  <path d="M366,52 L480,52 L480,68 L442,68 Q418,86 392,74 Q376,68 366,68 Z" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>
  <line x1="382" y1="42" x2="452" y2="42" stroke="#16a34a" stroke-width="1.5"/>
  <polygon points="452,38 460,42 452,46" fill="#16a34a"/>
  <text x="423" y="101" text-anchor="middle" font-size="8.5" fill="#14532d">Bulbous nose UPSTREAM</text>
  <text x="423" y="113" text-anchor="middle" font-size="8.5" fill="#475569">Flared tail downstream</text>

  <rect x="512" y="8" width="160" height="114" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="592" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Mud Cracks (Desiccation)</text>
  <path d="M524,44 L544,44 L554,84 L564,44 L610,44 L620,84 L630,44 L660,44" fill="none" stroke="#991b1b" stroke-width="1.8"/>
  <line x1="524" y1="84" x2="660" y2="84" stroke="#64748b" stroke-width="1.2"/>
  <text x="592" y="101" text-anchor="middle" font-size="8.5" fill="#991b1b">V-shaped tapers DOWN</text>
  <text x="592" y="113" text-anchor="middle" font-size="8.5" fill="#475569">Subaerial exposure</text>
</svg>

${T(
  ['Structure', 'Origin / Process', 'Paleocurrent?', 'Way-Up / Key Note'],
  [
    ['Asymmetric ripple / Cross-bed', 'Unidirectional current', 'Yes (vector)', 'Top truncated; steep lee face downstream'],
    ['Herringbone cross-bed', 'Reversing tidal currents', 'Bipolar (180°)', 'Diagnostic of tidal flats'],
    ['Symmetric (wave) ripple', 'Oscillatory wave action', 'Crest ⊥ wave dir.', 'Pointed crests, rounded troughs → up'],
    ['Flute cast (scour mark)', 'Turbulent eddy erosion', 'Yes (vector)', 'On bed base; bulbous end points upstream'],
    ['Groove, prod, bounce, skip, brush', '<b>Tool marks</b> (dragged clasts)', 'Sense / lineation', 'Found on sole of turbidite sandstone'],
    ['Dish-and-pillar / Sand volcano', 'Rapid water escape (dewatering)', 'No', 'Fluid escape / liquefaction'],
    ['Convolute bed, load cast, pseudonodule', 'Liquefaction &amp; density inversion', 'No', 'Soft-sediment deformation (flame points up)'],
    ['Stylolite', 'Pressure solution (diagenesis)', 'No', 'Serrated seam; teeth ∥ max stress (σ1)'],
  ]
)}
${trap('<b>Flute casts</b> are <i>scour marks</i> (fluid eddy erosion), NOT tool marks. <b>Tool marks</b> include groove, prod, bounce, skip, brush, and roll marks.')}

<h3 data-sec="Sandstone & Carbonate Classification">5. Sandstone (QFL) &amp; Carbonate (Dunham / Folk) Classification</h3>
${C('Clastic sandstones are classified by framework composition (<b>Q</b> = quartz + chert, <b>F</b> = feldspar, <b>L/R</b> = lithic/rock fragments) and <b>matrix %</b> (&lt;15% = <i>arenite</i>; 15–75% = <i>wacke / graywacke</i>).')}

<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QFL ternary diagram for sandstones">
  <polygon points="160,18 60,136 260,136" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="155" y1="24" x2="165" y2="24" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="135" y1="48" x2="185" y2="48" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="160" y1="48" x2="160" y2="136" stroke="#2563eb" stroke-width="1.2"/>
  <text x="160" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Q (Quartz)</text>
  <text x="48" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">F (Feldspar)</text>
  <text x="272" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">L (Lithics)</text>
  <text x="160" y="40" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e3a8a">Quartz</text>
  <text x="160" y="47" text-anchor="middle" font-size="8" fill="#475569">arenite (&gt;95%)</text>
  <text x="118" y="110" text-anchor="middle" font-size="9.5" font-weight="600" fill="#991b1b">Arkose</text>
  <text x="202" y="110" text-anchor="middle" font-size="9.5" font-weight="600" fill="#14532d">Litharenite</text>
  <text x="134" y="72" text-anchor="middle" font-size="8" fill="#475569">Sub-</text>
  <text x="134" y="81" text-anchor="middle" font-size="8" fill="#475569">arkose</text>
  <text x="186" y="72" text-anchor="middle" font-size="8" fill="#475569">Sub-</text>
  <text x="186" y="81" text-anchor="middle" font-size="8" fill="#475569">lith.</text>

  <rect x="330" y="20" width="338" height="116" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="499" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Carbonate Components (Folk 1959)</text>
  <text x="346" y="60" font-size="9.5" font-weight="700" fill="#1e3a8a">Allochems (grains):</text>
  <text x="346" y="75" font-size="9.5" fill="#334155">• Ooids (Oo-) — concentric CaCO3 spheres</text>
  <text x="346" y="90" font-size="9.5" fill="#334155">• Bioclasts (Bio-) — skeletal/fossil debris</text>
  <text x="346" y="105" font-size="9.5" fill="#334155">• Peloids (Pel-) · Intraclasts (Intra-)</text>
  <text x="346" y="123" font-size="9.5" font-weight="700" fill="#991b1b">Orthochems: Micrite (mud) vs Sparite (cement)</text>
</svg>

${MATRIX(
  'Dunham (1962) Carbonate Classification (by Depositional Texture)',
  ['Mudstone', 'Wackestone', 'Packstone', 'Grainstone', 'Boundstone'],
  [
    ['Support', 'Mud-supported', 'Mud-supported', '<b>Grain-supported</b>', '<b>Grain-supported</b>', 'Organically bound'],
    ['Mud (&lt;20 μm)', 'Present', 'Present', '<b>Contains mud</b>', 'Mud-free (spar)', 'Variable'],
    ['Grains %', '&lt; 10% grains', '&gt; 10% grains', 'Abundant', 'Abundant', 'In-situ framework'],
  ]
)}
${key('High-energy shoals wash out lime mud → <b>Grainstone</b> (Folk: <i>Oosparite</i>). Quiet lagoons trap mud → <b>Mudstone/Wackestone</b> (Folk: <i>Biomicrite</i>).')}

<h3 data-sec="Depositional Environments & Diagenesis">6. Depositional Environments, Facies &amp; Diagenesis</h3>
${C('<b>Facies</b> reflect the physical, chemical, and biological signature of a depositional environment. Vertical successions obey <b>Walther’s Law</b>: only facies deposited laterally adjacent to one another succeed each other conformably.')}

<svg viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Point bar and Bouma sequence">
  <rect x="8" y="8" width="322" height="128" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="169" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Meandering River: Point Bar (Fining-Up)</text>
  <rect x="26" y="34" width="110" height="22" fill="#e2e8f0" stroke="#64748b"/><text x="81" y="49" text-anchor="middle" font-size="8.5" fill="#1e293b">Floodplain mud</text>
  <rect x="26" y="56" width="128" height="22" fill="#fef08a" stroke="#ca8a04"/><text x="90" y="71" text-anchor="middle" font-size="8.5" fill="#713f12">Ripple cross-lam. sand</text>
  <rect x="26" y="78" width="146" height="22" fill="#fdba74" stroke="#c2410c"/><text x="99" y="93" text-anchor="middle" font-size="8.5" fill="#7c2d12">Trough cross-bed sand</text>
  <rect x="26" y="100" width="164" height="22" fill="#cbd5e1" stroke="#334155"/><text x="108" y="115" text-anchor="middle" font-size="8.5" fill="#0f172a">Basal channel lag (gravel)</text>
  <text x="252" y="64" text-anchor="middle" font-size="9" fill="#475569">↑ Fining upward</text>
  <text x="252" y="78" text-anchor="middle" font-size="9" fill="#475569">Sharp erosive</text>
  <text x="252" y="90" text-anchor="middle" font-size="9" fill="#475569">basal contact</text>

  <rect x="348" y="8" width="324" height="128" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Turbidite: Bouma Sequence (Ta–Te)</text>
  <rect x="366" y="34" width="110" height="18" fill="#cbd5e1" stroke="#475569"/><text x="421" y="46" text-anchor="middle" font-size="8.5" fill="#0f172a">Te: Pelagic mud</text>
  <rect x="366" y="52" width="122" height="18" fill="#e2e8f0" stroke="#475569"/><text x="427" y="64" text-anchor="middle" font-size="8.5" fill="#0f172a">Td: Laminated silt</text>
  <rect x="366" y="70" width="136" height="18" fill="#fef08a" stroke="#ca8a04"/><text x="434" y="82" text-anchor="middle" font-size="8.5" fill="#713f12">Tc: Ripple / convolute</text>
  <rect x="366" y="88" width="150" height="18" fill="#fed7aa" stroke="#ea580c"/><text x="441" y="100" text-anchor="middle" font-size="8.5" fill="#7c2d12">Tb: Upper plane lam.</text>
  <rect x="366" y="106" width="166" height="18" fill="#fca5a5" stroke="#b91c1c"/><text x="449" y="118" text-anchor="middle" font-size="8.5" fill="#7f1d1d">Ta: Massive / graded</text>
  <text x="596" y="72" text-anchor="middle" font-size="9" fill="#475569">Waning</text>
  <text x="596" y="84" text-anchor="middle" font-size="9" fill="#475569">turbidity</text>
  <text x="596" y="96" text-anchor="middle" font-size="9" fill="#475569">current</text>
</svg>

${T(
  ['Environment / Process', 'Diagnostic Features &amp; Wind/Flow Regime'],
  [
    ['Aeolian Dunes (Wind)', '<b>Unidirectional</b>: Barchan (crescent, horns downwind), Transverse (ridges ⊥ wind), Parabolic (horns upwind). <b>Bidirectional</b>: Longitudinal/Seif. <b>Multidirectional</b>: Star dune.'],
    ['Sediment-Gravity Flows', 'Debris flow (matrix strength), Grain flow (dispersive pressure), Fluidized flow (escaping pore fluid), Turbidity current (fluid turbulence). <i>Not</i> gravity flow: normal traction/fluvial current.'],
    ['Diagenesis Processes', 'Compaction, cementation (calcite/silica/iron oxide), recrystallization, neomorphism (aragonite → calcite), dolomitization, pressure solution (<b>stylolites</b>).'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Point Bar Succession [JAM GG 2026]', 'Which one of the following is characteristic of a point bar succession?', '<b>Fining-upward succession</b> with a sharp erosive base (channel lag conglomerate), overlain by trough cross-bedded sandstone, ripple cross-laminated fine sand, and capped by floodplain mudstone.')}
${ex('2. Dunham Classification [JAM GG 2025]', 'According to Dunham’s classification, which limestone is grain-supported and contains mud?', '<b>Packstone</b>. (Mudstone/wackestone are mud-supported; grainstone is grain-supported and mud-free; boundstone is organically bound.)')}
${ex('3. Krumbein Phi (φ) Scale [JAM GG 2024 NAT]', 'The value of $\\phi$ of a sediment grain having a diameter of $0.125\\text{ mm}$ is ____.', '$0.125 = 1/8 = 2^{-3}\\text{ mm}$. Therefore $\\phi = -\\log_2(2^{-3}) = \\mathbf{3}$.')}
${ex('4. Structure–Process Match [JAM GG 2024]', 'Match: (P) Stylolite, (Q) Pseudonodule with (1) Liquefaction, (2) Diagenesis.', '<b>P–2, Q–1</b>. Stylolites form by pressure solution during <b>diagenesis</b>; pseudonodules form by density inversion and <b>liquefaction</b>.')}
${ex('5. Stokes’ Law Equal Settling [JAM GG 2023 NAT]', 'Spherical grains ($d_1=2\\text{ mm}$, $\\rho_1=3\\text{ g/cm}^3$) and grains of $\\rho_2=2\\text{ g/cm}^3$ settle in water ($\\rho_f=1\\text{ g/cm}^3$) at the same terminal velocity. Find $d_2$.', '$d_2 = d_1\\sqrt{\\frac{\\rho_1-\\rho_f}{\\rho_2-\\rho_f}} = 2\\sqrt{\\frac{3-1}{2-1}} = 2\\sqrt{2} = \\mathbf{2.83\\text{ mm}}$.')}
${ex('6. Antidunes Minimum Velocity [JAM GG 2023 NAT]', 'A $1\\text{ m}$ deep sheet-like water flow develops antidunes ($g=10\\text{ m/s}^2$). Find minimum velocity $U$.', 'Antidunes require $Fr \\ge 1 \\implies U_{\\min} = \\sqrt{gD} = \\sqrt{10 \\times 1} = \\sqrt{10} \\approx \\mathbf{3.16\\text{ m/s}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Phi scale: $\\phi = -\\log_2 d$; memorize $1\\text{ mm}=0\\phi$, $0.125\\text{ mm}=3\\phi$, $0.0625\\text{ mm}=4\\phi$.',
  'Stokes’ law scales as $v_t \\propto (\\rho_s-\\rho_f)d^2$; equal-settling diameter ratio uses square root of density contrast.',
  'Froude number $Fr=U/\\sqrt{gD}=1$ separates lower flow regime (ripples, dunes) from upper (plane bed, antidunes).',
  'Flute cast = scour mark (bulbous end upstream); groove/prod/bounce/skip/brush = tool marks.',
  'Dunham: Packstone = grain-supported + mud; Grainstone = grain-supported + mud-free.',
  'Point bar = fining-upward; Bouma sequence = $T_a$ (graded) → $T_b$ (plane) → $T_c$ (ripple/convolute) → $T_d$ (silt) → $T_e$ (mud).',
])}
{{CTA}}`;
