import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NEET UG revision of Evolution: origin of life, Miller-Urey experiment, evidences & adaptive radiation, Darwinism vs de Vries, Hardy-Weinberg equilibrium, geological time scale, and human evolution with exact NCERT numbers.',
  refs: ['NCERT Class 12 Biology Ch. 6 (Evolution)', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'Origin of life, Oparin-Haldane, Miller-Urey, Homologous vs Analogous, Adaptive radiation, Industrial melanism, Natural selection types, Darwinism, Lamarckism, de Vries, Hardy-Weinberg, Geological eras, Human evolution',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '24 MCQs'],
  ['Top Subtopics', 'Natural Selection (11), Human Evolution (9)'],
  ['Origin & HW', 'Origin of Life (3), Hardy-Weinberg (1)'],
  ['Top Traps', 'Homologous vs Analogous, Cranial capacity, Era matching'],
])}

${MAP('Big-Picture Concept Map — Evolution', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of Evolution">
  <defs>
    <marker id="evo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#475569" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="112" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="64" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Origin of Life</text>
  <text x="64" y="86" text-anchor="middle" font-size="9" fill="#334155">Oparin-Haldane</text>

  <line x1="120" y1="74" x2="146" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#evo-arr)"/>

  <rect x="148" y="48" width="116" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="206" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Evidences</text>
  <text x="206" y="86" text-anchor="middle" font-size="9" fill="#334155">Fossils · Anatomy</text>

  <line x1="264" y1="60" x2="294" y2="38" stroke="#475569" stroke-width="1.4" marker-end="url(#evo-arr)"/>
  <line x1="264" y1="88" x2="294" y2="110" stroke="#475569" stroke-width="1.4" marker-end="url(#evo-arr)"/>

  <rect x="296" y="10" width="132" height="52" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="362" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Mechanisms</text>
  <text x="362" y="48" text-anchor="middle" font-size="9" fill="#334155">Darwin · de Vries</text>

  <rect x="296" y="86" width="132" height="52" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="362" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Hardy-Weinberg</text>
  <text x="362" y="124" text-anchor="middle" font-size="9" fill="#334155">p² + 2pq + q² = 1</text>

  <line x1="428" y1="36" x2="462" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#evo-arr)"/>
  <line x1="428" y1="112" x2="462" y2="86" stroke="#475569" stroke-width="1.4" marker-end="url(#evo-arr)"/>

  <rect x="464" y="48" width="98" height="52" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="513" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Geo. Eras</text>
  <text x="513" y="86" text-anchor="middle" font-size="9" fill="#334155">500–65 mya</text>

  <line x1="562" y1="74" x2="584" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#evo-arr)"/>

  <rect x="586" y="48" width="86" height="52" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="629" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Humans</text>
  <text x="629" y="86" text-anchor="middle" font-size="9" fill="#334155">15 mya → Now</text>
</svg>`, 'Flow from chemical evolution on primitive Earth through biological evidences, mechanisms, population genetics, and geological eras to modern Homo sapiens.')}

<h3 data-sec="Origin of Life & Miller-Urey">1. Origin of Life &amp; Miller-Urey Experiment</h3>
${C('Stellar distances are measured in light years. The <b>Big Bang theory</b> explains the origin of the universe (~20 billion years ago). Earth formed ~<b>4.5 billion years ago</b> with no atmosphere; water vapour, CH₄, CO₂, and NH₃ released from molten mass covered the surface. UV rays split H₂O into H₂ (escaped) and O₂; oxygen combined with NH₃ and CH₄ to form water, CO₂, and ozone layer. Life appeared ~<b>4 billion years ago</b> (500 million years after Earth formed).')}

${T(
  ['Theory', 'Core Claim', 'Status / Key Figure'],
  [
    ['Special Creation', 'All living organisms created as such; diversity unchanged; Earth ~4000 yrs old', 'Rejected by Darwin & fossil record'],
    ['Panspermia (Cosmozoic)', 'Units of life called <b>spores</b> transferred from other planets to Earth', 'Favoured by some astronomers'],
    ['Spontaneous Generation', 'Life came out of decaying & rotting matter (straw, mud)', 'Disproved by <b>Louis Pasteur</b> (swan-neck flask)'],
    ['Chemical Evolution (Oparin–Haldane)', 'First form of life came from pre-existing non-living organic molecules (RNA, protein)', 'Accepted; Oparin (Russia) & Haldane (England)'],
  ]
)}

${MAP('S.L. Miller Experiment (1953) — Schematic Apparatus', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Miller-Urey experiment schematic">
  <defs>
    <marker id="evo-marr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#334155" stroke-width="1.6" stroke-linecap="round"/>
    </marker>
  </defs>
  <!-- Boiling flask -->
  <circle cx="95" cy="128" r="38" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <path d="M72 135 Q95 125 118 135 Q115 162 95 162 Q75 162 72 135 Z" fill="#93c5fd"/>
  <text x="95" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Boiling H₂O</text>
  <text x="95" y="178" text-anchor="middle" font-size="9" fill="#475569">Heat source</text>

  <!-- Tube to spark chamber -->
  <path d="M95 90 L95 34 L250 34" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#evo-marr)"/>
  <text x="172" y="25" text-anchor="middle" font-size="9.5" fill="#1e293b">Steam + Gases</text>

  <!-- Spark chamber -->
  <circle cx="305" cy="68" r="46" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
  <line x1="259" y1="68" x2="288" y2="68" stroke="#dc2626" stroke-width="2.5"/>
  <line x1="322" y1="68" x2="351" y2="68" stroke="#dc2626" stroke-width="2.5"/>
  <path d="M294 68 L302 58 L307 75 L316 64" fill="none" stroke="#eab308" stroke-width="2.2" stroke-linecap="round"/>
  <text x="305" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="#713f12">800°C Spark</text>
  <text x="305" y="96" text-anchor="middle" font-size="8.8" fill="#334155">CH₄ : NH₃ : H₂</text>
  <text x="305" y="107" text-anchor="middle" font-size="8.5" fill="#475569">(2 : 1 : 2) + H₂O</text>

  <!-- Gas inlet label -->
  <text x="305" y="14" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Reducing Atmosphere (No O₂)</text>

  <!-- Tube to condenser -->
  <path d="M351 74 L430 74 L430 112" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#evo-marr)"/>

  <!-- Condenser -->
  <rect x="412" y="114" width="36" height="44" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
  <text x="430" y="139" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0c4a6e">Cond.</text>
  <text x="430" y="172" text-anchor="middle" font-size="8.5" fill="#475569">Cooling jacket</text>

  <!-- U-trap / output -->
  <path d="M448 136 L520 136" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#evo-marr)"/>
  <rect x="522" y="108" width="146" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
  <text x="595" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Organic Molecules</text>
  <text x="595" y="143" text-anchor="middle" font-size="9" fill="#334155">Amino acids (Gly, Ala, Asp)</text>
  <text x="595" y="156" text-anchor="middle" font-size="8.5" fill="#475569">Sugars, bases, pigments, fats</text>

  <!-- Return arrow -->
  <path d="M412 152 L132 152" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#evo-marr)"/>
  <text x="272" y="168" text-anchor="middle" font-size="8.5" fill="#64748b">Recirculating condensed water containing organics</text>
</svg>`, 'S.L. Miller (1953) created electric discharge in a closed flask containing CH₄, H₂, NH₃ and water vapour at 800°C and observed formation of amino acids.')}

