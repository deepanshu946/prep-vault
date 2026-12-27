import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of Photosynthesis in Higher Plants: early experiments, pigments, Z-scheme, chemiosmosis, Calvin (C3) & Hatch-Slack (C4) cycles, photorespiration, and Blackman’s law.',
  refs: ['NCERT Class 11 Biology — Chapter 13', 'NEET UG PYQs (2017–2025)'],
  scope: 'Early experiments, photosynthetic pigments & spectra, light reaction (PS II/I, cyclic & non-cyclic, photolysis), chemiosmotic hypothesis, C3 Calvin cycle, C4 Hatch-Slack / Kranz anatomy, C2 photorespiration, factors affecting photosynthesis',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '21 MCQs (~2–3 / year)'],
  ['Top Subtopic', 'Light Reaction (13 / 21)'],
  ['Core Focus', 'Z-scheme, RuBisCO, ATP/NADPH math, C3 vs C4'],
  ['Classic Traps', 'P680 vs P700, C4 mesophyll vs bundle sheath, 1 CO2 vs 1 glucose'],
])}

${MAP(
  'Big-Picture Architecture of Photosynthesis',
  `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="ph-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <rect x="12" y="20" width="150" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="87" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">LIGHT REACTION</text>
    <text x="87" y="61" text-anchor="middle" font-size="10" fill="#334155">Grana / Thylakoid</text>
    <text x="87" y="76" text-anchor="middle" font-size="10" fill="#334155">H₂O → O₂ + H⁺ + e⁻</text>
    <text x="87" y="92" text-anchor="middle" font-size="10" font-weight="600" fill="#1d4ed8">PS II (P680) + PS I (P700)</text>

    <line x1="162" y1="63" x2="210" y2="63" stroke="#2563eb" stroke-width="2" marker-end="url(#ph-arr)"/>
    <text x="186" y="54" text-anchor="middle" font-size="9" font-weight="600" fill="#1d4ed8">ATP</text>
    <text x="186" y="78" text-anchor="middle" font-size="9" font-weight="600" fill="#1d4ed8">NADPH</text>

    <rect x="214" y="20" width="160" height="86" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <text x="294" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">DARK REACTION (C₃)</text>
    <text x="294" y="61" text-anchor="middle" font-size="10" fill="#334155">Chloroplast Stroma</text>
    <text x="294" y="76" text-anchor="middle" font-size="10" fill="#334155">CO₂ + RuBP → 3-PGA</text>
    <text x="294" y="92" text-anchor="middle" font-size="10" font-weight="600" fill="#15803d">RuBisCO → Glucose</text>

    <line x1="374" y1="45" x2="424" y2="35" stroke="#16a34a" stroke-width="1.5" marker-end="url(#ph-arr)"/>
    <line x1="374" y1="81" x2="424" y2="91" stroke="#dc2626" stroke-width="1.5" marker-end="url(#ph-arr)"/>

    <rect x="428" y="10" width="238" height="46" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
    <text x="547" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">C₄ PATHWAY (Kranz Anatomy)</text>
    <text x="547" y="46" text-anchor="middle" font-size="9.5" fill="#475569">PEPcase (mesophyll) → RuBisCO (bundle sheath)</text>

    <rect x="428" y="70" width="238" height="46" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
    <text x="547" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">C₂ PHOTORESPIRATION (Wasteful)</text>
    <text x="547" y="106" text-anchor="middle" font-size="9.5" fill="#475569">O₂ + RuBP → 3-PGA + Phosphoglycolate (C₃ only)</text>
  </svg>`,
  'Overall equation: 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6H₂O + 6O₂ (in presence of light & chlorophyll).'
)}

