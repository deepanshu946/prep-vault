import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY Physical Spectroscopy revision: rigid rotor & molecular tops, harmonic/anharmonic IR & normal modes, Raman mutual exclusion, UV-Vis/Beer-Lambert & Franck-Condon, and NMR/EPR fundamentals with 6 worked PYQs.',
  refs: ['Banwell & McCash, Fundamentals of Molecular Spectroscopy', 'Atkins & de Paula, Physical Chemistry', 'IIT JAM Chemistry PYQs (2016–2026)'],
  scope: 'Microwave/rotational (rigid rotor, B, 2B spacing, tops, isotopes), IR/vibrational (harmonic/anharmonic, ZPE, selection rules, 3N-6/3N-5), Raman (Stokes/anti-Stokes, mutual exclusion), Electronic/UV-Vis (Beer-Lambert, binary mixtures, Franck-Condon, Woodward-Fieser), NMR/EPR basics.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '20 tagged (2016–2026): 12 NAT, 6 MCQ, 2 MSQ'],
  ['Weightage', 'High-yield Physical Chemistry (~2–3 Qs every year)'],
  ['Focus', 'Rotational spacing 2B, normal modes, Beer-Lambert, ZPE & NMR ν'],
  ['Traps', 'Units (cm⁻¹ ↔ m⁻¹), B vs 2B, %T vs A, reduced mass μ']
])}

