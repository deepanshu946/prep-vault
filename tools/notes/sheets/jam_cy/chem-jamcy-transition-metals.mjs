import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY revision for Transition Metals, Coordination Chemistry, Organometallics, Kinetics & f-Block.',
  refs: ['Huheey, Keiter & Keiter — Inorganic Chemistry', 'Shriver & Atkins — Inorganic Chemistry', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'CFT (Oh/Td/Sq-planar, CFSE, spectrochemical series, Jahn–Teller), magnetism, electronic spectra/Orgel/selection rules, 18e rule, carbonyls & synergic bonding, IR νCO, catalysis, substitution kinetics, trans effect, inner/outer-sphere ET, lanthanides & actinides.',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '66 (MCQ 37, MSQ 12, NAT 17)'],
  ['Weightage', 'Highest in Inorganic (~15–18%)'],
  ['Core Split', 'Bonding 29 · Organometallics 20 · Coord. 17'],
  ['Top Traps', 'HS/LS CFSE, μ_eff vs orbital, νCO vs M–C, Laporte/spin rules'],
])}
${MAP('Big-Picture Concept Map: Transition Metals & Coordination Chemistry', `<svg id="tm-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="tm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">d &amp; f-Block Chemistry</text>
  <line x1="275" y1="46" x2="85" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#tm-arr)"/>
  <line x1="315" y1="46" x2="215" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#tm-arr)"/>
  <line x1="340" y1="46" x2="340" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#tm-arr)"/>
  <line x1="365" y1="46" x2="465" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#tm-arr)"/>
  <line x1="405" y1="46" x2="595" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#tm-arr)"/>

  <rect x="12" y="76" width="144" height="62" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="84" y="97" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">CFT &amp; Magnetism</text>
  <text x="84" y="114" text-anchor="middle" fill="#334155" font-size="10">Oh / Td / Sq-Pl, CFSE</text>
  <text x="84" y="128" text-anchor="middle" fill="#334155" font-size="10">Jahn–Teller, μ_s &amp; orbital</text>

  <rect x="166" y="76" width="110" height="62" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="221" y="97" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">Spectra</text>
  <text x="221" y="114" text-anchor="middle" fill="#334155" font-size="10">Laporte &amp; Spin</text>
  <text x="221" y="128" text-anchor="middle" fill="#334155" font-size="10">Orgel &amp; CT bands</text>

  <rect x="286" y="76" width="116" height="62" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="344" y="97" text-anchor="middle" fill="#a16207" font-size="11.5" font-weight="700">Organometallics</text>
  <text x="344" y="114" text-anchor="middle" fill="#334155" font-size="10">18e Rule, η-ligands</text>
  <text x="344" y="128" text-anchor="middle" fill="#334155" font-size="10">Synergic CO, νCO</text>

  <rect x="412" y="76" width="122" height="62" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="1.4"/>
  <text x="473" y="97" text-anchor="middle" fill="#7e22ce" font-size="11.5" font-weight="700">Kinetics &amp; ET</text>
  <text x="473" y="114" text-anchor="middle" fill="#334155" font-size="10">Labile/Inert, Trans</text>
  <text x="473" y="128" text-anchor="middle" fill="#334155" font-size="10">Inner / Outer Sphere</text>

  <rect x="544" y="76" width="124" height="62" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/>
  <text x="606" y="97" text-anchor="middle" fill="#be123c" font-size="11.5" font-weight="700">f-Block</text>
  <text x="606" y="114" text-anchor="middle" fill="#334155" font-size="10">Ln Contraction</text>
  <text x="606" y="128" text-anchor="middle" fill="#334155" font-size="10">μ_J, f–f vs Actinides</text>
</svg>`, 'Every JAM CY coordination question connects crystal field splitting to magnetism, colour, kinetics, or π-backbonding.')}

