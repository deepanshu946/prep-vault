import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of Microbes in Human Welfare: household products, industrial fermentation & bioactive molecules, sewage treatment (BOD & activated sludge), biogas, biocontrol agents, and biofertilisers.',
  refs: ['NCERT Class 12 Biology, Ch. 8 (Microbes in Human Welfare)', 'NEET UG 2017–2025 Official PYQs (22 tagged)'],
  scope: 'Household products (LAB, dough, toddy, cheese) · Industrial products (beverages, antibiotics, organic acids, enzymes, bioactive molecules) · Sewage treatment & BOD · Biogas production · Biocontrol agents · Biofertilisers',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '22 (2017–2025) · ~2–3 Qs/yr'],
  ['Weightage', 'High-yield Botany · 8–12 marks'],
  ['Focus', 'Match-the-following: Microbe ↔ Product (10+ PYQs)'],
  ['Traps', 'Distilled vs non-distilled · Non-N₂ fixers · Activated sludge'],
])}

${MAP('Big-Picture Concept Map: Microbes in Human Welfare', `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="mb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">MICROBES IN HUMAN WELFARE</text>

  <line x1="270" y1="46" x2="75" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#mb-arr)"/>
  <line x1="305" y1="46" x2="205" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#mb-arr)"/>
  <line x1="340" y1="46" x2="340" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#mb-arr)"/>
  <line x1="375" y1="46" x2="475" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#mb-arr)"/>
  <line x1="410" y1="46" x2="605" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#mb-arr)"/>

  <rect x="12" y="84" width="126" height="86" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="75" y="103" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">1. Household</text>
  <text x="75" y="121" text-anchor="middle" fill="#334155" font-size="9.5">LAB → Curd (Vit B12)</text>
  <text x="75" y="136" text-anchor="middle" fill="#334155" font-size="9.5">Yeast → Bread, Idli</text>
  <text x="75" y="151" text-anchor="middle" fill="#334155" font-size="9.5">Swiss / Roquefort cheese</text>
  <text x="75" y="164" text-anchor="middle" fill="#64748b" font-size="8.5">Toddy (palm sap)</text>

  <rect x="144" y="84" width="122" height="86" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="205" y="103" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">2. Industrial</text>
  <text x="205" y="121" text-anchor="middle" fill="#334155" font-size="9.5">Beverages &amp; Ethanol</text>
  <text x="205" y="136" text-anchor="middle" fill="#334155" font-size="9.5">Antibiotics (Penicillin)</text>
  <text x="205" y="151" text-anchor="middle" fill="#334155" font-size="9.5">Organic Acids &amp; Enzymes</text>
  <text x="205" y="164" text-anchor="middle" fill="#64748b" font-size="8.5">Bioactive Molecules</text>

  <rect x="272" y="84" width="136" height="86" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="340" y="103" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">3. Sewage &amp; Biogas</text>
  <text x="340" y="121" text-anchor="middle" fill="#334155" font-size="9.5">1° Physical settling</text>
  <text x="340" y="136" text-anchor="middle" fill="#334155" font-size="9.5">2° Flocs &amp; BOD drop</text>
  <text x="340" y="151" text-anchor="middle" fill="#334155" font-size="9.5">Anaerobic digester</text>
  <text x="340" y="164" text-anchor="middle" fill="#64748b" font-size="8.5">Methanobacterium → CH₄</text>

  <rect x="414" y="84" width="122" height="86" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="475" y="103" text-anchor="middle" fill="#be185d" font-size="11" font-weight="700">4. Biocontrol</text>
  <text x="475" y="121" text-anchor="middle" fill="#334155" font-size="9.5">Bt (caterpillars)</text>
  <text x="475" y="136" text-anchor="middle" fill="#334155" font-size="9.5">Trichoderma (root fungi)</text>
  <text x="475" y="151" text-anchor="middle" fill="#334155" font-size="9.5">Baculovirus (NPV)</text>
  <text x="475" y="164" text-anchor="middle" fill="#64748b" font-size="8.5">IPM · narrow spectrum</text>

  <rect x="542" y="84" width="126" height="86" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="605" y="103" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">5. Biofertilisers</text>
  <text x="605" y="121" text-anchor="middle" fill="#334155" font-size="9.5">Rhizobium (legumes)</text>
  <text x="605" y="136" text-anchor="middle" fill="#334155" font-size="9.5">Azospirillum / Azotobacter</text>
  <text x="605" y="151" text-anchor="middle" fill="#334155" font-size="9.5">Mycorrhiza (Glomus → P)</text>
  <text x="605" y="164" text-anchor="middle" fill="#64748b" font-size="8.5">Cyanobacteria (paddy)</text>
</svg>`, 'Five NCERT pillars of Microbes in Human Welfare. NEET asks direct match-the-following questions across pillars 2, 4, and 5 every year.')}

