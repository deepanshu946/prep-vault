import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield NEET UG revision of Animal Tissues, Earthworm (Pheretima), Cockroach (Periplaneta americana), and Frog (Rana tigrina) — every NCERT line, organ position, and PYQ trap.',
  refs: ['NCERT Class 11 Biology Ch. 7 — Structural Organisation in Animals', 'NEET UG 2017–2025 PYQs (20 tagged)'],
  scope: 'Animal tissues (epithelial, cell junctions, connective, muscle, neural), earthworm morphology & anatomy, cockroach morphology/digestive/circulatory/respiratory/excretory/reproductive systems, frog morphology/respiration/portal systems/reproduction.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '20 (2017–2025)'],
  ['Top Subtopic', 'Cockroach (11/20)'],
  ['2025 Surge', 'Frog (4/20) & Tissues (4/20)'],
  ['Format', 'Match-the-column & Statement I/II'],
])}

${MAP('Big-Picture Concept Map — Structural Organisation in Animals', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="sa-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="34" rx="8" fill="#1e3a5f"/>
  <text x="340" y="31" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Structural Organisation</text>

  <line x1="270" y1="44" x2="88" y2="74" stroke="#64748b" stroke-width="1.5" marker-end="url(#sa-map-arr)"/>
  <line x1="315" y1="44" x2="255" y2="74" stroke="#64748b" stroke-width="1.5" marker-end="url(#sa-map-arr)"/>
  <line x1="365" y1="44" x2="425" y2="74" stroke="#64748b" stroke-width="1.5" marker-end="url(#sa-map-arr)"/>
  <line x1="410" y1="44" x2="592" y2="74" stroke="#64748b" stroke-width="1.5" marker-end="url(#sa-map-arr)"/>

  <rect x="10" y="76" width="155" height="62" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="87" y="96" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Animal Tissues (4 PYQs)</text>
  <text x="87" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Epithelial · Connective</text>
  <text x="87" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Muscle · Neural</text>

  <rect x="178" y="76" width="155" height="62" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="255" y="96" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">Earthworm (1 PYQ)</text>
  <text x="255" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Prostomium · Clitellum</text>
  <text x="255" y="126" text-anchor="middle" fill="#334155" font-size="9.5">3 Nephridia · Closed blood</text>

  <rect x="346" y="76" width="158" height="62" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="425" y="96" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">Cockroach (11 PYQs)</text>
  <text x="425" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Tegmina · Anal cerci/styles</text>
  <text x="425" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Gizzard · Malpighian tubules</text>

  <rect x="516" y="76" width="154" height="62" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="593" y="96" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">Frog (4 PYQs)</text>
  <text x="593" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Cutaneous / Pulmonary</text>
  <text x="593" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Renal portal · Copulatory pad</text>
</svg>`, 'High-yield weightage map across NEET UG 2017–2025. Cockroach accounts for 55% of all tagged PYQs; Frog and Animal Tissues surged in 2023–2025.')}

<h3 data-sec="1. Epithelial Tissue &amp; Cell Junctions">1. Epithelial Tissue &amp; Cell Junctions</h3>
${C('Epithelial tissue provides a covering or lining for body parts. Cells are compactly packed with <b>little intercellular matrix</b> and sit on a non-cellular basement membrane. Free surface faces either body fluid or the outside environment.')}

${T(['Type', 'Cell Shape &amp; Key Feature', 'Primary Locations (NCERT exact)', 'Function'], [
  ['<b>Simple Squamous</b>', 'Single thin layer of flattened cells with irregular boundaries', 'Walls of blood vessels, air sacs of lungs (alveoli)', 'Diffusion boundary'],
  ['<b>Simple Cuboidal</b>', 'Single layer of cube-like cells; microvilli in PCT', 'Ducts of glands, tubular parts of nephrons', 'Secretion and absorption'],
  ['<b>Simple Columnar</b>', 'Single layer of tall, slender cells; nuclei at the base; may bear microvilli', 'Lining of stomach and intestine', 'Secretion and absorption'],
  ['<b>Ciliated Epithelium</b>', 'Columnar or cuboidal cells bearing cilia on free surface', 'Hollow organs: bronchioles and fallopian tubes', 'Move particles/mucus in one direction'],
  ['<b>Glandular (Unicellular)</b>', 'Isolated glandular cells', 'Goblet cells of alimentary canal', 'Secrete mucus'],
  ['<b>Glandular (Multicellular)</b>', 'Cluster of glandular cells', 'Salivary glands (exocrine); pancreas/thyroid (endocrine)', 'Ducted vs ductless secretion'],
  ['<b>Compound Epithelium</b>', 'Multi-layered; limited role in secretion &amp; absorption', 'Dry surface of skin, moist surface of buccal cavity, pharynx, inner lining of salivary/pancreatic ducts', 'Protection against chemical &amp; mechanical stress'],
])}

${MAP('Types of Epithelial Tissue (Cross-Sectional Schematic)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Basement membrane shared label -->
  <text x="12" y="14" fill="#64748b" font-size="9" font-weight="600">Free / Apical Surface (top)  ·  Basement Membrane (shaded bottom strip)</text>

  <!-- 1. Squamous -->
  <g transform="translate(15,32)">
    <rect x="0" y="72" width="110" height="8" fill="#cbd5e1" rx="2"/>
    <path d="M2,72 Q15,54 28,72 Q42,52 56,72 Q70,54 84,72 Q96,54 108,72 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
    <ellipse cx="16" cy="66" rx="5" ry="2.2" fill="#1e40af"/>
    <ellipse cx="43" cy="65" rx="5" ry="2.2" fill="#1e40af"/>
    <ellipse cx="71" cy="66" rx="5" ry="2.2" fill="#1e40af"/>
    <ellipse cx="96" cy="66" rx="5" ry="2.2" fill="#1e40af"/>
    <text x="55" y="96" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Squamous</text>
    <text x="55" y="110" text-anchor="middle" fill="#475569" font-size="8.5">Alveoli, capillaries</text>
  </g>

  <!-- 2. Cuboidal -->
  <g transform="translate(145,32)">
    <rect x="0" y="72" width="110" height="8" fill="#cbd5e1" rx="2"/>
    <rect x="4" y="42" width="32" height="30" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
    <rect x="39" y="42" width="32" height="30" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
    <rect x="74" y="42" width="32" height="30" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
    <circle cx="20" cy="57" r="4.5" fill="#b45309"/>
    <circle cx="55" cy="57" r="4.5" fill="#b45309"/>
    <circle cx="90" cy="57" r="4.5" fill="#b45309"/>
    <text x="55" y="96" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Cuboidal</text>
    <text x="55" y="110" text-anchor="middle" fill="#475569" font-size="8.5">Nephron tubules, ducts</text>
  </g>

  <!-- 3. Columnar -->
  <g transform="translate(275,32)">
    <rect x="0" y="72" width="110" height="8" fill="#cbd5e1" rx="2"/>
    <rect x="4" y="22" width="24" height="50" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
    <rect x="30" y="22" width="24" height="50" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
    <rect x="56" y="22" width="24" height="50" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
    <rect x="82" y="22" width="24" height="50" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
    <ellipse cx="16" cy="60" rx="3.2" ry="6" fill="#15803d"/>
    <ellipse cx="42" cy="60" rx="3.2" ry="6" fill="#15803d"/>
    <ellipse cx="68" cy="60" rx="3.2" ry="6" fill="#15803d"/>
    <ellipse cx="94" cy="60" rx="3.2" ry="6" fill="#15803d"/>
    <text x="55" y="96" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Columnar</text>
    <text x="55" y="110" text-anchor="middle" fill="#475569" font-size="8.5">Stomach, intestine</text>
  </g>

  <!-- 4. Ciliated -->
  <g transform="translate(405,32)">
    <rect x="0" y="72" width="110" height="8" fill="#cbd5e1" rx="2"/>
    <rect x="6" y="26" width="30" height="46" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3"/>
    <rect x="40" y="26" width="30" height="46" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3"/>
    <rect x="74" y="26" width="30" height="46" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3"/>
    <path d="M12,26 Q10,16 14,10 M21,26 Q19,16 23,10 M30,26 Q28,16 32,10 M46,26 Q44,16 48,10 M55,26 Q53,16 57,10 M64,26 Q62,16 66,10 M80,26 Q78,16 82,10 M89,26 Q87,16 91,10 M98,26 Q96,16 100,10" stroke="#7c3aed" stroke-width="1.3" fill="none"/>
    <ellipse cx="21" cy="58" rx="3.2" ry="5.5" fill="#5b21b6"/>
    <ellipse cx="55" cy="58" rx="3.2" ry="5.5" fill="#5b21b6"/>
    <ellipse cx="89" cy="58" rx="3.2" ry="5.5" fill="#5b21b6"/>
    <text x="55" y="96" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Ciliated</text>
    <text x="55" y="110" text-anchor="middle" fill="#475569" font-size="8.5">Bronchioles, fallopian</text>
  </g>

  <!-- 5. Compound -->
  <g transform="translate(535,32)">
    <rect x="0" y="72" width="125" height="8" fill="#cbd5e1" rx="2"/>
    <rect x="4" y="54" width="117" height="18" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
    <rect x="4" y="38" width="117" height="16" fill="#fecaca" stroke="#dc2626" stroke-width="1.2"/>
    <rect x="4" y="24" width="117" height="14" fill="#fca5a5" stroke="#dc2626" stroke-width="1.2"/>
    <line x1="43" y1="54" x2="43" y2="72" stroke="#dc2626" stroke-width="1"/>
    <line x1="82" y1="54" x2="82" y2="72" stroke="#dc2626" stroke-width="1"/>
    <line x1="34" y1="38" x2="34" y2="54" stroke="#dc2626" stroke-width="1"/>
    <line x1="68" y1="38" x2="68" y2="54" stroke="#dc2626" stroke-width="1"/>
    <line x1="98" y1="38" x2="98" y2="54" stroke="#dc2626" stroke-width="1"/>
    <text x="62" y="96" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Compound</text>
    <text x="62" y="110" text-anchor="middle" fill="#475569" font-size="8.5">Skin, buccal cavity</text>
  </g>
</svg>`, 'All five high-yield epithelial arrangements tested in NEET UG.')}

