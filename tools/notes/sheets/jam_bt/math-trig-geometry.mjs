import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Biotechnology (10+2 Mathematics) revision sheet covering trigonometry, inverse trig, heights & distances, coordinate geometry, conic sections, vectors, 3D geometry, and bio-cell mensuration.',
  refs: ['NCERT Class XI & XII Mathematics (Trig, Conics, Vectors, 3D)', 'IIT JAM BT PYQs (2016–2026, 22 tagged questions)'],
  scope: '3D & Vectors (7 PYQs) · Trigonometry (6 PYQs) · Coordinate Geometry & Conics (5 PYQs) · Mensuration (4 PYQs)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '22 (2016–2026) · NAT 10 · MCQ 9 · MSQ 3'],
  ['Weightage', '3D/Vec 7 · Trig 6 · Coord 5 · Mens 4'],
  ['Focus', 'Identities, parallel lines, eccentricity, SA ratios'],
  ['Traps', 'Radians vs degrees, diameter vs radius, max range of trig'],
])}

${MAP('Big-Picture Concept Map — JAM BT Trig & Geometry', `<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="tg-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="122" height="52" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="69" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Trig &amp; Inverse</text>
  <text x="69" y="86" text-anchor="middle" font-size="9.5" fill="#4338ca">Identities · Graphs</text>

  <rect x="158" y="14" width="136" height="48" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="226" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#064e3b">Straight Lines</text>
  <text x="226" y="49" text-anchor="middle" font-size="9.5" fill="#047857">Slope · Parallel dist</text>

  <rect x="158" y="86" width="136" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="226" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Heights &amp; Dist</text>
  <text x="226" y="121" text-anchor="middle" font-size="9.5" fill="#b45309">Elevation · Bearing</text>

  <rect x="326" y="14" width="150" height="48" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="401" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Circles &amp; Conics</text>
  <text x="401" y="49" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Parabola · Ellipse · Hyp</text>

  <rect x="326" y="86" width="150" height="48" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="401" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Mensuration</text>
  <text x="401" y="121" text-anchor="middle" font-size="9.5" fill="#be185d">2D/3D · Bio-cell SA:V</text>

  <rect x="510" y="48" width="160" height="52" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
  <text x="590" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Vectors &amp; 3D</text>
  <text x="590" y="86" text-anchor="middle" font-size="9.5" fill="#334155">Dot · Cross · Line · Plane</text>

  <line x1="130" y1="64" x2="156" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#tg-arr)"/>
  <line x1="130" y1="84" x2="156" y2="106" stroke="#475569" stroke-width="1.3" marker-end="url(#tg-arr)"/>
  <line x1="294" y1="38" x2="324" y2="38" stroke="#475569" stroke-width="1.3" marker-end="url(#tg-arr)"/>
  <line x1="294" y1="110" x2="324" y2="110" stroke="#475569" stroke-width="1.3" marker-end="url(#tg-arr)"/>
  <line x1="476" y1="38" x2="508" y2="66" stroke="#475569" stroke-width="1.3" marker-end="url(#tg-arr)"/>
  <line x1="476" y1="110" x2="508" y2="82" stroke="#475569" stroke-width="1.3" marker-end="url(#tg-arr)"/>
</svg>`, 'All four JAM BT subtopics connect directly: trig identities feed into vectors (dot/cross angles), coordinate geometry extends to 3D lines/planes, and circle/square relations drive mensuration NATs.')}

<h3 data-sec="Trigonometric Identities & Graphs">1. Trigonometric Identities &amp; Graphs</h3>
${C('JAM BT asks direct identity simplifications, bounded-range equations (find integer/natural-number solutions), and graph comparisons on $[0,\\pi]$. Master the Pythagorean, double-angle, and half-angle identities cold.')}

${bento(
  span(6, F('Pythagorean Identities', '$\\sin^2\\theta + \\cos^2\\theta = 1$', '$1+\\tan^2\\theta = \\sec^2\\theta$, $1+\\cot^2\\theta = \\csc^2\\theta$')),
  span(6, F('Compound Angles', '$\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$', '$\\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$')),
  span(6, F('Double-Angle (Sine & Cosine)', '$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$', '$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 1 - 2\\sin^2\\theta = 2\\cos^2\\theta - 1$')),
  span(6, F('Half-Angle Reduction', '$\\sin^2\\frac{\\theta}{2} = \\frac{1 - \\cos\\theta}{2},\\quad \\cos^2\\frac{\\theta}{2} = \\frac{1 + \\cos\\theta}{2}$', 'Used in JAM BT bounded-range NATs')),
  span(12, F('Key Max / Min Range Bound', '$-\\sqrt{a^2+b^2} \\le a\\sin\\theta + b\\cos\\theta \\le +\\sqrt{a^2+b^2}$', 'For $a=b=1$: range of $\\sin\\theta + \\cos\\theta$ is $[-\\sqrt{2}, \\sqrt{2}]$.'))
)}