<h3 data-sec="1. Crystal Field Theory & Splitting">1. Crystal Field Theory (CFT) &amp; Splitting</h3>
${C('Crystal Field Theory treats ligands as negative point charges (or dipoles) that electrostatically lift the degeneracy of the five metal <em>d</em>-orbitals while keeping the average energy (barycentre) constant. Orbitals pointing directly at ligands are destabilised; orbitals lying between ligands are stabilised.')}
${MAP('d-Orbital Splitting in Tetrahedral, Octahedral & Square Planar Fields', `<svg id="tm-cft" viewBox="0 0 680 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Barycentre reference line -->
  <line x1="20" y1="108" x2="660" y2="108" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="340" y="102" text-anchor="middle" fill="#64748b" font-size="9.5">Barycentre (E = 0)</text>

  <!-- Free ion -->
  <text x="72" y="20" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Free Ion (Spherical)</text>
  <line x1="32" y1="108" x2="112" y2="108" stroke="#0f172a" stroke-width="2.5"/>
  <text x="72" y="125" text-anchor="middle" fill="#475569" font-size="9.5">5 degenerate d</text>

  <!-- Tetrahedral -->
  <text x="230" y="20" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Tetrahedral (Td)</text>
  <text x="230" y="34" text-anchor="middle" fill="#64748b" font-size="9.5">Δt = (4/9) Δo (no g/u)</text>
  <line x1="175" y1="84" x2="285" y2="84" stroke="#2563eb" stroke-width="2.5"/>
  <text x="230" y="77" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="600">t₂ (+0.4 Δt): xy, yz, xz</text>
  <line x1="185" y1="142" x2="275" y2="142" stroke="#2563eb" stroke-width="2.5"/>
  <text x="230" y="157" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="600">e (−0.6 Δt): x²−y², z²</text>
  <line x1="288" y1="84" x2="288" y2="142" stroke="#2563eb" stroke-width="1"/>
  <text x="300" y="116" fill="#2563eb" font-size="9.5">Δt</text>

  <!-- Octahedral -->
  <text x="415" y="20" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Octahedral (Oh)</text>
  <text x="415" y="34" text-anchor="middle" fill="#64748b" font-size="9.5">Centro-symmetric (g labels)</text>
  <line x1="362" y1="54" x2="468" y2="54" stroke="#16a34a" stroke-width="2.5"/>
  <text x="415" y="47" text-anchor="middle" fill="#15803d" font-size="10" font-weight="600">e_g (+0.6 Δo): x²−y², z²</text>
  <line x1="358" y1="146" x2="472" y2="146" stroke="#16a34a" stroke-width="2.5"/>
  <text x="415" y="161" text-anchor="middle" fill="#15803d" font-size="10" font-weight="600">t₂g (−0.4 Δo): xy, yz, xz</text>
  <line x1="474" y1="54" x2="474" y2="146" stroke="#16a34a" stroke-width="1"/>
  <text x="488" y="102" fill="#15803d" font-size="9.5">Δo</text>

  <!-- Square Planar -->
  <text x="588" y="20" text-anchor="middle" fill="#9333ea" font-size="11" font-weight="700">Square Planar (D₄h)</text>
  <text x="588" y="34" text-anchor="middle" fill="#64748b" font-size="9.5">Δsp ≈ 1.3 Δo (z-ligands ∞)</text>
  <line x1="540" y1="48" x2="636" y2="48" stroke="#9333ea" stroke-width="2.5"/>
  <text x="588" y="42" text-anchor="middle" fill="#7e22ce" font-size="9.5" font-weight="600">b₁g: x²−y² (+1.228 Δo)</text>
  <line x1="540" y1="88" x2="636" y2="88" stroke="#9333ea" stroke-width="2.5"/>
  <text x="588" y="82" text-anchor="middle" fill="#7e22ce" font-size="9.5" font-weight="600">b₂g: xy (+0.228 Δo)</text>
  <line x1="540" y1="138" x2="636" y2="138" stroke="#9333ea" stroke-width="2.5"/>
  <text x="588" y="132" text-anchor="middle" fill="#7e22ce" font-size="9.5" font-weight="600">a₁g: z² (−0.428 Δo)</text>
  <line x1="540" y1="176" x2="636" y2="176" stroke="#9333ea" stroke-width="2.5"/>
  <text x="588" y="191" text-anchor="middle" fill="#7e22ce" font-size="9.5" font-weight="600">e_g: xz, yz (−0.514 Δo)</text>
</svg>`, 'For d⁸ ions like Ni²⁺ (strong field), Pd²⁺, Pt²⁺, Au³⁺, square planar geometry gives huge CFSE stabilization (2.456 Δo).')}

${bento(
  span(6, F('Octahedral CFSE', '$\\text{CFSE}_o = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + p\\,P$', 'p = extra pairing vs free ion')),
  span(6, F('Tetrahedral Splitting', '$\\Delta_t \\approx \\frac{4}{9}\\Delta_o\\quad (\\text{always high-spin})$', '4 ligands, no direct d-orbital overlap'))
)}
${bento(
  span(6, F('High-Spin vs Low-Spin Criterion', '$\\Delta_o < P \\Rightarrow \\text{HS};\\quad \\Delta_o > P \\Rightarrow \\text{LS}$', 'P = mean pairing energy')),
  span(6, F('Square Planar CFSE (d⁸)', '$\\Delta_{\\text{sp}} \\approx 1.3\\,\\Delta_o\\;(x^2-y^2 \\text{ highest})$', 'Favourite for 4d/5d d⁸ & strong-field 3d d⁸'))
)}

