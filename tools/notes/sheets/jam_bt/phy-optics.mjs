import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM BT revision sheet for Geometrical & Wave Optics: mirrors, refraction, TIR, lenses, prisms, optical instruments, YDSE, diffraction, resolution, and polarization.',
  refs: ['NCERT Class XII Physics (Ch. 9 & 10)', 'IIT JAM BT Official PYQs (2016–2026)'],
  scope: 'Reflection, spherical mirrors, refraction, apparent depth, TIR, thin lenses, lens power, prisms, dispersion, microscope & telescope, wave nature, YDSE, thin films, diffraction, Rayleigh criterion, Brewster & Malus laws.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '11 tagged (2016–2026): 5 NAT, 4 MCQ, 2 MSQ'],
  ['Weightage', 'Geometrical Optics 8 PYQs (73%) · Wave Optics 3 PYQs (27%)'],
  ['Focus', 'Mirror/lens sign convention, lens power, apparent depth, YDSE fringe separation'],
  ['Traps', 'Negative sign in lens/mirror formula, D vs f sign, unit conversions (mm/nm to cm/m)'],
])}

${MAP(
  'Big-Picture Concept Map: Optics (IIT JAM BT)',
  `<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Optics concept map">
    <defs>
      <marker id="jbo-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="270" y="10" width="140" height="32" rx="7" fill="#1e293b"/>
    <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">OPTICS</text>

    <line x1="305" y1="42" x2="170" y2="66" stroke="#475569" stroke-width="1.6" marker-end="url(#jbo-arr)"/>
    <line x1="375" y1="42" x2="510" y2="66" stroke="#475569" stroke-width="1.6" marker-end="url(#jbo-arr)"/>

    <rect x="35" y="68" width="270" height="28" rx="6" fill="#0f766e"/>
    <text x="170" y="86" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Geometrical (Ray) Optics — 8 PYQs</text>

    <rect x="375" y="68" width="270" height="28" rx="6" fill="#2563eb"/>
    <text x="510" y="86" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Wave Optics — 3 PYQs</text>

    <rect x="16" y="106" width="76" height="26" rx="5" fill="#ccfbf1" stroke="#0f766e"/>
    <text x="54" y="123" text-anchor="middle" fill="#134e4a" font-size="9.5" font-weight="600">Mirrors</text>

    <rect x="100" y="106" width="90" height="26" rx="5" fill="#ccfbf1" stroke="#0f766e"/>
    <text x="145" y="123" text-anchor="middle" fill="#134e4a" font-size="9.5" font-weight="600">Refraction / TIR</text>

    <rect x="198" y="106" width="66" height="26" rx="5" fill="#ccfbf1" stroke="#0f766e"/>
    <text x="231" y="123" text-anchor="middle" fill="#134e4a" font-size="9.5" font-weight="600">Lenses</text>

    <rect x="272" y="106" width="76" height="26" rx="5" fill="#ccfbf1" stroke="#0f766e"/>
    <text x="310" y="123" text-anchor="middle" fill="#134e4a" font-size="9.5" font-weight="600">Prisms &amp; Inst.</text>

    <rect x="375" y="106" width="92" height="26" rx="5" fill="#dbeafe" stroke="#2563eb"/>
    <text x="421" y="123" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">Interference</text>

    <rect x="475" y="106" width="84" height="26" rx="5" fill="#dbeafe" stroke="#2563eb"/>
    <text x="517" y="123" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">Diffraction</text>

    <rect x="567" y="106" width="96" height="26" rx="5" fill="#dbeafe" stroke="#2563eb"/>
    <text x="615" y="123" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">Polarization</text>
  </svg>`,
  'Geometrical optics accounts for ~73% of JAM BT optics PYQs; wave optics contributes high-scoring NATs on YDSE and wave speed.'
)}

