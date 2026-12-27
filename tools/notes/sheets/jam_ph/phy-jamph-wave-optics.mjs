import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet for Wave Optics: interference (YDSE, thin films, Newton’s rings, Michelson), Fraunhofer & Fresnel diffraction, gratings, Rayleigh resolution, polarization, birefringence, wave plates, optical activity, and Jones calculus.',
  refs: ['Hecht, Optics (4th/5th ed.)', 'Ajoy Ghatak, Optics', 'IIT JAM Physics PYQs (2016–2026)'],
  scope: 'Interference, Coherence, Thin Films, Newton’s Rings, Michelson Interferometer, Fraunhofer Diffraction (Single/Double/N-Slit/Circular), Gratings, Resolving Power, Fresnel Zones, Polarization, Brewster & Malus Laws, Wave Plates, Optical Activity, Jones Calculus',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '38 total (19 MCQ, 6 MSQ, 13 NAT)'],
  ['Subtopic Split', 'Polarization 14 · Interference 13 · Diffraction 9 · Gratings 2'],
  ['High-Yield Focus', 'Thin films, Michelson coherence, double-slit/grating minima, wave plates, optical rotation'],
  ['Top Traps', 'π phase shift on reflection · Δx vs fringe width · missing orders · QWP vs HWP thickness · arcmin conversion'],
])}