<h3 data-sec="Household Products">1. Microbes in Household Products</h3>
${C('Microbes are omnipresent — in soil, water, air, inside our bodies, and even in extreme habitats (thermal vents at 100 °C, acidic soil, deep snow). They are grown on nutritive media to form visible <b>colonies</b>. In everyday kitchens, beneficial bacteria and fungi convert raw food substrates into fermented products with enhanced nutrition, flavour, and texture.')}

<div class="svg-wrap" style="margin:10px 0">
<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="8" y="10" width="156" height="106" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="86" y="30" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Milk → Curd</text>
  <rect x="22" y="40" width="128" height="22" rx="4" fill="#dbeafe"/>
  <text x="86" y="55" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="600">Lactobacillus (LAB)</text>
  <text x="86" y="76" text-anchor="middle" fill="#334155" font-size="9">Produces lactic acid</text>
  <text x="86" y="90" text-anchor="middle" fill="#334155" font-size="9">Coagulates casein</text>
  <text x="86" y="104" text-anchor="middle" fill="#047857" font-size="9" font-weight="600">↑ Vitamin B12</text>

  <rect x="176" y="10" width="156" height="106" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="254" y="30" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Dough → Bread / Idli</text>
  <rect x="190" y="40" width="128" height="22" rx="4" fill="#fef3c7"/>
  <text x="254" y="55" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="600">Saccharomyces cerevisiae</text>
  <text x="254" y="76" text-anchor="middle" fill="#334155" font-size="9">Baker's yeast (bread)</text>
  <text x="254" y="90" text-anchor="middle" fill="#334155" font-size="9">Bacteria (dosa/idli)</text>
  <text x="254" y="104" text-anchor="middle" fill="#b45309" font-size="9" font-weight="600">Puffed: CO₂ release</text>

  <rect x="344" y="10" width="156" height="106" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="422" y="30" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Swiss Cheese</text>
  <rect x="358" y="40" width="128" height="22" rx="4" fill="#dcfce7"/>
  <text x="422" y="55" text-anchor="middle" fill="#15803d" font-size="9" font-weight="600">P. sharmanii (bacterium)</text>
  <text x="422" y="76" text-anchor="middle" fill="#334155" font-size="9">Large holes in cheese</text>
  <text x="422" y="90" text-anchor="middle" fill="#334155" font-size="9">Due to large amount of</text>
  <text x="422" y="104" text-anchor="middle" fill="#15803d" font-size="9" font-weight="600">CO₂ production</text>

  <rect x="512" y="10" width="160" height="106" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="592" y="30" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Roquefort Cheese</text>
  <rect x="526" y="40" width="132" height="22" rx="4" fill="#ede9fe"/>
  <text x="592" y="55" text-anchor="middle" fill="#6d28d9" font-size="9" font-weight="600">Specific Fungi (ripening)</text>
  <text x="592" y="76" text-anchor="middle" fill="#334155" font-size="9">Grown directly on cheese</text>
  <text x="592" y="90" text-anchor="middle" fill="#334155" font-size="9">Gives characteristic</text>
  <text x="592" y="104" text-anchor="middle" fill="#6d28d9" font-size="9" font-weight="600">particular flavour</text>
</svg>
</div>

