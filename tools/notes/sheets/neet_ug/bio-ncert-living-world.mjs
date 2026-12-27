import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 11 Chapter 1 revision: defining vs non-defining features of life, ICBN/ICZN binomial nomenclature, the 7 obligate taxonomic categories, NCERT Table 1.1 organisms, and all taxonomical aids.',
  refs: ['NCERT Class 11 Biology, Ch. 1: The Living World', 'NEET UG PYQs (2017–2025)'],
  scope: 'What is living & reductionist biology · Biodiversity & systematics · ICBN/ICZN binomial nomenclature · Taxonomic hierarchy (Species to Kingdom) · NCERT Table 1.1 examples · Taxonomical aids (Herbarium, Botanical Garden, Museum, Zoo, Key, Flora, Manual, Monograph, Catalogue)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '6 (2017–2025)'],
  ['Weightage', '1 Q / paper'],
  ['Focus', 'Taxonomic categories (67%)'],
  ['Traps', 'Defining features · Suffixes · Author citation'],
])}

${MAP(
  'The Living World — Big-Picture Concept Map',
  `<svg id="nlw-map" viewBox="0 0 680 156" width="100%" role="img" aria-label="Concept map of The Living World">
    <defs>
      <marker id="nlw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1,1 L9,5 L1,9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="12" y="50" width="118" height="56" rx="8" fill="#1e293b"/>
    <text x="71" y="74" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">LIVING WORLD</text>
    <text x="71" y="90" text-anchor="middle" fill="#cbd5e1" font-size="9">1.7–1.8M species</text>

    <line x1="130" y1="78" x2="162" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#nlw-arr)"/>

    <rect x="166" y="14" width="150" height="38" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
    <text x="241" y="30" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700">Defining Features</text>
    <text x="241" y="43" text-anchor="middle" fill="#334155" font-size="8.5">Metabolism · Cellular · Consciousness</text>

    <rect x="166" y="59" width="150" height="38" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
    <text x="241" y="75" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">Nomenclature</text>
    <text x="241" y="88" text-anchor="middle" fill="#334155" font-size="8.5">ICBN / ICZN · Binomial rules</text>

    <rect x="166" y="104" width="150" height="38" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
    <text x="241" y="120" text-anchor="middle" fill="#a16207" font-size="10" font-weight="700">Taxonomic Aids</text>
    <text x="241" y="133" text-anchor="middle" fill="#334155" font-size="8.5">Herbarium · Garden · Museum · Zoo</text>

    <line x1="146" y1="78" x2="146" y2="33" stroke="#475569" stroke-width="1.2"/>
    <line x1="146" y1="33" x2="162" y2="33" stroke="#475569" stroke-width="1.2" marker-end="url(#nlw-arr)"/>
    <line x1="146" y1="78" x2="146" y2="123" stroke="#475569" stroke-width="1.2"/>
    <line x1="146" y1="123" x2="162" y2="123" stroke="#475569" stroke-width="1.2" marker-end="url(#nlw-arr)"/>

    <line x1="316" y1="78" x2="352" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#nlw-arr)"/>
    <rect x="356" y="42" width="144" height="72" rx="6" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.2"/>
    <text x="428" y="61" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="700">7 Obligate Categories</text>
    <text x="428" y="76" text-anchor="middle" fill="#334155" font-size="8.5">Kingdom → Phylum/Division</text>
    <text x="428" y="89" text-anchor="middle" fill="#334155" font-size="8.5">Class → Order → Family</text>
    <text x="428" y="102" text-anchor="middle" fill="#334155" font-size="8.5">Genus → Species</text>

    <line x1="500" y1="78" x2="532" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#nlw-arr)"/>
    <rect x="536" y="42" width="132" height="72" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.2"/>
    <text x="602" y="61" text-anchor="middle" fill="#be123c" font-size="10" font-weight="700">NEET High-Yield</text>
    <text x="602" y="76" text-anchor="middle" fill="#334155" font-size="8.5">Mangifera · Triticum</text>
    <text x="602" y="89" text-anchor="middle" fill="#334155" font-size="8.5">Homo · Musca</text>
    <text x="602" y="102" text-anchor="middle" fill="#334155" font-size="8.5">Panthera · Solanum</text>
  </svg>`,
  'Every NEET question in this chapter tests one of four pillars: defining features of life, binomial nomenclature rules, the 7-rank taxonomic hierarchy, or taxonomical aids.'
)}