${MAP('Electromagnetic Spectrum & Molecular Spectroscopy Map', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="spc-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M1,1 L7,4 L1,7 Z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="132" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="36" y1="30" x2="644" y2="30" stroke="#64748b" stroke-width="1.5" marker-end="url(#spc-arr)"/>
  <text x="36" y="22" font-size="10" font-weight="600" fill="#475569">Low Energy / Long λ (Radio)</text>
  <text x="502" y="22" font-size="10" font-weight="600" fill="#475569">High Energy / Short λ (UV)</text>

  <rect x="24" y="46" width="116" height="76" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="82" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Radiofrequency</text>
  <text x="82" y="82" text-anchor="middle" font-size="10" fill="#1e3a8a">NMR (Nuclear Spin)</text>
  <text x="82" y="98" text-anchor="middle" font-size="9" fill="#475569">ΔE ~ 10⁻²⁶ J</text>
  <text x="82" y="112" text-anchor="middle" font-size="9" fill="#475569">MHz range</text>

  <rect x="154" y="46" width="116" height="76" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="212" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">Microwave</text>
  <text x="212" y="82" text-anchor="middle" font-size="10" fill="#14532d">EPR / Rotational</text>
  <text x="212" y="98" text-anchor="middle" font-size="9" fill="#475569">ΔE ~ 10⁻²³ J</text>
  <text x="212" y="112" text-anchor="middle" font-size="9" fill="#475569">1–100 cm⁻¹</text>

  <rect x="284" y="46" width="116" height="76" rx="7" fill="#fffbeb" stroke="#d97706" stroke-width="1.2"/>
  <text x="342" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Infrared (IR)</text>
  <text x="342" y="82" text-anchor="middle" font-size="10" fill="#78350f">Vibrational</text>
  <text x="342" y="98" text-anchor="middle" font-size="9" fill="#475569">ΔE ~ 10⁻²⁰ J</text>
  <text x="342" y="112" text-anchor="middle" font-size="9" fill="#475569">400–4000 cm⁻¹</text>

  <rect x="414" y="46" width="116" height="76" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="472" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">Visible / Laser</text>
  <text x="472" y="82" text-anchor="middle" font-size="10" fill="#831843">Raman Scattering</text>
  <text x="472" y="98" text-anchor="middle" font-size="9" fill="#475569">Inelastic shift Δν</text>
  <text x="472" y="112" text-anchor="middle" font-size="9" fill="#475569">Polarizability α</text>

  <rect x="544" y="46" width="116" height="76" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="602" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">UV–Visible</text>
  <text x="602" y="82" text-anchor="middle" font-size="10" fill="#4c1d95">Electronic</text>
  <text x="602" y="98" text-anchor="middle" font-size="9" fill="#475569">ΔE ~ 10⁻¹⁸ J</text>
  <text x="602" y="112" text-anchor="middle" font-size="9" fill="#475569">200–800 nm</text>
</svg>`, 'Each spectral region probes a distinct molecular degree of freedom; JAM CY tests quantitative energy conversions across cm⁻¹, J, eV, and nm.')}

<h3 data-sec="1. Rotational (Microwave) Spectroscopy">1. Rotational (Microwave) Spectroscopy</h3>
${C('Microwave spectroscopy studies transitions between quantized rotational energy levels of gas-phase molecules. A molecule is <strong>microwave (rotational) active</strong> only if it possesses a <strong>permanent electric dipole moment</strong> ($\\mu \\neq 0$). Thus $\\mathrm{HCl, CO, HF, NO, H_2O}$ are active, whereas $\\mathrm{H_2, N_2, O_2, CO_2, CH_4, SF_6}$ are inactive.')}

${bento(
  span(6, F('Rigid Rotor Energy', '$E_J = \\frac{h^2}{8\\pi^2 I} J(J+1)$', 'in J; $J = 0, 1, 2, \\dots$')),
  span(6, F('Rotational Term Value', '$F(J) = B J(J+1)$', 'in $\\text{cm}^{-1}$')),
  span(6, F('Rotational Constant $B$', '$B = \\frac{h}{8\\pi^2 I c}$', 'units: $\\text{cm}^{-1}$ when $c$ in $\\text{cm s}^{-1}$')),
  span(6, F('Moment of Inertia', '$I = \\mu r^2,\\quad \\mu = \\frac{m_1 m_2}{m_1 + m_2}$', 'diatomic bond length $r$'))
)}

${C('<strong>Selection Rules:</strong> $\\Delta J = \\pm 1$ (for pure rotational absorption, $\\Delta J = +1$). Therefore, the transition wavenumber from $J$ to $J+1$ is:')}

${bento(
  span(6, F('Transition Wavenumber', '$\\bar{\\nu}_{J \\to J+1} = 2B(J+1)$', 'first line ($J=0\\to 1$) is at $2B$')),
  span(6, F('Line Spacing', '$\\Delta \\bar{\\nu} = 2B$', 'equally spaced lines!'))
)}

${MAP('Rigid Rotor Energy Levels & 2B-Spaced Spectrum', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="spc-up" viewBox="0 0 8 8" refX="4" refY="1" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M1,7 L4,1 L7,7 Z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="169" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <!-- Left: Energy Levels -->
  <text x="155" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Energy Levels F(J) = B J(J+1)</text>
  <line x1="65" y1="152" x2="245" y2="152" stroke="#0f172a" stroke-width="2"/>
  <text x="55" y="156" text-anchor="end" font-size="10" fill="#334155">J = 0</text>
  <text x="255" y="156" font-size="10" fill="#475569">0</text>

  <line x1="65" y1="138" x2="245" y2="138" stroke="#0f172a" stroke-width="2"/>
  <text x="55" y="142" text-anchor="end" font-size="10" fill="#334155">J = 1</text>
  <text x="255" y="142" font-size="10" fill="#475569">2B</text>

  <line x1="65" y1="112" x2="245" y2="112" stroke="#0f172a" stroke-width="2"/>
  <text x="55" y="116" text-anchor="end" font-size="10" fill="#334155">J = 2</text>
  <text x="255" y="116" font-size="10" fill="#475569">6B</text>

  <line x1="65" y1="76" x2="245" y2="76" stroke="#0f172a" stroke-width="2"/>
  <text x="55" y="80" text-anchor="end" font-size="10" fill="#334155">J = 3</text>
  <text x="255" y="80" font-size="10" fill="#475569">12B</text>

  <line x1="65" y1="40" x2="245" y2="40" stroke="#0f172a" stroke-width="2"/>
  <text x="55" y="44" text-anchor="end" font-size="10" fill="#334155">J = 4</text>
  <text x="255" y="44" font-size="10" fill="#475569">20B</text>

  <!-- Transition Arrows -->
  <line x1="100" y1="151" x2="100" y2="140" stroke="#2563eb" stroke-width="1.6" marker-end="url(#spc-up)"/>
  <line x1="138" y1="137" x2="138" y2="114" stroke="#2563eb" stroke-width="1.6" marker-end="url(#spc-up)"/>
  <line x1="176" y1="111" x2="176" y2="78" stroke="#2563eb" stroke-width="1.6" marker-end="url(#spc-up)"/>
  <line x1="214" y1="75" x2="214" y2="42" stroke="#2563eb" stroke-width="1.6" marker-end="url(#spc-up)"/>

  <!-- Right: Spectrum -->
  <text x="485" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Pure Rotational Spectrum (ΔJ = +1)</text>
  <line x1="340" y1="142" x2="640" y2="142" stroke="#475569" stroke-width="1.5"/>
  <line x1="385" y1="142" x2="385" y2="96" stroke="#dc2626" stroke-width="2.5"/>
  <line x1="455" y1="142" x2="455" y2="72" stroke="#dc2626" stroke-width="2.5"/>
  <line x1="525" y1="142" x2="525" y2="54" stroke="#dc2626" stroke-width="2.5"/>
  <line x1="595" y1="142" x2="595" y2="66" stroke="#dc2626" stroke-width="2.5"/>

  <text x="385" y="158" text-anchor="middle" font-size="10" fill="#334155">2B</text>
  <text x="455" y="158" text-anchor="middle" font-size="10" fill="#334155">4B</text>
  <text x="525" y="158" text-anchor="middle" font-size="10" fill="#334155">6B</text>
  <text x="595" y="158" text-anchor="middle" font-size="10" fill="#334155">8B</text>

  <line x1="387" y1="112" x2="453" y2="112" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="420" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#15803d">Δν = 2B</text>
  <line x1="457" y1="112" x2="523" y2="112" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="490" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#15803d">Δν = 2B</text>
</svg>`, 'Successive energy level gaps grow as 2B(J+1), while the spectral lines themselves are equally spaced at 2B, 4B, 6B, 8B…')}