${MAP('Three Types of Cell Junctions in Epithelial &amp; Other Tissues', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Cell A -->
  <rect x="90" y="18" width="170" height="84" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="175" y="64" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">Cell A</text>
  <!-- Cell B -->
  <rect x="420" y="18" width="170" height="84" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="505" y="64" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">Cell B</text>

  <!-- Tight junction -->
  <line x1="260" y1="32" x2="420" y2="32" stroke="#dc2626" stroke-width="4" stroke-dasharray="10,4"/>
  <rect x="285" y="16" width="110" height="18" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="340" y="29" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="700">Tight Junction</text>
  <text x="340" y="45" text-anchor="middle" fill="#475569" font-size="8.5">Stops leakage across tissue</text>

  <!-- Adhering junction -->
  <rect x="260" y="54" width="160" height="10" fill="#f59e0b" rx="3"/>
  <text x="340" y="62.5" text-anchor="middle" fill="#fff" font-size="8" font-weight="700">Adhering Junction</text>
  <text x="340" y="76" text-anchor="middle" fill="#475569" font-size="8.5">Cements neighbouring cells</text>

  <!-- Gap junction -->
  <rect x="260" y="84" width="160" height="12" fill="#d1fae5" stroke="#059669" stroke-width="1.2" rx="4"/>
  <line x1="268" y1="90" x2="412" y2="90" stroke="#059669" stroke-width="1.6" stroke-dasharray="5,4"/>
  <text x="340" y="110" text-anchor="middle" fill="#065f46" font-size="8.5" font-weight="700">Gap Junction: rapid transfer of ions &amp; small molecules</text>
</svg>`, 'NEET 2021 directly tested Tight (stops leakage) + Gap (ion/molecule communication).')}

${trap('<b>Exocrine</b> glands release products (mucus, saliva, earwax, oil, milk, digestive enzymes) via <b>ducts</b>. <b>Endocrine</b> glands are ductless and secrete <b>hormones</b> directly into the fluid bathing the gland. <b>Pancreas</b> is heterocrine (both).')}

<h3 data-sec="2. Connective Tissue">2. Connective Tissue</h3>
${C('Most abundant and widely distributed tissue in complex animals. Named for its linking and supporting role. In all connective tissues <b>except blood</b>, cells secrete fibres of structural proteins called <b>collagen or elastin</b>.')}

${T(['Category', 'Subtype', 'Key Cells / Matrix / Fibres', 'Locations &amp; Function'], [
  ['<b>Loose CT</b>', '<b>Areolar</b>', 'Fibroblasts, macrophages, mast cells; semi-fluid ground substance', 'Beneath skin; support framework for epithelium'],
  ['<b>Loose CT</b>', '<b>Adipose</b>', 'Adipocytes storing fat globules', 'Mainly beneath skin; energy storage, insulation'],
  ['<b>Dense CT</b>', '<b>Dense Regular</b>', 'Collagen fibres in parallel rows between bundles', '<b>Tendons</b> (muscle to bone) &amp; <b>Ligaments</b> (bone to bone)'],
  ['<b>Dense CT</b>', '<b>Dense Irregular</b>', 'Fibroblasts &amp; collagen fibres oriented differently', 'Present in the <b>skin</b>'],
  ['<b>Specialised CT</b>', '<b>Cartilage</b>', 'Chondrocytes in lacunae; solid, pliable matrix (resists compression)', 'Tip of nose, outer ear joints, between vertebrae, limbs/hands in adults'],
  ['<b>Specialised CT</b>', '<b>Bone</b>', 'Osteocytes in lacunae; hard, non-pliable, Ca salts + collagen', 'Structural frame; bone marrow is site of blood cell production'],
  ['<b>Specialised CT</b>', '<b>Blood</b>', 'Fluid CT: plasma + RBCs + WBCs + platelets (NO fibres)', 'Main circulating fluid for transport'],
])}

${trap('<b>NEET 2023 Q168 Trap:</b> Ligaments are <b>dense regular</b> connective tissue (NOT dense irregular), and Cartilage is <b>specialised</b> connective tissue (NOT dense regular). Both statements in the PYQ were <b>incorrect</b>!')}

<h3 data-sec="3. Muscle &amp; Neural Tissue">3. Muscle &amp; Neural Tissue</h3>
${MAP('Comparison of Skeletal, Smooth, and Cardiac Muscle Fibres', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Skeletal -->
  <g transform="translate(15,15)">
    <rect x="0" y="10" width="200" height="32" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
    <line x1="20" y1="10" x2="20" y2="42" stroke="#ef4444" stroke-width="2" opacity="0.5"/>
    <line x1="40" y1="10" x2="40" y2="42" stroke="#ef4444" stroke-width="2" opacity="0.5"/>
    <line x1="60" y1="10" x2="60" y2="42" stroke="#ef4444" stroke-width="2" opacity="0.5"/>
    <line x1="80" y1="10" x2="80" y2="42" stroke="#ef4444" stroke-width="2" opacity="0.5"/>
    <line x1="100" y1="10" x2="100" y2="42" stroke="#ef4444" stroke-width="2" opacity="0.5"/>
    <line x1="120" y1="10" x2="120" y2="42" stroke="#ef4444" stroke-width="2" opacity="0.5"/>
    <line x1="140" y1="10" x2="140" y2="42" stroke="#ef4444" stroke-width="2" opacity="0.5"/>
    <line x1="160" y1="10" x2="160" y2="42" stroke="#ef4444" stroke-width="2" opacity="0.5"/>
    <line x1="180" y1="10" x2="180" y2="42" stroke="#ef4444" stroke-width="2" opacity="0.5"/>
    <ellipse cx="30" cy="16" rx="6" ry="2.5" fill="#7f1d1d"/>
    <ellipse cx="110" cy="36" rx="6" ry="2.5" fill="#7f1d1d"/>
    <ellipse cx="170" cy="16" rx="6" ry="2.5" fill="#7f1d1d"/>
    <text x="100" y="64" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Skeletal (Striated)</text>
    <text x="100" y="79" text-anchor="middle" fill="#475569" font-size="8.5">Cylindrical · Unbranched · Voluntary</text>
    <text x="100" y="92" text-anchor="middle" fill="#475569" font-size="8.5">Multinucleated (peripheral)</text>
  </g>

  <!-- Smooth -->
  <g transform="translate(240,15)">
    <path d="M5,26 Q100,-2 195,26 Q100,54 5,26 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <ellipse cx="100" cy="26" rx="10" ry="4" fill="#92400e"/>
    <text x="100" y="64" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Smooth (Non-striated)</text>
    <text x="100" y="79" text-anchor="middle" fill="#475569" font-size="8.5">Fusiform (tapered ends) · Involuntary</text>
    <text x="100" y="92" text-anchor="middle" fill="#475569" font-size="8.5">Uninucleated (central) · Visceral organs</text>
  </g>

  <!-- Cardiac -->
  <g transform="translate(465,15)">
    <path d="M5,14 L85,14 L115,4 L195,4 L195,22 L120,22 L95,30 L120,38 L195,38 L195,52 L115,52 L85,40 L5,40 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
    <line x1="55" y1="14" x2="55" y2="40" stroke="#1d4ed8" stroke-width="2.5"/>
    <line x1="150" y1="4" x2="150" y2="22" stroke="#1d4ed8" stroke-width="2.5"/>
    <ellipse cx="32" cy="27" rx="7" ry="3.5" fill="#1e3a8a"/>
    <ellipse cx="168" cy="45" rx="7" ry="3.5" fill="#1e3a8a"/>
    <text x="100" y="64" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Cardiac Muscle</text>
    <text x="100" y="79" text-anchor="middle" fill="#475569" font-size="8.5">Branched · Striated · Involuntary</text>
    <text x="100" y="92" text-anchor="middle" fill="#475569" font-size="8.5">Intercalated discs (communication)</text>
  </g>
</svg>`, 'Only cardiac muscle has intercalated discs (allowing the entire heart to contract as a functional unit).')}

