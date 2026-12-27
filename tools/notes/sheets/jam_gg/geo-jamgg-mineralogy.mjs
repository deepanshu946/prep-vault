import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM GG revision sheet covering crystallography (7 systems, Hermann-Mauguin, Miller indices, twinning), physical properties & Mohs scale, mineral chemistry calculations, optical mineralogy, and silicate structures.',
  refs: ['Klein & Dutrow — Manual of Mineral Science (23rd ed.)', 'Nesse — Introduction to Optical Mineralogy', 'IIT JAM Geology (GG) PYQs 2016–2026'],
  scope: '7 crystal systems, symmetry elements & Hermann-Mauguin notation, Miller indices, twinning, physical properties, Mohs hardness, cleavage, lustre, mineral chemistry (Mg#, wt% oxide, valence), optical mineralogy (pleochroism, birefringence, extinction, interference colors, optic sign), silicate structures (neso to tecto), rock-forming minerals',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '63 tagged (28 MCQ · 8 MSQ · 27 NAT)'],
  ['Top Weight', 'Mineral Chemistry (26) · Optical (17) · Crystallography (15)'],
  ['Core Skills', 'Formula calc (Mg#, wt%), symmetry planes, optic sign, Δn'],
  ['Common Traps', 'Uniaxial (+) vs (−), extinction in 2/m, mirror counts, O-basis'],
])}

${MAP('Big-Picture Mineralogy Concept Map', `<svg id="min-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="min-map-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="34" width="118" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="69" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Crystallography</text>
  <text x="69" y="74" text-anchor="middle" font-size="9.5" fill="#334155">7 Systems · H-M</text>
  <text x="69" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Miller · Twinning</text>

  <line x1="128" y1="70" x2="148" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#min-map-arr)"/>

  <rect x="150" y="34" width="118" height="72" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="209" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Physical Props</text>
  <text x="209" y="74" text-anchor="middle" font-size="9.5" fill="#334155">Mohs 1–10 · SG</text>
  <text x="209" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Cleavage · Lustre</text>

  <line x1="268" y1="70" x2="288" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#min-map-arr)"/>

  <rect x="290" y="34" width="118" height="72" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="349" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Mineral Chem</text>
  <text x="349" y="74" text-anchor="middle" font-size="9.5" fill="#334155">Mg# · Oxide wt%</text>
  <text x="349" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Valence · Isomorph</text>

  <line x1="408" y1="70" x2="428" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#min-map-arr)"/>

  <rect x="430" y="34" width="118" height="72" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="489" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Optical Props</text>
  <text x="489" y="74" text-anchor="middle" font-size="9.5" fill="#334155">Δn · Extinction</text>
  <text x="489" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Uniaxial / Biaxial</text>

  <line x1="548" y1="70" x2="568" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#min-map-arr)"/>

  <rect x="570" y="34" width="100" height="72" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="620" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Silicates</text>
  <text x="620" y="74" text-anchor="middle" font-size="9.5" fill="#334155">Neso → Tecto</text>
  <text x="620" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Si:O 1:4 → 1:2</text>

  <text x="340" y="130" text-anchor="middle" font-size="9.5" fill="#64748b">JAM GG links atomic symmetry → macroscopic cleavage/hardness → chemical formula → optical indicatrix → rock-forming groups</text>
</svg>`, 'High-yield flow connecting the five tested pillars of IIT JAM Geology Mineralogy.')}

<h3 data-sec="Crystal Systems & Symmetry">1. The 7 Crystal Systems & Symmetry Elements</h3>
${C('Crystals are classified into <strong>7 crystal systems</strong> and <strong>32 point groups (crystal classes)</strong> based on unit-cell axial lengths (<em>a, b, c</em>), interaxial angles (<em>α, β, γ</em>), and essential symmetry elements: proper rotation axes (<em>1, 2, 3, 4, 6</em>), rotoinversion axes (<em>1&#772;, 2&#772; = m, 3&#772;, 4&#772;, 6&#772;</em>), mirror planes (<em>m</em>), and center of symmetry (<em>i = 1&#772;</em>).')}

