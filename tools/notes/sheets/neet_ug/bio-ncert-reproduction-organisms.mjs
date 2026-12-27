import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 12 Chapter 1 revision covering lifespan, asexual reproduction, vegetative propagules, sexual reproduction events, chromosome numbers, and high-yield PYQ traps.',
  refs: ['NCERT Biology Class 12 Ch. 1 (Reproduction in Organisms)', 'NEET UG / AIPMT Official PYQs'],
  scope: 'Lifespan · Asexual reproduction (binary fission, budding, zoospores, conidia, gemmules) · Vegetative propagules (runner, rhizome, sucker, tuber, offset, bulbil) · Sexual reproduction (pre-fertilisation, fertilisation, post-fertilisation) · Oestrous vs Menstrual cycle · Meiocyte vs Gamete chromosome numbers · Parthenogenesis · Oviparous vs Viviparous',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', 'High-yield NCERT base chapter (1 tagged PYQ in 2017–25; frequent concepts in related chapters)'], ['Weightage', '1–2 Qs historically (match-the-column & statement-based)'], ['Focus', 'Vegetative propagules, chromosome numbers (2n vs n), asexual spores, flowering & reproductive cycles'], ['Traps', 'Offset vs runner/sucker, homothallic vs heterothallic, external vs internal fertilisation, meiocyte vs gamete ploidy']])}

${MAP('Big-Picture Concept Map: Reproduction in Organisms', `<svg id="nro-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="nro-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="55" width="115" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="67" y="74" text-anchor="middle" font-weight="700" fill="#0c4a6e">Lifespan</text>
  <text x="67" y="90" text-anchor="middle" font-size="9.5" fill="#0369a1">Birth → Natural death</text>

  <line x1="125" y1="68" x2="178" y2="40" stroke="#475569" stroke-width="1.4" marker-end="url(#nro-arr)"/>
  <line x1="125" y1="86" x2="178" y2="114" stroke="#475569" stroke-width="1.4" marker-end="url(#nro-arr)"/>

  <rect x="182" y="14" width="185" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="274" y="34" text-anchor="middle" font-weight="700" fill="#14532d">Asexual Reproduction</text>
  <text x="274" y="49" text-anchor="middle" font-size="9.5" fill="#166534">1 parent · No gamete fusion</text>
  <text x="274" y="61" text-anchor="middle" font-size="9" fill="#166534">Offspring = Clones</text>

  <rect x="182" y="88" width="185" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="274" y="108" text-anchor="middle" font-weight="700" fill="#78350f">Sexual Reproduction</text>
  <text x="274" y="123" text-anchor="middle" font-size="9.5" fill="#92400e">Gamete formation &amp; fusion</text>
  <text x="274" y="135" text-anchor="middle" font-size="9" fill="#92400e">Genetic variation</text>

  <line x1="367" y1="40" x2="412" y2="40" stroke="#475569" stroke-width="1.4" marker-end="url(#nro-arr)"/>
  <rect x="416" y="12" width="254" height="56" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="1.2"/>
  <text x="543" y="30" text-anchor="middle" font-weight="600" fill="#14532d">Fission · Budding · Spores · Gemmules</text>
  <text x="543" y="45" text-anchor="middle" font-size="9.5" fill="#166534">Vegetative Propagules (Plants):</text>
  <text x="543" y="59" text-anchor="middle" font-size="9" fill="#166534">Runner · Rhizome · Sucker · Tuber · Offset · Bulbil</text>

  <line x1="367" y1="114" x2="412" y2="114" stroke="#475569" stroke-width="1.4" marker-end="url(#nro-arr)"/>
  <rect x="416" y="86" width="254" height="56" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="1.2"/>
  <text x="543" y="104" text-anchor="middle" font-weight="600" fill="#78350f">1. Pre-fertilisation (Gametes, Transfer)</text>
  <text x="543" y="119" text-anchor="middle" font-size="9.5" fill="#92400e">2. Fertilisation (Syngamy / Parthenogenesis)</text>
  <text x="543" y="133" text-anchor="middle" font-size="9" fill="#92400e">3. Post-fertilisation (Zygote, Embryogenesis)</text>
</svg>`, 'Reproduction enables continuity of species generation after generation.')}

<h3 data-sec="Lifespan & Continuity of Species">1. Lifespan &amp; Continuity of Species</h3>
${DEF('Lifespan', 'The period from <b>birth to the natural death</b> of an organism. It represents the entire life duration independent of accidental death.')}
${C('Lifespans are <b>not necessarily correlated with the sizes</b> of organisms. For example, a crow and a parrot have nearly identical body sizes, yet their lifespans differ drastically (15 years vs 140 years). Similarly, a mango tree has a much shorter lifespan than a peepal tree despite comparable sizes.')}
${NCERT('No individual is immortal, except single-celled organisms (because they divide by binary fission into two daughter cells, leaving no dead body behind).')}

