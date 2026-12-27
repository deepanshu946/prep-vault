import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of Strategies for Enhancement in Food Production: animal husbandry, MOET, plant breeding, cultivars, biofortification, SCP, and tissue culture.',
  refs: ['NCERT Class 12 Biology, Ch. 9', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'Animal husbandry (dairy, poultry, breeding, MOET, apiculture, fisheries), plant breeding steps, high-yielding varieties (wheat, rice, sugarcane, millets), disease & pest resistance, biofortification, single cell protein (SCP), tissue culture (totipotency, micropropagation, meristem culture, somatic hybridisation / pomato)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '7 MCQs (1–2 per year, direct NCERT)'],
  ['Weightage', '4–8 marks (Zoology / Botany overlap)'],
  ['Core Focus', 'Tissue culture (3 PYQs), MOET & breeding (2), Biofortification & mutation (2)'],
  ['Top Traps', 'MOET step count & LH/FSH, Hisardale vs Mule, Meristem culture = virus-free, Gamma rays']
])}

${MAP('Big-Picture Chapter Map: Food Production Strategies', `
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of Strategies for Enhancement in Food Production">
  <defs>
    <marker id="fp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="230" y="10" width="220" height="32" rx="6" fill="#1e293b"/>
  <text x="340" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">ENHANCEMENT IN FOOD PRODUCTION</text>

  <line x1="270" y1="42" x2="88" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#fp-arr)"/>
  <line x1="315" y1="42" x2="256" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#fp-arr)"/>
  <line x1="365" y1="42" x2="424" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#fp-arr)"/>
  <line x1="410" y1="42" x2="592" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#fp-arr)"/>

  <rect x="10" y="72" width="156" height="68" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="88" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Animal Husbandry</text>
  <text x="88" y="106" text-anchor="middle" font-size="9" fill="#334155">Dairy &amp; Poultry Mgmt</text>
  <text x="88" y="119" text-anchor="middle" font-size="9" fill="#334155">Inbreeding, Outbreeding, MOET</text>
  <text x="88" y="132" text-anchor="middle" font-size="9" fill="#334155">Apiculture &amp; Fisheries</text>

  <rect x="178" y="72" width="156" height="68" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="256" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Plant Breeding</text>
  <text x="256" y="106" text-anchor="middle" font-size="9" fill="#334155">5-Step Classical Cycle</text>
  <text x="256" y="119" text-anchor="middle" font-size="9" fill="#334155">HYVs: Wheat, Rice, Cane</text>
  <text x="256" y="132" text-anchor="middle" font-size="9" fill="#334155">Disease &amp; Pest Resistance</text>

  <rect x="346" y="72" width="156" height="68" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="424" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#a16207">Biofortification &amp; SCP</text>
  <text x="424" y="106" text-anchor="middle" font-size="9" fill="#334155">Vitamins, Minerals, Protein</text>
  <text x="424" y="119" text-anchor="middle" font-size="9" fill="#334155">Atlas 66, Fe-rich Rice</text>
  <text x="424" y="132" text-anchor="middle" font-size="9" fill="#334155">Spirulina &amp; Methylophilus</text>

  <rect x="514" y="72" width="156" height="68" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="592" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be185d">Tissue Culture</text>
  <text x="592" y="106" text-anchor="middle" font-size="9" fill="#334155">Totipotency &amp; Explants</text>
  <text x="592" y="119" text-anchor="middle" font-size="9" fill="#334155">Micropropagation, Somaclones</text>
  <text x="592" y="132" text-anchor="middle" font-size="9" fill="#334155">Meristem &amp; Pomato Fusion</text>
</svg>
`, 'Four high-yield NCERT pillars connecting classical breeding with modern biotechnology.')}

<h3 data-sec="1. Animal Husbandry: Management">1. Animal Husbandry: Dairy, Poultry, Apiculture &amp; Fisheries</h3>
${C('<b>Animal husbandry</b> is the agricultural practice of breeding and raising livestock (buffaloes, cows, pigs, horses, cattle, sheep, camels, goats), poultry, bees, and fisheries. India and China hold <b>more than 70%</b> of the world livestock population, yet their contribution to world farm produce is only <b>25%</b> — meaning productivity per unit is very low.')}

