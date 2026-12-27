import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of NCERT Class 11 Ch. 8: Cell Theory, Prokaryotic Cell Envelope, Fluid Mosaic Model, Endomembrane System, Semi-autonomous Organelles, Ribosomes, Cytoskeleton, Cilia/Centriole, and Nucleus & Chromosomes.',
  refs: ['NCERT Class 11 Biology, Chapter 8 — Cell: The Unit of Life', 'NEET UG PYQs (2017–2025)'],
  scope: 'Cell theory & types, prokaryotic cell envelope & mesosomes, eukaryotic cell wall & plasma membrane, endomembrane system (ER/Golgi/lysosome/vacuole), mitochondria & plastids, ribosomes, cytoskeleton, cilia/flagella, centrosome/centriole, nucleus & chromosome types',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '34 MCQs (2017–2025)'],
  ['Weightage', '3–5 Qs/yr · High-yield Botany'],
  ['Focus', 'Non-membranous (14), Envelope (9), Membranous (6)'],
  ['Traps', 'Endomembrane exclusions, 70S/80S, DNA charge, 9+2 vs 9+0'],
])}

${MAP('Big-Picture Concept Map — Cell: The Unit of Life', `<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of Cell: The Unit of Life">
  <defs>
    <marker id="cell-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#64748b" stroke-width="1.5" stroke-linecap="round"/>
    </marker>
  </defs>
  <rect x="240" y="6" width="200" height="32" rx="8" fill="#0f766e" stroke="#0d9488"/>
  <text x="340" y="26" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Cell: The Unit of Life</text>

  <line x1="270" y1="38" x2="72" y2="68" stroke="#64748b" stroke-width="1.3" marker-end="url(#cell-arr)"/>
  <line x1="305" y1="38" x2="206" y2="68" stroke="#64748b" stroke-width="1.3" marker-end="url(#cell-arr)"/>
  <line x1="340" y1="38" x2="340" y2="68" stroke="#64748b" stroke-width="1.3" marker-end="url(#cell-arr)"/>
  <line x1="375" y1="38" x2="474" y2="68" stroke="#64748b" stroke-width="1.3" marker-end="url(#cell-arr)"/>
  <line x1="410" y1="38" x2="608" y2="68" stroke="#64748b" stroke-width="1.3" marker-end="url(#cell-arr)"/>

  <rect x="10" y="70" width="124" height="44" rx="7" fill="#f0fdfa" stroke="#0d9488"/>
  <text x="72" y="88" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">Cell Theory</text>
  <text x="72" y="103" text-anchor="middle" fill="#334155" font-size="9">Schleiden, Schwann</text>

  <rect x="144" y="70" width="124" height="44" rx="7" fill="#eff6ff" stroke="#2563eb"/>
  <text x="206" y="88" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">Cell Envelope</text>
  <text x="206" y="103" text-anchor="middle" fill="#334155" font-size="9">Glycocalyx, Wall, PM</text>

  <rect x="278" y="70" width="124" height="44" rx="7" fill="#fefce8" stroke="#ca8a04"/>
  <text x="340" y="88" text-anchor="middle" fill="#a16207" font-size="10.5" font-weight="700">Endomembrane</text>
  <text x="340" y="103" text-anchor="middle" fill="#334155" font-size="9">ER · Golgi · Lyso · Vac</text>

  <rect x="412" y="70" width="124" height="44" rx="7" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="474" y="88" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">Semi-Autonomous</text>
  <text x="474" y="103" text-anchor="middle" fill="#334155" font-size="9">Mitochondria · Plastids</text>

  <rect x="546" y="70" width="124" height="44" rx="7" fill="#fdf2f8" stroke="#db2777"/>
  <text x="608" y="88" text-anchor="middle" fill="#be185d" font-size="10.5" font-weight="700">Non-Membranous</text>
  <text x="608" y="103" text-anchor="middle" fill="#334155" font-size="9">Ribosome · Cilia · Centriole</text>

  <rect x="190" y="124" width="300" height="26" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="340" y="141" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Control Centre: Nucleus · Nucleolus · Chromosomes (4 types)</text>
</svg>`, 'High-yield NCERT Ch. 8 hierarchy showing how every PYQ subtopic connects.')}

<h3 data-sec="Cell Theory & Overview">1. Cell Theory &amp; Overview of the Cell</h3>
${C('All living organisms are composed of cells. Robert Hooke observed dead cork cells; <b>Antonie van Leeuwenhoek</b> first saw and described a live cell. <b>Robert Brown</b> later discovered the nucleus.')}

${TIMELINE([
  ['1838', 'Matthias Schleiden (German botanist): All plants are composed of different kinds of cells forming tissues.'],
  ['1839', 'Theodore Schwann (British zoologist): Animal cells have a thin outer plasma membrane; plant cells uniquely have a cell wall.'],
  ['1855', 'Rudolf Virchow: Proposed Omnis cellula-e cellula — all cells arise from pre-existing cells.'],
])}

