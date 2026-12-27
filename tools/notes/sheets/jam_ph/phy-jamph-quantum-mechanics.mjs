import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM PH revision on wavefunctions, operators, uncertainty, Schrödinger boxes, step/barrier tunneling, harmonic oscillator, angular momentum, hydrogen atom, and Pauli exclusion.',
  refs: ['Griffiths, Introduction to Quantum Mechanics', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'expectation-values, harmonic-oscillator, pauli-exclusion, schrodinger-boxes, step-potential, uncertainty-superposition, angular momentum, spin, hydrogen atom',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '30 (2016–2026)'],
  ['Mix', '17 MCQ · 9 NAT · 4 MSQ'],
  ['Top Topic', 'Schrödinger Boxes (9) & Expectation Values (6)'],
  ['Traps', 'ħ/2 vs h/2, factor-of-2 in |ψ|² decay, shifted QHO'],
])}

${MAP(
  'Quantum Mechanics Architecture — IIT JAM PH',
  `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="qm-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="8" y="20" width="120" height="52" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
    <text x="68" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Wavefunction ψ</text>
    <text x="68" y="58" text-anchor="middle" font-size="9.5" fill="#475569">Born rule &amp; Norm.</text>

    <line x1="128" y1="46" x2="152" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#qm-arr)"/>

    <rect x="154" y="20" width="128" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <text x="218" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Operators &amp; [Â, B̂]</text>
    <text x="218" y="58" text-anchor="middle" font-size="9.5" fill="#475569">⟨A⟩, Ehrenfest, ΔxΔp</text>

    <line x1="282" y1="46" x2="306" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#qm-arr)"/>

    <rect x="308" y="20" width="128" height="52" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
    <text x="372" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">1D Schrödinger</text>
    <text x="372" y="58" text-anchor="middle" font-size="9.5" fill="#475569">Box · Step · Barrier</text>

    <line x1="436" y1="46" x2="460" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#qm-arr)"/>

    <rect x="462" y="20" width="102" height="52" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
    <text x="513" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">1D QHO</text>
    <text x="513" y="58" text-anchor="middle" font-size="9.5" fill="#475569">a, a†, Hₙ(ξ)</text>

    <line x1="564" y1="46" x2="584" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#qm-arr)"/>

    <rect x="586" y="20" width="86" height="52" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
    <text x="629" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">3D &amp; Spin</text>
    <text x="629" y="58" text-anchor="middle" font-size="9.5" fill="#475569">H-atom · Pauli</text>

    <rect x="8" y="92" width="664" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="340" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Core JAM PH Problem-Solving Loop</text>
    <text x="340" y="126" text-anchor="middle" font-size="9.5" fill="#475569">Normalize ψ → Identify Basis &amp; Eigenvalues → Apply Boundary Conditions or Commutators → Extract ⟨E⟩, ⟨x⟩, T, or λ</text>
  </svg>`,
  'Every JAM PH quantum problem maps onto one of these five pillars.'
)}

<h3 data-sec="Wavefunction, Normalization &amp; Operators">1. Wavefunction, Normalization &amp; Operators</h3>
${C('A physical quantum state is described by a complex wavefunction $\\psi(\\mathbf{r}, t)$ satisfying the <b>Born interpretation</b>: $|\\psi(\\mathbf{r}, t)|^2 d^3r$ is the probability of finding the particle in volume element $d^3r$. For a physically admissible bound state, $\\psi$ must be <b>single-valued, finite, continuous</b>, and have a continuous first derivative $\\psi\'$ (except where $V(x) = \\infty$, where $\\psi$ stays continuous and vanishes, while $\\psi\'$ has a finite jump).')}

${bento(
  span(6, F('Normalization Condition', '$\\int_{-\\infty}^{\\infty} |\\psi(x,t)|^2 \\, dx = 1$', 'Total probability = 1 at all times')),
  span(6, F('Probability Current Density', '$J = \\frac{\\hbar}{2mi}\\left(\\psi^* \\frac{\\partial \\psi}{\\partial x} - \\psi \\frac{\\partial \\psi^*}{\\partial x}\\right)$', 'Continuity: $\\partial_t |\\psi|^2 + \\nabla\\cdot\\mathbf{J} = 0$')),
  span(6, F('Expectation Value', '$\\langle \\hat{A} \\rangle = \\frac{\\langle \\psi | \\hat{A} | \\psi \\rangle}{\\langle \\psi | \\psi \\rangle}$', 'Always divide by $\\langle\\psi|\\psi\\rangle$ if unnormalized')),
  span(6, F('Superposition Energy', '$\\psi = \\sum_n c_n \\phi_n \\implies \\langle E \\rangle = \\sum_n |c_n|^2 E_n$', 'Measurement yields $E_n$ with prob. $|c_n|^2$'))
)}