${T(
  ['Rotor Type', 'Moment of Inertia Relation', 'Examples', 'Microwave Activity'],
  [
    ['Linear', '$I_a = 0,\\; I_b = I_c \\neq 0$', '$\\mathrm{HCl, CO, CO_2, OCS, C_2H_2}$', 'Only if $\\mu \\neq 0$ (e.g., HCl, CO, OCS)'],
    ['Spherical Top', '$I_a = I_b = I_c$', '$\\mathrm{CH_4, CCl_4, SF_6, BF_4^-}$', 'Inactive ($\\mu = 0$ always)'],
    ['Prolate Symmetric Top', '$I_a < I_b = I_c$', '$\\mathrm{CH_3Cl, CH_3F, NH_3\\text{ (no)}, C_2H_6}$', 'If $\\mu \\neq 0$ (e.g., $\\mathrm{CH_3Cl, CH_3F}$)'],
    ['Oblate Symmetric Top', '$I_a = I_b < I_c$', '$\\mathrm{BF_3, C_6H_6, NH_3, PCl_5}$', 'If $\\mu \\neq 0$ (e.g., $\\mathrm{NH_3}$)'],
    ['Asymmetric Top', '$I_a \\neq I_b \\neq I_c$', '$\\mathrm{H_2O, SO_2, NO_2, C_2H_4, CH_2Cl_2}$', 'If $\\mu \\neq 0$ (e.g., $\\mathrm{H_2O, SO_2}$)']
  ]
)}

${key('<strong>Isotopic Substitution:</strong> Bond length $r$ is essentially invariant upon isotopic substitution, so $B \\propto I^{-1} \\propto \\mu^{-1}$. Thus $\\frac{B\'}{B} = \\frac{\\mu}{\\mu\'}$. Heavier isotope $\\Rightarrow$ larger $\\mu$ $\\Rightarrow$ smaller $B$ and closer line spacing!')}
${trap('Always check units in $B = h / (8\\pi^2 I c)$: if $B$ is in $\\text{cm}^{-1}$, convert to $\\text{m}^{-1}$ by multiplying by $100$ (or use $c = 3 \\times 10^{10}\\text{ cm s}^{-1}$). Do <strong>not</strong> confuse $B$ with line spacing $2B$!')}