${T(['Angle', '0° (0)', '30° (π/6)', '45° (π/4)', '60° (π/3)', '90° (π/2)', '180° (π)'], [
  ['sin θ', '0', '1/2', '1/√2', '√3/2', '1', '0'],
  ['cos θ', '1', '√3/2', '1/√2', '1/2', '0', '-1'],
  ['tan θ', '0', '1/√3', '1', '√3', 'undef', '0'],
])}

<div class="fig">
<svg viewBox="0 0 640 185" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="640" height="185" fill="#fafbfc" rx="8"/>
  <!-- Axes -->
  <line x1="65" y1="145" x2="590" y2="145" stroke="#334155" stroke-width="1.5"/>
  <line x1="80" y1="158" x2="80" y2="20" stroke="#334155" stroke-width="1.5"/>
  <!-- Gridlines -->
  <line x1="80" y1="45" x2="560" y2="45" stroke="#e2e8f0" stroke-dasharray="4,4"/>
  <line x1="80" y1="95" x2="560" y2="95" stroke="#e2e8f0" stroke-dasharray="4,4"/>
  <line x1="320" y1="25" x2="320" y2="145" stroke="#e2e8f0" stroke-dasharray="4,4"/>
  <line x1="560" y1="25" x2="560" y2="145" stroke="#e2e8f0" stroke-dasharray="4,4"/>
  <!-- sin(x) curve on [0, pi] -->
  <path d="M80,145 C140,145 200,45 320,45 C440,45 500,145 560,145" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <!-- sin^2(x) curve on [0, pi] (steeper dip near 0 and pi, always <= sin(x)) -->
  <path d="M80,145 C160,145 235,45 320,45 C405,45 480,145 560,145" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="7,4"/>
  <!-- Labels -->
  <text x="68" y="49" text-anchor="end" font-size="11" fill="#334155">1</text>
  <text x="68" y="99" text-anchor="end" font-size="11" fill="#334155">0.5</text>
  <text x="68" y="149" text-anchor="end" font-size="11" fill="#334155">0</text>
  <text x="80" y="164" text-anchor="middle" font-size="11" fill="#334155">0</text>
  <text x="200" y="164" text-anchor="middle" font-size="11" fill="#334155">π/4</text>
  <text x="320" y="164" text-anchor="middle" font-size="11" fill="#334155">π/2</text>
  <text x="440" y="164" text-anchor="middle" font-size="11" fill="#334155">3π/4</text>
  <text x="560" y="164" text-anchor="middle" font-size="11" fill="#334155">π</text>
  <!-- Peak dot -->
  <circle cx="320" cy="45" r="4" fill="#0f172a"/>
  <text x="320" y="34" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Both peak at (π/2, 1)</text>
  <!-- Legend -->
  <line x1="415" y1="26" x2="445" y2="26" stroke="#2563eb" stroke-width="2.6"/>
  <text x="452" y="30" font-size="11" fill="#1e3a8a" font-weight="600">sin(x)</text>
  <line x1="505" y1="26" x2="535" y2="26" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="7,4"/>
  <text x="542" y="30" font-size="11" fill="#991b1b" font-weight="600">sin²(x)</text>
</svg>
<div class="fig-cap">JAM BT 2026 PYQ Visual: For 0 &lt; x &lt; π (x ≠ π/2), 0 &lt; sin(x) &lt; 1, so sin²(x) strictly lies BELOW sin(x). They meet only at x = 0, π/2, and π.</div>
</div>

${key('<strong>Sign rule (ASTC):</strong> All (+ in Q1) · Sin/Csc (+ in Q2) · Tan/Cot (+ in Q3) · Cos/Sec (+ in Q4). Also remember $\\sin(-\\theta)=-\\sin\\theta$, $\\cos(-\\theta)=\\cos\\theta$.')}
${trap('Squaring a number in $(0,1)$ makes it <em>smaller</em>. Thus on $(0,\\pi)$, $\\sin^2 x \\le \\sin x$ everywhere — never draw $\\sin^2 x$ above $\\sin x$!')}