${T(['Observable', 'Position-Space Operator', 'Eigenvalue / Key Property'], [
  ['Position $\\hat{x}$', '$x$', 'Continuous spectrum; $\\langle x \\rangle = \\int x|\\psi|^2 dx$'],
  ['Momentum $\\hat{p}_x$', '$-i\\hbar \\frac{\\partial}{\\partial x}$', 'Eigenfunction $e^{ikx}$ with eigenvalue $\\hbar k$'],
  ['Kinetic Energy $\\hat{T}$', '$-\\frac{\\hbar^2}{2m} \\frac{\\partial^2}{\\partial x^2}$', 'Always positive expectation value $\\langle \\hat{T} \\rangle \\ge 0$'],
  ['Hamiltonian $\\hat{H}$', '$-\\frac{\\hbar^2}{2m} \\frac{\\partial^2}{\\partial x^2} + V(x)$', 'Hermitian; generates time evolution $e^{-i\\hat{H}t/\\hbar}$'],
  ['Parity $\\hat{\\Pi}$', '$\\hat{\\Pi}\\psi(x) = \\psi(-x)$', 'Eigenvalues $\\pm 1$; commutes with $\\hat{H}$ if $V(-x)=V(x)$'],
])}

${key('<b>Hermitian Operators:</b> $\\hat{A}^\\dagger = \\hat{A} \\iff \\langle f | \\hat{A} g \\rangle = \\langle \\hat{A} f | g \\rangle$. Their eigenvalues are strictly <b>real</b>, and eigenfunctions belonging to distinct eigenvalues are <b>orthogonal</b> ($\\langle \\phi_m | \\phi_n \\rangle = \\delta_{mn}$).')}
${trap('In JAM PH, if you are given a wavefunction like $\psi(x) = \alpha x^2 e^{-\beta x} e^{i\gamma t/\hbar}$ for $x > 0$ (JAM 2025), plug it directly into the <b>TDSE</b> $i\hbar \partial_t \psi = \left(-\frac{\hbar^2}{2m}\partial_x^2 + V(x)\right)\psi$ and solve algebraically for $V(x)$. Watch the sign of $e^{+i\gamma t/\hbar}$: $i\hbar (i\gamma/\hbar) = -\gamma$!')}

<h3 data-sec="Commutators, Ehrenfest Theorem &amp; Uncertainty">2. Commutators, Ehrenfest Theorem &amp; Uncertainty</h3>
${C('Two observables $\\hat{A}$ and $\\hat{B}$ are simultaneously measurable with exact precision if and only if they commute: $[\\hat{A}, \\hat{B}] = \\hat{A}\\hat{B} - \\hat{B}\\hat{A} = 0$. The <b>generalized uncertainty principle</b> directly links the product of standard deviations $\\Delta A = \\sqrt{\\langle A^2\\rangle - \\langle A\\rangle^2}$ to their commutator.')}

${bento(
  span(6, F('Canonical Commutator', '$[\\hat{x}, \\hat{p}_x] = i\\hbar$', '$[x_i, p_j] = i\\hbar \\delta_{ij}$')),
  span(6, F('Generalized Uncertainty', '$\\Delta A \\, \\Delta B \\ge \\frac{1}{2} \\left| \\langle [\\hat{A}, \\hat{B}] \\rangle \\right|$', 'Heisenberg: $\\Delta x \\, \\Delta p_x \\ge \\hbar/2$')),
  span(6, F('Ehrenfest Theorem', '$\\frac{d\\langle \\hat{A} \\rangle}{dt} = \\frac{1}{i\\hbar} \\langle [\\hat{A}, \\hat{H}] \\rangle + \\left\\langle \\frac{\\partial \\hat{A}}{\\partial t} \\right\\rangle$', 'Constants of motion satisfy $[\\hat{A}, \\hat{H}] = 0$')),
  span(6, F('Time-Energy Uncertainty', '$\\Delta E \\, \\Delta t \\ge \\frac{\\hbar}{2}$', 'Linewidth $\\Gamma \\sim \\hbar/\\tau$'))
)}

${DERIVE('Ehrenfest Equations for a 1D Particle', [
  ['Hamiltonian', '$\\hat{H} = \\frac{\\hat{p}^2}{2m} + V(\\hat{x})$'],
  ['Velocity', '$\\frac{d\\langle x\\rangle}{dt} = \\frac{1}{i\\hbar}\\langle [x, \\hat{p}^2/2m]\\rangle = \\frac{\\langle p\\rangle}{m}$'],
  ['Force (Newton II)', '$\\frac{d\\langle p\\rangle}{dt} = \\frac{1}{i\\hbar}\\langle [p, V(x)]\\rangle = \\left\\langle -\\frac{dV}{dx} \\right\\rangle$'],
  ['Stationary State', 'If $\\psi$ is an energy eigenstate, $\\frac{d\\langle A\\rangle}{dt} = 0$ for all time-independent $\\hat{A}$.'],
])}

