import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield NCERT Class 12 Zoology sheet covering common human diseases, Plasmodium and HIV life cycles, innate vs acquired immunity, lymphoid organs, cancer biology, and drugs & alcohol abuse.',
  refs: ['NCERT Class 12 Biology Ch. 7 (Human Health and Disease)', 'NEET UG PYQs (2017–2025)'],
  scope: 'Common diseases (typhoid, pneumonia, common cold, malaria, amoebiasis, ascariasis, filariasis, ringworm), innate (4 barriers) & acquired immunity (B/T cells, humoral vs CMI, H₂L₂ antibody, Ig classes, active vs passive), vaccination, allergy, autoimmunity, lymphoid organs, AIDS (HIV retrovirus), cancer (benign/malignant/metastasis/oncogenes/diagnosis/treatment), drugs & alcohol (opioids, cannabinoids, coca alkaloids).',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '36 MCQs (4–5 questions per paper)'],
  ['Subtopic Split', 'AIDS & Cancer: 11 · Diseases: 10 · Immunity: 9 · Drugs: 6'],
  ['High-Yield Format', 'Match-the-following (pathogen ↔ disease, drug ↔ plant/effect), statement I/II, multi-option A–E'],
  ['Classic Traps', 'Primary vs secondary lymphoid organs, viral vs bacterial vs fungal diseases, haemozoin, α-interferon, autoimmune vs genetic disorders'],
])}

${MAP('Big-Picture Concept Map — Human Health and Disease', `
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="hh-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Human Health &amp; Disease</text>

  <line x1="270" y1="46" x2="88" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#hh-arr)"/>
  <line x1="315" y1="46" x2="255" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#hh-arr)"/>
  <line x1="365" y1="46" x2="425" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#hh-arr)"/>
  <line x1="410" y1="46" x2="592" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#hh-arr)"/>

  <rect x="12" y="82" width="152" height="78" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="88" y="102" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">1. Common Diseases</text>
  <text x="88" y="120" text-anchor="middle" fill="#334155" font-size="9.5">Bacteria · Virus · Protozoa</text>
  <text x="88" y="135" text-anchor="middle" fill="#334155" font-size="9.5">Helminths · Fungi</text>
  <text x="88" y="150" text-anchor="middle" fill="#64748b" font-size="9">10 PYQs (Match lists)</text>

  <rect x="179" y="82" width="152" height="78" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="255" y="102" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">2. Immunity</text>
  <text x="255" y="120" text-anchor="middle" fill="#334155" font-size="9.5">Innate (4 barriers) · Acquired</text>
  <text x="255" y="135" text-anchor="middle" fill="#334155" font-size="9.5">H₂L₂ Ab · Lymphoid Organs</text>
  <text x="255" y="150" text-anchor="middle" fill="#64748b" font-size="9">9 PYQs (Allergy, Autoimmune)</text>

  <rect x="349" y="82" width="152" height="78" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="425" y="102" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="700">3. AIDS &amp; Cancer</text>
  <text x="425" y="120" text-anchor="middle" fill="#334155" font-size="9.5">HIV Retrovirus · Helper T</text>
  <text x="425" y="135" text-anchor="middle" fill="#334155" font-size="9.5">Benign/Malignant · Oncogenes</text>
  <text x="425" y="150" text-anchor="middle" fill="#64748b" font-size="9">11 PYQs (Highest weightage)</text>

  <rect x="516" y="82" width="152" height="78" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="592" y="102" text-anchor="middle" fill="#a16207" font-size="11.5" font-weight="700">4. Drugs &amp; Alcohol</text>
  <text x="592" y="120" text-anchor="middle" fill="#334155" font-size="9.5">Opioids · Cannabinoids</text>
  <text x="592" y="135" text-anchor="middle" fill="#334155" font-size="9.5">Coca Alkaloids · Adolescence</text>
  <text x="592" y="150" text-anchor="middle" fill="#64748b" font-size="9">6 PYQs (Plant ↔ Effect)</text>
</svg>`, 'Every NEET UG question maps directly to one of these four NCERT pillars.')}

<h3 data-sec="Common Human Diseases">1. Common Human Diseases (NCERT Master Table)</h3>
${C('Disease-causing organisms are called <strong>pathogens</strong>. Most parasites are therefore pathogens as they cause harm to the host by living in (or on) them. NEET frequently tests exact pathogen names, taxonomic groups (bacteria vs virus vs protozoa vs nematode vs fungus), modes of transmission, diagnostic tests, and target organs.')}

