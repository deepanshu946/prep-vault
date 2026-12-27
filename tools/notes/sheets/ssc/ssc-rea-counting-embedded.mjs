import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Fast visual formulas for counting triangles, squares, rectangles, and lines, plus the no-rotation anchor method for embedded figures.',
  refs: ['R.S. Aggarwal Verbal & Non-Verbal Reasoning', 'SSC CGL PYQs 2017–2026 (326 items)'],
  scope: 'Counting triangles, squares, rectangles, straight lines, diagonals, and embedded figures (rotation allowed / not allowed)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '326 tagged (Tier 1 & Tier 2); 1–3 questions per shift'],
  ['Focus', 'Triangles in partitioned grids, squares in m×n grids, embedded figure (rotation NOT allowed)'],
  ['Traps', 'Double-counting merged triangles, forgetting squares are rectangles, rotating embedded shapes when forbidden'],
])}

${MAP('Visual Reasoning Workflow', `<svg id="ce-map" viewBox="0 0 680 118" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="ce-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="140" height="68" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="78" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. Identify Shape</text>
  <text x="78" y="66" text-anchor="middle" font-size="10.5" fill="#334155">Triangle / Square</text>
  <text x="78" y="80" text-anchor="middle" font-size="10.5" fill="#334155">Rectangle / Embedded</text>

  <line x1="148" y1="58" x2="178" y2="58" stroke="#475569" stroke-width="1.5" marker-end="url(#ce-arr)"/>

  <rect x="180" y="24" width="148" height="68" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="254" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">2. Decompose</text>
  <text x="254" y="66" text-anchor="middle" font-size="10.5" fill="#334155">Split into standard</text>
  <text x="254" y="80" text-anchor="middle" font-size="10.5" fill="#334155">base units &amp; blocks</text>

  <line x1="328" y1="58" x2="358" y2="58" stroke="#475569" stroke-width="1.5" marker-end="url(#ce-arr)"/>

  <rect x="360" y="24" width="148" height="68" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="434" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">3. Apply Formula</text>
  <text x="434" y="66" text-anchor="middle" font-size="10.5" fill="#334155">Count each block</text>
  <text x="434" y="80" text-anchor="middle" font-size="10.5" fill="#334155">with sum / grid rules</text>

  <line x1="508" y1="58" x2="538" y2="58" stroke="#475569" stroke-width="1.5" marker-end="url(#ce-arr)"/>

  <rect x="540" y="24" width="132" height="68" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="606" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">4. Merge Check</text>
  <text x="606" y="66" text-anchor="middle" font-size="10.5" fill="#334155">Add seam triangles</text>
  <text x="606" y="80" text-anchor="middle" font-size="10.5" fill="#334155">Verify no rotation</text>
</svg>`, 'Always count base blocks first, then check ONLY the shared boundary lines for newly formed merged shapes.')}

<h3 data-sec="Counting Triangles">1. Counting Triangles</h3>
${C('Most SSC triangle questions are combinations of four standard building blocks. Memorize each block count so you spend seconds only on merged triangles along the seams.')}

${bento(
  span(6, F('Vertical Cuts from Apex', 'T = \\frac{n(n+1)}{2}', 'n = number of base parts')),
  span(6, F('Horizontal + Vertical Cuts', 'T = h \\times \\frac{n(n+1)}{2}', 'h = number of horizontal layers'))
)}
${bento(
  span(6, F('Diagonals in a Square/Rect.', 'T = 2 \\times p', 'p = number of small triangles meeting at center')),
  span(6, F('Symmetric Stacked Triangle', 'T = \\frac{n(n+2)(2n+1)}{8}', 'drop decimal for odd n; n = base units'))
)}

