import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet covering the birth of quantum theory: blackbody radiation, photoelectric effect, Compton scattering, matter waves, Bohr model, Franck-Hertz, and X-rays.',
  refs: ['Arthur Beiser — Concepts of Modern Physics', 'H. C. Verma — Concepts of Physics Vol. 2', 'IIT JAM PH Official PYQs (2016–2026)'],
  scope: 'Blackbody radiation (Planck, Wien, Stefan-Boltzmann, Rayleigh-Jeans), Photoelectric effect & photon flux, Compton scattering, de Broglie waves, Davisson-Germer, Heisenberg uncertainty principle, Bohr model & hydrogen spectra, Franck-Hertz experiment, Continuous (Duane-Hunt) & characteristic (Moseley) X-rays',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '22 (2016–2026)'],
  ['Format', '13 NAT · 6 MCQ · 3 MSQ'],
  ['High-Yield', 'Blackbody & Photoelectric (12), Compton & X-rays (8)'],
  ['Top Traps', 'ρ(ν)→ρ(λ) Jacobian, Kα uses (Z−1), eV↔J slips'],
])}

${MAP('Big-Picture Concept Map — Origins of Quantum Physics', `<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="qo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L10 5L2 9z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="18" width="118" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="67" y="36" text-anchor="middle" font-weight="700" fill="#1e3a8a">Blackbody</text>
  <text x="67" y="51" text-anchor="middle" font-size="9.5" fill="#1d4ed8">E = nhν (Planck 1900)</text>

  <rect x="150" y="18" width="118" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="209" y="36" text-anchor="middle" font-weight="700" fill="#1e3a8a">Photoelectric</text>
  <text x="209" y="51" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Kmax = hν − φ (1905)</text>

  <rect x="292" y="18" width="118" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="351" y="36" text-anchor="middle" font-weight="700" fill="#1e3a8a">Compton Effect</text>
  <text x="351" y="51" text-anchor="middle" font-size="9.5" fill="#1d4ed8">p = h/λ, Δλ = λC(1−cosθ)</text>

  <rect x="434" y="18" width="118" height="44" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="493" y="36" text-anchor="middle" font-weight="700" fill="#14532d">de Broglie</text>
  <text x="493" y="51" text-anchor="middle" font-size="9.5" fill="#15803d">λ = h/p · Davisson-Germer</text>

  <rect x="576" y="18" width="96" height="44" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="624" y="36" text-anchor="middle" font-weight="700" fill="#14532d">Uncertainty</text>
  <text x="624" y="51" text-anchor="middle" font-size="9.5" fill="#15803d">Δx·Δp ≥ ħ/2</text>

  <line x1="126" y1="40" x2="148" y2="40" stroke="#475569" stroke-width="1.3" marker-end="url(#qo-arr)"/>
  <line x1="268" y1="40" x2="290" y2="40" stroke="#475569" stroke-width="1.3" marker-end="url(#qo-arr)"/>
  <line x1="410" y1="40" x2="432" y2="40" stroke="#475569" stroke-width="1.3" marker-end="url(#qo-arr)"/>
  <line x1="552" y1="40" x2="574" y2="40" stroke="#475569" stroke-width="1.3" marker-end="url(#qo-arr)"/>

  <rect x="112" y="96" width="144" height="44" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="184" y="114" text-anchor="middle" font-weight="700" fill="#713f12">Bohr Atom &amp; Spectra</text>
  <text x="184" y="129" text-anchor="middle" font-size="9.5" fill="#854d0e">L = nħ · En = −13.6 Z²/n² eV</text>

  <rect x="284" y="96" width="144" height="44" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="356" y="114" text-anchor="middle" font-weight="700" fill="#713f12">Franck–Hertz Exp.</text>
  <text x="356" y="129" text-anchor="middle" font-size="9.5" fill="#854d0e">Discrete 4.9 eV Hg dips</text>

  <rect x="456" y="96" width="152" height="44" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="532" y="114" text-anchor="middle" font-weight="700" fill="#831843">X-Rays (Lab &amp; Atomic)</text>
  <text x="532" y="129" text-anchor="middle" font-size="9.5" fill="#9d174d">Duane–Hunt &amp; Moseley Law</text>

  <path d="M 493 62 L 493 78 L 184 78 L 184 94" fill="none" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#qo-arr)"/>
  <line x1="256" y1="118" x2="282" y2="118" stroke="#475569" stroke-width="1.3" marker-end="url(#qo-arr)"/>
  <line x1="428" y1="118" x2="454" y2="118" stroke="#475569" stroke-width="1.3" marker-end="url(#qo-arr)"/>
</svg>`, 'Particle nature of light (top left) → wave nature of matter (top right) → quantized atomic energy levels & X-ray emission (bottom).')}