${NCERT('Cell theory as understood today: (i) all living organisms are composed of cells and products of cells; (ii) all cells arise from pre-existing cells. Viruses are an exception to cell theory.')}

${bento(
  span(6, F('Smallest cell', '\\text{Mycoplasma } (\\text{PPLO}):\\; 0.3\\;\\mu\\text{m}', 'lacks cell wall; survives without O₂')),
  span(6, F('Typical bacterium / Eukaryote', '1\\text{–}2\\;\\mu\\text{m} \\;/\\; 10\\text{–}20\\;\\mu\\text{m}', 'RBC ≈ 7.0 μm; longest cell = nerve cell')),
)}

${T(
  ['Feature', 'Prokaryotic Cell', 'Eukaryotic Cell'],
  [
    ['Membrane-bound nucleus', 'Absent (DNA lies in <b>nucleoid</b>)', 'Present (double nuclear envelope)'],
    ['Membrane-bound organelles', 'Absent', 'Present (ER, Golgi, mito, plastids, etc.)'],
    ['Ribosomes', '70S (50S + 30S) only', '80S (60S + 40S) in cytoplasm; 70S in mito/chloroplast'],
    ['DNA organization', 'Single circular, naked (no histones)', 'Linear, wrapped around histone octamer'],
    ['Examples', 'Bacteria, BGA, Mycoplasma, PPLO', 'Protists, Fungi, Plants, Animals'],
  ]
)}

<h3 data-sec="Prokaryotic Cell & Cell Envelope">2. Prokaryotic Cell &amp; Cell Envelope</h3>
${C('Most prokaryotes (especially bacteria) have a chemically complex, tightly bound three-layered <b>cell envelope</b> acting as a single protective unit: outermost <b>glycocalyx</b>, middle <b>cell wall</b>, and innermost <b>plasma membrane</b>.')}

${VS(
  'Glycocalyx Variants',
  ['<b>Slime layer</b>: loose sheath', 'Prevents desiccation &amp; helps adhesion'],
  'Capsule',
  ['<b>Capsule</b>: thick, tough layer', 'Protects against host phagocytosis (virulence)']
)}

${T(
  ['Structure', 'Location / Composition', 'Key Function / NEET Fact'],
  [
    ['Gram-positive vs Gram-negative', 'Based on Gram stain uptake', 'Gram+ retain stain (thick peptidoglycan); Gram– do not (outer lipopolysaccharide layer)'],
    ['<b>Mesosome</b>', 'Infoldings of plasma membrane (vesicles, tubules, lamellae)', 'Cell wall formation, DNA replication &amp; distribution, respiration, secretion, ↑ surface area'],
    ['Chromatophores', 'Membranous extensions in cyanobacteria', 'Contain photosynthetic pigments'],
    ['Flagella', 'Filament (longest) + hook + basal body', 'Motility in motile bacteria'],
    ['Pili &amp; Fimbriae', 'Elongated tubular (pili) / bristle-like (fimbriae) surface structures', '<b>NOT</b> for motility; fimbriae attach bacteria to rocks/host tissues'],
    ['Ribosomes &amp; Polysome', '70S (50S + 30S) in cytoplasm (~15 nm × 20 nm)', 'Several ribosomes attach to one mRNA forming a <b>polyribosome/polysome</b>'],
    ['Inclusion bodies', 'Non-membrane-bound reserve material in cytoplasm', 'Phosphate granules, cyanophycean granules, glycogen granules, <b>gas vacuoles</b> (in BGA, purple/green photosynthetic bacteria)'],
  ]
)}

${key('<b>2025 PYQ Direct Hit:</b> Mesosome is the specialised membranous structure in prokaryotes that helps in cell wall formation, DNA replication, and respiration — analogous to eukaryotic mitochondria in respiration.')}

<h3 data-sec="Plasma Membrane & Cell Wall">3. Eukaryotic Cell Wall &amp; Plasma Membrane</h3>
${C('In plants and fungi, the rigid non-living <b>cell wall</b> gives shape and protects from mechanical damage and infection. In algae it contains cellulose, galactans, mannans, and CaCO₃; in higher plants it contains cellulose, hemicellulose, pectins, and proteins. The <b>middle lamella</b> (mainly calcium pectate) glues neighbouring cells together, and <b>plasmodesmata</b> connect their cytoplasm.')}