${bento(
  span(6, DEF('Dairy Farm Management', 'Management of animals for milk and milk products. Key pillars: <b>selection of good breeds</b> (high yield + disease resistance), proper <b>housing</b>, adequate clean water, disease-free environment, scientific feeding (quality &amp; quantity of fodder), strict <b>cleanliness &amp; hygiene</b> of cattle and handlers, and regular veterinary visits.')),
  span(6, DEF('Poultry Farm Management', 'Domesticated fowl (birds) used for food or eggs: chicken, ducks, turkey, geese. Success depends on: <b>selection of disease-free &amp; suitable breeds</b>, proper &amp; safe farm conditions, proper feed &amp; water, and strict hygiene &amp; healthcare (e.g., preventing viral outbreaks like bird flu / H5N1).'))
)}

${T(
  ['Sector', 'Key NCERT Facts &amp; Species', 'High-Yield Practices / Milestones'],
  [
    ['<b>Apiculture (Bee-keeping)</b>', 'Common Indian honeybee: <b><i>Apis indica</i></b>. Products: <b>honey</b> (high nutritive food, used in indigenous medicine) and <b>beeswax</b> (used in cosmetics and polishes).', 'Keep hives in courtyards, verandahs, or roof. Bees are pollinators of <b>sunflower, <i>Brassica</i>, apple, and pear</b> — keeping hives in fields increases both crop &amp; honey yield. Requires knowledge of nature &amp; habits, suitable location, catching/hiving swarms, seasonal management, and handling honey/beeswax.'],
    ['<b>Fisheries</b>', 'Freshwater: <b>Catla, Rohu, common carp</b>.<br>Marine: <b>Hilsa, Sardines, Mackerel, Pomfrets</b>.<br>Shellfish: prawns, crabs, lobsters, edible oysters.', '<b>Blue Revolution</b> (rapid expansion of fish &amp; aquatic food production). <b>Pisciculture</b> = rearing fishes only; <b>Aquaculture</b> = rearing all aquatic plants &amp; animals (fishes, molluscs, crustaceans).']
  ]
)}

${key('Remember the exact NCERT trio for freshwater fishes (<b>Catla, Rohu, common carp</b>) and quartet for marine fishes (<b>Hilsa, Sardines, Mackerel, Pomfrets</b>).')}

<h3 data-sec="2. Animal Breeding Strategies">2. Animal Breeding: Inbreeding, Outbreeding &amp; Controlled Breeding</h3>
${C('A <b>breed</b> is a group of animals related by descent and similar in most characters like general appearance, features, size, and configuration. The primary aim of animal breeding is to <b>increase yield</b> and improve desirable qualities of produce.')}

${MAP('Animal Breeding Hierarchy &amp; Outcomes', `
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animal breeding classification tree">
  <defs>
    <marker id="fp-b-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="8" width="170" height="28" rx="6" fill="#0f172a"/>
  <text x="340" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">ANIMAL BREEDING</text>

  <line x1="300" y1="36" x2="120" y2="62" stroke="#475569" stroke-width="1.3" marker-end="url(#fp-b-arr)"/>
  <line x1="380" y1="36" x2="460" y2="62" stroke="#475569" stroke-width="1.3" marker-end="url(#fp-b-arr)"/>

  <rect x="20" y="64" width="200" height="106" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="120" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">INBREEDING</text>
  <text x="120" y="98" text-anchor="middle" font-size="9" fill="#334155">More closely related individuals</text>
  <text x="120" y="111" text-anchor="middle" font-size="9" fill="#334155">Same breed, 4–6 generations</text>
  <text x="120" y="128" text-anchor="middle" font-size="8.8" font-weight="700" fill="#991b1b">↑ Homozygosity (pureline)</text>
  <text x="120" y="142" text-anchor="middle" font-size="8.8" fill="#334155">Exposes harmful recessives</text>
  <text x="120" y="156" text-anchor="middle" font-size="8.8" fill="#dc2626">Risk: Inbreeding Depression</text>

  <rect x="245" y="64" width="420" height="30" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="455" y="83" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">OUTBREEDING (Unrelated Animals)</text>

  <line x1="315" y1="94" x2="315" y2="112" stroke="#2563eb" stroke-width="1.2" marker-end="url(#fp-b-arr)"/>
  <line x1="455" y1="94" x2="455" y2="112" stroke="#2563eb" stroke-width="1.2" marker-end="url(#fp-b-arr)"/>
  <line x1="595" y1="94" x2="595" y2="112" stroke="#2563eb" stroke-width="1.2" marker-end="url(#fp-b-arr)"/>

  <rect x="245" y="114" width="136" height="58" rx="5" fill="#f8fafc" stroke="#64748b"/>
  <text x="313" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Out-crossing</text>
  <text x="313" y="144" text-anchor="middle" font-size="8.5" fill="#475569">Same breed, no common</text>
  <text x="313" y="156" text-anchor="middle" font-size="8.5" fill="#475569">ancestor for 4–6 gen</text>
  <text x="313" y="167" text-anchor="middle" font-size="8" font-weight="700" fill="#15803d">Cures inbreeding depr.</text>

  <rect x="387" y="114" width="136" height="58" rx="5" fill="#f8fafc" stroke="#64748b"/>
  <text x="455" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Cross-breeding</text>
  <text x="455" y="144" text-anchor="middle" font-size="8.5" fill="#475569">Superior ♂ of 1 breed ×</text>
  <text x="455" y="156" text-anchor="middle" font-size="8.5" fill="#475569">superior ♀ of another</text>
  <text x="455" y="167" text-anchor="middle" font-size="8" font-weight="700" fill="#1d4ed8">Ex: Hisardale (sheep)</text>

  <rect x="529" y="114" width="136" height="58" rx="5" fill="#f8fafc" stroke="#64748b"/>
  <text x="597" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Interspecific Hybrid.</text>
  <text x="597" y="144" text-anchor="middle" font-size="8.5" fill="#475569">♂ &amp; ♀ of two different</text>
  <text x="597" y="156" text-anchor="middle" font-size="8.5" fill="#475569">related species</text>
  <text x="597" y="167" text-anchor="middle" font-size="8" font-weight="700" fill="#a16207">Ex: Mule (♂donkey × ♀horse)</text>
</svg>
`, 'Comparison of inbreeding and the three types of outbreeding. A single outcross often restores fertility and productivity.')}

