import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM GG revision of metamorphic agents, types & textures, P–T facies diagrams, Barrovian index zones, Gibbs phase rule, and ACF/AKF/AFM chemographic projections.',
  refs: ['Winter, J. D. — Principles of Igneous and Metamorphic Petrology', 'Bucher & Grapes — Petrogenesis of Metamorphic Rocks', 'IIT JAM Geology (GG) PYQs 2016–2026'],
  scope: 'classification-types, zones-facies, phase-rule-projections',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '29 (13 MCQ · 9 MSQ · 7 NAT)'],
  ['Top Subtopic', 'zones-facies (13) & phase-rule (11)'],
  ['High-Yield NAT', 'Min. components C, K_D cation exchange'],
  ['Key Traps', 'Univariant F = 1, P ≤ C, S1/S2/S3 timing'],
])}

${MAP('Big-Picture Concept Map — Metamorphic Petrology', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <defs>
    <marker id="mp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="118" height="62" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="67" y="64" text-anchor="middle" font-weight="700" fill="#312e81">Agents &amp; Types</text>
  <text x="67" y="80" text-anchor="middle" fill="#4338ca" font-size="9">T · P · σ (stress) · Fluids</text>
  <text x="67" y="94" text-anchor="middle" fill="#4338ca" font-size="9">Regional · Contact · Dynamic</text>

  <line x1="126" y1="73" x2="152" y2="73" stroke="#475569" stroke-width="1.5" marker-end="url(#mp-arr)"/>

  <rect x="154" y="14" width="132" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="220" y="34" text-anchor="middle" font-weight="700" fill="#14532d">Textures &amp; Fabrics</text>
  <text x="220" y="49" text-anchor="middle" fill="#166534" font-size="9">Foliation (S1/S2/S3) · Porphyroblast</text>
  <text x="220" y="60" text-anchor="middle" fill="#166534" font-size="9">Granoblastic · Cataclastic</text>

  <rect x="154" y="80" width="132" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="220" y="100" text-anchor="middle" font-weight="700" fill="#78350f">Zones &amp; Facies (P–T)</text>
  <text x="220" y="115" text-anchor="middle" fill="#92400e" font-size="9">Barrovian · Buchan · Hornfels</text>
  <text x="220" y="126" text-anchor="middle" fill="#92400e" font-size="9">Greenschist → Eclogite</text>

  <line x1="286" y1="40" x2="314" y2="58" stroke="#475569" stroke-width="1.4" marker-end="url(#mp-arr)"/>
  <line x1="286" y1="106" x2="314" y2="88" stroke="#475569" stroke-width="1.4" marker-end="url(#mp-arr)"/>

  <rect x="316" y="42" width="142" height="62" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="387" y="64" text-anchor="middle" font-weight="700" fill="#831843">Gibbs Phase Rule</text>
  <text x="387" y="80" text-anchor="middle" fill="#9d174d" font-size="9">F = C − P + 2  |  P ≤ C</text>
  <text x="387" y="94" text-anchor="middle" fill="#9d174d" font-size="9">Univariant reactions · K_D</text>

  <line x1="458" y1="73" x2="484" y2="73" stroke="#475569" stroke-width="1.5" marker-end="url(#mp-arr)"/>

  <rect x="486" y="42" width="186" height="62" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="579" y="64" text-anchor="middle" font-weight="700" fill="#155e75">Chemographic Projections</text>
  <text x="579" y="80" text-anchor="middle" fill="#0e7490" font-size="9">ACF (mafic/calc) · AKF (pelitic)</text>
  <text x="579" y="94" text-anchor="middle" fill="#0e7490" font-size="9">AFM (Thompson) · Tie-line flips</text>
</svg>`, 'Three JAM GG pillars: (1) classification &amp; textures, (2) zones &amp; P–T facies, (3) phase rule &amp; chemographic projections.')}

<h3 data-sec="Agents and types of metamorphism">1. Agents &amp; Types of Metamorphism</h3>
${C('Metamorphism is the solid-state mineralogical, textural, and structural adjustment of a protolith to changes in temperature (T), lithostatic pressure (P), deviatoric stress (σ), and chemically active fluids (H₂O, CO₂). Melting does not occur (beyond solidus → anatexis/migmatite).')}
${bento(
  span(6, F('Geothermal Gradient', '$\\frac{dT}{dz} \\approx 25\\text{–}30\\ ^\\circ\\text{C/km}$', 'Normal continental crust')),
  span(6, F('Lithostatic Pressure', '$P = \\rho g z \\approx 0.27\\text{–}0.30\\text{ kbar/km}$', '1 kbar = 0.1 GPa ≈ 3.3 km depth')),
)}
${T(
  ['Type of Metamorphism', 'Dominant Agent', 'T / P Regime & Setting', 'Characteristic Rocks / Fabrics'],
  [
    ['<b>Regional (Dynamothermal)</b>', 'T + P + directed stress', 'Orogenic belts; intermediate P/T (Barrovian) or low P/T (Buchan)', 'Slate → Phyllite → Schist → Gneiss; strong foliation'],
    ['<b>Contact (Thermal)</b>', 'High T, low P (fluid-assisted)', 'Aureole around igneous intrusion; minimal stress', 'Hornfels, spotted slate, skarn, marble; non-foliated'],
    ['<b>Subduction (HP–LT)</b>', 'Very high P, low T', 'Oceanic trenches &amp; accretionary prisms', 'Blueschist (glaucophane), Eclogite (garnet + omphacite)'],
    ['<b>Dynamic (Cataclastic)</b>', 'Directed stress (shear)', 'Fault &amp; shear zones; shallow brittle vs deep ductile', 'Breccia, gouge, pseudotachylyte (brittle); mylonite (ductile)'],
    ['<b>Burial</b>', 'Low T + moderate P', 'Deep sedimentary basins, no directed stress', 'Zeolite &amp; prehnite–pumpellyite rocks; relict bedding'],
    ['<b>Hydrothermal</b>', 'Chemically active fluids + T', 'Mid-ocean ridges, epithermal veins', 'Serpentinite, chlorite-epidote metabasalt, greisen'],
    ['<b>Impact (Shock)</b>', 'Ultra-high transient P &amp; T', 'Meteorite craters', 'Coesite, stishovite, planar deformation features (PDFs)'],
  ]
)}
${VS('Brittle vs Ductile Fault Rocks (JAM GG 2024 Q40)', 'Brittle Deformation (Shallow)', [
  'Fault breccia (angular clasts > 30%)',
  'Fault gouge (fine clay-rich, unconsolidated)',
  'Cataclasite (cohesive, random fabric)',
  'Pseudotachylyte (frictional melt glass)',
], 'Ductile Deformation (Deep)', [
  'Protomylonite (10–50% matrix)',
  'Mylonite (50–90% matrix, strong foliation)',
  'Ultramylonite (>90% matrix, very fine-grained)',
  'Phyllonite (phyllosilicate-rich mylonite)',
])}
${key('Thermal metamorphism around a dyke or pluton produces a <b>baked zone / contact aureole</b> with a hornfels facies sequence: <b>Albite–Epidote Hornfels → Hornblende Hornfels → Pyroxene Hornfels → Sanidinite</b> (increasing T at low P). In boron-rich pelitic schists, <b>tourmaline</b> crystallises readily in the baked zone.')}

<h3 data-sec="P-T metamorphic facies diagram">2. P–T Metamorphic Facies Diagram</h3>
${C('A <b>metamorphic facies</b> (Eskola, 1915) is a set of mineral assemblages that repeatedly occur together in space and time under the same range of P–T conditions, regardless of bulk composition. Facies are conventionally defined using <b>mafic (basaltic)</b> protoliths.')}

<div class="svg-wrap" style="margin:8px 0;">
<svg viewBox="0 0 680 340" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <!-- Background & Axes -->
  <rect x="64" y="20" width="586" height="270" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
  <!-- Pressure grid (top to bottom: 0 at top, 24 kbar at bottom -> inverted P or normal P? Standard P-T has P increasing UP) -->
  <!-- Let P increase UP: y=290 -> 0 kbar, y=20 -> 20 kbar (13.5 px/kbar) -->
  <!-- Let T increase RIGHT: x=64 -> 100 C, x=650 -> 1000 C (0.651 px/C) -->

  <!-- Facies polygons (approximate classic P-T fields, P in kbar, T in C) -->
  <!-- Zeolite: T 100-270, P 0-4 -->
  <polygon points="64,290 175,290 175,236 64,236" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>
  <text x="118" y="268" text-anchor="middle" font-weight="600" fill="#0369a1" font-size="9">Zeolite</text>

  <!-- Prehnite-Pumpellyite: T 150-350, P 2-7 -->
  <polygon points="96,236 175,236 227,208 227,195 162,195 96,222" fill="#bae6fd" stroke="#0369a1" stroke-width="1"/>
  <text x="166" y="220" text-anchor="middle" font-weight="600" fill="#0c4a6e" font-size="8.5">Preh–Pump</text>

  <!-- Blueschist: T 150-500, P 6-14 -->
  <polygon points="96,222 162,195 227,195 324,148 324,101 215,101 96,170" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.2"/>
  <text x="220" y="156" text-anchor="middle" font-weight="700" fill="#1e3a8a" font-size="10">Blueschist</text>
  <text x="220" y="169" text-anchor="middle" fill="#1e40af" font-size="8">(HP–LT: Gln+Lws)</text>

  <!-- Eclogite: P > 12-14, T > 400 -->
  <polygon points="215,101 324,101 380,148 650,148 650,20 215,20" fill="#ddd6fe" stroke="#6d28d9" stroke-width="1.2"/>
  <text x="455" y="80" text-anchor="middle" font-weight="700" fill="#4c1d95" font-size="11">Eclogite</text>
  <text x="455" y="95" text-anchor="middle" fill="#5b21b6" font-size="9">(UHP/HP: Grt + Omp, NO Pl)</text>

  <!-- Greenschist: T 300-500, P 2-9 -->
  <polygon points="227,262 324,262 324,148 227,195" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/>
  <text x="275" y="218" text-anchor="middle" font-weight="700" fill="#14532d" font-size="9.5">Green-</text>
  <text x="275" y="230" text-anchor="middle" font-weight="700" fill="#14532d" font-size="9.5">schist</text>

  <!-- Amphibolite: T 500-700, P 2-12 -->
  <polygon points="324,262 455,262 455,148 380,148 324,148" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="390" y="206" text-anchor="middle" font-weight="700" fill="#713f12" font-size="10">Amphibolite</text>
  <text x="390" y="219" text-anchor="middle" fill="#854d0e" font-size="8">(Hbl + Pl)</text>

  <!-- Granulite: T 700-1000, P 2-12 -->
  <polygon points="455,262 650,262 650,148 455,148" fill="#fed7aa" stroke="#c2410c" stroke-width="1.2"/>
  <text x="552" y="206" text-anchor="middle" font-weight="700" fill="#7c2d12" font-size="10.5">Granulite</text>
  <text x="552" y="219" text-anchor="middle" fill="#9a3412" font-size="8.5">(Opx + Cpx + Pl + Grt)</text>

  <!-- Hornfels (Low-P contact metamorphism band: P 0-2 kbar) -->
  <polygon points="175,290 295,290 295,262 175,262" fill="#fce7f3" stroke="#be185d" stroke-width="1"/>
  <text x="235" y="279" text-anchor="middle" font-weight="600" fill="#831843" font-size="7.5">Ab–Ep Hornfels</text>
  <polygon points="295,290 420,290 420,262 295,262" fill="#fbcfe8" stroke="#be185d" stroke-width="1"/>
  <text x="357" y="279" text-anchor="middle" font-weight="600" fill="#831843" font-size="7.5">Hbl Hornfels</text>
  <polygon points="420,290 545,290 545,262 420,262" fill="#f9a8d4" stroke="#be185d" stroke-width="1"/>
  <text x="482" y="279" text-anchor="middle" font-weight="600" fill="#831843" font-size="7.5">Px Hornfels</text>
  <polygon points="545,290 650,290 650,262 545,262" fill="#f472b6" stroke="#9d174d" stroke-width="1"/>
  <text x="598" y="279" text-anchor="middle" font-weight="600" fill="#831843" font-size="7.5">Sanidinite</text>

  <!-- Barrovian / Regional P-T arrow -->
  <path d="M 190,248 Q 310,190 530,178" fill="none" stroke="#b91c1c" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="395" y="172" fill="#991b1b" font-weight="700" font-size="8.5">Barrovian Path</text>

  <!-- Axis ticks & labels -->
  <text x="357" y="328" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="11">Temperature T (°C)</text>
  <text x="64" y="307" text-anchor="middle" fill="#334155">100</text>
  <text x="194" y="307" text-anchor="middle" fill="#334155">300</text>
  <text x="324" y="307" text-anchor="middle" fill="#334155">500</text>
  <text x="455" y="307" text-anchor="middle" fill="#334155">700</text>
  <text x="585" y="307" text-anchor="middle" fill="#334155">900</text>
  <text x="650" y="307" text-anchor="middle" fill="#334155">1000</text>

  <text x="20" y="155" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="11" transform="rotate(-90 20 155)">Pressure P (kbar)</text>
  <text x="54" y="293" text-anchor="end" fill="#334155">0</text>
  <text x="54" y="225" text-anchor="end" fill="#334155">5</text>
  <text x="54" y="158" text-anchor="end" fill="#334155">10</text>
  <text x="54" y="90" text-anchor="end" fill="#334155">15</text>
  <text x="54" y="25" text-anchor="end" fill="#334155">20</text>
</svg>
</div>

${T(
  ['Metamorphic Facies', 'Diagnostic Metabasalt Assemblage', 'Diagnostic Metapelite Assemblage'],
  [
    ['<b>Zeolite</b>', 'Laumontite / heulandite + chlorite + albite', 'Kaolinite / pyrophyllite + illite + quartz'],
    ['<b>Greenschist</b>', 'Chlorite + actinolite + epidote + albite + quartz', 'Muscovite + chlorite + biotite + quartz ± garnet'],
    ['<b>Amphibolite</b>', 'Hornblende + plagioclase (An &gt; 20) ± garnet', 'Muscovite + biotite + garnet + staurolite / Ky / Sil + Qz'],
    ['<b>Granulite</b>', 'Orthopyroxene (Opx) + clinopyroxene (Cpx) + Pl ± Grt', 'Grt + Sil/Ky + K-feldspar + Pl + Qz (no Ms)'],
    ['<b>Blueschist</b>', 'Glaucophane + lawsonite/epidote + chlorite', 'Phengite + chlorite + carpholite + quartz'],
    ['<b>Eclogite</b>', 'Omphacite (Na-Cpx) + pyrope-rich garnet (no Pl)', 'Grt + Ky + phengite + quartz/coesite ± chloritoid'],
    ['<b>Hornfels (thermal)</b>', 'Hbl + Pl (Hbl hornfels); Opx + Cpx + Pl (Px hornfels)', 'Andalusite + cordierite + biotite + Ms/Kfs + Qz'],
  ]
)}
${trap('In <b>Eclogite facies</b>, plagioclase breaks down completely (<code>Albite → Jadeite + Quartz</code>). Presence of primary <b>plagioclase</b> rules out eclogite facies! In <b>Granulite facies</b>, hydrous phases like muscovite disappear and <b>orthopyroxene</b> defines mafic granulites.')}

<h3 data-sec="Barrovian index minerals and zones">3. Barrovian Index Minerals &amp; Al₂SiO₅ Triple Point</h3>
${C('George Barrow (1893) mapped progressive regional metamorphism in the Scottish Highlands using <b>index minerals</b> in pelitic rocks. Isograds mark the first appearance of each index mineral with increasing metamorphic grade.')}
${STEPS('Barrovian Sequence (Intermediate P/T)', [
  '<b>Chlorite Zone</b> — Chl + Ms + Qz + Ab (low greenschist)',
  '<b>Biotite Zone</b> — Bt + Chl + Ms + Qz (greenschist; Bt forms from Chl + Ms)',
  '<b>Garnet Zone</b> — Grt + Bt + Chl + Ms + Qz (upper greenschist)',
  '<b>Staurolite Zone</b> — St + Grt + Bt + Ms + Qz (lower amphibolite)',
  '<b>Kyanite Zone</b> — Ky + St + Grt + Bt + Ms + Qz (middle amphibolite, high P)',
  '<b>Sillimanite Zone</b> — Sil + Grt + Bt + Ms/Kfs + Qz (upper amphibolite; Kfs above 2nd Sil isograd)',
])}
${key('<b>Buchan (Low-P/T) Sequence:</b> Chlorite → Biotite → <b>Cordierite</b> → <b>Andalusite</b> → Sillimanite. Presence of <b>andalusite &amp; cordierite</b> signals low-P thermal or Buchan metamorphism, whereas <b>kyanite</b> signals medium/high-P Barrovian metamorphism.')}

<div class="svg-wrap" style="margin:8px 0;">
<svg viewBox="0 0 680 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <rect x="64" y="14" width="320" height="142" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
  <!-- Triple point at ~500 C, ~3.8 kbar -> x=224, y=95 -->
  <polygon points="64,14 290,14 224,95 64,115" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1"/>
  <polygon points="64,115 224,95 275,156 64,156" fill="#fef3c7" stroke="#b45309" stroke-width="1"/>
  <polygon points="290,14 384,14 384,156 275,156 224,95" fill="#fce7f3" stroke="#be185d" stroke-width="1"/>

  <line x1="64" y1="115" x2="224" y2="95" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="224" y1="95" x2="290" y2="14" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="224" y1="95" x2="275" y2="156" stroke="#0f172a" stroke-width="1.6"/>

  <circle cx="224" cy="95" r="4" fill="#dc2626"/>
  <text x="150" y="55" font-weight="700" fill="#1e3a8a" font-size="11">Kyanite (Ky)</text>
  <text x="150" y="70" fill="#1e40af" font-size="8.5">High P · Triclinic</text>
  <text x="135" y="138" font-weight="700" fill="#78350f" font-size="11">Andalusite (And)</text>
  <text x="135" y="150" fill="#92400e" font-size="8.5">Low P · Orthorhombic</text>
  <text x="315" y="90" font-weight="700" fill="#831843" font-size="11">Sillimanite</text>
  <text x="315" y="103" fill="#9d174d" font-size="8.5">High T · Fibrolite</text>

  <!-- Axes -->
  <text x="224" y="172" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="10">T (°C)  →  [Triple pt ≈ 500–550 °C]</text>
  <text x="22" y="85" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="10" transform="rotate(-90 22 85)">P (kbar) ↑</text>

  <!-- Right panel: Barrovian arrow summary -->
  <rect x="410" y="14" width="258" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="539" y="34" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="10.5">Holdaway (1971) Triple Point</text>
  <text x="539" y="54" text-anchor="middle" fill="#dc2626" font-weight="700" font-size="10">T ≈ 501 °C  |  P ≈ 3.76 kbar</text>
  <text x="424" y="76" fill="#334155" font-size="9">• Molar Volume: V(Ky) &lt; V(Sil) &lt; V(And)</text>
  <text x="424" y="94" fill="#334155" font-size="9">• Density: ρ(Ky) &gt; ρ(Sil) &gt; ρ(And)</text>
  <text x="424" y="112" fill="#334155" font-size="9">• Ky = Sil has positive Clapeyron slope</text>
  <text x="424" y="130" fill="#334155" font-size="9">• And = Sil has negative Clapeyron slope</text>
  <text x="424" y="146" fill="#334155" font-size="9">• Barrovian passes Ky → Sil (above TP)</text>
</svg>
</div>

<h3 data-sec="Metamorphic textures and fabrics">4. Metamorphic Textures &amp; Porphyroblast Timing</h3>
${C('Metamorphic textures reveal both the grade of recrystallisation and the timing of mineral growth relative to deformation events (D₁, D₂, D₃ producing foliations S₁, S₂, S₃).')}
${T(
  ['Texture', 'Description', 'Typical Rock / Condition'],
  [
    ['<b>Granoblastic (Polygonal)</b>', 'Equant, interlocking grains with ~120° triple junctions; no foliation', 'Quartzite, marble, hornfels, granulite'],
    ['<b>Lepidoblastic</b>', 'Preferred alignment of platy/flaky minerals (micas, chlorite)', 'Slate, phyllite, mica schist'],
    ['<b>Nematoblastic</b>', 'Preferred alignment of prismatic/acicular minerals (hornblende, actinolite)', 'Amphibolite, blueschist'],
    ['<b>Porphyroblastic</b>', 'Large metamorphic crystals (garnet, staurolite) in a finer matrix', 'Pelitic schist (regional)'],
    ['<b>Poikiloblastic</b>', 'Porphyroblast containing numerous inclusions (sieve texture)', 'Garnet, staurolite, cordierite'],
    ['<b>Symplectite / Corona</b>', 'Fine worm-like intergrowth or reaction rim around relict phase', 'Decompression in granulite/eclogite'],
  ]
)}

<div class="svg-wrap" style="margin:8px 0;">
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9.5">
  <!-- Pre-tectonic -->
  <rect x="10" y="10" width="206" height="108" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="113" y="27" text-anchor="middle" font-weight="700" fill="#0f172a">Pre-tectonic (Pre-D₂)</text>
  <path d="M 24,52 Q 80,52 113,38 Q 146,52 202,52" fill="none" stroke="#475569" stroke-width="1.3"/>
  <path d="M 24,66 Q 75,66 95,66 M 131,66 Q 155,66 202,66" fill="none" stroke="#475569" stroke-width="1.3"/>
  <path d="M 24,80 Q 80,80 113,94 Q 146,80 202,80" fill="none" stroke="#475569" stroke-width="1.3"/>
  <circle cx="113" cy="66" r="19" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
  <line x1="99" y1="60" x2="127" y2="60" stroke="#92400e" stroke-width="1" stroke-dasharray="2,2"/>
  <line x1="99" y1="72" x2="127" y2="72" stroke="#92400e" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="113" y="108" text-anchor="middle" fill="#475569" font-size="8">S₂ wraps around; pressure shadows</text>

  <!-- Syn-tectonic -->
  <rect x="237" y="10" width="206" height="108" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="340" y="27" text-anchor="middle" font-weight="700" fill="#0f172a">Syn-tectonic (Syn-D₂)</text>
  <path d="M 251,54 Q 305,54 340,42 Q 375,54 429,54" fill="none" stroke="#475569" stroke-width="1.3"/>
  <path d="M 251,78 Q 305,78 340,90 Q 375,78 429,78" fill="none" stroke="#475569" stroke-width="1.3"/>
  <circle cx="340" cy="66" r="19" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
  <path d="M 326,66 C 330,52 350,80 354,66" fill="none" stroke="#14532d" stroke-width="1.6"/>
  <text x="340" y="108" text-anchor="middle" fill="#475569" font-size="8">S-shaped / snowball inclusions (Sᵢ)</text>

  <!-- Post-tectonic -->
  <rect x="464" y="10" width="206" height="108" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="567" y="27" text-anchor="middle" font-weight="700" fill="#0f172a">Post-tectonic (Post-D₂)</text>
  <line x1="478" y1="54" x2="656" y2="54" stroke="#475569" stroke-width="1.3"/>
  <line x1="478" y1="66" x2="656" y2="66" stroke="#475569" stroke-width="1.3"/>
  <line x1="478" y1="78" x2="656" y2="78" stroke="#475569" stroke-width="1.3"/>
  <circle cx="567" cy="66" r="19" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.5" fill-opacity="0.7"/>
  <line x1="549" y1="54" x2="585" y2="54" stroke="#312e81" stroke-width="1.2"/>
  <line x1="549" y1="66" x2="585" y2="66" stroke="#312e81" stroke-width="1.2"/>
  <line x1="549" y1="78" x2="585" y2="78" stroke="#312e81" stroke-width="1.2"/>
  <text x="567" y="108" text-anchor="middle" fill="#475569" font-size="8">Overgrows straight Sₑ; no deflection</text>
</svg>
</div>

<h3 data-sec="Gibbs phase rule and cation exchange">5. Gibbs Phase Rule &amp; Geothermobarometry</h3>
${bento(
  span(6, F('Gibbs Phase Rule', '$F = C - P + 2$', 'F = variance, C = min. components, P = phases')),
  span(6, F('Goldschmidt Mineralogical Rule', '$P \\le C$', 'At arbitrary P–T (divariant, F ≥ 2)')),
  span(6, F('Univariant Reaction', '$F = 1 \\implies P = C + 1$', 'Defines a line in P–T space')),
  span(6, F('Distribution Coefficient', '$K_D = \\frac{(X_{\\text{Mg}}/X_{\\text{Fe}})^A}{(X_{\\text{Mg}}/X_{\\text{Fe}})^B}$', 'Fe–Mg exchange equilibrium')),
)}
${key('To find the <b>minimum number of components (C)</b> for a mineral assemblage: (1) list the independent chemical oxide/element variables, (2) subtract any linear constraints / fixed ratios, (3) if a phase shows <b>solid solution</b> (e.g., Na–K in Ms and Kfs), add +1 for each independent exchange vector! For a univariant reaction with P phases, $C = P - 1$.')}

<h3 data-sec="ACF, AKF and AFM chemographic projections">6. ACF, AKF &amp; AFM Chemographic Projections</h3>
${C('Chemographic diagrams compress multi-component rock compositions into 3-component triangles so that mineral assemblages and tie-line flips (metamorphic reactions) can be visualised at fixed P–T.')}
${T(
  ['Diagram', 'Apex Formulas (Molar)', 'Excess Phases (Projected From)', 'Best Protolith'],
  [
    ['<b>ACF</b>', 'A = Al₂O₃ + Fe₂O₃ − (Na₂O + K₂O)<br>C = CaO − 3.33 P₂O₅<br>F = FeO + MgO + MnO', 'Quartz (+ H₂O)', 'Mafic, calc-silicate, carbonate rocks'],
    ['<b>AKF</b>', 'A = Al₂O₃ + Fe₂O₃ − (Na₂O + K₂O + CaO)<br>K = K₂O<br>F = FeO + MgO + MnO', 'Quartz, plagioclase (+ H₂O)', 'Pelitic &amp; quartzo-feldspathic rocks'],
    ['<b>AFM (Thompson)</b>', 'A = (Al₂O₃ − 3K₂O) / (Al₂O₃ − 3K₂O + FeO + MgO)<br>F = FeO  |  M = MgO', 'Quartz + Muscovite (or Kfs at high grade)', 'Metapelites (separates Fe vs Mg!)'],
  ]
)}

<div class="svg-wrap" style="margin:8px 0;">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9">
  <!-- ACF Triangle -->
  <polygon points="118,22 24,160 212,160" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
  <text x="118" y="15" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="10">ACF (Greenschist)</text>
  <text x="118" y="36" text-anchor="middle" font-weight="700" fill="#1d4ed8">A</text>
  <text x="18" y="172" text-anchor="middle" font-weight="700" fill="#1d4ed8">C</text>
  <text x="218" y="172" text-anchor="middle" font-weight="700" fill="#1d4ed8">F</text>
  <!-- Key ACF minerals -->
  <circle cx="118" cy="22" r="3" fill="#0f172a"/><text x="132" y="25" font-size="7.5">And/Ky/Sil</text>
  <circle cx="80" cy="78" r="3" fill="#0f172a"/><text x="64" y="75" text-anchor="end" font-size="7.5">An</text>
  <circle cx="65" cy="100" r="3" fill="#0f172a"/><text x="50" y="102" text-anchor="end" font-size="7.5">Ep</text>
  <circle cx="24" cy="160" r="3" fill="#0f172a"/><text x="42" y="156" font-size="7.5">Cal</text>
  <circle cx="118" cy="160" r="3" fill="#0f172a"/><text x="118" y="172" text-anchor="middle" font-size="7.5">Act</text>
  <circle cx="165" cy="91" r="3" fill="#0f172a"/><text x="176" y="92" font-size="7.5">Chl</text>
  <circle cx="212" cy="160" r="3" fill="#0f172a"/><text x="195" y="156" font-size="7.5">Opx/Ol</text>
  <!-- Tie lines -->
  <line x1="65" y1="100" x2="165" y2="91" stroke="#16a34a" stroke-width="1.2"/>
  <line x1="65" y1="100" x2="118" y2="160" stroke="#16a34a" stroke-width="1.2"/>
  <line x1="165" y1="91" x2="118" y2="160" stroke="#16a34a" stroke-width="1.2"/>

  <!-- Tie-line flip schematic (Facies P -> Q) -->
  <text x="340" y="18" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="10">Tie-Line Flip Reaction</text>
  <rect x="255" y="42" width="76" height="76" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <line x1="255" y1="42" x2="331" y2="118" stroke="#dc2626" stroke-width="1.8"/>
  <text x="252" y="38" text-anchor="end" font-weight="700" font-size="8.5">A</text>
  <text x="334" y="38" font-weight="700" font-size="8.5">B</text>
  <text x="252" y="128" text-anchor="end" font-weight="700" font-size="8.5">C</text>
  <text x="334" y="128" font-weight="700" font-size="8.5">D</text>
  <text x="293" y="142" text-anchor="middle" fill="#991b1b" font-weight="600" font-size="8.5">Facies P: A+D</text>

  <text x="347" y="84" text-anchor="middle" font-weight="700" font-size="14" fill="#334155">→</text>

  <rect x="364" y="42" width="76" height="76" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <line x1="364" y1="118" x2="440" y2="42" stroke="#16a34a" stroke-width="1.8"/>
  <text x="361" y="38" text-anchor="end" font-weight="700" font-size="8.5">A</text>
  <text x="443" y="38" font-weight="700" font-size="8.5">B</text>
  <text x="361" y="128" text-anchor="end" font-weight="700" font-size="8.5">C</text>
  <text x="443" y="128" font-weight="700" font-size="8.5">D</text>
  <text x="402" y="142" text-anchor="middle" fill="#166534" font-weight="600" font-size="8.5">Facies Q: B+C</text>
  <text x="347" y="164" text-anchor="middle" fill="#334155" font-weight="700" font-size="8.5">Reaction: A + D ⇌ B + C</text>

  <!-- AFM Triangle -->
  <polygon points="568,22 478,160 658,160" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
  <text x="568" y="15" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="10">AFM (Thompson)</text>
  <text x="568" y="36" text-anchor="middle" font-weight="700" fill="#7c3aed">A</text>
  <text x="470" y="172" text-anchor="middle" font-weight="700" fill="#7c3aed">F (FeO)</text>
  <text x="660" y="172" text-anchor="middle" font-weight="700" fill="#7c3aed">M (MgO)</text>
  <circle cx="568" cy="22" r="3" fill="#0f172a"/><text x="582" y="25" font-size="7.5">Al₂SiO₅</text>
  <circle cx="520" cy="100" r="3" fill="#0f172a"/><text x="505" y="102" text-anchor="end" font-size="7.5">St</text>
  <circle cx="595" cy="80" r="3" fill="#0f172a"/><text x="606" y="82" font-size="7.5">Crd</text>
  <circle cx="515" cy="135" r="3" fill="#0f172a"/><text x="502" y="138" text-anchor="end" font-size="7.5">Grt</text>
  <circle cx="565" cy="135" r="3" fill="#0f172a"/><text x="565" y="150" text-anchor="middle" font-size="7.5">Chl</text>
  <circle cx="622" cy="135" r="3" fill="#0f172a"/><text x="634" y="138" font-size="7.5">Bt</text>
  <line x1="568" y1="22" x2="520" y2="100" stroke="#7c3aed" stroke-width="1.1"/>
  <line x1="520" y1="100" x2="565" y2="135" stroke="#7c3aed" stroke-width="1.1"/>
  <line x1="520" y1="100" x2="515" y2="135" stroke="#7c3aed" stroke-width="1.1"/>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Minimum Components — Solid Solution (JAM GG 2025 Q41 · NAT)',
  'A metapelite consists of <b>Muscovite + Quartz + K-feldspar + Kyanite</b>. Muscovite and K-feldspar show solid solution between Na and K end-members. Find the minimum number of components $C$.',
  'Independent oxides needed to form all end-members: <b>SiO₂</b> (Qz), <b>Al₂O₃</b> (Ky), <b>K₂O</b> (K-end-members of Ms &amp; Kfs), <b>Na₂O</b> (Na-end-members of Ms &amp; Kfs), and <b>H₂O</b> (OH in Ms). Total minimum components: <b>C = 5</b>.')}

${ex('2. Univariant Reaction — Albite = Jadeite + Quartz (JAM GG 2024 Q46 · NAT)',
  'Consider the univariant metamorphic reaction $\\text{NaAlSi}_3\\text{O}_8 \\text{ (Ab)} = \\text{NaAlSi}_2\\text{O}_6 \\text{ (Jd)} + \\text{SiO}_2 \\text{ (Qz)}$. What is the minimum number of components $C$?',
  'There are $P = 3$ phases. For a univariant reaction ($F = 1$): $F = C - P + 2 \\implies 1 = C - 3 + 2 \\implies \\mathbf{C = 2}$. Equivalently, the two components are <b>Jd</b> and <b>Qz</b> (since Ab = Jd + Qz).')}

${ex('3. Univariant Reaction — Grossular + Ky + An + Qz (JAM GG 2023 Q47 · NAT)',
  'Grossular garnet ($\\text{Ca}_3\\text{Al}_2\\text{Si}_3\\text{O}_{12}$), kyanite ($\\text{Al}_2\\text{SiO}_5$), anorthite ($\\text{CaAl}_2\\text{Si}_2\\text{O}_8$), and quartz ($\\text{SiO}_2$) show a univariant reaction. Find $C$.',
  'Balanced reaction: $\\text{Grt} + 2\\text{Ky} + \\text{Qz} = 3\\text{An}$. With $P = 4$ phases and $F = 1$: $1 = C - 4 + 2 \\implies \\mathbf{C = 3}$ (components: CaO, Al₂O₃, SiO₂).')}

${ex('4. Cation Exchange Equilibrium (JAM GG 2025 Q52 · NAT)',
  'For the exchange reaction $\\text{MgSiO}_3 + \\text{FeTiO}_3 = \\text{FeSiO}_3 + \\text{MgTiO}_3$ assuming ideal mixing, how is the equilibrium constant $K_D$ written?',
  '$K_D = \\dfrac{X_{\\text{Fe}}^{\\text{Opx}} \\cdot X_{\\text{Mg}}^{\\text{Ilm}}}{X_{\\text{Mg}}^{\\text{Opx}} \\cdot X_{\\text{Fe}}^{\\text{Ilm}}} = \\dfrac{(X_{\\text{Fe}}/X_{\\text{Mg}})^{\\text{Opx}}}{(X_{\\text{Fe}}/X_{\\text{Mg}})^{\\text{Ilm}}}$. Substitute the given mole fractions directly (remembering $X_{\\text{Fe}} = 1 - X_{\\text{Mg}}$ for binary solid solutions).')}

${ex('5. Granulite Facies Metabasalt (JAM GG 2024 Q04 · MCQ)',
  'Which mineral assemblage is diagnostic of a <b>granulite facies metabasalt</b>?',
  '<b>Orthopyroxene (Opx) + Clinopyroxene (Cpx) + Plagioclase ± Garnet</b>. Opx is the hallmark of granulite facies in mafic rocks; absence of abundant hornblende/epidote distinguishes it from amphibolite/greenschist.')}

${ex('6. Contact Aureole Baked Zone (JAM GG 2026 Q39 · MSQ)',
  'A 10 m dolerite dyke intrudes a boron-rich Qz–Grt–Bt–Ms–Chl schist. Which minerals can form in the baked zone 2 m from the margin?',
  'High-T, low-P thermal metamorphism produces <b>andalusite / cordierite / sillimanite / K-feldspar</b> (depending on exact T), and the high boron content stabilises <b>tourmaline</b>. Kyanite and glaucophane are ruled out (they require high P).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('High-Yield Exam Reminders', [
  '<b>P–T Facies Order:</b> Zeolite → Preh–Pump → Greenschist → Amphibolite → Granulite (medium P/T); Blueschist → Eclogite (high P/T); Ab–Ep → Hbl → Px Hornfels → Sanidinite (low P/T).',
  '<b>Barrovian Zones:</b> Chl → Bt → Grt → St → Ky → Sil. <b>Buchan:</b> Chl → Bt → Crd → And → Sil.',
  '<b>Al₂SiO₅ Holdaway Triple Point:</b> ~501 °C, ~3.76 kbar; density Ky &gt; Sil &gt; And.',
  '<b>Phase Rule:</b> $F = C - P + 2$. Univariant ($F=1$) $\\implies C = P - 1$. Divariant ($F=2$) $\\implies P \\le C$.',
  '<b>ACF vs AKF vs AFM:</b> ACF for mafics/calc-silicates; AKF for pelites (no Fe/Mg split); AFM separates FeO &amp; MgO (projected from Qz + Ms).',
  '<b>Porphyroblast timing:</b> Wrapped S₂ = pre-D₂; S-shaped inclusions = syn-D₂; straight overgrown Sₑ = post-D₂.',
])}
{{CTA}}`
