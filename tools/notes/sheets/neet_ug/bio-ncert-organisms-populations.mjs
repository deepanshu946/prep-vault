import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Organisms & Populations: abiotic factors, homeostasis & adaptations, population attributes & age pyramids, exponential vs logistic growth, life-history variation, and all six interspecific interactions.',
  refs: ['NCERT Class 12 Biology, Chapter 13 (Organisms and Populations)', 'NEET UG PYQs (2017–2025)'],
  scope: 'Abiotic factors · Homeostasis & responses · Morphological/physiological/behavioural adaptations · Population attributes & age pyramids · Growth models (J vs S) · Life-history variation · Population interactions',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '21 (2017–2025)'],
  ['Weightage', '2–3 Qs / year'],
  ['Focus', 'Interactions (12) · Pop. attributes (6)'],
  ['Traps', 'Gause "same vs different", K, signs (+/–/0)'],
])}

${MAP('Organisms & Populations — Big-Picture Concept Map', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="op-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="18" width="145" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="82.5" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Abiotic Factors</text>
  <text x="82.5" y="52" text-anchor="middle" font-size="9.5" fill="#1e40af">Temp · Water · Light · Soil</text>

  <rect x="180" y="18" width="145" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="252.5" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Responses</text>
  <text x="252.5" y="52" text-anchor="middle" font-size="9.5" fill="#166534">Regulate · Conform · Migrate</text>

  <rect x="350" y="18" width="145" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="422.5" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">Adaptations</text>
  <text x="422.5" y="52" text-anchor="middle" font-size="9.5" fill="#92400e">Allen's · Desert · Altitude</text>

  <rect x="520" y="18" width="150" height="44" rx="8" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="595" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#581c87">Population Level</text>
  <text x="595" y="52" text-anchor="middle" font-size="9.5" fill="#6b21a8">Density · Birth/Death · Sex</text>

  <line x1="155" y1="40" x2="177" y2="40" stroke="#475569" stroke-width="1.4" marker-end="url(#op-arr)"/>
  <line x1="325" y1="40" x2="347" y2="40" stroke="#475569" stroke-width="1.4" marker-end="url(#op-arr)"/>
  <line x1="495" y1="40" x2="517" y2="40" stroke="#475569" stroke-width="1.4" marker-end="url(#op-arr)"/>

  <rect x="45" y="106" width="180" height="48" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="135" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">Age Pyramids &amp; Growth</text>
  <text x="135" y="142" text-anchor="middle" font-size="9.5" fill="#3730a3">J-curve (exp.) vs S-curve (logistic)</text>

  <rect x="255" y="106" width="165" height="48" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="337.5" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#831843">Life-History Variation</text>
  <text x="337.5" y="142" text-anchor="middle" font-size="9.5" fill="#9d174d">Darwinian fitness (high r)</text>

  <rect x="450" y="106" width="190" height="48" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="545" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">Interspecific Interactions</text>
  <text x="545" y="142" text-anchor="middle" font-size="9.5" fill="#991b1b">+/+ · +/– · –/– · +/0 · –/0</text>

  <path d="M 595 62 L 595 84 L 135 84 L 135 103" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#op-arr)"/>
  <path d="M 337.5 84 L 337.5 103" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#op-arr)"/>
  <path d="M 545 84 L 545 103" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#op-arr)"/>
</svg>`, 'Ecology links how individual organisms cope with abiotic stress (top row) to how populations grow, evolve life histories, and interact across species (bottom row).')}

<h3 data-sec="Abiotic Factors">1. Major Abiotic Factors</h3>
${C('Ecology at the organismic level is essentially <b>physiological ecology</b> — how organisms adapt to their environment for survival and reproduction. Four key abiotic factors govern distribution: <b>temperature, water, light, and soil</b>.')}
${T(['Factor', 'Key Ecology Principle', 'Range / Categories', 'High-Yield NCERT Example'], [
  ['<b>Temperature</b>', 'Most ecologically relevant factor; affects enzyme kinetics &amp; basal metabolism', '<b>Eurythermal</b> (wide range) vs <b>Stenothermal</b> (narrow range)', 'Mango trees cannot grow in temperate regions; snow leopards absent from Kerala forests'],
  ['<b>Water</b>', 'Next most important; productivity &amp; distribution depend on water availability', '<b>Euryhaline</b> (wide salinity) vs <b>Stenohaline</b> (narrow salinity)', 'Freshwater &lt;5‰, sea 30–35‰, hypersaline lagoons &gt;100‰; many freshwater animals cannot live in sea water'],
  ['<b>Light</b>', 'Drives photosynthesis &amp; photoperiodic cues (flowering, migration, foraging)', 'UV, visible, infrared; aquatic spectral zoning', 'Red algae thrive in deepest ocean waters because they absorb short-wavelength blue light'],
  ['<b>Soil</b>', 'Nature &amp; properties (pH, mineral composition, topography) depend on climate &amp; weathering', 'Determines percolation &amp; water-holding capacity', 'Vegetation type in an area is largely dictated by soil composition &amp; pH'],
])}
${key('Thermal stratification and seasonal temperature changes make temperature the single most important determinant of species geographical distribution.')}

<h3 data-sec="Responses to Abiotic Factors">2. Responses to Abiotic Factors (Homeostasis)</h3>
${C('Organisms strive to maintain a constant internal environment (<b>homeostasis</b>) despite fluctuating external conditions. They achieve this via four strategies:')}
${MAP('Homeostatic Response Strategies', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Axes -->
  <line x1="70" y1="150" x2="430" y2="150" stroke="#334155" stroke-width="1.6"/>
  <line x1="70" y1="150" x2="70" y2="20" stroke="#334155" stroke-width="1.6"/>
  <text x="250" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">External Level (Ambient Temperature / Osmolarity)</text>
  <text x="24" y="88" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" transform="rotate(-90 24 88)">Internal Level</text>

  <!-- Conformers (diagonal) -->
  <line x1="80" y1="142" x2="410" y2="30" stroke="#dc2626" stroke-width="2.2"/>
  <text x="392" y="25" font-size="10.5" font-weight="700" fill="#b91c1c">Conformers</text>

  <!-- Regulators (horizontal) -->
  <line x1="80" y1="82" x2="410" y2="82" stroke="#2563eb" stroke-width="2.2"/>
  <text x="360" y="75" font-size="10.5" font-weight="700" fill="#1d4ed8">Regulators</text>

  <!-- Partial regulators -->
  <path d="M 80 142 Q 150 118 205 102 L 410 102" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="6,4"/>
  <text x="340" y="116" font-size="10.5" font-weight="700" fill="#15803d">Partial regulators</text>

  <!-- Legend / Summary cards -->
  <rect x="460" y="25" width="205" height="40" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="470" y="42" font-size="10" font-weight="700" fill="#1e3a8a">Regulate (Thermoregulation)</text>
  <text x="470" y="56" font-size="9" fill="#1e40af">Birds, mammals (37°C constant); costly</text>

  <rect x="460" y="73" width="205" height="40" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="470" y="90" font-size="10" font-weight="700" fill="#7f1d1d">Conform (~99% animals, all plants)</text>
  <text x="470" y="104" font-size="9" fill="#991b1b">Small animals lose heat fast (high SA/V)</text>

  <rect x="460" y="121" width="205" height="40" rx="6" fill="#f0fdf4" stroke="#86efac"/>
  <text x="470" y="138" font-size="10" font-weight="700" fill="#14532d">Migrate &amp; Suspend</text>
  <text x="470" y="152" font-size="9" fill="#166534">Escape temporarily in space or time</text>
</svg>`, 'Diagrammatic representation of organismic response: regulators maintain a constant internal level, conformers track the external level, and partial regulators regulate only up to a limit.')}