${T(['Organism', 'Approx. Lifespan', 'Organism', 'Approx. Lifespan'], [
  ['Mayfly / Butterfly', '1 day / 1–2 weeks', 'Dog', '10–13 years (NCERT blank)'],
  ['Fruit fly (Drosophila)', '~2 weeks (30 days)', 'Crow', '15 years'],
  ['Rice plant', '3–4 months', 'Cow', '20–25 years'],
  ['Wheat plant', '4–5 months', 'Horse', '60 years'],
  ['Rose bush', '5–7 years', 'Crocodile', '60 years'],
  ['Banana plant', '20–25 years', 'Elephant', '60–75 years'],
  ['Parrot', '140 years', 'Tortoise', '100–150 years'],
  ['Banyan tree', '200–300+ years', 'Peepal tree', '2000–3000 years'],
])}
${key('Single-celled organisms like <i>Amoeba</i> and bacteria are considered <b>biologically immortal</b> because their parent body directly transforms into daughter cells during binary fission.')}

<h3 data-sec="Asexual Reproduction">2. Asexual Reproduction</h3>
${DEF('Asexual Reproduction', 'Production of offspring by a <b>single parent</b> with or without the involvement of gamete formation (no fusion of gametes). Offspring are both <b>morphologically and genetically identical</b> to one another and the parent — called <b>clones</b>.')}
${C('It is common among single-celled organisms, and in plants and animals with relatively simple organisations. In Protists and Monerans, cell division itself is a mode of reproduction.')}

${MAP('Key Asexual Reproductive Structures (NCERT)', `<svg id="nro-fission" viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <!-- 1. Binary fission -->
  <g transform="translate(10,12)">
    <rect x="0" y="0" width="122" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <ellipse cx="42" cy="52" rx="18" ry="12" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
    <circle cx="42" cy="52" r="4" fill="#0369a1"/>
    <path d="M62 52 L73 52" stroke="#475569" stroke-width="1.2"/>
    <ellipse cx="90" cy="40" rx="12" ry="9" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
    <circle cx="90" cy="40" r="2.8" fill="#0369a1"/>
    <ellipse cx="90" cy="65" rx="12" ry="9" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
    <circle cx="90" cy="65" r="2.8" fill="#0369a1"/>
    <text x="61" y="101" text-anchor="middle" font-weight="700" fill="#0f172a">Binary Fission</text>
    <text x="61" y="115" text-anchor="middle" font-size="9" fill="#475569">Amoeba, Paramecium</text>
  </g>
  <!-- 2. Budding -->
  <g transform="translate(144,12)">
    <rect x="0" y="0" width="122" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <ellipse cx="52" cy="58" rx="20" ry="24" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/>
    <circle cx="52" cy="58" r="5" fill="#b45309"/>
    <circle cx="76" cy="40" r="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <circle cx="76" cy="40" r="2.5" fill="#b45309"/>
    <text x="61" y="101" text-anchor="middle" font-weight="700" fill="#0f172a">Budding (Unequal)</text>
    <text x="61" y="115" text-anchor="middle" font-size="9" fill="#475569">Yeast, Hydra</text>
  </g>
  <!-- 3. Zoospores -->
  <g transform="translate(278,12)">
    <rect x="0" y="0" width="122" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <ellipse cx="61" cy="54" rx="18" ry="22" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.4"/>
    <circle cx="61" cy="58" r="6" fill="#15803d"/>
    <path d="M56 33 Q42 18 32 24" fill="none" stroke="#15803d" stroke-width="1.4"/>
    <path d="M66 33 Q80 18 90 24" fill="none" stroke="#15803d" stroke-width="1.4"/>
    <text x="61" y="101" text-anchor="middle" font-weight="700" fill="#0f172a">Zoospores (Motile)</text>
    <text x="61" y="115" text-anchor="middle" font-size="9" fill="#475569">Chlamydomonas</text>
  </g>
  <!-- 4. Conidia -->
  <g transform="translate(412,12)">
    <rect x="0" y="0" width="122" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="61" y1="84" x2="61" y2="52" stroke="#7c3aed" stroke-width="2.2"/>
    <line x1="61" y1="60" x2="43" y2="45" stroke="#7c3aed" stroke-width="1.6"/>
    <line x1="61" y1="60" x2="79" y2="45" stroke="#7c3aed" stroke-width="1.6"/>
    <circle cx="43" cy="39" r="4.5" fill="#ddd6fe" stroke="#7c3aed"/>
    <circle cx="43" cy="29" r="4.5" fill="#ddd6fe" stroke="#7c3aed"/>
    <circle cx="61" cy="44" r="4.5" fill="#ddd6fe" stroke="#7c3aed"/>
    <circle cx="61" cy="34" r="4.5" fill="#ddd6fe" stroke="#7c3aed"/>
    <circle cx="61" cy="24" r="4.5" fill="#ddd6fe" stroke="#7c3aed"/>
    <circle cx="79" cy="39" r="4.5" fill="#ddd6fe" stroke="#7c3aed"/>
    <circle cx="79" cy="29" r="4.5" fill="#ddd6fe" stroke="#7c3aed"/>
    <text x="61" y="101" text-anchor="middle" font-weight="700" fill="#0f172a">Conidia (Non-motile)</text>
    <text x="61" y="115" text-anchor="middle" font-size="9" fill="#475569">Penicillium</text>
  </g>
  <!-- 5. Gemmules -->
  <g transform="translate(546,12)">
    <rect x="0" y="0" width="122" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <circle cx="61" cy="54" r="23" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>
    <rect x="55" y="26" width="12" height="8" fill="#f8fafc"/>
    <circle cx="54" cy="48" r="4" fill="#fb7185"/>
    <circle cx="68" cy="48" r="4" fill="#fb7185"/>
    <circle cx="54" cy="60" r="4" fill="#fb7185"/>
    <circle cx="68" cy="60" r="4" fill="#fb7185"/>
    <circle cx="61" cy="54" r="4" fill="#e11d48"/>
    <text x="61" y="101" text-anchor="middle" font-weight="700" fill="#0f172a">Gemmules (Internal)</text>
    <text x="61" y="115" text-anchor="middle" font-size="9" fill="#475569">Sponge (Spongilla)</text>
  </g>
</svg>`, 'All five asexual structures are exact NCERT Class 12 diagram staples.')}

