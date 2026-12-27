import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision guide for Solid State Physics: Bravais lattices, SC/BCC/FCC/HCP packing, Miller indices, reciprocal lattice, Bragg XRD, free electron & Fermi gas theory, band theory, semiconductors, and superconductivity.',
  refs: ['Kittel — Introduction to Solid State Physics', 'Ashcroft & Mermin — Solid State Physics', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Crystal structure & Bravais lattices, SC/BCC/FCC/HCP & APF, Miller indices & planar density, reciprocal lattice, Bragg’s law & XRD extinction rules, free electron theory & Fermi gas, density of states, band theory, Kronig-Penney & effective mass, intrinsic/extrinsic semiconductors, superconductivity & Meissner effect',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '35 tagged (15 NAT · 14 MCQ · 6 MSQ)'],
  ['Weightage', 'Crystal structure 18 · XRD 9 · Fermi/Semi 8'],
  ['Focus', 'APF, planar density, d_hkl, XRD rules, n·p=nᵢ²'],
  ['Top Traps', 'Bragg 2θ vs θ, primitive basis (HCP=2), bcc h+k+l even'],
])}

${MAP('Big-Picture Concept Map — Solid State Physics (JAM PH)', `<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto">
  <defs>
    <marker id="ss-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="20" width="120" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="70" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Crystal Lattice</text>
  <text x="70" y="54" text-anchor="middle" font-size="9" fill="#3b82f6">SC · BCC · FCC · HCP</text>

  <line x1="130" y1="42" x2="152" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#ss-arr)"/>

  <rect x="155" y="20" width="120" height="44" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="215" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Miller &amp; Recip.</text>
  <text x="215" y="54" text-anchor="middle" font-size="9" fill="#15803d">(hkl) · d_hkl · G_hkl</text>

  <line x1="275" y1="42" x2="297" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#ss-arr)"/>

  <rect x="300" y="20" width="115" height="44" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="357" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Bragg XRD</text>
  <text x="357" y="54" text-anchor="middle" font-size="9" fill="#a16207">2d sinθ = nλ · S_hkl</text>

  <line x1="415" y1="42" x2="437" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#ss-arr)"/>

  <rect x="440" y="20" width="110" height="44" rx="7" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="495" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Fermi Gas</text>
  <text x="495" y="54" text-anchor="middle" font-size="9" fill="#6d28d9">E_F · DOS · Drude</text>

  <line x1="550" y1="42" x2="572" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#ss-arr)"/>

  <rect x="575" y="20" width="95" height="44" rx="7" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
  <text x="622" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Bands &amp; SC</text>
  <text x="622" y="54" text-anchor="middle" font-size="9" fill="#be123c">m* · n·p=nᵢ² · BCS</text>

  <rect x="65" y="86" width="550" height="36" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="102" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Core JAM PH Pipeline:  Real Lattice (a, b, c)  →  Planar Geometry (hkl, d)  →  Diffraction Peaks (θ, S_hkl)  →  Electronic States (E_F, E_g, m*)</text>
  <text x="340" y="116" text-anchor="middle" font-size="9" fill="#64748b">High-frequency NAT targets: APF (2D &amp; 3D), lattice constant from density, d_hkl in orthorhombic/cubic, Bragg angle, mass-action law</text>
</svg>`, 'High-yield flow connecting crystal geometry directly to diffraction experiments and electronic properties.')}

<h3 data-sec="1. Crystal Structure &amp; Bravais Lattices">1. Crystal Structure &amp; Bravais Lattices</h3>
${C('A <strong>crystal</strong> is formed by attaching a <strong>basis</strong> (one or more atoms with fixed relative positions) to every point of a periodic <strong>Bravais lattice</strong>: <em>Crystal = Lattice + Basis</em>. In 3D there are <strong>7 crystal systems</strong> and <strong>14 Bravais lattices</strong>; in 2D there are <strong>5 Bravais lattices</strong> (oblique, rectangular, centered rectangular, square, hexagonal).')}

${DEF('Primitive vs Conventional Unit Cell', 'A <strong>primitive cell</strong> contains strictly <strong>1 lattice point</strong> and has the minimum possible volume $V_p = |\\vec{a}_1 \\cdot (\\vec{a}_2 \\times \\vec{a}_3)|$. A <strong>conventional cell</strong> (e.g., BCC with 2 lattice points, FCC with 4 lattice points) is chosen to display the full symmetry of the crystal.')}