<h3 data-sec="2. Vibrational (Infrared) Spectroscopy">2. Vibrational (Infrared) Spectroscopy</h3>
${C('IR spectroscopy probes molecular vibrations. A vibrational mode is <strong>IR active</strong> if the vibration causes a <strong>change in electric dipole moment</strong> ($d\\mu/dq \\neq 0$). Symmetric homonuclear diatomics ($\\mathrm{N_2, O_2, H_2}$) are IR inactive.')}

${bento(
  span(6, F('Harmonic Oscillator Energy', '$E_v = \\left(v + \\frac{1}{2}\\right) h \\nu_0$', 'ZPE $= \\frac{1}{2} h \\nu_0$ ($v=0$)')),
  span(6, F('Fundamental Frequency', '$\\bar{\\nu}_0 = \\frac{1}{2\\pi c}\\sqrt{\\frac{k}{\\mu}}$', '$k$ = force constant (N m⁻¹)')),
  span(6, F('Anharmonic Term Value', '$G(v) = \\bar{\\nu}_e(v+\\tfrac{1}{2}) - x_e\\bar{\\nu}_e(v+\\tfrac{1}{2})^2$', '$x_e$ = anharmonicity constant')),
  span(6, F('Normal Modes of Vibration', 'Non-linear: $3N-6$, Linear: $3N-5$', '$N$ = number of atoms'))
)}