${T(
  ['Household Product', 'Microbe Involved', 'Type', 'Key Mechanism / NCERT Fact'],
  [
    ['<b>Curd</b> (from milk)', '<i>Lactobacillus</i> / Lactic Acid Bacteria (LAB)', 'Bacterium', 'Produces lactic acid that coagulates & partially digests milk proteins (casein). Increases <b>Vitamin B₁₂</b>. Checks disease-causing microbes in stomach.'],
    ['<b>Dosa &amp; Idli dough</b>', 'Bacteria (natural fermentation)', 'Bacteria', 'Puffed-up appearance is due to production of <b>CO₂ gas</b>.'],
    ['<b>Bread dough</b>', '<i>Saccharomyces cerevisiae</i> (Baker’s yeast)', 'Fungus (yeast)', 'Ferments sugars releasing CO₂, making bread soft and spongy.'],
    ['<b>Toddy</b> (S. India drink)', 'Fermentation of sap from <b>palms</b>', 'Microbes', 'Traditional drink made by fermenting palm sap.'],
    ['<b>Swiss cheese</b>', '<i>Propionibacterium sharmanii</i>', 'Bacterium', 'Large holes due to production of a large amount of <b>CO₂</b>.'],
    ['<b>Roquefort cheese</b>', 'Specific <b>fungi</b> (<i>Penicillium roqueforti</i>)', 'Fungus', 'Ripened by growing specific fungi on them to impart a particular flavour.'],
    ['<b>Fermented fish, soyabean, bamboo-shoots</b>', 'Local fermenting microbes', 'Bacteria / fungi', 'Traditional fermented foods cited by NCERT.'],
  ]
)}

${NCERT('In our stomach, Lactic Acid Bacteria (LAB) play a very beneficial role in checking disease-causing microbes. A small amount of curd added to fresh milk as inoculum contains millions of LAB.')}
${trap('<b>NEET 2025 trap:</b> <i>Aspergillus niger</i> (citric acid) and <i>Trichoderma polysporum</i> (cyclosporin A) are <b>industrial</b> microbes, NOT household microbes. Only LAB, <i>Saccharomyces cerevisiae</i>, and <i>Propionibacterium sharmanii</i> (among the 5 options) are household!')}

<h3 data-sec="Industrial Products">2. Microbes in Industrial Products</h3>
${C('Large-scale industrial synthesis requires growing microbes in massive vessels called <b>fermentors</b>. Four major categories are tested: <b>fermented beverages</b>, <b>antibiotics</b>, <b>chemicals/organic acids &amp; enzymes</b>, and <b>bioactive molecules</b>.')}

${VS(
  'Non-Distilled Beverages',
  ['<b>Wine</b> &amp; <b>Beer</b>', 'Produced <b>without distillation</b>', 'Lower alcohol content', 'Yeasts die when alcohol reaches ~13%'],
  'Distilled Beverages',
  ['<b>Whisky, Brandy, Rum</b>', 'Produced <b>by distillation</b> of fermented broth', 'Higher alcohol content', 'Distillation concentrates ethanol past yeast tolerance']
)}

${bento(
  span(6, F('Alcoholic Fermentation', '$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{S. cerevisiae}} 2\\,\\text{C}_2\\text{H}_5\\text{OH} + 2\\,\\text{CO}_2$', 'Same yeast = Baker’s yeast & Brewer’s yeast')),
  span(6, F('Penicillin Discovery', '$\\text{Fleming} \\to \\text{Chain & Florey (1945 Nobel)}$', 'From Penicillium notatum; killed Staphylococci')),
)}

<div class="svg-wrap" style="margin:10px 0">
<svg viewBox="0 0 680 124" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <text x="340" y="18" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">High-Yield Bioactive Molecules &amp; Clinical Targets (Direct NCERT)</text>

  <rect x="12" y="30" width="208" height="84" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="116" y="49" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">Streptokinase</text>
  <text x="116" y="65" text-anchor="middle" fill="#334155" font-size="9.5">Source: Streptococcus (bacterium)</text>
  <text x="116" y="80" text-anchor="middle" fill="#334155" font-size="9">Modified by genetic engineering</text>
  <rect x="34" y="88" width="164" height="19" rx="4" fill="#fee2e2"/>
  <text x="116" y="101" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="700">“Clot Buster” (MI patients)</text>

  <rect x="236" y="30" width="208" height="84" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="340" y="49" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Cyclosporin A</text>
  <text x="340" y="65" text-anchor="middle" fill="#334155" font-size="9.5">Source: Trichoderma polysporum</text>
  <text x="340" y="80" text-anchor="middle" fill="#334155" font-size="9">(Fungus)</text>
  <rect x="256" y="88" width="168" height="19" rx="4" fill="#dbeafe"/>
  <text x="340" y="101" text-anchor="middle" fill="#1e40af" font-size="9" font-weight="700">Immunosuppressive (transplant)</text>

  <rect x="460" y="30" width="208" height="84" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="564" y="49" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">Statins</text>
  <text x="564" y="65" text-anchor="middle" fill="#334155" font-size="9.5">Source: Monascus purpureus</text>
  <text x="564" y="80" text-anchor="middle" fill="#334155" font-size="9">(Yeast · competitive inhibition)</text>
  <rect x="476" y="88" width="176" height="19" rx="4" fill="#d1fae5"/>
  <text x="564" y="101" text-anchor="middle" fill="#065f46" font-size="9" font-weight="700">Blood-cholesterol lowering</text>