${NCERT('<b>Neural tissue:</b> Neurons are excitable cells; <b>neuroglia</b> (non-excitable supportive cells) make up <b>more than one-half (50%)</b> the volume of neural tissue in our body.')}

<h3 data-sec="4. Earthworm (Pheretima posthuma)">4. Earthworm (Pheretima posthuma)</h3>
${C('Reddish-brown terrestrial invertebrate inhabiting upper moist soil. Body has <b>100–120 similar segments (metameres)</b>.')}

${bento(
  span(6, DEF('Prostomium vs Peristomium', '<b>Peristomium</b> is the <b>first true body segment</b> (contains mouth). <b>Prostomium</b> is a fleshy lobe serving as a covering for the mouth, a wedge to force open soil cracks, and a sensory structure — it is <b>NOT</b> the first body segment.')),
  span(6, DEF('Clitellum &amp; Setae', '<b>Clitellum:</b> dark band of glandular tissue covering segments <b>14, 15, and 16</b> (secretes cocoon). <b>Setae:</b> S-shaped chitinous locomotor structures in every segment <b>EXCEPT</b> 1st, last, and clitellum.')),
)}

${T(['System', 'Key NCERT Facts &amp; Exact Segments'], [
  ['<b>External Apertures</b>', 'Female genital pore: single, mid-ventral, <b>14th segment</b>. Male genital pores: pair, ventro-lateral, <b>18th segment</b>. Spermathecal pores: 4 pairs on ventro-lateral sides of intersegmental grooves <b>5/6, 6/7, 7/8, 8/9</b>.'],
  ['<b>Digestive</b>', 'Mouth (1–3) → Pharynx (3–4) → Oesophagus (5–7) → <b>Gizzard (8–9)</b> (grinding) → Stomach (9–14; calciferous glands neutralise humic acid) → Intestine (15 to last). <b>Typhlosole</b> (26–35 onwards): internal median fold increasing absorption area.'],
  ['<b>Circulatory</b>', '<b>Closed type</b>. Blood glands in <b>4th, 5th, 6th</b> segments produce blood cells &amp; haemoglobin (dissolved in plasma, NOT RBCs). 4 pairs of lateral hearts.'],
  ['<b>Excretory (Nephridia)</b>', 'Three types: <b>Septal</b> (15th onwards, open into intestine), <b>Integumentary</b> (3rd to last, open on body surface), <b>Pharyngeal</b> (3 paired tufts in 4th, 5th, 6th). Ammonotelic (ureotelic when dry).'],
  ['<b>Reproductive</b>', '<b>Hermaphrodite (bisexual)</b>; cross-fertilisation via mutual exchange of sperm packets (spermatophores). Testes: 2 pairs (<b>10th &amp; 11th</b>). Ovaries: 1 pair (12/13 septum). Direct development (no larva).'],
])}

