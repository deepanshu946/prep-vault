import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield NEET UG revision for Ecosystem: stratification, GPP/NPP productivity, 5-step decomposition, 10% energy flow, ecological pyramids & exceptions, hydrarch/xerarch succession, C vs P cycles, and ecosystem services.',
  refs: ['NCERT Class 12 Biology — Ecosystem', 'NEET UG PYQs (2017–2025)'],
  scope: 'Structure & stratification, productivity (GPP/NPP/secondary), decomposition (5 steps & factors), energy flow (10% law, GFC vs DFC), ecological pyramids (number/biomass/energy & exceptions), ecological succession, nutrient cycling (C & P), ecosystem services',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '19 MCQs'],
  ['Top Subtopic', 'Structure & Productivity (8)'],
  ['Core Weight', 'Pyramids (4) · Energy/Decomp (4)'],
  ['Must-Know Traps', 'NPP vs GPP · 2nd Law · Inverted Sea'],
])}

${MAP('Big-Picture Ecosystem Concept Map', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="11">
  <defs>
    <marker id="eco-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="50" width="84" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="52" y="69" text-anchor="middle" font-weight="700" fill="#92400e">Solar Energy</text>
  <text x="52" y="84" text-anchor="middle" font-size="9.5" fill="#b45309">PAR &lt; 50%</text>

  <line x1="94" y1="72" x2="122" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#eco-arr)"/>

  <rect x="124" y="42" width="110" height="60" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="179" y="62" text-anchor="middle" font-weight="700" fill="#166534">Producers (T1)</text>
  <text x="179" y="77" text-anchor="middle" font-size="9.5" fill="#15803d">GPP − R = NPP</text>
  <text x="179" y="92" text-anchor="middle" font-size="9.5" fill="#15803d">2–10% of PAR</text>

  <line x1="234" y1="72" x2="262" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#eco-arr)"/>

  <rect x="264" y="42" width="116" height="60" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="322" y="62" text-anchor="middle" font-weight="700" fill="#1e40af">Consumers (T2–T4)</text>
  <text x="322" y="77" text-anchor="middle" font-size="9.5" fill="#1d4ed8">10% Energy Law</text>
  <text x="322" y="92" text-anchor="middle" font-size="9.5" fill="#1d4ed8">GFC &amp; DFC Web</text>

  <line x1="380" y1="72" x2="408" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#eco-arr)"/>

  <rect x="410" y="42" width="122" height="60" rx="8" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="471" y="62" text-anchor="middle" font-weight="700" fill="#6b21a8">Decomposition</text>
  <text x="471" y="77" text-anchor="middle" font-size="9.5" fill="#7e22ce">Frag → Leach → Cat</text>
  <text x="471" y="92" text-anchor="middle" font-size="9.5" fill="#7e22ce">→ Humif → Mineral</text>

  <line x1="532" y1="72" x2="558" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#eco-arr)"/>

  <rect x="560" y="42" width="110" height="60" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="615" y="62" text-anchor="middle" font-weight="700" fill="#9f1239">Nutrient Cycles</text>
  <text x="615" y="77" text-anchor="middle" font-size="9.5" fill="#be123c">Gaseous: C, N</text>
  <text x="615" y="92" text-anchor="middle" font-size="9.5" fill="#be123c">Sedimentary: P, S</text>

  <path d="M 615 102 Q 615 134 179 134 Q 179 134 179 104" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#eco-arr)"/>
  <text x="397" y="129" text-anchor="middle" font-size="9.5" fill="#475569">Inorganic nutrients recycled back to producers (energy flows unidirectionally &amp; is lost as heat)</text>

  <rect x="195" y="8" width="136" height="22" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
  <text x="263" y="23" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Ecological Pyramids</text>
  <rect x="355" y="8" width="150" height="22" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
  <text x="430" y="23" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Ecological Succession</text>
</svg>`, 'Energy enters once as sunlight and leaves as heat (unidirectional); nutrients cycle continuously between biotic and abiotic pools.')}

<h3 data-sec="Ecosystem Structure & Stratification">1. Ecosystem Structure &amp; Stratification</h3>
${DEF('Ecosystem', 'A functional unit of nature where living organisms (biotic) interact among themselves and with their surrounding physical environment (abiotic). Classified into <b>terrestrial</b> (forest, grassland, desert), <b>aquatic</b> (pond, lake, wetland, river, estuary), and <b>man-made</b> (crop fields, aquarium).')}

${C('Interaction of biotic and abiotic components creates a characteristic physical structure for each ecosystem type. Two key structural features are <b>species composition</b> (identification and enumeration of plant and animal species) and <b>stratification</b> (vertical distribution of different species occupying different levels).')}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="10.5">
  <!-- Forest Stratification -->
  <rect x="12" y="10" width="318" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="171" y="28" text-anchor="middle" font-weight="700" font-size="11.5" fill="#1e293b">Forest Stratification (Vertical Layers)</text>

  <rect x="28" y="38" width="286" height="26" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="1"/>
  <text x="171" y="55" text-anchor="middle" font-weight="600" fill="#166534">Top Vertical Strata: Trees (Canopy)</text>

  <rect x="28" y="70" width="286" height="24" rx="4" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="171" y="86" text-anchor="middle" font-weight="600" fill="#15803d">Second Layer: Shrubs</text>

  <rect x="28" y="100" width="286" height="24" rx="4" fill="#f0fdf4" stroke="#4ade80" stroke-width="1"/>
  <text x="171" y="116" text-anchor="middle" font-weight="600" fill="#16a34a">Bottom Layer: Herbs &amp; Grasses</text>

  <!-- Pond Ecosystem -->
  <rect x="350" y="10" width="318" height="128" rx="8" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.2"/>
  <text x="509" y="28" text-anchor="middle" font-weight="700" font-size="11.5" fill="#0c4a6e">Pond: Self-Sustainable Aquatic Unit</text>

  <rect x="366" y="38" width="286" height="22" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>
  <text x="509" y="53" text-anchor="middle" font-size="10" fill="#0369a1">Abiotic: Water + dissolved O₂, CO₂, minerals, soil</text>

  <rect x="366" y="64" width="286" height="20" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="509" y="78" text-anchor="middle" font-size="10" fill="#166534">Producers: Phytoplankton, algae, submerged plants</text>

  <rect x="366" y="88" width="286" height="20" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <text x="509" y="102" text-anchor="middle" font-size="10" fill="#1e40af">Consumers: Zooplankton → Small fish → Big fish</text>

  <rect x="366" y="112" width="286" height="20" rx="4" fill="#f3e8ff" stroke="#9333ea" stroke-width="1"/>
  <text x="509" y="126" text-anchor="middle" font-size="10" fill="#6b21a8">Decomposers: Fungi, bacteria, flagellates (bottom)</text>
</svg>
</div>

${PTS('Four Functional Components of an Ecosystem', [
  '<b>Productivity:</b> Rate of biomass production (conversion of solar energy to organic matter).',
  '<b>Decomposition:</b> Breakdown of complex organic matter (detritus) into inorganic substances.',
  '<b>Energy flow:</b> Unidirectional movement of energy from sun → producers → consumers → heat.',
  '<b>Nutrient cycling:</b> Movement and recycling of nutrient elements between biotic and abiotic pools.',
])}

${NCERT('Four basic components operate together in a pond as a self-sustainable unit: abiotic (water + soil deposit at bottom), autotrophic (phytoplankton, algae, floating/submerged/marginal plants), consumers (zooplankton, free-swimming and bottom-dwelling forms), and decomposers (fungi, bacteria, flagellates abundant in the bottom).')}

<h3 data-sec="Productivity (GPP, NPP & Secondary)">2. Productivity (GPP, NPP &amp; Secondary)</h3>
${C('Primary production is the amount of biomass or organic matter produced <b>per unit area over a time period</b> by plants during photosynthesis. The <b>rate</b> of biomass production is called <b>productivity</b>.')}

${bento(
  span(6, F('GPP – NPP Relation', '$\\text{GPP} - R = \\text{NPP}$', 'R = respiration loss by producers')),
  span(6, F('Productivity Units', '$\\text{g m}^{-2}\\text{ yr}^{-1}$ or $\\text{kcal m}^{-2}\\text{ yr}^{-1}$', 'Primary production: $\\text{g m}^{-2}$ or $\\text{kcal m}^{-2}$')),
)}

${T(['Term', 'Definition (NCERT Exact)', 'Exam Note'], [
  ['<b>Primary Production</b>', 'Amount of biomass/organic matter produced per unit area over a time period by plants during photosynthesis.', 'Expressed as weight ($\\text{g m}^{-2}$) or energy ($\\text{kcal m}^{-2}$).'],
  ['<b>Gross Primary Productivity (GPP)</b>', 'Rate of production of organic matter during photosynthesis.', 'Considerable amount of GPP is utilised by plants in respiration ($R$).'],
  ['<b>Net Primary Productivity (NPP)</b>', 'GPP minus respiration losses ($\\text{GPP} - R$).', '<b>Available biomass for consumption</b> to heterotrophs (herbivores &amp; decomposers).'],
  ['<b>Secondary Productivity</b>', 'Rate of formation of <b>new organic matter by consumers</b>.', 'Consumers do NOT have GPP/NPP — only secondary productivity!'],
])}

${bento(
  span(6, F('Global Annual NPP (Dry Weight)', '$170 \\text{ billion tons}$', 'Biosphere total per year')),
  span(6, F('Ocean Share of Global NPP', '$55 \\text{ billion tons}$', 'Despite covering ~70% of Earth\'s surface')),
)}

${key('Land contributes <b>115 billion tons</b> (68%) and oceans contribute only <b>55 billion tons</b> (32%) of the total 170 billion tons annual dry-weight NPP — because oceans lack nutrients and deep light penetration.')}
${trap('<b>NEET 2025 Trap:</b> Statement "The rate of production of organic matter during photosynthesis is called NPP" is <b>FALSE</b> — that is <b>GPP</b>. <b>NEET 2024 Trap:</b> "What is the GPP of the 3rd trophic level?" → Zero / not applicable if NPP of T1 is given as $100x$? Actually in the 2024 official key, examiners used the 10% law: T1 = $100x \\to$ T2 = $10x \\to$ T3 = $x$ (or $10x$ in one variant — always check options carefully!).')}

<h3 data-sec="Decomposition (5 Steps & Factors)">3. Decomposition (5 Steps &amp; Controlling Factors)</h3>
${DEF('Detritus &amp; Detritivores', '<b>Detritus</b> is the raw material for decomposition: dead plant remains (leaves, bark, flowers) and dead animal remains, including fecal matter. <b>Detritivores</b> (e.g., earthworms) break down detritus into smaller particles.')}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="10">
  <defs>
    <marker id="eco-darr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#6b21a8"/>
    </marker>
  </defs>
  <rect x="8" y="28" width="96" height="58" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="56" y="48" text-anchor="middle" font-weight="700" fill="#92400e">1. Fragmentation</text>
  <text x="56" y="63" text-anchor="middle" font-size="9" fill="#b45309">Detritivores</text>
  <text x="56" y="76" text-anchor="middle" font-size="9" fill="#b45309">(Earthworm)</text>

  <line x1="104" y1="57" x2="122" y2="57" stroke="#6b21a8" stroke-width="1.5" marker-end="url(#eco-darr)"/>

  <rect x="124" y="28" width="102" height="58" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="175" y="48" text-anchor="middle" font-weight="700" fill="#1e40af">2. Leaching</text>
  <text x="175" y="63" text-anchor="middle" font-size="9" fill="#1d4ed8">Water-soluble</text>
  <text x="175" y="76" text-anchor="middle" font-size="9" fill="#1d4ed8">inorg. salts → soil</text>

  <line x1="226" y1="57" x2="244" y2="57" stroke="#6b21a8" stroke-width="1.5" marker-end="url(#eco-darr)"/>

  <rect x="246" y="28" width="114" height="58" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="303" y="48" text-anchor="middle" font-weight="700" fill="#166534">3. Catabolism</text>
  <text x="303" y="63" text-anchor="middle" font-size="9" fill="#15803d">Bacterial &amp; fungal</text>
  <text x="303" y="76" text-anchor="middle" font-size="9" fill="#15803d">enzymes degrade</text>

  <line x1="360" y1="57" x2="378" y2="57" stroke="#6b21a8" stroke-width="1.5" marker-end="url(#eco-darr)"/>

  <rect x="380" y="28" width="136" height="58" rx="7" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.4"/>
  <text x="448" y="48" text-anchor="middle" font-weight="700" fill="#6b21a8">4. Humification</text>
  <text x="448" y="63" text-anchor="middle" font-size="9" fill="#7e22ce">Dark amorphous humus</text>
  <text x="448" y="76" text-anchor="middle" font-size="9" fill="#7e22ce">(colloidal, nutrient store)</text>

  <line x1="516" y1="57" x2="534" y2="57" stroke="#6b21a8" stroke-width="1.5" marker-end="url(#eco-darr)"/>

  <rect x="536" y="28" width="136" height="58" rx="7" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
  <text x="604" y="48" text-anchor="middle" font-weight="700" fill="#9f1239">5. Mineralisation</text>
  <text x="604" y="63" text-anchor="middle" font-size="9" fill="#be123c">Microbes release</text>
  <text x="604" y="76" text-anchor="middle" font-size="9" fill="#be123c">inorganic nutrients</text>

  <text x="340" y="108" text-anchor="middle" font-size="9.5" fill="#475569">All 3 initial steps (Fragmentation, Leaching, Catabolism) operate SIMULTANEOUSLY on the detritus.</text>
</svg>
</div>

${VS('Humification vs Mineralisation', 'Humification', 'Mineralisation', [
  ['Forms dark-coloured amorphous substance called <b>humus</b>.', 'Degrades humus further to release <b>inorganic nutrients</b>.'],
  ['Highly resistant to microbial action.', 'Carried out by specific microbes in soil.'],
  ['Undergoes decomposition at an extremely slow rate.', 'Final step that replenishes the soil mineral pool.'],
  ['Colloidal in nature; serves as a reservoir of nutrients.', 'Makes ions directly available to plant roots.'],
])}

${MATRIX(['Factor', 'Accelerates Decomposition', 'Slows / Inhibits Decomposition'], [
  ['<b>Oxygen</b>', 'Aerobic conditions (decomposition is largely O₂-requiring)', 'Anaerobiosis (lack of O₂)'],
  ['<b>Chemical composition</b>', 'Detritus rich in <b>nitrogen</b> &amp; water-soluble substances (<b>sugars</b>)', 'Detritus rich in <b>lignin</b> &amp; <b>chitin</b>'],
  ['<b>Temperature</b>', 'Warm environment', 'Low temperature'],
  ['<b>Moisture</b>', 'Moist environment', 'Dry / arid conditions'],
])}

${trap('<b>NEET 2022 PYQ Trap:</b> Decomposition is <b>SLOWER</b> (not faster!) when detritus is rich in <b>lignin and chitin</b>. Also remember: <b>earthworms</b> perform fragmentation, NOT mineralisation.')}

<h3 data-sec="Energy Flow, 10% Law & Food Chains">4. Energy Flow, 10% Law &amp; Food Chains</h3>
${C('Except for the deep-sea hydro-thermal ecosystem, <b>sun is the only source of energy</b> for all ecosystems on Earth. Of the incident solar radiation, <b>less than 50%</b> is photosynthetically active radiation (PAR). Plants capture only <b>2–10% of the PAR</b>, and this small amount sustains the entire living world.')}

${bento(
  span(6, F('PAR of Incident Solar Radiation', '$\\text{PAR} < 50\\%$', 'Photosynthetically Active Radiation')),
  span(6, F('Lindeman\'s 10% Law', '$E_{n+1} = 0.10 \\times E_n$', 'Only 10% energy transfers to next trophic level')),
)}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 132" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="10">
  <defs>
    <marker id="eco-earr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
    <marker id="eco-harr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="12" y="42" width="110" height="52" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="67" y="61" text-anchor="middle" font-weight="700" fill="#166534">Producers (T1)</text>
  <text x="67" y="76" text-anchor="middle" font-size="9.5" fill="#15803d">1000 J</text>
  <text x="67" y="88" text-anchor="middle" font-size="8.5" fill="#166534">Grass / Plants</text>

  <line x1="122" y1="68" x2="176" y2="68" stroke="#0f766e" stroke-width="1.5" marker-end="url(#eco-earr)"/>
  <text x="149" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">10%</text>

  <rect x="178" y="42" width="116" height="52" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="236" y="61" text-anchor="middle" font-weight="700" fill="#1e40af">Herbivores (T2)</text>
  <text x="236" y="76" text-anchor="middle" font-size="9.5" fill="#1d4ed8">100 J</text>
  <text x="236" y="88" text-anchor="middle" font-size="8.5" fill="#1e40af">Rabbit / Deer / Zoo.</text>

  <line x1="294" y1="68" x2="348" y2="68" stroke="#0f766e" stroke-width="1.5" marker-end="url(#eco-earr)"/>
  <text x="321" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">10%</text>

  <rect x="350" y="42" width="124" height="52" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="412" y="61" text-anchor="middle" font-weight="700" fill="#92400e">1° Carnivore (T3)</text>
  <text x="412" y="76" text-anchor="middle" font-size="9.5" fill="#b45309">10 J</text>
  <text x="412" y="88" text-anchor="middle" font-size="8.5" fill="#92400e">Birds / Fishes / Wolf</text>

  <line x1="474" y1="68" x2="528" y2="68" stroke="#0f766e" stroke-width="1.5" marker-end="url(#eco-earr)"/>
  <text x="501" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">10%</text>

  <rect x="530" y="42" width="136" height="52" rx="7" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
  <text x="598" y="61" text-anchor="middle" font-weight="700" fill="#9f1239">Top Carnivore (T4)</text>
  <text x="598" y="76" text-anchor="middle" font-size="9.5" fill="#be123c">1 J</text>
  <text x="598" y="88" text-anchor="middle" font-size="8.5" fill="#9f1239">Man / Lion / Vulture</text>

  <!-- Heat loss arrows -->
  <line x1="67" y1="42" x2="67" y2="16" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#eco-harr)"/>
  <line x1="236" y1="42" x2="236" y2="16" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#eco-harr)"/>
  <line x1="412" y1="42" x2="412" y2="16" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#eco-harr)"/>
  <line x1="598" y1="42" x2="598" y2="16" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#eco-harr)"/>
  <text x="340" y="12" text-anchor="middle" font-size="9" fill="#b91c1c">90% lost as heat / respiration at each step (2nd Law of Thermodynamics)</text>
  <text x="340" y="116" text-anchor="middle" font-size="9.5" fill="#334155">Energy flow is UNIDIRECTIONAL. Ecosystems are NOT exempt from the 2nd law of thermodynamics.</text>
</svg>
</div>

${VS('Grazing Food Chain (GFC) vs Detritus Food Chain (DFC)', 'Grazing Food Chain (GFC)', 'Detritus Food Chain (DFC)', [
  ['Begins with <b>living producers</b> (plants/phytoplankton).', 'Begins with <b>dead organic matter</b> (detritus).'],
  ['Major conduit for energy flow in <b>aquatic</b> ecosystems.', 'Much larger fraction of energy flows via DFC in <b>terrestrial</b> ecosystems.'],
  ['Example: Grass → Goat → Man.', 'Example: Dead leaves → Fungi/Bacteria → Detritivores.'],
  ['Connected to DFC via food web (some DFC organisms are prey to GFC animals like cockroaches &amp; crows).', 'Driven by saprotrophs (heterotrophic microbes secreting digestive enzymes).'],
])}

${DEF('Standing Crop vs Standing State', '<b>Standing crop:</b> Mass of living material (biomass) or number in a unit area at a particular time at a trophic level. Measured as <b>fresh weight or dry weight</b> (dry weight is more accurate). <b>Standing state:</b> Amount of nutrients (C, N, P, Ca) present in the soil at any given time.')}

${trap('<b>NEET 2025 Trap:</b> Statement "Ecosystems are exempted from 2nd law of thermodynamics" is <b>FALSE</b>. They need a constant supply of energy to synthesize molecules they require, to counteract the universal tendency toward increasing disorderliness.')}

<h3 data-sec="Ecological Pyramids (Upright vs Inverted)">5. Ecological Pyramids (Upright vs Inverted)</h3>
${C('Ecological pyramids represent the food or energy relationship between organisms at different trophic levels in terms of <b>number</b>, <b>biomass</b>, or <b>energy</b>. Base = producers (T1); apex = top carnivores (T4).')}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="9.5">
  <!-- Panel 1: Number (Grassland Upright) -->
  <rect x="8" y="8" width="158" height="140" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="87" y="25" text-anchor="middle" font-weight="700" font-size="10.5" fill="#1e293b">Number (Grassland)</text>
  <text x="87" y="38" text-anchor="middle" font-size="8.5" fill="#16a34a" font-weight="700">UPRIGHT</text>
  <polygon points="75,48 99,48 106,68 68,68" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="87" y="61" text-anchor="middle" font-size="8" fill="#9f1239">T4 (3)</text>
  <polygon points="62,70 112,70 120,90 54,90" fill="#fef3c7" stroke="#d97706"/>
  <text x="87" y="83" text-anchor="middle" font-size="8" fill="#92400e">T3 (3.5L)</text>
  <polygon points="48,92 126,92 134,112 40,112" fill="#dbeafe" stroke="#2563eb"/>
  <text x="87" y="105" text-anchor="middle" font-size="8" fill="#1e40af">T2 (7L)</text>
  <polygon points="32,114 142,114 152,136 22,136" fill="#dcfce7" stroke="#16a34a"/>
  <text x="87" y="128" text-anchor="middle" font-size="8" fill="#166534">T1 (58L)</text>

  <!-- Panel 2: Number (Tree Inverted) -->
  <rect x="176" y="8" width="158" height="140" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="255" y="25" text-anchor="middle" font-weight="700" font-size="10.5" fill="#1e293b">Number (Single Tree)</text>
  <text x="255" y="38" text-anchor="middle" font-size="8.5" fill="#dc2626" font-weight="700">INVERTED</text>
  <polygon points="200,52 310,52 300,76 210,76" fill="#fef3c7" stroke="#d97706"/>
  <text x="255" y="67" text-anchor="middle" font-size="8" fill="#92400e">Hyperparasites / Insects</text>
  <polygon points="214,78 296,78 286,102 224,102" fill="#dbeafe" stroke="#2563eb"/>
  <text x="255" y="93" text-anchor="middle" font-size="8" fill="#1e40af">Birds / Herbivores</text>
  <polygon points="236,104 274,104 268,128 242,128" fill="#dcfce7" stroke="#16a34a"/>
  <text x="255" y="119" text-anchor="middle" font-size="8" fill="#166534">1 Tree (T1)</text>

  <!-- Panel 3: Biomass (Sea Inverted) -->
  <rect x="344" y="8" width="158" height="140" rx="7" fill="#f0f9ff" stroke="#bae6fd"/>
  <text x="423" y="25" text-anchor="middle" font-weight="700" font-size="10.5" fill="#0c4a6e">Biomass (Sea/Ocean)</text>
  <text x="423" y="38" text-anchor="middle" font-size="8.5" fill="#dc2626" font-weight="700">INVERTED</text>
  <polygon points="366,56 480,56 462,88 384,88" fill="#dbeafe" stroke="#2563eb"/>
  <text x="423" y="75" text-anchor="middle" font-size="8.5" fill="#1e40af">Fishes (21 g/m²)</text>
  <polygon points="390,92 456,92 444,124 402,124" fill="#dcfce7" stroke="#16a34a"/>
  <text x="423" y="111" text-anchor="middle" font-size="8.5" fill="#166534">Phytoplankton (4 g/m²)</text>
  <text x="423" y="139" text-anchor="middle" font-size="8" fill="#475569">Short lifespan, fast turnover</text>

  <!-- Panel 4: Energy (ALWAYS Upright) -->
  <rect x="512" y="8" width="160" height="140" rx="7" fill="#f0fdf4" stroke="#86efac"/>
  <text x="592" y="25" text-anchor="middle" font-weight="700" font-size="10.5" fill="#166534">Pyramid of Energy</text>
  <text x="592" y="38" text-anchor="middle" font-size="8.5" fill="#15803d" font-weight="700">ALWAYS UPRIGHT</text>
  <polygon points="579,48 605,48 612,68 572,68" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="592" y="61" text-anchor="middle" font-size="8" fill="#9f1239">10 J</text>
  <polygon points="566,70 618,70 626,90 558,90" fill="#fef3c7" stroke="#d97706"/>
  <text x="592" y="83" text-anchor="middle" font-size="8" fill="#92400e">100 J</text>
  <polygon points="552,92 632,92 640,112 544,112" fill="#dbeafe" stroke="#2563eb"/>
  <text x="592" y="105" text-anchor="middle" font-size="8" fill="#1e40af">1,000 J</text>
  <polygon points="536,114 648,114 658,136 526,136" fill="#dcfce7" stroke="#16a34a"/>
  <text x="592" y="128" text-anchor="middle" font-size="8" fill="#166534">10,000 J (T1)</text>
</svg>
</div>

${PTS('Limitations of Ecological Pyramids (NCERT Must-Know)', [
  'Does <b>not</b> take into account the same species belonging to two or more trophic levels (e.g., sparrow eats seeds = T2 and insects = T3).',
  'Assumes a simple <b>food chain</b>, which almost never exists in nature; does not accommodate a <b>food web</b>.',
  '<b>Saprophytes</b> (decomposers) are NOT given any place in ecological pyramids even though they play a vital role.',
])}

<h3 data-sec="Ecological Succession">6. Ecological Succession</h3>
${DEF('Ecological Succession &amp; Sere', 'The gradual and fairly predictable change in the species composition of a given area over time. The entire sequence of communities that successively change in a given area is called a <b>sere(s)</b>. Individual transitional communities are called <b>seral stages</b>. Final stable community in near equilibrium with the environment is the <b>climax community</b>.')}

${VS('Primary vs Secondary Succession', 'Primary Succession', 'Secondary Succession', [
  ['Starts on <b>bare, lifeless area</b> with no soil (cooled lava, bare rock, newly created pond/reservoir).', 'Starts where natural biotic communities were <b>destroyed</b> (abandoned farm, burned/cut forest, flooded land).'],
  ['<b>Very slow</b> (takes several hundred to thousands of years to build fertile soil).', '<b>Faster</b> because some soil or sediment is already present.'],
  ['Requires pioneer organisms to weather rock / form soil.', 'Grass/shrubs re-colonise quickly from existing seed bank/soil.'],
])}

${TIMELINE([
  ['Hydrarch (Water → Mesic)', 'Phytoplankton (pioneer) → Rooted-submerged → Free-floating → Reed-swamp → Marsh-meadow → Scrub → Forest (climax)'],
  ['Xerarch (Dry Rock → Mesic)', 'Lichens (pioneer, secrete acids to dissolve rock) → Bryophytes/mosses → Herbs → Shrubs → Forest (climax)'],
])}

${key('Both <b>hydrarch</b> (wet) and <b>xerarch</b> (dry) successions lead to <b>medium water conditions (MESIC)</b> — neither too dry nor too wet. Note: In secondary succession, the climax is also reached much faster.')}

<h3 data-sec="Nutrient Cycling (Carbon vs Phosphorus)">7. Nutrient Cycling (Carbon vs Phosphorus)</h3>
${C('The movement of nutrient elements through the various components of an ecosystem is called <b>nutrient cycling</b> (biogeochemical cycles). Two types: <b>Gaseous</b> (reservoir = atmosphere, e.g., N, C) and <b>Sedimentary</b> (reservoir = Earth\'s crust, e.g., S, P).')}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 680 154" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="9.5">
  <defs>
    <marker id="eco-carr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Carbon Cycle (Left) -->
  <rect x="8" y="8" width="322" height="138" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="169" y="25" text-anchor="middle" font-weight="700" font-size="11" fill="#1e293b">Carbon Cycle (Gaseous)</text>
  <rect x="104" y="34" width="130" height="24" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="169" y="50" text-anchor="middle" font-weight="600" fill="#0369a1">Atmosphere (CO₂)</text>

  <rect x="26" y="78" width="90" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="71" y="95" text-anchor="middle" font-weight="600" fill="#166534">Producers</text>

  <rect x="218" y="78" width="96" height="26" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="266" y="95" text-anchor="middle" font-weight="600" fill="#1e40af">Consumers/Resp</text>

  <rect x="106" y="114" width="126" height="24" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="169" y="130" text-anchor="middle" font-weight="600" fill="#92400e">Fossil Fuels / Ocean</text>

  <line x1="126" y1="58" x2="86" y2="78" stroke="#16a34a" stroke-width="1.3" marker-end="url(#eco-carr)"/>
  <line x1="250" y1="78" x2="210" y2="58" stroke="#2563eb" stroke-width="1.3" marker-end="url(#eco-carr)"/>
  <line x1="116" y1="91" x2="216" y2="91" stroke="#334155" stroke-width="1.2" marker-end="url(#eco-carr)"/>
  <line x1="169" y1="114" x2="169" y2="60" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#eco-carr)"/>
  <text x="169" y="109" text-anchor="middle" font-size="7.5" fill="#92400e">Combustion / Exchange</text>

  <!-- Phosphorus Cycle (Right) -->
  <rect x="348" y="8" width="324" height="138" rx="8" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.2"/>
  <text x="510" y="25" text-anchor="middle" font-weight="700" font-size="11" fill="#881337">Phosphorus Cycle (Sedimentary)</text>
  <rect x="434" y="34" width="152" height="24" rx="5" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="510" y="50" text-anchor="middle" font-weight="600" fill="#9f1239">Rock Minerals (Reservoir)</text>

  <rect x="434" y="72" width="152" height="24" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="510" y="88" text-anchor="middle" font-weight="600" fill="#92400e">Soil Solution (PO₄³⁻)</text>

  <rect x="364" y="112" width="90" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="409" y="128" text-anchor="middle" font-weight="600" fill="#166534">Producers</text>

  <rect x="470" y="112" width="84" height="24" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="512" y="128" text-anchor="middle" font-weight="600" fill="#1e40af">Consumers</text>

  <rect x="570" y="112" width="88" height="24" rx="5" fill="#f3e8ff" stroke="#9333ea"/>
  <text x="614" y="128" text-anchor="middle" font-weight="600" fill="#6b21a8">Detritus</text>

  <line x1="510" y1="58" x2="510" y2="70" stroke="#e11d48" stroke-width="1.4" marker-end="url(#eco-carr)"/>
  <text x="556" y="67" font-size="7.5" fill="#be123c">Weathering</text>
  <line x1="470" y1="96" x2="424" y2="112" stroke="#16a34a" stroke-width="1.2" marker-end="url(#eco-carr)"/>
  <line x1="454" y1="124" x2="468" y2="124" stroke="#334155" stroke-width="1.2" marker-end="url(#eco-carr)"/>
  <line x1="554" y1="124" x2="568" y2="124" stroke="#334155" stroke-width="1.2" marker-end="url(#eco-carr)"/>
  <line x1="614" y1="112" x2="554" y2="96" stroke="#9333ea" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#eco-carr)"/>
</svg>
</div>

${VS('Carbon Cycle vs Phosphorus Cycle (NCERT High-Yield)', 'Carbon Cycle', 'Phosphorus Cycle', [
  ['<b>49%</b> of dry weight of organisms is carbon.', 'Constituent of biological membranes, nucleic acids &amp; ATP/cellular energy systems; shells, bones, teeth.'],
  ['<b>71%</b> of global carbon is dissolved in <b>oceans</b>.', 'Natural reservoir is <b>rock</b> (phosphates).'],
  ['<b>Large</b> atmospheric input through rainfall/CO₂.', '<b>Negligible</b> atmospheric input through rainfall; <b>NO gaseous exchange</b> with atmosphere.'],
  ['$4 \\times 10^{13}\\text{ kg}$ C fixed annually by photosynthesis.', '<b>Weathering of rocks</b> accelerates the phosphorus cycle (NEET 2022 PYQ).'],
])}

<h3 data-sec="Ecosystem Services">8. Ecosystem Services (Robert Constanza)</h3>
${C('The products of ecosystem processes are named <b>ecosystem services</b> (e.g., purifying air &amp; water, mitigating droughts &amp; floods, cycling nutrients, generating fertile soils, providing wildlife habitat, maintaining biodiversity, pollinating crops, providing storage site for carbon, and aesthetic/cultural/spiritual values).')}

${bento(
  span(6, F('Average Price Tag (Constanza et al.)', '$\\text{USD 33 trillion / year}$', 'Nearly twice global GNP of USD 18 trillion')),
  span(6, F('Cost Breakdown', '$\\text{Soil formation } \\approx 50\\%$', 'Recreation &amp; nutrient cycling &lt; 10% each')),
)}

${NCERT('Climate regulation and habitat for wildlife each account for about 6% of the cost of various ecosystem services. Soil formation alone is roughly 50% of the total.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 — Energy Flow &amp; 2nd Law', 'Statement I: In an ecosystem, there is unidirectional flow of energy of sun from producers to consumers.<br/>Statement II: Ecosystems are exempted from 2nd law of thermodynamics.', '<b>Answer: Statement I is correct, Statement II is incorrect.</b><br/>Energy flows unidirectionally from sun → producers → consumers → heat. Ecosystems are <b>not exempt</b> from the 2nd law of thermodynamics; they need constant energy input to counteract increasing disorderliness.')}
${ex('2. NEET 2025 — Unit of Productivity', 'Which of the following is the unit of productivity of an ecosystem?', '<b>Answer: $\\text{kcal m}^{-2}\\text{ yr}^{-1}$ (or $\\text{g m}^{-2}\\text{ yr}^{-1}$).</b><br/>Productivity is a <b>rate</b> of biomass production per unit area <b>per unit time</b>. Options without time (like $\\text{g m}^{-2}$) represent primary <i>production</i>, not productivity.')}
${ex('3. NEET 2024 — GPP / NPP Trophic Level Calculation', 'If the Net Primary Productivity (NPP) of the first trophic level (T1) is $100x\\text{ (kcal m}^{-2}\\text{) yr}^{-1}$, what would be the GPP of the third trophic level (T3)?', '<b>Answer: $10x$ (or $x$ depending on exact wording — check 10% transfer).</b><br/>By Lindeman\'s 10% law: T1 ($100x$) → T2 ($10x$) → T3 ($x$). Always apply the 10% transfer factor step-by-step per trophic level.')}
${ex('4. NEET 2023 — Decomposition Statements', 'Identify the correct statements:<br/>A. Detritivores perform fragmentation. B. Humus is further degraded by microbes during mineralisation. C. Water-soluble inorganic nutrients go down into soil and precipitate as leaching. D. DFC begins with living organisms. E. Earthworms break down detritus into smaller particles.', '<b>Answer: A, B, C, E are correct (D is incorrect).</b><br/>The <b>detritus food chain (DFC)</b> begins with <b>dead organic matter</b> (detritus), NOT living organisms.')}
${ex('5. NEET 2022 — Phosphorus Cycle Acceleration', 'Which one of the following will accelerate the phosphorus cycle?', '<b>Answer: Weathering of rocks.</b><br/>Since the natural reservoir of phosphorus is <b>rock</b> (sedimentary cycle with no gaseous phase), minute amounts of phosphates dissolve in soil solution when rocks undergo weathering.')}
${ex('6. NEET 2020 — Trophic Level Matching (Grassland)', 'Match the trophic level with its species in a grassland ecosystem:<br/>(a) 4th trophic level (b) 2nd trophic level (c) 1st trophic level (d) 3rd trophic level<br/>Options: (i) Crow (ii) Vulture (iii) Rabbit (iv) Grass', '<b>Answer: (a)-(ii), (b)-(iii), (c)-(iv), (d)-(i).</b><br/>Grass = Producer (T1) → Rabbit = Herbivore (T2) → Crow = Secondary consumer (T3) → Vulture = Top carnivore (T4).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the NEET hall', [
  '<b>$\\text{GPP} - R = \\text{NPP}$:</b> $R$ = respiration loss; GPP = total photosynthesis rate; NPP = available to heterotrophs.',
  '<b>Units:</b> Production = $\\text{g m}^{-2}$ or $\\text{kcal m}^{-2}$ | Productivity = $\\text{g m}^{-2}\\text{ yr}^{-1}$ or $\\text{kcal m}^{-2}\\text{ yr}^{-1}$.',
  '<b>Global NPP:</b> 170 billion tons/yr total (oceans = 55 billion tons/yr).',
  '<b>Decomposition order:</b> Fragmentation → Leaching → Catabolism → Humification → Mineralisation. Slowed by lignin, chitin, anaerobiosis, low temp.',
  '<b>PAR &amp; 10% Law:</b> PAR &lt; 50% of incident solar radiation; plants capture 2–10% of PAR; 10% transfers per trophic level.',
  '<b>Pyramids:</b> Energy = ALWAYS upright. Biomass in sea = INVERTED. Single tree number = INVERTED. Saprophytes omitted.',
  '<b>Succession:</b> Hydrarch &amp; Xerarch both converge to <b>Mesic</b>. Pioneer on rock = Lichens; in water = Phytoplankton.',
  '<b>C vs P Cycle:</b> Carbon = gaseous, 71% in oceans, 49% dry wt. Phosphorus = sedimentary, rock reservoir, NO atmospheric phase, weathering accelerates it.',
  '<b>Ecosystem Services:</b> Robert Constanza = US $33 trillion/yr; Soil formation ≈ 50%.',
])}
{{CTA}}`