<h3 data-sec="What is Living?">1. What is Living? Defining vs Non-Defining Features</h3>
${C('Life is a unique, complex organisation of molecules expressing itself through chemical reactions that lead to growth, development, responsiveness, adaptation, and reproduction. In NEET, you must sharply distinguish <strong>non-defining characteristics</strong> (have exceptions in living or occur in non-living) from <strong>defining properties</strong> (present in ALL living organisms without exception and NEVER in non-living matter).')}

${MATRIX(
  ['Feature', 'Present in Non-Living?', 'Exceptions in Living?', 'Defining Property?'],
  [
    ['<b>Growth</b> (increase in mass & number)', 'Yes — intrinsic in living, extrinsic (surface accumulation) in mountains, boulders, sand mounds', 'Dead organisms do not grow; in unicellulars growth & reproduction are synonymous', '<b>No</b> (non-defining)'],
    ['<b>Reproduction</b> (producing progeny)', 'No', 'Yes — mules, sterile worker bees, infertile human couples do not reproduce', '<b>No</b> (non-defining)'],
    ['<b>Metabolism</b> (sum of all chemical reactions)', 'No living object lacks it; <i>in vitro</i> reactions are <i>living reactions</i>, not living things', 'None — every living cell shows anabolism + catabolism', '<b>Yes</b> (defining)'],
    ['<b>Cellular Organisation</b>', 'No', 'None — all living beings are made of one or more cells', '<b>Yes</b> (defining)'],
    ['<b>Consciousness</b> (sensing & responding to stimuli)', 'No — even prokaryotes sense light, temperature, chemicals', 'None — brain-dead coma patients are supported by machines (debated edge case)', '<b>Yes</b> (defining)'],
    ['<b>Self-consciousness</b> (awareness of oneself)', 'No', 'Only humans possess self-consciousness', '<b>No</b> (human-only trait)'],
  ]
)}

${bento(
  span(6, DEF('Reductionist Biology', 'The physico-chemical approach to study and understand living organisms — explaining complex biological phenomena in terms of physics and chemistry (molecular & cellular mechanisms). Directly tested in <b>NEET 2025</b>.')),
  span(6, DEF('Living Reactions (in vitro)', 'Isolated metabolic reactions performed in a test tube are <b>neither living nor non-living</b> — they are surely <i>living reactions</i>. Therefore, metabolism inside a cellular boundary is the true defining feature.'))
)}

${NCERT('Growth and reproduction are mutually inclusive events in unicellular organisms (like bacteria, Amoeba, unicellular algae), whereas they are mutually exclusive events in higher (multicellular) plants and animals.')}
${trap('<b>Self-consciousness ≠ Consciousness.</b> Consciousness is the most obvious and technically complicated <i>defining feature of all living organisms</i>. Self-consciousness is unique to <b>humans</b> only.')}

<h3 data-sec="Biodiversity & Systematics">2. Diversity in the Living World, Taxonomy & Systematics</h3>
${C('The total number and types of organisms present on Earth is called <b>biodiversity</b>. Currently, <b>1.7–1.8 million</b> species have been known and described. To study this vast diversity systematically, biologists use three sequential processes: <b>identification</b> (correct description), <b>nomenclature</b> (standardised naming), and <b>classification</b> (grouping into convenient categories based on observable characters).')}

