import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Mathematics revision guide for Integral Calculus: double & triple integrals, change of order, Jacobians, areas/volumes/surface area, line & surface integrals, and Green–Stokes–Gauss theorems.',
  refs: ['IIT JAM MA Official Syllabus (Multivariable Calculus)', 'JAM MA PYQs 2016–2026 (43 tagged questions)'],
  scope: 'Double integrals, Fubini theorem, change of order, triple integrals, Jacobians (polar/cylindrical/spherical), area/volume/surface area, line & surface integrals, Green, Stokes, and Gauss divergence theorems.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '43 (2016–2026)'],
  ['Weightage', 'NAT-heavy (25 NAT · 17 MCQ · 1 MSQ)'],
  ['Focus', 'Double/Triple Integrals (33) · Areas/Volumes (10)'],
  ['Traps', 'Missing Jacobian · wrong limits on order swap · symmetry sign'],
])}

${MAP('Big-Picture Map: Multivariable Integral Calculus', `<svg id="jic-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jic-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="10" y="20" width="118" height="46" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="69" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">Double / Triple</text>
  <text x="69" y="55" text-anchor="middle" font-size="10" fill="#4338ca">Fubini &amp; Slicing</text>

  <line x1="128" y1="43" x2="152" y2="43" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jic-arr)"/>

  <rect x="155" y="20" width="122" height="46" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="216" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#164e63">Order Change</text>
  <text x="216" y="55" text-anchor="middle" font-size="10" fill="#0e7490">Type I ⇄ Type II</text>

  <line x1="277" y1="43" x2="301" y2="43" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jic-arr)"/>

  <rect x="304" y="20" width="122" height="46" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="365" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Jacobians</text>
  <text x="365" y="55" text-anchor="middle" font-size="10" fill="#15803d">Polar · Cyl · Sph</text>

  <line x1="426" y1="43" x2="450" y2="43" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jic-arr)"/>

  <rect x="453" y="20" width="102" height="46" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="504" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">Geometry</text>
  <text x="504" y="55" text-anchor="middle" font-size="10" fill="#b45309">Area · Vol · S</text>

  <line x1="555" y1="43" x2="577" y2="43" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jic-arr)"/>

  <rect x="580" y="20" width="90" height="46" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="625" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#831843">Vector Calc</text>
  <text x="625" y="55" text-anchor="middle" font-size="10" fill="#be185d">G · S · Div</text>

  <rect x="64" y="88" width="552" height="42" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="106" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">JAM MA Core Habit: Always sketch the region BEFORE choosing order or coordinates</text>
  <text x="340" y="121" text-anchor="middle" font-size="9.5" fill="#64748b">Un-integrable inner factor (e.g. e^(x³)) → swap order  |  x²+y² or diamond → polar / linear Jacobian  |  ball → spherical</text>
</svg>`, 'Flow from iterated integration to geometry and fundamental vector theorems.')}

<h3 data-sec="Double Integrals &amp; Fubini">1. Double Integrals &amp; Fubini's Theorem</h3>
${C('For a bounded function $f: D \\to \\mathbb{R}$ on a closed, bounded region $D \\subset \\mathbb{R}^2$, the double integral $\\iint_D f(x,y)\\,dA$ is evaluated as an iterated integral using <b>Fubini’s theorem</b> whenever $f$ is continuous on $D$ (or bounded and continuous a.e., or non-negative by Tonelli’s theorem).')}

${bento(
  span(6, F('Type I (vertical slices)', '$\\iint_D f\\,dA = \\int_a^b \\left[\\int_{g_1(x)}^{g_2(x)} f(x,y)\\,dy\\right] dx$', 'Fix x, sweep y bottom → top')),
  span(6, F('Type II (horizontal slices)', '$\\iint_D f\\,dA = \\int_c^d \\left[\\int_{h_1(y)}^{h_2(y)} f(x,y)\\,dx\\right] dy$', 'Fix y, sweep x left → right')),
  span(6, F('Symmetry (odd function)', '$\\iint_D f(x,y)\\,dA = 0$', 'If f(-x,y) = -f(x,y) & D symmetric in y-axis')),
  span(6, F('Diagonal symmetry', '$\\iint_D f(x,y)\\,dA = \\iint_D f(y,x)\\,dA$', 'When D is symmetric about y = x'))
)}