${T(
  ['Disease', 'Pathogen &amp; Group', 'Transmission &amp; Vector', 'Target Organ / Site', 'Key Symptoms &amp; NCERT Fact'],
  [
    ['<strong>Typhoid</strong>', '<em>Salmonella typhi</em> (Bacterium)', 'Contaminated food &amp; water (faecal–oral)', 'Small intestine; can migrate via blood', 'Sustained high fever (39–40°C), weakness, stomach pain, constipation, headache, loss of appetite. Confirmed by <strong>Widal test</strong>.'],
    ['<strong>Pneumonia</strong>', '<em>Streptococcus pneumoniae</em>, <em>Haemophilus influenzae</em> (Bacteria)', 'Droplets/aerosols from infected person; sharing glasses/utensils', 'Alveoli of lungs (fluid-filled)', 'Fever, chills, cough, headache; severe cases: lips &amp; finger nails turn <strong>gray to bluish</strong>.'],
    ['<strong>Common Cold</strong>', '<strong>Rhinoviruses</strong> (Virus)', 'Droplets from cough/sneeze; contaminated objects (pens, doorknobs)', 'Nose &amp; respiratory passage (<strong>NOT lungs</strong>)', 'Nasal congestion, discharge, sore throat, hoarseness, cough, headache; lasts 3–7 days.'],
    ['<strong>Malaria</strong>', '<em>Plasmodium vivax, P. malaria, P. falciparum</em> (Protozoa)', 'Bite of infected female <em>Anopheles</em> mosquito', 'Liver cells (hepatocytes) &amp; RBCs', 'Chill &amp; high fever recurring every 3–4 days due to toxic <strong>haemozoin</strong>. <em>P. falciparum</em> causes <strong>malignant malaria</strong> (most serious/fatal).'],
    ['<strong>Amoebiasis</strong> (Amoebic dysentery)', '<em>Entamoeba histolytica</em> (Protozoan)', 'Contaminated food &amp; water; <strong>houseflies</strong> act as mechanical carriers', 'Large intestine', 'Constipation, abdominal pain &amp; cramps, stools with excess mucous and blood clots.'],
    ['<strong>Ascariasis</strong>', '<em>Ascaris</em> (roundworm, Helminth/Nematode)', 'Soil, water, vegetables/fruits contaminated with faeces containing eggs', 'Small intestine', 'Internal bleeding, muscular pain, fever, anemia, blockage of intestinal passage.'],
    ['<strong>Elephantiasis / Filariasis</strong>', '<em>Wuchereria bancrofti</em>, <em>W. malayi</em> (Filarial worms, Nematode)', 'Bite of female mosquito vector (<em>Culex</em>)', 'Lymphatic vessels of lower limbs', 'Slowly developing chronic inflammation causing gross deformities (lower limbs &amp; genital organs).'],
    ['<strong>Ringworms</strong>', '<em>Microsporum, Trichophyton, Epidermophyton</em> (Fungi)', 'Soil, towels, clothes, comb of infected person', 'Skin, nails, scalp', 'Dry, scaly lesions with intense itching; heat &amp; moisture promote fungal growth in skin folds (groin, toes).'],
  ]
)}

${NCERT('<strong>Mary Mallon</strong>, nicknamed <em>Typhoid Mary</em>, was a cook by profession and a typhoid carrier who continued to spread typhoid for several years through the food she prepared.')}
${trap('Common cold infects the <strong>nose and respiratory passage, NOT the lungs</strong>. Pneumonia infects the <strong>alveoli of the lungs</strong>. In NEET match-the-following questions, do not confuse <em>Wuchereria</em> (nematode, filariasis) with <em>Trichophyton</em> (fungus, ringworm) or <em>Leishmania</em> (protozoa, leishmaniasis/kala-azar).')}

<h3 data-sec="Plasmodium Life Cycle (Malaria)">2. Malaria &amp; <em>Plasmodium</em> Life Cycle</h3>
${C('<em>Plasmodium</em> requires <strong>two hosts</strong> to complete its life cycle: <strong>human</strong> (secondary/intermediate host, asexual reproduction) and female <strong><em>Anopheles</em> mosquito</strong> (primary/definitive host, sexual reproduction &amp; vector).')}

