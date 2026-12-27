import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM BT revision of animal cell culture, hybridoma & HAT selection, transgenic animals & knockouts, stem cells, gene therapy, IVF/ET, and vaccines.',
  refs: ['Freshney — Culture of Animal Cells', 'Primrose & Twyman / Glick & Pasternak', 'NCERT Class XII Biotechnology'],
  scope: 'Animal cell culture (primary, secondary, finite/continuous cell lines, media, serum, cryopreservation, assays); Hybridoma & monoclonal antibodies (HAT selection, humanization); Transgenic animals, Cre-loxP & SCNT; Stem cells & iPSCs; Gene therapy & viral vectors; IVF & embryo transfer; Vaccines & recombinant biologics.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['Exam', 'IIT JAM BT (MCQ / MSQ / NAT)'],
  ['Weightage', 'Moderate–High (Applied Biotech)'],
  ['Core Focus', 'HAT selection, media, vectors, stem cells'],
  ['Top Traps', 'Aminopterin block, HGPRT⁻ myeloma, iPSC factors'],
])}

${MAP('Big-Picture Concept Map — Animal Biotechnology', `
<svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ab-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Animal Biotechnology</text>

  <line x1="340" y1="46" x2="340" y2="66" stroke="#475569" stroke-width="1.5"/>
  <line x1="65" y1="66" x2="615" y2="66" stroke="#475569" stroke-width="1.5"/>

  <line x1="65" y1="66" x2="65" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-arr)"/>
  <line x1="175" y1="66" x2="175" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-arr)"/>
  <line x1="285" y1="66" x2="285" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-arr)"/>
  <line x1="395" y1="66" x2="395" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-arr)"/>
  <line x1="505" y1="66" x2="505" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-arr)"/>
  <line x1="615" y1="66" x2="615" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-arr)"/>

  <rect x="14" y="84" width="102" height="72" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="65" y="106" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">Cell Culture</text>
  <text x="65" y="122" text-anchor="middle" fill="#334155" font-size="9.5">Primary &amp; Lines</text>
  <text x="65" y="136" text-anchor="middle" fill="#334155" font-size="9.5">DMEM, FBS, CO₂</text>
  <text x="65" y="149" text-anchor="middle" fill="#334155" font-size="9.5">DMSO, MTT</text>

  <rect x="124" y="84" width="102" height="72" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="175" y="106" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">Hybridoma</text>
  <text x="175" y="122" text-anchor="middle" fill="#334155" font-size="9.5">B-cell + Myeloma</text>
  <text x="175" y="136" text-anchor="middle" fill="#334155" font-size="9.5">HAT Selection</text>
  <text x="175" y="149" text-anchor="middle" fill="#334155" font-size="9.5">mAb Humanizing</text>

  <rect x="234" y="84" width="102" height="72" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="285" y="106" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">Transgenics</text>
  <text x="285" y="122" text-anchor="middle" fill="#334155" font-size="9.5">Microinjection</text>
  <text x="285" y="136" text-anchor="middle" fill="#334155" font-size="9.5">ES Knockouts</text>
  <text x="285" y="149" text-anchor="middle" fill="#334155" font-size="9.5">Cre-loxP, SCNT</text>

  <rect x="344" y="84" width="102" height="72" rx="7" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="395" y="106" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="700">Stem Cells</text>
  <text x="395" y="122" text-anchor="middle" fill="#334155" font-size="9.5">Toti/Pluri/Multi</text>
  <text x="395" y="136" text-anchor="middle" fill="#334155" font-size="9.5">ESCs &amp; Adult SCs</text>
  <text x="395" y="149" text-anchor="middle" fill="#334155" font-size="9.5">iPSCs (OSKM)</text>

  <rect x="454" y="84" width="102" height="72" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="505" y="106" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">Gene Therapy</text>
  <text x="505" y="122" text-anchor="middle" fill="#334155" font-size="9.5">Ex vs In Vivo</text>
  <text x="505" y="136" text-anchor="middle" fill="#334155" font-size="9.5">Viral Vectors</text>
  <text x="505" y="149" text-anchor="middle" fill="#334155" font-size="9.5">ADA-SCID, CAR-T</text>

  <rect x="564" y="84" width="102" height="72" rx="7" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="615" y="106" text-anchor="middle" fill="#155e75" font-size="11" font-weight="700">IVF &amp; Vaccines</text>
  <text x="615" y="122" text-anchor="middle" fill="#334155" font-size="9.5">ICSI &amp; MOET</text>
  <text x="615" y="136" text-anchor="middle" fill="#334155" font-size="9.5">Subunit / mRNA</text>
  <text x="615" y="149" text-anchor="middle" fill="#334155" font-size="9.5">CHO Biologics</text>
</svg>
`, 'Six interconnected pillars of Animal Biotechnology tested in IIT JAM BT.')}