</svg>
</div>

<h3 data-sec="NCERT Microbe-Product Table">3. NCERT Exact Microbe–Product Master Table</h3>
${MATRIX(
  ['Product', 'Microbe (Exact NCERT Name)', 'Group', 'Function / Clinical Use'],
  [
    ['<b>Citric acid</b>', '<i>Aspergillus niger</i>', 'Fungus', 'Food &amp; beverage acidulant'],
    ['<b>Acetic acid</b>', '<i>Acetobacter aceti</i>', 'Bacterium', 'Vinegar production'],
    ['<b>Butyric acid</b>', '<i>Clostridium butylicum</i>', 'Bacterium', 'Industrial organic acid'],
    ['<b>Lactic acid</b>', '<i>Lactobacillus</i>', 'Bacterium', 'Curd &amp; food preservation'],
    ['<b>Ethanol</b>', '<i>Saccharomyces cerevisiae</i>', 'Fungus (yeast)', 'Commercial alcohol &amp; beverages'],
    ['<b>Lipases</b>', 'Fungi / bacteria', 'Enzyme', 'Detergent formulations; remove oily stains'],
    ['<b>Pectinases &amp; Proteases</b>', 'Fungi / bacteria', 'Enzymes', 'Clarify bottled fruit juices (clearer than homemade)'],
    ['<b>Streptokinase</b>', '<i>Streptococcus</i> sp.', 'Bacterium', '<b>Clot buster</b> for myocardial infarction patients'],
    ['<b>Cyclosporin A</b>', '<i>Trichoderma polysporum</i>', 'Fungus', '<b>Immunosuppressive</b> agent in organ transplants'],
    ['<b>Statins</b>', '<i>Monascus purpureus</i>', 'Fungus (yeast)', '<b>Blood-cholesterol lowering</b> (competitively inhibits enzyme for cholesterol synthesis)'],
    ['<b>Penicillin</b>', '<i>Penicillium notatum</i>', 'Fungus', 'First antibiotic discovered (Alexander Fleming)'],
  ]
)}

${key('<b>Antibiotics (“against life”):</b> Used to treat deadly diseases such as plague, whooping cough (<i>kali khansi</i>), diphtheria (<i>gal ghotu</i>), and leprosy (<i>kusht rog</i>). <b>Ernst Chain</b> &amp; <b>Howard Florey</b> established its full potential for treating American soldiers wounded in WWII (Nobel Prize 1945 with Fleming).')}
${trap('Do NOT confuse <i>Trichoderma polysporum</i> (fungus → <b>cyclosporin A</b>) with <i>Trichoderma</i> as a biocontrol agent against plant root pathogens — both are NCERT facts, often mixed in MCQs!')}

<h3 data-sec="Sewage Treatment & BOD">4. Microbes in Sewage Treatment (STP)</h3>
${C('Municipal waste-water (<b>sewage</b>) contains large amounts of organic matter and pathogenic microbes. Before discharging into rivers or streams, it is treated in <b>Sewage Treatment Plants (STPs)</b> using heterotrophic microbes in two main stages: <b>Primary (physical)</b> and <b>Secondary (biological)</b>.')}

