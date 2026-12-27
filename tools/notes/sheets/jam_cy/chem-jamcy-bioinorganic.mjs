import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY bioinorganic revision: essential metals, heme & non-heme O₂ carriers, electron-transfer clusters, corrin/chlorin macrocycles, Zn enzymes, nitrogenase, cisplatin, and the Na⁺/K⁺ pump.',
  refs: ['Huheey, Keiter & Keiter — Inorganic Chemistry', 'Shriver & Atkins — Inorganic Chemistry', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'Essential metals (Fe, Cu, Zn, Mg, Co, Mo), Hb vs Mb (O₂ binding, cooperativity, Bohr effect, magnetism), hemocyanin & hemerythrin, cytochromes & ferredoxins, blue copper proteins, vitamin B₁₂, chlorophyll, carbonic anhydrase, carboxypeptidase A, nitrogenase (FeMoCo), cisplatin, Na⁺/K⁺-ATPase pump',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '14 tagged questions (10 MCQ, 4 MSQ) — ~1–2 Qs every year'],
  ['Weightage', '2–4 marks per paper; almost 100% direct factual + conceptual'],
  ['Top focus', 'Active-site metals, Hb/Mb spin & magnetism, Zn enzymes, heme vs corrin'],
  ['Common traps', 'Oxy-Hb diamagnetism, free heme → μ-oxo dimer, B₁₂ Co–C bond, Cu vs Fe'],
])}