${T(['Config.', 'High-Spin (t₂g, e_g)', 'CFSE (HS)', 'Unpaired e⁻ (HS)', 'Low-Spin (t₂g, e_g)', 'CFSE (LS)', 'Unpaired e⁻ (LS)'], [
  ['d¹', 't₂g¹ e_g⁰', '−0.4 Δo', '1', 'Same', '−0.4 Δo', '1'],
  ['d²', 't₂g² e_g⁰', '−0.8 Δo', '2', 'Same', '−0.8 Δo', '2'],
  ['d³', 't₂g³ e_g⁰', '−1.2 Δo', '3', 'Same', '−1.2 Δo', '3'],
  ['d⁴', 't₂g³ e_g¹', '−0.6 Δo', '4', 't₂g⁴ e_g⁰', '−1.6 Δo + P', '2'],
  ['d⁵', 't₂g³ e_g²', '0.0 Δo', '5', 't₂g⁵ e_g⁰', '−2.0 Δo + 2P', '1'],
  ['d⁶', 't₂g⁴ e_g²', '−0.4 Δo', '4', 't₂g⁶ e_g⁰', '−2.4 Δo + 2P', '0'],
  ['d⁷', 't₂g⁵ e_g²', '−0.8 Δo', '3', 't₂g⁶ e_g¹', '−1.8 Δo + P', '1'],
  ['d⁸', 't₂g⁶ e_g²', '−1.2 Δo', '2', 'Same', '−1.2 Δo', '2'],
  ['d⁹', 't₂g⁶ e_g³', '−0.6 Δo', '1', 'Same', '−0.6 Δo', '1'],
  ['d¹⁰', 't₂g⁶ e_g⁴', '0.0 Δo', '0', 'Same', '0.0 Δo', '0'],
])}

${C('<strong>Spectrochemical Series (increasing $\\Delta_o$):</strong> ' +
  '$\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{S}^{2-} < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^- < \\text{EDTA}^{4-} < \\text{NH}_3 < \\text{en} < \\text{bpy} < \\text{phen} < \\text{NO}_2^- < \\text{PPh}_3 < \\text{CN}^- < \\text{CO}$.')}
${key('<strong>Factors increasing $\\Delta_o$:</strong> (1) Higher metal oxidation state ($\\Delta_o$ increases ~50% from M²⁺ to M³⁺). (2) Down the group: $3d < 4d < 5d$ (+30–50% per period; hence almost all $4d$/$5d$ octahedral complexes are low-spin). (3) Stronger $\\pi$-acceptor ligands (CO, CN⁻). (4) Geometry: $\\Delta_{\\text{sp}} > \\Delta_o > \\Delta_t$.')}

<h3 data-sec="2. Jahn–Teller Distortion">2. Jahn–Teller (JT) Distortion</h3>
${DEF('Jahn–Teller Theorem', 'Any non-linear molecule with a spatially degenerate electronic ground state undergoes a geometric distortion to remove the degeneracy and lower its total energy.')}
${MAP('Jahn–Teller Distortion in d⁹ Octahedral Complex (e.g., [Cu(H₂O)₆]²⁺)', `<svg id="tm-jt" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Regular Oh -->
  <text x="110" y="20" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Regular Oh (degenerate e_g)</text>
  <line x1="55" y1="55" x2="165" y2="55" stroke="#334155" stroke-width="2.2"/>
  <text x="110" y="47" text-anchor="middle" fill="#334155" font-size="9.5">e_g: x²−y², z² (3e⁻)</text>
  <line x1="55" y1="120" x2="165" y2="120" stroke="#334155" stroke-width="2.2"/>
  <text x="110" y="136" text-anchor="middle" fill="#334155" font-size="9.5">t₂g: xy, yz, xz (6e⁻)</text>

  <!-- Arrow right -->
  <line x1="185" y1="88" x2="265" y2="88" stroke="#16a34a" stroke-width="1.8"/>
  <polygon points="265,83 275,88 265,93" fill="#16a34a"/>
  <text x="230" y="79" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">z-out</text>
  <text x="230" y="102" text-anchor="middle" fill="#15803d" font-size="9">(most common)</text>

  <!-- z-out -->
  <text x="370" y="20" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Tetragonal Elongation (z-out)</text>
  <line x1="320" y1="40" x2="420" y2="40" stroke="#16a34a" stroke-width="2.2"/>
  <text x="370" y="34" text-anchor="middle" fill="#15803d" font-size="9.5">x²−y² (+½ δ₁) [1e⁻]</text>
  <line x1="320" y1="70" x2="420" y2="70" stroke="#16a34a" stroke-width="2.2"/>
  <text x="370" y="84" text-anchor="middle" fill="#15803d" font-size="9.5">z² (−½ δ₁) [2e⁻]</text>
  <line x1="320" y1="110" x2="420" y2="110" stroke="#64748b" stroke-width="1.8"/>
  <text x="370" y="104" text-anchor="middle" fill="#475569" font-size="9">xy (+⅔ δ₂)</text>
  <line x1="320" y1="130" x2="420" y2="130" stroke="#64748b" stroke-width="1.8"/>
  <text x="370" y="144" text-anchor="middle" fill="#475569" font-size="9">xz, yz (−⅓ δ₂)</text>

  <!-- Box summary -->
  <rect x="465" y="30" width="200" height="105" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="565" y="50" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="700">JT Strength (Octahedral)</text>
  <text x="565" y="68" text-anchor="middle" fill="#334155" font-size="9.8">Strong JT (e_g uneven):</text>
  <text x="565" y="82" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">d⁴(HS), d⁷(LS), d⁹</text>
  <text x="565" y="102" text-anchor="middle" fill="#334155" font-size="9.8">Weak JT (t₂g uneven):</text>
  <text x="565" y="116" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">d¹, d², d⁴(LS), d⁵(LS), d⁶(HS), d⁷(HS)</text>
</svg>`, 'For d⁹ [Cu(H₂O)₆]²⁺: 2 long axial bonds, 4 short equatorial bonds. Net stabilization = −½ δ₁.')}
${trap('Symmetrically occupied $t_{2g}$ and $e_g$ configurations ($d^3, d^5\\text{(HS)}, d^6\\text{(LS)}, d^8, d^{10}, d^0$) have <strong>NO ground-state electronic degeneracy</strong> and show NO Jahn–Teller distortion!')}