${MAP('Harmonic vs. Anharmonic (Morse) Potential Well', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="8" y="8" width="664" height="169" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <!-- Axes -->
  <line x1="60" y1="158" x2="635" y2="158" stroke="#475569" stroke-width="1.3"/>
  <line x1="60" y1="158" x2="60" y2="24" stroke="#475569" stroke-width="1.3"/>
  <text x="34" y="34" font-size="11" font-weight="600" fill="#334155">V(r)</text>
  <text x="615" y="172" text-anchor="end" font-size="10" fill="#334155">Internuclear distance r</text>

  <!-- Harmonic parabola (dashed) -->
  <path d="M 118,28 Q 225,275 332,28" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Morse curve (solid) -->
  <path d="M 128,28 C 160,152 215,155 245,148 C 300,134 360,72 480,58 L 620,54" fill="none" stroke="#2563eb" stroke-width="2.4"/>

  <!-- Energy levels in Morse -->
  <line x1="176" y1="138" x2="262" y2="138" stroke="#dc2626" stroke-width="1.8"/>
  <text x="168" y="142" text-anchor="end" font-size="9.5" fill="#b91c1c">v=0 (ZPE)</text>

  <line x1="157" y1="112" x2="318" y2="112" stroke="#dc2626" stroke-width="1.8"/>
  <text x="150" y="116" text-anchor="end" font-size="9.5" fill="#b91c1c">v=1</text>

  <line x1="145" y1="90" x2="375" y2="90" stroke="#dc2626" stroke-width="1.8"/>
  <text x="138" y="94" text-anchor="end" font-size="9.5" fill="#b91c1c">v=2</text>

  <line x1="138" y1="73" x2="438" y2="73" stroke="#dc2626" stroke-width="1.8"/>
  <text x="131" y="77" text-anchor="end" font-size="9.5" fill="#b91c1c">v=3</text>

  <!-- Dissociation line -->
  <line x1="225" y1="54" x2="620" y2="54" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="530" y="48" font-size="10" font-weight="600" fill="#15803d">Dissociation limit Dₑ</text>

  <!-- Legend -->
  <line x1="435" y1="116" x2="465" y2="116" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
  <text x="472" y="120" font-size="10" fill="#475569">Harmonic (Δv = ±1 only)</text>
  <line x1="435" y1="134" x2="465" y2="134" stroke="#2563eb" stroke-width="2.2"/>
  <text x="472" y="138" font-size="10" fill="#1d4ed8">Morse / Anharmonic (overtones)</text>
</svg>`, 'Anharmonicity shrinks level spacing as v increases and allows overtones (Δv = ±2, ±3…) and bond dissociation.')}

${VS(
  'Harmonic vs. Anharmonic Oscillator',
  ['Harmonic', 'Equal spacing $\\bar{\\nu}_0$; selection rule $\\Delta v = \\pm 1$; no overtones; never dissociates.'],
  ['Anharmonic', 'Decreasing spacing with $v$; selection rule $\\Delta v = \\pm 1, \\pm 2, \\pm 3\\dots$; allows fundamental ($v:0\\to1$), 1st overtone ($0\\to2$), 2nd overtone ($0\\to3$).']
)}

${key('<strong>Isotopic Shift in IR:</strong> Assuming equal force constant $k$, $\\frac{\\bar{\\nu}\'}{\\bar{\\nu}} = \\sqrt{\\frac{\\mu}{\\mu\'}}$ and $\\frac{\\text{ZPE}\'}{\\text{ZPE}} = \\sqrt{\\frac{\\mu}{\\mu\'}}$ (note the square root, unlike rotational $B \\propto \\mu^{-1}$!).')}

<h3 data-sec="3. Raman Spectroscopy & Mutual Exclusion">3. Raman Spectroscopy & Mutual Exclusion</h3>
${C('Raman spectroscopy measures <strong>inelastic scattering</strong> of monochromatic light (usually visible/NIR laser). A vibration is <strong>Raman active</strong> if it produces a <strong>change in molecular polarizability</strong> ($d\\alpha/dq \\neq 0$). Pure rotational Raman obeys $\\Delta J = 0, \\pm 2$ (S-branch lines spaced by $4B$).')}

${MAP('Rayleigh, Stokes & Anti-Stokes Raman Scattering', `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="spc-up2" viewBox="0 0 8 8" refX="4" refY="1" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M1,7 L4,1 L7,7 Z" fill="#475569"/>
    </marker>
    <marker id="spc-dn2" viewBox="0 0 8 8" refX="4" refY="7" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M1,1 L4,7 L7,1 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="149" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>

  <!-- Energy levels -->
  <line x1="90" y1="36" x2="590" y2="36" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="82" y="40" text-anchor="end" font-size="10" fill="#475569">Virtual</text>
  <line x1="90" y1="104" x2="590" y2="104" stroke="#0f172a" stroke-width="1.6"/>
  <text x="82" y="108" text-anchor="end" font-size="10" font-weight="600" fill="#0f172a">v = 1</text>
  <line x1="90" y1="136" x2="590" y2="136" stroke="#0f172a" stroke-width="2"/>
  <text x="82" y="140" text-anchor="end" font-size="10" font-weight="600" fill="#0f172a">v = 0</text>

  <!-- Rayleigh -->
  <line x1="165" y1="135" x2="165" y2="38" stroke="#475569" stroke-width="2" marker-end="url(#spc-up2)"/>
  <line x1="185" y1="38" x2="185" y2="134" stroke="#0ea5e9" stroke-width="2" marker-end="url(#spc-dn2)"/>
  <text x="175" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Rayleigh (ν₀)</text>

  <!-- Stokes -->
  <line x1="330" y1="135" x2="330" y2="38" stroke="#475569" stroke-width="2" marker-end="url(#spc-up2)"/>
  <line x1="350" y1="38" x2="350" y2="102" stroke="#dc2626" stroke-width="2" marker-end="url(#spc-dn2)"/>
  <text x="340" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">Stokes (ν₀ − Δν)</text>

  <!-- Anti-Stokes -->
  <line x1="495" y1="103" x2="495" y2="38" stroke="#475569" stroke-width="2" marker-end="url(#spc-up2)"/>
  <line x1="515" y1="38" x2="515" y2="134" stroke="#16a34a" stroke-width="2" marker-end="url(#spc-dn2)"/>
  <text x="505" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Anti-Stokes (ν₀ + Δν)</text>
</svg>`, 'Stokes lines are more intense than anti-Stokes because v=0 has higher Boltzmann population than v=1 at room temperature.')}

${DEF('Rule of Mutual Exclusion', 'For a molecule with a <strong>center of inversion ($i$)</strong> (centrosymmetric, e.g., $\\mathrm{CO_2, C_2H_2, C_6H_6, SF_6}$), <em>no vibrational mode can be both IR active and Raman active</em>. Modes symmetric to $i$ are Raman active (IR inactive); antisymmetric modes are IR active (Raman inactive).')}

<h3 data-sec="4. Electronic (UV–Vis) Spectroscopy & Beer–Lambert Law">4. Electronic (UV–Vis) Spectroscopy & Beer–Lambert Law</h3>
${bento(
  span(6, F('Beer–Lambert Law', '$A = \\log_{10}\\!\\left(\\frac{I_0}{I}\\right) = \\varepsilon c l$', '$\\varepsilon$ in $\\text{M}^{-1}\\text{cm}^{-1}$')),
  span(6, F('Transmittance Relation', '$T = \\frac{I}{I_0},\\quad A = -\\log_{10} T = 2 - \\log_{10}(\\%T)$', '$A=1 \\Rightarrow 10\\%T$')),
  span(6, F('Additive Absorbance', '$A_{\\text{mix}} = (\\varepsilon_P c_P + \\varepsilon_Q c_Q)l$', 'for non-interacting mixtures')),
  span(6, F('Energy Gap in cm⁻¹', '$\\Delta \\bar{\\nu} = \\left|\\frac{1}{\\lambda_1} - \\frac{1}{\\lambda_2}\\right|$', 'with $\\lambda$ in cm ($1\\text{ nm} = 10^{-7}\\text{ cm}$)'))
)}

${MAP('Franck–Condon Principle (Vertical Electronic Transitions)', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="spc-fc" viewBox="0 0 8 8" refX="4" refY="1" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M1,7 L4,1 L7,7 Z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="159" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="65" y1="150" x2="625" y2="150" stroke="#475569" stroke-width="1.3"/>
  <line x1="65" y1="150" x2="65" y2="24" stroke="#475569" stroke-width="1.3"/>
  <text x="58" y="34" text-anchor="end" font-size="10" font-weight="600" fill="#334155">E</text>
  <text x="615" y="162" text-anchor="end" font-size="10" fill="#334155">Internuclear distance r</text>

  <!-- Ground state S0 -->
  <path d="M 150,92 C 180,142 250,144 330,115 C 385,95 430,90 480,88" fill="none" stroke="#0f172a" stroke-width="2"/>
  <text x="488" y="92" font-size="10" font-weight="700" fill="#0f172a">S₀ (ground)</text>
  <line x1="184" y1="132" x2="278" y2="132" stroke="#0f172a" stroke-width="1.2"/>
  <text x="176" y="135" text-anchor="end" font-size="9" fill="#334155">v=0</text>

  <!-- Excited state S1 (shifted right) -->
  <path d="M 212,26 C 248,80 325,84 415,52 C 465,35 510,31 560,30" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="568" y="34" font-size="10" font-weight="700" fill="#1d4ed8">S₁ (excited)</text>
  <line x1="230" y1="62" x2="365" y2="62" stroke="#2563eb" stroke-width="1.2"/>
  <text x="372" y="65" font-size="9" fill="#1d4ed8">v'=2 (max)</text>

  <!-- Vertical transition arrow -->
  <line x1="232" y1="131" x2="232" y2="64" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#spc-fc)"/>
  <text x="242" y="102" font-size="9.5" font-weight="600" fill="#6d28d9">Vertical transition</text>
  <text x="242" y="114" font-size="8.5" fill="#475569">(nuclei frozen during e⁻ jump)</text>
</svg>`, 'Because electronic transitions occur in ~10⁻¹⁵ s, internuclear distance r stays fixed; intensity is proportional to vibrational overlap |⟨v′|v″⟩|².')}