${T(['Asexual Mode', 'Key Feature', 'NCERT Exact Examples'], [
  ['Binary Fission', 'Cell divides into two equal halves; rapid multiplication', '<i>Amoeba</i>, <i>Paramecium</i>, bacteria'],
  ['Encystation &amp; Sporulation', 'Under unfavourable conditions, <i>Amoeba</i> withdraws pseudopodia, secretes 3-layered hard cyst; divides by multiple fission into pseudopodiospores', '<i>Amoeba</i> (under stress)'],
  ['Budding (External)', 'Unequal division; small bud remains attached initially, then separates', 'Yeast (fungi), <i>Hydra</i> (animal)'],
  ['Fragmentation', 'Body breaks into pieces; each fragment grows into adult', '<i>Hydra</i>, <i>Planaria</i>, <i>Spirogyra</i>'],
  ['Zoospores', 'Microscopic, <b>motile</b> (flagellated) asexual spores', '<i>Chlamydomonas</i> (Algae)'],
  ['Conidia', 'Exogenously produced, <b>non-motile</b> spores in chains', '<i>Penicillium</i> (Fungi)'],
  ['Gemmules', 'Internal buds formed during unfavourable conditions', 'Sponges (e.g. <i>Spongilla</i>)'],
])}

<h3 data-sec="Vegetative Propagation in Plants">3. Vegetative Propagation in Plants</h3>
${C('In plants, the term <b>vegetative reproduction</b> is frequently used instead of asexual reproduction. The units of vegetative propagation capable of giving rise to new offspring are called <b>vegetative propagules</b>. Because formation of these structures does not involve two parents, the process is strictly asexual.')}