${trap('<b>Check the exact uncertainty formula given in the question!</b> Some JAM PH questions state $\\Delta x\\Delta p_x \\approx \\hbar/2$ (e.g., 2026 Q57), while others explicitly write $\\Delta x\\Delta p_x \\approx h/2$ (e.g., 2026 Q19) to simplify arithmetic. Always use the exact convention stated in the problem.')}

<h3 data-sec="1D Infinite &amp; Finite Square Wells">3. 1D Infinite &amp; Finite Square Wells</h3>
${C('The <b>infinite square well (particle in a box)</b> is the #1 most tested subtopic in JAM PH (9/30 PYQs). Two standard coordinate conventions appear: $0 \\le x \\le L$ and the symmetric box $-a/2 \\le x \\le a/2$.')}

${MAP(
  'Infinite Square Well — First 3 Eigenstates &amp; Probability Densities',
  `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <rect x="60" y="18" width="240" height="142" fill="#f8fafc" stroke="none"/>
    <line x1="60" y1="18" x2="60" y2="160" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="300" y1="18" x2="300" y2="160" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="60" y1="160" x2="300" y2="160" stroke="#0f172a" stroke-width="2"/>
    <text x="60" y="176" text-anchor="middle" font-size="10" fill="#334155">0</text>
    <text x="180" y="176" text-anchor="middle" font-size="10" fill="#334155">L/2</text>
    <text x="300" y="176" text-anchor="middle" font-size="10" fill="#334155">L</text>
    <text x="180" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Wavefunctions ψₙ(x)</text>

    <line x1="60" y1="138" x2="300" y2="138" stroke="#cbd5e1" stroke-dasharray="3,3"/>
    <path d="M 60 138 Q 180 96 300 138" fill="none" stroke="#4f46e5" stroke-width="2.2"/>
    <text x="308" y="141" font-size="9.5" fill="#4f46e5" font-weight="600">n=1 (E₁)</text>

    <line x1="60" y1="98" x2="300" y2="98" stroke="#cbd5e1" stroke-dasharray="3,3"/>
    <path d="M 60 98 Q 120 64 180 98 Q 240 132 300 98" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <text x="308" y="101" font-size="9.5" fill="#0284c7" font-weight="600">n=2 (4E₁)</text>

    <line x1="60" y1="54" x2="300" y2="54" stroke="#cbd5e1" stroke-dasharray="3,3"/>
    <path d="M 60 54 Q 100 22 140 54 Q 180 86 220 54 Q 260 22 300 54" fill="none" stroke="#ea580c" stroke-width="2.2"/>
    <text x="308" y="57" font-size="9.5" fill="#ea580c" font-weight="600">n=3 (9E₁)</text>

    <rect x="410" y="18" width="220" height="142" fill="#f8fafc" stroke="none"/>
    <line x1="410" y1="18" x2="410" y2="160" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="630" y1="18" x2="630" y2="160" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="410" y1="160" x2="630" y2="160" stroke="#0f172a" stroke-width="2"/>
    <text x="520" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Probability Density |ψₙ(x)|²</text>
    <text x="410" y="176" text-anchor="middle" font-size="10" fill="#334155">0</text>
    <text x="520" y="176" text-anchor="middle" font-size="10" fill="#334155">L/2</text>
    <text x="630" y="176" text-anchor="middle" font-size="10" fill="#334155">L</text>

    <line x1="410" y1="145" x2="630" y2="145" stroke="#cbd5e1" stroke-dasharray="3,3"/>
    <path d="M 410 145 Q 520 98 630 145" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>

    <line x1="410" y1="102" x2="630" y2="102" stroke="#cbd5e1" stroke-dasharray="3,3"/>
    <path d="M 410 102 Q 465 62 520 102 Q 575 62 630 102" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>

    <line x1="410" y1="58" x2="630" y2="58" stroke="#cbd5e1" stroke-dasharray="3,3"/>
    <path d="M 410 58 Q 446 22 483 58 Q 520 22 557 58 Q 593 22 630 58" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  </svg>`,
  'Interior nodes equal (n − 1). Ground state n = 1 has no interior node; n = 2 has one node at x = L/2.'
)}

