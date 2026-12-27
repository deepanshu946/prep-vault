import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Air, water, solid, e-waste & radioactive pollution, greenhouse effect, ozone depletion, and forest conservation — NCERT Class 12 Ch. 16 distilled for NEET UG.',
  refs: ['NCERT Biology Class 12, Ch. 16 (Environmental Issues)', 'NEET UG PYQs (2017–2025)'],
  scope: 'Air pollution (ESP, scrubber, catalytic converter, CNG, Euro norms), water pollution (BOD, DO sag, algal bloom, biomagnification, eutrophication, FOAM, EcoSan), solid/e-waste/radioactive waste, greenhouse effect & global warming, ozone depletion (DU, UV-B, Montreal Protocol), deforestation (JFM, Chipko, Bishnoi)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '11 (2017–2025)'],
  ['Weightage', '1–2 Qs / yr (4–8 marks)'],
  ['Focus', 'Pollution (6) · Ozone & GHE (5)'],
  ['Traps', 'ESP vs scrubber · secondary pollutants · CFC/Cl catalyst'],
])}

${MAP('Big-Picture Concept Map — Environmental Issues', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ei-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#64748b"/></marker>
  </defs>
  <rect x="260" y="8" width="160" height="32" rx="6" fill="#0f766e"/>
  <text x="340" y="29" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">Environmental Issues</text>
  <line x1="340" y1="40" x2="340" y2="56" stroke="#64748b" stroke-width="1.3"/>
  <line x1="65" y1="56" x2="615" y2="56" stroke="#64748b" stroke-width="1.3"/>
  <line x1="65" y1="56" x2="65" y2="70" stroke="#64748b" stroke-width="1.3" marker-end="url(#ei-arr)"/>
  <line x1="202" y1="56" x2="202" y2="70" stroke="#64748b" stroke-width="1.3" marker-end="url(#ei-arr)"/>
  <line x1="340" y1="56" x2="340" y2="70" stroke="#64748b" stroke-width="1.3" marker-end="url(#ei-arr)"/>
  <line x1="478" y1="56" x2="478" y2="70" stroke="#64748b" stroke-width="1.3" marker-end="url(#ei-arr)"/>
  <line x1="615" y1="56" x2="615" y2="70" stroke="#64748b" stroke-width="1.3" marker-end="url(#ei-arr)"/>

  <rect x="8" y="72" width="114" height="72" rx="6" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.2"/>
  <text x="65" y="90" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">Air &amp; Noise</text>
  <text x="65" y="106" text-anchor="middle" fill="#334155" font-size="9">ESP (99% PM)</text>
  <text x="65" y="120" text-anchor="middle" fill="#334155" font-size="9">Scrubber (SO₂)</text>
  <text x="65" y="134" text-anchor="middle" fill="#334155" font-size="9">CNG · Euro Norms</text>

  <rect x="145" y="72" width="114" height="72" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.2"/>
  <text x="202" y="90" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">Water Pollution</text>
  <text x="202" y="106" text-anchor="middle" fill="#334155" font-size="9">BOD vs DO sag</text>
  <text x="202" y="120" text-anchor="middle" fill="#334155" font-size="9">Biomagnification</text>
  <text x="202" y="134" text-anchor="middle" fill="#334155" font-size="9">Eutrophication · FOAM</text>

  <rect x="283" y="72" width="114" height="72" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="340" y="90" text-anchor="middle" fill="#a16207" font-size="10.5" font-weight="700">Waste Mgmt</text>
  <text x="340" y="106" text-anchor="middle" fill="#334155" font-size="9">Sanitary Landfill</text>
  <text x="340" y="120" text-anchor="middle" fill="#334155" font-size="9">Polyblend · E-waste</text>
  <text x="340" y="134" text-anchor="middle" fill="#334155" font-size="9">Radioactive (500 m)</text>

  <rect x="421" y="72" width="114" height="72" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.2"/>
  <text x="478" y="90" text-anchor="middle" fill="#be123c" font-size="10.5" font-weight="700">Atmosphere</text>
  <text x="478" y="106" text-anchor="middle" fill="#334155" font-size="9">GHE (CO₂ 60%)</text>
  <text x="478" y="120" text-anchor="middle" fill="#334155" font-size="9">Ozone (DU · UV-B)</text>
  <text x="478" y="134" text-anchor="middle" fill="#334155" font-size="9">Montreal (1987)</text>

  <rect x="558" y="72" width="114" height="72" rx="6" fill="#f0fdf4" stroke="#15803d" stroke-width="1.2"/>
  <text x="615" y="90" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">Deforestation</text>
  <text x="615" y="106" text-anchor="middle" fill="#334155" font-size="9">Jhum cultivation</text>
  <text x="615" y="120" text-anchor="middle" fill="#334155" font-size="9">Bishnoi (1731)</text>
  <text x="615" y="134" text-anchor="middle" fill="#334155" font-size="9">Chipko · JFM</text>
</svg>`, 'All 5 high-yield pillars of NCERT Class 12 Chapter 16 — Environmental Issues.')}

<h3 data-sec="Air Pollution &amp; Control">1. Air Pollution &amp; Control Devices</h3>
${C('Air pollutants harm respiratory health, reduce crop yields, and cause premature death of plants. The <strong>Air (Prevention and Control of Pollution) Act</strong> came into force in <strong>1981</strong> and was amended in <strong>1987</strong> to include <strong>noise</strong> as an air pollutant. <strong>Particulate matter (PM 2.5)</strong> — size $\\le 2.5\\ \\mu\\text{m}$ in diameter — is the most dangerous because it lodges deep into the lungs (CPCB).')}

${VS(
  'Electrostatic Precipitator (ESP)',
  ['Removes <strong>&gt; 99% particulate matter</strong> from thermal power plant exhaust', 'Uses electrode wires maintained at several thousand volts to produce a <strong>corona</strong> releasing electrons', 'Electrons attach to dust particles (negative charge) → collected by grounded plates', 'Gas velocity between plates must be <strong>low enough</strong> to allow dust to fall'],
  'Scrubber',
  ['Removes harmful <strong>gases</strong> such as <strong>SO₂</strong> (sulphur dioxide)', 'Exhaust passes through a spray of <strong>water or lime</strong>', 'Does <strong>NOT</strong> use electric wires or corona discharge', 'Cannot efficiently remove ultra-fine <strong>PM 2.5</strong> particulate matter']
)}

<div style="margin:8px 0">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="4" y="4" width="672" height="147" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="23" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Electrostatic Precipitator (ESP) — Thermal Power Plant</text>
  <!-- Inlet -->
  <path d="M25,65 L125,65 L125,115 L25,115" fill="#e2e8f0" stroke="#64748b" stroke-width="1.3"/>
  <text x="72" y="86" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">Dirty Air</text>
  <text x="72" y="99" text-anchor="middle" fill="#64748b" font-size="8.5">(dust + gas)</text>
  <line x1="95" y1="90" x2="132" y2="90" stroke="#475569" stroke-width="1.6" marker-end="url(#ei-arr)"/>
  <!-- Chamber -->
  <rect x="125" y="42" width="430" height="90" fill="#fff" stroke="#475569" stroke-width="1.5"/>
  <!-- High voltage wires -->
  <line x1="175" y1="50" x2="175" y2="124" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="255" y1="50" x2="255" y2="124" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="335" y1="50" x2="335" y2="124" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="415" y1="50" x2="415" y2="124" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="495" y1="50" x2="495" y2="124" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="335" y="37" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="600">High-Voltage Discharge Corona (− electrons)</text>
  <!-- Grounded plates -->
  <rect x="208" y="46" width="12" height="72" fill="#0f766e" opacity="0.85"/>
  <rect x="288" y="46" width="12" height="72" fill="#0f766e" opacity="0.85"/>
  <rect x="368" y="46" width="12" height="72" fill="#0f766e" opacity="0.85"/>
  <rect x="448" y="46" width="12" height="72" fill="#0f766e" opacity="0.85"/>
  <!-- Dust particles -->
  <circle cx="195" cy="70" r="3" fill="#64748b"/>
  <circle cx="275" cy="88" r="3" fill="#64748b"/>
  <circle cx="355" cy="68" r="3" fill="#64748b"/>
  <circle cx="435" cy="95" r="3" fill="#64748b"/>
  <text x="214" y="138" text-anchor="middle" fill="#0f766e" font-size="8.5" font-weight="700">Grounded Collection Plates (+)</text>
  <text x="454" y="138" text-anchor="middle" fill="#475569" font-size="8.5">Negatively charged dust settles</text>
  <!-- Outlet -->
  <path d="M555,65 L655,65 L655,115 L555,115" fill="#ecfdf5" stroke="#15803d" stroke-width="1.3"/>
  <text x="605" y="86" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">Clean Air</text>
  <text x="605" y="99" text-anchor="middle" fill="#166534" font-size="8.5">&gt;99% PM removed</text>
</svg>
</div>

${bento(
  span(6, F('Catalytic Converter', '\\text{HC} \\to \\text{CO}_2 + \\text{H}_2\\text{O}', 'Pt-Pd-Rh catalysts; also CO → CO₂ and NOₓ → N₂. Requires <strong>unleaded petrol</strong> (lead inactivates catalyst).')),
  span(6, F('Primary vs Secondary', '\\text{PAN, O}_3, \\text{HNO}_3', 'Primary: emitted directly (CO, SO₂, NO). Secondary: formed in air (ozone, PAN, smog).'))
)}

${T(['Measure / Norm', 'Key NCERT Facts &amp; Exam Value'], [
  ['<strong>CNG in Delhi</strong>', 'Supreme Court order: all buses converted to CNG by <strong>end of 2002</strong>. CNG burns <strong>more efficiently</strong> than petrol/diesel, is <strong>cheaper</strong>, cannot be <strong>siphoned off</strong> by thieves, and cannot be <strong>adulterated</strong>.'],
  ['<strong>Euro III Norms</strong>', 'Sulphur controlled at <strong>350 ppm in diesel</strong> and <strong>150 ppm in petrol</strong>; aromatic hydrocarbons at <strong>42%</strong> of fuel.'],
  ['<strong>Noise Pollution</strong>', 'Sound ≥ <strong>150 dB</strong> (jet takeoff / rocket) can damage eardrums permanently. Air Act 1981 amended in <strong>1987</strong> to include noise.'],
  ['<strong>Control of Vehicles</strong>', 'Use of catalytic converters, unleaded petrol, low-sulphur fuel, and phasing out old vehicles.'],
])}

${trap('<strong>NEET 2022 &amp; 2023 PYQ Trap:</strong> An ESP removes <strong>particulate matter</strong> (NOT ionising radiations). A <strong>scrubber</strong> uses water/lime spray to remove gases like SO₂ (it does NOT use electric wires).')}

<h3 data-sec="Water Pollution &amp; BOD">2. Water Pollution, BOD &amp; Biomagnification</h3>
${C('The <strong>Water (Prevention and Control of Pollution) Act</strong> was enacted in <strong>1974</strong>. Domestic sewage contains only <strong>0.1% impurities</strong> (suspended solids, colloidal material, dissolved materials), yet this makes it unfit for human use. <strong>BOD (Biochemical Oxygen Demand)</strong> measures the oxygen required by aerobic decomposers to break down organic matter in sewage.')}

<div style="margin:8px 0">
<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="4" y="4" width="672" height="157" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="22" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Effect of Sewage Discharge on BOD &amp; Dissolved Oxygen (DO)</text>
  <!-- Axes -->
  <line x1="70" y1="132" x2="620" y2="132" stroke="#334155" stroke-width="1.4"/>
  <line x1="70" y1="36" x2="70" y2="132" stroke="#334155" stroke-width="1.4"/>
  <text x="345" y="152" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Direction of Flow (Distance Downstream) →</text>
  <text x="26" y="84" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600" transform="rotate(-90 26 84)">Concentration</text>
  <!-- Sewage Discharge line -->
  <line x1="175" y1="38" x2="175" y2="132" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="175" y="34" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="700">Sewage Discharge</text>
  <!-- BOD curve (red) -->
  <path d="M80,118 L175,118 C195,118 205,46 250,46 C310,46 370,108 480,116 L600,118" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="255" y="42" fill="#dc2626" font-size="9.5" font-weight="700">BOD (↑ sharply)</text>
  <!-- DO curve (blue) -->
  <path d="M80,52 L175,52 C195,52 215,120 275,120 C340,120 400,62 500,54 L600,52" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="275" y="114" fill="#2563eb" font-size="9.5" font-weight="700">DO sag (fish mortality)</text>
  <!-- Recovery label -->
  <text x="530" y="46" text-anchor="middle" fill="#15803d" font-size="9" font-weight="700">Recovery Zone</text>
  <text x="530" y="108" text-anchor="middle" fill="#64748b" font-size="8.5">Clean water organisms</text>
  <text x="530" y="119" text-anchor="middle" fill="#64748b" font-size="8.5">reappear</text>
</svg>
</div>

${bento(
  span(6, F('Algal Bloom &amp; Eutrophication', '\\text{N, P} \\uparrow \\implies \\text{Algal bloom}', '<em>Eichhornia crassipes</em> (water hyacinth) = <strong>Terror of Bengal</strong>. Cultural/accelerated eutrophication is human-induced aging of lakes.')),
  span(6, F('Biomagnification', '\\text{DDT}:\\ 0.003\\text{ ppb} \\to 25\\text{ ppm}', 'Accumulation of non-biodegradable toxicants (<strong>DDT, Hg</strong>) at successive trophic levels. Causes thinning of bird eggshells.'))
)}

<div style="margin:8px 0">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="4" y="4" width="672" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="22" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Biomagnification of DDT in an Aquatic Food Chain</text>
  <!-- Step 1 -->
  <rect x="20" y="88" width="108" height="44" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="74" y="107" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">Water</text>
  <text x="74" y="122" text-anchor="middle" fill="#1e3a8a" font-size="9">0.003 ppb</text>
  <line x1="128" y1="110" x2="148" y2="110" stroke="#475569" stroke-width="1.4" marker-end="url(#ei-arr)"/>
  <!-- Step 2 -->
  <rect x="150" y="78" width="110" height="54" rx="5" fill="#bfdbfe" stroke="#2563eb"/>
  <text x="205" y="101" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">Zooplankton</text>
  <text x="205" y="117" text-anchor="middle" fill="#1e3a8a" font-size="9">0.04 ppm</text>
  <line x1="260" y1="105" x2="280" y2="105" stroke="#475569" stroke-width="1.4" marker-end="url(#ei-arr)"/>
  <!-- Step 3 -->
  <rect x="282" y="66" width="110" height="66" rx="5" fill="#fde68a" stroke="#ca8a04"/>
  <text x="337" y="94" text-anchor="middle" fill="#92400e" font-size="10" font-weight="700">Small Fish</text>
  <text x="337" y="110" text-anchor="middle" fill="#78350f" font-size="9">0.5 ppm</text>
  <line x1="392" y1="99" x2="412" y2="99" stroke="#475569" stroke-width="1.4" marker-end="url(#ei-arr)"/>
  <!-- Step 4 -->
  <rect x="414" y="52" width="110" height="80" rx="5" fill="#fdba74" stroke="#ea580c"/>
  <text x="469" y="88" text-anchor="middle" fill="#9a3412" font-size="10" font-weight="700">Large Fish</text>
  <text x="469" y="104" text-anchor="middle" fill="#7c2d12" font-size="9">2 ppm</text>
  <line x1="524" y1="92" x2="544" y2="92" stroke="#475569" stroke-width="1.4" marker-end="url(#ei-arr)"/>
  <!-- Step 5 -->
  <rect x="546" y="34" width="114" height="98" rx="5" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <text x="603" y="76" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">Fish-eating Birds</text>
  <text x="603" y="93" text-anchor="middle" fill="#7f1d1d" font-size="10" font-weight="700">25 ppm</text>
  <text x="603" y="112" text-anchor="middle" fill="#991b1b" font-size="8">Eggshell thinning</text>
</svg>
</div>

${NCERT('<strong>FOAM (Friends of the Arcata Marsh)</strong> in California uses integrated wastewater treatment: Stage 1 (conventional sedimentation, filtering, chlorine) + Stage 2 (6 connected marshes spanning 60 hectares with plants, algae, fungi &amp; bacteria to absorb heavy metals). <strong>EcoSan toilets</strong> (Kerala &amp; Sri Lanka) recycle human excreta into natural fertiliser without water.')}

<h3 data-sec="Solid, E-waste &amp; Radioactive Waste">3. Solid Waste, E-waste &amp; Radioactive Waste</h3>
${T(['Waste Category', 'NCERT Solution / Key Fact'], [
  ['<strong>Municipal Solid Waste</strong>', 'Open dumps replaced by <strong>sanitary landfills</strong> (wastes compacted &amp; covered with dirt daily).'],
  ['<strong>Polyblend (Bengaluru)</strong>', '<strong>Ahmed Khan</strong> developed <strong>Polyblend</strong> (fine powder of recycled modified plastic) mixed with <strong>bitumen</strong> to lay roads — increased water-repellent property &amp; road life by 3×.'],
  ['<strong>Integrated Organic Farming</strong>', '<strong>Ramesh Chandra Dagar</strong> (Sonipat, Haryana) — cyclical, zero-waste procedure (bee-keeping, dairy, water harvesting, composting, agriculture).'],
  ['<strong>Electronic Waste (E-waste)</strong>', 'Irreparable computers &amp; electronic goods. Over <strong>half</strong> generated in developed world is exported to developing countries (China, India, Pakistan) where metals (Cu, Fe, Si, Ni, Au) are recovered manually.'],
  ['<strong>Radioactive Waste</strong>', 'Accidents: <strong>Three Mile Island</strong> &amp; <strong>Chernobyl</strong>. Safe disposal: pre-treated, stored in <strong>shielded containers</strong>, buried <strong>500 m deep</strong> below Earth’s surface.'],
])}

<h3 data-sec="Greenhouse Effect &amp; Global Warming">4. Greenhouse Effect &amp; Global Warming</h3>
${C('The <strong>greenhouse effect</strong> is a natural phenomenon that keeps Earth’s average temperature at <strong>15°C</strong> instead of a frigid <strong>−18°C</strong>. Over the past century, Earth’s temperature rose by <strong>0.6°C</strong>, mostly during the last three decades — causing odd climatic changes like the <strong>El Niño effect</strong> and melting of polar ice caps.')}

<div style="margin:8px 0">
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="4" y="4" width="672" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="22" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Relative Contribution of Greenhouse Gases to Total Global Warming (NCERT)</text>
  <!-- Stacked horizontal bar chart (clean & zero overlap) -->
  <rect x="40" y="48" width="360" height="44" rx="4" fill="#ef4444"/>
  <text x="220" y="68" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">CO₂ — 60%</text>
  <text x="220" y="83" text-anchor="middle" fill="#fee2e2" font-size="8.5">Fossil fuels, deforestation</text>

  <rect x="402" y="48" width="120" height="44" rx="4" fill="#f97316"/>
  <text x="462" y="68" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">CH₄ — 20%</text>
  <text x="462" y="83" text-anchor="middle" fill="#ffedd5" font-size="8.5">Paddy, cattle</text>

  <rect x="524" y="48" width="84" height="44" rx="4" fill="#eab308"/>
  <text x="566" y="68" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">CFCs 14%</text>
  <text x="566" y="83" text-anchor="middle" fill="#422006" font-size="8">Coolants</text>

  <rect x="610" y="48" width="36" height="44" rx="4" fill="#3b82f6"/>
  <text x="628" y="68" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">N₂O</text>
  <text x="628" y="82" text-anchor="middle" fill="#dbeafe" font-size="8">6%</text>

  <!-- Summary note -->
  <text x="340" y="116" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Major pair responsible for Greenhouse Effect: CO₂ &amp; CH₄ (80% combined) — NEET 2019 PYQ</text>
  <text x="340" y="132" text-anchor="middle" fill="#64748b" font-size="8.5">Without Greenhouse Effect: −18°C  |  Current avg with GHE: +15°C  |  Past century rise: +0.6°C</text>
</svg>
</div>

<h3 data-sec="Ozone Depletion">5. Stratospheric Ozone Depletion</h3>
${C('<strong>Good ozone</strong> in the <strong>stratosphere</strong> absorbs harmful <strong>UV-B radiation</strong>. <strong>Bad ozone</strong> in the <strong>troposphere</strong> harms plants and animals. Thickness of the ozone column is measured in <strong>Dobson Units (DU)</strong>. Chlorine atoms (<strong>Cl</strong>) released from <strong>CFCs</strong> by UV light act as catalysts to degrade ozone into molecular oxygen (O₂).')}

<div style="margin:8px 0">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="4" y="4" width="672" height="112" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="340" y="23" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">Stratospheric Ozone Depletion Cycle (CFCs + UV-B)</text>
  <rect x="26" y="42" width="128" height="54" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="90" y="65" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">CFCs</text>
  <text x="90" y="81" text-anchor="middle" fill="#475569" font-size="8.5">(Refrigerators / ACs)</text>
  <line x1="154" y1="69" x2="188" y2="69" stroke="#dc2626" stroke-width="1.6" marker-end="url(#ei-arr)"/>
  <text x="171" y="60" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="700">UV rays</text>

  <rect x="190" y="42" width="128" height="54" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="254" y="65" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">Cl• (Catalyst)</text>
  <text x="254" y="81" text-anchor="middle" fill="#7f1d1d" font-size="8.5">Free chlorine atom</text>
  <line x1="318" y1="69" x2="352" y2="69" stroke="#475569" stroke-width="1.6" marker-end="url(#ei-arr)"/>
  <text x="335" y="60" text-anchor="middle" fill="#334155" font-size="8.5" font-weight="700">+ O₃</text>

  <rect x="354" y="42" width="140" height="54" rx="6" fill="#fff" stroke="#0f766e" stroke-width="1.3"/>
  <text x="424" y="65" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">O₂ + ClO•</text>
  <text x="424" y="81" text-anchor="middle" fill="#334155" font-size="8.5">Cl is NOT consumed</text>
  <line x1="494" y1="69" x2="528" y2="69" stroke="#475569" stroke-width="1.6" marker-end="url(#ei-arr)"/>

  <rect x="530" y="42" width="124" height="54" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="592" y="65" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">Ozone Hole</text>
  <text x="592" y="81" text-anchor="middle" fill="#78350f" font-size="8.5">Antarctica (Aug–Oct)</text>
</svg>
</div>

${bento(
  span(6, F('Montreal Protocol', '1987\\text{ (eff. 1989)}', 'Signed in Montreal, Canada to control emission of <strong>CFCs</strong> and ozone-depleting substances.')),
  span(6, F('World Ozone Day', '16\\text{ September}', '<strong>Snow-blindness</strong>: high dose of <strong>UV-B</strong> causes inflammation of the <strong>cornea</strong>.'))
)}

<h3 data-sec="Deforestation &amp; Conservation">6. Deforestation &amp; Forest Conservation</h3>
${T(['Topic / Movement', 'Key NCERT Facts &amp; Year'], [
  ['<strong>Global / India Forest Loss</strong>', '<strong>40%</strong> forests lost in tropics vs <strong>1%</strong> in temperate region. India’s forest cover fell from <strong>30%</strong> (early 20th c.) to <strong>21.54%</strong>. National Forest Policy (1988) recommends <strong>33%</strong> plains, <strong>67%</strong> hills.'],
  ['<strong>Jhum Cultivation</strong>', 'Also called <strong>slash and burn agriculture</strong> in North-East India. Trees are felled, burned, ash used as fertiliser, land farmed, then left fallow.'],
  ['<strong>Amrita Devi Bishnoi (1731)</strong>', 'Jodhpur, Rajasthan — sacrificed life with 363 Bishnois to protect <strong>Khejri trees</strong>. Amrita Devi Bishnoi Wildlife Protection Award instituted by Govt. of India.'],
  ['<strong>Chipko Movement (1974)</strong>', '<strong>Garhwal Himalayas</strong> — local women hugged trees to prevent cutting by contractors.'],
  ['<strong>Joint Forest Management (JFM)</strong>', 'Introduced by Govt. of India in <strong>1980s</strong> to work closely with local communities for protecting &amp; managing forests in return for forest products.'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2023 — ESP Statement Type',
  'Statement I: Electrostatic precipitator is most widely used in thermal power plant. Statement II: Electrostatic precipitator in thermal power plant removes ionising radiations.',
  '<strong>Answer: Statement I is correct, Statement II is incorrect.</strong> ESP removes <strong>&gt;99% particulate matter</strong> (NOT ionising radiations).')}

${ex('2. NEET 2022 — Scrubber vs ESP',
  'Statement I: In a scrubber the exhaust from the thermal plant is passed through electric wires to charge dust particles. Statement II: PM 2.5 cannot be removed by scrubber but can be removed by an electrostatic precipitator.',
  '<strong>Answer: Statement I is incorrect, Statement II is correct.</strong> Scrubbers pass exhaust through a <strong>spray of water or lime</strong> to remove gases like SO₂ — they do NOT use electric wires.')}

${ex('3. NEET 2022 — CNG in Delhi',
  'The entire fleet of buses in Delhi were converted to CNG from diesel. Which statement is false? (Option: CNG is more expensive / burns less efficiently / can be adulterated / cannot be siphoned off)',
  '<strong>Answer:</strong> CNG is <strong>cheaper</strong>, burns <strong>most efficiently</strong>, cannot be siphoned off, and cannot be adulterated.')}

${ex('4. NEET 2020 — Snow-blindness',
  'Snow-blindness in Antarctic region is due to:',
  '<strong>Answer: Inflammation of cornea due to high dose of UV-B radiation.</strong> Caused by ozone depletion over Antarctica (late Aug – early Oct).')}

${ex('5. NEET 2019 — Greenhouse Gases &amp; Montreal Protocol',
  '(a) Which pair of gases is mainly responsible for greenhouse effect? (b) Which protocol aimed at reducing CFC emissions?',
  '<strong>Answer:</strong> (a) <strong>CO₂ (60%) and CH₄ (20%)</strong>. (b) <strong>Montreal Protocol (1987, effective 1989)</strong>.')}

${ex('6. NEET 2018 — Match &amp; Secondary Pollutant',
  'Match: (a) Eutrophication, (b) Sanitary landfill, (c) Snow blindness, (d) Jhum cultivation. Also: which is a secondary pollutant?',
  '<strong>Answer:</strong> (a) Nutrient enrichment, (b) Waste disposal, (c) UV-B radiation, (d) Deforestation. Secondary pollutant: <strong>O₃ / PAN</strong> (World Ozone Day = <strong>16 September</strong>; Cl acts as catalyst in ozone degradation).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<strong>Acts:</strong> Water Act <strong>1974</strong> · Air Act <strong>1981</strong> (amended <strong>1987</strong> for noise) · Environment Protection Act <strong>1986</strong>.',
  '<strong>GHE percentages:</strong> CO₂ <strong>60%</strong> · CH₄ <strong>20%</strong> · CFCs <strong>14%</strong> · N₂O <strong>6%</strong>.',
  '<strong>DDT Biomagnification:</strong> Water 0.003 ppb → Zooplankton 0.04 ppm → Small fish 0.5 ppm → Large fish 2 ppm → Birds <strong>25 ppm</strong>.',
  '<strong>Ozone numbers:</strong> Dobson Units (DU) · Montreal Protocol <strong>1987 (eff. 1989)</strong> · World Ozone Day <strong>16 Sept</strong> · Catalyst = <strong>Cl</strong>.',
  '<strong>Conservation years:</strong> Bishnoi <strong>1731</strong> · Chipko <strong>1974</strong> · JFM <strong>1980s</strong> · National Forest Policy <strong>1988</strong> (33% plains, 67% hills).',
])}
{{CTA}}`