${MAP('Life Cycle of Plasmodium — Dual-Host Diagram', `
<svg viewBox="0 0 680 230" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="hh-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
    <marker id="hh-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <!-- Background panels -->
  <rect x="10" y="10" width="320" height="210" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
  <text x="170" y="30" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="700">HUMAN HOST (Asexual Cycle)</text>

  <rect x="350" y="10" width="320" height="210" rx="10" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.5"/>
  <text x="510" y="30" text-anchor="middle" fill="#115e59" font-size="12" font-weight="700">FEMALE ANOPHELES (Sexual Cycle)</text>

  <!-- Human stages -->
  <rect x="28" y="48" width="130" height="38" rx="6" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
  <text x="93" y="64" text-anchor="middle" fill="#7f1d1d" font-size="10" font-weight="700">Sporozoites</text>
  <text x="93" y="78" text-anchor="middle" fill="#475569" font-size="8.5">Infective stage injected</text>

  <rect x="182" y="48" width="130" height="38" rx="6" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
  <text x="247" y="64" text-anchor="middle" fill="#7f1d1d" font-size="10" font-weight="700">Liver Cells</text>
  <text x="247" y="78" text-anchor="middle" fill="#475569" font-size="8.5">Asexual multiplication</text>

  <rect x="182" y="108" width="130" height="44" rx="6" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
  <text x="247" y="124" text-anchor="middle" fill="#7f1d1d" font-size="10" font-weight="700">RBCs Burst</text>
  <text x="247" y="137" text-anchor="middle" fill="#b91c1c" font-size="8.5" font-weight="600">Releases Haemozoin</text>
  <text x="247" y="148" text-anchor="middle" fill="#475569" font-size="8">(Chills &amp; fever every 3–4 d)</text>

  <rect x="28" y="162" width="130" height="38" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="93" y="178" text-anchor="middle" fill="#7f1d1d" font-size="10" font-weight="700">Gametocytes</text>
  <text x="93" y="192" text-anchor="middle" fill="#475569" font-size="8.5">Sexual stage in RBCs</text>

  <!-- Mosquito stages -->
  <rect x="370" y="162" width="130" height="38" rx="6" fill="#ffffff" stroke="#0d9488" stroke-width="1.2"/>
  <text x="435" y="178" text-anchor="middle" fill="#134e4a" font-size="10" font-weight="700">Fertilization</text>
  <text x="435" y="192" text-anchor="middle" fill="#475569" font-size="8.5">Inside mosquito gut</text>

  <rect x="522" y="108" width="130" height="44" rx="6" fill="#ffffff" stroke="#0d9488" stroke-width="1.2"/>
  <text x="587" y="124" text-anchor="middle" fill="#134e4a" font-size="10" font-weight="700">Sporozoite Dev.</text>
  <text x="587" y="138" text-anchor="middle" fill="#475569" font-size="8.5">Mature in gut wall</text>
  <text x="587" y="149" text-anchor="middle" fill="#475569" font-size="8">(Oocyst / sporogony)</text>

  <rect x="522" y="48" width="130" height="38" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.2"/>
  <text x="587" y="64" text-anchor="middle" fill="#134e4a" font-size="10" font-weight="700">Salivary Glands</text>
  <text x="587" y="78" text-anchor="middle" fill="#475569" font-size="8.5">Sporozoites stored here</text>

  <!-- Arrows -->
  <line x1="158" y1="67" x2="180" y2="67" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hh-m1)"/>
  <line x1="247" y1="86" x2="247" y2="106" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hh-m1)"/>
  <path d="M 182 135 L 93 135 L 93 160" fill="none" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hh-m1)"/>

  <!-- Gametocytes -> Mosquito gut -->
  <line x1="158" y1="181" x2="368" y2="181" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#hh-m2)"/>
  <text x="263" y="176" text-anchor="middle" fill="#0f766e" font-size="8.5" font-weight="600">Blood meal</text>

  <path d="M 500 181 L 587 181 L 587 154" fill="none" stroke="#0f766e" stroke-width="1.5" marker-end="url(#hh-m2)"/>
  <line x1="587" y1="108" x2="587" y2="88" stroke="#0f766e" stroke-width="1.5" marker-end="url(#hh-m2)"/>

  <!-- Salivary gland -> Human -->
  <path d="M 522 52 L 340 52 L 340 42 L 93 42 L 93 47" fill="none" stroke="#b91c1c" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#hh-m1)"/>
  <text x="415" y="47" text-anchor="middle" fill="#b91c1c" font-size="8.5" font-weight="600">Mosquito bite</text>
</svg>`, 'Infective stage for humans: Sporozoites (from salivary glands). Infective stage for mosquitoes: Gametocytes (from human blood).')}

${key('<strong>Preventing vector-borne diseases:</strong> Avoid stagnant water, use larvivorous fish like <strong><em>Gambusia</em></strong> in ponds (feeds on mosquito larvae), spray insecticides, and use wire-mesh doors/windows and mosquito nets.')}

<h3 data-sec="Innate vs Acquired Immunity">3. Immunity: Innate (4 Barriers) vs Acquired</h3>
${VS(
  'Innate Immunity (Non-Specific)',
  [
    'Present <strong>at the time of birth</strong>.',
    '<strong>Non-specific</strong> type of defence.',
    'No immunological memory.',
    'Provides 4 types of barriers (physical, physiological, cellular, cytokine).',
  ],
  'Acquired Immunity (Specific)',
  [
    'Developed <strong>after birth</strong> during lifetime.',
    '<strong>Pathogen-specific</strong> defence.',
    'Characterised by <strong>memory</strong> (primary = low intensity; secondary/anamnestic = highly intensified).',
    'Mediated by <strong>B-lymphocytes</strong> (humoral) and <strong>T-lymphocytes</strong> (cell-mediated).',
  ]
)}

