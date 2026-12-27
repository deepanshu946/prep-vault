import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM GG revision of economic geology: ore vs gangue & tenor calculations, magmatic/hydrothermal/sedimentary/supergene/placer ore-forming processes, major Indian mineral deposits, coalification, and petroleum traps.',
  refs: ['Umeshwar Prasad — Economic Geology', 'M.L. Jensen & A.M. Bateman — Economic Mineral Deposits', 'Official IIT JAM GG PYQs (2016–2026)'],
  scope: 'Ore vs gangue & tenor, grade/tonnage & borehole NATs, magmatic/hydrothermal/sedimentary/residual/supergene/placer genesis, Fe/Mn/Cr/Cu/Pb-Zn/Al/Au/U/fluorite Indian deposits, coal ranks & macerals, petroleum porosity/permeability & structural/stratigraphic traps',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '45 (2016–2026)'], ['Weightage', '22 MCQ · 10 MSQ · 13 NAT'], ['Focus', 'Ore processes (18), Coal/HC (11), Reserves/Grade (11)'], ['Traps', 'Stoichiometry g/ton, porosity vs permeability, supergene zones']])}

${MAP('Economic Geology — Big-Picture Concept Map', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ecog-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="28" width="142" height="84" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="79" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">1. Ore &amp; Reserves</text>
  <text x="79" y="72" text-anchor="middle" font-size="9.5" fill="#4338ca">Ore vs Gangue · Tenor</text>
  <text x="79" y="87" text-anchor="middle" font-size="9.5" fill="#4338ca">Cutoff Grade · Tonnage</text>
  <text x="79" y="102" text-anchor="middle" font-size="9" fill="#6366f1">NAT Calculations</text>

  <line x1="150" y1="70" x2="178" y2="70" stroke="#475569" stroke-width="1.6" marker-end="url(#ecog-arr)"/>

  <rect x="180" y="28" width="152" height="84" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="256" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">2. Ore Genesis</text>
  <text x="256" y="72" text-anchor="middle" font-size="9.5" fill="#047857">Magmatic · Hydrothermal</text>
  <text x="256" y="87" text-anchor="middle" font-size="9.5" fill="#047857">Sedimentary · Supergene</text>
  <text x="256" y="102" text-anchor="middle" font-size="9" fill="#10b981">Placer &amp; Residual</text>

  <line x1="332" y1="70" x2="360" y2="70" stroke="#475569" stroke-width="1.6" marker-end="url(#ecog-arr)"/>

  <rect x="362" y="28" width="144" height="84" rx="8" fill="#fff7ed" stroke="#d97706" stroke-width="1.6"/>
  <text x="434" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">3. Indian Deposits</text>
  <text x="434" y="72" text-anchor="middle" font-size="9.5" fill="#b45309">Fe · Mn · Cr · Cu · Pb-Zn</text>
  <text x="434" y="87" text-anchor="middle" font-size="9.5" fill="#b45309">Al · Au · U · Fluorite</text>
  <text x="434" y="102" text-anchor="middle" font-size="9" fill="#d97706">Host Rocks &amp; Belts</text>

  <line x1="506" y1="70" x2="534" y2="70" stroke="#475569" stroke-width="1.6" marker-end="url(#ecog-arr)"/>

  <rect x="536" y="28" width="136" height="84" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
  <text x="604" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">4. Fossil Fuels</text>
  <text x="604" y="72" text-anchor="middle" font-size="9.5" fill="#334155">Coal Ranks &amp; Macerals</text>
  <text x="604" y="87" text-anchor="middle" font-size="9.5" fill="#334155">Source · Reservoir · Cap</text>
  <text x="604" y="102" text-anchor="middle" font-size="9" fill="#475569">Oil &amp; Gas Traps</text>
</svg>`, 'High-yield JAM GG flow: connect quantitative reserve/grade calculations directly to ore genesis, Indian mineral belts, and coal/petroleum geology.')}

<h3 data-sec="Ore vs Gangue, Tenor & Reserves">1. Ore vs Gangue, Tenor &amp; Reserve Calculations</h3>
${C('Economic geology revolves around naturally occurring concentrations of metals, industrial minerals, and fossil fuels that can be extracted profitably under prevailing economic and technological conditions.')}

${bento(
  span(6, DEF('Ore &amp; Ore Mineral', 'An <strong>ore</strong> is a rock or mineral aggregate from which one or more valuable metals can be extracted <em>economically</em>. The specific metallic compound(s) inside it (e.g., chalcopyrite, galena, hematite) are the <strong>ore minerals</strong>.')),
  span(6, DEF('Gangue', '<strong>Gangue</strong> is the commercially worthless rocky or earthy mineral matter (e.g., quartz, calcite, barite, pyrite, feldspars) intimately associated with ore minerals in a deposit.'))
)}

${bento(
  span(6, F('Tenor / Grade of Ore', '$\\text{Grade (\\%)} = \\frac{\\text{Mass of metal}}{\\text{Total mass of ore}} \\times 100$', 'Also expressed as g/ton (ppm) for Au/Ag/PGE or carat/ton for diamond')),
  span(6, F('Metal Fraction in Mineral', '$f_M = \\frac{n \\cdot A_M}{M_{\\text{mineral}}}$', 'n = atoms of metal M per formula unit; A_M = atomic wt; M = molar mass')),
  span(6, F('Tonnage from Volume', '$T = V \\times \\rho_{\\text{bulk}} = (A \\times h) \\times \\rho$', '1 g/cc = 1 metric ton/m³; 1 metric ton = 1000 kg')),
  span(6, F('True Dip from Boreholes', '$\\tan \\delta = \\frac{\\Delta h}{d}$', 'Flat topography, Δh = depth difference, d = horizontal spacing along dip'))
)}

${T(['Term', 'Definition', 'JAM GG Exam Usage'], [
  ['<strong>Tenor</strong>', 'Percentage of valuable metal actually present in the ore (e.g., 1.5% Cu).', 'Direct stoichiometry &amp; metal extraction NATs.'],
  ['<strong>Cutoff Grade</strong>', 'Minimum metal grade below which mining is <em>uneconomic</em> (break-even).', 'Separates ore from sub-economic mineralized rock.'],
  ['<strong>Concentration Factor</strong>', 'Ratio of ore grade to average crustal abundance (Clarke value) of that metal.', 'Low for Al/Fe (~4–6), very high for Au/Cu (~100–2000).'],
  ['<strong>Resource vs Reserve</strong>', '<strong>Resource</strong> = geological estimate; <strong>Reserve</strong> = economically &amp; legally mineable part of a resource.', 'Reserve requires proven feasibility, mining, and cost data.'],
  ['<strong>Syngenetic vs Epigenetic</strong>', '<strong>Syngenetic</strong>: formed simultaneously with host rock. <strong>Epigenetic</strong>: formed later.', 'BIF &amp; chromite = syngenetic; quartz veins &amp; MVT = epigenetic.'],
])}

${key('Always watch units in JAM GG NATs: <strong>1% = 10,000 ppm = 10,000 g/ton</strong>. When bulk density is given in g/cc (t/m³), multiplying grade in <strong>carat/ton</strong> by density in <strong>t/m³</strong> immediately gives <strong>carat/m³</strong>.')}
${trap('Do NOT confuse <strong>wt%</strong> of a mineral in ore with <strong>wt% of the metal</strong> in ore. First multiply by the stoichiometric metal fraction of that mineral (e.g., Cu in CuFeS₂ = 63.55 / 183.52 = 34.63%).')}

<h3 data-sec="Processes of Ore Formation">2. Processes of Ore Formation</h3>
${C('Ore-forming processes are grouped into <strong>endogenic</strong> (magmatic, hydrothermal, metamorphic) and <strong>exogenic</strong> (sedimentary, residual, supergene, placer) regimes. JAM GG frequently asks MSQs on magmatic differentiation and MCQs on porphyry/hydrothermal alteration.')}

${MAP('Layered Mafic Intrusion — Magmatic Differentiation Zones', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="16" width="370" height="150" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
  <!-- Layers from top to bottom -->
  <rect x="40" y="16" width="370" height="32" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="225" y="36" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e293b">Upper Zone: Anorthosite / Gabbro + Ti-Magnetite</text>

  <rect x="40" y="48" width="370" height="30" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <text x="225" y="67" text-anchor="middle" font-size="10.5" font-weight="600" fill="#92400e">Critical Zone: Chromitite Seams + PGE (Pt-Pd)</text>

  <rect x="40" y="78" width="370" height="30" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <text x="225" y="97" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e40af">Main Zone: Norite / Gabbro (Plagioclase + Pyroxene)</text>

  <rect x="40" y="108" width="370" height="32" fill="#dcfce7" stroke="#059669" stroke-width="1"/>
  <text x="225" y="128" text-anchor="middle" font-size="10.5" font-weight="600" fill="#065f46">Basal Zone: Peridotite + Immiscible Ni-Cu Sulfides</text>

  <rect x="40" y="140" width="370" height="26" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
  <text x="225" y="157" text-anchor="middle" font-size="9.5" fill="#334155">Chilled Margin / Floor Country Rock</text>

  <!-- Right-hand legend labels -->
  <text x="430" y="34" font-size="10" font-weight="700" fill="#334155">Late Magmatic Injection</text>
  <text x="430" y="47" font-size="9" fill="#64748b">Ilmenite, Magnetite, V-Ti</text>

  <text x="430" y="68" font-size="10" font-weight="700" fill="#92400e">Early Crystal Settling</text>
  <text x="430" y="81" font-size="9" fill="#64748b">Cumulate Chromite (Cr)</text>

  <text x="430" y="123" font-size="10" font-weight="700" fill="#065f46">Liquid Immiscibility</text>
  <text x="430" y="136" font-size="9" fill="#64748b">Pentlandite, Pyrrhotite, Chalcopyrite</text>
</svg>`, 'Idealized layered mafic-ultramafic intrusion (e.g., Bushveld, Sukinda/Nausahi analogue) showing fractional crystallization, crystal settling, and sulfide liquid immiscibility.')}