${MAP('Big-Picture Concept Map — Wave Optics', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="wo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="34" rx="8" fill="#1e293b"/>
  <text x="340" y="32" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">WAVE OPTICS (Superposition)</text>

  <line x1="280" y1="44" x2="115" y2="72" stroke="#475569" stroke-width="1.6" marker-end="url(#wo-arr)"/>
  <line x1="340" y1="44" x2="340" y2="72" stroke="#475569" stroke-width="1.6" marker-end="url(#wo-arr)"/>
  <line x1="400" y1="44" x2="565" y2="72" stroke="#475569" stroke-width="1.6" marker-end="url(#wo-arr)"/>

  <rect x="20" y="75" width="190" height="68" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="115" y="96" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">1. Interference</text>
  <text x="115" y="114" text-anchor="middle" fill="#334155" font-size="10.5">Wavefront: YDSE, Biprism, Lloyd</text>
  <text x="115" y="130" text-anchor="middle" fill="#334155" font-size="10.5">Amplitude: Thin film, Newton, Michelson</text>

  <rect x="245" y="75" width="190" height="68" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="96" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">2. Diffraction</text>
  <text x="340" y="114" text-anchor="middle" fill="#334155" font-size="10.5">Fraunhofer: 1-slit, 2-slit, Grating</text>
  <text x="340" y="130" text-anchor="middle" fill="#334155" font-size="10.5">Airy disk · Rayleigh · Fresnel zones</text>

  <rect x="470" y="75" width="190" height="68" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="565" y="96" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">3. Polarization</text>
  <text x="565" y="114" text-anchor="middle" fill="#334155" font-size="10.5">Malus · Brewster · Retarders</text>
  <text x="565" y="130" text-anchor="middle" fill="#334155" font-size="10.5">Optical activity · Jones calculus</text>
</svg>`, 'All three pillars follow from Maxwell’s equations and the linear superposition of harmonic electromagnetic waves.')}

<h3 data-sec="1. Interference: Coherence, YDSE & Plane Waves">1. Interference: Coherence, YDSE &amp; Plane Waves</h3>
${C('Two waves interfere stably (observable fringes) only when they are <b>coherent</b>—same frequency and a constant phase difference $\\delta$ over the observation time. For intensities $I_1, I_2$ with phase difference $\\delta = \\frac{2\\pi}{\\lambda}\\Delta$ (where $\\Delta$ is optical path difference), the resultant intensity and visibility $V$ are fundamental.')}

${bento(
  span(6, F('Superposition Intensity', '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta$', 'For $I_1=I_2=I_0$: $I = 4I_0\\cos^2(\\delta/2)$')),
  span(6, F('Fringe Visibility', '$V = \\dfrac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}} = \\dfrac{2\\sqrt{I_1 I_2}}{I_1+I_2}$', '$V = 1$ when $I_1 = I_2$')),
  span(6, F('YDSE Fringe Width', '$\\beta = \\dfrac{\\lambda D}{d}$', 'In medium $\\mu$: $\\beta\' = \\beta/\\mu$')),
  span(6, F('Optical Path Shift (Slab)', '$\\Delta x = (\\mu - 1)t$', 'Fringe shift $= \\dfrac{(\\mu-1)tD}{d}$')),
)}

<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="margin:6px 0">
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="16" y="20" font-size="11.5" font-weight="700" fill="#1e293b">Young’s Double-Slit Experiment (YDSE) — Path Difference &amp; Intensity</text>
  <!-- Barrier with slits -->
  <line x1="120" y1="30" x2="120" y2="72" stroke="#1e293b" stroke-width="5"/>
  <line x1="120" y1="84" x2="120" y2="126" stroke="#1e293b" stroke-width="5"/>
  <line x1="120" y1="138" x2="120" y2="175" stroke="#1e293b" stroke-width="5"/>
  <text x="108" y="81" text-anchor="end" font-size="10.5" fill="#1d4ed8" font-weight="600">S₁</text>
  <text x="108" y="135" text-anchor="end" font-size="10.5" fill="#1d4ed8" font-weight="600">S₂</text>
  <!-- d bracket -->
  <line x1="82" y1="78" x2="82" y2="132" stroke="#475569" stroke-width="1.2"/>
  <line x1="78" y1="78" x2="86" y2="78" stroke="#475569" stroke-width="1.2"/>
  <line x1="78" y1="132" x2="86" y2="132" stroke="#475569" stroke-width="1.2"/>
  <text x="72" y="109" text-anchor="end" font-size="11" fill="#334155">d</text>
  <!-- Center axis -->
  <line x1="120" y1="105" x2="460" y2="105" stroke="#94a3b8" stroke-width="1" stroke-dasharray="5,4"/>
  <!-- Screen -->
  <line x1="460" y1="30" x2="460" y2="175" stroke="#1e293b" stroke-width="3"/>
  <text x="460" y="25" text-anchor="middle" font-size="10" fill="#475569">Screen</text>
  <!-- Rays to P -->
  <circle cx="460" cy="52" r="3.5" fill="#dc2626"/>
  <text x="470" y="55" font-size="10.5" fill="#dc2626" font-weight="600">P (yₙ)</text>
  <line x1="120" y1="78" x2="460" y2="52" stroke="#2563eb" stroke-width="1.6"/>
  <line x1="120" y1="132" x2="460" y2="52" stroke="#2563eb" stroke-width="1.6"/>
  <!-- Path difference drop -->
  <line x1="120" y1="78" x2="146" y2="126" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
  <text x="150" y="146" font-size="10" fill="#dc2626" font-weight="600">Δ = d sinθ</text>
  <!-- D label -->
  <line x1="120" y1="168" x2="460" y2="168" stroke="#475569" stroke-width="1.2"/>
  <text x="290" y="164" text-anchor="middle" font-size="10.5" fill="#334155">D (≫ d)</text>
  <!-- Angle theta -->
  <line x1="120" y1="105" x2="460" y2="52" stroke="#64748b" stroke-width="1" stroke-dasharray="2,3"/>
  <text x="200" y="99" font-size="10" fill="#475569">θ</text>
  <!-- Intensity curve on right -->
  <text x="595" y="25" text-anchor="middle" font-size="10" fill="#475569">I(y) = 4I₀ cos²(πdy/λD)</text>
  <path d="M 520 172 L 520 158 C 520 150 568 150 568 142 C 568 134 520 134 520 126 C 520 118 595 118 595 105 C 595 92 520 92 520 84 C 520 76 568 76 568 68 C 568 60 520 60 520 52 C 520 44 568 44 568 36" fill="none" stroke="#1d4ed8" stroke-width="2"/>
  <line x1="520" y1="32" x2="520" y2="174" stroke="#94a3b8" stroke-width="1"/>
  <text x="615" y="109" font-size="10" fill="#1d4ed8" font-weight="600">4I₀</text>
  <text x="530" y="109" font-size="9.5" fill="#64748b">O</text>
</svg>

${T(
  ['Wavefront-Division Setup', 'Effective Slit Separation $d$', 'Central Fringe', 'Key Formula / Note'],
  [
    ['<b>YDSE</b>', 'Physical separation $d$', 'Bright', '$y_n = n\\lambda D/d$ (bright), $(n+\\tfrac{1}{2})\\lambda D/d$ (dark)'],
    ['<b>Fresnel Biprism</b>', '$d = 2a(\\mu-1)\\alpha$', 'Bright', '$a$: slit–biprism dist., $\\alpha$: prism angle (rad); displacement method: $d = \\sqrt{d_1 d_2}$'],
    ['<b>Lloyd’s Mirror</b>', '$d = 2h$ (virtual image)', '<b>Dark</b>', 'Extra $\\pi$ phase shift at grazing reflection from denser glass mirror'],
    ['<b>2 Plane Waves</b> $\\vec{k}_1, \\vec{k}_2$', 'Angle $2\\theta$ between $\\vec{k}_1,\\vec{k}_2$', 'Bright', 'Fringe spacing $\\beta = \\dfrac{2\\pi}{|(\\vec{k}_1-\\vec{k}_2)_{\\parallel}|} = \\dfrac{\\lambda}{2\\sin\\theta}$ on screen'],
  ],
)}

${key('For two coherent plane waves $\\vec{k}_1, \\vec{k}_2$ overlapping on a screen, simply project the wavevector difference $\\Delta\\vec{k} = \\vec{k}_1 - \\vec{k}_2$ onto the screen plane! The spatial period is $\\beta = 2\\pi / |\\Delta\\vec{k}_\\parallel|$ (directly tested in JAM PH 2026 Q28).')}

<h3 data-sec="2. Thin Films, Newton’s Rings & Michelson Interferometer">2. Thin Films, Newton’s Rings &amp; Michelson Interferometer</h3>
${C('Division-of-amplitude interferometers split a single beam into two paths via partial reflection/transmission. Always track <b>Stokes’ phase shift</b>: light reflecting from a <i>rarer → denser</i> interface ($n_1 < n_2$) suffers a phase jump of $\\pi$ (equivalent to $\\lambda/2$ path difference). Reflection from <i>denser → rarer</i> gives <b>zero</b> phase shift.')}

<svg viewBox="0 0 680 170" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="margin:6px 0">
  <rect x="0" y="0" width="680" height="170" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Left: Thin film -->
  <text x="165" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Thin Film Interference (Reflected Rays)</text>
  <rect x="30" y="72" width="270" height="58" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="165" y="54" text-anchor="middle" font-size="10" fill="#475569">Air (n₀ = 1)</text>
  <text x="46" y="106" font-size="10.5" fill="#1d4ed8" font-weight="600">μ, t</text>
  <text x="165" y="148" text-anchor="middle" font-size="10" fill="#475569">Substrate (n₂)</text>
  <!-- Rays -->
  <line x1="65" y1="32" x2="115" y2="72" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="115" y1="72" x2="165" y2="32" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="115" y1="72" x2="155" y2="130" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="155" y1="130" x2="195" y2="72" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="195" y1="72" x2="245" y2="32" stroke="#2563eb" stroke-width="1.8"/>
  <!-- Normal -->
  <line x1="115" y1="38" x2="115" y2="122" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="102" y="52" font-size="9.5" fill="#334155">i</text>
  <text x="121" y="92" font-size="9.5" fill="#334155">r</text>
  <text x="172" y="42" font-size="9" fill="#dc2626" font-weight="600">π shift</text>
  <text x="242" y="50" font-size="9.5" fill="#2563eb">Δ = 2μt cos r</text>

  <!-- Right: Michelson -->
  <line x1="340" y1="12" x2="340" y2="158" stroke="#cbd5e1" stroke-width="1"/>
  <text x="510" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Michelson Interferometer</text>
  <!-- Source -->
  <rect x="362" y="80" width="46" height="22" rx="4" fill="#fef3c7" stroke="#d97706"/>
  <text x="385" y="95" text-anchor="middle" font-size="9.5" font-weight="600" fill="#92400e">Source</text>
  <!-- Beam splitter -->
  <line x1="472" y1="114" x2="514" y2="72" stroke="#0284c7" stroke-width="3"/>
  <text x="466" y="122" font-size="9.5" fill="#0369a1" font-weight="600">BS</text>
  <!-- M1 (movable) -->
  <line x1="590" y1="70" x2="590" y2="112" stroke="#1e293b" stroke-width="4"/>
  <text x="600" y="94" font-size="10" fill="#1e293b" font-weight="600">M₁</text>
  <text x="600" y="106" font-size="8.5" fill="#dc2626">(moves d)</text>
  <!-- M2 (fixed) -->
  <line x1="472" y1="36" x2="514" y2="36" stroke="#1e293b" stroke-width="4"/>
  <text x="520" y="40" font-size="10" fill="#1e293b" font-weight="600">M₂</text>
  <!-- Rays -->
  <line x1="408" y1="91" x2="493" y2="91" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="493" y1="91" x2="590" y2="91" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="493" y1="91" x2="493" y2="36" stroke="#2563eb" stroke-width="1.6"/>
  <line x1="493" y1="91" x2="493" y2="146" stroke="#16a34a" stroke-width="1.6"/>
  <!-- Detector -->
  <rect x="468" y="144" width="50" height="18" rx="3" fill="#dcfce7" stroke="#16a34a"/>
  <text x="493" y="156" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">Detector</text>
</svg>

${bento(
  span(6, F('Thin Film (Reflected, $n_0 < \\mu > n_2$)', '$2\\mu t\\cos r = m\\lambda$ (min), $(m+\\tfrac{1}{2})\\lambda$ (max)', 'Flip if $n_0 < \\mu < n_2$ (zero net phase shift!)')),
  span(6, F('Wedge Film Fringe Width', '$\\beta = \\dfrac{\\lambda}{2\\mu\\theta}$', '$\\theta$ = small wedge angle (rad)')),
  span(6, F('Newton’s Rings (Reflected)', '$D_m^2 = 4m\\lambda R$ (dark)', 'With liquid $\\mu$: $D_m^2 = 4m\\lambda R/\\mu$')),
  span(6, F('Michelson Shift &amp; Coherence', '$2d = m\\lambda,\\quad L_c = c\\tau_c = \\dfrac{c}{\\Delta\\nu}$', 'Fringes vanish when $2d_{\\min} = L_c$')),
)}

${trap('In a <b>Michelson interferometer</b>, moving mirror $M_1$ by distance $d$ changes the optical path by $2d$ (round trip!). So fringes completely disappear when $2d = L_c = c/\\Delta\\nu$, giving $d_{\\min} = c/(2\\Delta\\nu)$ (JAM PH 2026 Q53). In <b>Newton’s rings</b> with a central gap $d$ in air (reflected), the central spot is bright when $2d = (m+\\tfrac{1}{2})\\lambda$, so the least possible $d = \\lambda/4$ (JAM PH 2024 Q20).')}

<h3 data-sec="3. Fraunhofer Diffraction & Diffraction Gratings">3. Fraunhofer Diffraction &amp; Diffraction Gratings</h3>
${C('Fraunhofer diffraction occurs when both source and screen are effectively at infinity (plane wavefronts via lenses). For a slit of width $a$, let $\\beta = \\frac{\\pi a\\sin\\theta}{\\lambda}$; for two slits separated by $d$ (center-to-center), let $\\alpha = \\frac{\\pi d\\sin\\theta}{\\lambda}$.')}

${bento(
  span(6, F('Single-Slit Intensity', '$I(\\theta) = I_0\\left(\\dfrac{\\sin\\beta}{\\beta}\\right)^2$', 'Minima: $a\\sin\\theta = m\\lambda$ ($m=\\pm1,\\pm2,\\dots$)')),
  span(6, F('Double-Slit Intensity', '$I(\\theta) = I_0\\left(\\dfrac{\\sin\\beta}{\\beta}\\right)^2\\cos^2\\alpha$', 'Missing order when $\\dfrac{d}{a} = \\dfrac{n}{m}$')),
  span(6, F('Grating Principal Maxima', '$(a+b)\\sin\\theta = m\\lambda$', '$m=0,\\pm1,\\dots$; $N$ slits: $(N-1)$ minima between maxima')),
  span(6, F('Grating Resolving Power', '$R = \\dfrac{\\lambda}{\\Delta\\lambda} = mN$', 'Dispersive power: $\\dfrac{d\\theta}{d\\lambda} = \\dfrac{m}{(a+b)\\cos\\theta}$')),
)}

<svg viewBox="0 0 680 158" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="margin:6px 0">
  <rect x="0" y="0" width="680" height="158" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Double-Slit Fraunhofer Pattern: Single-Slit Envelope modulating Interference Fringes</text>
  <!-- Axes -->
  <line x1="60" y1="130" x2="620" y2="130" stroke="#475569" stroke-width="1.2"/>
  <line x1="340" y1="30" x2="340" y2="135" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- Envelope (sinc^2) -->
  <path d="M 80 128 Q 115 120 140 128 Q 175 110 210 128 Q 275 40 340 35 Q 405 40 470 128 Q 505 110 540 128 Q 565 120 600 128" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3"/>
  <!-- Rapid fringes inside -->
  <path d="M 210 129 Q 225 112 240 129 Q 255 88 270 129 Q 285 62 300 129 Q 315 44 330 129 L 340 35 L 350 129 Q 365 44 380 129 Q 395 62 410 129 Q 425 88 440 129 Q 455 112 470 129" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
  <!-- Labels -->
  <text x="210" y="146" text-anchor="middle" font-size="9.5" fill="#dc2626">−λ/a</text>
  <text x="340" y="146" text-anchor="middle" font-size="9.5" fill="#1e293b" font-weight="600">0</text>
  <text x="470" y="146" text-anchor="middle" font-size="9.5" fill="#dc2626">+λ/a</text>
  <text x="430" y="54" font-size="10" fill="#dc2626" font-weight="600">Envelope: sinc²β</text>
  <text x="498" y="88" font-size="10" fill="#1d4ed8" font-weight="600">Fringes: cos²α</text>
</svg>

${VS(
  'Circular Aperture (Airy Disk)',
  'First dark ring at angular radius $\\theta = 1.22\\dfrac{\\lambda}{D}$.<br><b>Rayleigh criterion:</b> two sources are just resolved when the central maximum of one falls on the first minimum of the other.<br>Telescope angular resolution: $\\Delta\\theta_{\\min} = 1.22\\lambda/D$.',
  'Microscope Lateral Resolution',
  'Minimum resolvable separation: $d_{\\min} = \\dfrac{0.61\\lambda}{n\\sin\\alpha} = \\dfrac{0.61\\lambda}{\\text{NA}}$.<br>To <b>increase</b> resolving power: <b>decrease</b> $\\lambda$, <b>increase</b> $n$ (oil immersion), or <b>increase</b> half-angular aperture $\\alpha$ (JAM PH 2023 Q38).',
)}

${key('In a diffraction grating with slit width $a$ and period $e = a+b$, the <b>number of minima</b> between two consecutive principal maxima equals $N - 1$, so you immediately get $N$! And the maximum order observable is $m_{\\max} = \\lfloor e/\\lambda \\rfloor$ (since $\\sin\\theta \\le 1$). Thus $R_{\\max} = m_{\\max} N$ (JAM PH 2024 Q56).')}

<h3 data-sec="4. Fresnel Diffraction & Half-Period Zones">4. Fresnel Diffraction &amp; Half-Period Zones</h3>
${C('When the source or screen is at a finite distance $d$, wavefronts are spherical or cylindrical (Fresnel diffraction). Dividing a plane wavefront into annular <b>half-period zones (HPZs)</b> whose outer edges are successively $\\lambda/2$ farther from observation point $P$ explains the bright spot at the center of a circular obstacle’s shadow (Poisson/Arago spot) and the focusing action of a zone plate.')}

${bento(
  span(6, F('n-th HPZ Radius &amp; Area', '$r_n \\approx \\sqrt{n\\lambda d},\\quad A_n \\approx \\pi\\lambda d$', 'All zones have nearly equal area')),
  span(6, F('Resultant Amplitude (HPZs)', '$A = A_1 - A_2 + A_3 - \\dots \\approx \\dfrac{A_1}{2}$', 'If aperture exposes only 1st HPZ: $I = 4I_{\\text{unobstructed}}$')),
  span(6, F('Zone Plate Focal Lengths', '$f_m = \\dfrac{r_1^2}{(2m-1)\\lambda} \\quad (m=1,2,\\dots)$', 'Primary focus $f_1 = r_1^2/\\lambda$; behaves like multi-focal lens')),
  span(6, F('Fresnel Number', '$N_F = \\dfrac{a^2}{\\lambda d}$', '$N_F \\ll 1$: Fraunhofer · $N_F \\gtrsim 1$: Fresnel')),
)}

<h3 data-sec="5. Polarization, Brewster’s Law & Malus’s Law">5. Polarization, Brewster’s Law &amp; Malus’s Law</h3>
${C('Light is polarized according to the path traced by the tip of the electric field $\\vec{E}(z,t)$ in the transverse ($xy$) plane. For two orthogonal harmonic components $E_x = A_1\\cos(kz-\\omega t)$ and $E_y = A_2\\cos(kz-\\omega t + \\delta)$:')}

${T(
  ['Phase Difference $\\delta$', 'Amplitude Condition', 'Polarization State', 'Quick Check'],
  [
    ['$0, \\pm\\pi, \\pm 2\\pi$', 'Any $A_1, A_2$', '<b>Linear</b>', 'Slope $= +(A_2/A_1)$ for $0$, $-(A_2/A_1)$ for $\\pi$'],
    ['$\\pm\\pi/2$', '$A_1 = A_2$', '<b>Circular</b> (RCP/LCP)', 'Note: $\\sin = \\cos(-\\pi/2)$! Watch sin vs cos (JAM 2026 Q03)'],
    ['$\\pm\\pi/2$', '$A_1 \\ne A_2$', '<b>Elliptical</b> (axes on $x,y$)', '$E_x^2/A_1^2 + E_y^2/A_2^2 = 1$'],
    ['General $\\delta$', 'Any $A_1, A_2$', '<b>Tilted Elliptical</b>', 'Cross term $\\propto \\cos\\delta$ tilts the ellipse axes'],
  ],
)}

<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="margin:6px 0">
  <rect x="0" y="0" width="680" height="148" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="20" y="20" font-size="11.5" font-weight="700" fill="#1e293b">Brewster’s Law: Reflected &amp; Refracted Rays at 90°</text>
  <!-- Interface -->
  <rect x="20" y="84" width="380" height="52" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>
  <text x="36" y="76" font-size="10" fill="#334155">n₁ (air)</text>
  <text x="36" y="102" font-size="10" fill="#0369a1" font-weight="600">n₂ (glass)</text>
  <!-- Normal -->
  <line x1="210" y1="24" x2="210" y2="136" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Incident unpolarized -->
  <line x1="100" y1="26" x2="210" y2="84" stroke="#1e293b" stroke-width="2"/>
  <text x="98" y="42" font-size="9.5" fill="#1e293b">Unpolarized</text>
  <!-- Reflected s-polarized -->
  <line x1="210" y1="84" x2="320" y2="26" stroke="#dc2626" stroke-width="2"/>
  <text x="292" y="25" font-size="9.5" fill="#dc2626" font-weight="600">100% s-pol (⊥ plane)</text>
  <circle cx="265" cy="55" r="2.5" fill="#dc2626"/>
  <circle cx="285" cy="44" r="2.5" fill="#dc2626"/>
  <!-- Refracted partially polarized -->
  <line x1="210" y1="84" x2="268" y2="136" stroke="#2563eb" stroke-width="2"/>
  <text x="276" y="128" font-size="9.5" fill="#2563eb" font-weight="600">Partially p-pol</text>
  <!-- Right angle mark -->
  <text x="234" y="80" font-size="10" fill="#16a34a" font-weight="700">90°</text>
  <text x="192" y="64" font-size="9.5" fill="#334155">iₚ</text>
  <!-- Right summary box -->
  <rect x="424" y="24" width="236" height="106" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="542" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Quick Laws</text>
  <text x="440" y="68" font-size="10.5" fill="#334155">• tan(iₚ) = n₂ / n₁</text>
  <text x="440" y="88" font-size="10.5" fill="#334155">• iₚ + r = 90°</text>
  <text x="440" y="108" font-size="10.5" fill="#334155">• Malus: I = I₀ cos²θ</text>
  <text x="440" y="124" font-size="9.5" fill="#78350f">(Unpolarized → polarizer: I = I₀/2)</text>
</svg>

<h3 data-sec="6. Birefringence, Wave Plates, Optical Activity & Jones Calculus">6. Birefringence, Wave Plates, Optical Activity &amp; Jones Calculus</h3>
${C('In a uniaxial birefringent crystal, the ordinary ($o$-ray) and extraordinary ($e$-ray) travel with different refractive indices $n_o, n_e$, accumulating a phase retardance $\\Gamma = \\frac{2\\pi}{\\lambda_0}|n_e - n_o|d$. In an <b>optically active</b> medium, left- and right-circularly polarized light travel at different speeds ($n_L \\ne n_R$), rotating the plane of linear polarization by angle $\\theta$.')}

${bento(
  span(6, F('Quarter-Wave Plate (QWP)', '$d_{\\text{QWP}} = \\dfrac{\\lambda_0}{4|n_e - n_o|}$', 'Phase shift $\\pi/2$; linear at $45^\\circ \\leftrightarrow$ circular')),
  span(6, F('Half-Wave Plate (HWP)', '$d_{\\text{HWP}} = \\dfrac{\\lambda_0}{2|n_e - n_o|}$', 'Phase shift $\\pi$; rotates linear pol. by $2\\alpha$')),
  span(6, F('Full-Wave Plate (FWP)', '$d_{\\text{FWP}} = \\dfrac{\\lambda_0}{|n_e - n_o|}$', 'Phase shift $2\\pi$; preserves ANY linear pol. angle')),
  span(6, F('Optical Rotation', '$\\theta = \\dfrac{\\pi d}{\\lambda_0}|n_L - n_R|$', '$\theta$ in <b>radians</b>! Specific rotation $[\\alpha] = \\theta/(lc)$')),
)}

${T(
  ['Optical Element / State', 'Jones Vector / Matrix', 'Effect on Polarization'],
  [
    ['Horizontal / Vertical Linear', '$\\begin{pmatrix}1\\\\0\\end{pmatrix},\\quad \\begin{pmatrix}0\\\\1\\end{pmatrix}$', 'Unit amplitude along $x$ or $y$'],
    ['RCP / LCP Circular', '$\\dfrac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\ -i\\end{pmatrix},\\quad \\dfrac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\ i\\end{pmatrix}$', 'Right / left circularly polarized'],
    ['Linear Polarizer at $x$ / $y$', '$\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix},\\quad \\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$', 'Projects onto transmission axis'],
    ['QWP (fast axis along $x$)', '$\\begin{pmatrix}1&0\\\\0&i\\end{pmatrix}$', 'Introduces $\\pi/2$ retardance between $x$ and $y$'],
    ['HWP (fast axis along $x$)', '$\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$', 'Introduces $\\pi$ retardance; flips $y$ component'],
  ],
)}

${trap('If emergent light from a retarding plate stays <b>linearly polarized for ANY orientation</b> of the incident polarization relative to the optic axis, it must be a <b>full-wave plate</b> ($\\Gamma = 2\\pi$, $d = \\lambda_0/|n_e - n_o|$), <i>not</i> a half-wave plate! (Tested in JAM PH 2024 Q21.)')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Thin Water Film — Two Wavelengths (JAM PH 2026 Q55)',
  'Two beams $\\lambda_1 = 0.64\\,\\mu$m and $\\lambda_2 = 0.40\\,\\mu$m strike a thin water film ($\\mu = 1.33$, air on both sides) at $i = 30^\\circ$. $\\lambda_1$ shows maximum reflection while $\\lambda_2$ is not reflected at all. Find the minimum film thickness $t$ (in $\\mu$m).',
  'Snell’s law: $\\sin r = \\frac{\\sin 30^\\circ}{1.33} = \\frac{0.5}{1.33} \\approx 0.3759 \\implies \\cos r = \\sqrt{1 - 0.3759^2} \\approx 0.9267$.<br>For air–water–air, reflected ray has a net $\\pi$ shift:<br>• Max for $\\lambda_1$: $2\\mu t\\cos r = (m_1 + \\frac{1}{2})\\lambda_1$.<br>• Min for $\\lambda_2$: $2\\mu t\\cos r = m_2\\lambda_2$.<br>Equating: $\\frac{2m_1+1}{2m_2} = \\frac{\\lambda_2}{\\lambda_1} = \\frac{0.40}{0.64} = \\frac{5}{8} \\implies 8(2m_1+1) = 10m_2 \\implies 4(2m_1+1) = 5m_2$.<br>Smallest integers: $2m_1+1 = 5 \\implies m_1 = 2$, $m_2 = 4$.<br>$t = \\frac{4(0.40)}{2(1.33)(0.9267)} = \\frac{1.60}{2.465} \\approx \\mathbf{0.65\\,\\mu\\text{m}}$.'
)}

${ex(
  '2. Michelson Interferometer Coherence Length (JAM PH 2026 Q53)',
  'A light source with spectral linewidth $\\Delta\\nu = 10^{10}$ Hz is used in a Michelson interferometer with equidistant mirrors. Find the minimum distance $d$ (in cm) that mirror $M_1$ must move for fringes to completely disappear.',
  'Coherence length $L_c = \\dfrac{c}{\\Delta\\nu} = \\dfrac{3\\times 10^8}{10^{10}} = 0.03\\,\\text{m} = 3\\,\\text{cm}$.<br>Moving $M_1$ by $d$ introduces an optical path difference of $2d$. Fringes vanish at $2d = L_c$:<br>$d = \\dfrac{L_c}{2} = \\mathbf{1.5\\,\\text{cm}}$.'
)}

${ex(
  '3. Angular Resolution of Human Eye (JAM PH 2026 Q41)',
  'Taking the pupil diameter of a human eye as $D = 2$ mm, find its angular resolution at $\\lambda = 500$ nm in minutes of arc.',
  'Rayleigh criterion for a circular aperture:<br>$\\theta = \\dfrac{1.22\\lambda}{D} = \\dfrac{1.22 \\times 500\\times 10^{-9}}{2\\times 10^{-3}} = 3.05\\times 10^{-4}\\,\\text{rad}$.<br>Convert to arcminutes ($1\\,\\text{rad} = \\frac{180}{\\pi}\\times 60\' \\approx 3437.75\'$):<br>$\\theta = 3.05\\times 10^{-4} \\times 3437.75\' \\approx \\mathbf{1.05\'}$.'
)}

${ex(
  '4. Double-Slit Fraunhofer Minima (JAM PH 2025 Q19)',
  'For a two-slit Fraunhofer diffraction pattern, each slit has width $a = 0.1$ mm and separation $d = 0.8$ mm. Find the total number of interference minima between the first diffraction minima on both sides of the central maximum.',
  'First diffraction minima occur at $\\sin\\theta = \\pm \\lambda/a$.<br>Interference minima occur at $d\\sin\\theta = (n + \\frac{1}{2})\\lambda$, so:<br>$|n + \\frac{1}{2}| < \\frac{d}{a} = \\frac{0.8}{0.1} = 8$.<br>Thus $n = 0, 1, 2, 3, 4, 5, 6, 7$ on the positive side (8 minima) and symmetrically 8 minima on the negative side.<br>Total interference minima $= 8 + 8 = \\mathbf{16}$.'
)}

${ex(
  '5. Multiple-Slit Grating Maximum Resolving Power (JAM PH 2024 Q56)',
  'A grating with slit width $a = 2\\,\\mu$m and period $e = 4\\,\\mu$m is illuminated by a 600 nm laser. There are 40 minima between two consecutive principal maxima. Find the maximum resolving power.',
  'Number of minima between consecutive principal maxima $= N - 1 = 40 \\implies N = 41$.<br>Maximum observable order: $m_{\\max} = \\left\\lfloor \\dfrac{e}{\\lambda} \\right\\rfloor = \\left\\lfloor \\dfrac{4000}{600} \\right\\rfloor = \\lfloor 6.67 \\rfloor = 6$.<br>Maximum resolving power: $R_{\\max} = m_{\\max} N = 6 \\times 41 = \\mathbf{246}$.'
)}

${ex(
  '6. Optical Rotation &amp; Circular Birefringence (JAM PH 2026 Q01)',
  'Light of wavelength $\\lambda_0 = 632$ nm passes through an optically active medium of thickness $d = 20$ cm and undergoes optical rotation of $18^\\circ$. Find $|n_L - n_R|$.',
  'Convert rotation angle to radians: $\\theta = 18^\\circ \\times \\frac{\\pi}{180^\\circ} = \\frac{\\pi}{10}\\,\\text{rad}$.<br>Use $\\theta = \\dfrac{\\pi d}{\\lambda_0}|n_L - n_R|$:<br>$|n_L - n_R| = \\dfrac{\\theta \\lambda_0}{\\pi d} = \\dfrac{(\\pi/10)(632\\times 10^{-9})}{\\pi (0.20)} = \\mathbf{3.16\\times 10^{-7}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Thin-film phase shift:</b> Check BOTH interfaces ($n_0$ vs $\\mu$ and $\\mu$ vs $n_2$) before writing $m\\lambda$ or $(m+\\tfrac{1}{2})\\lambda$.',
  '<b>Michelson:</b> Always include the factor of $2$ in optical path change ($2d = m\\lambda$ and $2d = L_c$).',
  '<b>Rayleigh vs Microscope:</b> Telescope/eye uses $1.22\\lambda/D$ (radians); microscope uses $0.61\\lambda/(n\\sin\\alpha)$ (length).',
  '<b>Grating:</b> $N$ slits $\\implies$ $N-1$ minima between consecutive principal maxima; $R = mN$, $m_{\\max} = \\lfloor e/\\lambda\\rfloor$.',
  '<b>Wave plates:</b> QWP ($\\pi/2$, $\\lambda/4\\Delta n$), HWP ($\\pi$, $\\lambda/2\\Delta n$), FWP ($2\\pi$, $\\lambda/\\Delta n$).',
  '<b>Optical rotation:</b> Always convert $\\theta$ to <b>radians</b> in $\\theta = \\frac{\\pi d}{\\lambda_0}|n_L - n_R|$.',
])}
{{CTA}}`
