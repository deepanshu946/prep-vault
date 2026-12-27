import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of Respiration in Plants (NCERT Class 11 Ch. 14): glycolysis (EMP pathway), fermentation, link reaction, Krebs (TCA) cycle, mitochondrial ETS (Complexes I–V), chemiosmosis, ATP balance sheet, amphibolic pathway, and respiratory quotient (RQ).',
  refs: ['NCERT Class 11 Biology Ch. 14 (Respiration in Plants)', 'NEET UG PYQs (2017–2025)'],
  scope: 'Glycolysis (EMP pathway), Fermentation (alcoholic & lactic acid), Link reaction (oxidative decarboxylation), Krebs (TCA) cycle, ETS (Complexes I–V) & chemiosmosis, Respiratory balance sheet (38/36 vs 2 ATP), Amphibolic pathway, Respiratory Quotient (RQ)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '16 MCQs (~2 per paper)'],
  ['Weightage', 'Botany — High Yield'],
  ['Top Subtopics', 'Krebs/ETS (8), Glycolysis/Ferm. (6), RQ (2)'],
  ['Common Traps', 'Complex II name, ATP used vs net gain, non-oxidative TCA step'],
])}

${MAP('Big-Picture Concept Map — Cellular Respiration', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cellular Respiration Concept Map">
  <defs>
    <marker id="rp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="50" width="110" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="65" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Glycolysis</text>
  <text x="65" y="88" text-anchor="middle" font-size="9.5" fill="#78350f">(Cytoplasm)</text>
  <text x="65" y="100" text-anchor="middle" font-size="8.5" fill="#78350f">Net 2 ATP, 2 NADH</text>

  <line x1="120" y1="65" x2="178" y2="35" stroke="#475569" stroke-width="1.5" marker-end="url(#rp-arr)"/>
  <line x1="120" y1="89" x2="178" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#rp-arr)"/>

  <rect x="180" y="10" width="135" height="50" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="247" y="31" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Fermentation</text>
  <text x="247" y="45" text-anchor="middle" font-size="9" fill="#7f1d1d">Anaerobic · Cytoplasm</text>
  <text x="247" y="56" text-anchor="middle" font-size="8.5" fill="#7f1d1d">Ethanol / Lactic acid (2 ATP)</text>

  <rect x="180" y="92" width="135" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="247" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Link Reaction</text>
  <text x="247" y="127" text-anchor="middle" font-size="9" fill="#0c4a6e">Matrix · 2 Acetyl CoA</text>
  <text x="247" y="138" text-anchor="middle" font-size="8.5" fill="#0c4a6e">2 CO2 + 2 NADH</text>

  <line x1="315" y1="117" x2="365" y2="117" stroke="#475569" stroke-width="1.5" marker-end="url(#rp-arr)"/>

  <rect x="367" y="92" width="135" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="434" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Krebs (TCA) Cycle</text>
  <text x="434" y="127" text-anchor="middle" font-size="9" fill="#14532d">Mitochondrial Matrix</text>
  <text x="434" y="138" text-anchor="middle" font-size="8.5" fill="#14532d">6 NADH, 2 FADH2, 2 GTP</text>

  <line x1="502" y1="117" x2="544" y2="85" stroke="#475569" stroke-width="1.5" marker-end="url(#rp-arr)"/>

  <rect x="546" y="45" width="124" height="64" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="608" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">ETS &amp; OxPhos</text>
  <text x="608" y="81" text-anchor="middle" font-size="9" fill="#4c1d95">Inner Mitochondrial</text>
  <text x="608" y="93" text-anchor="middle" font-size="9" fill="#4c1d95">Membrane (Complex I–V)</text>
  <text x="608" y="105" text-anchor="middle" font-size="8.5" fill="#4c1d95">Total: 38 or 36 ATP</text>
</svg>`, 'Flow of carbon and reducing equivalents (NADH + H⁺, FADH₂) from glucose (6C) to CO₂, H₂O, and ATP across cytoplasm and mitochondria.')}

<h3 data-sec="1. Overview &amp; Do Plants Breathe?">1. Overview &amp; Do Plants Breathe?</h3>
${DEF('Cellular respiration', 'The breaking of the C–C bonds of complex compounds through oxidation within the cells, leading to release of a considerable amount of energy trapped in the form of ATP.')}
${C('Plants do not have specialized respiratory organs like lungs or gills. Gaseous exchange occurs by diffusion through <b>stomata</b> (leaves/young stems) and <b>lenticels</b> (woody stems). Living cells in plants are located close to the surface, and each plant part takes care of its own gas-exchange needs. The complete combustion of glucose yields energy as heat, whereas cellular respiration releases it in <b>controlled, stepwise enzyme-catalyzed reactions</b> so energy is captured as ATP.')}
${bento(
  span(12, F('Overall Aerobic Respiration Equation', '$\\mathrm{C_6H_{12}O_6 + 6O_2 \\longrightarrow 6CO_2 + 6H_2O + Energy\\ (ATP)}$', 'Exergonic, catabolic &amp; amphibolic process'))
)}
${NCERT('ATP acts as the energy currency of the cell. The energy released by oxidation in respiration is not used directly but is used to synthesise ATP, which is broken down whenever (and wherever) energy needs to be utilised.')}

<h3 data-sec="2. Glycolysis (EMP Pathway)">2. Glycolysis (EMP Pathway)</h3>
${C('Given by <b>Gustav Embden, Otto Meyerhof, and J. Parnas</b> (hence EMP pathway). It is the <b>only process in anaerobic organisms</b> and the <b>common pathway</b> for both aerobic and anaerobic respiration. It occurs in the <b>cytoplasm</b> and requires <b>no O₂</b>. Glucose (6C) is partially oxidized to <b>2 molecules of pyruvic acid (3C)</b> in 10 enzyme-catalyzed steps.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glycolysis EMP Pathway">
  <defs>
    <marker id="rp-garr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="320" height="198" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="168" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Investment Phase (Steps 1–5) · −2 ATP</text>

  <rect x="28" y="36" width="120" height="26" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="88" y="53" text-anchor="middle" font-size="10" font-weight="600" fill="#92400e">Glucose (6C)</text>
  <line x1="88" y1="62" x2="88" y2="79" stroke="#334155" stroke-width="1.3" marker-end="url(#rp-garr)"/>
  <text x="155" y="73" font-size="8.5" fill="#dc2626" font-weight="600">ATP → ADP (Hexokinase*)</text>

  <rect x="28" y="81" width="120" height="26" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="98" text-anchor="middle" font-size="9.5" fill="#075985">Glucose-6-P (6C)</text>
  <line x1="88" y1="107" x2="88" y2="121" stroke="#334155" stroke-width="1.3" marker-end="url(#rp-garr)"/>
  <text x="155" y="117" font-size="8.5" fill="#475569">Isomerisation</text>

  <rect x="28" y="123" width="120" height="26" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="140" text-anchor="middle" font-size="9.5" fill="#075985">Fructose-6-P (6C)</text>
  <line x1="88" y1="149" x2="88" y2="165" stroke="#334155" stroke-width="1.3" marker-end="url(#rp-garr)"/>
  <text x="155" y="160" font-size="8.5" fill="#dc2626" font-weight="600">ATP → ADP (PFK*)</text>

  <rect x="20" y="167" width="136" height="28" rx="5" fill="#fed7aa" stroke="#ea580c"/>
  <text x="88" y="180" text-anchor="middle" font-size="9.5" font-weight="600" fill="#9a3412">Fructose-1,6-BP (6C)</text>
  <text x="88" y="191" text-anchor="middle" font-size="8" fill="#9a3412">Splits → 2 × PGAL (3C)</text>

  <line x1="328" y1="181" x2="352" y2="105" stroke="#334155" stroke-width="1.5" stroke-dasharray="3,2" marker-end="url(#rp-garr)"/>

  <rect x="352" y="8" width="320" height="198" rx="8" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1"/>
  <text x="512" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Pay-off Phase (×2 per glucose) · +4 ATP, +2 NADH</text>

  <rect x="372" y="36" width="130" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="437" y="53" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">2 × PGAL / G3P (3C)</text>
  <line x1="437" y1="62" x2="437" y2="79" stroke="#334155" stroke-width="1.3" marker-end="url(#rp-garr)"/>
  <text x="510" y="73" font-size="8.5" fill="#7c3aed" font-weight="600">2 NAD⁺ → 2 NADH + H⁺</text>

  <rect x="372" y="81" width="130" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="437" y="98" text-anchor="middle" font-size="9.5" fill="#166534">2 × 1,3-BPGA (3C)</text>
  <line x1="437" y1="107" x2="437" y2="121" stroke="#334155" stroke-width="1.3" marker-end="url(#rp-garr)"/>
  <text x="510" y="117" font-size="8.5" fill="#15803d" font-weight="600">2 ADP → 2 ATP (SLP)</text>

  <rect x="372" y="123" width="130" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="437" y="140" text-anchor="middle" font-size="9.5" fill="#166534">2 × 3-PGA → 2 × PEP</text>
  <line x1="437" y1="149" x2="437" y2="165" stroke="#334155" stroke-width="1.3" marker-end="url(#rp-garr)"/>
  <text x="510" y="160" font-size="8.5" fill="#15803d" font-weight="600">2 ADP → 2 ATP (PK*, SLP)</text>

  <rect x="372" y="167" width="130" height="28" rx="5" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
  <text x="437" y="185" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">2 × Pyruvic Acid (3C)</text>
</svg>
</div>

${bento(
  span(6, F('Glycolysis ATP Tally', '$\\text{Gross } 4 - \\text{Used } 2 = \\mathbf{2\\text{ net ATP}}$', 'Direct substrate-level phosphorylation (SLP)')),
  span(6, F('Reducing Equivalents', '$2\\,\\mathrm{NADH + H^+}$', 'Yields 6 ATP (malate-aspartate) or 4 ATP (glycerol-P shuttle)'))
)}
${PTS('3 Irreversible Steps of Glycolysis (*)', [
  '<b>Step 1:</b> Glucose → Glucose-6-phosphate catalyzed by <b>hexokinase</b> (uses 1 ATP).',
  '<b>Step 3:</b> Fructose-6-phosphate → Fructose-1,6-bisphosphate catalyzed by <b>phosphofructokinase (PFK)</b> (uses 1 ATP).',
  '<b>Step 10:</b> Phosphoenolpyruvate (PEP) → Pyruvic acid catalyzed by <b>pyruvate kinase</b> (generates 2 ATP per glucose).',
])}
${key('In glycolysis, <b>ATP is used at 2 steps</b> (hexokinase and PFK) and <b>synthesized at 2 steps</b> (1,3-BPGA → 3-PGA and PEP → Pyruvate, both ×2 = 4 ATP). Net gain = <b>2 ATP + 2 NADH + H⁺</b> per glucose.')}
${trap('Glycolysis does <b>not</b> release any CO₂ and does <b>not</b> consume any O₂. In plants, sucrose is first converted to glucose and fructose by <b>invertase</b> before entering glycolysis.')}

<h3 data-sec="3. Fermentation (Anaerobic Respiration)">3. Fermentation (Anaerobic Respiration)</h3>
${C('Under anaerobic conditions, pyruvic acid does not enter mitochondria. Instead, it undergoes incomplete oxidation in the cytoplasm to regenerate <b>NAD⁺</b> so glycolysis can continue.')}
${VS('Alcoholic Fermentation', 'Lactic Acid Fermentation', [
  ['Organism', 'Yeast (<i>Saccharomyces</i>)', 'Muscle cells (during vigorous exercise) &amp; lactic acid bacteria'],
  ['Key Enzymes', 'Pyruvic acid decarboxylase &amp; Alcohol dehydrogenase', 'Lactate dehydrogenase'],
  ['CO₂ Released?', '<b>Yes</b> (2 CO₂ per glucose)', '<b>No</b>'],
  ['End Product', 'Ethanol (C₂H₅OH) + CO₂', 'Lactic acid (C₃H₆O₃)'],
  ['Net ATP / Glucose', '2 ATP (from glycolysis)', '2 ATP (from glycolysis)'],
])}
${NCERT('In both lactic acid and alcohol fermentation not much energy is released; <b>less than 7 per cent</b> of the energy in glucose is released and not all of it is trapped as high energy bonds of ATP. Yeasts poison themselves to death when the concentration of alcohol reaches about <b>13 per cent</b>.')}

<h3 data-sec="4. Link Reaction &amp; Krebs (TCA) Cycle">4. Link Reaction &amp; Krebs (TCA) Cycle</h3>
${C('Under aerobic conditions, pyruvate is transported from the cytoplasm into the <b>mitochondrial matrix</b>. Before entering the Krebs cycle, it undergoes <b>oxidative decarboxylation</b> (Link reaction) catalyzed by the <b>pyruvate dehydrogenase complex</b> (requires Mg²⁺, NAD⁺, CoA-SH, TPP, lipoic acid).')}
${bento(
  span(12, F('Link Reaction (per Pyruvate, ×2 per Glucose)', '$\\mathrm{Pyruvic\\ acid + CoA + NAD^+ \\xrightarrow[Mg^{2+}]{Pyruvate\\ dehydrogenase} Acetyl\\ CoA + CO_2 + NADH + H^+}$', 'Site: Mitochondrial matrix'))
)}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Krebs TCA Cycle">
  <defs>
    <marker id="rp-karr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#166534"/>
    </marker>
  </defs>
  <circle cx="340" cy="130" r="82" fill="#f0fdf4" stroke="#16a34a" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="340" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">TCA Cycle</text>
  <text x="340" y="139" text-anchor="middle" font-size="9" fill="#166534">Matrix · per Acetyl CoA</text>
  <text x="340" y="152" text-anchor="middle" font-size="8.5" fill="#15803d">3 NADH, 1 FADH2, 1 GTP</text>

  <!-- Acetyl CoA entry -->
  <rect x="275" y="4" width="130" height="24" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="340" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#075985">Acetyl CoA (2C)</text>
  <line x1="340" y1="28" x2="340" y2="44" stroke="#0284c7" stroke-width="1.5" marker-end="url(#rp-karr)"/>

  <!-- Citrate -->
  <rect x="378" y="46" width="110" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="433" y="63" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">Citric Acid (6C)</text>

  <!-- Isocitrate -->
  <rect x="462" y="100" width="110" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="517" y="117" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">Isocitric Acid (6C)</text>
  <text x="580" y="142" font-size="8.5" fill="#7c3aed" font-weight="600">NADH + CO2</text>

  <!-- alpha-KG -->
  <rect x="442" y="162" width="128" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="506" y="179" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">α-Ketoglutarate (5C)</text>
  <text x="415" y="205" font-size="8.5" fill="#7c3aed" font-weight="600">NADH + CO2</text>

  <!-- Succinyl CoA -->
  <rect x="275" y="208" width="130" height="26" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="340" y="225" text-anchor="middle" font-size="9.5" font-weight="600" fill="#92400e">Succinyl CoA (4C)</text>
  <text x="195" y="205" font-size="8.5" fill="#15803d" font-weight="700">GTP/ATP (SLP)*</text>

  <!-- Succinate -->
  <rect x="115" y="162" width="120" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="175" y="179" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">Succinic Acid (4C)</text>
  <text x="50" y="142" font-size="8.5" fill="#dc2626" font-weight="600">FADH2 (C-II)</text>

  <!-- Malate -->
  <rect x="110" y="100" width="110" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="165" y="117" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">Malic Acid (4C)</text>
  <text x="110" y="84" font-size="8.5" fill="#7c3aed" font-weight="600">NADH + H⁺</text>

  <!-- OAA -->
  <rect x="192" y="46" width="110" height="26" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="247" y="63" text-anchor="middle" font-size="9.5" font-weight="600" fill="#991b1b">OAA (4C)</text>
</svg>
</div>

${T(['TCA Cycle Step', 'Enzymes / Co-factor', 'Carbon Change', 'Key Yield (per turn)'], [
  ['OAA + Acetyl CoA → Citrate', 'Citrate synthase', '4C + 2C → 6C', 'First stable product'],
  ['Isocitrate → α-Ketoglutarate', 'Isocitrate dehydrogenase', '6C → 5C', '<b>1 NADH + 1 CO₂</b>'],
  ['α-KG → Succinyl CoA', 'α-KG dehydrogenase', '5C → 4C', '<b>1 NADH + 1 CO₂</b>'],
  ['Succinyl CoA → Succinate', 'Succinyl-CoA synthetase', '4C → 4C', '<b>1 GTP (ATP) — SLP*</b>'],
  ['Succinate → Fumarate', 'Succinate dehydrogenase (Complex II)', '4C → 4C', '<b>1 FADH₂</b>'],
  ['Fumarate → Malate → OAA', 'Fumarase, Malate dehydrogenase', '4C → 4C', '<b>1 NADH</b>'],
])}
${trap('<b>Succinyl-CoA → Succinic acid</b> is the <b>only</b> step in the TCA cycle involving <b>substrate-level phosphorylation (SLP)</b>, generating 1 GTP (converted to 1 ATP). It does <b>NOT</b> involve oxidation of the substrate (no NAD⁺/FAD reduction)!')}

<h3 data-sec="5. Electron Transport System (ETS) &amp; Chemiosmosis">5. Electron Transport System (ETS) &amp; Chemiosmosis</h3>
${C('Located in the <b>inner mitochondrial membrane</b>. It transfers electrons from NADH + H⁺ and FADH₂ to molecular O₂ (the <b>final electron acceptor</b>), forming H₂O. As electrons pass through <b>Complexes I–IV</b>, protons (H⁺) are pumped from the <b>matrix into the intermembrane space</b>, establishing an electrochemical proton gradient (proton motive force) that drives <b>ATP synthase (Complex V)</b>.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mitochondrial ETS Complexes I to V">
  <rect x="8" y="8" width="664" height="44" rx="4" fill="#fef3c7" stroke="#fde68a"/>
  <text x="20" y="25" font-size="9.5" font-weight="700" fill="#92400e">INTERMEMBRANE SPACE (High H⁺ · Low pH)</text>

  <rect x="8" y="52" width="664" height="72" rx="4" fill="#e2e8f0" stroke="#94a3b8"/>
  <text x="660" y="138" text-anchor="end" font-size="9" font-weight="700" fill="#334155">Inner Mitochondrial Membrane</text>

  <rect x="8" y="124" width="664" height="52" rx="4" fill="#e0f2fe" stroke="#bae6fd"/>
  <text x="20" y="164" font-size="9.5" font-weight="700" fill="#075985">MITOCHONDRIAL MATRIX (Low H⁺ · High pH)</text>

  <!-- Complex I -->
  <rect x="28" y="42" width="90" height="90" rx="8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="73" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Complex I</text>
  <text x="73" y="87" text-anchor="middle" font-size="8.5" fill="#dbeafe">NADH DH</text>
  <text x="73" y="100" text-anchor="middle" font-size="8" fill="#dbeafe">FMN, Fe-S</text>
  <text x="73" y="120" text-anchor="middle" font-size="8.5" fill="#fef08a" font-weight="700">H⁺ ↑</text>

  <!-- Complex II -->
  <rect x="138" y="64" width="90" height="68" rx="8" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5"/>
  <text x="183" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Complex II</text>
  <text x="183" y="104" text-anchor="middle" font-size="8.5" fill="#e0f2fe">Succinate DH</text>
  <text x="183" y="117" text-anchor="middle" font-size="8" fill="#e0f2fe">FADH₂ (No H⁺)</text>

  <!-- UQ -->
  <circle cx="255" cy="88" r="14" fill="#f59e0b" stroke="#b45309"/>
  <text x="255" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">UQ</text>

  <!-- Complex III -->
  <rect x="290" y="42" width="92" height="90" rx="8" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
  <text x="336" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Complex III</text>
  <text x="336" y="87" text-anchor="middle" font-size="8.5" fill="#d1fae5">Cyt bc₁</text>
  <text x="336" y="120" text-anchor="middle" font-size="8.5" fill="#fef08a" font-weight="700">H⁺ ↑</text>

  <!-- Cyt c -->
  <circle cx="408" cy="54" r="14" fill="#ef4444" stroke="#b91c1c"/>
  <text x="408" y="58" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">Cyt c</text>

  <!-- Complex IV -->
  <rect x="442" y="42" width="102" height="90" rx="8" fill="#8b5cf6" stroke="#6d28d9" stroke-width="1.5"/>
  <text x="493" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Complex IV</text>
  <text x="493" y="82" text-anchor="middle" font-size="8.5" fill="#ede9fe">Cyt c oxidase</text>
  <text x="493" y="95" text-anchor="middle" font-size="8" fill="#ede9fe">Cyt a, a₃ + 2 Cu</text>
  <text x="493" y="109" text-anchor="middle" font-size="8" fill="#fef08a">½O₂ → H₂O</text>
  <text x="493" y="122" text-anchor="middle" font-size="8.5" fill="#fef08a" font-weight="700">H⁺ ↑</text>

  <!-- Complex V -->
  <rect x="572" y="48" width="84" height="40" rx="6" fill="#ec4899" stroke="#be185d" stroke-width="1.5"/>
  <text x="614" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">F₀ (Channel)</text>
  <text x="614" y="79" text-anchor="middle" font-size="8.5" fill="#fce7f3">H⁺ ↓</text>
  <circle cx="614" cy="116" r="24" fill="#db2777" stroke="#9d174d" stroke-width="1.5"/>
  <text x="614" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">F₁</text>
  <text x="614" y="125" text-anchor="middle" font-size="7.5" fill="#fce7f3">ADP → ATP</text>
</svg>
</div>

${T(['Complex', 'Name / Components', 'Action'], [
  ['Complex I', 'NADH dehydrogenase (FMN, Fe-S)', 'Oxidizes NADH + H⁺ → transfers e⁻ to UQ'],
  ['Complex II', '<b>Succinate dehydrogenase</b> (FAD, Fe-S)', 'Oxidizes FADH₂ → transfers e⁻ to UQ (does <b>not</b> pump H⁺)'],
  ['Complex III', 'Cytochrome bc₁ complex', 'Transfers e⁻ from UQH₂ to Cytochrome c'],
  ['Complex IV', 'Cytochrome c oxidase (Cyt a, a₃, 2 Cu centers)', 'Transfers e⁻ to O₂ (final acceptor) → H₂O'],
  ['Complex V', 'ATP synthase (F₀–F₁ particles)', '<b>F₀</b> = integral H⁺ channel; <b>F₁</b> = peripheral ATP synthesis site'],
])}
${key('For chemiosmosis to synthesize ATP, four components are strictly required: <b>membrane, proton pump, proton gradient, and ATP synthase</b>. According to NCERT, <b>1 NADH = 3 ATP</b> and <b>1 FADH₂ = 2 ATP</b>.')}
${trap('<b>Cytochrome c</b> is a small mobile protein attached to the <b>outer surface</b> of the inner mitochondrial membrane. It acts as a mobile carrier between <b>Complex III and Complex IV</b>.')}

<h3 data-sec="6. Respiratory Balance Sheet (ATP Tally)">6. Respiratory Balance Sheet (ATP Tally)</h3>
${C('Total net ATP produced from complete oxidation of <b>1 glucose molecule</b> assumes a sequential pathway, no intermediates withdrawn, and all NADH transferred to mitochondria.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ATP Balance Sheet Comparison">
  <text x="12" y="20" font-size="10.5" font-weight="700" fill="#0f172a">Net ATP Yield per Glucose Molecule</text>

  <text x="12" y="47" font-size="9.5" fill="#334155">Fermentation (Anaerobic)</text>
  <rect x="175" y="34" width="26" height="18" rx="3" fill="#dc2626"/>
  <text x="208" y="47" font-size="9.5" font-weight="700" fill="#991b1b">2 ATP</text>

  <text x="12" y="75" font-size="9.5" fill="#334155">Aerobic (Glycerol-P shuttle)</text>
  <rect x="175" y="62" width="430" height="18" rx="3" fill="#0284c7"/>
  <text x="612" y="75" font-size="9.5" font-weight="700" fill="#075985">36 ATP</text>

  <text x="12" y="103" font-size="9.5" fill="#334155">Aerobic (Malate-Aspartate)</text>
  <rect x="175" y="90" width="454" height="18" rx="3" fill="#16a34a"/>
  <text x="636" y="103" font-size="9.5" font-weight="700" fill="#166534">38 ATP</text>
</svg>
</div>

${T(['Stage', 'Direct ATP / GTP', 'NADH + H⁺', 'FADH₂', 'Total ATP (NCERT)'], [
  ['Glycolysis (Cytoplasm)', '2 net ATP', '2 (= 6 or 4 ATP)', '0', '8 (or 6)'],
  ['Link Reaction (×2)', '0', '2 (= 6 ATP)', '0', '6'],
  ['Krebs Cycle (×2)', '2 GTP (= 2 ATP)', '6 (= 18 ATP)', '2 (= 4 ATP)', '24'],
  ['<b>Total Aerobic</b>', '<b>4 ATP</b>', '<b>10 NADH</b>', '<b>2 FADH₂</b>', '<b>38 (or 36) ATP</b>'],
])}

<h3 data-sec="7. Amphibolic Pathway &amp; Respiratory Quotient (RQ)">7. Amphibolic Pathway &amp; Respiratory Quotient (RQ)</h3>
${C('Respiration is traditionally called catabolic, but because intermediates of the pathway are also withdrawn for <b>anabolism (synthesis)</b>, it is truly an <b>amphibolic pathway</b>. For example, <b>acetyl CoA</b> is withdrawn to synthesize fatty acids, and fats enter as glycerol (→ PGAL) and fatty acids (→ acetyl CoA).')}
${bento(
  span(12, F('Respiratory Quotient (RQ)', '$RQ = \\dfrac{\\text{Volume of } \\mathrm{CO_2} \\text{ evolved}}{\\text{Volume of } \\mathrm{O_2} \\text{ consumed}}$', 'Depends on the respiratory substrate used'))
)}
${T(['Respiratory Substrate', 'Example', 'RQ Value', 'Reason / Note'], [
  ['Carbohydrates', 'Glucose', '<b>1.0</b>', 'Equal CO₂ evolved and O₂ consumed'],
  ['Fats', 'Tripalmitin', '<b>0.7</b> (&lt; 1)', 'Low oxygen content; needs more O₂'],
  ['Proteins', 'Amino acids', '<b>0.9</b> (&lt; 1)', 'Moderate oxygen content'],
  ['Organic acids', 'Malic / Oxalic acid', '<b>&gt; 1.0</b>', 'Rich in oxygen; needs less O₂'],
  ['Anaerobic respiration', 'Fermentation', '<b>∞</b> (infinity)', 'CO₂ evolved, zero O₂ consumed'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. [NEET 2025 Q91] Complex II Name', 'The complex II of mitochondrial electron transport chain is also known as:', '<b>Succinate dehydrogenase.</b> It oxidizes succinate to fumarate in the TCA cycle and transfers electrons from FADH₂ directly to ubiquinone (UQ) without pumping protons.')}
${ex('2. [NEET 2024 Q141] Non-oxidative TCA Step', 'Identify the step in tricarboxylic acid cycle, which does not involve oxidation of substrate.', '<b>Succinyl-CoA → Succinic acid.</b> This is the only substrate-level phosphorylation (SLP) step in the TCA cycle, synthesizing 1 GTP/ATP with no reduction of NAD⁺ or FAD.')}
${ex('3. [NEET 2023 Q143] Chemiosmosis Requirements', 'Which of the following combinations is required for chemiosmosis?', '<b>Membrane, proton pump, proton gradient, and ATP synthase.</b> Protons pumped into the intermembrane space flow back through F₀–F₁ particles to drive ATP synthesis.')}
${ex('4. [NEET 2022 Q113] Glycolysis Net ATP', 'What is the net gain of ATP when each molecule of glucose is converted to two molecules of pyruvic acid?', '<b>2 ATP.</b> Four ATP are synthesized by substrate-level phosphorylation (2 × 1,3-BPGA → 3-PGA and 2 × PEP → pyruvate), while 2 ATP are consumed (hexokinase and PFK).')}
${ex('5. [NEET 2019 Q148] First Irreversible Step', 'Conversion of glucose to glucose-6-phosphate, the first irreversible reaction of glycolysis, is catalyzed by:', '<b>Hexokinase.</b> It phosphorylates glucose using 1 ATP and requires Mg²⁺ as a cofactor.')}
${ex('6. [NEET 2019 Q95] RQ of Tripalmitin', 'Respiratory Quotient (RQ) value of tripalmitin (a fat) is:', '<b>0.7.</b> Using 2(C₅₁H₉₈O₆) + 145O₂ → 102CO₂ + 98H₂O, RQ = 102/145 ≈ 0.7.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Sites:</b> Glycolysis &amp; Fermentation = cytoplasm; Link reaction &amp; TCA cycle = mitochondrial matrix; ETS &amp; OxPhos = inner mitochondrial membrane.',
  '<b>ATP tally:</b> Glycolysis = 2 net ATP + 2 NADH; Link (×2) = 2 NADH; TCA (×2) = 6 NADH + 2 FADH₂ + 2 GTP; Total = 38 (or 36) ATP vs 2 ATP in fermentation.',
  '<b>Fermentation:</b> Less than 7% of glucose energy is released; yeast dies at ~13% alcohol concentration.',
  '<b>Complex II:</b> Succinate dehydrogenase (does not pump H⁺). Final e⁻ acceptor = O₂.',
  '<b>RQ values:</b> Carb = 1.0, Protein = 0.9, Fat (tripalmitin) = 0.7, Organic acids &gt; 1, Anaerobic = ∞.',
])}
{{CTA}}`
