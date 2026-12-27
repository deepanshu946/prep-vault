import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY qualitative organic analysis and spectroscopy sheet: wet functional group tests, Lassaigne test, IR stretching frequencies, UV-Vis Woodward-Fieser rules, 1H/13C NMR chemical shifts and splitting, and Mass Spectrometry.',
  refs: ['Pavia, Lampman, Kriz & Vyvyan — Introduction to Spectroscopy', 'Vogel — Textbook of Practical Organic Chemistry', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'functional-group-tests (Lassaigne, Tollens, Fehling, iodoform, Lucas, Hinsberg, FeCl3, 2,4-DNP, Br2, NaHCO3), uv-ir-nmr (chemical shifts, n+1 splitting, J-values, IR bands, Woodward-Fieser), mass spec (M+, M+2, McLafferty, N-rule)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–2026)', '20 total (10 MCQ, 3 MSQ, 7 NAT)'],
  ['Subtopic Split', 'UV/IR/NMR: 15 (75%) · FG Tests: 5 (25%)'],
  ['High-Yield NATs', 'Count of 1H NMR signals, symmetry, Larmor ν = γB0/2π'],
  ['Classic Traps', 'Homotopic vs diastereotopic, anhydride dual IR band, NaHCO3 vs NaOH'],
])}

${MAP('Big-Picture Qualitative Analysis & Structure Elucidation Pipeline', `
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pipeline from wet tests to full structure elucidation">
  <defs>
    <marker id="qoa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="22" width="114" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="65" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1. Wet Tests</text>
  <text x="65" y="64" text-anchor="middle" font-size="9.5" fill="#78350f">Lassaigne (N, S, X)</text>
  <text x="65" y="79" text-anchor="middle" font-size="9.5" fill="#78350f">FG reagents</text>

  <line x1="122" y1="58" x2="142" y2="58" stroke="#475569" stroke-width="1.6" marker-end="url(#qoa-arr)"/>

  <rect x="145" y="22" width="114" height="72" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="202" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">2. Mass Spec</text>
  <text x="202" y="64" text-anchor="middle" font-size="9.5" fill="#1e3a8a">M+ formula &amp; N-rule</text>
  <text x="202" y="79" text-anchor="middle" font-size="9.5" fill="#1e3a8a">M+2 (Cl/Br), IHD</text>

  <line x1="259" y1="58" x2="279" y2="58" stroke="#475569" stroke-width="1.6" marker-end="url(#qoa-arr)"/>

  <rect x="282" y="22" width="114" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="339" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">3. IR Spectrum</text>
  <text x="339" y="64" text-anchor="middle" font-size="9.5" fill="#14532d">O-H, N-H, C=O</text>
  <text x="339" y="79" text-anchor="middle" font-size="9.5" fill="#14532d">Bond types</text>

  <line x1="396" y1="58" x2="416" y2="58" stroke="#475569" stroke-width="1.6" marker-end="url(#qoa-arr)"/>

  <rect x="419" y="22" width="114" height="72" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="476" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">4. UV-Vis</text>
  <text x="476" y="64" text-anchor="middle" font-size="9.5" fill="#4c1d95">Conjugation length</text>
  <text x="476" y="79" text-anchor="middle" font-size="9.5" fill="#4c1d95">Woodward-Fieser</text>

  <line x1="533" y1="58" x2="553" y2="58" stroke="#475569" stroke-width="1.6" marker-end="url(#qoa-arr)"/>

  <rect x="556" y="22" width="116" height="72" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="614" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">5. 1H / 13C NMR</text>
  <text x="614" y="64" text-anchor="middle" font-size="9.5" fill="#881337">Connectivity, δ, J</text>
  <text x="614" y="79" text-anchor="middle" font-size="9.5" fill="#881337">Symmetry &amp; ratios</text>

  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#64748b">JAM CY Strategy: Always compute Degree of Unsaturation (IHD) first, then lock in symmetry via 1H NMR signal count.</text>
</svg>
`, 'Combine wet tests and spectroscopy to lock down formula, functional groups, conjugation, and exact proton connectivity.')}

<h3 data-sec="1. Lassaigne & Functional Group Tests">1. Lassaigne's Test &amp; Classic Functional Group Tests</h3>
${C('Qualitative organic analysis begins with <b>Lassaigne\'s sodium fusion extract</b> to detect heteroatoms (N, S, halogens), followed by targeted functional group reagents. JAM CY routinely couples a wet-test clue (e.g., FeCl<sub>3</sub> colour, NaOH vs NaHCO<sub>3</sub> solubility) with an IR band.')}

