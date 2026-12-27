import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield NEET UG Botany revision sheet covering microsporogenesis, 7-celled 8-nucleate embryo sac, pollination & outbreeding devices, double fertilisation, post-fertilisation development, apomixis, and polyembryony.',
  refs: ['NCERT Class 12 Biology — Sexual Reproduction in Flowering Plants', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'flower-structure, micro-megasporogenesis, pollination, fertilisation-seed-fruit, apomixis-polyembryony',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '30 tagged (2017–2025)'],
  ['Weightage', 'Pollination (13) + Micro/Megasporogenesis (11)'],
  ['Focus', 'Assertion–Reason, Match-the-Column, Ploidy & Examples'],
  ['Traps', 'Water lily/lotus agents, tapetum nuclei, 7-celled/8-nucleate'],
])}

${MAP('Big-Picture Concept Map: Sexual Reproduction in Angiosperms', `<svg id="srp-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="srp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="145" height="90" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="80" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1. Pre-Fertilisation</text>
  <text x="80" y="60" text-anchor="middle" font-size="9.5" fill="#1e3a8a">Microsporogenesis</text>
  <text x="80" y="75" text-anchor="middle" font-size="9.5" fill="#1e3a8a">Pollen Grain (2- or 3-celled)</text>
  <text x="80" y="90" text-anchor="middle" font-size="9.5" fill="#1e3a8a">Megasporogenesis</text>
  <text x="80" y="103" text-anchor="middle" font-size="9.5" fill="#1e3a8a">7-Celled, 8-Nucleate Sac</text>

  <line x1="153" y1="65" x2="177" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#srp-arr)"/>

  <rect x="180" y="20" width="145" height="90" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="252" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">2. Pollination</text>
  <text x="252" y="60" text-anchor="middle" font-size="9.5" fill="#14532d">Autogamy / Geitonogamy</text>
  <text x="252" y="75" text-anchor="middle" font-size="9.5" fill="#14532d">Xenogamy (cross)</text>
  <text x="252" y="90" text-anchor="middle" font-size="9.5" fill="#14532d">Wind, Water, Insects</text>
  <text x="252" y="103" text-anchor="middle" font-size="9.5" fill="#14532d">Outbreeding Devices</text>

  <line x1="325" y1="65" x2="349" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#srp-arr)"/>

  <rect x="352" y="20" width="145" height="90" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="424" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">3. Double Fertilisation</text>
  <text x="424" y="60" text-anchor="middle" font-size="9.5" fill="#78350f">Pollen-Pistil Interaction</text>
  <text x="424" y="75" text-anchor="middle" font-size="9.5" fill="#78350f">Syngamy → Zygote (2n)</text>
  <text x="424" y="90" text-anchor="middle" font-size="9.5" fill="#78350f">Triple Fusion → PEN (3n)</text>
  <text x="424" y="103" text-anchor="middle" font-size="9.5" fill="#78350f">Unique to Angiosperms</text>

  <line x1="497" y1="65" x2="521" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#srp-arr)"/>

  <rect x="524" y="20" width="148" height="90" rx="8" fill="#fae8ff" stroke="#a21caf" stroke-width="1.5"/>
  <text x="598" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#86198f">4. Post-Fertilisation</text>
  <text x="598" y="60" text-anchor="middle" font-size="9.5" fill="#701a75">Endosperm (3n) first</text>
  <text x="598" y="75" text-anchor="middle" font-size="9.5" fill="#701a75">Embryo (Dicot / Monocot)</text>
  <text x="598" y="90" text-anchor="middle" font-size="9.5" fill="#701a75">Seed &amp; Fruit (True/False)</text>
  <text x="598" y="103" text-anchor="middle" font-size="9.5" fill="#701a75">Apomixis &amp; Polyembryony</text>

  <rect x="180" y="122" width="320" height="24" rx="5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
  <text x="340" y="138" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Core NEET Rule: 1 meiosis + 3 mitoses = 1 mature embryo sac (7 cells, 8 nuclei)</text>
</svg>`, 'End-to-end developmental sequence in angiosperms. Pollination + Gametogenesis account for 24 of 30 NEET UG PYQs.')}