<h3 data-sec="1. Blackbody Radiation & Planck's Law">1. Blackbody Radiation &amp; Planck's Law</h3>
${C('An ideal blackbody absorbs all incident radiation ($a = 1$) and emits a universal thermal spectrum depending <b>only</b> on its absolute temperature $T$. Classical equipartition gave each cavity mode average energy $k_B T$, causing the <b>ultraviolet catastrophe</b> at high frequencies ($\\nu \\to \\infty$). Planck resolved this by quantizing oscillator energies as $E_n = nh\\nu$.')}

${bento(
  span(12, F('Planck Spectral Energy Density (frequency & wavelength)', '$\\rho_T(\\nu) = \\dfrac{8\\pi h \\nu^3}{c^3} \\dfrac{1}{e^{h\\nu/k_B T} - 1} \\qquad \\rho_T(\\lambda) = \\dfrac{8\\pi h c}{\\lambda^5} \\dfrac{1}{e^{hc/\\lambda k_B T} - 1}$', 'SI: J m⁻³ Hz⁻¹ and J m⁻⁴')),
  span(6, F('Jacobian Conversion (PYQ 2025!)', '$\\rho_T(\\lambda) = \\rho_T(\\nu)\\left|\\dfrac{d\\nu}{d\\lambda}\\right| = \\dfrac{c}{\\lambda^2}\\rho_T(\\nu) = \\dfrac{\\nu^2}{c}\\rho_T(\\nu)$', 'Never just substitute λ = c/ν!')),
  span(6, F('Stefan–Boltzmann Law', '$u = \\dfrac{4\\sigma}{c} T^4 = aT^4, \\quad P = e\\sigma A T^4$', 'σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴')),
  span(6, F('Wien’s Displacement Law', '$\\lambda_{\\max} T = b = 2.898 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$', 'Peak height ∝ T⁵; Area ∝ T⁴')),
  span(6, F('Rayleigh–Jeans Limit ($h\\nu \\ll k_B T$)', '$\\rho_{\\text{RJ}}(\\nu) = \\dfrac{8\\pi \\nu^2}{c^3} k_B T, \\quad \\rho_{\\text{RJ}}(\\lambda) = \\dfrac{8\\pi k_B T}{\\lambda^4}$', 'Valid at long λ / low ν only')),
)}