<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fluid Mosaic Model of Plasma Membrane">
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="20" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Fluid Mosaic Model (Singer &amp; Nicolson, 1972) — Plasma Membrane</text>

  <!-- Hydrophilic heads top row -->
  <g fill="#0d9488" stroke="#0f766e" stroke-width="0.8">
    <circle cx="80" cy="64" r="9"/><circle cx="102" cy="64" r="9"/><circle cx="124" cy="64" r="9"/><circle cx="146" cy="64" r="9"/>
    <circle cx="204" cy="64" r="9"/><circle cx="226" cy="64" r="9"/><circle cx="248" cy="64" r="9"/><circle cx="270" cy="64" r="9"/>
    <circle cx="330" cy="64" r="9"/><circle cx="352" cy="64" r="9"/><circle cx="374" cy="64" r="9"/><circle cx="396" cy="64" r="9"/>
    <circle cx="456" cy="64" r="9"/><circle cx="478" cy="64" r="9"/><circle cx="500" cy="64" r="9"/><circle cx="522" cy="64" r="9"/><circle cx="544" cy="64" r="9"/><circle cx="566" cy="64" r="9"/>
  </g>
  <!-- Hydrophobic tails top -->
  <g stroke="#0f766e" stroke-width="1.4" fill="none">
    <path d="M77 73 v22 M83 73 v22 M99 73 v22 M105 73 v22 M121 73 v22 M127 73 v22 M143 73 v22 M149 73 v22"/>
    <path d="M201 73 v22 M207 73 v22 M223 73 v22 M229 73 v22 M245 73 v22 M251 73 v22 M267 73 v22 M273 73 v22"/>
    <path d="M327 73 v22 M333 73 v22 M349 73 v22 M355 73 v22 M371 73 v22 M377 73 v22 M393 73 v22 M399 73 v22"/>
    <path d="M453 73 v22 M459 73 v22 M475 73 v22 M481 73 v22 M497 73 v22 M503 73 v22 M519 73 v22 M525 73 v22 M541 73 v22 M547 73 v22 M563 73 v22 M569 73 v22"/>
  </g>
  <!-- Hydrophobic tails bottom -->
  <g stroke="#0f766e" stroke-width="1.4" fill="none">
    <path d="M77 104 v22 M83 104 v22 M99 104 v22 M105 104 v22 M121 104 v22 M127 104 v22 M143 104 v22 M149 104 v22"/>
    <path d="M201 104 v22 M207 104 v22 M223 104 v22 M229 104 v22 M245 104 v22 M251 104 v22 M267 104 v22 M273 104 v22"/>
    <path d="M327 104 v22 M333 104 v22 M349 104 v22 M355 104 v22 M371 104 v22 M377 104 v22 M393 104 v22 M399 104 v22"/>
    <path d="M453 104 v22 M459 104 v22 M475 104 v22 M481 104 v22 M497 104 v22 M503 104 v22 M519 104 v22 M525 104 v22 M541 104 v22 M547 104 v22 M563 104 v22 M569 104 v22"/>
  </g>
  <!-- Hydrophilic heads bottom row -->
  <g fill="#0d9488" stroke="#0f766e" stroke-width="0.8">
    <circle cx="80" cy="135" r="9"/><circle cx="102" cy="135" r="9"/><circle cx="124" cy="135" r="9"/><circle cx="146" cy="135" r="9"/>
    <circle cx="204" cy="135" r="9"/><circle cx="226" cy="135" r="9"/><circle cx="248" cy="135" r="9"/><circle cx="270" cy="135" r="9"/>
    <circle cx="330" cy="135" r="9"/><circle cx="352" cy="135" r="9"/><circle cx="374" cy="135" r="9"/><circle cx="396" cy="135" r="9"/>
    <circle cx="456" cy="135" r="9"/><circle cx="478" cy="135" r="9"/><circle cx="500" cy="135" r="9"/><circle cx="522" cy="135" r="9"/><circle cx="544" cy="135" r="9"/><circle cx="566" cy="135" r="9"/>
  </g>

  <!-- Integral proteins -->
  <rect x="160" y="54" width="32" height="92" rx="14" fill="#2563eb" stroke="#1d4ed8"/>
  <rect x="284" y="50" width="32" height="100" rx="10" fill="#7c3aed" stroke="#6d28d9"/>
  <rect x="410" y="54" width="32" height="92" rx="14" fill="#2563eb" stroke="#1d4ed8"/>
  <!-- Peripheral protein -->
  <ellipse cx="520" cy="154" rx="34" ry="10" fill="#f59e0b" stroke="#d97706"/>
  <!-- Sugar chain (glycoprotein) -->
  <g fill="#ec4899" stroke="#be185d" stroke-width="0.8">
    <circle cx="176" cy="44" r="4"/><circle cx="186" cy="36" r="4"/><circle cx="196" cy="42" r="4"/>
  </g>
  <line x1="176" y1="54" x2="176" y2="48" stroke="#be185d" stroke-width="1.2"/>
  <!-- Cholesterol -->
  <rect x="466" y="88" width="8" height="22" rx="2" fill="#eab308" stroke="#ca8a04"/>

  <!-- Labels -->
  <text x="112" y="42" text-anchor="middle" fill="#0f766e" font-size="9.5" font-weight="600">Hydrophilic heads</text>
  <text x="242" y="42" text-anchor="middle" fill="#be185d" font-size="9.5" font-weight="600">Glycoprotein (sugar)</text>
  <text x="340" y="42" text-anchor="middle" fill="#6d28d9" font-size="9.5" font-weight="600">Integral protein</text>
  <text x="480" y="42" text-anchor="middle" fill="#a16207" font-size="9.5" font-weight="600">Cholesterol (in bilayer)</text>
  <text x="624" y="100" text-anchor="middle" fill="#334155" font-size="9" font-weight="600">Hydrophobic</text>
  <text x="624" y="112" text-anchor="middle" fill="#334155" font-size="9" font-weight="600">non-polar tails</text>
  <text x="520" y="176" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="600">Peripheral protein (outer/inner surface)</text>
  <text x="220" y="172" text-anchor="middle" fill="#334155" font-size="9">Human RBC membrane: 52% protein · 40% lipid</text>