${bento(
  span(6, F('First Non-Cellular Life', '\\text{~3 billion years ago (RNA, protein, polysaccharides)}', 'giant molecules')),
  span(6, F('First Cellular Life', '\\text{~2000 million years ago (2 bya)}', 'single-celled, aquatic'))
)}
${NCERT('<b>RNA World (NEET 2025 PYQ):</b> RNA was the first genetic material — it acts as both genetic material and catalyst (ribozyme). Being reactive, RNA is unstable. DNA evolved from RNA with chemical modifications making it more stable for genetic storage.')}
${trap('In Miller’s experiment, the temperature was <b>800°C</b> and the atmosphere was <b>reducing</b> (NO free O₂). The gas mixture was CH₄, NH₃, H₂, and water vapour.')}

<h3 data-sec="Evidences for Evolution">2. Evidences for Evolution</h3>
${C('Evolution is supported by multiple independent lines of evidence: <b>Paleontological</b> (fossils in sedimentary rock layers — younger strata on top, older below; radioactive dating determines age), <b>Comparative anatomy &amp; morphology</b>, <b>Biochemical</b> (similar proteins &amp; genes), <b>Embryological</b>, and <b>Biogeographical</b>.')}

${VS(
  'Homologous Organs (Divergent Evolution)',
  [
    '<b>Same basic anatomical structure</b> (common ancestry), <b>different functions</b>',
    'Forelimbs of <b>Whales, Bats, Cheetah, Human</b> (humerus, radius, ulna, carpals, metacarpals, phalanges)',
    '<b>Vertebrate hearts &amp; brains</b>',
    'Thorns of <b>Bougainvillea</b> &amp; tendrils of <b>Cucurbita</b>',
  ],
  'Analogous Organs (Convergent Evolution)',
  [
    '<b>Different anatomical structure</b> (no common ancestry), <b>similar functions</b>',
    'Wings of <b>Butterfly &amp; Birds</b>',
    'Eye of <b>Octopus &amp; Mammals</b>',
    'Flippers of <b>Penguins &amp; Dolphins</b> (PYQ 2020, 2024)',
    '<b>Sweet potato</b> (root modification) &amp; <b>Potato</b> (stem modification) (PYQ 2025)',
  ]
)}

