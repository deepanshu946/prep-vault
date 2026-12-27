import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master all SSC CGL Series archetypes—number, alphabet, repeated-block, alphanumeric, and matrix series—using fast difference ladders, EJOTY anchors, and Left/Right position rules.',
  refs: ['R.S. Aggarwal Modern Approach to Verbal & Non-Verbal Reasoning', 'SSC CGL PYQs 2017–2026 (1,423 tagged)'],
  scope: 'number-series (1,398 PYQs), letter-number-series (15 PYQs), alphabet-series (10 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '1,423 total (2017–2026): ~98% tagged under number-series (incl. letter-cluster & continuous blocks), 15 letter-number, 10 alphabet.'],
  ['Focus', 'First/second difference ladders, n² and n³ offsets, EJOTY + opposite-pair shifts, block-length factoring, and Left/Right symbol arithmetic.'],
  ['Traps', 'Forgetting Z→A wrap-around, miscounting blanks in continuous series, adding instead of subtracting same-side positions, or forcing a local fit on wrong-term questions.'],
])}
${MAP('Series Solving Triage Map', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ser-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="112" height="52" rx="8" fill="#0f172a"/>
  <text x="64" y="71" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">SERIES ITEM</text>
  <text x="64" y="87" text-anchor="middle" fill="#cbd5e1" font-size="9.5">15–25 s target</text>

  <line x1="120" y1="74" x2="152" y2="26" stroke="#475569" stroke-width="1.5" marker-end="url(#ser-arr)"/>
  <line x1="120" y1="74" x2="152" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ser-arr)"/>
  <line x1="120" y1="74" x2="152" y2="122" stroke="#475569" stroke-width="1.5" marker-end="url(#ser-arr)"/>

  <rect x="158" y="6" width="150" height="40" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="233" y="23" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Pure Numbers</text>
  <text x="233" y="38" text-anchor="middle" fill="#334155" font-size="9">Δ1, Δ2, ratio, n²/n³, alt</text>

  <rect x="158" y="54" width="150" height="40" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="233" y="71" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Letters / Clusters</text>
  <text x="233" y="86" text-anchor="middle" fill="#334155" font-size="9">EJOTY, mod 26, opposites</text>

  <rect x="158" y="102" width="150" height="40" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="233" y="119" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="700">Blanks / Symbols</text>
  <text x="233" y="134" text-anchor="middle" fill="#334155" font-size="9">Factor len, L/R rule</text>

  <line x1="308" y1="26" x2="342" y2="26" stroke="#475569" stroke-width="1.4" marker-end="url(#ser-arr)"/>
  <line x1="308" y1="74" x2="342" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#ser-arr)"/>
  <line x1="308" y1="122" x2="342" y2="122" stroke="#475569" stroke-width="1.4" marker-end="url(#ser-arr)"/>

  <rect x="348" y="6" width="160" height="40" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>
  <text x="428" y="23" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Slow grow → Δ ladder</text>
  <text x="428" y="38" text-anchor="middle" fill="#475569" font-size="9">Fast grow → ×k ± c or powers</text>

  <rect x="348" y="54" width="160" height="40" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>
  <text x="428" y="71" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Column-by-column shift</text>
  <text x="428" y="86" text-anchor="middle" fill="#475569" font-size="9">Check 1st, 2nd, 3rd pos</text>

  <rect x="348" y="102" width="160" height="40" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>
  <text x="428" y="119" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Split into equal groups</text>
  <text x="428" y="134" text-anchor="middle" fill="#475569" font-size="9">Same side (−) | Opp (+)</text>

  <line x1="508" y1="26" x2="540" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#ser-arr)"/>
  <line x1="508" y1="74" x2="540" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#ser-arr)"/>
  <line x1="508" y1="122" x2="540" y2="78" stroke="#475569" stroke-width="1.3" marker-end="url(#ser-arr)"/>

  <rect x="546" y="48" width="126" height="52" rx="8" fill="#1e293b"/>
  <text x="609" y="71" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700">VERIFY NEXT</text>
  <text x="609" y="87" text-anchor="middle" fill="#cbd5e1" font-size="9">Eliminate options fast</text>
</svg>`, 'Start by classifying the input format; 80% of SSC CGL series crack on the very first pass with this triage.')}

<h3 data-sec="Number Series: Core Patterns">1. Number Series: Core Patterns</h3>
${C('Always look at the <b>growth speed</b> first. Gentle linear growth implies a constant or arithmetic difference; moderate curved growth implies a second difference ($\Delta^2$) or $kn^2$; explosive growth implies multiplication ($\times k \pm c$) or cubes ($n^3 \pm c$). Up-and-down oscillation flags either an <b>alternating operation</b> ($\times 2, -2, \times 2, -2$) or two <b>interleaved series</b>.')}
${bento(
  span(6, F('Difference Ladder (Δ1, Δ2)', '$\Delta_1 = a_{n+1} - a_n, \quad \Delta_2 = \Delta_{1,n+1} - \Delta_{1,n}$', 'If Δ2 is constant, the term rule is quadratic in n.')),
  span(6, F('Standard Power Masks', '$n^2 \pm 1,\; n^2 \pm n,\; n^3 \pm 1,\; n^3 \pm n,\; kn^2$', 'Memorize squares to 30 and cubes to 15.'))
)}
${T(
  ['Growth Clue', 'Signature Family', 'Instant Test / Example'],
  [
    ['Gentle, steady rise', 'AP / Prime / Odd-Even Δ1', '3, 6, 11, 18, 27 → Δ1 = +3, +5, +7, +9 (+11 → 38)'],
    ['Curved, accelerating', 'Quadratic / Δ2 constant', '8, 32, 72, 128 → 2·4, 2·16, 2·36, 2·64 = 2(2n)² → 200'],
    ['3× to 6× jump per step', 'Multiply & adjust (×k ± c)', '2, 5, 13, 35, 97 → ×3−1, ×3−2, ×3−4… or check ratio'],
    ['Rises then dips repeatedly', 'Alternating / Interleaved', '7, 14, 12, 24, 22 → ×2, −2, ×2, −2 (next: 44)'],
    ['Decimal / fraction terms', '×0.5, ×1, ×1.5, ×2…', '10, 5, 5, 7.5, 15 → ×0.5, ×1, ×1.5, ×2 (next: 37.5)'],
    ['Sum of previous two', 'Fibonacci-like / Tribonacci', '2, 3, 5, 8, 13, 21 → a(n) = a(n−1) + a(n−2)'],
    ['Two digits jump oddly', 'Digit-sum / reverse / square', '12, 15, 21, 24, 30 → add own digit sum each step'],
  ]
)}
${key('When Δ1 looks messy on a 5-term series, write Δ2 immediately below it—SSC CGL Tier-1 and Tier-2 frequently hide constant Δ2, prime Δ1 (+2, +3, +5, +7, +11), or consecutive-square Δ1 (+1, +4, +9, +16).')}

<h3 data-sec="Difference Ladder Visual">2. Difference Ladder &amp; Power-Offset Shortcut</h3>
${MAP('Double-Difference Ladder: 8, 32, 72, 128, ?', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="20" y="10" width="82" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="61" y="31" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="700">8</text>
  <rect x="155" y="10" width="82" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="196" y="31" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="700">32</text>
  <rect x="290" y="10" width="82" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="331" y="31" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="700">72</text>
  <rect x="425" y="10" width="82" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="466" y="31" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="700">128</text>
  <rect x="560" y="10" width="88" height="32" rx="6" fill="#16a34a" stroke="#15803d"/>
  <text x="604" y="31" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">200</text>

  <text x="128" y="64" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">+24</text>
  <text x="263" y="64" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">+40</text>
  <text x="398" y="64" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">+56</text>
  <text x="533" y="64" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">+72</text>
  <text x="18" y="64" fill="#64748b" font-size="10" font-weight="600">Δ1</text>

  <line x1="128" y1="72" x2="196" y2="94" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="263" y1="72" x2="196" y2="94" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="263" y1="72" x2="331" y2="94" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="398" y1="72" x2="331" y2="94" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="398" y1="72" x2="466" y2="94" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="533" y1="72" x2="466" y2="94" stroke="#16a34a" stroke-width="1.4"/>

  <rect x="170" y="95" width="52" height="24" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="196" y="111" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">+16</text>
  <rect x="305" y="95" width="52" height="24" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="331" y="111" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">+16</text>
  <rect x="440" y="95" width="52" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="466" y="111" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">+16</text>
  <text x="18" y="111" fill="#64748b" font-size="10" font-weight="600">Δ2</text>
</svg>`, 'Constant Δ2 = +16 gives Δ1(next) = 56 + 16 = 72, so ? = 128 + 72 = 200. Notice also 8×(1², 4, 9, 16, 25).')}
${trap('In <b>Wrong Number Series</b>, never alter the <i>first</i> or <i>last</i> term blindly. A single wrong middle term corrupts <b>two adjacent differences</b> (Δ1 before it and Δ1 after it), while their sum stays equal to the true jump!')}