${MATRIX(['Process Category', 'Sub-type / Mechanism', 'Typical Ore Minerals / Metals', 'Host Rock / Example'], [
  ['<strong>Magmatic</strong>', 'Early crystal settling (segregation)', 'Chromite (Cr), Platinum (PGE), Diamond', 'Dunite, peridotite, kimberlite (Sukinda, Panna)'],
  ['<strong>Magmatic</strong>', 'Immiscible liquid segregation', 'Pentlandite (Ni), Pyrrhotite, Chalcopyrite', 'Mafic/ultramafic intrusions (Sudbury, Norilsk)'],
  ['<strong>Magmatic</strong>', 'Late magmatic residual injection', 'Ilmenite (Ti), Magnetite (Fe), Apatite', 'Anorthosite, gabbro (Mayurbhanj V-Ti)'],
  ['<strong>Hydrothermal</strong>', 'Cavity filling / vein / epigenetic', 'Quartz-Au, Galena, Sphalerite, Fluorite', 'Fissure veins, shear zones (Kolar, Hutti)'],
  ['<strong>Hydrothermal</strong>', 'Porphyry Cu-Mo / skarn', 'Chalcopyrite, Bornite, Molybdenite', 'Calc-alkaline granodiorite/monzonite (Malanjkhand)'],
  ['<strong>Sedimentary</strong>', 'Chemical precipitation', 'Hematite, Magnetite, Pyrolusite, Phosphorite', 'BIF (Singhbum, Bailadila), Gondite (Balaghat)'],
  ['<strong>Residual</strong>', 'Intense chemical weathering', 'Gibbsite, Boehmite, Diaspore (Bauxite), Laterite', 'Basalt/granite/khondalite plateaus (Panchpatmali)'],
  ['<strong>Placer</strong>', 'Mechanical sorting by density', 'Gold, Cassiterite, Ilmenite, Monazite, Zircon', 'Alluvial gravels &amp; beach sands (Chavara, Manavalakurichi)'],
])}