${MAP('Six Major Vegetative Propagules (NEET Match-the-Column Favourite)', `<svg id="nro-propagules" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <!-- 1. Runner -->
  <g transform="translate(8,10)">
    <rect x="0" y="0" width="104" height="132" rx="7" fill="#f0fdf4" stroke="#86efac"/>
    <line x1="8" y1="68" x2="96" y2="68" stroke="#92400e" stroke-width="1.2" stroke-dasharray="3,2"/>
    <path d="M22 68 L82 68" stroke="#16a34a" stroke-width="2.5"/>
    <path d="M22 68 L16 42 M22 68 L28 42 M82 68 L76 42 M82 68 L88 42" stroke="#15803d" stroke-width="2"/>
    <path d="M22 68 L18 82 M22 68 L26 82 M82 68 L78 82 M82 68 L86 82" stroke="#78350f" stroke-width="1.3"/>
    <text x="52" y="106" text-anchor="middle" font-weight="700" fill="#14532d">Runner</text>
    <text x="52" y="121" text-anchor="middle" font-size="8.8" fill="#166534">Grass, Oxalis</text>
  </g>
  <!-- 2. Rhizome -->
  <g transform="translate(120,10)">
    <rect x="0" y="0" width="104" height="132" rx="7" fill="#fefce8" stroke="#fde047"/>
    <path d="M20 62 Q36 52 52 60 Q68 68 84 56 Q88 68 74 74 Q50 80 24 72 Z" fill="#eab308" stroke="#a16207" stroke-width="1.3"/>
    <line x1="38" y1="56" x2="38" y2="75" stroke="#a16207" stroke-width="1"/>
    <line x1="60" y1="62" x2="60" y2="76" stroke="#a16207" stroke-width="1"/>
    <path d="M38 56 L36 38 M60 62 L62 40" stroke="#15803d" stroke-width="2"/>
    <text x="52" y="106" text-anchor="middle" font-weight="700" fill="#713f12">Rhizome</text>
    <text x="52" y="121" text-anchor="middle" font-size="8.8" fill="#854d0e">Ginger, Turmeric</text>
  </g>
  <!-- 3. Sucker -->
  <g transform="translate(232,10)">
    <rect x="0" y="0" width="104" height="132" rx="7" fill="#f0fdf4" stroke="#86efac"/>
    <line x1="8" y1="60" x2="96" y2="60" stroke="#92400e" stroke-width="1.2" stroke-dasharray="3,2"/>
    <path d="M26 78 Q52 80 78 52" fill="none" stroke="#16a34a" stroke-width="2.5"/>
    <line x1="26" y1="78" x2="26" y2="34" stroke="#15803d" stroke-width="2.4"/>
    <line x1="78" y1="52" x2="78" y2="36" stroke="#15803d" stroke-width="2.4"/>
    <text x="52" y="106" text-anchor="middle" font-weight="700" fill="#14532d">Sucker</text>
    <text x="52" y="121" text-anchor="middle" font-size="8.8" fill="#166534">Banana, Mint</text>
  </g>
  <!-- 4. Tuber -->
  <g transform="translate(344,10)">
    <rect x="0" y="0" width="104" height="132" rx="7" fill="#fef3c7" stroke="#fcd34d"/>
    <ellipse cx="52" cy="58" rx="30" ry="20" fill="#d97706" fill-opacity="0.35" stroke="#92400e" stroke-width="1.4"/>
    <circle cx="38" cy="52" r="2.8" fill="#78350f"/>
    <circle cx="58" cy="48" r="2.8" fill="#78350f"/>
    <circle cx="64" cy="64" r="2.8" fill="#78350f"/>
    <path d="M58 46 L60 32" stroke="#15803d" stroke-width="2"/>
    <text x="52" y="106" text-anchor="middle" font-weight="700" fill="#78350f">Tuber (Eyes)</text>
    <text x="52" y="121" text-anchor="middle" font-size="8.8" fill="#92400e">Potato</text>
  </g>
  <!-- 5. Offset -->
  <g transform="translate(456,10)">
    <rect x="0" y="0" width="104" height="132" rx="7" fill="#eff6ff" stroke="#93c5fd"/>
    <path d="M8 66 Q52 60 96 66" fill="none" stroke="#3b82f6" stroke-width="1.3"/>
    <line x1="28" y1="62" x2="76" y2="62" stroke="#16a34a" stroke-width="2.6"/>
    <ellipse cx="28" cy="48" rx="10" ry="12" fill="#bbf7d0" stroke="#15803d"/>
    <ellipse cx="76" cy="48" rx="10" ry="12" fill="#bbf7d0" stroke="#15803d"/>
    <path d="M28 62 L24 80 M28 62 L32 80 M76 62 L72 80 M76 62 L80 80" stroke="#1e3a8a" stroke-width="1.2"/>
    <text x="52" y="106" text-anchor="middle" font-weight="700" fill="#1e3a8a">Offset</text>
    <text x="52" y="121" text-anchor="middle" font-size="8.8" fill="#1d4ed8">Water hyacinth</text>
  </g>
  <!-- 6. Bulbil -->
  <g transform="translate(568,10)">
    <rect x="0" y="0" width="104" height="132" rx="7" fill="#faf5ff" stroke="#d8b4fe"/>
    <ellipse cx="52" cy="54" rx="14" ry="20" fill="#a855f7" fill-opacity="0.3" stroke="#6b21a8" stroke-width="1.4"/>
    <path d="M44 42 Q52 28 60 42" fill="#d8b4fe" stroke="#6b21a8" stroke-width="1.2"/>
    <path d="M40 70 L64 70" stroke="#6b21a8" stroke-width="1.5"/>
    <text x="52" y="106" text-anchor="middle" font-weight="700" fill="#581c87">Bulbil</text>
    <text x="52" y="121" text-anchor="middle" font-size="8.8" fill="#6b21a8">Agave</text>
  </g>
</svg>`, 'Adventitious buds also arise from leaf notches of Bryophyllum.')}