<h3 data-sec="Inverse Trig & Heights and Distances">2. Inverse Trig &amp; Heights and Distances</h3>
${T(['Function', 'Domain', 'Principal Value Branch (Range)', 'Key Identity'], [
  ['sin⁻¹(x)', '[−1, 1]', '[−π/2, π/2]', 'sin⁻¹x + cos⁻¹x = π/2'],
  ['cos⁻¹(x)', '[−1, 1]', '[0, π]', 'cos⁻¹(−x) = π − cos⁻¹x'],
  ['tan⁻¹(x)', '(−∞, ∞)', '(−π/2, π/2)', 'tan⁻¹x + cot⁻¹x = π/2'],
  ['sec⁻¹(x)', '|x| ≥ 1', '[0, π] \\ {π/2}', 'sec⁻¹x + csc⁻¹x = π/2'],
])}

${bento(
  span(6, F('Inverse Tan Sum', '$\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\!\\left(\\frac{x+y}{1-xy}\\right)$', 'Valid when $xy < 1$')),
  span(6, F('Two-Angle Height Formula', '$h = \\frac{d}{\\cot\\alpha - \\cot\\beta}$', 'Observer walks distance $d$ toward tower; angle rises $\\alpha \\to \\beta$'))
)}

<div class="fig">
<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="640" height="165" fill="#fafbfc" rx="8"/>
  <!-- Ground -->
  <line x1="60" y1="138" x2="580" y2="138" stroke="#334155" stroke-width="2"/>
  <!-- Tower -->
  <rect x="490" y="30" width="22" height="108" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
  <text x="526" y="88" font-size="11.5" font-weight="700" fill="#0f172a">h</text>
  <!-- Lines of sight -->
  <line x1="120" y1="138" x2="490" y2="30" stroke="#2563eb" stroke-width="2"/>
  <line x1="300" y1="138" x2="490" y2="30" stroke="#059669" stroke-width="2"/>
  <!-- Dashed elevation/depression reference -->
  <line x1="360" y1="30" x2="490" y2="30" stroke="#94a3b8" stroke-dasharray="4,4"/>
  <!-- Points -->
  <circle cx="120" cy="138" r="4" fill="#2563eb"/>
  <circle cx="300" cy="138" r="4" fill="#059669"/>
  <circle cx="490" cy="30" r="4" fill="#0f172a"/>
  <!-- Angle arcs -->
  <path d="M160,138 A40,40 0 0,0 156,127" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <text x="172" y="131" font-size="11" fill="#1e3a8a" font-weight="600">α (elevation)</text>
  <path d="M335,138 A35,35 0 0,0 330,120" fill="none" stroke="#059669" stroke-width="1.6"/>
  <text x="342" y="128" font-size="11" fill="#065f46" font-weight="600">β</text>
  <!-- Distance d -->
  <line x1="120" y1="150" x2="300" y2="150" stroke="#475569" stroke-width="1.2"/>
  <text x="210" y="160" text-anchor="middle" font-size="10.5" fill="#334155">d (walked distance)</text>
  <line x1="300" y1="150" x2="490" y2="150" stroke="#475569" stroke-width="1.2"/>
  <text x="395" y="160" text-anchor="middle" font-size="10.5" fill="#334155">x = h cot β</text>
  <text x="415" y="23" text-anchor="middle" font-size="10" fill="#64748b">Horizontal (angle of depression = α)</text>
</svg>
<div class="fig-cap">Heights &amp; Distances: Angle of depression from the tower top equals angle of elevation from the ground point (alternate interior angles).</div>
</div>

${NCERT('Always convert angles to radians when using arc length $s = r\\theta$ or sector area $A = \\tfrac{1}{2}r^2\\theta$.')}