<h3 data-sec="Animal Cell Culture & Types of Cell Lines">1. Animal Cell Culture &amp; Types of Cell Lines</h3>
${C('Animal cell culture maintains dispersed cells, tissues, or organs outside the organism under strictly controlled physicochemical conditions (<strong>37 °C</strong>, <strong>5% CO₂</strong>, <strong>pH 7.2–7.4</strong>, sterile, isotonic). Tissue disaggregation uses enzymatic digestion (<strong>trypsin</strong>, <strong>collagenase</strong>, dispase) or mechanical mincing.')}

${VS('Primary Culture vs Secondary Culture &amp; Cell Lines', [
  '<strong>Primary culture</strong> — Directly isolated from animal tissue (e.g., chick embryo fibroblasts, primary hepatocytes). Heterogeneous, diploid (2n), retains normal phenotype, slow growth.',
  '<strong>Contact inhibition</strong> — Normal adherent cells stop dividing once they form a confluent monolayer.',
  '<strong>Anchorage dependence</strong> — Most normal cells (except hematopoietic cells) must attach to a negatively charged surface (tissue-culture polystyrene, collagen, gelatin).',
  '<strong>Subculturing (passaging)</strong> — Enzymatic detachment with <strong>trypsin-EDTA</strong> (cleaves adhesion proteins; EDTA chelates Ca²⁺/Mg²⁺) initiates a <strong>secondary culture</strong> / cell line.',
], [
  '<strong>Finite cell line</strong> — Undergoes a limited number of divisions (<strong>Hayflick limit</strong>, ~20–80 population doublings due to telomere shortening) before senescence. Usually diploid.',
  '<strong>Continuous (immortalized) cell line</strong> — Acquired indefinite proliferation via spontaneous mutation, oncogenes, or viral transformation (SV40 large T, HPV E6/E7, hTERT). Often <strong>aneuploid/heteroploid</strong>, loses contact inhibition.',
  '<strong>Examples</strong>: <strong>HeLa</strong> (human cervical cancer), <strong>CHO</strong> (Chinese hamster ovary — top host for recombinant proteins), <strong>HEK293</strong> (viral vectors), <strong>Vero</strong> (monkey kidney — vaccines), <strong>BHK-21</strong>, <strong>3T3</strong>.',
])}

${bento(
  span(6, F('Doubling Time', '$t_d = \\frac{t \\ln 2}{\\ln(N_t / N_0)}$', 'Log-phase growth calculation (NAT favorite)')),
  span(6, F('Viable Cell Count', '$\\text{Viability (\\%)} = \\frac{\\text{Live (unstained)}}{\\text{Total cells}} \\times 100$', 'Trypan blue exclusion assay')),
)}

${T(['Growth Phase', 'Metabolic &amp; Growth State', 'Key Feature'], [
  ['<strong>Lag phase</strong>', 'Adaptation to fresh medium; no net division', 'Synthesizes RNA, enzymes &amp; adhesion proteins'],
  ['<strong>Log (exponential) phase</strong>', 'Constant, maximal growth rate ($\\mu = \\mu_{\\max}$)', 'Best phase for experiments, transfection &amp; freezing'],
  ['<strong>Stationary (plateau) phase</strong>', 'Growth rate = death rate; 100% confluent', 'Nutrient depletion, waste (lactate/NH₃) buildup'],
  ['<strong>Decline (death) phase</strong>', 'Net cell death via apoptosis/necrosis', 'Subculture before this stage to preserve viability'],
])}