${DEF('Fubini vs Tonelli Theorem', '<b>Fubini:</b> If $\\iint_D |f(x,y)|\\,dA < \\infty$, both iterated integrals exist and equal $\\iint_D f\\,dA$.<br><b>Tonelli:</b> If $f \\ge 0$ is measurable, iterated integrals always agree (possibly $+\\infty$), justifying swapping order first.')}

${VS('Type I vs Type II Description',
  ['<b>Type I (dy dx):</b> Outer limits $x \\in [a,b]$ are constants; inner limits $y$ run from lower curve $g_1(x)$ to upper curve $g_2(x)$.', 'Best when vertical lines intersect the boundary at most twice.'],
  ['<b>Type II (dx dy):</b> Outer limits $y \\in [c,d]$ are constants; inner limits $x$ run from left curve $h_1(y)$ to right curve $h_2(y)$.', 'Best when horizontal lines intersect the boundary at most twice.']
)}

<svg id="jic-order" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Left panel: Type II -->
  <rect x="12" y="10" width="318" height="165" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="171" y="29" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Original: ∫₀¹ ∫√y¹ f(x,y) dx dy (Type II)</text>
  <line x1="70" y1="145" x2="265" y2="145" stroke="#475569" stroke-width="1.4"/>
  <line x1="80" y1="155" x2="80" y2="42" stroke="#475569" stroke-width="1.4"/>
  <text x="272" y="149" font-size="10.5" fill="#475569">x</text>
  <text x="72" y="45" font-size="10.5" fill="#475569">y</text>
  <!-- Shaded region y <= x^2, 0<=x<=1 -->
  <path d="M 80 145 Q 155 142 230 55 L 230 145 Z" fill="#c7d2fe" fill-opacity="0.7" stroke="#4f46e5" stroke-width="1.6"/>
  <!-- Horizontal strip -->
  <line x1="175" y1="104" x2="230" y2="104" stroke="#db2777" stroke-width="2.6"/>
  <circle cx="175" cy="104" r="3" fill="#db2777"/>
  <circle cx="230" cy="104" r="3" fill="#db2777"/>
  <text x="202" y="98" text-anchor="middle" font-size="9.5" font-weight="600" fill="#9d174d">x: √y → 1</text>
  <text x="138" y="88" font-size="10" fill="#312e81">y = x²</text>
  <text x="230" y="159" text-anchor="middle" font-size="10" fill="#475569">1</text>
  <text x="69" y="59" text-anchor="end" font-size="10" fill="#475569">1</text>
  <text x="242" y="108" font-size="9.5" fill="#475569">x = 1</text>

  <!-- Right panel: Type I -->
  <rect x="350" y="10" width="318" height="165" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="509" y="29" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Swapped: ∫₀¹ ∫₀^(x²) f(x,y) dy dx (Type I)</text>
  <line x1="408" y1="145" x2="603" y2="145" stroke="#475569" stroke-width="1.4"/>
  <line x1="418" y1="155" x2="418" y2="42" stroke="#475569" stroke-width="1.4"/>
  <text x="610" y="149" font-size="10.5" fill="#475569">x</text>
  <text x="410" y="45" font-size="10.5" fill="#475569">y</text>
  <path d="M 418 145 Q 493 142 568 55 L 568 145 Z" fill="#a5f3fc" fill-opacity="0.7" stroke="#0891b2" stroke-width="1.6"/>
  <!-- Vertical strip -->
  <line x1="518" y1="104" x2="518" y2="145" stroke="#16a34a" stroke-width="2.6"/>
  <circle cx="518" cy="104" r="3" fill="#16a34a"/>
  <circle cx="518" cy="145" r="3" fill="#16a34a"/>
  <text x="546" y="128" font-size="9.5" font-weight="600" fill="#166534">y: 0 → x²</text>
  <text x="476" y="88" font-size="10" fill="#164e63">y = x²</text>
  <text x="568" y="159" text-anchor="middle" font-size="10" fill="#475569">1</text>
  <text x="407" y="59" text-anchor="end" font-size="10" fill="#475569">1</text>
  <text x="518" y="159" text-anchor="middle" font-size="9.5" fill="#166534">x</text>
