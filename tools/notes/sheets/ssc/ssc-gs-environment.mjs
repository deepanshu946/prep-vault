import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL revision guide to ecosystems, biodiversity, wildlife conservation, pollution, climate treaties, and Indian environmental laws.',
  refs: ['NCERT Class 12 Biology (Ecology Units)', 'Shankar IAS Environment (Summary)', 'SSC CGL PYQs 2017–2026 (170 Qs)'],
  scope: 'Ecosystem · Biodiversity · Wildlife & Conservation · Pollution · Climate Change · Environmental Acts & Conventions',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '170 total (2017–2026); Ecosystem alone accounts for 100 Qs (59%).'],
  ['Focus', 'Food chains & 10% law, biomes (Shola), WPA 1972 schedules, AQI/pollutants, Ramsar & climate treaties, IBCA & Green Credit Programme.'],
  ['Traps', 'IBCA covers 7 big cats (not 6); Kigali is HFCs (not CFCs); Dugong is Schedule I (highest protection); AQI >400 is Severe.'],
])}

${MAP('Environment & Ecology — Concept Map', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Environment concept map">
  <defs>
    <marker id="env-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="36" rx="8" fill="#0f766e" stroke="#115e59" stroke-width="1.5"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="sans-serif">ENVIRONMENT (170 PYQs)</text>
  <line x1="270" y1="46" x2="72" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#env-map-arr)"/>
  <line x1="295" y1="46" x2="178" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#env-map-arr)"/>
  <line x1="325" y1="46" x2="285" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#env-map-arr)"/>
  <line x1="355" y1="46" x2="395" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#env-map-arr)"/>
  <line x1="385" y1="46" x2="502" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#env-map-arr)"/>
  <line x1="410" y1="46" x2="608" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#env-map-arr)"/>
  <rect x="18" y="84" width="108" height="50" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.2"/>
  <text x="72" y="106" text-anchor="middle" fill="#134e4a" font-size="11" font-weight="700" font-family="sans-serif">Ecosystem</text>
  <text x="72" y="122" text-anchor="middle" fill="#115e59" font-size="9.5" font-family="sans-serif">100 Qs · 10% Law</text>
  <rect x="132" y="84" width="92" height="50" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.2"/>
  <text x="178" y="106" text-anchor="middle" fill="#0c4a6e" font-size="11" font-weight="700" font-family="sans-serif">Biodiversity</text>
  <text x="178" y="122" text-anchor="middle" fill="#075985" font-size="9.5" font-family="sans-serif">11 Qs · Hotspots</text>
  <rect x="230" y="84" width="110" height="50" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.2"/>
  <text x="285" y="106" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700" font-family="sans-serif">Conservation</text>
  <text x="285" y="122" text-anchor="middle" fill="#166534" font-size="9.5" font-family="sans-serif">21 Qs · NP / Ramsar</text>
  <rect x="346" y="84" width="98" height="50" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
  <text x="395" y="106" text-anchor="middle" fill="#78350f" font-size="11" font-weight="700" font-family="sans-serif">Pollution</text>
  <text x="395" y="122" text-anchor="middle" fill="#92400e" font-size="9.5" font-family="sans-serif">18 Qs · AQI / Gases</text>
  <rect x="450" y="84" width="104" height="50" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.2"/>
  <text x="502" y="106" text-anchor="middle" fill="#7f1d1d" font-size="11" font-weight="700" font-family="sans-serif">Climate</text>
  <text x="502" y="122" text-anchor="middle" fill="#991b1b" font-size="9.5" font-family="sans-serif">12 Qs · UHI / GHG</text>
  <rect x="560" y="84" width="102" height="50" rx="6" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.2"/>
  <text x="611" y="106" text-anchor="middle" fill="#4c1d95" font-size="11" font-weight="700" font-family="sans-serif">Acts &amp; Laws</text>
  <text x="611" y="122" text-anchor="middle" fill="#5b21b6" font-size="9.5" font-family="sans-serif">8 Qs · Treaties</text>
</svg>`, 'High-weightage distribution across the 6 SSC CGL Environment subtopics (2017–2026).')}

<h3 data-sec="Ecosystem & Energy Flow">1. Ecosystem, Food Chains &amp; Energy Flow</h3>
${DEF('Ecosystem (A.G. Tansley, 1935)', 'A functional unit where biotic (producers, consumers, decomposers) and abiotic (light, soil, water, temperature) components interact through energy flow and nutrient cycling.')}
${C('<strong>Energy flow is unidirectional</strong> (Sun → Producers → Consumers → Heat), whereas <strong>nutrient cycling is cyclic</strong>. By <strong>Lindeman’s 10% Law (1942)</strong>, only about 10% of energy at one trophic level transfers to the next; ~90% is lost as heat/respiration. Therefore, food chains rarely exceed 4–5 trophic levels.')}

${MAP('Ecological Pyramid of Energy (Lindeman’s 10% Law)', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ecological energy pyramid">
  <polygon points="340,14 282,48 398,48" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>
  <text x="340" y="40" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700" font-family="sans-serif">10 J</text>
  <polygon points="278,52 222,86 458,86 402,52" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>
  <text x="340" y="73" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">Secondary Consumers · 100 J</text>
  <polygon points="218,90 162,124 518,124 462,90" fill="#10b981" stroke="#065f46" stroke-width="1.2"/>
  <text x="340" y="111" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">Primary Consumers (Herbivores) · 1,000 J</text>
  <polygon points="158,128 102,162 578,162 522,128" fill="#0f766e" stroke="#134e4a" stroke-width="1.2"/>
  <text x="340" y="149" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">Producers (Autotrophs) · 10,000 J</text>
  <text x="415" y="34" fill="#7f1d1d" font-size="10.5" font-weight="600" font-family="sans-serif">Tertiary Consumers (Top Carnivores)</text>
  <text x="20" y="108" fill="#334155" font-size="10" font-weight="600" font-family="sans-serif">ALWAYS UPRIGHT</text>
  <text x="20" y="123" fill="#475569" font-size="9.5" font-family="sans-serif">Never inverted in</text>
  <text x="20" y="136" fill="#475569" font-size="9.5" font-family="sans-serif">any ecosystem</text>
  <text x="580" y="108" fill="#334155" font-size="10" font-weight="600" font-family="sans-serif">10% transferred</text>
  <text x="580" y="123" fill="#475569" font-size="9.5" font-family="sans-serif">90% lost as heat</text>
  <text x="580" y="136" fill="#475569" font-size="9.5" font-family="sans-serif">per trophic step</text>
</svg>`, 'Pyramid of Energy is always upright. Pyramid of Biomass is inverted in aquatic ecosystems (phytoplankton &lt; zooplankton &lt; fish). Pyramid of Numbers can be inverted (single tree → many insects → birds).')}

