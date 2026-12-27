import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of NCERT Class XII Biodiversity and Conservation: levels of diversity, global and Indian estimates, latitudinal gradients, species-area relationship, Evil Quartet, and in-situ vs ex-situ conservation.',
  refs: ['NCERT Biology Class XII, Chapter 15: Biodiversity and Conservation', 'NEET UG PYQs (2017–2025)'],
  scope: 'Genetic, species & ecological diversity; Robert May estimates & India mega-diversity; latitudinal gradients & species-area relationship; Rivet-popper hypothesis & David Tilman; Evil Quartet & IUCN Red List; in-situ vs ex-situ conservation; Earth Summit 1992 & WSSD 2002.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '25 (2017–2025)'],
  ['Weightage', '2–4 Qs / year'],
  ['Focus', 'Loss & conservation (13), Patterns (12)'],
  ['Traps', 'In-situ vs ex-situ, Z values, scientist matching'],
])}

${MAP('Big-Picture Concept Map: Biodiversity & Conservation', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:0 auto;font-family:system-ui,sans-serif">
  <defs>
    <marker id="bd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="32" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Biodiversity &amp; Conservation</text>

  <line x1="270" y1="46" x2="88" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#bd-arr)"/>
  <line x1="315" y1="46" x2="255" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#bd-arr)"/>
  <line x1="365" y1="46" x2="425" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#bd-arr)"/>
  <line x1="410" y1="46" x2="592" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#bd-arr)"/>

  <rect x="10" y="76" width="156" height="66" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="88" y="96" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">1. Levels &amp; Estimates</text>
  <text x="88" y="114" text-anchor="middle" fill="#334155" font-size="9.5">Genetic · Species · Ecological</text>
  <text x="88" y="129" text-anchor="middle" fill="#334155" font-size="9.5">May: ~7M · India: 8.1%</text>

  <rect x="178" y="76" width="154" height="66" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="255" y="96" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">2. Patterns</text>
  <text x="255" y="114" text-anchor="middle" fill="#334155" font-size="9.5">Latitudinal gradient</text>
  <text x="255" y="129" text-anchor="middle" fill="#334155" font-size="9.5">log S = log C + Z log A</text>

  <rect x="348" y="76" width="154" height="66" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="425" y="96" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">3. Loss (Evil Quartet)</text>
  <text x="425" y="114" text-anchor="middle" fill="#334155" font-size="9.5">Habitat loss · Over-exploit.</text>
  <text x="425" y="129" text-anchor="middle" fill="#334155" font-size="9.5">Alien spp. · Co-extinction</text>

  <rect x="514" y="76" width="156" height="66" rx="7" fill="#faf5ff" stroke="#9333ea" stroke-width="1.4"/>
  <text x="592" y="96" text-anchor="middle" fill="#7e22ce" font-size="11" font-weight="700">4. Conservation</text>
  <text x="592" y="114" text-anchor="middle" fill="#334155" font-size="9.5">In-situ vs Ex-situ</text>
  <text x="592" y="129" text-anchor="middle" fill="#334155" font-size="9.5">Rio 1992 · WSSD 2002</text>
</svg>`, 'Every NEET UG question maps directly to one of these four NCERT pillars.')}

<h3 data-sec="Levels of Biodiversity">1. Levels of Biodiversity</h3>
${C('Term <strong>Biodiversity</strong> was popularised by sociobiologist <strong>Edward Wilson</strong> to describe the combined diversity at all levels of biological organisation—from macromolecules within cells to biomes. In India, <strong>Ramdeo Misra</strong> is revered as the <em>Father of Ecology in India</em> (NEET 2025 PYQ).')}

${DEF('Biodiversity', 'The totality of genes, species, and ecosystems of a region, encompassing three hierarchical levels: genetic, species, and ecological diversity.')}

${T(['Level', 'Definition', 'Classic NCERT Example', 'Key Numbers'], [
  ['<strong>Genetic diversity</strong>', 'High diversity at the genetic level within a single species over its distributional range.', '<em>Rauwolfia vomitoria</em> (Himalayan ranges) — potency &amp; concentration of <strong>reserpine</strong>.', 'India: <strong>&gt; 50,000</strong> genetically different rice strains; <strong>1,000</strong> mango varieties.'],
  ['<strong>Species diversity</strong>', 'Diversity at the species level (richness &amp; evenness) within a given area.', 'Western Ghats vs Eastern Ghats amphibian species diversity.', 'Western Ghats have much greater amphibian diversity than Eastern Ghats.'],
  ['<strong>Ecological diversity</strong>', 'Diversity at the ecosystem / habitat level within a country or biome.', 'India vs Scandinavian country (e.g., Norway).', 'India: deserts, rainforests, mangroves, coral reefs, wetlands, estuaries, alpine meadows.'],
])}

${key('Genetic diversity is the raw material for evolution and enables a species to adapt to changing environmental conditions.')}

<h3 data-sec="Global &amp; Indian Species Estimates">2. Global &amp; Indian Species Estimates</h3>
${C('According to the <strong>IUCN (2004)</strong>, the total number of plant and animal species described so far is <strong>slightly more than 1.5 million</strong>. However, estimates vary wildly—some extreme estimates range from 20 to 50 million. A more conservative and scientifically sound estimate by <strong>Robert May</strong> places global species diversity at about <strong>7 million</strong>.')}

${bento(
  span(6, F('IUCN (2004) Described Species', '$> 1.5 \\text{ million}$', 'Animals: >70% · Plants: ≤22%')),
  span(6, F('Robert May Global Estimate', '$\\approx 7 \\text{ million}$', 'Scientifically sound conservative estimate')),
  span(6, F('India Land Area vs Diversity', '$2.4\\% \\text{ area} \\rightarrow 8.1\\% \\text{ diversity}$', '1 of 12 mega-diversity countries')),
  span(6, F('India Known Species', '$\\approx 45,000 \\text{ plants} \\; | \\; \\approx 90,000 \\text{ animals}$', '>1,00,000 plant &amp; >3,00,000 animal spp. yet to be discovered')),
)}

<div style="margin:12px 0;text-align:center">
<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:0 auto;font-family:system-ui,sans-serif">
  <text x="115" y="20" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">Invertebrates (Animals)</text>
  <circle cx="115" cy="98" r="56" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <path d="M 115 98 L 115 42 A 56 56 0 1 1 60.5 112 Z" fill="#3b82f6"/>
  <path d="M 115 98 L 60.5 112 A 56 56 0 0 1 78 56 Z" fill="#93c5fd"/>
  <text x="135" y="103" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">Insects</text>
  <text x="135" y="116" text-anchor="middle" fill="#eff6ff" font-size="9">~70% of animals</text>
  <text x="115" y="172" text-anchor="middle" fill="#475569" font-size="9">7 out of every 10 animals</text>

  <text x="340" y="20" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">Vertebrates</text>
  <circle cx="340" cy="98" r="56" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <path d="M 340 98 L 340 42 A 56 56 0 1 1 340 154 Z" fill="#16a34a"/>
  <path d="M 340 98 L 340 154 A 56 56 0 0 1 292 126 Z" fill="#4ade80"/>
  <path d="M 340 98 L 292 126 A 56 56 0 0 1 292 70 Z" fill="#86efac"/>
  <text x="368" y="102" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">Fishes</text>
  <text x="368" y="115" text-anchor="middle" fill="#f0fdf4" font-size="9">(~50%)</text>
  <text x="315" y="132" text-anchor="middle" fill="#14532d" font-size="8.2">Birds</text>
  <text x="307" y="99" text-anchor="middle" fill="#14532d" font-size="8.2">Rept.</text>
  <text x="318" y="68" text-anchor="middle" fill="#14532d" font-size="8.2">Amph.</text>
  <text x="340" y="172" text-anchor="middle" fill="#475569" font-size="9">Mammals smallest slice</text>

  <text x="565" y="20" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">Plants &amp; Fungi</text>
  <circle cx="565" cy="98" r="56" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <path d="M 565 98 L 565 42 A 56 56 0 0 1 612 128 Z" fill="#d97706"/>
  <path d="M 565 98 L 612 128 A 56 56 0 0 1 518 128 Z" fill="#f59e0b"/>
  <text x="588" y="90" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Fungi</text>
  <text x="565" y="136" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">Angiosperms</text>
  <text x="536" y="88" text-anchor="middle" fill="#78350f" font-size="8.5">Algae,</text>
  <text x="536" y="100" text-anchor="middle" fill="#78350f" font-size="8.5">Mosses</text>
  <text x="565" y="172" text-anchor="middle" fill="#475569" font-size="9">Fungi &gt; Fishes+Amph+Rept+Mamm</text>
</svg>
<div style="font-size:10px;color:#64748b;margin-top:4px">NCERT Figure 15.1 summary: Proportional number of species of major taxa (prokaryotes excluded—conventional taxonomic methods are unsuitable).</div>
</div>

${NCERT('The number of <strong>fungi species</strong> in the world is more than the combined total of the species of <strong>fishes, amphibians, reptiles, and mammals</strong>.')}
${trap('Biologists are <strong>not sure</strong> about the total number of <strong>prokaryotic species</strong> because conventional taxonomic methods are not suitable for identifying microbial species, and many species are simply not culturable under laboratory conditions.')}

<h3 data-sec="Patterns of Biodiversity">3. Patterns of Biodiversity</h3>
${C('Species diversity is <strong>not uniform</strong> throughout the world. It follows well-known ecological gradients: <strong>latitudinal gradients</strong> and the <strong>species-area relationship</strong>.')}

<h4 style="margin:10px 0 4px">A. Latitudinal Gradients</h4>
${C('In general, species diversity <strong>decreases</strong> as we move away from the equator towards the poles. With very few exceptions, tropics (latitudinal range <strong>23.5° N to 23.5° S</strong>) harbour more species than temperate or polar areas.')}

${T(['Region', 'Latitude', 'Bird Species (NCERT Exact)'], [
  ['<strong>Colombia</strong>', 'Near the equator', '<strong>~1,400</strong> species'],
  ['<strong>India</strong>', 'Mostly tropical', '<strong>&gt;1,200</strong> species'],
  ['<strong>New York</strong>', '41° N (temperate)', '<strong>105</strong> species'],
  ['<strong>Greenland</strong>', '71° N (polar)', '<strong>56</strong> species'],
])}

${C('<strong>Amazonian rainforest (South America)</strong> — the greatest biodiversity on Earth: <strong>&gt;40,000</strong> plants, <strong>3,000</strong> fishes, <strong>1,300</strong> birds, <strong>427</strong> mammals, <strong>427</strong> amphibians, <strong>378</strong> reptiles, and <strong>&gt;1,25,000</strong> invertebrates. Estimated <strong>≥2 million</strong> insect species still awaiting discovery.')}

${STEPS('3 Hypotheses for Greatest Tropical Species Richness (NEET 2024 PYQ)', [
  '<strong>Evolutionary time (Stability):</strong> Unlike temperate regions subjected to frequent glaciations, tropical latitudes remained relatively undisturbed for millions of years → long evolutionary time for species diversification.',
  '<strong>Constant, less seasonal environment:</strong> Tropical environments are less seasonal, more constant and predictable → promotes <em>niche specialisation</em> and greater species diversity.',
  '<strong>Solar energy:</strong> More solar energy available in tropics → higher productivity → indirectly contributes to greater diversity.',
])}

<div style="margin:12px 0;text-align:center">
<svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:0 auto;font-family:system-ui,sans-serif">
  <line x1="70" y1="140" x2="640" y2="140" stroke="#334155" stroke-width="1.5"/>
  <line x1="70" y1="20" x2="70" y2="140" stroke="#334155" stroke-width="1.5"/>
  <text x="24" y="82" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="600" transform="rotate(-90 24 82)">Bird Species</text>

  <rect x="120" y="30" width="76" height="110" rx="4" fill="#15803d"/>
  <text x="158" y="24" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">1,400</text>
  <text x="158" y="156" text-anchor="middle" fill="#334155" font-size="10">Colombia (~0°)</text>

  <rect x="255" y="45" width="76" height="95" rx="4" fill="#16a34a"/>
  <text x="293" y="39" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">1,200+</text>
  <text x="293" y="156" text-anchor="middle" fill="#334155" font-size="10">India (Tropics)</text>

  <rect x="390" y="122" width="76" height="18" rx="4" fill="#f59e0b"/>
  <text x="428" y="116" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">105</text>
  <text x="428" y="156" text-anchor="middle" fill="#334155" font-size="10">New York (41°N)</text>

  <rect x="525" y="131" width="76" height="9" rx="3" fill="#dc2626"/>
  <text x="563" y="125" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">56</text>
  <text x="563" y="156" text-anchor="middle" fill="#334155" font-size="10">Greenland (71°N)</text>
</svg>
<div style="font-size:10px;color:#64748b;margin-top:4px">Latitudinal gradient in bird species richness (NCERT exact values).</div>
</div>

<h4 style="margin:10px 0 4px">B. Species-Area Relationship (Alexander von Humboldt)</h4>
${C('German naturalist and geographer <strong>Alexander von Humboldt</strong> observed in South American jungles that species richness increases with explored area, <em>but only up to a limit</em>. The relationship for a wide variety of taxa is a <strong>rectangular hyperbola</strong>.')}

${bento(
  span(6, F('Hyperbolic Form', '$S = C A^Z$', 'S = species richness, A = area, C = y-intercept')),
  span(6, F('Logarithmic (Linear) Form', '$\\log S = \\log C + Z \\log A$', 'Z = slope of the line (regression coefficient)')),
)}

<div style="margin:12px 0;text-align:center">
<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:0 auto;font-family:system-ui,sans-serif">
  <defs>
    <marker id="bd-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Plot 1: S vs A -->
  <line x1="65" y1="150" x2="295" y2="150" stroke="#334155" stroke-width="1.6" marker-end="url(#bd-axis)"/>
  <line x1="65" y1="150" x2="65" y2="25" stroke="#334155" stroke-width="1.6" marker-end="url(#bd-axis)"/>
  <path d="M 65 150 Q 110 60 275 42" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="180" y="168" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="600">Area (A)</text>
  <text x="28" y="88" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="600" transform="rotate(-90 28 88)">Species richness (S)</text>
  <text x="210" y="75" fill="#1d4ed8" font-size="10.5" font-weight="700">S = C · A^Z</text>
  <text x="210" y="90" fill="#475569" font-size="9">Rectangular hyperbola</text>

  <!-- Plot 2: log S vs log A -->
  <line x1="395" y1="150" x2="635" y2="150" stroke="#334155" stroke-width="1.6" marker-end="url(#bd-axis)"/>
  <line x1="395" y1="150" x2="395" y2="25" stroke="#334155" stroke-width="1.6" marker-end="url(#bd-axis)"/>
  <line x1="395" y1="125" x2="615" y2="38" stroke="#16a34a" stroke-width="2.5"/>
  <circle cx="395" cy="125" r="3.5" fill="#dc2626"/>
  <text x="386" y="128" text-anchor="end" fill="#b91c1c" font-size="9.5" font-weight="700">log C</text>
  <text x="515" y="168" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="600">log A</text>
  <text x="358" y="88" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="600" transform="rotate(-90 358 88)">log S</text>
  <text x="530" y="96" fill="#15803d" font-size="10.5" font-weight="700">log S = log C + Z log A</text>
  <text x="530" y="112" fill="#475569" font-size="9">Slope = Z (regression coeff.)</text>
</svg>
<div style="font-size:10px;color:#64748b;margin-top:4px">NCERT Figure 15.2: Species-area relationship on normal (left) and log-log (right) scales.</div>
</div>

${T(['Scale / Taxon', 'Z Value Range', 'Interpretation'], [
  ['Normal / small area (regardless of taxon/region)', '<strong>0.1 to 0.2</strong>', 'Remarkably constant across Britain plants, California birds, NY molluscs.'],
  ['Very large area (entire continents)', '<strong>0.6 to 1.2</strong>', 'Much steeper slope because large areas span diverse habitats.'],
  ['Frugivorous birds &amp; mammals in tropical forests', '<strong>1.15</strong>', 'Steepest cited NCERT value.'],
])}

<h3 data-sec="Importance of Species Diversity">4. Importance of Species Diversity &amp; Scientists</h3>
${C('Does the number of species matter for ecosystem functioning? <strong>David Tilman</strong> (long-term outdoor plots) showed that plots with more species showed <strong>less year-to-year variation</strong> in total biomass, and increased diversity contributed to <strong>higher productivity</strong>.')}

${VS('Rivet-Popper Hypothesis (Paul Ehrlich)', [
  'Ecosystem = <strong>Airplane</strong>.',
  'Species = <strong>Rivets</strong> joining parts together.',
  'Passengers popping rivets = <strong>extinctions</strong>.',
  'Initially airplane flies, but over time becomes dangerously weak.',
  '<strong>Key species</strong> driving major ecosystem functions = rivets on the <strong>wings</strong>.',
], 'David Tilman Outdoor Plots', [
  'Long-term ecosystem experiments using outdoor plots.',
  'More species → <strong>less year-to-year variation</strong> in total biomass.',
  'Increased diversity → <strong>higher productivity</strong>.',
  'Confirms rich biodiversity is essential for ecosystem health &amp; stability.',
  'Frequently matched with Ehrlich &amp; Humboldt in NEET 2024 PYQs.',
])}

${key('<strong>High-Yield Scientist Match (NEET 2024 q139):</strong> Robert May → ~7M global species | Alexander von Humboldt → Species-Area relationship | Paul Ehrlich → Rivet-popper hypothesis | David Tilman → Outdoor plots | Edward Wilson → Popularised "Biodiversity" | Ramdeo Misra → Father of Ecology in India.')}

<h3 data-sec="Loss of Biodiversity &amp; Evil Quartet">5. Loss of Biodiversity &amp; The Evil Quartet</h3>
${C('<strong>IUCN Red List (2004)</strong> documents the extinction of <strong>784 species</strong> in the last 500 years: <strong>338 vertebrates</strong>, <strong>359 invertebrates</strong>, and <strong>87 plants</strong>. In the last 20 years alone, 27 species disappeared. Presently, <strong>&gt;15,500 species</strong> worldwide face the threat of extinction: <strong>12% birds</strong>, <strong>23% mammals</strong>, <strong>32% amphibians</strong>, and <strong>31% gymnosperms</strong>.')}

${T(['Recent Extinction Example', 'Country / Region', 'Status'], [
  ['<strong>Dodo</strong>', 'Mauritius', 'Extinct (NEET 2025 PYQ)'],
  ['<strong>Quagga</strong>', 'Africa', 'Extinct'],
  ['<strong>Thylacine</strong>', 'Australia', 'Extinct'],
  ['<strong>Steller’s Sea Cow</strong>', 'Russia', 'Extinct (over-exploitation)'],
  ['<strong>Three tiger subspecies</strong>', 'Bali, Javan, Caspian', 'Extinct'],
])}

${NCERT('We are currently in the <strong>Sixth Extinction</strong>—the only extinction episode caused by humans, with current extinction rates estimated to be <strong>100 to 1,000 times faster</strong> than pre-human times.')}

<div style="margin:12px 0;text-align:center">
<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:0 auto;font-family:system-ui,sans-serif">
  <rect x="8" y="16" width="155" height="88" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="85" y="38" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">1. Habitat Loss</text>
  <text x="85" y="54" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="600">&amp; Fragmentation ★</text>
  <text x="85" y="72" text-anchor="middle" fill="#334155" font-size="9">MOST important cause</text>
  <text x="85" y="86" text-anchor="middle" fill="#334155" font-size="9">Amazon: 14% → 6% forests</text>

  <rect x="177" y="16" width="155" height="88" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
  <text x="254" y="40" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="700">2. Over-exploitation</text>
  <text x="254" y="60" text-anchor="middle" fill="#334155" font-size="9">Need turns into greed</text>
  <text x="254" y="76" text-anchor="middle" fill="#334155" font-size="9">Steller’s Sea Cow,</text>
  <text x="254" y="90" text-anchor="middle" fill="#334155" font-size="9">Passenger Pigeon</text>

  <rect x="346" y="16" width="155" height="88" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="423" y="40" text-anchor="middle" fill="#854d0e" font-size="11" font-weight="700">3. Alien Species</text>
  <text x="423" y="58" text-anchor="middle" fill="#334155" font-size="9">Nile perch → cichlids</text>
  <text x="423" y="73" text-anchor="middle" fill="#334155" font-size="9">Parthenium, Lantana,</text>
  <text x="423" y="88" text-anchor="middle" fill="#334155" font-size="9">Eichhornia, Clarias</text>

  <rect x="515" y="16" width="155" height="88" rx="8" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.4"/>
  <text x="592" y="40" text-anchor="middle" fill="#6b21a8" font-size="11" font-weight="700">4. Co-extinction</text>
  <text x="592" y="60" text-anchor="middle" fill="#334155" font-size="9">Obligatory mutualisms</text>
  <text x="592" y="76" text-anchor="middle" fill="#334155" font-size="9">Host fish → parasites</text>
  <text x="592" y="90" text-anchor="middle" fill="#334155" font-size="9">Plant–pollinator pair</text>
</svg>
<div style="font-size:10px;color:#64748b;margin-top:4px">The Evil Quartet — 4 major causes of biodiversity loss (NEET 2022, 2023, 2024, 2025 PYQs).</div>
</div>

${trap('<strong>Mutation</strong> and <strong>migration</strong> are <em>NOT</em> part of the Evil Quartet (NEET 2024 q115). The single most important cause driving extinction is <strong>Habitat loss and fragmentation</strong> (NEET 2023 q107).')}
${C('<strong>Classic Alien Species Invasions (NCERT):</strong> (1) <strong>Nile perch</strong> introduced into Lake Victoria (East Africa) → extinction of &gt;200 species of <strong>cichlid fish</strong>. (2) Invasive weeds: <strong><em>Parthenium</em> (carrot grass)</strong>, <strong><em>Lantana camara</em></strong>, and <strong><em>Eichhornia</em> (water hyacinth)</strong>. (3) Illegal introduction of African catfish <strong><em>Clarias gariepinus</em></strong> threatening indigenous catfishes in Indian rivers.')}

<h3 data-sec="Biodiversity Conservation">6. Biodiversity Conservation: In-situ vs Ex-situ</h3>
${C('<strong>Why conserve?</strong> Three NCERT categories: (1) <strong>Narrowly utilitarian</strong> (direct economic benefits: food, firewood, drugs — &gt;25% drugs from plants), (2) <strong>Broadly utilitarian</strong> (ecosystem services: Amazon produces <strong>20% of Earth’s oxygen</strong>, pollination, aesthetic pleasure), and (3) <strong>Ethical</strong> (intrinsic value of every species).')}

<div style="margin:12px 0;text-align:center">
<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:0 auto;font-family:system-ui,sans-serif">
  <rect x="18" y="14" width="305" height="122" rx="9" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
  <text x="170" y="36" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">IN-SITU (On-site Conservation)</text>
  <text x="170" y="54" text-anchor="middle" fill="#334155" font-size="9.5">Protect whole ecosystem in natural habitat</text>
  <line x1="40" y1="64" x2="300" y2="64" stroke="#bbf7d0" stroke-width="1"/>
  <text x="170" y="81" text-anchor="middle" fill="#166534" font-size="9.8" font-weight="600">• 34 Biodiversity Hotspots (3 in India)</text>
  <text x="170" y="97" text-anchor="middle" fill="#166534" font-size="9.8" font-weight="600">• 14 Biosphere Reserves · 90 National Parks</text>
  <text x="170" y="113" text-anchor="middle" fill="#166534" font-size="9.8" font-weight="600">• 448 Wildlife Sanctuaries · Sacred Groves</text>

  <rect x="357" y="14" width="305" height="122" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
  <text x="509" y="36" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">EX-SITU (Off-site Conservation)</text>
  <text x="509" y="54" text-anchor="middle" fill="#334155" font-size="9.5">Threatened spp. moved to special setting</text>
  <line x1="379" y1="64" x2="639" y2="64" stroke="#bfdbfe" stroke-width="1"/>
  <text x="509" y="81" text-anchor="middle" fill="#1e40af" font-size="9.8" font-weight="600">• Zoological Parks · Botanical Gardens</text>
  <text x="509" y="97" text-anchor="middle" fill="#1e40af" font-size="9.8" font-weight="600">• Wildlife Safari Parks · Seed Banks</text>
  <text x="509" y="113" text-anchor="middle" fill="#1e40af" font-size="9.8" font-weight="600">• Cryopreservation (−196 °C, liquid N₂)</text>
</svg>
<div style="font-size:10px;color:#64748b;margin-top:4px">NCERT conservation strategies with exact Indian counts (Class XII Ch. 15).</div>
</div>

${C('<strong>Biodiversity Hotspots:</strong> Initially 25, then 9 more added → total <strong>34 hotspots</strong> globally. Cover <strong>&lt;2%</strong> of Earth’s land area, yet strict protection could reduce mass extinctions by almost <strong>30%</strong>. <strong>Three hotspots in India:</strong> (1) <strong>Western Ghats &amp; Sri Lanka</strong>, (2) <strong>Indo-Burma</strong>, and (3) <strong>Himalaya</strong>.')}
${C('<strong>Sacred Groves (In-situ):</strong> Forest patches protected by local tribal communities due to religious/cultural beliefs—<strong>Khasi &amp; Jaintia Hills</strong> (Meghalaya), <strong>Aravalli Hills</strong> (Rajasthan), <strong>Western Ghat regions</strong> (Karnataka &amp; Maharashtra), and <strong>Sarguja, Chanda &amp; Bastar</strong> (Madhya Pradesh).')}

${TIMELINE('International Biodiversity Conventions', [
  ['1992', '<strong>The Earth Summit</strong> (Rio de Janeiro, Brazil) — Historic Convention on Biological Diversity (CBD).'],
  ['2002', '<strong>World Summit on Sustainable Development (WSSD)</strong> (Johannesburg, South Africa) — 190 countries pledged significant reduction in rate of biodiversity loss by 2010.'],
])}

${trap('<strong>Cryopreservation</strong> (liquid N₂ at −196 °C) and <strong>in vitro fertilisation / tissue culture</strong> are <strong>ex-situ</strong>, NOT in-situ. <strong>National parks, sanctuaries, biosphere reserves, hotspots, and sacred groves</strong> are <strong>in-situ</strong>.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 q164 — Matching (Evil Quartet &amp; Conservation)', 'Match List-I with List-II:<br>A. The Evil Quartet · B. Ex-situ conservation · C. <em>Lantana camara</em> · D. Dodo<br>I. Cryopreservation · II. Alien species invasion · III. Causes of biodiversity losses · IV. Extinction', '<strong>A-III, B-I, C-II, D-IV.</strong> The Evil Quartet represents the 4 causes of biodiversity loss; Cryopreservation is ex-situ; <em>Lantana camara</em> is an invasive alien weed; Dodo (Mauritius) is extinct.')}
${ex('2. NEET 2025 q133 — Father of Ecology in India', 'Who is known as the Father of Ecology in India?', '<strong>Ramdeo Misra.</strong> Direct NCERT recall from the Ecology unit introduction.')}
${ex('3. NEET 2024 q139 — Scientist Matching', 'Match: A. Robert May · B. Alexander von Humboldt · C. Paul Ehrlich · D. David Tilman<br>with I. Species-Area relationship · II. Outdoor plots · III. Global diversity ~7M · IV. Rivet-popper hypothesis.', '<strong>A-III, B-I, C-IV, D-II.</strong> May (~7M), Humboldt (Species-Area), Ehrlich (Rivet-popper), Tilman (long-term outdoor plots).')}
${ex('4. NEET 2024 q128 — Tropical Species Richness', 'Why do tropical regions show the greatest level of species richness? (Select correct statements: A. Undisturbed for millions of years, B. More seasonal, C. More solar energy, D. Constant environments promote niche specialisation.)', '<strong>A, C, and D only.</strong> Tropical environments are <em>less</em> seasonal (not more seasonal), eliminating statement B.')}
${ex('5. NEET 2023 q107 — Evil Quartet Priority', 'Among “The Evil Quartet”, which one is considered the most important cause driving extinction of species?', '<strong>Habitat loss and fragmentation.</strong> E.g., tropical rainforests reduced from &gt;14% to 6% of Earth’s land surface.')}
${ex('6. NEET 2023 q125 — International Convention', 'The historic Convention on Biological Diversity, “The Earth Summit”, was held in Rio de Janeiro in the year?', '<strong>1992.</strong> WSSD in Johannesburg followed in <strong>2002</strong>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<strong>Numbers:</strong> IUCN 2004 (&gt;1.5M described; 784 extinct), Robert May (~7M), India (2.4% area, 8.1% diversity; 45,000 plants, 90,000 animals).',
  '<strong>Rice/Mango:</strong> &gt;50,000 rice strains; 1,000 mango varieties; <em>Rauwolfia vomitoria</em> → reserpine.',
  '<strong>Species-Area Z:</strong> Normal 0.1–0.2 | Continents 0.6–1.2 | Tropical frugivorous birds &amp; mammals 1.15.',
  '<strong>In-situ vs Ex-situ:</strong> 34 hotspots (3 in India), 14 biosphere reserves, 90 national parks, 448 sanctuaries vs zoos, botanical gardens, seed banks, cryopreservation (−196 °C).',
  '<strong>Summits:</strong> Earth Summit → Rio de Janeiro (1992) | WSSD → Johannesburg (2002).',
])}
{{CTA}}`