<h3 data-sec="Flower Structure & Pre-Fertilisation">1. Flower Structure & Pre-Fertilisation</h3>
${C('A flower is a modified shoot and the site of sexual reproduction in angiosperms. Before flowering, hormonal and structural changes initiate differentiation and development of the <strong>floral primordium</strong>. Inflorescences bear floral buds and then flowers.')}
${T(['Whorl / Part', 'Unit', 'Nature & Function'], [
  ['Calyx', 'Sepal', 'Protective outer whorl (usually green); non-essential'],
  ['Corolla', 'Petal', 'Attracts pollinators (often colourful/fragrant); non-essential'],
  ['Androecium', 'Stamen', 'Male reproductive whorl: <strong>filament</strong> (stalk) + <strong>anther</strong> (bilobed)'],
  ['Gynoecium', 'Pistil / Carpel', 'Female reproductive whorl: <strong>stigma</strong>, <strong>style</strong>, and <strong>ovary</strong>'],
])}
${NCERT('The proximal end of the filament is attached to the <strong>thalamus</strong> or the petal of the flower. The number and length of stamens are variable in flowers of different species.')}

<h3 data-sec="Stamen, Microsporogenesis & Pollen Grain">2. Stamen, Microsporogenesis & Pollen Grain</h3>
${C('A typical angiosperm anther is <strong>bilobed</strong> with each lobe having two thecae (<strong>dithecous</strong>). A longitudinal groove runs lengthwise separating the theca. Thus, a transverse section reveals a four-sided (<strong>tetragonal</strong>) structure with four <strong>microsporangia</strong> (one at each corner), which later become pollen sacs packed with pollen grains.')}

<div class="svg-wrap">
<svg id="srp-anther" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Left: Anther Wall Layers -->
  <text x="165" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">T.S. of Young Microsporangium (Wall Layers)</text>
  <circle cx="155" cy="100" r="68" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
  <circle cx="155" cy="100" r="56" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
  <circle cx="155" cy="100" r="44" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/>
  <circle cx="155" cy="100" r="32" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
  <circle cx="155" cy="100" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="155" y="103" text-anchor="middle" font-size="8" font-weight="700" fill="#1e40af">MMC</text>

  <!-- Callouts Left -->
  <line x1="223" y1="78" x2="250" y2="54" stroke="#334155" stroke-width="1"/>
  <text x="254" y="57" font-size="9.5" fill="#0f172a" font-weight="600">Epidermis (outer, 1 layer)</text>
  <line x1="210" y1="88" x2="250" y2="78" stroke="#475569" stroke-width="1"/>
  <text x="254" y="81" font-size="9.5" fill="#0f172a" font-weight="600">Endothecium (dehiscence)</text>
  <line x1="198" y1="98" x2="250" y2="102" stroke="#ca8a04" stroke-width="1"/>
  <text x="254" y="105" font-size="9.5" fill="#854d0e" font-weight="600">Middle layers (1–3, protection)</text>
  <line x1="186" y1="108" x2="250" y2="126" stroke="#ea580c" stroke-width="1"/>
  <text x="254" y="129" font-size="9.5" fill="#9a3412" font-weight="600">Tapetum (multinucleate, nutritive)</text>
  <line x1="171" y1="110" x2="250" y2="150" stroke="#2563eb" stroke-width="1"/>
  <text x="254" y="153" font-size="9.5" fill="#1e40af" font-weight="600">Sporogenous tissue (PMC/MMC)</text>

  <!-- Divider -->
  <line x1="420" y1="18" x2="420" y2="170" stroke="#cbd5e1" stroke-dasharray="4,3"/>

  <!-- Right: Mature Pollen Grain -->
  <text x="550" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Mature Pollen Grain (2-celled)</text>
  <circle cx="520" cy="100" r="46" fill="#fef9c3" stroke="#b45309" stroke-width="4" stroke-dasharray="22,6"/>
  <circle cx="520" cy="100" r="40" fill="#fffbeb" stroke="#0284c7" stroke-width="1.5"/>
  <!-- Vegetative cell nucleus -->
  <ellipse cx="512" cy="92" rx="14" ry="10" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
  <text x="512" y="95" text-anchor="middle" font-size="8" font-weight="700" fill="#1e3a8a">Veg</text>
  <!-- Generative cell -->
  <ellipse cx="536" cy="118" rx="11" ry="7" fill="#fbcfe8" stroke="#be185d" stroke-width="1"/>
  <text x="536" y="121" text-anchor="middle" font-size="7.5" font-weight="700" fill="#9d174d">Gen</text>

  <text x="578" y="65" font-size="9.5" fill="#92400e" font-weight="600">Exine</text>
  <text x="578" y="76" font-size="8.5" fill="#78350f">(sporopollenin)</text>
  <text x="578" y="97" font-size="9.5" fill="#0369a1" font-weight="600">Intine</text>
  <text x="578" y="108" font-size="8.5" fill="#0c4a6e">(cellulose + pectin)</text>
  <text x="578" y="129" font-size="9.5" fill="#be185d" font-weight="600">Germ pore</text>
  <text x="578" y="140" font-size="8.5" fill="#831843">(exine absent)</text>
  <text x="550" y="168" text-anchor="middle" font-size="8.5" fill="#475569">60% angiosperms shed at 2-celled stage; 40% at 3-celled</text>