${T(
  ['Innate Barrier Type', 'Examples (Exact NCERT)'],
  [
    ['<strong>1. Physical barriers</strong>', 'Skin (main barrier) and mucus coating of the epithelium lining the respiratory, gastrointestinal, and urogenital tracts.'],
    ['<strong>2. Physiological barriers</strong>', 'Acid in the stomach, saliva in the mouth, tears from eyes (all prevent microbial growth).'],
    ['<strong>3. Cellular barriers</strong>', 'PMNL–neutrophils (polymorpho-nuclear leukocytes), monocytes, natural killer (NK) cells (a type of lymphocyte) in blood; macrophages in tissues.'],
    ['<strong>4. Cytokine barriers</strong>', '<strong>Interferons</strong> secreted by virus-infected cells protect non-infected cells from further viral infection.'],
  ]
)}

${bento(
  span(6, F('Humoral Immunity (AMI)', 'B-lymphocytes \\to \\text{Plasma cells} \\to \\text{Antibodies}', 'Found in blood (humour); targets extracellular pathogens')),
  span(6, F('Cell-Mediated Immunity (CMI)', 'T-lymphocytes \\to \\text{No antibodies directly}', 'Responsible for <strong>graft rejection</strong> (tissue matching needed)'))
)}

<h3 data-sec="Antibody Structure &amp; Ig Classes">4. Antibody Structure (H₂L₂) &amp; Immunoglobulin Classes</h3>
${C('Each antibody molecule is represented as <strong>H<sub>2</sub>L<sub>2</sub></strong> because it has four peptide chains: <strong>two small light chains (L)</strong> and <strong>two longer heavy chains (H)</strong> held together by <strong>disulfide bonds</strong>.')}

${MAP('Schematic of an Antibody (H₂L₂) Molecule', `
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Heavy chains (Y shape) -->
  <path d="M 270 28 L 320 95 L 320 165" fill="none" stroke="#1d4ed8" stroke-width="10" stroke-linecap="round"/>
  <path d="M 410 28 L 360 95 L 360 165" fill="none" stroke="#1d4ed8" stroke-width="10" stroke-linecap="round"/>
  <!-- Light chains -->
  <path d="M 244 38 L 284 92" fill="none" stroke="#0d9488" stroke-width="8" stroke-linecap="round"/>
  <path d="M 436 38 L 396 92" fill="none" stroke="#0d9488" stroke-width="8" stroke-linecap="round"/>
  <!-- Disulfide bonds -->
  <line x1="322" y1="108" x2="358" y2="108" stroke="#f59e0b" stroke-width="3" stroke-dasharray="3 2"/>
  <line x1="322" y1="118" x2="358" y2="118" stroke="#f59e0b" stroke-width="3" stroke-dasharray="3 2"/>
  <line x1="278" y1="78" x2="294" y2="68" stroke="#f59e0b" stroke-width="2.5"/>
  <line x1="402" y1="78" x2="386" y2="68" stroke="#f59e0b" stroke-width="2.5"/>
  <!-- Antigen binding sites -->
  <circle cx="257" cy="24" r="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="257" y="27" text-anchor="middle" fill="#b91c1c" font-size="8" font-weight="700">Ag</text>
  <circle cx="423" cy="24" r="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="423" y="27" text-anchor="middle" fill="#b91c1c" font-size="8" font-weight="700">Ag</text>
  <!-- Labels -->
  <text x="165" y="28" text-anchor="end" fill="#b91c1c" font-size="10.5" font-weight="700">Antigen-binding site</text>
  <line x1="172" y1="24" x2="242" y2="24" stroke="#dc2626" stroke-width="1"/>
  <text x="165" y="72" text-anchor="end" fill="#0f766e" font-size="10.5" font-weight="700">Light chain (L)</text>
  <line x1="172" y1="68" x2="256" y2="62" stroke="#0f766e" stroke-width="1"/>
  <text x="165" y="116" text-anchor="end" fill="#b45309" font-size="10.5" font-weight="700">Disulfide bond (–S–S–)</text>
  <line x1="172" y1="112" x2="318" y2="112" stroke="#b45309" stroke-width="1"/>
  <text x="515" y="72" text-anchor="start" fill="#1d4ed8" font-size="10.5" font-weight="700">Heavy chain (H)</text>
  <line x1="400" y1="68" x2="508" y2="68" stroke="#1d4ed8" stroke-width="1"/>
  <text x="515" y="138" text-anchor="start" fill="#334155" font-size="10" font-weight="600">Constant region (Fc)</text>
  <line x1="366" y1="135" x2="508" y2="135" stroke="#64748b" stroke-width="1"/>
  <text x="340" y="179" text-anchor="middle" fill="#475569" font-size="9.5">C-terminal end (stem) · Variable region at N-terminal (tips)</text>
</svg>`, 'Different classes of antibodies produced in our body: IgA, IgM, IgE, IgG (NCERT).')}