<h3 data-sec="3. Magnetic Properties">3. Magnetic Properties &amp; Orbital Contribution</h3>
${bento(
  span(6, F('Spin-Only Magnetic Moment', '$\\mu_s = \\sqrt{n(n+2)}\\;\\text{BM}$', 'n = number of unpaired electrons')),
  span(6, F('With Orbital Contribution', '$\\mu_{s+L} = \\sqrt{4S(S+1) + L(L+1)}\\;\\text{BM}$', 'Only when ground term is T (t₂g uneven)'))
)}
${T(['n (unpaired e⁻)', '1', '2', '3', '4', '5'], [
  ['μ_s (BM)', '1.73', '2.83', '3.87', '4.90', '5.92'],
])}
${VS('Orbital Contribution in Octahedral Complexes',
  '<strong>Present (T₁g / T₂g ground term)</strong><br/>Asymmetric $t_{2g}$ occupancy allows rotation of one $t_{2g}$ orbital into another around the $z$-axis ($d_{xz} \\leftrightarrow d_{yz}$):<br/>$d^1, d^2, d^4\\text{(LS)}, d^5\\text{(LS)}, d^6\\text{(HS)}, d^7\\text{(HS)}$.',
  '<strong>Quenched (A or E ground term)</strong><br/>Symmetric $t_{2g}$ occupancy prevents orbital circulation:<br/>$d^3, d^4\\text{(HS)}, d^5\\text{(HS)}, d^6\\text{(LS)}, d^7\\text{(LS)}, d^8, d^9$.'
)}