${bento(
  span(6, F('Energy Levels (1D Box)', '$E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2mL^2} = \\frac{n^2 h^2}{8mL^2}$', '$n = 1, 2, 3, \\dots$ (note: $n=0$ forbidden)')),
  span(6, F('Box $[0, L]$ Eigenfunctions', '$\\psi_n(x) = \\sqrt{\\frac{2}{L}} \\sin\\left(\\frac{n\\pi x}{L}\\right)$', '$\\langle x \\rangle = L/2$, $\\langle p \\rangle = 0$')),
  span(6, F('Symmetric Box $[-a/2, a/2]$', '$\\psi_n = \\sqrt{\\frac{2}{a}}\\cos\\left(\\frac{n\\pi x}{a}\\right)$ (odd $n$)', '$\\sin(n\\pi x/a)$ for even $n$')),
  span(6, F('Position Variance in $[0, L]$', '$\\langle x^2 \\rangle = L^2\\left(\\frac{1}{3} - \\frac{1}{2n^2\\pi^2}\\right)$', '$\\Delta x = L\\sqrt{\\frac{1}{12} - \\frac{1}{2n^2\\pi^2}}$'))
)}

${C('<b>Mass Scaling (JAM 2024 Q19):</b> For an electron ($m_e$) and muon ($m_\\mu \\approx 207 m_e$) in the same box of width $a$, the <b>ground-state wavefunction $\\psi_1(x)$ is identical</b> (independent of $m$!), while the energy scales as $E_1 \\propto 1/m$, so $E_\\mu < E_e$. For a <b>3D cubic box</b> of side $L$: $E_{n_x n_y n_z} = \\frac{h^2}{8mL^2}(n_x^2 + n_y^2 + n_z^2)$.')}

${C('<b>Finite Square Well ($V = -V_0$ for $|x| < a$, $0$ elsewhere):</b> Bound states ($-V_0 < E < 0$) have oscillatory solutions inside ($k = \\sqrt{2m(E+V_0)}/\\hbar$) and decaying evanescent tails outside ($\\kappa = \\sqrt{-2mE}/\\hbar$). Quantization equations: <b>even states</b> $ka\\tan(ka) = \\kappa a$; <b>odd states</b> $-ka\\cot(ka) = \\kappa a$. At least <b>one even bound state always exists</b> for any $V_0 > 0$.')}

<h3 data-sec="Potential Step &amp; Barrier Tunneling">4. Potential Step &amp; Barrier Tunneling</h3>
${C('Consider a particle of energy $E$ incident from $x = -\\infty$ onto a potential step $V(x) = 0$ ($x<0$), $V_0$ ($x>0$). The wavevector changes from $k_1 = \\sqrt{2mE}/\\hbar$ to $k_2 = \\sqrt{2m(E-V_0)}/\\hbar$.')}

${MAP(
  'Potential Step (E &lt; V₀) &amp; Rectangular Barrier Tunneling',
  `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <line x1="30" y1="138" x2="310" y2="138" stroke="#64748b" stroke-width="1.2"/>
    <polyline points="30,138 160,138 160,42 310,42" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="30" y1="86" x2="310" y2="86" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="4,3"/>
    <text x="42" y="80" font-size="10" fill="#4f46e5" font-weight="600">E &lt; V₀</text>
    <text x="275" y="36" font-size="10" fill="#0f172a" font-weight="600">V₀</text>
    <path d="M 35 86 Q 55 58 75 86 Q 95 114 115 86 Q 135 58 160 86" fill="none" stroke="#0284c7" stroke-width="2"/>
    <path d="M 160 86 Q 190 122 250 135 L 305 137" fill="none" stroke="#ea580c" stroke-width="2.2"/>
    <text x="235" y="114" font-size="9.5" fill="#ea580c" font-weight="600">e⁻ᴷˣ (R = 1)</text>
    <text x="170" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Step Potential (E &lt; V₀)</text>

    <line x1="365" y1="138" x2="655" y2="138" stroke="#64748b" stroke-width="1.2"/>
    <polyline points="365,138 455,138 455,42 545,42 545,138 655,138" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="365" y1="86" x2="655" y2="86" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="4,3"/>
    <text x="500" y="36" text-anchor="middle" font-size="10" fill="#0f172a" font-weight="600">Barrier width a</text>
    <path d="M 372 86 Q 392 56 412 86 Q 432 116 455 86" fill="none" stroke="#0284c7" stroke-width="2"/>
    <path d="M 455 86 Q 495 104 545 102" fill="none" stroke="#ea580c" stroke-width="2.2"/>
    <path d="M 545 102 Q 565 86 585 102 Q 605 118 625 102 Q 640 90 652 102" fill="none" stroke="#16a34a" stroke-width="2"/>
    <text x="605" y="128" font-size="9.5" fill="#16a34a" font-weight="600">Transmitted (T &gt; 0)</text>
    <text x="510" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Rectangular Barrier Tunneling</text>
  </svg>`,
  'Inside the classically forbidden region (E &lt; V₀), ψ decays as e⁻ᴷˣ while probability density |ψ|² decays as e⁻²ᴷˣ.'
)}