${MATRIX(
  ['Test / Reagent', 'Positive Functional Group', 'Key Observation / Product', 'Critical Exception / Trap'],
  [
    ['Lassaigne\'s Test (N)', 'Amines, amides, nitro, nitriles', 'Prussian blue: $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$', 'Hydrazine ($\\text{N}_2\\text{H}_4$) gives negative (no C)'],
    ['Lassaigne\'s Test (N + S)', 'Thiourea, sulfanilamide, thiocyanates', 'Blood-red colour: $[\\text{Fe(SCN)}]^{2+}$', 'Excess Na breaks $\\text{SCN}^-$ to $\\text{CN}^- + \\text{S}^{2-}$'],
    ['Tollens\' Reagent ($[\\text{Ag(NH}_3)_2]^+$)', 'Aldehydes (aliphatic &amp; aromatic)', 'Silver mirror ($\\text{Ag}^0$)', 'Also positive for $\\alpha$-hydroxy ketones, formic acid, terminal alkynes'],
    ['Fehling\'s / Benedict\'s ($\\text{Cu}^{2+}$)', 'Aliphatic aldehydes', 'Brick-red precipitate of $\\text{Cu}_2\\text{O}$', '<b>Aromatic aldehydes</b> (PhCHO) give <b>negative</b> test'],
    ['Iodoform Test ($\\text{I}_2$/NaOH)', '$\\text{CH}_3\\text{CO}-$ or $\\text{CH}_3\\text{CH(OH)}-$', 'Yellow crystals of $\\text{CHI}_3$ (iodoform)', 'Esters, amides, and acids with $\\text{CH}_3\\text{CO}$ do NOT respond'],
    ['Lucas Test (conc. HCl / anh. $\\text{ZnCl}_2$)', 'Alcohols ($3^\\circ, 2^\\circ, 1^\\circ$)', 'Turbidity ($\\text{RCl}$): $3^\\circ$ instant, $2^\\circ$ 5 min, $1^\\circ$ heat', 'Allylic &amp; benzylic $1^\\circ$ alcohols react instantaneously'],
    ['Hinsberg Test ($\text{PhSO}_2\\text{Cl}$ / KOH)', 'Amines ($1^\\circ, 2^\\circ, 3^\\circ$)', '$1^\\circ$: soluble; $2^\\circ$: insoluble ppt; $3^\\circ$: no reaction', 'Acidify $1^\\circ$ solution $\\to$ sulfonamide precipitates back'],
    ['Neutral $\\text{FeCl}_3$ Test', 'Phenols &amp; enols', 'Violet / purple-red complex', 'Simple alcohols negative; salicylic acid gives violet'],
    ['2,4-DNP (Brady\'s reagent)', 'Aldehydes &amp; ketones', 'Yellow-orange/red hydrazone ppt', 'Carboxylic acids, esters, amides are negative'],
    ['$\\text{Br}_2$ water / $\\text{CCl}_4$', 'Alkenes, alkynes, phenols, anilines', 'Decolourisation; phenol gives white 2,4,6-tribromophenol ppt', 'Aromatic rings without activating groups do not react'],
    ['$\\text{NaHCO}_3$ Test (5% aq.)', 'Carboxylic acids, sulfonic acids', 'Effervescence ($\\text{CO}_2\\uparrow$)', 'Ordinary phenols insoluble; <b>picric acid</b> reacts!'],
  ]
)}