${VS(
  ['Grazing Food Chain (GFC)', ['Starts with living green plants (producers).', 'Major energy conduit in <b>aquatic</b> ecosystems.', 'Sunlight → Grass → Deer → Tiger.']],
  ['Detritus Food Chain (DFC)', ['Starts with dead organic matter (detritus).', 'Major energy conduit in <b>terrestrial</b> ecosystems.', 'Dead leaves → Earthworm/Fungi → Birds.']]
)}

${T(['Term / Biome', 'Key Feature (SSC High-Yield)'], [
  ['<b>Ecotone</b>', 'Transition zone between two biomes (e.g., mangroves, estuaries). Shows higher species richness (<b>Edge Effect</b>).'],
  ['<b>Ecological Niche</b>', 'Functional role &amp; position of a species in its ecosystem. Two species cannot share the exact same niche (Gause’s principle).'],
  ['<b>Shola Ecosystem</b>', 'Tropical montane ecosystem in Western Ghats (Nilgiris, Anaimalai, Palni): <b>stunted evergreen trees in valley folds</b> surrounded by rolling grasslands.'],
  ['<b>Biomagnification</b>', 'Increase in toxicant concentration (DDT, Mercury) at higher trophic levels. <b>Eutrophication</b> = algal bloom due to N/P runoff → low dissolved oxygen (DO).'],
  ['<b>EPI</b>', 'Environmental Performance Index — published biennially by <b>Yale University &amp; Columbia University</b> (with WEF).'],
])}

${key('<strong>Succession terms:</strong> <b>Pioneer species</b> (lichens on bare rock; phytoplankton in water) → <b>Seral stages</b> → <b>Climax community</b>. <b>Primary succession</b> = bare rock/new lava (slow); <b>Secondary succession</b> = burnt/cleared land (faster, soil already present).')}