<div class="svg-wrap" style="margin:10px 0">
<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="mb-stp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="90" height="52" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
  <text x="53" y="42" text-anchor="middle" fill="#1e293b" font-size="10" font-weight="700">Raw Sewage</text>
  <text x="53" y="56" text-anchor="middle" fill="#475569" font-size="8.5">High BOD</text>

  <line x1="98" y1="46" x2="118" y2="46" stroke="#334155" stroke-width="1.5" marker-end="url(#mb-stp)"/>

  <rect x="120" y="14" width="118" height="64" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="179" y="32" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700">1° Primary (Physical)</text>
  <text x="179" y="47" text-anchor="middle" fill="#334155" font-size="8.5">Sequential filtration</text>
  <text x="179" y="60" text-anchor="middle" fill="#334155" font-size="8.5">+ Sedimentation</text>
  <text x="179" y="72" text-anchor="middle" fill="#64748b" font-size="8">Removes grit &amp; debris</text>

  <line x1="179" y1="78" x2="179" y2="96" stroke="#334155" stroke-width="1.3" marker-end="url(#mb-stp)"/>
  <rect x="128" y="98" width="102" height="28" rx="4" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="179" y="116" text-anchor="middle" fill="#475569" font-size="9" font-weight="600">Primary Sludge</text>

  <line x1="238" y1="46" x2="258" y2="46" stroke="#334155" stroke-width="1.5" marker-end="url(#mb-stp)"/>

  <rect x="260" y="14" width="132" height="64" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="326" y="32" text-anchor="middle" fill="#047857" font-size="10" font-weight="700">2° Aeration Tank</text>
  <text x="326" y="47" text-anchor="middle" fill="#334155" font-size="8.5">Air pumped + agitated</text>
  <text x="326" y="60" text-anchor="middle" fill="#334155" font-size="8.5">Aerobic FLOCS grow</text>
  <text x="326" y="72" text-anchor="middle" fill="#047857" font-size="8" font-weight="600">BOD drops sharply</text>

  <line x1="392" y1="46" x2="412" y2="46" stroke="#334155" stroke-width="1.5" marker-end="url(#mb-stp)"/>

  <rect x="414" y="14" width="122" height="64" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="475" y="32" text-anchor="middle" fill="#b45309" font-size="10" font-weight="700">Settling Tank</text>
  <text x="475" y="47" text-anchor="middle" fill="#334155" font-size="8.5">Flocs settle down</text>
  <text x="475" y="60" text-anchor="middle" fill="#334155" font-size="8.5">Activated Sludge</text>
  <text x="475" y="72" text-anchor="middle" fill="#b45309" font-size="8">Small part → Inoculum</text>

  <line x1="536" y1="46" x2="556" y2="46" stroke="#334155" stroke-width="1.5" marker-end="url(#mb-stp)"/>
  <rect x="558" y="20" width="112" height="52" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="614" y="42" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">Water Body</text>
  <text x="614" y="56" text-anchor="middle" fill="#1d4ed8" font-size="8.5">Low BOD effluent</text>

  <line x1="475" y1="78" x2="475" y2="96" stroke="#334155" stroke-width="1.3" marker-end="url(#mb-stp)"/>
  <rect x="366" y="98" width="218" height="38" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="475" y="114" text-anchor="middle" fill="#be185d" font-size="9.5" font-weight="700">Anaerobic Sludge Digester</text>
  <text x="475" y="128" text-anchor="middle" fill="#334155" font-size="8.5">Anaerobic bacteria digest flocs → CH₄ + H₂S + CO₂ (Biogas)</text>

  <path d="M 414 68 L 326 68 L 326 78" fill="none" stroke="#d97706" stroke-width="1" stroke-dasharray="3,2"/>
</svg>
</div>

${DEF('BOD (Biochemical Oxygen Demand)', 'The amount of oxygen that would be consumed if all the organic matter in <b>1 litre of water</b> were oxidised by bacteria. Greater the BOD of waste water, more is its <b>polluting potential</b>.')}

<div class="svg-wrap" style="margin:10px 0">
<svg viewBox="0 0 680 132" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <text x="340" y="16" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">BOD vs Dissolved Oxygen (DO) During Sewage Discharge / Treatment</text>
  <line x1="70" y1="108" x2="620" y2="108" stroke="#334155" stroke-width="1.5"/>
  <line x1="70" y1="108" x2="70" y2="26" stroke="#334155" stroke-width="1.5"/>
  <text x="345" y="125" text-anchor="middle" fill="#475569" font-size="9.5">Time / Direction of River Flow (→)</text>
  <text x="26" y="68" text-anchor="middle" fill="#475569" font-size="9.5" transform="rotate(-90 26 68)">Concentration</text>

  <path d="M 75 94 L 145 94 L 175 34 C 240 42, 340 82, 595 96" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <path d="M 75 38 L 145 38 L 175 92 C 240 84, 340 46, 595 36" fill="none" stroke="#2563eb" stroke-width="2.4"/>

  <line x1="165" y1="26" x2="165" y2="108" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="165" y="24" text-anchor="middle" fill="#475569" font-size="8.5">Sewage Discharge</text>

  <text x="235" y="42" fill="#dc2626" font-size="9.5" font-weight="700">BOD (polluting potential)</text>
  <text x="235" y="96" fill="#2563eb" font-size="9.5" font-weight="700">Dissolved Oxygen (DO)</text>
  <text x="485" y="54" fill="#15803d" font-size="9" font-weight="600">Clean water restored</text>