</svg>

<h3 data-sec="Change of Order of Integration">2. Change of Order of Integration</h3>
${STEPS('4-Step Order-Swap Recipe (Guaranteed Full Marks)', [
  '<b>Translate inequalities:</b> Write outer bounds ($c \\le y \\le d$) and inner bounds ($h_1(y) \\le x \\le h_2(y)$) explicitly.',
  '<b>Sketch the region $D$:</b> Plot boundary curves, find all intersection points, and shade strictly inside $D$.',
  '<b>Reslice in the opposite direction:</b> Draw a vertical arrow (for $dy\\,dx$) or horizontal arrow (for $dx\\,dy$). Split $D$ into subregions if the entry/exit curve changes.',
  '<b>Read off new limits:</b> Inner limits are functions of the outer variable; outer limits are constants spanning the projection of $D$.',
])}

${key('<b>Classic JAM Symmetry Trick:</b> On the square $[0,c] \\times [0,c]$, the line $y=x$ splits it into two congruent triangles. If $f(x,y) = f(y,x)$, then $\\int_0^c \\int_x^c f(x,y)\\,dy\\,dx = \\tfrac{1}{2}\\int_0^c \\int_0^c f(x,y)\\,dx\\,dy$.')}
${trap('Never just swap the two integral signs with their limits! That only works on a rectangle $[a,b] \\times [c,d]$. Always check whether the region splits into two parts after swapping.')}

<h3 data-sec="Triple Integrals &amp; Order Change">3. Triple Integrals &amp; Order of Integration</h3>
${C('A triple integral $\\iiint_\\Omega f(x,y,z)\\,dV$ has <b>$3! = 6$ possible orders</b> of integration. Choose the order whose innermost integral is easiest (usually $dz$ first when $\\Omega$ is bounded by $z = g_1(x,y)$ and $z = g_2(x,y)$), then project $\\Omega$ onto the $xy$-plane to get a standard double integral.')}

${bento(
  span(6, F('Standard slicing', '$\\iint_D \\left[\\int_{g_1(x,y)}^{g_2(x,y)} f(x,y,z)\\,dz\\right] dA$', 'D = projection of Ω onto xy-plane')),
  span(6, F('Tetrahedron volume', '$V = \\dfrac{a b c}{6}$', 'For x/a + y/b + z/c = 1, x,y,z ≥ 0'))
)}