${MATRIX('The 7 Crystal Systems — Axial Parameters & Diagnostic Symmetry',
  ['Crystal System', 'Axial Lengths', 'Interaxial Angles', 'Essential Symmetry', 'Normal Class (H–M)', 'Key Examples'],
  [
    ['Isometric (Cubic)', 'a = b = c', 'α = β = γ = 90°', 'Four 3-fold (or 3&#772;) along ⟨111⟩', '4/m 3&#772; 2/m', 'Halite, Garnet, Pyrite, Fluorite'],
    ['Tetragonal', 'a = b ≠ c', 'α = β = γ = 90°', 'One 4-fold (or 4&#772;) along c', '4/m 2/m 2/m', 'Zircon, Rutile, Chalcopyrite'],
    ['Hexagonal', 'a₁ = a₂ = a₃ ≠ c', 'α = β = 90°, γ = 120°', 'One 6-fold (or 6&#772;) along c', '6/m 2/m 2/m', 'Quartz (β), Beryl, Apatite'],
    ['Trigonal', 'a₁ = a₂ = a₃ ≠ c', 'α = β = 90°, γ = 120°', 'One 3-fold (or 3&#772;) along c', '3&#772; 2/m', 'Calcite, Quartz (α), Tourmaline'],
    ['Orthorhombic', 'a ≠ b ≠ c', 'α = β = γ = 90°', 'Three 2-fold (or m) ⊥ axes', '2/m 2/m 2/m', 'Olivine, Orthopyroxene, Barite'],
    ['Monoclinic', 'a ≠ b ≠ c', 'α = γ = 90°, β ≠ 90°', 'One 2-fold along b (or m ⊥ b)', '2/m', 'Orthoclase, Clinopyroxene, Gypsum'],
    ['Triclinic', 'a ≠ b ≠ c', 'α ≠ β ≠ γ ≠ 90°', 'Only 1 or 1&#772; (no rotation/m)', '1&#772;', 'Plagioclase, Microcline, Kyanite'],
  ]
)}

${T('Key Isometric Point Groups (Frequently Tested in JAM GG NAT)',
  ['Crystal Class', 'Hermann–Mauguin', 'Symmetry Elements (Rotation / Mirror / Center)', 'Examples'],
  [
    ['Hexoctahedral (Normal)', '4/m 3&#772; 2/m', '3A₄, 4A₃, 6A₂, 9m, C', 'Halite, Galena, Fluorite, Garnet'],
    ['Hextetrahedral', '4&#772;3m', '3A₄ (rotoinv.), 4A₃, 6m, no C', 'Sphalerite, Tetrahedrite'],
    ['Diploidal', '2/m 3&#772;', '3A₂, 4A₃, 3m, C', 'Pyrite, Cobaltite'],
    ['Gyroidal', '432', '3A₄, 4A₃, 6A₂, 0m, no C', 'Cuprite (rare)'],
    ['Tetartoidal', '23', '3A₂, 4A₃, 0m, no C', 'Sodium chlorate'],
  ]
)}

${bento(
  span(6, key('<strong>Hermann–Mauguin Reading Rule:</strong> For isometric classes, position 1 = along <em>a</em>-axes ⟨100⟩; position 2 = along body diagonals ⟨111⟩ (always 3 or 3&#772;); position 3 = along face diagonals ⟨110⟩.')),
  span(6, trap('A <strong>slash (/)</strong> means a mirror plane is <em>perpendicular</em> to the rotation axis (e.g., <code>2/m</code>). No slash means the mirror contains the axis (e.g., <code>4&#772;3m</code> has 6 diagonal mirrors containing <em>a</em>-axes, whereas <code>2/m 3&#772;</code> has only 3 axial mirrors!).'))
)}

<h3 data-sec="Miller Indices & Twinning">2. Miller Indices, Crystal Forms & Twinning</h3>
${C('<strong>Miller indices (hkl)</strong> are the reciprocals of the fractional intercepts of a crystal face on the crystallographic axes <em>a, b, c</em>, cleared of fractions. A bar above an index (e.g., <code>1&#772;</code>) denotes a negative intercept. In the hexagonal/trigonal system, 4-index <strong>Bravais–Miller indices (hkil)</strong> satisfy <code>h + k + i = 0</code>.')}