${MAP('Animal Cell Culture Growth Curve &amp; Passaging', `
<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ab-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="65" y1="155" x2="590" y2="155" stroke="#334155" stroke-width="1.8" marker-end="url(#ab-axis)"/>
  <line x1="65" y1="155" x2="65" y2="20" stroke="#334155" stroke-width="1.8" marker-end="url(#ab-axis)"/>
  <text x="330" y="180" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="600">Time (days in culture)</text>
  <text x="24" y="90" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="600" transform="rotate(-90 24 90)">log (Viable cells / mL)</text>

  <!-- Phase shaded bands -->
  <rect x="66" y="25" width="94" height="129" fill="#f1f5f9" opacity="0.7"/>
  <rect x="160" y="25" width="165" height="129" fill="#dcfce7" opacity="0.6"/>
  <rect x="325" y="25" width="130" height="129" fill="#fef9c3" opacity="0.6"/>
  <rect x="455" y="25" width="115" height="129" fill="#fee2e2" opacity="0.6"/>

  <!-- Curve -->
  <path d="M 70 135 Q 115 134 160 128 C 215 112 260 65 325 48 C 365 44 415 44 455 48 C 495 58 530 98 565 138" fill="none" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round"/>

  <!-- Labels -->
  <text x="113" y="42" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">Lag</text>
  <text x="242" y="42" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">Log (Exponential)</text>
  <text x="390" y="42" text-anchor="middle" fill="#854d0e" font-size="10.5" font-weight="700">Stationary</text>
  <text x="512" y="42" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">Decline</text>

  <!-- Subculture arrow -->
  <circle cx="315" cy="51" r="4.5" fill="#16a34a"/>
  <line x1="315" y1="55" x2="315" y2="108" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="3,3"/>
  <text x="315" y="122" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="600">Ideal split (70–80%)</text>
</svg>
`, 'Subculture at late log phase (70–80% confluence) prevents senescence and nutrient shock.')}

<h3 data-sec="Culture Media, Serum &amp; Preservation">2. Culture Media, Serum, Assays &amp; Cryopreservation</h3>
${C('Animal culture media are far more complex than microbial media. They supply <strong>essential amino acids</strong> (including <strong>L-glutamine</strong>, which degrades spontaneously), vitamins, glucose/pyruvate, inorganic salts (Balanced Salt Solutions like <strong>HBSS, PBS, EBSS</strong>), and a buffer system (<strong>NaHCO₃ + 5% CO₂</strong> or <strong>HEPES</strong> for CO₂-independent buffering).')}

${T(['Medium / Reagent', 'Primary Use / Role', 'Key Detail'], [
  ['<strong>MEM / DMEM</strong>', 'Standard adherent mammalian cells', 'DMEM has 4× amino acids &amp; vitamins + higher glucose'],
  ['<strong>RPMI-1640</strong>', 'Suspension cells (lymphocytes, hybridomas)', 'Uses glutathione &amp; higher phosphate buffer'],
  ['<strong>Fetal Bovine Serum (FBS)</strong>', 'Supplement (5–20% v/v)', 'Supplies growth factors (PDGF, IGF), attachment factors (fibronectin), lipids, protease inhibitors &amp; carrier proteins (albumin)'],
  ['<strong>Serum-Free Media (SFM)</strong>', 'Biopharmaceutical production (CHO)', 'Chemically defined; eliminates batch variability, endotoxin &amp; prion/virus risk'],
  ['<strong>Phenol Red</strong>', 'Visual pH indicator', '<strong>Red/pink</strong> = pH 7.4; <strong>Yellow</strong> = acidic (&lt;6.8, overgrowth/contamination); <strong>Purple</strong> = alkaline (&gt;7.8)'],
  ['<strong>Penicillin / Streptomycin</strong>', 'Routine antibiotics', 'Controls bacteria; does <strong>NOT</strong> kill fungi or <em>Mycoplasma</em>'],
])}

${bento(
  span(6, DEF('Cryopreservation', 'Cells frozen in <strong>5–10% DMSO</strong> (or glycerol) in FBS using controlled slow cooling (<strong>−1 °C/min</strong>) to prevent intracellular ice crystals, then stored in liquid N₂ (<strong>−196 °C</strong>). Thaw rapidly at <strong>37 °C</strong>.')),
  span(6, DEF('Viability &amp; Proliferation Assays', '<strong>Trypan blue</strong>: dead cells turn blue (leaky membrane). <strong>MTT assay</strong>: mitochondrial dehydrogenases reduce yellow MTT to purple <strong>formazan</strong> crystals (read at 570 nm).')),
)}

${trap('<strong>Mycoplasma contamination</strong> is invisible under a standard light microscope and does not make the medium turbid! It passes through 0.22 µm filters and alters cell metabolism. Detect via <strong>DAPI/Hoechst DNA staining</strong> or <strong>PCR</strong>.')}

<h3 data-sec="Hybridoma Technology &amp; Monoclonal Antibodies">3. Hybridoma Technology &amp; Monoclonal Antibodies (mAbs)</h3>
${C('Developed by <strong>Georges Köhler and César Milstein (1975)</strong> — Nobel Prize 1984. A <strong>monoclonal antibody (mAb)</strong> is a homogeneous population of identical antibodies secreted by a single clone of B-cells, recognizing one specific <strong>epitope</strong> on an antigen.')}