<h3 data-sec="5. Cockroach (Periplaneta americana) — Highest Yield">5. Cockroach (Periplaneta americana) — Highest Yield</h3>
${C('Brown or black-bodied omnivorous, nocturnal arthropod (Class Insecta, Phylum Arthropoda). Body size: 34–53 mm long. Divided into <b>Head, Thorax (pro-, meso-, meta-), and Abdomen (10 segments)</b>. Entire body is covered by a hard chitinous exoskeleton (<b>tergites</b> dorsally, <b>sternites</b> ventrally, joined by thin <b>arthrodial membrane</b>).')}

${VS('Male Cockroach', 'Female Cockroach', [
  ['<b>7th sternum:</b> normal', '<b>7th sternum:</b> boat-shaped, forms brood/genital pouch with 8th &amp; 9th'],
  ['<b>Genital pouch:</b> dorsal (9th &amp; 10th terga), ventral (9th sternum)', '<b>Genital pouch:</b> contains female gonopore, spermathecal pores, collaterial glands'],
  ['<b>Anal styles:</b> PRESENT (1 pair, unjointed, on 9th sternum)', '<b>Anal styles:</b> ABSENT'],
  ['<b>Anal cerci:</b> PRESENT (1 pair, jointed filamentous, on <b>10th segment</b>)', '<b>Anal cerci:</b> PRESENT (same — <b>BOTH sexes!</b>)'],
])}