<svg id="jic-tetra" viewBox="0 0 680 170" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="12" y="10" width="656" height="150" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <!-- 3D axes -->
  <line x1="160" y1="128" x2="160" y2="28" stroke="#475569" stroke-width="1.4"/>
  <line x1="160" y1="128" x2="310" y2="128" stroke="#475569" stroke-width="1.4"/>
  <line x1="160" y1="128" x2="88" y2="152" stroke="#475569" stroke-width="1.4"/>
  <text x="160" y="23" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">z</text>
  <text x="318" y="132" font-size="10.5" font-weight="600" fill="#334155">y</text>
  <text x="76" y="155" font-size="10.5" font-weight="600" fill="#334155">x</text>
  <!-- Tetrahedron faces -->
  <polygon points="160,48 265,128 112,144" fill="#c7d2fe" fill-opacity="0.65" stroke="#4f46e5" stroke-width="1.8"/>
  <polygon points="160,128 265,128 112,144" fill="#99f6e4" fill-opacity="0.5" stroke="#0d9488" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="166" y="47" font-size="9.5" font-weight="600" fill="#1e1b4b">(0, 0, c)</text>
  <text x="268" y="122" font-size="9.5" font-weight="600" fill="#1e1b4b">(0, b, 0)</text>
  <text x="108" y="156" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e1b4b">(a, 0, 0)</text>

  <!-- Right side notes -->
  <text x="365" y="44" font-size="11.5" font-weight="700" fill="#1e293b">Shifted Tetrahedron (x ≥ x₀, y ≥ y₀, z ≥ z₀)</text>
  <text x="365" y="66" font-size="10.5" fill="#334155">Set u = x − x₀, v = y − y₀, w = z − z₀ (Jacobian = 1)</text>
  <text x="365" y="88" font-size="10.5" fill="#334155">Plane px + qy + rz = d becomes:</text>
  <text x="365" y="110" font-size="11" font-weight="700" fill="#4f46e5">pu + qv + rw = d − (px₀ + qy₀ + rz₀) = K</text>
  <text x="365" y="134" font-size="10.5" fill="#0f766e">Volume = K³ / (6 p q r)</text>
</svg>

<h3 data-sec="Jacobians &amp; Coordinate Systems">4. Jacobians &amp; Change of Variables</h3>
${C('When transforming $(x,y) = T(u,v)$ bijectively (a $C^1$-diffeomorphism) from region $R_{uv}$ onto $D_{xy}$, the area element stretches by the absolute value of the Jacobian determinant $|J|$.')}

${bento(
  span(6, F('2D Jacobian', '$J = \\dfrac{\\partial(x,y)}{\\partial(u,v)} = \\begin{vmatrix} x_u & x_v \\\\ y_u & y_v \\end{vmatrix}$', 'dA = |J| du dv')),
  span(6, F('Inverse trick', '$\\dfrac{\\partial(x,y)}{\\partial(u,v)} = \\left[\\dfrac{\\partial(u,v)}{\\partial(x,y)}\\right]^{-1}$', 'Use when u(x,y), v(x,y) are given directly')),
  span(6, F('Polar (2D)', '$x=r\\cos\\theta,\\; y=r\\sin\\theta,\\; dA = r\\,dr\\,d\\theta$', 'r ≥ 0, θ ∈ [0, 2π)')),
  span(6, F('Cylindrical (3D)', '$x=r\\cos\\theta,\\; y=r\\sin\\theta,\\; z=z,\\; dV = r\\,dr\\,d\\theta\\,dz$', 'Best for cylinders, cones, paraboloids')),
  span(12, F('Spherical (3D)', '$x=\\rho\\sin\\phi\\cos\\theta,\\; y=\\rho\\sin\\phi\\sin\\theta,\\; z=\\rho\\cos\\phi,\\quad dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$', 'ρ ≥ 0, φ ∈ [0, π] (polar angle from +z), θ ∈ [0, 2π)'))
)}