<div class="fig-wrap">
<svg id="min-miller" viewBox="0 0 640 190" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Unit cell with (111) plane -->
  <g transform="translate(30,18)">
    <text x="105" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Plane (111): intercepts 1a, 1b, 1c</text>
    <!-- Back cube edges (dashed) -->
    <line x1="65" y1="125" x2="155" y2="125" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="65" y1="125" x2="65" y2="40" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="65" y1="125" x2="30" y2="155" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
    <!-- Front/visible edges -->
    <rect x="30" y="70" width="90" height="85" fill="none" stroke="#475569" stroke-width="1.2"/>
    <line x1="120" y1="70" x2="155" y2="40" stroke="#475569" stroke-width="1.2"/>
    <line x1="120" y1="155" x2="155" y2="125" stroke="#475569" stroke-width="1.2"/>
    <line x1="30" y1="70" x2="65" y2="40" stroke="#475569" stroke-width="1.2"/>
    <line x1="65" y1="40" x2="155" y2="40" stroke="#475569" stroke-width="1.2"/>
    <line x1="155" y1="40" x2="155" y2="125" stroke="#475569" stroke-width="1.2"/>
    <!-- Shaded (111) plane -->
    <polygon points="30,155 155,125 65,40" fill="#3b82f6" fill-opacity="0.28" stroke="#2563eb" stroke-width="2"/>
    <!-- Axes labels -->
    <text x="18" y="160" font-size="10" font-weight="700" fill="#0f172a">+a</text>
    <text x="160" y="130" font-size="10" font-weight="700" fill="#0f172a">+b</text>
    <text x="65" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">+c</text>
    <text x="58" y="135" font-size="9" fill="#64748b">O</text>
  </g>

  <!-- Right: Intercepts to Miller Indices steps -->
  <g transform="translate(275,26)">
    <rect x="0" y="0" width="335" height="145" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="16" y="24" font-size="11" font-weight="700" fill="#0f172a">How to Find Miller Indices (hkl)</text>
    <text x="16" y="46" font-size="10" fill="#334155">1. Intercepts along (a, b, c):   e.g., 1a, 2b, ∞c</text>
    <text x="16" y="68" font-size="10" fill="#334155">2. Take reciprocals:   1/1,  1/2,  1/∞ = 1, 1/2, 0</text>
    <text x="16" y="90" font-size="10" fill="#334155">3. Clear fractions (×2):   (210)</text>
    <line x1="16" y1="104" x2="318" y2="104" stroke="#e2e8f0" stroke-width="1"/>
    <text x="16" y="122" font-size="9.5" font-weight="600" fill="#2563eb">Brackets: (hkl) = face · {hkl} = form · [uvw] = direction · ⟨uvw⟩ = family</text>
    <text x="16" y="137" font-size="9.5" fill="#475569">Hexagonal 4-index (hkil): always verify h + k + i = 0</text>
  </g>
</svg>
</div>

${VS('Crystal Twinning Types & Diagnostic Minerals',
  'Contact vs Penetration Twins',
  '<strong>Contact twins</strong> share a single composition plane (e.g., <em>Carlsbad</em> in orthoclase, <em>Spinel law</em>, <em>Swallow-tail</em> in gypsum). <strong>Penetration twins</strong> intergrow through each other sharing a twin axis (e.g., <em>Staurolite</em> cruciform at 90°/60°, <em>Iron cross</em> in pyrite, <em>Fluorite</em> interpenetrating cubes).',
  'Polysynthetic (Multiple) vs Cyclic Twins',
  '<strong>Polysynthetic twins</strong> are repeated parallel twin lamellae (diagnostic striations in <em>plagioclase</em> — Albite & Pericline laws; <em>calcite</em> glide twins). <strong>Cyclic twins</strong> rotate around a shared axis forming pseudo-hexagonal rings (e.g., <em>Aragonite</em>, <em>Chrysoberyl</em>, <em>Rutile</em> geniculate knee-twins).'
)}

<h3 data-sec="Physical Properties & Mohs Scale">3. Physical Properties & Mohs Hardness Scale</h3>
${C('Physical properties reflect bond type and crystal structure. <strong>Cleavage</strong> is breakage along planes of weakest bonding (number of directions + interfacial angles). <strong>Specific gravity (SG)</strong> is the ratio of mineral weight in air to weight of an equal volume of water at 4 °C.')}