</svg>
</div>

${bento(
  span(6, F('Microsporogenesis', '$\\text{PMC } (2n) \\xrightarrow{\\text{Meiosis}} 4\\text{ Microspores } (n)$', 'Forms microspore tetrad; dissociate into pollen grains')),
  span(6, F('Pollen Viability Examples', '$\\text{Cereals: } \\sim 30\\text{ min} \\mid \\text{Rosaceae/Legum./Solan.: months}$', 'Stored in liquid N2 (-196 °C) in pollen banks'))
)}

${PTS('High-Yield Pollen Grain Facts', [
  '<strong>Tapetum (NEET 2025 PYQ):</strong> Innermost wall layer; cells have <strong>dense cytoplasm</strong> and generally <strong>more than one nucleus</strong> (polyploid/multinucleate) to efficiently nourish the developing microspore mother cells / pollen grains.',
  '<strong>Exine:</strong> Hard outer layer made of <strong>sporopollenin</strong> — the most resistant organic material known (withstands high temperature, strong acids & alkalis; no enzyme degrades it). Enables pollen fossilisation.',
  '<strong>Germ pores:</strong> Prominent apertures on exine where sporopollenin is <strong>absent</strong>; pollen tube emerges here.',
  '<strong>Vegetative vs Generative cell:</strong> Vegetative cell is bigger, has abundant food reserve and a large irregularly shaped nucleus. Generative cell is small, spindle-shaped, dense cytoplasm, floats in the cytoplasm of the vegetative cell; divides mitotically to give <strong>2 male gametes</strong>.',
  '<strong>Pollen allergy:</strong> <em>Parthenium</em> (carrot grass) came to India as a contaminant with imported wheat; causes chronic respiratory disorders (asthma, bronchitis).',
  '<strong>Pollen products:</strong> Rich in nutrients; sold as tablets/syrups (e.g., for athletes and race horses).',
])}

<h3 data-sec="Pistil, Ovule & Megasporogenesis">3. Pistil, Ovule & Megasporogenesis</h3>
${C('A gynoecium may be <strong>monocarpellary</strong> (single pistil) or <strong>multicarpellary</strong> (many pistils). Multicarpellary pistils can be <strong>syncarpous</strong> (fused, e.g., <em>Papaver</em>) or <strong>apocarpous</strong> (free, e.g., <em>Michelia</em>). Inside the ovary lies the placenta bearing ovules (megasporangia).')}
${T(['Ovule Part', 'Description'], [
  ['Funicle', 'Stalk attaching ovule to the placenta'],
  ['Hilum', 'Junction where body of ovule fuses with funicle'],
  ['Integuments (1–2)', 'Protective envelopes encircling the nucellus except at micropyle'],
  ['Micropyle', 'Small opening at the tip of integuments; entry point for pollen tube'],
  ['Chalaza', 'Basal part of the ovule, opposite the micropylar end'],
  ['Nucellus', 'Mass of diploid cells rich in reserve food materials; encloses embryo sac'],
])}

${STEPS('Monosporic Development of Female Gametophyte (Embryo Sac)', [
  '<strong>Differentiation:</strong> One cell of the nucellus in the micropylar region differentiates into a large <strong>Megaspore Mother Cell (MMC, 2n)</strong> with dense cytoplasm and prominent nucleus.',
  '<strong>Meiosis (1 division):</strong> MMC (2n) undergoes meiotic division → produces a linear tetrad of <strong>4 haploid megaspores (n)</strong>.',
  '<strong>Degeneration:</strong> 3 megaspores degenerate; only <strong>1 functional megaspore</strong> develops into the embryo sac (<strong>monosporic development</strong>).',
  '<strong>Free-nuclear Mitosis (3 sequential divisions):</strong> Functional megaspore nucleus undergoes <strong>1st mitosis → 2 nuclei</strong> (move to opposite poles), <strong>2nd mitosis → 4 nuclei</strong>, <strong>3rd mitosis → 8 nuclei</strong> (all strictly free-nuclear, no immediate cell wall).',
  '<strong>Cell wall formation:</strong> 6 of the 8 nuclei are surrounded by cell walls and organised into cells; the remaining 2 (<strong>polar nuclei</strong>) lie below the egg apparatus in the large <strong>central cell</strong>.',
])}