${MAP('Hybridoma Production &amp; HAT Selection Workflow', `
<svg viewBox="0 0 660 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ab-harr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Step 1: B cell -->
  <rect x="12" y="14" width="128" height="48" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="76" y="34" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Spleen B-cell</text>
  <text x="76" y="50" text-anchor="middle" fill="#334155" font-size="9.5">HGPRT⁺ | Short-lived</text>

  <!-- Step 1: Myeloma -->
  <rect x="12" y="88" width="128" height="48" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="76" y="108" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">Myeloma Cell</text>
  <text x="76" y="124" text-anchor="middle" fill="#334155" font-size="9.5">HGPRT⁻, Ig⁻ | Immortal</text>

  <!-- Merge arrows to PEG -->
  <line x1="140" y1="38" x2="178" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-harr)"/>
  <line x1="140" y1="112" x2="178" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-harr)"/>

  <!-- Step 2: Fusion -->
  <rect x="180" y="48" width="110" height="54" rx="7" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="235" y="70" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="700">PEG Fusion</text>
  <text x="235" y="86" text-anchor="middle" fill="#334155" font-size="9.5">(or electrofusion)</text>

  <line x1="290" y1="75" x2="318" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-harr)"/>

  <!-- Step 3: HAT Selection -->
  <rect x="320" y="42" width="132" height="66" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="386" y="64" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">HAT Medium</text>
  <text x="386" y="79" text-anchor="middle" fill="#334155" font-size="9">B-cells die naturally</text>
  <text x="386" y="92" text-anchor="middle" fill="#334155" font-size="9">Myeloma die (HGPRT⁻)</text>
  <text x="386" y="103" text-anchor="middle" fill="#166534" font-size="9" font-weight="700">Only Hybridomas live!</text>

  <line x1="452" y1="75" x2="480" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-harr)"/>

  <!-- Step 4: Screen & Clone -->
  <rect x="482" y="48" width="164" height="54" rx="7" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="564" y="70" text-anchor="middle" fill="#155e75" font-size="10.5" font-weight="700">Screen &amp; Clone</text>
  <text x="564" y="86" text-anchor="middle" fill="#334155" font-size="9.5">ELISA → Limiting Dilution</text>
</svg>
`, 'Fusion of antibody-producing B-cell (HGPRT⁺) with immortal myeloma cell (HGPRT⁻) followed by HAT selection.')}

${C('<strong>How HAT Selection Works (High-Yield JAM Favorite):</strong> Nucleotide synthesis occurs via two pathways: the <em>de novo</em> pathway (requires tetrahydrofolate/DHFR) and the <em>salvage</em> pathway (requires <strong>HGPRT</strong> for purines and <strong>TK</strong> for pyrimidines).')}

${T(['Cell Type', 'De novo Pathway (blocked by Aminopterin)', 'Salvage Pathway (uses H &amp; T)', 'Fate in HAT Medium'], [
  ['Unfused <strong>Myeloma</strong> (HGPRT⁻)', 'Blocked', 'Blocked (lacks HGPRT)', '<strong>DIES</strong> (cannot synthesize purines)'],
  ['Unfused <strong>B-cell</strong> (HGPRT⁺)', 'Blocked', 'Active', '<strong>DIES</strong> naturally in ~1 week (mortal)'],
  ['<strong>Hybridoma</strong> (B-cell × Myeloma)', 'Blocked', '<strong>Active</strong> (HGPRT⁺ from B-cell)', '<strong>SURVIVES &amp; multiplies</strong> (immortal)'],
])}

${bento(
  span(6, F('HAT Components', '$\\text{H} = \\text{Hypoxanthine},\\; \\text{A} = \\text{Aminopterin},\\; \\text{T} = \\text{Thymidine}$', 'Aminopterin inhibits dihydrofolate reductase (DHFR)')),
  span(6, F('Humanization Ladder', '$\\text{Murine (-omab)} \\to \\text{Chimeric (-ximab)} \\to \\text{Humanized (-zumab)} \\to \\text{Human (-umab)}$', 'Reduces HAMA (human anti-mouse antibody) response')),
)}

${key('<strong>Limiting dilution</strong> plates cells at ~0.5–1 cell/well so each surviving clone originates from a single hybridoma cell, guaranteeing true monoclonality. For therapeutic mAbs, <strong>chimeric</strong> (~65% human; mouse V regions + human C regions) and <strong>humanized</strong> (~90–95% human; only mouse <strong>CDRs</strong> grafted) prevent immune rejection.')}