<div class="fig-wrap">
<svg id="min-mohs" viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Mohs Relative Hardness Scale (1–10) & Field Scratch Tests</text>
  <!-- Bars -->
  <g transform="translate(28,136)">
    <!-- 1 Talc -->
    <rect x="0" y="-12" width="52" height="12" rx="2" fill="#dbeafe" stroke="#3b82f6"/>
    <text x="26" y="-16" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">1</text>
    <text x="26" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Talc</text>
    <!-- 2 Gypsum -->
    <rect x="63" y="-22" width="52" height="22" rx="2" fill="#bfdbfe" stroke="#3b82f6"/>
    <text x="89" y="-26" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">2</text>
    <text x="89" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Gypsum</text>
    <!-- 3 Calcite -->
    <rect x="126" y="-32" width="52" height="32" rx="2" fill="#93c5fd" stroke="#2563eb"/>
    <text x="152" y="-36" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">3</text>
    <text x="152" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Calcite</text>
    <!-- 4 Fluorite -->
    <rect x="189" y="-42" width="52" height="42" rx="2" fill="#60a5fa" stroke="#2563eb"/>
    <text x="215" y="-46" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">4</text>
    <text x="215" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Fluorite</text>
    <!-- 5 Apatite -->
    <rect x="252" y="-52" width="52" height="52" rx="2" fill="#3b82f6" stroke="#1d4ed8"/>
    <text x="278" y="-56" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">5</text>
    <text x="278" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Apatite</text>
    <!-- 6 Orthoclase -->
    <rect x="315" y="-62" width="52" height="62" rx="2" fill="#2563eb" stroke="#1e40af"/>
    <text x="341" y="-66" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">6</text>
    <text x="341" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Orthocl.</text>
    <!-- 7 Quartz -->
    <rect x="378" y="-72" width="52" height="72" rx="2" fill="#1d4ed8" stroke="#1e3a8a"/>
    <text x="404" y="-76" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">7</text>
    <text x="404" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Quartz</text>
    <!-- 8 Topaz -->
    <rect x="441" y="-82" width="52" height="82" rx="2" fill="#1e40af" stroke="#172554"/>
    <text x="467" y="-86" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">8</text>
    <text x="467" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Topaz</text>
    <!-- 9 Corundum -->
    <rect x="504" y="-92" width="52" height="92" rx="2" fill="#1e3a8a" stroke="#0f172a"/>
    <text x="530" y="-96" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">9</text>
    <text x="530" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Corund.</text>
    <!-- 10 Diamond -->
    <rect x="567" y="-102" width="52" height="102" rx="2" fill="#0f172a" stroke="#020617"/>
    <text x="593" y="-106" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">10</text>
    <text x="593" y="12" text-anchor="middle" font-size="8.5" fill="#334155">Diamond</text>
  </g>
  <!-- Field scratch markers -->
  <text x="148" y="166" text-anchor="middle" font-size="8.5" fill="#dc2626">Fingernail ≈ 2.5</text>
  <text x="211" y="166" text-anchor="middle" font-size="8.5" fill="#dc2626">Copper coin ≈ 3.5</text>
  <text x="342" y="166" text-anchor="middle" font-size="8.5" fill="#dc2626">Knife / Glass ≈ 5.5</text>
  <text x="426" y="166" text-anchor="middle" font-size="8.5" fill="#dc2626">Streak plate ≈ 6.5</text>
</svg>
</div>

${T('Diagnostic Cleavage, Lustre & Special Properties',
  ['Property', 'Type / Count', 'Diagnostic Minerals', 'Notes'],
  [
    ['Cleavage', '1 direction (basal)', 'Micas (biotite, muscovite), Chlorite, Graphite', 'Perfect sheet-like parting'],
    ['Cleavage', '2 directions at ~90°', 'Pyroxenes (87°/93°), Feldspars (90°)', 'Distinguishes pyroxene from amphibole'],
    ['Cleavage', '2 directions at 56°/124°', 'Amphiboles (hornblende, actinolite)', 'Diamond-shaped basal cross-section'],
    ['Cleavage', '3 directions (cubic / rhomb.)', 'Halite, Galena (90°) · Calcite (75°/105°)', 'Calcite shows double refraction'],
    ['Cleavage', '4 directions (octahedral)', 'Fluorite (H=4), Diamond (H=10)', 'Classic JAM GG identification clue'],
    ['Lustre', 'Metallic / Adamantine / Vitreous', 'Pyrite, Galena / Diamond / Quartz, Feldspar', 'Pearly (muscovite), Silky (satin spar)'],
    ['Special', 'Fluorescence / Magnetism', 'Fluorite, Scheelite, Calcite / Magnetite, Pyrrhotite', 'UV light response tested in 2026 PYQ'],
  ]
)}

