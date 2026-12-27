import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Excretory Products & Their Elimination — nitrogenous wastes, excretory organs across phyla, nephron anatomy, urine formation, counter-current mechanism, RAAS/ADH/ANF regulation, micturition, and renal disorders.',
  refs: ['NCERT Class 11 Biology, Ch. 19 (Excretory Products & Their Elimination)', 'NEET UG PYQs (2017–2025)'],
  scope: 'Ammonotelism, ureotelism, uricotelism; excretory organs across phyla; human excretory system; cortical vs juxtamedullary nephrons; GFR, reabsorption, secretion; counter-current mechanism; ADH, RAAS, ANF; micturition; uremia, dialysis, renal calculi, glomerulonephritis, glycosuria, ketonuria, gout.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '16 (2017–2025)'],
  ['Weightage', '2–3 Qs / yr'],
  ['Focus', 'Nephron & Urine (75%)'],
  ['Traps', 'PCT epithelium, Henle permeability, ADH/ANF'],
])}

${MAP('Big-Picture Concept Map: Excretion & Osmoregulation', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <defs>
    <marker id="exc-arr1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="108" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="62" y="70" text-anchor="middle" font-weight="700" fill="#1e3a8a">Nitrogenous Wastes</text>
  <text x="62" y="84" text-anchor="middle" fill="#1e40af" font-size="8.5">NH₃ · Urea · Uric acid</text>
  <text x="62" y="96" text-anchor="middle" fill="#3b82f6" font-size="8">Toxicity vs Water loss</text>

  <line x1="116" y1="77" x2="140" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#exc-arr1)"/>

  <rect x="142" y="48" width="108" height="58" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="196" y="70" text-anchor="middle" font-weight="700" fill="#312e81">Kidney &amp; Nephron</text>
  <text x="196" y="84" text-anchor="middle" fill="#3730a3" font-size="8.5">1M nephrons / kidney</text>
  <text x="196" y="96" text-anchor="middle" fill="#4f46e5" font-size="8">Cortical vs Juxtamed.</text>

  <line x1="250" y1="77" x2="274" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#exc-arr1)"/>

  <rect x="276" y="14" width="132" height="126" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="342" y="34" text-anchor="middle" font-weight="700" fill="#14532d">Urine Formation</text>
  <rect x="288" y="42" width="108" height="24" rx="4" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="342" y="57" text-anchor="middle" fill="#166534" font-size="8.5">1. Ultrafiltration (GFR)</text>
  <rect x="288" y="72" width="108" height="24" rx="4" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="342" y="87" text-anchor="middle" fill="#166534" font-size="8.5">2. Reabsorption (99%)</text>
  <rect x="288" y="102" width="108" height="24" rx="4" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="342" y="117" text-anchor="middle" fill="#166534" font-size="8.5">3. Tubular Secretion</text>

  <line x1="408" y1="54" x2="432" y2="54" stroke="#475569" stroke-width="1.5" marker-end="url(#exc-arr1)"/>
  <line x1="408" y1="104" x2="432" y2="104" stroke="#475569" stroke-width="1.5" marker-end="url(#exc-arr1)"/>

  <rect x="434" y="20" width="114" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="491" y="40" text-anchor="middle" font-weight="700" fill="#78350f">Counter-Current</text>
  <text x="491" y="54" text-anchor="middle" fill="#92400e" font-size="8.5">300 → 1200 mOsmol/L</text>
  <text x="491" y="65" text-anchor="middle" fill="#b45309" font-size="8">Henle + Vasa recta</text>

  <rect x="434" y="82" width="114" height="52" rx="8" fill="#fae8ff" stroke="#a21caf" stroke-width="1.5"/>
  <text x="491" y="102" text-anchor="middle" font-weight="700" fill="#701a75">Regulation</text>
  <text x="491" y="116" text-anchor="middle" fill="#86198f" font-size="8.5">ADH · RAAS · ANF</text>
  <text x="491" y="127" text-anchor="middle" fill="#a21caf" font-size="8">GFR &amp; BP balance</text>

  <line x1="548" y1="46" x2="570" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#exc-arr1)"/>
  <line x1="548" y1="108" x2="570" y2="88" stroke="#475569" stroke-width="1.5" marker-end="url(#exc-arr1)"/>

  <rect x="572" y="48" width="100" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="622" y="70" text-anchor="middle" font-weight="700" fill="#7f1d1d">Micturition &amp;</text>
  <text x="622" y="82" text-anchor="middle" font-weight="700" fill="#7f1d1d">Disorders</text>
  <text x="622" y="96" text-anchor="middle" fill="#b91c1c" font-size="8">Uremia · Dialysis · Stones</text>
</svg>`, 'End-to-end flow of excretory physiology tested in NEET UG (2017–2025).')}

<h3 data-sec="Modes of Excretion">1. Nitrogenous Wastes &amp; Modes of Excretion</h3>
${C('Animals accumulate ammonia, urea, uric acid, carbon dioxide, water, and ions (Na⁺, K⁺, Cl⁻, PO₄³⁻, SO₄²⁻) either by metabolic activities or excess ingestion. Ammonia, urea, and uric acid are the three major nitrogenous wastes; their mode of elimination depends directly on <b>water availability</b>.')}

${MATRIX(
  ['Feature', 'Ammonotelism (NH₃)', 'Ureotelism (Urea)', 'Uricotelism (Uric Acid)'],
  [
    ['Toxicity', 'Most toxic', 'Moderately toxic', 'Least toxic'],
    ['Water needed for excretion', 'Maximum (large volume)', 'Moderate', 'Minimum (pellet / paste)'],
    ['Mechanism', 'Diffusion across body surface or gill surface as NH₄⁺', 'NH₃ converted to urea in liver (Ornithine cycle) &amp; excreted by kidneys', 'Excreted as semi-solid pellet or paste to conserve water'],
    ['NCERT Examples', 'Many bony fishes, aquatic amphibians, aquatic insects', 'Mammals, many terrestrial amphibians, marine fishes', 'Reptiles, birds, land snails, insects'],
  ]
)}

${NCERT('Kidneys do <b>not</b> play any significant role in the removal of ammonia in ammonotelic animals. Small amounts of urea may be retained in the kidney matrix of some animals to maintain a desired osmolarity.')}

<h3 data-sec="Excretory Organs">2. Excretory Organs Across the Animal Kingdom</h3>
${C('A high-frequency NEET match-the-following topic (e.g., NEET 2023 Q165). Memorize both the structure and the exact NCERT representative taxa.')}

${T(
  ['Excretory Structure', 'Phylum / Group', 'Key NCERT Examples', 'Primary Role'],
  [
    ['Contractile vacuole', 'Protozoa', '<i>Amoeba</i>, <i>Paramoecium</i>', 'Osmoregulation &amp; waste removal'],
    ['Protonephridia (Flame cells)', 'Platyhelminthes, Rotifers, some Annelids, Cephalochordata', '<i>Taenia</i>, <i>Planaria</i>, <i>Amphioxus</i>', 'Ionic &amp; fluid volume regulation (osmoregulation)'],
    ['Nephridia', 'Annelida', '<i>Pheretima</i> (earthworm)', 'Removal of nitrogenous wastes &amp; fluid/ionic balance'],
    ['Malpighian tubules', 'Arthropoda (insects)', '<i>Periplaneta</i> (cockroach)', 'Waste removal &amp; osmoregulation'],
    ['Urecose glands', 'Arthropoda (some insects)', '<i>Periplaneta</i> (male cockroach)', 'Excretion of uric acid'],
    ['Antennal / Green glands', 'Crustacea (Arthropoda)', 'Prawn', 'Excretory function'],
    ['Kidneys', 'Vertebrata', 'Fishes, amphibians, reptiles, birds, mammals', 'Osmoregulation &amp; excretion'],
  ]
)}

${key('<b>NEET 2023 Q165 Shortcut:</b> <i>Taenia</i> → Flame cells (III); <i>Paramoecium</i> → Contractile vacuole (II); <i>Periplaneta</i> → Urecose gland (IV); <i>Pheretima</i> → Nephridia (I).')}

<h3 data-sec="Human Excretory System">3. Human Excretory System &amp; Kidney Anatomy</h3>
${C('Consists of a pair of <b>kidneys</b>, a pair of <b>ureters</b>, a <b>urinary bladder</b>, and a <b>urethra</b>. Each kidney is reddish-brown, bean-shaped, situated between the levels of the <b>last thoracic (T₁₂) and third lumbar (L₃) vertebra</b> close to the dorsal inner wall of the abdominal cavity (retroperitoneal). Dimensions: <b>10–12 cm</b> long, <b>5–7 cm</b> wide, <b>2–3 cm</b> thick, average weight <b>120–170 g</b>.')}

<div class="fig"><svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9.5">
  <defs>
    <marker id="exc-arr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Kidney outline -->
  <path d="M140,22 C85,22 65,65 65,95 C65,128 85,165 140,165 C175,165 190,145 192,122 C175,118 168,108 168,95 C168,82 175,72 192,68 C190,45 175,22 140,22 Z" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
  <!-- Inner medulla zone -->
  <path d="M140,42 C102,42 88,72 88,95 C88,118 102,145 140,145 C158,145 168,132 170,115 L155,95 L170,75 C168,58 158,42 140,42 Z" fill="#fecaca" stroke="#dc2626" stroke-width="1"/>
  <!-- Medullary pyramids -->
  <polygon points="108,65 138,85 112,92" fill="#dc2626" opacity="0.75"/>
  <polygon points="102,96 138,95 108,118" fill="#dc2626" opacity="0.75"/>
  <polygon points="118,125 142,106 140,136" fill="#dc2626" opacity="0.75"/>
  <polygon points="122,52 145,76 142,46" fill="#dc2626" opacity="0.75"/>
  <!-- Renal pelvis & ureter -->
  <path d="M140,86 C158,86 172,90 185,95 C205,102 225,125 225,168" fill="none" stroke="#d97706" stroke-width="7" stroke-linecap="round"/>
  <path d="M140,86 C158,86 172,90 185,95 C205,102 225,125 225,168" fill="none" stroke="#fef3c7" stroke-width="3.5" stroke-linecap="round"/>
  <!-- Hilum notch label -->
  <line x1="185" y1="88" x2="245" y2="55" stroke="#475569" stroke-width="1"/>
  <text x="249" y="57" font-weight="600" fill="#1e293b">Hilum (vessels, ureter, nerves enter)</text>

  <line x1="158" y1="38" x2="245" y2="28" stroke="#475569" stroke-width="1"/>
  <text x="249" y="30" font-weight="600" fill="#1e293b">Outer Cortex (capsule outside)</text>

  <line x1="118" y1="78" x2="245" y2="85" stroke="#475569" stroke-width="1"/>
  <text x="249" y="88" font-weight="600" fill="#1e293b">Medullary pyramid (cone-shaped)</text>

  <line x1="110" y1="108" x2="245" y2="112" stroke="#475569" stroke-width="1"/>
  <text x="249" y="115" font-weight="600" fill="#1e293b">Column of Bertini (cortex extension)</text>

  <line x1="168" y1="100" x2="245" y2="139" stroke="#475569" stroke-width="1"/>
  <text x="249" y="142" font-weight="600" fill="#1e293b">Renal pelvis &amp; Calyces</text>

  <line x1="215" y1="152" x2="245" y2="166" stroke="#475569" stroke-width="1"/>
  <text x="249" y="169" font-weight="600" fill="#1e293b">Ureter → Urinary Bladder → Urethra</text>

  <!-- Right side quick facts box -->
  <rect x="445" y="18" width="222" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="556" y="38" text-anchor="middle" font-weight="700" fill="#0f172a">Key Anatomical Numbers</text>
  <text x="459" y="60" fill="#334155">• Position: T12 to L3 vertebrae</text>
  <text x="459" y="80" fill="#334155">• Size: 10–12 × 5–7 × 2–3 cm</text>
  <text x="459" y="100" fill="#334155">• Weight: 120–170 g each</text>
  <text x="459" y="120" fill="#334155">• Nephrons: ~1 million / kidney</text>
  <text x="459" y="140" fill="#334155">• Renal Blood Flow: 1100–1200 mL/min</text>
  <text x="459" y="156" fill="#64748b" font-size="8.5">(≈ 1/5th of total cardiac output)</text>
</svg><div class="fig-cap">Longitudinal section of human kidney showing cortex, medullary pyramids, Columns of Bertini, renal pelvis, and ureter.</div></div>

<h3 data-sec="Nephron Anatomy">4. Nephron Anatomy: Cortical vs Juxtamedullary</h3>
${C('Each nephron has two parts: (1) <b>Glomerulus</b> (tuft of capillaries formed by the afferent arteriole; drained by a narrower efferent arteriole) and (2) <b>Renal tubule</b> (Bowman’s capsule → PCT → Loop of Henle → DCT → Collecting Duct). The glomerulus + Bowman’s capsule form the <b>Malpighian body (renal corpuscle)</b>.')}

<div class="fig"><svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9">
  <!-- Cortex/Medulla divider -->
  <line x1="15" y1="90" x2="665" y2="90" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="6,4"/>
  <text x="20" y="82" fill="#475569" font-weight="700" font-size="8.5">CORTEX (300 mOsmol/L)</text>
  <text x="20" y="104" fill="#475569" font-weight="700" font-size="8.5">MEDULLA (300 → 1200 mOsmol/L)</text>

  <!-- Cortical Nephron (Left) -->
  <text x="210" y="16" text-anchor="middle" font-weight="700" fill="#1e3a8a" font-size="10">Cortical Nephron (~85%)</text>
  <circle cx="155" cy="48" r="13" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <text x="155" y="51" text-anchor="middle" font-size="7.5" fill="#7f1d1d" font-weight="700">BC</text>
  <path d="M168,48 C182,30 198,30 205,48 C210,60 220,60 225,48 L225,112 C225,124 245,124 245,112 L245,48 C252,32 272,32 278,48 L295,48" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
  <text x="198" y="28" text-anchor="middle" font-size="8" fill="#1e40af">PCT</text>
  <text x="235" y="136" text-anchor="middle" font-size="8" fill="#1e40af">Short Henle</text>
  <text x="266" y="28" text-anchor="middle" font-size="8" fill="#1e40af">DCT</text>
  <text x="235" y="152" text-anchor="middle" font-size="7.5" fill="#64748b">Vasa recta absent / reduced</text>

  <!-- Juxtamedullary Nephron (Right) -->
  <text x="500" y="16" text-anchor="middle" font-weight="700" fill="#14532d" font-size="10">Juxtamedullary Nephron (~15%)</text>
  <circle cx="430" cy="68" r="13" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <text x="430" y="71" text-anchor="middle" font-size="7.5" fill="#7f1d1d" font-weight="700">BC</text>
  <path d="M443,68 C458,42 474,42 480,68 C484,78 492,78 496,68 L496,158 C496,174 524,174 524,158 L524,62 C532,38 552,38 560,62 L580,62" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
  <!-- Vasa recta loop -->
  <path d="M490,82 L490,158 C490,180 530,180 530,158 L530,82" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="468" y="39" text-anchor="middle" font-size="8" fill="#166534">PCT</text>
  <text x="510" y="148" text-anchor="middle" font-size="8" fill="#166534">Long Henle</text>
  <text x="546" y="35" text-anchor="middle" font-size="8" fill="#166534">DCT</text>
  <text x="580" y="156" text-anchor="start" font-size="7.5" fill="#b91c1c">Vasa recta well-developed</text>

  <!-- Collecting duct -->
  <line x1="295" y1="35" x2="295" y2="165" stroke="#ca8a04" stroke-width="5"/>
  <text x="295" y="177" text-anchor="middle" font-size="7.5" fill="#854d0e" font-weight="700">CD</text>
  <line x1="580" y1="35" x2="580" y2="165" stroke="#ca8a04" stroke-width="5"/>
  <text x="580" y="177" text-anchor="middle" font-size="7.5" fill="#854d0e" font-weight="700">CD</text>
</svg><div class="fig-cap">Comparison of Cortical (~85%, short loop of Henle) and Juxtamedullary (~15%, long loop deep into medulla with well-developed vasa recta) nephrons.</div></div>

${VS(
  ['Cortical Nephrons (~85%)', [
    'Loop of Henle is <b>very short</b> and extends only very little into the medulla.',
    'Malpighian corpuscle lies in the outer cortex.',
    '<b>Vasa recta</b> is absent or highly reduced.',
    'Minor role in concentrating urine.',
  ]],
  ['Juxtamedullary Nephrons (~15%)', [
    'Loop of Henle is <b>very long</b> and runs deep into the medulla.',
    'Malpighian corpuscle lies at the cortex–medulla junction.',
    '<b>Vasa recta</b> is well-developed and parallel to Henle’s loop.',
    '<b>Essential</b> for producing concentrated urine (NEET 2024 Q186).',
  ]]
)}

<h3 data-sec="Urine Formation">5. Urine Formation: Filtration, Reabsorption &amp; Secretion</h3>
${STEPS([
  ['1. Glomerular Filtration (Ultrafiltration)', 'Blood is filtered under pressure across 3 layers: (i) endothelium of glomerular blood vessels, (ii) epithelium of Bowman’s capsule (<b>podocytes</b> with <b>filtration slits / slit pores</b>), and (iii) basement membrane between them. Almost all plasma constituents pass into Bowman’s capsule <b>except proteins</b>.'],
  ['2. Tubular Reabsorption', 'Nearly <b>99%</b> of the 180 L/day filtrate is reabsorbed by renal epithelial cells. Glucose, amino acids, and Na⁺ are reabsorbed <b>actively</b>; nitrogenous wastes are absorbed passively; water is reabsorbed passively in initial segments.'],
  ['3. Tubular Secretion', 'Tubular cells secrete <b>H⁺, K⁺, and NH₃</b> into the filtrate to maintain <b>ionic and acid–base (pH) balance</b> of body fluids.'],
])}

${bento(
  span(4, F('Glomerular Filtration Rate', '\\text{GFR} = 125\\ \\text{mL/min}', '≈ 180 L / day')),
  span(4, F('Urine Output', '\\approx 1.5\\ \\text{L/day}', '99% of filtrate reabsorbed')),
  span(4, F('Renal Blood Flow', '1100\\text{–}1200\\ \\text{mL/min}', '≈ 1/5th of cardiac output')),
)}

${T(
  ['Tubule Segment', 'Epithelium / Structure', 'Reabsorption (Out of filtrate)', 'Secretion (Into filtrate)', 'Permeability &amp; Key Fact'],
  [
    ['<b>PCT</b>', 'Simple <b>cuboidal</b> brush border epithelium', 'Nearly all essential nutrients; <b>70–80%</b> of electrolytes &amp; water; HCO₃⁻', 'H⁺, NH₃, K⁺', 'Maximum reabsorption; maintains pH &amp; ionic balance'],
    ['<b>Descending Henle</b>', 'Simple squamous', 'Water (osmosis)', '—', '<b>Permeable to water</b>, almost <b>impermeable to electrolytes</b> (concentrates filtrate)'],
    ['<b>Ascending Henle</b>', 'Simple squamous / cuboidal', 'Electrolytes (NaCl — active &amp; passive)', '—', '<b>Impermeable to water</b>, <b>permeable to electrolytes</b> (dilutes filtrate)'],
    ['<b>DCT</b>', 'Simple cuboidal', 'Conditional reabsorption of <b>Na⁺ &amp; water</b>; HCO₃⁻', 'H⁺, K⁺, NH₃', 'Regulated by <b>ADH</b> (water) &amp; <b>Aldosterone</b> (Na⁺)'],
    ['<b>Collecting Duct (CD)</b>', 'Simple cuboidal / columnar', 'Large amount of <b>water</b> (ADH-dependent); small amount of <b>urea</b> to interstitium', 'H⁺, K⁺', 'Concentrates urine; maintains medullary osmolarity'],
  ]
)}

${trap('<b>NEET 2024 Q157 Double Trap:</b> (1) The <i>descending</i> limb of Henle is permeable to <b>water</b> and impermeable to electrolytes — NOT the reverse! (2) PCT is lined by simple <b>cuboidal</b> brush border epithelium — NOT simple columnar! Both statements in NEET 2024 Q157 were FALSE.')}

<h3 data-sec="Counter-Current Mechanism">6. Mechanism of Concentration: Counter-Current System</h3>
${C('Mammals produce concentrated urine (up to <b>4× more concentrated</b> than initial filtrate, i.e., 1200 vs 300 mOsmol/L). The <b>Henle’s loop</b> and <b>vasa recta</b> both show counter-current flow: filtrate flows in opposite directions in the two limbs of Henle’s loop, and blood flows in opposite directions in the two limbs of the vasa recta.')}

<div class="fig"><svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9">
  <defs>
    <marker id="exc-arr3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#1e293b"/>
    </marker>
    <marker id="exc-arr-b" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
      <path d="M0,0 L5,2.5 L0,5 Z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Osmolarity gradient background -->
  <rect x="20" y="18" width="640" height="32" fill="#f0f9ff"/>
  <rect x="20" y="50" width="640" height="40" fill="#e0f2fe"/>
  <rect x="20" y="90" width="640" height="40" fill="#bae6fd"/>
  <rect x="20" y="130" width="640" height="42" fill="#7dd3fc"/>
  <text x="28" y="38" font-weight="700" fill="#0c4a6e">300 mOsmol/L (Cortex)</text>
  <text x="28" y="74" font-weight="700" fill="#0c4a6e">600 mOsmol/L</text>
  <text x="28" y="114" font-weight="700" fill="#0c4a6e">900 mOsmol/L</text>
  <text x="28" y="155" font-weight="700" fill="#0c4a6e">1200 mOsmol/L (Inner Medulla)</text>

  <!-- Henle's Loop -->
  <text x="295" y="14" text-anchor="middle" font-weight="700" fill="#14532d" font-size="9.5">Loop of Henle (Filtrate)</text>
  <path d="M260,28 L260,152 C260,168 330,168 330,152 L330,28" fill="none" stroke="#16a34a" stroke-width="6"/>
  <!-- Arrows -->
  <line x1="250" y1="62" x2="250" y2="95" stroke="#1e293b" stroke-width="1.3" marker-end="url(#exc-arr3)"/>
  <line x1="340" y1="100" x2="340" y2="62" stroke="#1e293b" stroke-width="1.3" marker-end="url(#exc-arr3)"/>
  <!-- H2O out of descending -->
  <line x1="257" y1="75" x2="225" y2="75" stroke="#2563eb" stroke-width="1.2" marker-end="url(#exc-arr-b)"/>
  <text x="220" y="78" text-anchor="end" fill="#1d4ed8" font-size="8" font-weight="600">H₂O out</text>
  <!-- NaCl out of ascending -->
  <line x1="333" y1="105" x2="375" y2="105" stroke="#d97706" stroke-width="1.4" marker-end="url(#exc-arr3)"/>
  <text x="380" y="108" fill="#92400e" font-size="8" font-weight="600">NaCl out</text>
  <text x="295" y="152" text-anchor="middle" fill="#064e3b" font-size="8" font-weight="700">1200</text>
  <text x="260" y="42" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700">300</text>
  <text x="330" y="42" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700">200</text>

  <!-- Vasa Recta -->
  <text x="485" y="14" text-anchor="middle" font-weight="700" fill="#991b1b" font-size="9.5">Vasa Recta (Blood)</text>
  <path d="M450,28 L450,152 C450,168 520,168 520,152 L520,28" fill="none" stroke="#dc2626" stroke-width="4.5"/>
  <line x1="440" y1="62" x2="440" y2="95" stroke="#1e293b" stroke-width="1.3" marker-end="url(#exc-arr3)"/>
  <line x1="530" y1="100" x2="530" y2="62" stroke="#1e293b" stroke-width="1.3" marker-end="url(#exc-arr3)"/>
  <text x="485" y="152" text-anchor="middle" fill="#7f1d1d" font-size="8" font-weight="700">1200</text>
  <text x="450" y="42" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700">300</text>
  <text x="520" y="42" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700">300</text>

  <!-- Collecting Duct (urea recycling) -->
  <line x1="600" y1="24" x2="600" y2="165" stroke="#ca8a04" stroke-width="6"/>
  <text x="600" y="14" text-anchor="middle" font-weight="700" fill="#854d0e" font-size="9.5">CD</text>
  <line x1="597" y1="138" x2="555" y2="138" stroke="#7c2d12" stroke-width="1.2" marker-end="url(#exc-arr3)"/>
  <text x="550" y="141" text-anchor="end" fill="#7c2d12" font-size="8" font-weight="600">Urea</text>
  <text x="630" y="155" text-anchor="middle" fill="#713f12" font-size="8" font-weight="700">1200</text>
</svg><div class="fig-cap">Counter-current mechanism: NaCl transported by the ascending limb of Henle’s loop is exchanged with the descending limb of vasa recta and returned to the interstitium. Small amounts of urea also enter the thin ascending limb from the collecting duct.</div></div>

${key('The two primary solutes responsible for maintaining the medullary osmolarity gradient (300 → 1200 mOsmol/L) are <b>NaCl</b> and <b>Urea</b>. Proximity between Henle’s loop and vasa recta maintains this gradient.')}

<h3 data-sec="Regulation of Kidney Function">7. Regulation: ADH, RAAS &amp; ANF</h3>
${C('Kidney function is monitored and regulated by hormonal feedback mechanisms involving the <b>hypothalamus (ADH)</b>, <b>juxtaglomerular apparatus / JGA (RAAS)</b>, and to a certain extent, the <b>heart (ANF)</b>.')}

<div class="fig"><svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9">
  <defs>
    <marker id="exc-arr4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Top row: RAAS -->
  <rect x="12" y="18" width="112" height="44" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="68" y="36" text-anchor="middle" font-weight="700" fill="#7f1d1d">↓ GFR / ↓ Blood Flow</text>
  <text x="68" y="50" text-anchor="middle" fill="#b91c1c" font-size="8">Activates JG cells</text>

  <line x1="124" y1="40" x2="148" y2="40" stroke="#475569" stroke-width="1.3" marker-end="url(#exc-arr4)"/>

  <rect x="150" y="18" width="90" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="195" y="37" text-anchor="middle" font-weight="700" fill="#78350f">Renin</text>
  <text x="195" y="50" text-anchor="middle" fill="#92400e" font-size="8">released by JGA</text>

  <line x1="240" y1="40" x2="264" y2="40" stroke="#475569" stroke-width="1.3" marker-end="url(#exc-arr4)"/>

  <rect x="266" y="18" width="136" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="334" y="35" text-anchor="middle" font-weight="700" fill="#1e3a8a">Angiotensinogen</text>
  <text x="334" y="49" text-anchor="middle" fill="#1e40af" font-size="8">→ Ang I → Ang II</text>

  <line x1="402" y1="40" x2="426" y2="40" stroke="#475569" stroke-width="1.3" marker-end="url(#exc-arr4)"/>

  <rect x="428" y="12" width="122" height="56" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="489" y="29" text-anchor="middle" font-weight="700" fill="#14532d">Angiotensin II</text>
  <text x="489" y="42" text-anchor="middle" fill="#166534" font-size="8">• Vasoconstrictor (↑ BP)</text>
  <text x="489" y="55" text-anchor="middle" fill="#166534" font-size="8">• ↑ Aldosterone (adrenal)</text>

  <line x1="550" y1="40" x2="572" y2="40" stroke="#475569" stroke-width="1.3" marker-end="url(#exc-arr4)"/>

  <rect x="574" y="18" width="94" height="44" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
  <text x="621" y="36" text-anchor="middle" font-weight="700" fill="#14532d">↑ Na⁺ &amp; H₂O</text>
  <text x="621" y="50" text-anchor="middle" fill="#166534" font-size="8">in DCT → ↑ GFR</text>

  <!-- Bottom row: ADH & ANF -->
  <rect x="12" y="96" width="190" height="56" rx="6" fill="#fae8ff" stroke="#a21caf" stroke-width="1.3"/>
  <text x="107" y="114" text-anchor="middle" font-weight="700" fill="#701a75">ADH (Vasopressin)</text>
  <text x="107" y="128" text-anchor="middle" fill="#86198f" font-size="8">Excess fluid loss → osmoreceptors ON</text>
  <text x="107" y="141" text-anchor="middle" fill="#86198f" font-size="8">Reabsorbs H₂O (DCT/CD) · Prevents diuresis</text>

  <rect x="225" y="96" width="160" height="56" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.3"/>
  <text x="305" y="114" text-anchor="middle" font-weight="700" fill="#312e81">ADH Vascular Effect</text>
  <text x="305" y="128" text-anchor="middle" fill="#3730a3" font-size="8">Constricts blood vessels</text>
  <text x="305" y="141" text-anchor="middle" fill="#3730a3" font-size="8">↑ BP → ↑ Glomerular flow → ↑ GFR</text>

  <rect x="408" y="96" width="260" height="56" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="538" y="114" text-anchor="middle" font-weight="700" fill="#7c2d12">ANF (Atrial Natriuretic Factor) — Brake</text>
  <text x="538" y="128" text-anchor="middle" fill="#9a3412" font-size="8">↑ Blood flow to heart atria → ANF released</text>
  <text x="538" y="141" text-anchor="middle" fill="#9a3412" font-size="8">Vasodilation → ↓ BP (checks RAAS)</text>
</svg><div class="fig-cap">RAAS raises BP and GFR; ADH prevents diuresis and raises BP/GFR; ANF acts as a vasodilatory check on RAAS.</div></div>

${trap('<b>NEET 2023 Q198 Trap:</b> Excessive loss of body fluid switches <b>ON</b> (not off) osmoreceptors to release ADH. And ADH causes an <b>increase</b> (not decrease) in GFR by constricting blood vessels and raising BP.')}

<h3 data-sec="Micturition and Other Organs">8. Micturition &amp; Role of Other Organs</h3>
${C('<b>Micturition:</b> Release of urine. Stretch receptors on the wall of the urinary bladder send signals to the CNS → motor messages trigger contraction of smooth muscles of the bladder and simultaneous relaxation of the <b>urethral sphincter</b>. Normal adult urine: <b>1–1.5 L/day</b>, light yellow, slightly acidic (<b>pH 6.0</b>), contains <b>25–30 g urea/day</b>.')}

${T(
  ['Organ', 'Substances Eliminated', 'Notes'],
  [
    ['<b>Lungs</b>', 'CO₂ (~200 mL/min) &amp; significant water', 'Major route for gaseous waste'],
    ['<b>Liver</b>', 'Bilirubin, biliverdin, cholesterol, degraded steroid hormones, vitamins, drugs', 'Pass out via bile &amp; digestive wastes'],
    ['<b>Skin (Sweat glands)</b>', 'NaCl, small amounts of urea, lactic acid', 'Primary function is cooling effect'],
    ['<b>Skin (Sebaceous glands)</b>', 'Sterols, hydrocarbons, waxes (sebum)', 'Protective oily covering for skin'],
    ['<b>Saliva</b>', 'Small amounts of nitrogenous wastes', 'Minor excretory route'],
  ]
)}

<h3 data-sec="Disorders and Dialysis">9. Disorders of the Excretory System &amp; Hemodialysis</h3>
${T(
  ['Disorder / Condition', 'Definition / Clinical Feature', 'Key NEET Note'],
  [
    ['<b>Uremia</b>', 'Accumulation of urea in blood due to kidney malfunction', 'Treated by <b>hemodialysis</b> or kidney transplant'],
    ['<b>Renal calculi</b>', 'Stone or insoluble mass of crystallised salts (oxalates) within kidney', 'Match Q in NEET 2018 Q163'],
    ['<b>Glomerulonephritis</b>', 'Inflammation of glomeruli of kidney', 'Match Q in NEET 2018 Q163'],
    ['<b>Glycosuria</b>', 'Presence of glucose in urine', 'Indicative of <b>Diabetes Mellitus</b>'],
    ['<b>Ketonuria</b>', 'Presence of ketone bodies in urine', 'Indicative of <b>Diabetes Mellitus</b> (NEET 2020 Q49)'],
    ['<b>Gout</b>', 'Accumulation of uric acid crystals in joints', 'Causes painful inflammation (arthritis)'],
  ]
)}

<div class="fig"><svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9">
  <defs>
    <marker id="exc-arr5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="14" y="34" width="120" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="74" y="55" text-anchor="middle" font-weight="700" fill="#7f1d1d">Patient’s Artery</text>
  <text x="74" y="70" text-anchor="middle" fill="#b91c1c" font-size="8">+ Heparin (anticoagulant)</text>

  <line x1="134" y1="60" x2="188" y2="60" stroke="#dc2626" stroke-width="2" marker-end="url(#exc-arr5)"/>

  <rect x="190" y="16" width="280" height="88" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="330" y="33" text-anchor="middle" font-weight="700" fill="#1e3a8a">Dialysing Unit (Artificial Kidney)</text>
  <path d="M206,60 L238,44 L268,76 L298,44 L328,76 L358,44 L388,76 L418,44 L454,60" fill="none" stroke="#dc2626" stroke-width="3"/>
  <text x="330" y="96" text-anchor="middle" fill="#1e40af" font-size="8">Porous cellophane tube in dialysing fluid (NO nitrogenous wastes)</text>

  <line x1="470" y1="60" x2="524" y2="60" stroke="#dc2626" stroke-width="2" marker-end="url(#exc-arr5)"/>

  <rect x="526" y="34" width="140" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="596" y="55" text-anchor="middle" font-weight="700" fill="#14532d">Patient’s Vein</text>
  <text x="596" y="70" text-anchor="middle" fill="#166534" font-size="8">+ Anti-heparin added</text>
</svg><div class="fig-cap">Hemodialysis removes urea by free diffusion across a porous cellophane membrane into waste-free dialysing fluid.</div></div>

${key('<b>Hemodialysis Side Effects (NEET 2019 Q163):</b> Long-term reliance on an artificial kidney may cause (1) <b>reduced absorption of Ca²⁺</b> from the GI tract (kidney fails to activate vitamin D), and (2) <b>reduced RBC production</b> (kidney fails to secrete erythropoietin).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2024 Q157 — Henle Permeability &amp; PCT Epithelium', 'Statement I: Descending limb of loop of Henle is impermeable to water and permeable to electrolytes. Statement II: PCT is lined by simple columnar brush border epithelium.', '<b>Both Statement I and Statement II are false.</b> Descending limb is permeable to water &amp; almost impermeable to electrolytes. PCT is lined by simple <b>cuboidal</b> (not columnar) brush border epithelium.')}
${ex('2. NEET 2023 Q198 — ADH &amp; ANF Regulation', 'Which statements are correct? A. Excess fluid loss switches off osmoreceptors. B. ADH prevents diuresis. C. ANF causes vasodilation. D. ADH increases BP. E. ADH decreases GFR.', '<b>B, C, and D are correct.</b> A is false (switches ON osmoreceptors). E is false (ADH raises BP → increases GFR).')}
${ex('3. NEET 2023 Q165 — Excretory Organs Match', 'Match: A. <i>Taenia</i>, B. <i>Paramoecium</i>, C. <i>Periplaneta</i>, D. <i>Pheretima</i> with I. Nephridia, II. Contractile vacuole, III. Flame cells, IV. Urecose gland.', '<b>A–III, B–II, C–IV, D–I.</b> Flame cells in flatworms (<i>Taenia</i>), contractile vacuole in protozoans, urecose glands in cockroach, nephridia in earthworm.')}
${ex('4. NEET 2020 Q49 — Diabetes Mellitus Indicators', 'Presence of which two conditions in urine are indicative of Diabetes Mellitus?', '<b>Glycosuria</b> (glucose in urine) and <b>Ketonuria</b> (ketone bodies in urine).')}
${ex('5. NEET 2019 Q163 — Artificial Kidney Effects', 'Use of an artificial kidney during hemodialysis may result in: (a) Nitrogenous waste build-up (b) Non-elimination of excess K⁺ (c) Reduced Ca²⁺ absorption from GI tract (d) Reduced RBC production.', '<b>(c) and (d).</b> Dialysis removes nitrogenous wastes and excess K⁺, so (a) and (b) are incorrect. Impaired vitamin D activation lowers Ca²⁺ absorption; low erythropoietin lowers RBC production.')}
${ex('6. NEET 2018 Q163 — Renal Disorders Match', 'Match: (a) Glycosuria, (b) Gout, (c) Renal calculi, (d) Glomerulonephritis.', '<b>Glycosuria</b> → glucose in urine; <b>Gout</b> → uric acid in joints; <b>Renal calculi</b> → crystallised salt mass in kidney; <b>Glomerulonephritis</b> → inflammation of glomeruli.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'PCT epithelium = simple <b>cuboidal</b> brush border (70–80% reabsorption); NOT columnar.',
  'Descending Henle = permeable to <b>water</b> only; Ascending Henle = permeable to <b>electrolytes</b> only.',
  'Juxtamedullary nephrons (~15%) have long Henle’s loops + well-developed vasa recta → concentrate urine.',
  'GFR = 125 mL/min (180 L/day); urine output = ~1.5 L/day (99% reabsorbed).',
  'Counter-current gradient: 300 mOsmol/L (cortex) → 1200 mOsmol/L (inner medulla), maintained by NaCl &amp; urea.',
  'ADH prevents diuresis &amp; increases BP/GFR; RAAS increases BP/GFR; ANF vasodilates &amp; lowers BP.',
  'Hemodialysis: adds heparin (artery→unit) and anti-heparin (unit→vein); side effects: low Ca²⁺ absorption &amp; low RBCs.',
])}
{{CTA}}`