${bento(
  span(6, key('<b>Hisardale</b> is a new breed of sheep developed in Punjab by <b>cross-breeding</b> <b>Bikaneri ewes</b> (♀) with <b>Marino rams</b> (♂).')),
  span(6, trap('<b>Inbreeding depression</b> reduces fertility and even productivity due to continued close inbreeding. Fix it by mating with an unrelated superior animal of the <b>same breed</b> (<b>out-crossing</b>), NOT cross-breeding.'))
)}

${C('<b>Controlled Breeding Experiments:</b> Two major modern techniques overcome low success rates of normal matings.')}
${bento(
  span(5, DEF('Artificial Insemination (AI)', 'Semen is collected from a chosen superior male and injected into the reproductive tract of the selected female by the breeder.<br>• Semen can be used immediately or <b>frozen</b> for later use.<br>• Easily transported in frozen form to where females are housed.<br>• Desirable matings occur with high efficiency.')),
  span(7, MAP('MOET: Multiple Ovulation Embryo Transfer Technology', `
<svg viewBox="0 0 430 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MOET step by step flowchart">
  <defs>
    <marker id="fp-m-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="6" y="10" width="94" height="52" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="53" y="28" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a">1. FSH Hormone</text>
  <text x="53" y="42" text-anchor="middle" font-size="8" fill="#1e40af">Follicular maturation</text>
  <text x="53" y="54" text-anchor="middle" font-size="8" fill="#1e40af">&amp; superovulation</text>

  <line x1="100" y1="36" x2="114" y2="36" stroke="#1d4ed8" stroke-width="1.3" marker-end="url(#fp-m-arr)"/>

  <rect x="116" y="10" width="94" height="52" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="163" y="28" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a">2. 6–8 Eggs</text>
  <text x="163" y="42" text-anchor="middle" font-size="8" fill="#1e40af">Instead of 1 egg</text>
  <text x="163" y="54" text-anchor="middle" font-size="8" fill="#1e40af">per cycle</text>

  <line x1="210" y1="36" x2="224" y2="36" stroke="#1d4ed8" stroke-width="1.3" marker-end="url(#fp-m-arr)"/>

  <rect x="226" y="10" width="94" height="52" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="273" y="28" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a">3. Mate / AI</text>
  <text x="273" y="42" text-anchor="middle" font-size="8" fill="#1e40af">Elite bull or</text>
  <text x="273" y="54" text-anchor="middle" font-size="8" fill="#1e40af">artificial insem.</text>

  <line x1="320" y1="36" x2="334" y2="36" stroke="#1d4ed8" stroke-width="1.3" marker-end="url(#fp-m-arr)"/>

  <rect x="336" y="10" width="88" height="52" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="380" y="28" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">4. 8–32 Cells</text>
  <text x="380" y="42" text-anchor="middle" font-size="8" fill="#78350f">Fertilised eggs</text>
  <text x="380" y="54" text-anchor="middle" font-size="8" fill="#78350f">recovered</text>

  <line x1="380" y1="62" x2="380" y2="82" stroke="#1d4ed8" stroke-width="1.3" marker-end="url(#fp-m-arr)"/>

  <rect x="230" y="84" width="194" height="52" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="327" y="102" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">5. Non-Surgical Recovery</text>
  <text x="327" y="116" text-anchor="middle" font-size="8.2" fill="#14532d">Transferred to surrogate mothers</text>
  <text x="327" y="128" text-anchor="middle" font-size="8.2" fill="#14532d">to develop to term</text>

  <rect x="6" y="84" width="210" height="52" rx="5" fill="#f1f5f9" stroke="#64748b"/>
  <text x="111" y="102" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">Genetic Mother Re-used</text>
  <text x="111" y="116" text-anchor="middle" font-size="8.2" fill="#475569">Available for another round of</text>
  <text x="111" y="128" text-anchor="middle" font-size="8.2" fill="#475569">superovulation (increases herd size fast)</text>
</svg>
`, 'Demonstrated in cattle, sheep, rabbits, buffaloes, and mares.'))
)}