<h3 data-sec="Mineral Chemistry & Formula Calculations">4. Mineral Chemistry & Stoichiometric Calculations</h3>
${C('Mineral chemistry is the <strong>#1 highest-weight subtopic</strong> in IIT JAM GG (26/63 PYQs). Master four rapid NAT formulas: Mg-number, density/SG, oxide weight percent from an oxygen-basis formula, and charge balance (valence state).')}

${bento(
  span(6, F('Mg-Number (Mg#)', '\\mathrm{Mg\\#} = \\frac{\\mathrm{Mg}}{\\mathrm{Mg} + \\mathrm{Fe}^{2+}} \\times 100', 'molar ratio; used for olivine, pyroxene, amphibole')),
  span(6, F('Specific Gravity / Density', '\\rho = \\frac{m_{\\text{air}}}{V_{\\text{displaced}}} = \\frac{W_{\\text{air}}}{W_{\\text{air}} - W_{\\text{water}}}', 'g/cc; water density = 1 g/cm³')),
  span(6, F('Oxide wt% from Formula', '\\mathrm{wt\\%}_{\\text{oxide}} = \\frac{n_i \\cdot M_i}{\\sum (n_j \\cdot M_j)} \\times 100', 'n = moles of oxide per formula unit, M = molar mass')),
  span(6, F('Charge Balance Rule', '\\sum (n_+ \\cdot z_+) = \\sum (n_- \\cdot |z_-|)', 'O²⁻ = −2, OH⁻ = −1, Si⁴⁺ = +4'))
)}

${key('<strong>Isomorphism vs Polymorphism:</strong> <em>Isomorphism</em> = same crystal structure, variable composition (solid solution, e.g., forsterite Mg₂SiO₄ ↔ fayalite Fe₂SiO₄; albite ↔ anorthite). <em>Polymorphism</em> = same composition, different crystal structures (e.g., graphite/diamond C; calcite/aragonite CaCO₃; kyanite/andalusite/sillimanite Al₂SiO₅).')}

<h3 data-sec="Optical Mineralogy">5. Optical Mineralogy (Polarized Light & Optic Sign)</h3>
${C('Under a petrographic microscope, minerals are classified as <strong>isotropic</strong> (isometric system, single <em>n</em>, always dark under crossed nicols XPL) or <strong>anisotropic</strong> (uniaxial: tetragonal, hexagonal, trigonal; biaxial: orthorhombic, monoclinic, triclinic).')}

${bento(
  span(6, F('Retardation & Birefringence', '\\Gamma = d \\cdot |n_{\\text{slow}} - n_{\\text{fast}}| = d \\cdot \\Delta n', 'd = thickness (30 µm standard = 30,000 nm)')),
  span(6, F('Uniaxial Optic Sign', '\\text{Uniaxial }(+):\\ n_e > n_o \\quad|\\quad \\text{Uniaxial }(-):\\ n_o > n_e', 'Δn = |nₑ − nₒ|'))
)}

<div class="fig-wrap">
<svg id="min-indicatrix" viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Uniaxial Positive (Prolate) -->
  <g transform="translate(150,82)">
    <text x="0" y="-64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Uniaxial Positive (+)</text>
    <ellipse cx="0" cy="0" rx="34" ry="50" fill="#dbeafe" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="-50" y1="0" x2="50" y2="0" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="0" y1="-56" x2="0" y2="56" stroke="#dc2626" stroke-width="1.3"/>
    <text x="4" y="-44" font-size="9.5" font-weight="700" fill="#dc2626">nₑ (slow)</text>
    <text x="38" y="-4" font-size="9.5" font-weight="700" fill="#1e3a8a">nₒ</text>
    <text x="0" y="68" text-anchor="middle" font-size="9" fill="#334155">Prolate · nₑ &gt; nₒ · e.g., Quartz, Zircon</text>
  </g>
  <!-- Divider -->
  <line x1="320" y1="18" x2="320" y2="148" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- Uniaxial Negative (Oblate) -->
  <g transform="translate(490,82)">
    <text x="0" y="-64" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Uniaxial Negative (−)</text>
    <ellipse cx="0" cy="0" rx="52" ry="30" fill="#fce7f3" fill-opacity="0.65" stroke="#db2777" stroke-width="1.8"/>
    <line x1="-64" y1="0" x2="64" y2="0" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="0" y1="-44" x2="0" y2="44" stroke="#dc2626" stroke-width="1.3"/>
    <text x="4" y="-34" font-size="9.5" font-weight="700" fill="#dc2626">nₑ (fast)</text>
    <text x="55" y="-4" font-size="9.5" font-weight="700" fill="#831843">nₒ</text>
    <text x="0" y="68" text-anchor="middle" font-size="9" fill="#334155">Oblate · nₒ &gt; nₑ · e.g., Calcite, Tourmaline</text>
  </g>