<svg id="ce-tri" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Block 1: Vertical cuts -->
  <g transform="translate(10,12)">
    <polygon points="75,8 10,108 140,108" fill="#eff6ff" stroke="#1e40af" stroke-width="1.8"/>
    <line x1="75" y1="8" x2="53" y2="108" stroke="#1e40af" stroke-width="1.5"/>
    <line x1="75" y1="8" x2="97" y2="108" stroke="#1e40af" stroke-width="1.5"/>
    <text x="36" y="102" font-size="11" font-weight="700" fill="#1e3a8a">1</text>
    <text x="72" y="102" font-size="11" font-weight="700" fill="#1e3a8a">2</text>
    <text x="108" y="102" font-size="11" font-weight="700" fill="#1e3a8a">3</text>
    <text x="75" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">1 + 2 + 3 = 6</text>
  </g>
  <!-- Block 2: Horizontal + Vertical -->
  <g transform="translate(178,12)">
    <polygon points="75,8 10,108 140,108" fill="#f0fdf4" stroke="#166534" stroke-width="1.8"/>
    <line x1="75" y1="8" x2="75" y2="108" stroke="#166534" stroke-width="1.5"/>
    <line x1="42" y1="58" x2="108" y2="58" stroke="#166534" stroke-width="1.5"/>
    <text x="58" y="53" font-size="10" font-weight="700" fill="#14532d">1</text>
    <text x="86" y="53" font-size="10" font-weight="700" fill="#14532d">2</text>
    <text x="48" y="102" font-size="10" font-weight="700" fill="#14532d">1</text>
    <text x="96" y="102" font-size="10" font-weight="700" fill="#14532d">2</text>
    <text x="75" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2 × (1+2) = 6</text>
  </g>
  <!-- Block 3: Square with diagonals -->
  <g transform="translate(346,12)">
    <rect x="25" y="8" width="100" height="100" fill="#fefce8" stroke="#a16207" stroke-width="1.8"/>
    <line x1="25" y1="8" x2="125" y2="108" stroke="#a16207" stroke-width="1.5"/>
    <line x1="125" y1="8" x2="25" y2="108" stroke="#a16207" stroke-width="1.5"/>
    <line x1="75" y1="8" x2="75" y2="108" stroke="#a16207" stroke-width="1.2" stroke-dasharray="3,2"/>
    <line x1="25" y1="58" x2="125" y2="58" stroke="#a16207" stroke-width="1.2" stroke-dasharray="3,2"/>
    <text x="52" y="34" font-size="10" font-weight="700" fill="#713f12">1</text>
    <text x="92" y="34" font-size="10" font-weight="700" fill="#713f12">2</text>
    <text x="108" y="48" font-size="10" font-weight="700" fill="#713f12">3</text>
    <text x="108" y="76" font-size="10" font-weight="700" fill="#713f12">4</text>
    <text x="92" y="96" font-size="10" font-weight="700" fill="#713f12">5</text>
    <text x="52" y="96" font-size="10" font-weight="700" fill="#713f12">6</text>
    <text x="34" y="76" font-size="10" font-weight="700" fill="#713f12">7</text>
    <text x="34" y="48" font-size="10" font-weight="700" fill="#713f12">8</text>
    <text x="75" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2 × 8 = 16</text>
  </g>
  <!-- Block 4: Two joined squares -->
  <g transform="translate(514,12)">
    <rect x="10" y="28" width="65" height="65" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.6"/>
    <rect x="75" y="28" width="65" height="65" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.6"/>
    <line x1="10" y1="28" x2="75" y2="93" stroke="#b91c1c" stroke-width="1.3"/>
    <line x1="75" y1="28" x2="10" y2="93" stroke="#b91c1c" stroke-width="1.3"/>
    <line x1="75" y1="28" x2="140" y2="93" stroke="#b91c1c" stroke-width="1.3"/>
    <line x1="140" y1="28" x2="75" y2="93" stroke="#b91c1c" stroke-width="1.3"/>
    <circle cx="75" cy="28" r="3" fill="#dc2626"/>
    <circle cx="75" cy="93" r="3" fill="#dc2626"/>
    <text x="75" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">8 + 8 + 2 = 18</text>
  </g>
</svg>