<h3 data-sec="Reflection & Spherical Mirrors">1. Reflection &amp; Spherical Mirrors</h3>
${C('Light obeys the laws of reflection at every smooth surface: $\\angle i = \\angle r$, and the incident ray, reflected ray, and normal lie in the same plane. In the New Cartesian sign convention, the pole $P$ (or optical centre $O$) is the origin, distances along the direction of incident light are <strong>positive</strong>, opposite to incident light are <strong>negative</strong>, above the principal axis are positive, and below are negative.')}

${bento(
  span(6, F('Mirror Formula', '$\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}$', 'f = R/2; valid for paraxial rays')),
  span(6, F('Linear Magnification', '$m = \\frac{h_i}{h_o} = -\\frac{v}{u}$', 'm < 0 real & inverted; m > 0 virtual & erect')),
  span(6, F('Concave Mirror Sign', '$f < 0,\\; R < 0$', 'Converging; forms real or virtual image')),
  span(6, F('Convex Mirror Sign', '$f > 0,\\; R > 0$', 'Diverging; always virtual, erect, diminished')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concave mirror and concave lens ray diagrams">
  <defs>
    <marker id="jbo-ray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jbo-blu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <!-- Left panel: Concave Mirror -->
  <rect x="6" y="6" width="328" height="173" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="170" y="24" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Concave Mirror (u = 18 cm, f = 12 cm, R = 24 cm)</text>
  <line x1="20" y1="98" x2="318" y2="98" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <!-- Mirror arc -->
  <path d="M 275 40 Q 296 98 275 156" fill="none" stroke="#0f766e" stroke-width="3"/>
  <text x="289" y="102" fill="#0f766e" font-size="10" font-weight="700">P</text>
  <!-- F and C -->
  <circle cx="215" cy="98" r="2.8" fill="#0f766e"/>
  <text x="215" y="113" text-anchor="middle" fill="#0f766e" font-size="10" font-weight="700">F</text>
  <circle cx="155" cy="98" r="2.8" fill="#0f766e"/>
  <text x="155" y="113" text-anchor="middle" fill="#0f766e" font-size="10" font-weight="700">C</text>
  <!-- Object at u = 18 cm (between C and F) -->
  <line x1="185" y1="98" x2="185" y2="68" stroke="#1e293b" stroke-width="2.5"/>
  <polygon points="185,63 181,71 189,71" fill="#1e293b"/>
  <text x="185" y="57" text-anchor="middle" fill="#1e293b" font-size="9.5">Obj</text>
  <!-- Real inverted magnified image beyond C -->
  <line x1="78" y1="98" x2="78" y2="152" stroke="#dc2626" stroke-width="2.5"/>
  <polygon points="78,158 74,150 82,150" fill="#dc2626"/>
  <text x="78" y="170" text-anchor="middle" fill="#dc2626" font-size="9.5">Img (m = -2)</text>
  <!-- Parallel ray -> through F -->
  <polyline points="185,68 282,68 78,152" fill="none" stroke="#dc2626" stroke-width="1.3" marker-end="url(#jbo-ray)"/>
  <!-- Ray through F -> parallel -->
  <polyline points="185,68 247,128 78,152" fill="none" stroke="#2563eb" stroke-width="1.2" opacity="0.8"/>

  <!-- Right panel: Concave Lens -->
  <rect x="346" y="6" width="328" height="173" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="24" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Concave Lens (Object at F: v = -f/2)</text>
  <line x1="360" y1="98" x2="660" y2="98" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <!-- Diverging lens -->
  <path d="M 548 40 Q 558 98 548 156 L 564 156 Q 554 98 564 40 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="556" y="168" text-anchor="middle" fill="#2563eb" font-size="10" font-weight="700">O</text>
  <!-- Focus F on left -->
  <circle cx="456" cy="98" r="2.8" fill="#2563eb"/>
  <text x="456" y="114" text-anchor="middle" fill="#2563eb" font-size="10" font-weight="700">F (-10)</text>
  <!-- Object at F -->
  <line x1="456" y1="98" x2="456" y2="62" stroke="#1e293b" stroke-width="2.5"/>
  <polygon points="456,56 452,64 460,64" fill="#1e293b"/>
  <text x="456" y="50" text-anchor="middle" fill="#1e293b" font-size="9.5">Obj</text>
  <!-- Virtual image at -f/2 = -5 cm -->
  <line x1="506" y1="98" x2="506" y2="80" stroke="#dc2626" stroke-width="2.3"/>
  <polygon points="506,75 502,82 510,82" fill="#dc2626"/>
  <text x="506" y="128" text-anchor="middle" fill="#dc2626" font-size="9.5">Img (-5)</text>
  <!-- Ray parallel to axis, diverges from F -->
  <line x1="456" y1="62" x2="556" y2="62" stroke="#dc2626" stroke-width="1.3"/>
  <line x1="556" y1="62" x2="640" y2="34" stroke="#dc2626" stroke-width="1.3" marker-end="url(#jbo-ray)"/>
  <line x1="556" y1="62" x2="456" y2="98" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 3"/>
  <!-- Ray through optical center O -->
  <line x1="456" y1="62" x2="640" y2="128" stroke="#2563eb" stroke-width="1.2" marker-end="url(#jbo-blu)"/>
</svg>
</div>

${T(
  ['Object Position (Concave Mirror)', 'Image Position', 'Nature &amp; Size', 'Magnification $m$'],
  [
    ['At infinity ($u = -\\infty$)', 'At $F$', 'Real, inverted, point-sized', '$|m| \\ll 1$'],
    ['Beyond $C$ ($|u| > 2|f|$)', 'Between $F$ and $C$', 'Real, inverted, diminished', '$-1 < m < 0$'],
    ['At $C$ ($u = -2|f|$)', 'At $C$', 'Real, inverted, same size', '$m = -1$'],
    ['Between $F$ and $C$', 'Beyond $C$', 'Real, inverted, magnified', '$m < -1$'],
    ['At $F$ ($u = -|f|$)', 'At infinity', 'Real, inverted, highly magnified', '$|m| \\to \\infty$'],
    ['Between $P$ and $F$', 'Behind mirror', 'Virtual, erect, magnified', '$m > +1$'],
  ]
)}

${key('For a spherical mirror, if the image is real, inverted, and magnified by factor $n$, then $m = -n \\Rightarrow v = -nu$ (actually $v = n u$ since both $u,v < 0$). Use $\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}$ directly with sign.')}
${trap('A <strong>convex mirror</strong> NEVER forms a real image for a real object. Regardless of object distance, the image is always behind the mirror, virtual, erect, and diminished ($0 < m < 1$).')}

<h3 data-sec="Refraction, Apparent Depth & Total Internal Reflection">2. Refraction, Apparent Depth &amp; TIR</h3>
${C('When light passes from medium 1 to medium 2, its <strong>frequency $\\nu$ remains unchanged</strong> while its speed $v = c/n$ and wavelength $\\lambda = \\lambda_0 / n$ change. Snell\'s law relates the angles of incidence and refraction measured from the <em>normal</em>.')}

${bento(
  span(6, F("Snell's Law", '$n_1 \\sin i = n_2 \\sin r$', 'n = c / v = λ₀ / λ')),
  span(6, F('Real & Apparent Depth', '$n = \\frac{\\text{Real depth}}{\\text{Apparent depth}} = \\frac{d}{d\'}$', 'Normal shift Δd = d(1 − 1/n)')),
  span(6, F('Critical Angle', '$\\sin i_c = \\frac{n_{\\text{rarer}}}{n_{\\text{denser}}} = \\frac{1}{n}$', 'TIR only when denser → rarer & i > i_c')),
  span(6, F('Wave Speed Relation', '$v = \\nu \\lambda$', 'Echo distance 2d = v·t')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Apparent depth and total internal reflection diagrams">
  <defs>
    <marker id="jbo-ref" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/>
    </marker>
    <marker id="jbo-tir" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>

  <!-- Left panel: Apparent depth -->
  <rect x="6" y="6" width="328" height="173" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="170" y="24" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Real vs Apparent Depth (n = d / d')</text>
  <rect x="30" y="72" width="280" height="92" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="275" y="64" fill="#475569" font-size="9.5">Air (n = 1)</text>
  <text x="275" y="156" fill="#0369a1" font-size="9.5">Liquid (n)</text>
  <!-- Object O at bottom -->
  <circle cx="110" cy="154" r="3.5" fill="#1e293b"/>
  <text x="95" y="158" text-anchor="end" fill="#1e293b" font-size="9.5" font-weight="700">O</text>
  <!-- Apparent image O' -->
  <circle cx="110" cy="116" r="3.5" fill="#dc2626"/>
  <text x="95" y="120" text-anchor="end" fill="#dc2626" font-size="9.5" font-weight="700">O'</text>
  <!-- Normal ray -->
  <line x1="110" y1="154" x2="110" y2="38" stroke="#0f766e" stroke-width="1.3" marker-end="url(#jbo-ref)"/>
  <!-- Oblique ray -->
  <line x1="110" y1="154" x2="165" y2="72" stroke="#0f766e" stroke-width="1.4"/>
  <line x1="165" y1="72" x2="215" y2="34" stroke="#0f766e" stroke-width="1.4" marker-end="url(#jbo-ref)"/>
  <line x1="110" y1="116" x2="165" y2="72" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 3"/>
  <!-- Depth brackets -->
  <line x1="56" y1="72" x2="56" y2="154" stroke="#1e293b" stroke-width="1"/>
  <text x="50" y="118" text-anchor="end" fill="#1e293b" font-size="9.5">d</text>
  <line x1="76" y1="72" x2="76" y2="116" stroke="#dc2626" stroke-width="1"/>
  <text x="72" y="96" text-anchor="end" fill="#dc2626" font-size="9.5">d'</text>

  <!-- Right panel: Critical angle & TIR -->
  <rect x="346" y="6" width="328" height="173" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="24" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Critical Angle &amp; Total Internal Reflection</text>
  <rect x="366" y="92" width="288" height="72" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="640" y="84" text-anchor="end" fill="#475569" font-size="9.5">Rarer (n₂)</text>
  <text x="640" y="156" text-anchor="end" fill="#0369a1" font-size="9.5">Denser (n₁ &gt; n₂)</text>
  <!-- Normal -->
  <line x1="510" y1="36" x2="510" y2="162" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
  <!-- Grazing ray (i = ic) -->
  <line x1="452" y1="158" x2="510" y2="92" stroke="#0f766e" stroke-width="1.4"/>
  <line x1="510" y1="92" x2="625" y2="92" stroke="#0f766e" stroke-width="1.6" marker-end="url(#jbo-ref)"/>
  <text x="488" y="128" fill="#0f766e" font-size="9.5" font-weight="700">i_c</text>
  <!-- TIR ray (i > ic) -->
  <line x1="418" y1="152" x2="510" y2="92" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="510" y1="92" x2="602" y2="152" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jbo-tir)"/>
  <text x="588" y="130" fill="#dc2626" font-size="9.5" font-weight="700">TIR</text>
</svg>
</div>

${NCERT('Frequency is a characteristic of the source and does NOT change when light enters a different medium; only speed and wavelength change in proportion to $1/n$. (Directly tested in JAM BT 2019 Q25!)')}

<h3 data-sec="Thin Lenses & Lens Combinations">3. Thin Lenses &amp; Power</h3>
${C('For a thin lens in air, rays refract at both spherical surfaces. The lens maker\'s formula links focal length to the refractive index of the glass relative to the surrounding medium and the two radii of curvature $R_1, R_2$.')}

${bento(
  span(6, F('Thin Lens Formula', '$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$', 'Note MINUS sign vs mirror formula!')),
  span(6, F('Lens Magnification', '$m = \\frac{h_i}{h_o} = +\\frac{v}{u}$', 'Note PLUS sign vs mirror formula!')),
  span(12, F("Lens Maker's Formula", '$\\frac{1}{f} = \\left(\\frac{n_2}{n_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$', 'Immersion in liquid with n₁ > n₂ flips converging ↔ diverging')),
  span(6, F('Power of a Lens', '$P = \\frac{1}{f\\,(\\text{m})} = \\frac{100}{f\\,(\\text{cm})}$', 'Unit: dioptre (D = m⁻¹); P < 0 concave')),
  span(6, F('Lenses in Contact', '$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2},\\quad P = P_1 + P_2$', 'Separated by d: 1/F = 1/f₁ + 1/f₂ − d/(f₁f₂)')),
)}

${VS(
  'Mirror vs Lens Sign Traps',
  ['Mirror formula: $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$', 'Mirror magnification: $m = -v/u$', 'Concave mirror: converging ($f < 0$)'],
  ['Lens formula: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$', 'Lens magnification: $m = +v/u$', 'Concave lens: diverging ($f < 0$)']
)}

${key('Corrective lenses: <strong>Myopia (nearsightedness)</strong> requires a <strong>concave (diverging) lens</strong> with $P < 0$ (e.g., $-2.0\\text{ D} \\Rightarrow f = -50\\text{ cm}$, tested in JAM BT 2018 Q38). <strong>Hypermetropia (farsightedness)</strong> requires a <strong>convex (converging) lens</strong> with $P > 0$.')}

<h3 data-sec="Prisms, Dispersion & Optical Instruments">4. Prisms, Dispersion &amp; Optical Instruments</h3>
${C('In a triangular prism of apex angle $A$, a light ray bends toward the base. Minimum deviation $\\delta_m$ occurs when the ray travels symmetrically inside the prism ($i = e$, $r_1 = r_2 = A/2$). Because $n(\\lambda)$ decreases with wavelength (Cauchy\'s law), <strong>violet bends more than red</strong> ($\\delta_V > \\delta_R$).')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prism refraction and dispersion">
  <defs>
    <marker id="jbo-pr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="6" y="6" width="668" height="158" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Left prism: minimum deviation -->
  <polygon points="170,28 88,144 252,144" fill="#e0f2fe" stroke="#0f766e" stroke-width="2"/>
  <text x="170" y="54" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">A</text>
  <line x1="38" y1="118" x2="120" y2="96" stroke="#1e293b" stroke-width="1.6" marker-end="url(#jbo-pr)"/>
  <line x1="120" y1="96" x2="220" y2="96" stroke="#0f766e" stroke-width="1.6"/>
  <line x1="220" y1="96" x2="300" y2="118" stroke="#1e293b" stroke-width="1.6" marker-end="url(#jbo-pr)"/>
  <line x1="120" y1="96" x2="205" y2="73" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="78" y="96" fill="#1e293b" font-size="10">i</text>
  <text x="262" y="96" fill="#1e293b" font-size="10">e = i</text>
  <text x="170" y="135" text-anchor="middle" fill="#0f766e" font-size="9.5">r₁ = r₂ = A/2 (at δm)</text>

  <!-- Right prism: dispersion -->
  <polygon points="490,28 408,144 572,144" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
  <line x1="358" y1="108" x2="444" y2="92" stroke="#1e293b" stroke-width="2"/>
  <text x="380" y="88" fill="#1e293b" font-size="9.5">White</text>
  <line x1="444" y1="92" x2="532" y2="96" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="532" y1="96" x2="635" y2="108" stroke="#dc2626" stroke-width="1.8"/>
  <text x="642" y="111" fill="#dc2626" font-size="10" font-weight="700">R</text>
  <line x1="444" y1="92" x2="539" y2="106" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="539" y1="106" x2="635" y2="136" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="642" y="139" fill="#7c3aed" font-size="10" font-weight="700">V</text>
  <text x="490" y="158" text-anchor="middle" fill="#334155" font-size="9.5">δV &gt; δR (violet bends more)</text>
</svg>
</div>

${bento(
  span(6, F('Prism Minimum Deviation', '$n = \\frac{\\sin\\!\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$', 'Thin prism (small A): δ ≈ (n − 1)A')),
  span(6, F('Dispersive Power', '$\\omega = \\frac{\\delta_V - \\delta_R}{\\delta_Y} = \\frac{n_V - n_R}{n_Y - 1}$', 'Depends only on prism material')),
  span(6, F('Simple Microscope', '$M = 1 + \\frac{D}{f}$ (at $D$), $\\;\\frac{D}{f}$ (at $\\infty$)', 'D = 25 cm (least distance of distinct vision)')),
  span(6, F('Compound Microscope', '$M \\approx \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$', 'Telescope: M = f₀ / fₑ, L = f₀ + fₑ')),
)}

<h3 data-sec="Interference & Young's Double-Slit Experiment">5. Interference &amp; YDSE</h3>
${C('Two <strong>coherent sources</strong> (constant phase difference, same frequency) superpose to produce stationary interference fringes. For intensity $I_1, I_2$ with phase difference $\\phi$, the resultant intensity is $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$. For equal sources ($I_1 = I_2 = I_0$), $I = 4I_0\\cos^2(\\phi/2)$.')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Young's double slit experiment schematic">
  <rect x="6" y="6" width="668" height="168" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Slit barrier -->
  <line x1="150" y1="26" x2="150" y2="62" stroke="#1e293b" stroke-width="4"/>
  <line x1="150" y1="74" x2="150" y2="112" stroke="#1e293b" stroke-width="4"/>
  <line x1="150" y1="124" x2="150" y2="158" stroke="#1e293b" stroke-width="4"/>
  <text x="132" y="72" text-anchor="end" fill="#0f766e" font-size="10" font-weight="700">S₁</text>
  <text x="132" y="122" text-anchor="end" fill="#0f766e" font-size="10" font-weight="700">S₂</text>
  <line x1="108" y1="68" x2="108" y2="118" stroke="#0f766e" stroke-width="1"/>
  <text x="102" y="96" text-anchor="end" fill="#0f766e" font-size="10" font-weight="700">d</text>
  <!-- Center axis -->
  <line x1="150" y1="93" x2="540" y2="93" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <!-- Rays to point P -->
  <line x1="150" y1="68" x2="540" y2="48" stroke="#2563eb" stroke-width="1.4"/>
  <line x1="150" y1="118" x2="540" y2="48" stroke="#dc2626" stroke-width="1.4"/>
  <circle cx="540" cy="48" r="3" fill="#dc2626"/>
  <text x="548" y="51" fill="#dc2626" font-size="10" font-weight="700">P (y)</text>
  <!-- Screen -->
  <line x1="540" y1="26" x2="540" y2="158" stroke="#1e293b" stroke-width="3"/>
  <text x="540" y="170" text-anchor="middle" fill="#1e293b" font-size="9.5">Screen</text>
  <!-- D label -->
  <line x1="150" y1="150" x2="540" y2="150" stroke="#475569" stroke-width="1"/>
  <text x="345" y="164" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">D</text>
  <!-- Intensity curve -->
  <path d="M 556 150 Q 596 135 556 121 Q 596 107 556 93 Q 630 78 556 64 Q 596 50 556 36" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <text x="636" y="82" fill="#2563eb" font-size="9.5" font-weight="700">I(y)</text>
</svg>
</div>

${bento(
  span(6, F('Path &amp; Phase Difference', '$\\Delta x = d\\sin\\theta \\approx \\frac{dy}{D},\\quad \\phi = \\frac{2\\pi}{\\lambda}\\Delta x$', 'Bright: Δx = nλ; Dark: Δx = (n − ½)λ')),
  span(6, F('Fringe Width', '$\\beta = \\frac{\\lambda D}{d}$', 'Same for bright & dark; in liquid: β\' = β/n')),
  span(6, F('Position of n-th Bright Fringe', '$y_n = \\frac{n\\lambda D}{d}$', 'Two-λ separation: Δy = n(λ₂ − λ₁)D/d')),
  span(6, F('Thin Film Interference', '$2\\mu t \\cos r = n\\lambda$ (min, refl.)', 'Reflected light gets π phase shift at denser boundary')),
)}

<h3 data-sec="Diffraction, Resolution & Polarization">6. Diffraction, Resolution &amp; Polarization</h3>
${C('Diffraction is the bending of waves around obstacles or apertures of size comparable to $\\lambda$. Polarization proves light is a <strong>transverse electromagnetic wave</strong>; longitudinal waves (sound/ultrasound) cannot be polarized.')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single slit diffraction and Brewster polarization">
  <!-- Left panel: Single slit intensity -->
  <rect x="6" y="6" width="328" height="163" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="170" y="24" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Single-Slit Diffraction Intensity</text>
  <line x1="28" y1="138" x2="314" y2="138" stroke="#64748b" stroke-width="1"/>
  <path d="M 32 138 Q 62 126 88 138 Q 116 116 136 138 C 148 138 154 44 170 44 C 186 44 192 138 204 138 Q 224 116 252 138 Q 278 126 308 138" fill="#dbeafe" fill-opacity="0.5" stroke="#2563eb" stroke-width="2"/>
  <text x="170" y="153" text-anchor="middle" fill="#2563eb" font-size="9.5" font-weight="700">Central max width = 2λD / a</text>
  <text x="132" y="153" text-anchor="end" fill="#475569" font-size="8.5">-λD/a</text>
  <text x="210" y="153" fill="#475569" font-size="8.5">+λD/a</text>

  <!-- Right panel: Brewster's law -->
  <rect x="346" y="6" width="328" height="163" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="24" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Brewster's Law (tan θp = n₂ / n₁)</text>
  <rect x="366" y="92" width="288" height="62" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>
  <line x1="510" y1="36" x2="510" y2="152" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="422" y1="38" x2="510" y2="92" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="510" y1="92" x2="598" y2="38" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="510" y1="92" x2="554" y2="150" stroke="#0f766e" stroke-width="1.6"/>
  <text x="580" y="66" fill="#dc2626" font-size="9" font-weight="700">Polarized</text>
  <text x="536" y="98" fill="#334155" font-size="9.5" font-weight="700">90°</text>
  <text x="486" y="62" fill="#1e293b" font-size="9.5">θp</text>
</svg>
</div>

${bento(
  span(6, F('Single-Slit Minima', '$a\\sin\\theta = n\\lambda\\quad (n = \\pm 1, \\pm 2, \\dots)$', 'Central max width: W = 2λD / a')),
  span(6, F('Diffraction Grating', '$d\\sin\\theta = n\\lambda$', 'd = 1/N (grating element)')),
  span(6, F('Rayleigh Criterion', '$\\theta_{\\min} = \\frac{1.22\\lambda}{D}$', 'RP = D / (1.22λ); microscope RP = 2n sinθ / λ')),
  span(6, F("Malus' &amp; Brewster's Laws", '$I = I_0\\cos^2\\theta,\\quad \\tan\\theta_p = \\frac{n_2}{n_1}$', 'Unpolarized through 1 polarizer: I = I₀ / 2')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Concave Mirror Magnification &amp; R [JAM BT 2025 Q47, NAT]',
  'A candle is placed 18 cm in front of a concave mirror to generate a real, inverted and doubly magnified image. The radius of curvature of the concave mirror is ______ cm.',
  'Object distance $u = -18\\text{ cm}$. Real, inverted, doubly magnified image $\\Rightarrow m = -2 = -\\frac{v}{u} \\Rightarrow v = 2u = -36\\text{ cm}$.<br/>Mirror formula: $\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u} = \\frac{1}{-36} + \\frac{1}{-18} = -\\frac{3}{36} = -\\frac{1}{12} \\Rightarrow f = -12\\text{ cm}$.<br/>Radius of curvature: $|R| = 2|f| = \\mathbf{24\\text{ cm}}$.'
)}

${ex(
  '2. Convex Mirror Image Formation [JAM BT 2024 Q25, MCQ]',
  'An object is placed 15 cm in front of a convex mirror, which has a radius of curvature 30 cm. Find the image position and nature.',
  '$u = -15\\text{ cm}$, $f = +R/2 = +15\\text{ cm}$.<br/>$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{15} - \\left(-\\frac{1}{15}\\right) = \\frac{2}{15} \\Rightarrow v = \\mathbf{+7.5\\text{ cm}}$.<br/>Magnification $m = -\\frac{v}{u} = -\\frac{7.5}{-15} = +0.5$. Hence the image is <strong>virtual, erect, and diminished</strong> behind the mirror.'
)}

${ex(
  '3. Concave Lens Object at Principal Focus [JAM BT 2022 Q45, NAT]',
  'An object is placed at the principal focus of a concave lens of focal length 10 cm. The image will be formed at _____ cm.',
  'For a concave lens, $f = -10\\text{ cm}$ and $u = -10\\text{ cm}$.<br/>$\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = \\frac{1}{-10} + \\frac{1}{-10} = -\\frac{2}{10} = -\\frac{1}{5} \\Rightarrow v = \\mathbf{-5.0\\text{ cm}}$ (between optical centre and focus on the same side).'
)}

${ex(
  '4. Real Depth to Apparent Depth [JAM BT 2019 Q47, NAT]',
  'The refractive index of a liquid relative to air is 1.5. Calculate the ratio of the real depth to the apparent depth when the liquid is taken in a beaker.',
  '$n = \\frac{\\text{Real depth}}{\\text{Apparent depth}} = \\mathbf{1.5}$.'
)}

${ex(
  '5. Ultrasound Echo &amp; Wavelength [JAM BT 2018 Q57, NAT]',
  'An ultrasound signal of frequency 50 kHz is sent vertically down into a medium, reflects from a depth of 25 mm, and returns after 0.00005 s. Find its wavelength in cm.',
  'Round-trip distance $2d = 2 \\times 25\\text{ mm} = 50\\text{ mm} = 5.0\\text{ cm}$.<br/>Speed $v = \\frac{2d}{t} = \\frac{5.0\\text{ cm}}{5 \\times 10^{-5}\\text{ s}} = 10^5\\text{ cm/s}$.<br/>Wavelength $\\lambda = \\frac{v}{\\nu} = \\frac{10^5}{5 \\times 10^4} = \\mathbf{2.0\\text{ cm}}$.'
)}

${ex(
  '6. YDSE Two-Wavelength Fringe Separation [JAM BT 2016 Q46, NAT]',
  'In YDSE, $d = 0.05\\text{ mm}$, $D = 2\\text{ m}$, and the source emits $\\lambda_1 = 450\\text{ nm}$ and $\\lambda_2 = 520\\text{ nm}$. Find the separation between 2nd-order bright fringes in cm.',
  '$\\Delta y = \\frac{n(\\lambda_2 - \\lambda_1)D}{d} = \\frac{2 \\times (520 - 450) \\times 10^{-9} \\times 2}{0.05 \\times 10^{-3}} = \\frac{280 \\times 10^{-9}}{5 \\times 10^{-5}} = 5.6 \\times 10^{-3}\\text{ m} = \\mathbf{0.56\\text{ cm}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Mirrors: $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$, $m = -v/u$. Lenses: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$, $m = +v/u$.',
  'Concave mirror / concave lens: $f < 0$. Convex mirror / convex lens: $f > 0$.',
  'Power $P = 1/f(\\text{m})$ in dioptres; myopia needs negative power (concave lens).',
  'Light entering water/glass from air: <strong>frequency stays constant</strong>; $v$ and $\\lambda$ divide by $n$.',
  'YDSE: $\\beta = \\lambda D / d$; convert nm, mm, m, and cm cleanly before dividing.',
  'Single-slit central max width is $2\\lambda D/a$ (twice the fringe width of secondary maxima).',
  'Brewster\'s law: $\\tan\\theta_p = n_2/n_1$, reflected and refracted rays are at $90^\\circ$.',
  'Malus\' law: $I = I_0 \\cos^2\\theta$ (after first polarizer, unpolarized light drops to $I_0/2$).',
])}

{{CTA}}`