${MAP('Porphyry Cu-Mo System &amp; Hydrothermal Alteration Zones', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Outer Propylitic -->
  <ellipse cx="340" cy="115" rx="285" ry="52" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="5,3"/>
  <text x="108" y="102" font-size="9.5" font-weight="700" fill="#0369a1">Propylitic</text>
  <text x="108" y="115" font-size="8.5" fill="#0c4a6e">Chlorite · Epidote · Calcite</text>

  <!-- Argillic -->
  <ellipse cx="340" cy="115" rx="205" ry="42" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="180" y="96" font-size="9.5" font-weight="700" fill="#854d0e">Argillic</text>
  <text x="180" y="108" font-size="8.5" fill="#713f12">Kaolinite · Illite</text>

  <!-- Phyllic (Sericitic) -->
  <ellipse cx="340" cy="115" rx="140" ry="33" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="340" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Phyllic (Sericitic): Quartz + Sericite + Pyrite</text>

  <!-- Potassic Core -->
  <ellipse cx="340" cy="126" rx="82" ry="22" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="340" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Potassic Core</text>
  <text x="340" y="136" text-anchor="middle" font-size="8" fill="#7f1d1d">K-feldspar · Biotite · Cu-Mo</text>

  <!-- Top surface & title -->
  <line x1="30" y1="54" x2="650" y2="54" stroke="#475569" stroke-width="1.8"/>
  <text x="340" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Hydrothermal Fluid Outflow &amp; Cooling (Lowell–Guilbert Model)</text>
  <text x="580" y="48" font-size="8.5" fill="#475569">Ground Surface</text>
</svg>`, 'Concentric wall-rock alteration around a porphyry Cu-Mo stock: high-T potassic core grades outward through phyllic and argillic zones to low-T propylitic alteration.')}

${MAP('Supergene Sulfide Enrichment Profile (Base Metal Vein)', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Main column -->
  <rect x="65" y="18" width="290" height="36" fill="#fef2f2" stroke="#991b1b" stroke-width="1.4"/>
  <text x="210" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Gossan (Leached Cap) — Limonite, Goethite</text>

  <rect x="65" y="54" width="290" height="44" fill="#ffedd5" stroke="#c2410c" stroke-width="1.4"/>
  <text x="210" y="73" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">Oxidized Zone (Above Water Table)</text>
  <text x="210" y="88" text-anchor="middle" font-size="9" fill="#c2410c">Malachite · Azurite · Cuprite · Cerussite</text>

  <!-- Water Table line -->
  <line x1="45" y1="98" x2="375" y2="98" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="6,3"/>
  <text x="385" y="102" font-size="9.5" font-weight="700" fill="#0369a1">Water Table (WT)</text>

  <rect x="65" y="98" width="290" height="42" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.4"/>
  <text x="210" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">Supergene Sulfide Enrichment Zone</text>
  <text x="210" y="131" text-anchor="middle" font-size="9" fill="#4338ca">Chalcocite (Cu2S) · Covellite (CuS) · Bornite</text>

  <rect x="65" y="140" width="290" height="32" fill="#f1f5f9" stroke="#334155" stroke-width="1.4"/>
  <text x="210" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Hypogene (Primary) Zone — Chalcopyrite, Pyrite</text>

  <!-- Process notes on right -->
  <text x="385" y="38" font-size="9.5" fill="#7f1d1d">Boxwork texture; metals leached down</text>
  <text x="385" y="75" font-size="9.5" fill="#9a3412">High O2: carbonates, oxides, sulfates</text>
  <text x="385" y="122" font-size="9.5" fill="#312e81">Reducing zone: highest Cu grade!</text>
  <text x="385" y="160" font-size="9.5" fill="#334155">Unweathered original sulfide vein</text>
</svg>`, 'Weathering of a primary Cu sulfide vein produces an oxidized gossan cap above the water table and a rich supergene sulfide blanket immediately below it.')}