</svg>
</div>

${STEPS([
  ['<b>Primary Treatment (Physical):</b> Removes floating debris by <b>sequential filtration</b>, then removes grit (soil &amp; small pebbles) by <b>sedimentation</b>. Settled solids = <b>primary sludge</b>; supernatant = <b>effluent</b>.'],
  ['<b>Secondary Treatment (Biological):</b> Primary effluent enters large <b>aeration tanks</b> with constant mechanical agitation and air pumped in. Useful aerobic microbes grow into <b>flocs</b> (masses of bacteria associated with fungal filaments to form mesh-like structures), consuming organic matter and drastically reducing <b>BOD</b>.'],
  ['<b>Settling Tank:</b> Once BOD drops significantly, effluent passes to a settling tank where bacterial flocs sediment to form <b>activated sludge</b>. A small fraction is pumped back into the aeration tank as <b>inoculum</b>.'],
  ['<b>Anaerobic Sludge Digester:</b> The remaining major part of <b>activated sludge</b> is pumped into large anaerobic tanks. Anaerobic bacteria digest the bacteria &amp; fungi in the sludge, releasing a mixture of gases: <b>methane (CH₄), hydrogen sulphide (H₂S), and carbon dioxide (CO₂)</b> — this is <b>biogas</b>.'],
])}

${NCERT('The Ministry of Environment and Forests has initiated <b>Ganga Action Plan</b> and <b>Yamuna Action Plan</b> to save major rivers from pollution by building large numbers of STPs.')}
${trap('<b>NEET 2020 PYQ trap:</b> What is put into the <b>anaerobic sludge digester</b>? Answer: <b>Activated sludge</b> (NOT primary sludge, NOT effluent).')}

<h3 data-sec="Biogas Production">5. Microbes in Production of Biogas</h3>
${C('<b>Biogas</b> is a mixture of gases (predominantly <b>methane, CH₄</b>) produced by microbial activity and used as fuel for cooking and lighting. Bacteria that grow anaerobically on cellulosic material produce large amounts of methane along with CO₂ and H₂ — collectively called <b>methanogens</b>.')}

<div class="svg-wrap" style="margin:10px 0">
<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="20" y="58" width="110" height="44" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
  <text x="75" y="77" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="700">Dung + Water</text>
  <text x="75" y="91" text-anchor="middle" fill="#92400e" font-size="8.5">(Slurry inlet)</text>
  <path d="M 130 82 L 195 104" stroke="#b45309" stroke-width="6" fill="none"/>

  <rect x="195" y="54" width="230" height="82" rx="6" fill="#78350f" fill-opacity="0.16" stroke="#78350f" stroke-width="1.6"/>
  <rect x="205" y="28" width="210" height="36" rx="18" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="310" y="50" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">Floating Gas Holder (CH₄ + CO₂ + H₂S)</text>
  <line x1="310" y1="28" x2="310" y2="10" stroke="#2563eb" stroke-width="2.5"/>
  <text x="378" y="16" fill="#1d4ed8" font-size="9.5" font-weight="700">→ Biogas Outlet</text>

  <text x="310" y="96" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="700">Digester Tank (10–15 ft deep)</text>
  <text x="310" y="112" text-anchor="middle" fill="#451a03" font-size="8.8">Anaerobic Methanobacterium breaks cellulose</text>

  <path d="M 425 104 L 490 82" stroke="#15803d" stroke-width="6" fill="none"/>
  <rect x="490" y="58" width="160" height="44" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="1.3"/>
  <text x="570" y="77" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="700">Spent Slurry Outlet</text>
  <text x="570" y="91" text-anchor="middle" fill="#166534" font-size="8.5">Used as organic fertiliser</text>
</svg>
</div>

${bento(
  span(6, F('Common Methanogen', '$\\text{Methanobacterium}$', 'Found in anaerobic sludge & cattle rumen')),
  span(6, F('Biogas Technology Developers', '$\\text{IARI} + \\text{KVIC}$', 'Indian Agricultural Research Inst. & Khadi Village Ind. Comm.')),
)}
${key('Cattle dung (<b>gobar</b>) is rich in cellulose and <b>methanogens</b> (present in the <b>rumen</b> of cattle), making it ideal for generating biogas (gobar gas).')}