${T(['Vegetative Propagule', 'Origin / Structure', 'NCERT Exact Examples'], [
  ['Runner', 'Sub-aerial stem growing horizontally on soil surface', 'Grass, <i>Oxalis</i>, Strawberry'],
  ['Rhizome', 'Underground fleshy horizontal stem with nodes &amp; internodes', 'Ginger, Turmeric, Banana'],
  ['Sucker', 'Lateral branch from underground stem growing obliquely upward', 'Banana, Pineapple, Mint, <i>Chrysanthemum</i>'],
  ['Tuber', 'Swollen underground stem tip with axillary buds called <b>eyes</b>', 'Potato (<i>Solanum tuberosum</i>)'],
  ['Offset', 'One internode long, thick aquatic runner bearing rosette of leaves', 'Water hyacinth (<i>Eichhornia</i>), <i>Pistia</i>'],
  ['Bulb', 'Reduced disc-like stem surrounded by fleshy scale leaves', 'Onion, Garlic'],
  ['Bulbil', 'Fleshy axillary/floral bud that detaches to form a new plant', '<i>Agave</i>, <i>Dioscorea</i>'],
  ['Leaf buds', 'Adventitious buds arising from notches at leaf margins', '<i>Bryophyllum</i>'],
])}

${trap('<b>Terror of Bengal (Water hyacinth / <i>Eichhornia crassipes</i>):</b> Introduced in India for its beautiful flowers and shape of leaves. It propagates vegetatively via <b>offsets</b> at a phenomenal rate, drains <b>oxygen</b> from standing water, and causes death of fishes.')}

<h3 data-sec="Sexual Reproduction & Life Phases">4. Sexual Reproduction &amp; Life Cycle Phases</h3>
${C('Sexual reproduction involves formation of male and female gametes (by the same or different individuals of opposite sex), fusion of gametes to form a zygote, and development of the new organism. It is an <b>elaborate, complex, and slow</b> process compared to asexual reproduction, producing offspring with <b>genetic variation</b>.')}

${MAP('Three Phases of Life Cycle & Reproductive Cycles', `<svg id="nro-phases" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <rect x="20" y="18" width="190" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="115" y="38" text-anchor="middle" font-weight="700" fill="#1e40af">1. Juvenile / Vegetative</text>
  <text x="115" y="53" text-anchor="middle" font-size="9" fill="#1d4ed8">Growth &amp; maturation (pre-reproductive)</text>

  <rect x="220" y="18" width="240" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="340" y="38" text-anchor="middle" font-weight="700" fill="#166534">2. Reproductive Phase</text>
  <text x="340" y="53" text-anchor="middle" font-size="9" fill="#15803d">Flowering / Gamete production &amp; mating</text>

  <rect x="470" y="18" width="190" height="44" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="565" y="38" text-anchor="middle" font-weight="700" fill="#991b1b">3. Senescent Phase</text>
  <text x="565" y="53" text-anchor="middle" font-size="9" fill="#b91c1c">Slowing metabolism → Old age → Death</text>

  <rect x="20" y="76" width="315" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="177" y="96" text-anchor="middle" font-weight="600" fill="#92400e">Oestrous Cycle: Non-primate mammals (cow, sheep, rat, deer, dog)</text>

  <rect x="345" y="76" width="315" height="32" rx="6" fill="#f3e8ff" stroke="#9333ea"/>
  <text x="502" y="96" text-anchor="middle" font-weight="600" fill="#6b21a8">Menstrual Cycle: Primate mammals (monkey, ape, human)</text>
</svg>`, 'Hormones are responsible for transitions between the three phases; interaction between hormones and environmental factors regulates reproduction.')}

