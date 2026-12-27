import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, NCERT, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY revision for Gaseous State: kinetic molecular theory, Maxwell-Boltzmann distributions, collisions & mean free path, real gases (vdW, virial, Z, L-J), critical constants, corresponding states, and the Joule-Thomson effect.',
  refs: ['Atkins & de Paula, Physical Chemistry', 'Puri, Sharma & Pathania, Principles of Physical Chemistry', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'Kinetic model (15 PYQs): pressure, equipartition, Maxwell-Boltzmann 1D/3D, v_mp/v_avg/v_rms, collision frequency, mean free path, collision flux. Real gases (9 PYQs): Z, virial, van der Waals, excluded volume b, Boyle temperature, Lennard-Jones 12-6, critical constants, law of corresponding states, Joule-Thomson effect.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '24 tagged (13 MCQ, 9 NAT, 2 MSQ)'],
  ['Subtopic Split', 'Kinetic model: 15 | Real gases: 9'],
  ['High-Yield Core', 'v_rms / v_mp / v_avg, collision frequency, Z, vdW b & critical constants'],
  ['Top Traps', 'b = 4 N_A V_mol (not 2 or 8), factor 1/2 in Z_11, T_i = 2T_B = 6.75 T_c'],
])}

${MAP('Big-Picture Concept Map: Gaseous State', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gaseous State concept map">
  <defs>
    <marker id="gs-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="18" width="136" height="46" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="76" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Kinetic Theory</text>
  <text x="76" y="53" text-anchor="middle" font-size="9.5" fill="#1e40af">PV = (1/3)Nmc², C_V,m</text>

  <rect x="180" y="18" width="144" height="46" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="252" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Maxwell-Boltzmann</text>
  <text x="252" y="53" text-anchor="middle" font-size="9.5" fill="#166534">f(v_x), f(v), v_mp &lt; v_avg &lt; v_rms</text>

  <rect x="360" y="18" width="144" height="46" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="432" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Collisions &amp; Flux</text>
  <text x="432" y="53" text-anchor="middle" font-size="9.5" fill="#854d0e">z₁, Z₁₁, λ, Z_w</text>

  <rect x="540" y="18" width="132" height="46" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="606" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Joule-Thomson</text>
  <text x="606" y="53" text-anchor="middle" font-size="9.5" fill="#9d174d">dH = 0, μ_JT, T_i = 2T_B</text>

  <rect x="92" y="88" width="196" height="46" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="190" y="107" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Real Gases &amp; Potentials</text>
  <text x="190" y="123" text-anchor="middle" font-size="9.5" fill="#5b21b6">Z, Virial B(T), vdW (a,b), V_LJ(r)</text>

  <rect x="352" y="88" width="212" height="46" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="458" y="107" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Critical State &amp; Scaling</text>
  <text x="458" y="123" text-anchor="middle" font-size="9.5" fill="#9a3412">P_c, V_c, T_c, Z_c = 3/8, P_r/V_r/T_r</text>

  <line x1="144" y1="41" x2="178" y2="41" stroke="#475569" stroke-width="1.5" marker-end="url(#gs-map-arr)"/>
  <line x1="324" y1="41" x2="358" y2="41" stroke="#475569" stroke-width="1.5" marker-end="url(#gs-map-arr)"/>
  <line x1="76" y1="64" x2="140" y2="86" stroke="#475569" stroke-width="1.4" marker-end="url(#gs-map-arr)"/>
  <line x1="288" y1="111" x2="350" y2="111" stroke="#475569" stroke-width="1.5" marker-end="url(#gs-map-arr)"/>
  <line x1="510" y1="88" x2="575" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#gs-map-arr)"/>
</svg>`, 'Flow from ideal kinetic theory to distributions, collisions, real-gas interactions, critical phenomena, and throttling.')}

<h3 data-sec="Kinetic Molecular Theory & Equipartition">1. Kinetic Molecular Theory &amp; Equipartition</h3>
${C('The kinetic model treats an ideal gas as point masses in continuous random motion with negligible intermolecular forces and perfectly elastic collisions. Pressure arises solely from momentum transfer to container walls.')}

${bento(
  span(6, F('Kinetic Gas Equation', '$PV = \\frac{1}{3} N m \\overline{c^2} = \\frac{1}{3} n M v_{\\text{rms}}^2$', 'Basis for all ideal gas laws')),
  span(6, F('Translational Kinetic Energy', '$E_k = \\frac{3}{2} nRT = \\frac{3}{2} PV$', 'Per molecule: $\\frac{3}{2} k_B T$')),
  span(6, F('Wall Impulse Pressure', '$P = \\frac{F}{A} = \\frac{2 m v_x \\cdot (\\text{hits/s})}{A}$', 'Elastic bounce doubles momentum change')),
  span(6, F('Graham’s Law of Effusion', '$\\frac{r_1}{r_2} = \\frac{t_2}{t_1} = \\sqrt{\\frac{M_2}{M_1}}$', 'At constant $T$ and $P$')),
)}

${T(['Molecule Type', 'Trans. ($f_t$)', 'Rot. ($f_r$)', 'Vib. ($f_v$)', '$C_{V,m}$ (classical high $T$)', '$C_{P,m}$ (high $T$)'], [
  ['Monoatomic (He, Ar)', '3', '0', '0', '$\\frac{3}{2}R$', '$\\frac{5}{2}R$'],
  ['Diatomic (N$_2$, O$_2$)', '3', '2', '1 (2 terms)', '$\\frac{7}{2}R$ (room $T$: $\\frac{5}{2}R$)', '$\\frac{9}{2}R$ (room $T$: $\\frac{7}{2}R$)'],
  ['Linear polyatomic (CO$_2$, N$_2$O)', '3', '2', '$3N-5$', '$\\left(3N - \\frac{5}{2}\\right)R$', '$\\left(3N - \\frac{3}{2}\\right)R$'],
  ['Nonlinear polyatomic (H$_2$O, CH$_4$)', '3', '3', '$3N-6$', '$3(N-1)R$', '$(3N-2)R$'],
])}

${key('By the <b>Equipartition Theorem</b>, each quadratic degree of freedom contributes $\\frac{1}{2} k_B T$ per molecule ($\\frac{1}{2} RT$ per mole) to the internal energy. Each vibrational mode has <b>two</b> quadratic terms (kinetic + potential), contributing $R$ per mole.')}
${trap('<b>JAM CY 2022 MSQ Trap:</b> For a nonlinear $N$-atom polyatomic gas, the classical equipartition value $C_{V,m} = 3(N-1)R$ is rarely observed at room temperature because <b>vibrational modes are quantized and partially frozen out</b> ($h\\nu \\gg k_B T$), so measured $C_{V,m}$ is <b>lower</b> than $3(N-1)R$ and increases with temperature.')}

<h3 data-sec="Maxwell-Boltzmann Distribution">2. Maxwell-Boltzmann Distribution of Velocities &amp; Speeds</h3>
${C('Molecular velocities in 1D follow a symmetric Gaussian distribution centered at $v_x = 0$. Molecular speeds $v = \\sqrt{v_x^2 + v_y^2 + v_z^2} \\ge 0$ follow the asymmetric Maxwell-Boltzmann speed distribution because the spherical shell volume $4\\pi v^2 dv$ grows with $v^2$.')}

${bento(
  span(12, F('1D Velocity Distribution (JAM CY 2022 Q27)', '$f(v_x) = A \\exp\\!\\left(-\\frac{m v_x^2}{2 k_B T}\\right), \\quad A = \\left(\\frac{m}{2\\pi k_B T}\\right)^{1/2}$', '$\\int_{-\\infty}^{\\infty} f(v_x)\\,dv_x = 1$, mean $\\langle v_x \\rangle = 0$')),
  span(12, F('3D Speed Distribution', '$f(v) = 4\\pi \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\exp\\!\\left(-\\frac{m v^2}{2 k_B T}\\right)$', '$\\int_{0}^{\\infty} f(v)\\,dv = 1$, peak at $v_{\\text{mp}}$')),
)}

<div style="margin:10px 0 8px">
  <svg viewBox="0 0 660 225" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Maxwell-Boltzmann speed distribution at two temperatures">
    <rect x="0" y="0" width="660" height="225" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Axes -->
    <line x1="60" y1="190" x2="620" y2="190" stroke="#1e293b" stroke-width="1.6"/>
    <line x1="60" y1="190" x2="60" y2="24" stroke="#1e293b" stroke-width="1.6"/>
    <text x="340" y="214" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Speed, v (m s⁻¹)</text>
    <text x="20" y="108" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" transform="rotate(-90 20 108)">Probability density f(v)</text>
    <!-- T1 (lower, taller, narrower) -->
    <path d="M 60 190 C 90 188, 120 120, 165 56 C 185 30, 210 30, 238 66 C 278 118, 330 174, 430 188 L 600 190" fill="rgba(37,99,235,0.10)" stroke="#2563eb" stroke-width="2.4"/>
    <!-- T2 (higher, shorter, broader) -->
    <path d="M 60 190 C 110 189, 160 155, 225 110 C 265 82, 305 82, 345 104 C 415 142, 485 178, 600 189" fill="rgba(220,38,38,0.08)" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,4"/>
    <!-- Markers on T1 curve -->
    <line x1="196" y1="36" x2="196" y2="190" stroke="#1e40af" stroke-width="1.3" stroke-dasharray="3,3"/>
    <circle cx="196" cy="36" r="3.5" fill="#1e40af"/>
    <text x="196" y="27" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">v_mp</text>
    <line x1="226" y1="53" x2="226" y2="190" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="3,3"/>
    <circle cx="226" cy="53" r="3.5" fill="#0f766e"/>
    <text x="234" y="47" text-anchor="start" font-size="10" font-weight="700" fill="#0f766e">v_avg</text>
    <line x1="256" y1="88" x2="256" y2="190" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3,3"/>
    <circle cx="256" cy="88" r="3.5" fill="#7c3aed"/>
    <text x="264" y="84" text-anchor="start" font-size="10" font-weight="700" fill="#7c3aed">v_rms</text>
    <!-- Legend -->
    <rect x="440" y="26" width="170" height="54" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="454" y1="43" x2="484" y2="43" stroke="#2563eb" stroke-width="2.4"/>
    <text x="492" y="47" font-size="10.5" fill="#1e293b">Lower T (T₁)</text>
    <line x1="454" y1="65" x2="484" y2="65" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,4"/>
    <text x="492" y="69" font-size="10.5" fill="#1e293b">Higher T (T₂ &gt; T₁)</text>
    <!-- Annotation -->
    <text x="355" y="128" font-size="10" fill="#475569">Area under both curves = 1</text>
    <text x="355" y="143" font-size="10" fill="#475569">Higher T shifts peak right &amp; flattens</text>
  </svg>
</div>

${T(['Characteristic Speed', 'Molecular Formula', 'Molar Formula', 'Relative Ratio'], [
  ['Most probable ($v_{\\text{mp}}$)', '$\\sqrt{\\frac{2 k_B T}{m}}$', '$\\sqrt{\\frac{2RT}{M}}$', '$\\sqrt{2} = 1.000$'],
  ['Average ($\\bar{v}$ or $v_{\\text{avg}}$)', '$\\sqrt{\\frac{8 k_B T}{\\pi m}}$', '$\\sqrt{\\frac{8RT}{\\pi M}}$', '$\\sqrt{8/\\pi} = 1.128$'],
  ['Root-mean-square ($v_{\\text{rms}}$)', '$\\sqrt{\\frac{3 k_B T}{m}}$', '$\\sqrt{\\frac{3RT}{M}}$', '$\\sqrt{3} = 1.224$'],
])}

${key('At a fixed temperature, lighter gases have higher speeds ($v \\propto 1/\\sqrt{M}$), and all gases have the <b>same average translational kinetic energy</b> ($\\frac{3}{2} k_B T$ per molecule). Always keep $M$ in <b>kg mol$^{-1}$</b> when using $R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$.')}

<h3 data-sec="Collisions, Mean Free Path & Flux">3. Molecular Collisions, Mean Free Path &amp; Collision Flux</h3>
${C('Treating gas molecules as hard spheres of radius $r$ and collision diameter $d = 2r$ (collision cross-section $\\sigma = \\pi d^2$), two molecules collide whenever their center-to-center distance drops to $d$. Because all molecules are moving, the mean relative speed is $\\bar{v}_{\\text{rel}} = \\sqrt{2}\\,\\bar{v}$.')}

<div style="margin:10px 0 8px">
  <svg viewBox="0 0 660 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hard-sphere collision cylinder and mean free path">
    <rect x="0" y="0" width="660" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Cylinder -->
    <rect x="110" y="34" width="270" height="80" fill="rgba(59,130,246,0.10)" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="5,3"/>
    <ellipse cx="110" cy="74" rx="14" ry="40" fill="rgba(59,130,246,0.16)" stroke="#2563eb" stroke-width="1.5"/>
    <ellipse cx="380" cy="74" rx="14" ry="40" fill="rgba(59,130,246,0.10)" stroke="#2563eb" stroke-width="1.5"/>
    <!-- Moving molecule -->
    <circle cx="110" cy="74" r="19" fill="#2563eb" opacity="0.88"/>
    <text x="110" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">r</text>
    <!-- Target molecule inside cylinder -->
    <circle cx="290" cy="52" r="19" fill="#ea580c" opacity="0.88"/>
    <text x="290" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">r</text>
    <!-- Center distance d -->
    <line x1="110" y1="34" x2="110" y2="74" stroke="#0f172a" stroke-width="1.2"/>
    <text x="72" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">d = 2r</text>
    <!-- Length label -->
    <line x1="110" y1="128" x2="380" y2="128" stroke="#0f172a" stroke-width="1.3"/>
    <line x1="110" y1="123" x2="110" y2="133" stroke="#0f172a" stroke-width="1.3"/>
    <line x1="380" y1="123" x2="380" y2="133" stroke="#0f172a" stroke-width="1.3"/>
    <text x="245" y="142" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Length swept in Δt = v_rel · Δt = √2 · v_avg · Δt</text>
    <!-- Mean free path box -->
    <rect x="424" y="28" width="214" height="92" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="531" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Exclusion Volume &amp; MFP</text>
    <text x="438" y="69" font-size="10" fill="#334155">• Swept volume = π d² v_rel Δt</text>
    <text x="438" y="86" font-size="10" fill="#334155">• σ = π d² (cross-section)</text>
    <text x="438" y="103" font-size="10" fill="#334155">• λ = v_avg / z₁ = k_B T / (√2 π d² P)</text>
  </svg>
</div>

${bento(
  span(6, F('Single-Molecule Collision Freq.', '$z_1 = \\sqrt{2}\\,\\pi d^2 \\bar{v} \\left(\\frac{N}{V}\\right)$', 'Units: $\\text{s}^{-1}$; $\\frac{N}{V} = \\frac{P}{k_B T}$')),
  span(6, F('Total Collision Density ($Z_{11}$)', '$Z_{11} = \\frac{1}{2} z_1 \\left(\\frac{N}{V}\\right) = \\frac{1}{\\sqrt{2}} \\pi d^2 \\bar{v} \\left(\\frac{N}{V}\\right)^2$', 'Units: $\\text{m}^{-3}\\text{ s}^{-1}$')),
  span(6, F('Mean Free Path ($\\lambda$)', '$\\lambda = \\frac{\\bar{v}}{z_1} = \\frac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}$', '$\\lambda \\propto T/P$; independent of $m$')),
  span(6, F('Surface Collision Flux ($Z_w$)', '$Z_w = \\frac{1}{4} \\left(\\frac{N}{V}\\right) \\bar{v} = \\frac{P}{\\sqrt{2\\pi m k_B T}}$', 'Units: $\\text{m}^{-2}\\text{ s}^{-1}$')),
)}

${trap('<b>Double-Counting Trap:</b> In $Z_{11}$ (like molecules colliding), the factor $\\frac{1}{2}$ prevents counting each $A\\text{–}A$ collision twice. For <b>unlike</b> molecules $A$ and $B$, there is <b>no</b> $\\frac{1}{2}$: $Z_{AB} = \\sigma_{AB} \\bar{v}_{\\text{rel}} (N_A/V)(N_B/V)$, where $\\sigma_{AB} = \\pi\\left(\\frac{d_A+d_B}{2}\\right)^2$.')}
${key('<b>Monolayer Formation Time (JAM CY 2019 Q55):</b> If a surface has area per adsorption site $A_{\\text{site}}$ (for a square lattice of constant $a_0$, $A_{\\text{site}} = a_0^2$) and sticking coefficient $s$, then $t_{\\text{mono}} = \\dfrac{1}{Z_w \\cdot A_{\\text{site}} \\cdot s}$.')}

<h3 data-sec="Real Gases, Z, Virial & vdW">4. Real Gases: Compressibility Factor (Z), Virial, van der Waals &amp; L-J Potential</h3>
${C('Real gases deviate from ideality due to finite molecular volume (short-range repulsion) and intermolecular attractions. Deviation is quantified by the <b>compressibility factor</b> $Z = \\dfrac{PV_m}{RT}$ ($Z = 1$ ideal, $Z &lt; 1$ attractive dominance, $Z &gt; 1$ repulsive dominance).')}

<div style="margin:10px 0 8px">
  <svg viewBox="0 0 660 205" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Compressibility factor Z vs Pressure">
    <rect x="0" y="0" width="660" height="205" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Axes -->
    <line x1="62" y1="176" x2="620" y2="176" stroke="#1e293b" stroke-width="1.6"/>
    <line x1="62" y1="176" x2="62" y2="20" stroke="#1e293b" stroke-width="1.6"/>
    <!-- Ideal Z=1 line -->
    <line x1="62" y1="108" x2="615" y2="108" stroke="#475569" stroke-width="1.5" stroke-dasharray="6,4"/>
    <text x="52" y="112" text-anchor="end" font-size="11" font-weight="700" fill="#1e293b">1</text>
    <text x="340" y="196" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Pressure, P</text>
    <text x="22" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" transform="rotate(-90 22 100)">Z = PV_m / RT</text>
    <!-- H2 / He (always > 1) -->
    <path d="M 62 108 L 540 28" fill="none" stroke="#16a34a" stroke-width="2.2"/>
    <text x="485" y="34" font-size="10.5" font-weight="700" fill="#166534">H₂, He (T &gt; T_B)</text>
    <!-- At T = T_B (horizontal tangent at P->0, then rises) -->
    <path d="M 62 108 Q 220 108, 360 80 T 590 36" fill="none" stroke="#2563eb" stroke-width="2.4"/>
    <text x="515" y="64" font-size="10.5" font-weight="700" fill="#1e40af">T = T_B (Boyle T)</text>
    <!-- N2 / CO2 (dips below 1 then rises) -->
    <path d="M 62 108 Q 160 154, 260 144 Q 400 130, 560 72" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="195" y="160" font-size="10.5" font-weight="700" fill="#991b1b">CO₂ / N₂ (T &lt; T_B)</text>
    <text x="108" y="100" font-size="9.5" fill="#1e40af">slope = 0 at P→0</text>
  </svg>
</div>

${bento(
  span(6, F('Virial Equation of State', '$Z = 1 + \\frac{B(T)}{V_m} + \\frac{C(T)}{V_m^2} + \\dots$', 'At $T_B$: $B(T_B) = 0$')),
  span(6, F('van der Waals Equation', '$\\left(P + \\frac{a}{V_m^2}\\right)(V_m - b) = RT$', '$a$: attraction; $b$: repulsion')),
  span(6, F('Excluded Volume $b$ (JAM CY 2026)', '$b = 4 N_A V_{\\text{molecule}} = 4 N_A \\left(\\frac{4}{3}\\pi r^3\\right)$', '4× actual molecular volume')),
  span(6, F('Second Virial &amp; Boyle Temp.', '$B(T) = b - \\frac{a}{RT} \\implies T_B = \\frac{a}{Rb}$', 'Slope of $Z$ vs $P$ at $P\\to 0$ is $B/RT$')),
)}

${DEF('Lennard-Jones (12-6) Potential', '$V_{LJ}(r) = 4\\epsilon \\left[\\left(\\frac{\\sigma}{r}\\right)^{12} - \\left(\\frac{\\sigma}{r}\\right)^6\\right]$, where $\\epsilon$ is the well depth and $\\sigma$ is the finite distance where $V_{LJ}(\\sigma) = 0$. Setting $\\frac{dV_{LJ}}{dr} = 0$ gives the equilibrium distance $r_m = 2^{1/6}\\sigma \\approx 1.122\\sigma$ where $V_{LJ}(r_m) = -\\epsilon$.')}

<div style="margin:10px 0 8px">
  <svg viewBox="0 0 660 178" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lennard-Jones 12-6 potential curve">
    <rect x="0" y="0" width="660" height="178" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="72" y1="88" x2="615" y2="88" stroke="#1e293b" stroke-width="1.3"/>
    <line x1="72" y1="162" x2="72" y2="18" stroke="#1e293b" stroke-width="1.5"/>
    <text x="618" y="92" font-size="11" font-weight="600" fill="#1e293b">r</text>
    <text x="26" y="90" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" transform="rotate(-90 26 90)">V_LJ(r)</text>
    <!-- Curve -->
    <path d="M 118 22 C 128 70, 148 148, 198 148 C 245 148, 305 98, 430 91 L 605 89" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
    <!-- sigma marker -->
    <circle cx="143" cy="88" r="4" fill="#dc2626"/>
    <text x="152" y="79" font-size="10.5" font-weight="700" fill="#dc2626">r = σ (V = 0)</text>
    <!-- r_m marker -->
    <line x1="198" y1="88" x2="198" y2="148" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="3,3"/>
    <circle cx="198" cy="148" r="4" fill="#0f766e"/>
    <text x="198" y="165" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">r_m = 2^(1/6) σ</text>
    <!-- epsilon depth -->
    <line x1="198" y1="148" x2="292" y2="148" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,3"/>
    <text x="300" y="151" font-size="10.5" font-weight="700" fill="#334155">V_min = −ε</text>
    <text x="115" y="42" font-size="10" fill="#991b1b">Repulsive (r⁻¹²)</text>
    <text x="380" y="114" font-size="10" fill="#1e40af">Attractive (−r⁻⁶)</text>
  </svg>
</div>

<h3 data-sec="Critical Constants & Corresponding States">5. Critical Constants, Isotherms &amp; Law of Corresponding States</h3>
${C('Above the <b>critical temperature $T_c$</b>, a gas cannot be liquefied regardless of pressure. At the critical point ($P_c, V_c, T_c$), the $P$–$V_m$ isotherm exhibits a horizontal point of inflection:')}

${bento(
  span(6, F('Critical Point Conditions (JAM CY 2025)', '$\\left(\\frac{\\partial P}{\\partial V_m}\\right)_T = 0 \\quad \\text{and} \\quad \\left(\\frac{\\partial^2 P}{\\partial V_m^2}\\right)_T = 0$', 'Horizontal inflection point')),
  span(6, F('Critical Compressibility Factor', '$Z_c = \\frac{P_c V_c}{R T_c} = \\frac{3}{8} = 0.375$', 'Universal for all vdW gases')),
  span(4, F('Critical Volume', '$V_c = 3b$', 'So $b = V_c / 3$')),
  span(4, F('Critical Pressure', '$P_c = \\frac{a}{27 b^2}$', '$a = \\frac{27 R^2 T_c^2}{64 P_c}$')),
  span(4, F('Critical Temperature', '$T_c = \\frac{8a}{27 R b}$', '$b = \\frac{R T_c}{8 P_c}$')),
)}

<div style="margin:10px 0 8px">
  <svg viewBox="0 0 660 198" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="van der Waals P-V isotherms and critical point">
    <rect x="0" y="0" width="660" height="198" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="60" y1="170" x2="620" y2="170" stroke="#1e293b" stroke-width="1.6"/>
    <line x1="60" y1="170" x2="60" y2="20" stroke="#1e293b" stroke-width="1.6"/>
    <text x="340" y="190" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Molar Volume, V_m</text>
    <text x="22" y="96" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" transform="rotate(-90 22 96)">Pressure, P</text>
    <!-- T > Tc -->
    <path d="M 100 26 Q 175 68, 290 78 T 590 88" fill="none" stroke="#16a34a" stroke-width="2"/>
    <text x="530" y="76" font-size="10.5" font-weight="700" fill="#166534">T &gt; T_c</text>
    <!-- T = Tc -->
    <path d="M 88 50 C 125 90, 175 102, 238 102 C 300 102, 410 118, 590 128" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <text x="530" y="118" font-size="10.5" font-weight="700" fill="#1e40af">T = T_c</text>
    <!-- Critical point C -->
    <circle cx="238" cy="102" r="4.8" fill="#dc2626"/>
    <text x="238" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">C (P_c, V_c, T_c)</text>
    <!-- T < Tc with vdW loop -->
    <path d="M 78 96 C 102 150, 130 164, 165 144 C 202 122, 250 118, 285 136 C 325 156, 440 158, 590 158" fill="none" stroke="#ea580c" stroke-width="2"/>
    <line x1="108" y1="138" x2="365" y2="138" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
    <text x="530" y="150" font-size="10.5" font-weight="700" fill="#9a3412">T &lt; T_c</text>
    <text x="225" y="154" text-anchor="middle" font-size="9.5" fill="#475569">vdW loop (Maxwell tie-line)</text>
  </svg>
</div>

${F('Law of Corresponding States (Reduced vdW Equation)', '$\\left(P_r + \\frac{3}{V_r^2}\\right)(3V_r - 1) = 8 T_r, \\quad P_r = \\frac{P}{P_c},\\; V_r = \\frac{V_m}{V_c},\\; T_r = \\frac{T}{T_c}$', 'All gases in same $(P_r, T_r)$ state have the same $Z$')}

<h3 data-sec="Joule-Thomson Effect">6. Joule-Thomson Effect &amp; Inversion Temperature</h3>
${C('When a real gas expands adiabatically through a porous plug or throttling valve from high pressure to low pressure, the process is <b>isenthalpic</b> ($\\Delta H = 0$). The resulting temperature change is governed by the Joule-Thomson coefficient $\\mu_{JT}$.')}

${bento(
  span(6, F('Joule-Thomson Coefficient', '$\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H = \\frac{V_m}{C_{P,m}}(\\alpha T - 1)$', 'Ideal gas: $\\alpha T = 1 \\implies \\mu_{JT} = 0$')),
  span(6, F('vdW Approximation', '$\\mu_{JT} \\approx \\frac{1}{C_{P,m}}\\left(\\frac{2a}{RT} - b\\right)$', 'Cooling when $T &lt; T_i$')),
  span(12, F('Inversion Temperature ($T_i$)', '$T_i = \\frac{2a}{Rb} = 2 T_B = \\frac{27}{4} T_c = 6.75\\,T_c$', '$\\mu_{JT} &gt; 0$ (cooling) for $T &lt; T_i$; $\\mu_{JT} &lt; 0$ (heating) for $T &gt; T_i$')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Pressure from Wall Collisions (JAM CY 2025 Q57)',
  'In 1 s, 95 mol of He hit a wall of a cubic container of volume $1\\text{ dm}^3$. Average perpendicular velocity component $v_x = 1000\\text{ m s}^{-1}$. Find pressure as $X \\times 10^5\\text{ N m}^{-2}$. ($M_{\\text{He}} = 4\\text{ g mol}^{-1}$)',
  'Side length $L = (10^{-3}\\text{ m}^3)^{1/3} = 0.1\\text{ m}$, wall area $A = L^2 = 0.01\\text{ m}^2$. Mass hitting wall per second $= 95 \\times 4 \\times 10^{-3} = 0.38\\text{ kg s}^{-1}$. Momentum change per elastic bounce $= 2 m v_x$, so force $F = 2 \\times 0.38 \\times 1000 = 760\\text{ N}$. Pressure $P = \\frac{F}{A} = \\frac{760}{0.01} = 0.76 \\times 10^5\\text{ N m}^{-2} \\implies \\mathbf{X = 0.76}$.')}

${ex('2. Hard-Sphere Collision Frequency Ratio (JAM CY 2023 Q21)',
  'Equal numbers of molecules A (mass $m$, radius $r$) and B (mass $2m$, radius $2r$) are in equal volumes at the same $T$. Find $Z_B / Z_A$ (or $z_{1,B}/z_{1,A}$).',
  '$z_1 \\propto d^2 \\bar{v} \\propto r^2 / \\sqrt{m}$. Therefore $\\dfrac{z_{1,B}}{z_{1,A}} = \\left(\\dfrac{2r}{r}\\right)^2 \\sqrt{\\dfrac{m}{2m}} = \\dfrac{4}{\\sqrt{2}} = \\mathbf{2\\sqrt{2}}$.')}

${ex('3. Root-Mean-Square Speed Scaling (JAM CY 2021 Q50)',
  'If $v_{\\text{rms}}(\\text{H}_2) = 1900\\text{ m s}^{-1}$ at temperature $T$, find $v_{\\text{rms}}(\\text{N}_2)$ at the same $T$. ($M_{\\text{H}_2}=2$, $M_{\\text{N}_2}=28\\text{ g mol}^{-1}$)',
  '$\\dfrac{v_{\\text{rms}}(\\text{N}_2)}{v_{\\text{rms}}(\\text{H}_2)} = \\sqrt{\\dfrac{M_{\\text{H}_2}}{M_{\\text{N}_2}}} = \\sqrt{\\dfrac{2}{28}} = \\dfrac{1}{\\sqrt{14}}$. Thus $v_{\\text{rms}}(\\text{N}_2) = \\dfrac{1900}{3.7417} \\approx \\mathbf{508\\text{ m s}^{-1}}$.')}

${ex('4. Monolayer Formation Time (JAM CY 2019 Q55)',
  'Collision flux on a Cu square lattice ($a_0 = 210\\text{ pm}$) is $Z_w = 3.0 \\times 10^{18}\\text{ m}^{-2}\\text{ s}^{-1}$. Sticking coefficient $s = 1.0$. Find time for a complete monolayer.',
  'Area per site $A_{\\text{site}} = (2.10 \\times 10^{-10}\\text{ m})^2 = 4.41 \\times 10^{-20}\\text{ m}^2$. Site collision rate $= Z_w A_{\\text{site}} = (3.0 \\times 10^{18})(4.41 \\times 10^{-20}) = 0.1323\\text{ s}^{-1}$. Time $t = \\dfrac{1}{0.1323 \\times 1.0} \\approx \\mathbf{7.6\\text{ s}}$.')}

${ex('5. Excluded Volume & Molecular Volume from Critical Constants (JAM CY 2022 Q60 / 2026 Q29)',
  'For a vdW gas with $T_c = 150\\text{ K}$ and $P_c = 5 \\times 10^6\\text{ Pa}$, find the volume occupied by each gas molecule in $\\text{\\AA}^3$.',
  '$b = \\dfrac{R T_c}{8 P_c} = \\dfrac{8.314 \\times 150}{8 \\times 5 \\times 10^6} = 3.118 \\times 10^{-5}\\text{ m}^3\\text{ mol}^{-1}$. Since $b = 4 N_A V_{\\text{molecule}}$, $V_{\\text{molecule}} = \\dfrac{b}{4 N_A} = \\dfrac{3.118 \\times 10^{-5}}{4 \\times 6.023 \\times 10^{23}} = 1.294 \\times 10^{-29}\\text{ m}^3 = \\mathbf{12.94\\text{ \\AA}^3}$.')}

${ex('6. Lennard-Jones Potential Minimum (JAM CY 2026 Q11)',
  'Find $r$ at which $V_{LJ}(r) = 4\\epsilon\\left[\\left(\\frac{\\sigma}{r}\\right)^{12} - \\left(\\frac{\\sigma}{r}\\right)^6\\right]$ is minimum.',
  'Differentiate: $\\dfrac{dV_{LJ}}{dr} = 4\\epsilon\\left[-12\\dfrac{\\sigma^{12}}{r^{13}} + 6\\dfrac{\\sigma^6}{r^7}\\right] = 0 \\implies 2\\left(\\dfrac{\\sigma}{r}\\right)^6 = 1 \\implies r = \\mathbf{2^{1/6}\\sigma}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM CY Exam', [
  '<b>Units:</b> Always convert $M$ to kg mol$^{-1}$, $P$ to Pa, $V$ to m$^3$, and $d$ to m in kinetic theory & collision formulas.',
  '<b>Speed Order:</b> $v_{\\text{mp}} : \\bar{v} : v_{\\text{rms}} = \\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3} = 1 : 1.128 : 1.224$.',
  '<b>Collisions:</b> Remember $\\sqrt{2}$ in $z_1$ and $\\lambda$; remember the extra $1/2$ in $Z_{11}$ for identical molecules.',
  '<b>Excluded Volume:</b> $b = 4 N_A V_{\\text{molecule}}$ (so $Y = 4$), and $V_c = 3b$, $Z_c = 3/8 = 0.375$.',
  '<b>Temperatures:</b> $T_c = \\frac{8a}{27Rb}$, $T_B = \\frac{a}{Rb} = 3.375\\,T_c$, $T_i = \\frac{2a}{Rb} = 2T_B = 6.75\\,T_c$.',
  '<b>Joule-Thomson:</b> Isenthalpic ($\\Delta H = 0$). Cooling occurs only below the inversion temperature ($T &lt; T_i$).',
])}
{{CTA}}`