${T(
  ['Antibody Class', 'Key NCERT Function / Location'],
  [
    ['<strong>IgA</strong>', 'Abundant in <strong>colostrum</strong> (yellowish fluid secreted by mother during initial days of lactation) and mucosal secretions; protects infant.'],
    ['<strong>IgG</strong>', 'Crosses the <strong>placenta</strong> to provide passive immunity to the foetus; most abundant in blood.'],
    ['<strong>IgE</strong>', 'Produced in response to <strong>allergens</strong> (allergic reactions).'],
    ['<strong>IgM</strong>', 'First antibody produced during primary immune response (pentamer).'],
  ]
)}

${VS(
  'Active Immunity',
  [
    'Host is exposed to antigens (living or dead microbes, or proteins).',
    'Body produces its <strong>own antibodies</strong>.',
    '<strong>Slow</strong> response, takes time for full effectiveness.',
    'Examples: natural infection, <strong>vaccination</strong> (active immunisation).',
  ],
  'Passive Immunity',
  [
    '<strong>Ready-made antibodies</strong> are directly given to the body.',
    'No antibody synthesis by host; no memory.',
    '<strong>Quick</strong> response (needed in tetanus, snakebite).',
    'Examples: <strong>IgA in colostrum</strong>, <strong>IgG across placenta</strong>, anti-tetanus serum, snake antivenom.',
  ]
)}

${key('<strong>Allergy:</strong> Exaggerated immune response to certain environmental antigens (<em>allergens</em>: mites in dust, pollens, animal dander). Mediated by <strong>IgE</strong> antibodies and release of <strong>histamine &amp; serotonin</strong> from <strong>mast cells</strong>. Symptoms: sneezing, watery eyes, running nose, difficulty in breathing. Treated with anti-histamine, adrenaline, and steroids.')}
${trap('<strong>Autoimmune disorders (NEET 2024 PYQ):</strong> Myasthenia gravis, Rheumatoid arthritis, and Systemic Lupus Erythematosus (SLE) are autoimmune. <strong>Gout</strong> (uric acid crystals) and <strong>Muscular dystrophy</strong> (genetic disorder) are NOT autoimmune!')}

<h3 data-sec="Lymphoid Organs">5. Lymphoid Organs &amp; Lymphocyte Migration</h3>
${C('Origin, maturation, and proliferation of lymphocytes occur in lymphoid organs. <strong>NEET 2024 &amp; 2025</strong> heavily tested primary vs secondary lymphoid organs!')}