<h3 data-sec="Biocontrol Agents">6. Microbes as Biocontrol Agents</h3>
${C('<b>Biocontrol</b> refers to the use of biological methods for controlling plant diseases and pests. Unlike chemical pesticides (which are toxic and pollute soil/water), biocontrol uses natural predation and <b>Integrated Pest Management (IPM)</b> to maintain biodiversity.')}

${T(
  ['Biocontrol Agent', 'Type', 'Target Pest / Pathogen', 'Key NCERT Feature'],
  [
    ['<b>Ladybird</b> (red &amp; black beetle)', 'Insect predator', '<b>Aphids</b>', 'Classic natural predator in gardens/fields'],
    ['<b>Dragonflies</b>', 'Insect predator', '<b>Mosquitoes</b>', 'Controls mosquito population naturally'],
    ['<b><i>Bacillus thuringiensis</i> (Bt)</b>', 'Bacterium', '<b>Butterfly caterpillars</b>', 'Spores mixed with water &amp; sprayed on <i>Brassica</i> &amp; fruit trees; toxin activates in larval gut. Transgenic <b>Bt-cotton</b>.'],
    ['<b><i>Trichoderma</i></b>', 'Free-living fungus', '<b>Several plant pathogens</b>', 'Common in root ecosystems; effective biocontrol agent'],
    ['<b>Baculoviruses</b> (<i>Nucleopolyhedrovirus</i>)', 'Virus', '<b>Insects &amp; other arthropods</b>', '<b>Species-specific, narrow-spectrum</b>; NO negative impact on plants, mammals, birds, fish, or non-target insects. Ideal for IPM!'],
  ]
)}

<h3 data-sec="Biofertilisers">7. Microbes as Biofertilisers</h3>
${C('<b>Biofertilisers</b> are organisms that enrich the nutrient quality of the soil. The main sources are <b>bacteria</b>, <b>fungi</b>, and <b>cyanobacteria</b>. Organic farming relies on biofertilisers instead of chemical fertilisers.')}

${T(
  ['Category', 'Organism(s)', 'Association / Habitat', 'Nutrient Enrichment / NCERT Fact'],
  [
    ['<b>Symbiotic Bacteria</b>', '<i>Rhizobium</i>', 'Root nodules of <b>leguminous plants</b>', 'Fixes atmospheric N₂ into organic forms'],
    ['<b>Symbiotic Actinomycete</b>', '<i>Frankia</i>', 'Root nodules of non-legume <b><i>Alnus</i></b>', 'Nitrogen fixation (NEET 2022 PYQ!)'],
    ['<b>Free-living Bacteria</b>', '<i>Azospirillum</i> &amp; <i>Azotobacter</i>', 'Free-living in soil', 'Fixes atmospheric N₂; enriches nitrogen content'],
    ['<b>Mycorrhiza (Fungi)</b>', 'Genus <b><i>Glomus</i></b>', 'Symbiotic with roots of higher plants', 'Absorbs <b>phosphorus</b> from soil; gives resistance to root-borne pathogens, tolerance to salinity &amp; drought'],
    ['<b>Cyanobacteria (BGA)</b>', '<i>Anabaena</i>, <i>Nostoc</i>, <i>Oscillatoria</i>', 'Autotrophic; aquatic &amp; terrestrial', 'Fix atmospheric N₂; key biofertiliser in <b>paddy fields</b>; adds organic matter'],
  ]
)}