<h3 data-sec="Early Experiments">1. Early Experiments (Historical Milestones)</h3>
${TIMELINE([
  ['1770–74', 'Joseph Priestley', 'Bell jar experiment (mouse, candle, mint plant): plants restore to the air whatever breathing animals and burning candles remove (discovered O₂ role in 1774).'],
  ['1779', 'Jan Ingenhousz', 'Showed sunlight is essential for plants to purify air; green parts of aquatic plants (Hydrilla) release O₂ bubbles only in bright sunlight.'],
  ['1854', 'Julius von Sachs', 'Demonstrated that glucose is produced in green parts (chlorophyll in special bodies = chloroplasts) and stored as starch.'],
  ['1881', 'T. W. Engelmann', 'Used a prism to split light on Cladophora with aerobic bacteria: bacteria accumulated mainly in blue and red regions → first action spectrum of photosynthesis.'],
  ['1931', 'Cornelius van Niel', 'Studied purple & green sulphur bacteria: O₂ evolved comes from H₂O, not CO₂. Hydrogen donor in bacteria is H₂S (evolves S instead of O₂).'],
])}

${NCERT('In green plants, H₂O is the hydrogen donor and is oxidised to O₂. This was later confirmed using radioisotopic techniques (¹⁸O-labelled water).')}

<h3 data-sec="Pigments & Spectra">2. Photosynthetic Pigments &amp; Absorption / Action Spectra</h3>
${C('Chromatography of leaf pigments separates four distinct pigments. Chlorophyll <b>a</b> is the chief pigment; chlorophyll <b>b</b>, xanthophylls, and carotenoids are <b>accessory pigments</b> that absorb light at different wavelengths and protect chlorophyll <b>a</b> from <b>photo-oxidation</b>.')}

${T(
  ['Pigment', 'Colour on Chromatogram', 'Role', 'Absorption Peaks'],
  [
    ['<b>Chlorophyll a</b>', 'Bright or blue-green', 'Chief / primary pigment; forms reaction centre', 'Blue (~430 nm) &amp; Red (~660 nm)'],
    ['<b>Chlorophyll b</b>', 'Yellow-green', 'Accessory pigment; transfers energy to Chl a', 'Blue (~450 nm) &amp; Red (~645 nm)'],
    ['<b>Xanthophylls</b>', 'Yellow', 'Accessory pigment; prevents photo-oxidation', 'Blue-violet region'],
    ['<b>Carotenoids</b>', 'Yellow to yellow-orange', 'Accessory pigment; broadens spectrum &amp; photoprotection', 'Blue-violet (~400–500 nm)'],
  ]
)}

<div style="margin:8px 0;">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Axes -->
  <line x1="60" y1="150" x2="640" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="150" x2="60" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="350" y="176" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Wavelength of light (nm)</text>
  <text x="18" y="88" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155" transform="rotate(-90 18 88)">Absorbance / Rate</text>
  <!-- Wavelength ticks -->
  <text x="80" y="164" text-anchor="middle" font-size="9.5" fill="#475569">400</text>
  <text x="260" y="164" text-anchor="middle" font-size="9.5" fill="#475569">500</text>
  <text x="440" y="164" text-anchor="middle" font-size="9.5" fill="#475569">600</text>
  <text x="620" y="164" text-anchor="middle" font-size="9.5" fill="#475569">700</text>
  <!-- Spectrum band -->
  <rect x="80" y="143" width="90" height="7" fill="#3b82f6" opacity="0.5"/>
  <rect x="170" y="143" width="160" height="7" fill="#22c55e" opacity="0.4"/>
  <rect x="330" y="143" width="140" height="7" fill="#eab308" opacity="0.45"/>
  <rect x="470" y="143" width="150" height="7" fill="#ef4444" opacity="0.5"/>
  <!-- Chl a curve (blue-green) -->
  <path d="M 80 120 Q 130 22 165 110 Q 250 142 380 140 Q 480 138 548 38 Q 585 118 620 142" fill="none" stroke="#0d9488" stroke-width="2.4"/>
  <!-- Chl b curve (lime-green) -->
  <path d="M 80 135 Q 155 40 200 125 Q 290 144 430 140 Q 495 130 520 68 Q 560 128 620 145" fill="none" stroke="#65a30d" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Carotenoids curve (amber) -->
  <path d="M 80 130 Q 145 78 210 92 Q 250 128 290 146 L 620 146" fill="none" stroke="#d97706" stroke-width="1.8"/>
  <!-- Action spectrum overlay (bold indigo dashed) -->
  <path d="M 80 112 Q 135 16 195 95 Q 260 125 380 126 Q 485 120 550 32 Q 590 110 620 135" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-dasharray="2,2"/>
  <!-- Legend -->
  <rect x="275" y="18" width="215" height="62" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <line x1="286" y1="32" x2="310" y2="32" stroke="#0d9488" stroke-width="2.4"/><text x="316" y="36" font-size="9.5" fill="#0f172a">Chlorophyll a (peaks ~430, 660 nm)</text>
  <line x1="286" y1="46" x2="310" y2="46" stroke="#65a30d" stroke-width="2" stroke-dasharray="5,3"/><text x="316" y="50" font-size="9.5" fill="#0f172a">Chlorophyll b (peaks ~450, 645 nm)</text>
  <line x1="286" y1="60" x2="310" y2="60" stroke="#d97706" stroke-width="1.8"/><text x="316" y="64" font-size="9.5" fill="#0f172a">Carotenoids (blue-violet only)</text>
  <line x1="286" y1="73" x2="310" y2="73" stroke="#1e293b" stroke-width="1.8" stroke-dasharray="2,2"/><text x="316" y="76" font-size="9.5" fill="#0f172a">Action spectrum (rate of O₂ release)</text>
