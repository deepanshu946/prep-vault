import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master all 188 SSC CGL Dice & Cubes PYQs: one-common-face clockwise rule, two-common-face elimination, open-dice nets, and painted-cube cutting formulas.',
  refs: ['R.S. Aggarwal Verbal & Non-Verbal Reasoning', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'Dice (Standard, Ordinary, 2/3/4 Positions, Letters/Symbols, Open Nets) · Cube Painting & Cutting',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '188 total (182 Dice, 6 Cube Painting & Cutting). Almost every shift asks 1–2 Dice questions.'],
  ['Focus', 'Two positions of a dice with letters/numbers (1 common face clockwise rule accounts for ~70%).'],
  ['Traps', 'Assuming every numbered dice is Standard; forgetting clockwise order must start from the SAME common face; confusing "at least" vs "exactly" painted cubes.'],
])}
${MAP('Concept Map — Dice & Cubes Decision Tree', `<svg id="dc-map-svg" viewBox="0 0 680 132" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="240" y="6" width="200" height="30" rx="6" fill="#1e293b"/>
  <text x="340" y="25" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">DICE &amp; CUBES (188 PYQs)</text>
  <line x1="340" y1="36" x2="340" y2="52" stroke="#64748b" stroke-width="1.5"/>
  <line x1="85" y1="52" x2="595" y2="52" stroke="#64748b" stroke-width="1.5"/>
  <line x1="85" y1="52" x2="85" y2="66" stroke="#64748b" stroke-width="1.5"/>
  <line x1="255" y1="52" x2="255" y2="66" stroke="#64748b" stroke-width="1.5"/>
  <line x1="425" y1="52" x2="425" y2="66" stroke="#64748b" stroke-width="1.5"/>
  <line x1="595" y1="52" x2="595" y2="66" stroke="#64748b" stroke-width="1.5"/>
  <rect x="12" y="66" width="146" height="54" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="85" y="85" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">1 Common Face</text>
  <text x="85" y="100" text-anchor="middle" fill="#334155" font-size="9.5">Rotate clockwise</text>
  <text x="85" y="112" text-anchor="middle" fill="#475569" font-size="9">from common face</text>
  <rect x="182" y="66" width="146" height="54" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="255" y="85" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">2 Common Faces</text>
  <text x="255" y="100" text-anchor="middle" fill="#334155" font-size="9.5">Remaining two faces</text>
  <text x="255" y="112" text-anchor="middle" fill="#475569" font-size="9">are opposite each other</text>
  <rect x="352" y="66" width="146" height="54" rx="6" fill="#fff7ed" stroke="#f97316" stroke-width="1.2"/>
  <text x="425" y="85" text-anchor="middle" fill="#c2410c" font-size="11" font-weight="700">Open Dice Nets</text>
  <text x="425" y="100" text-anchor="middle" fill="#334155" font-size="9.5">Alternate faces in</text>
  <text x="425" y="112" text-anchor="middle" fill="#475569" font-size="9">a straight line oppose</text>
  <rect x="522" y="66" width="146" height="54" rx="6" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.2"/>
  <text x="595" y="85" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">Painted Cubes</text>
  <text x="595" y="100" text-anchor="middle" fill="#334155" font-size="9.5">Use n = L / s</text>
  <text x="595" y="112" text-anchor="middle" fill="#475569" font-size="9">0, 1, 2, 3 face formulas</text>
</svg>`, 'Classify the question in 2 seconds: count common faces first, or switch to open-net / painted-cube formulas.')}

