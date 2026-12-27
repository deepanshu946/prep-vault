import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL speed guide to mirror images, water images, clock reflections, and alphabetical symmetry—mastered via elimination in under 15 seconds per question.',
  refs: ['RS Aggarwal — Non-Verbal Reasoning', 'SSC CGL Tier-I & Tier-II PYQs (2017–2026)'],
  scope: 'Vertical mirror image (MN), horizontal water image, alphanumeric & symbol strings, clock mirror/water formulas, non-verbal figure elimination, alphabetical symmetry (A↔Z)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '277 (100% MCQ) across Tier-I & Tier-II'],
  ['Focus', 'Alphanumeric strings at MN, clocks & figures'],
  ['Traps', 'Confusing mirror vs water; missing order reversal; b/d/p/q flips'],
])}

${MAP('Concept Map: Reflection Types in SSC Reasoning', `<svg viewBox="0 0 680 135" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="mwi-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="8" width="190" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Mirror &amp; Water Images</text>
  <line x1="275" y1="40" x2="88" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#mwi-arr)"/>
  <line x1="315" y1="40" x2="256" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#mwi-arr)"/>
  <line x1="365" y1="40" x2="424" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#mwi-arr)"/>
  <line x1="405" y1="40" x2="592" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#mwi-arr)"/>

  <rect x="12" y="70" width="152" height="54" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="88" y="90" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Mirror Image (MN)</text>
  <text x="88" y="106" text-anchor="middle" fill="#334155" font-size="10">Left ↔ Right flip</text>
  <text x="88" y="118" text-anchor="middle" fill="#64748b" font-size="9">Top &amp; Bottom fixed</text>

  <rect x="180" y="70" width="152" height="54" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="256" y="90" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">Water Image</text>
  <text x="256" y="106" text-anchor="middle" fill="#334155" font-size="10">Top ↔ Bottom flip</text>
  <text x="256" y="118" text-anchor="middle" fill="#64748b" font-size="9">Left &amp; Right fixed</text>

  <rect x="348" y="70" width="152" height="54" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="424" y="90" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">Clock Reflections</text>
  <text x="424" y="106" text-anchor="middle" fill="#334155" font-size="10">Mirror: 11:60 − T</text>
  <text x="424" y="118" text-anchor="middle" fill="#64748b" font-size="9">Water: 18:30 − T</text>

  <rect x="516" y="70" width="152" height="54" rx="6" fill="#f3e8ff" stroke="#a855f7" stroke-width="1.5"/>
  <text x="592" y="90" text-anchor="middle" fill="#581c87" font-size="11" font-weight="700">Alpha Symmetry</text>
  <text x="592" y="106" text-anchor="middle" fill="#334155" font-size="10">A ↔ Z, B ↔ Y, C ↔ X</text>
  <text x="592" y="118" text-anchor="middle" fill="#64748b" font-size="9">Sum of ranks = 27</text>
</svg>`, 'Four core question archetypes tested in SSC CGL Mirror &amp; Water Images.')}

<h3 data-sec="Core Rules: Mirror vs Water Images">1. Core Rules: Mirror vs Water Images</h3>
${C('Every reflection question boils down to which axis acts as the mirror. Always locate line <b>MN</b> first: a <b>vertical</b> line (left or right) produces a <b>mirror image</b> (lateral inversion), whereas a <b>horizontal</b> line (top or bottom) produces a <b>water image</b> (vertical inversion).')}

${MAP('Vertical Mirror (MN) vs Horizontal Water Line', `<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Left panel: Mirror -->
  <rect x="14" y="12" width="316" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="172" y="30" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">VERTICAL MIRROR (MN on Right)</text>
  <text x="108" y="78" text-anchor="middle" fill="#1e3a8a" font-size="36" font-weight="700">R</text>
  <polygon points="62,62 78,62 78,56 90,66 78,76 78,70 62,70" fill="#3b82f6"/>
  <line x1="172" y1="40" x2="172" y2="112" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="172" y="123" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">M — N</text>
  <g transform="translate(344,0) scale(-1,1)">
    <text x="108" y="78" text-anchor="middle" fill="#0f172a" font-size="36" font-weight="700">R</text>
    <polygon points="62,62 78,62 78,56 90,66 78,76 78,70 62,70" fill="#ef4444"/>
  </g>
  <text x="172" y="102" text-anchor="middle" fill="#64748b" font-size="9">Near stays near • Far stays far</text>

  <!-- Right panel: Water -->
  <rect x="350" y="12" width="316" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="508" y="30" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">HORIZONTAL WATER LINE (Bottom)</text>
  <text x="508" y="64" text-anchor="middle" fill="#065f46" font-size="28" font-weight="700">E</text>
  <polygon points="448,46 462,46 462,62 456,62 465,71 474,62 468,62 468,46" fill="#10b981"/>
  <line x1="382" y1="78" x2="634" y2="78" stroke="#0284c7" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="646" y="81" text-anchor="start" fill="#0284c7" font-size="9" font-weight="700">M</text>
  <g transform="translate(0,156) scale(1,-1)">
    <text x="508" y="64" text-anchor="middle" fill="#0f172a" font-size="28" font-weight="700">E</text>
    <polygon points="448,46 462,46 462,62 456,62 465,71 474,62 468,62 468,46" fill="#0284c7"/>
  </g>
  <text x="508" y="121" text-anchor="middle" fill="#64748b" font-size="9">Top ↔ Bottom flips • Left stays Left</text>
</svg>`, 'Golden rule: whatever is closer to the mirror line stays closer in the reflection.')}