</svg>
</div>

${key('Maximum photosynthesis occurs in the <b>blue and red</b> regions of the visible spectrum, closely overlapping the absorption spectrum of <b>chlorophyll a</b>.')}

<h3 data-sec="Light Reaction & Z-Scheme">3. Light Reaction, Photosystems &amp; Z-Scheme</h3>
${C('The light reaction (photochemical phase) takes place in the <b>thylakoid membranes</b>. Pigments are organised into two discrete <b>Light Harvesting Complexes (LHC)</b>: <b>PS II</b> and <b>PS I</b> (named in order of discovery, NOT sequence of function). Each LHC consists of hundreds of antenna pigments plus a single <b>chlorophyll a</b> molecule forming the <b>reaction centre</b>.')}

${bento(
  span(6, F('PS II Reaction Centre', '$\\mathrm{P}_{680}$', 'Absorption maximum at 680 nm; appressed grana lamellae')),
  span(6, F('PS I Reaction Centre', '$\\mathrm{P}_{700}$', 'Absorption maximum at 700 nm; non-appressed grana &amp; stroma lamellae'))
)}

<div style="margin:8px 0;">
<svg viewBox="0 0 680 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="ph-z" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="ph-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="205" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="20" y="22" font-size="11" font-weight="700" fill="#1e293b">Z-Scheme (Non-Cyclic Photophosphorylation)</text>
  <text x="20" y="36" font-size="9" fill="#64748b">Vertical axis = Redox potential (more negative at top)</text>

  <!-- Photolysis -->
  <rect x="20" y="138" width="105" height="48" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="72" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Photolysis of H₂O</text>
  <text x="72" y="170" text-anchor="middle" font-size="8.5" fill="#334155">2H₂O → 4H⁺ + O₂ + 4e⁻</text>
  <text x="72" y="181" text-anchor="middle" font-size="8" font-weight="600" fill="#1d4ed8">Mn²⁺ &amp; Cl⁻ required</text>
  <line x1="125" y1="158" x2="152" y2="158" stroke="#0f172a" stroke-width="1.5" marker-end="url(#ph-z)"/>

  <!-- PS II -->
  <rect x="156" y="136" width="84" height="44" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="198" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">PS II</text>
  <text x="198" y="170" text-anchor="middle" font-size="9.5" fill="#166534">P680</text>
  <!-- Excitation arrow -->
  <line x1="198" y1="136" x2="198" y2="74" stroke="#dc2626" stroke-width="2" marker-end="url(#ph-e)"/>
  <text x="176" y="108" font-size="8.5" font-weight="700" fill="#dc2626">hν</text>

  <!-- Primary acceptor (Pheo) -->
  <rect x="160" y="42" width="76" height="28" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="198" y="60" text-anchor="middle" font-size="9.5" font-weight="600" fill="#991b1b">e⁻ Acceptor</text>

  <!-- Downhill ETC -->
  <line x1="236" y1="56" x2="274" y2="82" stroke="#0f172a" stroke-width="1.6" marker-end="url(#ph-z)"/>
  <rect x="278" y="72" width="44" height="24" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="300" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">PQ</text>

  <line x1="322" y1="84" x2="346" y2="100" stroke="#0f172a" stroke-width="1.6" marker-end="url(#ph-z)"/>
  <rect x="350" y="92" width="58" height="28" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="379" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Cyt b₆f</text>
  <text x="379" y="133" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">ATP made</text>

  <line x1="408" y1="106" x2="432" y2="124" stroke="#0f172a" stroke-width="1.6" marker-end="url(#ph-z)"/>
  <rect x="436" y="114" width="38" height="24" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="455" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">PC</text>

  <!-- To PS I -->
  <line x1="474" y1="126" x2="496" y2="132" stroke="#0f172a" stroke-width="1.6" marker-end="url(#ph-z)"/>
  <rect x="500" y="118" width="76" height="44" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="538" y="137" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">PS I</text>
  <text x="538" y="152" text-anchor="middle" font-size="9.5" fill="#166534">P700</text>
  <!-- Excitation arrow PS I -->
  <line x1="538" y1="118" x2="538" y2="68" stroke="#dc2626" stroke-width="2" marker-end="url(#ph-e)"/>
  <text x="518" y="96" font-size="8.5" font-weight="700" fill="#dc2626">hν</text>

  <!-- Ferredoxin & NADP+ -->
  <rect x="500" y="36" width="76" height="28" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="538" y="54" text-anchor="middle" font-size="9.5" font-weight="600" fill="#991b1b">Fd (Fe-S)</text>
  <line x1="576" y1="50" x2="600" y2="62" stroke="#0f172a" stroke-width="1.6" marker-end="url(#ph-z)"/>
  <rect x="594" y="64" width="76" height="42" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="632" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">NADP⁺ →</text>
  <text x="632" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">NADPH + H⁺</text>