<figure class="fig">
<svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <rect x="0" y="0" width="640" height="210" fill="#fafafa" rx="8"/>
  <!-- Axes -->
  <line x1="65" y1="175" x2="600" y2="175" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="65" y1="175" x2="65" y2="20" stroke="#1e293b" stroke-width="1.6"/>
  <text x="335" y="198" text-anchor="middle" font-weight="600" fill="#0f172a">Wavelength λ (μm)</text>
  <text x="20" y="100" text-anchor="middle" font-weight="600" fill="#0f172a" transform="rotate(-90 20 100)">u(λ) (arb. units)</text>
  <!-- Ticks -->
  <text x="150" y="189" text-anchor="middle" fill="#475569" font-size="10">0.5</text>
  <text x="240" y="189" text-anchor="middle" fill="#475569" font-size="10">1.0</text>
  <text x="330" y="189" text-anchor="middle" fill="#475569" font-size="10">1.5</text>
  <text x="420" y="189" text-anchor="middle" fill="#475569" font-size="10">2.0</text>
  <text x="510" y="189" text-anchor="middle" fill="#475569" font-size="10">2.5</text>
  <!-- Planck 2T (higher, left-shifted) -->
  <path d="M 75 174 C 100 160, 125 32, 155 32 C 195 32, 260 120, 360 155 C 440 169, 520 172, 585 173" fill="#dbeafe" fill-opacity="0.35" stroke="#2563eb" stroke-width="2.4"/>
  <!-- Planck T (lower, right-shifted) -->
  <path d="M 85 174 C 145 172, 210 112, 265 112 C 320 112, 390 152, 470 166 C 520 171, 560 173, 585 174" fill="#fed7aa" fill-opacity="0.35" stroke="#ea580c" stroke-width="2.2"/>
  <!-- Rayleigh-Jeans divergence -->
  <path d="M 142 22 C 155 75, 195 118, 255 138 C 340 160, 460 168, 585 171" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/>
  <!-- Peak markers -->
  <line x1="155" y1="32" x2="155" y2="175" stroke="#2563eb" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="163" y="45" fill="#1d4ed8" font-weight="700" font-size="10">λmax(2T) = ½λmax(T)</text>
  <line x1="265" y1="112" x2="265" y2="175" stroke="#ea580c" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="273" y="106" fill="#c2410c" font-weight="700" font-size="10">Planck (T)</text>
  <text x="108" y="34" fill="#b91c1c" font-weight="600" font-size="9.5">UV Catastrophe</text>
  <text x="108" y="46" fill="#b91c1c" font-size="9">(Rayleigh–Jeans)</text>
  <!-- Legend -->
  <rect x="432" y="22" width="160" height="62" rx="6" fill="#fff" stroke="#cbd5e1"/>
  <line x1="442" y1="37" x2="466" y2="37" stroke="#2563eb" stroke-width="2.4"/><text x="472" y="40" font-size="10" fill="#1e293b">Planck at 2T (Area 16×)</text>
  <line x1="442" y1="54" x2="466" y2="54" stroke="#ea580c" stroke-width="2.2"/><text x="472" y="57" font-size="10" fill="#1e293b">Planck at T (Peak ∝ T⁵)</text>
  <line x1="442" y1="71" x2="466" y2="71" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/><text x="472" y="74" font-size="10" fill="#1e293b">Rayleigh–Jeans (∝ λ⁻⁴)</text>
</svg>
<figcaption>Blackbody spectral energy density $u_T(\lambda)$ vs $\lambda$. Doubling $T$ halves $\lambda_{\max}$, multiplies peak height by $2^5 = 32$, and multiplies total area (energy density $u$) by $2^4 = 16$.</figcaption>
</figure>

${trap('When converting $\rho_T(\nu)$ to $\rho_T(\lambda)$ (JAM 2025 q48), energy conservation in an interval requires $\rho_T(\lambda)\,d\lambda = -\rho_T(\nu)\,d\nu$. Since $\nu = c/\lambda$, we must multiply by $|d\nu/d\lambda| = c/\lambda^2 = \nu^2/c$.')}

${key('For a spherical blackbody of radius $R$ at temperature $T$, radiated power is $P = 4\\pi R^2 \\sigma T^4$. Equal power for two blackbodies implies $R_1/R_2 = (T_2/T_1)^2$.')}

<h3 data-sec="2. Photoelectric Effect & Photon Statistics">2. Photoelectric Effect &amp; Photon Statistics</h3>
${C('When electromagnetic radiation of frequency $\nu \ge \nu_0$ strikes a metal surface of work function $\phi = h\nu_0 = hc/\lambda_0$, electrons are ejected instantaneously (no time lag). Each photon transfers its entire energy $h\nu$ to a single electron.')}

${bento(
  span(6, F('Einstein Photoelectric Equation', '$K_{\\max} = eV_0 = h\\nu - \\phi = \\dfrac{hc}{\\lambda} - \\dfrac{hc}{\\lambda_0}$', 'Shortcut: hc ≈ 1240 eV·nm = 12400 eV·Å')),
  span(6, F('Photon Flux & Photocurrent', '$\\Phi = \\dfrac{P}{h\\nu}, \\quad N_e = \\eta \\cdot \\Phi \\cdot \\dfrac{A}{4\\pi r^2}, \\quad I_s = e N_e$', 'η = quantum efficiency; r = distance from point source')),
)}