${trap('<b>NEET 2021 PYQ Trap on MOET:</b> The hormone injected is <b>FSH-like</b> (NOT LH!). Fertilised eggs are recovered at the <b>8–32 cell stage</b> (NOT zygote/2-cell stage) and recovered <b>non-surgically</b> (NOT surgically).')}

<h3 data-sec="3. Plant Breeding: Classical Steps">3. Plant Breeding: Five Classical Steps</h3>
${C('<b>Plant breeding</b> is the purposeful manipulation of plant species to create desired plant types better suited for cultivation, higher yields, and disease resistance. Classical plant breeding involves crossing/hybridisation of pure lines followed by artificial selection.')}

${MAP('Five Classical Steps of Plant Breeding', `
<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five steps of classical plant breeding">
  <defs>
    <marker id="fp-p-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <rect x="6" y="12" width="120" height="72" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="66" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">1. Variability</text>
  <text x="66" y="44" text-anchor="middle" font-size="8.2" fill="#334155">Collect wild relatives</text>
  <text x="66" y="56" text-anchor="middle" font-size="8.2" fill="#334155">&amp; alleles =</text>
  <text x="66" y="69" text-anchor="middle" font-size="8.2" font-weight="700" fill="#15803d">Germplasm Collection</text>

  <line x1="126" y1="48" x2="140" y2="48" stroke="#15803d" stroke-width="1.3" marker-end="url(#fp-p-arr)"/>

  <rect x="142" y="12" width="120" height="72" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="202" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">2. Selection</text>
  <text x="202" y="44" text-anchor="middle" font-size="8.2" fill="#334155">Evaluate germplasm</text>
  <text x="202" y="56" text-anchor="middle" font-size="8.2" fill="#334155">for desirable traits;</text>
  <text x="202" y="69" text-anchor="middle" font-size="8.2" fill="#334155">multiply pure lines</text>

  <line x1="262" y1="48" x2="276" y2="48" stroke="#15803d" stroke-width="1.3" marker-end="url(#fp-p-arr)"/>

  <rect x="278" y="12" width="120" height="72" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="338" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">3. Hybridisation</text>
  <text x="338" y="44" text-anchor="middle" font-size="8.2" fill="#334155">Cross two chosen</text>
  <text x="338" y="56" text-anchor="middle" font-size="8.2" fill="#334155">parents to combine</text>
  <text x="338" y="69" text-anchor="middle" font-size="8.2" fill="#334155">traits (time-consuming)</text>

  <line x1="398" y1="48" x2="412" y2="48" stroke="#15803d" stroke-width="1.3" marker-end="url(#fp-p-arr)"/>

  <rect x="414" y="12" width="120" height="72" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="474" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">4. Recombinants</text>
  <text x="474" y="44" text-anchor="middle" font-size="8.2" fill="#334155">Select &amp; self-pollinate</text>
  <text x="474" y="56" text-anchor="middle" font-size="8.2" fill="#334155">progeny to reach</text>
  <text x="474" y="69" text-anchor="middle" font-size="8.2" font-weight="700" fill="#15803d">homozygosity</text>

  <line x1="534" y1="48" x2="548" y2="48" stroke="#15803d" stroke-width="1.3" marker-end="url(#fp-p-arr)"/>

  <rect x="550" y="12" width="124" height="72" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.4"/>
  <text x="612" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">5. Release</text>
  <text x="612" y="44" text-anchor="middle" font-size="8.2" fill="#334155">Yield trials, farmers'</text>
  <text x="612" y="56" text-anchor="middle" font-size="8.2" fill="#334155">fields (≥3 seasons)</text>
  <text x="612" y="69" text-anchor="middle" font-size="8.2" font-weight="700" fill="#14532d">Commercialisation</text>
</svg>
`, 'Step 1 (Genetic variability) is the root of any breeding programme. Step 4 is crucial for scientific success.')}