</svg>
</div>

${VS(
  'Non-Cyclic Photophosphorylation',
  [
    'Involves <b>both PS II and PS I</b> in series (Z-scheme)',
    'Location: <b>Grana thylakoid membranes</b>',
    '<b>Photolysis of H₂O</b> occurs → O₂ evolved',
    'Products: <b>ATP + NADPH + O₂</b>',
    'Electrons flow unidirectionally (H₂O → NADP⁺)',
  ],
  'Cyclic Photophosphorylation',
  [
    'Involves <b>only PS I (P700)</b>',
    'Location: <b>Stroma lamellae</b> (lack PS II &amp; NADP reductase)',
    '<b>No photolysis of H₂O</b> → no O₂ evolved',
    'Products: <b>ATP only</b> (no NADPH)',
    'Occurs when light &gt; 680 nm or when extra ATP is needed',
  ]
)}

${trap('Plastoquinone (<b>PQ</b>) facilitates electron transfer from <b>PS II to Cytochrome b₆f complex</b>, NOT directly to PS I. Plastocyanin (<b>PC</b>) transfers electrons from Cyt b₆f to PS I. Mn²⁺ and Cl⁻ are the essential micronutrients for splitting of water.')}

<h3 data-sec="Chemiosmotic Hypothesis">4. Chemiosmotic Hypothesis (ATP Synthesis)</h3>
${C('Proposed by <b>Peter Mitchell</b>. In chloroplasts, protons (<b>H⁺</b>) accumulate inside the <b>thylakoid lumen</b> (high [H⁺], low pH). Three processes build this proton gradient across the thylakoid membrane:')}
${PTS('How the proton gradient is built', [
  '<b>Splitting of water (photolysis)</b> occurs on the <b>inner side</b> of the thylakoid membrane → H⁺ released directly into lumen.',
  '<b>PQ–Cyt b₆f pump</b> moves H⁺ from the <b>stroma into the lumen</b> as electrons pass from PS II to Cyt b₆f.',
  '<b>NADP reductase</b> is located on the <b>stroma side</b> → consumes H⁺ from the stroma to reduce NADP⁺ to NADPH + H⁺, lowering stromal [H⁺].',
])}