<h3 data-sec="Biogeochemical Cycles">2. Biogeochemical Cycles &amp; Nitrogen Cycle</h3>
${C('Two types of nutrient cycles: <strong>Gaseous</strong> (Carbon, Nitrogen, Oxygen, Water — reservoir in atmosphere) and <strong>Sedimentary</strong> (Phosphorus, Sulphur — reservoir in Earth’s crust). Atmospheric N₂ (~78%) cannot be used directly by most plants without fixation.')}

${MAP('Nitrogen Cycle — Key Microbial Steps', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nitrogen cycle diagram">
  <defs>
    <marker id="env-n2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="20" y="50" width="110" height="46" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.4"/>
  <text x="75" y="70" text-anchor="middle" fill="#0c4a6e" font-size="11.5" font-weight="700" font-family="sans-serif">Air N₂ (78%)</text>
  <text x="75" y="85" text-anchor="middle" fill="#075985" font-size="9" font-family="sans-serif">Inert gas</text>

  <line x1="130" y1="73" x2="184" y2="73" stroke="#1e293b" stroke-width="1.4" marker-end="url(#env-n2-arr)"/>
  <text x="157" y="45" text-anchor="middle" fill="#0f766e" font-size="8.5" font-weight="700" font-family="sans-serif">Fixation</text>
  <text x="157" y="57" text-anchor="middle" fill="#334155" font-size="8" font-family="sans-serif">Rhizobium</text>

  <rect x="186" y="50" width="110" height="46" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="1.4"/>
  <text x="241" y="70" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700" font-family="sans-serif">Ammonia NH₃</text>
  <text x="241" y="85" text-anchor="middle" fill="#166534" font-size="9" font-family="sans-serif">Ammonification</text>

  <line x1="296" y1="73" x2="350" y2="73" stroke="#1e293b" stroke-width="1.4" marker-end="url(#env-n2-arr)"/>
  <text x="323" y="45" text-anchor="middle" fill="#b45309" font-size="8.5" font-weight="700" font-family="sans-serif">Step 1</text>
  <text x="323" y="57" text-anchor="middle" fill="#334155" font-size="8" font-family="sans-serif">Nitrosomonas</text>

  <rect x="352" y="50" width="102" height="46" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
  <text x="403" y="70" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="700" font-family="sans-serif">Nitrite NO₂⁻</text>
  <text x="403" y="85" text-anchor="middle" fill="#92400e" font-size="9" font-family="sans-serif">Nitrification</text>

  <line x1="454" y1="73" x2="508" y2="73" stroke="#1e293b" stroke-width="1.4" marker-end="url(#env-n2-arr)"/>
  <text x="481" y="45" text-anchor="middle" fill="#b45309" font-size="8.5" font-weight="700" font-family="sans-serif">Step 2</text>
  <text x="481" y="57" text-anchor="middle" fill="#334155" font-size="8" font-family="sans-serif">Nitrobacter</text>

  <rect x="510" y="50" width="146" height="46" rx="8" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.4"/>
  <text x="583" y="70" text-anchor="middle" fill="#134e4a" font-size="11.5" font-weight="700" font-family="sans-serif">Nitrate NO₃⁻</text>
  <text x="583" y="85" text-anchor="middle" fill="#115e59" font-size="9" font-family="sans-serif">Absorbed by plants</text>

  <path d="M 583 96 L 583 134 L 75 134 L 75 98" fill="none" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="5,3" marker-end="url(#env-n2-arr)"/>
  <text x="330" y="128" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="700" font-family="sans-serif">Denitrification: Pseudomonas &amp; Thiobacillus (NO₃⁻ back to N₂)</text>
</svg>`, 'Exam favourite: Nitrosomonas (NH₃ → NO₂⁻), Nitrobacter (NO₂⁻ → NO₃⁻), Rhizobium (legume root nodules), Azotobacter (free-living), Pseudomonas (denitrification).')}

<h3 data-sec="Biodiversity & Conservation">3. Biodiversity, Hotspots &amp; Conservation</h3>
${C('Biodiversity (term by <b>Walter G. Rosen, 1985</b>) has 3 levels: <b>Genetic</b> (within species), <b>Species</b> (richness &amp; evenness), and <b>Ecosystem</b> (habitats). <b>Biodiversity Hotspot</b> (Norman Myers, 1988) requires ≥1,500 endemic vascular plants and ≥70% habitat loss. India has <b>4 hotspots</b>: <b>Himalayas</b>, <b>Western Ghats</b>, <b>Indo-Burma</b>, and <b>Sundaland</b> (Nicobar Islands).')}

${VS(
  ['In-situ Conservation (On-site)', ['Protecting species in natural habitat.', 'National Parks, Wildlife Sanctuaries, Biosphere Reserves, Sacred Groves, Ramsar Wetlands, Community Reserves.']],
  ['Ex-situ Conservation (Off-site)', ['Protecting species outside natural habitat.', 'Zoos, Botanical Gardens, Seed Banks, Gene Banks, Cryopreservation (-196°C liquid N₂), Tissue Culture.']]
)}

${T(['Protected Area / Scheme', 'Key Fact / Location (SSC Must-Know)'], [
  ['<b>Jim Corbett NP (1936)</b>', 'Uttarakhand — India’s <b>first National Park</b> (formerly Hailey NP); launch site of Project Tiger (1973).'],
  ['<b>Kaziranga / Manas NP</b>', 'Assam — One-horned Rhinoceros (Kaziranga); Pygmy hog &amp; golden langur (Manas).'],
  ['<b>Keibul Lamjao NP</b>', 'Manipur (Loktak Lake) — World’s <b>only floating National Park</b>; habitat of <b>Sangai</b> (brow-antlered deer).'],
  ['<b>Hemis NP / Dachigam NP</b>', 'Ladakh (Hemis — largest NP in India, Snow Leopard); J&amp;K (Dachigam — Hangul / Kashmir stag).'],
  ['<b>Gir NP / Sundarbans NP</b>', 'Gujarat (Gir — Asiatic Lion); West Bengal (Sundarbans — Royal Bengal Tiger, largest mangrove).'],
  ['<b>Nilgiri Biosphere Reserve</b>', '<b>First Biosphere Reserve of India (1986)</b> — TN, Kerala, Karnataka. Total BRs in India: <b>18</b> (12 in UNESCO MAB).'],
  ['<b>Project Tiger / Elephant</b>', 'Project Tiger: <b>1973</b> · Project Elephant: <b>1992</b> · Project Crocodile: <b>1975</b> · Project Snow Leopard: <b>2009</b>.'],
  ['<b>IBCA (2023)</b>', '<b>International Big Cat Alliance</b> — India-led; protects <b>7 big cats</b>: Tiger, Lion, Leopard, Snow Leopard, Puma, Jaguar, Cheetah.'],
  ['<b>Dugong (Sea Cow)</b>', 'Protected under <b>Schedule I of WPA 1972</b> (highest protection). India’s first Dugong Reserve: <b>Palk Bay, Tamil Nadu</b>.'],
])}

${trap('<b>Total big cats in IBCA is 7, NOT 6.</b> Also remember: <b>Kuno National Park</b> (Madhya Pradesh) is the reintroduction site for African Cheetahs (2022).')}

<h3 data-sec="Pollution & Atmosphere Layers">4. Atmosphere, Pollution &amp; AQI</h3>
${MAP('Layers of Atmosphere &amp; Ozone Shield', `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Atmosphere layers diagram">
  <rect x="20" y="128" width="640" height="28" fill="#0f766e" stroke="#134e4a" stroke-width="1"/>
  <text x="340" y="146" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">TROPOSPHERE (0–12 km) · Weather, clouds, bad ozone (smog), temperature decreases with height</text>

  <rect x="20" y="96" width="640" height="32" fill="#0284c7" stroke="#0369a1" stroke-width="1"/>
  <text x="340" y="116" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">STRATOSPHERE (12–50 km) · Good Ozone (O₃) layer absorbs UV-B · Commercial jets · Temp rises</text>

  <rect x="20" y="66" width="640" height="30" fill="#4f46e5" stroke="#3730a3" stroke-width="1"/>
  <text x="340" y="85" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">MESOSPHERE (50–80 km) · Coldest layer (-90°C) · Meteors burn up here</text>

  <rect x="20" y="36" width="640" height="30" fill="#7c3aed" stroke="#5b21b6" stroke-width="1"/>
  <text x="340" y="55" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">THERMOSPHERE / IONOSPHERE (80–700 km) · Auroras, radio wave reflection, ISS orbit</text>

  <rect x="20" y="8" width="640" height="28" fill="#1e293b" stroke="#0f172a" stroke-width="1"/>
  <text x="340" y="26" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700" font-family="sans-serif">EXOSPHERE (&gt;700 km) · Lightest gases (H₂, He) gradually merge into space</text>
</svg>`, 'Good ozone (stratospheric) blocks UV rays; thickness measured in Dobson Units (DU). Bad ozone (tropospheric) is a secondary pollutant causing smog.')}

${T(['Pollutant / Event', 'Source / Impact / Disease'], [
  ['<b>Primary vs Secondary</b>', '<b>Primary:</b> emitted directly (CO, SO₂, NOx, PM2.5). <b>Secondary:</b> formed in air (Ground-level O₃, PAN, Acid Rain, Smog).'],
  ['<b>Acid Rain</b>', '<b>SO₂ + NOx</b> react with water → H₂SO₄ &amp; HNO₃ (pH &lt; 5.6). Damages Taj Mahal marble (<i>stone leprosy</i>).'],
  ['<b>Minamata / Itai-Itai</b>', '<b>Minamata:</b> Mercury (Hg) poisoning · <b>Itai-Itai:</b> Cadmium (Cd) poisoning · <b>Blue Baby Syndrome:</b> Nitrate (NO₃⁻).'],
  ['<b>Black Foot Disease</b>', 'Chronic <b>Arsenic (As)</b> contamination in groundwater.'],
  ['<b>BOD vs COD</b>', 'High <b>Biochemical Oxygen Demand (BOD)</b> = heavily polluted organic water (lower Dissolved Oxygen).'],
])}

${MATRIX('National Air Quality Index (AQI) — 8 Pollutants', ['PM10', 'PM2.5', 'NO₂', 'SO₂', 'CO', 'O₃', 'NH₃', 'Pb (Lead)'], [
  ['0–50', 'Good'],
  ['51–100', 'Satisfactory'],
  ['101–200', 'Moderate'],
  ['201–300', 'Poor'],
  ['301–400', 'Very Poor'],
  ['401–500', 'Severe (affects even healthy people)'],
])}

<h3 data-sec="Climate Change & Green Initiatives">5. Climate Change, Coral Bleaching &amp; Green Credit</h3>
${bento(
  span(6, F('Greenhouse Gases (GHGs)', 'H₂O > CO₂ > CH₄ > N₂O > O₃ > CFC/HFC', 'CO₂ has highest total warming share; CH₄ &amp; N₂O have higher GWP per molecule.')),
  span(6, F('Urban Heat Island (UHI)', 'Concrete + Asphalt + Low Albedo + AC Heat', 'Cities stay 2–5°C warmer than surrounding rural areas.'))
)}
${C('<strong>Coral Bleaching:</strong> When ocean sea-surface temperatures rise (or ocean acidifies via dissolved CO₂), corals expel their symbiotic algae (<b>zooxanthellae</b>), turning white and losing their primary food source. <b>Green Credit Programme (2023):</b> Operationalised under the <b>Environment (Protection) Act, 1986</b>; incentivises voluntary pro-planet actions such as <b>tree plantation</b>, water conservation, and waste management by individuals and corporations.')}

<h3 data-sec="Acts & Global Conventions">6. Environmental Acts &amp; Global Conventions</h3>
${TIMELINE([
  ['1971', '<b>Ramsar Convention</b> (Iran) — Conservation of wetlands of international importance (World Wetlands Day: Feb 2).'],
  ['1972', '<b>Stockholm Conference</b> (UNEP born) &amp; India’s <b>Wildlife (Protection) Act, 1972</b>.'],
  ['1974', '<b>Water (Prevention &amp; Control of Pollution) Act</b> — created CPCB &amp; SPCBs.'],
  ['1981', '<b>Air (Prevention &amp; Control of Pollution) Act</b> (noise added in 1987).'],
  ['1986', '<b>Environment (Protection) Act</b> — “Umbrella Legislation” passed after 1984 Bhopal Gas Tragedy (MIC).'],
  ['1987', '<b>Montreal Protocol</b> — Phasing out ozone-depleting substances (CFCs, Halons).'],
  ['1992', '<b>Rio Earth Summit</b> — UNFCCC, CBD, UNCCD &amp; Agenda 21.'],
  ['1997', '<b>Kyoto Protocol</b> — Binding GHG reduction targets for developed (Annex I) nations.'],
  ['2002', '<b>Biological Diversity Act</b> (India) — National Biodiversity Authority (Chennai).'],
  ['2015', '<b>Paris Agreement (COP21)</b> — Limit warming well below 2°C (aim for 1.5°C).'],
  ['2016', '<b>Kigali Amendment</b> (to Montreal Protocol) — Phase down <b>HFCs</b> (hydrofluorocarbons).'],
])}

${trap('<b>Bhopal Gas Tragedy (Dec 1984):</b> Leaked gas was <b>Methyl Isocyanate (MIC)</b> at Union Carbide. <b>Minamata Convention (2013)</b> controls <b>Mercury</b>; <b>Basel Convention (1989)</b> controls hazardous waste; <b>Stockholm Convention (2001)</b> bans POPs.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Wildlife Legal Protection (SSC CGL 2026)', 'Consider the statements on Dugong (Sea Cow) in India: (1) It is protected under Schedule I of the Wildlife (Protection) Act, 1972. (2) This grants it the highest level of legal protection. Which is/are correct?', '<b>Both 1 and 2.</b> Schedule I provides absolute/highest legal protection with stiffest penalties. India’s first Dugong Conservation Reserve is in Palk Bay, Tamil Nadu.')}
${ex('2. Indian Biomes — Shola (SSC CGL 2025)', 'In India, the Shola ecosystem is best characterised by which feature?', '<b>Stunted evergreen trees growing in valley folds and depressions surrounded by extensive rolling grasslands</b> in the high-altitude Western Ghats (Nilgiris, Anaimalai, Palni).')}
${ex('3. Air Quality Index — Assertion/Reason (SSC CGL 2025)', 'Assertion (A): AQI above 400 is classified as "Severe". Reason (R): Such levels cause respiratory effects even on healthy individuals.', '<b>Both A and R are true, and R is the correct explanation of A.</b> AQI 401–500 is Severe.')}
${ex('4. International Big Cat Alliance (SSC CGL 2025)', 'Statements on IBCA: (1) India is initiator and lead coordinator. (2) It focuses on 6 species of big cats. (3) It promotes scientific data sharing. Which are correct?', '<b>1 and 3 only.</b> Statement 2 is wrong because IBCA covers <b>7</b> big cat species (Tiger, Lion, Leopard, Snow Leopard, Puma, Jaguar, Cheetah).')}
${ex('5. Coral Bleaching &amp; Green Credit (SSC CGL 2025)', 'What causes coral bleaching in the Indian Ocean, and which Act underpins India’s Green Credit Programme?', '<b>Coral bleaching</b> is caused mainly by elevated sea-surface temperatures / ocean warming causing expulsion of <b>zooxanthellae</b>. The <b>Green Credit Programme</b> is operationalised under the <b>Environment (Protection) Act, 1986</b> to reward voluntary tree plantation and eco-friendly actions.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Must-Revise SSC Facts Before Exam', [
  '<b>10% Law:</b> Lindeman (1942); Energy pyramid is ALWAYS upright.',
  '<b>4 Biodiversity Hotspots of India:</b> Himalayas, Western Ghats, Indo-Burma, Sundaland.',
  '<b>Nitrogen Cycle:</b> Rhizobium (fixation) → Nitrosomonas (NO₂⁻) → Nitrobacter (NO₃⁻) → Pseudomonas (denitrification).',
  '<b>Ozone:</b> Stratosphere (good, Dobson Units); Troposphere (bad, smog).',
  '<b>Diseases:</b> Mercury = Minamata · Cadmium = Itai-Itai · Nitrate = Blue Baby · Arsenic = Black Foot.',
  '<b>Key Treaties:</b> Ramsar 1971 (wetlands) · Montreal 1987 (CFCs) · Kigali 2016 (HFCs) · Kyoto 1997 (GHGs) · Paris 2015 (1.5°C).',
  '<b>Dates:</b> Feb 2 Wetlands · Mar 22 Water · Apr 22 Earth · May 22 Biodiversity · Jun 5 Environment · Sep 16 Ozone.',
])}
{{CTA}}`