<h3 data-sec="4. High-Yielding Varieties (Green Revolution)">4. High-Yielding Varieties: Wheat, Rice, Sugarcane &amp; Millets</h3>
${NCERT('The <b>Green Revolution</b> (mid-1960s) transformed Indian agriculture. <b>Norman E. Borlaug</b> developed semi-dwarf wheat at CIMMYT (Mexico). In India, <b>Sonalika</b> and <b>Kalyan Sona</b> were introduced in 1963. Wheat production jumped from <b>11 million tonnes to 75 million tonnes</b> (2000); rice from <b>35 million tonnes to 89.5 million tonnes</b>.')}

${T(
  ['Crop', 'Varieties / Hybrids', 'Source / Key Feature'],
  [
    ['<b>Wheat</b>', '<b>Sonalika</b>, <b>Kalyan Sona</b>', 'Semi-dwarf, high-yielding, disease-resistant varieties introduced across the wheat-growing belt (1963).'],
    ['<b>Rice</b>', '<b>IR-8</b> (IRRI, Philippines)<br><b>Taichung Native-1</b> (Taiwan)<br><b>Jaya</b>, <b>Ratna</b> (India)', 'Semi-dwarf rice varieties introduced in 1966. Jaya &amp; Ratna are better-yielding semi-dwarf Indian varieties.'],
    ['<b>Sugarcane</b>', '<b><i>Saccharum barberi</i></b> (North India)<br><b><i>Saccharum officinarum</i></b> (South India)', '<i>S. barberi</i> had poor sugar content &amp; yield; <i>S. officinarum</i> had thicker stems &amp; higher sugar but did not grow well in North India. <b>Hybrid</b> combines high yield, thick stems, high sugar &amp; grows in North India.'],
    ['<b>Millets</b>', 'Hybrid <b>maize, jowar, bajra</b>', 'Developed in India; high-yielding and resistant to <b>water stress</b>.']
  ]
)}

<h3 data-sec="5. Disease &amp; Pest Resistance">5. Plant Breeding for Disease &amp; Insect Pest Resistance</h3>
${C('<b>Mutation Breeding:</b> Genetic variations created artificially using chemicals or radiation (like <b>gamma radiations</b>), followed by selecting and using plants with desirable traits as a breeding source. Classic NCERT example: in <b>mung bean</b>, resistance to <b>yellow mosaic virus</b> and <b>powdery mildew</b> was induced by mutations.')}

${T(
  ['Crop', 'Variety Name', 'Resistance To (Exact NCERT)'],
  [
    ['<b>Wheat</b>', '<b>Himgiri</b>', 'Leaf &amp; stripe rust, hill bunt'],
    ['<b><i>Brassica</i> (Mustard)</b>', '<b>Pusa Swarnim</b> (Karan Rai)', 'White rust'],
    ['<b>Cauliflower</b>', '<b>Pusa Shubhra</b>, <b>Pusa Snowball K-1</b>', 'Black rot and curl blight black rot'],
    ['<b>Cowpea</b>', '<b>Pusa Komal</b>', 'Bacterial blight'],
    ['<b>Chilli</b>', '<b>Pusa Sadabahar</b>', 'Chilli mosaic virus, Tobacco mosaic virus, and leaf curl'],
    ['<b>Bhindi (Okra)</b>', '<b>Parbhani Kranti</b>', 'Yellow mosaic virus (gene transferred from a <b>wild species</b>)']
  ]
)}