<div class="svg-wrap">
<svg id="srp-embryo-sac" viewBox="0 0 680 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="180" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="200" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Mature Embryo Sac (7-Celled, 8-Nucleate)</text>
  <!-- Chalazal / Micropylar labels -->
  <text x="80" y="42" font-size="9.5" font-weight="700" fill="#475569">Chalazal end</text>
  <text x="80" y="152" font-size="9.5" font-weight="700" fill="#475569">Micropylar end</text>

  <!-- Embryo sac outline -->
  <ellipse cx="220" cy="95" rx="68" ry="60" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>

  <!-- 3 Antipodals (top) -->
  <circle cx="198" cy="54" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.2"/>
  <circle cx="220" cy="49" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.2"/>
  <circle cx="242" cy="54" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.2"/>
  <circle cx="198" cy="54" r="3" fill="#1e3a8a"/>
  <circle cx="220" cy="49" r="3" fill="#1e3a8a"/>
  <circle cx="242" cy="54" r="3" fill="#1e3a8a"/>

  <!-- Central cell with 2 polar nuclei -->
  <circle cx="211" cy="94" r="6" fill="#fef08a" stroke="#a16207" stroke-width="1.2"/>
  <circle cx="229" cy="94" r="6" fill="#fef08a" stroke="#a16207" stroke-width="1.2"/>

  <!-- Egg apparatus (bottom): 2 synergids + 1 egg -->
  <ellipse cx="195" cy="130" rx="12" ry="15" fill="#dcfce7" stroke="#15803d" stroke-width="1.2"/>
  <circle cx="195" cy="127" r="3" fill="#14532d"/>
  <ellipse cx="245" cy="130" rx="12" ry="15" fill="#dcfce7" stroke="#15803d" stroke-width="1.2"/>
  <circle cx="245" cy="127" r="3" fill="#14532d"/>
  <ellipse cx="220" cy="122" rx="11" ry="13" fill="#fecaca" stroke="#b91c1c" stroke-width="1.3"/>
  <circle cx="220" cy="120" r="3.5" fill="#7f1d1d"/>
  <!-- Filiform apparatus ticks -->
  <path d="M189 141 L195 145 L201 141 M239 141 L245 145 L251 141" stroke="#15803d" stroke-width="1.3" fill="none"/>

  <!-- Callouts right -->
  <line x1="252" y1="53" x2="320" y2="53" stroke="#1d4ed8" stroke-width="1"/>
  <text x="326" y="56" font-size="10" font-weight="600" fill="#1e40af">3 Antipodal cells (n each) — chalazal end</text>

  <line x1="288" y1="94" x2="320" y2="94" stroke="#a16207" stroke-width="1"/>
  <text x="326" y="92" font-size="10" font-weight="600" fill="#854d0e">1 Large Central cell with 2 Polar nuclei (n + n)</text>
  <text x="326" y="105" font-size="8.8" fill="#713f12">Forms PEN (3n) after triple fusion</text>

  <line x1="257" y1="127" x2="320" y2="127" stroke="#b91c1c" stroke-width="1"/>
  <text x="326" y="129" font-size="10" font-weight="600" fill="#991b1b">Egg apparatus: 1 Egg cell (n) + 2 Synergids (n)</text>

  <line x1="251" y1="145" x2="320" y2="152" stroke="#15803d" stroke-width="1"/>
  <text x="326" y="155" font-size="10" font-weight="600" fill="#166534">Filiform apparatus — guides pollen tube into synergid</text>
</svg>
</div>

${key('<strong>Cell/Nucleus Count (PYQ Favourite):</strong> Total cells = 3 antipodals + 2 synergids + 1 egg + 1 central cell = <strong>7 cells</strong>. Total nuclei = 3 + 2 + 1 + 2 = <strong>8 nuclei</strong>. Divisions from MMC = <strong>1 meiosis + 3 mitoses</strong>.')}
${trap('<strong>NEET 2025 A&amp;R Trap:</strong> The <em>egg apparatus</em> consists of 1 egg cell + 2 synergids. It does <strong>NOT</strong> contain the 2 polar nuclei — those sit inside the <em>central cell</em>.')}

