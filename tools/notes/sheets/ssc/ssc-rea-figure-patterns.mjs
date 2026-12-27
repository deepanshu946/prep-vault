import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL non-verbal Figure Patterns: series rotation, element shifting, analogy, odd-one-out, quadrant completion, and matrix rules.',
  refs: ['R.S. Aggarwal — Modern Approach to Non-Verbal Reasoning', 'SSC CGL Tier-I & Tier-II PYQs 2017–2026'],
  scope: 'Figure Series (212 PYQs), Pattern Completion (32 PYQs), Figure Matrix & Matrix Coding (2 PYQs)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '246 MCQs (Series 212, Completion 32, Matrix 2)'],
  ['Core Focus', 'One-element tracking, rotation angles, symmetry, elimination'],
  ['Top Traps', 'Clockwise vs anticlockwise flip, mirror vs rotation, wrong corner shift'],
])}
${MAP('Figure Patterns Concept Map', `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <defs>
    <marker id="fp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Figure Patterns (246 PYQs)</text>
  <line x1="270" y1="42" x2="105" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#fp-arr)"/>
  <line x1="340" y1="42" x2="340" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#fp-arr)"/>
  <line x1="410" y1="42" x2="575" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#fp-arr)"/>
  <rect x="15" y="74" width="180" height="46" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="105" y="94" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">Figure Series (212)</text>
  <text x="105" y="110" text-anchor="middle" fill="#334155" font-size="10">Next, Analogy, Odd-One-Out</text>
  <rect x="250" y="74" width="180" height="46" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="340" y="94" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="700">Pattern Completion (32)</text>
  <text x="340" y="110" text-anchor="middle" fill="#334155" font-size="10">Symmetry, Corner, Line Trace</text>
  <rect x="485" y="74" width="180" height="46" rx="6" fill="#fff7ed" stroke="#d97706" stroke-width="1.4"/>
  <text x="575" y="94" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">Figure Matrix (2)</text>
  <text x="575" y="110" text-anchor="middle" fill="#334155" font-size="10">3x3 Logic &amp; Row-Col Coding</text>
</svg>`, 'Exam weightage from SSC CGL 2017–2026: Figure Series accounts for 86% of all pattern questions.')}