<svg id="jic-coords" viewBox="0 0 680 158" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Polar -->
  <rect x="12" y="10" width="208" height="138" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.2"/>
  <text x="116" y="29" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">Polar: dA = r dr dθ</text>
  <line x1="56" y1="122" x2="178" y2="122" stroke="#475569" stroke-width="1.2"/>
  <line x1="56" y1="122" x2="56" y2="44" stroke="#475569" stroke-width="1.2"/>
  <line x1="56" y1="122" x2="148" y2="62" stroke="#4f46e5" stroke-width="1.8"/>
  <circle cx="148" cy="62" r="3.5" fill="#4f46e5"/>
  <path d="M 86 122 A 30 30 0 0 0 81 106" fill="none" stroke="#db2777" stroke-width="1.4"/>
  <text x="93" y="113" font-size="9.5" fill="#9d174d">θ</text>
  <text x="96" y="84" font-size="10" font-weight="600" fill="#312e81">r</text>
  <text x="154" y="60" font-size="9.5" fill="#1e1b4b">(r,θ)</text>

  <!-- Cylindrical -->
  <rect x="236" y="10" width="208" height="138" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.2"/>
  <text x="340" y="29" text-anchor="middle" font-size="11.5" font-weight="700" fill="#164e63">Cylindrical: dV = r dr dθ dz</text>
  <ellipse cx="340" cy="112" rx="46" ry="13" fill="none" stroke="#0891b2" stroke-width="1.3" stroke-dasharray="3 2"/>
  <line x1="340" y1="112" x2="340" y2="42" stroke="#475569" stroke-width="1.2"/>
  <line x1="340" y1="112" x2="378" y2="118" stroke="#0891b2" stroke-width="1.6"/>
  <line x1="378" y1="118" x2="378" y2="62" stroke="#db2777" stroke-width="1.8"/>
  <circle cx="378" cy="62" r="3.5" fill="#db2777"/>
  <text x="385" y="92" font-size="10" font-weight="600" fill="#9d174d">z</text>
  <text x="358" y="128" font-size="10" font-weight="600" fill="#164e63">r</text>
  <text x="383" y="60" font-size="9.5" fill="#164e63">(r,θ,z)</text>

  <!-- Spherical -->
  <rect x="460" y="10" width="208" height="138" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="564" y="29" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Spherical: ρ² sinφ dρ dφ dθ</text>
  <line x1="556" y1="118" x2="556" y2="40" stroke="#475569" stroke-width="1.2"/>
  <line x1="556" y1="118" x2="622" y2="118" stroke="#475569" stroke-width="1.2"/>
  <line x1="556" y1="118" x2="606" y2="60" stroke="#16a34a" stroke-width="1.8"/>
  <line x1="606" y1="60" x2="606" y2="118" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3 2"/>
  <circle cx="606" cy="60" r="3.5" fill="#16a34a"/>
  <path d="M 556 88 A 30 30 0 0 1 576 96" fill="none" stroke="#db2777" stroke-width="1.4"/>
  <text x="568" y="83" font-size="9.5" fill="#9d174d">φ</text>
  <text x="574" y="88" font-size="10" font-weight="600" fill="#14532d">ρ</text>
  <text x="612" y="58" font-size="9.5" fill="#14532d">P</text>
</svg>

${trap('Forgetting the Jacobian factor $r$ or $\\rho^2\\sin\\phi$ is the #1 NAT error. Also remember: for a linear map $(u,v) = (x+y, x-y)$, $J = \\partial(u,v)/\\partial(x,y) = -2$, so $dx\\,dy = \\tfrac{1}{2}\\,du\\,dv$ (always take the <b>absolute value</b> $|J|$!).')}

<h3 data-sec="Areas, Volumes &amp; Surface Area">5. Areas, Volumes &amp; Surface Area</h3>
${bento(
  span(6, F('Planar area', '$A = \\iint_D dA = \\frac{1}{2}\\int_{\\alpha}^{\\beta} r^2\\,d\\theta$', 'Cartesian or polar')),
  span(6, F('Solid volume', '$V = \\iiint_\\Omega dV = \\iint_D (z_{\\text{top}} - z_{\\text{bot}})\\,dA$', 'Slicing formula')),
  span(6, F('Surface area z = f(x,y)', '$S = \\iint_D \\sqrt{1 + f_x^2 + f_y^2}\\,dA$', 'D = shadow in xy-plane')),
  span(6, F('Volume of revolution', '$V = 2\\pi \\bar{d}\\, A$ (Pappus)', 'd̄ = centroid distance to axis'))
)}