<h3 data-sec="Coordinate Geometry: Lines & Circles">3. Coordinate Geometry: Straight Lines &amp; Circles</h3>
${bento(
  span(6, F('Distance & Section Formula', '$d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$', 'Internal section $(m:n)$: $\\left(\\frac{mx_2+nx_1}{m+n},\\frac{my_2+ny_1}{m+n}\\right)$')),
  span(6, F('Slope & Line Equation', '$m = \\frac{y_2-y_1}{x_2-x_1} = \\tan\\theta$', 'Parallel: $m_1=m_2$ · Perpendicular: $m_1 m_2 = -1$')),
  span(6, F('Point-to-Line Distance', '$d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$', 'Line must be in $ax+by+c=0$ form')),
  span(6, F('Distance Between Parallel Lines', '$d = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$', 'Coefficients $a,b$ must be identical first!')),
  span(12, F('Circle Equation (Standard & General)', '$(x-h)^2 + (y-k)^2 = r^2 \\iff x^2+y^2+2gx+2fy+c=0$', 'Centre $(-g,-f)$, radius $r = \\sqrt{g^2+f^2-c}$. Passes through origin iff $c = 0$.'))
)}

${trap('<strong>JAM BT Origin Test (MSQ):</strong> A curve $F(x,y)=0$ passes through the origin $(0,0)$ if and only if substituting $x=0, y=0$ yields $0$ (i.e., constant term $= 0$).')}

<h3 data-sec="Conic Sections">4. Conic Sections: Parabola, Ellipse &amp; Hyperbola</h3>
${C('Every conic section is defined by the eccentricity $e = \\frac{PF}{PM}$ (distance to focus divided by distance to directrix): circle ($e=0$), parabola ($e=1$), ellipse ($0 < e < 1$), and hyperbola ($e > 1$).')}

${T(['Property', 'Parabola (y² = 4ax)', 'Ellipse (x²/a² + y²/b² = 1, a>b)', 'Hyperbola (x²/a² − y²/b² = 1)'], [
  ['Eccentricity (e)', 'e = 1', 'e = √(1 − b²/a²)  (< 1)', 'e = √(1 + b²/a²)  (> 1)'],
  ['Foci', '(a, 0)', '(±ae, 0)', '(±ae, 0)'],
  ['Directrix', 'x = −a', 'x = ±a/e', 'x = ±a/e'],
  ['Latus Rectum', '4a', '2b²/a', '2b²/a'],
  ['Axes Length', 'Single axis y = 0', 'Major = 2a, Minor = 2b', 'Transverse = 2a, Conjugate = 2b'],
])}

<div class="fig">
<svg viewBox="0 0 640 160" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="640" height="160" fill="#fafbfc" rx="8"/>
  <!-- Panel 1: Parabola -->
  <g transform="translate(10,12)">
    <rect x="0" y="0" width="194" height="136" rx="6" fill="#fff" stroke="#e2e8f0"/>
    <line x1="20" y1="68" x2="174" y2="68" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="78" y1="14" x2="78" y2="122" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="48" y1="18" x2="48" y2="118" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
    <path d="M148,22 Q6,68 148,114" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <circle cx="108" cy="68" r="3.5" fill="#dc2626"/>
    <text x="108" y="83" text-anchor="middle" font-size="9.5" fill="#991b1b">F(a,0)</text>
    <text x="97" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Parabola (e = 1)</text>
  </g>
  <!-- Panel 2: Ellipse -->
  <g transform="translate(223,12)">
    <rect x="0" y="0" width="194" height="136" rx="6" fill="#fff" stroke="#e2e8f0"/>
    <line x1="16" y1="68" x2="178" y2="68" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="97" y1="14" x2="97" y2="122" stroke="#cbd5e1" stroke-width="1"/>
    <ellipse cx="97" cy="68" rx="64" ry="38" fill="none" stroke="#059669" stroke-width="2.2"/>
    <circle cx="52" cy="68" r="3.2" fill="#dc2626"/>
    <circle cx="142" cy="68" r="3.2" fill="#dc2626"/>
    <text x="52" y="82" text-anchor="middle" font-size="9" fill="#991b1b">F₁</text>
    <text x="142" y="82" text-anchor="middle" font-size="9" fill="#991b1b">F₂</text>
    <text x="97" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Ellipse (0 &lt; e &lt; 1)</text>
  </g>
  <!-- Panel 3: Hyperbola -->
  <g transform="translate(436,12)">
    <rect x="0" y="0" width="194" height="136" rx="6" fill="#fff" stroke="#e2e8f0"/>
    <line x1="16" y1="68" x2="178" y2="68" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="97" y1="14" x2="97" y2="122" stroke="#cbd5e1" stroke-width="1"/>
    <path d="M168,26 Q98,68 168,110" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
    <path d="M26,26 Q96,68 26,110" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
    <circle cx="48" cy="68" r="3.2" fill="#dc2626"/>
    <circle cx="146" cy="68" r="3.2" fill="#dc2626"/>
    <text x="97" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Hyperbola (e &gt; 1)</text>
  </g>