<h3 data-sec="Standard vs Ordinary Dice">1. Standard vs Ordinary Dice</h3>
${C('A cube has <b>6 faces, 12 edges, and 8 vertices</b>. Every face is <b>adjacent</b> to 4 faces and <b>opposite</b> to exactly 1 face. Opposite faces can <i>never</i> be seen together in any single view.')}
${VS('Standard Dice (Fixed Opposite Sum = 7)', [
  'Opposite faces always sum to <b>7</b>: (1↔6), (2↔5), (3↔4).',
  'Sum of any two <b>adjacent</b> visible faces is <b>never 7</b>.',
  'Used when only 1 position is shown (default assumption if no adjacent sum equals 7).',
], 'Ordinary / General Dice', [
  'Sum of at least one pair of <b>adjacent</b> visible faces equals <b>7</b> (e.g., 2 &amp; 5 together).',
  'Opposite faces are <b>NOT fixed</b>; must deduce from multiple positions.',
  'Letter/symbol/color dice always behave like General Dice.',
])}
${`<div style="margin:8px 0;text-align:center"><svg id="dc-types-svg" viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Standard Dice -->
  <polygon points="150,20 205,45 150,70 95,45" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <polygon points="95,45 150,70 150,115 95,90" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>
  <polygon points="150,70 205,45 205,90 150,115" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="150" y="50" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">1</text>
  <text x="122" y="86" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">2</text>
  <text x="178" y="86" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">3</text>
  <text x="150" y="128" text-anchor="middle" font-size="10.5" fill="#1e40af" font-weight="600">Standard: 1+2=3, 1+3=4, 2+3=5 (none = 7)</text>
  <!-- Ordinary Dice -->
  <polygon points="480,20 535,45 480,70 425,45" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.6"/>
  <polygon points="425,45 480,70 480,115 425,90" fill="#fecaca" stroke="#b91c1c" stroke-width="1.6"/>
  <polygon points="480,70 535,45 535,90 480,115" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.6"/>
  <text x="480" y="50" text-anchor="middle" font-size="18" font-weight="700" fill="#7f1d1d">2</text>
  <text x="452" y="86" text-anchor="middle" font-size="18" font-weight="700" fill="#7f1d1d">5</text>
  <text x="508" y="86" text-anchor="middle" font-size="18" font-weight="700" fill="#7f1d1d">4</text>
  <text x="480" y="128" text-anchor="middle" font-size="10.5" fill="#991b1b" font-weight="600">Ordinary: 2+5=7 (adjacent sum = 7)</text>
</svg></div>`}
${trap('In SSC CGL, even numbered dice (e.g., faces 3, 5, 6, 7, 8, 9 or 9, 2, 5, 3, 8, 6) are NOT standard 1–6 dice. Never apply the "sum = 7" rule unless the problem shows only one position of a 1–6 die with no adjacent pair summing to 7.')}

<h3 data-sec="One-Common-Face Rule">2. One-Common-Face Rule (Most Asked — ~70% PYQs)</h3>
${C('When two views of the same dice share <b>exactly ONE common face</b>, start from that common face and write the three visible faces in <b>clockwise order</b> for both views. Aligning the two rows gives all three opposite pairs instantaneously.')}
${`<div style="margin:8px 0;text-align:center"><svg id="dc-one-svg" viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Die 1 -->
  <polygon points="110,18 165,43 110,68 55,43" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <polygon points="55,43 110,68 110,113 55,88" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <polygon points="110,68 165,43 165,88 110,113" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="110" y="48" text-anchor="middle" font-size="17" font-weight="700" fill="#dc2626">T</text>
  <text x="82" y="84" text-anchor="middle" font-size="17" font-weight="700" fill="#1e3a8a">Q</text>
  <text x="138" y="84" text-anchor="middle" font-size="17" font-weight="700" fill="#1e3a8a">P</text>
  <text x="110" y="132" text-anchor="middle" font-size="10" fill="#334155">View 1: T → P → Q (CW)</text>
  <!-- Die 2 -->
  <polygon points="270,18 325,43 270,68 215,43" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <polygon points="215,43 270,68 270,113 215,88" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <polygon points="270,68 325,43 325,88 270,113" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="270" y="48" text-anchor="middle" font-size="17" font-weight="700" fill="#dc2626">T</text>
  <text x="242" y="84" text-anchor="middle" font-size="17" font-weight="700" fill="#1e3a8a">V</text>
  <text x="298" y="84" text-anchor="middle" font-size="17" font-weight="700" fill="#1e3a8a">U</text>
  <text x="270" y="132" text-anchor="middle" font-size="10" fill="#334155">View 2: T → U → V (CW)</text>
  <!-- Arrow -->
  <line x1="342" y1="68" x2="386" y2="68" stroke="#475569" stroke-width="2"/>
  <polygon points="386,63 398,68 386,73" fill="#475569"/>
  <!-- Alignment box -->
  <rect x="410" y="20" width="256" height="106" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="455" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">T</text>
  <text x="505" y="46" text-anchor="middle" font-size="13" fill="#64748b">→</text>
  <text x="545" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">P</text>
  <text x="585" y="46" text-anchor="middle" font-size="13" fill="#64748b">→</text>
  <text x="625" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">Q</text>
  <line x1="455" y1="53" x2="455" y2="69" stroke="#10b981" stroke-width="1.5"/>
  <line x1="545" y1="53" x2="545" y2="69" stroke="#10b981" stroke-width="1.5"/>
  <line x1="625" y1="53" x2="625" y2="69" stroke="#10b981" stroke-width="1.5"/>
  <text x="455" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">T</text>
  <text x="505" y="84" text-anchor="middle" font-size="13" fill="#64748b">→</text>
  <text x="545" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">U</text>
  <text x="585" y="84" text-anchor="middle" font-size="13" fill="#64748b">→</text>
  <text x="625" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">V</text>
  <text x="538" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">P ↔ U,  Q ↔ V,  T ↔ S (missing)</text>
</svg></div>`}
${key('The <b>hidden/missing face</b> from the 6 given symbols is ALWAYS opposite to the <b>common face</b>. That alone solves most SSC CGL questions in under 5 seconds without even rotating!')}