${VS(
  'Mirror Image (Lateral Inversion)',
  [
    'Left becomes Right; Right becomes Left.',
    'Top and Bottom remain strictly unchanged.',
    'Element order in a string reverses (AB → BA).',
    'Applies when MN is placed vertically (left or right).',
  ],
  'Water Image (Vertical Inversion)',
  [
    'Top becomes Bottom; Bottom becomes Top.',
    'Left and Right remain strictly unchanged.',
    'Element order in a string stays identical (AB → AB flipped).',
    'Applies when MN is placed horizontally (top or bottom).',
  ]
)}

${key('The <b>Nearest-Point Principle</b> solves 90% of tricky figures: pick one sharp corner, arrow tip, or shaded dot. If it is close to MN in the original, it must be close to MN in the reflection.')}

<h3 data-sec="Capital & Small Letters Symmetry">2. Capital &amp; Small Letters Symmetry</h3>
${C('SSC loves testing exact letter symmetry inside alphanumeric combinations. Memorize the <b>invariant</b> (unchanged) letters—they save crucial seconds during option elimination.')}

${T(
  ['Category', 'Unchanged Letters / Count', 'Key Changed Confusables'],
  [
    ['<b>Capital — Mirror</b>', '<b>11 letters:</b> A, H, I, M, O, T, U, V, W, X, Y', 'B, C, D, E, F, G, J, K, L, N, P, Q, R, S, Z'],
    ['<b>Capital — Water</b>', '<b>9 letters:</b> B, C, D, E, H, I, K, O, X', 'A↔∀, M↔W, N, P, Q, R, S, Z, F, G, J, L, T, U, V, Y'],
    ['<b>Both Mirror &amp; Water</b>', '<b>4 letters:</b> H, I, O, X', 'Rotate 180° unchanged as well!'],
    ['<b>Small — Mirror</b>', '<b>i, l, o, v, w, x</b> (font-dependent)', '<b>b ↔ d</b>, <b>p ↔ q</b> (classic SSC traps!)'],
    ['<b>Small — Water</b>', '<b>c, l, o, x</b> (approx.)', '<b>b ↔ p</b>, <b>d ↔ q</b>, <b>m ↔ w</b>, <b>n ↔ u</b>'],
  ]
)}

${trap('In <b>Water Images</b>, the letter <b>M</b> flips into a <b>W</b>-like shape, and <b>W</b> flips into an <b>M</b>-like shape. In <b>Mirror Images</b>, both M and W stay unchanged! Also verify <b>b/d/p/q</b>—in a mirror b→d and p→q; in water b→p and d→q.')}

<h3 data-sec="Digits, Symbols & Mixed Strings">3. Digits, Symbols &amp; Mixed Strings</h3>
${C('Almost all SSC CGL 2024–2026 Tier-I &amp; Tier-II mirror questions use a 6–9 character string of capitals, lowercase letters, digits, and symbols placed beside a vertical line <b>MN</b>.')}

${T(
  ['Digit', 'Mirror Image (Left ↔ Right)', 'Water Image (Top ↔ Bottom)', 'Exam Tip'],
  [
    ['<b>0, 8</b>', 'Unchanged (symmetrical)', 'Unchanged (symmetrical)', 'Never helps eliminate alone'],
    ['<b>1, 2, 3, 4, 5, 6, 7, 9</b>', 'All flip horizontally', '<b>3</b> almost unchanged; others flip', 'Check curve side of 3, 6, 9 first'],
    ['<b>6 vs 9</b>', '6 does NOT become 9 (hook stays low)', '6 flips toward 9 (hook moves up)', 'Very frequent distractor option'],
  ]
)}