<h3 data-sec="Pollination: Types, Agents & Outbreeding Devices">4. Pollination: Types, Agents & Outbreeding Devices</h3>
${C('<strong>Pollination</strong> is the transfer of pollen grains from the anther to the stigma of a pistil. It is classified based on the <strong>source of pollen</strong> into three types (13 of 30 PYQs come from this section!).')}

<div class="svg-wrap">
<svg id="srp-pollination" viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="135" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Plant A -->
  <rect x="30" y="25" width="265" height="90" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="162" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Plant A (Same Genetic Makeup)</text>
  <rect x="52" y="58" width="90" height="44" rx="6" fill="#ffffff" stroke="#15803d"/>
  <text x="97" y="77" text-anchor="middle" font-size="9.5" font-weight="600" fill="#14532d">Flower 1</text>
  <text x="97" y="92" text-anchor="middle" font-size="8.5" fill="#166534">Autogamy ↺</text>
  <rect x="182" y="58" width="90" height="44" rx="6" fill="#ffffff" stroke="#15803d"/>
  <text x="227" y="77" text-anchor="middle" font-size="9.5" font-weight="600" fill="#14532d">Flower 2</text>
  <text x="227" y="92" text-anchor="middle" font-size="8.5" fill="#166534">Same plant</text>
  <!-- Geitonogamy arrow -->
  <path d="M 142 74 Q 162 56 182 74" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#srp-arr)"/>
  <text x="162" y="58" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">Geitonogamy</text>

  <!-- Xenogamy arrow between Plant A and B -->
  <path d="M 295 76 Q 355 32 415 76" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#srp-arr)"/>
  <text x="355" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Xenogamy</text>
  <text x="355" y="61" text-anchor="middle" font-size="8" fill="#1e40af">(genetically different)</text>

  <!-- Plant B -->
  <rect x="415" y="25" width="235" height="90" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="532" y="43" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">Plant B (Different Plant)</text>
  <rect x="462" y="58" width="140" height="44" rx="6" fill="#ffffff" stroke="#1d4ed8"/>
  <text x="532" y="77" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e3a8a">Flower 1 (Stigma)</text>
  <text x="532" y="92" text-anchor="middle" font-size="8.5" fill="#1d4ed8">True cross-pollination</text>
</svg>
</div>

${T(['Type', 'Mechanism', 'Genetic Consequence', 'Key Examples / Notes'], [
  ['<strong>Autogamy</strong>', 'Same flower (anther → stigma)', 'Genetically identical (self)', '<em>Viola</em> (common pansy), <em>Oxalis</em>, <em>Commelina</em> have both <strong>chasmogamous</strong> (open) & <strong>cleistogamous</strong> (closed, invariably autogamous) flowers'],
  ['<strong>Geitonogamy</strong>', 'Different flower, <strong>same plant</strong>', 'Functionally cross, <strong>genetically autogamy</strong>', 'Requires pollinating agent; brings pollen from same plant'],
  ['<strong>Xenogamy</strong>', 'Different plant', '<strong>Genetically different</strong> pollen', 'Only type bringing genetic variation to stigma'],
])}

${MATRIX(['Feature', 'Anemophily (Wind)', 'Hydrophily (Water)', 'Entomophily (Insects)'], [
  ['Flower look', 'Small, dull, no nectar/fragrance', 'Small, dull, no nectar/fragrance', 'Large, colourful, fragrant, nectar'],
  ['Pollen grains', 'Light, non-sticky, enormous quantity', 'Long, ribbon-like (<em>Zostera</em>), mucilaginous covering', 'Sticky, often spiny; fewer in number'],
  ['Stigma', 'Large, often feathery (tassels in corn cob)', 'Long, adapted to catch pollen in water', 'Sticky, positioned to contact insect'],
  ['Ovules/ovary', 'Usually single ovule per ovary; packed in inflorescence', 'Rare (~30 genera, mostly monocots)', 'Multiple ovules common'],
  ['NCERT Examples', 'Grasses, Corn cob (tassels = stigma &amp; style)', '<em>Vallisneria</em>, <em>Hydrilla</em> (fresh), <em>Zostera</em> (marine)', '<em>Yucca</em> (moth), <em>Amorphophallus</em> (6 ft flower)'],
])}

