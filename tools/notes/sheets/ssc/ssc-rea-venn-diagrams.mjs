import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master all 10 three-circle relationship archetypes and exact region-counting wording for SSC CGL Venn Diagrams.',
  refs: ['RS Aggarwal Verbal & Non-Verbal Reasoning', 'SSC CGL PYQs 2017–2026 (154 tagged)'],
  scope: 'relationship-diagrams (136 PYQs), counting-with-venn-diagrams (18 PYQs)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '154 total (136 relationship-diagrams · 18 counting-with-venn-diagrams). Every question is MCQ.'],
  ['Focus', 'Two core skills: (1) picking the exact 3-circle containment/overlap diagram for a triad of nouns, and (2) decoding exact words ("only", "both", "but not", "either…or") in numbered geometric diagrams.'],
  ['Traps', 'Forgetting to include the center triple-overlap region when the stem says "A and B both" (without "only"). Confusing professions/roles (partial overlap) with strict biological sets (subset/disjoint).'],
])}
${MAP('Venn Diagrams Concept Map', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <defs>
    <marker id="vd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="34" width="130" height="52" rx="8" fill="#0f172a"/>
  <text x="75" y="56" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Venn Diagrams</text>
  <text x="75" y="73" text-anchor="middle" fill="#94a3b8" font-size="10">154 SSC PYQs</text>

  <line x1="140" y1="48" x2="188" y2="28" stroke="#475569" stroke-width="1.5" marker-end="url(#vd-arr)"/>
  <line x1="140" y1="72" x2="188" y2="92" stroke="#475569" stroke-width="1.5" marker-end="url(#vd-arr)"/>

  <rect x="192" y="8" width="215" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="299" y="27" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Relationship Diagrams (136)</text>
  <text x="299" y="42" text-anchor="middle" fill="#334155" font-size="9.5">Subset · Partial Overlap · Disjoint</text>

  <rect x="192" y="68" width="215" height="44" rx="7" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="299" y="87" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Counting Diagrams (18)</text>
  <text x="299" y="102" text-anchor="middle" fill="#334155" font-size="9.5">Circles · Triangles · Polygons</text>

  <line x1="407" y1="30" x2="452" y2="30" stroke="#475569" stroke-width="1.5" marker-end="url(#vd-arr)"/>
  <line x1="407" y1="90" x2="452" y2="90" stroke="#475569" stroke-width="1.5" marker-end="url(#vd-arr)"/>

  <rect x="456" y="8" width="214" height="44" rx="7" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>
  <text x="563" y="27" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="700">3 Pairwise Checks</text>
  <text x="563" y="42" text-anchor="middle" fill="#334155" font-size="9.5">All · Some · No between each pair</text>

  <rect x="456" y="68" width="214" height="44" rx="7" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
  <text x="563" y="87" text-anchor="middle" fill="#581c87" font-size="11" font-weight="700">Keyword Filtering</text>
  <text x="563" y="102" text-anchor="middle" fill="#334155" font-size="9.5">Only · Both · But not · Either/Or</text>
</svg>`, 'Always classify the stem first: pick-the-diagram vs. count-the-region.')}

<h3 data-sec="Logical Relationship Rules">1. Logical Relationship Rules (Pairwise Test)</h3>
${C('For any three classes A, B, and C, never guess by vibes. Run exactly three pairwise checks: <strong>(A, B)</strong>, <strong>(B, C)</strong>, and <strong>(A, C)</strong>. Each pair has only three possible logical relations:')}
${VS(
  'All (Subset)', 'A ⊂ B: Every member of A is necessarily a member of B (e.g., Fathers ⊂ Males, Dogs ⊂ Mammals, Seconds ⊂ Minutes).',
  'Some (Overlap)', 'A ∩ B ≠ ∅: At least one member can be both, and some are exclusive to each (e.g., Teachers & Males, Doctors & Women).',
  'No (Disjoint)', 'A ∩ B = ∅: No member can ever belong to both at the same time (e.g., Males & Females, Lions & Tigers).'
)}
${key('<strong>Universal profession/role rule:</strong> Any two non-exclusive human roles, hobbies, or adjectives (Teacher, Doctor, Singer, Married, Smart, Brave) have a <strong>Some (partial overlap)</strong> relation with each other unless biological/legal impossibility makes them disjoint (e.g., Father & Mother).')}

<h3 data-sec="Ten Core 3-Circle Patterns">2. The 10 Core 3-Circle Patterns</h3>
${C('Nearly every SSC relationship-diagram question maps to one of these standard topologies. Memorize the shape alongside its canonical example so you can eliminate 3 options in under 5 seconds.')}
${MAP('Standard SSC 3-Circle Archetypes', `<svg viewBox="0 0 680 250" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <!-- Row 1: 5 diagrams -->
  <!-- 1. Concentric -->
  <g transform="translate(10,10)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="62" cy="48" r="34" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="62" cy="48" r="22" fill="none" stroke="#0284c7" stroke-width="1.6"/>
    <circle cx="62" cy="48" r="10" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">1. A ⊂ B ⊂ C</text>
  </g>
  <!-- 2. All disjoint -->
  <g transform="translate(144,10)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="32" cy="48" r="17" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="62" cy="48" r="17" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <circle cx="92" cy="48" r="17" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">2. All Disjoint</text>
  </g>
  <!-- 3. All 3 overlap -->
  <g transform="translate(278,10)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="50" cy="42" r="20" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="74" cy="42" r="20" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <circle cx="62" cy="60" r="20" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">3. Mutual Overlap</text>
  </g>
  <!-- 4. Chain -->
  <g transform="translate(412,10)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="38" cy="48" r="19" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="62" cy="48" r="19" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <circle cx="86" cy="48" r="19" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">4. Chain (A-B-C)</text>
  </g>
  <!-- 5. Two disjoint inside one -->
  <g transform="translate(546,10)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="62" cy="48" r="34" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="46" cy="48" r="13" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="78" cy="48" r="13" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">5. A,B ⊂ C (Disjoint)</text>
  </g>

  <!-- Row 2: 5 diagrams -->
  <!-- 6. Two overlapping inside one -->
  <g transform="translate(10,130)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="62" cy="48" r="34" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="52" cy="48" r="15" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="72" cy="48" r="15" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">6. A,B ⊂ C (Overlap)</text>
  </g>
  <!-- 7. A subset B, C overlaps both -->
  <g transform="translate(144,130)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="49" cy="48" r="28" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="49" cy="48" r="14" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="78" cy="48" r="22" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">7. A⊂B, C hits both</text>
  </g>
  <!-- 8. A subset B, C overlaps only B -->
  <g transform="translate(278,130)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="49" cy="48" r="28" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="38" cy="48" r="12" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="84" cy="48" r="20" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">8. A⊂B, C hits B only</text>
  </g>
  <!-- 9. A subset B, C disjoint -->
  <g transform="translate(412,130)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="44" cy="48" r="26" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="44" cy="48" r="12" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="94" cy="48" r="16" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">9. A⊂B, C Disjoint</text>
  </g>
  <!-- 10. Two overlap, C disjoint -->
  <g transform="translate(546,130)">
    <rect width="124" height="106" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
    <circle cx="34" cy="48" r="18" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="56" cy="48" r="18" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <circle cx="96" cy="48" r="16" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <text x="62" y="96" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="700">10. A∩B, C Disjoint</text>
  </g>
</svg>`, 'Learn pattern 7 vs. pattern 8 carefully: SSC Tier-2 loves "Fathers, Teachers, Males" (pattern 7).')}

${T(['Pattern', 'Structure', 'Classic SSC Example', 'Key Logical Distinction'], [
  ['1', 'A ⊂ B ⊂ C', 'Seconds, Minutes, Hours', 'Strict nested hierarchy'],
  ['2', 'All disjoint', 'Chair, Table, Car', 'Three unrelated categories'],
  ['3', 'Mutual overlap', 'Doctors, Teachers, Singers', 'All three roles can coexist'],
  ['4', 'Chain (A∩B, B∩C)', 'Women, Mothers, Doctors', 'Wait: Mothers⊂Women! Use: Musicians, Men, Politicians'],
  ['5', 'A,B ⊂ C (disjoint)', 'Dogs, Cats, Mammals', 'Two distinct subtypes of C'],
  ['6', 'A,B ⊂ C (overlap)', 'Mothers, Daughters, Females', 'Both inside Females; overlap each other'],
  ['7', 'A⊂B, C hits both', 'Fathers, Males, Teachers', 'Some fathers are teachers; some non-father males too'],
  ['8', 'A⊂B, C hits B only', 'Infants, Humans, Tall people', 'Infants cannot be tall, only older humans'],
  ['9', 'A⊂B, C disjoint', 'Apples, Fruits, Vegetables', 'Strict subset plus unrelated item'],
  ['10', 'A∩B, C disjoint', 'Doctors, Men, Trees', 'Two overlapping roles plus unrelated object'],
])}

<h3 data-sec="Counting Regions & Keywords">3. Counting Regions & Exact Keyword Decoder</h3>
${C('In counting-with-venn-diagrams questions, every number lives in a unique atomic region. Use the 7-region map below and translate the English phrase verbatim before adding.')}
${MAP('The 7 Atomic Regions of 3 Overlapping Sets', `<svg viewBox="0 0 680 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <!-- Circles -->
  <circle cx="290" cy="72" r="56" fill="#3b82f6" fill-opacity="0.14" stroke="#2563eb" stroke-width="2"/>
  <circle cx="370" cy="72" r="56" fill="#22c55e" fill-opacity="0.14" stroke="#16a34a" stroke-width="2"/>
  <circle cx="330" cy="122" r="56" fill="#f97316" fill-opacity="0.14" stroke="#ea580c" stroke-width="2"/>

  <!-- Set Labels -->
  <text x="220" y="34" font-size="13" font-weight="700" fill="#1d4ed8">Set A</text>
  <text x="415" y="34" font-size="13" font-weight="700" fill="#15803d">Set B</text>
  <text x="398" y="168" font-size="13" font-weight="700" fill="#c2410c">Set C</text>

  <!-- Region labels -->
  <text x="268" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">a</text>
  <text x="392" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">b</text>
  <text x="330" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">c</text>

  <text x="330" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">d</text>
  <text x="296" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">e</text>
  <text x="364" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">f</text>
  <text x="330" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#7c2d12">g</text>

  <!-- Right legend box -->
  <rect x="465" y="18" width="205" height="145" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="478" y="38" font-size="10.5" font-weight="700" fill="#0f172a">Region Legend</text>
  <text x="478" y="56" font-size="9.5" fill="#334155">a, b, c → Only 1 set</text>
  <text x="478" y="74" font-size="9.5" fill="#334155">d → Only A &amp; B (not C)</text>
  <text x="478" y="92" font-size="9.5" fill="#334155">e → Only A &amp; C (not B)</text>
  <text x="478" y="110" font-size="9.5" fill="#334155">f → Only B &amp; C (not A)</text>
  <text x="478" y="128" font-size="9.5" fill="#7c2d12" font-weight="700">g → All three (A ∩ B ∩ C)</text>
  <text x="478" y="146" font-size="9.5" fill="#1d4ed8" font-weight="700">A &amp; B both → d + g</text>
</svg>`, 'Every region sum starts by asking: should center region g be included or excluded?')}

${T(['Exact Phrase in SSC Question', 'Regions Included', 'Include Center (g)?'], [
  ['Only A', '$a$', 'No'],
  ['Either only A or only B', '$a + b$', 'No'],
  ['A and B both (no "only", no "but not C")', '$d + g$', '<strong>YES</strong>'],
  ['A and B both, but not C', '$d$', 'No'],
  ['Only A and B', '$d$', 'No'],
  ['Either A or B or both', '$a + b + d + e + f + g$', '<strong>YES</strong>'],
  ['At least two sets', '$d + e + f + g$', '<strong>YES</strong>'],
  ['Exactly two sets', '$d + e + f$', 'No'],
  ['Total in A', '$a + d + e + g$', '<strong>YES</strong>'],
])}
${trap('<strong>#1 Mark-Loser in SSC CGL:</strong> "How many people like Tea and Coffee both?" → You <em>must</em> add the center number ($d + g$), even if they also like Soup! Only exclude $g$ when the question explicitly says <em>"but not Soup"</em> or <em>"only Tea and Coffee"</em>.')}

<h3 data-sec="Geometric Shape Diagrams">4. Multi-Shape Geometric Counting</h3>
${C('SSC frequently uses 3 or 4 overlapping shapes (circle, triangle, rectangle, pentagon, rhombus) where each shape encodes a trait. Use the <strong>Inside / Outside Checklist</strong> so you never miss a digit.')}
${STEPS([
  '<strong>Write a tiny legend</strong> next to the figure: e.g., C = Circle, R = Rectangle, T = Triangle.',
  '<strong>Mark REQUIRED shapes</strong> with a tick (✓) and <strong>EXCLUDED shapes</strong> with a cross (✗).',
  '<strong>Trace the smallest required shape first</strong> (usually the triangle or pentagon), testing each number inside it against the remaining ✓ and ✗ conditions.',
  '<strong>Sum the surviving numbers</strong> and re-check the boundary of every excluded shape.',
])}
${MAP('4-Shape Filtering Example (Find: Circle ✓, Square ✓, Triangle ✗)', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="24" y="18" width="150" height="104" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
  <circle cx="155" cy="70" r="48" fill="#f0fdf4" fill-opacity="0.7" stroke="#16a34a" stroke-width="2"/>
  <polygon points="105,36 215,108 105,112" fill="#fef2f2" fill-opacity="0.65" stroke="#dc2626" stroke-width="2"/>
  <text x="142" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">7</text>
  <text x="142" y="88" text-anchor="middle" font-size="12" font-weight="600" fill="#991b1b">4</text>
  <text x="68" y="64" text-anchor="middle" font-size="12" fill="#1e3a8a">9</text>
  <text x="188" y="68" text-anchor="middle" font-size="12" fill="#166534">5</text>

  <text x="24" y="135" font-size="9.5" fill="#2563eb" font-weight="700">Square</text>
  <text x="142" y="135" font-size="9.5" fill="#16a34a" font-weight="700">Circle</text>
  <text x="200" y="135" font-size="9.5" fill="#dc2626" font-weight="700">Triangle</text>

  <rect x="260" y="18" width="400" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="280" y="40" font-size="11" font-weight="700" fill="#0f172a">Filter Checklist:</text>
  <text x="280" y="60" font-size="10.5" fill="#1e3a8a">✓ Inside Square: {9, 7, 4}</text>
  <text x="280" y="79" font-size="10.5" fill="#166534">✓ Also inside Circle: {7, 4}</text>
  <text x="280" y="98" font-size="10.5" fill="#991b1b">✗ Exclude Triangle (contains 4) → Answer = 7</text>
</svg>`, 'Always trace the boundary lines of each shape carefully—overlapping polygons often hide a tiny corner region.')}