${STEPS('10-Second Elimination Workflow for Alphanumeric Strings', [
  ['Locate MN', 'Verify whether MN is on the right/left (mirror) or top/bottom (water).'],
  ['Reverse or keep order', 'For vertical MN, the <b>last character</b> of the string becomes the <b>first character</b> of the answer.'],
  ['Scan only the 1st &amp; last', 'Eliminate options with the wrong starting/ending character immediately—usually removes 2 options in 3 seconds.'],
  ['Check one asymmetric glyph', 'Pick a letter like <b>R, G, N, S, Z, 4, 7</b> or <b>b/d/p/q</b> to separate the final two options.'],
])}

<h3 data-sec="Clock Mirror & Water Image Formulas">4. Clock Mirror &amp; Water Image Formulas</h3>
${C('Clock reflection questions are pure arithmetic—never waste time drawing hands in the exam hall. Memorize the two subtraction pairs below.')}

${bento(
  span(6, F('Mirror Image of a Clock', '$$T_{\\text{mirror}} = 11:60 - T \\quad (\\text{or } 23:60 - T)$$', 'Use 11:60 for 1:00–11:59; use 23:60 for 12:00–12:59.')),
  span(6, F('Water Image of a Clock', '$$T_{\\text{water}} = 18:30 - T \\quad (\\text{or } 17:90 - T)$$', 'Use 17:90 when minutes > 30 so you avoid borrowing errors.'))
)}