<figure class="fig">
<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <rect x="0" y="0" width="640" height="190" fill="#fafafa" rx="8"/>
  <!-- Axes -->
  <line x1="80" y1="125" x2="590" y2="125" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="80" y1="175" x2="80" y2="20" stroke="#1e293b" stroke-width="1.5"/>
  <text x="565" y="142" font-weight="600" fill="#0f172a">Frequency ν</text>
  <text x="36" y="34" font-weight="600" fill="#0f172a">V₀</text>
  <!-- Metal A -->
  <line x1="190" y1="125" x2="430" y2="25" stroke="#2563eb" stroke-width="2.4"/>
  <line x1="80" y1="171" x2="190" y2="125" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="190" cy="125" r="4" fill="#2563eb"/>
  <text x="190" y="142" text-anchor="middle" fill="#1d4ed8" font-weight="600" font-size="10">ν₀A</text>
  <text x="415" y="25" fill="#1d4ed8" font-weight="700">Metal A (φA)</text>
  <text x="72" y="172" text-anchor="end" fill="#1d4ed8" font-size="9.5">−φA/e</text>
  <!-- Metal B -->
  <line x1="295" y1="125" x2="535" y2="25" stroke="#16a34a" stroke-width="2.4"/>
  <line x1="80" y1="168" x2="295" y2="125" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.5"/>
  <circle cx="295" cy="125" r="4" fill="#16a34a"/>
  <text x="295" y="142" text-anchor="middle" fill="#15803d" font-weight="600" font-size="10">ν₀B</text>
  <text x="515" y="25" fill="#15803d" font-weight="700">Metal B (φB &gt; φA)</text>
  <!-- Slope annotation -->
  <path d="M 320 71 L 392 71 L 392 41" fill="none" stroke="#475569" stroke-width="1.3"/>
  <text x="356" y="84" text-anchor="middle" fill="#334155" font-size="10">Δν</text>
  <text x="404" y="60" fill="#334155" font-size="10">ΔV₀</text>
  <text x="455" y="96" fill="#0f172a" font-weight="700" font-size="10.5">Slope = h/e (universal!)</text>
</svg>
<figcaption>Stopping potential $V_0$ vs incident frequency $\\nu$ for two metals. Lines are strictly parallel with slope $h/e$; intercept gives $-\\phi/e$ and x-intercept gives threshold frequency $\\nu_0$.</figcaption>
</figure>

${VS('Wave Theory vs Photon Theory of Photoelectric Effect', [
  ['Threshold frequency $\\nu_0$', 'Not expected (high intensity should eject at any $\\nu$)', 'Natural: requires $h\\nu \\ge \\phi$'],
  ['Max kinetic energy $K_{\\max}$', 'Should increase with intensity', 'Depends only on $\\nu$, independent of intensity'],
  ['Saturation current $I_s$', 'Proportional to intensity', 'Proportional to intensity (more photons/s)'],
  ['Emission time lag', 'Long delay at low intensity', 'Instantaneous ($< 10^{-9}\\text{ s}$)'],
])}

<h3 data-sec="3. Compton Scattering">3. Compton Scattering</h3>
${C('Compton scattering is the elastic collision between an incident X-ray/γ-ray photon ($E = h\nu, p = h/\lambda$) and a <b>stationary free electron</b> ($m_e c^2 = 0.511\text{ MeV}$). Applying relativistic energy and momentum conservation yields a wavelength shift that depends <b>only</b> on the scattering angle $\theta$.')}

${bento(
  span(6, F('Compton Shift Formula', '$\\Delta\\lambda = \\lambda\' - \\lambda = \\lambda_C(1 - \\cos\\theta)$', 'λ_C = h/(m_e c) = 0.02426 Å')),
  span(6, F('Max Shift & Recoil Electron KE', '$\\Delta\\lambda_{\\max} = 2\\lambda_C \\approx 0.0485\\text{ Å}, \\quad K_e = hc\\left(\\dfrac{1}{\\lambda} - \\dfrac{1}{\\lambda\'}\\right)$', 'Occurs at θ = 180° (backscattering)')),
)}

