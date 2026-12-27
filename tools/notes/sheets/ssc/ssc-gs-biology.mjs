import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield NCERT Biology cheatsheet for SSC CGL covering human physiology, immunity, diseases, cell & genetics, plant biology, animal kingdom, vitamins, and biotech.',
  refs: ['NCERT Class 9–12 Biology', 'SSC CGL PYQs 2017–2026 (470 Qs)'],
  scope: 'human-body-and-diseases, animal-kingdom, plant-biology, nutrition-and-vitamins, cell-and-genetics, biotechnology',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '470 total (2017–2026) — Human Body & Diseases alone accounts for 421 Qs (~90%).'],
  ['Focus', 'Tissues, enzymes, blood & heart, immunity (IgG/IgA/IgE, UIP), respiration, vitamins, plant & animal classification.'],
  ['Traps', 'Statement-based MCQs swap one fact (e.g., cartilage vs bone hardness, enzymes raising vs lowering activation energy).'],
])}

${MAP('Biology Syllabus & PYQ Weightage Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" id="bio-map-svg">
  <defs>
    <marker id="bio-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="8" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">SSC Biology (470 PYQs)</text>
  <line x1="340" y1="40" x2="340" y2="56" stroke="#475569" stroke-width="1.4"/>
  <line x1="65" y1="56" x2="615" y2="56" stroke="#475569" stroke-width="1.4"/>
  <line x1="65" y1="56" x2="65" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>
  <line x1="175" y1="56" x2="175" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>
  <line x1="285" y1="56" x2="285" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>
  <line x1="395" y1="56" x2="395" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>
  <line x1="505" y1="56" x2="505" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>
  <line x1="615" y1="56" x2="615" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>

  <rect x="14" y="72" width="102" height="68" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="65" y="92" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Human Body</text>
  <text x="65" y="106" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">&amp; Diseases</text>
  <text x="65" y="128" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700" font-family="system-ui,sans-serif">421 PYQs (90%)</text>

  <rect x="124" y="72" width="102" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="175" y="97" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Animal</text>
  <text x="175" y="111" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Kingdom</text>
  <text x="175" y="129" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">22 PYQs</text>

  <rect x="234" y="72" width="102" height="68" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="285" y="97" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Plant</text>
  <text x="285" y="111" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Biology</text>
  <text x="285" y="129" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">15 PYQs</text>

  <rect x="344" y="72" width="102" height="68" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.3"/>
  <text x="395" y="97" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Nutrition &amp;</text>
  <text x="395" y="111" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Vitamins</text>
  <text x="395" y="129" text-anchor="middle" fill="#7e22ce" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">6 PYQs</text>

  <rect x="454" y="72" width="102" height="68" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="505" y="97" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Cell &amp;</text>
  <text x="505" y="111" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Genetics</text>
  <text x="505" y="129" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">5 PYQs</text>

  <rect x="564" y="72" width="102" height="68" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="615" y="104" text-anchor="middle" fill="#0c4a6e" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Biotech</text>
  <text x="615" y="129" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">1 PYQ</text>
</svg>`, 'Always prioritise human systems, tissues, immunity, and diseases first, then animal/plant classification.')}

<h3 data-sec="Cell Biology & Genetics">1. Cell Biology &amp; Genetics</h3>
${C('The cell is the structural and functional unit of life (discovered by Robert Hooke in 1665; living cell by Leeuwenhoek). All eukaryotic cells are structurally supported by an internal network of protein filaments called the <strong>cytoskeleton</strong> (microtubules, microfilaments, intermediate filaments).')}

<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" id="bio-cell-svg" style="margin:8px 0">
  <rect x="12" y="10" width="318" height="165" rx="14" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
  <text x="171" y="30" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Animal Cell (Eukaryotic)</text>
  <ellipse cx="130" cy="100" rx="34" ry="26" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
  <circle cx="130" cy="100" r="10" fill="#1d4ed8"/>
  <text x="130" y="140" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-family="system-ui,sans-serif">Nucleus + Nucleolus</text>
  <ellipse cx="242" cy="70" rx="32" ry="13" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="242" y="73" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="600" font-family="system-ui,sans-serif">Mitochondria</text>
  <rect x="210" y="102" width="66" height="20" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="243" y="115" text-anchor="middle" fill="#92400e" font-size="9" font-weight="600" font-family="system-ui,sans-serif">Golgi Body</text>
  <circle cx="222" cy="146" r="13" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
  <text x="268" y="149" text-anchor="middle" fill="#581c87" font-size="9" font-family="system-ui,sans-serif">Lysosome</text>
  <line x1="35" y1="55" x2="88" y2="75" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="58" y="50" text-anchor="middle" fill="#334155" font-size="8.5" font-family="system-ui,sans-serif">Cytoskeleton</text>

  <rect x="350" y="10" width="318" height="165" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="3"/>
  <rect x="358" y="18" width="302" height="149" rx="4" fill="none" stroke="#86efac" stroke-width="1.5"/>
  <text x="509" y="34" text-anchor="middle" fill="#14532d" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Plant Cell (Cell Wall: Cellulose)</text>
  <rect x="380" y="56" width="125" height="90" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="442" y="96" text-anchor="middle" fill="#0c4a6e" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Large Central</text>
  <text x="442" y="110" text-anchor="middle" fill="#0c4a6e" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Vacuole (Turgor)</text>
  <ellipse cx="578" cy="70" rx="38" ry="16" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
  <text x="578" y="73" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">Chloroplast</text>
  <ellipse cx="585" cy="116" rx="28" ry="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
  <text x="585" y="119" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="600" font-family="system-ui,sans-serif">Nucleus</text>
  <text x="582" y="154" text-anchor="middle" fill="#166534" font-size="8.5" font-family="system-ui,sans-serif">No Centrioles (higher plants)</text>
</svg>

${T(
  ['Organelle', 'Nickname / Key Feature', 'Membrane'],
  [
    ['Nucleus', 'Control centre; holds DNA/chromosomes; nucleolus makes rRNA', 'Double membrane'],
    ['Mitochondria', 'Powerhouse of cell; ATP via cellular respiration; has own DNA', 'Double membrane'],
    ['Chloroplast', 'Kitchen of plant cell; photosynthesis; has own DNA & ribosomes', 'Double membrane'],
    ['Endoplasmic Reticulum', 'Rough ER (ribosomes → protein); Smooth ER (lipids, detox)', 'Single membrane'],
    ['Golgi Apparatus', 'Post office; packages & secretes proteins; forms lysosomes', 'Single membrane'],
    ['Lysosome', 'Suicidal bag; hydrolytic enzymes for intracellular digestion', 'Single membrane'],
    ['Ribosome', 'Protein factory (70S in prokaryotes, 80S in eukaryotes)', 'Non-membranous'],
    ['Cytoskeleton', 'Internal protein network giving structural support & shape', 'Non-membranous'],
  ]
)}

${bento(
  span(6, VS('Mitosis', ['Occurs in somatic cells', '2 identical diploid ($2n$) cells', 'Growth & tissue repair', 'No crossing over'], 'Meiosis', ['Occurs in germ cells (gametes)', '4 varied haploid ($n$) cells', 'Sexual reproduction', 'Crossing over in Prophase I'])),
  span(6, VS('DNA', ['Double-stranded, deoxyribose sugar', 'Bases: A–T, G–C', 'Genetic blueprint in nucleus', 'Double helix (Watson & Crick)'], 'RNA', ['Single-stranded, ribose sugar', 'Bases: A–U (Uracil), G–C', 'Protein synthesis (mRNA, tRNA, rRNA)', 'Found in nucleus & cytoplasm']))
)}
${trap('Prokaryotes (bacteria) lack a true nucleus and membrane-bound organelles. Only <strong>mitochondria</strong> and <strong>chloroplasts</strong> have their own circular DNA (semi-autonomous organelles).')}

<h3 data-sec="Tissues, Enzymes & Human Systems">2. Tissues, Enzymes &amp; Human Systems</h3>
${C('This is the #1 SSC Biology cluster (<strong>421 PYQs</strong>). Master connective tissues, enzyme kinetics, digestive flow, respiration, and heart circulation.')}

${T(
  ['Connective Tissue', 'Connects / Function', 'Matrix / Key Fact'],
  [
    ['Tendon', '<strong>Muscle → Bone</strong>', 'Dense regular; collagen fibres; low elasticity'],
    ['Ligament', '<strong>Bone → Bone</strong>', 'Slightly elastic; prevents joint dislocation'],
    ['Cartilage', 'Nose tip, ear pinna, joint cushions', 'Flexible; <strong>chondrocytes</strong> (NO calcium salts)'],
    ['Bone', 'Structural framework, protection', 'Hardest; <strong>calcium &amp; phosphorus</strong> salts; osteocytes'],
    ['Blood', 'Fluid connective tissue (O₂, nutrients)', 'Plasma (55%) + RBC, WBC, Platelets (45%)'],
    ['Areolar / Adipose', 'Binds skin to muscle / fat storage &amp; insulation', 'Loose connective tissue'],
  ]
)}

${key('<strong>Enzymes</strong> are biological catalysts (mostly proteins) that <strong>LOWER activation energy</strong> to speed up reactions without being consumed. They are substrate-specific (lock-and-key active site) and sensitive to <strong>pH and temperature</strong> (denature at high heat).')}

<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" id="bio-digest-svg" style="margin:8px 0">
  <defs>
    <marker id="bio-dig-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="18" width="115" height="84" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="65" y="38" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Mouth (pH 6.8)</text>
  <text x="65" y="56" text-anchor="middle" fill="#1e40af" font-size="9.5" font-family="system-ui,sans-serif">Salivary Amylase</text>
  <text x="65" y="72" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Starch to Maltose</text>
  <line x1="123" y1="60" x2="141" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-dig-arr)"/>

  <rect x="143" y="18" width="122" height="84" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="204" y="38" text-anchor="middle" fill="#7f1d1d" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Stomach (pH 1.5–2)</text>
  <text x="204" y="56" text-anchor="middle" fill="#991b1b" font-size="9.5" font-family="system-ui,sans-serif">HCl + Pepsin</text>
  <text x="204" y="72" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Protein to Peptides</text>
  <text x="204" y="88" text-anchor="middle" fill="#64748b" font-size="8.5" font-family="system-ui,sans-serif">Mucus protects wall</text>
  <line x1="265" y1="60" x2="283" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-dig-arr)"/>

  <rect x="285" y="18" width="142" height="84" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="356" y="38" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Small Intestine (pH 8)</text>
  <text x="356" y="55" text-anchor="middle" fill="#166534" font-size="9.5" font-family="system-ui,sans-serif">Bile (Liver): emulsifies fat</text>
  <text x="356" y="70" text-anchor="middle" fill="#166534" font-size="9" font-family="system-ui,sans-serif">Trypsin, Lipase, Amylase</text>
  <text x="356" y="87" text-anchor="middle" fill="#334155" font-size="8.5" font-family="system-ui,sans-serif">Villi absorb nutrients</text>
  <line x1="427" y1="60" x2="445" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-dig-arr)"/>

  <rect x="447" y="18" width="112" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="503" y="38" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Large Intestine</text>
  <text x="503" y="58" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Water &amp; mineral</text>
  <text x="503" y="73" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">reabsorption</text>
  <line x1="559" y1="60" x2="577" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-dig-arr)"/>

  <rect x="579" y="18" width="93" height="84" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
  <text x="625" y="45" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Rectum &amp;</text>
  <text x="625" y="61" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Anus</text>
  <text x="625" y="81" text-anchor="middle" fill="#64748b" font-size="9" font-family="system-ui,sans-serif">Egestion</text>
</svg>

${bento(
  span(6, F('Aerobic vs Anaerobic Respiration', '\\text{Glucose} \\xrightarrow{\\text{O}_2} \\text{CO}_2 + \\text{H}_2\\text{O} + 38\\text{ ATP}', 'Muscle soreness/cramping after intense exercise comes from <strong>anaerobic respiration</strong> converting pyruvate to <strong>lactic acid</strong>.')),
  span(6, F('Blood Groups & Universal Roles', '\\text{O}^- = \\text{Universal Donor} \\quad|\\quad \\text{AB}^+ = \\text{Universal Recipient}', 'RBC: haemoglobin (O₂), 120-day life, no nucleus. Platelets: clotting via fibrin + Vitamin K.'))
)}

<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" id="bio-heart-svg" style="margin:8px 0">
  <defs>
    <marker id="bio-ht-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="bio-ht-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="20" y="45" width="110" height="62" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="75" y="72" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Body Tissues</text>
  <text x="75" y="88" text-anchor="middle" fill="#475569" font-size="9" font-family="system-ui,sans-serif">Uses O₂, releases CO₂</text>

  <rect x="200" y="20" width="130" height="52" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="265" y="42" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Right Atrium (RA)</text>
  <text x="265" y="57" text-anchor="middle" fill="#1d4ed8" font-size="8.5" font-family="system-ui,sans-serif">Deoxygenated (CO₂)</text>
  <rect x="200" y="82" width="130" height="52" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="265" y="104" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Right Ventricle (RV)</text>
  <text x="265" y="119" text-anchor="middle" fill="#1d4ed8" font-size="8.5" font-family="system-ui,sans-serif">Tricuspid Valve</text>

  <rect x="350" y="20" width="130" height="52" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="415" y="42" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Left Atrium (LA)</text>
  <text x="415" y="57" text-anchor="middle" fill="#b91c1c" font-size="8.5" font-family="system-ui,sans-serif">Oxygenated (O₂)</text>
  <rect x="350" y="82" width="130" height="52" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="415" y="104" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Left Ventricle (LV)</text>
  <text x="415" y="119" text-anchor="middle" fill="#b91c1c" font-size="8.5" font-family="system-ui,sans-serif">Bicuspid / Mitral Valve</text>

  <rect x="550" y="45" width="110" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="605" y="72" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Lungs</text>
  <text x="605" y="88" text-anchor="middle" fill="#166534" font-size="9" font-family="system-ui,sans-serif">O₂ in, CO₂ out</text>

  <line x1="130" y1="60" x2="198" y2="46" stroke="#2563eb" stroke-width="1.6" marker-end="url(#bio-ht-blue)"/>
  <text x="163" y="42" text-anchor="middle" fill="#1e40af" font-size="8.5" font-family="system-ui,sans-serif">Vena Cava</text>
  <line x1="265" y1="72" x2="265" y2="80" stroke="#2563eb" stroke-width="1.6" marker-end="url(#bio-ht-blue)"/>
  <path d="M 265 134 L 265 148 L 605 148 L 605 109" fill="none" stroke="#2563eb" stroke-width="1.6" marker-end="url(#bio-ht-blue)"/>
  <text x="435" y="145" text-anchor="middle" fill="#1e40af" font-size="8.5" font-family="system-ui,sans-serif">Pulmonary Artery (ONLY artery with deoxygenated blood)</text>
  <line x1="550" y1="60" x2="482" y2="46" stroke="#dc2626" stroke-width="1.6" marker-end="url(#bio-ht-red)"/>
  <text x="518" y="42" text-anchor="middle" fill="#b91c1c" font-size="8.5" font-family="system-ui,sans-serif">Pulm. Vein</text>
  <line x1="415" y1="72" x2="415" y2="80" stroke="#dc2626" stroke-width="1.6" marker-end="url(#bio-ht-red)"/>
  <path d="M 415 134 L 415 12 L 75 12 L 75 43" fill="none" stroke="#dc2626" stroke-width="1.6" marker-end="url(#bio-ht-red)"/>
  <text x="245" y="10" text-anchor="middle" fill="#b91c1c" font-size="8.5" font-family="system-ui,sans-serif">Aorta (thickest wall: LV pumps to whole body)</text>
</svg>

<h3 data-sec="Immunity, Antibodies & Diseases">3. Immunity, Antibodies &amp; Diseases</h3>
${C('Recent SSC CGL (2025–2026) heavily tests antibody classes, immunisation programmes, and human diseases. <strong>Universal Immunisation Programme (UIP)</strong> provides free vaccination against <strong>12 vaccine-preventable diseases</strong> (9 nationally + 3 sub-nationally: Rotavirus/JE/PCV expansions).')}

<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" id="bio-ab-svg" style="margin:8px 0">
  <text x="340" y="18" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="system-ui,sans-serif">Human Immunoglobulin (Antibody) Classes — Serum Proportion &amp; Role</text>
  <text x="55" y="42" text-anchor="end" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">IgG</text>
  <rect x="65" y="31" width="380" height="15" rx="3" fill="#2563eb"/>
  <text x="453" y="42" fill="#0f172a" font-size="9.5" font-family="system-ui,sans-serif">~75–80% — Largest; crosses placenta</text>

  <text x="55" y="63" text-anchor="end" fill="#14532d" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">IgA</text>
  <rect x="65" y="52" width="110" height="15" rx="3" fill="#16a34a"/>
  <text x="183" y="63" fill="#0f172a" font-size="9.5" font-family="system-ui,sans-serif">~10–15% — Secretions (saliva, tears, colostrum)</text>

  <text x="55" y="84" text-anchor="end" fill="#92400e" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">IgM</text>
  <rect x="65" y="73" width="60" height="15" rx="3" fill="#d97706"/>
  <text x="133" y="84" fill="#0f172a" font-size="9.5" font-family="system-ui,sans-serif">~5–10% — Largest molecule (pentamer); first responder</text>

  <text x="55" y="105" text-anchor="end" fill="#581c87" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">IgD</text>
  <rect x="65" y="94" width="16" height="15" rx="3" fill="#9333ea"/>
  <text x="89" y="105" fill="#0f172a" font-size="9.5" font-family="system-ui,sans-serif">&lt;1% — B-cell surface receptor</text>

  <text x="55" y="126" text-anchor="end" fill="#7f1d1d" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">IgE</text>
  <rect x="65" y="115" width="8" height="15" rx="3" fill="#dc2626"/>
  <text x="81" y="126" fill="#0f172a" font-size="9.5" font-family="system-ui,sans-serif">&lt;0.1% — Allergic responses &amp; parasitic infections</text>
</svg>

${T(
  ['Pathogen Type', 'Key Diseases', 'Vector / Key Exam Fact'],
  [
    ['Bacteria', 'TB (BCG), Typhoid (Widal), Cholera, Tetanus, Diphtheria, Leprosy', 'Treated with antibiotics; Mycobacterium, Salmonella, Vibrio'],
    ['Virus', 'Polio, Rabies, Dengue, Chikungunya, HIV/AIDS (ELISA), Measles', 'No cell wall; antibiotics useless; Dengue/Chikungunya via <em>Aedes</em>'],
    ['Protozoa', 'Malaria (<em>Plasmodium</em>), Kala-azar (<em>Leishmania</em>), Sleeping sickness', 'Malaria via female <em>Anopheles</em>; Kala-azar via sandfly'],
    ['Fungi', 'Ringworm, Athlete’s foot, Candidiasis', 'Affects skin, hair, nails'],
    ['Sports Doping', '<strong>Stimulants</strong> (increase alertness, cut fatigue), Anabolic steroids', 'WADA prohibited list: caffeine/amphetamine-like stimulants'],
  ]
)}

<h3 data-sec="Plant Biology">4. Plant Biology (15 PYQs)</h3>
${C('Photosynthesis converts light energy into chemical energy in chloroplasts. Inside thylakoids, <strong>Light-Harvesting Complexes (LHC)</strong> — made of chlorophyll &amp; accessory pigments bound to proteins — absorb photons and funnel energy to the reaction centre.')}

${bento(
  span(6, VS('Xylem', ['Unidirectional (roots → leaves)', 'Transports water &amp; minerals', 'Mostly dead cells', 'Cohesion-tension pull via transpiration'], 'Phloem', ['Bidirectional', 'Transports food (sucrose)', 'Mostly living (sieve tubes, companion)', 'Translocation uses ATP'])),
  span(6, F('Transpiration Drivers', '\\text{Rate} \\uparrow \\text{ in } \\text{Dry} + \\text{Windy} + \\text{Hot} + \\text{Bright}', 'Helps ascent of sap &amp; cooling. Does <strong>NOT always cause wilting</strong> (only when water loss &gt; uptake).'))
)}

${T(
  ['Plant Hormone', 'Primary Action', 'Exam Keyword'],
  [
    ['Auxin', 'Cell elongation, phototropism, apical dominance', 'Bending toward light'],
    ['Gibberellin', 'Stem elongation, seed germination', 'Breaks dormancy'],
    ['Cytokinin', 'Cell division, delays ageing', 'Found in coconut water'],
    ['Abscisic Acid (ABA)', 'Growth inhibitor, closes stomata in drought', 'Stress hormone'],
    ['Ethylene', 'Fruit ripening (only gaseous hormone)', 'Climacteric ripening'],
  ]
)}

<h3 data-sec="Animal Kingdom & Classification">5. Animal Kingdom (22 PYQs)</h3>
${C('Whittaker’s 5-kingdom classification: Monera, Protista, Fungi, Plantae, Animalia. SSC frequently asks phylum-level examples, coelom/symmetry, and heart chambers in vertebrates.')}

${T(
  ['Phylum / Class', 'Signature Feature', 'Classic Examples'],
  [
    ['Porifera', 'Pores (ostia), cellular level, non-motile', 'Sponges (<em>Sycon, Spongilla</em>)'],
    ['Cnidaria (Coelenterata)', 'Radial symmetry, stinging cells (cnidoblasts)', 'Hydra, Jellyfish, Coral'],
    ['Platyhelminthes', 'Flatworms, acoelomate, bilateral', 'Tapeworm, Liver fluke'],
    ['Annelida', 'Segmented body, closed circulation, nephridia', 'Earthworm, Leech'],
    ['Arthropoda', 'Largest phylum; jointed legs, chitin exoskeleton', 'Insects, Prawn, Spider'],
    ['Mollusca', 'Soft body, calcareous shell, open circulation', 'Octopus, Snail, Squid'],
    ['Echinodermata', 'Water vascular system, spiny skin, marine only', 'Starfish, Sea urchin'],
    ['Vertebrates (Heart)', 'Pisces (2) → Amphibia/Reptilia (3*) → Aves/Mammalia (4)', '*Crocodile has 4 chambers'],
  ]
)}

<h3 data-sec="Nutrition, Vitamins & Biotechnology">6. Nutrition, Vitamins &amp; Biotechnology</h3>
<svg viewBox="0 0 680 95" width="100%" xmlns="http://www.w3.org/2000/svg" id="bio-vit-svg" style="margin:6px 0">
  <rect x="10" y="8" width="320" height="78" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="170" y="28" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700" font-family="system-ui,sans-serif">Fat-Soluble Vitamins (A, D, E, K)</text>
  <text x="170" y="47" text-anchor="middle" fill="#78350f" font-size="9.5" font-family="system-ui,sans-serif">Stored in liver &amp; adipose tissue (excess can be toxic)</text>
  <text x="170" y="66" text-anchor="middle" fill="#b45309" font-size="10" font-weight="600" font-family="system-ui,sans-serif">A: Night blindness  |  D: Rickets  |  E: Sterility  |  K: Clotting</text>

  <rect x="350" y="8" width="320" height="78" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="510" y="28" text-anchor="middle" fill="#0c4a6e" font-size="11.5" font-weight="700" font-family="system-ui,sans-serif">Water-Soluble Vitamins (B-Complex, C)</text>
  <text x="510" y="47" text-anchor="middle" fill="#075985" font-size="9.5" font-family="system-ui,sans-serif">Not stored; excreted in urine (need daily intake)</text>
  <text x="510" y="66" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="600" font-family="system-ui,sans-serif">B1: Beri-beri | B3: Pellagra | B12: Anaemia | C: Scurvy</text>
</svg>

${T(
  ['Biotech Tool', 'Full Form / Principle', 'Application'],
  [
    ['PCR', 'Polymerase Chain Reaction (uses <em>Taq</em> polymerase)', 'Amplifies tiny DNA samples'],
    ['ELISA', 'Enzyme-Linked Immunosorbent Assay', 'HIV/AIDS antigen-antibody detection'],
    ['Restriction Enzymes', 'Molecular scissors (cut DNA at palindromic sites)', 'Recombinant DNA / genetic engineering'],
    ['CRISPR-Cas9', 'Targeted gene-editing tool', 'Correcting genetic defects, GM crops'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Muscle Soreness After Exercise (SSC CGL 2026)',
  'Which biological process explains why human muscles feel sore or "cramped" after sudden intense exercise?',
  '<strong>Anaerobic respiration</strong> (glycolysis without sufficient O₂) breaks down glucose into <strong>lactic acid</strong> in muscle cells, causing fatigue and soreness.')}
${ex('2. Connective Tissues Statement Trap (SSC CGL 2025)',
  'Evaluate: (1) Tendons connect muscle to bone. (2) Ligaments connect bone to bone and are slightly elastic. (3) Cartilage contains calcium salts and is harder than bone.',
  'Statements <strong>1 and 2 are correct</strong>. Statement 3 is FALSE: <strong>bone</strong> contains calcium salts and is harder; cartilage is flexible (chondrocytes).')}
${ex('3. Enzymes Statement Trap (SSC CGL 2025)',
  'Evaluate: (1) Enzymes increase activation energy. (2) Enzymes are substrate-specific via active site. (3) Enzyme activity depends on pH and temperature.',
  'Statements <strong>2 and 3 are correct</strong>. Statement 1 is FALSE: enzymes <strong>LOWER</strong> activation energy.')}
${ex('4. Human Antibodies (SSC CGL 2025)',
  'Evaluate: (1) IgG is the largest proportion in blood. (2) IgE drives allergic responses. (3) IgA is mainly in secretions like saliva.',
  '<strong>All three statements (1, 2, and 3) are correct.</strong> Remember: IgG (most abundant), IgE (allergy), IgA (secretions), IgM (first responder pentamer).')}
${ex('5. Transpiration Statement Trap (SSC CGL 2025)',
  'Evaluate: (1) Highest in dry and windy conditions. (2) Aids ascent of sap via cohesion-tension. (3) Always results in wilting.',
  'Statements <strong>1 and 2 are correct</strong>. Statement 3 is FALSE: transpiration causes wilting only when water loss exceeds absorption.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  '<strong>Cytoskeleton</strong> = structural protein network in all eukaryotic cells.',
  '<strong>Tendon</strong> (Muscle–Bone) vs <strong>Ligament</strong> (Bone–Bone); <strong>Cartilage</strong> has NO calcium salts.',
  '<strong>Enzymes</strong> LOWER activation energy; sensitive to pH &amp; temperature.',
  '<strong>UIP</strong> covers <strong>12 diseases</strong>; <strong>IgG</strong> (most abundant), <strong>IgA</strong> (secretions), <strong>IgE</strong> (allergy), <strong>IgM</strong> (pentamer).',
  '<strong>Light-Harvesting Complex (LHC)</strong> captures light energy in photosynthesis.',
  '<strong>Fat-soluble vitamins</strong>: A, D, E, K. <strong>Water-soluble</strong>: B-complex, C.',
])}
{{CTA}}`
