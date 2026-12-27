import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield 2D Mensuration formulas, triangle–quadrilateral–circle shortcuts, sector/segment splits, and uniform-path traps for SSC CGL Tier 1 & 2.',
  refs: ['R.S. Aggarwal Quantitative Aptitude', 'SSC CGL Tier 1 & 2 PYQs 2017–2026'],
  scope: 'Triangle and quadrilateral areas, circle and sector (including arc, segment, radians), perimeter, uniform paths and costing',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '344 tagged (2017–2026): 290 triangle & quad, 41 circle & sector, 10 perimeter, 3 paths & costing'],
  ['Focus', 'Right-triangle triplets, inradius r = A/s, sector/segment area, regular hexagon, % scaling'],
  ['Traps', 'Inside vs outside path width (±2w), diameter vs radius, radian–degree conversion, cutout costing'],
])}

${MAP('Mensuration 2D Concept Map', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mensuration 2D concept map">
  <defs>
    <marker id="m2d-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="275" y="10" width="130" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Mensuration 2D</text>

  <line x1="300" y1="42" x2="90" y2="74" stroke="#64748b" stroke-width="1.3" marker-end="url(#m2d-arr)"/>
  <line x1="325" y1="42" x2="255" y2="74" stroke="#64748b" stroke-width="1.3" marker-end="url(#m2d-arr)"/>
  <line x1="355" y1="42" x2="425" y2="74" stroke="#64748b" stroke-width="1.3" marker-end="url(#m2d-arr)"/>
  <line x1="380" y1="42" x2="590" y2="74" stroke="#64748b" stroke-width="1.3" marker-end="url(#m2d-arr)"/>

  <rect x="14" y="76" width="152" height="40" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="90" y="93" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Triangles &amp; Polygons</text>
  <text x="90" y="107" text-anchor="middle" fill="#334155" font-size="9">Heron, r = A/s, Hexagon</text>

  <rect x="180" y="76" width="150" height="40" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="255" y="93" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Quadrilaterals</text>
  <text x="255" y="107" text-anchor="middle" fill="#334155" font-size="9">Rect, Square, Rhombus, Trap</text>

  <rect x="348" y="76" width="154" height="40" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="425" y="93" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="700">Circles &amp; Sectors</text>
  <text x="425" y="107" text-anchor="middle" fill="#334155" font-size="9">Arc, Sector, Segment, Rad</text>

  <rect x="518" y="76" width="148" height="40" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="592" y="93" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700">Paths &amp; Costing</text>
  <text x="592" y="107" text-anchor="middle" fill="#334155" font-size="9">±2w, Cross-roads, Cutouts</text>
</svg>`, 'All 344 SSC CGL 2D mensuration questions map into these four high-yield buckets.')}

<h3 data-sec="Triangles & Polygons">1. Triangles &amp; Regular Polygons</h3>
${C('Over 80% of SSC 2D questions test triangle or polygon area. Always check for a <b>Pythagorean triplet</b> before applying Heron’s formula—if sides are $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$, $(9,40,41)$, or their multiples, area is instantly $\tfrac{1}{2}ab$.')}
${bento(
  span(6, F('General & Heron Area', '$A = \\frac{1}{2}bh = \\frac{1}{2}ab\\sin C = \\sqrt{s(s-a)(s-b)(s-c)}$', '$s = \\frac{a+b+c}{2}$ is semi-perimeter')),
  span(6, F('Inradius & Circumradius', '$r = \\frac{A}{s}, \\qquad R = \\frac{abc}{4A}$', 'Right triangle: $r = \\frac{a+b-c}{2}$, $R = \\frac{c}{2}$')),
)}
${T(
  ['Shape', 'Height / Diagonal', 'Area Formula', 'Speed Shortcut'],
  [
    ['Equilateral Triangle (side $a$)', '$h = \\frac{\\sqrt{3}}{2}a$', '$\\frac{\\sqrt{3}}{4}a^2$', '$r = \\frac{a}{2\\sqrt{3}},\\ R = \\frac{a}{\\sqrt{3}},\\ R:r = 2:1$'],
    ['Isosceles Triangle (equal $a$, base $b$)', '$h = \\sqrt{a^2 - \\frac{b^2}{4}}$', '$\\frac{b}{4}\\sqrt{4a^2 - b^2}$', 'Altitude splits base into $\\frac{b}{2}$ each'],
    ['Right Triangle (legs $a,b$, hyp $c$)', '$h_c = \\frac{ab}{c}$', '$\\frac{1}{2}ab = r\\cdot s$', 'Check triplets: $(3,4,5),(5,12,13),(8,15,17)$'],
    ['Regular Hexagon (side $a$)', 'Long diag $= 2a$', '$\\frac{3\\sqrt{3}}{2}a^2$', '6 equilateral triangles of side $a$'],
    ['Regular Polygon ($n$ sides, side $a$)', 'Interior $\\theta = \\frac{(n-2)180^\\circ}{n}$', '$\\frac{n a^2}{4}\\cot\\left(\\frac{180^\\circ}{n}\\right)$', 'Sum of exterior angles $= 360^\\circ$'],
  ]
)}
${key('If a triangle’s sides are given in ratio $p:q:r$, scale every linear dimension by $k$, and area by $k^2$. For <b>inradius problems</b>, $A = r\\cdot s$ gives the area in 3 seconds when $r$ and perimeter $2s$ are known.')}

<h3 data-sec="Quadrilaterals & Symmetry">2. Quadrilaterals &amp; Area Properties</h3>
${C('SSC frequently mixes ratios of length/breadth with perimeter, or asks for the area of a rhombus from its perimeter and one diagonal.')}
${T(
  ['Quadrilateral', 'Perimeter', 'Area Formula', 'Key Property'],
  [
    ['Rectangle ($l, b$)', '$2(l + b)$', '$l \\times b$', 'Diagonal $d = \\sqrt{l^2 + b^2}$'],
    ['Square (side $a$, diag $d$)', '$4a$', '$a^2 = \\frac{d^2}{2}$', '$d = a\\sqrt{2}$; diagonals bisect at $90^\\circ$'],
    ['Parallelogram (base $b$, height $h$)', '$2(a + b)$', '$b \\times h = ab\\sin\\theta$', 'Diagonal divides into 2 equal-area triangles'],
    ['Rhombus (side $a$, diags $d_1, d_2$)', '$4a$', '$\\frac{1}{2}d_1 d_2 = a \\times h$', '$a^2 = \\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2$'],
    ['Trapezium (parallel $a, b$, height $h$)', '$a + b + c + d$', '$\\frac{1}{2}(a + b)h$', 'Midline length $= \\frac{a+b}{2}$'],
  ]
)}
${bento(
  span(12, MAP('Rhombus Diagonal Split & Right Triangle', `<svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rhombus and triangle split">
    <polygon points="150,14 250,60 150,106 50,60" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
    <line x1="50" y1="60" x2="250" y2="60" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="150" y1="14" x2="150" y2="106" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="4 3"/>
    <rect x="150" y="52" width="8" height="8" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="208" y="34" fill="#1e3a8a" font-size="10.5" font-weight="700">a</text>
    <text x="102" y="56" fill="#dc2626" font-size="9.5">d1 / 2</text>
    <text x="156" y="88" fill="#15803d" font-size="9.5">d2 / 2</text>
    <text x="150" y="118" text-anchor="middle" fill="#475569" font-size="9.5">4 congruent right triangles</text>

    <polygon points="360,20 560,20 600,100 320,100" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
    <line x1="360" y1="20" x2="360" y2="100" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3 3"/>
    <rect x="360" y="92" width="8" height="8" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="460" y="15" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">a (parallel side)</text>
    <text x="460" y="114" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">b (parallel side)</text>
    <text x="374" y="64" fill="#0f172a" font-size="10" font-weight="700">h</text>
  </svg>`, 'Rhombus diagonals bisect perpendicularly (use triplets); trapezium height h is perpendicular between parallel sides a and b.'))
)}
${trap('For a rectangle with perimeter $P$ and length $= k \\times$ breadth, do <b>not</b> forget the factor of 2 in $P = 2(l + b)$. Write $l+b = P/2$ first, then divide by $(k+1)$.')}

<h3 data-sec="Circles, Sectors & Segments">3. Circles, Sectors, Segments &amp; Radians</h3>
${C('Use $\\pi = \\frac{22}{7}$ whenever radius or arc length is a multiple of $7$ or $11$. Memorize the standard <b>$r = 7$ table</b>: circumference $= 44$, area $= 154$. Doubling $r$ multiplies circumference by $2$ and area by $4$.')}
${bento(
  span(6, F('Circle & Ring (Annulus)', '$C = 2\\pi r,\\quad A = \\pi r^2,\\quad A_{\\text{ring}} = \\pi(R^2 - r^2)$', 'Factor ring as $\\pi(R-r)(R+r)$ for speed')),
  span(6, F('Arc, Sector & Segment', '$L = \\frac{\\theta}{360^\\circ}\\cdot 2\\pi r,\\quad A_{\\text{sec}} = \\frac{\\theta}{360^\\circ}\\pi r^2 = \\frac{1}{2}Lr$', '$A_{\\text{seg}} = A_{\\text{sec}} - \\frac{1}{2}r^2\\sin\\theta$')),
)}
${MAP('Sector vs Minor Segment Geometry', `<svg viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sector and minor segment">
  <circle cx="155" cy="68" r="50" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <path d="M155,68 L155,18 A50,50 0 0,1 205,68 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="155" y="128" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">Sector (theta = 90°): (1/4) pi r²</text>
  <text x="166" y="60" fill="#1e3a8a" font-size="10">90°</text>
  <text x="142" y="45" fill="#1e3a8a" font-size="9.5">r</text>

  <text x="275" y="73" text-anchor="middle" fill="#0f172a" font-size="20" font-weight="700">−</text>

  <circle cx="385" cy="68" r="50" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <polygon points="385,68 385,18 435,68" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="385" y="128" text-anchor="middle" fill="#713f12" font-size="9.5" font-weight="700">Triangle: (1/2) r² sin(theta)</text>

  <text x="485" y="73" text-anchor="middle" fill="#0f172a" font-size="20" font-weight="700">=</text>

  <circle cx="565" cy="68" r="50" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <path d="M565,18 A50,50 0 0,1 615,68 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="565" y="128" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700">Minor Segment</text>
</svg>`, 'Area of minor segment = Area of sector − Area of isosceles triangle formed by the two radii and the chord.')}
${T(
  ['Conversion / Metric', 'Formula / Exact Value', 'SSC Quick Benchmark'],
  [
    ['Degrees to Radians', '$\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180^\\circ}$', '$90^\\circ = \\frac{\\pi}{2},\\ 180^\\circ = \\pi,\\ 270^\\circ = \\frac{3\\pi}{2}$'],
    ['Radians as % of full circle', '$\\frac{\\theta}{2\\pi} \\times 100\\%$', '$2\\text{ rad} \\approx \\frac{2}{6.283}\\times 100\\% \\approx 31.83\\%$'],
    ['Semicircle Perimeter', '$P = \\pi r + 2r = r(\\pi + 2) = \\frac{36}{7}r$', 'Includes diameter $2r$, not just arc $\\pi r$!'],
    ['Revolutions of a wheel', '$N = \\frac{\\text{Total Distance}}{2\\pi r}$', 'Match units (cm vs m vs km) first'],
  ]
)}
${trap('A classic SSC trap asks for the <b>perimeter of a semicircle</b> or <b>sector</b>: always add the two straight radii ($+2r$) to the curved arc length $L$.')}

<h3 data-sec="Perimeter, Uniform Paths & Costing">4. Perimeter, Uniform Paths &amp; Costing</h3>
${C('For uniform paths of width $w$ around or inside a rectangle $l \\times b$, always visualize whether $2w$ is added or subtracted from <b>both</b> dimensions.')}
${MAP('Outside Path vs Inside Path vs Cross-Roads', `<svg viewBox="0 0 640 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Uniform paths around and inside rectangle">
  <rect x="20" y="16" width="160" height="84" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="38" y="34" width="124" height="48" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
  <text x="100" y="61" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">l × b</text>
  <text x="100" y="28" text-anchor="middle" fill="#991b1b" font-size="8.5">w</text>
  <text x="100" y="114" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">Outside: (l+2w)(b+2w) − lb</text>

  <rect x="240" y="16" width="160" height="84" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.3"/>
  <rect x="258" y="34" width="124" height="48" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
  <text x="320" y="61" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">(l−2w)×(b−2w)</text>
  <text x="320" y="28" text-anchor="middle" fill="#854d0e" font-size="8.5">w inside</text>
  <text x="320" y="114" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">Inside: lb − (l−2w)(b−2w)</text>

  <rect x="460" y="16" width="160" height="84" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
  <rect x="526" y="16" width="28" height="84" fill="#bfdbfe"/>
  <rect x="460" y="44" width="160" height="28" fill="#bfdbfe"/>
  <rect x="526" y="44" width="28" height="28" fill="#60a5fa"/>
  <text x="540" y="61" text-anchor="middle" fill="#1e3a8a" font-size="8.5" font-weight="700">w²</text>
  <text x="540" y="114" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">Cross-roads: w(l+b−w)</text>
</svg>`, 'Cross-roads overlap in the center square of area w², so subtract w² once to avoid double-counting.')}
${bento(
  span(6, F('Path Formulas', '$A_{\\text{out}} = 2w(l+b+2w),\\quad A_{\\text{in}} = 2w(l+b-2w)$', 'Cross-roads: $A_{\\text{cross}} = w(l+b-w)$')),
  span(6, F('Percentage Area Scaling', '$\\Delta A\\% = x + y + \\frac{xy}{100}$', 'For square/circle ($x=y$): $2x + \\frac{x^2}{100}$')),
)}
${key('<b>Unit-Costing Workflow:</b> (1) Compute gross area, (2) subtract cutout/window areas, (3) verify every dimension is in the <i>same unit</i> as the rate (e.g. m² for ₹/m²), (4) multiply by unit rate.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Minor Segment of a Circle (SSC CGL 2025)',
  'What is the area of the minor segment formed by a chord in a circle of radius $10\\text{ cm}$, if the angle subtended at the center is $90^\\circ$? (Take $\\pi = 3.14$)',
  '$A_{\\text{sec}} = \\frac{90^\\circ}{360^\\circ}\\pi r^2 = \\frac{1}{4}(3.14)(100) = 78.5\\text{ cm}^2$. Triangle area $= \\frac{1}{2}(10)(10)\\sin 90^\\circ = 50\\text{ cm}^2$. Segment area $= 78.5 - 50 = \\mathbf{28.5\\text{ cm}^2}$.'
)}
${ex(
  '2. Arc Length to Radius (SSC CGL 2025)',
  'The angle subtended by an arc at the center is $72^\\circ$, and its length is $22\\text{ cm}$. Find the radius of the circle.',
  '$L = \\frac{72^\\circ}{360^\\circ} \\times 2\\pi r = \\frac{1}{5} \\times 2 \\times \\frac{22}{7} \\times r = 22 \\implies \\frac{2r}{35} = 1 \\implies r = \\mathbf{17.5\\text{ cm}}$.'
)}
${ex(
  '3. Rectangle Ratio & Perimeter (SSC CGL 2025)',
  'A rectangle has a length four times its width. If the perimeter is $100\\text{ cm}$, what is its area?',
  '$2(4w + w) = 100 \\implies 5w = 50 \\implies w = 10\\text{ cm}$, $l = 40\\text{ cm}$. Area $= 40 \\times 10 = \\mathbf{400\\text{ cm}^2}$.'
)}
${ex(
  '4. Square Plot with Outside Footpath (SSC CGL 2025)',
  'A square plot has an area of $625\\text{ m}^2$. If a footpath $1\\text{ m}$ wide is constructed around it, what is the total area including the footpath?',
  'Inner side $a = \\sqrt{625} = 25\\text{ m}$. Outer side $= 25 + 2(1) = 27\\text{ m}$. Total area $= 27^2 = \\mathbf{729\\text{ m}^2}$.'
)}
${ex(
  '5. Composite Wall Painting Cost (SSC CGL 2025)',
  'A wall is a rectangle $12\\text{ m} \\times 9\\text{ m}$ with a triangular window of base $4\\text{ m}$ and height $3\\text{ m}$ cut out. Find the painting cost at ₹120 per $\\text{m}^2$.',
  'Net area $= (12 \\times 9) - \\frac{1}{2}(4)(3) = 108 - 6 = 102\\text{ m}^2$. Cost $= 102 \\times 120 = \\mathbf{\\text{₹}12,240}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('30-second exam-hall checks', [
  'Check for Pythagorean triplets $(3,4,5), (5,12,13), (8,15,17), (7,24,25)$ before Heron’s formula.',
  'Use $r = A/s$ for inradius and $A_{\\text{hex}} = 6 \\times \\frac{\\sqrt{3}}{4}a^2 = \\frac{3\\sqrt{3}}{2}a^2$ for regular hexagons.',
  'For a rhombus, find the second diagonal via $a^2 = (d_1/2)^2 + (d_2/2)^2$, then $A = \\frac{1}{2}d_1 d_2$.',
  'Remember semicircle perimeter $= r(\\pi + 2) = \\frac{36}{7}r$ and sector perimeter $= L + 2r$.',
  'Outside path adds $2w$ to <b>both</b> $l$ and $b$; inside path subtracts $2w$; cross-roads subtract $w^2$ once.',
  'Convert cm, m, km into the exact unit of the cost rate before multiplying.',
])}
{{CTA}}`