${bento(
  span(6, F('Step Reflection ($E > V_0$)', '$R = \\left(\\frac{k_1 - k_2}{k_1 + k_2}\\right)^2, \\quad T = \\frac{4k_1 k_2}{(k_1+k_2)^2}$', '$R + T = 1$ always')),
  span(6, F('Step ($E < V_0$) Decay Constant', '$\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar} = \\frac{\\sqrt{2mc^2(V_0 - E)}}{\\hbar c}$', '$R = 1$, $T = 0$, $|\\psi(x)|^2 = |\\psi(0)|^2 e^{-2\\kappa x}$')),
  span(12, F('Barrier Tunneling ($E < V_0$, width $a$)', '$T = \\left[1 + \\frac{V_0^2}{4E(V_0 - E)} \\sinh^2(\\kappa a)\\right]^{-1} \\approx \\frac{16E(V_0 - E)}{V_0^2} e^{-2\\kappa a}$', 'Approximate form holds for thick/high barrier $\\kappa a \\gg 1$'))
)}

${trap('<b>Probability Density Decay Factor (JAM 2025 Q47):</b> When asked for the distance where the <i>probability density</i> $|\\psi|^2$ drops by a factor of $N$ (e.g., 100), use $e^{-2\\kappa x} = 1/N \\implies x = \\frac{\\ln N}{2\\kappa}$. Forgetting the factor of <b>2</b> in $2\\kappa$ doubles your answer!')}

<h3 data-sec="1D Quantum Harmonic Oscillator (QHO)">5. 1D Quantum Harmonic Oscillator (QHO)</h3>
${C('For $V(x) = \\frac{1}{2}m\\omega^2 x^2 = \\frac{1}{2}kx^2$ with $\\omega = \\sqrt{k/m}$, the energy spectrum is equally spaced and non-degenerate. Zero-point energy $E_0 = \\frac{1}{2}\\hbar\\omega > 0$ is required by the uncertainty principle.')}

${MAP(
  'QHO Ground State Probability Density — Quantum vs Classical',
  `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <line x1="120" y1="138" x2="560" y2="138" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="340" y1="18" x2="340" y2="144" stroke="#94a3b8" stroke-width="1"/>
    <line x1="210" y1="22" x2="210" y2="138" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="470" y1="22" x2="470" y2="138" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
    <text x="210" y="153" text-anchor="middle" font-size="10" fill="#475569">-x₀</text>
    <text x="340" y="153" text-anchor="middle" font-size="10" fill="#475569">0</text>
    <text x="470" y="153" text-anchor="middle" font-size="10" fill="#475569">+x₀</text>
    <text x="572" y="141" font-size="10.5" fill="#0f172a">x</text>
    <text x="348" y="24" font-size="10.5" font-weight="700" fill="#0f172a">P(x)</text>

    <path d="M 218 28 Q 230 112 340 114 Q 450 112 462 28" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="5,4"/>
    <text x="492" y="42" font-size="10" fill="#ea580c" font-weight="600">Classical (peaks at ±x₀)</text>

    <path d="M 140 137 Q 220 134 265 88 Q 305 40 340 36 Q 375 40 415 88 Q 460 134 540 137" fill="none" stroke="#4f46e5" stroke-width="2.5"/>
    <text x="492" y="60" font-size="10" fill="#4f46e5" font-weight="600">Quantum n=0 (peaks at 0)</text>
    <text x="492" y="75" font-size="9" fill="#64748b">Tunnels past ±x₀!</text>
  </svg>`,
  'JAM 2026 Q14: Classical P(x) diverges at turning points ±x₀; quantum n = 0 is a Gaussian peaking at x = 0 with exponential tails beyond ±x₀.'
)}

${bento(
  span(6, F('Energy Spectrum', '$E_n = \\left(n + \\frac{1}{2}\\right)\\hbar\\omega$', '$n = 0, 1, 2, \\dots$; $\\Delta E = \\hbar\\omega$')),
  span(6, F('Ladder Operators', '$a|n\\rangle = \\sqrt{n}|n-1\\rangle, \\quad a^\\dagger|n\\rangle = \\sqrt{n+1}|n+1\\rangle$', '$[a, a^\\dagger] = 1$, $\\hat{H} = \\hbar\\omega(a^\\dagger a + \\frac{1}{2})$')),
  span(6, F('Position &amp; Momentum in $a, a^\\dagger$', '$\\hat{x} = \\sqrt{\\frac{\\hbar}{2m\\omega}}(a + a^\\dagger), \\quad \\hat{p} = i\\sqrt{\\frac{m\\omega\\hbar}{2}}(a^\\dagger - a)$', 'Selection rule: $\\langle m|x|n\\rangle \\ne 0$ only for $m = n \\pm 1$')),
  span(6, F('Virial Theorem &amp; Uncertainty', '$\\langle T \\rangle = \\langle V \\rangle = \\frac{1}{2}E_n$', '$\\Delta x \\Delta p = \\left(n + \\frac{1}{2}\\right)\\hbar$ (min. at $n=0$)'))
)}