<div style="margin:8px 0;">
<svg viewBox="0 0 680 160" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Stroma top -->
  <rect x="10" y="6" width="660" height="44" rx="6" fill="#f0fdf4" stroke="#86efac"/>
  <text x="24" y="25" font-size="10.5" font-weight="700" fill="#166534">STROMA (Low H⁺, High pH ~8)</text>
  <text x="480" y="34" font-size="9.5" font-weight="600" fill="#5b21b6">NADP⁺ + H⁺ → NADPH</text>

  <!-- Thylakoid membrane -->
  <rect x="10" y="52" width="660" height="42" fill="#e2e8f0" stroke="#94a3b8"/>
  <rect x="70" y="54" width="76" height="38" rx="6" fill="#16a34a"/>
  <text x="108" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">PS II</text>

  <rect x="210" y="54" width="84" height="38" rx="6" fill="#d97706"/>
  <text x="252" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Cyt b₆f</text>
  <line x1="252" y1="36" x2="252" y2="112" stroke="#1e293b" stroke-width="1.6" stroke-dasharray="3,2"/>
  <text x="266" y="47" font-size="9" font-weight="700" fill="#0f172a">H⁺ ↓</text>

  <rect x="360" y="54" width="76" height="38" rx="6" fill="#15803d"/>
  <text x="398" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">PS I</text>

  <!-- ATP Synthase CF0-CF1 -->
  <rect x="525" y="46" width="52" height="54" rx="6" fill="#2563eb"/>
  <text x="551" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">CF₀</text>
  <circle cx="551" cy="36" r="14" fill="#1d4ed8"/>
  <text x="551" y="40" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">CF₁</text>
  <text x="615" y="34" font-size="9.5" font-weight="700" fill="#1d4ed8">ADP + Pi → ATP</text>
  <line x1="551" y1="112" x2="551" y2="96" stroke="#1d4ed8" stroke-width="2"/>
  <text x="564" y="114" font-size="9" font-weight="700" fill="#1d4ed8">H⁺ ↑</text>

  <!-- Lumen bottom -->
  <rect x="10" y="96" width="660" height="56" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="24" y="118" font-size="10.5" font-weight="700" fill="#1e3a8a">THYLAKOID LUMEN (High H⁺, Low pH ~5)</text>
  <text x="72" y="138" font-size="9.5" font-weight="600" fill="#1d4ed8">H₂O → 2H⁺ + ½O₂ + 2e⁻</text>
  <text x="350" y="138" font-size="9.5" font-weight="600" fill="#1e40af">Proton gradient drives CF₀–CF₁ ATP synthase</text>
</svg>
</div>

<h3 data-sec="Calvin (C3) Cycle">5. Calvin Cycle (C₃ Pathway / Biosynthetic Phase)</h3>
${C('Occurs in the <b>stroma</b> of all photosynthetic plants (both C₃ and C₄). It does NOT require light directly, but depends on the products of the light reaction: <b>CO₂, ATP, and NADPH</b>. Primary CO₂ acceptor is the 5-carbon ketose sugar <b>RuBP</b> (Ribulose-1,5-bisphosphate). First stable product is 3-carbon <b>3-PGA</b> (3-phosphoglyceric acid).')}