<h3 data-sec="Alphabet &amp; Letter-Cluster Series">3. Alphabet &amp; Letter-Cluster Series</h3>
${C('Convert every letter to its 1–26 rank in your head using <b>EJOTY</b> (multiples of 5) and <b>CFILORUX</b> (multiples of 3). For multi-letter clusters like <code>ZYA, WVD, TSG, QFJ, ?</code>, track <b>each column independently</b>—never try to read the cluster as a word.')}
${MAP('EJOTY Anchors & Opposite-Pair Symmetry (Sum = 27)', `<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <text x="16" y="22" fill="#475569" font-size="10" font-weight="700">EJOTY (×5):</text>
  <rect x="108" y="6" width="84" height="26" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="150" y="23" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">E = 5</text>
  <rect x="206" y="6" width="84" height="26" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="248" y="23" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">J = 10</text>
  <rect x="304" y="6" width="84" height="26" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="346" y="23" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">O = 15</text>
  <rect x="402" y="6" width="84" height="26" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="444" y="23" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">T = 20</text>
  <rect x="500" y="6" width="84" height="26" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="542" y="23" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Y = 25</text>

  <text x="16" y="60" fill="#475569" font-size="10" font-weight="700">OPPOSITES:</text>
  <text x="150" y="58" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="600">A–Z  (1+26)</text>
  <text x="248" y="58" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="600">B–Y  (2+25)</text>
  <text x="346" y="58" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="600">C–X  (3+24)</text>
  <text x="444" y="58" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="600">D–W  (4+23)</text>
  <text x="542" y="58" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="600">E–V  (5+22)</text>

  <text x="150" y="80" text-anchor="middle" fill="#334155" font-size="10">F–U  |  G–T</text>
  <text x="248" y="80" text-anchor="middle" fill="#334155" font-size="10">H–S  |  I–R</text>
  <text x="346" y="80" text-anchor="middle" fill="#334155" font-size="10">J–Q  |  K–P</text>
  <text x="444" y="80" text-anchor="middle" fill="#334155" font-size="10">L–O  |  M–N</text>
  <rect x="500" y="66" width="164" height="24" rx="4" fill="#fef2f2" stroke="#dc2626"/>
  <text x="582" y="82" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="700">Opp(x) = 27 − Rank(x)</text>

  <text x="340" y="104" text-anchor="middle" fill="#64748b" font-size="9.5">Wrap-around rule: if rank &gt; 26, subtract 26; if rank &lt; 1, add 26 (e.g., A − 2 = Y, Z + 3 = C).</text>
</svg>`, 'Opposite pairs (Sum = 27) and EJOTY cut alphabet-cluster solving time under 10 seconds.')}
${bento(
  span(6, F('Reverse Rank (from Z)', '$R_{\\text{rev}} = 27 - R_{\\text{fwd}}$', 'Z = 1, Y = 2, ..., A = 26')),
  span(6, F('Vowel Jump Trap', '$\\text{A}(1),\\; \\text{E}(5),\\; \\text{I}(9),\\; \\text{O}(15),\\; \\text{U}(21)$', 'E → I → O → U is NOT +4/+4/+4!'))
)}
${trap('In <code>EY, GT, IQ, OL, ?</code>, the first letters are <b>E, G, I, O</b> — check for vowel jumps (E→I→O→U) or interleaved shifts! Always verify whether the letter list is cyclic or vowel-anchored before committing.')}