${trap('<strong>Hydrophily Trap (NEET 2024 PYQ):</strong> Aquatic plants like <strong>Water hyacinth</strong> and <strong>Water lily</strong> are <strong>NOT</strong> pollinated by water! Their flowers emerge above water and are pollinated by <strong>insects or wind</strong>.')}

${PTS('Outbreeding Devices (to prevent inbreeding depression)', [
  '<strong>Non-synchronisation:</strong> Pollen release and stigma receptivity are not synchronised (dichogamy).',
  '<strong>Spatial separation:</strong> Anther and stigma are placed at different positions (herkogamy).',
  '<strong>Self-incompatibility:</strong> Genetic mechanism preventing self-pollen from fertilising ovules by inhibiting pollen germination or tube growth.',
  '<strong>Unisexual flowers:</strong> Monoecious plants (castor, maize) prevent autogamy but <em>not</em> geitonogamy. Dioecious plants (papaya) prevent <strong>both autogamy and geitonogamy</strong>.',
])}

<h3 data-sec="Pollen-Pistil Interaction & Artificial Hybridisation">5. Pollen–Pistil Interaction & Artificial Hybridisation</h3>
${C('All events from pollen deposition on the stigma until the pollen tube enters the ovule are together called <strong>pollen–pistil interaction</strong>. The pistil recognises whether pollen is compatible (right type) or incompatible (wrong type) through chemical components interacting between pollen and pistil.')}
${VS('Artificial Hybridisation Steps', 'Emasculation', 'Removal of anthers from the flower bud before anther dehisces (using forceps) in <strong>bisexual flowers</strong>. Not needed in unisexual female flowers.', 'Bagging', 'Covering emasculated flowers with a bag (usually butter paper) to prevent contamination with unwanted pollen. Re-bag after dusting desired pollen.')}

<h3 data-sec="Double Fertilisation">6. Double Fertilisation (Syngamy + Triple Fusion)</h3>
${C('After entering one of the synergids (guided by the <strong>filiform apparatus</strong>), the pollen tube releases the <strong>two male gametes</strong> into the cytoplasm of the synergid. Two fusion events occur inside the embryo sac — hence <strong>double fertilisation</strong>, a phenomenon unique to angiosperms.')}

<div class="svg-wrap">
<svg id="srp-double-fert" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="155" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <rect x="16" y="45" width="145" height="62" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="88" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">Pollen Tube</text>
  <text x="88" y="84" text-anchor="middle" font-size="9" fill="#1e3a8a">Releases 2 male</text>
  <text x="88" y="96" text-anchor="middle" font-size="9" fill="#1e3a8a">gametes (n, n)</text>

  <!-- Split arrows -->
  <path d="M 161 65 L 220 42" stroke="#16a34a" stroke-width="1.8" marker-end="url(#srp-arr)"/>
  <path d="M 161 88 L 220 112" stroke="#d97706" stroke-width="1.8" marker-end="url(#srp-arr)"/>

  <!-- Syngamy -->
  <rect x="225" y="16" width="230" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="340" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Syngamy</text>
  <text x="340" y="54" text-anchor="middle" font-size="9.5" fill="#14532d">Male gamete (n) + Egg cell (n)</text>

  <line x1="455" y1="42" x2="495" y2="42" stroke="#16a34a" stroke-width="1.8" marker-end="url(#srp-arr)"/>
  <rect x="500" y="16" width="164" height="52" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
  <text x="582" y="37" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Zygote (2n)</text>
  <text x="582" y="53" text-anchor="middle" font-size="9" fill="#166534">→ Develops into Embryo</text>

  <!-- Triple Fusion -->
  <rect x="225" y="86" width="230" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="340" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Triple Fusion</text>
  <text x="340" y="124" text-anchor="middle" font-size="9.5" fill="#78350f">Male gamete (n) + 2 Polar nuclei (n + n)</text>

  <line x1="455" y1="112" x2="495" y2="112" stroke="#d97706" stroke-width="1.8" marker-end="url(#srp-arr)"/>
  <rect x="500" y="86" width="164" height="52" rx="8" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
  <text x="582" y="107" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">PEN (3n)</text>
  <text x="582" y="123" text-anchor="middle" font-size="9" fill="#92400e">→ Develops into Endosperm</text>
</svg>
</div>

${bento(
  span(6, F('Ploidy After Fertilisation', '$\\text{Synergid/Antipodal } (n),\\; \\text{Zygote } (2n),\\; \\text{PEN } (3n)$', 'Frequent NEET UG sequential ploidy MCQ')),
  span(6, F('Central Cell Fate', '$\\text{Central cell} \\xrightarrow{\\text{triple fusion}} \\text{PEC } (3n) \\to \\text{Endosperm}$', 'Endosperm precedes embryo development'))
)}