${MAP('Decision Tree for Distinguishing Common Functional Groups', `
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision tree for functional group identification">
  <defs>
    <marker id="qoa-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="10" y="50" width="96" height="44" rx="7" fill="#f1f5f9" stroke="#475569" stroke-width="1.4"/>
  <text x="58" y="69" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">2,4-DNP</text>
  <text x="58" y="83" text-anchor="middle" font-size="8.5" fill="#475569">Carbonyl?</text>

  <line x1="106" y1="62" x2="148" y2="34" stroke="#64748b" stroke-width="1.3" marker-end="url(#qoa-arr2)"/>
  <text x="122" y="42" font-size="8" fill="#16a34a" font-weight="700">Yes</text>
  <rect x="150" y="10" width="104" height="44" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="202" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Tollens Test</text>
  <text x="202" y="43" text-anchor="middle" font-size="8.2" fill="#14532d">Aldehyde vs Ketone</text>

  <line x1="254" y1="24" x2="294" y2="24" stroke="#64748b" stroke-width="1.3" marker-end="url(#qoa-arr2)"/>
  <text x="274" y="19" text-anchor="middle" font-size="7.5" fill="#16a34a">+ve</text>
  <rect x="296" y="6" width="108" height="36" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="350" y="22" text-anchor="middle" font-size="9" font-weight="700" fill="#854d0e">Fehling Test</text>
  <text x="350" y="34" text-anchor="middle" font-size="7.8" fill="#713f12">Aliph (+ve) / Arom (-ve)</text>

  <line x1="254" y1="42" x2="294" y2="60" stroke="#64748b" stroke-width="1.3" marker-end="url(#qoa-arr2)"/>
  <text x="276" y="59" text-anchor="middle" font-size="7.5" fill="#dc2626">-ve</text>
  <rect x="296" y="48" width="108" height="34" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.2"/>
  <text x="350" y="63" text-anchor="middle" font-size="9" font-weight="700" fill="#9a3412">Iodoform (I2/NaOH)</text>
  <text x="350" y="75" text-anchor="middle" font-size="7.8" fill="#7c2d12">CH3CO- gives yellow</text>

  <line x1="106" y1="84" x2="148" y2="112" stroke="#64748b" stroke-width="1.3" marker-end="url(#qoa-arr2)"/>
  <text x="122" y="108" font-size="8" fill="#dc2626" font-weight="700">No</text>
  <rect x="150" y="92" width="104" height="44" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="202" y="111" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">NaHCO3 / NaOH</text>
  <text x="202" y="125" text-anchor="middle" font-size="8.2" fill="#1e3a8a">Acidic -OH group?</text>

  <line x1="254" y1="106" x2="294" y2="100" stroke="#64748b" stroke-width="1.3" marker-end="url(#qoa-arr2)"/>
  <rect x="296" y="88" width="130" height="24" rx="5" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.1"/>
  <text x="361" y="104" text-anchor="middle" font-size="8.5" font-weight="600" fill="#3730a3">NaHCO3 CO2: R-COOH</text>

  <line x1="254" y1="122" x2="294" y2="128" stroke="#64748b" stroke-width="1.3" marker-end="url(#qoa-arr2)"/>
  <rect x="296" y="116" width="130" height="24" rx="5" fill="#fce7f3" stroke="#db2777" stroke-width="1.1"/>
  <text x="361" y="132" text-anchor="middle" font-size="8.5" font-weight="600" fill="#9d174d">NaOH + FeCl3: Phenol</text>

  <rect x="454" y="18" width="214" height="50" rx="7" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="561" y="37" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Alcohols: Lucas Test</text>
  <text x="561" y="53" text-anchor="middle" font-size="8.5" fill="#4c1d95">3 deg: instant | 2 deg: 5 min | 1 deg: heat</text>

  <rect x="454" y="82" width="214" height="50" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="561" y="101" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">Amines: Hinsberg Test</text>
  <text x="561" y="117" text-anchor="middle" font-size="8.5" fill="#0c4a6e">1 deg: KOH sol. | 2 deg: ppt | 3 deg: NR</text>
</svg>
`, 'Rapid wet-test separation of carbonyls, acids, phenols, alcohols, and amines.')}

${key('<b>NaOH vs NaHCO<sub>3</sub> solubility rule:</b> Carboxylic acids ($\\text{p}K_a \\approx 4-5$) dissolve in both $\\text{NaHCO}_3$ (with $\\text{CO}_2$ effervescence) and $\\text{NaOH}$. Phenols ($\\text{p}K_a \\approx 10$) dissolve in $\\text{NaOH}$ but NOT in $\\text{NaHCO}_3$. Alcohols ($\\text{p}K_a \\approx 16$) dissolve in neither.')}

<h3 data-sec="2. 1H NMR Spectroscopy">2. <sup>1</sup>H NMR Spectroscopy — Chemical Shifts, Symmetry &amp; Splitting</h3>
${C('NMR spectroscopy accounts for the largest share of qualitative organic questions in IIT JAM CY. Master three pillars: <b>(i) Larmor resonance equation</b>, <b>(ii) symmetry &amp; signal counting</b>, and <b>(iii) chemical shift + spin–spin splitting ($n+1$ rule &amp; $J$-values)</b>.')}

${bento(
  span(6, F('Larmor Frequency', '$\\nu = \\dfrac{\\gamma B_0}{2\\pi}$', '$\\gamma(^1\\text{H}) = 26.75 \\times 10^7\\,\\text{rad T}^{-1}\\text{s}^{-1}$')),
  span(6, F('Chemical Shift (ppm)', '$\\delta = \\dfrac{\\nu_{\\text{sample}} - \\nu_{\\text{TMS}}}{\\nu_{\\text{spectrometer}}} \\times 10^6$', 'Independent of $B_0$')),
  span(6, F('Multiplicity (n+1 rule)', '$M = n + 1$', '$n$ = equivalent vicinal protons')),
  span(6, F('Double Bond Equiv. (IHD)', '$\\text{IHD} = C - \\dfrac{H}{2} + \\dfrac{N}{2} - \\dfrac{X}{2} + 1$', 'O and S ignored'))
)}