${trap('<b>NEET 2025 trap (non-N₂ fixers):</b> <i><b>Volvox</b></i> is a colonial green alga — it does <b>NOT</b> fix nitrogen! Compare with <i>Azotobacter</i>, <i>Oscillatoria</i>, <i>Anabaena</i>, and <i>Nostoc</i> (all N₂ fixers).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 · Household vs Industrial Microbes', 'Which of the following microbes are NOT involved in the preparation of household products?<br/>A. <i>Aspergillus niger</i> &nbsp; B. <i>Lactobacillus</i> &nbsp; C. <i>Trichoderma polysporum</i> &nbsp; D. <i>Saccharomyces cerevisiae</i> &nbsp; E. <i>Propionibacterium sharmanii</i>', '<b>Answer: A and C only.</b> <i>Aspergillus niger</i> (citric acid) and <i>Trichoderma polysporum</i> (cyclosporin A) are <b>industrial</b> microbes. B (curd), D (bread), and E (Swiss cheese) are all household microbes.')}
${ex('2. NEET 2025 · Nitrogen-Fixing Organisms', 'Which of the following organisms CANNOT fix nitrogen?<br/>A. <i>Azotobacter</i> &nbsp; B. <i>Oscillatoria</i> &nbsp; C. <i>Anabaena</i> &nbsp; D. <i>Volvox</i> &nbsp; E. <i>Nostoc</i>', '<b>Answer: D (<i>Volvox</i>).</b> <i>Azotobacter</i> is a free-living N₂-fixing bacterium; <i>Oscillatoria</i>, <i>Anabaena</i>, and <i>Nostoc</i> are N₂-fixing cyanobacteria. <i>Volvox</i> is a green alga.')}
${ex('3. NEET 2025 · Streptokinase Use', 'Streptokinase produced by the bacterium <i>Streptococcus</i> is used for:', '<b>Answer: Removing clots from the blood vessels (clot buster)</b> of patients who have undergone myocardial infarction leading to heart attack.')}
${ex('4. NEET 2025 · Non-Distilled Alcoholic Beverage', 'Which of the following is an example of a non-distilled alcoholic beverage produced by yeast?', '<b>Answer: Wine or Beer.</b> Whisky, brandy, and rum are produced by <b>distillation</b> of the fermented broth.')}
${ex('5. NEET 2024 · Match the Following (Microbes &amp; Products)', 'Match List-I with List-II:<br/>A. <i>Clostridium butylicum</i> &nbsp; B. <i>Saccharomyces cerevisiae</i> &nbsp; C. <i>Trichoderma polysporum</i> &nbsp; D. <i>Streptococcus</i> sp.<br/>I. Ethanol &nbsp; II. Streptokinase &nbsp; III. Butyric acid &nbsp; IV. Cyclosporin A', '<b>Answer: A–III, B–I, C–IV, D–II.</b> Direct from the NCERT Microbe–Product table.')}
${ex('6. NEET 2022 · Non-Legume Root Nodules', 'Which one of the following produces nitrogen-fixing nodules on the roots of <i>Alnus</i>?', '<b>Answer: <i>Frankia</i></b> (a filamentous actinomycete/bacterium). <i>Rhizobium</i> forms nodules in legumes, whereas <i>Frankia</i> forms nodules in non-leguminous plants like <i>Alnus</i>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam — verify every high-yield fact', [
  'LAB increases <b>Vitamin B₁₂</b> in curd and checks disease-causing microbes in the stomach.',
  'Swiss cheese holes = CO₂ by <i>Propionibacterium sharmanii</i>; Roquefort cheese = specific fungi.',
  'Non-distilled: <b>Wine, Beer</b>. Distilled: <b>Whisky, Brandy, Rum</b>.',
  'Organic acids: <i>Aspergillus niger</i> (citric), <i>Acetobacter aceti</i> (acetic), <i>Clostridium butylicum</i> (butyric), <i>Lactobacillus</i> (lactic).',
  'Bioactive: <i>Streptococcus</i> → streptokinase (clot buster); <i>Trichoderma polysporum</i> → cyclosporin A (immunosuppressant); <i>Monascus purpureus</i> → statins (cholesterol lowering).',
  'Secondary STP uses aerobic <b>flocs</b> to reduce <b>BOD</b>; <b>activated sludge</b> goes into the anaerobic sludge digester (CH₄ + H₂S + CO₂).',
  'Biogas: <i>Methanobacterium</i> (rumen of cattle); developed by <b>IARI &amp; KVIC</b>.',
  'Biocontrol: Ladybird → aphids; Dragonfly → mosquitoes; Bt → caterpillars; Baculoviruses (<i>Nucleopolyhedrovirus</i>) → species-specific IPM.',
  'Biofertilisers: <i>Rhizobium</i> (legumes), <i>Frankia</i> (<i>Alnus</i>), <i>Glomus</i> (mycorrhiza → phosphorus), Cyanobacteria (<i>Anabaena, Nostoc, Oscillatoria</i> → paddy fields). <i>Volvox</i> does NOT fix N₂.',
])}
{{CTA}}`