${C('<b>Insect Pest Resistance — Morphological, Biochemical &amp; Physiological Traits + Cultivars:</b>')}
${bento(
  span(6, PTS('Key Resistance Mechanisms', [
    '<b>Hairy leaves:</b> resistance to <b>jassids</b> in cotton and <b>cereal leaf beetle</b> in wheat.',
    '<b>Solid stems in wheat:</b> non-preference by <b>stem sawfly</b>.',
    '<b>Smooth leaves &amp; nectar-less cotton:</b> do not attract <b>bollworms</b>.',
    '<b>High aspartic acid, low nitrogen &amp; sugar in maize:</b> resistance to <b>maize stem borers</b>.'
  ])),
  span(6, T(
    ['Crop', 'Variety', 'Insect Pest'],
    [
      ['<b><i>Brassica</i> (Rapeseed mustard)</b>', '<b>Pusa Gaurav</b>', 'Aphids'],
      ['<b>Flat bean</b>', '<b>Pusa Sem 2, Pusa Sem 3</b>', 'Jassids, aphids, fruit borer'],
      ['<b>Okra (Bhindi)</b>', '<b>Pusa Sawani, Pusa A-4</b>', 'Shoot and fruit borer']
    ]
  ))
)}

<h3 data-sec="6. Biofortification &amp; Single Cell Protein (SCP)">6. Biofortification &amp; Single Cell Protein (SCP)</h3>
${DEF('Biofortification (NEET 2022 PYQ)', 'Breeding crops with <b>higher levels of vitamins and minerals</b>, or <b>higher protein and healthier fats</b> — the most practical means to improve public health and combat <b>hidden hunger</b> (micronutrient deficiency affecting &gt;3 billion people).')}

${T(
  ['Crop / Nutrient', 'NCERT Biofortified Example / Achievement'],
  [
    ['<b>Maize hybrids (2000)</b>', '<b>Twice the amount</b> of amino acids <b>lysine and tryptophan</b> compared to existing maize hybrids.'],
    ['<b>Wheat — Atlas 66</b>', 'High <b>protein content</b>; used as a donor for improving cultivated wheat.'],
    ['<b>Iron-fortified Rice</b>', 'Over <b>five times</b> as much <b>iron</b> as commonly consumed varieties.'],
    ['<b>IARI, New Delhi (Vegetables)</b>', '<b>Vitamin A enriched:</b> carrots, spinach, pumpkin<br><b>Vitamin C enriched:</b> bitter gourd, bathua, mustard, tomato<br><b>Iron &amp; Calcium enriched:</b> spinach, bathua<br><b>Protein enriched:</b> beans — broad, lablab, French, and garden peas']
  ]
)}

${C('<b>Single Cell Protein (SCP):</b> An alternative protein source for animal and human nutrition grown on industrial scale using microbes (e.g., <b><i>Spirulina</i></b>, a blue-green alga).')}
${MAP('SCP Yield Comparison: Microbe vs Cow (NCERT Classic)', `
<svg viewBox="0 0 640 105" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single cell protein yield comparison">
  <rect x="20" y="14" width="275" height="76" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="157" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">250 kg Cow</text>
  <rect x="52" y="48" width="28" height="16" rx="3" fill="#d97706"/>
  <text x="157" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">200 g protein / day</text>
  <text x="157" y="79" text-anchor="middle" font-size="8.5" fill="#92400e">Requires large feed, land &amp; time</text>

  <text x="320" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">VS</text>

  <rect x="345" y="14" width="275" height="76" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="482" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">250 g Methylophilus methylotrophus</text>
  <rect x="368" y="48" width="230" height="16" rx="3" fill="#16a34a"/>
  <text x="482" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">25 tonnes protein / day (approx.)</text>
  <text x="482" y="79" text-anchor="middle" font-size="8.5" fill="#166534">High biomass rate; Spirulina grows on wastewater</text>
</svg>
`, 'Spirulina grows easily on wastewater from potato processing plants, straw, molasses, animal manure &amp; sewage, reducing pollution too.')}