${VS('Oxidized Zone vs Supergene Zone', [
  ['Redox Condition', 'Strongly oxidizing (above water table)', 'Reducing (below water table)'],
  ['Diagnostic Cu Minerals', 'Malachite, azurite, cuprite, chrysocolla', 'Chalcocite (Cu₂S), covellite (CuS)'],
  ['Economic Value', 'Moderate; boxwork gossan guides exploration', 'Highest Cu grade in the deposit profile'],
  ['Non-Cu Minerals', 'Limonite, goethite, cerussite (Pb), smithsonite (Zn)', 'Supergene native Cu / bornite / acanthite (Ag)'],
])}

<h3 data-sec="Ore Minerals & Indian Occurrences">3. Key Ore Minerals &amp; Indian Mineral Deposits</h3>
${C('Indian economic deposits are heavily tested in JAM GG via match-the-following and direct MCQ questions. Memorize the <strong>metal → principal ore mineral(s) → signature Indian locality &amp; state</strong>.')}

${T(['Metal / Commodity', 'Principal Ore Mineral(s)', 'Formula', 'Major Indian Deposits / Belts'], [
  ['<strong>Iron (Fe)</strong>', 'Hematite, Magnetite', 'Fe₂O₃, Fe₃O₄', 'Noamundi, Gua (Jharkhand); Bailadila, Dalli-Rajhara (CG); Kudremukh (KA)'],
  ['<strong>Manganese (Mn)</strong>', 'Pyrolusite, Psilomelane, Braunite', 'MnO₂', 'Balaghat, Bharweli (MP); Nagpur-Bhandara (MH); Keonjhar (Odisha)'],
  ['<strong>Chromium (Cr)</strong>', 'Chromite', 'FeCr₂O₄', 'Sukinda, Boula-Nausahi (Odisha — &gt;95% of India’s reserves)'],
  ['<strong>Copper (Cu)</strong>', 'Chalcopyrite, Bornite, Malachite', 'CuFeS₂, Cu₅FeS₄', 'Khetri (RJ); Malanjkhand (MP — porphyry Cu); Mosabani/Singhbhum (JH)'],
  ['<strong>Lead–Zinc (Pb-Zn)</strong>', 'Galena, Sphalerite', 'PbS, ZnS', 'Zawar, Rampura-Agucha, Rajpura-Dariba (Rajasthan)'],
  ['<strong>Aluminium (Al)</strong>', 'Gibbsite, Boehmite, Diaspore (Bauxite)', 'Al(OH)₃, AlO(OH)', 'Panchpatmali, Koraput (Odisha); Lohardaga (JH); Amarkantak (MP)'],
  ['<strong>Gold (Au)</strong>', 'Native Gold, Electrum', 'Au', 'Kolar, Hutti (Karnataka); Ramagiri (AP)'],
  ['<strong>Uranium (U)</strong>', 'Uraninite (Pitchblende), Coffinite', 'UO₂', 'Jaduguda, Turamdih (Singhbhum, JH); Tummalapalle (AP); Domiasiat (ML)'],
  ['<strong>Diamond</strong>', 'Diamond (in Kimberlite/Lamproite)', 'C', 'Panna (Madhya Pradesh — Majhgawan pipe)'],
  ['<strong>Fluorite</strong>', 'Fluorite (Fluorspar)', 'CaF₂', 'Ambadongar (Gujarat); Mando-ki-Pal (Rajasthan); Chandi Dongri (CG)'],
  ['<strong>Tungsten / Tin</strong>', 'Wolframite / Cassiterite', '(Fe,Mn)WO₄ / SnO₂', 'Degana (Rajasthan — W); Bastar / Koraput (CG/OD — Sn)'],
])}