<svg id="jic-solids" viewBox="0 0 680 164" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Left: Two intersecting spheres -->
  <rect x="12" y="10" width="318" height="144" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="171" y="29" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1e293b">Intersecting Spheres (xz cross-section)</text>
  <line x1="62" y1="90" x2="280" y2="90" stroke="#475569" stroke-width="1.1"/>
  <line x1="171" y1="142" x2="171" y2="38" stroke="#475569" stroke-width="1.1"/>
  <circle cx="171" cy="70" r="40" fill="none" stroke="#4f46e5" stroke-width="1.5"/>
  <circle cx="171" cy="110" r="40" fill="none" stroke="#0891b2" stroke-width="1.5"/>
  <path d="M 136 90 A 40 40 0 0 1 206 90 A 40 40 0 0 1 136 90 Z" fill="#c7d2fe" fill-opacity="0.6"/>
  <text x="220" y="60" font-size="9" fill="#312e81">S₁: z=1, R=2</text>
  <text x="220" y="128" font-size="9" fill="#164e63">S₂: z=−1, R=2</text>
  <text x="171" y="94" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e1b4b">z ∈ [−1,1]</text>

  <!-- Right: Paraboloid bounded by plane -->
  <rect x="350" y="10" width="318" height="144" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="509" y="29" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1e293b">Paraboloid z = x² + y² under z = 4</text>
  <line x1="400" y1="130" x2="618" y2="130" stroke="#475569" stroke-width="1.1"/>
  <line x1="509" y1="138" x2="509" y2="38" stroke="#475569" stroke-width="1.1"/>
  <path d="M 455 58 Q 509 195 563 58 Z" fill="#a5f3fc" fill-opacity="0.65" stroke="#0891b2" stroke-width="1.6"/>
  <ellipse cx="509" cy="58" rx="54" ry="10" fill="#cffafe" stroke="#0891b2" stroke-width="1.4"/>
  <text x="572" y="61" font-size="9.5" fill="#164e63">z = 4 (r = 2)</text>
  <text x="515" y="114" font-size="9" fill="#0e7490">r² ≤ z ≤ 4</text>
</svg>

<h3 data-sec="Line &amp; Surface Integrals">6. Line &amp; Surface Integrals</h3>
${bento(
  span(6, F('Scalar line integral', '$\\int_C f\\,ds = \\int_a^b f(\\mathbf{r}(t))\\,\\|\\mathbf{r}\'(t)\\|\\,dt$', 'Independent of orientation')),
  span(6, F('Vector line integral', '$\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot \\mathbf{r}\'(t)\\,dt$', 'Flips sign if C reversed')),
  span(6, F('Conservative field', '$\\mathbf{F} = \\nabla\\phi \\iff \\nabla\\times\\mathbf{F} = \\mathbf{0}$', 'On simply connected domain')),
  span(6, F('Flux surface integral', '$\\iint_S \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iint_D \\mathbf{F}(\\mathbf{r}(u,v))\\cdot(\\mathbf{r}_u\\times\\mathbf{r}_v)\\,du\\,dv$', 'Match n orientation'))
)}

<h3 data-sec="Green, Stokes &amp; Gauss Theorems">7. Green, Stokes &amp; Gauss Divergence Theorems</h3>
${MATRIX('The Fundamental Theorems of Vector Calculus',
  ['Theorem', 'Formula', 'Boundary / Domain', 'Key Condition'],
  [
    ['<b>FTC (Line)</b>', '$\\int_C \\nabla\\phi\\cdot d\\mathbf{r} = \\phi(B) - \\phi(A)$', 'Curve $C$ from $A$ to $B$', '$\\phi$ is $C^1$'],
    ['<b>Green (2D)</b>', '$\\oint_{\\partial D} (P\\,dx + Q\\,dy) = \\iint_D (Q_x - P_y)\\,dA$', 'Closed curve $\\partial D$ (+CCW)', '$D$ simply/multiply connected'],
    ['<b>Stokes (3D)</b>', '$\\oint_{\\partial S} \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\mathbf{n}\\,dS$', 'Open surface $S$, edge $\\partial S$', 'Right-hand rule for $\\mathbf{n}$'],
    ['<b>Gauss Div (3D)</b>', '$\\iint_{\\partial V} \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV$', 'Closed surface $\\partial V$ (outward)', '$V$ bounded, piecewise smooth'],
  ]
)}