<h3 data-sec="Two-Common & No-Common Rules">3. Two-Common-Faces &amp; No-Common-Face Rules</h3>
${T(
  ['Common Faces', 'Rule / Shortcut', 'What You Get'],
  [
    ['<b>1 common face</b>', 'Write both views clockwise starting from the common face; align vertically.', 'All 3 opposite pairs uniquely determined.'],
    ['<b>2 common faces</b>', 'Cancel the two common faces from both views.', 'The 2 remaining faces are <b>definitely opposite</b> each other. The 2 common faces oppose the 2 hidden faces (cannot be split without a 3rd view).'],
    ['<b>0 common faces</b>', 'If standard 1–6 dice: opposite sum = 7. Otherwise (general dice): any face on View 1 could oppose any face on View 2.', 'Check exact wording: "can be" or "cannot be determined" (or compare corresponding positions if standard).'],
    ['<b>3 or 4 views</b>', 'Ignore extra views. Pick ANY two views that share <b>exactly 1 common face</b>.', 'Apply the 1-common-face clockwise rule once.'],
  ]
)}

<h3 data-sec="Open Dice (Unfolded Nets)">4. Open Dice (Unfolded Nets)</h3>
${C('When a cube is unfolded into a flat net of 6 squares, <b>alternate faces along any straight line</b> (row or column) are opposite each other. The remaining two faces that are left over are opposite each other.')}
${`<div style="margin:8px 0;text-align:center"><svg id="dc-nets-svg" viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Net 1: Cross -->
  <rect x="40" y="38" width="28" height="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <rect x="68" y="38" width="28" height="28" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
  <rect x="96" y="38" width="28" height="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <rect x="124" y="38" width="28" height="28" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
  <rect x="68" y="10" width="28" height="28" fill="#bbf7d0" stroke="#15803d" stroke-width="1.4"/>
  <rect x="68" y="66" width="28" height="28" fill="#bbf7d0" stroke="#15803d" stroke-width="1.4"/>
  <text x="54" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1</text>
  <text x="82" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">2</text>
  <text x="110" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">3</text>
  <text x="138" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">4</text>
  <text x="82" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">5</text>
  <text x="82" y="85" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">6</text>
  <text x="96" y="114" text-anchor="middle" font-size="10" fill="#334155">1↔3, 2↔4, 5↔6</text>
  <!-- Net 2: Z-shape -->
  <rect x="260" y="12" width="28" height="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <rect x="260" y="40" width="28" height="28" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
  <rect x="260" y="68" width="28" height="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <rect x="288" y="40" width="28" height="28" fill="#bbf7d0" stroke="#15803d" stroke-width="1.4"/>
  <rect x="316" y="40" width="28" height="28" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
  <rect x="344" y="40" width="28" height="28" fill="#bbf7d0" stroke="#15803d" stroke-width="1.4"/>
  <text x="274" y="31" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">A</text>
  <text x="274" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">B</text>
  <text x="274" y="87" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">C</text>
  <text x="302" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">D</text>
  <text x="330" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">E</text>
  <text x="358" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">F</text>
  <text x="316" y="114" text-anchor="middle" font-size="10" fill="#334155">A↔C, B↔E, D↔F</text>
  <!-- Net 3: Staircase -->
  <rect x="470" y="12" width="28" height="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <rect x="498" y="12" width="28" height="28" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
  <rect x="498" y="40" width="28" height="28" fill="#bbf7d0" stroke="#15803d" stroke-width="1.4"/>
  <rect x="526" y="40" width="28" height="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <rect x="526" y="68" width="28" height="28" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
  <rect x="554" y="68" width="28" height="28" fill="#bbf7d0" stroke="#15803d" stroke-width="1.4"/>
  <text x="484" y="31" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">P</text>
  <text x="512" y="31" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">Q</text>
  <text x="512" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">R</text>
  <text x="540" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">S</text>
  <text x="540" y="87" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">T</text>
  <text x="568" y="87" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">U</text>
  <text x="526" y="114" text-anchor="middle" font-size="10" fill="#334155">P↔S, Q↔T, R↔U (Z-rule)</text>
</svg></div>`}
${key('To verify which folded cube option is <b>possible</b> from an open net: (1) Eliminate any option showing an <b>opposite pair together</b>. (2) Check the <b>clockwise order</b> of the 3 visible faces in the net vs the option.')}