<figure class="fig">
<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="qo-c1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M2 1L10 5L2 9z" fill="#2563eb"/>
    </marker>
    <marker id="qo-c2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M2 1L10 5L2 9z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="165" fill="#fafafa" rx="8"/>
  <!-- Reference axis -->
  <line x1="80" y1="88" x2="540" y2="88" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <!-- Incident photon -->
  <line x1="90" y1="88" x2="262" y2="88" stroke="#2563eb" stroke-width="2.4" marker-end="url(#qo-c1)"/>
  <text x="175" y="75" text-anchor="middle" fill="#1d4ed8" font-weight="700">Incident photon: λ, hν</text>
  <!-- Target electron -->
  <circle cx="275" cy="88" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <text x="275" y="92" text-anchor="middle" font-weight="700" font-size="10" fill="#1e3a8a">e⁻</text>
  <text x="275" y="114" text-anchor="middle" font-size="9.5" fill="#475569">at rest</text>
  <!-- Scattered photon -->
  <line x1="283" y1="82" x2="455" y2="25" stroke="#2563eb" stroke-width="2.2" marker-end="url(#qo-c1)"/>
  <text x="415" y="28" fill="#1d4ed8" font-weight="700">Scattered photon: λ′ &gt; λ</text>
  <!-- Angle theta -->
  <path d="M 332 88 A 56 56 0 0 0 325 66" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="342" y="76" fill="#1d4ed8" font-weight="700">θ</text>
  <!-- Recoil electron -->
  <line x1="283" y1="94" x2="440" y2="145" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qo-c2)"/>
  <text x="450" y="149" fill="#b91c1c" font-weight="700">Recoil e⁻ (p, Kₑ)</text>
  <!-- Angle phi -->
  <path d="M 326 88 A 50 50 0 0 1 320 106" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <text x="334" y="106" fill="#b91c1c" font-weight="700">φ</text>
</svg>
<figcaption>Compton scattering geometry. The scattered photon always has $\lambda' \ge \lambda$ ($h\nu' \le h\nu$), and the fractional energy loss $\Delta E / E = \Delta\lambda / \lambda'$ is much larger for γ-rays than for visible light.</figcaption>
</figure>

${key('For the same scattering angle $\theta$, the absolute shift $\Delta\lambda = \lambda_C(1-\cos\theta)$ is <b>identical</b> for X-rays and γ-rays (JAM 2024 MSQ). However, the <b>fractional shift</b> $\Delta\lambda/\lambda$ is far larger for shorter-wavelength γ-rays.')}

<h3 data-sec="4. de Broglie Waves, Davisson–Germer & Uncertainty">4. de Broglie Waves, Davisson–Germer &amp; Uncertainty</h3>
${C('Louis de Broglie proposed wave–particle duality for matter: any particle with momentum $p$ behaves as a wave of wavelength $\lambda = h/p$. This was confirmed experimentally by <b>Davisson–Germer</b> electron diffraction off a Ni(111) crystal ($d = 0.91\text{ Å}$, sharp peak at $V = 54\text{ V}, \phi = 50^\circ$).')}

${bento(
  span(6, F('de Broglie Wavelength (General & Accelerated e⁻)', '$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{\\sqrt{2mK}}, \\qquad \\lambda_e \\approx \\dfrac{12.27}{\\sqrt{V(\\text{volts})}}\\text{ Å}$', 'Non-relativistic; use p = √(K² + 2Kmc²)/c if relativistic')),
  span(6, F('Davisson–Germer / Bragg Diffraction', '$D\\sin\\phi = n\\lambda \\quad (\\text{surface}), \\qquad 2d\\sin\\theta = n\\lambda \\quad (\\text{Bragg})$', 'Here θ = 90° − φ/2 is the glancing angle')),
  span(6, F('Heisenberg Uncertainty Principle', '$\\Delta x\\,\\Delta p_x \\ge \\dfrac{\\hbar}{2}, \\qquad \\Delta E\\,\\Delta t \\ge \\dfrac{\\hbar}{2}$', 'ħ = h/2π = 1.055 × 10⁻³⁴ J·s')),
  span(6, F('Thermal de Broglie Wavelength', '$\\lambda_{\\text{th}} = \\dfrac{h}{\\sqrt{3 m k_B T}} \\text{ (3D gas)}$', 'Used for neutrons & cold atoms')),
)}

<h3 data-sec="5. Bohr Model, Hydrogen Spectra & Franck–Hertz">5. Bohr Model, Hydrogen Spectra &amp; Franck–Hertz</h3>
${C('Bohr quantized orbital angular momentum as $L = mvr = n\hbar$ ($n = 1, 2, 3, \dots$) and assumed radiation is emitted/absorbed only during quantum jumps $h\nu = |E_i - E_f|$. The <b>Franck–Hertz experiment</b> (1914) provided direct non-optical proof of discrete energy levels by showing periodic current drops every $4.9\text{ V}$ in mercury vapour.')}

