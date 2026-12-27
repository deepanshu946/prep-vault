import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL 3D Mensuration revision sheet: cube, cuboid, cylinder, cone, frustum, sphere, prism, pyramid, cutting & melting shortcuts.',
  refs: ['NCERT Class 9–10 Surface Areas & Volumes', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'Cube & cuboid, cylinder, cone & frustum, sphere & hemisphere, right prism & right pyramid',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '474 tagged PYQs (2017–2026); Tier-2 loves prisms, pyramids, octant cuts & tank rates'],
  ['Focus', 'Volume conservation on melting, unit conversions (1 m³ = 1000 L), 11-divisibility with π = 22/7'],
  ['Traps', 'CSA vs TSA on cut solids, slant height l vs vertical height h, diameter vs radius'],
])}

${MAP('3D Mensuration Concept Map', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of 3D mensuration solids">
  <defs>
    <marker id="m3d-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="system-ui, sans-serif">3D SOLIDS (Mensuration)</text>

  <line x1="270" y1="42" x2="90" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#m3d-map-arr)"/>
  <line x1="315" y1="42" x2="250" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#m3d-map-arr)"/>
  <line x1="365" y1="42" x2="430" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#m3d-map-arr)"/>
  <line x1="410" y1="42" x2="590" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#m3d-map-arr)"/>

  <rect x="14" y="76" width="152" height="52" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="90" y="96" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Uniform Cross-Section</text>
  <text x="90" y="114" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Cube, Cuboid, Prism, Cyl.</text>

  <rect x="178" y="76" width="144" height="52" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="250" y="96" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Pointed / Tapered</text>
  <text x="250" y="114" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Cone, Pyramid, Frustum</text>

  <rect x="334" y="76" width="192" height="52" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="430" y="96" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Spherical Family</text>
  <text x="430" y="114" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Sphere, Hemisphere, Shell, Octant</text>

  <rect x="538" y="76" width="128" height="52" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="602" y="96" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">Transformations</text>
  <text x="602" y="114" text-anchor="middle" fill="#78350f" font-size="10.5" font-family="system-ui, sans-serif">Melt, Cut, Pipe Rate</text>
</svg>`, 'Every 3D solid falls into uniform cross-section (V = B·h), tapered (V = ⅓B·h), or spherical geometry.')}

<h3 data-sec="1. Cube & Cuboid">1. Cube & Cuboid</h3>
${C('A <strong>cuboid</strong> (rectangular parallelepiped) has dimensions $l \\times b \\times h$; a <strong>cube</strong> is the special case $l = b = h = a$. In SSC, most questions test <strong>adjacent face areas</strong>, <strong>face diagonals</strong>, <strong>longest rod inside a room</strong> (space diagonal), and <strong>cutting/painting</strong>.')}
${bento(
  span(6, F('Cube (side $a$)', '$V = a^3, \\quad \\text{LSA} = 4a^2, \\quad \\text{TSA} = 6a^2, \\quad d = a\\sqrt{3}$', 'Face diagonal $= a\\sqrt{2}$')),
  span(6, F('Cuboid ($l, b, h$)', '$V = lbh, \\quad \\text{LSA} = 2h(l+b), \\quad \\text{TSA} = 2(lb+bh+hl)$', 'Space diagonal $d = \\sqrt{l^2+b^2+h^2}$')),
  span(6, F('From 3 adjacent face areas', '$A_1 = lb,\\; A_2 = bh,\\; A_3 = hl \\implies V = \\sqrt{A_1 A_2 A_3}$', 'Instant Tier-1/2 shortcut')),
  span(6, F('From 3 face diagonals', '$d_1^2 = l^2+b^2,\\; d_2^2 = b^2+h^2,\\; d_3^2 = h^2+l^2$', 'Solve $l^2+b^2+h^2 = \\frac{d_1^2+d_2^2+d_3^2}{2}$'))
)}

<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cuboid showing edges, face diagonal, and space diagonal">
  <g transform="translate(40,12)">
    <!-- Back face -->
    <polygon points="45,18 185,18 185,92 45,92" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
    <!-- Front face -->
    <polygon points="10,48 150,48 150,122 10,122" fill="#e2e8f0" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.6"/>
    <!-- Connecting edges -->
    <line x1="10" y1="48" x2="45" y2="18" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="150" y1="48" x2="185" y2="18" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="150" y1="122" x2="185" y2="92" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="10" y1="122" x2="45" y2="92" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
    <!-- Face diagonal -->
    <line x1="10" y1="122" x2="150" y2="48" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5,3"/>
    <!-- Space diagonal -->
    <line x1="10" y1="122" x2="185" y2="18" stroke="#dc2626" stroke-width="2"/>
    <text x="80" y="138" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="600" font-family="system-ui, sans-serif">length (l)</text>
    <text x="176" y="114" text-anchor="start" fill="#0f172a" font-size="11" font-weight="600" font-family="system-ui, sans-serif">breadth (b)</text>
    <text x="192" y="58" text-anchor="start" fill="#0f172a" font-size="11" font-weight="600" font-family="system-ui, sans-serif">h</text>
    <text x="95" y="70" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" font-family="system-ui, sans-serif">Space diag d</text>
    <text x="90" y="103" text-anchor="middle" fill="#2563eb" font-size="10" font-weight="600" font-family="system-ui, sans-serif">Face diag</text>
  </g>
  <g transform="translate(300,20)">
    <rect x="0" y="0" width="350" height="118" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="14" y="22" fill="#0f172a" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Painted Cube Cut into n x n x n Small Cubes</text>
    <text x="14" y="44" fill="#334155" font-size="11" font-family="system-ui, sans-serif">• 3 faces painted (corners) = 8  (always)</text>
    <text x="14" y="64" fill="#334155" font-size="11" font-family="system-ui, sans-serif">• 2 faces painted (edges) = 12 (n - 2)</text>
    <text x="14" y="84" fill="#334155" font-size="11" font-family="system-ui, sans-serif">• 1 face painted (faces) = 6 (n - 2) x (n - 2)</text>
    <text x="14" y="104" fill="#334155" font-size="11" font-family="system-ui, sans-serif">• 0 faces painted (inside) = (n - 2) cubed</text>
  </g>
</svg>

${key('For a cuboid with dimensions in <strong>AP</strong> ($a-d, a, a+d$): sum $= 3a$ gives the middle dimension $a$ instantly! Then use $a(a^2 - d^2) = V$ to get $d$.')}
${trap('Each planar cut through a solid <strong>adds 2 new cross-sectional faces</strong> to the total surface area. For example, cutting a cube into 2 equal cuboids increases TSA by $2a^2$ (from $6a^2$ to $8a^2$).')}

<h3 data-sec="2. Cylinder & Hollow Cylinder">2. Right Circular Cylinder & Hollow Cylinder</h3>
${C('A cylinder has a uniform circular cross-section of radius $r$ and height $h$. Always check whether the question asks for <strong>open cylinder</strong> (1 base), <strong>closed cylinder</strong> (2 bases), or <strong>curved surface only</strong> (e.g. rolling a rectangular sheet).')}
${bento(
  span(6, F('Solid Cylinder', '$V = \\pi r^2 h, \\quad \\text{CSA} = 2\\pi r h, \\quad \\text{TSA} = 2\\pi r(r + h)$', 'Ratio: $V_1/V_2 = (r_1/r_2)^2 (h_1/h_2)$')),
  span(6, F('Hollow Cylinder ($R > r$)', '$V = \\pi (R^2 - r^2) h$', '$\\text{TSA} = 2\\pi(R+r)(R-r+h)$'))
)}
${T(['Case', 'Formula / Shortcut', 'SSC Exam Tip'], [
  ['Volume ratio (given $V_1:V_2$ and $r_1:r_2$)', '$h_1 : h_2 = \\dfrac{V_1}{r_1^2} : \\dfrac{V_2}{r_2^2}$', 'Divide volume ratio by square of radius ratio'],
  ['Hollow cylinder CSA', '$2\\pi (R + r) h$', 'Sum of outer CSA + inner CSA'],
  ['Sheet folded along length $l$', '$2\\pi r = l,\\; h = b$', 'Greater volume when folded along the longer side'],
  ['Cost of painting / whitewashing', '$\\text{Area} \\times \\text{rate per unit}^2$', 'Keep units in metres or cm consistently'],
])}

<h3 data-sec="3. Cone & Frustum">3. Right Circular Cone & Frustum</h3>
${C('A cone tapers smoothly from a circular base of radius $r$ to an apex at vertical height $h$, with slant height $l = \\sqrt{r^2 + h^2}$. A cone has exactly <strong>$\\frac{1}{3}$ the volume</strong> of a cylinder with the same $r$ and $h$.')}
${bento(
  span(6, F('Right Circular Cone', '$l = \\sqrt{r^2+h^2}, \\quad V = \\frac{1}{3}\\pi r^2 h$', '$\\text{CSA} = \\pi r l, \\quad \\text{TSA} = \\pi r(l + r)$')),
  span(6, F('Frustum ($R > r$, height $h$)', '$l = \\sqrt{h^2 + (R-r)^2}, \\quad V = \\frac{1}{3}\\pi h(R^2 + r^2 + Rr)$', '$\\text{CSA} = \\pi (R + r) l$'))
)}

<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cone geometry and equal-height volume division">
  <!-- Left: Cone -->
  <g transform="translate(55,10)">
    <polygon points="90,10 20,108 160,108" fill="#e2e8f0" fill-opacity="0.4" stroke="#0f172a" stroke-width="1.6"/>
    <ellipse cx="90" cy="108" rx="70" ry="14" fill="#cbd5e1" fill-opacity="0.45" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="90" y1="10" x2="90" y2="108" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="90" y1="108" x2="160" y2="108" stroke="#2563eb" stroke-width="1.6"/>
    <text x="82" y="65" text-anchor="end" fill="#dc2626" font-size="11" font-weight="700" font-family="system-ui, sans-serif">h</text>
    <text x="125" y="103" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700" font-family="system-ui, sans-serif">r</text>
    <text x="135" y="56" text-anchor="start" fill="#0f172a" font-size="11" font-weight="700" font-family="system-ui, sans-serif">l</text>
    <text x="90" y="132" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Cone: l² = r² + h²</text>
  </g>
  <!-- Right: Equal-height cuts -->
  <g transform="translate(310,10)">
    <polygon points="100,8 28,108 172,108" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="76" y1="41" x2="124" y2="41" stroke="#475569" stroke-width="1.3" stroke-dasharray="4,2"/>
    <line x1="52" y1="74" x2="148" y2="74" stroke="#475569" stroke-width="1.3" stroke-dasharray="4,2"/>
    <text x="100" y="34" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700" font-family="system-ui, sans-serif">1 unit</text>
    <text x="100" y="62" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700" font-family="system-ui, sans-serif">7 units</text>
    <text x="100" y="96" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700" font-family="system-ui, sans-serif">19 units</text>
    <text x="200" y="45" fill="#334155" font-size="11" font-family="system-ui, sans-serif">Height ratio 1 : 2 : 3</text>
    <text x="200" y="66" fill="#334155" font-size="11" font-family="system-ui, sans-serif">Cumulative V = 1 : 8 : 27</text>
    <text x="200" y="87" fill="#dc2626" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Slice ratio = 1 : 7 : 19</text>
    <text x="100" y="132" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">3 Equal-Height Cuts</text>
  </g>
</svg>

${key('<strong>Sector folded into a cone:</strong> A sector of radius $R$ and central angle $\\theta$ forms a cone with slant height $l = R$ and base radius $r = R \\cdot \\frac{\\theta}{360^\\circ}$.')}
${key('<strong>Melting cone → cone:</strong> Since $\\frac{1}{3}\\pi r_1^2 h_1 = \\frac{1}{3}\\pi r_2^2 h_2$, halving the radius ($r_2 = r_1/2$) makes the new height <strong>$4\\times$</strong> the original height!')}

<h3 data-sec="4. Sphere, Hemisphere & Octant Cuts">4. Sphere, Hemisphere & Octant Cuts</h3>
${C('Spherical questions in SSC CGL Tier-2 frequently combine <strong>cutting into identical pieces</strong> (semispheres, quadrants, octants) with <strong>tank emptying rates</strong>.')}
${bento(
  span(4, F('Sphere (radius $r$)', '$V = \\frac{4}{3}\\pi r^3$', '$\\text{SA} = 4\\pi r^2$')),
  span(4, F('Hemisphere (solid)', '$V = \\frac{2}{3}\\pi r^3$', '$\\text{CSA} = 2\\pi r^2,\\; \\text{TSA} = 3\\pi r^2$')),
  span(4, F('Spherical Shell ($R > r$)', '$V = \\frac{4}{3}\\pi (R^3 - r^3)$', '$\\text{Outer SA} = 4\\pi R^2$'))
)}

<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cutting a sphere into 2, 4, and 8 identical pieces">
  <g transform="translate(20,10)">
    <rect x="0" y="0" width="195" height="96" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="97" y="22" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">1 Cut → 2 Hemispheres</text>
    <text x="97" y="45" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">New flat area: +2 circles</text>
    <text x="97" y="65" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700" font-family="system-ui, sans-serif">TSA each = 3πr²</text>
    <text x="97" y="84" text-anchor="middle" fill="#64748b" font-size="10" font-family="system-ui, sans-serif">Total TSA = 6πr² (+50%)</text>
  </g>
  <g transform="translate(242,10)">
    <rect x="0" y="0" width="195" height="96" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="97" y="22" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">2 Cuts → 4 Quarters</text>
    <text x="97" y="45" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Curved: πr² + Flat: πr²</text>
    <text x="97" y="65" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700" font-family="system-ui, sans-serif">TSA each = 2πr²</text>
    <text x="97" y="84" text-anchor="middle" fill="#64748b" font-size="10" font-family="system-ui, sans-serif">Total TSA = 8πr² (+100%)</text>
  </g>
  <g transform="translate(464,10)">
    <rect x="0" y="0" width="195" height="96" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="97" y="22" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">3 Cuts → 8 Octants</text>
    <text x="97" y="45" text-anchor="middle" fill="#78350f" font-size="10.5" font-family="system-ui, sans-serif">Curved: ½πr² + Flat: ¾πr²</text>
    <text x="97" y="65" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700" font-family="system-ui, sans-serif">TSA each = (5/4)πr²</text>
    <text x="97" y="84" text-anchor="middle" fill="#78350f" font-size="10" font-family="system-ui, sans-serif">Total TSA = 10πr² (+150%)</text>
  </g>
</svg>

${trap('Unit trap in tank problems: $1\\text{ m}^3 = 1000\\text{ litres}$ and $1000\\text{ cm}^3 = 1\\text{ litre}$. Always convert metres to litres before dividing by the flow rate (L/s or L/min).')}

<h3 data-sec="5. Right Prism & Right Pyramid">5. Right Prism & Right Pyramid</h3>
${C('Universal formulas handle <em>any</em> polygonal base (triangle, square, regular hexagon, isosceles trapezium). Let $B$ = base area, $P$ = base perimeter, $h$ = vertical height, and $l$ = slant height (pyramid).')}
${bento(
  span(6, F('Right Prism', '$V = B \\cdot h, \\quad \\text{LSA} = P \\cdot h, \\quad \\text{TSA} = \\text{LSA} + 2B$', 'Height tripled (same base) ⇒ $V$ tripled')),
  span(6, F('Right Pyramid', '$V = \\frac{1}{3} B \\cdot h, \\quad \\text{LSA} = \\frac{1}{2} P \\cdot l, \\quad \\text{TSA} = \\text{LSA} + B$', 'Slant height $l = \\sqrt{h^2 + r_{\\text{in}}^2}$'))
)}
${T(['Base Polygon (side $a$)', 'Base Area ($B$)', 'Perimeter ($P$)', 'Inradius ($r_{\\text{in}}$) for Pyramid'], [
  ['Equilateral triangle', '$\\frac{\\sqrt{3}}{4} a^2$', '$3a$', '$\\frac{a}{2\\sqrt{3}}$'],
  ['Square', '$a^2$', '$4a$', '$\\frac{a}{2}$'],
  ['Regular hexagon', '$\\frac{3\\sqrt{3}}{2} a^2$', '$6a$', '$\\frac{\\sqrt{3}}{2} a$'],
  ['Isosceles trapezium', '$\\frac{1}{2}(b_1 + b_2) h_t$', '$b_1 + b_2 + 2s$', 'Usually prism base only'],
])}
${key('<strong>Regular Tetrahedron (all 4 faces equilateral, side $a$):</strong> Height $= \\sqrt{\\frac{2}{3}}\\,a$, $\\text{TSA} = \\sqrt{3}\\,a^2$, and Volume $= \\frac{\\sqrt{2}}{12}\\,a^3$.')}

<h3 data-sec="6. Master Formula Matrix & Speed Tricks">6. Master Formula Matrix & Speed Shortcuts</h3>
${T(['Solid', 'LSA / CSA', 'TSA', 'Volume', 'Exam Shortcut'], [
  ['Cube ($a$)', '$4a^2$', '$6a^2$', '$a^3$', 'Space diag $= a\\sqrt{3}$'],
  ['Cuboid ($l,b,h$)', '$2h(l+b)$', '$2(lb+bh+hl)$', '$lbh$', '$V = \\sqrt{A_1 A_2 A_3}$'],
  ['Cylinder ($r,h$)', '$2\\pi rh$', '$2\\pi r(r+h)$', '$\\pi r^2 h$', 'Ratio $h_1/h_2 = (V_1/V_2)(r_2/r_1)^2$'],
  ['Cone ($r,h,l$)', '$\\pi rl$', '$\\pi r(l+r)$', '$\\frac{1}{3}\\pi r^2 h$', 'Equal-height cuts: $1:7:19$'],
  ['Sphere ($r$)', '$4\\pi r^2$', '$4\\pi r^2$', '$\\frac{4}{3}\\pi r^3$', '8 octants: TSA each $= \\frac{5}{4}\\pi r^2$'],
  ['Hemisphere ($r$)', '$2\\pi r^2$', '$3\\pi r^2$', '$\\frac{2}{3}\\pi r^3$', 'Water tank: $1\\text{ m}^3 = 1000\\text{ L}$'],
  ['Prism ($B,P,h$)', '$Ph$', '$Ph + 2B$', '$Bh$', 'Cross-section is uniform'],
  ['Pyramid ($B,P,h,l$)', '$\\frac{1}{2}Pl$', '$\\frac{1}{2}Pl + B$', '$\\frac{1}{3}Bh$', 'Always divide by 3'],
])}
${key('<strong>11-Divisibility Check:</strong> Whenever $\\pi = \\frac{22}{7}$ is used and $r$ is a multiple of 7 (not cancelling 11), check which option is divisible by <strong>11</strong> (alternating digit sum = 0 or multiple of 11). This eliminates 2–3 options in 3 seconds!')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Right Prism with Isosceles Trapezium Base (Tier-2 PYQ)',
  'The base of a right prism is an isosceles trapezium with parallel sides $10\\text{ cm}$ and $20\\text{ cm}$, and non-parallel sides $13\\text{ cm}$ each. Its volume is $3240\\text{ cm}^3$. Find the TSA.',
  'Difference of parallel sides $= 20 - 10 = 10 \\implies$ each drop $= 5\\text{ cm}$.<br>Trapezium height $h_t = \\sqrt{13^2 - 5^2} = 12\\text{ cm}$ (5-12-13 triplet).<br>Base area $B = \\frac{1}{2}(10 + 20)(12) = 180\\text{ cm}^2$.<br>Prism height $h = \\frac{V}{B} = \\frac{3240}{180} = 18\\text{ cm}$.<br>Perimeter $P = 10 + 20 + 13 + 13 = 56\\text{ cm}$.<br>$\\text{TSA} = Ph + 2B = 56(18) + 2(180) = 1008 + 360 = \\mathbf{1368\\text{ cm}^2}$.')}

${ex('2. Face Diagonals of a Parallelepiped (Tier-2 PYQ)',
  'Three face diagonals meeting at a corner measure $\\sqrt{5}\\text{ cm}$, $\\sqrt{10}\\text{ cm}$, and $\\sqrt{13}\\text{ cm}$. Find the volume.',
  '$l^2 + b^2 = 5,\\; b^2 + h^2 = 10,\\; h^2 + l^2 = 13$.<br>Add all three: $2(l^2 + b^2 + h^2) = 28 \\implies l^2 + b^2 + h^2 = 14$.<br>Subtract each equation: $h^2 = 9 \\Rightarrow h = 3$; $l^2 = 4 \\Rightarrow l = 2$; $b^2 = 1 \\Rightarrow b = 1$.<br>Volume $= lbh = 2 \\times 1 \\times 3 = \\mathbf{6\\text{ cm}^3}$.')}

${ex('3. Sphere Cut into 8 Identical Octants (Tier-2 PYQ)',
  'A sphere of radius $21\\text{ cm}$ is cut into 8 identical pieces by 3 mutually perpendicular cuts through its centre. Find the TSA of each piece.',
  'Each octant has $\\frac{1}{8}$ of the curved surface ($\\frac{4\\pi r^2}{8} = \\frac{1}{2}\\pi r^2$) plus 3 quarter-circles ($3 \\times \\frac{1}{4}\\pi r^2 = \\frac{3}{4}\\pi r^2$).<br>$\\text{TSA} = \\frac{5}{4}\\pi r^2 = \\frac{5}{4} \\times \\frac{22}{7} \\times 21 \\times 21 = \\frac{5}{4} \\times 22 \\times 63 = \\mathbf{1732.5\\text{ cm}^2}$.')}

${ex('4. Hemispherical Tank Emptying Rate (Tier-2 PYQ)',
  'A full hemispherical tank of internal radius $2.1\\text{ m}$ is emptied by a pipe at $7\\text{ L/s}$. Approximate time (in minutes) to empty <strong>half</strong> the tank?',
  'Half volume $= \\frac{1}{2} \\times \\frac{2}{3}\\pi r^3 = \\frac{1}{3} \\times \\frac{22}{7} \\times (2.1)^3 = 9.702\\text{ m}^3 = 9702\\text{ L}$.<br>Time in seconds $= \\frac{9702}{7} = 1386\\text{ s}$.<br>Time in minutes $= \\frac{1386}{60} = \\mathbf{23.1\\text{ min}} \\approx \\mathbf{23\\text{ min}}$.')}

${ex('5. Cone Melted & Recast (Tier-1 PYQ)',
  'A cone of height $12\\text{ cm}$ is melted and recast into another cone with half the radius. Find the new height.',
  'Volume is conserved: $\\frac{1}{3}\\pi r^2 (12) = \\frac{1}{3}\\pi (r/2)^2 h_{\\text{new}}$.<br>Cancel $\\frac{1}{3}\\pi r^2$: $12 = \\frac{1}{4} h_{\\text{new}} \\implies h_{\\text{new}} = \\mathbf{48\\text{ cm}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before locking your answer', [
  'Did the question give <strong>diameter</strong> instead of radius? Divide by 2 immediately.',
  'Is it asking for <strong>CSA/LSA</strong> or <strong>TSA</strong> (check open/closed/cut solid)?',
  'For pyramids & cones, did you confuse <strong>vertical height $h$</strong> with <strong>slant height $l$</strong>?',
  'In tank/pipe problems, did you convert $1\\text{ m}^3 = 1000\\text{ L}$ and seconds ↔ minutes?',
  'For a sphere cut into 8 pieces, use $\\text{TSA} = \\frac{5}{4}\\pi r^2$ directly — never forget the 3 flat quarter-circle faces.',
  'Check option divisibility by <strong>11</strong> (and 7) whenever $\\pi = \\frac{22}{7}$ is used.',
])}
{{CTA}}`
