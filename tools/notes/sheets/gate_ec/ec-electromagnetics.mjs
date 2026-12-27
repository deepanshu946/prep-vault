import { C, F, T, bento, box, h3, span } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, SPLIT, PTS, MAP, PATTERN, DIMCHK } from '../../blocks.mjs'
import {
  conceptMap,
  polarizationPlot,
  skinDepthPlot,
  txLineCircuit,
  standingWavePlot,
  waveguideDispersion,
  smithWorkflow,
} from './figs/gate_ec-ec-electromagnetics.mjs'

const r = String.raw
const ex = (n, title, stem, steps, trap) =>
  `<div class="ex"><div class="eh">Example ${n} · ${title}</div><p>${stem}</p>${steps.map((s) => `<p>${s}</p>`).join('')}<p class="ans"><b>Shortcut / Trap:</b> ${trap}</p></div>`

export const meta = {
  lede: 'Complete high-yield GATE EC revision guide for Electromagnetics: vector calculus & electrostatics, magnetostatics, Maxwell’s equations & uniform plane waves, lossless/lossy transmission lines & Smith chart, rectangular waveguides, and basic antenna links.',
  refs: ['GATE EC Official Syllabus', 'Matthew N. O. Sadiku · Elements of Electromagnetics', 'D. K. Cheng · Field & Wave Electromagnetics'],
  scope: 'electrostatics (35) · transmission-lines (32) · waveguides (27) · magnetostatics (13) · maxwells-equations (8) · 115 tagged PYQs.',
}