</svg>

${bento(
  span(6, F('Passive transport', '\\text{High} \\to \\text{Low (no ATP)}', 'simple diffusion, osmosis, facilitated diffusion')),
  span(6, F('Active transport', '\\text{Low} \\to \\text{High (uses ATP)}', 'e.g., Na⁺/K⁺ pump across membrane')),
)}

${NCERT('The quasi-fluid nature of lipid enables lateral movement of proteins within the overall bilayer. This ability to move within the membrane is measured as its fluidity.')}

<h3 data-sec="Endomembrane System">4. The Endomembrane System</h3>
${C('While each membranous organelle has distinct structure and function, four organelles are grouped together as the <b>endomembrane system</b> because their functions are coordinated: <b>ER, Golgi apparatus, lysosomes, and vacuoles</b>.')}

<svg viewBox="0 0 680 190" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Overview of Eukaryotic Cell and Endomembrane System">
  <rect x="10" y="8" width="660" height="174" rx="18" fill="#f0fdfa" stroke="#0f766e" stroke-width="2"/>
  <text x="340" y="26" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">Eukaryotic Cell — Endomembrane Pathway vs Excluded Organelles</text>

  <!-- Nucleus -->
  <circle cx="110" cy="100" r="46" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
  <circle cx="110" cy="100" r="16" fill="#c4b5fd" stroke="#5b21b6"/>
  <text x="110" y="104" text-anchor="middle" fill="#3b0764" font-size="8.5" font-weight="700">Nucleolus</text>
  <text x="110" y="159" text-anchor="middle" fill="#5b21b6" font-size="9.5" font-weight="700">Nucleus</text>

  <!-- RER -->
  <path d="M156 76 h46 v14 h-46 z M156 96 h52 v14 h-52 z M156 116 h42 v14 h-42 z" fill="#dbeafe" stroke="#2563eb"/>
  <g fill="#1d4ed8">
    <circle cx="164" cy="76" r="2.2"/><circle cx="178" cy="76" r="2.2"/><circle cx="192" cy="76" r="2.2"/>
    <circle cx="166" cy="96" r="2.2"/><circle cx="182" cy="96" r="2.2"/><circle cx="198" cy="96" r="2.2"/>
    <circle cx="164" cy="116" r="2.2"/><circle cx="180" cy="116" r="2.2"/>
  </g>
  <text x="182" y="159" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700">RER / SER</text>

  <!-- Arrow RER to Golgi -->
  <path d="M214 102 h28" stroke="#475569" stroke-width="1.6" marker-end="url(#cell-arr)"/>

  <!-- Golgi -->
  <g fill="#fef3c7" stroke="#d97706" stroke-width="1.4">
    <path d="M250 76 q36 -10 72 0 v10 q-36 -8 -72 0 z"/>
    <path d="M248 94 q38 -8 76 0 v10 q-38 -8 -76 0 z"/>
    <path d="M252 112 q34 -6 68 0 v10 q-34 -6 -68 0 z"/>
  </g>
  <text x="286" y="64" text-anchor="middle" fill="#b45309" font-size="8.5">cis (forming)</text>
  <text x="286" y="138" text-anchor="middle" fill="#b45309" font-size="8.5">trans (maturing)</text>
  <text x="286" y="159" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="700">Golgi Apparatus</text>

  <!-- Arrows from Golgi -->
  <path d="M328 96 h28" stroke="#475569" stroke-width="1.6" marker-end="url(#cell-arr)"/>

  <!-- Lysosome -->
  <circle cx="384" cy="78" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="384" y="81" text-anchor="middle" fill="#991b1b" font-size="8" font-weight="700">Hydrolytic</text>
  <text x="384" y="108" text-anchor="middle" fill="#b91c1c" font-size="9" font-weight="700">Lysosome</text>

  <!-- Vacuole -->
  <ellipse cx="388" cy="136" rx="28" ry="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="388" y="140" text-anchor="middle" fill="#0369a1" font-size="8.5" font-weight="700">Vacuole</text>

  <!-- Divider: NOT in endomembrane -->
  <line x1="448" y1="40" x2="448" y2="168" stroke="#dc2626" stroke-dasharray="5 4" stroke-width="1.5"/>
  <text x="556" y="48" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">NOT part of Endomembrane</text>

  <rect x="468" y="60" width="176" height="28" rx="6" fill="#fff7ed" stroke="#ea580c"/>
  <text x="556" y="78" text-anchor="middle" fill="#c2410c" font-size="9.5" font-weight="700">Mitochondria (double mem.)</text>

  <rect x="468" y="96" width="176" height="28" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="556" y="114" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">Chloroplasts (double mem.)</text>

  <rect x="468" y="132" width="176" height="28" rx="6" fill="#fdf2f8" stroke="#db2777"/>
  <text x="556" y="150" text-anchor="middle" fill="#be185d" font-size="9.5" font-weight="700">Peroxisomes (microbodies)</text>