${PTS('Woodward–Fieser Quick Rules (Conjugated Dienes, UV λ_max)', [
  'Base values: acyclic/heteroannular diene = <strong>217 nm</strong> (215 nm for homoannular = <strong>253 nm</strong>).',
  'Increments: each alkyl/ring residue = <strong>+5 nm</strong>; exocyclic double bond = <strong>+5 nm</strong>; each extended conjugated double bond = <strong>+30 nm</strong>.'
])}

<h3 data-sec="5. NMR & EPR Spectroscopy Basics">5. NMR & EPR Spectroscopy Basics</h3>
${C('NMR probes magnetic nuclei ($I \\neq 0$, e.g., $^{1}\\mathrm{H}, ^{13}\\mathrm{C}, ^{19}\\mathrm{F}, ^{31}\\mathrm{P}$ with $I = 1/2$) placed in a strong external magnetic field $B_0$. EPR (ESR) probes <strong>unpaired electrons</strong> ($S = 1/2$).')}

${bento(
  span(6, F('NMR Larmor Frequency', '$\\nu = \\frac{\\gamma B_0}{2\\pi} = \\frac{g_N \\beta_N B_0}{h}$', '$\\beta_N = 5.05\\times 10^{-27}\\text{ J T}^{-1}$')),
  span(6, F('Chemical Shift (ppm)', '$\\delta = \\frac{\\nu_{\\text{sample}} - \\nu_{\\text{TMS}}}{\\nu_0} \\times 10^6$', 'independent of $B_0$')),
  span(6, F('EPR Resonance Condition', '$\\Delta E = h\\nu = g_e \\beta_e B_0$', '$g_e \\approx 2.0023$ (free electron)')),
  span(6, F('First-Order Splitting', 'Multiplicity $= n + 1$', '$n$ equivalent neighbouring $I=\\tfrac{1}{2}$ nuclei'))
)}