<h3 data-sec="Post-Fertilisation: Endosperm, Embryo, Seed & Fruit">7. Post-Fertilisation: Endosperm, Embryo, Seed & Fruit</h3>
${C('<strong>Endosperm development precedes embryo development</strong> because the dividing zygote requires assured nutrition. In <strong>free-nuclear endosperm</strong> (e.g., coconut water = free nuclei), successive nuclear divisions occur without cell wall formation; the surrounding white kernel of coconut is the <strong>cellular endosperm</strong>.')}
${C('<strong>Embryo development (embryogeny):</strong> Zygote → Proembryo → Globular → Heart-shaped → Mature embryo (stages are similar in both monocots and dicots).')}

<div class="svg-wrap">
<svg id="srp-seed" viewBox="0 0 680 160" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="160" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Dicot -->
  <text x="165" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Dicot Embryo / Seed</text>
  <ellipse cx="145" cy="92" rx="70" ry="44" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
  <path d="M 105 70 Q 145 92 105 114" fill="none" stroke="#a16207" stroke-width="1.5"/>
  <line x1="145" y1="68" x2="145" y2="116" stroke="#15803d" stroke-width="2.5"/>
  <circle cx="145" cy="70" r="5" fill="#16a34a"/>
  <circle cx="145" cy="114" r="5" fill="#b45309"/>
  <text x="228" y="68" font-size="9.5" font-weight="600" fill="#166534">Plumule (epicotyl)</text>
  <text x="228" y="92" font-size="9.5" font-weight="600" fill="#854d0e">2 Cotyledons</text>
  <text x="228" y="116" font-size="9.5" font-weight="600" fill="#9a3412">Radicle (hypocotyl)</text>

  <line x1="340" y1="18" x2="340" y2="144" stroke="#cbd5e1" stroke-dasharray="4,3"/>

  <!-- Monocot -->
  <text x="510" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Monocot Seed (Grass / Maize)</text>
  <rect x="370" y="45" width="135" height="86" rx="10" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
  <rect x="376" y="51" width="123" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <text x="437" y="73" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Endosperm (3n)</text>
  <!-- Scutellum & embryonal axis -->
  <rect x="378" y="92" width="55" height="32" rx="5" fill="#dcfce7" stroke="#15803d"/>
  <text x="405" y="111" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Scutellum</text>
  <rect x="440" y="92" width="55" height="32" rx="5" fill="#dbeafe" stroke="#1d4ed8"/>
  <text x="467" y="106" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e40af">Coleoptile</text>
  <text x="467" y="118" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e40af">Coleorhiza</text>

  <text x="518" y="64" font-size="9.5" font-weight="600" fill="#92400e">Aleurone layer (protein)</text>
  <text x="518" y="84" font-size="9.5" font-weight="600" fill="#166534">Scutellum = single cotyledon</text>
  <text x="518" y="104" font-size="9.5" font-weight="600" fill="#1e40af">Coleoptile (sheaths plumule)</text>
  <text x="518" y="124" font-size="9.5" font-weight="600" fill="#1e40af">Coleorhiza (sheaths radicle)</text>
</svg>
</div>

${T(['Term', 'Definition & High-Yield NCERT Examples'], [
  ['<strong>Non-albuminous (ex-albuminous) seed</strong>', 'Endosperm completely consumed before maturation: <strong>Pea, Groundnut, Beans</strong>'],
  ['<strong>Albuminous (endospermic) seed</strong>', 'Part of endosperm persists: <strong>Wheat, Maize, Barley, Castor, Coconut</strong>'],
  ['<strong>Perisperm</strong>', 'Persistent residual <strong>nucellus</strong> in some seeds: <strong>Black pepper, Beet</strong>'],
  ['<strong>Epiblast</strong>', 'Rudimentary second cotyledon in grasses (monocots) — NEET 2025 Match-the-Column'],
  ['<strong>True fruit</strong>', 'Develops exclusively from the <strong>ovary</strong> (e.g., mango, tomato)'],
  ['<strong>False fruit</strong>', 'Thalamus also contributes to fruit formation: <strong>Apple, Strawberry, Cashew</strong>'],
  ['<strong>Parthenocarpic fruit</strong>', 'Develops without fertilisation (seedless): <strong>Banana</strong> (can be induced by growth hormones)'],
])}

