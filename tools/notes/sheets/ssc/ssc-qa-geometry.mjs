import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Geometry revision sheet: lines & angles, triangles & similarity, centres, circles & tangents, polygons, and coordinate geometry.',
  refs: ['NCERT Class 9–10 Geometry', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'Lines and angles, triangles, centres of a triangle, circles, quadrilaterals and polygons, coordinate geometry',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '1,159 tagged (highest-weight Quant chapter; lines-and-angles tag dominates)'],
  ['Focus', 'Angle chasing, BPT/similarity, triangle centres, chord–tangent theorems, polygons, distance/slope'],
  ['Traps', 'Confusing G, H, I, O in right/obtuse triangles; interior vs exterior angle sums; chord vs arc angle'],
])}

${MAP('Geometry Concept Map', `
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Geometry Concept Map">
  <defs>
    <marker id="geo-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="102" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="59" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Lines &amp;</text>
  <text x="59" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Angles</text>

  <line x1="110" y1="60" x2="128" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#geo-map-arr)"/>

  <rect x="130" y="34" width="102" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="181" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Triangles &amp;</text>
  <text x="181" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Similarity</text>

  <line x1="232" y1="60" x2="250" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#geo-map-arr)"/>

  <rect x="252" y="34" width="96" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="300" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Centres</text>
  <text x="300" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">G, I, O, H</text>

  <line x1="348" y1="60" x2="366" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#geo-map-arr)"/>

  <rect x="368" y="34" width="96" height="52" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="416" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Circles &amp;</text>
  <text x="416" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Tangents</text>

  <line x1="464" y1="60" x2="482" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#geo-map-arr)"/>

  <rect x="484" y="34" width="92" height="52" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="530" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Polygons &amp;</text>
  <text x="530" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Quads</text>

  <line x1="576" y1="60" x2="594" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#geo-map-arr)"/>

  <rect x="596" y="34" width="76" height="52" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="634" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">Coord.</text>
  <text x="634" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">Geom.</text>
</svg>
`, 'All six SSC CGL Geometry subtopics build progressively from parallel-line angle facts to algebraic coordinate geometry.')}

<h3 data-sec="Lines, Angles &amp; Transversals">1. Lines, Angles &amp; Transversals</h3>
${C('Most SSC angle-chasing questions combine supplementary pairs, vertically opposite angles, and a transversal cutting two parallel lines. Always mark equal angles with the same variable before solving.')}

${bento(
  span(6, F('Complementary &amp; Supplementary', '$\text{Comp: } \theta + \phi = 90^\circ \quad|\quad \text{Supp: } \theta + \phi = 180^\circ$', 'Reflex angle: $180^\circ < \theta < 360^\circ$.')),
  span(6, F('Parallel Lines + Transversal', '$\text{Corresponding} = ,\ \text{Alt. Int.} = ,\ \text{Co-int. sum} = 180^\circ$', 'Vertically opposite angles are always equal.'))
)}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 560 130" width="90%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parallel lines cut by a transversal">
  <line x1="60" y1="40" x2="500" y2="40" stroke="#1e293b" stroke-width="2"/>
  <line x1="60" y1="95" x2="500" y2="95" stroke="#1e293b" stroke-width="2"/>
  <line x1="170" y1="10" x2="360" y2="125" stroke="#2563eb" stroke-width="2"/>
  <text x="48" y="44" font-size="12" font-weight="700" fill="#1e293b">L1</text>
  <text x="48" y="99" font-size="12" font-weight="700" fill="#1e293b">L2</text>
  <text x="200" y="32" font-size="12" font-weight="700" fill="#dc2626">a</text>
  <text x="242" y="32" font-size="12" font-weight="700" fill="#16a34a">b</text>
  <text x="195" y="57" font-size="12" font-weight="700" fill="#16a34a">b</text>
  <text x="248" y="57" font-size="12" font-weight="700" fill="#dc2626">a</text>
  <text x="288" y="87" font-size="12" font-weight="700" fill="#dc2626">a</text>
  <text x="330" y="87" font-size="12" font-weight="700" fill="#16a34a">b</text>
  <text x="284" y="112" font-size="12" font-weight="700" fill="#16a34a">b</text>
  <text x="338" y="112" font-size="12" font-weight="700" fill="#dc2626">a</text>
  <text x="410" y="70" font-size="11" fill="#475569">L1 || L2, a + b = 180°</text>