<svg id="jic-vec" viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="14" y="18" width="144" height="76" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/>
  <text x="86" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">1D: FTC</text>
  <text x="86" y="60" text-anchor="middle" font-size="9.5" fill="#4338ca">∫ₐᵇ f′(x) dx</text>
  <text x="86" y="76" text-anchor="middle" font-size="9.5" fill="#4338ca">= f(b) − f(a)</text>

  <line x1="158" y1="56" x2="180" y2="56" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jic-arr)"/>

  <rect x="183" y="18" width="144" height="76" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.4"/>
  <text x="255" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">2D: Green</text>
  <text x="255" y="60" text-anchor="middle" font-size="9.5" fill="#0e7490">∬ (Qx − Py) dA</text>
  <text x="255" y="76" text-anchor="middle" font-size="9.5" fill="#0e7490">= ∮ P dx + Q dy</text>

  <line x1="327" y1="56" x2="349" y2="56" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jic-arr)"/>

  <rect x="352" y="18" width="144" height="76" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="424" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Surface: Stokes</text>
  <text x="424" y="60" text-anchor="middle" font-size="9.5" fill="#15803d">∬ (curl F)·n dS</text>
  <text x="424" y="76" text-anchor="middle" font-size="9.5" fill="#15803d">= ∮ F · dr</text>

  <line x1="496" y1="56" x2="518" y2="56" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jic-arr)"/>

  <rect x="521" y="18" width="144" height="76" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="593" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">3D: Gauss Div</text>
  <text x="593" y="60" text-anchor="middle" font-size="9.5" fill="#be185d">∭ (div F) dV</text>
  <text x="593" y="76" text-anchor="middle" font-size="9.5" fill="#be185d">= ∬ F · n dS</text>
</svg>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Change of Order — JAM MA 2025 Q10 (MCQ)',
  'Evaluate $I = \\int_0^1 \\left(\\int_{\\sqrt{y}}^1 3e^{x^3}\\,dx\\right) dy$.',
  'The region is $0 \\le y \\le 1,\\; \\sqrt{y} \\le x \\le 1 \\iff 0 \\le x \\le 1,\\; 0 \\le y \\le x^2$.<br>Swapping order: $I = \\int_0^1 3e^{x^3}\\left(\\int_0^{x^2} dy\\right)dx = \\int_0^1 3x^2 e^{x^3}\\,dx = \\left[e^{x^3}\\right]_0^1 = \\mathbf{e - 1}$.'
)}

${ex('2. Symmetry Shortcut — JAM MA 2024 Q57 (NAT)',
  'Let $c > 0$ satisfy $\\int_0^c e^{s^2}\\,ds = 3$. Find $I = \\int_0^c \\left(\\int_x^c e^{x^2+y^2}\\,dy\\right) dx$.',
  'The integrand $e^{x^2+y^2}$ is symmetric in $(x,y)$, and the triangle $0 \\le x \\le y \\le c$ is half of the square $[0,c]^2$.<br>Thus $I = \\tfrac{1}{2}\\int_0^c \\int_0^c e^{x^2}e^{y^2}\\,dx\\,dy = \\tfrac{1}{2}\\left(\\int_0^c e^{s^2}\\,ds\\right)^2 = \\tfrac{1}{2}(3)^2 = \\mathbf{4.5}$.'
)}

${ex('3. Linear Jacobian on Diamond — JAM MA 2024 Q53 (NAT)',
  'Let $T$ be the square with vertices $(0,1),(1,0),(0,-1),(-1,0)$. Evaluate $I = \\iint_T \\bigl(\\cos(\\pi(x-y)) - \\cos(\\pi(x+y))\\bigr)^2\\,dx\\,dy$.',
  'Set $u = x-y,\\; v = x+y$. Then $T$ maps to $[-1,1]\\times[-1,1]$ with $|\\partial(x,y)/\\partial(u,v)| = \\tfrac{1}{2}$.<br>$I = \\tfrac{1}{2}\\int_{-1}^1\\int_{-1}^1 (\\cos\\pi u - \\cos\\pi v)^2\\,du\\,dv = \\tfrac{1}{2}\\bigl(2\\cdot 1 + 2\\cdot 1 - 0\\bigr) = \\mathbf{2.00}$ (using $\\int_{-1}^1 \\cos^2(\\pi u)\\,du = 1$, $\\int_{-1}^1 \\cos(\\pi u)\\,du = 0$).'
)}