<h3 data-sec="Cube Painting & Cutting">5. Cube Painting &amp; Cutting Formulas</h3>
${C('A big cube of side $L$ is painted on all 6 faces and cut into smaller cubes of side $s$. Let $n = L / s$ be the number of smaller cubes along each edge. Total cuts needed = $3(n - 1)$.')}
${bento(
  span(6, F('Total Smaller Cubes', '$N = n^3$', 'where $n = \\dfrac{\\text{Side of big cube}}{\\text{Side of small cube}}$')),
  span(6, F('3 Faces Painted (Corners)', '$8$', 'Always 8 (for any $n \\ge 2$)')),
)}
${bento(
  span(4, F('2 Faces Painted (Edges)', '$12(n - 2)$', '12 edges, minus 2 corners each')),
  span(4, F('1 Face Painted (Centers)', '$6(n - 2)^2$', '6 faces, inner square only')),
  span(4, F('0 Faces Painted (Inner)', '$(n - 2)^3$', 'Hidden core cube')),
)}
${`<div style="margin:8px 0;text-align:center"><svg id="dc-cube-svg" viewBox="0 0 640 132" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- 3x3 front face -->
  <rect x="60" y="18" width="30" height="30" fill="#fca5a5" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="90" y="18" width="30" height="30" fill="#fde047" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="120" y="18" width="30" height="30" fill="#fca5a5" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="60" y="48" width="30" height="30" fill="#fde047" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="90" y="48" width="30" height="30" fill="#93c5fd" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="120" y="48" width="30" height="30" fill="#fde047" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="60" y="78" width="30" height="30" fill="#fca5a5" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="90" y="78" width="30" height="30" fill="#fde047" stroke="#1e293b" stroke-width="1.2"/>
  <rect x="120" y="78" width="30" height="30" fill="#fca5a5" stroke="#1e293b" stroke-width="1.2"/>
  <text x="75" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">3</text>
  <text x="105" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">2</text>
  <text x="135" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">3</text>
  <text x="75" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">2</text>
  <text x="105" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1</text>
  <text x="135" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">2</text>
  <text x="75" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">3</text>
  <text x="105" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">2</text>
  <text x="135" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">3</text>
  <text x="105" y="124" text-anchor="middle" font-size="10" fill="#334155">n = 3 front face map</text>
  <!-- Legend & n=3,4,5 table -->
  <rect x="210" y="18" width="14" height="14" fill="#fca5a5" stroke="#1e293b"/>
  <text x="230" y="29" font-size="10.5" fill="#1e293b">3 faces (Corner) = 8</text>
  <rect x="210" y="42" width="14" height="14" fill="#fde047" stroke="#1e293b"/>
  <text x="230" y="53" font-size="10.5" fill="#1e293b">2 faces (Edge) = 12(n-2)</text>
  <rect x="210" y="66" width="14" height="14" fill="#93c5fd" stroke="#1e293b"/>
  <text x="230" y="77" font-size="10.5" fill="#1e293b">1 face (Center) = 6(n-2)^2</text>
  <rect x="210" y="90" width="14" height="14" fill="#e2e8f0" stroke="#1e293b"/>
  <text x="230" y="101" font-size="10.5" fill="#1e293b">0 faces (Inner) = (n-2)^3</text>
  <!-- Quick values -->
  <rect x="405" y="18" width="215" height="90" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="512" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">n=3 (27)  |  n=4 (64)  |  n=5 (125)</text>
  <text x="512" y="56" text-anchor="middle" font-size="10" fill="#334155">3-face: 8  |  8  |  8</text>
  <text x="512" y="72" text-anchor="middle" font-size="10" fill="#334155">2-face: 12  |  24  |  36</text>
  <text x="512" y="88" text-anchor="middle" font-size="10" fill="#334155">1-face: 6  |  24  |  54</text>
  <text x="512" y="102" text-anchor="middle" font-size="10" fill="#334155">0-face: 1  |  8  |  27</text>
</svg></div>`}
${trap('<b>At least 2 faces painted</b> = (2-face) + (3-face) = $12(n-2) + 8$. <b>At least 1 face painted</b> = $n^3 - (n-2)^3$. Never confuse "exactly" with "at least"!')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. One-Common-Face Letter Dice (SSC CGL 2025 Tier-2)',
  'Six letters P, Q, S, T, U, V are on a dice. View 1 shows T (top), P (right), Q (front). View 2 shows T (top), U (right), V (front). Find the letter opposite to T.',
  'Only <b>T</b> is common to both views. The 5 visible letters are T, P, Q, U, V. The only missing letter from {P, Q, S, T, U, V} is <b>S</b>. Therefore <b>S</b> is opposite to T. (Bonus: CW order gives P↔U and Q↔V.)')}