${MAP('1H NMR Chemical Shift Scale (0 to 13 ppm)', `
<svg viewBox="0 0 680 116" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1H NMR chemical shift scale from 0 to 13 ppm">
  <line x1="30" y1="68" x2="650" y2="68" stroke="#1e293b" stroke-width="2"/>
  <text x="655" y="72" font-size="9.5" font-weight="700" fill="#1e293b">δ</text>
  <line x1="30" y1="64" x2="30" y2="74" stroke="#1e293b" stroke-width="1.5"/><text x="30" y="88" text-anchor="middle" font-size="9" fill="#475569">12</text>
  <line x1="133" y1="64" x2="133" y2="74" stroke="#1e293b" stroke-width="1.5"/><text x="133" y="88" text-anchor="middle" font-size="9" fill="#475569">10</text>
  <line x1="236" y1="64" x2="236" y2="74" stroke="#1e293b" stroke-width="1.5"/><text x="236" y="88" text-anchor="middle" font-size="9" fill="#475569">8</text>
  <line x1="340" y1="64" x2="340" y2="74" stroke="#1e293b" stroke-width="1.5"/><text x="340" y="88" text-anchor="middle" font-size="9" fill="#475569">6</text>
  <line x1="443" y1="64" x2="443" y2="74" stroke="#1e293b" stroke-width="1.5"/><text x="443" y="88" text-anchor="middle" font-size="9" fill="#475569">4</text>
  <line x1="546" y1="64" x2="546" y2="74" stroke="#1e293b" stroke-width="1.5"/><text x="546" y="88" text-anchor="middle" font-size="9" fill="#475569">2</text>
  <line x1="650" y1="64" x2="650" y2="74" stroke="#1e293b" stroke-width="1.5"/><text x="650" y="88" text-anchor="middle" font-size="9" fill="#475569">0 (TMS)</text>

  <rect x="30" y="24" width="102" height="32" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="81" y="38" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">R-COOH</text>
  <text x="81" y="50" text-anchor="middle" font-size="7.5" fill="#7f1d1d">10.5 - 12.5</text>

  <rect x="134" y="24" width="52" height="32" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1"/>
  <text x="160" y="38" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9a3412">R-CHO</text>
  <text x="160" y="50" text-anchor="middle" font-size="7.5" fill="#7c2d12">9.5 - 10</text>

  <rect x="210" y="24" width="90" height="32" rx="4" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1"/>
  <text x="255" y="38" text-anchor="middle" font-size="8.5" font-weight="700" fill="#5b21b6">Aromatic H</text>
  <text x="255" y="50" text-anchor="middle" font-size="7.5" fill="#4c1d95">6.5 - 8.5</text>

  <rect x="304" y="24" width="92" height="32" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <text x="350" y="38" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">Vinylic C=C-H</text>
  <text x="350" y="50" text-anchor="middle" font-size="7.5" fill="#1e3a8a">4.5 - 6.5</text>

  <rect x="400" y="24" width="84" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="442" y="38" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">O-CH / N-CH</text>
  <text x="442" y="50" text-anchor="middle" font-size="7.5" fill="#14532d">3.3 - 4.5</text>

  <rect x="488" y="24" width="76" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <text x="526" y="38" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">α-C=O / Ar-CH</text>
  <text x="526" y="50" text-anchor="middle" font-size="7.5" fill="#78350f">2.0 - 2.8</text>

  <rect x="568" y="24" width="78" height="32" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
  <text x="607" y="38" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">Alkyl C-H</text>
  <text x="607" y="50" text-anchor="middle" font-size="7.5" fill="#475569">0.8 - 1.8</text>

  <text x="340" y="106" text-anchor="middle" font-size="8.8" fill="#64748b">Downfield (deshielded, low electron density) ←          → Upfield (shielded, high electron density)</text>
</svg>
`, 'Characteristic 1H NMR chemical shift regions relative to TMS (0 ppm). Note D2O-exchangeable protons: -OH, -NH, -COOH.')}