${VS('Oestrous Cycle vs Menstrual Cycle', [
  ['Occurs in', '<b>Non-primate mammals</b> (cows, sheep, rats, deers, dogs, tigers)', '<b>Primate mammals</b> (monkeys, apes, humans)'],
  ['Heat period', 'Female receptive to male only during <b>heat (oestrus)</b> phase', 'No heat period; active throughout reproductive phase'],
  ['Endometrium', 'Reabsorbed internally; no menstrual bleeding', 'Shed periodically with blood flow (menstruation)'],
])}
${NCERT('<b>Unusual flowering phenomena:</b> <b>Bamboo</b> species flower only <b>once in their lifetime</b> (generally after 50–100 years), produce large number of fruits, and die. <b><i>Strobilanthus kunthiana</i> (Neelakuranji)</b> flowers once in <b>12 years</b> (last mass bloom in Sept–Oct 2006; hilly areas of Kerala, Karnataka, Tamil Nadu turned blue).')}
${key('<b>Seasonal breeders</b> exhibit reproductive cycles only during favourable seasons in their reproductive phase. <b>Continuous breeders</b> are reproductively active throughout their reproductive phase.')}

<h3 data-sec="Pre-fertilisation Events">5. Events in Sexual Reproduction: Pre-fertilisation</h3>
${C('Pre-fertilisation includes all events prior to fusion of gametes: <b>(i) Gametogenesis</b> (formation of gametes) and <b>(ii) Gamete transfer</b>.')}

${MAP('Gamete Types & Sexuality Terms', `<svg id="nro-gametes" viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <rect x="12" y="12" width="205" height="104" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="114" y="30" text-anchor="middle" font-weight="700" fill="#14532d">Homogametes (Isogametes)</text>
  <circle cx="88" cy="64" r="12" fill="#bbf7d0" stroke="#15803d"/>
  <path d="M84 52 L76 38 M92 52 L100 38" stroke="#15803d" stroke-width="1.2"/>
  <circle cx="140" cy="64" r="12" fill="#bbf7d0" stroke="#15803d"/>
  <path d="M136 52 L128 38 M144 52 L152 38" stroke="#15803d" stroke-width="1.2"/>
  <text x="114" y="94" text-anchor="middle" font-size="9.5" fill="#166534">Morphologically identical</text>
  <text x="114" y="107" text-anchor="middle" font-size="9" fill="#166534">Ex: Cladophora (alga)</text>

  <rect x="236" y="12" width="205" height="104" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="338" y="30" text-anchor="middle" font-weight="700" fill="#1e3a8a">Heterogametes (Algae)</text>
  <circle cx="308" cy="64" r="18" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/>
  <text x="308" y="68" text-anchor="middle" font-size="8.5" font-weight="600" fill="#92400e">Ovum</text>
  <circle cx="364" cy="66" r="5" fill="#93c5fd" stroke="#1d4ed8"/>
  <path d="M369 66 Q382 60 390 70" fill="none" stroke="#1d4ed8" stroke-width="1.2"/>
  <text x="338" y="94" text-anchor="middle" font-size="9.5" fill="#1e40af">Large egg + small antherozoid</text>
  <text x="338" y="107" text-anchor="middle" font-size="9" fill="#1e40af">Ex: Fucus (brown alga)</text>

  <rect x="460" y="12" width="208" height="104" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.3"/>
  <text x="564" y="30" text-anchor="middle" font-weight="700" fill="#881337">Heterogametes (Humans)</text>
  <circle cx="534" cy="64" r="18" fill="#fecdd3" stroke="#be123c" stroke-width="1.4"/>
  <text x="534" y="68" text-anchor="middle" font-size="8.5" font-weight="600" fill="#881337">Ovum</text>
  <circle cx="586" cy="64" r="4.5" fill="#e11d48"/>
  <path d="M590 64 Q604 58 614 66" fill="none" stroke="#e11d48" stroke-width="1.4"/>
  <text x="564" y="94" text-anchor="middle" font-size="9.5" fill="#9f1239">Non-motile ovum + motile sperm</text>
  <text x="564" y="107" text-anchor="middle" font-size="9" fill="#9f1239">Ex: Homo sapiens</text>
</svg>`, 'Majority of sexually reproducing organisms produce two morphologically distinct heterogametes.')}

${T(['Sexuality Term', 'Meaning', 'NCERT Exact Examples'], [
  ['<b>Homothallic / Monoecious</b>', 'Bisexual condition (both male &amp; female structures on same plant)', 'Cucurbits, Coconuts, <i>Chara</i>'],
  ['<b>Heterothallic / Dioecious</b>', 'Unisexual condition (staminate &amp; pistillate flowers on separate plants)', 'Papaya, Date palm, <i>Marchantia</i>'],
  ['<b>Bisexual (Hermaphrodite)</b>', 'Animals possessing both male &amp; female reproductive organs', 'Earthworms, Sponge, Tapeworm, Leech'],
  ['<b>Unisexual animals</b>', 'Separate male &amp; female individuals', 'Cockroach, Humans, Birds'],
])}