${VS(
  'Taxonomy',
  'Systematics',
  [
    'Term coined by <b>A. P. de Candolle</b>',
    'Process of classification into taxa based on external/internal structure, cell structure, development, and ecological information',
    'Core steps: <b>Characterisation → Identification → Classification → Nomenclature</b>',
    'Does not necessarily include evolutionary history',
  ],
  [
    'Derived from Latin word <i>systema</i> (systematic arrangement)',
    '<b>Carolus Linnaeus</b> used <i>Systema Naturae</i> as the title of his publication',
    'Scope enlarged to include identification, nomenclature, classification',
    '<b>Crucial addition:</b> Takes into account <b>evolutionary relationships</b> between organisms',
  ]
)}

${key('Earliest classifications were based on the <b>uses</b> of various organisms (food, shelter, clothing). Modern taxonomy uses morphology, anatomy, cytology, embryology, and ecological information.')}

<h3 data-sec="Binomial Nomenclature">3. Binomial Nomenclature — ICBN & ICZN Rules</h3>
${C('To avoid confusion caused by local vernacular names, every organism has a single, universally accepted scientific name. Naming follows agreed principles and criteria set by <b>ICBN</b> (<i>International Code for Botanical Nomenclature</i>) for plants and <b>ICZN</b> (<i>International Code of Zoological Nomenclature</i>) for animals. <b>Carolus Linnaeus</b> gave the system of <b>binomial nomenclature</b> — each name has two components: the <b>Generic name</b> and the <b>specific epithet</b>.')}

${MAP(
  'Anatomy of a Valid Binomial Name (ICBN / ICZN)',
  `<svg id="nlw-bin" viewBox="0 0 680 155" width="100%" role="img" aria-label="Anatomy of Mangifera indica Linn.">
    <rect x="60" y="28" width="190" height="48" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="155" y="59" text-anchor="middle" fill="#1e3a8a" font-size="22" font-style="italic" font-weight="700">Mangifera</text>

    <rect x="266" y="28" width="160" height="48" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <text x="346" y="59" text-anchor="middle" fill="#14532d" font-size="22" font-style="italic" font-weight="700">indica</text>

    <rect x="442" y="28" width="140" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="512" y="59" text-anchor="middle" fill="#92400e" font-size="22" font-weight="700">Linn.</text>

    <line x1="155" y1="76" x2="155" y2="96" stroke="#2563eb" stroke-width="1.3"/>
    <text x="155" y="112" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">1. Generic Name (Genus)</text>
    <text x="155" y="126" text-anchor="middle" fill="#334155" font-size="9">Starts with CAPITAL letter</text>
    <text x="155" y="139" text-anchor="middle" fill="#334155" font-size="9">Printed in italics (Latin)</text>

    <line x1="346" y1="76" x2="346" y2="96" stroke="#16a34a" stroke-width="1.3"/>
    <text x="346" y="112" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">2. Specific Epithet</text>
    <text x="346" y="126" text-anchor="middle" fill="#334155" font-size="9">Starts with small letter</text>
    <text x="346" y="139" text-anchor="middle" fill="#334155" font-size="9">Printed in italics (Latin)</text>

    <line x1="512" y1="76" x2="512" y2="96" stroke="#d97706" stroke-width="1.3"/>
    <text x="512" y="112" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">3. Author Citation</text>
    <text x="512" y="126" text-anchor="middle" fill="#334155" font-size="9">Roman (NOT italicized!)</text>
    <text x="512" y="139" text-anchor="middle" fill="#334155" font-size="9">Abbreviated: Linn. (Linnaeus)</text>
  </svg>`,
  'Notice the classic NEET 2019 trap: the author name "Linn." is NEVER italicized and ALWAYS comes at the end in abbreviated Roman type.'
)}