${T(['Strategy', 'Mechanism', 'Key Examples'], [
  ['<b>Regulate</b>', 'Maintain constant body temp &amp; osmotic conc. via physiological/behavioural means (energetically expensive)', 'All <b>birds &amp; mammals</b>, very few lower vertebrates &amp; invertebrates. Humans sweat in summer, shiver in winter'],
  ['<b>Conform</b>', 'Internal environment changes with ambient conditions; ~99% of animals &amp; nearly all plants', 'Small animals (shrews, hummingbirds) rarely live in polar regions — large surface area : volume ratio causes rapid heat loss'],
  ['<b>Migrate</b>', 'Temporarily move away from stressful habitat to a hospitable area and return when stress passes', '<b>Siberian birds</b> visit Keoladeo National Park (Bharatpur, Rajasthan) every winter'],
  ['<b>Suspend</b>', 'Enter dormant/low-metabolism state to tide over unfavourable periods', '<b>Spores</b> (bacteria, fungi, lower plants); <b>seeds</b>; <b>hibernation</b> (bears in winter); <b>aestivation</b> (snails, fish in summer); <b>diapause</b> (zooplankton)'],
])}

<h3 data-sec="Adaptations">3. Adaptations</h3>
${DEF('Adaptation', 'Any morphological, physiological, or behavioural attribute of an organism that enables it to survive and reproduce in its habitat. Many adaptations evolve over long evolutionary time and are genetically fixed.')}
${T(['Type', 'Rule / Mechanism', 'NCERT Example', 'Exam Highlight'], [
  ['<b>Morphological</b>', '<b>Allen\'s Rule</b>: mammals from colder climates have shorter ears and limbs to minimise heat loss', '<b>Polar seal</b> (thick blubber layer below skin acts as insulator); <b>Opuntia</b> (leaves reduced to spines, flat green stem)', 'Classic NEET match-the-following!'],
  ['<b>Physiological</b>', 'Metabolic water &amp; concentrated urine; CAM pathway; high-altitude acclimatisation', '<b>Kangaroo rat</b> (North American deserts): oxidises internal fat for water, concentrates urine. <b>Altitude sickness</b>: low O<sub>2</sub> → nausea/fatigue → ↑RBCs, ↓Hb O<sub>2</sub>-binding affinity, ↑breathing rate', 'Kangaroo rat = physiological adaptation'],
  ['<b>Biochemical</b>', 'Special enzymes / osmolytes functioning under extreme pressure or heat', '<b>Marine fish at great depth</b> (crushing pressure &gt;100× normal); <b>archaebacteria</b> in hot springs (&gt;100°C)', 'Deep-sea fish = biochemical adaptation'],
  ['<b>Behavioural</b>', 'Moving between microhabitats to regulate body temperature', '<b>Desert lizard</b>: basks in sun when temp drops; moves into shade when ambient temp rises; burrows into sand', 'Desert lizard = behavioural adaptation'],
])}
${NCERT('Altitude sickness (at &gt;3500 m, e.g., Rohtang Pass near Manali) is overcome by acclimatisation: the body compensates for low oxygen availability by increasing RBC production, decreasing the binding affinity of haemoglobin, and increasing breathing rate.')}