${MAP('Primary vs Secondary Lymphoid Organs', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="hh-la" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="20" y="16" width="275" height="122" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="157" y="38" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">PRIMARY LYMPHOID ORGANS</text>
  <text x="157" y="54" text-anchor="middle" fill="#475569" font-size="9">Immature lymphocytes → Antigen-sensitive</text>
  <rect x="38" y="68" width="112" height="54" rx="6" fill="#ffffff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="94" y="88" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">Bone Marrow</text>
  <text x="94" y="102" text-anchor="middle" fill="#334155" font-size="8.5">All blood cells produced</text>
  <text x="94" y="114" text-anchor="middle" fill="#334155" font-size="8.5">B- &amp; T-cell maturation</text>
  <rect x="165" y="68" width="112" height="54" rx="6" fill="#ffffff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="221" y="88" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">Thymus</text>
  <text x="221" y="102" text-anchor="middle" fill="#334155" font-size="8.5">Lobed, near heart</text>
  <text x="221" y="114" text-anchor="middle" fill="#334155" font-size="8.5">T-cell maturation (shrinks)</text>

  <line x1="295" y1="77" x2="368" y2="77" stroke="#2563eb" stroke-width="2" marker-end="url(#hh-la)"/>
  <text x="332" y="69" text-anchor="middle" fill="#1d4ed8" font-size="8.5" font-weight="600">Migrate for</text>
  <text x="332" y="91" text-anchor="middle" fill="#1d4ed8" font-size="8.5" font-weight="600">Ag interaction</text>

  <rect x="372" y="16" width="288" height="122" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="516" y="38" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">SECONDARY LYMPHOID ORGANS</text>
  <text x="516" y="54" text-anchor="middle" fill="#475569" font-size="9">Interaction with antigen → Effector cells</text>
  <rect x="388" y="68" width="82" height="26" rx="5" fill="#ffffff" stroke="#22c55e" stroke-width="1.2"/>
  <text x="429" y="85" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">Spleen</text>
  <rect x="478" y="68" width="88" height="26" rx="5" fill="#ffffff" stroke="#22c55e" stroke-width="1.2"/>
  <text x="522" y="85" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">Lymph Nodes</text>
  <rect x="574" y="68" width="72" height="26" rx="5" fill="#ffffff" stroke="#22c55e" stroke-width="1.2"/>
  <text x="610" y="85" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">Tonsils</text>
  <rect x="388" y="101" width="128" height="26" rx="5" fill="#ffffff" stroke="#22c55e" stroke-width="1.2"/>
  <text x="452" y="118" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">Peyer's Patches</text>
  <rect x="524" y="101" width="122" height="26" rx="5" fill="#ffffff" stroke="#22c55e" stroke-width="1.2"/>
  <text x="585" y="118" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">Appendix &amp; MALT</text>
</svg>`, 'Spleen is a large bean-shaped reservoir of erythrocytes. MALT (Mucosa-Associated Lymphoid Tissue) constitutes ~50% of lymphoid tissue in humans.')}

<h3 data-sec="AIDS &amp; HIV Retrovirus">6. AIDS (Acquired Immuno Deficiency Syndrome)</h3>
${C('First reported in <strong>1981</strong>. Caused by <strong>HIV (Human Immunodeficiency Virus)</strong>, a member of the <strong>retrovirus</strong> group having an envelope enclosing an <strong>RNA genome</strong>. It is a deficiency of the immune system acquired during lifetime — NOT a congenital disease.')}

${MAP('Replication of Retrovirus (HIV) inside Macrophage / Helper T-cell', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="hh-ha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="12" y="45" width="102" height="58" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="63" y="68" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">1. HIV Entry</text>
  <text x="63" y="83" text-anchor="middle" fill="#475569" font-size="8.5">Viral RNA enters</text>
  <text x="63" y="95" text-anchor="middle" fill="#475569" font-size="8.5">macrophage / Tₕ</text>

  <line x1="114" y1="74" x2="140" y2="74" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hh-ha)"/>

  <rect x="144" y="45" width="122" height="58" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="205" y="68" text-anchor="middle" fill="#9a3412" font-size="10" font-weight="700">2. Reverse Trans.</text>
  <text x="205" y="83" text-anchor="middle" fill="#475569" font-size="8.5">RNA → Viral DNA</text>
  <text x="205" y="95" text-anchor="middle" fill="#9a3412" font-size="8">(Reverse transcriptase)</text>

  <line x1="266" y1="74" x2="292" y2="74" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hh-ha)"/>

  <rect x="296" y="45" width="114" height="58" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="353" y="68" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="700">3. Integration</text>
  <text x="353" y="83" text-anchor="middle" fill="#475569" font-size="8.5">Viral DNA joins</text>
  <text x="353" y="95" text-anchor="middle" fill="#475569" font-size="8.5">host genome</text>

  <line x1="410" y1="74" x2="436" y2="74" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hh-ha)"/>

  <rect x="440" y="45" width="112" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="496" y="68" text-anchor="middle" fill="#166534" font-size="10" font-weight="700">4. New Viral RNA</text>
  <text x="496" y="83" text-anchor="middle" fill="#475569" font-size="8.5">Host machinery</text>
  <text x="496" y="95" text-anchor="middle" fill="#475569" font-size="8.5">produces RNA</text>

  <line x1="552" y1="74" x2="578" y2="74" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hh-ha)"/>

  <rect x="582" y="45" width="88" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="626" y="68" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">5. Budding</text>
  <text x="626" y="83" text-anchor="middle" fill="#475569" font-size="8.5">New viruses</text>
  <text x="626" y="95" text-anchor="middle" fill="#475569" font-size="8.5">infect Tₕ cells</text>

  <text x="340" y="132" text-anchor="middle" fill="#475569" font-size="9.5">Macrophages act as the <tspan font-weight="700" fill="#991b1b">HIV factory</tspan>. Progressive loss of <tspan font-weight="700" fill="#991b1b">Helper T-lymphocytes (Tₕ)</tspan> causes severe immunodeficiency.</text>
</svg>`, 'Diagnostic test for AIDS: ELISA (Enzyme-Linked Immuno-Sorbent Assay). Antiretroviral drugs only prolong life — they cannot prevent death.')}

${PTS('HIV Transmission &amp; Prevention', [
  '<strong>Transmitted by:</strong> sexual contact with infected person, transfusion of contaminated blood/blood products, sharing infected needles (IV drug abusers), and from infected mother to child via <strong>placenta</strong>.',
  '<strong>NOT transmitted by:</strong> mere touch or physical contact (only body fluids). Incubation period varies from a few months to 5–10 years.',
  '<strong>Opportunistic infections in AIDS:</strong> <em>Mycobacterium</em>, viruses, fungi, and parasites like <em>Toxoplasma</em>.',
  '<strong>Agencies:</strong> NACO (National AIDS Control Organisation) and NGOs spread awareness; WHO prevents HIV spread via disposable needles, safe blood banks, condoms, and controlling drug abuse.',
])}

<h3 data-sec="Cancer Biology">7. Cancer: Benign vs Malignant, Oncogenes &amp; Treatment</h3>
${C('Normal cells show <strong>contact inhibition</strong> — contact with other cells inhibits their uncontrolled growth. Cancer cells <strong>lose this property</strong> and divide uncontrollably to form a mass of cells called a <strong>tumour</strong> (neoplasm).')}

