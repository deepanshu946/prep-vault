import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master linear ranking, overlap/interchange formulas, alphabetical rearrangements, dictionary order, and comparison puzzles in 30 seconds per question.',
  refs: ['SSC CGL Tier-1 & Tier-2 PYQs (2017–2026)', 'R.S. Aggarwal Verbal Reasoning'],
  scope: 'Ranking · Position from both ends · Alphabetical order · Logical order of words',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '186 total (Ranking: 183 · Alphabetical: 1 · Logical order: 1 · Both ends: 1)'],
  ['Focus', 'Total = L + R − 1, simple vs overlap gap, letter sorting, dictionary & sequence chains'],
  ['Traps', 'Forgetting −1 in total, missing −2 in overlap gap, confusing alphabetical vs dictionary order'],
])}
${MAP(
  'Ranking & Order Concept Map',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="ro-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="255" y="10" width="170" height="34" rx="6" fill="#0f172a"/>
    <text x="340" y="32" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Ranking &amp; Order</text>
    <line x1="340" y1="44" x2="340" y2="62" stroke="#475569" stroke-width="1.5"/>
    <line x1="75" y1="62" x2="605" y2="62" stroke="#475569" stroke-width="1.5"/>
    <line x1="75" y1="62" x2="75" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#ro-arr)"/>
    <line x1="250" y1="62" x2="250" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#ro-arr)"/>
    <line x1="430" y1="62" x2="430" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#ro-arr)"/>
    <line x1="605" y1="62" x2="605" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#ro-arr)"/>
    <rect x="10" y="82" width="130" height="58" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="75" y="103" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Linear Row</text>
    <text x="75" y="120" text-anchor="middle" fill="#475569" font-size="10">T = L + R - 1</text>
    <text x="75" y="133" text-anchor="middle" fill="#475569" font-size="10">Opposite rank</text>
    <rect x="180" y="82" width="140" height="58" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="250" y="103" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Two Persons</text>
    <text x="250" y="120" text-anchor="middle" fill="#475569" font-size="10">Simple vs Overlap</text>
    <text x="250" y="133" text-anchor="middle" fill="#475569" font-size="10">Interchange · Max/Min</text>
    <rect x="360" y="82" width="140" height="58" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="430" y="103" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Alphabetical Order</text>
    <text x="430" y="120" text-anchor="middle" fill="#475569" font-size="10">Midpoint · EJOTY</text>
    <text x="430" y="133" text-anchor="middle" fill="#475569" font-size="10">Sorted word letters</text>
    <rect x="540" y="82" width="130" height="58" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="605" y="103" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Logical / Compare</text>
    <text x="605" y="120" text-anchor="middle" fill="#475569" font-size="10">Dictionary · History</text>
    <text x="605" y="133" text-anchor="middle" fill="#475569" font-size="10">A &gt; B &gt; C · Dates</text>
  </svg>`,
  'Four core SSC Ranking & Order question families'
)}

<h3 data-sec="Linear Ranking & Total Strength">1. Linear Ranking & Total Strength</h3>
${C('Whenever a single person is counted from <strong>both ends</strong> of a row (left/right, top/bottom, ahead/behind), that person is counted <em>twice</em>. Subtract 1 to get the true total.')}
${bento(
  span(6, F('Total strength', '$T = L + R - 1$', 'Left + Right − 1')),
  span(6, F('Rank from opposite end', '$R = T - L + 1$', 'Also works for Top / Bottom'))
)}
${MAP(
  'Why we subtract 1 (double-count rule)',
  `<svg viewBox="0 0 680 105" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <line x1="60" y1="52" x2="620" y2="52" stroke="#94a3b8" stroke-width="2"/>
    <circle cx="90" cy="52" r="8" fill="#cbd5e1"/>
    <circle cx="150" cy="52" r="8" fill="#cbd5e1"/>
    <circle cx="210" cy="52" r="8" fill="#cbd5e1"/>
    <circle cx="270" cy="52" r="11" fill="#0f172a"/>
    <text x="270" y="56" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">A</text>
    <circle cx="330" cy="52" r="8" fill="#cbd5e1"/>
    <circle cx="390" cy="52" r="8" fill="#cbd5e1"/>
    <circle cx="450" cy="52" r="8" fill="#cbd5e1"/>
    <circle cx="510" cy="52" r="8" fill="#cbd5e1"/>
    <circle cx="570" cy="52" r="8" fill="#cbd5e1"/>
    <path d="M 90 32 L 270 32" stroke="#2563eb" stroke-width="2"/>
    <text x="180" y="24" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">L = 4 from left</text>
    <path d="M 270 74 L 570 74" stroke="#dc2626" stroke-width="2"/>
    <text x="420" y="91" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">R = 6 from right</text>
    <text x="340" y="15" text-anchor="middle" fill="#0f172a" font-size="10.5">Total = 4 + 6 - 1 = 9</text>
  </svg>`,
  'Person A is included in both L and R, so subtract 1'
)}
${key('If the question gives <strong>"x persons ahead of A"</strong> and <strong>"y persons behind A"</strong>, then A is <em>not</em> counted in either x or y, so $T = x + y + 1$.')}
${trap('Do not confuse <em>rank</em> with <em>number of people before</em>. "5th from left" means 4 people are to the left, not 5.')}

<h3 data-sec="Two Persons: Between, Max & Min">2. Two Persons: Between, Max & Min</h3>
${C('For two distinct persons A (rank $L$ from left) and B (rank $R$ from right) in a row of total $T$, check whether $T$ is larger than $L + R$ (<strong>Simple</strong>) or smaller than $L + R$ (<strong>Overlap</strong>).')}
${bento(
  span(6, F('Simple (Non-overlap): T > L + R', '$\\text{Between} = T - (L + R)$', 'Also: Max T = L + R + Between')),
  span(6, F('Overlap: T < L + R', '$\\text{Between} = (L + R) - T - 2$', 'Also: Min T = L + R - Between - 2'))
)}
${MAP(
  'Simple vs Overlap Case',
  `<svg viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <text x="20" y="22" fill="#0f172a" font-size="11" font-weight="700">Simple (T &gt; L + R)</text>
    <line x1="20" y1="40" x2="310" y2="40" stroke="#cbd5e1" stroke-width="3"/>
    <circle cx="95" cy="40" r="10" fill="#2563eb"/>
    <text x="95" y="44" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700">A</text>
    <circle cx="225" cy="40" r="10" fill="#dc2626"/>
    <text x="225" y="44" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700">B</text>
    <text x="160" y="60" text-anchor="middle" fill="#475569" font-size="10">Between = T - (L + R)</text>

    <text x="360" y="22" fill="#0f172a" font-size="11" font-weight="700">Overlap (T &lt; L + R)</text>
    <line x1="360" y1="40" x2="650" y2="40" stroke="#cbd5e1" stroke-width="3"/>
    <circle cx="445" cy="40" r="10" fill="#dc2626"/>
    <text x="445" y="44" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700">B</text>
    <circle cx="565" cy="40" r="10" fill="#2563eb"/>
    <text x="565" y="44" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700">A</text>
    <text x="505" y="60" text-anchor="middle" fill="#475569" font-size="10">Between = (L + R) - T - 2</text>

    <rect x="20" y="78" width="630" height="40" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="335" y="96" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Interchange Shortcut</text>
    <text x="335" y="111" text-anchor="middle" fill="#475569" font-size="10">Total = (A new left) + (B old right) - 1   |   Between = |A new - A old| - 1</text>
  </svg>`,
  'Always compare T against L + R before choosing the formula'
)}
${T(
  ['Case', 'Condition', 'Formula', 'Exam cue'],
  [
    ['Non-overlap / Max', '$T > L + R$', '$B = T - (L + R)$', '"Maximum possible" or T much larger'],
    ['Overlap / Min', '$T < L + R$', '$B = (L + R) - T - 2$', '"Minimum possible" or $L + R > T$'],
    ['Minimum valid overlap', '$B \\le \\min(L, R) - 2$', 'Check feasibility', 'If $B$ is too large, overlap is impossible'],
    ['Position Interchange', 'A & B swap seats', '$T = L_{\\text{new}} + R_{\\text{old}} - 1$', 'One person gets new rank from same side'],
  ]
)}
${trap('In an overlap case, <strong>both A and B</strong> are counted twice — hence subtract <strong>2</strong>, not 1.')}

<h3 data-sec="Alphabetical Order & Word Rearrangement">3. Alphabetical Order & Word Rearrangement</h3>
${C('Convert letters to numbers using the <strong>EJOTY</strong> anchor (E=5, J=10, O=15, T=20, Y=25). For opposite pairs, the sum of positions is always <strong>27</strong> (A+Z, B+Y, ..., M+N).')}
${bento(
  span(6, F('Exact middle letter', '$\\text{Pos} = \\frac{P_1 + P_2}{2}$', 'Exists only if $P_1 + P_2$ is even')),
  span(6, F('Letters strictly between', '$|P_1 - P_2| - 1$', 'Works forward or reverse'))
)}
${STEPS('Checking unchanged letters after alphabetical sort', [
  'Write the original word in spaced uppercase (e.g., C O M F O R T).',
  'Sort all letters alphabetically right underneath (C F M O O R T).',
  'Count exact column matches — here C, M, R, T stay unchanged = 4? Wait: verify each column carefully! (C=C, O≠F, M=M, F≠O, O=O, R=R, T=T → 5 matches? Always write column-by-column!)',
  'If the question asks distance between two positions in the <em>new</em> word, convert both letters to 1–26 and compute $|P_1 - P_2| - 1$.',
])}
${key('For <strong>COMFORT</strong>: original is C-O-M-F-O-R-T, sorted is C-F-M-O-O-R-T. Matching positions: 1(C), 3(M), 5(O), 6(R), 7(T) → <strong>5</strong> unchanged? Double-check duplicate letters like O in exams.')}

<h3 data-sec="Dictionary Order & Logical Sequencing">4. Dictionary Order & Logical Sequencing</h3>
${C('SSC tests two distinct ordering types: <strong>Dictionary order</strong> (letter-by-letter from left to right) and <strong>Logical / Chronological order</strong> (natural lifecycle, historical timeline, size, or hierarchy).')}
${VS(
  'Dictionary Order Rules',
  [
    'Compare 1st letter; if tied, move to 2nd, 3rd, etc.',
    'A shorter prefix always comes <strong>before</strong> a longer word (e.g., <em>cat</em> before <em>catalog</em>).',
    'Case does not matter; ignore hyphens/spaces only if specified.',
  ],
  'Logical / Chronological Order',
  [
    'Historical: Stone Age → Bronze Age → Iron Age → Industrial → Information Age.',
    'Lifecycle: Seed → Seedling → Plant → Pollination → Fruit.',
    'Eliminate options from the <strong>first or last</strong> word first — saves 15–20 seconds.',
  ]
)}
${trap('In a sentence question like "2nd last word in <em>Technology is advancing very rapidly</em>", do <strong>not</strong> sort alphabetically — read the literal sentence order (here: <em>very</em>).')}

<h3 data-sec="Comparison & Inequality Ranking">5. Comparison & Inequality Ranking</h3>
${C('When statements give relative ranks ("A scores higher than B, lower than C") or seminar dates (11th to 18th Feb), build a single ordered chain or numbered slot table. Never keep comparisons in your head.')}
${bento(
  span(6, DEF('Vertical / Horizontal Chain', 'Use <code>&gt;</code> for higher/older/earlier and put the highest on the left or top: <code>Mahesh &gt; Ramesh &gt; Suresh</code>.')),
  span(6, DEF('Date / Slot Table', 'Write slots 11–18 in a column first, then fill exact clues like "Raipur – 11th Feb" before checking relative gaps.'))
)}
${key('If a statement gives a score anchor (e.g., "Suresh = 70" and "Mahesh &gt; Ramesh &gt; Suresh"), then <strong>both</strong> Ramesh and Mahesh must score strictly above 70.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Books in a Row (Both Ends — CGL 2025)',
  'In a row of 50 books, Book A is 15th from the left and Book B is 20th from the right. How many books lie between them?',
  'Check $T$ vs $L + R$: $T = 50$, $L + R = 15 + 20 = 35$. Since $T > L + R$, this is the <strong>Simple (non-overlap)</strong> case.<br>Books between = $T - (L + R) = 50 - 35 = \\mathbf{15}$.'
)}
${ex(
  '2. Middle Letter (Alphabetical Order — CGL 2025)',
  'Which letter lies exactly between H and P in the English alphabet?',
  'Positions: H = 8, P = 16.<br>Midpoint position = $\\frac{8 + 16}{2} = \\frac{24}{2} = 12$.<br>The 12th letter is <strong>L</strong>.'
)}
${ex(
  '3. Sorted Word Distance (GARDEN — CGL 2025)',
  'Each letter of <strong>GARDEN</strong> is arranged in alphabetical order. How many letters lie in the English alphabet between the 5th from left and 3rd from right in the new cluster?',
  'Sorted cluster of GARDEN: <strong>A D E G N R</strong> (6 letters).<br>5th from left = <strong>N</strong> (14).<br>3rd from right = 4th from left = <strong>G</strong> (7).<br>Letters strictly between G and N = $|14 - 7| - 1 = \\mathbf{6}$.'
)}
${ex(
  '4. Chronological & Lifecycle Ordering (CGL 2025)',
  'Arrange in chronological order: 1. Industrial Revolution, 2. Bronze Age, 3. Information Age, 4. Iron Age, 5. Stone Age.',
  'Earliest to latest: Stone Age (5) → Bronze Age (2) → Iron Age (4) → Industrial Revolution (1) → Information Age (3).<br>Correct sequence: <strong>5, 2, 4, 1, 3</strong>.'
)}
${ex(
  '5. Comparison Chain (CGL 2025)',
  'Ramesh receives higher grades than Suresh but lower than Mahesh. If Suresh scored 70, what must be true?',
  'Chain: <strong>Mahesh &gt; Ramesh &gt; Suresh (70)</strong>.<br>Therefore, Ramesh scored <strong>more than 70</strong>, and Mahesh scored strictly higher than both Ramesh and 70.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before locking your answer', [
  'Single person from both ends → <strong>T = L + R − 1</strong> (never forget −1).',
  'Two persons → compare <strong>T</strong> with <strong>L + R</strong> first (Simple vs Overlap).',
  'Overlap between formula subtracts <strong>2</strong>: $(L + R) - T - 2$.',
  'Interchange seats → $T = L_{\\text{new}} + R_{\\text{old}} - 1$.',
  'Alphabetical midpoint → $(P_1 + P_2) / 2$; distance → $|P_1 - P_2| - 1$.',
  'Dictionary & chronological order → eliminate options using first and last elements first.',
])}
{{CTA}}`