</svg>
</div>

${key('<strong>Zig-zag shortcut:</strong> Between two parallel lines, the sum of angles pointing LEFT equals the sum of angles pointing RIGHT. Draw a parallel line through any bend to verify in 2 seconds.')}
${trap('Co-interior angles are <strong>supplementary</strong> ($180^\circ$), NOT equal — unless the transversal is perpendicular ($90^\circ$).')}

<h3 data-sec="Triangles: Properties &amp; Similarity">2. Triangles: Properties, Similarity &amp; Congruence</h3>
${C('Use triangle inequality ($a + b > c$, $|a - b| < c$) to eliminate impossible side lengths. In SSC, <strong>Basic Proportionality Theorem (BPT)</strong> and similarity area ratios appear repeatedly.')}

${bento(
  span(6, F('Exterior Angle Theorem', '$\angle \text{ext} = \angle A + \angle B$', 'Sum of interior angles $= 180^\circ$.')),
  span(6, F('BPT (Thales Theorem)', '$DE \parallel BC \implies \\frac{AD}{DB} = \\frac{AE}{EC} = \\frac{DE}{BC}$', 'Note: $\\frac{AD}{AB} = \\frac{DE}{BC}$, NOT $\\frac{AD}{DB} = \\frac{DE}{BC}$.')),
  span(6, F('Angle Bisector Theorem', '$\\frac{AB}{AC} = \\frac{BD}{DC}$', 'For internal bisector $AD$ meeting $BC$ at $D$.')),
  span(6, F('Similarity Area Ratio', '$\\frac{\text{Area}(\triangle_1)}{\text{Area}(\triangle_2)} = \left(\\frac{s_1}{s_2}\right)^2 = \left(\\frac{h_1}{h_2}\right)^2$', 'Perimeter ratio equals side ratio $s_1 : s_2$.'))
)}

${T(['Triangle Type', 'Condition (c = longest side)', 'Key Area / Height Formula'], [
  ['Acute / Right / Obtuse', '$a^2+b^2 > c^2$ / $= c^2$ / $< c^2$', 'Heron: $\sqrt{s(s-a)(s-b)(s-c)}$'],
  ['Equilateral (side $a$)', 'All sides &amp; angles $60^\circ$', '$h = \\frac{\sqrt{3}}{2}a$, $\text{Area} = \\frac{\sqrt{3}}{4}a^2$'],
  ['Isosceles (equal $a$, base $b$)', 'Two sides &amp; base angles equal', '$h = \sqrt{a^2 - (b/2)^2}$'],
  ['Right-angled (legs $a,b$, hyp $c$)', 'Pythagorean triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25)', 'Altitude to hyp: $p = \\frac{ab}{c}$'],
])}

${key('<strong>Angle bisector meeting formula:</strong> Internal bisectors of $\angle B, \angle C$ meet at $I$ with $\angle BIC = 90^\circ + \\frac{\angle A}{2}$. External bisectors meet at $\angle BOC = 90^\circ - \\frac{\angle A}{2}$.')}

<h3 data-sec="Centres of a Triangle">3. Centres of a Triangle</h3>
${C('SSC loves testing the exact location and distance formulas of the four triangle centres — especially in <strong>right-angled</strong> and <strong>equilateral</strong> triangles.')}