${T(
  ['Standard Triangle Pattern', 'Formula / Rule', 'Common Values'],
  [
    ['Single triangle with n vertical cuts from apex', '1 + 2 + … + n = n(n+1)/2', 'n=2 → 3; n=3 → 6; n=4 → 10'],
    ['Square with 2 diagonals only (4 parts)', '2 × 4', '8 triangles'],
    ['Square with 2 diagonals + 1 bisector (6 parts)', '2 × 6', '12 triangles'],
    ['Square with 2 diagonals + 2 bisectors (8 parts)', '2 × 8', '16 triangles'],
    ['Two joined crossed squares', '8 + 8 + 2 (seam junctions)', '18 triangles'],
    ['Three joined crossed squares in a row', '8 + 8 + 8 + 2 + 2', '28 triangles'],
    ['Symmetric stacked triangle (n levels)', 'n(n+2)(2n+1)/8 (floor)', 'n=2 → 5; n=3 → 13; n=4 → 27; n=5 → 48'],
    ['Triangle inside triangle (1 nested)', '4 + 1 (outer)', '5 triangles (add 4 per extra nested level)'],
    ['5-pointed star (standard pentagram)', '5 corners + 5 inner combos', '10 triangles'],
    ['6-pointed star (two overlapping triangles)', '6 corners + 2 big', '8 triangles'],
  ]
)}

${key('<strong>Joined-Block Seam Trick:</strong> When two crossed squares share a vertical edge, mark the top and bottom shared vertices. Each shared vertex generates <strong>1 large merged triangle</strong> spanning both boxes — so add <strong>+2</strong> per shared edge.')}
${trap('Do NOT apply the 2 × p formula if the lines do not meet at a single center point. Count small parts first, then merge in pairs and triples systematically.')}

<h3 data-sec="Counting Squares & Rectangles">2. Counting Squares &amp; Rectangles</h3>
${C('For any rectangular grid of <strong>m rows × n columns</strong>, squares and rectangles follow exact summation rules. SSC CGL Tier 2 frequently adds a "+" symbol inside one or more cells.')}

${bento(
  span(6, F('Squares in n × n Grid', 'S = 1^2 + 2^2 + \\cdots + n^2 = \\frac{n(n+1)(2n+1)}{6}', 'e.g. 3×3 = 14, 4×4 = 30')),
  span(6, F('Squares in m × n Grid', 'S = m\\cdot n + (m-1)(n-1) + \\cdots', 'stop when either factor reaches 1'))
)}
${bento(
  span(6, F('Rectangles in m × n Grid', 'R = \\frac{m(m+1)}{2} \\times \\frac{n(n+1)}{2}', 'includes all squares')),
  span(6, F('Only Rectangles (non-square)', 'R_{\\text{only}} = R - S', 'subtract square count'))
)}

<svg id="ce-grid" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- 3x3 grid -->
  <g transform="translate(30,10)">
    <rect x="0" y="0" width="90" height="90" fill="#eff6ff" stroke="#1e40af" stroke-width="1.8"/>
    <line x1="30" y1="0" x2="30" y2="90" stroke="#1e40af" stroke-width="1.3"/>
    <line x1="60" y1="0" x2="60" y2="90" stroke="#1e40af" stroke-width="1.3"/>
    <line x1="0" y1="30" x2="90" y2="30" stroke="#1e40af" stroke-width="1.3"/>
    <line x1="0" y1="60" x2="90" y2="60" stroke="#1e40af" stroke-width="1.3"/>
    <text x="15" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1</text>
    <text x="45" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">2</text>
    <text x="75" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">3</text>
    <text x="15" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">2</text>
    <text x="15" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">3</text>
    <text x="45" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">3×3: S=14, R=36</text>
  </g>
  <!-- 2x3 grid -->
  <g transform="translate(215,20)">
    <rect x="0" y="0" width="120" height="80" fill="#f0fdf4" stroke="#166534" stroke-width="1.8"/>
    <line x1="40" y1="0" x2="40" y2="80" stroke="#166534" stroke-width="1.3"/>
    <line x1="80" y1="0" x2="80" y2="80" stroke="#166534" stroke-width="1.3"/>
    <line x1="0" y1="40" x2="120" y2="40" stroke="#166534" stroke-width="1.3"/>
    <text x="20" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">1</text>
    <text x="60" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2</text>
    <text x="100" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">3</text>
    <text x="20" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2</text>
    <text x="60" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2×3: S=2×3+1×2=8</text>
  </g>
  <!-- Plus inside square -->
  <g transform="translate(430,10)">
    <rect x="0" y="0" width="90" height="90" fill="#fefce8" stroke="#a16207" stroke-width="1.8"/>
    <line x1="45" y1="0" x2="45" y2="90" stroke="#a16207" stroke-width="1.5"/>
    <line x1="0" y1="45" x2="90" y2="45" stroke="#a16207" stroke-width="1.5"/>
    <text x="106" y="34" font-size="11" font-weight="700" fill="#713f12">Plus (+) rule:</text>
    <text x="106" y="52" font-size="10.5" fill="#334155">4 small + 1 big</text>
    <text x="106" y="68" font-size="10.5" fill="#334155">= 5 squares</text>
    <text x="106" y="84" font-size="10.5" fill="#713f12">(+5 per nested +)</text>
    <text x="45" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">1+4 = 5 squares</text>
  </g>