${bento(
  span(6, F('Ploidy of Gametes', '$\\text{Gametes are ALWAYS haploid } (n)$', 'Regardless of parent ploidy')),
  span(6, F('Ploidy of Meiocyte', '$\\text{Meiocyte} = 2n \\xrightarrow{\\text{Meiosis}} \\text{Gamete } (n)$', 'Diploid gamete mother cell'))
)}
${C('<b>Cell division during gamete formation:</b> In <b>haploid</b> parents (Monera, Fungi, Algae, Bryophytes), gametes are produced by <b>mitosis</b>. In <b>diploid</b> parents (Pteridophytes, Gymnosperms, Angiosperms, most animals including humans), specialised cells called <b>meiocytes (2n)</b> undergo <b>meiosis</b> to produce haploid gametes (n).')}

${T(['Organism', 'Meiocyte (2n)', 'Gamete (n)', 'Organism', 'Meiocyte (2n)', 'Gamete (n)'], [
  ['Human beings', '46', '23', 'Potato', '48', '24'],
  ['House fly', '12', '6', 'Butterfly', '380', '190'],
  ['Rat', '42', '21', 'Onion', '16', '8'],
  ['Dog', '78', '39', 'Ophioglossum (fern)', '1260', '630'],
  ['Cat', '38', '19', 'Apple', '34', '17'],
  ['Fruit fly', '8', '4', 'Rice', '24', '12'],
  ['Maize', '20', '10', '', '', ''],
])}
${key('<b>Gamete transfer:</b> Usually the male gamete is motile and female is stationary (except a few fungi and algae where both are motile). In algae, bryophytes, and pteridophytes, <b>water</b> is the medium for gamete transfer. In seed plants, <b>pollen grains</b> carry male gametes via <b>pollination</b>.')}

<h3 data-sec="Fertilisation & Post-fertilisation Events">6. Fertilisation &amp; Post-fertilisation Events</h3>
${MAP('Sexual Reproduction Flow: Syngamy to Embryogenesis', `<svg id="nro-sex-events" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <defs>
    <marker id="nro-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="112" height="52" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="64" y="55" text-anchor="middle" font-weight="700" fill="#0c4a6e">Gametes (n)</text>
  <text x="64" y="70" text-anchor="middle" font-size="9" fill="#0369a1">Male + Female</text>

  <line x1="120" y1="60" x2="152" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#nro-arr2)"/>

  <rect x="156" y="34" width="120" height="52" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="216" y="55" text-anchor="middle" font-weight="700" fill="#78350f">Syngamy</text>
  <text x="216" y="70" text-anchor="middle" font-size="9" fill="#92400e">External or Internal</text>

  <line x1="276" y1="60" x2="308" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#nro-arr2)"/>

  <rect x="312" y="34" width="108" height="52" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="366" y="55" text-anchor="middle" font-weight="700" fill="#14532d">Zygote (2n)</text>
  <text x="366" y="70" text-anchor="middle" font-size="9" fill="#166534">Vital link (1 cell)</text>

  <line x1="420" y1="60" x2="452" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#nro-arr2)"/>

  <rect x="456" y="18" width="214" height="84" rx="7" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="563" y="38" text-anchor="middle" font-weight="700" fill="#4c1d95">Embryogenesis</text>
  <text x="563" y="54" text-anchor="middle" font-size="9" fill="#5b21b6">Cell division (mitosis) → ↑ cell count</text>
  <text x="563" y="68" text-anchor="middle" font-size="9" fill="#5b21b6">Cell differentiation → Tissues/Organs</text>
  <text x="563" y="88" text-anchor="middle" font-size="9" font-weight="600" fill="#6d28d9">Oviparous (eggs) · Viviparous (young)</text>
</svg>`, 'Every sexually reproducing organism, including humans, begins life as a single cell — the zygote.')}

${VS('External vs Internal Fertilisation', [
  ['Site of syngamy', 'Outside the body in external medium (usually <b>water</b>)', 'Inside the body of the organism (female)'],
  ['Gamete number', 'Very large number of both gametes released (high loss)', 'Large number of sperms, fewer eggs'],
  ['Offspring safety', 'Extremely vulnerable to predators up to adulthood', 'Greater chance of survival'],
  ['Examples', 'Most algae, bony fishes, amphibians (frog)', 'Fungi, higher animals (reptiles, birds, mammals), majority of plants (bryophytes to angiosperms)'],
])}