<h3 data-sec="Apomixis & Polyembryony">8. Apomixis & Polyembryony</h3>
${VS('Special Modes of Seed Formation', 'Apomixis', 'A form of <strong>asexual reproduction that mimics sexual reproduction</strong> — produces seeds <em>without fertilisation</em>. Found in some species of <strong>Asteraceae</strong> and <strong>grasses</strong>. Crucial for hybrid seed industry (prevents segregation of traits so farmers can reuse hybrid seeds yearly).', 'Polyembryony', 'Occurrence of <strong>more than one embryo in a seed</strong>. Classic NCERT examples: <strong>Citrus</strong> and <strong>Mango</strong> varieties (some nucellar cells surrounding embryo sac divide and protrude into embryo sac as extra embryos).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 — Divisions for Embryo Sac', 'How many meiotic and mitotic divisions need to occur for the development of a mature female gametophyte from the megaspore mother cell in an angiosperm plant?', '<strong>1 meiotic division and 3 mitotic divisions.</strong> One MMC (2n) undergoes 1 meiosis → 4 megaspores (n); 3 degenerate. The 1 functional megaspore undergoes 3 sequential free-nuclear mitotic divisions → 8 nuclei (7 cells).')}
${ex('2. NEET 2025 — Tapetum Assertion–Reason', 'A: Cells of the tapetum possess dense cytoplasm and generally have more than one nucleus. R: Presence of more than one nucleus in the tapetum increases the efficiency of nourishing the developing microspore mother cells.', '<strong>Both A and R are correct and R is the correct explanation of A.</strong> Tapetum is the innermost nutritive wall layer; multinucleate/polyploid state boosts metabolic activity and nutrient supply.')}
${ex('3. NEET 2025 — Seed Terms Match', 'Match: A. Scutellum, B. Non-albuminous seed, C. Epiblast, D. Perisperm.', '<strong>A → Cotyledon of monocot seed; B → Groundnut; C → Rudimentary cotyledon; D → Persistent nucellus.</strong>')}
${ex('4. NEET 2025 — Embryo Sac A&R Trap', 'A: A typical unfertilised angiosperm embryo sac at maturity is 8-nucleate and 7-celled. R: The egg apparatus has 2 polar nuclei.', '<strong>A is correct, R is NOT correct.</strong> The egg apparatus has 1 egg cell + 2 synergids. The 2 polar nuclei are located in the central cell.')}
${ex('5. NEET 2024 — Hydrophily Exceptions', 'Which of the following is true about water lily and Vallisneria?', '<strong>Flowers of water lily are NOT pollinated by water</strong> (pollinated by insects/wind). In most water-pollinated species (like <em>Zostera</em>), pollen grains are long, ribbon-like, and protected from wetting by a mucilaginous covering.')}
${ex('6. NEET 2023 — Sequential Ploidy', 'In angiosperm, the haploid, diploid and triploid structures of a fertilized embryo sac sequentially are:', '<strong>Synergids / Antipodals (n), Zygote (2n), Primary Endosperm Nucleus / PEN (3n).</strong>')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam — verify every fact', [
  'MMC → Mature embryo sac = <strong>1 meiosis + 3 mitoses</strong> = <strong>7 cells, 8 nuclei</strong>.',
  '<strong>Tapetum:</strong> innermost layer, dense cytoplasm, multinucleate, nutritive.',
  '<strong>Exine:</strong> sporopollenin (no enzyme degrades it); absent at <strong>germ pores</strong>.',
  '<strong>Autogamy:</strong> same flower (<em>Viola, Oxalis, Commelina</em> have cleistogamous flowers). <strong>Geitonogamy:</strong> genetically autogamy. <strong>Xenogamy:</strong> true cross.',
  '<strong>Water lily &amp; Water hyacinth:</strong> insect/wind pollinated (NOT water!).',
  '<strong>Corn cob tassels</strong> = stigma and style (wind pollination).',
  '<strong>Double fertilisation:</strong> Syngamy (n + n = Zygote 2n) + Triple fusion (n + 2n = PEN 3n).',
  '<strong>Perisperm</strong> = persistent nucellus (black pepper, beet). <strong>False fruits</strong> = apple, strawberry, cashew.',
  '<strong>Apomixis</strong> = seeds without fertilisation (Asteraceae, grasses). <strong>Polyembryony</strong> = Citrus, Mango.',
])}
{{CTA}}`