${T(['Centre', 'Formed by', 'Ratio / Key Formula', 'In Right $\triangle$ ($B=90^\circ$)'], [
  ['Centroid ($G$)', 'Medians', 'Divides median in $2:1$ from vertex', 'Distance $GH = \\frac{2}{3} \cdot \\frac{AC}{2} = \\frac{AC}{3}$'],
  ['Incentre ($I$)', 'Internal angle bisectors', '$r = \\frac{\text{Area}}{s} = \\frac{\triangle}{s}$', '$r = \\frac{a + b - c}{2}$'],
  ['Circumcentre ($O$)', 'Perpendicular bisectors', '$R = \\frac{abc}{4\triangle}$', 'Midpoint of hyp $AC$; $R = \\frac{AC}{2}$'],
  ['Orthocentre ($H$)', 'Altitudes', '$\angle BHC = 180^\circ - \angle A$', 'At the right-angle vertex $B$'],
])}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 560 125" width="90%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right triangle centres H, G, O on the Euler line">
  <polygon points="80,105 80,25 320,105" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
  <rect x="80" y="93" width="12" height="12" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="80" y1="105" x2="200" y2="65" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>
  <circle cx="80" cy="105" r="4.5" fill="#dc2626"/>
  <circle cx="160" cy="78.3" r="4.5" fill="#16a34a"/>
  <circle cx="200" cy="65" r="4.5" fill="#2563eb"/>
  <text x="64" y="114" font-size="11" font-weight="700" fill="#dc2626">H (B)</text>
  <text x="66" y="22" font-size="11" font-weight="700" fill="#1e293b">A</text>
  <text x="326" y="109" font-size="11" font-weight="700" fill="#1e293b">C</text>
  <text x="150" y="68" font-size="11" font-weight="700" fill="#16a34a">G</text>
  <text x="206" y="59" font-size="11" font-weight="700" fill="#2563eb">O (mid AC)</text>
  <text x="370" y="52" font-size="11" font-weight="700" fill="#334155">Euler Line: HG : GO = 2 : 1</text>
  <text x="370" y="72" font-size="11" fill="#475569">HO = R = AC / 2</text>
  <text x="370" y="90" font-size="11" fill="#475569">HG = (2/3) R = AC / 3</text>
</svg>
</div>

${bento(
  span(6, F('Euler Line &amp; Distance $OI$', '$HG : GO = 2 : 1 \quad|\quad OI^2 = R^2 - 2Rr$', 'In an equilateral $\triangle$, $G, I, O, H$ all coincide.')),
  span(6, F('Equilateral $R$ &amp; $r$', '$R = \\frac{a}{\sqrt{3}}, \quad r = \\frac{a}{2\sqrt{3}}, \quad R : r = 2 : 1$', 'Area ratio of circumcircle to incircle is $4 : 1$.'))
)}

<h3 data-sec="Circles, Chords &amp; Tangents">4. Circles, Chords &amp; Tangents</h3>
${C('Circle problems test three core ideas: angles subtended by chords/arcs, power of a point (intersecting chords/secants), and tangent perpendicularity.')}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 560 135" width="90%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circle theorems: central angle, tangent perpendicular to radius">
  <circle cx="130" cy="70" r="48" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
  <circle cx="130" cy="70" r="3" fill="#1e293b"/>
  <line x1="94" y1="101" x2="166" y2="101" stroke="#2563eb" stroke-width="2"/>
  <line x1="130" y1="70" x2="94" y2="101" stroke="#64748b" stroke-width="1.5"/>
  <line x1="130" y1="70" x2="166" y2="101" stroke="#64748b" stroke-width="1.5"/>
  <line x1="130" y1="22" x2="94" y2="101" stroke="#16a34a" stroke-width="1.5"/>
  <line x1="130" y1="22" x2="166" y2="101" stroke="#16a34a" stroke-width="1.5"/>
  <text x="130" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#16a34a">θ</text>
  <text x="130" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">2θ</text>
  <text x="130" y="130" text-anchor="middle" font-size="10" fill="#475569">Centre angle = 2 × circ. angle</text>

  <circle cx="400" cy="68" r="46" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
  <circle cx="400" cy="68" r="3" fill="#1e293b"/>
  <line x1="400" y1="68" x2="400" y2="114" stroke="#2563eb" stroke-width="2"/>
  <line x1="320" y1="114" x2="480" y2="114" stroke="#db2777" stroke-width="2"/>
  <rect x="400" y="103" width="11" height="11" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="415" y="92" font-size="11" font-weight="700" fill="#2563eb">r</text>
  <text x="445" y="128" font-size="10" fill="#db2777">Tangent ⊥ r (90°)</text>