${DEF('Parthenogenesis', 'Development of a new organism from the <b>female gamete without fertilisation</b>. Exact NCERT examples: <b>Rotifers, honeybees, some lizards, and birds (turkey)</b>.')}
${key('<b>Zygote is the vital link</b> that ensures continuity of species between organisms of one generation and the next. In fungi and algae, zygote develops a thick wall resistant to desiccation and damage, resting before germination.')}
${VS('Oviparous vs Viviparous Animals', [
  ['Development', 'Zygote develops <b>outside</b> female body inside fertilised/unfertilised eggs', 'Zygote develops into young one <b>inside</b> the body of female'],
  ['Protection', 'Calcareous shell (reptiles, birds) protects laid eggs in safe places', 'Proper embryonic care and protection → higher survival rate'],
  ['Examples', 'Reptiles, Birds', 'Majority of mammals including human beings'],
])}
${NCERT('<b>Post-fertilisation in flowering plants:</b> Zygote → <b>Embryo</b> · Ovules → <b>Seeds</b> · Ovary → <b>Fruit</b> · Ovary wall → <b>Pericarp</b> (thick protective wall). Sepals, petals, and stamens usually wither and fall off.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2017 — Vegetative Propagules (Match)', 'Which of the following pairs is <b>not</b> correctly matched? (a) Rhizome — Banana (b) Binary fission — <i>Sargassum</i> (c) Conidia — <i>Penicillium</i> (d) Offset — Water hyacinth', '<b>(b)</b> <i>Sargassum</i> is a brown alga reproducing by fragmentation/sexual means, whereas binary fission is typical of unicellular organisms like <i>Amoeba</i> and bacteria. Rhizome (banana), conidia (<i>Penicillium</i>), and offset (water hyacinth) are exact NCERT matches.')}
${ex('2. Chromosome Number Logic', 'If the meiocyte of an organism has 48 chromosomes (like potato), how many chromosomes are present in its gamete and zygote?', 'Meiocyte = $2n = 48 \\implies$ Gamete = $n = \\mathbf{24}$. Zygote = $n + n = 2n = \\mathbf{48}$.')}
${ex('3. Oestrous vs Menstrual Cycle', 'Which set of mammals exhibits the <b>oestrous cycle</b>?', 'Non-primate mammals such as <b>cows, sheep, rats, deers, dogs, and tigers</b>. Monkeys, apes, and humans are primates and exhibit the menstrual cycle.')}
${ex('4. Parthenogenesis NCERT Recall', 'Identify the bird that shows parthenogenesis according to NCERT.', '<b>Turkey</b>. Along with rotifers, honeybees, and some lizards, turkey forms new organisms from unfertilised female gametes.')}
${ex('5. Terror of Bengal Mechanism', 'Why is water hyacinth called the "Terror of Bengal"?', 'It is an invasive aquatic weed propagating rapidly by <b>offsets</b> in standing water. It drains dissolved <b>oxygen</b> from water, leading to death of fishes.')}
${ex('6. Unusual Flowering', 'Name the plant that flowers once in 12 years and caused hilly areas of Kerala, Karnataka, and Tamil Nadu to turn blue in 2006.', '<b><i>Strobilanthus kunthiana</i> (Neelakuranji)</b>. (Bamboo flowers once in a lifetime, after 50–100 years.)')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Single-celled organisms (<i>Amoeba</i>, bacteria) = <b>no natural death</b> (biologically immortal).',
  'Asexual spores: <b>Zoospores</b> (motile, <i>Chlamydomonas</i>) · <b>Conidia</b> (non-motile, <i>Penicillium</i>) · <b>Gemmules</b> (internal buds, sponge).',
  'Vegetative propagules: Runner (grass), Rhizome (ginger/banana), Sucker (banana/mint), Tuber (potato eyes), Offset (water hyacinth), Bulbil (<i>Agave</i>), Leaf buds (<i>Bryophyllum</i>).',
  '<b>Homothallic/Monoecious</b>: Cucurbits, coconuts, <i>Chara</i> · <b>Heterothallic/Dioecious</b>: Papaya, date palm, <i>Marchantia</i>.',
  '<b>Meiocyte (2n) → Gamete (n)</b>: Human 46→23, Fruit fly 8→4, Housefly 12→6, Onion 16→8, Maize 20→10, Rice 24→12, Potato 48→24, Butterfly 380→190, <i>Ophioglossum</i> 1260→630.',
  '<b>Parthenogenesis</b>: Rotifers, honeybees, some lizards, turkey.',
  'Flowering plant post-fertilisation: Ovule → Seed · Ovary → Fruit · Ovary wall → Pericarp.',
])}
{{CTA}}`