<h3 data-sec="Continuous / Repeated Letter Series">4. Continuous / Repeated Letter Series</h3>
${C('These fill-in-the-blank strings (e.g. <code>cd_fc_afcdefcde_cdefcde_cdef</code>) look intimidating until you <b>count total characters (letters + blanks)</b> and factor the length into equal repeating blocks.')}
${STEPS('4-Step Block-Factor Method', [
  '<b>Count total length $N$</b> (every visible letter + every underscore blank).',
  '<b>Factor $N$</b> into likely block sizes: 12 → 3×4 or 4×3; 16 → 4×4; 18 → 3×6 or 6×3; 20 → 4×5 or 5×4; 24 → 4×6 or 6×4.',
  '<b>Split with vertical bars</b> (<code>|</code>) and stack blocks mentally; spot the most complete block as your template.',
  '<b>Check variation type:</b> exact repeat (<code>abcd|abcd</code>), cyclic rotation (<code>abc|bca|cab</code>), progressive length (<code>a|ab|abc|abcd</code>), or alternating reverse (<code>ab|ba|ab</code>).',
])}
${key('For <b>prime lengths</b> like 17, 19, or 23, either a single leading/trailing remainder exists (e.g., 16 + 1 or 18 + 1) or the block length grows progressively (e.g., 3, 4, 5, 6).')}