<h3 data-sec="4. Electronic Spectra & Orgel Diagrams">4. Electronic Spectra, Selection Rules &amp; Orgel Diagrams</h3>
${bento(
  span(6, F('Spin Selection Rule', '$\\Delta S = 0$', 'Multiplicity must not change')),
  span(6, F('Laporte Selection Rule', '$\\Delta l = \\pm 1\\;(g \\leftrightarrow u)$', 'g→g and u→u are forbidden'))
)}
${T(['Transition Type', 'Laporte', 'Spin', 'Typical ε (M⁻¹ cm⁻¹)', 'Examples'], [
  ['Spin- & Laporte-forbidden', 'Forbidden', 'Forbidden', '0.01 – 1', '[Mn(H₂O)₆]²⁺, [Fe(H₂O)₆]³⁺ (d⁵ HS)'],
  ['Laporte-forbidden, Spin-allowed', 'Forbidden', 'Allowed', '1 – 100', '[Ti(H₂O)₆]³⁺, [Cu(H₂O)₆]²⁺ (Oh d–d)'],
  ['Tetrahedral d–d (p–d mixing)', 'Relaxed', 'Allowed', '100 – 1000', '[CoCl₄]²⁻ (deep blue)'],
  ['Charge Transfer (LMCT / MLCT)', 'Allowed', 'Allowed', '10³ – 10⁵', 'MnO₄⁻, CrO₄²⁻, [Fe(bpy)₃]²⁺'],
])}
${MAP('Orgel Diagrams (High-Spin Octahedral & Tetrahedral Spin-Allowed d–d Transitions)', `<svg id="tm-orgel" viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- D-term panel -->
  <rect x="18" y="16" width="305" height="145" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="170" y="34" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">D-Term (1 Transition): d¹, d⁹, d⁴, d⁶</text>
  <line x1="170" y1="45" x2="170" y2="148" stroke="#64748b" stroke-width="1.2"/>
  <text x="170" y="158" text-anchor="middle" fill="#475569" font-size="9">Δ = 0 (Free Ion D)</text>
  <!-- Left: d4, d9 (Oh) / d1, d6 (Td) -->
  <line x1="170" y1="95" x2="45" y2="55" stroke="#2563eb" stroke-width="2"/>
  <line x1="170" y1="95" x2="45" y2="138" stroke="#2563eb" stroke-width="2"/>
  <text x="85" y="54" fill="#1d4ed8" font-size="9.5" font-weight="600">T₂(g)</text>
  <text x="85" y="140" fill="#1d4ed8" font-size="9.5" font-weight="600">E(g)</text>
  <text x="90" y="158" text-anchor="middle" fill="#475569" font-size="9">Oh: d⁴, d⁹ | Td: d¹, d⁶</text>
  <!-- Right: d1, d6 (Oh) / d4, d9 (Td) -->
  <line x1="170" y1="95" x2="295" y2="55" stroke="#16a34a" stroke-width="2"/>
  <line x1="170" y1="95" x2="295" y2="138" stroke="#16a34a" stroke-width="2"/>
  <text x="245" y="54" fill="#15803d" font-size="9.5" font-weight="600">E(g)</text>
  <text x="245" y="140" fill="#15803d" font-size="9.5" font-weight="600">T₂(g)</text>
  <text x="250" y="158" text-anchor="middle" fill="#475569" font-size="9">Oh: d¹, d⁶ | Td: d⁴, d⁹</text>

  <!-- F-term panel -->
  <rect x="357" y="16" width="305" height="145" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="510" y="34" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">F-Term (3 Transitions): d², d³, d⁷, d⁸</text>
  <line x1="510" y1="45" x2="510" y2="148" stroke="#64748b" stroke-width="1.2"/>
  <text x="510" y="158" text-anchor="middle" fill="#475569" font-size="9">Δ = 0 (F + P)</text>
  <!-- Left: d2, d7 (Oh) / d3, d8 (Td) -->
  <line x1="510" y1="108" x2="380" y2="140" stroke="#9333ea" stroke-width="1.8"/>
  <line x1="510" y1="108" x2="380" y2="108" stroke="#9333ea" stroke-width="1.8"/>
  <line x1="510" y1="108" x2="380" y2="75" stroke="#9333ea" stroke-width="1.8"/>
  <line x1="510" y1="58" x2="380" y2="50" stroke="#dc2626" stroke-width="1.8"/>
  <text x="415" y="143" fill="#7e22ce" font-size="8.8">T₁(g)(F)</text>
  <text x="415" y="102" fill="#7e22ce" font-size="8.8">T₂(g)(F)</text>
  <text x="415" y="74" fill="#7e22ce" font-size="8.8">A₂(g)(F)</text>
  <text x="415" y="47" fill="#b91c1c" font-size="8.8">T₁(g)(P)</text>
  <text x="430" y="158" text-anchor="middle" fill="#475569" font-size="9">Oh: d², d⁷ | Td: d³, d⁸</text>
  <!-- Right: d3, d8 (Oh) / d2, d7 (Td) -->
  <line x1="510" y1="108" x2="640" y2="140" stroke="#ca8a04" stroke-width="1.8"/>
  <line x1="510" y1="108" x2="640" y2="108" stroke="#ca8a04" stroke-width="1.8"/>
  <line x1="510" y1="108" x2="640" y2="75" stroke="#ca8a04" stroke-width="1.8"/>
  <line x1="510" y1="58" x2="640" y2="50" stroke="#dc2626" stroke-width="1.8"/>
  <text x="595" y="143" fill="#a16207" font-size="8.8">A₂(g)(F)</text>
  <text x="595" y="102" fill="#a16207" font-size="8.8">T₂(g)(F)</text>
  <text x="595" y="74" fill="#a16207" font-size="8.8">T₁(g)(F)</text>
  <text x="595" y="47" fill="#b91c1c" font-size="8.8">T₁(g)(P)</text>
  <text x="590" y="158" text-anchor="middle" fill="#475569" font-size="9">Oh: d³, d⁸ | Td: d², d⁷</text>
</svg>`, 'High-spin d⁵ (⁶A₁g) has NO spin-allowed d–d transitions (pale pink [Mn(H₂O)₆]²⁺). LMCT energy increases when the metal is harder to reduce or the ligand is harder to oxidize: e.g. MnO₄⁻ < CrO₄²⁻ < VO₄³⁻.')}