${bento(
  span(6, F('Bohr Radius, Speed & Energy', '$r_n = 0.529\\dfrac{n^2}{Z}\\text{ Å}, \\quad v_n = \\dfrac{c\\alpha Z}{n} = 2.19\\times 10^6 \\dfrac{Z}{n}\\text{ m/s}$', 'α = e²/(4πε₀ħc) ≈ 1/137')),
  span(6, F('Energy Levels & Rydberg Formula', '$E_n = -13.6\\dfrac{Z^2}{n^2}\\text{ eV}, \\quad \\dfrac{1}{\\lambda} = RZ^2\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)$', 'R∞ = 1.097 × 10⁷ m⁻¹; reduced mass: μ = mM/(m+M)')),
)}

<figure class="fig">
<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="qo-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M2 1L10 5L2 9z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="205" fill="#fafafa" rx="8"/>
  <!-- Energy levels -->
  <line x1="90" y1="22" x2="545" y2="22" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="82" y="26" text-anchor="end" font-size="10" fill="#334155">n = ∞</text>
  <text x="553" y="26" font-size="10" fill="#334155">0 eV</text>

  <line x1="90" y1="45" x2="545" y2="45" stroke="#1e293b" stroke-width="1.4"/>
  <text x="82" y="49" text-anchor="end" font-size="10" fill="#1e293b">n = 4</text>
  <text x="553" y="49" font-size="10" fill="#1e293b">−0.85 eV</text>

  <line x1="90" y1="68" x2="545" y2="68" stroke="#1e293b" stroke-width="1.5"/>
  <text x="82" y="72" text-anchor="end" font-size="10" fill="#1e293b">n = 3</text>
  <text x="553" y="72" font-size="10" fill="#1e293b">−1.51 eV</text>

  <line x1="90" y1="108" x2="545" y2="108" stroke="#1e293b" stroke-width="1.8"/>
  <text x="82" y="112" text-anchor="end" font-size="10" fill="#1e293b">n = 2</text>
  <text x="553" y="112" font-size="10" fill="#1e293b">−3.40 eV</text>

  <line x1="90" y1="178" x2="545" y2="178" stroke="#0f172a" stroke-width="2.4"/>
  <text x="82" y="182" text-anchor="end" font-weight="700" font-size="10.5" fill="#0f172a">n = 1</text>
  <text x="553" y="182" font-weight="700" font-size="10.5" fill="#0f172a">−13.6 eV</text>

  <!-- Lyman (UV) -->
  <line x1="145" y1="108" x2="145" y2="173" stroke="#7c3aed" stroke-width="2" marker-end="url(#qo-b)"/>
  <line x1="170" y1="68" x2="170" y2="173" stroke="#7c3aed" stroke-width="2" marker-end="url(#qo-b)"/>
  <line x1="195" y1="45" x2="195" y2="173" stroke="#7c3aed" stroke-width="2" marker-end="url(#qo-b)"/>
  <text x="170" y="196" text-anchor="middle" fill="#6d28d9" font-weight="700" font-size="10.5">Lyman (UV)</text>

  <!-- Balmer (Visible) -->
  <line x1="305" y1="68" x2="305" y2="103" stroke="#e11d48" stroke-width="2" marker-end="url(#qo-b)"/>
  <line x1="335" y1="45" x2="335" y2="103" stroke="#0ea5e9" stroke-width="2" marker-end="url(#qo-b)"/>
  <line x1="365" y1="22" x2="365" y2="103" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#qo-b)"/>
  <text x="335" y="128" text-anchor="middle" fill="#be123c" font-weight="700" font-size="10.5">Balmer (Visible)</text>

  <!-- Paschen (IR) -->
  <line x1="465" y1="45" x2="465" y2="63" stroke="#d97706" stroke-width="2" marker-end="url(#qo-b)"/>
  <line x1="495" y1="22" x2="495" y2="63" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#qo-b)"/>
  <text x="480" y="88" text-anchor="middle" fill="#b45309" font-weight="700" font-size="10.5">Paschen (IR)</text>
</svg>
<figcaption>Hydrogen atom energy level diagram. Lyman ends at $n_1=1$ (UV), Balmer at $n_1=2$ (visible: $H_\alpha = 656\text{ nm}$), and Paschen at $n_1=3$ (near IR).</figcaption>
</figure>