${MAP('Benign vs Malignant Tumour &amp; Metastasis', `
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="20" y="15" width="290" height="110" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="165" y="37" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">BENIGN TUMOUR</text>
  <circle cx="165" cy="76" r="24" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <text x="165" y="80" text-anchor="middle" fill="#14532d" font-size="9" font-weight="700">Confined</text>
  <text x="165" y="114" text-anchor="middle" fill="#334155" font-size="9">Remains at original site · Little damage</text>

  <rect x="370" y="15" width="290" height="110" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="515" y="37" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="700">MALIGNANT TUMOUR (Metastasis)</text>
  <circle cx="445" cy="76" r="20" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
  <text x="445" y="79" text-anchor="middle" fill="#7f1d1d" font-size="8.5" font-weight="700">Primary</text>
  <path d="M 465 76 L 545 76" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
  <polygon points="545,71 555,76 545,81" fill="#dc2626"/>
  <text x="508" y="68" text-anchor="middle" fill="#b91c1c" font-size="8" font-weight="600">Blood</text>
  <circle cx="578" cy="64" r="10" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <circle cx="592" cy="88" r="12" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <text x="515" y="114" text-anchor="middle" fill="#334155" font-size="9">Invades &amp; damages tissue · Spreads to distant sites</text>
</svg>`, 'Metastasis is the most feared property of malignant tumours.')}

${PTS('Carcinogens, Detection &amp; Treatment (High-Yield NEET 2025)', [
  '<strong>Carcinogens:</strong> Physical (ionising: X-rays, γ-rays; non-ionising: UV rays), Chemical (tobacco smoke — major cause of lung cancer), Biological (<strong>oncogenic viruses</strong> with viral oncogenes).',
  '<strong>Genes:</strong> Cellular oncogenes (<strong>c-onc</strong>) or <strong>proto-oncogenes</strong> present in normal cells get activated to transform cells into neoplastic cells.',
  '<strong>Detection:</strong> <strong>Biopsy</strong> &amp; histopathological studies (gold standard), blood/bone marrow tests (increased cell counts in <strong>leukaemia</strong>), radiography (X-rays), <strong>CT scan</strong> (3D X-ray image), <strong>MRI</strong> (strong magnetic fields &amp; non-ionising radiation — safest &amp; best for internal organs).',
  '<strong>Treatment:</strong> Surgery, radiation therapy, chemotherapy (side effects: hair loss, anemia), and <strong>immunotherapy</strong> — <strong>α-interferon</strong> acts as a <strong>biological response modifier</strong> that activates the patient’s immune system to destroy the tumour.',
])}

<h3 data-sec="Drugs &amp; Alcohol Abuse">8. Drugs &amp; Alcohol Abuse (NCERT Exact Table)</h3>
${T(
  ['Drug Class', 'Examples', 'Source Plant', 'Receptor / Action', 'Mode of Intake &amp; Effect'],
  [
    ['<strong>Opioids</strong>', 'Heroin (smack, diacetylmorphine), Morphine', 'Latex of poppy plant (<em>Papaver somniferum</em>)', 'Opioid receptors in <strong>CNS &amp; GI tract</strong>', 'Snorting/injection. Heroin is a <strong>depressant</strong> (slows down body functions). Morphine is an effective <strong>sedative &amp; painkiller</strong> in surgery.'],
    ['<strong>Cannabinoids</strong>', 'Marijuana, hashish, charas, ganja', 'Inflorescences, flower tops, leaves, resin of <em>Cannabis sativa</em>', 'Cannabinoid receptors (principally in <strong>brain</strong>)', 'Inhalation &amp; oral ingestion. Known for effects on <strong>cardiovascular system</strong>.'],
    ['<strong>Coca alkaloids</strong>', 'Cocaine (coke / crack)', 'Coca plant (<em>Erythroxylum coca</em>, South America)', 'Interferes with transport of neurotransmitter <strong>dopamine</strong>', 'Snorted. Potent CNS stimulant; euphoria &amp; increased energy; excess causes <strong>hallucinations</strong>.'],
    ['<strong>Other drugs</strong>', 'Barbiturates, amphetamines, benzodiazepines, LSD', 'Synthetic / plant sources (<em>Atropa belladonna</em>, <em>Datura</em>)', 'CNS depressants / stimulants / hallucinogens', 'Used medically for depression/insomnia; abused by sportspersons (narcotic analgesics, anabolic steroids, diuretics).'],
  ]
)}

${key('<strong>Tobacco:</strong> Contains <strong>nicotine</strong> (an alkaloid) which stimulates the adrenal gland to release <strong>adrenaline &amp; nor-adrenaline</strong>, raising blood pressure and heart rate. Smoking increases carbon monoxide (CO) in blood, reducing haembound oxygen.')}
${trap('<strong>Alcohol &amp; Liver:</strong> Chronic use of drugs and alcohol damages the nervous system and liver (<strong>cirrhosis</strong>). In females, anabolic steroids cause masculinisation, abnormal menstrual cycles, and deepening of voice; in males, acne, reduction in testicle size, and enlargement of prostate gland.')}