${MAP('Spin–Spin Splitting Patterns (Pascal Triangle Intensity Ratios)', `
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1H NMR splitting patterns singlet doublet triplet quartet">
  <!-- Singlet -->
  <line x1="40" y1="86" x2="120" y2="86" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="80" y1="86" x2="80" y2="26" stroke="#2563eb" stroke-width="3"/>
  <text x="80" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">Singlet (s)</text>
  <text x="80" y="114" text-anchor="middle" font-size="8" fill="#64748b">n=0 · ratio 1</text>

  <!-- Doublet -->
  <line x1="185" y1="86" x2="275" y2="86" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="215" y1="86" x2="215" y2="30" stroke="#7c3aed" stroke-width="3"/>
  <line x1="245" y1="86" x2="245" y2="30" stroke="#7c3aed" stroke-width="3"/>
  <line x1="215" y1="22" x2="245" y2="22" stroke="#475569" stroke-width="1"/>
  <text x="230" y="18" text-anchor="middle" font-size="8" fill="#475569">J</text>
  <text x="230" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">Doublet (d)</text>
  <text x="230" y="114" text-anchor="middle" font-size="8" fill="#64748b">n=1 · ratio 1:1</text>

  <!-- Triplet -->
  <line x1="340" y1="86" x2="450" y2="86" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="370" y1="86" x2="370" y2="56" stroke="#16a34a" stroke-width="3"/>
  <line x1="395" y1="86" x2="395" y2="26" stroke="#16a34a" stroke-width="3"/>
  <line x1="420" y1="86" x2="420" y2="56" stroke="#16a34a" stroke-width="3"/>
  <text x="395" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">Triplet (t)</text>
  <text x="395" y="114" text-anchor="middle" font-size="8" fill="#64748b">n=2 · ratio 1:2:1</text>

  <!-- Quartet -->
  <line x1="510" y1="86" x2="640" y2="86" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="536" y1="86" x2="536" y2="66" stroke="#e11d48" stroke-width="3"/>
  <line x1="562" y1="86" x2="562" y2="26" stroke="#e11d48" stroke-width="3"/>
  <line x1="588" y1="86" x2="588" y2="26" stroke="#e11d48" stroke-width="3"/>
  <line x1="614" y1="86" x2="614" y2="66" stroke="#e11d48" stroke-width="3"/>
  <text x="575" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">Quartet (q)</text>
  <text x="575" y="114" text-anchor="middle" font-size="8" fill="#64748b">n=3 · ratio 1:3:3:1</text>
</svg>
`, 'First-order splitting patterns follow Pascal\'s triangle. Classic ethyl group signature: triplet (3H) + quartet (2H).')}

${VS(
  ['Homotopic / Enantiotopic Protons', 'Diastereotopic Protons'],
  [
    'Homotopic: related by proper rotation $C_n$; give <b>1 NMR signal</b>.',
    'Diastereotopic: NOT related by symmetry (e.g., $\\text{CH}_2$ next to a stereocenter or in a rigid alkene $\\text{C=CH}_2$).',
    'Enantiotopic: related by mirror plane $\\sigma$ or inversion $i$; give <b>1 signal</b> in achiral solvents.',
    'Give <b>2 separate NMR signals</b> (different $\\delta$) and can split each other (geminal coupling)!',
  ]
)}

${T(
  ['Coupling Type', 'Typical $J$-value (Hz)', 'Structural Clue'],
  [
    ['Vicinal <i>trans</i> alkene ($^3J_{trans}$)', '12 – 18 Hz', 'Always larger than <i>cis</i>'],
    ['Vicinal <i>cis</i> alkene ($^3J_{cis}$)', '6 – 12 Hz', 'Karplus rule: $\\theta = 0^\\circ$ or $180^\\circ$ max'],
    ['Aromatic <i>ortho</i> ($^3J_o$)', '6 – 9 Hz', 'Diagnostic of 1,2- or 1,4-disubstituted rings'],
    ['Aromatic <i>meta</i> ($^4J_m$)', '1 – 3 Hz', 'Small fine splitting'],
    ['Aromatic <i>para</i> ($^5J_p$)', '0 – 1 Hz', 'Usually unresolved'],
  ]
)}

<h3 data-sec="3. IR Spectroscopy">3. IR Spectroscopy — Stretching Frequencies &amp; Diagnostics</h3>
${C('IR absorption requires a <b>change in dipole moment</b> during vibration. By Hooke\'s law, stronger bonds (higher force constant $k$) and lighter atoms (smaller reduced mass $\\mu$) absorb at higher wavenumber $\\tilde{\\nu}$.')}

${bento(
  span(12, F('Hooke\'s Law for IR Stretching', '$\\tilde{\\nu} = \\dfrac{1}{2\\pi c} \\sqrt{\\dfrac{k}{\\mu}}, \\qquad \\mu = \\dfrac{m_1 m_2}{m_1 + m_2}$', 'Triple bond > Double > Single; C-H > C-D'))
)}