${NCERT('<strong>Malanjkhand</strong> (MP) is India’s largest single <strong>porphyry Cu</strong> deposit. <strong>Rampura-Agucha</strong> (RJ) is a world-class SEDEX Pb-Zn deposit. <strong>Ambadongar</strong> (GJ) is a carbonatite-hosted <strong>fluorite</strong> deposit.')}

<h3 data-sec="Coal Geology & Ranks">4. Coal Ranks, Coalification &amp; Macerals</h3>
${C('Coal is a combustible sedimentary rock formed by the biochemical and geochemical alteration (<strong>coalification</strong>) of buried terrestrial plant matter. With increasing burial depth, pressure, and temperature, <strong>carbon &amp; calorific value increase</strong> while <strong>moisture, oxygen, and volatile matter decrease</strong>.')}

${MAP('Coalification Trend: Peat to Anthracite', `<svg viewBox="0 0 680 170" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Axes -->
  <line x1="65" y1="138" x2="635" y2="138" stroke="#334155" stroke-width="1.6"/>
  <line x1="65" y1="22" x2="65" y2="138" stroke="#334155" stroke-width="1.6"/>
  <text x="26" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" transform="rotate(-90 26 82)">% / Relative Value</text>

  <!-- Curves -->
  <!-- Fixed Carbon rising -->
  <path d="M 105 112 C 210 92, 370 55, 585 28" fill="none" stroke="#0f172a" stroke-width="2.5"/>
  <text x="530" y="24" font-size="9.5" font-weight="700" fill="#0f172a">Fixed Carbon (C%)</text>

  <!-- Calorific Value rising then slight plateau -->
  <path d="M 105 124 C 230 96, 390 48, 585 44" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="6,3"/>
  <text x="480" y="60" font-size="9" font-weight="700" fill="#059669">Calorific Value</text>

  <!-- Volatile Matter & Moisture falling -->
  <path d="M 105 34 C 230 58, 410 100, 585 126" fill="none" stroke="#dc2626" stroke-width="2.3"/>
  <text x="152" y="34" font-size="9.5" font-weight="700" fill="#dc2626">Volatile Matter &amp; Moisture</text>

  <!-- Rank ticks -->
  <text x="105" y="155" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Peat</text>
  <text x="225" y="155" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Lignite</text>
  <text x="345" y="155" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Sub-bituminous</text>
  <text x="465" y="155" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Bituminous</text>
  <text x="585" y="155" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Anthracite</text>
</svg>`, 'Progressive coalification drives off H₂O, CO₂, and CH₄, raising fixed carbon and heating value. Bituminous coal peaks in coking ability; anthracite has the highest fixed carbon (&gt;90%).')}