</svg>

${T(
  ['Organelle', 'Key Structure', 'Primary Function (NEET High-Yield)'],
  [
    ['<b>RER</b> (Rough ER)', 'Ribosomes attached on outer surface', 'Protein synthesis &amp; secretion; continuous with outer nuclear membrane'],
    ['<b>SER</b> (Smooth ER)', 'No ribosomes', 'Major site for <b>lipid synthesis</b> &amp; lipid-like steroidal hormones in animals'],
    ['<b>Golgi apparatus</b>', 'Flat, disc-shaped cisternae (0.5–1.0 μm); convex <i>cis</i> (forming) &amp; concave <i>trans</i> (maturing) face', 'Packaging materials; <b>major site of formation of glycoproteins &amp; glycolipids</b>'],
    ['<b>Lysosomes</b>', 'Membrane-bound vesicles formed by packaging in Golgi', 'Rich in <b>hydrolytic enzymes</b> (lipases, proteases, carbohydrases) active at <b>acidic pH</b>'],
    ['<b>Vacuoles</b>', 'Single membrane called <b>tonoplast</b> (up to 90% volume in plants)', 'Tonoplast transports ions against concentration gradient into vacuole; contractile vacuole (<i>Amoeba</i>, osmoregulation)'],
  ]
)}

${trap('<b>2023 PYQ:</b> Mitochondria, chloroplasts, and peroxisomes are <b>NOT</b> considered part of the endomembrane system because their functions are not coordinated with ER/Golgi/lysosome/vacuole.')}

<h3 data-sec="Mitochondria & Plastids">5. Mitochondria &amp; Plastids (Semi-autonomous Organelles)</h3>
${C('Both mitochondria and chloroplasts are <b>double-membrane-bound, semi-autonomous organelles</b> containing their own circular dsDNA, RNA, and 70S ribosomes, so they can synthesise some of their own proteins.')}

<svg viewBox="0 0 680 162" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mitochondrion and Chloroplast double-membrane structure">
  <!-- Mitochondrion -->
  <rect x="18" y="24" width="300" height="122" rx="46" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <path d="M46 85 c0 -28 24 -42 62 -42 h120 c38 0 62 14 62 42 c0 28 -24 42 -62 42 h-18 v-24 h-14 v24 h-28 v-32 h-14 v32 h-28 v-24 h-14 v24 h-14 c-38 0 -62 -14 -62 -42 z" fill="#ffedd5" stroke="#c2410c" stroke-width="1.5"/>
  <text x="168" y="16" text-anchor="middle" fill="#c2410c" font-size="11" font-weight="700">Mitochondrion (0.2–1.0 μm × 1–4.1 μm)</text>
  <text x="168" y="72" text-anchor="middle" fill="#7c2d12" font-size="9.5" font-weight="700">Matrix (ds circular DNA + 70S)</text>
  <text x="116" y="114" text-anchor="middle" fill="#c2410c" font-size="9">Cristae</text>
  <text x="220" y="114" text-anchor="middle" fill="#9a3412" font-size="9">Inner mem. (less permeable)</text>

  <!-- Chloroplast -->
  <rect x="362" y="24" width="300" height="122" rx="46" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
  <rect x="374" y="36" width="276" height="98" rx="38" fill="#dcfce7" stroke="#15803d" stroke-width="1.4"/>
  <!-- Grana stacks -->
  <g fill="#16a34a" stroke="#14532d" stroke-width="0.9">
    <rect x="410" y="64" width="40" height="8" rx="3"/><rect x="410" y="75" width="40" height="8" rx="3"/><rect x="410" y="86" width="40" height="8" rx="3"/><rect x="410" y="97" width="40" height="8" rx="3"/>
    <rect x="492" y="58" width="40" height="8" rx="3"/><rect x="492" y="69" width="40" height="8" rx="3"/><rect x="492" y="80" width="40" height="8" rx="3"/>
    <rect x="572" y="68" width="40" height="8" rx="3"/><rect x="572" y="79" width="40" height="8" rx="3"/><rect x="572" y="90" width="40" height="8" rx="3"/>
  </g>
  <!-- Stroma lamellae -->
  <line x1="450" y1="79" x2="492" y2="73" stroke="#15803d" stroke-width="2.5"/>
  <line x1="532" y1="73" x2="572" y2="83" stroke="#15803d" stroke-width="2.5"/>
  <text x="512" y="16" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Chloroplast (5–10 μm × 2–4 μm)</text>
  <text x="512" y="122" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700">Stroma (circular dsDNA + 70S + RuBisCO)</text>
  <text x="430" y="56" text-anchor="middle" fill="#15803d" font-size="9">Granum</text>
  <text x="552" y="64" text-anchor="middle" fill="#15803d" font-size="8.5">Stroma lamella</text>