${MAP('Diagnostic IR Wavenumber Regions (4000 to 600 cm-1)', `
<svg viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IR stretching frequency regions from 4000 to 600 cm-1">
  <line x1="28" y1="82" x2="652" y2="82" stroke="#1e293b" stroke-width="2"/>
  <text x="28" y="100" text-anchor="middle" font-size="8.5" fill="#475569">4000</text>
  <line x1="28" y1="78" x2="28" y2="86" stroke="#1e293b" stroke-width="1.3"/>
  <text x="153" y="100" text-anchor="middle" font-size="8.5" fill="#475569">3300</text>
  <line x1="153" y1="78" x2="153" y2="86" stroke="#1e293b" stroke-width="1.3"/>
  <text x="250" y="100" text-anchor="middle" font-size="8.5" fill="#475569">2800</text>
  <line x1="250" y1="78" x2="250" y2="86" stroke="#1e293b" stroke-width="1.3"/>
  <text x="372" y="100" text-anchor="middle" font-size="8.5" fill="#475569">2200</text>
  <line x1="372" y1="78" x2="372" y2="86" stroke="#1e293b" stroke-width="1.3"/>
  <text x="458" y="100" text-anchor="middle" font-size="8.5" fill="#475569">1700</text>
  <line x1="458" y1="78" x2="458" y2="86" stroke="#1e293b" stroke-width="1.3"/>
  <text x="530" y="100" text-anchor="middle" font-size="8.5" fill="#475569">1500</text>
  <line x1="530" y1="78" x2="530" y2="86" stroke="#1e293b" stroke-width="1.3"/>
  <text x="652" y="100" text-anchor="middle" font-size="8.5" fill="#475569">600 cm-1</text>
  <line x1="652" y1="78" x2="652" y2="86" stroke="#1e293b" stroke-width="1.3"/>

  <rect x="64" y="24" width="90" height="44" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="109" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">O-H / N-H</text>
  <text x="109" y="56" text-anchor="middle" font-size="7.5" fill="#7f1d1d">3200-3600</text>

  <rect x="166" y="24" width="84" height="44" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <text x="208" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">C-H stretch</text>
  <text x="208" y="56" text-anchor="middle" font-size="7.5" fill="#78350f">2850-3100</text>

  <rect x="330" y="24" width="68" height="44" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <text x="364" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">C≡C / C≡N</text>
  <text x="364" y="56" text-anchor="middle" font-size="7.5" fill="#1e3a8a">2100-2260</text>

  <rect x="424" y="24" width="66" height="44" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="457" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">C=O (str)</text>
  <text x="457" y="56" text-anchor="middle" font-size="7.5" fill="#14532d">1650-1830</text>

  <rect x="496" y="24" width="52" height="44" rx="5" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1"/>
  <text x="522" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#5b21b6">C=C / Ar</text>
  <text x="522" y="56" text-anchor="middle" font-size="7.5" fill="#4c1d95">1450-1620</text>

  <rect x="556" y="24" width="90" height="44" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
  <text x="601" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">Fingerprint</text>
  <text x="601" y="56" text-anchor="middle" font-size="7.5" fill="#475569">600-1450</text>
</svg>
`, 'Diagnostic IR bands. Always scan 1650–1830 cm-1 first to identify the exact carbonyl class.')}

${T(
  ['Carbonyl Class', 'IR $\\tilde{\\nu}_{\\text{C=O}}$ ($\\text{cm}^{-1}$)', 'Electronic / Structural Note'],
  [
    ['Acid Anhydride', '<b>1820–1830 &amp; 1750–1760</b>', 'Two bands (sym &amp; asym coupled stretch) — JAM CY 2026!'],
    ['Acid Chloride', '1790 – 1810', 'Strong $-I$ effect of Cl raises $\\tilde{\\nu}$'],
    ['Ester', '1735 – 1750', 'Conjugation lowers by ~20 $\\text{cm}^{-1}$'],
    ['Aldehyde', '1720 – 1740', '+ Fermi doublet C–H at 2720 &amp; 2820 $\\text{cm}^{-1}$'],
    ['Ketone', '1710 – 1720', 'Cyclobutanone ~1780; cyclopentanone ~1745 (ring strain raises $\\tilde{\\nu}$)'],
    ['Carboxylic Acid', '1700 – 1715', 'Very broad O–H band at 2500–3300 $\\text{cm}^{-1}$'],
    ['Amide', '1630 – 1680', 'Strong $+M$ donation from N lowers C=O bond order'],
  ]
)}

<h3 data-sec="4. UV-Vis & Woodward-Fieser Rules">4. UV-Vis Spectroscopy &amp; Woodward–Fieser Rules</h3>
${C('UV-Vis spectroscopy probes electronic transitions ($\pi \\to \\pi^*$ and $n \\to \\pi^*$) in conjugated systems. Extending conjugation lowers the HOMO–LUMO gap, causing a <b>bathochromic (red) shift</b> to longer $\\lambda_{\\max}$.')}

${bento(
  span(6, F('Beer–Lambert Law', '$A = \\varepsilon c l = \\log_{10}\\!\\left(\\dfrac{I_0}{I}\\right)$', '$\\varepsilon$ in $\\text{M}^{-1}\\text{cm}^{-1}$')),
  span(6, F('Transition Energy Order', '$\\sigma\\to\\sigma^* > n\\to\\sigma^* > \\pi\\to\\pi^* > n\\to\\pi^*$', '$n\\to\\pi^*$ is weak ($\\varepsilon < 100$)'))
)}