<h3 data-sec="Population Attributes">4. Population Attributes &amp; Age Pyramids</h3>
${C('A <b>population</b> is a group of individuals of the same species living in a defined geographical area, sharing or competing for similar resources, and potentially interbreeding. It has attributes that an individual does not have: <b>birth rate, death rate, sex ratio, age distribution, and population density</b>.')}
${bento(
  span(6, F('Per-Capita Birth Rate', '$$b = \\frac{\\text{Births}}{N_0}$$', 'e.g. 8 new lotus plants added to 20 → 8/20 = 0.4 offspring/lotus/year')),
  span(6, F('Per-Capita Death Rate', '$$d = \\frac{\\text{Deaths}}{N_0}$$', 'e.g. 8 Drosophila died in 80 in a week → 8/80 = 0.1 ind/Drosophila/week')),
)}

${MAP('Human Age Pyramids (Post-reproductive / Reproductive / Pre-reproductive)', `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Expanding -->
  <text x="115" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Expanding (Growing)</text>
  <rect x="85" y="34" width="60" height="24" rx="2" fill="#93c5fd" stroke="#2563eb"/>
  <rect x="65" y="60" width="100" height="24" rx="2" fill="#60a5fa" stroke="#2563eb"/>
  <rect x="35" y="86" width="160" height="26" rx="2" fill="#2563eb" stroke="#1e40af"/>
  <text x="115" y="130" text-anchor="middle" font-size="9.5" fill="#334155">Pre-reproductive &gt; Reproductive</text>
  <text x="115" y="144" text-anchor="middle" font-size="9" fill="#64748b">Triangular base (broad)</text>

  <!-- Stable -->
  <text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Stable</text>
  <rect x="305" y="34" width="70" height="24" rx="2" fill="#86efac" stroke="#16a34a"/>
  <rect x="280" y="60" width="120" height="24" rx="2" fill="#4ade80" stroke="#16a34a"/>
  <rect x="275" y="86" width="130" height="26" rx="2" fill="#16a34a" stroke="#15803d"/>
  <text x="340" y="130" text-anchor="middle" font-size="9.5" fill="#334155">Pre-reproductive ≈ Reproductive</text>
  <text x="340" y="144" text-anchor="middle" font-size="9" fill="#64748b">Bell-shaped pyramid</text>

  <!-- Declining -->
  <text x="565" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">Declining</text>
  <rect x="520" y="34" width="90" height="24" rx="2" fill="#fca5a5" stroke="#dc2626"/>
  <rect x="505" y="60" width="120" height="24" rx="2" fill="#f87171" stroke="#dc2626"/>
  <rect x="530" y="86" width="70" height="26" rx="2" fill="#dc2626" stroke="#991b1b"/>
  <text x="565" y="130" text-anchor="middle" font-size="9.5" fill="#334155">Pre-reproductive &lt; Reproductive</text>
  <text x="565" y="144" text-anchor="middle" font-size="9" fill="#64748b">Urn-shaped (narrow base)</text>

  <!-- Row labels -->
  <text x="12" y="50" font-size="8.5" font-weight="600" fill="#475569">Post</text>
  <text x="12" y="76" font-size="8.5" font-weight="600" fill="#475569">Repr</text>
  <text x="12" y="103" font-size="8.5" font-weight="600" fill="#475569">Pre</text>
</svg>`, 'Shape of the age pyramid reflects the growth status of a population: expanding (broad base), stable (bell-shaped), or declining (urn-shaped).')}