${STEPS('4 Universal Rules of Binomial Nomenclature', [
  '<b>Language & Script:</b> Biological names are generally in <b>Latin</b> and printed in <b>italics</b> (they are Latinised or derived from Latin irrespective of their origin).',
  '<b>Two Components:</b> The first word denotes the <b>Genus</b>; the second word denotes the <b>specific epithet</b>.',
  '<b>Handwritten vs Printed:</b> When handwritten, both words are <b>separately underlined</b>; when printed, they are in <b>italics</b> to indicate Latin origin.',
  '<b>Capitalisation & Author:</b> The genus starts with a <b>capital letter</b>, the specific epithet starts with a <b>small letter</b>. The author’s name appears after the specific epithet in abbreviated Roman form, e.g., <i>Mangifera indica</i> Linn.',
])}

<h3 data-sec="Taxonomic Categories">4. Taxonomic Categories & Hierarchy</h3>
${C('Classification is a hierarchy of steps in which each step represents a rank or <b>category</b>. All categories together constitute the <b>taxonomic hierarchy</b>. Each category is a unit of classification (a rank) commonly termed a <b>taxon</b> (pl.: taxa). There are <b>7 obligate categories</b> — <b>Species</b> is the lowest (basic) category and <b>Kingdom</b> is the highest.')}

${MAP(
  'Taxonomic Hierarchy Pyramid (7 Obligate Categories)',
  `<svg id="nlw-pyr" viewBox="0 0 680 232" width="100%" role="img" aria-label="Taxonomic hierarchy pyramid from Kingdom to Species">
    <defs>
      <marker id="nlw-pa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1,1 L9,5 L1,9 z" fill="#475569"/>
      </marker>
    </defs>
    <polygon points="150,208 530,208 498,180 182,180" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
    <text x="340" y="198" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">KINGDOM (Highest / Broadest)</text>

    <polygon points="184,177 496,177 466,151 214,151" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
    <text x="340" y="168" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">PHYLUM (Animals) / DIVISION (Plants)</text>

    <polygon points="216,148 464,148 436,122 244,122" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.2"/>
    <text x="340" y="139" text-anchor="middle" fill="#854d0e" font-size="10.5" font-weight="700">CLASS</text>

    <polygon points="246,119 434,119 408,93 272,93" fill="#ffedd5" stroke="#ea580c" stroke-width="1.2"/>
    <text x="340" y="110" text-anchor="middle" fill="#9a3412" font-size="10.5" font-weight="700">ORDER (Plants: -ales)</text>

    <polygon points="274,90 406,90 382,64 298,64" fill="#fce7f3" stroke="#db2777" stroke-width="1.2"/>
    <text x="340" y="81" text-anchor="middle" fill="#9d174d" font-size="10.5" font-weight="700">FAMILY (Plants: -aceae)</text>

    <polygon points="300,61 380,61 360,35 320,35" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
    <text x="340" y="52" text-anchor="middle" fill="#5b21b6" font-size="10" font-weight="700">GENUS</text>

    <polygon points="322,32 358,32 340,8" fill="#1e293b"/>
    <text x="340" y="25" text-anchor="middle" fill="#ffffff" font-size="7.5" font-weight="700">SP.</text>

    <line x1="88" y1="200" x2="88" y2="24" stroke="#2563eb" stroke-width="2" marker-end="url(#nlw-pa)"/>
    <text x="74" y="102" text-anchor="end" fill="#1d4ed8" font-size="10" font-weight="700">Similarity</text>
    <text x="74" y="116" text-anchor="end" fill="#1d4ed8" font-size="9">INCREASES ↑</text>

    <line x1="592" y1="24" x2="592" y2="200" stroke="#e11d48" stroke-width="2" marker-end="url(#nlw-pa)"/>
    <text x="606" y="102" text-anchor="start" fill="#be123c" font-size="10" font-weight="700">Number of</text>
    <text x="606" y="116" text-anchor="start" fill="#be123c" font-size="9">organisms ↑</text>
    <text x="606" y="130" text-anchor="start" fill="#475569" font-size="8.5">(Difficulty of</text>
    <text x="606" y="142" text-anchor="start" fill="#475569" font-size="8.5">determining</text>
    <text x="606" y="154" text-anchor="start" fill="#475569" font-size="8.5">relations ↑)</text>
  </svg>`,
  'Ascending order (NEET 2022): Species → Genus → Family → Order → Class → Phylum → Kingdom. As you go UP, common characters decrease.'
)}