${T(
  ['Woodward–Fieser Rule Component', 'Conjugated Diene ($\\text{nm}$)', 'Enone / $\\alpha,\\beta$-Unsat. C=O ($\\text{nm}$)'],
  [
    ['Parent / Base Value', 'Heteroannular: <b>214</b> · Homoannular: <b>253</b>', 'Acyclic/6-ring: <b>215</b> · 5-ring: <b>202</b>'],
    ['Each double bond extending conjugation', '+30 nm', '+30 nm'],
    ['Exocyclic double bond', '+5 nm', '+5 nm'],
    ['Alkyl substituent / ring residue', '+5 nm each', '$\\alpha$: +10 · $\\beta$: +12 · $\\gamma/\\delta$: +18'],
    ['Homoannular diene component', '(already in base 253)', '+39 nm'],
    ['Auxochrome $-\\text{OR}$', '+6 nm', '$\\alpha$: +35 · $\\beta$: +30 · $\\gamma$: +17'],
  ]
)}

<h3 data-sec="5. Mass Spectrometry">5. Mass Spectrometry — $M^+$, Isotopes &amp; McLafferty Rearrangement</h3>
${C('Mass spectrometry measures the mass-to-charge ratio ($m/z$) of gas-phase radical cations. It gives the exact molecular mass ($M^+$), reveals Cl/Br/N presence, and yields structural fragments.')}

${PTS('High-Yield Mass Spec Rules', [
  '<b>Nitrogen Rule:</b> An odd nominal $M^+$ implies an <b>odd number of N atoms</b> (1, 3, 5...); even $M^+$ implies 0 or even N atoms.',
  '<b>$M+2$ Isotope Peak:</b> One <b>Cl</b> atom gives $M : M+2 = \\mathbf{3 : 1}$. One <b>Br</b> atom gives $M : M+2 = \\mathbf{1 : 1}$.',
  '<b>$\\alpha$-Cleavage:</b> Carbonyls and ethers preferentially cleave the C–C bond adjacent to C=O/O to give resonance-stabilised acylium/oxonium ions.',
  '<b>McLafferty Rearrangement:</b> Carbonyls with a <b>$\\gamma$-hydrogen</b> undergo a 6-membered cyclic transition state transfer, eliminating a neutral alkene to give an even-mass enol radical cation.',
])}

${MAP('McLafferty Rearrangement (6-Membered Cyclic Transition State)', `
<svg viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="McLafferty rearrangement schematic">
  <defs>
    <marker id="qoa-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="20" y="18" width="210" height="86" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
  <text x="125" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Carbonyl with γ-H</text>
  <text x="125" y="64" text-anchor="middle" font-size="10" fill="#334155">O = C(R) - CH2(α) - CH2(β) - CH2(γ)-H</text>
  <text x="125" y="84" text-anchor="middle" font-size="8.5" fill="#dc2626">6-membered cyclic TS</text>

  <line x1="234" y1="61" x2="296" y2="61" stroke="#475569" stroke-width="1.8" marker-end="url(#qoa-arr3)"/>
  <text x="265" y="51" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">β-cleavage</text>

  <rect x="302" y="18" width="174" height="86" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="389" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">Enol Radical Cation</text>
  <text x="389" y="67" text-anchor="middle" font-size="10" fill="#1e3a8a">HO-C(R)=CH2 (•+)</text>
  <text x="389" y="86" text-anchor="middle" font-size="8.5" fill="#1d4ed8">Even m/z (e.g. m/z 58)</text>

  <text x="494" y="66" text-anchor="middle" font-size="14" font-weight="700" fill="#475569">+</text>

  <rect x="514" y="18" width="146" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="587" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Neutral Alkene</text>
  <text x="587" y="67" text-anchor="middle" font-size="10" fill="#14532d">CH2 = CH - R'</text>
  <text x="587" y="86" text-anchor="middle" font-size="8.5" fill="#15803d">Lost as neutral mass</text>
</svg>
`, 'Requires a γ-hydrogen on a sp3 carbon. Characteristic even-mass fragment ion (e.g., m/z 58 for methyl ketones).')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Larmor Magnetic Field Strength (JAM CY 2019 Q44, NAT)',
  'The magnetic field strength required to excite an isolated proton at 300 MHz is ____ T. ($\\gamma_p = 26.75 \\times 10^7\\,\\text{rad T}^{-1}\\text{s}^{-1}$)',
  'Using $\\nu = \\dfrac{\\gamma B_0}{2\\pi}$:<br>$B_0 = \\dfrac{2\\pi \\nu}{\\gamma} = \\dfrac{2\\pi (300 \\times 10^6)}{26.75 \\times 10^7} = \\mathbf{7.05\\,\\text{T}}$ (accepted: 7.0 – 7.1 T).'
)}

${ex('2. Chemically Non-Equivalent Protons (JAM CY 2026 Q43, NAT)',
  'The number of chemically non-equivalent protons in <b>mesitylene / symmetric 1,3,5-trimethylbenzene</b> (or a molecule with 3 identical $\\text{CH}_3$ and 3 identical ring H) is ____.',
  'All three $\\text{CH}_3$ groups are symmetry-equivalent (1 signal, 9H) and all three ring H atoms are equivalent (1 signal, 3H). Total = <b>2 signals</b>.'
)}