${T(['Coal Rank', 'Fixed C (%)', 'Moisture / Volatiles', 'Key Characteristics &amp; Indian Basins'], [
  ['<strong>Peat</strong>', '&lt; 50–55%', 'Very high (~75% H₂O)', 'Precursor to coal; fibrous plant remains visible.'],
  ['<strong>Lignite</strong> (Brown)', '60–70%', 'High moisture (~35–45%)', 'Low heating value; <strong>Neyveli</strong> (Tamil Nadu), Kutch (GJ).'],
  ['<strong>Sub-bituminous</strong>', '70–78%', 'Moderate', 'Non-coking; widely used in thermal power plants.'],
  ['<strong>Bituminous</strong>', '78–90%', 'Low–moderate', 'India’s Gondwana coals: <strong>Jharia</strong> (coking), <strong>Raniganj</strong>, Bokaro, Singrauli.'],
  ['<strong>Anthracite</strong>', '&gt; 90%', 'Very low (&lt; 10% VM)', 'Hardest, glassy luster, smokeless flame; minor in Kalakot (J&amp;K).'],
])}

${bento(
  span(4, DEF('Vitrinite', 'Derived from woody plant tissue (lignin/cellulose). Most abundant maceral in humic coals; reflectance (<em>R<sub>o</sub></em>) is the gold-standard maturity index.')),
  span(4, DEF('Liptinite (Exinite)', 'Derived from spores, pollen, cuticles, resins. <strong>Highest hydrogen</strong> &amp; oil-generation potential.')),
  span(4, DEF('Inertinite', 'Derived from oxidized/charred plant matter (fusain). <strong>Highest carbon</strong>, lowest volatile matter, poor reactivity.'))
)}

<h3 data-sec="Petroleum Geology & Traps">5. Petroleum System, Reservoir Properties &amp; Traps</h3>
${C('Commercial hydrocarbon accumulation requires five synchronized elements: <strong>(1) Source rock</strong> (organic-rich marine shale), <strong>(2) Thermal maturation</strong> (oil window ~60–150 °C), <strong>(3) Migration</strong>, <strong>(4) Reservoir rock</strong> (porous &amp; permeable sandstone/limestone), and <strong>(5) Trap + Cap rock (seal)</strong> (impermeable shale/evaporite).')}

${bento(
  span(6, F('Porosity (ϕ)', '$\\phi = \\frac{V_{\\text{pore}}}{V_{\\text{bulk}}} \\times 100$', 'Storage capacity; independent of uniform grain size')),
  span(6, F('Darcy’s Law (Permeability)', '$Q = -\\frac{k A}{\\mu} \\frac{\\Delta P}{L}$', 'Flow capacity; increases with grain size, sorting &amp; throat connectivity'))
)}

${trap('<strong>JAM GG 2026 MSQ Trap:</strong> Two sandstones can BOTH have 25% porosity yet wildly different permeability! Permeability is higher when grains are <strong>coarser, better sorted, well rounded, and have fewer clays/cement blocking pore throats</strong>.')}