<h3 data-sec="7. Tissue Culture &amp; Somatic Hybridisation">7. Tissue Culture, Micropropagation &amp; Somatic Hybridisation</h3>
${bento(
  span(6, DEF('Totipotency (NEET 2024 PYQ)', 'The capacity to generate a <b>whole plant from any cell/explant</b> is called <b>totipotency</b>. An <b>explant</b> is any part of a plant taken out and grown in a test tube under sterile conditions in special nutrient media.')),
  span(6, DEF('Nutrient Medium', 'Must provide a <b>carbon source (sucrose)</b>, inorganic salts, vitamins, amino acids, and <b>growth regulators</b> like <b>auxins</b> and <b>cytokinins</b>.'))
)}

${PTS('Key Applications &amp; Terms (3 PYQs in 2017–2024)', [
  '<b>Micropropagation:</b> Producing <b>thousands of plants</b> in very short durations through tissue culture.',
  '<b>Somaclones:</b> Plants produced by micropropagation are <b>genetically identical</b> to the original plant from which they were grown.',
  '<b>Meristem Culture (Virus-free plants):</b> Even if a plant is virus-infected, the <b>meristem (apical and axillary)</b> is free of virus! Removing the meristem and growing it <i>in vitro</i> yields <b>virus-free plants</b> (successfully done in <b>banana, sugarcane, potato</b>).',
  '<b>Callus Culture (NEET 2017):</b> An unorganised mass of undifferentiated cells; does NOT show direct organogenesis without appropriate auxin:cytokinin ratios.'
])}