</svg>

${T(
  ['Plastid Type', 'Pigment / Content', 'Function / Examples'],
  [
    ['<b>Chloroplasts</b>', 'Chlorophyll &amp; carotenoids', 'Photosynthesis (light energy → chemical energy); 1 in <i>Chlamydomonas</i>, 20–40/mesophyll cell'],
    ['<b>Chromoplasts</b>', 'Fat-soluble carotenoids (carotene, xanthophylls)', 'Yellow/orange/red colour in fruits &amp; flowers'],
    ['<b>Leucoplasts</b>', 'Colourless (no pigments)', '<b>Amyloplasts</b> (starch, e.g. potato) · <b>Elaioplasts</b> (oils &amp; fats) · <b>Aleuroplasts</b> (proteins)'],
  ]
)}

${key('<b>2024 PYQ:</b> Inner membrane of mitochondria is <b>relatively less permeable</b> than the inner membrane of chloroplast. Chloroplast DNA is <b>circular, double-stranded</b>.')}

<h3 data-sec="Ribosomes, Cytoskeleton & Cilia">6. Ribosomes, Cytoskeleton, Cilia, Flagella &amp; Centrosome</h3>
${C('These are <b>non-membranous</b> structures — the single highest-yield PYQ zone in this chapter (14/34 PYQs!). Ribosomes were first observed by <b>George Palade (1953)</b> as dense particles composed of rRNA and proteins (~80 different proteins in eukaryotic ribosomes, 2023 PYQ).')}

${bento(
  span(6, F('Eukaryotic ribosome', '80S = 60S + 40S', 'S = Svedberg unit (sedimentation coeff., indirect size & density)')),
  span(6, F('Prokaryotic / Organellar', '70S = 50S + 30S', 'found in prokaryotes, mitochondria & chloroplasts')),
)}

<svg viewBox="0 0 680 154" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Axoneme 9+2 vs Centriole 9+0 cartwheel">
  <!-- Axoneme 9+2 -->
  <circle cx="170" cy="80" r="56" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <circle cx="170" cy="80" r="14" fill="none" stroke="#1d4ed8" stroke-dasharray="3 2"/>
  <circle cx="163" cy="80" r="5" fill="#2563eb"/>
  <circle cx="177" cy="80" r="5" fill="#2563eb"/>
  <!-- 9 peripheral doublets -->
  <g fill="#3b82f6" stroke="#1e40af" stroke-width="0.9">
    <circle cx="170" cy="36" r="5"/><circle cx="178" cy="37" r="4"/>
    <circle cx="199" cy="48" r="5"/><circle cx="205" cy="54" r="4"/>
    <circle cx="213" cy="76" r="5"/><circle cx="213" cy="84" r="4"/>
    <circle cx="200" cy="107" r="5"/><circle cx="194" cy="113" r="4"/>
    <circle cx="174" cy="124" r="5"/><circle cx="166" cy="124" r="4"/>
    <circle cx="144" cy="112" r="5"/><circle cx="138" cy="106" r="4"/>
    <circle cx="127" cy="84" r="5"/><circle cx="127" cy="76" r="4"/>
    <circle cx="137" cy="54" r="5"/><circle cx="143" cy="48" r="4"/>
    <circle cx="154" cy="40" r="5"/><circle cx="161" cy="37" r="4"/>
  </g>
  <text x="170" y="16" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Cilia / Flagella Axoneme (9 + 2)</text>
  <text x="170" y="148" text-anchor="middle" fill="#334155" font-size="9">9 peripheral doublets + 2 central singlets</text>

  <!-- Centriole 9+0 Cartwheel -->
  <circle cx="510" cy="80" r="56" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>
  <circle cx="510" cy="80" r="10" fill="#be185d"/>
  <!-- spokes -->
  <g stroke="#db2777" stroke-width="1.3">
    <line x1="510" y1="80" x2="510" y2="38"/><line x1="510" y1="80" x2="540" y2="52"/>
    <line x1="510" y1="80" x2="552" y2="80"/><line x1="510" y1="80" x2="540" y2="108"/>
    <line x1="510" y1="80" x2="510" y2="122"/><line x1="510" y1="80" x2="480" y2="108"/>
    <line x1="510" y1="80" x2="468" y2="80"/><line x1="510" y1="80" x2="480" y2="52"/>
    <line x1="510" y1="80" x2="494" y2="41"/>
  </g>
  <!-- 9 peripheral triplets (represented cleanly) -->
  <g fill="#db2777">
    <circle cx="510" cy="36" r="6"/><circle cx="540" cy="52" r="6"/><circle cx="552" cy="80" r="6"/>
    <circle cx="540" cy="108" r="6"/><circle cx="510" cy="124" r="6"/><circle cx="480" cy="108" r="6"/>
    <circle cx="468" cy="80" r="6"/><circle cx="480" cy="52" r="6"/><circle cx="494" cy="41" r="6"/>
  </g>
  <text x="510" y="16" text-anchor="middle" fill="#be185d" font-size="11" font-weight="700">Centriole — Cartwheel Pattern (9 + 0)</text>
  <text x="510" y="148" text-anchor="middle" fill="#334155" font-size="9">9 peripheral triplets + central proteinaceous hub</text>