${ex('4. Spherical Symmetry on Unit Ball — JAM MA 2024 Q54 (NAT)',
  'Let $S = \\{x^2+y^2+z^2 < 1\\}$. Find $\\dfrac{1}{\\pi}\\iiint_S \\bigl((x-2y+z)^2 + (2x-y-z)^2 + (x-y+2z)^2\\bigr)\\,dV$.',
  'Expanding, cross terms like $xy, yz, zx$ integrate to $0$ by odd symmetry on $S$.<br>Coefficients of $x^2, y^2, z^2$: $x^2$: $1+4+1=6$; $y^2$: $4+1+1=6$; $z^2$: $1+1+4=6$.<br>So integrand reduces to $6(x^2+y^2+z^2) = 6\\rho^2$.<br>$\\dfrac{1}{\\pi}\\int_0^{2\\pi}d\\theta\\int_0^\\pi\\sin\\phi\\,d\\phi\\int_0^1 6\\rho^4\\,d\\rho = \\dfrac{1}{\\pi}(4\\pi)\\cdot\\dfrac{6}{5} = \\dfrac{24}{5} = \\mathbf{4.80}$.'
)}

${ex('5. Surface Area of a Plane — JAM MA 2025 Q45 (NAT)',
  'Let $S$ be the surface area of the plane $z = x + y + 3$ inside the cylinder $x^2 + y^2 = 1$. Find $(S/\\pi)^2$.',
  'Here $f_x = 1,\\; f_y = 1 \\implies \\sqrt{1 + f_x^2 + f_y^2} = \\sqrt{3}$.<br>Projection $D$ is the unit disk $x^2+y^2 \\le 1$ of area $\\pi$. Thus $S = \\iint_D \\sqrt{3}\\,dA = \\sqrt{3}\\,\\pi$, so $(S/\\pi)^2 = \\mathbf{3.00}$.'
)}

${ex('6. Shifted Tetrahedron Volume — JAM MA 2026 Q55 (NAT)',
  'Find the volume of the tetrahedron bounded by $x=1,\\; y=2,\\; z=3$ and $12x+8y+6z=70$.',
  'Shift $u=x-1,\\; v=y-2,\\; w=z-3$ ($u,v,w \\ge 0$). Then $12u + 8v + 6w = 70 - (12+16+18) = 24$.<br>Divide by $24$: $\\frac{u}{2} + \\frac{v}{3} + \\frac{w}{4} = 1 \\implies V = \\dfrac{2\\cdot 3\\cdot 4}{6} = \\mathbf{4.0}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM MA exam', [
  'Always sketch the 2D region before swapping integration order; check if it splits into two integrals.',
  'Multiply by the Jacobian $|J|$: $r$ (polar/cylindrical), $\\rho^2\\sin\\phi$ (spherical), $1/|\\partial(u,v)/\\partial(x,y)|$ (linear).',
  'On balls/cubes/symmetric domains, drop odd terms ($x, y, z, xy, yz, zx$) immediately to save 2+ minutes.',
  'Surface area of $z=f(x,y)$ uses $\\sqrt{1+f_x^2+f_y^2}$ over the $xy$-projection.',
  'For shifted tetrahedron $px+qy+rz=d$ with $x\\ge x_0, y\\ge y_0, z\\ge z_0$, compute $K = d-(px_0+qy_0+rz_0)$ and $V = K^3/(6pqr)$.',
  'Verify orientation (CCW for Green, right-hand rule for Stokes, outward normal for Gauss) before plugging in.',
])}
{{CTA}}`