${MAP('Divergent vs Convergent Evolution', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Divergent versus convergent evolution">
  <defs>
    <marker id="evo-darr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-linecap="round"/>
    </marker>
    <marker id="evo-carr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#db2777" stroke-width="1.6" stroke-linecap="round"/>
    </marker>
  </defs>
  <!-- Left panel: Divergent -->
  <rect x="8" y="8" width="322" height="138" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
  <text x="169" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Divergent Evolution (Homology)</text>
  <rect x="26" y="64" width="96" height="36" rx="6" fill="#2563eb"/>
  <text x="74" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Common</text>
  <text x="74" y="92" text-anchor="middle" font-size="9" fill="#dbeafe">Ancestor</text>
  <line x1="122" y1="74" x2="188" y2="48" stroke="#2563eb" stroke-width="1.6" marker-end="url(#evo-darr)"/>
  <line x1="122" y1="82" x2="188" y2="82" stroke="#2563eb" stroke-width="1.6" marker-end="url(#evo-darr)"/>
  <line x1="122" y1="90" x2="188" y2="116" stroke="#2563eb" stroke-width="1.6" marker-end="url(#evo-darr)"/>
  <text x="196" y="51" font-size="9.5" font-weight="600" fill="#1e293b">Human (grasping)</text>
  <text x="196" y="85" font-size="9.5" font-weight="600" fill="#1e293b">Whale (swimming)</text>
  <text x="196" y="119" font-size="9.5" font-weight="600" fill="#1e293b">Bat (flying)</text>

  <!-- Right panel: Convergent -->
  <rect x="350" y="8" width="322" height="138" rx="10" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="1.4"/>
  <text x="511" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#831843">Convergent Evolution (Analogy)</text>
  <text x="366" y="51" font-size="9.5" font-weight="600" fill="#1e293b">Penguin (bird)</text>
  <text x="366" y="85" font-size="9.5" font-weight="600" fill="#1e293b">Dolphin (mammal)</text>
  <text x="366" y="119" font-size="9.5" font-weight="600" fill="#1e293b">Shark (fish)</text>
  <line x1="468" y1="48" x2="532" y2="74" stroke="#db2777" stroke-width="1.6" marker-end="url(#evo-carr)"/>
  <line x1="468" y1="82" x2="532" y2="82" stroke="#db2777" stroke-width="1.6" marker-end="url(#evo-carr)"/>
  <line x1="468" y1="116" x2="532" y2="90" stroke="#db2777" stroke-width="1.6" marker-end="url(#evo-carr)"/>
  <rect x="536" y="64" width="118" height="36" rx="6" fill="#db2777"/>
  <text x="595" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Similar Function</text>
  <text x="595" y="92" text-anchor="middle" font-size="9" fill="#fce7f3">(Flippers / Swim)</text>
</svg>`, 'Homology indicates common ancestry (divergent evolution); analogy results from similar habitat/selection pressure (convergent evolution).')}

${NCERT('<b>Embryological Evidence:</b> Proposed by <b>Ernst Haeckel</b> (vestigial gill slits in vertebrate embryos). <b>Disproved by Karl Ernst von Baer</b> — embryos never pass through the adult stages of other animals.')}

<h3 data-sec="Adaptive Radiation">3. Adaptive Radiation</h3>
${DEF('Adaptive Radiation', 'The process of evolution of different species in a given geographical area starting from a point and literally radiating to other areas of geography (habitats).')}

${MAP('Adaptive Radiation — Darwin’s Finches & Australian Marsupials', `<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Adaptive radiation branching diagram">
  <!-- Center / Darwin's Finches -->
  <rect x="10" y="10" width="320" height="136" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
  <text x="170" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Darwin’s Finches (Galapagos Islands)</text>
  <circle cx="80" cy="84" r="32" fill="#16a34a"/>
  <text x="80" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Original</text>
  <text x="80" y="92" text-anchor="middle" font-size="8.5" fill="#dcfce7">Seed-eating</text>
  <line x1="112" y1="70" x2="178" y2="48" stroke="#15803d" stroke-width="1.6"/>
  <line x1="112" y1="80" x2="178" y2="74" stroke="#15803d" stroke-width="1.6"/>
  <line x1="112" y1="88" x2="178" y2="100" stroke="#15803d" stroke-width="1.6"/>
  <line x1="112" y1="98" x2="178" y2="126" stroke="#15803d" stroke-width="1.6"/>
  <text x="184" y="51" font-size="9.5" fill="#1e293b">Insectivorous finches</text>
  <text x="184" y="77" font-size="9.5" fill="#1e293b">Vegetarian tree finch</text>
  <text x="184" y="103" font-size="9.5" fill="#1e293b">Cactus-eating finch</text>
  <text x="184" y="129" font-size="9.5" fill="#1e293b">Ground seed-eating finch</text>

  <!-- Australian Marsupials -->
  <rect x="350" y="10" width="320" height="136" rx="10" fill="#fefce8" stroke="#fde047" stroke-width="1.4"/>
  <text x="510" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Australian Marsupials (Island Continent)</text>
  <circle cx="420" cy="84" r="32" fill="#ca8a04"/>
  <text x="420" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Ancestral</text>
  <text x="420" y="92" text-anchor="middle" font-size="8.5" fill="#fef9c3">Stock</text>
  <line x1="452" y1="70" x2="516" y2="48" stroke="#a16207" stroke-width="1.6"/>
  <line x1="452" y1="80" x2="516" y2="74" stroke="#a16207" stroke-width="1.6"/>
  <line x1="452" y1="88" x2="516" y2="100" stroke="#a16207" stroke-width="1.6"/>
  <line x1="452" y1="98" x2="516" y2="126" stroke="#a16207" stroke-width="1.6"/>
  <text x="522" y="51" font-size="9.5" fill="#1e293b">Tasmanian wolf · Tiger cat</text>
  <text x="522" y="77" font-size="9.5" fill="#1e293b">Banded anteater · Numbat</text>
  <text x="522" y="103" font-size="9.5" fill="#1e293b">Marsupial rat · Kangaroo</text>
  <text x="522" y="129" font-size="9.5" fill="#1e293b">Sugar glider · Koala · Wombat</text>
</svg>`, 'When more than one adaptive radiation appears in an isolated geographical area (e.g. Marsupials + Placental mammals in Australia), it is called convergent evolution.')}

${key('<b>Convergent pair examples (Australia):</b> Placental wolf ↔ Tasmanian wolf; Bobcat ↔ Tasmanian tiger cat; Flying squirrel ↔ Flying phalanger (sugar glider); Anteater ↔ Numbat; Lemur ↔ Spotted cuscus; Mole ↔ Marsupial mole.')}

<h3 data-sec="Theories & Natural Selection">4. Theories &amp; Mechanism of Evolution</h3>
${T(
  ['Theory / Scientist', 'Key Idea', 'Important Exam Note'],
  [
    ['<b>Lamarckism</b> (Jean-Baptiste Lamarck)', 'Use &amp; disuse of organs; inheritance of acquired characters (e.g., giraffe neck)', 'Disproved (no one accepts it today)'],
    ['<b>Darwinism</b> (Charles Darwin, HMS Beagle)', '<b>Branching descent</b> &amp; <b>Natural selection</b>; fitness = reproductive fitness', 'Influenced by <b>Thomas Malthus</b> (population essays); <b>Alfred Wallace</b> worked in Malay Archipelago'],
    ['<b>Mutation Theory</b> (Hugo de Vries)', 'Mutations are <b>random &amp; directionless</b>; cause speciation via <b>saltation</b> (single-step large mutation)', 'Worked on <i>Oenothera lamarckiana</i> (evening primrose)'],
  ]
)}

${C('<b>Industrial Melanism (England, 1850s vs 1920s):</b> Before industrialisation (1850s), white-winged moths (<i>Biston betularia</i>) outnumbered dark-winged (melanic) moths on lichen-covered trees. After industrialisation (1920s), soot darkened tree trunks and killed lichens, so dark moths survived predation better. <b>Note:</b> No variant was completely wiped out — it is a classic example of <b>natural selection</b>, NOT anthropogenic evolution creating a brand-new species. True <b>anthropogenic evolution</b> examples: herbicide-resistant weeds, pesticide-resistant pests, antibiotic-resistant bacteria, drug-resistant eukaryotes, and man-created breeds of domesticated animals (e.g. dogs).')}

${MAP('Three Types of Natural Selection (Bell Curves)', `<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three types of natural selection graphs">
  <!-- Stabilising -->
  <rect x="8" y="8" width="212" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="114" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Stabilising Selection</text>
  <line x1="28" y1="120" x2="200" y2="120" stroke="#64748b" stroke-width="1.2"/>
  <path d="M32 120 Q72 118 90 92 Q114 52 138 92 Q156 118 196 120" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
  <path d="M52 120 Q84 118 96 76 Q114 34 132 76 Q144 118 176 120" fill="#bfdbfe" fill-opacity="0.5" stroke="#2563eb" stroke-width="2"/>
  <text x="114" y="136" text-anchor="middle" font-size="8.8" fill="#334155">Peak gets higher &amp; narrower</text>

  <!-- Directional -->
  <rect x="234" y="8" width="212" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="340" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Directional Selection</text>
  <line x1="254" y1="120" x2="426" y2="120" stroke="#64748b" stroke-width="1.2"/>
  <path d="M258 120 Q294 118 310 92 Q330 56 350 92 Q366 118 402 120" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
  <path d="M286 120 Q322 118 338 92 Q358 52 378 92 Q394 118 424 120" fill="#bbf7d0" fill-opacity="0.5" stroke="#16a34a" stroke-width="2"/>
  <text x="340" y="136" text-anchor="middle" font-size="8.8" fill="#334155">Peak shifts in one direction</text>

  <!-- Disruptive -->
  <rect x="460" y="8" width="212" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="566" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">Disruptive Selection</text>
  <line x1="480" y1="120" x2="652" y2="120" stroke="#64748b" stroke-width="1.2"/>
  <path d="M484 120 Q524 118 542 92 Q566 56 590 92 Q608 118 648 120" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
  <path d="M486 120 Q506 116 518 76 Q532 48 546 84 Q566 118 586 84 Q600 48 614 76 Q626 116 646 120" fill="#fbcfe8" fill-opacity="0.5" stroke="#db2777" stroke-width="2"/>
  <text x="566" y="136" text-anchor="middle" font-size="8.8" fill="#334155">Two peaks form at extremes</text>
</svg>`, 'Dashed = original population; solid = after selection. More individuals acquiring a value other than the mean leads to directional change (PYQ 2022).')}

<h3 data-sec="Hardy-Weinberg Principle">5. Hardy-Weinberg Principle</h3>
${C('In a given population, allele frequencies remain <b>stable and constant</b> from generation to generation if there are no evolutionary disturbances. The gene pool (total genes and their alleles) remains constant — this is <b>genetic equilibrium</b>.')}
${bento(
  span(6, F('Allele Frequency', 'p + q = 1', 'p = dominant (A), q = recessive (a)')),
  span(6, F('Genotype Frequency', 'p^2 + 2pq + q^2 = 1', 'AA = p², Aa = 2pq, aa = q²'))
)}

${PTS('Five Factors Affecting Hardy-Weinberg Equilibrium (Must Memorise)', [
  '<b>Gene migration / Gene flow:</b> Movement of alleles in/out of a population multiple times.',
  '<b>Genetic drift:</b> Random change in allele frequency occurring purely <b>by chance</b> (prominent in small populations).',
  '<b>Founder effect:</b> Original drifted population becomes founders of a new population (caused by <b>genetic drift</b>, PYQ 2021).',
  '<b>Mutation:</b> Pre-existing advantageous mutations lead to speciation.',
  '<b>Genetic recombination:</b> Shuffling of genes during gametogenesis (crossing over).',
  '<b>Natural selection:</b> Heritable variations enabling better survival and more progeny.',
])}
${trap('<b>Constant gene pool / random mating / large population / no mutation</b> do NOT disturb Hardy-Weinberg equilibrium. Watch for "NOT affect" stems (PYQ 2024).')}

<h3 data-sec="Geological Time Scale">6. Geological Time Scale &amp; Evolution Timeline</h3>
${T(
  ['Era', 'Major Dominant Groups / Key Events (Exact NCERT)', 'Timeline (mya)'],
  [
    ['<b>Proterozoic / Precambrian</b>', 'First cellular life (~2000 mya); origin of eukaryotes', '2000 mya'],
    ['<b>Paleozoic Era</b>', 'Invertebrates active (~500 mya); jawless fish (~350 mya); seaweeds &amp; few plants (~320 mya); lobefins evolved into <b>first amphibians</b>; reptiles dominated', '500 – 250 mya'],
    ['<b>Mesozoic Era</b>', 'Age of <b>Reptiles &amp; Birds</b>; Ichthyosaurs (~200 mya, fish-like reptiles); <i>Tyrannosaurus rex</i> (20 ft tall, dagger-like teeth); dinosaurs suddenly disappeared (~<b>65 mya</b>)', '250 – 65 mya'],
    ['<b>Cenozoic Era</b>', 'Age of <b>Mammals</b>; mammals are viviparous &amp; more intelligent; continental drift wiped out South American mammals when North &amp; South America joined', '65 mya – Present'],
  ]
)}

${key('<b>Quick Mnemonic for Era Order (Old → New):</b> <b>P</b>roterozoic → <b>P</b>aleozoic → <b>M</b>esozoic → <b>C</b>enozoic (Lower invertebrates → Fish &amp; Amphibia → Birds &amp; Reptiles → Mammals). Direct match-the-list PYQ in 2024!')}

<h3 data-sec="Origin & Evolution of Man">7. Origin and Evolution of Man (Highest Yield)</h3>
${C('Human evolution is a staple NEET topic (9 PYQs in 2017–2025). Memorise the exact <b>sequence (past → recent)</b>, <b>time period</b>, <b>cranial capacity</b>, and signature trait.')}

${MAP('Human Evolution — Sequence & Cranial Capacity (cc)', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Human evolution cranial capacity bar chart">
  <line x1="48" y1="138" x2="660" y2="138" stroke="#475569" stroke-width="1.4"/>
  <line x1="48" y1="22" x2="48" y2="138" stroke="#475569" stroke-width="1.4"/>
  <text x="14" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569" transform="rotate(-90 14 80)">Cranial (cc)</text>

  <!-- Bars: max 1400 cc = 105px height -->
  <!-- Dryo / Rama (15 mya) ~ ape-like -->
  <rect x="64" y="108" width="58" height="30" rx="3" fill="#94a3b8"/>
  <text x="93" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">15 mya</text>
  <text x="93" y="152" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e293b">Dryopithecus</text>
  <text x="93" y="163" text-anchor="middle" font-size="8" fill="#64748b">Ramapithecus</text>

  <!-- Australopithecines (2 mya) ~450-500 -->
  <rect x="150" y="100" width="58" height="38" rx="3" fill="#f59e0b"/>
  <text x="179" y="94" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">~2 mya</text>
  <text x="179" y="152" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e293b">Australo-</text>
  <text x="179" y="163" text-anchor="middle" font-size="8" fill="#64748b">pithecines</text>

  <!-- Homo habilis: 650-800 cc -->
  <rect x="236" y="78" width="58" height="60" rx="3" fill="#3b82f6"/>
  <text x="265" y="72" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">650–800</text>
  <text x="265" y="152" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e293b">H. habilis</text>
  <text x="265" y="163" text-anchor="middle" font-size="8" fill="#64748b">No meat</text>

  <!-- Homo erectus: 900 cc -->
  <rect x="322" y="70" width="58" height="68" rx="3" fill="#16a34a"/>
  <text x="351" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">900 cc</text>
  <text x="351" y="152" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e293b">H. erectus</text>
  <text x="351" y="163" text-anchor="middle" font-size="8" fill="#64748b">1.5 mya · Meat</text>

  <!-- Neanderthal: 1400 cc -->
  <rect x="408" y="33" width="58" height="105" rx="3" fill="#7c3aed"/>
  <text x="437" y="27" text-anchor="middle" font-size="8.5" font-weight="700" fill="#4c1d95">1400 cc</text>
  <text x="437" y="152" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e293b">Neanderthal</text>
  <text x="437" y="163" text-anchor="middle" font-size="8" fill="#64748b">1L–40k yrs</text>

  <!-- Homo sapiens: ~1400 cc -->
  <rect x="494" y="33" width="58" height="105" rx="3" fill="#db2777"/>
  <text x="523" y="27" text-anchor="middle" font-size="8.5" font-weight="700" fill="#831843">~1400 cc</text>
  <text x="523" y="152" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e293b">H. sapiens</text>
  <text x="523" y="163" text-anchor="middle" font-size="8" fill="#64748b">75k–10k yrs</text>

  <!-- Agriculture / Cave art -->
  <rect x="580" y="33" width="66" height="105" rx="3" fill="#ea580c"/>
  <text x="613" y="27" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7c2d12">Modern</text>
  <text x="613" y="152" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e293b">Cave art 18k</text>
  <text x="613" y="163" text-anchor="middle" font-size="8" fill="#64748b">Agri 10k yrs</text>
</svg>`, 'Past-to-recent sequence: Dryopithecus/Ramapithecus → Australopithecines → Homo habilis → Homo erectus → Homo neanderthalensis → Homo sapiens.')}