<div style="margin:8px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="ph-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="155" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- 1. Carboxylation -->
  <rect x="24" y="34" width="180" height="84" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="114" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">1. CARBOXYLATION</text>
  <text x="114" y="75" text-anchor="middle" font-size="9.5" fill="#1e293b">RuBP (5C) + CO₂</text>
  <text x="114" y="90" text-anchor="middle" font-size="9.5" font-weight="600" fill="#15803d">Enzyme: RuBisCO</text>
  <text x="114" y="106" text-anchor="middle" font-size="9.5" fill="#1e293b">→ 2 × 3-PGA (3C)</text>

  <line x1="204" y1="76" x2="246" y2="76" stroke="#15803d" stroke-width="2" marker-end="url(#ph-c)"/>

  <!-- 2. Reduction -->
  <rect x="250" y="34" width="180" height="84" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="340" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">2. REDUCTION</text>
  <text x="340" y="75" text-anchor="middle" font-size="9.5" fill="#1e293b">Uses 2 ATP + 2 NADPH / CO₂</text>
  <text x="340" y="90" text-anchor="middle" font-size="9.5" fill="#1e293b">→ Triose phosphate (G3P)</text>
  <text x="340" y="106" text-anchor="middle" font-size="9" font-weight="600" fill="#1d4ed8">Net: 1 Glucose per 6 turns</text>

  <line x1="430" y1="76" x2="472" y2="76" stroke="#15803d" stroke-width="2" marker-end="url(#ph-c)"/>

  <!-- 3. Regeneration -->
  <rect x="476" y="34" width="180" height="84" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="566" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">3. REGENERATION</text>
  <text x="566" y="75" text-anchor="middle" font-size="9.5" fill="#1e293b">Uses 1 ATP / CO₂</text>
  <text x="566" y="90" text-anchor="middle" font-size="9.5" fill="#1e293b">Regenerates RuBP (5C)</text>
  <text x="566" y="106" text-anchor="middle" font-size="9" font-weight="600" fill="#b45309">Crucial for continuous cycle</text>

  <!-- Return arc -->
  <path d="M 566 118 Q 340 148 114 118" fill="none" stroke="#15803d" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#ph-c)"/>
</svg>
</div>

${bento(
  span(6, F('Per 1 CO₂ Fixed (C₃)', '$3\\text{ ATP} + 2\\text{ NADPH}$', '2 ATP + 2 NADPH in reduction; 1 ATP in regeneration')),
  span(6, F('Per 1 Glucose (6 CO₂)', '$18\\text{ ATP} + 12\\text{ NADPH}$', '6 turns of the Calvin cycle'))
)}

${NCERT('RuBisCO (Ribulose bisphosphate carboxylase-oxygenase) is the most abundant enzyme in the world. It has dual affinity for CO₂ and O₂, with a much greater affinity for CO₂ when CO₂ : O₂ is nearly equal.')}

<h3 data-sec="C4 Pathway & Kranz Anatomy">6. Hatch–Slack (C₄) Pathway &amp; Kranz Anatomy</h3>
${C('Adapted to dry tropical regions (e.g., <b>maize, sorghum, sugarcane</b>). C₄ plants tolerate higher temperatures, respond to high light intensities, show greater biomass productivity, and completely <b>lack photorespiration</b>.')}