<h3 data-sec="6. X-Rays: Duane–Hunt & Moseley's Law">6. X-Rays: Duane–Hunt &amp; Moseley's Law</h3>
${C('When electrons accelerated through a potential difference $V$ strike a high-$Z$ metal target, two spectra are produced: (1) a <b>continuous Bremsstrahlung</b> spectrum with a sharp short-wavelength cutoff $\lambda_{\min}$ (Duane–Hunt law), and (2) sharp <b>characteristic peaks</b> ($K_\alpha, K_\beta, \dots$) arising from inner-shell transitions obeying <b>Moseley’s law</b>.')}

${bento(
  span(6, F('Duane–Hunt Cutoff Wavelength', '$\\lambda_{\\min} = \\dfrac{hc}{eV} \\approx \\dfrac{12400}{V(\\text{volts})}\\text{ Å}$', 'Depends ONLY on tube voltage V, NOT target Z')),
  span(6, F('Moseley’s Law (Characteristic X-rays)', '$\\sqrt{\\nu} = a(Z - b), \\quad \\dfrac{1}{\\lambda_{K\\alpha}} = \\dfrac{3}{4} R (Z - 1)^2$', 'Screening constant b = 1 for K-series, b ≈ 7.4 for L-series')),
)}

<figure class="fig">
<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <rect x="0" y="0" width="640" height="190" fill="#fafafa" rx="8"/>
  <line x1="70" y1="160" x2="590" y2="160" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="70" y1="160" x2="70" y2="20" stroke="#1e293b" stroke-width="1.6"/>
  <text x="330" y="180" text-anchor="middle" font-weight="600" fill="#0f172a">Wavelength λ (Å)</text>
  <text x="24" y="92" text-anchor="middle" font-weight="600" fill="#0f172a" transform="rotate(-90 24 92)">Intensity I(λ)</text>
  <!-- Continuous + K_beta + K_alpha peaks -->
  <path d="M 140 160 C 155 118, 185 88, 230 84 L 265 88 L 272 48 L 279 92 C 305 97, 340 105, 370 110 L 378 24 L 386 114 C 440 128, 505 142, 575 152" fill="#e0e7ff" fill-opacity="0.45" stroke="#4f46e5" stroke-width="2.2"/>
  <!-- Cutoff label -->
  <circle cx="140" cy="160" r="3.5" fill="#dc2626"/>
  <text x="140" y="148" text-anchor="middle" fill="#b91c1c" font-weight="700" font-size="10">λmin = hc/eV</text>
  <!-- Peak labels -->
  <text x="272" y="40" text-anchor="middle" fill="#312e81" font-weight="700" font-size="10.5">Kβ (n=3→1)</text>
  <text x="378" y="17" text-anchor="middle" fill="#312e81" font-weight="700" font-size="10.5">Kα (n=2→1)</text>
  <text x="485" y="122" fill="#4338ca" font-size="10">Continuous</text>
  <text x="485" y="134" fill="#4338ca" font-size="10">(Bremsstrahlung)</text>
</svg>
<figcaption>Typical X-ray emission spectrum showing the Duane–Hunt cutoff $\lambda_{\min}$ and sharp characteristic $K_\beta$ and $K_\alpha$ lines superimposed on the continuous background.</figcaption>
</figure>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Photoelectric Effect — Max Kinetic Energy (JAM PH 2026 q48)',
  'Light of wavelength $500\\text{ nm}$ is incident on Na metal with threshold wavelength $600\\text{ nm}$. Find $K_{\\max}$ in eV.',
  '$K_{\\max} = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right) = 1240\\left(\\frac{1}{500} - \\frac{1}{600}\\right) = 1240 \\times \\frac{1}{3000} \\approx \\mathbf{0.41\\text{ eV}}$. (Accepted range: 0.38–0.44 eV.)')}