</svg>
<div class="fig-cap">Standard Conics Comparison: Note that for hyperbola, transverse axis = 2a and conjugate axis = 2b. Don't forget to divide by 2 before computing e!</div>
</div>

<h3 data-sec="Vectors & 3D Geometry">5. Vectors &amp; 3D Geometry</h3>
${C('The highest-frequency subtopic in JAM BT Math (7 of 22 PYQs). Focus on dot/cross product magnitudes, angle between vectors, unit vectors, direction cosines, and shortest distance / plane equations.')}

${bento(
  span(6, F('Dot (Scalar) Product', '$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1b_1 + a_2b_2 + a_3b_3$', 'Perpendicular $\\iff \\vec{a}\\cdot\\vec{b} = 0$')),
  span(6, F('Cross (Vector) Product', '$|\\vec{a}\\times\\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$', 'Parallel $\\iff \\vec{a}\\times\\vec{b} = \\vec{0}$; Area of $\\triangle = \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$')),
  span(6, F('Projection & Unit Vector', '$\\text{proj}_{\\vec{b}}\\vec{a} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|},\\quad \\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}$', 'Always divide by magnitude of target vector')),
  span(6, F('Direction Cosines (l, m, n)', '$l^2 + m^2 + n^2 = 1$', '$l=\\cos\\alpha, m=\\cos\\beta, n=\\cos\\gamma$')),
  span(12, F('Scalar Triple Product (Volume of Parallelepiped)', '$[\\vec{a}\\ \\vec{b}\\ \\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$', 'Coplanar vectors $\\iff [\\vec{a}\\ \\vec{b}\\ \\vec{c}] = 0$ (zero determinant).'))
)}

<div class="fig">
<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="640" height="155" fill="#fafbfc" rx="8"/>
  <defs>
    <marker id="tg-vec" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 z" fill="#0f172a"/>
    </marker>
    <marker id="tg-vec-r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Parallelogram base -->
  <polygon points="110,122 280,122 330,78 160,78" fill="#e0e7ff" stroke="#6366f1" stroke-dasharray="4,3"/>
  <!-- Vector b -->
  <line x1="110" y1="122" x2="278" y2="122" stroke="#0f172a" stroke-width="2.4" marker-end="url(#tg-vec)"/>
  <text x="195" y="139" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">b (base)</text>
  <!-- Vector a -->
  <line x1="110" y1="122" x2="158" y2="79" stroke="#0f172a" stroke-width="2.4" marker-end="url(#tg-vec)"/>
  <text x="122" y="96" text-anchor="end" font-size="11.5" font-weight="700" fill="#0f172a">a</text>
  <!-- Angle theta -->
  <path d="M142,122 A32,32 0 0,0 132,102" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <text x="150" y="114" font-size="11" fill="#1d4ed8" font-weight="600">θ</text>
  <!-- Cross product normal -->
  <line x1="110" y1="122" x2="110" y2="24" stroke="#dc2626" stroke-width="2.6" marker-end="url(#tg-vec-r)"/>
  <text x="120" y="34" font-size="11.5" font-weight="700" fill="#991b1b">a × b (⊥ plane)</text>
  <!-- Right angle mark -->
  <polyline points="110,110 122,110 122,122" fill="none" stroke="#64748b" stroke-width="1.2"/>
  <!-- Summary box -->
  <rect x="380" y="24" width="236" height="106" rx="8" fill="#fff" stroke="#cbd5e1"/>
  <text x="396" y="48" font-size="11" font-weight="700" fill="#0f172a">3D Line &amp; Plane Quick Forms</text>
  <text x="396" y="70" font-size="10.2" fill="#334155">Line: r = a + λb</text>
  <text x="396" y="88" font-size="10.2" fill="#334155">Plane: ax + by + cz = d</text>
  <text x="396" y="106" font-size="10.2" fill="#334155">Normal vector: n = (a, b, c)</text>
  <text x="396" y="122" font-size="10.2" fill="#1d4ed8">Pt-Plane d = |ax₀+by₀+cz₀−d| / √(a²+b²+c²)</text>
