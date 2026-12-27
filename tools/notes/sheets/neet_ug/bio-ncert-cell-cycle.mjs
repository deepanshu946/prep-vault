import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 11 Chapter 10 revision: Cell Cycle (G1, S, G2, G0), Mitosis (P/M/A/T + Cytokinesis), Meiosis I (Leptotene–Diakinesis) & Meiosis II, and DNA content (2C/4C) vs chromosome number (2n/n) tracking.',
  refs: ['NCERT Class 11 Biology — Ch. 10: Cell Cycle and Cell Division', 'NEET UG PYQs (2017–2025): 33 questions'],
  scope: 'cell-cycle (9 PYQs), mitosis (20 PYQs), meiosis (4 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '33 (2017–2025)'],
  ['Weightage', '3–4 Qs / yr (12–16 marks)'],
  ['Focus', 'Prophase I substages, G0 & S-phase facts, kinetochore/spindle, centromere splitting'],
  ['Traps', 'G0 is metabolically ACTIVE; centrosome duplicates in S; DNA doubles (2C→4C) NOT chromosome number (2n)'],
])}

${MAP('Big-Picture Concept Map — Cell Cycle & Cell Division', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="cc-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="112" height="54" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="64" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">CELL CYCLE</text>
  <text x="64" y="86" text-anchor="middle" font-size="9" fill="#4338ca">24 hr (human)</text>

  <line x1="120" y1="62" x2="152" y2="34" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#cc-arr1)"/>
  <line x1="120" y1="88" x2="152" y2="112" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#cc-arr1)"/>

  <rect x="155" y="10" width="160" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="235" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">INTERPHASE (&gt;95%)</text>
  <text x="235" y="46" text-anchor="middle" font-size="9" fill="#166534">G1 → S (DNA+centrosome) → G2</text>

  <rect x="155" y="86" width="160" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="235" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">M PHASE (&lt;5%)</text>
  <text x="235" y="122" text-anchor="middle" font-size="9" fill="#92400e">Karyokinesis + Cytokinesis</text>

  <line x1="315" y1="36" x2="352" y2="36" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#cc-arr1)"/>
  <rect x="355" y="12" width="128" height="48" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
  <text x="419" y="31" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">G0 (Quiescent)</text>
  <text x="419" y="46" text-anchor="middle" font-size="8.5" fill="#475569">Active, non-dividing</text>

  <line x1="315" y1="102" x2="352" y2="90" stroke="#d97706" stroke-width="1.4" marker-end="url(#cc-arr1)"/>
  <line x1="315" y1="122" x2="352" y2="128" stroke="#d97706" stroke-width="1.4" marker-end="url(#cc-arr1)"/>

  <rect x="355" y="70" width="142" height="36" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="426" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Mitosis (Equational)</text>
  <text x="426" y="99" text-anchor="middle" font-size="8.5" fill="#1d4ed8">2n → two 2n cells</text>

  <rect x="355" y="114" width="142" height="36" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="426" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">Meiosis (Reductional)</text>
  <text x="426" y="143" text-anchor="middle" font-size="8.5" fill="#be185d">2n → four n gametes</text>

  <line x1="497" y1="88" x2="532" y2="104" stroke="#4f46e5" stroke-width="1.3" marker-end="url(#cc-arr1)"/>
  <line x1="497" y1="132" x2="532" y2="118" stroke="#4f46e5" stroke-width="1.3" marker-end="url(#cc-arr1)"/>

  <rect x="535" y="82" width="136" height="58" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="603" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">CYTOKINESIS</text>
  <text x="603" y="117" text-anchor="middle" font-size="8.5" fill="#4338ca">Animal: Cell furrow</text>
  <text x="603" y="130" text-anchor="middle" font-size="8.5" fill="#4338ca">Plant: Cell plate</text>
</svg>`, 'High-level roadmap of the eukaryotic cell cycle. NEET tests sequence, G0 metabolic state, S-phase duplication, Prophase I substages, and centromere splitting.')}

<h3 data-sec="Cell Cycle & Interphase">1. Cell Cycle &amp; Interphase (G₁, S, G₂, G₀)</h3>
${C('The sequence of events by which a cell duplicates its genome, synthesises the other constituents of the cell, and eventually divides into two daughter cells is termed the <b>cell cycle</b>. In a typical eukaryotic (human) cell dividing in culture, the cycle lasts approximately <b>24 hours</b>; in <b>yeast</b>, it takes only about <b>90 minutes</b>. Duration varies from organism to organism and cell type to cell type.')}

<div style="text-align:center;margin:10px 0;">
<svg viewBox="0 0 680 210" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="cc-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Center circle -->
  <circle cx="170" cy="108" r="76" fill="none" stroke="#e2e8f0" stroke-width="26"/>
  <!-- G1 arc (top-right to bottom-right ~45%) -->
  <path d="M 170 32 A 76 76 0 0 1 215 170" fill="none" stroke="#3b82f6" stroke-width="26"/>
  <!-- S arc (bottom-right to left ~30%) -->
  <path d="M 215 170 A 76 76 0 0 1 97 128" fill="none" stroke="#10b981" stroke-width="26"/>
  <!-- G2 arc (left to top-left ~20%) -->
  <path d="M 97 128 A 76 76 0 0 1 135 40" fill="none" stroke="#f59e0b" stroke-width="26"/>
  <!-- M arc (top-left to top ~5%) -->
  <path d="M 135 40 A 76 76 0 0 1 170 32" fill="none" stroke="#ef4444" stroke-width="26"/>

  <circle cx="170" cy="108" r="46" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <text x="170" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Cell Cycle</text>
  <text x="170" y="118" text-anchor="middle" font-size="9" fill="#64748b">~24 hr (Human)</text>

  <!-- Arc labels -->
  <text x="242" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">G1</text>
  <text x="152" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">S</text>
  <text x="102" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">G2</text>
  <text x="152" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">M</text>

  <!-- G0 exit arrow -->
  <path d="M 244 128 L 288 128" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#cc-arr2)"/>
  <rect x="291" y="108" width="90" height="40" rx="7" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
  <text x="336" y="125" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">G0 Phase</text>
  <text x="336" y="139" text-anchor="middle" font-size="8" fill="#475569">Quiescent stage</text>

  <!-- Right summary cards -->
  <rect x="405" y="18" width="265" height="38" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="417" y="34" font-size="9.5" font-weight="700" fill="#1e40af">G1 (Gap 1): ~11 hr</text>
  <text x="417" y="48" font-size="8.5" fill="#1e3a8a">Metabolically active, grows, NO DNA replication</text>

  <rect x="405" y="64" width="265" height="38" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="417" y="80" font-size="9.5" font-weight="700" fill="#065f46">S (Synthesis): ~8 hr</text>
  <text x="417" y="94" font-size="8.5" fill="#064e3b">DNA doubles (2C→4C); centrosome duplicates</text>

  <rect x="405" y="110" width="265" height="38" rx="6" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="417" y="126" font-size="9.5" font-weight="700" fill="#92400e">G2 (Gap 2): ~4 hr</text>
  <text x="417" y="140" font-size="8.5" fill="#78350f">Proteins (e.g. tubulin) &amp; RNA synthesised</text>

  <rect x="405" y="156" width="265" height="38" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
  <text x="417" y="172" font-size="9.5" font-weight="700" fill="#991b1b">M Phase (Mitosis): ~1 hr (&lt;5%)</text>
  <text x="417" y="186" font-size="8.5" fill="#7f1d1d">Karyokinesis (P, M, A, T) + Cytokinesis</text>
</svg>
</div>

${T(
  ['Phase', 'Key Events', 'DNA Content', 'Chr. No.', 'Centrosome'],
  [
    ['<b>G₁ (Gap 1)</b>', 'Interval between mitosis &amp; initiation of DNA replication; cell is metabolically active and continuously grows.', '2C', '2n', '1 (undivided)'],
    ['<b>S (Synthesis)</b>', 'DNA replication occurs in the <b>nucleus</b>; centriole/centrosome duplicates in the <b>cytoplasm</b> (animal cells).', '2C → 4C', '<b>2n (unchanged!)</b>', '1 → 2'],
    ['<b>G₂ (Gap 2)</b>', 'Proteins synthesised in preparation for mitosis while cell growth continues.', '4C', '2n', '2'],
    ['<b>G₀ (Quiescent)</b>', 'Cells exit G₁ (e.g., heart cells) into an inactive stage for division; <b>metabolically active</b>, no proliferation unless called on.', '2C', '2n', '1'],
  ]
)}

${bento(
  span(6, F('Interphase Duration', '$\\text{Interphase} > 95\\%\\text{ of cell cycle}$', 'Resting phase only in name; intense preparation')),
  span(6, F('S-phase Rule', '$2C \\xrightarrow{S} 4C, \\quad 2n \\xrightarrow{S} 2n$', 'DNA doubles, chromosome number does NOT change'))
)}

${NCERT('“In animal cells, during the S phase, DNA replication begins in the nucleus, and the centriole duplicates in the cytoplasm.” — NCERT Class 11, p. 163')}
${trap('<b>NEET 2023 PYQ Trap:</b> Statement I: “During G₀ phase of cell cycle, the cell is metabolically inactive.” — <b>FALSE!</b> G₀ cells remain <b>metabolically active</b>; they only stop proliferating.')}

<h3 data-sec="DNA Content & Ploidy Tracking">2. DNA Content (2C / 4C) &amp; Chromosome Number (2n / n)</h3>
${C('Many NEET numericals give DNA content (e.g., 2C = 20 pg) and chromosome number (e.g., 2n = 16) at G₁ and ask for values at G₂, metaphase, meiosis I end, or gamete stage. Use the visual graph below to lock in every transition.')}

<div style="text-align:center;margin:10px 0;">
<svg viewBox="0 0 680 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Axes -->
  <line x1="58" y1="22" x2="58" y2="165" stroke="#334155" stroke-width="1.5"/>
  <line x1="58" y1="165" x2="655" y2="165" stroke="#334155" stroke-width="1.5"/>
  <!-- Gridlines -->
  <line x1="58" y1="128" x2="655" y2="128" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="58" y1="90" x2="655" y2="90" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="58" y1="52" x2="655" y2="52" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- Y-axis labels -->
  <text x="50" y="132" text-anchor="end" font-size="9.5" font-weight="600" fill="#475569">1C</text>
  <text x="50" y="94" text-anchor="end" font-size="9.5" font-weight="600" fill="#475569">2C</text>
  <text x="50" y="56" text-anchor="end" font-size="9.5" font-weight="600" fill="#475569">4C</text>
  <text x="18" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b" transform="rotate(-90 18 96)">DNA Content</text>

  <!-- Mitosis DNA curve (solid indigo) -->
  <polyline points="80,90 140,90 215,52 290,52 345,52 385,90 420,90" fill="none" stroke="#4f46e5" stroke-width="2.6"/>
  <!-- Meiosis DNA curve (dashed magenta) branching after G2 -->
  <polyline points="290,52 385,52 435,90 505,90 555,128 630,128" fill="none" stroke="#db2777" stroke-width="2.4" stroke-dasharray="6,3"/>

  <!-- X-axis labels -->
  <text x="108" y="182" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">G1</text>
  <text x="178" y="182" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">S</text>
  <text x="255" y="182" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">G2</text>
  <text x="345" y="182" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">M / MI</text>
  <text x="415" y="182" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">End MI</text>
  <text x="495" y="182" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">Interk.</text>
  <text x="588" y="182" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">End MII</text>

  <!-- Point labels -->
  <circle cx="80" cy="90" r="3.5" fill="#4f46e5"/>
  <text x="95" y="82" font-size="8.5" fill="#312e81" font-weight="600">2C, 2n</text>
  <circle cx="290" cy="52" r="3.5" fill="#4f46e5"/>
  <text x="275" y="42" text-anchor="middle" font-size="8.5" fill="#312e81" font-weight="600">4C, 2n</text>
  <circle cx="420" cy="90" r="3.5" fill="#4f46e5"/>
  <text x="418" y="106" text-anchor="middle" font-size="8.5" fill="#4f46e5" font-weight="600">Mitosis: 2C, 2n</text>
  <circle cx="470" cy="90" r="3.5" fill="#db2777"/>
  <text x="480" y="80" text-anchor="middle" font-size="8.5" fill="#db2777" font-weight="600">After MI: 2C, n</text>
  <circle cx="628" cy="128" r="3.5" fill="#db2777"/>
  <text x="605" y="144" text-anchor="middle" font-size="8.5" fill="#db2777" font-weight="600">Gamete: 1C, n</text>

  <!-- Legend -->
  <line x1="470" y1="26" x2="496" y2="26" stroke="#4f46e5" stroke-width="2.6"/>
  <text x="502" y="29" font-size="9" font-weight="600" fill="#1e293b">Mitosis path</text>
  <line x1="568" y1="26" x2="594" y2="26" stroke="#db2777" stroke-width="2.4" stroke-dasharray="5,2"/>
  <text x="600" y="29" font-size="9" font-weight="600" fill="#1e293b">Meiosis path</text>
</svg>
</div>

<h3 data-sec="Mitosis (Equational Division)">3. Mitosis — Equational Division (20 PYQs)</h3>
${C('Mitosis is the most dramatic period of the cell cycle, involving major reorganisation of virtually all cell components. Because the chromosome number in parent and progeny cells remains the same (<b>2n → 2n</b>), it is called <b>equational division</b>. It consists of <b>Karyokinesis</b> (nuclear division: Prophase, Metaphase, Anaphase, Telophase) followed by <b>Cytokinesis</b> (cytoplasmic division).')}

<div style="text-align:center;margin:10px 0;">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Prophase -->
  <rect x="8" y="8" width="122" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="69" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Prophase</text>
  <circle cx="69" cy="70" r="32" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,2"/>
  <line x1="56" y1="56" x2="72" y2="74" stroke="#4f46e5" stroke-width="3" stroke-linecap="round"/>
  <line x1="72" y1="56" x2="56" y2="74" stroke="#4f46e5" stroke-width="3" stroke-linecap="round"/>
  <line x1="68" y1="68" x2="84" y2="86" stroke="#db2777" stroke-width="3" stroke-linecap="round"/>
  <line x1="84" y1="68" x2="68" y2="86" stroke="#db2777" stroke-width="3" stroke-linecap="round"/>
  <text x="69" y="118" text-anchor="middle" font-size="8" fill="#475569">Condensation begins;</text>
  <text x="69" y="130" text-anchor="middle" font-size="8" fill="#475569">NE, ER, Golgi disappear</text>

  <!-- Metaphase -->
  <rect x="142" y="8" width="122" height="132" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="203" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Metaphase</text>
  <circle cx="203" cy="70" r="32" fill="none" stroke="#93c5fd" stroke-width="1.2"/>
  <line x1="203" y1="38" x2="195" y2="70" stroke="#64748b" stroke-width="1"/>
  <line x1="203" y1="38" x2="211" y2="70" stroke="#64748b" stroke-width="1"/>
  <line x1="203" y1="102" x2="195" y2="70" stroke="#64748b" stroke-width="1"/>
  <line x1="203" y1="102" x2="211" y2="70" stroke="#64748b" stroke-width="1"/>
  <line x1="186" y1="70" x2="220" y2="70" stroke="#4f46e5" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="195" cy="70" r="2.5" fill="#dc2626"/>
  <circle cx="211" cy="70" r="2.5" fill="#dc2626"/>
  <text x="203" y="118" text-anchor="middle" font-size="8" fill="#1e40af">Spindle → kinetochore;</text>
  <text x="203" y="130" text-anchor="middle" font-size="8" fill="#1e40af">best for morphology</text>

  <!-- Anaphase -->
  <rect x="276" y="8" width="122" height="132" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>
  <text x="337" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Anaphase</text>
  <circle cx="337" cy="70" r="32" fill="none" stroke="#fcd34d" stroke-width="1.2"/>
  <path d="M 322 54 L 337 64 L 352 54" fill="none" stroke="#4f46e5" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M 322 86 L 337 76 L 352 86" fill="none" stroke="#db2777" stroke-width="2.6" stroke-linecap="round"/>
  <text x="337" y="118" text-anchor="middle" font-size="8" fill="#92400e">Centromeres split;</text>
  <text x="337" y="130" text-anchor="middle" font-size="8" fill="#92400e">chromatids → poles</text>

  <!-- Telophase -->
  <rect x="410" y="8" width="122" height="132" rx="8" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.2"/>
  <text x="471" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Telophase</text>
  <circle cx="471" cy="54" r="15" fill="none" stroke="#10b981" stroke-width="1.4"/>
  <circle cx="471" cy="88" r="15" fill="none" stroke="#10b981" stroke-width="1.4"/>
  <text x="471" y="118" text-anchor="middle" font-size="8" fill="#065f46">Decondensation; NE,</text>
  <text x="471" y="130" text-anchor="middle" font-size="8" fill="#065f46">nucleolus, ER reform</text>

  <!-- Cytokinesis -->
  <rect x="544" y="8" width="128" height="132" rx="8" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="1.2"/>
  <text x="608" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">Cytokinesis</text>
  <rect x="562" y="42" width="38" height="58" rx="16" fill="none" stroke="#db2777" stroke-width="1.4"/>
  <line x1="562" y1="71" x2="600" y2="71" stroke="#db2777" stroke-width="1.4" stroke-dasharray="2,2"/>
  <text x="581" y="111" text-anchor="middle" font-size="7.5" fill="#9d174d">Furrow</text>
  <rect x="612" y="42" width="44" height="58" rx="4" fill="none" stroke="#16a34a" stroke-width="1.4"/>
  <line x1="612" y1="71" x2="656" y2="71" stroke="#16a34a" stroke-width="2"/>
  <text x="634" y="111" text-anchor="middle" font-size="7.5" fill="#166534">Cell plate</text>
  <text x="608" y="128" text-anchor="middle" font-size="8" fill="#831843">Animal vs Plant</text>
</svg>
</div>

${T(
  ['Stage', 'Diagnostic Features (Direct NCERT Lines)'],
  [
    ['<b>Prophase</b>', 'Initiation of chromosomal material condensation; centrosomes move to opposite poles; mitotic apparatus formed. By the end, <b>Golgi complexes, ER, nucleolus &amp; nuclear envelope disappear</b>.'],
    ['<b>Metaphase</b>', 'Complete disintegration of nuclear envelope; condensation <b>completed</b> (best stage to study chromosome <b>morphology</b>). Spindle fibres attach to <b>kinetochores</b> (disc-shaped structures at centromere surface). Chromosomes align at <b>metaphase plate</b>.'],
    ['<b>Anaphase</b>', '<b>Centromeres split and chromatids separate</b>; chromatids move to opposite poles with centromere leading (arms trailing).'],
    ['<b>Telophase</b>', 'Chromosomes cluster at opposite poles and lose individuality (decondense). <b>Nuclear envelope, nucleolus, Golgi complex &amp; ER reform</b>.'],
    ['<b>Cytokinesis</b>', '<b>Animal cell:</b> centripetal furrow in plasma membrane. <b>Plant cell:</b> centrifugal cell plate (middle lamella). If karyokinesis is not followed by cytokinesis → <b>syncytium</b> (multinucleate, e.g. liquid endosperm in coconut).'],
  ]
)}

${T(
  ['Chromosome Type (Centromere Position)', 'Arm Ratio / Shape (Anaphase)', 'NEET 2022 Matching'],
  [
    ['<b>Metacentric</b>', 'Middle centromere; 2 equal arms (V-shape)', 'Centromere in the middle'],
    ['<b>Sub-metacentric</b>', 'Slightly away from middle; 1 shorter, 1 longer arm (L-shape)', 'Near middle'],
    ['<b>Acrocentric</b>', 'Close to one end; 1 extremely short, 1 very long arm (J-shape)', 'Close to the end'],
    ['<b>Telocentric</b>', 'Terminal centromere (I-shape)', 'At the terminal end'],
  ]
)}

<h3 data-sec="Meiosis I — Prophase I Substages">4. Meiosis I &amp; Prophase I Substages (Highest Yield!)</h3>
${C('Meiosis produces <b>four haploid (n) daughter cells</b> from a single diploid (2n) cell via two sequential cycles of nuclear and cell division (<b>Meiosis I</b> and <b>Meiosis II</b>), but only <b>ONE cycle of DNA replication</b> (in S-phase before Meiosis I). Prophase I is much longer and more complex than mitotic prophase, divided into <b>5 substages</b> based on chromosomal behaviour:')}

<div style="text-align:center;margin:10px 0;">
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="cc-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <!-- 5 boxes -->
  <rect x="6" y="14" width="118" height="100" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
  <text x="65" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">1. Leptotene</text>
  <text x="65" y="54" text-anchor="middle" font-size="8.2" fill="#334155">Thin threads visible</text>
  <text x="65" y="68" text-anchor="middle" font-size="8.2" fill="#334155">under light microscope</text>
  <text x="65" y="88" text-anchor="middle" font-size="8" font-weight="600" fill="#4f46e5">Compaction starts</text>

  <line x1="124" y1="64" x2="140" y2="64" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#cc-arr3)"/>

  <rect x="142" y="14" width="118" height="100" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="201" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">2. Zygotene</text>
  <text x="201" y="54" text-anchor="middle" font-size="8.2" fill="#1e40af">Synapsis (pairing)</text>
  <text x="201" y="68" text-anchor="middle" font-size="8.2" fill="#1e40af">Synaptonemal complex</text>
  <text x="201" y="88" text-anchor="middle" font-size="8" font-weight="600" fill="#2563eb">Bivalent / Tetrad</text>

  <line x1="260" y1="64" x2="276" y2="64" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#cc-arr3)"/>

  <rect x="278" y="14" width="122" height="100" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.6"/>
  <text x="339" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">3. Pachytene ★</text>
  <text x="339" y="54" text-anchor="middle" font-size="8.2" fill="#9d174d">Recombination nodules</text>
  <text x="339" y="68" text-anchor="middle" font-size="8.2" fill="#9d174d">Crossing over (non-sister)</text>
  <text x="339" y="88" text-anchor="middle" font-size="8" font-weight="700" fill="#db2777">Enzyme: Recombinase</text>

  <line x1="400" y1="64" x2="416" y2="64" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#cc-arr3)"/>

  <rect x="418" y="14" width="120" height="100" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.3"/>
  <text x="478" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">4. Diplotene</text>
  <text x="478" y="54" text-anchor="middle" font-size="8.2" fill="#92400e">SC dissolution</text>
  <text x="478" y="68" text-anchor="middle" font-size="8.2" fill="#92400e">X-shaped chiasmata</text>
  <text x="478" y="88" text-anchor="middle" font-size="8" font-weight="600" fill="#b45309">Oocyte arrest stage</text>

  <line x1="538" y1="64" x2="554" y2="64" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#cc-arr3)"/>

  <rect x="556" y="14" width="118" height="100" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.3"/>
  <text x="615" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">5. Diakinesis</text>
  <text x="615" y="54" text-anchor="middle" font-size="8.2" fill="#166534">Terminalisation of</text>
  <text x="615" y="68" text-anchor="middle" font-size="8.2" fill="#166534">chiasmata completes</text>
  <text x="615" y="88" text-anchor="middle" font-size="8" font-weight="600" fill="#15803d">NE &amp; nucleolus gone</text>
</svg>
</div>

${T(
  ['Meiosis Stage', 'Key Event', 'Centromere Split?'],
  [
    ['<b>Metaphase I</b>', 'Bivalent chromosomes align on the equatorial plate; microtubules from opposite poles attach to kinetochores of <b>homologous chromosomes</b>.', 'No'],
    ['<b>Anaphase I</b>', 'Homologous chromosomes separate; <b>sister chromatids remain associated at their centromeres</b>.', '<b>NO!</b>'],
    ['<b>Telophase I / Interkinesis</b>', 'Short-lived stage between MI &amp; MII. <b>NO DNA replication</b> occurs during interkinesis.', 'No'],
    ['<b>Metaphase II</b>', 'Chromosomes align at equator; microtubules attach to kinetochores of <b>sister chromatids</b>.', 'No'],
    ['<b>Anaphase II</b>', 'Simultaneous splitting of centromere of each chromosome; sister chromatids move to opposite poles.', '<b>YES!</b> (like mitosis)'],
  ]
)}

${key('<b>Mnemonic for Prophase I:</b> <b>L</b>azy <b>Z</b>ebras <b>P</b>lay <b>D</b>rums <b>D</b>aily → Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis.')}
${trap('<b>Two Classic NEET Traps:</b> (1) Crossing over occurs between <b>NON-SISTER</b> chromatids of homologous chromosomes (NOT sister chromatids). (2) Centromere splits in <b>Anaphase II</b> (and Mitotic Anaphase), <b>NOT</b> in Anaphase I!')}

<h3 data-sec="Mitosis vs Meiosis">5. Mitosis vs Meiosis — Complete Comparison</h3>
<div style="text-align:center;margin:10px 0;">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Mitosis side -->
  <rect x="8" y="8" width="322" height="104" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="169" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">MITOSIS (Equational)</text>
  <circle cx="56" cy="68" r="22" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="56" y="71" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">2n (4C)</text>
  <line x1="80" y1="62" x2="148" y2="48" stroke="#2563eb" stroke-width="1.4"/>
  <line x1="80" y1="74" x2="148" y2="88" stroke="#2563eb" stroke-width="1.4"/>
  <circle cx="172" cy="48" r="18" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/>
  <text x="172" y="51" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">2n (2C)</text>
  <circle cx="172" cy="88" r="18" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/>
  <text x="172" y="91" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">2n (2C)</text>
  <text x="260" y="62" text-anchor="middle" font-size="8.5" fill="#1e40af">1 division</text>
  <text x="260" y="76" text-anchor="middle" font-size="8.5" fill="#1e40af">No crossing over</text>
  <text x="260" y="90" text-anchor="middle" font-size="8.5" fill="#1e40af">2 identical cells</text>

  <!-- Meiosis side -->
  <rect x="346" y="8" width="326" height="104" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="509" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">MEIOSIS (Reductional)</text>
  <circle cx="388" cy="68" r="20" fill="#fce7f3" stroke="#db2777" stroke-width="1.4"/>
  <text x="388" y="71" text-anchor="middle" font-size="9" font-weight="700" fill="#831843">2n (4C)</text>
  <line x1="409" y1="62" x2="452" y2="50" stroke="#db2777" stroke-width="1.3"/>
  <line x1="409" y1="74" x2="452" y2="86" stroke="#db2777" stroke-width="1.3"/>
  <circle cx="472" cy="50" r="16" fill="#fbcfe8" stroke="#be185d" stroke-width="1.3"/>
  <text x="472" y="53" text-anchor="middle" font-size="8.5" font-weight="700" fill="#831843">n (2C)</text>
  <circle cx="472" cy="86" r="16" fill="#fbcfe8" stroke="#be185d" stroke-width="1.3"/>
  <text x="472" y="89" text-anchor="middle" font-size="8.5" font-weight="700" fill="#831843">n (2C)</text>
  <line x1="489" y1="46" x2="532" y2="40" stroke="#be185d" stroke-width="1.2"/>
  <line x1="489" y1="54" x2="532" y2="58" stroke="#be185d" stroke-width="1.2"/>
  <line x1="489" y1="82" x2="532" y2="78" stroke="#be185d" stroke-width="1.2"/>
  <line x1="489" y1="90" x2="532" y2="96" stroke="#be185d" stroke-width="1.2"/>
  <circle cx="550" cy="40" r="10" fill="#f9a8d4" stroke="#9d174d" stroke-width="1"/>
  <circle cx="550" cy="60" r="10" fill="#f9a8d4" stroke="#9d174d" stroke-width="1"/>
  <circle cx="550" cy="80" r="10" fill="#f9a8d4" stroke="#9d174d" stroke-width="1"/>
  <circle cx="550" cy="100" r="10" fill="#f9a8d4" stroke="#9d174d" stroke-width="1"/>
  <text x="615" y="58" text-anchor="middle" font-size="8.5" fill="#9d174d">2 divisions</text>
  <text x="615" y="72" text-anchor="middle" font-size="8.5" fill="#9d174d">Crossing over</text>
  <text x="615" y="86" text-anchor="middle" font-size="8.5" fill="#9d174d">4 n (1C) cells</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Sequence of Cell Cycle (NEET UG 2024)', 'Arrange in correct sequence: (A) G₂ phase, (B) Cytokinesis, (C) S phase, (D) Karyokinesis, (E) G₁ phase.', '<b>Correct order:</b> E (G₁) → C (S) → A (G₂) → D (Karyokinesis) → B (Cytokinesis). Interphase always proceeds G₁ → S → G₂, followed by M-phase (karyokinesis then cytokinesis).')}
${ex('2. Prophase I Matching (NEET UG 2024)', 'Match: (A) Diakinesis, (B) Pachytene, (C) Zygotene, (D) Leptotene with (I) Synaptonemal complex, (II) Completion of terminalisation of chiasmata, (III) Thin threads, (IV) Recombination nodules.', '<b>A–II, B–IV, C–I, D–III.</b> Remember: SC forms in Zygotene, dissolves in Diplotene; recombination nodules appear in Pachytene; terminalisation completes in Diakinesis.')}
${ex('3. G₀ &amp; S-phase Statement Check (NEET UG 2023)', 'Statement I: During G₀ phase, the cell is metabolically inactive. Statement II: The centrosome undergoes duplication during S phase of interphase.', '<b>Statement I is incorrect, Statement II is correct.</b> G₀ cells are metabolically active but do not proliferate. Centrosome duplicates in the cytoplasm during S-phase.')}
${ex('4. Centromere Splitting in Meiosis (NEET UG 2023)', 'Which stage of meiosis involves division of centromere?', '<b>Anaphase II.</b> In Anaphase I, homologous chromosomes separate while centromeres stay intact. Only in Anaphase II do centromeres split, separating sister chromatids.')}
${ex('5. Spindle Fibre Attachment (NEET UG 2024 / 2025)', 'Spindle fibers attach to kinetochores of chromosomes during which stage, and what is their main function?', 'Attachment occurs during <b>Metaphase</b> (at the disc-shaped kinetochores). Main function: <b>movement/separation of chromosomes (chromatids) to opposite poles</b> during anaphase.')}
${ex('6. DNA &amp; Chromosome Numerical', 'If a diploid cell has 2n = 16 chromosomes and 2C = 20 pg DNA at G₁ phase, what are the values at (a) G₂ phase, (b) end of Meiosis I, and (c) end of Meiosis II?', '(a) <b>G₂:</b> 16 chromosomes, 40 pg DNA (2n, 4C). (b) <b>End of Meiosis I:</b> 8 chromosomes, 20 pg DNA (n, 2C). (c) <b>End of Meiosis II:</b> 8 chromosomes, 10 pg DNA (n, 1C).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the NEET UG exam', [
  'G₁ → S → G₂ → M (Karyokinesis: P → M → A → T) → Cytokinesis.',
  'G₀ = quiescent, <b>metabolically active</b>, non-proliferating (e.g. heart cells).',
  'S-phase: DNA doubles (2C→4C) in nucleus, <b>chromosome number stays 2n</b>, centriole duplicates in cytoplasm.',
  'Metaphase = best stage to study chromosome <b>morphology</b>; Anaphase = best stage to study <b>shape</b> (V, L, J, I).',
  'Prophase I: <b>Leptotene</b> (thin threads) → <b>Zygotene</b> (synapsis, SC, bivalent) → <b>Pachytene</b> (recombination nodules, crossing over, recombinase) → <b>Diplotene</b> (SC dissolves, chiasmata) → <b>Diakinesis</b> (terminalisation complete).',
  'Crossing over is between <b>non-sister chromatids</b> of homologous chromosomes.',
  'Centromere splits in <b>Mitotic Anaphase</b> and <b>Meiotic Anaphase II</b> — NEVER in Anaphase I.',
  'Interkinesis = NO DNA replication.',
  'Cytokinesis: Animal = furrow (centripetal); Plant = cell plate (centrifugal).',
])}
{{CTA}}`