<h3 data-sec="1. Figure Series Rules">1. Figure Series Rules</h3>
${C('Never stare at the whole figure at once. Pick <strong>one distinct element</strong> (an arrow, dot, shaded triangle, or letter), trace its rule across frames 1 → 2 → 3 → 4, and immediately eliminate options that break it.')}
${T(
  ['Rule Family', 'What Changes Frame to Frame', 'Fast Check (5 sec)'],
  [
    ['Rotation (CW / ACW)', 'Whole figure or single element turns by 45°, 90°, 135°, or 180°', 'Compare tip direction in F1 → F2 → F3'],
    ['Position Shift', 'Element moves along corners/edges/center in fixed or +1 steps', 'Number slots 1–4 (corners) or 1–8 (perimeter)'],
    ['Count / Progression', 'Lines, dots, petals, or sides increase/decrease (e.g., +1, +2, alternating)', 'Count only in F1, F2, F4'],
    ['Shading / Toggle', 'Filled ↔ hollow, black ↔ white, hatched ↔ blank alternates or rotates', 'Track shading parity (odd vs even frame)'],
    ['New Element Entry', 'At each step, one symbol exits and a new symbol enters the chain', 'Spot the brand-new symbol in F2 and F3'],
    ['Reflection Flip', 'Horizontal (left↔right) or vertical (top↔bottom) flip every step', 'Check if asymmetric hooks reverse orientation'],
  ]
)}
${MAP('Rotation & Corner-Shift Tracker', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <defs>
    <marker id="fp-rot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="20" y="18" width="84" height="84" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
  <line x1="62" y1="60" x2="62" y2="28" stroke="#dc2626" stroke-width="2.5"/>
  <circle cx="62" cy="28" r="4" fill="#dc2626"/>
  <text x="62" y="118" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">F1: 0 deg (N)</text>

  <line x1="114" y1="60" x2="146" y2="60" stroke="#2563eb" stroke-width="1.5" marker-end="url(#fp-rot)"/>
  <text x="130" y="50" text-anchor="middle" fill="#2563eb" font-size="9">+45</text>

  <rect x="156" y="18" width="84" height="84" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
  <line x1="198" y1="60" x2="221" y2="37" stroke="#dc2626" stroke-width="2.5"/>
  <circle cx="221" cy="37" r="4" fill="#dc2626"/>
  <text x="198" y="118" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">F2: 45 deg (NE)</text>

  <line x1="250" y1="60" x2="282" y2="60" stroke="#2563eb" stroke-width="1.5" marker-end="url(#fp-rot)"/>
  <text x="266" y="50" text-anchor="middle" fill="#2563eb" font-size="9">+90</text>

  <rect x="292" y="18" width="84" height="84" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
  <line x1="334" y1="60" x2="357" y2="83" stroke="#dc2626" stroke-width="2.5"/>
  <circle cx="357" cy="83" r="4" fill="#dc2626"/>
  <text x="334" y="118" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">F3: 135 deg (SE)</text>

  <line x1="386" y1="60" x2="418" y2="60" stroke="#2563eb" stroke-width="1.5" marker-end="url(#fp-rot)"/>
  <text x="402" y="50" text-anchor="middle" fill="#2563eb" font-size="9">+135</text>

  <rect x="428" y="18" width="84" height="84" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
  <line x1="470" y1="60" x2="438" y2="60" stroke="#dc2626" stroke-width="2.5"/>
  <circle cx="438" cy="60" r="4" fill="#dc2626"/>
  <text x="470" y="118" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">F4: 270 deg (W)</text>

  <line x1="522" y1="60" x2="554" y2="60" stroke="#2563eb" stroke-width="1.5" marker-end="url(#fp-rot)"/>
  <text x="538" y="50" text-anchor="middle" fill="#2563eb" font-size="9">+180</text>

  <rect x="564" y="18" width="84" height="84" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>
  <line x1="606" y1="60" x2="638" y2="60" stroke="#059669" stroke-width="2.5"/>
  <circle cx="638" cy="60" r="4" fill="#059669"/>
  <text x="606" y="118" text-anchor="middle" fill="#059669" font-size="10.5" font-weight="700">F5: 90 deg (E)</text>
</svg>`, 'Increasing CW rotation (+45°, +90°, +135°, +180°): always reduce angles mod 360°.')}
${bento(
  span(6, F('Angle Reduction', '$$\\theta_{\\text{final}} = (\\theta_0 + \\Delta\\theta) \\bmod 360^\\circ$$', 'CW is positive; ACW is negative. A 270° CW turn = 90° ACW turn.')),
  span(6, F('Corner Index', '$$\\text{Steps}: \\; \\text{TL}(1) \\to \\text{TR}(2) \\to \\text{BR}(3) \\to \\text{BL}(4)$$', 'Half-side shift = 1 step on an 8-point perimeter grid.'))
)}
${key('In 5-frame SSC series, <strong>alternating rules</strong> (F1 → F3 → F5 and F2 → F4) are very common whenever F1 → F2 looks chaotic.')}
${trap('A <strong>mirror flip</strong> changes handedness (clockwise order of symbols reverses); a <strong>rotation</strong> preserves cyclic order.')}

<h3 data-sec="2. Figure Analogy &amp; Odd-One-Out">2. Figure Analogy &amp; Odd-One-Out</h3>
${C('Recent SSC CGL Tier-II papers frequently tag <strong>Figure Analogy (A : B :: C : D)</strong> and <strong>Odd-One-Out (4 alike, 1 different)</strong> inside Figure Series.')}
${VS(
  'Figure Analogy (A : B :: C : D)',
  '<ul><li>Find the <strong>exact transformation</strong> turning A into B (rotation, flip, shading swap, count change, inner↔outer swap).</li><li>Apply the same rule to C; check if inner and outer shapes trade roles.</li><li>Watch for <strong>sides change</strong>: triangle → square (+1 side) or pentagon → triangle (−2 sides).</li></ul>',
  'Odd-One-Out (4 alike, 1 out)',
  '<ul><li>Check <strong>rotational equivalence</strong> first: 4 figures can be rotated into each other; the odd one is a mirror image.</li><li>Check <strong>element count</strong> (dots, arrows, intersections, line segments).</li><li>Check <strong>pointing direction</strong> (inward vs outward, CW vs ACW arrow loops).</li></ul>'
)}
${STEPS('3-Step Elimination for Figure Series & Analogy', [
  ['Anchor one corner/symbol', 'Track only its position and orientation across options; cut 2–3 wrong choices immediately.'],
  ['Compare remaining pair', 'Look ONLY at what differs between the two surviving options (usually one tiny dot, arrow tip, or shading).'],
  ['Verify handedness & count', 'Confirm CW/ACW order and exact line/dot count before clicking.'],
])}

<h3 data-sec="3. Pattern Completion">3. Pattern Completion</h3>
${C('Pattern Completion asks for the missing quadrant (usually 1/4 of a square or circle). Do not guess visually—check the <strong>three structural joints</strong> where the missing tile meets its neighbours.')}
${MAP('Quadrant Pattern Completion — Structural Joints', `<svg viewBox="0 0 680 138" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <rect x="40" y="14" width="110" height="110" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="95" y1="14" x2="95" y2="124" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="40" y1="69" x2="150" y2="69" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="40" y1="14" x2="95" y2="69" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="150" y1="14" x2="95" y2="69" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="40" y1="124" x2="95" y2="69" stroke="#0f172a" stroke-width="1.5"/>
  <circle cx="95" cy="69" r="22" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <rect x="95" y="69" width="55" height="55" fill="#fff7ed" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,2"/>
  <text x="122" y="102" text-anchor="middle" fill="#b45309" font-size="18" font-weight="700">?</text>
  <text x="95" y="135" text-anchor="middle" fill="#334155" font-size="10">Missing BR Quadrant</text>

  <rect x="195" y="18" width="455" height="102" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="215" y="42" fill="#0f172a" font-size="11.5" font-weight="700">3 Mandatory Checks on the Missing Tile (?):</text>
  <text x="215" y="64" fill="#1e3a8a" font-size="11">1. Center Corner (top-left of ?): arc + diagonal must meet at the hub.</text>
  <text x="215" y="84" fill="#065f46" font-size="11">2. Top &amp; Left Borders: lines crossing from TR and BL must continue smoothly.</text>
  <text x="215" y="104" fill="#92400e" font-size="11">3. Outer Symmetry: check if the grid is mirror-symmetric OR 90 deg rotational.</text>
</svg>`, 'Always inspect the center-meeting corner first—it eliminates at least 2 options in under 3 seconds.')}
${trap('<strong>Rotation not allowed vs allowed:</strong> unless the question explicitly says "rotation is allowed", treat every option tile in its printed orientation.')}

<h3 data-sec="4. Figure Matrix &amp; Matrix Coding">4. Figure Matrix &amp; Matrix Coding</h3>
${C('Two distinct matrix types appear in SSC CGL: <strong>3×3 Figure Matrices</strong> (row/column transformation rules) and <strong>Number-Coded Word Matrices</strong> (Matrix I: 0–4, Matrix II: 5–9).')}
${MAP('3x3 Figure Matrix — XOR / Superposition Rule', `<svg viewBox="0 0 680 110" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <rect x="30" y="14" width="66" height="66" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
  <line x1="42" y1="47" x2="84" y2="47" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="63" y1="26" x2="63" y2="68" stroke="#0f172a" stroke-width="2.2"/>
  <text x="63" y="96" text-anchor="middle" fill="#334155" font-size="10">Col 1</text>

  <text x="118" y="52" text-anchor="middle" fill="#2563eb" font-size="16" font-weight="700">XOR</text>

  <rect x="140" y="14" width="66" height="66" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
  <line x1="152" y1="47" x2="194" y2="47" stroke="#0f172a" stroke-width="2.2"/>
  <circle cx="173" cy="47" r="16" fill="none" stroke="#0f172a" stroke-width="2"/>
  <text x="173" y="96" text-anchor="middle" fill="#334155" font-size="10">Col 2</text>

  <text x="228" y="52" text-anchor="middle" fill="#2563eb" font-size="16" font-weight="700">=</text>

  <rect x="250" y="14" width="66" height="66" rx="4" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <line x1="283" y1="26" x2="283" y2="68" stroke="#059669" stroke-width="2.2"/>
  <circle cx="283" cy="47" r="16" fill="none" stroke="#059669" stroke-width="2"/>
  <text x="283" y="96" text-anchor="middle" fill="#065f46" font-size="10" font-weight="700">Col 3 (Unique)</text>

  <rect x="352" y="14" width="298" height="66" rx="6" fill="#fff7ed" stroke="#d97706" stroke-width="1.2"/>
  <text x="368" y="34" fill="#92400e" font-size="11" font-weight="700">Row-Col Matrix Coding (e.g. 23, 66):</text>
  <text x="368" y="52" fill="#334155" font-size="10.5">First digit = Row, Second digit = Column.</text>
  <text x="368" y="68" fill="#334155" font-size="10.5">Check from the LAST letter of the word first!</text>
</svg>`, 'Common 3×3 matrix laws: (a) Superposition (C1 ∪ C2), (b) XOR (common lines cancel), (c) AND (only common lines stay).')}
${T(
  ['Matrix Law', 'Formula / Logic', 'Where Seen'],
  [
    ['Superposition (OR)', 'C3 = C1 ∪ C2 (overlay both figures)', 'Lines/dots added across a row'],
    ['Cancellation (XOR)', 'C3 = (C1 ∪ C2) − (C1 ∩ C2)', 'Shared stroke vanishes in Col 3'],
    ['Common Only (AND)', 'C3 = C1 ∩ C2', 'Only overlapping arcs/dots remain'],
    ['Count Arithmetic', 'n(C1) + n(C2) = n(C3) or constant sum', 'Sides, dots, or shaded squares'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Figure Series — Increasing Rotation',
  'An arrow points N in F1, NE in F2, SE in F3, and W in F4. Which direction does it point in F5?',
  'Angles CW from N: 0° → 45° → 135° → 270°. Differences are +45°, +90°, +135° (AP of +45°). Next step = +180°. So 270° + 180° = 450° ≡ <strong>90° (East)</strong>.'
)}
${ex(
  '2. Figure Series — Alternating Sub-series',
  'A circle sits at corners: TL (F1), BR (F2), TR (F3), BL (F4). Where is it in F5?',
  'Split odd and even frames. Odd frames: TL → TR (1 step CW). Continuing 1 step CW gives <strong>BR</strong> in F5. Even frames independently go BR → BL (1 step CW).'
)}
${ex(
  '3. Odd-One-Out — Handedness Trap',
  'Five figures each show an "L" shape rotated to different angles, except one is a flipped "⌋". How do you spot it in 3 seconds?',
  'Mentally rotate all figures so their vertical stem points UP. Four will have the horizontal foot pointing RIGHT; the odd one points LEFT (<strong>mirror image</strong>, not a rotation).'
)}
${ex(
  '4. Pattern Completion — Diagonal & Arc Joint',
  'A square is divided into 4 quadrants with a full circle centered at the hub and diagonals from every outer corner to the hub. What must appear at the top-left corner of the missing BR quadrant?',
  'A <strong>quarter-circle arc</strong> curving outward from the hub area, plus a straight line running from the <strong>top-left corner to the bottom-right corner</strong>. Eliminate any tile lacking either joint.'
)}
${ex(
  '5. Matrix Coding — Reverse Elimination',
  'Matrix I (0–4) and Matrix II (5–9) encode Row-Column pairs. To decode a 4-letter word quickly from 4 MCQ options, where should you start?',
  'Check the <strong>last letter</strong> across all 4 options first (options usually differ most at the end). Eliminate mismatches in 2 seconds, then verify the remaining letters only for the surviving option.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before answering', [
  'Track <strong>one element at a time</strong> — never scan the entire figure together.',
  'Reduce rotations mod 360°; remember 270° CW = 90° ACW.',
  'If F1 → F2 looks irregular, check <strong>alternating rules</strong> (F1→F3→F5 and F2→F4).',
  'For Odd-One-Out, test <strong>mirror vs rotation</strong> before counting minor dots.',
  'For Pattern Completion, verify the <strong>center corner</strong> and both <strong>shared borders</strong> first.',
  'For Matrix Coding, read <strong>Row first, Column second</strong>, and eliminate from the last letter.',
])}
{{CTA}}`