</svg>
<div class="fig-cap">Vector Geometry: |a × b| equals the area of the shaded parallelogram; the direction follows the right-hand thumb rule.</div>
</div>

${key('For any two unit vectors $\\hat{u},\\hat{v}$: $|\\hat{u}+\\hat{v}|^2 = 2 + 2\\cos\\theta$ and $|\\hat{u}-\\hat{v}|^2 = 2 - 2\\cos\\theta$.')}

<h3 data-sec="Mensuration & Bio-Cell Applications">6. Mensuration &amp; Bio-Cell Applications</h3>
${C('JAM BT uniquely frames mensuration around biological cells (epithelial spheres, liver cubes, bacterial rods). Know surface area, volume, and SA:V ratios, plus inscribed/circumscribed circles of squares.')}

${T(['Solid / Shape', 'Surface Area (SA)', 'Volume (V)', 'SA : V Ratio'], [
  ['Sphere (radius r)', '4πr²', '(4/3)πr³', '3 / r'],
  ['Cube (side a)', '6a²', 'a³', '6 / a'],
  ['Cylinder (r, h)', '2πr(r + h)', 'πr²h', '2/r + 2/h'],
  ['Cone (r, h, slant l)', 'πr(r + l)', '(1/3)πr²h', 'l = √(r² + h²)'],
])}

<div class="fig">
<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="640" height="155" fill="#fafbfc" rx="8"/>
  <!-- Left: Square with incircle & circumcircle -->
  <g transform="translate(155,78)">
    <circle cx="0" cy="0" r="62" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
    <rect x="-43.8" y="-43.8" width="87.6" height="87.6" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="0" cy="0" r="43.8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <line x1="0" y1="0" x2="43.8" y2="0" stroke="#059669" stroke-width="1.5"/>
    <text x="22" y="-5" text-anchor="middle" font-size="10" fill="#065f46" font-weight="600">r = a/2</text>
    <line x1="0" y1="0" x2="-43.8" y2="-43.8" stroke="#2563eb" stroke-width="1.5"/>
    <text x="-28" y="-12" text-anchor="middle" font-size="10" fill="#1e3a8a" font-weight="600">R = a/√2</text>
    <text x="0" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Area ratio: Circum / In = 2 : 1</text>
  </g>
  <!-- Right: Spherical vs Cubic cell -->
  <g transform="translate(360,26)">
    <circle cx="52" cy="52" r="44" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="52" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Sphere</text>
    <text x="52" y="64" text-anchor="middle" font-size="9.5" fill="#92400e">d = 20 μm</text>
    <text x="52" y="114" text-anchor="middle" font-size="10" fill="#334155">SA = πd² = 400π</text>
  </g>
  <g transform="translate(495,26)">
    <rect x="8" y="8" width="88" height="88" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
    <text x="52" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">Cube</text>
    <text x="52" y="64" text-anchor="middle" font-size="9.5" fill="#9d174d">a = 20 μm</text>
    <text x="52" y="114" text-anchor="middle" font-size="10" fill="#334155">SA = 6a² = 2400</text>
  </g>
</svg>
<div class="fig-cap">Mensuration Shortcuts: For a square of side a, R/r = √2 so Area(circumcircle)/Area(incircle) = 2. For a sphere of diameter d = a vs cube of side a, SA ratio = π/6 ≈ 0.52.</div>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. [JAM BT 2026 · NAT] Spherical vs Cubic Cell SA Ratio',
  'A spherical epithelial cell $C_1$ has diameter $20\\ \\mu\\text{m}$ and a cubic liver cell $C_2$ has side $20\\ \\mu\\text{m}$. Find the ratio of surface areas $C_1 : C_2$ (to 2 decimal places).',
  'Radius of sphere $r = 10\\ \\mu\\text{m} \\implies \\text{SA}_1 = 4\\pi r^2 = 400\\pi$. Cube $\\text{SA}_2 = 6a^2 = 6(20)^2 = 2400$.<br>Ratio $= \\dfrac{400\\pi}{2400} = \\dfrac{\\pi}{6} \\approx \\mathbf{0.52}$.')}