</svg>
</div>

${bento(
  span(6, F('Intersecting Chords (Internal)', '$PA \times PB = PC \times PD$', 'Equal chords subtend equal angles at the centre.')),
  span(6, F('Tangent–Secant Theorem', '$PT^2 = PA \times PB$', 'Two tangents from external $P$: $PA = PB$.')),
  span(6, F('Alternate Segment Theorem', '$\angle(\text{tangent}, \text{chord}) = \angle(\text{opp. segment})$', 'Angle in a semicircle is always $90^\circ$.')),
  span(6, F('Common Tangents ($d$ = centre dist.)', '$\text{DCT} = \sqrt{d^2 - (R-r)^2},\ \text{TCT} = \sqrt{d^2 - (R+r)^2}$', 'If circles touch externally, $d = R+r$, $\text{DCT} = 2\sqrt{Rr}$.'))
)}

${trap('If a chord subtends $60^\circ$ at the <strong>circumference</strong>, it subtends $120^\circ$ at the <strong>centre</strong> (so chord length $= R\sqrt{3}$), NOT $60^\circ$!')}

<h3 data-sec="Quadrilaterals &amp; Polygons">5. Quadrilaterals &amp; Polygons</h3>
${C('Regular polygon questions are pure formula checks. For quadrilaterals, memorize midpoint-joining results and cyclic-quadrilateral opposite-angle sums.')}

${bento(
  span(6, F('Regular $n$-gon Interior &amp; Exterior', '$\text{Int. sum} = (n-2)\times 180^\circ \quad|\quad \text{Ext.} = \\frac{360^\circ}{n}$', 'Each interior angle $= 180^\circ - \\frac{360^\circ}{n}$.')),
  span(6, F('Diagonals &amp; Cyclic Quad.', '$\text{Diagonals} = \\frac{n(n-3)}{2} \quad|\quad \angle A + \angle C = 180^\circ$', 'Exterior angle of a cyclic quad equals opposite interior angle.'))
)}

${T(['Quadrilateral', 'Diagonals Property', 'Midpoints Joined Form'], [
  ['Parallelogram', 'Bisect each other', 'Parallelogram'],
  ['Rectangle', 'Equal &amp; bisect each other', 'Rhombus (Area $= \\frac{1}{2}$ rect. area)'],
  ['Rhombus', 'Bisect at $90^\circ$', 'Rectangle (Area $= \\frac{1}{2}$ rhomb. area)'],
  ['Square', 'Equal &amp; bisect at $90^\circ$', 'Square (Area $= \\frac{1}{2}$ sq. area)'],
])}

<h3 data-sec="Coordinate Geometry">6. Coordinate Geometry</h3>
${C('Keep these 5 formulas ready for quick substitution. SSC rarely goes beyond lines, intercepts, and triangle area.')}