${NCERT('<b>Wings &amp; Mouthparts:</b> First pair of wings (<b>tegmina</b> / forewings) arise from <b>mesothorax</b> (opaque, dark, leathery, cover hindwings at rest). Second pair (hindwings) arise from <b>metathorax</b> (transparent, membranous, used in flight). Mouthparts are <b>biting and chewing</b> type: labrum (upper lip), pair of mandibles (grinding/incising), pair of maxillae, labium (lower lip), and <b>hypopharynx</b> (tongue).')}

${MAP('Cockroach Digestive System — High-Yield Schematic', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="sa-ck-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Foregut -->
  <rect x="12" y="45" width="70" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="47" y="63" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="700">Pharynx/Oes</text>
  <line x1="82" y1="59" x2="96" y2="59" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-ck-arr)"/>

  <ellipse cx="136" cy="59" rx="38" ry="22" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="136" y="57" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">Crop</text>
  <text x="136" y="70" text-anchor="middle" fill="#334155" font-size="8">Stores food</text>
  <line x1="174" y1="59" x2="188" y2="59" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-ck-arr)"/>

  <rect x="190" y="41" width="76" height="36" rx="8" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="228" y="57" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Gizzard</text>
  <text x="228" y="70" text-anchor="middle" fill="#334155" font-size="8">6 chitinous teeth</text>
  <line x1="266" y1="59" x2="282" y2="59" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-ck-arr)"/>

  <!-- Gastric caeca -->
  <path d="M282,42 L276,20 M286,42 L288,18 M290,42 L300,20" stroke="#059669" stroke-width="2" fill="none"/>
  <path d="M282,76 L276,98 M286,76 L288,100 M290,76 L300,98" stroke="#059669" stroke-width="2" fill="none"/>
  <text x="288" y="13" text-anchor="middle" fill="#065f46" font-size="8.5" font-weight="700">6–8 Gastric Caeca</text>
  <text x="288" y="114" text-anchor="middle" fill="#065f46" font-size="8">Foregut–Midgut jn.</text>

  <!-- Midgut -->
  <rect x="284" y="43" width="128" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="348" y="63" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">Midgut (Mesenteron)</text>
  <line x1="412" y1="59" x2="430" y2="59" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-ck-arr)"/>

  <!-- Malpighian tubules -->
  <path d="M424,42 L416,18 M428,42 L428,16 M432,42 L440,18 M424,76 L416,98 M428,76 L428,100 M432,76 L440,98" stroke="#d97706" stroke-width="1.8" fill="none"/>
  <text x="430" y="12" text-anchor="middle" fill="#b45309" font-size="8.5" font-weight="700">100–150 Malpighian Tubules</text>
  <text x="430" y="114" text-anchor="middle" fill="#b45309" font-size="8">Midgut–Hindgut jn.</text>

  <!-- Hindgut -->
  <rect x="432" y="43" width="232" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="548" y="63" text-anchor="middle" fill="#78350f" font-size="10" font-weight="700">Hindgut: Ileum → Colon → Rectum → Anus</text>

  <!-- Region labels -->
  <text x="140" y="132" text-anchor="middle" fill="#1e40af" font-size="9" font-weight="700">FOREGUT (cuticle-lined)</text>
  <text x="348" y="132" text-anchor="middle" fill="#15803d" font-size="9" font-weight="700">MIDGUT (digestive)</text>
  <text x="548" y="132" text-anchor="middle" fill="#b45309" font-size="9" font-weight="700">HINDGUT (broader)</text>