<h3 data-sec="Alphanumeric &amp; Symbol Series">5. Alphanumeric &amp; Symbol Series</h3>
${C('SSC asks positional queries on mixed strings of letters, digits, and symbols (e.g., <code>W % ^ K V P 1 I 7 E O &amp; 2 9 ...</code>). Use the <b>L/R arithmetic shortcut</b> instead of hopping back and forth with your finger.')}
${MAP('Left / Right Position Arithmetic Rule', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="16" y="14" width="204" height="68" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="118" y="34" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">SAME END → SUBTRACT</text>
  <text x="118" y="52" text-anchor="middle" fill="#334155" font-size="10">Left + Left  →  L(big − small)</text>
  <text x="118" y="68" text-anchor="middle" fill="#334155" font-size="10">Right + Right  →  R(big − small)</text>

  <rect x="238" y="14" width="204" height="68" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="340" y="34" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">OPPOSITE END → ADD</text>
  <text x="340" y="52" text-anchor="middle" fill="#334155" font-size="10">Left + Right  →  from end</text>
  <text x="340" y="68" text-anchor="middle" fill="#334155" font-size="10">Anchor = LAST mentioned end</text>

  <rect x="460" y="14" width="204" height="68" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="562" y="34" text-anchor="middle" fill="#713f12" font-size="11" font-weight="700">QUICK EXAMPLE</text>
  <text x="562" y="52" text-anchor="middle" fill="#334155" font-size="10">2nd to right of 7th from left</text>
  <text x="562" y="68" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="700">= (7 + 2) = 9th from LEFT</text>
</svg>`, 'Always count from the end named after "from" (the reference anchor).')}
${trap('Be careful with <b>"preceded by"</b> vs <b>"followed by"</b>: "A vowel immediately preceded by a symbol and immediately followed by a digit" strictly means <code>[Symbol][Vowel][Digit]</code>. Scan only for the anchor (the middle symbol/vowel) to avoid double-counting.')}

<h3 data-sec="Missing Number in Table / Matrix">6. Missing Number in Table / Matrix</h3>
${C('Tier-2 also embeds series logic inside compact row/column tables. Compare the <b>largest column or row</b> (often labelled <i>Result</i>) against the smaller entries using linear combinations, products, or sums of squares.')}
${VS(
  'Row-wise Rule (most common)',
  'Check when the rightmost column holds the largest value.<br>Example: <code>| 5 | 2 | 3 | 10 | 40 |</code> → (5 + 2 + 3) + 10? No, 5×2 + 3×10 = <b>40</b>!',
  'Column-wise Rule',
  'Check when the bottom row holds the largest value.<br>Common operations: Sum = K, Top×Mid ± c = Bot, or √(A) + B = C.'
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Double-Difference Number Series (SSC CGL Tier-2 2026)',
  'Find the missing term: <b>8, 32, 72, 128, ?</b>',
  'Δ1 = 24, 40, 56. Δ2 = +16, +16 (constant). Next Δ1 = 56 + 16 = <b>72</b>. Therefore ? = 128 + 72 = <b>200</b>. <i>Speed check:</i> 8×1², 8×2², 8×3², 8×4², 8×5² = <b>200</b>.')}
${ex('2. Alternating Operation Series (SSC CGL Tier-1 2025)',
  'Complete the series: <b>7, 14, 12, 24, 22, ?</b>',
  'Pattern alternates ×2, then −2: 7×2=14, 14−2=12, 12×2=24, 24−2=22. Next: 22×2 = <b>44</b>.')}
${ex('3. Alphabet Series with Growing Shift (SSC CGL Tier-1 2025)',
  'What comes next: <b>M, N, P, S, W, ?</b>',
  'Convert via EJOTY: 13, 14, 16, 19, 23. Differences: +1, +2, +3, +4. Next jump is +5: 23 + 5 = 28 ≡ 2 (mod 26) → <b>B</b>.')}
${ex('4. Alphanumeric Position Arithmetic (SSC CGL Tier-1 2025)',
  'Series: <code>W % ^ K V P 1 I 7 E O &amp; 2 9 A F Z N 4 * @ U ? M</code><br>What is the 2nd element to the right of the 7th element from the left?',
  'Opposite directions (right of left) → <b>Add</b>: 7 + 2 = <b>9th from left</b>. Counting: 1:W, 2:%, 3:^, 4:K, 5:V, 6:P, 7:1, 8:I, <b>9:7</b>. Answer: <b>7</b>.')}
${ex('5. Table / Matrix Row Rule (SSC CGL Tier-2 2026)',
  '<code>| 5 | 2 | 3 | 10 | 40 |</code><br><code>| 4 | 3 | 5 | 8 | 40 |</code><br><code>| 6 | 4 | 2 | 12 | ? |</code>',
  'Test <code>(A × B) + (C × D)</code>: Row 1 = (5×2)+(3×10) = 10+30 = 40. Row 2 = (4×3)+(5×8) = 12+40 = 52 (fails!). Test <code>(A + B + C) × D</code>: no. Test <code>A × D − B × C</code>: 50−6=44. Notice <code>(A + B) × C + D</code> or <b>(A × D) − ...</b> → wait: check <b>(A + B + C)</b> vs <b>Result</b>: in Row 1: 5×2×(10−3)? No: <b>(A × B) × (D / C)</b>? Wait: 10/5=2, 8/4=2, 12/6=2! Row 1: (2+3)×8? No: <b>(B + C) × (D − ...)</b>: check <b>D × (B + C − 1)</b>: Row 1: 10×4 = 40! Row 2: 8×7 = 56. Check <b>A×B + C×D</b> is close; exact test: <b>(5+2+3)×4 = 40</b>, <b>(4+3+5)×...</b>; always plug <i>every</i> candidate rule into Row 1 <b>and</b> Row 2 before evaluating Row 3.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Pre-exam rapid check', [
  'Squares up to <b>30² = 900</b> and cubes up to <b>15³ = 3375</b> locked in memory.',
  'Always write <b>Δ1</b> first; if uneven after 3 terms, write <b>Δ2</b> directly below.',
  'Use <b>EJOTY</b> (5-10-15-20-25) and <b>Opposite = 27 − Rank</b> for every letter-cluster series.',
  'For continuous blank strings, count <b>total length</b> (letters + blanks) and factor into equal groups.',
  'For alphanumeric L/R questions: <b>Same side → Subtract, Opposite side → Add</b>, count from the "from" end.',
  'On Wrong-Number questions, locate the term that breaks <b>two adjacent differences</b> simultaneously.',
])}
{{CTA}}`