<h3 data-sec="Inclusion-Exclusion Formulas">5. Inclusion-Exclusion Quick Formulas</h3>
${C('When a question gives raw totals instead of a diagram, plug straight into the 2-set or 3-set formula:')}
${bento(
  span(6, F('Two Sets (Union)', '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$', 'Total = N − Neither')),
  span(6, F('Only A (2-Set)', '$\\text{Only } A = n(A) - n(A \\cap B)$', 'Subtract overlap'))
)}
${bento(
  span(6, F('Three Sets (Union)', '$n(A \\cup B \\cup C) = \\sum n(A) - \\sum n(A \\cap B) + n(A \\cap B \\cap C)$', 'Add singles, subtract pairs, add triple')),
  span(6, F('Neither / None', '$n(\\text{None}) = N_{\\text{total}} - n(A \\cup B \\cup C)$', 'Outside all circles'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. SSC CGL Tier-2 — Fathers, Teachers, Males',
  'Which Venn diagram best represents the relationship among <strong>Fathers, Teachers, and Males</strong>?',
  'Run 3 pairwise checks: (1) <strong>Fathers → Males</strong>: ALL fathers are males (subset). (2) <strong>Fathers ↔ Teachers</strong>: SOME fathers are teachers (overlap). (3) <strong>Males ↔ Teachers</strong>: SOME males are teachers (overlap). This matches <strong>Pattern 7</strong>: one circle completely inside another, and a third circle intersecting both.'
)}
${ex('2. "Tea and Coffee both" (With Triple Overlap)',
  'In a 3-circle diagram for Tea, Coffee, and Soup: Only T&amp;C = 14, T&amp;C&amp;S = 6, Only T = 20, Only C = 18. How many people like <strong>tea and coffee both</strong>?',
  'The question does <em>not</em> say "only" or "but not soup". So include the triple overlap region:<br>$\\text{Tea and Coffee both} = d + g = 14 + 6 = \\mathbf{20}$.'
)}
${ex('3. "Either only A or only B"',
  'In a diagram for Spicy, Sweet, and Sour dishes: Only Spicy = 19, Only Sweet = 23, Only Sour = 15, Only Spicy&amp;Sweet = 8. How many like <strong>either only spicy or only sweet</strong>?',
  '"Only spicy" = $a = 19$; "Only sweet" = $b = 23$. Do <em>not</em> include the overlap 8.<br>$19 + 23 = \\mathbf{42}$.'
)}
${ex('4. "A and B both, but not C"',
  'In a subject diagram (Hindi, Science, English): Only H&amp;S = 11, H&amp;S&amp;E = 5, Only H = 17, Only S = 12. How many students like <strong>Hindi and Science both, but not English</strong>?',
  'The phrase "but not English" explicitly excludes the center region (5).<br>Answer = Only H&amp;S = $\\mathbf{11}$.'
)}
${ex('5. 3-Set Numerical Word Problem',
  'In a class of 60 students, 35 play Cricket, 30 play Football, and 10 play both. How many play <strong>neither</strong>?',
  '$n(C \\cup F) = 35 + 30 - 10 = 55$.<br>$\\text{Neither} = 60 - 55 = \\mathbf{5}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before locking your answer', [
  'Did I test all 3 pairs (All / Some / No) before selecting a relationship diagram?',
  'Did I check if the counting question says "only" or "but not C" before excluding the center region $g$?',
  'For "either only A or only B", did I add only the two pure outer regions ($a + b$)?',
  'For multi-shape geometric figures, did I verify each candidate digit against both ✓ required and ✗ excluded shapes?',
  'For "difference between X and Y", did I subtract in the order requested (positive difference)?',
])}
{{CTA}}`