${key('<b>Linearly Shifted QHO (JAM 2026 Q07):</b> For $V(x) = \\frac{1}{2}kx^2 + cx$, complete the square: $V(x) = \\frac{1}{2}k\\left(x + \\frac{c}{k}\\right)^2 - \\frac{c^2}{2k}$. The spring constant $k$ (and $\\omega$) is unchanged, so <b>every energy level shifts down by exactly $\\Delta E = -\\frac{c^2}{2k}$</b>!')}

<h3 data-sec="Angular Momentum, Spin &amp; Hydrogen Atom">6. Angular Momentum, Spin &amp; Hydrogen Atom</h3>
${C('In 3D central potentials $V(r)$, orbital angular momentum $\\mathbf{L} = \\mathbf{r} \\times \\mathbf{p}$ is conserved. Its eigenstates are the <b>spherical harmonics</b> $Y_l^m(\\theta, \\phi)$, labeled by orbital quantum number $l = 0, 1, 2, \\dots$ and magnetic quantum number $m = -l, \\dots, +l$.')}

${bento(
  span(6, F('Angular Momentum Commutators', '$[L_x, L_y] = i\\hbar L_z \\quad (\\text{cyclic})$', '$[L^2, L_i] = 0$; $L_x, L_y, L_z$ incompatible')),
  span(6, F('Eigenvalues of $L^2, L_z$', '$L^2 Y_l^m = l(l+1)\\hbar^2 Y_l^m, \\quad L_z Y_l^m = m\\hbar Y_l^m$', 'Degeneracy for fixed $l$ is $2l + 1$')),
  span(6, F('Spin-1/2 Pauli Matrices', '$\\mathbf{S} = \\frac{\\hbar}{2}\\boldsymbol{\\sigma}, \\quad \\sigma_x = \\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}, \\sigma_y = \\begin{pmatrix}0&-i\\\\i&0\\end{pmatrix}, \\sigma_z = \\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$', '$S^2 = \\frac{3}{4}\\hbar^2$, $S_z = \\pm\\frac{\\hbar}{2}$')),
  span(6, F('Hydrogen Atom Energy', '$E_n = -\\frac{13.6\\text{ eV}}{n^2}, \\quad a_0 = \\frac{4\\pi\\varepsilon_0\\hbar^2}{m_e e^2} \\approx 0.529\\text{ \\AA}$', 'Degeneracy: $n^2$ (orbital), $2n^2$ (with spin)'))
)}