<div style="margin:8px 0;">
<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="ph-c4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <!-- Mesophyll cell -->
  <rect x="16" y="16" width="290" height="132" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
  <text x="161" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">MESOPHYLL CELL (No RuBisCO)</text>
  <text x="161" y="58" text-anchor="middle" font-size="10" fill="#1e293b">Atmospheric CO₂ + PEP (3C)</text>
  <text x="161" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a16207">Enzyme: PEPcase</text>
  <text x="161" y="92" text-anchor="middle" font-size="10" fill="#1e293b">→ OAA (4C, 1st stable product)</text>
  <text x="161" y="110" text-anchor="middle" font-size="9.5" fill="#475569">→ Malic acid / Aspartic acid (4C)</text>
  <text x="161" y="132" text-anchor="middle" font-size="9" font-weight="600" fill="#b45309">Pyruvic acid (3C) → PEP (uses 2 ATP)</text>

  <!-- Plasmodesmata arrows -->
  <line x1="306" y1="68" x2="370" y2="68" stroke="#b45309" stroke-width="2" marker-end="url(#ph-c4)"/>
  <text x="338" y="60" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">C₄ acid</text>
  <line x1="370" y1="120" x2="306" y2="120" stroke="#b45309" stroke-width="2" marker-end="url(#ph-c4)"/>
  <text x="338" y="134" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">C₃ acid</text>

  <!-- Bundle sheath cell -->
  <rect x="374" y="16" width="290" height="132" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
  <text x="519" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">BUNDLE SHEATH CELL (Kranz)</text>
  <text x="519" y="56" text-anchor="middle" font-size="9.5" fill="#475569">Thick walls, no intercellular spaces, rich in RuBisCO</text>
  <text x="519" y="78" text-anchor="middle" font-size="10" fill="#1e293b">C₄ acid decarboxylated →</text>
  <text x="519" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">CO₂ enters Calvin (C₃) Cycle</text>
  <text x="519" y="114" text-anchor="middle" font-size="9.5" fill="#475569">Concentrates CO₂ around RuBisCO →</text>
  <text x="519" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Zero photorespiration!</text>
</svg>
</div>

${MATRIX(
  ['Feature', 'C₃ Plants (e.g., Wheat, Rice)', 'C₄ Plants (e.g., Maize, Sorghum)'],
  [
    ['Leaf anatomy', 'Normal mesophyll (no Kranz)', '<b>Kranz anatomy</b> (wreath-like bundle sheath)'],
    ['Primary CO₂ acceptor', '<b>RuBP</b> (5-carbon)', '<b>PEP</b> (3-carbon, in mesophyll)'],
    ['First stable product', '<b>3-PGA</b> (3-carbon)', '<b>OAA</b> (4-carbon, oxaloacetic acid)'],
    ['Carboxylating enzyme', 'RuBisCO only', '<b>PEPcase</b> (mesophyll) &amp; <b>RuBisCO</b> (bundle sheath)'],
    ['Photorespiration', '<b>Present</b> (high loss)', '<b>Absent</b> (negligible)'],
    ['Optimum temperature', '20–25 °C', '30–40 °C'],
    ['ATP per glucose', '<b>18 ATP</b> (+ 12 NADPH)', '<b>30 ATP</b> (+ 12 NADPH)'],
  ]
)}

<h3 data-sec="Photorespiration & Factors">7. Photorespiration (C₂ Cycle) &amp; Factors Affecting Photosynthesis</h3>
${C('In <b>C₃ plants</b>, when O₂ concentration is high or temperature rises, <b>O₂ binds to RuBisCO</b> instead of CO₂. RuBP (5C) splits into <b>1 molecule of 3-PGA (3C)</b> and <b>1 molecule of phosphoglycolate (2C)</b>. This pathway uses <b>ATP</b>, produces neither sugar nor NADPH, and releases <b>CO₂</b>. It involves three organelles: <b>Chloroplast → Peroxisome → Mitochondria</b>.')}

${DEF('Blackman’s Law of Limiting Factors (1905)', 'If a chemical process is affected by more than one factor, its rate is determined by the factor which is <b>nearest to its minimal value</b> — that factor directly affects the rate if its quantity is changed.')}