${ex('2. Planck Density Conversion ρ(ν) → ρ(λ) (JAM PH 2025 q48)',
  'At temperature $T$, $\\rho_T(\\nu) = 8 \\times 10^{-18}\\text{ J m}^{-3}\\text{ Hz}^{-1}$ at $\\nu = 3 \\times 10^{14}\\text{ Hz}$. Find $\\rho_T(\\lambda)$ in units of $10^2\\text{ J m}^{-4}$.',
  '$\\rho_T(\\lambda) = \\rho_T(\\nu)\\frac{\\nu^2}{c} = (8\\times 10^{-18}) \\times \\frac{9\\times 10^{28}}{3\\times 10^8} = 24 \\times 10^2\\text{ J m}^{-4}$. Answer: $\\mathbf{24.0}$.')}

${ex('3. Photon Flux & Quantum Efficiency (JAM PH 2023 q52)',
  'A $1\\text{ W}$ isotropic source emits $2\\text{ eV}$ photons. A detector of area $10^{-4}\\text{ m}^2$ is $1\\text{ m}$ away with $10\\%$ efficiency. Find photoelectrons emitted per second.',
  'Total photons/s: $\\Phi = \\frac{1}{2 \\times 1.6\\times 10^{-19}} = 3.125 \\times 10^{18}\\text{ s}^{-1}$. Fraction hitting detector: $\\frac{A}{4\\pi r^2} = \\frac{10^{-4}}{4\\pi}$. Thus $N_e = 0.1 \\times 3.125\\times 10^{18} \\times \\frac{10^{-4}}{4\\pi} \\approx \\mathbf{2.49 \\times 10^{12}\\text{ s}^{-1}}$.')}

${ex('4. X-Ray Tube: Ratio λe / λmin (JAM PH 2023 q51)',
  'In an X-ray tube operating at $V = 20\\text{ kV}$, find the ratio of incident electron de Broglie wavelength $\\lambda_e$ to cutoff X-ray wavelength $\\lambda_{\\min}$.',
  '$\\lambda_e = \\frac{12.27}{\\sqrt{20000}} \\approx 0.0868\\text{ Å}$. $\\lambda_{\\min} = \\frac{12400}{20000} = 0.620\\text{ Å}$. Ratio $= \\frac{0.0868}{0.620} \\approx \\mathbf{0.14}$.')}

${ex('5. Moseley’s Law for Molybdenum Kα (JAM PH 2021 q60)',
  'Calculate the wavelength of characteristic $K_\\alpha$ X-ray photons from Mo ($Z = 42$). Given $R = 1.09\\times 10^7\\text{ m}^{-1}$.',
  '$\\frac{1}{\\lambda_{K\\alpha}} = \\frac{3}{4} R (Z - 1)^2 = \\frac{3}{4}(1.09\\times 10^7)(41)^2 = 1.374\\times 10^{10}\\text{ m}^{-1} \\Rightarrow \\lambda_{K\\alpha} \\approx \\mathbf{0.73\\text{ Å}}$.')}

${ex('6. Maximum Compton Scattered Wavelength (JAM PH 2020 q47)',
  'Incident X-rays of $\\lambda = 0.500\\text{ Å}$ scatter off free electrons ($\\lambda_C = 0.024\\text{ Å}$). Find the longest scattered wavelength possible.',
  'Longest $\\lambda\'$ occurs at $\\theta = 180^\\circ$: $\\lambda\'_{\\max} = \\lambda + 2\\lambda_C = 0.500 + 2(0.024) = \\mathbf{0.548\\text{ Å}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the JAM PH exam hall', [
  '<b>Constants to memorize:</b> $hc \\approx 1240\\text{ eV}\\cdot\\text{nm} = 12400\\text{ eV}\\cdot\\text{Å}$; $\\lambda_C = 0.0243\\text{ Å}$; $R_\\infty = 1.097\\times 10^7\\text{ m}^{-1}$; $a_0 = 0.529\\text{ Å}$.',
  '<b>Blackbody Jacobian:</b> Always multiply $\\rho_T(\\nu)$ by $\\nu^2/c$ (or $c/\\lambda^2$) to get $\\rho_T(\\lambda)$.',
  '<b>Compton trap:</b> $\\Delta\\lambda$ depends only on $\\theta$ (independent of $\\lambda$), whereas $\\Delta\\lambda/\\lambda$ is larger for γ-rays.',
  '<b>Moseley trap:</b> Use $(Z-1)^2$ for $K_\\alpha$, never $Z^2$!',
  '<b>Photoelectric flux:</b> Remember the $1/(4\\pi r^2)$ geometric factor for an isotropic point source.',
])}
{{CTA}}`