</svg>

${trap('<strong>Rectangles vs. Non-square Rectangles:</strong> Every square is a rectangle! When a question asks "How many rectangles?" use the product formula directly. Subtract squares <em>only</em> if the question explicitly says "excluding squares" or "only rectangles".')}

<h3 data-sec="Straight Lines & Diagonals">3. Straight Lines &amp; Diagonals</h3>
${C('To avoid double-counting or missing lines, classify every straight line in the figure strictly by orientation: <strong>Horizontal (H)</strong>, <strong>Vertical (V)</strong>, and <strong>Slant (S)</strong>.')}
${bento(
  span(6, F('Total Straight Lines', 'L = H + V + S', 'count full continuous segments end-to-end')),
  span(6, F('Diagonals of n-gon', 'D = \\frac{n(n-3)}{2}', 'n = number of sides (hexagon = 9)'))
)}
${key('<strong>Parallelograms in a Grid:</strong> An m × n grid of parallel lines gives the exact same formula as rectangles: $\\frac{m(m+1)}{2} \\times \\frac{n(n+1)}{2}$.')}

<h3 data-sec="Embedded Figures">4. Embedded Figures (Rotation NOT Allowed)</h3>
${C('Nearly all modern SSC CGL Tier 1 &amp; Tier 2 embedded-figure questions explicitly state <strong>"(rotation is NOT allowed)"</strong>. Do not trace the whole shape immediately — use the <strong>Anchor-First Elimination</strong> method.')}

${STEPS([
  ['Pick a unique anchor', 'Choose the most distinctive feature of figure (X): a slant line direction, an acute corner, a T-junction, or a specific ratio of lengths.'],
  ['Eliminate by orientation', 'Scan all 4 options for that exact angle/direction. Any option where the anchor is tilted, mirrored, or missing is eliminated immediately.'],
  ['Trace the remaining path', 'Only on surviving options, trace each segment strictly edge-by-edge without lifting your eye or jumping gaps.'],
  ['Verify proportions & junctions', 'Confirm closed loops stay closed, endpoints meet at the right vertices, and relative lengths match figure (X).'],
])}

<svg id="ce-emb" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Target X -->
  <g transform="translate(20,16)">
    <rect x="0" y="0" width="100" height="80" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
    <polyline points="22,60 22,22 62,22 42,60" fill="none" stroke="#dc2626" stroke-width="3" stroke-linejoin="round"/>
    <text x="50" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Target (X)</text>
  </g>
  <!-- Wrong: rotated -->
  <g transform="translate(160,16)">
    <rect x="0" y="0" width="140" height="80" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
    <polyline points="35,20 75,20 75,60 35,40" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="20" y1="60" x2="120" y2="20" stroke="#cbd5e1" stroke-width="1"/>
    <text x="70" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">✗ Rotated 90°</text>
  </g>
  <!-- Wrong: missing stroke -->
  <g transform="translate(330,16)">
    <rect x="0" y="0" width="140" height="80" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
    <rect x="25" y="16" width="90" height="48" fill="none" stroke="#cbd5e1" stroke-width="1.2"/>
    <polyline points="42,60 42,22 82,22" fill="none" stroke="#64748b" stroke-width="1.6"/>
    <line x1="82" y1="22" x2="105" y2="60" stroke="#64748b" stroke-width="1.4"/>
    <text x="70" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">✗ Wrong slant</text>
  </g>
  <!-- Correct match -->
  <g transform="translate(500,16)">
    <rect x="0" y="0" width="150" height="80" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <rect x="18" y="14" width="114" height="54" fill="none" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="18" y1="40" x2="132" y2="40" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="75" y1="14" x2="75" y2="68" stroke="#cbd5e1" stroke-width="1"/>
    <polyline points="42,60 42,22 82,22 62,60" fill="none" stroke="#dc2626" stroke-width="3" stroke-linejoin="round"/>
    <text x="75" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">✓ Exact Match</text>
  </g>