<h3 data-sec="Transgenic Animals, Gene Knockout &amp; Cloning">4. Transgenic Animals, Gene Knockout &amp; Cloning</h3>
${C('A <strong>transgenic animal</strong> carries a foreign gene (transgene) stably integrated into its germline genome so it is inherited by offspring. Three main methods are used: <strong>pronuclear microinjection</strong>, <strong>ES-cell mediated gene targeting</strong>, and <strong>retroviral/lentiviral infection</strong>.')}

${MAP('ES-Cell Homologous Recombination &amp; Knockout Strategy', `
<svg viewBox="0 0 650 150" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ab-tarr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="12" y="25" width="136" height="90" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="80" y="48" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">1. Targeting Vector</text>
  <rect x="26" y="60" width="32" height="20" fill="#86efac" stroke="#15803d"/>
  <text x="42" y="74" text-anchor="middle" fill="#14532d" font-size="8.5">Hom</text>
  <rect x="58" y="60" width="44" height="20" fill="#fde047" stroke="#ca8a04"/>
  <text x="80" y="74" text-anchor="middle" fill="#713f12" font-size="8.5">neoᴿ</text>
  <rect x="102" y="60" width="32" height="20" fill="#fca5a5" stroke="#b91c1c"/>
  <text x="118" y="74" text-anchor="middle" fill="#7f1d1d" font-size="8.5">TK</text>
  <text x="80" y="100" text-anchor="middle" fill="#334155" font-size="9">Electroporate ES cells</text>

  <line x1="148" y1="70" x2="174" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-tarr)"/>

  <rect x="176" y="25" width="152" height="90" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="252" y="48" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">2. Dual Selection</text>
  <text x="252" y="68" text-anchor="middle" fill="#334155" font-size="9.5">G418 (kills non-integrants)</text>
  <text x="252" y="84" text-anchor="middle" fill="#334155" font-size="9.5">Ganciclovir (kills random</text>
  <text x="252" y="98" text-anchor="middle" fill="#334155" font-size="9.5">integrants retaining TK)</text>

  <line x1="328" y1="70" x2="354" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-tarr)"/>

  <rect x="356" y="25" width="132" height="90" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="422" y="48" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">3. Chimera</text>
  <text x="422" y="70" text-anchor="middle" fill="#334155" font-size="9.5">Inject ES cells into</text>
  <text x="422" y="84" text-anchor="middle" fill="#334155" font-size="9.5">blastocyst → foster</text>
  <text x="422" y="98" text-anchor="middle" fill="#334155" font-size="9.5">mother (patchy coat)</text>

  <line x1="488" y1="70" x2="514" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-tarr)"/>

  <rect x="516" y="25" width="122" height="90" rx="7" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="577" y="48" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="700">4. Knockout</text>
  <text x="577" y="70" text-anchor="middle" fill="#334155" font-size="9.5">Mate chimeras → F₁</text>
  <text x="577" y="84" text-anchor="middle" fill="#334155" font-size="9.5">het (+/−) → intercross</text>
  <text x="577" y="98" text-anchor="middle" fill="#5b21b6" font-size="9.5" font-weight="700">F₂ KO (−/−)</text>
</svg>
`, 'Positive–negative selection isolates rare homologous recombinants (neoᴿ positive, HSV-TK negative).')}

${bento(
  span(6, DEF('Cre-loxP Conditional Knockout', '<strong>Cre recombinase</strong> (bacteriophage P1) recognizes 34 bp <strong>loxP</strong> sites. Floxed target gene is deleted only in tissues expressing Cre under a tissue-specific promoter — prevents embryonic lethality.')),
  span(6, DEF('Molecular Pharming', 'Producing human therapeutics in transgenic livestock milk: <strong>Tracy</strong> (sheep, α₁-antitrypsin for emphysema), <strong>ATryn</strong> (goat, antithrombin III), <strong>Factor IX</strong> (sheep/pig for hemophilia B).')),
)}

${DEF('SCNT (Somatic Cell Nuclear Transfer) — Dolly (1996)', 'Nucleus of an adult somatic cell (mammary epithelial cell) is fused into an <strong>enucleated unfertilized oocyte</strong> (oocyte cytoplasm reprograms nucleus), stimulated to divide, and implanted into a surrogate ewe. <em>Note:</em> Nuclear DNA is from the somatic donor; <strong>mitochondrial DNA (mtDNA)</strong> is from the enucleated oocyte donor!')}