</svg>

${PTS('Cytoskeleton &amp; Microbodies', [
  '<b>Cytoskeleton</b>: Elaborate network of filamentous proteinaceous structures (<b>microtubules, microfilaments, intermediate filaments</b>) — provides <b>mechanical support, motility, and maintenance of cell shape</b> (2023 PYQ).',
  '<b>Cilia &amp; Flagella</b>: Core is the <b>axoneme</b> (9 + 2 array). Central tubules connected by bridges &amp; enclosed by central sheath; linked to each peripheral doublet by a <b>radial spoke</b> (9 spokes). Emerge from centriole-like <b>basal bodies</b>.',
  '<b>Centrosome &amp; Centrioles</b>: Two cylindrical centrioles perpendicular to each other, surrounded by amorphous pericentriolar material. <b>Cartwheel organisation (9 + 0)</b>; form basal bodies of cilia/flagella and spindle apparatus in animal cell division.',
  '<b>Microbodies</b>: Many membrane-bound minute vesicles containing various enzymes, present in both plant and animal cells (e.g., peroxisomes).',
])}

<h3 data-sec="Nucleus & Chromosomes">7. Nucleus &amp; Chromosomes</h3>
${C('First described by <b>Robert Brown (1831)</b>. Material of nucleus stained by basic dyes was named <b>chromatin</b> by <b>Flemming</b>. Mature mammalian RBCs and sieve tube cells of vascular plants lack a nucleus.')}

${PTS('Key Nuclear Components', [
  '<b>Nuclear envelope</b>: Two parallel membranes with perinuclear space (10–50 nm); interrupted by <b>nuclear pores</b> (allow bidirectional movement of RNA and proteins).',
  '<b>Nucleolus</b>: Non-membrane-bound spherical structure in nucleoplasm; <b>site for active ribosomal RNA (rRNA) synthesis</b> (2024 PYQ). Larger &amp; more numerous in cells active in protein synthesis.',
  '<b>Chromatin</b>: Contains DNA + basic proteins (<b>histones</b>) + non-histone proteins + RNA. In eukaryotes, <b>negatively charged DNA</b> wraps around <b>positively charged histone octamer</b> to form a nucleosome.',
  '<b>Centromere &amp; Kinetochore</b>: Primary constriction holds two chromatids together; disc-shaped protein structures on its sides are <b>kinetochores</b> (spindle fibre attachment).',
  '<b>Satellite (SAT-chromosome)</b>: Some chromosomes have non-staining <b>secondary constrictions</b> at a constant location, giving the appearance of a small fragment called a <b>satellite</b>.',
])}

<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four types of chromosomes based on centromere position">
  <!-- Metacentric -->
  <g transform="translate(85,0)">
    <rect x="-8" y="20" width="16" height="44" rx="8" fill="#0d9488"/>
    <rect x="-8" y="72" width="16" height="44" rx="8" fill="#0d9488"/>
    <circle cx="0" cy="68" r="6" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
    <text x="0" y="132" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">Metacentric</text>
    <text x="0" y="144" text-anchor="middle" fill="#334155" font-size="8.5">Middle · p = q (V-shape)</text>
  </g>
  <!-- Sub-metacentric -->
  <g transform="translate(255,0)">
    <rect x="-8" y="28" width="16" height="28" rx="8" fill="#2563eb"/>
    <rect x="-8" y="64" width="16" height="52" rx="8" fill="#2563eb"/>
    <circle cx="0" cy="60" r="6" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
    <text x="0" y="132" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">Sub-metacentric</text>
    <text x="0" y="144" text-anchor="middle" fill="#334155" font-size="8.5">Slightly off-centre (L-shape)</text>
  </g>
  <!-- Acrocentric -->
  <g transform="translate(425,0)">
    <rect x="-8" y="24" width="16" height="16" rx="7" fill="#7c3aed"/>
    <rect x="-8" y="48" width="16" height="68" rx="8" fill="#7c3aed"/>
    <circle cx="0" cy="44" r="6" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
    <text x="0" y="132" text-anchor="middle" fill="#6d28d9" font-size="10.5" font-weight="700">Acrocentric</text>
    <text x="0" y="144" text-anchor="middle" fill="#334155" font-size="8.5">Close to end (J-shape)</text>
  </g>
  <!-- Telocentric -->
  <g transform="translate(595,0)">
    <rect x="-8" y="30" width="16" height="86" rx="8" fill="#db2777"/>
    <circle cx="0" cy="24" r="6" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
    <text x="0" y="132" text-anchor="middle" fill="#be185d" font-size="10.5" font-weight="700">Telocentric</text>
    <text x="0" y="144" text-anchor="middle" fill="#334155" font-size="8.5">Terminal (I-shape)</text>
  </g>