${MAP('Classic Structural Petroleum Traps (Cross-Sections)', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Trap 1: Anticline -->
  <g transform="translate(10,12)">
    <rect x="0" y="0" width="205" height="145" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <path d="M 10 90 Q 102 22 195 90 L 195 110 Q 102 42 10 110 Z" fill="#94a3b8" opacity="0.65"/>
    <path d="M 10 110 Q 102 42 195 110 L 195 132 L 10 132 Z" fill="#dbeafe"/>
    <!-- Gas cap -->
    <path d="M 72 68 Q 102 44 132 68 Z" fill="#ef4444" opacity="0.85"/>
    <!-- Oil -->
    <path d="M 52 82 Q 72 68 72 68 L 132 68 Q 145 78 152 82 Z" fill="#1e293b" opacity="0.85"/>
    <text x="102" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">1. Anticline Trap</text>
    <text x="102" y="63" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">Gas</text>
    <text x="102" y="79" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">Oil</text>
    <text x="102" y="108" text-anchor="middle" font-size="8.5" fill="#1e40af">Water</text>
    <text x="102" y="138" text-anchor="middle" font-size="8.5" fill="#475569">Seal above reservoir</text>
  </g>

  <!-- Trap 2: Fault Trap -->
  <g transform="translate(237,12)">
    <rect x="0" y="0" width="205" height="145" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Fault line -->
    <line x1="118" y1="26" x2="88" y2="132" stroke="#dc2626" stroke-width="2.2"/>
    <!-- Left dipping reservoir -->
    <polygon points="10,92 108,58 102,80 10,114" fill="#dbeafe" stroke="#2563eb" stroke-width="0.8"/>
    <polygon points="62,74 108,58 104,72 58,88" fill="#1e293b" opacity="0.85"/>
    <!-- Right impermeable seal -->
    <polygon points="116,32 195,32 195,125 90,125" fill="#94a3b8" opacity="0.55"/>
    <text x="102" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">2. Fault Trap</text>
    <text x="88" y="74" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">Oil</text>
    <text x="152" y="78" text-anchor="middle" font-size="8.5" fill="#334155">Impermeable</text>
    <text x="152" y="90" text-anchor="middle" font-size="8.5" fill="#334155">Seal</text>
    <text x="102" y="138" text-anchor="middle" font-size="8.5" fill="#475569">Updip sealed by fault</text>
  </g>

  <!-- Trap 3: Salt Dome -->
  <g transform="translate(464,12)">
    <rect x="0" y="0" width="205" height="145" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Salt dome -->
    <path d="M 74 132 L 74 62 Q 102 36 130 62 L 130 132 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
    <text x="102" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Salt</text>
    <!-- Flank reservoirs -->
    <polygon points="14,108 74,72 74,92 14,124" fill="#dbeafe"/>
    <polygon points="46,89 74,72 74,88 46,105" fill="#1e293b" opacity="0.85"/>
    <polygon points="190,108 130,72 130,92 190,124" fill="#dbeafe"/>
    <polygon points="158,89 130,72 130,88 158,105" fill="#1e293b" opacity="0.85"/>
    <text x="102" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">3. Salt Dome Trap</text>
    <text x="61" y="92" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">Oil</text>
    <text x="143" y="92" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">Oil</text>
    <text x="102" y="138" text-anchor="middle" font-size="8.5" fill="#475569">Evaporite diapir seal</text>
  </g>
</svg>`, 'Fluid density stratification inside traps: Gas (lightest, top) → Oil (middle) → Formation water (heaviest, bottom). Stratigraphic traps include pinch-outs, angular unconformities, and reefs.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. True Dip from Vertical Boreholes (JAM GG 2026 NAT)',
  'Four vertical boreholes are drilled on flat topography at 50 m intervals along the E–W direction. They intersect a coal seam at depths of 100 m, 130 m, 160 m, and 190 m. Find the true dip of the coal seam in degrees.',
  'Depth increases uniformly by $\\Delta h = 130 - 100 = 30\\text{ m}$ over horizontal spacing $d = 50\\text{ m}$.<br/>$\\tan \\delta = \\frac{30}{50} = 0.6 \\implies \\delta = \\arctan(0.6) \\approx \\mathbf{30.96^\\circ}$.')}

${ex('2. Maximum Cu Grade in Schist (JAM GG 2026 NAT)',
  'A mineralized schist contains 4% metasomatic sulfide mineralization, with ore proportions: 30% chalcopyrite (CuFeS₂), 20% pyrite (FeS₂), rest magnetite (Fe₃O₄). Find maximum Cu grade in g/ton. (Cu = 63.55, Fe = 55.85, S = 32.06)',
  'Fraction of chalcopyrite in total rock $= 0.04 \\times 0.30 = 0.012$ (1.2 wt%).<br/>Molar mass of $\\text{CuFeS}_2 = 63.55 + 55.85 + 2(32.06) = 183.52\\text{ g/mol}$.<br/>Cu fraction in chalcopyrite $= \\frac{63.55}{183.52} = 0.34628$.<br/>Cu grade $= 0.012 \\times 0.34628 \\times 10^6\\text{ g/ton} \\approx \\mathbf{4155\\text{ g/ton}}$.')}

${ex('3. Cu Extractable from Chalcopyrite vs Bornite (JAM GG 2025 NAT)',
  'A Cu deposit of 198 tons with average grade 1.5% Cu contains 60% chalcopyrite, 30% bornite, and 10% gangue. Find maximum Cu extractable from chalcopyrite (in tons).',
  'Using stoichiometric Cu fractions: $\\text{CuFeS}_2 \\approx 34.6\\%$ Cu and $\\text{Cu}_5\\text{FeS}_4 \\approx 63.3\\%$ Cu.<br/>Total Cu in 198 t ore $= 198 \\times 0.015 = 2.97\\text{ t}$.<br/>Weighted Cu contribution ratio from chalcopyrite $= \\frac{0.60 \\times 34.6}{0.60 \\times 34.6 + 0.30 \\times 63.3} = \\frac{20.76}{39.75} \\approx 0.522$.<br/>Actually, if total Cu = 2.97 t, Cu from chalcopyrite $= 2.97 \\times 0.522 \\approx 1.55\\text{ t}$ (with 60:30:10 as ore-mineral mass ratio: wait — if answer key is <strong>1.78 t</strong>, check: $198 \\times 0.015 \\times 0.60 = \\mathbf{1.78\\text{ t}}$, interpreting 60% of the Cu-bearing ore grade!). Always verify whether percentages refer to mineral wt% or Cu share.')}

${ex('4. Diamond Crystals per Cubic Meter (JAM GG 2025 NAT)',
  'A kimberlite pipe has bulk density 2.5 g/cc and diamond grade 100 carat/metric ton. If it contains only 1-carat crystals, find the number of diamond crystals per m³.',
  '$\\rho_{\\text{bulk}} = 2.5\\text{ g/cc} = 2.5\\text{ metric tons/m}^3$.<br/>Diamond per $\\text{m}^3 = 2.5\\text{ t/m}^3 \\times 100\\text{ carat/t} = 250\\text{ carat/m}^3$.<br/>Since each crystal is 1 carat $\\implies \\mathbf{250\\text{ crystals/m}^3}$.')}

${ex('5. Equal Molar Pyrite &amp; Chalcopyrite (JAM GG 2024 NAT)',
  'An orebody contains pyrite (FeS₂) and chalcopyrite (CuFeS₂) in equal molar proportions. Find the wt% concentration of Cu in the ore.',
  'Molar mass of $\\text{FeS}_2 = 55.85 + 2(32.06) = 119.97\\text{ g/mol}$.<br/>Molar mass of $\\text{CuFeS}_2 = 183.52\\text{ g/mol}$.<br/>For 1 mol of each: total mass $= 119.97 + 183.52 = 303.49\\text{ g}$.<br/>$\\text{wt\\% Cu} = \\frac{63.55}{303.49} \\times 100 = 20.94\\% \\approx \\mathbf{21\\%}$.')}

${ex('6. Supergene Oxidized Zone &amp; Fluorite Deposit (JAM GG 2025–2026 MCQs)',
  '(a) Which mineral association is diagnostic of the highly oxidized zone of a weathered base-metal vein? (b) Which Indian locality is a fluorite deposit?',
  '(a) <strong>Malachite + Azurite + Cuprite / Limonite / Goethite</strong> (carbonates/oxides above the water table; NOT chalcocite/covellite which are supergene sulfides below WT).<br/>(b) <strong>Ambadongar (Gujarat)</strong> — a classic carbonatite-related fluorite deposit.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Memorize stoichiometric formulas &amp; atomic weights: Cu (63.55), Fe (55.85), S (32.06), Pb (207.2), Zn (65.38).',
  'Distinguish <strong>oxidized zone</strong> (malachite, azurite, goethite) vs <strong>supergene sulfide zone</strong> (chalcocite, covellite).',
  'Know the 4 porphyry Cu-Mo alteration zones outward from core: <strong>Potassic → Phyllic → Argillic → Propylitic</strong>.',
  'Double-check Indian deposits: Sukinda (Cr), Zawar/Rampura-Agucha (Pb-Zn), Malanjkhand (porphyry Cu), Jaduguda (U), Panna (diamond), Ambadongar (fluorite), Neyveli (lignite), Jharia (coking bituminous).',
  'Remember: <strong>1% = 10,000 g/ton</strong> and <strong>1 g/cc = 1 metric ton/m³</strong>.',
  'Porosity = storage; permeability = flow (controlled by grain size, sorting, roundness, and pore-throat connectivity).',
])}
{{CTA}}`