</svg>

${VS(
  'Rotation NOT Allowed',
  ['Exact same angle &amp; left-right orientation', 'Never flip, mirror, or turn 90°/180°', 'Most common in SSC CGL 2022–2026'],
  'Rotation Allowed',
  ['Shape may be turned by 90°, 180°, or 270°', 'Only relative angles &amp; lengths must match', 'Mirror reflection is still NOT rotation unless stated']
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Triangles in Partitioned Triangle (SSC CGL Tier 1)',
  'A triangle is divided into 4 equal parts by lines drawn from the top apex to the base, and then 2 horizontal lines cut across the entire triangle (creating 3 layers). How many triangles are there?',
  'Base parts n = 4 → per layer: 4×5/2 = 10 triangles. With h = 3 horizontal layers: 3 × 10 = <strong>30 triangles</strong>.'
)}
${ex(
  '2. Two Joined Crossed Squares (SSC CGL Tier 1)',
  'Two squares are joined side by side along a vertical edge. Both diagonals are drawn in each square. Find the total number of triangles.',
  'Left square: 2 × 4 = 8. Right square: 2 × 4 = 8. At the shared vertical edge, the top and bottom vertices each form 1 large merged triangle spanning both squares (+2). Total = 8 + 8 + 2 = <strong>18 triangles</strong>.'
)}
${ex(
  '3. Squares in a 4 × 5 Grid (SSC CGL Tier 2)',
  'How many squares are present in a rectangular grid of 4 rows and 5 columns?',
  'S = (4×5) + (3×4) + (2×3) + (1×2) = 20 + 12 + 6 + 2 = <strong>40 squares</strong>.'
)}
${ex(
  '4. Rectangles vs. Only Rectangles in a 3 × 4 Grid',
  'In a 3 × 4 grid, find (a) total rectangles and (b) non-square rectangles.',
  '(a) Total R = [3×4/2] × [4×5/2] = 6 × 10 = <strong>60</strong>. (b) Squares S = 3×4 + 2×3 + 1×2 = 12 + 6 + 2 = 20. Non-square rectangles = 60 − 20 = <strong>40</strong>.'
)}
${ex(
  '5. Embedded Figure Strategy (SSC CGL Tier 2)',
  'Figure (X) shows a right-angled Z-shape with a short vertical tick downward from the top-left corner (rotation NOT allowed). How do you find the answer in under 10 seconds?',
  'Use the top-left vertical tick as your anchor. Eliminate any option lacking a short downward vertical stroke meeting a horizontal top bar, then verify the diagonal slant goes top-right to bottom-left (not reversed). Only one option preserves both direction and junction.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-hall check', [
  'Triangle vertical cuts: n(n+1)/2; multiply by horizontal layers h.',
  'Crossed square: 2 × p (p = parts meeting at center); +2 for each shared edge between joined crossed squares.',
  'Stacked symmetric triangle values: n=2→5, n=3→13, n=4→27, n=5→48.',
  'Squares in m×n grid: sum of products descending to 1; Plus (+) inside a square gives 5 squares.',
  'Rectangles in m×n grid: [m(m+1)/2] × [n(n+1)/2] (includes squares).',
  'Straight lines: count H + V + S separately end-to-end.',
  'Embedded figures: read whether rotation is NOT allowed, pick one unique slant/corner anchor, eliminate first.',
])}
{{CTA}}`