<h3 data-sec="Stem Cells &amp; Regenerative Medicine">5. Stem Cells &amp; Regenerative Medicine</h3>
${C('Stem cells are defined by two properties: <strong>self-renewal</strong> (symmetric/asymmetric division) and <strong>potency</strong> (ability to differentiate into specialized lineages).')}

${T(['Potency Class', 'Differentiation Potential', 'Classic Examples'], [
  ['<strong>Totipotent</strong>', 'ALL embryonic + extraembryonic tissues (placenta)', 'Zygote &amp; blastomeres up to 4–8 cell stage'],
  ['<strong>Pluripotent</strong>', 'All 3 germ layers (ectoderm, mesoderm, endoderm); <em>no placenta</em>', 'Embryonic stem cells (<strong>ESCs</strong> from ICM), <strong>iPSCs</strong>'],
  ['<strong>Multipotent</strong>', 'Multiple cell types within one germ layer/lineage', 'Hematopoietic SCs (<strong>HSCs</strong>), Mesenchymal SCs (<strong>MSCs</strong>)'],
  ['<strong>Unipotent</strong>', 'Single specialized cell type', 'Spermatogonial stem cells, basal skin stem cells'],
])}

${MAP('Stem Cell Potency Hierarchy &amp; Reprogramming', `
<svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ab-sarr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="15" y="25" width="120" height="46" rx="23" fill="#1e293b"/>
  <text x="75" y="52" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Totipotent</text>

  <line x1="135" y1="48" x2="168" y2="48" stroke="#475569" stroke-width="1.6" marker-end="url(#ab-sarr)"/>

  <rect x="170" y="25" width="120" height="46" rx="23" fill="#7c3aed"/>
  <text x="230" y="52" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Pluripotent</text>

  <line x1="290" y1="48" x2="323" y2="48" stroke="#475569" stroke-width="1.6" marker-end="url(#ab-sarr)"/>

  <rect x="325" y="25" width="120" height="46" rx="23" fill="#2563eb"/>
  <text x="385" y="52" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Multipotent</text>

  <line x1="445" y1="48" x2="478" y2="48" stroke="#475569" stroke-width="1.6" marker-end="url(#ab-sarr)"/>

  <rect x="480" y="25" width="142" height="46" rx="23" fill="#0891b2"/>
  <text x="551" y="52" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Somatic (Differentiated)</text>

  <!-- Reprogramming arrow back -->
  <path d="M 551 73 Q 390 112 230 73" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#ab-sarr)"/>
  <text x="390" y="109" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">iPSC Reprogramming: Oct4, Sox2, Klf4, c-Myc (OSKM)</text>
</svg>
`, 'Yamanaka &amp; Takahashi (2006; Nobel Prize 2012) reprogrammed adult fibroblasts into iPSCs using OSKM transcription factors.')}

<h3 data-sec="Gene Therapy &amp; Delivery Vectors">6. Gene Therapy &amp; Delivery Vectors</h3>
${C('<strong>Gene therapy</strong> treats genetic disorders by delivering a functional copy of a defective gene (<em>gene augmentation</em>), silencing a mutant allele (RNAi), or directly correcting the sequence (CRISPR-Cas9). The first clinical gene therapy (1990, Ashanti DeSilva) treated <strong>ADA-SCID</strong> (adenosine deaminase deficiency) using a retroviral vector in autologous T-cells.')}

${VS('Ex Vivo vs In Vivo Gene Therapy', [
  '<strong>Ex vivo</strong>: Target cells are harvested from the patient, genetically modified in culture, expanded, and re-infused.',
  'High targeting precision and safety (screened before return).',
  'Examples: <strong>ADA-SCID</strong>, β-thalassemia, sickle cell disease, <strong>CAR-T cell therapy</strong> (anti-CD19 for B-cell leukemia).',
], [
  '<strong>In vivo</strong>: Vector is delivered directly into the patient (IV, intramuscular, aerosol, subretinal).',
  'Used when target cells cannot be easily harvested (neurons, liver, lung, retina).',
  'Examples: <strong>Luxturna</strong> (AAV, retinal dystrophy), <strong>Zolgensma</strong> (AAV9, spinal muscular atrophy), hemophilia A/B.',
])}