<h3 data-sec="5. Organometallics & Metal Carbonyls">5. Organometallics, 18-Electron Rule &amp; Metal Carbonyls</h3>
${C('The <strong>18-electron rule</strong> corresponds to a filled valence shell ($ns^2 (n-1)d^{10} np^6$). Count electrons using the <strong>neutral-atom method</strong>: metal group number + ligand electron donations − charge. Common neutral ligand counts: CO = 2, PPh₃ = 2, $\\eta^2$-C₂H₄ = 2, $\\eta^3$-allyl = 3, $\\eta^4$-butadiene = 4, $\\eta^5$-Cp = 5, $\\eta^6$-benzene = 6, $\\mu_2$-CO = 1 per metal, M–M bond = 1 per metal.')}
${MAP('Synergic σ-Donation & π-Backbonding in Metal Carbonyls (M–C≡O)', `<svg id="tm-synergic" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Metal -->
  <circle cx="150" cy="60" r="30" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="150" y="65" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="700">M</text>
  <!-- CO -->
  <rect x="330" y="42" width="60" height="36" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
  <text x="360" y="65" text-anchor="middle" fill="#15803d" font-size="14" font-weight="700">C ≡ O</text>
  <!-- Sigma donation (C -> M) -->
  <line x1="326" y1="50" x2="186" y2="50" stroke="#16a34a" stroke-width="2.2"/>
  <polygon points="186,45 176,50 186,55" fill="#16a34a"/>
  <text x="256" y="40" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">σ-donation (HOMO → empty d)</text>
  <!-- Pi backbonding (M -> CO pi*) -->
  <line x1="186" y1="72" x2="326" y2="72" stroke="#dc2626" stroke-width="2.2"/>
  <polygon points="326,67 336,72 326,77" fill="#dc2626"/>
  <text x="256" y="92" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="700">π-backbonding (filled d → π* CO)</text>
  <!-- Summary box -->
  <rect x="425" y="18" width="235" height="84" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="542" y="38" text-anchor="middle" fill="#a16207" font-size="10.5" font-weight="700">More π-backbonding (↓ charge on M)</text>
  <text x="542" y="57" text-anchor="middle" fill="#334155" font-size="10">• Stronger, shorter M–C bond</text>
  <text x="542" y="74" text-anchor="middle" fill="#334155" font-size="10">• Weaker, LONGER C–O bond</text>
  <text x="542" y="91" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">• LOWER IR νCO (cm⁻¹)</text>
</svg>`, 'Compare isoelectronic hexacarbonyls: [V(CO)₆]⁻ (νCO ≈ 1860 cm⁻¹) < [Cr(CO)₆] (2000) < [Mn(CO)₆]⁺ (2090) < free CO (2143) < H₃B·CO (2164 cm⁻¹, σ-only!).')}

${T(['Catalyst / Reaction', 'Key Organometallic Species', 'Reaction Type'], [
  ['Wilkinson’s catalyst', '[RhCl(PPh₃)₃] (16e⁻, d⁸, sq-planar)', 'Homogeneous hydrogenation of alkenes'],
  ['Monsanto acetic acid', '[RhI₂(CO)₂]⁻', 'CH₃OH + CO → CH₃COOH'],
  ['Hydroformylation (oxo)', '[HCo(CO)₄] or [HRh(CO)(PPh₃)₃]', 'Alkene + CO + H₂ → aldehyde'],
  ['Wacker process', 'PdCl₂ / CuCl₂', 'C₂H₄ + ½O₂ → CH₃CHO'],
  ['Ziegler–Natta', 'TiCl₄ + Al(C₂H₅)₃', 'Stereospecific alkene polymerization'],
])}