${ex('2. One-Common-Face Number Dice (SSC CGL 2024 Tier-1)',
  'Two positions of a dice with faces {3, 5, 6, 7, 8, 9} show: View 1: 8 (top), 6 (right), 5 (front). View 2: 8 (top), 9 (right), 3 (front). Find the number opposite to 5.',
  'Common face = <b>8</b>. Write CW order from 8:<br/>View 1: 8 → 6 → 5<br/>View 2: 8 → 9 → 3<br/>Aligning columns: <b>5 ↔ 3</b>, 6 ↔ 9, and 8 ↔ 7 (missing). Answer: <b>3</b>.')}
${ex('3. Two-Common-Faces Rule (Speed Elimination)',
  'Two positions of a dice show {A, B, C} and {B, C, D}. Which letter is opposite to A?',
  'Common faces are <b>B and C</b>. Cancel both from each view. The remaining faces <b>A</b> and <b>D</b> must be opposite each other. Answer: <b>D</b>.')}
${ex('4. Painted Cube Cutting (SSC CGL PYQ)',
  'A 12 cm cube is painted red on all faces and cut into smaller cubes of side 3 cm. How many small cubes have (a) 2 faces painted, (b) 0 faces painted?',
  '$n = 12 / 3 = 4$.<br/>(a) 2 faces painted = $12(n - 2) = 12(4 - 2) = \\mathbf{24}$.<br/>(b) 0 faces painted = $(n - 2)^3 = (4 - 2)^3 = \\mathbf{8}$.')}
${ex('5. Sanity Check on Open Dice Net',
  'In a standard cross net with 1–2–3–4 in a row and 5 above 2, 6 below 2, can a folded view show 2, 4, and 5 together?',
  'Opposite pairs: 1↔3, <b>2↔4</b>, 5↔6. Since 2 and 4 are opposite faces, they can <b>never</b> appear together in any folded view. <b>Not possible.</b>')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Pre-exam 10-second check', [
  'Count common faces first: 1 common → clockwise rule; 2 common → cancel both, remaining two oppose.',
  'If asked for the face opposite the <b>common face</b>, immediately pick the <b>missing symbol</b> from the 6 faces.',
  'Never assume sum = 7 when the faces are non-standard numbers (e.g., 3, 5, 6, 7, 8, 9) or when any adjacent pair sums to 7.',
  'In open-dice nets, alternate faces in a straight line always oppose; eliminate folded options containing any opposite pair.',
  'Painted cube: verify $n = L/s$ first, and check if the question says <b>exactly</b> or <b>at least</b>.',
])}
{{CTA}}`