${MAP('Big-Picture Bioinorganic Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="bio-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="34" rx="8" fill="#1e293b"/>
  <text x="340" y="31" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Essential Metal Ions</text>

  <line x1="280" y1="44" x2="80" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>
  <line x1="315" y1="44" x2="215" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>
  <line x1="340" y1="44" x2="340" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>
  <line x1="365" y1="44" x2="468" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>
  <line x1="400" y1="44" x2="598" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#bio-map-arr)"/>

  <rect x="12" y="78" width="136" height="62" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="80" y="97" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">O₂ Transport</text>
  <text x="80" y="112" text-anchor="middle" fill="#334155" font-size="9">Hb, Mb (Fe-heme)</text>
  <text x="80" y="125" text-anchor="middle" fill="#334155" font-size="9">Hc (Cu), Hr (Fe)</text>

  <rect x="158" y="78" width="118" height="62" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="217" y="97" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">e⁻ Transfer</text>
  <text x="217" y="112" text-anchor="middle" fill="#334155" font-size="9">Cytochromes (Fe)</text>
  <text x="217" y="125" text-anchor="middle" fill="#334155" font-size="9">Fd (Fe-S), Blue Cu</text>

  <rect x="286" y="78" width="110" height="62" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="341" y="97" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">Zn Enzymes</text>
  <text x="341" y="112" text-anchor="middle" fill="#334155" font-size="9">Carbonic anhydrase</text>
  <text x="341" y="125" text-anchor="middle" fill="#334155" font-size="9">Carboxypeptidase A</text>

  <rect x="406" y="78" width="126" height="62" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="469" y="97" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">Macrocycles &amp; N₂</text>
  <text x="469" y="112" text-anchor="middle" fill="#334155" font-size="9">Vit B₁₂ (Co-corrin)</text>
  <text x="469" y="125" text-anchor="middle" fill="#334155" font-size="9">Chl (Mg), FeMoCo</text>

  <rect x="542" y="78" width="126" height="62" rx="7" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="605" y="97" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="700">Ions &amp; Drugs</text>
  <text x="605" y="112" text-anchor="middle" fill="#334155" font-size="9">Na⁺/K⁺-ATPase</text>
  <text x="605" y="125" text-anchor="middle" fill="#334155" font-size="9">Cisplatin (Pt²⁺)</text>
</svg>`, 'Every JAM CY bioinorganic question maps onto one of these five metal-role pillars.')}

<h3 data-sec="Essential Metals">1. Essential Metals in Biology</h3>
${C('Biological systems selectively use specific bulk and trace metals based on their <b>redox accessibility</b>, <b>Lewis acidity</b>, <b>ligand-exchange lability</b>, and <b>hard–soft acid–base (HSAB)</b> preference. Transition metals (Fe, Cu, Mo, Co) drive redox and O₂ chemistry; closed-shell ions (Zn²⁺, Mg²⁺, Na⁺, K⁺) act as Lewis acids, structural templates, and charge carriers.')}

${MATRIX(
  ['Metal', 'Ox. States', 'HSAB / Geometry', 'Key Metalloproteins / Biomolecules', 'Primary Biological Role'],
  [
    ['<b>Fe</b>', '+2 / +3 (+4)', 'Borderline / Oct, Td', 'Haemoglobin, myoglobin, hemerythrin, cytochromes, ferredoxins, catalase, P-450', 'O₂ transport & storage, e⁻ transfer, peroxide decomposition'],
    ['<b>Cu</b>', '+1 / +2', 'Soft (I) / Borderline (II)', 'Hemocyanin, plastocyanin, azurin, Cu,Zn-SOD, cytochrome <i>c</i> oxidase, galactose oxidase', 'O₂ transport (arthropods/molluscs), e⁻ transfer, alcohol oxidation'],
    ['<b>Zn</b>', '+2 (d¹⁰)', 'Borderline / Td', 'Carbonic anhydrase, carboxypeptidase A, alcohol dehydrogenase, Cu,Zn-SOD', 'Lewis-acid catalysis, hydrolysis, hydration (non-redox)'],
    ['<b>Mg</b>', '+2', 'Hard / Oct or Sq-py', 'Chlorophyll (chlorin), ATP complexes, kinases, DNA/RNA polymerases', 'Light harvesting in photosynthesis, phosphate-transfer stabilization'],
    ['<b>Co</b>', '+1 / +2 / +3', 'Borderline / Oct', 'Vitamin B₁₂ (cobalamin, corrin ring), methylmalonyl-CoA mutase', 'Organometallic Co–C bond; methyl & isomerase group transfer'],
    ['<b>Mo</b>', '+4 / +5 / +6', 'Soft–borderline', 'Nitrogenase (FeMoCo), xanthine oxidase, nitrate reductase, sulfite oxidase', 'Multi-electron redox (N₂ → NH₃), O-atom transfer'],
    ['<b>Na / K</b>', '+1', 'Hard / Ionic', 'Na⁺/K⁺-ATPase pump, ion channels', 'Osmotic balance, nerve impulse, resting membrane potential'],
  ]
)}

${key('<b>Zn²⁺</b> has a completely filled <b>d¹⁰</b> configuration — it is diamagnetic, colourless, spectroscopically silent (no d–d transitions), has zero CFSE, and undergoes rapid ligand exchange, making it ideal for fast hydrolytic catalysis.')}
${trap('<b>Haemocyanin</b> does <i>not</i> contain iron or heme despite the prefix "haem-". It is a <b>dinuclear copper</b> protein. Similarly, <b>chlorophyll</b> contains <b>Mg²⁺</b> (not Fe), and <b>vitamin B₁₂</b> contains <b>Co</b> (not Fe).')}

<h3 data-sec="Haemoglobin vs Myoglobin">2. Haemoglobin (Hb) vs Myoglobin (Mb)</h3>
${C('Both Hb and Mb contain a <b>heme b</b> prosthetic group: an Fe(II) ion coordinated to the four pyrrole nitrogens of <b>protoporphyrin IX</b>. A fifth axial site is bound to the imidazole nitrogen of a <b>proximal histidine (His F8)</b>. The sixth site is vacant (5-coordinate) in deoxy forms and binds O₂ reversibly in oxy forms.')}

${VS('Myoglobin (Mb) — O₂ Storage', [
  '<b>Structure:</b> Monomeric (1 polypeptide chain, 1 heme unit, 1 Fe).',
  '<b>O₂ binding curve:</b> <b>Hyperbolic</b> (non-cooperative, Hill coeff. <i>n</i> = 1).',
  '<b>Affinity:</b> Higher affinity for O₂ than Hb at all pO₂ values; independent of pH.',
  '<b>Function:</b> Stores O₂ in muscle tissue until cellular demand drops pO₂ very low.',
], 'Haemoglobin (Hb) — O₂ Transport', [
  '<b>Structure:</b> Tetrameric (α₂β₂, 4 chains, 4 heme units, 4 Fe).',
  '<b>O₂ binding curve:</b> <b>Sigmoidal</b> (positive cooperativity, Hill coeff. <i>n</i> ≈ 2.8).',
  '<b>Affinity:</b> Lower affinity in tissues (T-state); increases sharply in lungs (R-state).',
  '<b>Function:</b> Picks up O₂ in lungs (high pO₂) and releases it in muscles (low pO₂).',
])}

<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Panel 1: O2 Dissociation Curve -->
  <rect x="8" y="8" width="320" height="168" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="168" y="26" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">O₂ Dissociation &amp; Bohr Effect</text>
  <!-- axes -->
  <line x1="48" y1="146" x2="305" y2="146" stroke="#334155" stroke-width="1.3"/>
  <line x1="48" y1="146" x2="48" y2="38" stroke="#334155" stroke-width="1.3"/>
  <text x="176" y="166" text-anchor="middle" fill="#334155" font-size="9.5">pO₂ (mmHg)</text>
  <text x="20" y="92" text-anchor="middle" fill="#334155" font-size="9.5" transform="rotate(-90 20 92)">% O₂ Saturation</text>
  <!-- 50% line -->
  <line x1="48" y1="92" x2="305" y2="92" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="4,3"/>
  <text x="43" y="95" text-anchor="end" fill="#64748b" font-size="8">50</text>
  <text x="43" y="45" text-anchor="end" fill="#64748b" font-size="8">100</text>
  <!-- Mb hyperbolic curve -->
  <path d="M 48 146 Q 60 55 120 46 T 300 42" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <text x="108" y="42" fill="#166534" font-size="9" font-weight="700">Mb (hyperbolic)</text>
  <!-- Hb pH 7.4 sigmoidal -->
  <path d="M 48 146 C 95 144 115 110 148 80 C 175 56 225 48 300 45" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="182" y="65" fill="#1e40af" font-size="9" font-weight="700">Hb (pH 7.4)</text>
  <!-- Hb pH 7.2 Bohr shift right -->
  <path d="M 48 146 C 110 145 142 124 180 94 C 212 68 250 56 300 52" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="206" y="108" fill="#991b1b" font-size="8.8" font-weight="700">Hb (low pH / high CO₂)</text>
  <text x="206" y="119" fill="#991b1b" font-size="8">Bohr shift right → O₂ release</text>

  <!-- Panel 2: T-state vs R-state Heme -->
  <rect x="342" y="8" width="330" height="168" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="507" y="26" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">T-State (Deoxy) vs R-State (Oxy) Heme</text>

  <!-- Deoxy T-state -->
  <text x="424" y="45" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="700">Deoxy-Hb (T-state)</text>
  <path d="M 366 86 Q 424 72 482 86" fill="none" stroke="#64748b" stroke-width="3.5"/>
  <circle cx="424" cy="94" r="10" fill="#dc2626"/>
  <text x="424" y="97" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Fe²⁺</text>
  <line x1="424" y1="104" x2="424" y2="128" stroke="#334155" stroke-width="2"/>
  <rect x="396" y="128" width="56" height="18" rx="4" fill="#e2e8f0" stroke="#64748b"/>
  <text x="424" y="140" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="600">Prox. His</text>
  <text x="424" y="160" text-anchor="middle" fill="#334155" font-size="8.2">HS (S=2), 5-coord, domed</text>
  <text x="424" y="170" text-anchor="middle" fill="#991b1b" font-size="8.2" font-weight="600">Paramagnetic (4 unpaired e⁻)</text>

  <!-- Arrow -->
  <line x1="490" y1="90" x2="518" y2="90" stroke="#0f172a" stroke-width="1.8"/>
  <polygon points="518,86 526,90 518,94" fill="#0f172a"/>
  <text x="508" y="82" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">+ O₂</text>

  <!-- Oxy R-state -->
  <text x="594" y="45" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="700">Oxy-Hb (R-state)</text>
  <line x1="534" y1="88" x2="654" y2="88" stroke="#64748b" stroke-width="3.5"/>
  <circle cx="594" cy="88" r="8.5" fill="#16a34a"/>
  <text x="594" y="91" text-anchor="middle" fill="#fff" font-size="8" font-weight="700">Fe</text>
  <line x1="594" y1="79" x2="606" y2="66" stroke="#1e40af" stroke-width="2"/>
  <text x="622" y="65" fill="#1e40af" font-size="8.5" font-weight="700">O₂ (bent)</text>
  <line x1="594" y1="97" x2="594" y2="128" stroke="#334155" stroke-width="2"/>
  <rect x="566" y="128" width="56" height="18" rx="4" fill="#e2e8f0" stroke="#64748b"/>
  <text x="594" y="140" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="600">Prox. His</text>
  <text x="594" y="160" text-anchor="middle" fill="#334155" font-size="8.2">LS (S=0), 6-coord, planar</text>
  <text x="594" y="170" text-anchor="middle" fill="#166534" font-size="8.2" font-weight="600">Diamagnetic (0 unpaired e⁻)</text>
</svg>
</div>

${bento(
  span(6, F('Bohr Effect', '\\text{low pH / high CO}_2 \\implies \\text{Hb O}_2\\text{ curve shifts right}', 'Protonation of His stabilizes T-state and promotes O₂ release in active muscles.')),
  span(6, F('Free Heme + O₂ (aq)', '\\text{Fe}^{\\text{II}}(\\text{P}) + \\text{O}_2 \\xrightarrow{\\text{aq}} [\\text{Fe}^{\\text{III}}(\\text{P})]_2(\\mu\\text{-O})', 'Without the globin pocket, free heme irreversibly oxidizes to the μ-oxo dimer (hematin).')),
)}
${key('<b>Magnetic susceptibility (χₘ vs T) — JAM CY 2020:</b> <b>Deoxy-Hb</b> is high-spin Fe²⁺ (<i>S</i> = 2, 4 unpaired e⁻, <b>paramagnetic</b>, χₘ decreases with increasing <i>T</i> following Curie law, dashed curve). <b>Oxy-Hb</b> is formally Fe³⁺(LS, <i>S</i> = 1/2) strongly antiferromagnetically coupled to O₂⁻ (<i>S</i> = 1/2), giving <b><i>S</i> = 0 (diamagnetic)</b> with χₘ ≈ 0 / flat negative (solid line).')}
${trap('<b>Allosteric effectors:</b> 2,3-BPG (2,3-bisphosphoglycerate), H⁺, and CO₂ <i>decrease</i> Hb affinity for O₂ (stabilize T-state). <b>Fetal Hb (HbF)</b> binds 2,3-BPG less strongly, so it has higher O₂ affinity than adult HbA.')}

<h3 data-sec="Hemocyanin & Hemerythrin">3. Non-Heme O₂ Carriers: Hemocyanin &amp; Hemerythrin</h3>
${C('Not all O₂-carrying proteins use heme. Molluscs and arthropods use <b>hemocyanin (Hc)</b>, while certain marine invertebrates (sipunculids) use <b>hemerythrin (Hr)</b>. Both use <b>dinuclear</b> metal active sites that bind O₂ via a 2-electron oxidative addition (forming peroxide, O₂²⁻).')}

${MATRIX(
  ['Property', 'Haemoglobin / Myoglobin', 'Hemocyanin (Hc)', 'Hemerythrin (Hr)'],
  [
    ['<b>Metal &amp; Site</b>', 'Mononuclear Fe (heme)', 'Dinuclear Cu (non-heme)', 'Dinuclear Fe (non-heme)'],
    ['<b>Deoxy Ox. State</b>', 'Fe(II), HS (<i>S</i> = 2)', 'Cu(I)···Cu(I) (d¹⁰)', 'Fe(II)···Fe(II) (HS)'],
    ['<b>Oxy Ox. State</b>', 'Fe(III)–O₂⁻ (coupled)', 'Cu(II)–O₂²⁻–Cu(II)', 'Fe(III)–(OOH⁻)–Fe(III)'],
    ['<b>O₂ Binding Mode</b>', 'End-on bent (η¹)', 'μ-η²:η² side-on peroxo', 'End-on hydroperoxo'],
    ['<b>Colour (deoxy → oxy)</b>', 'Purple → Red', 'Colourless → <b>Blue</b>', 'Colourless → Violet-pink'],
    ['<b>Oxy Magnetism</b>', 'Diamagnetic (<i>S</i> = 0)', 'Diamagnetic (AF-coupled)', 'Diamagnetic (AF-coupled)'],
    ['<b>ν(O–O) stretch</b>', '~1100–1150 cm⁻¹ (superoxo)', '~750 cm⁻¹ (peroxo)', '~844 cm⁻¹ (hydroperoxo)'],
  ]
)}

${key('The <b>ν(O–O)</b> IR/Raman stretch confirms the oxidation state of bound O₂: free O₂ (~1555 cm⁻¹) &gt; superoxo O₂⁻ in Hb/Mb (~1100–1150 cm⁻¹) &gt; hydroperoxo in Hr (~844 cm⁻¹) &gt; peroxo O₂²⁻ in Hc (~750 cm⁻¹).')}

<h3 data-sec="Electron-Transfer Proteins">4. Cytochromes, Fe–S Proteins &amp; Blue Copper Proteins</h3>
${C('Biological electron transport chains rely on three major families of redox metalloproteins that cycle rapidly between two oxidation states with minimal structural reorganization.')}

<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Rubredoxin -->
  <rect x="8" y="8" width="154" height="112" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="85" y="26" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">Rubredoxin (FeCys₄)</text>
  <line x1="85" y1="70" x2="55" y2="46" stroke="#334155" stroke-width="1.5"/>
  <line x1="85" y1="70" x2="115" y2="46" stroke="#334155" stroke-width="1.5"/>
  <line x1="85" y1="70" x2="55" y2="94" stroke="#334155" stroke-width="1.5"/>
  <line x1="85" y1="70" x2="115" y2="94" stroke="#334155" stroke-width="1.5"/>
  <circle cx="85" cy="70" r="10" fill="#dc2626"/>
  <text x="85" y="73" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Fe</text>
  <text x="45" y="45" text-anchor="end" fill="#92400e" font-size="8.5" font-weight="700">S</text>
  <text x="125" y="45" text-anchor="start" fill="#92400e" font-size="8.5" font-weight="700">S</text>
  <text x="45" y="98" text-anchor="end" fill="#92400e" font-size="8.5" font-weight="700">S</text>
  <text x="125" y="98" text-anchor="start" fill="#92400e" font-size="8.5" font-weight="700">S</text>
  <text x="85" y="111" text-anchor="middle" fill="#334155" font-size="8">No labile S²⁻; 1 e⁻</text>

  <!-- 2Fe-2S -->
  <rect x="174" y="8" width="160" height="112" rx="8" fill="#fefce8" stroke="#fde047"/>
  <text x="254" y="26" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="700">[2Fe–2S] Ferredoxin</text>
  <line x1="226" y1="68" x2="254" y2="48" stroke="#334155" stroke-width="1.5"/>
  <line x1="254" y1="48" x2="282" y2="68" stroke="#334155" stroke-width="1.5"/>
  <line x1="282" y1="68" x2="254" y2="88" stroke="#334155" stroke-width="1.5"/>
  <line x1="254" y1="88" x2="226" y2="68" stroke="#334155" stroke-width="1.5"/>
  <circle cx="226" cy="68" r="9" fill="#dc2626"/>
  <text x="226" y="71" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700">Fe</text>
  <circle cx="282" cy="68" r="9" fill="#dc2626"/>
  <text x="282" y="71" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700">Fe</text>
  <circle cx="254" cy="48" r="6" fill="#ca8a04"/>
  <text x="254" y="51" text-anchor="middle" fill="#fff" font-size="7" font-weight="700">S</text>
  <circle cx="254" cy="88" r="6" fill="#ca8a04"/>
  <text x="254" y="91" text-anchor="middle" fill="#fff" font-size="7" font-weight="700">S</text>
  <text x="254" y="111" text-anchor="middle" fill="#334155" font-size="8">2 labile S²⁻ + 4 Cys</text>

  <!-- 4Fe-4S -->
  <rect x="346" y="8" width="160" height="112" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="426" y="26" text-anchor="middle" fill="#92400e" font-size="10" font-weight="700">[4Fe–4S] Cubane</text>
  <rect x="404" y="46" width="44" height="44" fill="none" stroke="#64748b" stroke-width="1.3"/>
  <circle cx="404" cy="46" r="7" fill="#dc2626"/>
  <circle cx="448" cy="46" r="7" fill="#ca8a04"/>
  <circle cx="448" cy="90" r="7" fill="#dc2626"/>
  <circle cx="404" cy="90" r="7" fill="#ca8a04"/>
  <text x="404" y="49" text-anchor="middle" fill="#fff" font-size="6.5" font-weight="700">Fe</text>
  <text x="448" y="49" text-anchor="middle" fill="#fff" font-size="6.5" font-weight="700">S</text>
  <text x="448" y="93" text-anchor="middle" fill="#fff" font-size="6.5" font-weight="700">Fe</text>
  <text x="404" y="93" text-anchor="middle" fill="#fff" font-size="6.5" font-weight="700">S</text>
  <text x="426" y="111" text-anchor="middle" fill="#334155" font-size="8">4 labile S²⁻ + 4 Cys</text>

  <!-- Blue Copper -->
  <rect x="518" y="8" width="154" height="112" rx="8" fill="#eff6ff" stroke="#60a5fa"/>
  <text x="595" y="26" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">Blue Copper (Type 1)</text>
  <line x1="595" y1="68" x2="562" y2="48" stroke="#334155" stroke-width="1.4"/>
  <line x1="595" y1="68" x2="628" y2="48" stroke="#334155" stroke-width="1.4"/>
  <line x1="595" y1="68" x2="562" y2="88" stroke="#334155" stroke-width="1.4"/>
  <line x1="595" y1="68" x2="628" y2="88" stroke="#334155" stroke-width="1.2" stroke-dasharray="3,2"/>
  <circle cx="595" cy="68" r="10" fill="#2563eb"/>
  <text x="595" y="71" text-anchor="middle" fill="#fff" font-size="8" font-weight="700">Cu</text>
  <text x="556" y="46" text-anchor="end" fill="#0f172a" font-size="8">His</text>
  <text x="634" y="46" text-anchor="start" fill="#0f172a" font-size="8">His</text>
  <text x="556" y="92" text-anchor="end" fill="#92400e" font-size="8" font-weight="700">Cys</text>
  <text x="634" y="92" text-anchor="start" fill="#64748b" font-size="8">Met</text>
  <text x="595" y="111" text-anchor="middle" fill="#334155" font-size="8">Plastocyanin, azurin</text>
</svg>
</div>

${T(['Protein / Enzyme', 'Active Site', 'Key Reaction / Role'], [
  ['<b>Cytochromes (a, b, c)</b>', 'Heme Fe(II)/Fe(III), 6-coord LS', '1-e⁻ transfer (mitochondrial respiratory chain); cyt <i>c</i> covalently linked to protein via 2 Cys.'],
  ['<b>Blue Copper (Type 1)</b>', 'Cu(His)₂(Cys)(Met) — distorted Td', 'Plastocyanin, azurin, stellacyanin. Intense blue colour from <b>S(Cys) → Cu(II) LMCT</b> (~600 nm).'],
  ['<b>Cytochrome P-450</b>', 'Heme Fe with axial <b>Cys thiolate</b>', 'Monooxygenase: inserts 1 O-atom into C–H bond (RH + O₂ + 2H⁺ + 2e⁻ → ROH + H₂O).'],
  ['<b>Catalase</b>', 'Heme Fe with axial <b>Tyr</b>', 'Disproportionates peroxide: 2 H₂O₂ → 2 H₂O + O₂.'],
  ['<b>Galactose Oxidase</b>', 'Mononuclear Cu + Tyr radical', 'Oxidizes primary alcohols: RCH₂OH + O₂ → RCHO + H₂O₂.'],
])}

<h3 data-sec="Vitamin B12 & Chlorophyll">5. Vitamin B₁₂ (Cobalamin) &amp; Chlorophyll</h3>
${C('Two non-porphyrin tetrapyrrole macrocycles dominate bioinorganic chemistry: the <b>corrin</b> ring in vitamin B₁₂ (Co) and the <b>chlorin</b> ring in chlorophyll (Mg).')}

<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Porphyrin -->
  <rect x="10" y="8" width="210" height="104" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="115" y="25" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">Porphyrin (Heme / Cyt)</text>
  <polygon points="115,36 149,54 149,82 115,96 81,82 81,54" fill="none" stroke="#dc2626" stroke-width="2"/>
  <circle cx="115" cy="66" r="10" fill="#dc2626"/>
  <text x="115" y="69" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Fe</text>
  <text x="115" y="106" text-anchor="middle" fill="#334155" font-size="8.2">4 pyrroles + 4 =CH– bridges (22π e⁻)</text>

  <!-- Chlorin -->
  <rect x="235" y="8" width="210" height="104" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <text x="340" y="25" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">Chlorin (Chlorophyll)</text>
  <polygon points="340,36 374,54 374,82 340,96 306,82 306,54" fill="none" stroke="#16a34a" stroke-width="2"/>
  <circle cx="340" cy="66" r="10" fill="#16a34a"/>
  <text x="340" y="69" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Mg</text>
  <text x="340" y="106" text-anchor="middle" fill="#334155" font-size="8.2">1 pyrrole reduced (dihydro-porphyrin)</text>

  <!-- Corrin -->
  <rect x="460" y="8" width="210" height="104" rx="8" fill="#faf5ff" stroke="#d8b4fe"/>
  <text x="565" y="25" text-anchor="middle" fill="#6b21a8" font-size="10.5" font-weight="700">Corrin (Vitamin B₁₂)</text>
  <polygon points="565,36 598,54 598,82 565,96 532,82 532,54" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="14,6"/>
  <circle cx="565" cy="66" r="10" fill="#7c3aed"/>
  <text x="565" y="69" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Co</text>
  <text x="565" y="106" text-anchor="middle" fill="#334155" font-size="8.2">Missing 1 =CH– bridge; direct C–C</text>
</svg>
</div>

${PTS('High-Yield Facts — Vitamin B₁₂ &amp; Chlorophyll', [
  '<b>Vitamin B₁₂ (Coenzyme B₁₂):</b> Contains a <b>Co(III)</b> ion inside a contracted <b>corrin</b> ring. It is the only naturally occurring biomolecule with a <b>direct metal–carbon (Co–C) bond</b> (to 5′-deoxyadenosyl or –CH₃ group).',
  '<b>Chlorophyll:</b> Contains <b>Mg²⁺</b> in a <b>chlorin</b> ring (one pyrrole ring reduced). Absorbs strongly in the red and blue regions (Q &amp; Soret bands) and reflects green light.',
])}

<h3 data-sec="Zinc Metalloenzymes">6. Zinc Metalloenzymes: Carbonic Anhydrase &amp; Carboxypeptidase A</h3>
${C('Both <b>carbonic anhydrase</b> and <b>carboxypeptidase A</b> are classic JAM CY exam favourites. Both use a tetrahedral <b>Zn²⁺</b> Lewis acid to polarize a coordinated water molecule (lowering its p<i>K</i><sub>a</sub> from ~15.7 to ~7) so that <b>Zn–OH⁻</b> acts as a potent nucleophile at physiological pH.')}

${bento(
  span(6, F('Carbonic Anhydrase', '\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HCO}_3^- + \\text{H}^+', 'Zn(His)₃(OH₂/OH⁻); one of the fastest known enzymes (~10⁶ s⁻¹).')),
  span(6, F('Carboxypeptidase A', '\\text{Peptide} + \\text{H}_2\\text{O} \\longrightarrow \\text{C-terminal amino acid}', 'Zn(His)₂(Glu)(OH₂); hydrolyses C-terminal aromatic/branched peptide bonds.')),
)}
${key('Both are <b>hydrolytic / hydration enzymes</b> containing <b>Zn²⁺</b>. Alcohol dehydrogenase is another JAM CY-tested Zn enzyme.')}

<h3 data-sec="Nitrogenase, Cisplatin & Pump">7. Nitrogenase, Cisplatin &amp; Na⁺/K⁺-ATPase Pump</h3>
${C('<b>Nitrogenase</b> catalyzes biological nitrogen fixation in rhizobia/cyanobacteria using a Mo–Fe protein containing the <b>FeMo cofactor (FeMoCo: [MoFe₇S₉C])</b> and an Fe protein (ATPase). <b>Cisplatin</b> (<i>cis</i>-[Pt(NH₃)₂Cl₂]) is a square-planar Pt(II) anticancer drug whose Cl⁻ ligands hydrolyze inside cells so Pt binds adjacent <b>N7 guanine</b> bases of DNA, kinking the helix (the <i>trans</i> isomer is biologically inactive).')}

${F('Nitrogenase Stoichiometry', '\\text{N}_2 + 8\\,\\text{H}^+ + 8\\,\\text{e}^- + 16\\,\\text{ATP} \\longrightarrow 2\\,\\text{NH}_3 + \\text{H}_2 + 16\\,\\text{ADP} + 16\\,\\text{P}_i', 'Always produces 1 mol H₂ as an obligatory byproduct per mol N₂ reduced.')}

<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="8" y="8" width="664" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Membrane -->
  <rect x="10" y="44" width="660" height="36" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
  <text x="80" y="65" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="700">Lipid Bilayer</text>
  <text x="600" y="65" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="700">Lipid Bilayer</text>

  <!-- Pump protein -->
  <rect x="265" y="28" width="150" height="68" rx="14" fill="#3b82f6" stroke="#1e40af" stroke-width="1.5"/>
  <text x="340" y="59" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Na⁺/K⁺-ATPase</text>
  <text x="340" y="75" text-anchor="middle" fill="#dbeafe" font-size="8.8">ATP → ADP + Pᵢ</text>

  <!-- Outside -->
  <text x="340" y="21" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">EXTRACELLULAR (High Na⁺, Low K⁺)</text>
  <!-- Inside -->
  <text x="340" y="109" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">INTRACELLULAR / CYTOSOL (Low Na⁺, High K⁺)</text>

  <!-- 3 Na+ out arrow -->
  <line x1="230" y1="92" x2="230" y2="30" stroke="#dc2626" stroke-width="2.5"/>
  <polygon points="225,34 230,24 235,34" fill="#dc2626"/>
  <text x="218" y="66" text-anchor="end" fill="#991b1b" font-size="10" font-weight="700">3 Na⁺ out</text>

  <!-- 2 K+ in arrow -->
  <line x1="450" y1="26" x2="450" y2="88" stroke="#16a34a" stroke-width="2.5"/>
  <polygon points="445,84 450,94 455,84" fill="#16a34a"/>
  <text x="462" y="66" text-anchor="start" fill="#166534" font-size="10" font-weight="700">2 K⁺ in</text>
</svg>
</div>

${key('The <b>Na⁺/K⁺-ATPase</b> is an electrogenic active-transport pump: per <b>1 ATP</b> hydrolyzed, it exports <b>3 Na⁺</b> out of the cell and imports <b>2 K⁺</b> into the cell (net −1 charge inside).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Active-site metals triad (JAM CY 2019)', 'Identify the metal ion present in the active site of myoglobin, hemocyanin, and vitamin B₁₂, respectively.', '<b>Fe</b> (myoglobin, heme), <b>Cu</b> (hemocyanin, dinuclear non-heme), and <b>Co</b> (vitamin B₁₂, corrin ring).')}
${ex('2. Direct metal–carbon bond (JAM CY 2022)', 'Among the following, which biomolecule contains a direct metal–carbon bond: vitamin B₁₂, myoglobin, chlorophyll, or hemocyanin?', '<b>Vitamin B₁₂</b> (coenzyme B₁₂ / methylcobalamin) contains a direct <b>Co–C</b> σ-bond — the only classic organometallic biomolecule.')}
${ex('3. Magnetic behaviour of Hb (JAM CY 2020)', 'How do the molar magnetic susceptibilities (χₘ) of oxy-Hb and deoxy-Hb vary with temperature <i>T</i>?', '<b>Deoxy-Hb</b> is high-spin Fe(II) (<i>S</i> = 2, paramagnetic) so χₘ decreases as <i>T</i> increases (Curie law). <b>Oxy-Hb</b> is diamagnetic (<i>S</i> = 0) due to strong antiferromagnetic coupling between LS Fe(III) and O₂⁻, so χₘ is essentially zero/independent of <i>T</i>.')}
${ex('4. Free heme + O₂ in aqueous solution (JAM CY 2023)', 'When free heme in aqueous solution is exposed to dioxygen (O₂), what is the final product?', 'It undergoes irreversible autoxidation to the <b>μ-oxo Fe(III) dimer</b>, [(P)Fe<sup>III</sup>–O–Fe<sup>III</sup>(P)], rather than reversible O₂ binding.')}
${ex('5. Carboxypeptidase &amp; carbonic anhydrase (JAM CY 2018, 2023, 2025)', 'What type of metalloenzyme is carboxypeptidase A, and which metal ion is present in both carboxypeptidase A and human carbonic anhydrase?', 'Both are <b>hydrolytic / zinc metalloenzymes</b> containing a tetrahedral <b>Zn²⁺</b> (<i>d</i>¹⁰) ion at the active site.')}
${ex('6. Blue copper proteins &amp; enzyme matching (JAM CY 2016, 2021)', 'Match: (i) Cytochrome P-450, (ii) Catalase, (iii) Galactose oxidase. Also name two blue copper proteins.', '<b>Catalase:</b> 2 H₂O₂ → 2 H₂O + O₂. <b>Galactose oxidase:</b> RCH₂OH + O₂ → RCHO + H₂O₂. <b>Cytochrome P-450:</b> C–H hydroxylation. Blue copper (Type 1) proteins: <b>plastocyanin</b> and <b>azurin</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Metal mapping:</b> Fe (Hb, Mb, Hr, cyt, Fd, catalase, P-450), Cu (Hc, plastocyanin, azurin, galactose oxidase), Zn (carbonic anhydrase, carboxypeptidase A, alcohol dehydrogenase), Mg (chlorophyll), Co (B₁₂), Mo (nitrogenase).',
  '<b>Hb vs Mb:</b> Hb = tetramer, sigmoidal, cooperativity, Bohr shift right at low pH/high CO₂; Mb = monomer, hyperbolic, higher O₂ affinity.',
  '<b>Spin states:</b> Deoxy-Hb = 5-coord, domed, HS Fe²⁺ (<i>S</i> = 2, paramagnetic); Oxy-Hb = 6-coord, planar, <i>S</i> = 0 (diamagnetic).',
  '<b>Macrocycles:</b> Porphyrin (Fe, heme), Chlorin (Mg, chlorophyll), Corrin (Co, B₁₂ with direct Co–C bond).',
  '<b>Active transport &amp; drugs:</b> Na⁺/K⁺ pump = <b>3 Na⁺ out / 2 K⁺ in</b> per ATP; Cisplatin = <i>cis</i> isomer active (binds guanine N7).',
])}
{{CTA}}`