export const pages = [
  // ---------------------------------------------------------------------------
  // Page 1 (content): Overview, Pattern & Vector Calculus / Electrostatics I
  // ---------------------------------------------------------------------------
  [
    '{{HEADER}}',
    PATTERN([
      ['Weightage', 'Very High (115 PYQs, 2010–2026)'],
      ['Formats', '66 MCQ · 44 NAT · 5 MSQ'],
      ['Top Subtopics', 'Electrostatics (35) · Tx Lines (32) · Waveguides (27) · Magnetostatics (13) · Maxwell (8)'],
      ['Core Skills', '∇ identities · Boundary conditions · Γ/VSWR/Smith chart · TE10 cutoff'],
    ]),
    MAP(
      'Big-Picture Concept Map — How Electromagnetics Connects',
      conceptMap,
      'Mastery order: static fields (Gauss/Ampère) → time-varying Maxwell’s equations & plane waves → TEM transmission lines & Smith chart → guided TE/TM waveguides & antennas.'
    ),
    h3('1', 'Electrostatics & Vector Calculus', '35 PYQs'),
    C('Vector calculus underpins every EM question. In GATE EC, you are frequently asked to test whether a field is <b>conservative</b> ($\\nabla\\times\\vec{F}=0$), <b>solenoidal</b> ($\\nabla\\cdot\\vec{F}=0$), or compute a <b>directional derivative</b> along a unit vector $\\hat{u}$.'),
    bento(
      span(6, F('Gradient & Directional Deriv.', r`$D_{\hat{u}} f = (\nabla f)\cdot\hat{u},\ \hat{u} = \frac{\vec{v}}{|\vec{v}|}$`, 'Rate of increase along v')),
      span(6, F('Divergence & Curl Tests', r`$\nabla\cdot\vec{F}=0\ (\text{solenoidal}),\ \nabla\times\vec{F}=0\ (\text{irrotational})$`, 'Gauss & Stokes link')),
      span(6, F('Divergence Theorem', r`$\oint_S \vec{A}\cdot d\vec{S} = \iiint_V (\nabla\cdot\vec{A})\,dV$`, 'Surface ↔ Volume')),
      span(6, F('Stokes’ Theorem', r`$\oint_C \vec{A}\cdot d\vec{l} = \iint_S (\nabla\times\vec{A})\cdot d\vec{S}$`, 'Line ↔ Surface')),
      span(12, F('Coulomb’s Law & Gauss’s Law', r`$\vec{E} = \frac{Q}{4\pi\varepsilon_0 r^2}\hat{a}_r \quad;\quad \oint_S \vec{D}\cdot d\vec{S} = Q_{\text{enc}} \iff \nabla\cdot\vec{D} = \rho_v$`, r`$\vec{D} = \varepsilon\vec{E},\ \varepsilon = \varepsilon_0\varepsilon_r$`))
    ),
    T(
      'Standard Electrostatic Fields (Gauss’s Law Results)',
      ['Charge Distribution', 'Electric Field Magnitude $E$', 'Direction / Condition'],
      [
        ['Point charge $Q$', '$Q / (4\\pi\\varepsilon r^2)$', 'Radial $\\hat{a}_r$'],
        ['Infinite line charge $\\rho_L$', '$\\rho_L / (2\\pi\\varepsilon \\rho)$', 'Cylindrical radial $\\hat{a}_\\rho$'],
        ['Infinite sheet charge $\\rho_S$', '$\\rho_S / (2\\varepsilon)$', 'Normal $\\hat{a}_n$, independent of distance'],
        ['Parallel-plate capacitor ($\\pm\\rho_S$)', '$\\rho_S / \\varepsilon$ inside, $0$ outside', 'Uniform between plates'],
        ['Solid sphere ($R$, uniform $\\rho_v$)', '$\\rho_v r/(3\\varepsilon)$ ($r<R$); $Q/(4\\pi\\varepsilon r^2)$ ($r>R$)', 'Max $E$ at surface $r=R$'],
      ]
    ),
    box('tip', 'Symmetry Shortcut for Gauss’s Law', 'Only use Gauss’s law directly for spherical, cylindrical, or infinite planar symmetry where $\\vec{D}$ is constant over the Gaussian surface.'),
  ],

  // ---------------------------------------------------------------------------
  // Page 2: Electrostatics II — Potential, Conductors, Dielectrics, Capacitance
  // ---------------------------------------------------------------------------
  [
    h3('1B', 'Potential, Conductors, Dielectrics & Boundary Conditions', 'Electrostatics'),
    C('The electrostatic field is conservative ($\\nabla\\times\\vec{E}=0$), so we can define a scalar potential $V$ with $\\vec{E} = -\\nabla V$. In charge-free regions, $V$ satisfies <b>Laplace’s equation</b> $\\nabla^2 V = 0$.'),
    bento(
      span(6, F('Potential & Poisson/Laplace', r`$\vec{E} = -\nabla V,\quad \nabla^2 V = -\frac{\rho_v}{\varepsilon}$`, 'Laplace when ρv = 0')),
      span(6, F('Ohm’s Law (Point Form)', r`$\vec{J} = \sigma\vec{E},\quad I = \sigma E A$`, 'Current in uniform wire')),
      span(6, F('Electrostatic Energy Density', r`$w_e = \frac{1}{2}\vec{D}\cdot\vec{E} = \frac{1}{2}\varepsilon E^2$`, 'Units: J/m³')),
      span(6, F('Energy of Capacitor', r`$W_e = \frac{1}{2}CV^2 = \frac{Q^2}{2C} = \frac{1}{2}QV$`, 'Stored in dielectric')),
      span(12, F('Boundary Conditions (Dielectric–Dielectric)', r`$E_{1t} = E_{2t},\quad D_{1n} - D_{2n} = \rho_s \implies \frac{\tan\theta_1}{\tan\theta_2} = \frac{\varepsilon_1}{\varepsilon_2}\ (\rho_s=0)$`, 'Tangential E continuous'))
    ),
    T(
      'Canonical Capacitance Formulas (Uniform Dielectric $\\varepsilon$)',
      ['Geometry', 'Capacitance $C$', 'Key Note'],
      [
        ['Parallel-plate (area $A$, gap $d$)', '$\\varepsilon A / d$', 'Series: $1/C_{\\text{eq}} = \\sum 1/C_i$; Parallel: $\\sum C_i$'],
        ['Coaxial cable (radii $a < b$, length $L$)', '$\\dfrac{2\\pi\\varepsilon L}{\\ln(b/a)}$', 'Per unit length: $C\' = 2\\pi\\varepsilon / \\ln(b/a)$'],
        ['Concentric spheres (radii $a < b$)', '$\\dfrac{4\\pi\\varepsilon}{1/a - 1/b}$', 'Isolated sphere ($b\\to\\infty$): $C = 4\\pi\\varepsilon a$'],
      ]
    ),
    VS(
      {
        title: 'Ideal Conductor in Electrostatics',
        items: [
          'Electric field inside conductor: $\\vec{E} = 0$.',
          'Volume charge density inside: $\\rho_v = 0$; all charge resides on surface ($\\rho_s$).',
          'Conductor surface is an equipotential: $E_t = 0$, $D_n = \\rho_s$.',
        ],
      },
      {
        title: 'Image Theory (Point Charge near Plane)',
        items: [
          'Point charge $+Q$ at height $h$ above grounded conducting plane → image $-Q$ at $-h$.',
          'Valid only in the upper half-space ($z > 0$).',
          'Force on $+Q$: $F = Q^2 / (16\\pi\\varepsilon_0 h^2)$ attractive.',
        ],
      }
    ),
    DIMCHK('Key EM Constants & Dimensional Check', [
      '$\\varepsilon_0 \\approx 8.854\\times 10^{-12}\\text{ F/m}$, $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$.',
      'Wave speed: $c = 1/\\sqrt{\\mu_0\\varepsilon_0} \\approx 3\\times 10^8\\text{ m/s}$ and $\\eta_0 = \\sqrt{\\mu_0/\\varepsilon_0} \\approx 120\\pi \\approx 377\\ \\Omega$.',
    ]),
  ],

  // ---------------------------------------------------------------------------
  // Page 3: Magnetostatics
  // ---------------------------------------------------------------------------
  [
    h3('2', 'Magnetostatics — Biot–Savart, Ampère & Inductance', '13 PYQs'),
    C('Steady currents generate magnetostatic fields that are always <b>solenoidal</b> ($\\nabla\\cdot\\vec{B}=0$, no magnetic monopoles) and non-conservative ($\\nabla\\times\\vec{H}=\\vec{J}$). The magnetic force $\\vec{F}_m = q(\\vec{v}\\times\\vec{B})$ is always perpendicular to velocity, so it does <b>zero work</b>.'),
    bento(
      span(6, F('Biot–Savart Law', r`$d\vec{H} = \frac{I\,d\vec{l}\times\hat{a}_R}{4\pi R^2}$`, r`$\vec{B} = \mu\vec{H}$`)),
      span(6, F('Ampère’s Circuital Law', r`$\oint_C \vec{H}\cdot d\vec{l} = I_{\text{enc}} \iff \nabla\times\vec{H} = \vec{J}$`, 'Exploit symmetry')),
      span(6, F('Lorentz Force', r`$\vec{F} = q(\vec{E} + \vec{v}\times\vec{B})$`, 'Bm does no work')),
      span(6, F('Magnetic Vector Potential', r`$\vec{B} = \nabla\times\vec{A},\quad \Phi_m = \oint_C \vec{A}\cdot d\vec{l}$`, 'Coulomb gauge: ∇·A = 0')),
      span(12, F('Magnetic Boundary Conditions', r`$B_{1n} = B_{2n},\quad \hat{a}_{n2}\times(\vec{H}_1 - \vec{H}_2) = \vec{K} \implies \frac{\tan\theta_1}{\tan\theta_2} = \frac{\mu_1}{\mu_2}\ (\vec{K}=0)$`, 'Normal B continuous'))
    ),
    T(
      'Standard Magnetostatic Fields & Inductances',
      ['Geometry', 'Magnetic Field / Inductance', 'Key Notes'],
      [
        ['Infinite straight wire ($I$)', '$H = \\dfrac{I}{2\\pi\\rho}\\,\\hat{a}_\\phi$', 'Force/length between 2 wires: $\\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$'],
        ['Circular loop (radius $a$, on axis $z$)', '$H = \\dfrac{Ia^2}{2(a^2+z^2)^{3/2}}\\,\\hat{a}_z$', 'At center ($z=0$): $H = I/(2a)$'],
        ['Long solenoid ($n = N/L$ turns/m)', '$H = nI$ inside, $0$ outside', 'Inductance: $L = \\mu N^2 A / l$'],
        ['Toroid (mean radius $\\rho_0$, $N$ turns)', '$H = \\dfrac{NI}{2\\pi\\rho_0}$', 'Field confined inside core'],
        ['Coaxial cable (radii $a < b$)', '$L\'_{\\text{ext}} = \\dfrac{\\mu}{2\\pi}\\ln\\!\\left(\\frac{b}{a}\\right)$ H/m', 'Internal inductance: $L\'_{\\text{int}} = \\mu/(8\\pi)$ H/m'],
      ]
    ),
    box('trap', 'Common Magnetostatics Trap', 'Remember the <b>dual</b> boundary conditions: for <b>E/D</b>, tangential <b>E</b> and normal <b>D</b> are continuous (when $\\rho_s=0$); for <b>B/H</b>, normal <b>B</b> and tangential <b>H</b> are continuous (when $\\vec{K}=0$). Refraction ratio $\\tan\\theta_1/\\tan\\theta_2$ uses $\\varepsilon_1/\\varepsilon_2$ for E and $\\mu_1/\\mu_2$ for B!'),
    bento(
      span(6, F('Magnetic Energy Density', r`$w_m = \frac{1}{2}\vec{B}\cdot\vec{H} = \frac{B^2}{2\mu}$`, 'Units: J/m³')),
      span(6, F('Inductor Energy', r`$W_m = \frac{1}{2}LI^2 = \frac{1}{2}\Phi_m I$`, 'Linked to flux'))
    ),
  ],

  // ---------------------------------------------------------------------------
  // Page 4: Maxwell's Equations & Uniform Plane Waves
  // ---------------------------------------------------------------------------
  [
    h3('3', 'Maxwell’s Equations & Uniform Plane Waves', '8 PYQs'),
    C('Maxwell’s addition of the <b>displacement current density</b> $\\vec{J}_d = \\partial\\vec{D}/\\partial t$ unified electricity and magnetism and predicted electromagnetic waves propagating at $v_p = 1/\\sqrt{\\mu\\varepsilon}$.'),
    T(
      'Maxwell’s Equations (Point & Integral Forms)',
      ['Law', 'Differential (Point) Form', 'Time-Harmonic Phasor ($e^{j\\omega t}$)', 'Physical Meaning'],
      [
        ['Gauss (Electric)', '$\\nabla\\cdot\\vec{D} = \\rho_v$', '$\\nabla\\cdot\\vec{D}_s = \\rho_v$', 'Charges are sources/sinks of D'],
        ['Gauss (Magnetic)', '$\\nabla\\cdot\\vec{B} = 0$', '$\\nabla\\cdot\\vec{B}_s = 0$', 'No magnetic monopoles'],
        ['Faraday’s Law', '$\\nabla\\times\\vec{E} = -\\partial\\vec{B}/\\partial t$', '$\\nabla\\times\\vec{E}_s = -j\\omega\\vec{B}_s$', 'Changing B induces E'],
        ['Ampère–Maxwell', '$\\nabla\\times\\vec{H} = \\vec{J} + \\partial\\vec{D}/\\partial t$', '$\\nabla\\times\\vec{H}_s = (\\sigma + j\\omega\\varepsilon)\\vec{E}_s$', 'Current + changing D induce H'],
      ]
    ),
    bento(
      span(12, F('Propagation Constant (Lossy Medium)', r`$\gamma = \alpha + j\beta = \sqrt{j\omega\mu(\sigma + j\omega\varepsilon)}$`, r`$\alpha$: attenuation (Np/m), $\beta$: phase (rad/m)`)),
      span(6, F('Intrinsic Impedance', r`$\eta = \sqrt{\frac{j\omega\mu}{\sigma + j\omega\varepsilon}}$`, r`Free space: $\eta_0 = 120\pi \approx 377\ \Omega$`)),
      span(6, F('Wave Field Relation (UPW)', r`$\vec{H} = \frac{1}{\eta}(\hat{a}_k \times \vec{E})$`, r`$\vec{E} \perp \vec{H} \perp \hat{a}_k$`)),
      span(6, F('Poynting Vector (Avg. Power)', r`$\vec{S}_{\text{avg}} = \frac{1}{2}\operatorname{Re}(\vec{E}_s \times \vec{H}_s^*)$`, 'Units: W/m²')),
      span(6, F('Loss Tangent', r`$\tan\delta = \frac{\sigma}{\omega\varepsilon}$`, '≪ 1: low loss; ≫ 1: good cond.'))
    ),
    SPLIT(
      `<div class="fig">${skinDepthPlot}<div class="cap">Exponential decay $|E(z)|/E_0 = e^{-z/\\delta}$ in a lossy medium. At $z = \\delta$, amplitude falls to $36.8\\%$.</div></div>`,
      [
        DEF('Skin Depth $\\delta$', r`Distance at which wave amplitude drops to $1/e \approx 36.8\%$ of its surface value: $\delta = \dfrac{1}{\alpha}$.`),
        bento(
          span(12, F('Good Conductor ($\\sigma \\gg \\omega\\varepsilon$)', r`$\alpha = \beta = \sqrt{\pi f\mu\sigma},\quad \delta = \frac{1}{\sqrt{\pi f\mu\sigma}}$`, r`$\eta = (1+j)\frac{1}{\sigma\delta},\ \angle\eta = 45^\circ$`))
        ),
        box('tip', 'Direction of Propagation', r`For a wave with phase term $\cos(\omega t \mp \beta z)$: a <b>minus</b> sign ($-\beta z$) means propagation in $+z$; a <b>plus</b> sign ($+\beta z$) means propagation in $-z$.`),
      ].join(''),
      74
    ),
  ],

  // ---------------------------------------------------------------------------
  // Page 5: Polarization, Reflection, Transmission & Brewster Angle
  // ---------------------------------------------------------------------------
  [
    h3('3B', 'Polarization & Normal / Oblique Incidence', 'Plane Waves'),
    SPLIT(
      `<div class="fig">${polarizationPlot}<div class="cap">Tip of instantaneous $\\vec{E}(0,t)$ in the $xy$-plane for linear (LP), elliptical (EP), and circular (CP) polarization.</div></div>`,
      [
        STEPS('Determining Wave Polarization (for $+z$ wave)', [
          'Fix $z = 0$ and write $\\vec{E}(0,t) = E_x(t)\\hat{x} + E_y(t)\\hat{y}$.',
          'Evaluate $\\vec{E}(0,t)$ at $\\omega t = 0$ and $\\omega t = \\pi/2$.',
          'Point <b>right thumb</b> along direction of propagation ($+z$).',
          'If fingers curl from $t=0$ to $\\omega t=\\pi/2$: <b>RHCP</b>. If left thumb works: <b>LHCP</b>.',
        ]),
        box('trap', '2026 PYQ Trap — LHCP vs RHCP', r`For $\vec{E} = E_0[\hat{x}\cos(\omega t - kz) + \hat{y}\sin(\omega t - kz)]$ (travelling in $+z$): at $\omega t=0$ it points $+\hat{x}$; at $\omega t=\pi/2$ it points $+\hat{y}$. Right-hand thumb along $+z$ curls $+\hat{x}\to+\hat{y}$, so it is <b>RHCP</b> (IEEE: right-hand rule along propagation).`),
      ].join(''),
      76
    ),
    bento(
      span(6, F('Normal Incidence Reflection', r`$\Gamma = \frac{\eta_2 - \eta_1}{\eta_2 + \eta_1},\quad \tau = 1 + \Gamma = \frac{2\eta_2}{\eta_2 + \eta_1}$`, 'E-field ratios')),
      span(6, F('Snell’s Law (Oblique)', r`$n_1\sin\theta_i = n_2\sin\theta_t,\quad \sin\theta_c = \frac{n_2}{n_1}$`, 'TIR when θi > θc')),
      span(12, F('Brewster Angle (Zero Reflection, TM / ∥ Pol.)', r`$\tan\theta_B = \sqrt{\frac{\varepsilon_2}{\varepsilon_1}} = \frac{n_2}{n_1}\ (\mu_1 = \mu_2)$`, 'No reflection for parallel pol.'))
    ),
    T(
      'Comparison of Uniform Plane Wave Regimes',
      ['Medium Type', 'Condition', 'Attenuation $\\alpha$', 'Phase $\\beta$', 'Intrinsic Impedance $\\eta$'],
      [
        ['Lossless dielectric', '$\\sigma = 0$', '$0$', '$\\omega\\sqrt{\\mu\\varepsilon}$', '$\\sqrt{\\mu/\\varepsilon}$ (real)'],
        ['Low-loss dielectric', '$\\sigma \\ll \\omega\\varepsilon$', '$\\dfrac{\\sigma}{2}\\sqrt{\\frac{\\mu}{\\varepsilon}}$', '$\\omega\\sqrt{\\mu\\varepsilon}$', '$\\sqrt{\\frac{\\mu}{\\varepsilon}}\\left(1 + j\\frac{\\sigma}{2\\omega\\varepsilon}\\right)$'],
        ['Good conductor', '$\\sigma \\gg \\omega\\varepsilon$', '$\\sqrt{\\pi f\\mu\\sigma}$', '$\\sqrt{\\pi f\\mu\\sigma}$', '$(1+j)\\sqrt{\\frac{\\pi f\\mu}{\\sigma}}$ ($\\angle 45^\\circ$)'],
      ]
    ),
    DERIVE('Power Conservation at Normal Incidence', [
      'Incident power density: $S_i = |E_0^+|^2 / (2\\eta_1)$.',
      'Reflected power density: $S_r = |\\Gamma|^2 S_i$.',
      'Transmitted power density: $S_t = (1 - |\\Gamma|^2) S_i = \\dfrac{\\eta_1}{\\eta_2}|\\tau|^2 S_i$.',
    ]),
  ],

  // ---------------------------------------------------------------------------
  // Page 6: Transmission Lines — RLCG, Γ, VSWR, Input Impedance
  // ---------------------------------------------------------------------------
  [
    h3('4', 'Transmission Lines — Parameters, Γ, VSWR & Zin', '32 PYQs'),
    C('Transmission lines carry <b>TEM waves</b> and represent the second-highest weightage subtopic in GATE EC EM (32 PYQs). At microwave frequencies, wire length $l$ is comparable to wavelength $\\lambda$, so voltage and current vary along the line.'),
    SPLIT(
      `<div class="fig">${txLineCircuit}<div class="cap">Distributed RLCG equivalent circuit for an elemental length $\\Delta z$ of a transmission line.</div></div>`,
      [
        bento(
          span(12, F('Propagation Const. & Char. Impedance', r`$\gamma = \sqrt{(R+j\omega L)(G+j\omega C)},\quad Z_0 = \sqrt{\frac{R+j\omega L}{G+j\omega C}}$`, 'General lossy line')),
          span(6, F('Lossless Line ($R=G=0$)', r`$Z_0 = \sqrt{L/C},\quad v_p = \frac{1}{\sqrt{LC}}$`, r`$\alpha = 0,\ \beta = \omega\sqrt{LC}$`)),
          span(6, F('Distortionless Condition', r`$\frac{R}{L} = \frac{G}{C} \implies \alpha = \sqrt{RG}$`, r`$Z_0 = \sqrt{L/C}$ (real)`))
        ),
      ].join(''),
      78
    ),
    bento(
      span(6, F('Load Reflection Coeff.', r`$\Gamma_L = \frac{Z_L - Z_0}{Z_L + Z_0}$`, '−1 (SC), +1 (OC), 0 (matched)')),
      span(6, F('VSWR ($S$)', r`$S = \frac{1 + |\Gamma|}{1 - |\Gamma|} = \frac{V_{\max}}{V_{\min}}$`, r`$1 \le S < \infty$`)),
      span(12, F('Input Impedance (Lossless Line, length $l$)', r`$Z_{\text{in}}(l) = Z_0\,\frac{Z_L + j Z_0\tan(\beta l)}{Z_0 + j Z_L\tan(\beta l)}$`, r`Periodicity: $\lambda/2$`)),
      span(6, F('Power Delivered to Load', r`$P_L = P_{\text{inc}}\left(1 - |\Gamma_L|^2\right)$`, 'Return loss: −20 log10|Γ|')),
      span(6, F('Max / Min Impedance', r`$Z_{\max} = S Z_0,\quad Z_{\min} = \frac{Z_0}{S}$`, 'Purely real at Vmax / Vmin'))
    ),
    SPLIT(
      `<div class="fig">${standingWavePlot}<div class="cap">Standing wave pattern $|V(d)|/V^+$ vs $d/\\lambda$ for $|\\Gamma|=0.5$ ($S=3$), $|\\Gamma|=1/3$ ($S=2$), and matched line ($S=1$).</div></div>`,
      T(
        'Quarter-Wave ($\lambda/4$) & Half-Wave ($\lambda/2$) Sections',
        ['Line Length $l$', 'Input Impedance $Z_{\\text{in}}$', 'Special Use'],
        [
          ['$l = \\lambda/2$ ($\\beta l = \\pi$)', '$Z_{\\text{in}} = Z_L$', 'Impedance repeater'],
          ['$l = \\lambda/4$ ($\\beta l = \\pi/2$)', '$Z_{\\text{in}} = Z_0^2 / Z_L$', 'Impedance inverter / matcher'],
          ['SC stub ($Z_L = 0$)', '$Z_{\\text{in}} = j Z_0\\tan(\\beta l)$', '$\\lambda/4$ SC → Open circuit!'],
          ['OC stub ($Z_L = \\infty$)', '$Z_{\\text{in}} = -j Z_0\\cot(\\beta l)$', '$\\lambda/4$ OC → Short circuit!'],
        ],
        'To match real $Z_L$ to $Z_0$, use a $\\lambda/4$ transformer with $Z_T = \\sqrt{Z_0 Z_L}$.'
      ),
      72
    ),
    box('tip', 'Half-Wave & Quarter-Wave Shortcuts', 'Any lossless line repeats its impedance every $\\lambda/2$. At $\\lambda/4$ from a short circuit, $Z_{\\text{in}} = \\infty$ (open); at $\\lambda/4$ from an open circuit, $Z_{\\text{in}} = 0$ (short).'),
  ],

  // ---------------------------------------------------------------------------
  // Page 7: Smith Chart, Impedance Matching & Waveguides
  // ---------------------------------------------------------------------------
  [
    h3('4B', 'Smith Chart & Impedance Matching Workflow', 'Transmission Lines'),
    MAP(
      'Smith Chart Navigation — From Load $Z_L$ to Input $Z_{\\text{in}}$',
      smithWorkflow,
      'Rule of thumb: WTG (wavelengths toward generator) = CLOCKWISE rotation. One full 360° circle = λ/2; diametrically opposite (180°) = λ/4 (impedance ↔ admittance inversion!).'
    ),
    bento(
      span(6, F('Normalized Impedance', r`$z_L = \frac{Z_L}{Z_0} = r + jx$`, 'Center = (1, 0)')),
      span(6, F('Rotation Towards Generator', r`$\Gamma(d) = \Gamma_L e^{-j 2\beta d}$`, 'Angle shifts by −2βd (CW)')),
      span(12, F('Admittance at Opposite Point', r`$y_L = \frac{1}{z_L} \iff \Gamma \to -\Gamma\ (\text{180}^\circ\text{ shift} = \lambda/4)$`, 'Same |Γ| (VSWR) circle'))
    ),
    h3('5', 'Waveguides & Basic Antenna Links', '27 PYQs'),
    C('Unlike transmission lines, hollow metallic waveguides <b>cannot support TEM modes</b> (no inner conductor). They support only <b>TE</b> ($E_z = 0$) and <b>TM</b> ($H_z = 0$) modes above a geometry-dependent cutoff frequency $f_c$.'),
    SPLIT(
      `<div class="fig">${waveguideDispersion}<div class="cap">Rectangular waveguide ($a = 2b$) dispersion curve showing $\\mathrm{TE}_{10}$ dominant mode cutoff and $\\mathrm{TE}_{20}/\\mathrm{TE}_{01}$ at $2f_{c,10}$.</div></div>`,
      bento(
        span(12, F('Rectangular WG Cutoff Freq. ($a > b$)', r`$f_{c,mn} = \frac{u}{2}\sqrt{\left(\frac{m}{a}\right)^2 + \left(\frac{n}{b}\right)^2}$`, r`$u = c/\sqrt{\mu_r\varepsilon_r}$`)),
        span(6, F('Dominant TE10 Mode', r`$f_{c,10} = \frac{u}{2a},\quad \lambda_c = 2a$`, 'Lowest fc; TE00/TM0n don’t exist')),
        span(12, F('Guide Wavelength & Phase Vel.', r`$\lambda_g = \frac{\lambda}{\sqrt{1-(f_c/f)^2}},\quad v_p = \frac{u}{\sqrt{1-(f_c/f)^2}}$`, r`$v_p v_g = u^2$`)),
        span(12, F('Wave Impedance (TE vs TM)', r`$Z_{\text{TE}} = \frac{\eta}{\sqrt{1-(f_c/f)^2}},\quad Z_{\text{TM}} = \eta\sqrt{1-(f_c/f)^2}$`, r`$Z_{\text{TE}} Z_{\text{TM}} = \eta^2$`)),
        span(6, F('Friis Transmission Equation', r`$P_R = P_T G_T G_R \left(\frac{\lambda}{4\pi D}\right)^2$`, 'Far-field free space'))
      ),
      72
    ),
    box('trap', 'Waveguide Mode Trap', 'For <b>TM$_{mn}$</b> modes, neither $m$ nor $n$ can be $0$ (lowest TM mode is TM$_{11}$). For <b>TE$_{mn}$</b> modes, one index may be $0$ (dominant mode is TE$_{10}$ for $a > b$). Notice also $v_p > c$ above cutoff, while group velocity $v_g < c$ carries the energy!'),
  ],

  // ---------------------------------------------------------------------------
  // Page 8: Worked Examples (PYQ Archetypes)
  // ---------------------------------------------------------------------------
  [
    h3('6', 'High-Yield Worked Examples (PYQ Archetypes)', '5 Problems'),
    ex(
      1,
      'Current in a Uniform Conductor (2025 PYQ Archetype)',
      r`An electric field $E = 0.01\text{ V/m}$ is applied along a copper wire of diameter $d = 1\text{ mm}$ and conductivity $\sigma = 5.8\times 10^7\text{ S/m}$. Find the current $I$.`,
      [
        r`1. Cross-sectional area: $A = \pi(d/2)^2 = \pi(0.5\times 10^{-3})^2 = 7.854\times 10^{-7}\text{ m}^2$.`,
        r`2. Current density: $J = \sigma E = (5.8\times 10^7)(0.01) = 5.8\times 10^5\text{ A/m}^2$.`,
        r`3. Total current: $I = J A = (5.8\times 10^5)(7.854\times 10^{-7}) = \mathbf{0.456\text{ A}}$.`,
      ],
      'Always convert diameter to radius in meters before computing area $A = \\pi r^2$.'
    ),
    ex(
      2,
      'Directional Derivative of a Scalar Field (2023 PYQ Archetype)',
      r`Find the rate of increase of $f(x,y,z) = xyz$ in the direction $\vec{v} = (2, 1, 2)$ at the point $(0, 2, 1)$.`,
      [
        r`1. Gradient: $\nabla f = (yz,\, xz,\, xy)$. At $(0,2,1)$: $\nabla f = (2,\, 0,\, 0)$.`,
        r`2. Unit vector: $|\vec{v}| = \sqrt{2^2+1^2+2^2} = 3 \implies \hat{u} = \frac{1}{3}(2,1,2)$.`,
        r`3. Directional derivative: $D_{\hat{u}} f = \nabla f \cdot \hat{u} = \frac{2\cdot 2 + 0 + 0}{3} = \mathbf{4/3 \approx 1.33}$.`,
      ],
      'Do not forget to normalize $\\vec{v}$ to the unit vector $\\hat{u} = \\vec{v}/|\\vec{v}|$.'
    ),
    ex(
      3,
      'Lossless Transmission Line — Power Delivered to Load (2025 PYQ Archetype)',
      r`A $50\ \Omega$ lossless line is terminated with $Z_L = (50 - j75)\ \Omega$. If the average incident power is $P_{\text{inc}} = 10\text{ mW}$, find the power delivered to the load.`,
      [
        r`1. Reflection coefficient: $\Gamma_L = \frac{(50-j75)-50}{(50-j75)+50} = \frac{-j75}{100-j75}$.`,
        r`2. Magnitude squared: $|\Gamma_L|^2 = \frac{75^2}{100^2 + 75^2} = \frac{5625}{15625} = 0.36$ ($|\Gamma_L| = 0.6$).`,
        r`3. Power delivered: $P_L = P_{\text{inc}}(1 - |\Gamma_L|^2) = 10(1 - 0.36) = \mathbf{6.4\text{ mW}}$.`,
      ],
      '3–4–5 triangle shortcut! $75/100 = 3/4$, so hypotenuse is $125$, giving $|\\Gamma_L| = 75/125 = 0.6$.'
    ),
    ex(
      4,
      'Max Input Impedance & Smith Chart Shift (2024 / 2026 PYQ Archetype)',
      r`A $50\ \Omega$ lossless line has $|\Gamma| = 0.6$. (a) Find $Z_{\max}$ looking toward the load. (b) If $\Gamma_L = 0.5\angle 30^\circ$, what is $\Gamma$ at the diametrically opposite point?`,
      [
        r`1. (a) VSWR: $S = \frac{1+0.6}{1-0.6} = \frac{1.6}{0.4} = 4$.`,
        r`2. Maximum impedance: $Z_{\max} = S Z_0 = 4 \times 50 = \mathbf{200\ \Omega}$.`,
        r`3. (b) Diametrically opposite point shifts angle by $180^\circ$ ($\lambda/4$): $\Gamma_{\text{new}} = -\Gamma_L = \mathbf{0.5\angle -150^\circ}$ (or $210^\circ$).`,
      ],
      'At $Z_{\\max}$ and $Z_{\\min}$, the input impedance is purely real ($S Z_0$ and $Z_0/S$).'
    ),
    ex(
      5,
      'Rectangular Waveguide Dominant Cutoff (2026 PYQ Archetype)',
      r`Find the cutoff frequency (in GHz) of the dominant $\mathrm{TE}_{10}$ mode in an air-filled rectangular waveguide with inner dimensions $0.28\text{ in} \times 0.14\text{ in}$.`,
      [
        r`1. Broad dimension: $a = 0.28 \times 2.54\text{ cm} = 0.7112\text{ cm} = 7.112\times 10^{-3}\text{ m}$.`,
        r`2. Dominant mode cutoff: $f_{c,10} = \frac{c}{2a} = \frac{3\times 10^8}{2 \times 7.112\times 10^{-3}} = \mathbf{21.09\text{ GHz}}$.`,
      ],
      'Use $1\\text{ inch} = 2.54\\text{ cm}$. For $a > b$, dominant mode is always $\\mathrm{TE}_{10}$ with $\\lambda_c = 2a$.'
    ),
  ],

  // ---------------------------------------------------------------------------
  // Page 9: Last-Minute Revision Checklist & CTA
  // ---------------------------------------------------------------------------
  [
    h3('7', 'Last-Minute Exam Hall Checklist', 'Quick Scan'),
    PTS('Verify Before Submitting Any EM Numerical', [
      '<b>Vector calculus:</b> Normalize $\\vec{v}$ to $\\hat{u}$ for directional derivatives; check $\\nabla\\times\\vec{F}=0$ (conservative) and $\\nabla\\cdot\\vec{F}=0$ (solenoidal).',
      '<b>Boundary conditions:</b> $E_t$ and $D_n$ (when $\\rho_s=0$) continuous; $B_n$ and $H_t$ (when $\\vec{K}=0$) continuous.',
      '<b>Free-space constants:</b> $\\eta_0 = 120\\pi \\approx 377\\ \\Omega$, $c = 3\\times 10^8\\text{ m/s}$, $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$, $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$.',
      '<b>Plane waves:</b> Check sign of $\\omega t \\mp \\beta z$ for direction; use right-hand rule along propagation for RHCP/LHCP.',
      '<b>Transmission lines:</b> $\\Gamma = (Z_L-Z_0)/(Z_L+Z_0)$, $S = (1+|\\Gamma|)/(1-|\\Gamma|)$, $P_L = P_{\\text{inc}}(1-|\\Gamma|^2)$, $Z_{\\max}=SZ_0$, $Z_{\\min}=Z_0/S$.',
      '<b>Smith chart:</b> Moving toward generator = clockwise by $2\\beta d$; $\\lambda/4$ = $180^\\circ$ ($z \\to 1/z$); $\\lambda/2$ = full $360^\\circ$ repeat.',
      '<b>Waveguides:</b> No TEM in hollow guide; $\\mathrm{TE}_{10}$ has $f_c = c/(2a)$ ($a>b$); $v_p v_g = u^2$; $Z_{\\text{TE}}Z_{\\text{TM}} = \\eta^2$.',
    ]),
    T(
      'Fast Reference Constants & Conversions',
      ['Quantity', 'Value / Formula', 'Quantity', 'Value / Formula'],
      [
        ['Free-space impedance $\\eta_0$', '$120\\pi \\approx 376.7\\ \\Omega$', '1 inch', '$2.54\\text{ cm} = 0.0254\\text{ m}$'],
        ['Speed of light $c$', '$3\\times 10^8\\text{ m/s}$', '1 Np', '$8.686\\text{ dB}$'],
        ['Return Loss (dB)', '$-20\\log_{10}|\\Gamma|$', 'Mismatch Loss (dB)', '$-10\\log_{10}(1-|\\Gamma|^2)$'],
      ]
    ),
    '{{CTA}}',
  ],
]

export const html = pages.flat().join('\n')

export default { meta, html }