${MAP('Clock Hand Reflection Symmetry', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Actual clock 3:00 -->
  <circle cx="150" cy="64" r="46" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <text x="150" y="30" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">12</text>
  <text x="186" y="68" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">3</text>
  <text x="150" y="103" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">6</text>
  <text x="114" y="68" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">9</text>
  <line x1="150" y1="64" x2="150" y2="34" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="150" y1="64" x2="174" y2="64" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
  <circle cx="150" cy="64" r="3" fill="#0f172a"/>
  <text x="150" y="123" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Actual: 3:00</text>

  <!-- Mirror line -->
  <line x1="255" y1="12" x2="255" y2="112" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="255" y="124" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">MIRROR</text>

  <!-- Mirror clock 9:00 -->
  <circle cx="360" cy="64" r="46" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <text x="360" y="30" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">12</text>
  <text x="396" y="68" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">3</text>
  <text x="360" y="103" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">6</text>
  <text x="324" y="68" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">9</text>
  <line x1="360" y1="64" x2="360" y2="34" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="360" y1="64" x2="336" y2="64" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
  <circle cx="360" cy="64" r="3" fill="#0f172a"/>
  <text x="360" y="123" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">Mirror: 9:00</text>

  <!-- Formula summary box -->
  <rect x="440" y="22" width="224" height="84" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="552" y="42" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">Quick Reference</text>
  <text x="552" y="61" text-anchor="middle" fill="#334155" font-size="10">11:60 − 3:00 = 8:60 = 9:00</text>
  <text x="552" y="79" text-anchor="middle" fill="#334155" font-size="10">For 12:25 → 23:60 − 12:25 = 11:35</text>
  <text x="552" y="96" text-anchor="middle" fill="#64748b" font-size="9">Water image: subtract from 18:30 / 17:90</text>
</svg>`, 'Hours on the left and right swap symmetrically around the 12–6 vertical axis.')}

${trap('If your water-image calculation gives a minute value that looks slightly off by 1 hour in the options, check the <b>±1 hour adjustment</b>—some SSC keys accept the nearest hour position of the hour hand for water reflections.')}

<h3 data-sec="Geometric Figures & Non-Verbal Shortcuts">5. Geometric Figures &amp; Non-Verbal Shortcuts</h3>
${C('For complex diagram questions (shaded triangles, diagonal arrows, dots inside boxes), never try to visualize the whole image at once. Track <b>one diagonal or one arrow</b> at a time.')}

${MAP('Diagonal & Arrow Flipping Rules (Vertical Mirror)', `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Original box -->
  <rect x="115" y="14" width="110" height="76" rx="4" fill="#eff6ff" stroke="#1e40af" stroke-width="2"/>
  <line x1="115" y1="90" x2="225" y2="14" stroke="#1e40af" stroke-width="2.5"/>
  <circle cx="137" cy="34" r="7" fill="#dc2626"/>
  <text x="170" y="106" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Original (↗ diagonal)</text>

  <!-- Mirror MN -->
  <line x1="340" y1="8" x2="340" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="340" y="108" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">M — N</text>

  <!-- Reflected box -->
  <rect x="455" y="14" width="110" height="76" rx="4" fill="#fef2f2" stroke="#991b1b" stroke-width="2"/>
  <line x1="455" y1="14" x2="565" y2="90" stroke="#991b1b" stroke-width="2.5"/>
  <circle cx="543" cy="34" r="7" fill="#dc2626"/>
  <text x="510" y="106" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">Reflected (↖ diagonal)</text>
</svg>`, 'A diagonal slanted top-right (↗) always flips to top-left (↖) across a vertical mirror.')}

${PTS('4-Point Figure Check', [
  '<b>Direction of diagonals:</b> A <code>/</code> line becomes <code>\\</code> in both mirror and water images.',
  '<b>Shaded regions:</b> Top-left shading moves to top-right (mirror) or bottom-left (water).',
  '<b>Clockwork arrows:</b> A clockwise circular arrow reverses to <b>anticlockwise</b> after reflection.',
  '<b>Relative distance:</b> Elements closest to MN stay closest to MN; far elements stay far.',
])}

<h3 data-sec="Alphabetical Symmetry Coding">6. Alphabetical Symmetry Coding</h3>
${C('SSC CGL 2025 introduced text-based mirror questions where each letter is mirrored using <b>alphabetical symmetry</b> ($A \\leftrightarrow Z$, $B \\leftrightarrow Y$, $C \\leftrightarrow X$, ...). Notice that every opposite pair sums to <b>27</b>.')}

${bento(
  span(6, F('Opposite-Letter Formula', '$$\\text{Mirror}(L) = 27 - \\text{Rank}(L)$$', 'Example: C (3) → 27 − 3 = 24 → X')),
  span(6, F('Key Anchor Pairs', '$$A\\!\\leftrightarrow\\!Z,\\; M\\!\\leftrightarrow\\!N,\\; G\\!\\leftrightarrow\\!T,\\; L\\!\\leftrightarrow\\!O$$', 'Mnemonics: AZad, MaN, GT-road, LOve'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Mirror Image of a Word (Vertical MN on Right)',
  'What is the mirror image of <b>REASONING</b> when the mirror is placed to its right at MN?',
  'Reverse the order first: <b>G N I N O S A E R</b>. Check invariant letters (<b>I, O, A</b> stay same); all others (<b>G, N, S, E, R</b>) flip laterally left-to-right. First character of the answer must be flipped <b>G</b>; last character must be flipped <b>R</b>.'
)}

${ex(
  '2. Alphabetical Symmetry Coding (SSC CGL 2025 PYQ Archetype)',
  'Sentence: <i>"Reflections are clearer in calm waters."</i> If each letter is mirrored using alphabetical symmetry (A↔Z, B↔Y...), what is the 2nd letter of the 6th word after mirroring?',
  '6th word = <b>waters</b>. Its 2nd letter is <b>a</b> (rank 1). Applying alphabetical symmetry: $27 - 1 = 26 \\Rightarrow$ <b>z</b>.'
)}

${ex(
  '3. Clock Mirror Image',
  'A clock shows <b>4:35</b>. What time does it appear to show in a vertical mirror?',
  'Use $11:60 - T$: $11:60 - 4:35 = $ <b>7:25</b>.'
)}

${ex(
  '4. Clock Mirror Image (12-Hour Edge Case)',
  'A clock shows <b>12:20</b>. Find the time shown in a vertical mirror.',
  'Since time is 12:00–12:59, subtract from $23:60$: $23:60 - 12:20 = $ <b>11:40</b>.'
)}

${ex(
  '5. Clock Water Image',
  'Find the water image of <b>6:45</b>.',
  'Since minutes ($45 > 30$), use $17:90 - T$: $17:90 - 6:45 = $ <b>11:45</b>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before locking your MCQ option', [
  'Did I confirm whether line <b>MN</b> is vertical (mirror) or horizontal (water)?',
  'For vertical mirror strings, did I <b>reverse the sequence</b> from right to left?',
  'Did I check <b>b/d/p/q</b> and <b>6/9</b> hooks carefully before marking?',
  'For clocks: <b>11:60 − T</b> (or <b>23:60 − T</b>) for mirror; <b>18:30 − T</b> (or <b>17:90 − T</b>) for water.',
  'For alphabetical symmetry (A↔Z): compute <b>27 − rank</b> directly instead of counting backwards.',
])}
{{CTA}}`