${T(
  ['Rank', 'Common Name', 'Key NCERT Examples (Must Memorise!)'],
  [
    ['<b>Species</b>', 'Basic unit', '<i>Panthera <b>leo</b></i> (lion), <i>P. <b>tigris</b></i> (tiger), <i>P. <b>pardus</b></i> (leopard); <i>Solanum <b>tuberosum</b></i> (potato), <i>S. <b>nigrum</b></i> (makoi), <i>S. <b>melongena</b></i> (brinjal); <i>Mangifera <b>indica</b></i>; <i>Homo <b>sapiens</b></i>'],
    ['<b>Genus</b>', 'Related species', '<i><b>Panthera</b></i> (lion, tiger, leopard) vs <i><b>Felis</b></i> (cats); <i><b>Solanum</b></i>, <i><b>Petunia</b></i>, <i><b>Datura</b></i>'],
    ['<b>Family</b>', 'Related genera', '<b>Felidae</b> (<i>Panthera</i> + <i>Felis</i>), <b>Canidae</b> (dogs), <b>Solanaceae</b> (<i>Solanum</i> + <i>Petunia</i> + <i>Datura</i>), <b>Convolvulaceae</b>'],
    ['<b>Order</b>', 'Related families (mainly floral characters)', '<b>Carnivora</b> (Felidae + Canidae), <b>Polymoniales</b> (Convolvulaceae + Solanaceae), <b>Sapindales</b>, <b>Diptera</b>, <b>Primata</b>, <b>Poales</b>'],
    ['<b>Class</b>', 'Related orders', '<b>Mammalia</b> (Primata + Carnivora), <b>Insecta</b>, <b>Dicotyledonae</b>, <b>Monocotyledonae</b>'],
    ['<b>Phylum / Division</b>', 'Related classes', '<b>Chordata</b> (fishes, amphibians, reptiles, birds, mammals — notochord & dorsal hollow neural system); <b>Angiospermae</b> (plants)'],
    ['<b>Kingdom</b>', 'Highest category', '<b>Animalia</b> (all animals), <b>Plantae</b> (all plants)'],
  ]
)}

<h4 style="margin:10px 0 4px;font-size:12px;color:#0f172a">NCERT Table 1.1 — Organisms with Their Taxonomic Categories</h4>
${MATRIX(
  ['Common Name', 'Biological Name', 'Genus', 'Family', 'Order', 'Class', 'Phylum / Division'],
  [
    ['<b>Man</b>', '<i>Homo sapiens</i>', '<i>Homo</i>', 'Hominidae', 'Primata', 'Mammalia', 'Chordata'],
    ['<b>Housefly</b>', '<i>Musca domestica</i>', '<i>Musca</i>', '<b>Muscidae</b>', 'Diptera', 'Insecta', 'Arthropoda'],
    ['<b>Mango</b>', '<i>Mangifera indica</i>', '<i>Mangifera</i>', 'Anacardiaceae', 'Sapindales', 'Dicotyledonae', 'Angiospermae'],
    ['<b>Wheat</b>', '<i>Triticum aestivum</i>', '<i>Triticum</i>', 'Poaceae', 'Poales', 'Monocotyledonae', 'Angiospermae'],
  ]
)}

${key('Mnemonic for 7 obligate categories (descending): <b>K</b>ing <b>P</b>hilip <b>C</b>ame <b>O</b>ver <b>F</b>or <b>G</b>ood <b>S</b>oup → Kingdom, Phylum/Division, Class, Order, Family, Genus, Species. For animals, remember <b>Phylum</b>; for plants, remember <b>Division</b>.')}