${MATRIX(['Vector', 'Genome', 'Integration?', 'Insert Capacity', 'Key Feature / Limitation'], [
  ['<strong>Retrovirus</strong> (MMLV)', 'ssRNA', 'Yes (random)', '~8 kb', 'Dividing cells only; risk of insertional mutagenesis'],
  ['<strong>Lentivirus</strong> (HIV-derived)', 'ssRNA', 'Yes', '~8–10 kb', 'Dividing &amp; <strong>non-dividing</strong> cells; ideal for HSCs/CAR-T'],
  ['<strong>Adenovirus</strong>', 'dsDNA', 'No (episomal)', '~8–36 kb', 'High immunogenicity; transient expression'],
  ['<strong>AAV</strong> (Adeno-associated)', 'ssDNA', 'No (episomal)', '<strong>~4.7 kb</strong>', 'Safest, low immunogenicity, tissue-specific serotypes'],
  ['<strong>Non-viral</strong> (liposomes)', 'Plasmid DNA', 'No', 'Large', 'Low toxicity, low efficiency; e.g., cationic lipids'],
])}

<h3 data-sec="IVF, Embryo Transfer &amp; Vaccines">7. IVF, Embryo Transfer &amp; Vaccines</h3>
${NCERT('In NCERT Class XII, <strong>IVF-ET</strong> (In Vitro Fertilization followed by Embryo Transfer) involves <strong>superovulation</strong> (FSH/hCG), oocyte retrieval, sperm <strong>capacitation</strong>, fertilization in vitro, and transfer: <strong>ZIFT</strong> (zygote/≤8-cell stage into Fallopian tube) or <strong>IUT</strong> (&gt;8-cell/blastocyst into uterus). For severe male infertility, <strong>ICSI</strong> (intracytoplasmic sperm injection) injects a single sperm directly into the oocyte.')}

${MAP('IVF &amp; Embryo Transfer Pipeline', `
<svg viewBox="0 0 650 96" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ab-varr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="20" width="108" height="50" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="64" y="42" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">Superovulation</text>
  <text x="64" y="57" text-anchor="middle" fill="#334155" font-size="9">FSH + hCG</text>

  <line x1="118" y1="45" x2="138" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-varr)"/>

  <rect x="140" y="20" width="108" height="50" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="194" y="42" text-anchor="middle" fill="#92400e" font-size="10" font-weight="700">Oocyte Pickup</text>
  <text x="194" y="57" text-anchor="middle" fill="#334155" font-size="9">+ Capacitation</text>

  <line x1="248" y1="45" x2="268" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-varr)"/>

  <rect x="270" y="20" width="108" height="50" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="324" y="42" text-anchor="middle" fill="#166534" font-size="10" font-weight="700">IVF / ICSI</text>
  <text x="324" y="57" text-anchor="middle" fill="#334155" font-size="9">Fertilization</text>

  <line x1="378" y1="45" x2="398" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-varr)"/>

  <rect x="400" y="20" width="110" height="50" rx="7" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="455" y="42" text-anchor="middle" fill="#5b21b6" font-size="10" font-weight="700">Embryo Culture</text>
  <text x="455" y="57" text-anchor="middle" fill="#334155" font-size="9">8-cell / Blastocyst</text>

  <line x1="510" y1="45" x2="530" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#ab-varr)"/>

  <rect x="532" y="20" width="108" height="50" rx="7" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="586" y="42" text-anchor="middle" fill="#155e75" font-size="10" font-weight="700">Transfer</text>
  <text x="586" y="57" text-anchor="middle" fill="#334155" font-size="9">ZIFT / IUT / MOET</text>
</svg>
`, 'MOET (Multiple Ovulation Embryo Transfer) applies the same principle to rapidly multiply elite livestock herds.')}

