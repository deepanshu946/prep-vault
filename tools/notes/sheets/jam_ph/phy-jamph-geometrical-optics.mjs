import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, NCERT } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM PH geometrical optics revision: Fermat’s principle, Snell’s law & TIR, prisms, thin/thick lenses, ABCD matrix optics, cardinal points, aberrations, and optical instruments.',
  refs: ['Hecht — Optics', 'Ajoy Ghatak — Optics', 'IIT JAM PH Official Syllabus & PYQs (2016–2026)'],
  scope: 'Fermat’s principle & optical path length, refraction, TIR & prisms, spherical mirrors & lenses, Newton’s formula, ABCD transfer matrices, cardinal points, chromatic & spherical aberrations, optical instruments.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '17 total (8 MCQ, 7 NAT, 2 MSQ)'],
  ['Subtopic Split', 'Fermat (5) · Image Formation (12)'],
  ['High-Yield Core', 'OPL, lensmaker, silvered lens, Newton’s form'],
  ['Common Traps', 'Sign convention, angle w.r.t. normal vs horizontal'],
])}

${MAP('Geometrical Optics — Big-Picture Concept Map', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="go-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="50" width="128" height="50" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="74" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Fermat’s Principle</text>
  <text x="74" y="87" text-anchor="middle" font-size="9.5" fill="#4338ca">δ ∫ n ds = 0</text>

  <line x1="138" y1="75" x2="170" y2="35" stroke="#475569" stroke-width="1.4" marker-end="url(#go-arr)"/>
  <line x1="138" y1="75" x2="170" y2="115" stroke="#475569" stroke-width="1.4" marker-end="url(#go-arr)"/>

  <rect x="172" y="10" width="136" height="46" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="240" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#083344">Laws of Rays</text>
  <text x="240" y="45" text-anchor="middle" font-size="9.5" fill="#0e7490">Reflection, Snell, TIR</text>

  <rect x="172" y="94" width="136" height="46" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="240" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#052e16">Prisms &amp; Dispersion</text>
  <text x="240" y="129" text-anchor="middle" font-size="9.5" fill="#15803d">δmin, Abbe ν, achromat</text>

  <line x1="308" y1="33" x2="342" y2="55" stroke="#475569" stroke-width="1.4" marker-end="url(#go-arr)"/>
  <line x1="308" y1="117" x2="342" y2="95" stroke="#475569" stroke-width="1.4" marker-end="url(#go-arr)"/>

  <rect x="344" y="46" width="144" height="58" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="416" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#451a03">Imaging Systems</text>
  <text x="416" y="82" text-anchor="middle" font-size="9.5" fill="#b45309">Thin/Thick Lenses, Mirrors</text>
  <text x="416" y="95" text-anchor="middle" font-size="9.5" fill="#b45309">ABCD Matrices &amp; Cardinal Pts</text>

  <line x1="488" y1="75" x2="520" y2="38" stroke="#475569" stroke-width="1.4" marker-end="url(#go-arr)"/>
  <line x1="488" y1="75" x2="520" y2="112" stroke="#475569" stroke-width="1.4" marker-end="url(#go-arr)"/>

  <rect x="522" y="14" width="146" height="46" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="595" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#450a0a">Aberrations</text>
  <text x="595" y="49" text-anchor="middle" font-size="9.5" fill="#b91c1c">Spherical &amp; Chromatic</text>

  <rect x="522" y="90" width="146" height="46" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="595" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#2e1065">Optical Instruments</text>
  <text x="595" y="125" text-anchor="middle" font-size="9.5" fill="#6d28d9">Microscope &amp; Telescope</text>
</svg>`, 'Every law of geometrical optics—reflection, refraction, imaging, and matrix propagation—flows from stationary optical path length.')}

<h3 data-sec="Fermat’s Principle &amp; Optical Path Length">1. Fermat’s Principle &amp; Optical Path Length</h3>
${C('Geometrical optics treats light as rays propagating in the limit $\\lambda \\to 0$. The master variational principle governing all ray trajectories is <b>Fermat’s principle of extremum (stationary) optical path length</b>.')}
${DEF('Fermat’s Principle', 'Among all possible paths connecting point $A$ to point $B$, an actual light ray follows a path for which the <b>optical path length (OPL)</b> is stationary (usually a minimum, sometimes a maximum or saddle point): $\\delta \\int_A^B n(\\mathbf{r})\\,ds = 0$.')}

${bento(
  span(6, F('Optical Path Length', '$\\mathcal{L} = \\int_A^B n\\,ds = \\sum_i n_i d_i = c\\,t$', 'Equivalent vacuum distance')),
  span(6, F('Transit Time Delay', '$\\Delta t = \\frac{(n - n_0)L}{c}$', 'Through slab of length $L$ vs air ($n_0\\approx 1$)')),
  span(6, F('Ray Equation (GRIN)', '$\\frac{d}{ds}\\!\\left(n\\frac{d\\mathbf{r}}{ds}\\right) = \\nabla n$', 'Euler–Lagrange form in inhomogeneous medium')),
  span(6, F('Equal OPL Condition', '$l_1 = l_2 = l_3$', 'All paraxial rays from object $A$ to real image $B$')),
)}

${C('<b>Diagram 1 — Fermat’s Principle at a Planar Interface:</b> Minimizing $\\mathcal{L}(x) = n_1\\sqrt{x^2 + h_1^2} + n_2\\sqrt{(d-x)^2 + h_2^2}$ gives $\\frac{d\\mathcal{L}}{dx} = 0 \\implies n_1\\sin\\theta_1 = n_2\\sin\\theta_2$.')}
<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:640px;display:block;margin:6px auto 12px;">
  <rect x="20" y="10" width="600" height="72" fill="#f8fafc" stroke="#cbd5e1"/>
  <rect x="20" y="82" width="600" height="72" fill="#eff6ff" stroke="#cbd5e1"/>
  <line x1="20" y1="82" x2="620" y2="82" stroke="#1e293b" stroke-width="2"/>
  <text x="34" y="28" font-size="11" font-weight="700" fill="#334155">Medium 1 (n₁)</text>
  <text x="34" y="144" font-size="11" font-weight="700" fill="#1d4ed8">Medium 2 (n₂ &gt; n₁)</text>

  <!-- Normal -->
  <line x1="310" y1="16" x2="310" y2="148" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,4"/>
  <text x="316" y="26" font-size="10" fill="#64748b">Normal</text>

  <!-- Ray -->
  <line x1="150" y1="24" x2="310" y2="82" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="310" y1="82" x2="430" y2="140" stroke="#dc2626" stroke-width="2.2"/>
  <circle cx="150" cy="24" r="4" fill="#dc2626"/>
  <circle cx="310" cy="82" r="4" fill="#0f172a"/>
  <circle cx="430" cy="140" r="4" fill="#dc2626"/>
  <text x="140" y="20" font-size="11" font-weight="700" fill="#991b1b">A</text>
  <text x="320" y="76" font-size="10.5" font-weight="700" fill="#0f172a">P(x, 0)</text>
  <text x="438" y="143" font-size="11" font-weight="700" fill="#991b1b">B</text>

  <!-- Heights and horizontal distances -->
  <line x1="150" y1="24" x2="150" y2="82" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <text x="132" y="56" font-size="10" fill="#475569">h₁</text>
  <line x1="430" y1="82" x2="430" y2="140" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <text x="436" y="114" font-size="10" fill="#475569">h₂</text>

  <!-- Angles -->
  <path d="M 310 56 A 26 26 0 0 0 285 73" fill="none" stroke="#dc2626" stroke-width="1.3"/>
  <text x="275" y="61" font-size="10.5" font-weight="600" fill="#dc2626">θ₁</text>
  <path d="M 310 108 A 26 26 0 0 0 333 93" fill="none" stroke="#dc2626" stroke-width="1.3"/>
  <text x="331" y="114" font-size="10.5" font-weight="600" fill="#dc2626">θ₂</text>

  <!-- Alternate dashed path -->
  <line x1="150" y1="24" x2="230" y2="82" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="5,4"/>
  <line x1="230" y1="82" x2="430" y2="140" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="5,4"/>
  <text x="505" y="52" font-size="10" fill="#334155">n₁ sin θ₁ = n₂ sin θ₂</text>
  <text x="505" y="112" font-size="10" fill="#475569">dL/dx = 0</text>
</svg>

${key('For any stigmatic image $B$ formed by a lens or mirror from object $A$, <b>all rays have the exact same optical path length</b> ($l_1 = l_2 = l_3$). Even though the axial ray is geometrically shorter, it passes through the thickest glass, compensating for the longer air path of marginal rays (<b>JAM PH 2021 Q14</b>).')}
${trap('In layered media (<b>JAM PH 2026 Q16</b>), Snell’s invariant $n_0\\sin\\theta_0 = n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ uses angles measured <b>from the normal</b>. If a problem gives $20^\\circ$ with the <i>horizontal interface</i>, then $\\theta_0 = 90^\\circ - 20^\\circ = 70^\\circ$!')}

<h3 data-sec="Refraction, Total Internal Reflection &amp; Prisms">2. Refraction, Total Internal Reflection &amp; Prisms</h3>
${bento(
  span(6, F('Snell’s Law (General)', '$n_i \\sin\\theta_i = n_t \\sin\\theta_t$', 'Conserved across parallel slabs')),
  span(6, F('Critical Angle (TIR)', '$\\sin\\theta_c = \\frac{n_2}{n_1} \\quad (n_1 > n_2)$', 'Ray goes from denser to rarer')),
  span(6, F('Apparent Depth', '$d_{\\text{app}} = \\frac{d}{n_{\\text{rel}}}, \\quad \\Delta d = d\\!\\left(1 - \\frac{1}{n}\\right)$', 'Normal incidence shift')),
  span(6, F('Prism Deviation', '$\\delta = i_1 + i_2 - A, \\quad r_1 + r_2 = A$', 'Apex angle $A$')),
  span(6, F('Minimum Deviation', '$n = \\frac{\\sin\\!\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$', 'Occurs when $i_1 = i_2$, $r_1 = r_2 = A/2$')),
  span(6, F('Thin Prism &amp; Dispersion', '$\\delta \\approx (n-1)A, \\quad \\omega = \\frac{n_V - n_R}{n_Y - 1}$', 'Dispersive power $\\omega = 1/\\nu_d$')),
)}

${C('<b>Diagram 2 — Total Internal Reflection (TIR) &amp; Triangular Prism:</b> TIR occurs when $\\theta_i > \\theta_c = \\sin^{-1}(n_2/n_1)$. In a prism, no light emerges from the second face if $A > 2\\theta_c$.')}
<svg viewBox="0 0 660 175" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:660px;display:block;margin:6px auto 12px;">
  <!-- Left: TIR -->
  <rect x="16" y="14" width="290" height="72" fill="#f8fafc" stroke="#cbd5e1"/>
  <rect x="16" y="86" width="290" height="74" fill="#dbeafe" stroke="#cbd5e1"/>
  <line x1="16" y1="86" x2="306" y2="86" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="160" y1="22" x2="160" y2="152" stroke="#64748b" stroke-dasharray="4,3"/>
  <text x="26" y="32" font-size="10.5" font-weight="700" fill="#475569">Rarer (n₂)</text>
  <text x="26" y="148" font-size="10.5" font-weight="700" fill="#1e40af">Denser (n₁)</text>
  <!-- Critical ray -->
  <line x1="80" y1="150" x2="160" y2="86" stroke="#059669" stroke-width="1.8"/>
  <line x1="160" y1="86" x2="292" y2="86" stroke="#059669" stroke-width="2" stroke-dasharray="5,2"/>
  <text x="235" y="77" font-size="9.5" font-weight="600" fill="#059669">θi = θc (90°)</text>
  <!-- TIR ray -->
  <line x1="48" y1="150" x2="160" y2="86" stroke="#dc2626" stroke-width="2"/>
  <line x1="160" y1="86" x2="272" y2="150" stroke="#dc2626" stroke-width="2"/>
  <text x="195" y="138" font-size="9.5" font-weight="600" fill="#dc2626">TIR (θi &gt; θc)</text>
  <text x="112" y="109" font-size="9.5" fill="#dc2626">θi</text>

  <!-- Right: Prism -->
  <polygon points="480,22 390,148 570,148" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
  <text x="476" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">A</text>
  <!-- Incident ray -->
  <line x1="340" y1="112" x2="428" y2="96" stroke="#dc2626" stroke-width="2"/>
  <!-- Inside ray -->
  <line x1="428" y1="96" x2="532" y2="96" stroke="#dc2626" stroke-width="2"/>
  <!-- Emergent ray -->
  <line x1="532" y1="96" x2="620" y2="112" stroke="#dc2626" stroke-width="2"/>
  <!-- Extended dashed rays showing delta -->
  <line x1="428" y1="96" x2="515" y2="80" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="532" y1="96" x2="465" y2="84" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="480" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">δmin</text>
  <text x="384" y="96" font-size="10" fill="#991b1b">i₁</text>
  <text x="572" y="96" font-size="10" fill="#991b1b">i₂</text>
  <text x="454" y="112" font-size="9.5" fill="#0369a1">r₁</text>
  <text x="502" y="112" font-size="9.5" fill="#0369a1">r₂</text>
  <text x="480" y="166" text-anchor="middle" font-size="10" fill="#475569">Minimum deviation: i₁ = i₂, r₁ = r₂ = A/2</text>
</svg>

${VS('Achromatic Doublet vs Direct-Vision Prism',
  ['Achromatic Combination', 'Zero net dispersion ($\\Delta\\delta_1 + \\Delta\\delta_2 = 0$): $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0$ or $\\omega_1\\delta_1 + \\omega_2\\delta_2 = 0$. Net deviation $\\neq 0$.'],
  ['Direct-Vision Combination', 'Zero net deviation ($\\delta_1 + \\delta_2 = 0$): $(n_1 - 1)A_1 + (n_2 - 1)A_2 = 0$. Net dispersion $\\neq 0$.'],
)}

<h3 data-sec="Spherical Mirrors, Single Surfaces &amp; Thin Lenses">3. Spherical Mirrors, Single Surfaces &amp; Thin Lenses</h3>
${C('Using the <b>Cartesian sign convention</b> (light travels left $\\to$ right; distances measured from pole/optical center; right is $+$, left is $-$, above axis is $+$):')}

${T(['System', 'Formula', 'Transverse Magnification $m$', 'Longitudinal Mag. $m_L$'], [
  ['Plane Mirror', '$v = -u$, $f = \\infty$', '$m = +1$ (virtual, erect)', '$m_L = -1$ (flips $L$ along axis)'],
  ['Spherical Mirror', '$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$, $f = \\frac{R}{2}$', '$m = -\\frac{v}{u} = \\frac{f}{f-u}$', '$m_L = -\\frac{v^2}{u^2} = -m^2$'],
  ['Single Refracting Surface', '$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$', '$m = \\frac{n_1 v}{n_2 u}$', '$m_L = \\frac{n_2}{n_1} m^2$'],
  ['Thin Lens (in air)', '$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$', '$m = \\frac{v}{u} = \\frac{f}{f+u}$', '$m_L = \\frac{v^2}{u^2} = m^2$'],
])}

${bento(
  span(6, F('Lensmaker’s Formula', '$\\frac{1}{f} = \\left(\\frac{n_L}{n_m} - 1\\right)\\!\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$', 'Immerse in liquid: $n_m > 1$ increases $f$')),
  span(6, F('Newton’s Lens Formula', '$x_O\\, x_I = f^2$', '$x_O, x_I$: distances from $F_O, F_I$')),
  span(6, F('Two Thin Lenses (sep. $d$)', '$\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$', 'In contact ($d=0$): $P = P_1 + P_2$')),
  span(6, F('Silvered Lens Power', '$P_{\\text{eq}} = 2P_L + P_M \\implies \\frac{1}{f_{\\text{eq}}} = \\frac{2}{f_L} + \\frac{1}{f_M}$', 'Mirror focal length sign: concave $f_M < 0$')),
)}

${C('<b>Diagram 3 — Thin Convex Lens &amp; Newton’s Coordinates ($x_O, x_I$):</b> The minimum distance between an object and its real image is $D_{\\min} = 4f$, occurring symmetrically at $u = -2f, v = +2f$.')}
<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:640px;display:block;margin:6px auto 12px;">
  <!-- Optical Axis -->
  <line x1="20" y1="88" x2="620" y2="88" stroke="#475569" stroke-width="1.3"/>
  <!-- Lens -->
  <path d="M 320 20 Q 338 88 320 156 Q 302 88 320 20 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
  <text x="320" y="14" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">Convex Lens (f)</text>

  <!-- Focal points -->
  <circle cx="215" cy="88" r="3.5" fill="#1e40af"/>
  <text x="215" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">FO</text>
  <circle cx="425" cy="88" r="3.5" fill="#1e40af"/>
  <text x="425" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">FI</text>

  <!-- Object -->
  <line x1="110" y1="88" x2="110" y2="46" stroke="#dc2626" stroke-width="2.4"/>
  <polygon points="110,40 105,50 115,50" fill="#dc2626"/>
  <text x="110" y="105" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">O</text>

  <!-- Image -->
  <line x1="535" y1="88" x2="535" y2="132" stroke="#059669" stroke-width="2.4"/>
  <polygon points="535,138 530,128 540,128" fill="#059669"/>
  <text x="535" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">I</text>

  <!-- Rays -->
  <line x1="110" y1="44" x2="320" y2="44" stroke="#d97706" stroke-width="1.4"/>
  <line x1="320" y1="44" x2="535" y2="134" stroke="#d97706" stroke-width="1.4"/>
  <line x1="110" y1="44" x2="535" y2="134" stroke="#7c3aed" stroke-width="1.4"/>

  <!-- Newton distances -->
  <line x1="110" y1="126" x2="215" y2="126" stroke="#0f172a" stroke-width="1.2"/>
  <text x="162" y="140" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">xO</text>
  <line x1="425" y1="126" x2="535" y2="126" stroke="#0f172a" stroke-width="1.2"/>
  <text x="480" y="140" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">xI</text>
  <text x="320" y="162" text-anchor="middle" font-size="10" fill="#334155">Newton’s law: xO · xI = f²   (hyperbolic graph, JAM PH 2025 Q34)</text>
</svg>

${trap('<b>Image speed (JAM PH 2018 Q21):</b> Differentiating $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$ gives $V_I = \\left(\\frac{v}{u}\\right)^2 V_O = m^2 V_O$. For an object between $f$ and $2f$, $|m| > 1$, so the image moves <b>faster</b> than the object ($V_I > V_O$) in the <b>same direction</b> (away from the lens)!')}
${NCERT('<b>Axial vector reflection (JAM PH 2023 Q14):</b> Angular momentum $\\mathbf{L} = \\mathbf{r} \\times \\mathbf{p}$ is a <b>pseudovector</b>. In a plane mirror, the component <i>parallel</i> to the mirror reverses sign, while the component <i>perpendicular</i> to the mirror remains unchanged.')}

<h3 data-sec="Paraxial Matrix Optics (ABCD Transfer Matrices)">4. Paraxial Matrix Optics (ABCD Transfer Matrices)</h3>
${C('Every paraxial ray is represented by a column vector $\\begin{pmatrix} y \\\\ \\alpha \\end{pmatrix}$ (height $y$ from axis, small angle $\\alpha \\approx \\tan\\alpha$). Propagating through an optical system multiplies by $2\\times 2$ unimodular matrices ($AD - BC = n_1/n_2$; equals $1$ in same medium).')}

${bento(
  span(6, F('Translation (dist. $d$)', '$\\mathbf{T}(d) = \\begin{pmatrix} 1 & d \\\\ 0 & 1 \\end{pmatrix}$', 'Free space / uniform medium')),
  span(6, F('Thin Lens (focal $f$)', '$\\mathbf{L}(f) = \\begin{pmatrix} 1 & 0 \\\\ -1/f & 1 \\end{pmatrix}$', 'Convex: $f > 0$, concave: $f < 0$')),
  span(6, F('Spherical Refracting Surface', '$\\mathbf{R} = \\begin{pmatrix} 1 & 0 \\\\ \\frac{n_1 - n_2}{n_2 R} & \\frac{n_1}{n_2} \\end{pmatrix}$', 'Radius $R$ from $n_1$ to $n_2$')),
  span(6, F('Spherical Mirror (radius $R$)', '$\\mathbf{M} = \\begin{pmatrix} 1 & 0 \\\\ -2/R & 1 \\end{pmatrix}$', 'Concave: $R > 0$ (in reflection)')),
)}

${C('<b>Diagram 4 — Matrix Multiplication Order (Right to Left):</b> For a ray passing through element 1, then distance $d$, then element 2: $\\begin{pmatrix} y_2 \\\\ \\alpha_2 \\end{pmatrix} = \\mathbf{M}_2\\,\\mathbf{T}(d)\\,\\mathbf{M}_1 \\begin{pmatrix} y_1 \\\\ \\alpha_1 \\end{pmatrix}$.')}
<svg viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:640px;display:block;margin:6px auto 12px;">
  <line x1="20" y1="78" x2="620" y2="78" stroke="#64748b" stroke-dasharray="4,3"/>
  <!-- Input ray -->
  <line x1="40" y1="54" x2="170" y2="42" stroke="#dc2626" stroke-width="2"/>
  <text x="58" y="42" font-size="10" font-weight="700" fill="#991b1b">(y₁, α₁)</text>
  <!-- Element 1 -->
  <rect x="170" y="20" width="24" height="92" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="182" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">M₁</text>
  <!-- Translation -->
  <line x1="194" y1="42" x2="396" y2="60" stroke="#dc2626" stroke-width="2"/>
  <line x1="194" y1="100" x2="396" y2="100" stroke="#0f172a" stroke-width="1.2"/>
  <text x="295" y="95" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">T(d) — distance d</text>
  <!-- Element 2 -->
  <rect x="396" y="20" width="24" height="92" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
  <text x="408" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">M₂</text>
  <!-- Output ray -->
  <line x1="420" y1="60" x2="590" y2="38" stroke="#dc2626" stroke-width="2"/>
  <text x="530" y="34" font-size="10" font-weight="700" fill="#991b1b">(y₂, α₂)</text>
  <text x="548" y="106" text-anchor="middle" font-size="10" fill="#334155">M = M₂ · T(d) · M₁</text>
</svg>

${key('<b>Imaging Condition from ABCD Matrix:</b> If $M = \\begin{pmatrix} A & B \\\\ C & D \\end{pmatrix}$ maps the object plane to the image plane, then $B = 0$ (all rays from $y_1$ meet at $y_2 = A y_1$ regardless of $\\alpha_1$). The transverse magnification is simply $m = A$, and the effective focal length satisfies $f = -1/C$.')}

<h3 data-sec="Thick Lenses &amp; Six Cardinal Points">5. Thick Lenses &amp; Six Cardinal Points</h3>
${C('A thick lens of thickness $t$ and index $n$ in air behaves like an ideal thin lens if distances are measured from the <b>two Principal Planes</b> ($H_1, H_2$).')}

${bento(
  span(12, F('Thick Lens Formula (Gullstrand)', '$\\frac{1}{f} = (n - 1)\\!\\left[\\frac{1}{R_1} - \\frac{1}{R_2} + \\frac{(n - 1)t}{n R_1 R_2}\\right]$', 'Reduces to thin lensmaker when $t \\to 0$')),
  span(6, F('Front Principal Plane ($V_1 H_1$)', '$p_1 = -\\frac{f(n-1)t}{n R_2}$', 'Effective focal length $f = -1/C$')),
  span(6, F('Back Principal Plane ($V_2 H_2$)', '$p_2 = -\\frac{f(n-1)t}{n R_1}$', 'In air, nodal points $N_1, N_2 = H_1, H_2$')),
)}

${T(['Cardinal Point Pair', 'Definition', 'Location (in air, $n_1 = n_2 = 1$)'], [
  ['Focal Points ($F_1, F_2$)', 'Image of $\\infty$ on axis / object imaged at $\\infty$', 'Distance $f$ from $H_1$ and $H_2$'],
  ['Principal Points ($H_1, H_2$)', 'Conjugate planes with unit magnification ($m = +1$)', '$V_1 H_1 = p_1$, $V_2 H_2 = p_2$'],
  ['Nodal Points ($N_1, N_2$)', 'Conjugate points with unit angular magnification ($\\alpha_2 = \\alpha_1$)', 'Coincide with $H_1, H_2$ when $n_1 = n_2$'],
])}

${C('<b>Diagram 5 — Cardinal Points of a Thick Lens:</b> For a symmetric biconvex lens in air, $H_1$ and $H_2$ sit roughly at $t/(3n)$ inside each vertex, crossed in order $V_1 - H_1 - H_2 - V_2$.')}
<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:640px;display:block;margin:6px auto 12px;">
  <line x1="20" y1="84" x2="620" y2="84" stroke="#475569" stroke-width="1.2"/>
  <!-- Thick lens -->
  <path d="M 240 22 Q 210 84 240 146 L 400 146 Q 430 84 400 22 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8"/>
  <!-- Vertices -->
  <circle cx="225" cy="84" r="3" fill="#0f172a"/>
  <text x="210" y="102" font-size="10" font-weight="700" fill="#0f172a">V₁</text>
  <circle cx="415" cy="84" r="3" fill="#0f172a"/>
  <text x="421" y="102" font-size="10" font-weight="700" fill="#0f172a">V₂</text>
  <!-- Principal planes -->
  <line x1="278" y1="16" x2="278" y2="148" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5,3"/>
  <text x="278" y="13" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">H₁ (N₁)</text>
  <line x1="362" y1="16" x2="362" y2="148" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5,3"/>
  <text x="362" y="13" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">H₂ (N₂)</text>
  <!-- Focal points -->
  <circle cx="95" cy="84" r="4" fill="#dc2626"/>
  <text x="95" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">F₁</text>
  <circle cx="545" cy="84" r="4" fill="#dc2626"/>
  <text x="545" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">F₂</text>
  <!-- Focal length arrows -->
  <line x1="95" y1="126" x2="278" y2="126" stroke="#dc2626" stroke-width="1.3"/>
  <text x="186" y="140" text-anchor="middle" font-size="10" font-weight="600" fill="#dc2626">f</text>
  <line x1="362" y1="126" x2="545" y2="126" stroke="#dc2626" stroke-width="1.3"/>
  <text x="454" y="140" text-anchor="middle" font-size="10" font-weight="600" fill="#dc2626">f</text>
</svg>

<h3 data-sec="Aberrations &amp; Optical Instruments">6. Aberrations &amp; Optical Instruments</h3>
${T(['Aberration', 'Physical Origin', 'Minimization / Correction'], [
  ['Spherical (SA)', 'Marginal rays focus closer than paraxial rays', 'Shape factor, crossed lens, doublet, stopping down'],
  ['Chromatic (CA)', 'Dispersion $n(\\lambda)$: $f_V < f_R$ (longitudinal CA $= \\omega f$)', 'Achromatic doublet: $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0$; or separation $d = \\frac{f_1 + f_2}{2}$'],
  ['Coma', 'Off-axis magnification varies with zone radius', 'Abbe sine condition: $n_1 y_1 \\sin\\theta_1 = n_2 y_2 \\sin\\theta_2$'],
  ['Astigmatism', 'Tangential &amp; sagittal planes have different foci', 'Anastigmat lens combination'],
])}

${bento(
  span(6, F('Simple Magnifier', '$M = \\frac{D}{f}$ (relaxed), $\\quad 1 + \\frac{D}{f}$ (at $D=25$ cm)', 'Near point $D = 25$ cm')),
  span(6, F('Compound Microscope', '$M \\approx -\\frac{L}{f_o}\\frac{D}{f_e}$', 'Tube length $L$ between foci')),
  span(6, F('Astronomical Telescope', '$M = -\\frac{f_o}{f_e}$, $\\quad L = f_o + f_e$', 'Normal adjustment (image at $\\infty$)')),
  span(6, F('Separated Achromat', '$d = \\frac{f_1 + f_2}{2}$', 'Same glass, minimum longitudinal CA')),
)}

${C('<b>Diagram 6 — Spherical &amp; Longitudinal Chromatic Aberration:</b> Marginal rays cross the axis closer to the lens than paraxial rays (positive SA), and violet light focuses closer than red light (CA).')}
<svg viewBox="0 0 640 135" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:640px;display:block;margin:6px auto 12px;">
  <!-- Left: SA -->
  <line x1="20" y1="70" x2="300" y2="70" stroke="#64748b" stroke-dasharray="4,3"/>
  <path d="M 80 18 Q 92 70 80 122 Q 68 70 80 18 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <line x1="24" y1="28" x2="80" y2="28" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="80" y1="28" x2="215" y2="70" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="24" y1="52" x2="80" y2="52" stroke="#2563eb" stroke-width="1.6"/>
  <line x1="80" y1="52" x2="262" y2="70" stroke="#2563eb" stroke-width="1.6"/>
  <circle cx="215" cy="70" r="3" fill="#dc2626"/>
  <circle cx="262" cy="70" r="3" fill="#2563eb"/>
  <text x="215" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Fm</text>
  <text x="262" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">Fp</text>
  <text x="160" y="122" text-anchor="middle" font-size="10" fill="#334155">Spherical Aberration (Fm &lt; Fp)</text>

  <!-- Right: CA -->
  <line x1="340" y1="70" x2="620" y2="70" stroke="#64748b" stroke-dasharray="4,3"/>
  <path d="M 400 18 Q 412 70 400 122 Q 388 70 400 18 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/>
  <line x1="344" y1="36" x2="400" y2="36" stroke="#334155" stroke-width="1.6"/>
  <line x1="400" y1="36" x2="528" y2="70" stroke="#7c3aed" stroke-width="1.6"/>
  <line x1="400" y1="36" x2="578" y2="70" stroke="#dc2626" stroke-width="1.6"/>
  <circle cx="528" cy="70" r="3" fill="#7c3aed"/>
  <circle cx="578" cy="70" r="3" fill="#dc2626"/>
  <text x="528" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed">FV</text>
  <text x="578" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">FR</text>
  <text x="480" y="122" text-anchor="middle" font-size="10" fill="#334155">Chromatic Aberration (FV &lt; FR)</text>
</svg>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. [JAM PH 2025 Q42] Shortest Distance Object–Real Image',
  'The shortest distance between an object and its real image formed by a thin convex lens of focal length $20\\,\\text{cm}$ is ___ cm.',
  'Let $D = |u| + v = x + \\frac{fx}{x - f}$ (where $x = -u > f$). Setting $\\frac{dD}{dx} = 0$ gives $x = 2f$ and $v = 2f$. Thus $D_{\\min} = 4f = 4(20) = \\mathbf{80\\,\\text{cm}}$.')}

${ex('2. [JAM PH 2021 Q48] Refractive Index from Transit Time Delay',
  'A laser beam travels through a transparent block of length $L = 2.5\\,\\text{m}$ while a reference beam travels in air. The arrival time delay is $\\Delta t = 6.25\\,\\text{ns}$. Find $n$ ($c = 3\\times 10^8\\,\\text{m/s}$).',
  '$\\Delta t = \\frac{(n - 1)L}{c} \\implies n - 1 = \\frac{c\\,\\Delta t}{L} = \\frac{3\\times 10^8 \\times 6.25\\times 10^{-9}}{2.5} = \\frac{1.875}{2.5} = 0.75$. Therefore, $n = \\mathbf{1.75}$.')}

${ex('3. [JAM PH 2020 Q42] Thin Bi-Convex Lens Radii Ratio',
  'A thin bi-convex lens has relative refractive index $n = 1.5$. One radius of curvature is twice the other ($|R_2| = 2|R_1|$). Find the larger radius in units of $f$.',
  'With $R_1 = +R$ and $R_2 = -2R$: $\\frac{1}{f} = (1.5 - 1)\\left(\\frac{1}{R} + \\frac{1}{2R}\\right) = 0.5 \\times \\frac{3}{2R} = \\frac{3}{4R}$. Hence $R = 0.75f$, and the larger radius is $2R = \\mathbf{1.5\\,f}$.')}

${ex('4. [JAM PH 2019 Q11] Lens Immersed in Liquid',
  'A thin lens ($n_L = 3/2$) has focal length $f_a = 10\\,\\text{cm}$ in air. Find its focal length inside a liquid of index $n_m = 4/3$.',
  '$\\frac{f_m}{f_a} = \\frac{n_L - 1}{(n_L / n_m) - 1} = \\frac{1.5 - 1}{(1.5 / 1.333) - 1} = \\frac{0.5}{0.125} = 4$. Thus $f_m = 4 \\times 10 = \\mathbf{40\\,\\text{cm}}$.')}

${ex('5. [JAM PH 2020 Q18] Longitudinal Image Length (Short Rod)',
  'A short rod of length $L \\ll 1\\,\\text{m}$ lies along the optical axis of a concave mirror ($f = -1\\,\\text{m}$) at $u = -3\\,\\text{m}$. Find the image length $L\'$.',
  'Using $\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = -1 + \\frac{1}{3} = -\\frac{2}{3} \\implies v = -1.5\\,\\text{m}$. Longitudinal magnification $|m_L| = \\left(\\frac{v}{u}\\right)^2 = \\left(\\frac{1.5}{3}\\right)^2 = \\frac{1}{4}$. Hence $L\' = \\mathbf{L/4}$.')}

${ex('6. [JAM PH 2019 Q45] Concave Mirror Image Height',
  'An object of height $2\\,\\text{cm}$ is placed $30\\,\\text{cm}$ in front of a concave mirror with radius of curvature $40\\,\\text{cm}$. Find the height of the image.',
  '$f = -R/2 = -20\\,\\text{cm}$, $u = -30\\,\\text{cm}$. From $\\frac{1}{v} = -\\frac{1}{20} + \\frac{1}{30} = -\\frac{1}{60} \\implies v = -60\\,\\text{cm}$. Magnification $m = -\\frac{v}{u} = -\\frac{-60}{-30} = -2$. Image height $|h_i| = |m| h_o = 2 \\times 2 = \\mathbf{4\\,\\text{cm}}$ (inverted).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM PH exam', [
  '<b>Fermat’s principle:</b> All rays from object to stigmatic image have equal OPL; always verify whether angles in Snell’s law are given w.r.t. normal or interface.',
  '<b>Time delay:</b> $\\Delta t = (n - 1)L/c$ — check units (ns $\\to 10^{-9}$ s).',
  '<b>Minimum object–image distance:</b> $D_{\\min} = 4f$ for a thin convex lens forming a real image.',
  '<b>Newton’s formula:</b> $x_O x_I = f^2$ — gives rectangular hyperbola for $x_I$ vs $x_O$.',
  '<b>Longitudinal magnification:</b> $m_L = m^2$ (lens) and $-m^2$ (mirror); same factor governs image speed $V_I = m^2 V_O$.',
  '<b>Thick lens &amp; ABCD matrix:</b> Multiply right-to-left ($\\mathbf{M}_2 \\mathbf{T} \\mathbf{M}_1$); $B=0$ for imaging, $f = -1/C$.',
  '<b>Silvered lens:</b> $1/f_{\\text{eq}} = 2/f_L + 1/f_M$ — remember light traverses the lens twice.',
  '<b>Achromatic doublet:</b> Contact: $\\omega_1/f_1 + \\omega_2/f_2 = 0$; separated (same glass): $d = (f_1 + f_2)/2$.',
])}
{{CTA}}`