<h3 data-sec="Taxonomical Aids">5. Taxonomical Aids (Preservation & Identification Tools)</h3>
${C('Taxonomical aids are collections of actual specimens or analytical reference tools that facilitate <b>identification, naming, and classification</b> of organisms. They are indispensable for agriculture, forestry, industry, and bio-resource studies.')}

${MAP(
  'Taxonomical Aids Classification Matrix (Live vs Dead vs Literary)',
  `<svg id="nlw-aid" viewBox="0 0 680 148" width="100%" role="img" aria-label="Taxonomical aids matrix">
    <rect x="14" y="14" width="208" height="120" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
    <text x="118" y="34" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">EX-SITU LIVE SPECIMENS</text>
    <line x1="28" y1="42" x2="208" y2="42" stroke="#86efac" stroke-width="1"/>
    <text x="28" y="60" fill="#14532d" font-size="10" font-weight="700">• Botanical Gardens</text>
    <text x="38" y="74" fill="#334155" font-size="8.5">Living plants labeled with botanical</text>
    <text x="38" y="85" fill="#334155" font-size="8.5">name &amp; family (Kew, IBG Howrah)</text>
    <text x="28" y="104" fill="#14532d" font-size="10" font-weight="700">• Zoological Parks (Zoos)</text>
    <text x="38" y="118" fill="#334155" font-size="8.5">Wild animals in protected human care;</text>
    <text x="38" y="129" fill="#334155" font-size="8.5">food habits &amp; behaviour study</text>

    <rect x="236" y="14" width="208" height="120" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
    <text x="340" y="34" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">DEAD / PRESERVED SPECIMENS</text>
    <line x1="250" y1="42" x2="430" y2="42" stroke="#93c5fd" stroke-width="1"/>
    <text x="250" y="60" fill="#1e3a8a" font-size="10" font-weight="700">• Herbarium</text>
    <text x="260" y="74" fill="#334155" font-size="8.5">Dried, pressed &amp; preserved plant</text>
    <text x="260" y="85" fill="#334155" font-size="8.5">sheets (quick referral system)</text>
    <text x="250" y="104" fill="#1e3a8a" font-size="10" font-weight="700">• Museum</text>
    <text x="260" y="118" fill="#334155" font-size="8.5">Preserved plants &amp; animals (jars,</text>
    <text x="260" y="129" fill="#334155" font-size="8.5">insect boxes, stuffed, skeletons)</text>

    <rect x="458" y="14" width="208" height="120" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
    <text x="562" y="34" text-anchor="middle" fill="#a16207" font-size="11" font-weight="700">RECORDING / LITERARY AIDS</text>
    <line x1="472" y1="42" x2="652" y2="42" stroke="#fde047" stroke-width="1"/>
    <text x="472" y="60" fill="#854d0e" font-size="9.5" font-weight="700">• Key</text>
    <text x="506" y="60" fill="#334155" font-size="8.5">Analytical, couplet &amp; lead</text>
    <text x="472" y="79" fill="#854d0e" font-size="9.5" font-weight="700">• Flora</text>
    <text x="512" y="79" fill="#334155" font-size="8.5">Habitat &amp; distribution index</text>
    <text x="472" y="98" fill="#854d0e" font-size="9.5" font-weight="700">• Manuals</text>
    <text x="524" y="98" fill="#334155" font-size="8.5">ID names of species in area</text>
    <text x="472" y="117" fill="#854d0e" font-size="9.5" font-weight="700">• Monographs</text>
    <text x="540" y="117" fill="#334155" font-size="8.5">Info on ANY ONE taxon</text>
  </svg>`,
  'Memorise the exact NCERT definitions: Herbarium = quick referral system; Catalogue = methodical alphabetical list; Monograph = any ONE taxon.'
)}