${bento(
  span(6, F('3D Cell Volume', '$V = \\vec{a}_1 \\cdot (\\vec{a}_2 \\times \\vec{a}_3)$', 'For cubic: $V = a^3$; orthorhombic: $abc$')),
  span(6, F('Crystal Density', '$\\rho = \\frac{Z M}{N_A a^3}$', '$Z$: atoms/cell, $M$: molar mass, $N_A = 6.023\\times 10^{23}$')),
  span(6, F('Atomic Packing Factor', '$\\text{APF} = \\frac{Z \\cdot \\frac{4}{3}\\pi R^3}{V_{\\text{cell}}}$', 'Max fraction of volume occupied by hard spheres')),
  span(6, F('2D Packing Fraction', '$\\eta_{2D} = \\frac{Z \\cdot \\pi R^2}{A_{\\text{cell}}}$', 'Square: $\\pi/4 \\approx 0.785$; Hex: $\\pi/(2\\sqrt{3}) \\approx 0.907$')),
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 160" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;background:#fafbfc;border:1px solid #e2e8f0;border-radius:8px">
  <!-- SC -->
  <g transform="translate(30,20)">
    <text x="55" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">SC (Z = 1, CN = 6)</text>
    <text x="55" y="141" text-anchor="middle" font-size="9" fill="#475569">a = 2R  |  APF = 0.524</text>
    <rect x="20" y="30" width="60" height="60" fill="none" stroke="#64748b" stroke-width="1.3"/>
    <rect x="40" y="12" width="60" height="60" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="20" y1="30" x2="40" y2="12" stroke="#94a3b8" stroke-width="1"/>
    <line x1="80" y1="30" x2="100" y2="12" stroke="#94a3b8" stroke-width="1"/>
    <line x1="20" y1="90" x2="40" y2="72" stroke="#94a3b8" stroke-width="1"/>
    <line x1="80" y1="90" x2="100" y2="72" stroke="#94a3b8" stroke-width="1"/>
    <circle cx="20" cy="30" r="5" fill="#2563eb"/><circle cx="80" cy="30" r="5" fill="#2563eb"/>
    <circle cx="20" cy="90" r="5" fill="#2563eb"/><circle cx="80" cy="90" r="5" fill="#2563eb"/>
    <circle cx="40" cy="12" r="5" fill="#60a5fa"/><circle cx="100" cy="12" r="5" fill="#60a5fa"/>
    <circle cx="40" cy="72" r="5" fill="#60a5fa"/><circle cx="100" cy="72" r="5" fill="#60a5fa"/>
  </g>
  <!-- BCC -->
  <g transform="translate(260,20)">
    <text x="55" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">BCC (Z = 2, CN = 8)</text>
    <text x="55" y="141" text-anchor="middle" font-size="9" fill="#475569">a√3 = 4R  |  APF = 0.680</text>
    <rect x="20" y="30" width="60" height="60" fill="none" stroke="#64748b" stroke-width="1.3"/>
    <rect x="40" y="12" width="60" height="60" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="20" y1="30" x2="40" y2="12" stroke="#94a3b8" stroke-width="1"/>
    <line x1="80" y1="30" x2="100" y2="12" stroke="#94a3b8" stroke-width="1"/>
    <line x1="20" y1="90" x2="40" y2="72" stroke="#94a3b8" stroke-width="1"/>
    <line x1="80" y1="90" x2="100" y2="72" stroke="#94a3b8" stroke-width="1"/>
    <line x1="20" y1="90" x2="100" y2="12" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,2"/>
    <circle cx="20" cy="30" r="4.5" fill="#2563eb"/><circle cx="80" cy="30" r="4.5" fill="#2563eb"/>
    <circle cx="20" cy="90" r="4.5" fill="#2563eb"/><circle cx="80" cy="90" r="4.5" fill="#2563eb"/>
    <circle cx="40" cy="12" r="4.5" fill="#60a5fa"/><circle cx="100" cy="12" r="4.5" fill="#60a5fa"/>
    <circle cx="40" cy="72" r="4.5" fill="#60a5fa"/><circle cx="100" cy="72" r="4.5" fill="#60a5fa"/>
    <circle cx="60" cy="51" r="6" fill="#dc2626"/>
  </g>
  <!-- FCC -->
  <g transform="translate(490,20)">
    <text x="55" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">FCC (Z = 4, CN = 12)</text>
    <text x="55" y="141" text-anchor="middle" font-size="9" fill="#475569">a√2 = 4R  |  APF = 0.740</text>
    <rect x="20" y="30" width="60" height="60" fill="none" stroke="#64748b" stroke-width="1.3"/>
    <rect x="40" y="12" width="60" height="60" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="20" y1="30" x2="40" y2="12" stroke="#94a3b8" stroke-width="1"/>
    <line x1="80" y1="30" x2="100" y2="12" stroke="#94a3b8" stroke-width="1"/>
    <line x1="20" y1="90" x2="40" y2="72" stroke="#94a3b8" stroke-width="1"/>
    <line x1="80" y1="90" x2="100" y2="72" stroke="#94a3b8" stroke-width="1"/>
    <circle cx="20" cy="30" r="4.5" fill="#2563eb"/><circle cx="80" cy="30" r="4.5" fill="#2563eb"/>
    <circle cx="20" cy="90" r="4.5" fill="#2563eb"/><circle cx="80" cy="90" r="4.5" fill="#2563eb"/>
    <circle cx="40" cy="12" r="4.5" fill="#60a5fa"/><circle cx="100" cy="12" r="4.5" fill="#60a5fa"/>
    <circle cx="40" cy="72" r="4.5" fill="#60a5fa"/><circle cx="100" cy="72" r="4.5" fill="#60a5fa"/>
    <!-- 6 face centers -->
    <circle cx="50" cy="60" r="5" fill="#16a34a"/>
    <circle cx="70" cy="42" r="5" fill="#16a34a"/>
    <circle cx="60" cy="21" r="5" fill="#16a34a"/>
    <circle cx="60" cy="81" r="5" fill="#16a34a"/>
    <circle cx="30" cy="51" r="5" fill="#16a34a"/>
    <circle cx="90" cy="51" r="5" fill="#16a34a"/>
  </g>
</svg>
</div>

${T(['Structure', 'Lattice Points $Z$', 'Coord. No. (CN)', 'Nearest Dist. $d_{nn}$', 'APF (exact / dec.)', 'Examples / Basis'], [
  ['Simple Cubic (SC)', '1', '6', '$a$', '$\\pi/6 \\approx 0.524$', 'Po (only element)'],
  ['Body-Centered (BCC)', '2', '8', '$\\frac{\\sqrt{3}}{2}a$', '$\\frac{\\sqrt{3}\\pi}{8} \\approx 0.680$', 'Fe, W, Na, K, Cr'],
  ['Face-Centered (FCC)', '4', '12', '$\\frac{a}{\\sqrt{2}}$', '$\\frac{\\sqrt{2}\\pi}{6} \\approx 0.740$', 'Cu, Al, Ag, Au, Ni'],
  ['HCP (ideal $c/a$)', '6 (conv.) / 2 (prim.)', '12', '$a$ ($c/a = \\sqrt{8/3}$)', '$\\frac{\\sqrt{2}\\pi}{6} \\approx 0.740$', 'Mg, Zn, Ti, Be'],
  ['Diamond Cubic', '8', '4', '$\\frac{\\sqrt{3}}{4}a$', '$\\frac{\\sqrt{3}\\pi}{16} \\approx 0.340$', 'C, Si, Ge (FCC + 2-atom basis)'],
  ['NaCl (Rock Salt)', '4 Na⁺ + 4 Cl⁻ = 8 ions', '6', '$a/2$', '—', 'FCC + basis $(0,0,0), (\\tfrac{1}{2},\\tfrac{1}{2},\\tfrac{1}{2})$'],
  ['CsCl', '1 Cs⁺ + 1 Cl⁻ = 2 ions', '8', '$\\frac{\\sqrt{3}}{2}a$', '—', 'SC + 2-atom basis'],
])}

${key('<strong>Ideal $c/a$ ratio for HCP:</strong> $c/a = \\sqrt{8/3} \\approx 1.633$. Both FCC (ABCABC...) and HCP (ABAB...) are close-packed with identical maximum APF $= 0.740$.')}
${trap('In <strong>HCP</strong>, a <em>primitive</em> unit cell contains <strong>2 atoms in the basis</strong> (at $(0,0,0)$ and $(\\tfrac{2}{3},\\tfrac{1}{3},\\tfrac{1}{2})$), NOT 6 (6 is for the conventional hexagonal cell). In <strong>NaCl</strong>, total ions per conventional cell $= 4\,\\text{Na}^+ + 4\,\\text{Cl}^- = 8$.')}

<h3 data-sec="2. Miller Indices &amp; Reciprocal Lattice">2. Miller Indices &amp; Reciprocal Lattice</h3>
${STEPS('Finding Miller Indices $(hkl)$ of a Plane', [
  'Read the intercepts $(p, q, r)$ along the crystallographic axes $\\vec{a}, \\vec{b}, \\vec{c}$ in units of lattice constants.',
  'Take reciprocals: $(1/p,\\, 1/q,\\, 1/r)$. If a plane is parallel to an axis, intercept $= \\infty \\implies$ reciprocal $= 0$.',
  'Multiply by the LCM of denominators to clear fractions into the smallest set of integers $(hkl)$. Negative indices are written with a bar, e.g. $(\\bar{1}00)$.',
])}

<div style="margin:10px 0">
<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;background:#fafbfc;border:1px solid #e2e8f0;border-radius:8px">
  <!-- Plane (111) -->
  <g transform="translate(55,16)">
    <line x1="20" y1="95" x2="20" y2="10" stroke="#334155" stroke-width="1.3"/>
    <line x1="20" y1="95" x2="105" y2="95" stroke="#334155" stroke-width="1.3"/>
    <line x1="20" y1="95" x2="60" y2="62" stroke="#334155" stroke-width="1.3"/>
    <polygon points="20,25 85,95 52,68" fill="rgba(37,99,235,0.22)" stroke="#2563eb" stroke-width="1.8"/>
    <text x="12" y="18" font-size="10" font-weight="700" fill="#1e293b">z</text>
    <text x="108" y="99" font-size="10" font-weight="700" fill="#1e293b">y</text>
    <text x="64" y="61" font-size="10" font-weight="700" fill="#1e293b">x</text>
    <text x="55" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Plane (111)</text>
    <text x="55" y="131" text-anchor="middle" font-size="9" fill="#475569">d = a / √3</text>
  </g>
  <!-- Plane (110) -->
  <g transform="translate(275,16)">
    <rect x="20" y="25" width="60" height="60" fill="none" stroke="#94a3b8" stroke-width="1"/>
    <polygon points="20,85 80,25 100,10 40,70" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="1.8"/>
    <text x="55" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Plane (110)</text>
    <text x="55" y="131" text-anchor="middle" font-size="9" fill="#475569">d = a / √2</text>
  </g>
  <!-- Plane (100) -->
  <g transform="translate(495,16)">
    <rect x="20" y="25" width="60" height="60" fill="none" stroke="#94a3b8" stroke-width="1"/>
    <polygon points="20,25 80,25 80,85 20,85" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="55" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Plane (100)</text>
    <text x="55" y="131" text-anchor="middle" font-size="9" fill="#475569">d = a</text>
  </g>
</svg>
</div>

${bento(
  span(6, F('Interplanar Spacing (Orthorhombic)', '$\\frac{1}{d_{hkl}^2} = \\frac{h^2}{a^2} + \\frac{k^2}{b^2} + \\frac{l^2}{c^2}$', 'Cubic ($a=b=c$): $d_{hkl} = \\frac{a}{\\sqrt{h^2+k^2+l^2}}$')),
  span(6, F('Planar Atomic Density', '$\\rho_p = \\frac{\\text{atoms centered on plane}}{\\text{area of plane}}$', 'SC: $\\rho_{100}:\\rho_{110}:\\rho_{111} = 1 : \\tfrac{1}{\\sqrt{2}} : \\tfrac{1}{\\sqrt{3}}$')),
  span(6, F('Angle Between Cubic Planes', '$\\cos\\theta = \\frac{h_1 h_2 + k_1 k_2 + l_1 l_2}{\\sqrt{h_1^2+k_1^2+l_1^2}\\sqrt{h_2^2+k_2^2+l_2^2}}$', 'Perpendicular $\\iff h_1h_2+k_1k_2+l_1l_2 = 0$')),
  span(6, F('Reciprocal Lattice Vectors', '$\\vec{b}_1 = 2\\pi\\frac{\\vec{a}_2\\times\\vec{a}_3}{\\vec{a}_1\\cdot(\\vec{a}_2\\times\\vec{a}_3)}$', 'Cyclic for $\\vec{b}_2,\\vec{b}_3$; $\\vec{a}_i\\cdot\\vec{b}_j = 2\\pi\\delta_{ij}$')),
)}

${T(['Direct Lattice', 'Reciprocal Lattice', 'Brillouin Zone Shape', 'Key Relation'], [
  ['Simple Cubic (SC)', 'Simple Cubic (SC)', 'Cube (side $2\\pi/a$)', '$V_b = (2\\pi)^3 / V_a$'],
  ['BCC', 'FCC', 'Rhombic dodecahedron', '$|\\vec{G}_{hkl}| = \\frac{2\\pi}{d_{hkl}}$'],
  ['FCC', 'BCC', 'Truncated octahedron', '$\\vec{G}_{hkl} \\perp (hkl)$ plane'],
])}

<h3 data-sec="3. Bragg's Law &amp; X-Ray Diffraction (XRD)">3. Bragg's Law &amp; X-Ray Diffraction (XRD)</h3>
${C('X-rays have wavelengths comparable to interatomic spacings ($\\lambda \\sim 0.5\\text{–}2\,\\text{\\AA}$). Constructive interference occurs when the path difference $2d\\sin\\theta$ between waves reflected from successive $(hkl)$ planes equals an integer multiple of $\\lambda$.')}

<div style="margin:10px 0">
<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;background:#fafbfc;border:1px solid #e2e8f0;border-radius:8px">
  <!-- Crystal planes -->
  <line x1="90" y1="68" x2="590" y2="68" stroke="#64748b" stroke-width="1.5"/>
  <line x1="90" y1="114" x2="590" y2="114" stroke="#64748b" stroke-width="1.5"/>
  <circle cx="150" cy="68" r="4" fill="#1e293b"/><circle cx="250" cy="68" r="4" fill="#1e293b"/>
  <circle cx="340" cy="68" r="4" fill="#1e293b"/><circle cx="430" cy="68" r="4" fill="#1e293b"/>
  <circle cx="530" cy="68" r="4" fill="#1e293b"/>
  <circle cx="150" cy="114" r="4" fill="#1e293b"/><circle cx="250" cy="114" r="4" fill="#1e293b"/>
  <circle cx="340" cy="114" r="4" fill="#1e293b"/><circle cx="430" cy="114" r="4" fill="#1e293b"/>
  <circle cx="530" cy="114" r="4" fill="#1e293b"/>
  <!-- Incident rays -->
  <line x1="170" y1="14" x2="340" y2="68" stroke="#2563eb" stroke-width="2"/>
  <line x1="170" y1="60" x2="340" y2="114" stroke="#2563eb" stroke-width="2"/>
  <!-- Reflected rays -->
  <line x1="340" y1="68" x2="510" y2="14" stroke="#dc2626" stroke-width="2"/>
  <line x1="340" y1="114" x2="510" y2="60" stroke="#dc2626" stroke-width="2"/>
  <!-- d spacing arrow -->
  <line x1="115" y1="68" x2="115" y2="114" stroke="#0f172a" stroke-width="1.3"/>
  <text x="103" y="95" font-size="11" font-weight="700" fill="#0f172a">d</text>
  <!-- Labels -->
  <text x="275" y="61" font-size="10" fill="#1d4ed8">θ</text>
  <text x="395" y="61" font-size="10" fill="#b91c1c">θ</text>
  <text x="340" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Path difference = 2d sinθ = nλ  (Constructive interference)</text>
  <text x="155" y="20" text-anchor="end" font-size="10" fill="#2563eb">Incident X-ray</text>
  <text x="520" y="20" font-size="10" fill="#dc2626">Diffracted beam</text>
</svg>
</div>

${bento(
  span(6, F('Bragg’s Law', '$2d_{hkl}\\sin\\theta = n\\lambda$', '$\\sin\\theta \\le 1 \\implies d_{\\min} = n\\lambda/2$')),
  span(6, F('Laue Condition', '$\\Delta\\vec{k} = \\vec{k}\\prime - \\vec{k} = \\vec{G}_{hkl}$', 'Equivalent to $2\\vec{k}\\cdot\\vec{G} + G^2 = 0$')),
  span(12, F('Geometric Structure Factor', '$S_{hkl} = \\sum_j f_j \\exp\\!\\big[2\\pi i (h x_j + k y_j + l z_j)\\big]$', 'Peak observed only when $S_{hkl} \\neq 0$')),
)}

${T(['Cubic Lattice', 'Selection Rule for $S_{hkl} \\neq 0$', 'Allowed $h^2+k^2+l^2$ Values', 'First 3 Observed Planes'], [
  ['SC', 'All $(hkl)$ allowed', '1, 2, 3, 4, 5, 6, 8, ... (no 7, 15)', '(100), (110), (111)'],
  ['BCC', '$h + k + l =$ <strong>even</strong>', '2, 4, 6, 8, 10, 12, 14, ...', '(110), (200), (211)'],
  ['FCC', '$h, k, l$ <strong>all even or all odd</strong>', '3, 4, 8, 11, 12, 16, 19, ...', '(111), (200), (220)'],
  ['Diamond', 'FCC + $(h+k+l = 4n$ or odd$)$', '3, 8, 11, 16, 19, 24, ...', '(111), (220), (311)'],
])}

${trap('Always check whether a question asks for the <strong>Bragg angle $\\theta$</strong> or the <strong>scattering/diffraction angle $2\\theta$</strong>. Also note: for <strong>minimum $d$</strong> observable in $n$-th order, set $\\sin\\theta = 1 \\implies d_{\\min} = n\\lambda/2$.')}

<h3 data-sec="4. Free Electron Theory &amp; Fermi Gas">4. Free Electron Theory &amp; Fermi Gas</h3>
${C('The classical <strong>Drude model</strong> treats conduction electrons as a classical ideal gas with relaxation time $\\tau$ between collisions. It explains Ohm’s law and the Wiedemann-Franz law but fails on specific heat ($C_V = \\frac{3}{2}Nk_B$ predicted vs $\\propto T$ observed). The quantum <strong>Sommerfeld free electron model</strong> applies Pauli exclusion and Fermi-Dirac statistics.')}

${bento(
  span(6, F('Drude Conductivity', '$\\sigma = \\frac{n e^2 \\tau}{m}$', 'Drift velocity $v_d = -e\\tau E/m$')),
  span(6, F('Wiedemann-Franz Law', '$\\frac{\\kappa}{\\sigma T} = L = \\frac{\\pi^2}{3}\\left(\\frac{k_B}{e}\\right)^2$', '$L \\approx 2.44 \\times 10^{-8}\\,\\text{W}\\cdot\\Omega\\cdot\\text{K}^{-2}$')),
  span(6, F('3D Fermi Energy', '$E_F = \\frac{\\hbar^2}{2m}(3\\pi^2 n)^{2/3}$', 'Depends only on electron density $n = N/V$')),
  span(6, F('3D Density of States', '$g(E) = \\frac{V}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2} E^{1/2}$', 'In 2D: $g(E) = \\text{const}$; 1D: $\\propto E^{-1/2}$')),
  span(6, F('Fermi-Dirac Distribution', '$f(E) = \\frac{1}{\\exp\\!\\big((E-E_F)/k_B T\\big) + 1}$', 'At $E = E_F$: $f(E_F) = 1/2$ for all $T>0$')),
  span(6, F('Electronic Specific Heat', '$C_{el} = \\gamma T = \\frac{\\pi^2}{2} N k_B \\frac{T}{T_F}$', 'Total at low $T$: $C_V = \\gamma T + \\beta T^3$')),
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;background:#fafbfc;border:1px solid #e2e8f0;border-radius:8px">
  <!-- Left: Fermi-Dirac f(E) -->
  <g transform="translate(45,15)">
    <line x1="20" y1="105" x2="250" y2="105" stroke="#334155" stroke-width="1.4"/>
    <line x1="20" y1="105" x2="20" y2="10" stroke="#334155" stroke-width="1.4"/>
    <text x="12" y="22" font-size="10" fill="#334155">1</text>
    <text x="6" y="63" font-size="9" fill="#334155">0.5</text>
    <text x="135" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Fermi-Dirac f(E) vs E</text>
    <text x="135" y="102" font-size="9" fill="#64748b"></text>
    <!-- T = 0 step -->
    <polyline points="20,20 130,20 130,105 245,105" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <!-- T > 0 smooth -->
    <path d="M 20,20 L 85,21 Q 115,24 130,62.5 Q 145,101 175,104 L 245,105" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,2"/>
    <line x1="130" y1="105" x2="130" y2="18" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
    <text x="130" y="114" text-anchor="middle" font-size="9" fill="#334155">E_F</text>
    <text x="180" y="34" font-size="9" fill="#2563eb">T = 0 K</text>
    <text x="180" y="48" font-size="9" fill="#dc2626">T &gt; 0 K</text>
  </g>
  <!-- Right: 3D DOS g(E) -->
  <g transform="translate(385,15)">
    <line x1="20" y1="105" x2="250" y2="105" stroke="#334155" stroke-width="1.4"/>
    <line x1="20" y1="105" x2="20" y2="10" stroke="#334155" stroke-width="1.4"/>
    <path d="M 20,105 Q 60,40 160,22 L 220,15" fill="none" stroke="#16a34a" stroke-width="2"/>
    <path d="M 20,105 Q 60,40 130,27 L 130,105 Z" fill="rgba(22,163,74,0.18)"/>
    <line x1="130" y1="105" x2="130" y2="27" stroke="#15803d" stroke-width="1.2" stroke-dasharray="3,2"/>
    <text x="130" y="114" text-anchor="middle" font-size="9" fill="#334155">E_F</text>
    <text x="135" y="125" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">3D DOS g(E) ∝ √E</text>
    <text x="80" y="88" font-size="9" fill="#14532d">Occupied</text>
    <text x="80" y="99" font-size="8" fill="#15803d">(T = 0 K)</text>
  </g>
</svg>
</div>

<h3 data-sec="5. Band Theory, Kronig-Penney &amp; Semiconductors">5. Band Theory, Kronig-Penney &amp; Semiconductors</h3>
${C('By <strong>Bloch’s theorem</strong>, an electron in a periodic potential $V(x+a)=V(x)$ has wavefunction $\\psi_k(x) = u_k(x)e^{ikx}$ where $u_k(x+a)=u_k(x)$. The <strong>Kronig-Penney model</strong> approximates $V(x)$ as periodic delta-function barriers, yielding allowed energy bands separated by forbidden gaps at Brillouin zone boundaries $k = n\\pi/a$.')}

${bento(
  span(6, F('Effective Mass', '$m^* = \\hbar^2 \\left(\\frac{d^2 E}{dk^2}\\right)^{-1}$', 'Negative near band top $\\implies$ hole behavior')),
  span(6, F('Mass-Action Law', '$n \\cdot p = n_i^2 = N_c N_v e^{-E_g / k_B T}$', 'Valid in thermal equilibrium (doped or pure)')),
  span(6, F('n-type / p-type Majority', '$n \\approx N_D, \\quad p \\approx n_i^2 / N_D$', 'For complete ionization, $N_D \\gg n_i$')),
  span(6, F('Intrinsic Fermi Level', '$E_i = \\frac{E_c + E_v}{2} + \\frac{3}{4}k_B T \\ln\\!\\left(\\frac{m_h^*}{m_e^*}\\right)$', 'At $T=0$ or $m_e^*=m_h^*$: mid-gap')),
)}

${VS('n-type vs p-type Semiconductors', [
  ['Dopant Group', 'Group 15 (Pentavalent): P, As, Sb', 'Group 13 (Trivalent): B, Al, Ga, In'],
  ['Charge Carriers', 'Majority: electrons ($n$); Minority: holes ($p$)', 'Majority: holes ($p$); Minority: electrons ($n$)'],
  ['Fermi Level Shift', 'Shifts upward toward $E_c$ (donor level)', 'Shifts downward toward $E_v$ (acceptor level)'],
])}

<h3 data-sec="6. Superconductivity &amp; Meissner Effect">6. Superconductivity &amp; Meissner Effect</h3>
${C('Below a critical temperature $T_c$, a superconductor exhibits zero DC electrical resistance and expels magnetic flux from its interior — the <strong>Meissner effect</strong> ($B = 0 \\implies \\chi = -1$, perfect diamagnetism). The <strong>BCS theory</strong> explains conventional superconductivity via phonon-mediated <strong>Cooper pairs</strong> (net spin 0, boson-like) separated by an energy gap $2\\Delta(0) \\approx 3.52\\,k_B T_c$.')}

<div style="margin:10px 0">
<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;background:#fafbfc;border:1px solid #e2e8f0;border-radius:8px">
  <!-- Left: E-k Band gap -->
  <g transform="translate(45,12)">
    <line x1="10" y1="95" x2="210" y2="95" stroke="#334155" stroke-width="1.2"/>
    <line x1="110" y1="95" x2="110" y2="10" stroke="#334155" stroke-width="1.2"/>
    <path d="M 30,22 Q 110,60 190,22" fill="none" stroke="#2563eb" stroke-width="2"/>
    <path d="M 30,85 Q 110,50 190,85" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="115" y="48" font-size="9" font-weight="700" fill="#7c3aed">E_g</text>
    <text x="110" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">E–k Band Gap &amp; m*</text>
    <text x="200" y="25" font-size="8" fill="#2563eb">CB</text>
    <text x="200" y="88" font-size="8" fill="#dc2626">VB</text>
  </g>
  <!-- Right: Meissner effect -->
  <g transform="translate(380,12)">
    <!-- Normal T > Tc -->
    <circle cx="55" cy="52" r="24" fill="#e2e8f0" stroke="#64748b" stroke-width="1.3"/>
    <line x1="10" y1="40" x2="100" y2="40" stroke="#2563eb" stroke-width="1.2"/>
    <line x1="10" y1="52" x2="100" y2="52" stroke="#2563eb" stroke-width="1.2"/>
    <line x1="10" y1="64" x2="100" y2="64" stroke="#2563eb" stroke-width="1.2"/>
    <text x="55" y="95" text-anchor="middle" font-size="9" fill="#334155">T &gt; T_c (Normal)</text>
    <!-- SC T < Tc -->
    <circle cx="185" cy="52" r="24" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
    <path d="M 135,40 Q 185,18 235,40" fill="none" stroke="#dc2626" stroke-width="1.4"/>
    <path d="M 135,64 Q 185,86 235,64" fill="none" stroke="#dc2626" stroke-width="1.4"/>
    <text x="185" y="55" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">B = 0</text>
    <text x="185" y="95" text-anchor="middle" font-size="9" fill="#1e3a8a">T &lt; T_c (Meissner)</text>
    <text x="120" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Meissner Flux Expulsion</text>
  </g>
</svg>
</div>

${bento(
  span(6, F('Critical Magnetic Field', '$H_c(T) = H_c(0)\\left[1 - \\left(\\frac{T}{T_c}\\right)^2\\right]$', 'Above $H_c$, superconductivity is destroyed')),
  span(6, F('Isotope Effect', '$T_c \\propto M^{-1/2}$', 'Key experimental proof of electron-phonon coupling')),
  span(6, F('London Penetration Depth', '$B(x) = B_0\\, e^{-x/\\lambda_L}$', '$\\lambda_L(T) = \\lambda_L(0)[1-(T/T_c)^4]^{-1/2}$')),
  span(6, F('BCS Energy Gap (T=0)', '$2\\Delta(0) \\approx 3.52\\,k_B T_c$', 'Flux quantum: $\\Phi_0 = \\frac{h}{2e} \\approx 2.07\\times 10^{-15}\\,\\text{Wb}$')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. First-Order Bragg Angle — SC (JAM PH 2026 Q49)', 'The first-order Bragg peak for the (100) plane of a simple cubic crystal is measured using X-rays of wavelength $\\lambda = 1\,\\text{\\AA}$. If $a = 5\,\\text{\\AA}$, find the Bragg angle $\\theta$ in degrees.', '$d_{100} = \\frac{a}{\\sqrt{1^2+0^2+0^2}} = 5\,\\text{\\AA}$. From $2d\\sin\\theta = n\\lambda$ with $n=1$: $\\sin\\theta = \\frac{1}{2(5)} = 0.1 \\implies \\theta = \\arcsin(0.1) = \\mathbf{5.74^\\circ}$ (accepted range $5.55\\text{–}5.95^\\circ$).')}
${ex('2. Orthorhombic Interplanar Spacing (JAM PH 2025 Q59)', 'In an orthorhombic crystal, $a = 3.0\,\\text{\\AA}$, $b = 3.2\,\\text{\\AA}$, $c = 4.0\,\\text{\\AA}$. Find $d_{101}$.', '$\\frac{1}{d_{101}^2} = \\frac{1^2}{3.0^2} + \\frac{0^2}{3.2^2} + \\frac{1^2}{4.0^2} = \\frac{1}{9} + \\frac{1}{16} = \\frac{25}{144} \\implies d_{101} = \\frac{12}{5} = \\mathbf{2.4\,\\text{\\AA}}$.')}
${ex('3. 2D Hexagonal Packing Fraction (JAM PH 2025 Q50)', 'Find the packing fraction of a 2D hexagonal lattice of side $2r$ with atoms of radius $r$ at each vertex and at the center.', 'A regular hexagon of side $2r$ has area $A = \\frac{3\\sqrt{3}}{2}(2r)^2 = 6\\sqrt{3}\,r^2$. Atoms inside: $1\\text{ (center)} + 6\\times\\frac{1}{3}\\text{ (vertices)} = 3$. Therefore $\\eta = \\frac{3\\pi r^2}{6\\sqrt{3}\,r^2} = \\frac{\\pi}{2\\sqrt{3}} = \\mathbf{0.91}$ (accepted $0.89\\text{–}0.93$).')}
${ex('4. Planar Atomic Density Ratio in SC (JAM PH 2025 Q49)', 'Find the ratio of atomic density on the (111) plane to the (110) plane in a simple cubic (SC) lattice.', 'In SC, $\\rho_{111} = \\frac{1/2}{\\frac{\\sqrt{3}}{2}a^2} = \\frac{1}{\\sqrt{3}a^2}$ and $\\rho_{110} = \\frac{1}{\\sqrt{2}a^2}$. Thus $\\frac{\\rho_{111}}{\\rho_{110}} = \\frac{\\sqrt{2}}{\\sqrt{3}} = \\sqrt{\\frac{2}{3}} \\approx \\mathbf{0.82}$ (accepted $0.80\\text{–}0.84$).')}
${ex('5. Smallest Observable Interplanar Spacing (JAM PH 2024 Q51)', 'For a simple cubic crystal, find the smallest $d$ that can be determined from the 2nd-order diffraction peak using $\\lambda = 1.32\,\\text{\\AA}$.', 'From $2d\\sin\\theta = n\\lambda$ with $n = 2$ and max $\\sin\\theta = 1$: $d_{\\min} = \\frac{2(1.32)}{2} = \\mathbf{1.32\,\\text{\\AA}}$.')}
${ex('6. Equilibrium Hole Density in n-type Si (JAM PH 2026 Q02)', 'An n-type Si sample has fully ionized donor density $N_D = 10^{17}\,\\text{cm}^{-3}$ and $n_i = 1.5 \\times 10^{10}\,\\text{cm}^{-3}$. Find the equilibrium hole concentration $p$.', 'Since $N_D \\gg n_i$, $n \\approx N_D = 10^{17}\,\\text{cm}^{-3}$. By the mass-action law, $p = \\frac{n_i^2}{n} = \\frac{(1.5\\times 10^{10})^2}{10^{17}} = \\mathbf{2.25 \\times 10^3\,\\text{cm}^{-3}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the JAM PH exam', [
  'Memorize SC ($Z=1$, APF 0.524), BCC ($Z=2$, APF 0.680), FCC ($Z=4$, APF 0.740), HCP (prim. basis = 2, $c/a = \\sqrt{8/3}$), and NaCl (8 ions/cell).',
  'Always verify XRD extinction rules: SC (all), BCC ($h+k+l$ even), FCC (all even or all odd).',
  'Distinguish Bragg angle $\\theta$ from diffraction angle $2\\theta$ in every numerical.',
  'Check 3D vs 2D density of states scaling ($E^{1/2}$ in 3D, constant in 2D, $E^{-1/2}$ in 1D) and $E_F \\propto n^{2/3}$ in 3D.',
  'Use mass-action law $np = n_i^2$ for equilibrium minority carrier density in doped semiconductors.',
  'Remember Meissner effect ($\chi = -1$), $H_c(T)$ parabolic law, isotope effect $T_c \\propto M^{-1/2}$, and BCS gap $2\\Delta(0) = 3.52\\,k_B T_c$.',
])}
{{CTA}}`