${ex('2. [JAM BT 2026 · MCQ] Comparing sin(x) and sin²(x)',
  'Which property holds for $f(x)=\\sin x$ and $g(x)=\\sin^2 x$ on $0 \\le x \\le \\pi$?',
  'Since $0 \\le \\sin x \\le 1$ on $[0,\\pi]$, multiplying by $\\sin x$ gives $\\sin^2 x \\le \\sin x$. Both curves equal $0$ at $x=0,\\pi$ and attain their shared maximum $1$ at $x=\\pi/2$. Everywhere else on $(0,\\pi)$, $\\sin^2 x$ lies strictly <strong>below</strong> $\\sin x$.')}

${ex('3. [JAM BT 2024 · NAT] Square Incircle vs Circumcircle Area',
  'If the area of the incircle of a square is $100\\text{ cm}^2$, find the area of its circumcircle (nearest integer).',
  'For a square of side $a$, inradius $r = a/2$ and circumradius $R = a/\\sqrt{2} = r\\sqrt{2}$.<br>Thus $\\text{Area}_{\\text{circum}} = \\pi R^2 = 2\\pi r^2 = 2 \\times 100 = \\mathbf{200\\text{ cm}^2}$.')}

${ex('4. [JAM BT 2022 · NAT] Trigonometric Identity Simplification',
  'Evaluate $A = \\sin\\theta\\cos\\theta\\tan\\theta + \\sin\\theta\\cos\\theta\\cot\\theta$.',
  'Substitute $\\tan\\theta = \\sin\\theta/\\cos\\theta$ and $\\cot\\theta = \\cos\\theta/\\sin\\theta$:<br>$A = \\sin^2\\theta + \\cos^2\\theta = \\mathbf{1}$.')}

${ex('5. [JAM BT 2021 · NAT] Half-Angle Equation Range',
  'If $\\sin\\frac{\\theta}{2}\\left(\\sin\\frac{\\theta}{2}+\\cos\\frac{\\theta}{2}\\right) = \\beta$ has a real solution where $\\beta \\in \\mathbb{N}$, find $\\beta$.',
  'Expand: $\\sin^2\\frac{\\theta}{2} + \\frac{1}{2}\\sin\\theta = \\frac{1-\\cos\\theta}{2} + \\frac{\\sin\\theta}{2} = \\frac{1}{2} + \\frac{\\sin\\theta - \\cos\\theta}{2}$.<br>Since $-\\sqrt{2} \\le \\sin\\theta - \\cos\\theta \\le \\sqrt{2}$, range is $\\left[\\frac{1-\\sqrt{2}}{2}, \\frac{1+\\sqrt{2}}{2}\\right] \\approx [-0.21, 1.21]$. The only natural number is $\\mathbf{\\beta = 1}$.')}

${ex('6. [JAM BT 2021 & 2020 · NAT] Parallel Lines Distance & Hyperbola Eccentricity',
  '(a) Distance between $2x+5y=7$ and $2x+5y=15$. &nbsp; (b) Eccentricity of hyperbola with transverse axis $6$ and conjugate axis $8$.',
  '(a) $d = \\dfrac{|15-7|}{\\sqrt{2^2+5^2}} = \\dfrac{8}{\\sqrt{29}} \\approx \\mathbf{1.49}$.<br>(b) $2a=6 \\Rightarrow a=3$, $2b=8 \\Rightarrow b=4$. Then $e = \\sqrt{1 + b^2/a^2} = \\sqrt{1 + 16/9} = \\sqrt{25/9} = \\frac{5}{3} \\approx \\mathbf{1.67}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM BT exam', [
  'Check whether the question gives <strong>diameter</strong> or <strong>radius</strong> in cell mensuration NATs.',
  'For parallel lines distance $|c_1-c_2|/\\sqrt{a^2+b^2}$, verify $a$ and $b$ match in both equations.',
  'For hyperbola/ellipse eccentricity, halve the given axis lengths to get $a$ and $b$ first.',
  'Use $\\sin^2(\\theta/2) = (1-\\cos\\theta)/2$ and $a\\sin\\theta + b\\cos\\theta \\in [-\\sqrt{a^2+b^2}, \\sqrt{a^2+b^2}]$ for range NATs.',
  'Remember $\\vec{a}\\cdot\\vec{b}=0$ (perpendicular), $\\vec{a}\\times\\vec{b}=\\vec{0}$ (parallel), $[\\vec{a}\\ \\vec{b}\\ \\vec{c}]=0$ (coplanar).',
])}
{{CTA}}`