<h3 data-sec="Worked examples">Worked examples (NEET UG PYQs 2023–2025)</h3>
${ex(
  '1. NEET UG 2025 — Primary vs Secondary Lymphoid Organs',
  'After maturation in primary lymphoid organs, the lymphocytes migrate for interaction with antigens to secondary lymphoid organ(s)/tissue(s) like: A. thymus  B. bone marrow  C. spleen  D. lymph nodes  E. Peyer’s patches',
  '<strong>Answer: C, D and E only.</strong> Bone marrow (B) and thymus (A) are <em>primary</em> lymphoid organs where lymphocytes mature. Spleen, lymph nodes, tonsils, Peyer’s patches of small intestine, and appendix are <em>secondary</em> lymphoid organs.'
)}
${ex(
  '2. NEET UG 2025 — Cancer Diagnosis &amp; Treatment',
  'Which statements are correct? A. CT &amp; MRI detect cancers of internal organs. B. Chemotherapeutic drugs kill non-cancerous cells. C. α-interferon activates the immune system to help destroy tumours. D. Chemotherapeutic drugs are biological response modifiers.',
  '<strong>Answer: A and C only.</strong> α-interferon (NOT chemotherapeutic drugs) is a biological response modifier. Chemotherapeutic drugs kill cancerous cells (though they can affect rapidly dividing normal cells like hair follicles/bone marrow, causing hair loss and anemia).'
)}
${ex(
  '3. NEET UG 2024 — Match the Following (Diseases)',
  'Match: A. Common cold  B. Haemozoin  C. Widal test  D. Allergy  with  I. <em>Plasmodium</em>  II. Typhoid  III. Rhinoviruses  IV. Dust mites.',
  '<strong>Answer: A–III, B–I, C–II, D–IV.</strong> Common cold is caused by Rhinoviruses; haemozoin is the toxic pigment from <em>Plasmodium</em>; Widal test confirms typhoid; dust mites are common allergens.'
)}
${ex(
  '4. NEET UG 2024 — Autoimmune Disorders',
  'Which of the following are Autoimmune disorders? A. Myasthenia gravis  B. Rheumatoid arthritis  C. Gout  D. Muscular dystrophy  E. SLE',
  '<strong>Answer: A, B and E only.</strong> Gout is inflammation of joints due to accumulation of uric acid crystals; muscular dystrophy is a progressive genetic degeneration of skeletal muscle.'
)}
${ex(
  '5. NEET UG 2024 — Drugs &amp; Source Plants',
  'Match: A. Cocaine  B. Heroin  C. Morphine  D. Marijuana  with  I. Effective sedative in surgery  II. <em>Cannabis sativa</em>  III. <em>Erythroxylum</em>  IV. <em>Papaver somniferum</em>.',
  '<strong>Answer: A–III, B–IV, C–I, D–II.</strong> Cocaine comes from <em>Erythroxylum coca</em>; heroin (diacetylmorphine) from <em>Papaver somniferum</em>; morphine is used as an effective sedative/painkiller in surgery; marijuana from <em>Cannabis sativa</em>.'
)}
${ex(
  '6. NEET UG 2023 — HIV Replication Site',
  'In which blood corpuscles does HIV undergo replication and produce progeny viruses?',
  '<strong>Answer: Helper T-lymphocytes (Tₕ cells).</strong> After entering macrophages (the HIV factory), HIV also enters helper T-lymphocytes, replicates, and produces progeny viruses, leading to a progressive decrease in Tₕ count and immunodeficiency.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check pathogen ↔ group: <em>Salmonella</em> (bacterium), Rhinovirus (virus), <em>Plasmodium</em> &amp; <em>Entamoeba</em> (protozoa), <em>Ascaris</em> &amp; <em>Wuchereria</em> (nematodes), <em>Microsporum/Trichophyton/Epidermophyton</em> (fungi).',
  'Common cold affects <strong>nose &amp; upper respiratory tract</strong> (NOT lungs); Pneumonia affects <strong>alveoli</strong>.',
  'Innate immunity = 4 barriers (Physical, Physiological, Cellular, Cytokine/interferons). Acquired = B-cells (humoral/Ab) &amp; T-cells (CMI/graft rejection).',
  'Antibody = <strong>H₂L₂</strong>; IgA (colostrum), IgG (placenta), IgE (allergy), IgM (primary response).',
  'Primary lymphoid organs = Bone marrow &amp; Thymus. Secondary = Spleen, Lymph nodes, Tonsils, Peyer’s patches, Appendix, MALT (50%).',
  'AIDS = HIV retrovirus (RNA → DNA via reverse transcriptase); Macrophage = HIV factory; ELISA test.',
  'Cancer = loss of contact inhibition; metastasis; c-onc/proto-oncogenes; <strong>α-interferon</strong> = biological response modifier.',
  'Drugs: Heroin (depressant, <em>Papaver</em>), Morphine (painkiller/sedative), Cannabinoids (CVS, <em>Cannabis</em>), Cocaine (blocks dopamine transport, <em>Erythroxylum</em>).',
])}
{{CTA}}`