</svg>`, 'NEET 2024 Q200 directly matched Crop, Gizzard, Gastric caeca (6–8), and Malpighian tubules (100–150).')}

${T(['System', 'Key NCERT Facts (Cockroach)'], [
  ['<b>Circulatory</b>', '<b>Open type</b>. Haemolymph = colourless plasma + haemocytes (NO respiratory pigment). Heart: elongated muscular tube in mid-dorsal line with <b>13 funnel-shaped chambers</b> and ostia.'],
  ['<b>Respiratory</b>', 'Network of tracheae opening via <b>10 pairs of spiracles</b> (2 thoracic + 8 abdominal) regulated by sphincters. Gas exchange at tracheoles by diffusion.'],
  ['<b>Excretory (Uricotelic!)</b>', '<b>Malpighian tubules</b> (100–150 yellow filaments at midgut–hindgut junction) convert nitrogenous waste to <b>uric acid</b>. Also aided by <b>fat body, nephrocytes, and urecose glands</b>!'],
  ['<b>Nervous &amp; Sensory</b>', '3 thoracic + 6 abdominal ganglia (ventral, double, solid). Head holds a bit of nervous system (supra-oesophageal ganglion) → headless cockroach can live up to 1 week! Compound eyes: ~2000 hexagonal <b>ommatidia</b> → <b>mosaic vision</b> (high sensitivity, low resolution).'],
  ['<b>Reproductive</b>', '<b>Male:</b> pair of testes (4th–6th abdominal segments), mushroom-shaped gland (6th–7th segments, accessory), phallic/conglobate gland. <b>Female:</b> 2 large ovaries (2nd–6th segments), each with <b>8 ovarioles</b>; <b>ootheca</b> contains <b>14–16 fertilised eggs</b> (9–10 oothecae per female).'],
])}

${MAP('Cockroach Reproductive Organs — Quick Location Map', `<svg viewBox="0 0 680 110" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="15" y="10" width="315" height="90" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="172" y="30" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">MALE (Periplaneta)</text>
  <text x="30" y="50" fill="#1e293b" font-size="9.5">• Testes: 1 pair in 4th–6th abdominal segs</text>
  <text x="30" y="67" fill="#1e293b" font-size="9.5">• Mushroom gland: 6th–7th segs (accessory)</text>
  <text x="30" y="84" fill="#1e293b" font-size="9.5">• External genitalia: phallomeres (gonapophysis)</text>

  <rect x="350" y="10" width="315" height="90" rx="8" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.4"/>
  <text x="507" y="30" text-anchor="middle" fill="#be185d" font-size="11" font-weight="700">FEMALE (Periplaneta)</text>
  <text x="365" y="50" fill="#1e293b" font-size="9.5">• Ovaries: 2 large, 2nd–6th segs (8 ovarioles each)</text>
  <text x="365" y="67" fill="#1e293b" font-size="9.5">• Spermatheca: 1 pair in 6th segment</text>
  <text x="365" y="84" fill="#1e293b" font-size="9.5">• Ootheca: dark reddish-brown, 14–16 eggs</text>