${T(
  ['Taxonomical Aid', 'Key NCERT Fact / Exact Label Details'],
  [
    ['<b>Herbarium</b>', 'Store house of collected plant specimens that are <b>dried, pressed, and preserved on sheets</b>. Label carries: <i>date & place of collection, English/local/botanical names, family, collector’s name</i>. Serves as a <b>quick referral system</b>. (Note: Does NOT carry plant height!)'],
    ['<b>Botanical Gardens</b>', 'Specialised gardens with collections of living plants for reference. Famous: <b>Royal Botanical Garden, Kew (England)</b>; <b>Indian Botanical Garden, Howrah (India)</b>; <b>National Botanical Research Institute (NBRI), Lucknow (India)</b>.'],
    ['<b>Museum</b>', 'Set up in educational institutes; collections of preserved plant and animal specimens in preservative solutions (jars), dry specimens, <b>insect boxes</b> (collected → killed → pinned), stuffed large birds/mammals, and <b>skeletons</b>.'],
    ['<b>Zoological Parks</b>', 'Places where wild animals are kept in protected environments under human care to learn about their <b>food habits and behaviour</b>. Conditions mimic natural habitats.'],
    ['<b>Taxonomic Key</b>', 'Based on <b>contrasting characters</b> generally in a pair called a <b>couplet</b>. Each statement in the key is called a <b>lead</b>. It is <b>analytical</b> in nature. Separate keys are required for each taxonomic category (family, genus, species).'],
    ['<b>Flora</b>', 'Contains the actual account of <b>habitat and distribution</b> of plants of a given area (provides index to plant species found in a particular area).'],
    ['<b>Manuals</b>', 'Useful in providing information for <b>identification of names of species</b> found in an area.'],
    ['<b>Monographs</b>', 'Contain comprehensive information on <b>any one taxon</b>.'],
    ['<b>Catalogues</b>', 'Methodical list enumerating all species found in an area with brief description aiding identification (exact NEET 2018 match!).'],
  ]
)}