${C('<b>Population Density (N):</b> Usually measured by total number, but when numbers are huge or meaningless (e.g., 200 <i>Parthenium</i> plants vs 1 huge banyan tree), <b>percent cover or biomass</b> is more meaningful. For tiger census in national parks, <b>pug marks &amp; faecal pellets</b> provide indirect estimates.')}

<h3 data-sec="Population Growth Models">5. Population Growth &amp; Models (J vs S Curves)</h3>
${MAP('Factors Changing Population Density (N)', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="op-garr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="op-rarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="25" y="34" width="145" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="97.5" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Natality (B) (+)</text>
  <text x="97.5" y="70" text-anchor="middle" font-size="9.5" fill="#166534">Births added</text>

  <rect x="195" y="34" width="110" height="46" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="250" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Immigration (I)</text>
  <text x="250" y="70" text-anchor="middle" font-size="9.5" fill="#0369a1">(+) into habitat</text>

  <circle cx="345" cy="57" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="345" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#78350f">N</text>
  <text x="345" y="68" text-anchor="middle" font-size="8.5" fill="#92400e">Density</text>

  <rect x="395" y="34" width="110" height="46" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="450" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Mortality (D)</text>
  <text x="450" y="70" text-anchor="middle" font-size="9.5" fill="#991b1b">(–) deaths lost</text>

  <rect x="525" y="34" width="135" height="46" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="592.5" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Emigration (E) (–)</text>
  <text x="592.5" y="70" text-anchor="middle" font-size="9.5" fill="#9d174d">Leaving habitat</text>

  <line x1="170" y1="57" x2="192" y2="57" stroke="#16a34a" stroke-width="1.5" marker-end="url(#op-garr)"/>
  <line x1="305" y1="57" x2="315" y2="57" stroke="#16a34a" stroke-width="1.5" marker-end="url(#op-garr)"/>
  <line x1="373" y1="57" x2="393" y2="57" stroke="#dc2626" stroke-width="1.5" marker-end="url(#op-rarr)"/>
  <line x1="505" y1="57" x2="523" y2="57" stroke="#dc2626" stroke-width="1.5" marker-end="url(#op-rarr)"/>
  <text x="345" y="106" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">N(t+1) = N(t) + [ (B + I) – (D + E) ]</text>
</svg>`, 'Under normal conditions, births (B) and deaths (D) dominate; immigration (I) becomes crucial when a new habitat is just being colonised.')}

${MAP('Exponential (J-shaped) vs Logistic (S-shaped) Growth Curves', `<svg viewBox="0 0 680 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Axes -->
  <line x1="70" y1="170" x2="510" y2="170" stroke="#334155" stroke-width="1.6"/>
  <line x1="70" y1="170" x2="70" y2="18" stroke="#334155" stroke-width="1.6"/>
  <text x="290" y="192" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Time (t)</text>
  <text x="26" y="95" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" transform="rotate(-90 26 95)">Population Density (N)</text>

  <!-- Carrying capacity K -->
  <line x1="70" y1="58" x2="500" y2="58" stroke="#64748b" stroke-width="1.3" stroke-dasharray="6,4"/>
  <text x="80" y="51" font-size="10.5" font-weight="700" fill="#475569">Carrying capacity (K)</text>

  <!-- Exponential J-curve -->
  <path d="M 75 162 Q 190 158 240 120 Q 275 85 292 22" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <text x="302" y="34" font-size="10.5" font-weight="700" fill="#b91c1c">Curve a: Exponential (J-shaped)</text>
  <text x="302" y="47" font-size="9.5" fill="#991b1b">dN/dt = rN  (unlimited resources)</text>

  <!-- Logistic S-curve -->
  <path d="M 75 162 Q 165 160 225 114 Q 290 64 495 60" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <text x="320" y="90" font-size="10.5" font-weight="700" fill="#1d4ed8">Curve b: Logistic (S-shaped / Sigmoid)</text>
  <text x="320" y="103" font-size="9.5" fill="#1e40af">dN/dt = rN[(K – N)/K]  (limited resources)</text>

  <!-- Info boxes -->
  <rect x="528" y="34" width="138" height="58" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="537" y="51" font-size="9.5" font-weight="700" fill="#7f1d1d">Exponential</text>
  <text x="537" y="65" font-size="8.8" fill="#991b1b">Nt = N0 · e^(rt)</text>
  <text x="537" y="79" font-size="8.8" fill="#991b1b">e ≈ 2.71828 (ln base)</text>

  <rect x="528" y="104" width="138" height="62" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="537" y="121" font-size="9.5" font-weight="700" fill="#1e3a8a">Verhulst-Pearl</text>
  <text x="537" y="135" font-size="8.8" fill="#1e40af">Lag → Accel → Decel</text>
  <text x="537" y="149" font-size="8.8" fill="#1e40af">→ Asymptote (N = K)</text>
</svg>`, 'Logistic growth is more realistic because resources in nature are finite and eventually limit population growth at carrying capacity K.')}

${bento(
  span(6, F('Exponential Growth', '$$\\frac{dN}{dt} = rN \\quad ; \\quad N_t = N_0 e^{rt}$$', 'r = (b – d) = intrinsic rate of natural increase; e = base of natural logarithms (~2.71828)')),
  span(6, F('Verhulst-Pearl Logistic Growth', '$$\\frac{dN}{dt} = rN\\left(\\frac{K - N}{K}\\right)$$', 'K = carrying capacity (max density habitat can support). When N = K, dN/dt = 0.')),
)}
${key('In <b>exponential growth</b>, resources are unlimited → J-shaped curve. In <b>logistic growth</b>, resources are limiting → sigmoid (S-shaped) curve with lag phase, acceleration, deceleration, and asymptote.')}

<h3 data-sec="Life History Variation">6. Life-History Variation</h3>
${C('Populations evolve to maximise their reproductive fitness (<b>Darwinian fitness</b>, high <i>r</i> value) under the selection pressures of their habitat:')}
${VS('Breed Once in a Lifetime (Semelparous)', 'Pacific salmon fish, bamboo — massive single reproductive effort, then die.', 'Breed Many Times (Iteroparous)', 'Most birds and mammals — repeated breeding cycles over a lifetime.')}
${PTS('Other Life-History Trade-offs', [
  '<b>Many small offspring:</b> oysters, pelagic fishes (high mortality, low parental care).',
  '<b>Few large offspring:</b> birds, mammals (high survival, high parental care).',
])}

<h3 data-sec="Population Interactions">7. Population Interactions (Highest-Yield: 12 PYQs)</h3>
${C('In nature, animals, plants, and microbes interact in six fundamental ways. Assign <b>(+)</b> for beneficial, <b>(–)</b> for detrimental, and <b>(0)</b> for neutral.')}

${MAP('Six Interspecific Interactions — Outcome Matrix', `<svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="8" y="14" width="102" height="114" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="59" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Mutualism</text>
  <text x="59" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#15803d">+ , +</text>
  <text x="59" y="92" text-anchor="middle" font-size="9" fill="#166534">Lichen · Fig–wasp</text>
  <text x="59" y="106" text-anchor="middle" font-size="9" fill="#166534">Mycorrhizae</text>

  <rect x="120" y="14" width="102" height="114" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="171" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Competition</text>
  <text x="171" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#b91c1c">– , –</text>
  <text x="171" y="92" text-anchor="middle" font-size="9" fill="#991b1b">Gause principle</text>
  <text x="171" y="106" text-anchor="middle" font-size="9" fill="#991b1b">Lion vs Leopard</text>

  <rect x="232" y="14" width="102" height="114" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="283" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Predation</text>
  <text x="283" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#b45309">+ , –</text>
  <text x="283" y="92" text-anchor="middle" font-size="9" fill="#92400e">Tiger &amp; deer</text>
  <text x="283" y="106" text-anchor="middle" font-size="9" fill="#92400e">Sparrow &amp; seed</text>

  <rect x="344" y="14" width="102" height="114" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="395" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Parasitism</text>
  <text x="395" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#be185d">+ , –</text>
  <text x="395" y="92" text-anchor="middle" font-size="9" fill="#9d174d">Cuscuta · Lice</text>
  <text x="395" y="106" text-anchor="middle" font-size="9" fill="#9d174d">Cuckoo (brood)</text>

  <rect x="456" y="14" width="102" height="114" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="507" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Commensalism</text>
  <text x="507" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#1d4ed8">+ , 0</text>
  <text x="507" y="92" text-anchor="middle" font-size="9" fill="#1e40af">Orchid on mango</text>
  <text x="507" y="106" text-anchor="middle" font-size="9" fill="#1e40af">Egret &amp; cattle</text>

  <rect x="568" y="14" width="104" height="114" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="620" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Amensalism</text>
  <text x="620" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#475569">– , 0</text>
  <text x="620" y="92" text-anchor="middle" font-size="9" fill="#334155">Penicillium &amp;</text>
  <text x="620" y="106" text-anchor="middle" font-size="9" fill="#334155">bacteria</text>
</svg>`, 'Only one species benefits in predation, parasitism (+, –) and commensalism (+, 0). In amensalism (–, 0), one is harmed while the other is unaffected.')}

${T(['Interaction', 'Sign', 'NCERT Classic Examples', 'Key Concept / NEET Trap'], [
  ['<b>Mutualism</b>', '+ , +', 'Lichens (fungus + algae), <b>Mycorrhizae</b> (fungi + roots), <b>Fig tree &amp; fig wasp</b>, <i>Ophrys</i> orchid (sexual deceit)', '<b>Trap:</b> Fig fruit is <i>not</i> a non-vegetarian fruit in NCERT! Statement II (mutualism) is correct.'],
  ['<b>Competition</b>', '– , –', 'Flamingoes &amp; fish (South America), Abingdon tortoise vs goats (Galapagos), <b>Lion vs Leopard</b>', '<b>Gause\'s Competitive Exclusion Principle:</b> two closely related species competing for the <b>SAME</b> resources cannot coexist indefinitely. <b>Resource partitioning:</b> MacArthur\'s 5 warblers.'],
  ['<b>Predation</b>', '+ , –', 'Prickly pear cactus &amp; moth (Australia), Pisaster starfish (keystone), <i>Calotropis</i> (cardiac glycosides)', 'Predators transfer energy, keep prey populations under control, and maintain species diversity.'],
  ['<b>Parasitism</b>', '+ , –', '<i>Cuscuta</i> on hedge plants, liver fluke, lice, ticks, <b>Cuckoo &amp; crow (brood parasitism)</b>', 'Parasites evolve loss of unnecessary sense organs, presence of adhesive organs/suckers, loss of digestive system, high reproductive capacity.'],
  ['<b>Commensalism</b>', '+ , 0', '<b>Orchid (epiphyte) on mango branch</b>, barnacles on whale, <b>cattle egret &amp; grazing cattle</b>, sea anemone &amp; clown fish', 'Beneficiary gets shelter/food/support; host is neither harmed nor benefited.'],
  ['<b>Amensalism</b>', '– , 0', '<i>Penicillium</i> inhibiting bacterial growth; black walnut tree (juglone)', 'Often confused with commensalism — remember <b>A</b>mensalism = <b>(–, 0)</b>!'],
])}
${trap('In <b>Gause\'s principle</b>, check the word <b>"same" vs "different"</b> resources (NEET 2024 Q196 trap!). Also note: <b>herbivores and plants</b> are generally more adversely affected by competition than carnivores (NEET 2023 Q148 trap).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 (Logistic Growth)', 'Which equation represents Verhulst-Pearl Logistic Growth?', '$\\frac{dN}{dt} = rN\\left(\\frac{K - N}{K}\\right)$, where $r$ = intrinsic rate of natural increase and $K$ = carrying capacity.')}
${ex('2. NEET 2025 (Fig–Wasp Statement)', 'Statement I: Fig fruit is a non-vegetarian fruit as it has enclosed fig wasps. Statement II: Fig wasp and fig tree exhibit mutualism.', 'Statement I is <b>incorrect</b>; Statement II is <b>correct</b>. The wasp pollinates the fig while completing its life cycle inside the syconium.')}
${ex('3. NEET 2024 (Gause Trap)', 'Statement I: Gause\'s principle states two closely related species competing for <i>different</i> resources cannot coexist indefinitely. Statement II: The inferior will be eliminated if resources are limiting.', 'Statement I is <b>incorrect</b> (it says <i>different</i> instead of <b>same</b> resources). Statement II is <b>correct</b>.')}
${ex('4. NEET 2023 (Match Interactions)', 'Match: (A) Leopard &amp; Lion (B) Cuckoo in Crow\'s nest (C) Fungi &amp; root in Mycorrhizae (D) Cattle egret &amp; cattle.', 'A–Competition (–, –), B–Brood parasitism (+, –), C–Mutualism (+, +), D–Commensalism (+, 0).')}
${ex('5. NEET 2022 (Death Rate)', 'If 8 <i>Drosophila</i> in a laboratory population of 80 died during a week, what is the death rate?', '$d = \\frac{\\text{Deaths}}{N_0} = \\frac{8}{80} = \\mathbf{0.1}$ individuals per <i>Drosophila</i> per week.')}
${ex('6. NEET 2021 (Adaptations Match)', 'Match: (a) Allen\'s Rule (b) Physiological (c) Behavioural (d) Biochemical.', '(a) Polar seal (short ears/limbs), (b) Kangaroo rat (internal fat oxidation), (c) Desert lizard (basking/shade), (d) Marine fish at depth (pressure enzymes).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the NEET UG exam', [
  '<b>Verhulst-Pearl:</b> $\\frac{dN}{dt} = rN\\left(\\frac{K-N}{K}\\right)$ — K is carrying capacity, NOT intrinsic rate.',
  '<b>Exponential:</b> $N_t = N_0 e^{rt}$ — e is the base of natural logarithms (~2.71828).',
  '<b>Signs:</b> Mutualism (+/+), Competition (–/–), Predation (+/–), Parasitism (+/–), Commensalism (+/0), Amensalism (–/0).',
  '<b>Epiphyte on mango branch</b> = Commensalism (+/0). <b>Cuckoo &amp; crow</b> = Brood parasitism (+/–).',
  '<b>Gause\'s principle:</b> competing for the <b>SAME</b> resources when resources are limiting.',
  '<b>Adaptations:</b> Allen\'s rule (polar seal), Physiological (kangaroo rat, altitude sickness), Behavioural (desert lizard), Biochemical (deep-sea fish).',
  '<b>Age pyramids:</b> Expanding (broad base, pre &gt; repro), Stable (bell), Declining (urn, pre &lt; repro).',
])}
{{CTA}}`