${T(['Vaccine Type', 'Composition / Principle', 'Examples &amp; Key Note'], [
  ['<strong>Live Attenuated</strong>', 'Weakened living pathogen', 'OPV (Sabin), MMR, BCG — strong humoral + cell-mediated immunity'],
  ['<strong>Inactivated (Killed)</strong>', 'Heat/formalin-killed pathogen', 'IPV (Salk), rabies, Hep A — safer, usually needs boosters'],
  ['<strong>Toxoid</strong>', 'Inactivated bacterial exotoxin', 'Tetanus (TT), Diphtheria — protects against toxin, not infection'],
  ['<strong>Recombinant Subunit</strong>', 'Purified antigen made in yeast/CHO', '<strong>Hepatitis B (HBsAg)</strong> in yeast, HPV (L1 VLPs)'],
  ['<strong>mRNA / Viral Vector</strong>', 'Genetic code for antigen (in LNP / Adeno)', 'COVID-19 mRNA (BNT162b2/mRNA-1273), ChAdOx1 — rapid design'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. HAT Selection Logic (MCQ)',
  'During hybridoma production, why do unfused myeloma cells die in HAT medium?',
  '<strong>Answer:</strong> Myeloma cells used for fusion are <strong>HGPRT⁻</strong>. In HAT medium, <strong>aminopterin</strong> blocks the <em>de novo</em> nucleotide synthesis pathway (inhibiting DHFR). Because myeloma cells lack HGPRT, they cannot use hypoxanthine via the <em>salvage</em> pathway either, so they cannot synthesize purines and die.')}

${ex('2. Animal Cell Growth &amp; Doubling Time (NAT)',
  'An exponentially growing CHO cell culture starts at $2 \\times 10^5$ cells/mL and reaches $1.6 \\times 10^6$ cells/mL after 48 hours. Calculate the doubling time $t_d$ (in hours).',
  '<strong>Solution:</strong> Ratio $N_t / N_0 = 1.6 \\times 10^6 / 2 \\times 10^5 = 8 = 2^3$. That is <strong>3 doublings</strong> in 48 hours. Therefore $t_d = 48 / 3 = \\mathbf{16\\text{ hours}}$.')}

${ex('3. Viral Vector Selection (MCQ)',
  'Which viral vector is best suited for stable, long-term gene integration into <em>non-dividing</em> human hematopoietic stem cells (HSCs)?',
  '<strong>Answer:</strong> <strong>Lentivirus</strong>. Unlike classical retroviruses (which require nuclear envelope breakdown during mitosis), lentiviruses can transduce both dividing and non-dividing cells and integrate stably into the genome.')}

${ex('4. Monoclonal Antibody Humanization (MCQ)',
  'A therapeutic mAb contains human constant and framework regions with only the mouse complementarity-determining regions (CDRs) grafted onto it. This antibody is classified as:',
  '<strong>Answer:</strong> <strong>Humanized antibody</strong> (suffix <strong>-zumab</strong>, ~90–95% human). Chimeric antibodies (-ximab) keep the entire mouse variable (V) region (~65% human).')}

${ex('5. SCNT Genetics (MCQ)',
  'Dolly the sheep was created by transferring the nucleus of a Finn Dorset mammary cell into an enucleated oocyte from a Scottish Blackface ewe. Where does Dolly’s mitochondrial DNA originate?',
  '<strong>Answer:</strong> From the <strong>Scottish Blackface ewe</strong> (the oocyte donor). Nuclear DNA comes from the somatic donor (Finn Dorset), while cytoplasmic organelles including mitochondria come from the enucleated oocyte.')}

${ex('6. Recombinant Protein Host (MSQ)',
  'Why are CHO (Chinese Hamster Ovary) cells preferred over <em>E. coli</em> for producing human erythropoietin (EPO) and monoclonal antibodies?',
  '<strong>Answer:</strong> CHO cells perform proper <strong>mammalian post-translational modifications</strong> — especially complex <strong>N- and O-linked glycosylation</strong>, correct disulfide bond formation, and protein folding — which are required for biological activity, stability, and reduced immunogenicity.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the IIT JAM BT hall', [
  '<strong>Cell culture essentials:</strong> 37 °C, 5% CO₂, pH 7.2–7.4, trypsin-EDTA for passaging, 5–10% DMSO in LN₂ (−196 °C) for freezing.',
  '<strong>Phenol red:</strong> Yellow = acidic (overgrowth/contamination); purple = alkaline; red = neutral (~7.4).',
  '<strong>HAT medium:</strong> Hypoxanthine (salvage purine), <strong>Aminopterin</strong> (blocks <em>de novo</em> DHFR), Thymidine (salvage pyrimidine). Myeloma is <strong>HGPRT⁻</strong>.',
  '<strong>mAb suffixes:</strong> -omab (murine), -ximab (chimeric), -zumab (humanized, CDR-grafted), -umab (fully human).',
  '<strong>iPSC factors (Yamanaka):</strong> <strong>Oct4, Sox2, Klf4, c-Myc (OSKM)</strong>.',
  '<strong>Gene targeting:</strong> <strong>neoᴿ</strong> = positive selection (G418); <strong>HSV-TK</strong> = negative selection (ganciclovir).',
  '<strong>Viral vectors:</strong> Retrovirus = dividing only; Lentivirus = dividing + non-dividing; AAV = smallest (~4.7 kb), safest, episomal.',
  '<strong>Host choice:</strong> <strong>CHO</strong> cells for glycosylated human biologics (EPO, tPA, mAbs); yeast for HBsAg subunit vaccine.',
])}
{{CTA}}`