${MAP(
  'How a Dichotomous Taxonomic Key Works (Couplet & Lead)',
  `<svg id="nlw-key" viewBox="0 0 680 142" width="100%" role="img" aria-label="Dichotomous taxonomic key flow">
    <defs>
      <marker id="nlw-ka" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1,1 L9,5 L1,9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="14" y="42" width="136" height="58" rx="8" fill="#1e293b"/>
    <text x="82" y="66" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">COUPLET 1</text>
    <text x="82" y="82" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Pair of contrasting</text>
    <text x="82" y="93" text-anchor="middle" fill="#cbd5e1" font-size="8.5">characters</text>

    <line x1="150" y1="58" x2="206" y2="34" stroke="#16a34a" stroke-width="1.5" marker-end="url(#nlw-ka)"/>
    <line x1="150" y1="84" x2="206" y2="108" stroke="#e11d48" stroke-width="1.5" marker-end="url(#nlw-ka)"/>

    <rect x="210" y="14" width="190" height="40" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
    <text x="305" y="31" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">Lead 1a (ACCEPTED ✓)</text>
    <text x="305" y="45" text-anchor="middle" fill="#334155" font-size="8.5">Floral parts in multiples of 4 or 5</text>

    <rect x="210" y="88" width="190" height="40" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.3"/>
    <text x="305" y="105" text-anchor="middle" fill="#be123c" font-size="9.5" font-weight="700">Lead 1b (REJECTED ✗)</text>
    <text x="305" y="119" text-anchor="middle" fill="#334155" font-size="8.5">Floral parts in multiples of 3</text>

    <line x1="400" y1="34" x2="454" y2="34" stroke="#16a34a" stroke-width="1.5" marker-end="url(#nlw-ka)"/>
    <rect x="458" y="14" width="208" height="40" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
    <text x="562" y="31" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700">Move to Couplet 2 → Identify</text>
    <text x="562" y="45" text-anchor="middle" fill="#334155" font-size="8.5">Dicotyledonae (e.g., Mango)</text>

    <line x1="400" y1="108" x2="454" y2="108" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <rect x="458" y="88" width="208" height="40" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
    <text x="562" y="105" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="700">Eliminated for this specimen</text>
    <text x="562" y="119" text-anchor="middle" fill="#64748b" font-size="8.5">Monocotyledonae (e.g., Wheat)</text>
  </svg>`,
  'In every couplet, one lead is accepted and the other is rejected. Keys are generally analytical in nature.'
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. NEET UG 2025 — Reductionist Biology',
  'Which one of the following statements refers to <b>Reductionist Biology</b>?',
  '<b>Answer:</b> The <b>physico-chemical approach</b> to study and understand living organisms. Explaining living processes in terms of physics and chemistry (molecules, atoms, chemical reactions) is called reductionist biology.'
)}
${ex(
  '2. NEET UG 2022 — Taxonomic Hierarchy (Ascending Order)',
  'In the taxonomic categories, which hierarchical arrangement in <b>ascending order</b> is correct in case of animals?',
  '<b>Answer:</b> <b>Kingdom ← Phylum ← Class ← Order ← Family ← Genus ← Species</b> (i.e., Species → Genus → Family → Order → Class → Phylum → Kingdom). Trap: watch out for <i>Division</i> (used for plants) vs <i>Phylum</i> (used for animals).'
)}
${ex(
  '3. NEET UG 2021 — NCERT Table 1.1 Family',
  'Which one of the following belongs to the family <b>Muscidae</b>?',
  '<b>Answer:</b> <b>Housefly</b> (<i>Musca domestica</i>). Compare: Man → Hominidae, Mango → Anacardiaceae, Wheat → Poaceae.'
)}
${ex(
  '4. NEET UG 2019 — Binomial Nomenclature of Mango',
  'Select the correctly written scientific name of Mango which was first described by Carolus Linnaeus.',
  '<b>Answer:</b> <b><i>Mangifera indica</i> Linn.</b> Why others fail: (a) capital <i>I</i> in <i>Indica</i> is wrong, (b) missing <i>Linn.</i> omits author citation, (c) italicised <i>Linn.</i> is wrong because author citation is always in Roman type.'
)}
${ex(
  '5. NEET UG 2018 — Taxonomical Aids Matching',
  'Match: (a) Herbarium (b) Key (c) Museum (d) Catalogue with their NCERT definitions.',
  '<b>Answer:</b> <b>Herbarium</b> → dried, pressed & preserved plant sheets (quick referral system); <b>Key</b> → booklet containing list of contrasting characters (couplet/lead); <b>Museum</b> → place with collection of preserved plants & animals; <b>Catalogue</b> → list enumerating methodically all species in an area with brief description.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the NEET exam hall', [
  '<b>Defining properties of life:</b> Metabolism, Cellular organisation, Consciousness (NOT growth, NOT reproduction, NOT self-consciousness).',
  '<b>Biodiversity count:</b> 1.7–1.8 million known species. ICBN = Botanical, ICZN = Zoological.',
  '<b>Author citation rule:</b> <i>Mangifera indica</i> Linn. — Genus capital, epithet small, both italicised, <b>Linn. NOT italicised</b>.',
  '<b>7 obligate categories:</b> Species → Genus → Family → Order → Class → Phylum (animals) / Division (plants) → Kingdom.',
  '<b>NCERT Table 1.1:</b> Man (<i>Hominidae</i>), Housefly (<i>Muscidae</i>), Mango (<i>Anacardiaceae</i>), Wheat (<i>Poaceae</i>).',
  '<b>Herbarium sheet label:</b> Does NOT include height of the plant.',
  '<b>Key terms:</b> Couplet (pair of contrasting characters), Lead (each statement), analytical in nature.',
  '<b>Literary aids:</b> Flora (habitat & distribution), Manual (ID names), Monograph (any ONE taxon), Catalogue (alphabetical list).',
])}
{{CTA}}`