${T(
  ['Stage', 'Time Period', 'Cranial Capacity', 'NCERT Signature Fact'],
  [
    ['<i>Dryopithecus</i> &amp; <i>Ramapithecus</i>', '~15 mya', '—', 'Hairy, walked like gorillas &amp; chimps. <i>Dryopithecus</i> = more <b>ape-like</b>; <i>Ramapithecus</i> = more <b>man-like</b>'],
    ['<i>Australopithecines</i>', '~2 mya', '—', 'East African grasslands; hunted with stone weapons, ate <b>fruit</b>'],
    ['<i>Homo habilis</i>', '~2 mya', '<b>650–800 cc</b>', 'First human-like being (hominid); probably did <b>not</b> eat meat'],
    ['<i>Homo erectus</i> (Java, 1891)', '~1.5 mya', '<b>900 cc</b>', 'Probably ate <b>meat</b>'],
    ['<i>Homo neanderthalensis</i>', '100,000–40,000 yrs ago', '<b>1400 cc</b>', 'East &amp; central Asia; used <b>hides</b> to protect body; <b>buried their dead</b>'],
    ['<i>Homo sapiens</i>', '75,000–10,000 yrs ago', '<b>~1400 cc</b>', 'Arose in <b>Africa</b>; prehistoric cave art ~18,000 yrs ago; agriculture ~10,000 yrs ago'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 — RNA World Statements', 'Statement I: RNA is considered the first genetic material, acting as both genetic material and catalyst, and is unstable due to reactivity. Statement II: DNA evolved from RNA and is a more stable genetic material. Choose the correct option.', '<b>Both Statement I and Statement II are correct.</b> Direct NCERT line from Molecular Basis / Evolution.')}
${ex('2. NEET 2025 — Sweet Potato and Potato', 'Sweet potato and potato represent which type of evolution and organs?', '<b>Convergent evolution; Analogous organs.</b> Sweet potato is a modified root, potato is a modified stem — different origin, same function (food storage).')}
${ex('3. NEET 2024 — Geological Eras Match', 'Match: A. Mesozoic Era, B. Proterozoic Era, C. Cenozoic Era, D. Paleozoic Era with: I. Lower invertebrates, II. Fish &amp; Amphibia, III. Birds &amp; Reptiles, IV. Mammals.', '<b>A–III, B–I, C–IV, D–II.</b> Mesozoic = Birds &amp; Reptiles; Proterozoic = Lower invertebrates; Cenozoic = Mammals; Paleozoic = Fish &amp; Amphibia.')}
${ex('4. NEET 2024 — Human Evolution Sequence', 'Arrange past to recent: A. <i>Homo habilis</i>, B. <i>Homo sapiens</i>, C. <i>Homo neanderthalensis</i>, D. <i>Homo erectus</i>.', '<b>A → D → C → B</b> (<i>H. habilis</i> 650–800 cc → <i>H. erectus</i> 900 cc → <i>H. neanderthalensis</i> 1400 cc → <i>H. sapiens</i>).')}
${ex('5. NEET 2021 — Founder Effect Cause', 'The factor that leads to Founder effect in a population is:', '<b>Genetic drift.</b> When a small group migrates and forms a new population, random chance shifts allele frequencies.')}
${ex('6. NEET 2022 — Natural Selection Curve', 'Natural selection where more individuals acquire a specific character value other than the mean character value leads to:', '<b>Directional change.</b> The bell curve peak shifts to one side (neither stabilising nor disruptive).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam — verify every number & pair', [
  '<b>Miller-Urey:</b> 1953, 800°C, CH₄ + NH₃ + H₂ + H₂O vapour (NO O₂), produced amino acids.',
  '<b>Homologous (Divergent):</b> Forelimbs of whale/bat/cheetah/human; Bougainvillea thorn &amp; Cucurbita tendril; vertebrate heart/brain.',
  '<b>Analogous (Convergent):</b> Butterfly/bird wings; octopus/mammal eye; penguin/dolphin flippers; sweet potato/potato.',
  '<b>Hardy-Weinberg:</b> $p + q = 1$, $p^2 + 2pq + q^2 = 1$; 5 disturbing factors (gene flow, genetic drift, mutation, recombination, natural selection).',
  '<b>Cranial capacities:</b> <i>H. habilis</i> 650–800 cc → <i>H. erectus</i> 900 cc → Neanderthal 1400 cc (buried dead, hides).',
  '<b>Eras:</b> Proterozoic → Paleozoic (fish/amphibia) → Mesozoic (birds/reptiles, dinos out 65 mya) → Cenozoic (mammals).',
])}
{{CTA}}`