${MAP('NMR Zeeman Splitting for I = 1/2 Nucleus', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="8" y="8" width="664" height="132" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="90" y1="118" x2="560" y2="118" stroke="#475569" stroke-width="1.3"/>
  <line x1="90" y1="118" x2="90" y2="26" stroke="#475569" stroke-width="1.3"/>
  <text x="82" y="34" text-anchor="end" font-size="10" font-weight="600" fill="#334155">E</text>
  <text x="556" y="132" text-anchor="end" font-size="10" fill="#334155">Magnetic Field B₀ →</text>

  <!-- Degenerate at B0=0 -->
  <circle cx="90" cy="74" r="3.5" fill="#0f172a"/>
  <line x1="90" y1="74" x2="490" y2="30" stroke="#dc2626" stroke-width="2"/>
  <line x1="90" y1="74" x2="490" y2="114" stroke="#16a34a" stroke-width="2"/>

  <text x="498" y="34" font-size="10" font-weight="700" fill="#b91c1c">β (m_I = −1/2, antiparallel)</text>
  <text x="498" y="116" font-size="10" font-weight="700" fill="#15803d">α (m_I = +1/2, parallel)</text>

  <!-- Delta E bracket -->
  <line x1="360" y1="45" x2="360" y2="100" stroke="#2563eb" stroke-width="2"/>
  <text x="370" y="76" font-size="10" font-weight="600" fill="#1d4ed8">ΔE = hν = g_N β_N B₀</text>
</svg>`, 'Resonance frequency ν increases linearly with magnetic field B₀; chemical shift δ (ppm) cancels B₀ so spectra are instrument-independent.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Moment of Inertia from Rotational Spacing (JAM CY 2026 NAT)',
  'The rotational spectrum of HF has equally spaced lines that are $40.9\\text{ cm}^{-1}$ apart. Find the moment of inertia $I = Y \\times 10^{-47}\\text{ kg m}^2$. ($c = 3\\times 10^8\\text{ m s}^{-1}, h = 6.63\\times 10^{-34}\\text{ J s}$)',
  '$\\Delta\\bar{\\nu} = 2B = 40.9\\text{ cm}^{-1} \\Rightarrow B = 20.45\\text{ cm}^{-1} = 2045\\text{ m}^{-1}$.<br/>$I = \\frac{h}{8\\pi^2 B c} = \\frac{6.63\\times 10^{-34}}{8\\pi^2 (2045)(3\\times 10^8)} \\approx 1.37\\times 10^{-47}\\text{ kg m}^2 \\Rightarrow \\mathbf{Y = 1.37}$.'
)}

${ex(
  '2. Normal Modes of Vibration (JAM CY 2026 NAT)',
  'The number of normal modes of vibration in benzene ($\\mathrm{C_6H_6}$) is:',
  'Benzene is a non-linear molecule with $N = 6 + 6 = 12$ atoms.<br/>Modes $= 3N - 6 = 3(12) - 6 = \\mathbf{30}$.'
)}

${ex(
  '3. Isotopic Substitution in Rotational Spectrum (JAM CY 2025 NAT)',
  'The first rotational absorption of $^{12}\\mathrm{C}^{16}\\mathrm{O}$ is at $3.84\\text{ cm}^{-1}$. Find the frequency (in $\\text{cm}^{-1}$) for $^{12}\\mathrm{C}^{18}\\mathrm{O}$.',
  '$\\mu(^{12}\\mathrm{C}^{16}\\mathrm{O}) = \\frac{12\\times 16}{28} = 6.857\\text{ amu}$; $\\mu(^{12}\\mathrm{C}^{18}\\mathrm{O}) = \\frac{12\\times 18}{30} = 7.200\\text{ amu}$.<br/>$\\bar{\\nu}\' = \\bar{\\nu}\\,\\frac{\\mu}{\\mu\'} = 3.84 \\times \\frac{6.857}{7.200} = \\mathbf{3.66\\text{ cm}^{-1}}$.'
)}

${ex(
  '4. ¹H NMR Resonance Frequency at 12 T (JAM CY 2025 NAT)',
  'Find the resonance frequency (in MHz) of $^{1}\\mathrm{H}$ nuclei at $B_0 = 12\\text{ T}$. ($\\beta_N = 5.05\\times 10^{-27}\\text{ J T}^{-1}, g_N = 5.586, h = 6.626\\times 10^{-34}\\text{ J s}$)',
  '$\\nu = \\frac{g_N \\beta_N B_0}{h} = \\frac{5.586 \\times 5.05\\times 10^{-27} \\times 12}{6.626\\times 10^{-34}} \\approx 5.109\\times 10^8\\text{ Hz} = \\mathbf{510.9\\text{ MHz}}$.'
)}

${ex(
  '5. Beer–Lambert Transmittance Scaling (JAM CY 2024 NAT)',
  'If 1 M of a dye transmits 50% of light at 400 nm, what % does 2 M of the dye transmit in the same cell?',
  '$A \\propto c$, so doubling $c$ doubles $A$: $A_2 = 2A_1$.<br/>Since $T = 10^{-A}$, $T_2 = T_1^2 = (0.50)^2 = 0.25 = \\mathbf{25\\%}$.'
)}

${ex(
  '6. Zero-Point Energy in eV (JAM CY 2023 NAT)',
  'The harmonic vibrational frequency of a diatomic molecule is $2000\\text{ cm}^{-1}$. Find its zero-point energy in eV.',
  '$\\text{ZPE} = \\frac{1}{2}hc\\bar{\\nu} = 0.5 \\times 6.62\\times 10^{-34} \\times 3\\times 10^{10} \\times 2000 = 1.986\\times 10^{-20}\\text{ J}$.<br/>In eV: $\\frac{1.986\\times 10^{-20}}{1.6\\times 10^{-19}} = \\mathbf{0.124\\text{ eV}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Rotational spacing is <strong>2B</strong>; first line ($J=0\\to 1$) is at $2B$; convert $\\text{cm}^{-1} \\to \\text{m}^{-1}$ ($\times 100$) when using SI $h, c$.',
  'Isotopic scaling: $B \\propto \\mu^{-1}$ (rotational) vs. $\\bar{\\nu}_0, \\text{ZPE} \\propto \\mu^{-1/2}$ (vibrational).',
  'Normal modes: linear $= 3N-5$, non-linear $= 3N-6$ (benzene $= 30$).',
  'Mutual exclusion applies <strong>only</strong> to molecules with a center of inversion $i$.',
  'Beer–Lambert shortcut: if concentration multiplies by $k$, transmittance raises to the power $k$ ($T\' = T^k$).',
  'NMR frequency scales linearly with $B_0$ ($\\nu = g_N\\beta_N B_0 / h$); chemical shift $\\delta$ (ppm) is field-independent.'
])}
{{CTA}}`