${ex('3. Phenol + Anhydride Identification (JAM CY 2026 Q15, MCQ)',
  'A mono-substituted aromatic compound <b>P</b> decolourises $\\text{Br}_2$ water, gives a purple-red colour with aq. $\\text{FeCl}_3$, and dissolves in aq. NaOH. <b>P</b> is acetylated by <b>Q</b> (IR bands at <b>1830 and 1750 cm<sup>−1</sup></b>) to give <b>R</b>.',
  '<b>P</b> is <b>phenol</b> ($\\text{C}_6\\text{H}_5\\text{OH}$). Two strong IR carbonyl bands at 1830 &amp; 1750 cm<sup>−1</sup> uniquely identify <b>Q</b> as <b>acetic anhydride</b> ($(\\text{CH}_3\\text{CO})_2\\text{O}$). Therefore <b>R</b> is <b>phenyl acetate</b>.'
)}

${ex('4. Structure Elucidation of C₉H₁₀O₂ (JAM CY 2022 Q12, MCQ)',
  'Formula $\\text{C}_9\\text{H}_{10}\\text{O}_2$. IR: ~1720 cm<sup>−1</sup>. $^1$H NMR: $\\delta$ 9.72 (t, 1H), 7.1 (d, 2H), 6.7 (d, 2H), 3.8 (s, 3H), 3.6 (d, 2H).',
  'IHD $= 9 - 5 + 1 = 5$ (benzene ring + C=O). $\\delta$ 9.72 (t, 1H) + IR 1720 cm<sup>−1</sup> = $-\\text{CH}_2\\text{CHO}$ aldehyde! $\\delta$ 7.1 (d, 2H) &amp; 6.7 (d, 2H) = <i>para</i>-disubstituted ring. $\\delta$ 3.8 (s, 3H) = $-\\text{OCH}_3$. Compound: <b>2-(4-methoxyphenyl)acetaldehyde</b>.'
)}

${ex('5. D₂O-Exchangeable &amp; Aromatic Splitting (JAM CY 2026 Q12, MCQ)',
  '$^1$H NMR: $\\delta$ 11.6 (s, 1H, $\\text{D}_2\\text{O}$-exchangeable), 7.60 (d, 1H, $J=7.2$), 7.20 (t, 1H, $J=7.2$), 6.90 (d, 1H, $J=7.2$), 3.70 (s, 3H), 3.58 (s, 3H).',
  'The $\\text{D}_2\\text{O}$-exchangeable singlet at $\\delta$ 11.6 indicates a strongly H-bonded phenolic $-\\text{OH}$ or $-\\text{COOH}$. The d–t–d aromatic pattern ($J=7.2$ Hz) shows a <b>1,2,3-trisubstituted</b> benzene ring, with two non-equivalent $-\\text{OCH}_3$ / $-\\text{COOCH}_3$ singlets at 3.70 and 3.58 ppm.'
)}

${ex('6. 2,4-DNP &amp; Lassaigne\'s Test (JAM CY 2022 Q21 &amp; 2019 Q30)',
  '(a) 2,4-Dinitrofluorobenzene + hydrazine yields yellow-orange solid <b>X</b> used to identify group <b>G</b>. (b) Compound formed when an aliphatic amine undergoes Lassaigne\'s test.',
  '(a) <b>X</b> = <b>2,4-dinitrophenylhydrazine (2,4-DNP)</b>; <b>G</b> = <b>carbonyl group (aldehyde/ketone)</b>. (b) Sodium fusion converts C and N of the aliphatic amine into <b>NaCN</b> (sodium cyanide).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM CY exam', [
  'Compute <b>IHD</b> first for every structure elucidation problem: $\\text{IHD} = C - H/2 + N/2 - X/2 + 1$.',
  'For <b>$^1$H NMR signal counting</b>, check symmetry planes ($\\sigma$), rotation axes ($C_n$), and watch for diastereotopic $\\text{CH}_2$ groups.',
  'Remember <b>Fehling\'s test</b> is <b>negative</b> for aromatic aldehydes, while <b>Tollens\'</b> is positive for both.',
  'Dual IR carbonyl bands (<b>1820–1830 &amp; 1750–1760 cm<sup>−1</sup></b>) always signal an <b>acid anhydride</b>.',
  'Check <b>Woodward–Fieser</b> base values: heteroannular 214, homoannular 253, 6-ring enone 215, 5-ring enone 202 nm.',
  'For <b>Mass Spec</b>: odd $M^+$ = odd N; $M+2$ ratio 3:1 = Cl, 1:1 = Br; McLafferty needs a $\\gamma$-H.',
])}
{{CTA}}`
