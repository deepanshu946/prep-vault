import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of meristems, simple & complex tissues, tissue systems, dicot vs monocot root/stem/leaf anatomy, and secondary growth (vascular cambium, annual rings, heartwood/sapwood, periderm & lenticels).',
  refs: ['NCERT Class 11 Biology — Ch. 6: Anatomy of Flowering Plants', 'NEET UG PYQs (2017–2025)'],
  scope: 'Meristematic Tissues · Simple & Complex Permanent Tissues · Epidermal, Ground & Vascular Tissue Systems · Dicot vs Monocot Root, Stem & Leaf · Secondary Growth & Periderm',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '25 tagged MCQs (2–4 per paper)'],
  ['Top Subtopic', 'Tissue Systems (12) · Secondary Growth (8)'],
  ['Question Style', 'Statement I/II, Match-list & A–R heavy'],
  ['Classic Traps', 'Bark = non-technical · Gymnosperms lack vessels'],
])}

${MAP('Big-Picture Concept Map — Anatomy of Flowering Plants', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ap-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="112" height="58" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="64" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">1. Meristems</text>
  <text x="64" y="80" text-anchor="middle" font-size="9" fill="#4338ca">Apical · Intercalary</text>
  <text x="64" y="92" text-anchor="middle" font-size="9" fill="#4338ca">Lateral (Secondary)</text>

  <line x1="120" y1="71" x2="144" y2="71" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#ap-arr)"/>

  <rect x="148" y="18" width="122" height="48" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="209" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">2A. Simple Tissues</text>
  <text x="209" y="54" text-anchor="middle" font-size="9" fill="#047857">Parenchyma · Collenchyma · Sclerenchyma</text>

  <rect x="148" y="80" width="122" height="48" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="209" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">2B. Complex Tissues</text>
  <text x="209" y="116" text-anchor="middle" font-size="9" fill="#15803d">Xylem (Water) · Phloem (Food)</text>

  <line x1="270" y1="42" x2="298" y2="62" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#ap-arr)"/>
  <line x1="270" y1="104" x2="298" y2="82" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#ap-arr)"/>

  <rect x="302" y="38" width="118" height="66" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="361" y="59" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">3. Tissue Systems</text>
  <text x="361" y="75" text-anchor="middle" font-size="9" fill="#b45309">Epidermal (Cuticle/Stomata)</text>
  <text x="361" y="88" text-anchor="middle" font-size="9" fill="#b45309">Ground (Cortex/Pith)</text>
  <text x="361" y="100" text-anchor="middle" font-size="9" fill="#b45309">Vascular (Radial/Conjoint)</text>

  <line x1="420" y1="71" x2="444" y2="71" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#ap-arr)"/>

  <rect x="448" y="16" width="108" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="502" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">4. Primary Organs</text>
  <text x="502" y="51" text-anchor="middle" font-size="9" fill="#1d4ed8">Dicot vs Monocot</text>
  <text x="502" y="62" text-anchor="middle" font-size="9" fill="#1d4ed8">Root · Stem · Leaf</text>

  <rect x="448" y="82" width="108" height="52" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="502" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">5. Secondary Growth</text>
  <text x="502" y="117" text-anchor="middle" font-size="9" fill="#be185d">Vascular Cambium</text>
  <text x="502" y="128" text-anchor="middle" font-size="9" fill="#be185d">Periderm &amp; Lenticels</text>

  <line x1="556" y1="108" x2="578" y2="108" stroke="#db2777" stroke-width="1.5" marker-end="url(#ap-arr)"/>
  <rect x="582" y="76" width="90" height="64" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="627" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">Wood &amp; Bark</text>
  <text x="627" y="111" text-anchor="middle" font-size="8.5" fill="#6d28d9">Annual Rings</text>
  <text x="627" y="123" text-anchor="middle" font-size="8.5" fill="#6d28d9">Heart vs Sapwood</text>
  <text x="627" y="135" text-anchor="middle" font-size="8.5" fill="#6d28d9">Cork &amp; Bark</text>
</svg>`, 'Growth progresses from undifferentiated meristems to specialized simple/complex tissues organized into three tissue systems.')}

<h3 data-sec="Meristematic tissues">1. Meristematic Tissues</h3>
${DEF('Meristem (Greek: meristos = divided)', 'Region of active cell division in plants responsible for growth. Cells are small, thin-walled, with dense cytoplasm, prominent nucleus, and no intercellular spaces.')}
${T(['Type', 'Location / Origin', 'Key Function &amp; NCERT Example'], [
  ['<b>Apical meristem</b> (Primary)', 'Tips of roots &amp; shoots (root/shoot apical)', 'Linear (length) growth; produces primary tissues. Left-behind cells form <b>axillary buds</b>.'],
  ['<b>Intercalary meristem</b> (Primary)', 'Between mature tissues (nodes/internodes)', 'Regenerates parts removed by grazing herbivores in <b>grasses</b>.'],
  ['<b>Lateral meristem</b> (Secondary)', 'Mature regions of roots &amp; shoots (cylindrical)', 'Increases girth (secondary growth). Includes <b>fascicular vascular cambium</b>, <b>interfascicular cambium</b> &amp; <b>cork cambium (phellogen)</b>.'],
])}
${key('Both <b>apical</b> and <b>intercalary</b> meristems are <b>primary meristems</b> because they appear early in life and contribute to the primary plant body. <b>Lateral meristems</b> are secondary (cylindrical) meristems.')}

<h3 data-sec="Simple permanent tissues">2. Simple Permanent Tissues</h3>
${C('Made of only <b>one type of cell</b> — all similar in structure and function. Differentiated cells lose the ability to divide temporarily or permanently.')}
${MATRIX(['Feature', 'Parenchyma', 'Collenchyma', 'Sclerenchyma'], [
  ['<b>Living / Dead</b>', '<b>Living</b>', '<b>Living</b>', '<b>Dead</b> (no protoplast)'],
  ['<b>Cell Wall</b>', 'Thin, <b>cellulose</b>', 'Thickened at <b>corners</b> (cellulose, hemicellulose, <b>pectin</b>)', 'Thick, <b>lignified</b> with pits; narrow lumen'],
  ['<b>Intercellular Space</b>', 'Present (small)', '<b>Absent</b>', '<b>Absent</b>'],
  ['<b>Cell Shape</b>', 'Isodiametric (spherical, oval, round, polygonal)', 'Oval, spherical, polygonal; often contain chloroplasts', '<b>Fibres</b> (thick-walled, elongated, pointed) &amp; <b>Sclereids</b> (spherical/oval, very narrow cavity)'],
  ['<b>Primary Function</b>', 'Photosynthesis, storage, secretion', '<b>Mechanical support</b> to young dicot stem &amp; petiole', '<b>Mechanical support</b> to mature organs'],
  ['<b>Examples</b>', 'Cortex, pith, mesophyll, medullary rays', 'Hypodermis of <b>dicot stem</b> (absent in monocots)', 'Sclereids: fruit walls of <b>nuts</b>, pulp of <b>guava, pear, sapota</b>, seed coats of <b>legumes</b>, leaves of <b>tea</b>'],
])}
${trap('<b>NEET 2024 Q123 trap:</b> “Parenchyma is living but collenchyma is dead.” <b>FALSE!</b> Both parenchyma and collenchyma are <b>living</b> tissues. Only <b>sclerenchyma</b> is dead at maturity.')}

<h3 data-sec="Complex permanent tissues">3. Complex Permanent Tissues (Xylem &amp; Phloem)</h3>
${C('Made of <b>more than one type of cell</b> working together as a unit. Xylem conducts water and minerals; phloem transports food materials.')}
${VS('Xylem vs Phloem — Cell-by-Cell Comparison',
  ['Xylem (Water &amp; Minerals · Unidirectional)',
    '<b>Tracheids:</b> Elongated, tube-like, dead, lignified walls, tapering ends (main water-conducting in gymnosperms).',
    '<b>Vessels:</b> Long cylindrical tube of vessel members, dead, lignified, <b>large central cavity</b>, perforated end walls. <b>Characteristic of angiosperms!</b>',
    '<b>Xylem fibres:</b> Dead, highly thickened walls, obliterated lumen; septate or aseptate.',
    '<b>Xylem parenchyma:</b> <b>Only living component!</b> Thin cellulose walls; stores starch, fat, tannins; radial conduction (ray parenchymatous cells).'],
  ['Phloem (Food · Bidirectional)',
    '<b>Sieve tube elements:</b> Long, tube-like, living, <b>lack nucleus at maturity</b>; end walls perforated to form <b>sieve plates</b>.',
    '<b>Companion cells:</b> Specialised parenchymatous, nucleated; connected to sieve tubes via <b>pit fields</b>; maintain <b>pressure gradient</b> in sieve tubes.',
    '<b>Phloem parenchyma:</b> Living, elongated, stores food/resins/latex/mucilage. <b>Absent in most monocots!</b>',
    '<b>Phloem fibres (Bast fibres):</b> <b>Only dead component!</b> Sclerenchymatous, unbranched, pointed ends. Commercial: <b>jute, flax, hemp</b>.'])}

${bento(
  span(6, F('Protoxylem Position in Stem', '\\text{Endarch (centre)}', 'Protoxylem towards centre (pith), metaxylem towards periphery')),
  span(6, F('Protoxylem Position in Root', '\\text{Exarch (periphery)}', 'Protoxylem towards periphery, metaxylem towards centre'))
)}
${NCERT('<b>Gymnosperms lack xylem vessels</b> (have tracheids) and <b>lack sieve tubes &amp; companion cells</b> (have albuminous cells and sieve cells instead). Presence of vessels is a characteristic feature of <b>angiosperms</b>.')}
${trap('In phloem, <b>phloem fibres (bast fibres)</b> are the <b>only dead cells</b> and are generally <b>absent in primary phloem</b> (found in secondary phloem). <b>Phloem parenchyma</b> is absent in most monocots.')}

<h3 data-sec="Tissue systems">4. The Three Tissue Systems</h3>
${T(['System', 'Components', 'High-Yield NCERT Details &amp; Traps'], [
  ['<b>1. Epidermal</b>', 'Epidermis, cuticle, stomata, trichomes, root hairs', 'Epidermis is usually single-layered, parenchymatous, covered by waxy <b>cuticle</b> (<b>absent in roots</b>). Stomata: <b>bean-shaped</b> guard cells in dicots, <b>dumb-bell-shaped</b> in grasses (monocots). Outer wall of guard cells is <b>thin</b>; inner wall is <b>thick</b>. Guard cells possess chloroplasts. <b>Root hairs</b> = unicellular; <b>Trichomes</b> = usually multicellular (stem).'],
  ['<b>2. Ground</b>', 'All tissues except epidermis &amp; vascular bundles', 'Parenchyma, collenchyma, sclerenchyma. In roots/stems: cortex, pericycle, pith, medullary rays. In leaves: thin-walled, chloroplast-containing <b>mesophyll</b>.'],
  ['<b>3. Vascular</b>', 'Xylem &amp; phloem arranged in vascular bundles', '<b>Radial</b> (roots): xylem &amp; phloem on alternate radii. <b>Conjoint</b> (stems &amp; leaves): xylem &amp; phloem on same radius (phloem usually outer). <b>Open</b> (dicot stem): cambium present between xylem &amp; phloem. <b>Closed</b> (monocot stem): cambium absent.'],
])}

${MAP('Diagram 2 — Types of Vascular Bundles (NEET High-Yield)', `
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Radial -->
  <g transform="translate(115,68)">
    <circle cx="0" cy="0" r="50" fill="#f8fafc" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
    <!-- Xylem patches -->
    <polygon points="0,-42 7,-26 -7,-26" fill="#dc2626"/>
    <polygon points="42,0 26,7 26,-7" fill="#dc2626"/>
    <polygon points="0,42 7,26 -7,26" fill="#dc2626"/>
    <polygon points="-42,0 -26,7 -26,-7" fill="#dc2626"/>
    <!-- Phloem patches -->
    <circle cx="24" cy="-24" r="9" fill="#2563eb" opacity="0.85"/>
    <circle cx="24" cy="24" r="9" fill="#2563eb" opacity="0.85"/>
    <circle cx="-24" cy="24" r="9" fill="#2563eb" opacity="0.85"/>
    <circle cx="-24" cy="-24" r="9" fill="#2563eb" opacity="0.85"/>
    <text x="0" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Radial (Roots)</text>
    <text x="0" y="80" text-anchor="middle" font-size="9" fill="#475569">Alternate radii</text>
  </g>

  <!-- Conjoint Closed -->
  <g transform="translate(340,68)">
    <ellipse cx="0" cy="0" rx="34" ry="44" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
    <path d="M -33,0 A 34,44 0 0,1 33,0 Z" fill="#2563eb" opacity="0.85"/>
    <path d="M -33,0 A 34,44 0 0,0 33,0 Z" fill="#dc2626" opacity="0.88"/>
    <line x1="-33" y1="0" x2="33" y2="0" stroke="#ffffff" stroke-width="2"/>
    <text x="0" y="-15" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Phloem</text>
    <text x="0" y="21" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Xylem</text>
    <text x="0" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Conjoint Closed</text>
    <text x="0" y="80" text-anchor="middle" font-size="9" fill="#475569">No cambium (Monocot stem)</text>
  </g>

  <!-- Conjoint Open -->
  <g transform="translate(565,68)">
    <ellipse cx="0" cy="0" rx="34" ry="44" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
    <path d="M -32,-7 A 34,44 0 0,1 32,-7 Z" fill="#2563eb" opacity="0.85"/>
    <rect x="-33" y="-7" width="66" height="14" fill="#16a34a"/>
    <path d="M -32,7 A 34,44 0 0,0 32,7 Z" fill="#dc2626" opacity="0.88"/>
    <text x="0" y="-21" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Phloem</text>
    <text x="0" y="3" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">Cambium</text>
    <text x="0" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Xylem</text>
    <text x="0" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Conjoint Open</text>
    <text x="0" y="80" text-anchor="middle" font-size="9" fill="#475569">Cambium present (Dicot stem)</text>
  </g>

  <!-- Legend -->
  <rect x="20" y="10" width="12" height="10" rx="2" fill="#dc2626"/>
  <text x="36" y="19" font-size="9.5" fill="#334155">Xylem</text>
  <rect x="80" y="10" width="12" height="10" rx="2" fill="#2563eb"/>
  <text x="96" y="19" font-size="9.5" fill="#334155">Phloem</text>
  <rect x="148" y="10" width="12" height="10" rx="2" fill="#16a34a"/>
  <text x="164" y="19" font-size="9.5" fill="#334155">Cambium</text>
</svg>`, 'Only open vascular bundles (dicot stems) can form secondary xylem and phloem because intrafascicular cambium is present.')}

<h3 data-sec="Dicot vs monocot root">5. Anatomy of Dicot vs Monocot Root</h3>
${MAP('Diagram 3 — Dicot Root vs Monocot Root (TS Comparison)', `
<svg viewBox="0 0 680 170" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Dicot Root -->
  <g transform="translate(175,80)">
    <circle cx="0" cy="0" r="64" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <circle cx="0" cy="0" r="44" fill="#fffbeb" stroke="#78350f" stroke-width="1.5" stroke-dasharray="3 2"/>
    <circle cx="0" cy="0" r="36" fill="#f1f5f9" stroke="#475569" stroke-width="1.2"/>
    <!-- 4 Xylem patches (tetrarch) -->
    <polygon points="0,-32 6,-12 -6,-12" fill="#dc2626"/>
    <polygon points="32,0 12,6 12,-6" fill="#dc2626"/>
    <polygon points="0,32 6,12 -6,12" fill="#dc2626"/>
    <polygon points="-32,0 -12,6 -12,-6" fill="#dc2626"/>
    <!-- Phloem patches -->
    <circle cx="17" cy="-17" r="6" fill="#2563eb"/>
    <circle cx="17" cy="17" r="6" fill="#2563eb"/>
    <circle cx="-17" cy="17" r="6" fill="#2563eb"/>
    <circle cx="-17" cy="-17" r="6" fill="#2563eb"/>
    <!-- Small pith -->
    <circle cx="0" cy="0" r="6" fill="#fde68a" stroke="#b45309" stroke-width="1"/>
    <text x="0" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Dicot Root (Tetrarch)</text>
    <text x="90" y="-44" font-size="9" fill="#78350f">Epiblema + Root hairs</text>
    <text x="90" y="-26" font-size="9" fill="#78350f">Endodermis (Casparian)</text>
    <text x="90" y="-8" font-size="9" fill="#b91c1c">2–4 Xylem patches</text>
    <text x="90" y="10" font-size="9" fill="#334155">Pith: Small / inconspicuous</text>
    <text x="90" y="28" font-size="9" fill="#15803d">Secondary growth: YES</text>
  </g>

  <!-- Monocot Root -->
  <g transform="translate(505,80)">
    <circle cx="0" cy="0" r="64" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <circle cx="0" cy="0" r="44" fill="#fffbeb" stroke="#78350f" stroke-width="1.5" stroke-dasharray="3 2"/>
    <circle cx="0" cy="0" r="36" fill="#f1f5f9" stroke="#475569" stroke-width="1.2"/>
    <!-- 8 Xylem patches (polyarch) -->
    <circle cx="0" cy="-27" r="4.2" fill="#dc2626"/>
    <circle cx="19" cy="-19" r="4.2" fill="#dc2626"/>
    <circle cx="27" cy="0" r="4.2" fill="#dc2626"/>
    <circle cx="19" cy="19" r="4.2" fill="#dc2626"/>
    <circle cx="0" cy="27" r="4.2" fill="#dc2626"/>
    <circle cx="-19" cy="19" r="4.2" fill="#dc2626"/>
    <circle cx="-27" cy="0" r="4.2" fill="#dc2626"/>
    <circle cx="-19" cy="-19" r="4.2" fill="#dc2626"/>
    <!-- Large pith -->
    <circle cx="0" cy="0" r="15" fill="#fde68a" stroke="#b45309" stroke-width="1"/>
    <text x="0" y="3" text-anchor="middle" font-size="8.5" font-weight="600" fill="#78350f">Pith</text>
    <text x="0" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Monocot Root (Polyarch)</text>
    <text x="-90" y="-44" text-anchor="end" font-size="9" fill="#b91c1c">&gt;6 Xylem (Polyarch)</text>
    <text x="-90" y="-26" text-anchor="end" font-size="9" fill="#334155">Pith: Large &amp; well-developed</text>
    <text x="-90" y="-8" text-anchor="end" font-size="9" fill="#dc2626">Secondary growth: NO</text>
    <text x="-90" y="10" text-anchor="end" font-size="9" fill="#78350f">Stele = Pericycle + VB + Pith</text>
  </g>
</svg>`, 'Both roots have radial, exarch vascular bundles and Casparian strips (suberin) in the endodermis.')}
${NCERT('In roots, the tangential as well as radial walls of endodermal cells have a deposition of water-impermeable, waxy material <b>suberin</b> in the form of <b>Casparian strips</b>. Lateral roots &amp; vascular cambium (during secondary growth) initiate from the <b>pericycle</b>.')}

<h3 data-sec="Dicot vs monocot stem">6. Anatomy of Dicot vs Monocot Stem</h3>
${MAP('Diagram 4 — Dicot Stem vs Monocot Stem (TS Comparison)', `
<svg viewBox="0 0 680 172" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Dicot Stem -->
  <g transform="translate(175,80)">
    <circle cx="0" cy="0" r="64" fill="#ecfdf5" stroke="#047857" stroke-width="2.5"/>
    <circle cx="0" cy="0" r="56" fill="#f0fdf4" stroke="#059669" stroke-width="1" stroke-dasharray="3 2"/>
    <!-- Ring of open vascular bundles -->
    <g id="ap-dicot-ring">
      <rect x="-7" y="-44" width="14" height="16" rx="3" fill="#dc2626"/>
      <rect x="-7" y="-44" width="14" height="6" rx="2" fill="#2563eb"/>
      <rect x="-7" y="-38" width="14" height="2" fill="#16a34a"/>

      <rect x="-7" y="28" width="14" height="16" rx="3" fill="#dc2626"/>
      <rect x="-7" y="38" width="14" height="6" rx="2" fill="#2563eb"/>
      <rect x="-7" y="36" width="14" height="2" fill="#16a34a"/>

      <rect x="28" y="-7" width="16" height="14" rx="3" fill="#dc2626"/>
      <rect x="38" y="-7" width="6" height="14" rx="2" fill="#2563eb"/>
      <rect x="36" y="-7" width="2" height="14" fill="#16a34a"/>

      <rect x="-44" y="-7" width="16" height="14" rx="3" fill="#dc2626"/>
      <rect x="-44" y="-7" width="6" height="14" rx="2" fill="#2563eb"/>
      <rect x="-38" y="-7" width="2" height="14" fill="#16a34a"/>
    </g>
    <circle cx="0" cy="0" r="18" fill="#fef9c3" stroke="#ca8a04" stroke-width="1"/>
    <text x="0" y="3" text-anchor="middle" font-size="8.5" font-weight="600" fill="#854d0e">Pith</text>
    <text x="0" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Dicot Stem (Ring)</text>
    <text x="-80" y="-35" text-anchor="end" font-size="9" fill="#065f46">Collenchymatous hypodermis</text>
    <text x="-80" y="-18" text-anchor="end" font-size="9" fill="#854d0e">Starch sheath (endodermis)</text>
    <text x="-80" y="-1" text-anchor="end" font-size="9" fill="#1d4ed8">VB in ring · Conjoint, Open</text>
    <text x="-80" y="16" text-anchor="end" font-size="9" fill="#334155">Sclerenchyma pericycle</text>
  </g>

  <!-- Monocot Stem -->
  <g transform="translate(505,80)">
    <circle cx="0" cy="0" r="64" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>
    <!-- Scattered closed vascular bundles (smaller outer, larger inner) -->
    <circle cx="-38" cy="-24" r="4" fill="#2563eb"/><circle cx="-42" cy="-22" r="2.2" fill="#dc2626"/>
    <circle cx="38" cy="-24" r="4" fill="#2563eb"/><circle cx="42" cy="-22" r="2.2" fill="#dc2626"/>
    <circle cx="0" cy="-46" r="4" fill="#2563eb"/><circle cx="0" cy="-42" r="2.2" fill="#dc2626"/>
    <circle cx="38" cy="24" r="4" fill="#2563eb"/><circle cx="42" cy="22" r="2.2" fill="#dc2626"/>
    <circle cx="-38" cy="24" r="4" fill="#2563eb"/><circle cx="-42" cy="22" r="2.2" fill="#dc2626"/>
    <circle cx="0" cy="46" r="4" fill="#2563eb"/><circle cx="0" cy="42" r="2.2" fill="#dc2626"/>
    <!-- Larger central VB -->
    <circle cx="-18" cy="-12" r="6.5" fill="#2563eb"/><circle cx="-18" cy="-10" r="3.5" fill="#dc2626"/>
    <circle cx="18" cy="-12" r="6.5" fill="#2563eb"/><circle cx="18" cy="-10" r="3.5" fill="#dc2626"/>
    <circle cx="0" cy="18" r="6.5" fill="#2563eb"/><circle cx="0" cy="20" r="3.5" fill="#dc2626"/>
    <circle cx="16" cy="10" r="6" fill="#2563eb"/><circle cx="16" cy="12" r="3" fill="#dc2626"/>
    <circle cx="-20" cy="12" r="6" fill="#2563eb"/><circle cx="-20" cy="14" r="3" fill="#dc2626"/>
    <text x="0" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Monocot Stem (Scattered)</text>
    <text x="80" y="-35" font-size="9" fill="#334155">Sclerenchymatous hypodermis</text>
    <text x="80" y="-18" font-size="9" fill="#dc2626">Bundle sheath: Sclerenchyma</text>
    <text x="80" y="-1" font-size="9" fill="#1d4ed8">VB scattered · Conjoint, Closed</text>
    <text x="80" y="16" font-size="9" fill="#0f172a">Phloem parenchyma: ABSENT</text>
    <text x="80" y="33" font-size="9" fill="#0f172a">Water-containing cavities in VB</text>
  </g>
</svg>`, 'NEET 2025 Q118 focused directly on monocot stem structure: sclerenchymatous hypodermis, scattered closed VBs, absent phloem parenchyma, water cavities.')}

${MATRIX(['Feature', 'Dicot Stem', 'Monocot Stem'], [
  ['<b>Hypodermis</b>', '<b>Collenchymatous</b>', '<b>Sclerenchymatous</b>'],
  ['<b>Ground Tissue</b>', 'Differentiated (cortex, endodermis/starch sheath, pericycle, pith)', '<b>Undifferentiated</b> parenchymatous'],
  ['<b>Vascular Bundles</b>', 'Arranged in a <b>ring</b>; conjoint, collateral, <b>open</b>, endarch', '<b>Scattered</b>; conjoint, collateral, <b>closed</b>, endarch'],
  ['<b>Bundle Sheath</b>', 'Absent', '<b>Sclerenchymatous</b> bundle sheath'],
  ['<b>Peripheral vs Central VB</b>', 'Uniform size', 'Peripheral are <b>smaller</b> than central'],
  ['<b>Phloem Parenchyma &amp; Cavities</b>', 'Phloem parenchyma present; no water cavities', 'Phloem parenchyma <b>absent</b>; <b>water-containing cavities</b> present'],
])}

<h3 data-sec="Dicot vs monocot leaf">7. Anatomy of Dicot (Dorsiventral) vs Monocot (Isobilateral) Leaf</h3>
${MAP('Diagram 5 — Dorsiventral (Dicot) vs Isobilateral (Monocot) Leaf', `
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Dicot Leaf -->
  <g transform="translate(20,14)">
    <text x="145" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Dorsiventral (Dicot) Leaf</text>
    <rect x="0" y="18" width="290" height="14" fill="#bbf7d0" stroke="#15803d" stroke-width="1"/>
    <text x="145" y="29" text-anchor="middle" font-size="8.5" fill="#14532d">Adaxial (Upper) Epidermis + Cuticle (fewer stomata)</text>
    <!-- Palisade -->
    <rect x="0" y="32" width="290" height="34" fill="#4ade80" stroke="#16a34a" stroke-width="1"/>
    <text x="145" y="52" text-anchor="middle" font-size="9.5" font-weight="600" fill="#052e16">Palisade Parenchyma (elongated, vertical)</text>
    <!-- Spongy -->
    <rect x="0" y="66" width="290" height="36" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
    <text x="145" y="88" text-anchor="middle" font-size="9.5" fill="#166534">Spongy Parenchyma (large air cavities)</text>
    <!-- Abaxial -->
    <rect x="0" y="102" width="290" height="14" fill="#bbf7d0" stroke="#15803d" stroke-width="1"/>
    <text x="145" y="113" text-anchor="middle" font-size="8.5" fill="#14532d">Abaxial (Lower) Epidermis (MORE stomata)</text>
    <text x="145" y="129" text-anchor="middle" font-size="8.5" fill="#475569">Reticulate venation · Unequal VB sizes</text>
  </g>

  <!-- Monocot Leaf -->
  <g transform="translate(360,14)">
    <text x="145" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Isobilateral (Monocot) Leaf</text>
    <rect x="0" y="18" width="290" height="14" fill="#bbf7d0" stroke="#15803d" stroke-width="1"/>
    <!-- Bulliform cells -->
    <ellipse cx="145" cy="25" rx="28" ry="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
    <text x="145" y="28" text-anchor="middle" font-size="8" font-weight="700" fill="#0369a1">Bulliform cells</text>
    <!-- Undifferentiated mesophyll -->
    <rect x="0" y="32" width="290" height="70" fill="#86efac" stroke="#16a34a" stroke-width="1"/>
    <text x="145" y="64" text-anchor="middle" font-size="9.5" font-weight="600" fill="#052e16">Mesophyll NOT differentiated</text>
    <text x="145" y="79" text-anchor="middle" font-size="8.5" fill="#14532d">into palisade &amp; spongy parenchyma</text>
    <!-- Abaxial -->
    <rect x="0" y="102" width="290" height="14" fill="#bbf7d0" stroke="#15803d" stroke-width="1"/>
    <text x="145" y="113" text-anchor="middle" font-size="8.5" fill="#14532d">Stomata EQUAL on both surfaces</text>
    <text x="145" y="129" text-anchor="middle" font-size="8.5" fill="#475569">Parallel venation · Near-equal VB sizes</text>
  </g>
</svg>`, 'Bulliform cells (NEET 2024 Q133) are large, empty, colourless adaxial epidermal cells in grasses that curl leaves inward during water stress to minimize water loss.')}
${key('In <b>grasses</b>, certain adaxial epidermal cells along veins modify into large, empty, colourless <b>bulliform cells</b>. When <b>turgid</b> (plenty of water), leaf surface is exposed. When <b>flaccid</b> (water stress), leaves <b>curl inwards</b> to minimise water loss.')}

<h3 data-sec="Secondary growth">8. Secondary Growth (8 PYQs — High Weightage!)</h3>
${C('Increase in <b>girth (thickness)</b> due to two lateral meristems: <b>Vascular cambium</b> (forms secondary xylem &amp; secondary phloem) and <b>Cork cambium / Phellogen</b> (forms periderm). Occurs in most dicots &amp; gymnosperms; absent in monocots.')}

${STEPS('Vascular Cambium Activity &amp; Wood Formation', [
  '<b>Cambial ring formation:</b> Intrafascicular cambium + dedifferentiated medullary ray cells (interfascicular cambium) join to form a complete ring.',
  '<b>Unequal cutting:</b> Cuts off <b>secondary xylem</b> towards the inside (much MORE active on inner side) and <b>secondary phloem</b> towards the outside. Primary &amp; secondary phloem gradually get crushed.',
  '<b>Springwood (Earlywood):</b> Formed in spring (cambium very active) → <b>large number of xylary elements</b>, <b>wider vessels</b>, lighter colour, <b>lower density</b>.',
  '<b>Autumnwood (Latewood):</b> Formed in winter (cambium less active) → <b>fewer xylary elements</b>, <b>narrower vessels</b>, darker colour, <b>higher density</b>.',
  '<b>Annual ring:</b> One springwood + one autumnwood = <b>1 annual ring</b> (concentric rings give an estimate of the <b>age of the tree</b>).',
])}

${MAP('Diagram 6 — Secondary Growth: Annual Rings, Wood Zones &amp; Periderm', `
<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <g transform="translate(155,82)">
    <!-- Cork / Phellem -->
    <circle cx="0" cy="0" r="68" fill="#78350f" stroke="#451a03" stroke-width="2"/>
    <!-- Phellogen + Phelloderm -->
    <circle cx="0" cy="0" r="59" fill="#d97706"/>
    <!-- Secondary phloem -->
    <circle cx="0" cy="0" r="51" fill="#93c5fd"/>
    <!-- Vascular cambium -->
    <circle cx="0" cy="0" r="46" fill="none" stroke="#16a34a" stroke-width="2.5"/>
    <!-- Sapwood (outer secondary xylem) -->
    <circle cx="0" cy="0" r="43" fill="#fef08a"/>
    <!-- Heartwood (inner dark secondary xylem) -->
    <circle cx="0" cy="0" r="24" fill="#92400e"/>
    <!-- Annual rings inside sapwood -->
    <circle cx="0" cy="0" r="35" fill="none" stroke="#b45309" stroke-width="1.2" stroke-dasharray="3 2"/>
    <circle cx="0" cy="0" r="30" fill="none" stroke="#78350f" stroke-width="1"/>
    <!-- Lenticel gap at top -->
    <ellipse cx="0" cy="-68" rx="9" ry="4" fill="#fde68a" stroke="#78350f" stroke-width="1"/>
    <text x="0" y="3" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fef3c7">Heart</text>
  </g>

  <!-- Labels column -->
  <g font-size="9.8" fill="#1e293b">
    <line x1="164" y1="14" x2="260" y2="18" stroke="#78350f" stroke-width="1"/>
    <text x="266" y="21"><tspan font-weight="700" fill="#78350f">Lenticel:</tspan> lens-shaped opening for gas exchange</text>

    <line x1="222" y1="54" x2="260" y2="42" stroke="#451a03" stroke-width="1"/>
    <text x="266" y="45"><tspan font-weight="700" fill="#78350f">Phellem (Cork):</tspan> dead, suberised, outer</text>

    <line x1="212" y1="68" x2="260" y2="66" stroke="#d97706" stroke-width="1"/>
    <text x="266" y="69"><tspan font-weight="700" fill="#b45309">Phellogen + Phelloderm:</tspan> Periderm</text>

    <line x1="201" y1="84" x2="260" y2="90" stroke="#16a34a" stroke-width="1"/>
    <text x="266" y="93"><tspan font-weight="700" fill="#15803d">Vascular Cambium:</tspan> forms 2° xylem &amp; 2° phloem</text>

    <line x1="194" y1="101" x2="260" y2="114" stroke="#ca8a04" stroke-width="1"/>
    <text x="266" y="117"><tspan font-weight="700" fill="#854d0e">Sapwood (Alburnum):</tspan> lighter, conducts water</text>

    <line x1="176" y1="106" x2="260" y2="138" stroke="#92400e" stroke-width="1"/>
    <text x="266" y="141"><tspan font-weight="700" fill="#78350f">Heartwood (Duramen):</tspan> dark, tannins/resins, NO conduction</text>
  </g>
</svg>`, 'Periderm = Phellem (cork) + Phellogen (cork cambium) + Phelloderm (secondary cortex). Bark = ALL tissues exterior to vascular cambium (including secondary phloem).')}

${VS('Heartwood vs Sapwood',
  ['Heartwood (Duramen)',
    'Central / innermost layers of secondary xylem.',
    '<b>Dark brown</b> due to deposition of organic compounds: <b>tannins, resins, oils, gums, aromatic substances, essential oils</b>.',
    'Hard, durable, <b>resistant to microbes &amp; insects</b>.',
    '<b>Dead</b> elements with highly lignified walls; <b>does NOT conduct water</b> (only mechanical support).'],
  ['Sapwood (Alburnum)',
    'Peripheral region of secondary xylem.',
    '<b>Lighter in colour</b>.',
    'Less durable, not resistant to insects.',
    'Involved in <b>conduction of water &amp; minerals</b> from root to leaf.'])}

${T(['Term', 'NCERT Exact Definition &amp; Key Exam Fact'], [
  ['<b>Phellogen</b> (Cork cambium)', 'Develops usually in cortex; couple of layers thick; narrow, thin-walled rectangular cells.'],
  ['<b>Phellem</b> (Cork)', 'Cut off on the outer side of phellogen; <b>impervious to water</b> due to <b>suberin</b> deposition.'],
  ['<b>Phelloderm</b> (Secondary cortex)', 'Cut off on the inner side of phellogen; <b>parenchymatous</b>.'],
  ['<b>Periderm</b>', '<b>Phellogen + Phellem + Phelloderm</b> collectively.'],
  ['<b>Bark</b> (<b>non-technical</b> term)', 'Refers to <b>all tissues exterior to the vascular cambium</b> (includes secondary phloem + periderm). <b>Early/soft bark</b> = formed early in season; <b>Late/hard bark</b> = formed towards end of season.'],
  ['<b>Lenticels</b>', 'Lens-shaped openings formed by complementary cells (parenchymatous) rupturing epidermis; permit <b>exchange of gases</b>.'],
])}
${trap('<b>NEET 2023 Q145 trap:</b> Bark is a <b>non-technical</b> term (NOT a technical term!), early bark is <b>soft</b> (NOT hard!), and phellogen is a <b>couple of layers thick</b> (NOT single-layered!).')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. NEET 2025 Q118 — Monocot Stem Structure',
  'Find the statement that is <b>NOT correct</b> with regard to the structure of a monocot stem.',
  'A monocot stem has: (a) <b>sclerenchymatous hypodermis</b>, (b) <b>scattered, conjoint, closed</b> vascular bundles surrounded by a <b>sclerenchymatous bundle sheath</b>, (c) <b>water-containing cavities</b> within vascular bundles, and (d) <b>absent phloem parenchyma</b>. Therefore, any statement claiming <i>collenchymatous hypodermis</i>, <i>vascular bundles in a ring</i>, <i>open bundles</i>, or <i>presence of phloem parenchyma</i> is <b>incorrect</b>.')}

${ex('2. NEET 2024 Q133 — Bulliform Cells',
  'Bulliform cells are responsible for which of the following functions?',
  'In grasses (monocot/isobilateral leaves), bulliform cells cause <b>inward curling of leaves</b> during water stress (when they become flaccid) to <b>minimise water loss</b> through transpiration.')}

${ex('3. NEET 2024 Q123 — Statement I &amp; II (Tissues)',
  'Statement I: Parenchyma is living but collenchyma is dead tissue.<br/>Statement II: Gymnosperms lack xylem vessels but presence of xylem vessels is the characteristic of angiosperms.',
  '<b>Statement I is FALSE</b> (both parenchyma and collenchyma are living; only sclerenchyma is dead). <b>Statement II is TRUE</b> (gymnosperms have tracheids, not vessels). Answer: <b>Statement I is incorrect, Statement II is correct.</b>')}

${ex('4. NEET 2023 Q123 — Assertion–Reason (Late Wood)',
  'Assertion (A): Late wood has fewer xylary elements with narrow vessels.<br/>Reason (R): Cambium is less active in winters.',
  'In winter (autumn), the vascular cambium is <b>less active</b> and therefore produces <b>fewer xylary elements</b> having <b>narrower vessels</b> (higher density, darker colour). Both A and R are true, and <b>R is the correct explanation of A</b>.')}

${ex('5. NEET 2022 Q133 — Heartwood Resistance',
  'In old trees, the greater part of secondary xylem is dark brown and resistant to insect attack due to:',
  'Deposition of organic compounds like <b>tannins, resins, oils, gums, aromatic substances, and essential oils</b> in the central (innermost) layers of the stem (heartwood / duramen).')}

${ex('6. NEET 2021 Q116 — Match-List (Periderm &amp; Bark)',
  'Match: (a) Lenticels, (b) Cork cambium, (c) Secondary cortex, (d) Cork with (i) Phellogen, (ii) Suberin deposition, (iii) Exchange of gases, (iv) Phelloderm.',
  '<b>(a) Lenticels → (iii) Exchange of gases</b> · <b>(b) Cork cambium → (i) Phellogen</b> · <b>(c) Secondary cortex → (iv) Phelloderm</b> · <b>(d) Cork → (ii) Suberin deposition</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Must-Memorise Facts Before NEET', [
  '<b>Only dead component in phloem</b> = Phloem fibres (bast fibres); <b>only living component in xylem</b> = Xylem parenchyma.',
  '<b>Endarch</b> = Stem (protoxylem towards pith); <b>Exarch</b> = Root (protoxylem towards periphery).',
  '<b>Collenchyma</b> = living, pectin at corners, dicot stem hypodermis (absent in monocots &amp; roots).',
  '<b>Monocot stem</b> = sclerenchymatous hypodermis, scattered closed VBs, absent phloem parenchyma, water cavities present.',
  '<b>Casparian strips</b> = suberin on radial &amp; tangential walls of root endodermis.',
  '<b>Periderm</b> = Phellem + Phellogen + Phelloderm; <b>Bark</b> = non-technical term for ALL tissues exterior to vascular cambium.',
  '<b>Springwood</b> = wider vessels, lighter, lower density; <b>Autumnwood</b> = narrower vessels, darker, higher density.',
  '<b>Heartwood</b> = dark, dead, tannins/resins, NO conduction; <b>Sapwood</b> = light, conducts water &amp; minerals.',
])}
{{CTA}}`