${PTS('Key external factors (NCERT)', [
  '<b>Light:</b> Saturation occurs at only <b>~10% of full sunlight</b>; hence light is rarely a limiting factor in nature except for plants in shade/dense forests.',
  '<b>CO₂ concentration:</b> <b>Major limiting factor</b>. Atmosphere has ~0.03–0.04%. C₄ plants saturate at ~<b>360 µL/L</b>; C₃ plants saturate only beyond <b>450 µL/L</b> (current atmospheric CO₂ is limiting for C₃).',
  '<b>Temperature:</b> Dark reactions are enzymatic and strongly temperature-sensitive; C₄ plants have a higher optimum than C₃ plants.',
  '<b>Water:</b> Water stress causes stomatal closure (reduces CO₂ availability) and reduces leaf surface area.',
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Pigment colour matching (NEET 2025 archetype)',
  'Match: (A) Chlorophyll a, (B) Chlorophyll b, (C) Xanthophylls, (D) Carotenoids with their colours on a chromatogram.',
  '<b>A – Blue-green</b> (chief pigment); <b>B – Yellow-green</b>; <b>C – Yellow</b>; <b>D – Yellow to yellow-orange</b>. Direct NCERT Chapter 13 line.'
)}
${ex(
  '2. Dark reaction requirements (NEET 2024 archetype)',
  'Which of the following are directly required for the dark reaction: Light, Chlorophyll, CO₂, ATP, NADPH?',
  '<b>CO₂, ATP, and NADPH</b>. Light and chlorophyll are required for the light reaction, not directly for the enzymatic dark reaction.'
)}
${ex(
  '3. ATP & NADPH stoichiometry (NEET 2023/2024 archetype)',
  'How many ATP and NADPH molecules are required for (a) 1 molecule of CO₂ fixed, and (b) 1 molecule of glucose synthesised in the Calvin cycle?',
  '(a) Per 1 CO₂: <b>3 ATP + 2 NADPH</b>.<br>(b) Per 1 Glucose (6 CO₂): 6 × 3 = <b>18 ATP</b> and 6 × 2 = <b>12 NADPH</b>.'
)}
${ex(
  '4. PS II reaction centre & photolysis (NEET 2023 archetype)',
  'What is the absorption maximum of the PS II reaction centre, and which micronutrients are required for splitting of water?',
  'PS II reaction centre is <b>P₆₈₀ (680 nm)</b>. Splitting of water (photolysis) requires <b>Mn²⁺ (manganese)</b> and <b>Cl⁻ (chloride)</b>.'
)}
${ex(
  '5. C₄ Kranz anatomy statement check (NEET 2022/2024 archetype)',
  'Statement I: Primary CO₂ acceptor in C₄ plants is PEP in mesophyll cells. Statement II: Mesophyll cells of C₄ plants lack RuBisCO.',
  '<b>Both Statement I and Statement II are correct.</b> PEPcase fixes CO₂ in mesophyll cells to form OAA (4C, e.g., in sorghum/maize), while RuBisCO is strictly localised in bundle sheath cells.'
)}
${ex(
  '6. Photorespiration product (NEET 2020 archetype)',
  'What is formed due to the oxygenation activity of RuBisCO during photorespiration?',
  '<b>One molecule of 3-PGA (3C) and one molecule of phosphoglycolate (2C)</b> — NOT two molecules of 3-PGA.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the exam hall', [
  'PS II = <b>P680</b> (photolysis with Mn²⁺, Cl⁻, O₂ evolved); PS I = <b>P700</b>.',
  '<b>PQ</b> carries e⁻ from PS II → Cyt b₆f; <b>PC</b> carries e⁻ from Cyt b₆f → PS I.',
  'Calvin cycle math: <b>1 CO₂ = 3 ATP + 2 NADPH</b>; <b>1 Glucose = 18 ATP + 12 NADPH</b>.',
  'C₄ plants: <b>Kranz anatomy</b>, PEP (3C) + CO₂ → OAA (4C) via PEPcase in mesophyll; RuBisCO in bundle sheath; <b>30 ATP + 12 NADPH</b> per glucose.',
  'Photorespiration (C₂): C₃ only; Chloroplast → Peroxisome → Mitochondria; forms <b>3-PGA + phosphoglycolate</b>.',
  '<b>CO₂</b> is the major limiting factor for photosynthesis in C₃ plants (saturates &gt;450 µL/L vs 360 µL/L in C₄).',
])}
{{CTA}}`
