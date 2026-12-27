import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM PH master sheet on Maxwell’s equations, displacement current, Poynting theorem, plane EM waves in vacuum/dielectrics/conductors, skin depth, boundary conditions, Fresnel equations, Brewster’s angle, and TIR.',
  refs: ['Griffiths — Introduction to Electrodynamics (Ch. 7–9)', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Displacement current · Maxwell’s 4 equations (diff. & integral) · Continuity & monopole extension · Boundary conditions · Plane EM waves in vacuum · Poynting vector & radiation pressure · EM waves in dielectrics & conductors (skin depth) · Fresnel equations, Brewster’s angle & TIR',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '22 tagged (12 MCQ · 7 NAT · 3 MSQ)'],
  ['Top subtopic', 'Displacement & Maxwell (11 PYQs)'],
  ['Optical / Wave', 'Reflection–Refraction (7) · Plane waves (4)'],
  ['Exam traps', 'E vs E₀ in I · D₂ normal continuity · k·E = 0'],
])}

${MAP('Big-Picture Concept Map: Maxwell’s Equations to Optics', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mxw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="140" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="78" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Ampère–Maxwell</text>
  <text x="78" y="59" text-anchor="middle" font-size="9.5" fill="#1e40af">Jd = ε₀ ∂E/∂t · ∇·J = −∂ρ/∂t</text>

  <rect x="180" y="20" width="142" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="251" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Maxwell’s 4 Eqns</text>
  <text x="251" y="59" text-anchor="middle" font-size="9.5" fill="#166534">Diff. · Integral · Media</text>

  <rect x="354" y="20" width="148" height="52" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="428" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Plane EM Waves</text>
  <text x="428" y="59" text-anchor="middle" font-size="9.5" fill="#854d0e">E ⊥ B ⊥ k · c = 1/√(μ₀ε₀)</text>

  <rect x="534" y="20" width="138" height="52" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="603" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Interface Optics</text>
  <text x="603" y="59" text-anchor="middle" font-size="9.5" fill="#9d174d">Fresnel · Brewster · TIR</text>

  <line x1="148" y1="46" x2="177" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#mxw-arr)"/>
  <line x1="322" y1="46" x2="351" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#mxw-arr)"/>
  <line x1="502" y1="46" x2="531" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#mxw-arr)"/>

  <rect x="92" y="96" width="150" height="44" rx="7" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="167" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Boundary Conditions</text>
  <text x="167" y="129" text-anchor="middle" font-size="9" fill="#475569">E∥, H∥, D⊥, B⊥ at interface</text>

  <rect x="268" y="96" width="156" height="44" rx="7" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="346" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Poynting &amp; Pressure</text>
  <text x="346" y="129" text-anchor="middle" font-size="9" fill="#475569">S = (E × B)/μ₀ · Prad = I/c</text>

  <rect x="450" y="96" width="156" height="44" rx="7" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="528" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Conductors &amp; Skin Depth</text>
  <text x="528" y="129" text-anchor="middle" font-size="9" fill="#475569">δ = √(2/(ωμσ)) · Loss tan δ</text>

  <line x1="251" y1="72" x2="180" y2="94" stroke="#475569" stroke-width="1.2" marker-end="url(#mxw-arr)"/>
  <line x1="428" y1="72" x2="365" y2="94" stroke="#475569" stroke-width="1.2" marker-end="url(#mxw-arr)"/>
  <line x1="428" y1="72" x2="510" y2="94" stroke="#475569" stroke-width="1.2" marker-end="url(#mxw-arr)"/>
</svg>`, 'Complete logical flow from Maxwell’s consistency fix to EM waves in media and optical reflection/refraction.')}

<h3 data-sec="Displacement Current & Continuity">1. Displacement Current &amp; Continuity Equation</h3>
${C('Before Maxwell, Ampère’s law $\\nabla \\times \\vec{B} = \\mu_0 \\vec{J}$ violated the continuity equation $\\nabla \\cdot \\vec{J} = -\\partial\\rho/\\partial t$ because the divergence of any curl is identically zero ($\\nabla \\cdot (\\nabla \\times \\vec{B}) = 0$), whereas $\\nabla \\cdot \\vec{J} \\neq 0$ whenever charge density changes in time (such as inside a charging capacitor). Adding the displacement current density $\\vec{J}_d = \\varepsilon_0 \\partial\\vec{E}/\\partial t$ restores exact mathematical consistency.')}

${bento(
  span(6, F('Continuity equation', '$\\nabla \\cdot \\vec{J} + \\dfrac{\\partial \\rho}{\\partial t} = 0$', 'Charge conservation in differential form')),
  span(6, F('Displacement current density', '$\\vec{J}_d = \\varepsilon_0 \\dfrac{\\partial \\vec{E}}{\\partial t} = \\dfrac{\\partial \\vec{D}}{\\partial t}$', 'In a linear medium, $\\vec{D} = \\varepsilon \\vec{E}$')),
  span(6, F('Displacement current', '$I_d = \\varepsilon_0 \\dfrac{d\\Phi_E}{dt} = \\varepsilon A \\dfrac{dE}{dt}$', 'Equals conduction current $I_c$ in a series capacitor')),
  span(6, F('Conduction vs displacement', '$\\dfrac{|\\vec{J}_c|}{|\\vec{J}_d|} = \\dfrac{\\sigma}{\\omega \\varepsilon}$', 'Equal when $\\sigma = \\omega \\varepsilon = 2\\pi f \\varepsilon_0 \\varepsilon_r$'))
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mxw-ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="mxw-ar3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Left wire -->
  <line x1="60" y1="78" x2="230" y2="78" stroke="#334155" stroke-width="4"/>
  <line x1="115" y1="62" x2="175" y2="62" stroke="#dc2626" stroke-width="1.8" marker-end="url(#mxw-ar3)"/>
  <text x="145" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Ic (conduction)</text>
  <!-- Plates -->
  <rect x="230" y="24" width="12" height="108" fill="#64748b" rx="2"/>
  <rect x="378" y="24" width="12" height="108" fill="#64748b" rx="2"/>
  <text x="236" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">+Q(t)</text>
  <text x="384" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">−Q(t)</text>
  <!-- E-field arrows -->
  <line x1="248" y1="45" x2="370" y2="45" stroke="#2563eb" stroke-width="1.6" marker-end="url(#mxw-ar2)"/>
  <line x1="248" y1="78" x2="370" y2="78" stroke="#2563eb" stroke-width="1.6" marker-end="url(#mxw-ar2)"/>
  <line x1="248" y1="111" x2="370" y2="111" stroke="#2563eb" stroke-width="1.6" marker-end="url(#mxw-ar2)"/>
  <text x="310" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">E(t) increasing</text>
  <text x="310" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">Id = ε₀ dΦE/dt</text>
  <!-- Amperian loop between plates -->
  <ellipse cx="310" cy="78" rx="18" ry="50" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="310" y="146" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">Amperian loop (r): B(r) = μ₀ε₀(r/2) dE/dt inside</text>
  <!-- Right wire -->
  <line x1="390" y1="78" x2="570" y2="78" stroke="#334155" stroke-width="4"/>
  <line x1="445" y1="62" x2="505" y2="62" stroke="#dc2626" stroke-width="1.8" marker-end="url(#mxw-ar3)"/>
  <text x="475" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Ic = Id</text>
  <!-- Annotation box -->
  <rect x="520" y="98" width="150" height="44" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1"/>
  <text x="595" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">At outer edge (r = R)</text>
  <text x="595" y="131" text-anchor="middle" font-size="9" fill="#1e40af">B = (μ₀ε₀R/2) E₀ω cos(ωt)</text>
</svg>
</div>

${key('For a circular parallel-plate capacitor of radius $R$ with $E = E_0 \\sin(\\omega t)$, the magnetic field inside ($r \\le R$) grows linearly: $B(r) = \\frac{1}{2}\\mu_0\\varepsilon_0 r E_0 \\omega \\cos(\\omega t)$. Outside ($r > R$), $B(r) = \\frac{\\mu_0 I_d}{2\\pi r} \\propto 1/r$.')}
${trap('For a spherical charge distribution pulsating radially (as in JAM 2025 Q36), spherical symmetry forces $\\nabla \\times \\vec{B} = 0$ everywhere outside, so the displacement current density $\\vec{J}_d = \\varepsilon_0 \\partial\\vec{E}/\\partial t$ exists but produces ZERO magnetic field outside (no radiation from a pulsating monopole)!')}

<h3 data-sec="Maxwell’s Equations & Boundary Conditions">2. Maxwell’s Four Equations &amp; Boundary Conditions</h3>
${C('Maxwell’s equations unify electricity, magnetism, and optics. In linear, isotropic, homogeneous (LIH) media, $\\vec{D} = \\varepsilon\\vec{E}$, $\\vec{B} = \\mu\\vec{H}$, and $\\vec{J}_f = \\sigma\\vec{E}$.')}

${T(
  ['Law', 'Differential (Vacuum)', 'Differential (Media)', 'Integral Form (Media)'],
  [
    ['Gauss (E)', '$\\nabla\\cdot\\vec{E} = \\dfrac{\\rho}{\\varepsilon_0}$', '$\\nabla\\cdot\\vec{D} = \\rho_f$', '$\\oint \\vec{D}\\cdot d\\vec{a} = Q_{f,\\text{enc}}$'],
    ['Gauss (B)', '$\\nabla\\cdot\\vec{B} = 0$', '$\\nabla\\cdot\\vec{B} = 0$', '$\\oint \\vec{B}\\cdot d\\vec{a} = 0$'],
    ['Faraday', '$\\nabla\\times\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$', '$\\nabla\\times\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$', '$\\oint \\vec{E}\\cdot d\\vec{l} = -\\dfrac{d\\Phi_B}{dt}$'],
    ['Ampère–Maxwell', '$\\nabla\\times\\vec{B} = \\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t}$', '$\\nabla\\times\\vec{H} = \\vec{J}_f + \\dfrac{\\partial\\vec{D}}{\\partial t}$', '$\\oint \\vec{H}\\cdot d\\vec{l} = I_{f,\\text{enc}} + \\dfrac{d\\Phi_D}{dt}$'],
  ]
)}

${DEF('Magnetic Monopole Extension (JAM 2023 Q16)', 'If magnetic charges exist with $\\nabla\\cdot\\vec{B} = \\mu_0\\rho_m$ and magnetic current $\\vec{J}_m$ obeying $\\nabla\\cdot\\vec{J}_m + \\partial\\rho_m/\\partial t = 0$, Faraday’s law acquires a magnetic current term: $$\\nabla\\times\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t} - \\mu_0\\vec{J}_m$$ Check by taking divergence: $\\nabla\\cdot(\\nabla\\times\\vec{E}) = 0 = -\\mu_0(\\partial\\rho_m/\\partial t + \\nabla\\cdot\\vec{J}_m)$.')}

${T(
  ['Field Component', 'General Boundary Condition (Unit normal $\\hat{n}$: 1 → 2)', 'Source-Free Dielectric ($\\sigma_f = 0, \\vec{K}_f = 0$)'],
  [
    ['Normal $D$', '$D_{2\\perp} - D_{1\\perp} = \\sigma_f$', '$D_{2\\perp} = D_{1\\perp} \\implies \\varepsilon_2 E_{2\\perp} = \\varepsilon_1 E_{1\\perp}$'],
    ['Normal $B$', '$B_{2\\perp} - B_{1\\perp} = 0$', '$B_{2\\perp} = B_{1\\perp}$ (always continuous)'],
    ['Tangential $E$', '$\\vec{E}_{2\\parallel} - \\vec{E}_{1\\parallel} = 0$', '$\\vec{E}_{2\\parallel} = \\vec{E}_{1\\parallel}$ (always continuous)'],
    ['Tangential $H$', '$\\hat{n}\\times(\\vec{H}_2 - \\vec{H}_1) = \\vec{K}_f$', '$\\vec{H}_{2\\parallel} = \\vec{H}_{1\\parallel} \\implies \\dfrac{\\vec{B}_{2\\parallel}}{\\mu_2} = \\dfrac{\\vec{B}_{1\\parallel}}{\\mu_1}$'],
  ]
)}

${SOURCE('Griffiths Ch. 7.3.6', 'In a charge-free region ($\\rho_f = 0$, $\\vec{J}_f = 0$), $\\vec{E}_\\parallel$ and $\\vec{D}_\\perp$ are continuous across the interface. To find $\\vec{D}_2$ from $\\vec{E}_1$: keep $\\vec{E}_{1\\parallel}$ unchanged (multiply by $\\varepsilon_2$ to get $\\vec{D}_{2\\parallel}$) and keep $D_{1\\perp} = \\varepsilon_1 E_{1\\perp}$ unchanged!')}

<h3 data-sec="Plane EM Waves in Vacuum">3. Plane Electromagnetic Waves in Vacuum</h3>
${C('Taking the curl of Faraday’s and Ampère–Maxwell’s laws in vacuum ($\\rho = 0, \\vec{J} = 0$) decouples $\\vec{E}$ and $\\vec{B}$ into identical 3D wave equations traveling at the speed of light $c$.')}

${DERIVE('Wave Equation from Maxwell’s Equations', [
  '$\\nabla\\times(\\nabla\\times\\vec{E}) = \\nabla(\\nabla\\cdot\\vec{E}) - \\nabla^2\\vec{E} = -\\dfrac{\\partial}{\\partial t}(\\nabla\\times\\vec{B})$',
  'Since $\\nabla\\cdot\\vec{E} = 0$ and $\\nabla\\times\\vec{B} = \\mu_0\\varepsilon_0\\,\\partial\\vec{E}/\\partial t$:',
  '$\\nabla^2\\vec{E} = \\mu_0\\varepsilon_0\\dfrac{\\partial^2\\vec{E}}{\\partial t^2}, \\qquad \\nabla^2\\vec{B} = \\mu_0\\varepsilon_0\\dfrac{\\partial^2\\vec{B}}{\\partial t^2}, \\qquad c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}} \\approx 3\\times 10^8\\ \\text{m/s}$',
])}

<div style="margin:10px 0">
<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mxw-ak" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="mxw-ae" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="mxw-ab" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Propagation axis z (k) -->
  <line x1="60" y1="90" x2="620" y2="90" stroke="#0f172a" stroke-width="1.8" marker-end="url(#mxw-ak)"/>
  <text x="632" y="94" font-size="11.5" font-weight="700" fill="#0f172a">z (k)</text>
  <!-- E-field axis (x / vertical) -->
  <line x1="90" y1="150" x2="90" y2="18" stroke="#dc2626" stroke-width="1.5" marker-end="url(#mxw-ae)"/>
  <text x="90" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">E (x)</text>
  <!-- B-field axis (y / slanted) -->
  <line x1="90" y1="90" x2="40" y2="138" stroke="#2563eb" stroke-width="1.5" marker-end="url(#mxw-ab)"/>
  <text x="26" y="148" font-size="11" font-weight="700" fill="#2563eb">B (y)</text>

  <!-- E sine wave (vertical) -->
  <path d="M 90 90 Q 145 18 200 90 T 310 90 T 420 90 T 530 90 T 595 90" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="145" y1="90" x2="145" y2="54" stroke="#dc2626" stroke-width="1.2" marker-end="url(#mxw-ae)"/>
  <line x1="255" y1="90" x2="255" y2="126" stroke="#dc2626" stroke-width="1.2" marker-end="url(#mxw-ae)"/>
  <line x1="365" y1="90" x2="365" y2="54" stroke="#dc2626" stroke-width="1.2" marker-end="url(#mxw-ae)"/>

  <!-- B sine wave (slanted perspective) -->
  <path d="M 90 90 Q 128 118 200 90 T 310 90 T 420 90 T 530 90 T 595 90" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,2"/>
  <line x1="145" y1="90" x2="131" y2="105" stroke="#2563eb" stroke-width="1.2" marker-end="url(#mxw-ab)"/>
  <line x1="365" y1="90" x2="351" y2="105" stroke="#2563eb" stroke-width="1.2" marker-end="url(#mxw-ab)"/>

  <!-- Wavelength bracket -->
  <line x1="90" y1="152" x2="310" y2="152" stroke="#475569" stroke-width="1.2"/>
  <line x1="90" y1="147" x2="90" y2="157" stroke="#475569" stroke-width="1.2"/>
  <line x1="310" y1="147" x2="310" y2="157" stroke="#475569" stroke-width="1.2"/>
  <text x="200" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">λ = 2π/k = c/f</text>

  <!-- Right-hand triad badge -->
  <rect x="465" y="16" width="202" height="44" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1"/>
  <text x="566" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Transverse Right-Hand Triad</text>
  <text x="566" y="50" text-anchor="middle" font-size="9.5" fill="#475569">k̂ · E = 0 · k̂ · B = 0 · B = (k̂ × E)/c</text>
</svg>
</div>

${bento(
  span(6, F('Plane wave solution', '$\\vec{E}(\\vec{r},t) = \\vec{E}_0 e^{i(\\vec{k}\\cdot\\vec{r} - \\omega t)}$', 'Wavevector $\\vec{k}$ gives direction of propagation')),
  span(6, F('Magnetic field from E', '$\\vec{B} = \\dfrac{1}{\\omega}(\\vec{k}\\times\\vec{E}) = \\dfrac{1}{c}(\\hat{k}\\times\\vec{E})$', 'In vacuum, $|\\vec{E}| = c|\\vec{B}|$ and $\\vec{E}, \\vec{B}$ in phase')),
  span(6, F('Transversality condition', '$\\vec{k}\\cdot\\vec{E}_0 = 0, \\quad \\vec{k}\\cdot\\vec{B}_0 = 0$', 'Fixes unknown $k$-components (JAM 2024 Q08)')),
  span(6, F('Intrinsic impedance', '$\\eta_0 = \\sqrt{\\dfrac{\\mu_0}{\\varepsilon_0}} = \\dfrac{E_0}{H_0} \\approx 377\\ \\Omega$', 'In LIH medium: $\\eta = \\sqrt{\\mu/\\varepsilon} = \\eta_0/n$ (non-magnetic)'))
)}

<h3 data-sec="Poynting Vector & Radiation Pressure">4. Poynting Vector, Energy Density &amp; Radiation Pressure</h3>
${C('The Poynting vector $\\vec{S}$ gives the instantaneous electromagnetic power per unit area (energy flux density) flowing in the direction of wave propagation. Its time average over one cycle equals the intensity $I$.')}

${bento(
  span(6, F('Poynting vector', '$\\vec{S} = \\dfrac{1}{\\mu_0}(\\vec{E}\\times\\vec{B}) = \\vec{E}\\times\\vec{H}$', 'Units: $\\text{W/m}^2$')),
  span(6, F('EM energy density', '$u = \\dfrac{1}{2}\\varepsilon_0 E^2 + \\dfrac{1}{2\\mu_0}B^2 = \\varepsilon_0 E^2$', 'Electric and magnetic energies are equal: $u_E = u_B$')),
  span(6, F('Time-averaged intensity', '$I = \\langle S \\rangle = \\dfrac{1}{2}c\\varepsilon_0 E_0^2 = \\dfrac{c B_0^2}{2\\mu_0} = \\dfrac{P}{A}$', '$E_0 = \\sqrt{\\dfrac{2I}{c\\varepsilon_0}}$, $B_0 = \\sqrt{\\dfrac{2I}{\\varepsilon_0 c^3}}$')),
  span(6, F('Momentum &amp; radiation pressure', '$g = \\dfrac{S}{c^2}, \\quad P_{\\text{abs}} = \\dfrac{I}{c}, \\quad P_{\\text{ref}} = \\dfrac{2I}{c}$', 'Oblique incidence: multiply by $\\cos^2\\theta$'))
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mxw-as" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="mxw-ai" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Wire -->
  <rect x="110" y="45" width="230" height="40" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
  <line x1="170" y1="65" x2="275" y2="65" stroke="#dc2626" stroke-width="2" marker-end="url(#mxw-ai)"/>
  <text x="222" y="59" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Current I, Voltage V</text>
  <text x="222" y="80" text-anchor="middle" font-size="9.5" fill="#334155">Resistance R = ρL/A</text>
  <!-- Poynting arrows radially inward -->
  <line x1="160" y1="12" x2="160" y2="41" stroke="#16a34a" stroke-width="2" marker-end="url(#mxw-as)"/>
  <line x1="225" y1="12" x2="225" y2="41" stroke="#16a34a" stroke-width="2" marker-end="url(#mxw-as)"/>
  <line x1="290" y1="12" x2="290" y2="41" stroke="#16a34a" stroke-width="2" marker-end="url(#mxw-as)"/>
  <line x1="160" y1="118" x2="160" y2="89" stroke="#16a34a" stroke-width="2" marker-end="url(#mxw-as)"/>
  <line x1="225" y1="118" x2="225" y2="89" stroke="#16a34a" stroke-width="2" marker-end="url(#mxw-as)"/>
  <line x1="290" y1="118" x2="290" y2="89" stroke="#16a34a" stroke-width="2" marker-end="url(#mxw-as)"/>
  <text x="225" y="10" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">S = (E × B)/μ₀ flows radially INWARD</text>
  <!-- Result card -->
  <rect x="380" y="24" width="286" height="82" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="523" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Poynting Theorem (Energy Balance)</text>
  <text x="523" y="65" text-anchor="middle" font-size="10" fill="#166534">∮ S · da = − dU/dt − ∫ J · E dV</text>
  <text x="523" y="83" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Steady DC wire: ∮ S · da = −I²R = −V²/R</text>
  <text x="523" y="98" text-anchor="middle" font-size="9" fill="#166534">(Negative sign because energy enters the sphere)</text>
</svg>
</div>

${trap('<strong>E<sub>0</sub> vs E<sub>rms</sub>:</strong> $I = \\frac{1}{2}c\\varepsilon_0 E_0^2 = c\\varepsilon_0 E_{\\text{rms}}^2$. Always check whether the JAM question asks for the <em>amplitude</em> $E_0$ or the <em>rms magnitude</em> $E_{\\text{rms}}$ of the electric field!')}

<h3 data-sec="Waves in Dielectrics & Conductors">5. EM Waves in Dielectrics &amp; Conductors (Skin Depth)</h3>
${C('In a linear non-conducting dielectric ($\\sigma = 0$), EM waves propagate without attenuation at speed $v = c/n$, where $n = \\sqrt{\\varepsilon_r \\mu_r}$. In a conductor ($\\sigma > 0$), the conduction current $\\sigma\\vec{E}$ makes the wavevector complex: $\\tilde{k} = k + i\\kappa$, causing exponential damping with depth $z$.')}

${T(
  ['Quantity', 'Linear Dielectric ($\\sigma = 0$)', 'Good Conductor ($\\sigma \\gg \\omega\\varepsilon$)'],
  [
    ['Phase speed $v$', '$v = \\dfrac{1}{\\sqrt{\\mu\\varepsilon}} = \\dfrac{c}{\\sqrt{\\varepsilon_r\\mu_r}}$', '$v = \\dfrac{\\omega}{k} \\approx \\sqrt{\\dfrac{2\\omega}{\\mu\\sigma}}$'],
    ['Wavevector $\\tilde{k}$', '$k = \\omega\\sqrt{\\mu\\varepsilon}$ (real)', '$k \\approx \\kappa \\approx \\sqrt{\\dfrac{\\omega\\mu\\sigma}{2}} = \\dfrac{1}{\\delta}$'],
    ['Skin depth $\\delta = 1/\\kappa$', '$\\infty$ (no attenuation)', '$\\delta = \\sqrt{\\dfrac{2}{\\omega\\mu\\sigma}} \\propto f^{-1/2}$'],
    ['Phase lag ($\\vec{B}$ behind $\\vec{E}$)', '$\\phi = 0^\\circ$ (in phase)', '$\\phi = 45^\\circ$ ($\\pi/4$ rad)'],
    ['Energy ratio $u_B / u_E$', '$u_B = u_E$ (equal)', '$u_B \\gg u_E$ (magnetic dominates)'],
  ]
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Axes -->
  <line x1="65" y1="80" x2="625" y2="80" stroke="#334155" stroke-width="1.5"/>
  <line x1="90" y1="15" x2="90" y2="128" stroke="#334155" stroke-width="1.5"/>
  <!-- Conductor region -->
  <rect x="90" y="18" width="525" height="106" fill="#f1f5f9" opacity="0.65"/>
  <text x="590" y="34" text-anchor="end" font-size="10" font-weight="700" fill="#475569">Conductor (z &gt; 0)</text>
  <!-- Exponential envelope -->
  <path d="M 90 25 Q 170 40 260 60 T 590 78" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
  <path d="M 90 135 Q 170 120 260 100 T 590 82" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
  <!-- Damped wave -->
  <path d="M 90 25 C 120 25, 135 128, 170 124 C 205 120, 220 48, 255 52 C 290 56, 305 104, 345 99 C 385 94, 405 66, 445 71 C 485 75, 510 85, 585 80" fill="none" stroke="#2563eb" stroke-width="2"/>
  <!-- Skin depth marker -->
  <line x1="218" y1="18" x2="218" y2="126" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="223" y="32" font-size="10" font-weight="700" fill="#166534">z = δ (E = E₀/e ≈ 37%)</text>
  <text x="635" y="84" font-size="11" font-weight="700" fill="#334155">z</text>
  <text x="76" y="25" text-anchor="end" font-size="10" font-weight="700" fill="#334155">E₀</text>
  <text x="76" y="84" text-anchor="end" font-size="10" fill="#334155">0</text>
  <text x="76" y="128" text-anchor="end" font-size="10" fill="#334155">−E₀</text>
</svg>
</div>

${F('Exact dispersion in a conducting medium', '$\\tilde{k}^2 = \\mu\\varepsilon\\omega^2 + i\\mu\\sigma\\omega = \\mu\\varepsilon\\omega^2\\left(1 + i\\dfrac{\\sigma}{\\omega\\varepsilon}\\right)$', 'Loss tangent $\\tan\\delta_{\\text{loss}} = \\sigma/(\\omega\\varepsilon)$ separates good dielectrics ($\\ll 1$) from good conductors ($\\gg 1$).')}

<h3 data-sec="Reflection, Fresnel Equations & Brewster’s Angle">6. Reflection, Refraction, Fresnel Equations &amp; TIR</h3>
${C('When a plane EM wave strikes a planar boundary between two non-magnetic dielectrics ($n_1, n_2$), boundary conditions yield Snell’s law and the Fresnel amplitude coefficients for s-polarization (TE, $\\vec{E}\\perp$ plane of incidence) and p-polarization (TM, $\\vec{E}\\parallel$ plane of incidence).')}

${bento(
  span(6, F('Snell’s law &amp; normal incidence', '$n_1\\sin\\theta_i = n_2\\sin\\theta_t, \\quad R_0 = \\left(\\dfrac{n_2 - n_1}{n_2 + n_1}\\right)^2$', 'Transmittance $T_0 = 1 - R_0 = \\dfrac{4n_1 n_2}{(n_1+n_2)^2}$')),
  span(6, F('Brewster’s angle (p-pol $R_p = 0$)', '$\\tan\\theta_B = \\dfrac{n_2}{n_1}, \\quad \\theta_B + \\theta_t = 90^\\circ$', 'Reflected and refracted rays are perpendicular')),
  span(6, F('Total internal reflection (TIR)', '$\\sin\\theta_c = \\dfrac{n_2}{n_1} \\quad (n_1 > n_2)$', 'Evanescent wave decays as $e^{-\\kappa z}$ in rarer medium')),
  span(6, F('Fresnel (general $\\theta_i, \\theta_t$)', '$r_s = \\dfrac{n_1\\cos\\theta_i - n_2\\cos\\theta_t}{n_1\\cos\\theta_i + n_2\\cos\\theta_t}, \\quad r_p = \\dfrac{n_2\\cos\\theta_i - n_1\\cos\\theta_t}{n_2\\cos\\theta_i + n_1\\cos\\theta_t}$', 'Phase flip of $\\pi$ when reflecting from denser medium ($n_2 > n_1$)'))
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mxw-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="mxw-ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="mxw-ap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#db2777"/>
    </marker>
  </defs>
  <!-- Medium 2 shaded -->
  <rect x="40" y="92" width="380" height="72" fill="#eff6ff" opacity="0.8"/>
  <!-- Interface -->
  <line x1="40" y1="92" x2="420" y2="92" stroke="#0f172a" stroke-width="2"/>
  <text x="52" y="83" font-size="10.5" font-weight="700" fill="#334155">Medium 1 (n₁)</text>
  <text x="52" y="110" font-size="10.5" font-weight="700" fill="#1e3a8a">Medium 2 (n₂ &gt; n₁)</text>
  <!-- Normal -->
  <line x1="230" y1="16" x2="230" y2="162" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
  <!-- Incident ray -->
  <line x1="125" y1="22" x2="227" y2="90" stroke="#2563eb" stroke-width="2.2" marker-end="url(#mxw-ar)"/>
  <text x="150" y="34" font-size="10" font-weight="700" fill="#2563eb">Incident</text>
  <text x="206" y="64" font-size="10" font-weight="700" fill="#2563eb">θB</text>
  <!-- Reflected ray -->
  <line x1="230" y1="92" x2="332" y2="24" stroke="#16a34a" stroke-width="2.2" marker-end="url(#mxw-ag)"/>
  <text x="315" y="42" font-size="10" font-weight="700" fill="#166534">Reflected (s-pol)</text>
  <text x="242" y="64" font-size="10" font-weight="700" fill="#166534">θB</text>
  <!-- Refracted ray -->
  <line x1="230" y1="92" x2="282" y2="158" stroke="#db2777" stroke-width="2.2" marker-end="url(#mxw-ap)"/>
  <text x="292" y="148" font-size="10" font-weight="700" fill="#9d174d">Refracted (θt)</text>
  <!-- 90 deg angle symbol between reflected and refracted -->
  <path d="M 244 82 L 253 93 L 240 103" fill="none" stroke="#0f172a" stroke-width="1.3"/>
  <text x="268" y="96" font-size="9.5" font-weight="700" fill="#0f172a">α = 90°</text>

  <!-- Right summary box -->
  <rect x="442" y="20" width="224" height="134" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="554" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Brewster &amp; Critical Link</text>
  <text x="554" y="64" text-anchor="middle" font-size="10" fill="#9d174d">tan θB = n₂ / n₁</text>
  <text x="554" y="84" text-anchor="middle" font-size="10" fill="#9d174d">sin θc = n₁ / n₂  (from n₂ → n₁)</text>
  <text x="554" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">tan θB = 1 / sin θc</text>
  <text x="554" y="128" text-anchor="middle" font-size="9" fill="#9d174d">At θB, reflected wave is 100%</text>
  <text x="554" y="141" text-anchor="middle" font-size="9" fill="#9d174d">polarized ⊥ to plane of incidence.</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples (IIT JAM PH PYQs)</h3>

${ex(
  '1. Focused Laser Electric Field [JAM 2026 Q42 · NAT]',
  'A $10\\ \\text{mW}$ laser beam is focused to a circular spot of area $A = 10^{-10}\\ \\text{m}^2$. Find the electric field magnitude in the focal plane in $\\text{kV/m}$.',
  'Intensity $I = P/A = \\dfrac{10\\times 10^{-3}}{10^{-10}} = 10^8\\ \\text{W/m}^2$. Using $I = \\dfrac{1}{2}\\varepsilon_0 c E_0^2$: $$E_0 = \\sqrt{\\frac{2I}{\\varepsilon_0 c}} = \\sqrt{\\frac{2\\times 10^8}{8.854\\times 10^{-12}\\times 3\\times 10^8}} \\approx 274.4\\ \\text{kV/m}.$$ (Answer key range: $273.0\\text{--}276.0\\ \\text{kV/m}$.)'
)}

${ex(
  '2. Dielectric Boundary Condition [JAM 2025 Q43 · NAT]',
  'Media 1 ($\\varepsilon_0$) and 2 ($2\\varepsilon_0$) meet along the $xy$-plane. If $\\vec{E}_1 = 4\\hat{i} - 5\\hat{j} - \\hat{k}$, find $|\\vec{D}_2|$ in units of $\\varepsilon_0$.',
  'Tangential $E$ is continuous: $\\vec{E}_{2\\parallel} = 4\\hat{i} - 5\\hat{j} \\implies \\vec{D}_{2\\parallel} = 2\\varepsilon_0(4\\hat{i} - 5\\hat{j}) = \\varepsilon_0(8\\hat{i} - 10\\hat{j})$. Normal $D$ is continuous: $D_{2z} = D_{1z} = \\varepsilon_0(-1) = -\\varepsilon_0$. Therefore: $$|\\vec{D}_2| = \\varepsilon_0\\sqrt{8^2 + (-10)^2 + (-1)^2} = \\varepsilon_0\\sqrt{165} \\approx 12.85\\,\\varepsilon_0.$$'
)}

${ex(
  '3. Finding B from E of a Plane Wave [JAM 2025 Q24 · MCQ]',
  'For $\\vec{E} = E_0 e^{-i[a(x+y)-\\omega t]}\\hat{k}$, find the corresponding magnetic field $\\vec{B}$.',
  'Write the phase as $i(\\omega t - \\vec{k}\\cdot\\vec{r})$, so $\\vec{k} = a(\\hat{i} + \\hat{j})$, $|\\vec{k}| = a\\sqrt{2} = \\omega/c$, and $\\hat{k} = (\\hat{i} + \\hat{j})/\\sqrt{2}$. Then: $$\\vec{B} = \\frac{1}{c}(\\hat{k}\\times\\vec{E}) = \\frac{E_0}{c\\sqrt{2}}[(\\hat{i}+\\hat{j})\\times\\hat{k}]e^{-i[a(x+y)-\\omega t]} = \\frac{E_0}{c\\sqrt{2}}(\\hat{i}-\\hat{j})e^{-i[a(x+y)-\\omega t]}.$$'
)}

${ex(
  '4. Normal Incidence Reflection [JAM 2024 Q46 · NAT]',
  'A light beam of intensity $I_0$ is incident normally on an air–dielectric ($n = 2.0$) interface. Find the reflected intensity in terms of $I_0$.',
  'Normal-incidence reflectance: $$R_0 = \\left(\\frac{n_2 - n_1}{n_2 + n_1}\\right)^2 = \\left(\\frac{2.0 - 1.0}{2.0 + 1.0}\\right)^2 = \\frac{1}{9} \\approx 0.11\\,I_0.$$'
)}

${ex(
  '5. Transversality Condition [JAM 2024 Q08 · MCQ]',
  'If $\\vec{E} = (4\\hat{x} + 3\\hat{y})e^{i(\\omega t + ax - 600y)}$, find $a$ in SI units.',
  'Here $\\vec{k} = -a\\hat{x} + 600\\hat{y}$. Since $\\vec{k}\\cdot\\vec{E} = 0$: $$(-a)(4) + (600)(3) = 0 \\implies 4a = 1800 \\implies a = 450\\ \\text{m}^{-1}.$$'
)}

${ex(
  '6. Conduction = Displacement Current [JAM 2023 Q20 · MCQ]',
  'In a dielectric with $\\varepsilon_r = 5$, conduction and displacement current amplitudes are equal at $f = 1\\ \\text{MHz}$. Find $\\sigma$.',
  'Set $|\\vec{J}_c| = |\\vec{J}_d| \\implies \\sigma = \\omega\\varepsilon = 2\\pi f \\varepsilon_0\\varepsilon_r = 2\\pi(10^6)(8.854\\times 10^{-12})(5) \\approx 2.78\\times 10^{-4}\\ \\Omega^{-1}\\text{m}^{-1}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before submitting your JAM PH paper', [
  'Check whether the question gives $I = P/A$ with $E_0$ (factor of $\\frac{1}{2}$ in $\\frac{1}{2}\\varepsilon_0 c E_0^2$) or $E_{\\text{rms}}$ (no $\\frac{1}{2}$).',
  'At a charge-free dielectric interface: $\\vec{E}_\\parallel$ and $\\vec{D}_\\perp$ are continuous — never confuse with $\\vec{E}_\\perp$!',
  'For $\\vec{E}\\propto e^{i(\\vec{k}\\cdot\\vec{r}-\\omega t)}$, always verify $\\vec{k}\\cdot\\vec{E} = 0$ and $\\vec{B} = (\\vec{k}\\times\\vec{E})/\\omega$.',
  'Remember Brewster’s angle gives $\\alpha = 90^\\circ$ between reflected and refracted rays regardless of $n_1, n_2$ (JAM 2024 Q07).',
  'Skin depth formula $\\delta = \\sqrt{2/(\\omega\\mu\\sigma)}$ scales as $1/\\sqrt{f}$; in good conductors, $\\vec{B}$ lags $\\vec{E}$ by $45^\\circ$.',
  'For critical angle $\\theta_c$ (denser to rarer) and Brewster angle $\\theta_B$ (rarer to denser): $\\tan\\theta_B = 1/\\sin\\theta_c$.',
])}
{{CTA}}`