<h3 data-sec="6. Substitution Kinetics & Electron Transfer">6. Kinetics, Trans Effect &amp; Electron Transfer</h3>
${VS('Inert vs Labile Complexes (Taube)',
  '<strong>Inert (slow substitution, t₁/₂ &gt; 1 min)</strong><br/>Large negative CFAE (loss of CFSE in transition state):<br/>$d^3$ ($\\text{Cr}^{3+}$), low-spin $d^4, d^5, d^6$ ($\\text{Co}^{3+}, \\text{Fe(CN)}_6^{4-}$), and $d^8$ ($\\text{Ni}^{2+}$ slow, $\\text{Pt}^{2+}$ inert).',
  '<strong>Labile (fast substitution)</strong><br/>Small or zero CFSE loss:<br/>$d^0, d^1, d^2, d^5\\text{(HS)}, d^7\\text{(HS)}, d^9, d^{10}$, and $e_g$-occupied systems ($\\text{Cr}^{2+}, \\text{Cu}^{2+}$).'
)}
${C('<strong>Trans Effect (Square Planar Pt²⁺):</strong> Ability of a ligand to direct substitution opposite (<em>trans</em>) to itself. ' +
  'Order: $\\text{H}_2\\text{O} < \\text{OH}^- < \\text{NH}_3 < \\text{py} < \\text{Cl}^- < \\text{Br}^- < \\text{I}^- < \\text{SCN}^- < \\text{PR}_3 < \\text{H}^- < \\text{CH}_3^- < \\text{CO}, \\text{CN}^-, \\text{C}_2\\text{H}_4$. ' +
  'Strong $\\pi$-acceptors (CO, CN⁻, C₂H₄) stabilise the 5-coordinate trigonal-bipyramidal transition state (<strong>kinetic</strong> effect).')}
${MAP('Inner-Sphere vs Outer-Sphere Electron Transfer', `<svg id="tm-is-os" viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Inner sphere -->
  <rect x="16" y="12" width="316" height="88" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="174" y="31" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Inner-Sphere (Bridged Intermediate)</text>
  <text x="174" y="54" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="600">[(NH₃)₅Co — Cl — Cr(H₂O)₅]⁴⁺</text>
  <text x="174" y="73" text-anchor="middle" fill="#334155" font-size="9.5">1 inert + 1 labile + bridging ligand (Cl⁻, CN⁻, N₃⁻)</text>
  <text x="174" y="88" text-anchor="middle" fill="#1d4ed8" font-size="9.5">Ligand transfers WITH the electron</text>

  <!-- Outer sphere -->
  <rect x="348" y="12" width="316" height="88" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="506" y="31" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Outer-Sphere (No Bridge)</text>
  <text x="506" y="54" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="600">[Fe(CN)₆]⁴⁻  ⋯  [Fe(CN)₆]³⁻</text>
  <text x="506" y="73" text-anchor="middle" fill="#334155" font-size="9.5">Both inert OR no bridging ligand (e.g. bpy, CN⁻)</text>
  <text x="506" y="88" text-anchor="middle" fill="#15803d" font-size="9.5">Direct e⁻ tunneling; coordination shells intact</text>
</svg>`, 'Classic Taube reaction: [Co(NH₃)₅Cl]²⁺ (inert) + [Cr(H₂O)₆]²⁺ (labile) → [Cr(H₂O)₅Cl]²⁺ (inert) + [Co(H₂O)₆]²⁺ (labile).')}