</svg>
</div>

<div class="fig-wrap">
<svg id="min-michel" viewBox="0 0 640 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <text x="320" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Schematic Michel-Lévy Chart: Retardation Γ = d · Δn (Standard d = 30 µm)</text>
  <!-- Color bands -->
  <rect x="60" y="34" width="170" height="82" fill="#e2e8f0" fill-opacity="0.7" stroke="#94a3b8" stroke-width="1"/>
  <rect x="230" y="34" width="170" height="82" fill="#fde68a" fill-opacity="0.55" stroke="#d97706" stroke-width="1"/>
  <rect x="400" y="34" width="170" height="82" fill="#fbcfe8" fill-opacity="0.5" stroke="#db2777" stroke-width="1"/>
  <!-- Labels inside bands -->
  <text x="145" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">1st Order (0–550 nm)</text>
  <text x="145" y="70" text-anchor="middle" font-size="8.5" fill="#475569">Gray · White · Yellow</text>
  <text x="145" y="96" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e3a8a">Quartz (Δn = 0.009)</text>

  <text x="315" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">2nd Order (550–1100 nm)</text>
  <text x="315" y="70" text-anchor="middle" font-size="8.5" fill="#78350f">Blue · Green · Orange</text>
  <text x="315" y="96" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e3a8a">Augite (0.025) · Olivine (0.035)</text>

  <text x="485" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">3rd Order+ (&gt;1100 nm)</text>
  <text x="485" y="70" text-anchor="middle" font-size="8.5" fill="#9d174d">Pastel Pink/Green → High-Order White</text>
  <text x="485" y="96" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e3a8a">Muscovite (0.04) · Calcite (0.172)</text>

  <!-- X-axis ticks -->
  <text x="60" y="132" text-anchor="middle" font-size="9" fill="#475569">0</text>
  <text x="230" y="132" text-anchor="middle" font-size="9" fill="#475569">550 nm</text>
  <text x="400" y="132" text-anchor="middle" font-size="9" fill="#475569">1100 nm</text>
  <text x="570" y="132" text-anchor="middle" font-size="9" fill="#475569">1650 nm</text>
  <text x="315" y="148" text-anchor="middle" font-size="9" fill="#64748b">Retardation Γ increases linearly with birefringence (Δn) at constant 30 µm thin-section thickness</text>
</svg>
</div>

${T('Key Optical Properties in Plane-Polarized (PPL) & Crossed-Polarized Light (XPL)',
  ['Property', 'Light Mode', 'Key Behavior / Diagnostic Examples'],
  [
    ['Pleochroism', 'PPL (rotate stage)', 'Color/intensity change on rotation: Biotite (brown), Hornblende (green), Tourmaline (strong)'],
    ['Relief', 'PPL', 'High (+): Garnet, Olivine, Zircon · Moderate: Pyroxene, Amphibole · Low: Quartz, Feldspar'],
    ['Extinction', 'XPL', 'Parallel (straight): Orthopyroxene, Biotite, Apatite · Inclined: Clinopyroxene (36°–45°), Hornblende'],
    ['2/m Monoclinic Rule', 'XPL', 'One indicatrix axis (Y) is fixed along b-axis → Y ∧ b = 0° (even when X ∧ c ≠ 0°!)'],
    ['Biaxial Optic Sign', 'Conoscopic XPL', 'Biaxial (+): n_z − n_y > n_y − n_x (2V_z < 90°) · Biaxial (−): n_y − n_x > n_z − n_y (2V_x < 90°)'],
    ['Actual Grain Size', 'Microscope', 'Actual size = Apparent size / Magnification (convert mm → µm by ×1000)'],
  ]
)}