${bento(
  span(6, F('Distance &amp; Midpoint', '$d = \sqrt{(x_2-x_1)^2+(y_2-y_1)^2}, \quad M = \left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\right)$', 'Section formula ($m:n$): $\left(\\frac{mx_2+nx_1}{m+n}, \\frac{my_2+ny_1}{m+n}\right)$.')),
  span(6, F('Slope &amp; Parallel/Perp.', '$m = \\frac{y_2-y_1}{x_2-x_1} \quad|\quad \parallel: m_1=m_2,\ \perp: m_1 m_2 = -1$', 'Line: $ax+by+c=0$ has slope $-a/b$.')),
  span(6, F('Point-to-Line Distance', '$d = \\frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$', 'For incircle radius, this equals $r$.')),
  span(6, F('Area of $\triangle$ (Shoelace)', '$\text{Area} = \\frac{1}{2}|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)|$', 'Collinear points $\iff \text{Area} = 0$.'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Centroid–Orthocentre distance (SSC CGL T2 2026)',
  'In right-angled $\triangle ABC$, $\angle B = 90^\circ$, $AB = 6\text{ cm}$, $BC = 8\text{ cm}$. Find the distance between centroid $G$ and orthocentre $H$.',
  'Hypotenuse $AC = \sqrt{6^2 + 8^2} = 10\text{ cm}$. Orthocentre $H = B$ and circumcentre $O$ is midpoint of $AC$, so $HO = R = \\frac{10}{2} = 5\text{ cm}$. Since $HG : GO = 2 : 1$, $HG = \\frac{2}{3} \times 5 = \mathbf{\\frac{10}{3}\text{ cm}}$.')}

${ex('2. Chord subtending angle at circumference (SSC CGL T2 2026)',
  'A chord of a circle subtends $60^\circ$ at the circumference. Find the ratio of the radius $R$ to the length of the chord.',
  'Angle at centre $= 2 \times 60^\circ = 120^\circ$. Chord length $= 2R\sin\left(\\frac{120^\circ}{2}\right) = 2R\sin 60^\circ = R\sqrt{3}$. Ratio $R : \text{chord} = \mathbf{1 : \sqrt{3}}$.')}

${ex('3. Midpoint rhombus inside a rectangle (SSC CGL T2 2026)',
  'A rectangle has area $48\text{ cm}^2$ and perimeter $28\text{ cm}$. A rhombus is formed by joining the midpoints of its sides. Find the area of the rhombus.',
  'Midpoints of a rectangle always form a rhombus whose diagonals equal the rectangle’s length and breadth. Hence $\text{Area}(\text{rhombus}) = \\frac{1}{2} \times l \times b = \\frac{48}{2} = \mathbf{24\text{ cm}^2}$.')}

${ex('4. Basic Proportionality Theorem (SSC CGL T1 2025)',
  'In $\triangle ABC$, $DE \parallel BC$, $AD/DB = 1/2$, and $AE = 5\text{ cm}$. Find $EC$.',
  'By BPT, $\\frac{AD}{DB} = \\frac{AE}{EC} \implies \\frac{1}{2} = \\frac{5}{EC} \implies EC = \mathbf{10\text{ cm}}$.')}

${ex('5. Incentre–to–side distance (SSC CGL T1 2025)',
  'The incentre of a triangle is at $(3,4)$ and the perpendicular distance from the incentre to side $AB$ is $2\text{ units}$. What is the incircle radius?',
  'By definition, the incentre is equidistant from all three sides, and that perpendicular distance is the inradius $r$. So $r = \mathbf{2\text{ units}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam-hall checks', [
  'Check whether an angle is at the <strong>centre</strong> ($2\theta$) or <strong>circumference</strong> ($\theta$).',
  'In right $\triangle$: $H$ = right vertex, $O$ = midpoint of hyp, $HO = R = c/2$, $HG = c/3$, $r = (a+b-c)/2$.',
  'BPT trap: $AD/DB = AE/EC$ vs $AD/AB = DE/BC$. Never mix them.',
  'Common tangents: $\text{DCT} = \sqrt{d^2 - (R-r)^2}$, $\text{TCT} = \sqrt{d^2 - (R+r)^2}$.',
  'Regular $n$-gon: exterior $= 360^\circ/n$, diagonals $= n(n-3)/2$, interior sum $= (n-2)\times 180^\circ$.',
])}
{{CTA}}`