<h3 data-sec="7. Lanthanides & Actinides (f-Block)">7. Lanthanides &amp; Actinides (f-Block)</h3>
${PTS('High-Yield f-Block Facts', [
  '<strong>Lanthanide contraction:</strong> Poor shielding by $4f$ electrons causes steady ionic-radius decrease across $\\text{La}^{3+} \\to \\text{Lu}^{3+}$; makes $4d$/$5d$ pairs nearly identical in size (Zr/Hf, Nb/Ta, Mo/W).',
  '<strong>Oxidation states:</strong> +3 is universal. Stable exceptions: $\\text{Ce}^{4+}$ ($f^0$, strong oxidiser), $\\text{Eu}^{2+}$ ($f^7$, strong reducer), $\\text{Yb}^{2+}$ ($f^{14}$), $\\text{Tb}^{4+}$ ($f^7$).',
  '<strong>Magnetic moments:</strong> Spin-only fails because $4f$ orbitals are deeply buried (no quenching)! Use $\\mu = g\\sqrt{J(J+1)}\\,\\text{BM}$, where $J = |L-S|$ (less than half-filled) and $J = L+S$ (more than half-filled).',
  '<strong>Electronic spectra:</strong> Very sharp, narrow, weak $f$–$f$ bands (insensitive to ligands). Actinides ($5f$) are more extended → higher oxidation states (+4 to +7), greater crystal-field splitting, more covalent bonding.',
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. [JAM CY 2026 NAT] Unpaired electrons in [(η⁶-C₆H₆)Cr(CO)₃]',
  'Find the number of unpaired electrons of Cr in $[(\\eta^6\\text{-C}_6\\text{H}_6)\\text{Cr}(\\text{CO})_3]$.',
  'Neutral-atom count: Cr (6) + $\\eta^6$-benzene (6) + 3 × CO (6) = <strong>18e⁻</strong>. Chromium is in 0 oxidation state ($d^6$, low-spin in strong-field CO/arene environment). All 6 electrons are paired → <strong>0</strong> unpaired electrons.')}

${ex('2. [JAM CY 2026 MCQ] C–O bond length in metal carbonyls',
  'Compare C–O bond length in $[\\text{V(CO)}_6]^-$, $[\\text{Cr(CO)}_6]$, and $[\\text{Mn(CO)}_6]^+$.',
  'More negative charge on metal → stronger $\\pi$-backbonding into $\\pi^*$ of CO → weaker, <strong>longer</strong> C–O bond (and lower $\\nu_{\\text{CO}}$). Order of C–O bond length: $[\\text{V(CO)}_6]^- > [\\text{Cr(CO)}_6] > [\\text{Mn(CO)}_6]^+$.')}

${ex('3. [JAM CY 2025 NAT] Spin-allowed transitions in d² octahedral',
  'Number of spin-allowed $d$–$d$ transitions for $d^2$ octahedral (e.g., $[\\text{V(H}_2\\text{O)}_6]^{3+}$)?',
  'Ground term of $d^2$ is $^3F$ (splits into $^3T_{1g}(F)$, $^3T_{2g}(F)$, $^3A_{2g}(F)$) plus excited $^3P$ ($^3T_{1g}(P)$). All three transitions from $^3T_{1g}(F)$ to $^3T_{2g}(F)$, $^3T_{1g}(P)$, and $^3A_{2g}(F)$ are spin-allowed → <strong>3</strong>.')}

${ex('4. [JAM CY 2024 MSQ] IR νCO of borane carbonyl H₃B·CO',
  'How does $\\nu_{\\text{CO}}$ of $\\text{H}_3\\text{B}\\cdot\\text{CO}$ compare with free CO ($2143\\text{ cm}^{-1}$)?',
  'Borane ($\\text{BH}_3$) is a pure Lewis acid ($\sigma$-acceptor) with <strong>no $d$-electrons for $\\pi$-backbonding</strong>. Donation from the weakly antibonding $5\\sigma$ HOMO of CO strengthens the C–O bond → $\\nu_{\\text{CO}}$ is <strong>higher</strong> (~2164 cm⁻¹) than free CO.')}

${ex('5. [JAM CY 2025 NAT] Reduction of K₂[Ni(CN)₄]',
  'Reaction of $\\text{K}_2[\\text{Ni(CN)}_4]$ with excess K/liq. NH₃ at −33 °C yields yellow $\\text{K}_4[\\text{Ni(CN)}_4]$. Oxidation state of Ni?',
  'Charge balance: $4(+1) + x + 4(-1) = 0 \\Rightarrow x = \\mathbf{0}$. The product $[\\text{Ni(CN)}_4]^{4-}$ is tetrahedral, $d^{10}$ (18e⁻).')}

${ex('6. [JAM CY 2024 MCQ] Spin-allowed vs spin-forbidden transitions',
  'Compare $d$–$d$ transitions in $[\\text{Mn(H}_2\\text{O)}_6]^{2+}$ and $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$.',
  '$[\\text{Mn(H}_2\\text{O)}_6]^{2+}$ is $d^5$ high-spin ($^6A_{1g}$): both <strong>spin-forbidden and Laporte-forbidden</strong> ($\\varepsilon < 1$, pale pink). $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$ is $d^1$ ($^2T_{2g} \\to {}^2E_g$): <strong>spin-allowed, Laporte-forbidden</strong> ($\varepsilon \approx 5$, violet).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the IIT JAM CY exam hall', [
  'Check HS vs LS before computing CFSE or unpaired electrons ($4d$/$5d$ Oh = always LS; Td = always HS).',
  'Strong JT: $d^4$(HS), $d^7$(LS), $d^9$ in Oh. No JT: $d^3, d^5$(HS), $d^6$(LS), $d^8, d^{10}, d^0$.',
  'Orbital contribution present only when $t_{2g}$ is asymmetrically occupied ($T_{1g}/T_{2g}$ ground term).',
  'Orgel: D-term = 1 transition ($d^1, d^4, d^6, d^9$); F-term = 3 transitions ($d^2, d^3, d^7, d^8$).',
  'Metal carbonyls: negative charge ↓ $\\nu_{\\text{CO}}$, ↑ C–O length, ↑ M–C bond order. H₃B·CO has $\\nu_{\\text{CO}} > 2143\\text{ cm}^{-1}$.',
  'Lanthanides: use $\\mu_J = g\\sqrt{J(J+1)}$, never spin-only (except $\\text{Gd}^{3+}$ where $L=0$).',
])}
{{CTA}}`