${MAP('Somatic Hybridisation: Creating Pomato', `
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Somatic hybridisation forming pomato">
  <defs>
    <marker id="fp-s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#be185d"/>
    </marker>
  </defs>
  <rect x="12" y="16" width="132" height="86" rx="6" fill="#fef2f2" stroke="#dc2626"/>
  <circle cx="52" cy="52" r="18" fill="#ef4444" opacity="0.85"/>
  <circle cx="104" cy="52" r="18" fill="#eab308" opacity="0.85"/>
  <text x="52" y="81" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7f1d1d">Tomato</text>
  <text x="104" y="81" text-anchor="middle" font-size="8.5" font-weight="700" fill="#713f12">Potato</text>
  <text x="78" y="95" text-anchor="middle" font-size="8" fill="#475569">Single cells</text>

  <line x1="144" y1="59" x2="176" y2="59" stroke="#be185d" stroke-width="1.4" marker-end="url(#fp-s-arr)"/>
  <text x="160" y="50" text-anchor="middle" font-size="7.5" fill="#9d174d">Digest</text>
  <text x="160" y="71" text-anchor="middle" font-size="7.5" fill="#9d174d">cell wall</text>

  <rect x="178" y="16" width="144" height="86" rx="6" fill="#fdf2f8" stroke="#db2777"/>
  <circle cx="222" cy="52" r="15" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="3,2"/>
  <circle cx="278" cy="52" r="15" fill="none" stroke="#eab308" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="250" y="81" text-anchor="middle" font-size="9" font-weight="700" fill="#be185d">Naked Protoplasts</text>
  <text x="250" y="94" text-anchor="middle" font-size="8" fill="#475569">(Plasma membrane only)</text>

  <line x1="322" y1="59" x2="354" y2="59" stroke="#be185d" stroke-width="1.4" marker-end="url(#fp-s-arr)"/>
  <text x="338" y="48" text-anchor="middle" font-size="7.5" fill="#9d174d">PEG /</text>
  <text x="338" y="71" text-anchor="middle" font-size="7.5" fill="#9d174d">Electro</text>

  <rect x="356" y="16" width="136" height="86" rx="6" fill="#fce7f3" stroke="#be185d"/>
  <circle cx="424" cy="52" r="21" fill="#f472b6" stroke="#9d174d" stroke-width="1.5"/>
  <circle cx="416" cy="52" r="8" fill="#dc2626"/>
  <circle cx="432" cy="52" r="8" fill="#eab308"/>
  <text x="424" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#831843">Hybrid Protoplast</text>
  <text x="424" y="96" text-anchor="middle" font-size="8" fill="#475569">Protoplast fusion</text>

  <line x1="492" y1="59" x2="524" y2="59" stroke="#be185d" stroke-width="1.4" marker-end="url(#fp-s-arr)"/>

  <rect x="526" y="16" width="142" height="86" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="597" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">POMATO</text>
  <text x="597" y="61" text-anchor="middle" font-size="8.5" fill="#334155">Somatic Hybrid Plant</text>
  <text x="597" y="75" text-anchor="middle" font-size="7.8" fill="#b91c1c">(No desired combination</text>
  <text x="597" y="86" text-anchor="middle" font-size="7.8" fill="#b91c1c">for commercial use)</text>
</svg>
`, 'Protoplasts are isolated by digesting cell walls (cellulase + pectinase) and fused to form somatic hybrids.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2024 — Totipotency',
  'The capacity to generate a whole plant from any cell of the plant is called:',
  '<b>Totipotency.</b> Note that any plant part used to start a tissue culture is called an <i>explant</i>, and the genetically identical plants produced via micropropagation are <i>somaclones</i>.'
)}
${ex('2. NEET 2022 — Biofortification',
  'Breeding crops with higher levels of vitamins and minerals or higher proteins and healthier fats is called:',
  '<b>Biofortification.</b> Remember the NCERT examples: <i>Atlas 66</i> (high-protein wheat), iron-fortified rice (5× Fe), and maize with 2× lysine and tryptophan.'
)}
${ex('3. NEET 2021 — MOET Steps',
  'Which of the following is NOT a step in Multiple Ovulation Embryo Transfer Technology (MOET)?<br>(a) Cow is administered hormone having LH-like activity for superovulation<br>(b) Cow yields about 6–8 eggs at a time<br>(c) Fertilised eggs at 8–32 cell stage are recovered non-surgically<br>(d) Recovered embryos are transferred to surrogate mothers',
  '<b>(a)</b> is incorrect! In MOET, the cow is administered hormones with <b>FSH-like activity</b> (not LH-like) to induce follicular maturation and superovulation.'
)}
${ex('4. NEET 2021 — Tissue Culture Match List',
  'Match List-I with List-II:<br>(a) Protoplast fusion &nbsp;(b) Plant tissue culture &nbsp;(c) Meristem culture &nbsp;(d) Micropropagation<br>(i) Totipotency &nbsp;(ii) Pomato &nbsp;(iii) Somaclones &nbsp;(iv) Virus-free plants',
  '<b>(a)–(ii), (b)–(i), (c)–(iv), (d)–(iii).</b> Protoplast fusion → Pomato; Plant tissue culture → Totipotency; Meristem culture → Virus-free plants; Micropropagation → Somaclones.'
)}
${ex('5. NEET 2021 — Mutation Breeding',
  'Mutations in plant cells can be induced by:',
  '<b>Gamma rays</b> (ionising radiation) or chemical mutagens. In NCERT, mung bean resistance to <i>yellow mosaic virus</i> and <i>powdery mildew</i> was induced by mutations.'
)}
${ex('6. NEET 2017 — Callus Culture',
  'Which of the following is NOT true for callus culture?',
  'A callus is an <b>unorganised, undifferentiated mass of dividing cells</b> formed on nutrient medium with auxins/cytokinins. It does NOT directly represent a differentiated embryo or virus-free meristem on its own.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam — verify you recall these cold', [
  '<b>Inbreeding vs Out-crossing:</b> Both use the same breed; inbreeding = closely related (4–6 gen), out-crossing = no common ancestor (4–6 gen).',
  '<b>Hisardale:</b> Cross-breeding (Bikaneri ewes × Marino rams). <b>Mule:</b> Interspecific hybridisation (male donkey × female horse).',
  '<b>MOET numbers:</b> <b>FSH-like</b> hormone → <b>6–8 eggs</b> → <b>8–32 cell stage</b> → <b>non-surgical</b> recovery → surrogate mothers.',
  '<b>Cultivars:</b> <i>Himgiri</i> (wheat), <i>Pusa Swarnim</i> (mustard), <i>Pusa Shubhra / Snowball K-1</i> (cauliflower), <i>Pusa Komal</i> (cowpea), <i>Pusa Sadabahar</i> (chilli), <i>Parbhani Kranti</i> (bhindi, YMV).',
  '<b>Insect-pest varieties:</b> <i>Pusa Gaurav</i> (aphids), <i>Pusa Sem 2/3</i> (flat bean), <i>Pusa Sawani / A-4</i> (okra).',
  '<b>SCP:</b> 250 g <i>Methylophilus methylotrophus</i> → ~25 tonnes protein vs 250 kg cow → 200 g protein. <i>Spirulina</i> = blue-green alga.',
  '<b>Tissue culture:</b> Totipotency = whole plant from any cell; Somaclones = genetically identical; Meristem culture = virus-free plants; Protoplast fusion = Pomato.'
])}
{{CTA}}`