</svg>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. NEET 2025 — Prokaryotic Cell Envelope',
  'A specialised membranous structure in a prokaryotic cell which helps in cell wall formation, DNA replication and respiration is:',
  '<b>Mesosome.</b> Formed by infoldings of the plasma membrane (vesicles, tubules, lamellae). Also helps in secretion and increasing surface area of the plasma membrane.'
)}

${ex(
  '2. NEET 2025 — Ribosome Subunits',
  'Which statements are correct? (A) Eukaryotic ribosomes are 80S and prokaryotic are 70S. (B) Each ribosome has two sub-units. (C) Sub-units of 80S are 60S &amp; 40S; 70S are 50S &amp; 30S.',
  '<b>All three (A, B, C) are correct.</b> Note: Svedberg units do NOT add linearly (60 + 40 ≠ 80; 50 + 30 ≠ 70) because S measures sedimentation rate, not mass.'
)}

${ex(
  '3. NEET 2024 — Double-Membrane Organelles',
  'Statement I: Mitochondria and chloroplasts are both double-membrane-bound organelles. Statement II: Inner membrane of mitochondria is relatively less permeable compared to chloroplast.',
  '<b>Both Statement I and Statement II are correct.</b> Both are semi-autonomous with circular dsDNA and 70S ribosomes; mitochondrial inner membrane is more selective/less permeable.'
)}

${ex(
  '4. NEET 2024 — Match the Following',
  'Match: A. Nucleolus · B. Centriole · C. Leucoplasts · D. Golgi apparatus',
  '<b>A →</b> Site for active rRNA synthesis · <b>B →</b> Cartwheel-like organisation (9+0) · <b>C →</b> Storage of nutrients (starch/oil/protein) · <b>D →</b> Site of formation of glycoproteins &amp; glycolipids.'
)}

${ex(
  '5. NEET 2023 — Nucleoid vs Nucleosome Charge',
  'Statement I: In prokaryotes, positively charged DNA is held with negatively charged proteins in nucleoid. Statement II: In eukaryotes, negatively charged DNA wraps around positively charged histone octamer.',
  '<b>Statement I is INCORRECT; Statement II is CORRECT.</b> DNA is always <b>negatively charged</b> (due to phosphate groups) in both prokaryotes and eukaryotes.'
)}

${ex(
  '6. NEET 2023 — Endomembrane Exclusions',
  'Which of the following are NOT part of the endomembrane system? A. Mitochondria · B. ER · C. Chloroplasts · D. Golgi complex · E. Peroxisomes.',
  '<b>A, C, and E (Mitochondria, Chloroplasts, Peroxisomes).</b> Only ER, Golgi apparatus, lysosomes, and vacuoles form the coordinated endomembrane system.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Cell Theory</b>: Schleiden (1838) + Schwann (1839) + Virchow (1855, <i>Omnis cellula-e cellula</i>).',
  '<b>Mesosome</b> = cell wall formation, DNA replication, respiration, secretion, ↑ surface area.',
  '<b>Endomembrane system</b> = ER + Golgi + Lysosome + Vacuole ONLY (exclude mitochondria, chloroplasts, peroxisomes).',
  '<b>Golgi</b> = glycoproteins &amp; glycolipids; <b>SER</b> = lipids &amp; steroidal hormones; <b>Nucleolus</b> = active rRNA synthesis.',
  '<b>Ribosomes</b>: 80S (60S + 40S) vs 70S (50S + 30S); non-membranous; ~80 proteins in eukaryotes.',
  '<b>9+2</b> = cilia/flagella axoneme (doublets) vs <b>9+0</b> = centriole cartwheel (triplets).',
  '<b>DNA is negatively charged</b>; histones are positively charged (basic: lysine &amp; arginine).',
  '<b>4 Chromosome types</b>: Metacentric (V), Sub-metacentric (L), Acrocentric (J), Telocentric (I).',
])}
{{CTA}}`