</svg>`, 'Do NOT confuse phallic gland &amp; collaterial glands with excretory organs! Excretion = Malpighian tubules, fat body, nephrocytes, urecose glands.')}

<h3 data-sec="6. Frog (Rana tigrina) — 2025 Surge">6. Frog (Rana tigrina) — 2025 Surge</h3>
${C('Most common Indian species (Class Amphibia). <b>Poikilothermic (cold-blooded)</b>; exhibits <b>camouflage (mimicry)</b>, <b>aestivation</b> (summer sleep), and <b>hibernation</b> (winter sleep). Skin is smooth, slippery (mucus), moist, and lacks scales. Never drinks water — absorbs it through skin.')}

${bento(
  span(6, key('<b>Male Frog Sexual Dimorphism:</b> Males possess sound-producing <b>vocal sacs</b> and a <b>copulatory (nuptial) pad</b> on the <b>first digit of the forelimbs</b> (absent in females).')),
  span(6, key('<b>Portal Systems (NEET 2025 Q169!):</b> <b>Hepatic portal system</b> links intestine → liver. <b>Renal portal system</b> links <b>lower parts of the body → kidney</b>.')),
)}

${T(['System', 'Key NCERT Facts (Frog)'], [
  ['<b>Respiratory (2025 Q175!)</b>', '<b>In water:</b> skin only (<b>cutaneous</b> respiration). <b>On land:</b> skin, <b>buccal cavity</b>, and <b>lungs</b> (pulmonary respiration). During aestivation &amp; hibernation: skin only.'],
  ['<b>Circulatory</b>', 'Closed type; <b>3-chambered heart</b> (2 atria + 1 ventricle) covered by pericardium; triangular <b>sinus venosus</b> joins right atrium. RBCs are <b>nucleated</b> and contain haemoglobin.'],
  ['<b>Digestive</b>', 'Short alimentary canal (carnivorous). Bilobed tongue. Liver secretes bile (stored in gall bladder). Pancreas secretes pancreatic juice. Food exits through <b>cloaca</b>.'],
  ['<b>Excretory &amp; Repro</b>', '<b>Ureotelic</b> (excretes urea). Male: pair of yellowish ovoid testes attached to upper kidney via <b>mesorchium</b>; <b>10–12 vasa efferentia</b> enter kidneys → open into <b>Bidder’s canal</b> → urinogenital duct → cloaca. Female: ovaries have no functional connection with kidneys. <b>External fertilisation</b> in water; <b>tadpole</b> larva.'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Match: Cockroach Digestive System (NEET 2024 Q200)',
  'Match: (A) Structure used for storing food, (B) Ring of 6–8 blind tubules at foregut–midgut junction, (C) Ring of 100–150 yellow thin filaments at midgut–hindgut junction, (D) Structure used for grinding food.',
  '<b>Answer:</b> A → <b>Crop</b>, B → <b>Gastric (hepatic) caeca</b>, C → <b>Malpighian tubules</b>, D → <b>Gizzard (proventriculus)</b>.')}

${ex('2. Cockroach Excretory Organs (NEET 2023 Q195)',
  'In cockroach, excretion is brought about by: A. Phallic gland, B. Urecose gland, C. Nephrocytes, D. Fat body, E. Collaterial glands. Choose the correct option.',
  '<b>Answer: B, C, and D only.</b> Phallic gland (male) and collaterial glands (female) are reproductive accessory glands, NOT excretory.')}

${ex('3. Animal Tissues Match (NEET 2024 Q192)',
  'Match: (A) Unicellular glandular epithelium, (B) Compound epithelium, (C) Multicellular glandular epithelium, (D) Endocrine glandular epithelium.',
  '<b>Answer:</b> A → <b>Goblet cells of alimentary canal</b>, B → <b>Moist surface of buccal cavity</b>, C → <b>Salivary glands</b>, D → <b>Pancreas</b>.')}

${ex('4. Cell Junctions (NEET 2021 Q187)',
  'Identify the cell junctions that (1) stop leakage of substances across a tissue and (2) facilitate rapid transfer of ions and molecules between neighbouring cells.',
  '<b>Answer:</b> (1) <b>Tight junctions</b>, (2) <b>Gap junctions</b>. (Adhering junctions perform cementing.)')}

${ex('5. Earthworm Prostomium (NEET 2021 Q200)',
  'Which statements about the prostomium of earthworm are correct? (a) Covers mouth, (b) Opens cracks in soil, (c) Sensory structure, (d) First body segment.',
  '<b>Answer: (a), (b), and (c) only.</b> Statement (d) is false because the first body segment is the <b>peristomium</b>.')}

${ex('6. Frog Portal System &amp; Copulatory Pad (NEET 2025 Q169 &amp; Q107)',
  '(1) Renal portal system in frog links which structures? (2) Where is the copulatory pad located in male frogs?',
  '<b>Answer:</b> (1) Between <b>kidney and lower parts of the body</b>. (2) On the <b>first digit of the forelimbs</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam — verify every number &amp; trap', [
  '<b>Epithelium:</b> Alveoli/blood vessels = Squamous; Bronchioles/fallopian tubes = Ciliated; Nephron tubules = Cuboidal; Goblet = Unicellular glandular; Buccal cavity = Compound.',
  '<b>Connective tissue:</b> Tendons (M–B) &amp; Ligaments (B–B) = Dense <b>regular</b>; Skin = Dense <b>irregular</b>; Cartilage/Bone/Blood = <b>Specialised</b>.',
  '<b>Muscle:</b> Only Cardiac has <b>intercalated discs</b> &amp; branching. Smooth = fusiform, uninucleated, involuntary.',
  '<b>Earthworm:</b> Prostomium ≠ 1st segment (peristomium). Clitellum = <b>14–16</b>. Nephridia = Septal, Integumentary, Pharyngeal.',
  '<b>Cockroach:</b> Tegmina = <b>mesothorax</b>. Anal cerci = <b>10th segment, BOTH sexes</b>. Anal styles = <b>9th sternum, MALES only</b>. Gastric caeca = <b>6–8</b>. Malpighian tubules = <b>100–150</b>. Excretion = Malpighian + fat body + nephrocytes + urecose glands.',
  '<b>Frog:</b> Male copulatory pad = <b>1st digit of forelimb</b>. Water respiration = skin only; Land = skin + buccal + lungs. Renal portal = lower body → kidney. RBCs = <b>nucleated</b>. Heart = <b>3-chambered</b>.',
])}
{{CTA}}`