<h3 data-sec="Silicate Structures & Rock-Forming Minerals">6. Silicate Structures (Neso → Tectosilicates)</h3>
${C('All silicates are built from the <strong>[SiO₄]⁴⁻ tetrahedron</strong>. Increasing polymerization (sharing of oxygens between adjacent tetrahedra) decreases the O:Si ratio from <strong>4:1</strong> (isolated) to <strong>2:1</strong> (3D framework), and correlates with lower melting temperatures and greater resistance to chemical weathering (Goldich series).')}

<div class="fig-wrap">
<svg id="min-silicates" viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- 6 silicate boxes -->
  <rect x="8" y="16" width="104" height="84" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="60" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Nesosilicate</text>
  <text x="60" y="50" text-anchor="middle" font-size="9" fill="#334155">Isolated [SiO₄]⁴⁻</text>
  <text x="60" y="66" text-anchor="middle" font-size="9" font-weight="600" fill="#dc2626">Si:O = 1 : 4</text>
  <text x="60" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Olivine · Garnet</text>

  <rect x="120" y="16" width="104" height="84" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="172" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Sorosilicate</text>
  <text x="172" y="50" text-anchor="middle" font-size="9" fill="#334155">Pairs [Si₂O₇]⁶⁻</text>
  <text x="172" y="66" text-anchor="middle" font-size="9" font-weight="600" fill="#dc2626">Si:O = 2 : 7</text>
  <text x="172" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Epidote · Melilite</text>

  <rect x="232" y="16" width="104" height="84" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="284" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#713f12">Cyclosilicate</text>
  <text x="284" y="50" text-anchor="middle" font-size="9" fill="#334155">Rings [Si₆O₁₈]¹²⁻</text>
  <text x="284" y="66" text-anchor="middle" font-size="9" font-weight="600" fill="#dc2626">Si:O = 1 : 3</text>
  <text x="284" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Beryl · Tourmaline</text>

  <rect x="344" y="16" width="104" height="84" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.3"/>
  <text x="396" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c2d12">Inosilicate</text>
  <text x="396" y="50" text-anchor="middle" font-size="8.5" fill="#334155">Single 1:3 · Dbl 4:11</text>
  <text x="396" y="66" text-anchor="middle" font-size="9" font-weight="600" fill="#dc2626">Shared O: 2 or 2.5</text>
  <text x="396" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Pyroxene · Amphibole</text>

  <rect x="456" y="16" width="104" height="84" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="508" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#831843">Phyllosilicate</text>
  <text x="508" y="50" text-anchor="middle" font-size="9" fill="#334155">Sheets [Si₂O₅]²⁻</text>
  <text x="508" y="66" text-anchor="middle" font-size="9" font-weight="600" fill="#dc2626">Si:O = 2 : 5</text>
  <text x="508" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Micas · Clay · Talc</text>

  <rect x="568" y="16" width="104" height="84" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="620" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Tectosilicate</text>
  <text x="620" y="50" text-anchor="middle" font-size="9" fill="#334155">3D Frame [SiO₂]⁰</text>
  <text x="620" y="66" text-anchor="middle" font-size="9" font-weight="600" fill="#dc2626">Si:O = 1 : 2</text>
  <text x="620" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Quartz · Feldspars</text>

  <text x="340" y="118" text-anchor="middle" font-size="9.5" fill="#475569">← Higher Fe–Mg, higher density, faster weathering  |  Increasing SiO₄ polymerization (shared O: 0 → 1 → 2 → 2.5 → 3 → 4) →</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Isometric Symmetry Planes [JAM GG 2026 Q60 — NAT]',
  'In the isometric system, the difference in the number of symmetry planes in class $\\overline{4}3m$ (Hextetrahedral) and $\\frac{2}{m}\\overline{3}$ (Diploidal) is ___.',
  'Hextetrahedral ($\\overline{4}3m$) has <strong>6 diagonal mirror planes</strong>. Diploidal ($\\frac{2}{m}\\overline{3}$) has <strong>3 axial mirror planes</strong>. Difference = $6 - 3 = \\mathbf{3}$.'
)}
${ex('2. Clinopyroxene Mg-Number [JAM GG 2026 Q49 — NAT]',
  'A clinopyroxene in basalt has composition $\\mathrm{Mg}_{1.2}\\mathrm{Fe}_{0.4}\\mathrm{Ca}_{0.4}\\mathrm{Si}_2\\mathrm{O}_6$. Find its Mg# in %.',
  '$\\mathrm{Mg\\#} = \\frac{1.2}{1.2 + 0.4} \\times 100 = \\frac{1.2}{1.6} \\times 100 = \\mathbf{75\\%}$. (Ca is excluded from Mg#.)'
)}
${ex('3. Charge Balance / Valence State [JAM GG 2026 Q43 — NAT]',
  'A hypothetical amphibole-type mineral has formula $\\mathrm{X}_7\\mathrm{Si}_8\\mathrm{O}_{22}(\\mathrm{OH})_2$. Find the valence state of cation X.',
  'Total negative charge = $22(-2) + 2(-1) = -46$. Silicon charge = $8(+4) = +32$. Remaining charge for $7\\text{X} = +14 \\implies z_{\\text{X}} = \\frac{14}{7} = \\mathbf{+2}$.'
)}
${ex('4. Monoclinic Extinction Angle [JAM GG 2025 Q45 — NAT]',
  'For a $\\frac{2}{m}$ pyroxene, the extinction angle $X \\wedge c = 36^\\circ$. What is $Y \\wedge b$ in degrees?',
  'In monoclinic $\\frac{2}{m}$ minerals, one principal vibration direction ($Y$) is strictly constrained by symmetry to coincide with the unique 2-fold crystallographic axis ($b$). Therefore, $Y \\wedge b = \\mathbf{0^\\circ}$.'
)}
${ex('5. Oxide wt% from Oxygen-Basis Formula [JAM GG 2025 Q42 — NAT]',
  'Orthopyroxene has formula $(\\mathrm{Mg}_{1.2}\\mathrm{Fe}_{0.8})\\mathrm{Si}_2\\mathrm{O}_6$. Given molar masses: $\\mathrm{SiO}_2 = 60.08$, $\\mathrm{MgO} = 40.30$, $\\mathrm{FeO} = 71.84\\text{ g/mol}$. Find wt% MgO.',
  'Mass contributions: $\\mathrm{MgO} = 1.2 \\times 40.30 = 48.36$; $\\mathrm{FeO} = 0.8 \\times 71.84 = 57.47$; $\\mathrm{SiO}_2 = 2 \\times 60.08 = 120.16$. Total = $225.99$. $\\mathrm{wt\\%\\ MgO} = \\frac{48.36}{225.99} \\times 100 \\approx \\mathbf{21.4\\%}$.'
)}
${ex('6. Microscope Grain Size & Density [JAM GG 2025 Q43 / 2026 Q48 — NAT]',
  '(a) A grain measures 36 mm at 125× magnification. Find actual size in µm. (b) A metallic mineral weighs 44 g and displaces 11 mL of water. Find density.',
  '(a) Actual size = $\\frac{36\\text{ mm}}{125} = 0.288\\text{ mm} = \\mathbf{288\\ \\mu m}$. (b) $\\rho = \\frac{44\\text{ g}}{11\\text{ cm}^3} = \\mathbf{4\\text{ g/cc}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into JAM GG', [
  'Memorize mirror counts of isometric classes: <code>4/m 3&#772; 2/m</code> (9m), <code>4&#772;3m</code> (6m), <code>2/m 3&#772;</code> (3m), <code>432</code> & <code>23</code> (0m).',
  'Pyroxene cleavage = 87°/93° (single chain 1:3) vs Amphibole cleavage = 56°/124° (double chain 4:11).',
  'Halide with octahedral cleavage, H=4 (scratches calcite, scratched by quartz) = <strong>Fluorite</strong>.',
  'Uniaxial (+): nₑ > nₒ (prolate, quartz/zircon). Uniaxial (−): nₒ > nₑ (oblate, calcite/tourmaline).',
  'In monoclinic 2/m minerals, <strong>one indicatrix axis is always parallel to b</strong> (angle = 0°).',
  'Double-check Mg# excludes Ca, and wt% oxide sums all oxide masses on the given oxygen basis.',
])}
{{CTA}}`