${MAP(
  'Hydrogen Atom Angular Momentum Cone (l = 2) &amp; Pauli Exclusion',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <line x1="170" y1="138" x2="170" y2="16" stroke="#0f172a" stroke-width="1.5"/>
    <text x="176" y="22" font-size="10.5" font-weight="700" fill="#0f172a">Lz (units of ħ)</text>
    <line x1="170" y1="138" x2="262" y2="38" stroke="#4f46e5" stroke-width="1.6"/>
    <line x1="170" y1="138" x2="282" y2="63" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="170" y1="138" x2="290" y2="88" stroke="#16a34a" stroke-width="1.6"/>
    <line x1="170" y1="138" x2="282" y2="113" stroke="#ea580c" stroke-width="1.6"/>
    <circle cx="170" cy="38" r="2.5" fill="#4f46e5"/>
    <text x="158" y="42" text-anchor="end" font-size="9.5" fill="#4f46e5">+2</text>
    <circle cx="170" cy="63" r="2.5" fill="#0284c7"/>
    <text x="158" y="67" text-anchor="end" font-size="9.5" fill="#0284c7">+1</text>
    <circle cx="170" cy="88" r="2.5" fill="#16a34a"/>
    <text x="158" y="92" text-anchor="end" font-size="9.5" fill="#16a34a">0</text>
    <circle cx="170" cy="113" r="2.5" fill="#ea580c"/>
    <text x="158" y="117" text-anchor="end" font-size="9.5" fill="#ea580c">-1</text>
    <text x="278" y="34" font-size="9.5" fill="#4f46e5">|L| = √6 ħ</text>
    <text x="170" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Space Quantization (l = 2)</text>

    <rect x="380" y="24" width="265" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="512" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Filling 4 Spin-½ Fermions in 1D Box</text>
    <line x1="415" y1="112" x2="610" y2="112" stroke="#4f46e5" stroke-width="2.2"/>
    <text x="405" y="116" text-anchor="end" font-size="9.5" fill="#4f46e5" font-weight="600">n=1 (E₁)</text>
    <text x="495" y="106" text-anchor="middle" font-size="13" fill="#0f172a">↑  ↓</text>

    <line x1="415" y1="74" x2="610" y2="74" stroke="#0284c7" stroke-width="2.2"/>
    <text x="405" y="78" text-anchor="end" font-size="9.5" fill="#0284c7" font-weight="600">n=2 (4E₁)</text>
    <text x="495" y="68" text-anchor="middle" font-size="13" fill="#0f172a">↑  ↓</text>
    <text x="512" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Total E = 2(E₁) + 2(4E₁) = 10E₁</text>
  </svg>`,
  'Left: L = √(l(l+1))ħ precesses around z with discrete projections mħ. Right: Pauli exclusion allows max 2 spin-½ electrons per spatial level.'
)}

<h3 data-sec="Identical Particles &amp; Pauli Exclusion">7. Identical Particles &amp; Pauli Exclusion</h3>
${VS(
  ['Bosons (Integer Spin: 0, 1, 2…)', [
    '<b>Symmetric</b> total wavefunction: $\\Psi(2,1) = +\\Psi(1,2)$.',
    'Unlimited particles can occupy the same single-particle state.',
    'Ground state of $N$ non-interacting bosons in a 1D box: $E = N E_1$.',
    'Examples: photons, $^4\\text{He}$, phonons.',
  ]],
  ['Fermions (Half-Integer Spin: ½, 3/2…)', [
    '<b>Antisymmetric</b> total wavefunction: $\\Psi(2,1) = -\\Psi(1,2)$.',
    '<b>Pauli exclusion:</b> max 1 fermion per quantum state $(n, l, m_l, m_s)$.',
    'For spin-½ fermions in a 1D box, max <b>2 per spatial level</b> ($\\uparrow,\\downarrow$).',
    'Examples: electrons, protons, neutrons, $^3\\text{He}$.',
  ]]
)}

${key('<b>Total Wavefunction Symmetry:</b> $\Psi_{\text{total}} = \psi_{\text{spatial}} \times \chi_{\text{spin}}$. For two spin-½ fermions, a <b>spin singlet</b> ($S=0$, antisymmetric) pairs with a <b>symmetric</b> spatial state, whereas a <b>spin triplet</b> ($S=1$, symmetric) pairs with an <b>antisymmetric</b> spatial state.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. JAM PH 2026 Q60 — QHO Superposition Energy (NAT)',
  'A particle in $V(x) = \\frac{1}{2}kx^2$ has $\\psi = \\sum_{n=0}^{\\infty}(\\sqrt{2})^{-(n+1)}\\phi_n(x)$. Find $\\langle E \\rangle$ in units of $\\frac{h}{\\pi}\\sqrt{\\frac{k}{m}} = 2\\hbar\\omega$.',
  'Probabilities: $P_n = |c_n|^2 = \\frac{1}{2^{n+1}}$. Check normalization: $\\sum_{n=0}^{\\infty} 2^{-(n+1)} = \\frac{1/2}{1 - 1/2} = 1$.<br>$\\langle E \\rangle = \\sum_{n=0}^{\\infty} \\frac{1}{2^{n+1}}\\left(n + \\frac{1}{2}\\right)\\hbar\\omega = \\hbar\\omega\\left(\\frac{1}{2}\\sum_{n=0}^{\\infty} \\frac{n}{2^n} + \\frac{1}{2}\\right)$.<br>Since $\\sum_{n=0}^{\\infty} n x^n = \\frac{x}{(1-x)^2}$, at $x=\\frac{1}{2}$ we get $\\frac{1/2}{1/4} = 2$. Thus $\\langle E \\rangle = \\hbar\\omega(1 + 0.5) = 1.5\\,\\hbar\\omega$.<br>In units of $2\\hbar\\omega$: $\\mathbf{1.5/2 = 0.75}$.'
)}
${ex(
  '2. JAM PH 2026 Q56 — 1D Box Transition Wavelength (NAT)',
  'An electron in a 1D infinite box of width $L = 10\\text{ \\AA} = 10^{-9}\\text{ m}$ de-excites from $n=2$ to $n=1$. Find the emitted wavelength in $\\mu\\text{m}$.',
  '$\\Delta E = E_2 - E_1 = \\frac{(2^2 - 1^2)h^2}{8m_e L^2} = \\frac{3h^2}{8m_e L^2}$.<br>Since $\\Delta E = hc/\\lambda$, we get $\\lambda = \\frac{8m_e c L^2}{3h} = \\frac{8(9.1\\times 10^{-31})(3\\times 10^8)(10^{-9})^2}{3(6.625\\times 10^{-34})} \\approx 1.1\\times 10^{-6}\\text{ m} = \\mathbf{1.1\\,\\mu m}$.'
)}
${ex(
  '3. JAM PH 2026 Q07 — Shifted Harmonic Oscillator (MCQ)',
  '$V(x)$ changes from $\\frac{1}{2}kx^2$ to $\\frac{1}{2}kx^2 + 3ax$ with $a=2, k=1$. Find the change in ground-state energy.',
  'Here $c = 3a = 6$, $k = 1$. Completing the square gives $V(x) = \\frac{1}{2}k(x + c/k)^2 - \\frac{c^2}{2k}$.<br>Energy shift: $\\Delta E_0 = -\\frac{c^2}{2k} = -\\frac{6^2}{2(1)} = \\mathbf{-18}$ units.'
)}
${ex(
  '4. JAM PH 2025 Q47 — Potential Step Penetration Depth (NAT)',
  'Neutrons ($E = 8\\text{ MeV}$, $mc^2 = 1\\text{ GeV} = 1000\\text{ MeV}$) hit a step of height $V_0 = 48\\text{ MeV}$. Find the distance where $|\\psi|^2$ decreases by a factor of 100 ($\\hbar c = 200\\text{ MeV}\\cdot\\text{fm}$).',
  '$\\kappa = \\frac{\\sqrt{2mc^2(V_0 - E)}}{\\hbar c} = \\frac{\\sqrt{2(1000)(40)}}{200} = \\frac{\\sqrt{80000}}{200} = \\sqrt{2}\\text{ fm}^{-1} \\approx 1.414\\text{ fm}^{-1}$.<br>For $|\\psi|^2$ to drop by 100: $e^{-2\\kappa x} = 10^{-2} \\implies x = \\frac{\\ln 100}{2\\kappa} = \\frac{4.605}{2.828} \\approx \\mathbf{1.63\\text{ fm}}$.'
)}
${ex(
  '5. JAM PH 2023 Q08 — Comparing Two Infinite Wells (MCQ)',
  'Ground-state energy in well $L_1$ equals the second excited-state energy in well $L_2$. Find $L_1/L_2$.',
  '<b>Trap:</b> Second excited state is $n = 3$ (not $n = 2$!).<br>$E_1(L_1) = E_3(L_2) \\implies \\frac{1^2}{L_1^2} = \\frac{3^2}{L_2^2} \\implies \\frac{L_1}{L_2} = \\mathbf{\\frac{1}{3}}$.'
)}
${ex(
  '6. JAM PH 2026 Q57 — Electron Slit Diffraction Uncertainty (NAT)',
  'An electron accelerated through $V = 200\\text{ V}$ passes through a slit of width $1.0\\text{ nm}$. Using $\\Delta x\\Delta p_x \\approx \\hbar/2$, find the maximum scattering angle $\\theta \\approx \\Delta p_x / p$.',
  'de Broglie momentum: $p = \\sqrt{2m_e e V} = \\sqrt{2(9.1\\times 10^{-31})(1.6\\times 10^{-19})(200)} \\approx 7.63\\times 10^{-24}\\text{ kg}\\cdot\\text{m/s}$.<br>$\\Delta p_x = \\frac{\\hbar}{2\\Delta x} = \\frac{1.055\\times 10^{-34}}{2(1.0\\times 10^{-9})} = 5.27\\times 10^{-26}\\text{ kg}\\cdot\\text{m/s}$.<br>$\\theta \\approx \\frac{\\Delta p_x}{p} = \\frac{5.27\\times 10^{-26}}{7.63\\times 10^{-24}} \\approx \\mathbf{6.9\\times 10^{-3}\\text{ rad}}$ ($\\alpha \\approx 6.9$).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Ground vs excited states:</b> 1D box ground is $n=1$, 1st excited is $n=2$, 2nd excited is $n=3$. QHO ground is $n=0$.',
  '<b>Uncertainty wording:</b> Read carefully whether the paper specifies $\\Delta x\\Delta p \\approx \\hbar/2$ or $h/2$.',
  '<b>Probability density decay:</b> $|\\psi|^2 \\propto e^{-2\\kappa x}$, so penetration distance for factor $N$ is $\\ln(N)/(2\\kappa)$.',
  '<b>Mass independence:</b> 1D box wavefunctions $\\psi_n(x)$ do NOT depend on mass $m$; energies scale as $1/mL^2$.',
  '<b>Shifted QHO:</b> Adding $+cx$ shifts ALL energy levels by $-c^2/(2k)$ without changing $\\omega$.',
  '<b>Pauli exclusion:</b> Put at most 2 spin-½ fermions per spatial state in a 1D or 3D box.',
])}
{{CTA}}`
