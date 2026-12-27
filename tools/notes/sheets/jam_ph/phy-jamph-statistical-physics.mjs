import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet for Statistical Physics: micro/macrostates, phase space, ensembles, partition functions, MB/BE/FD distributions, blackbody radiation, Fermi energy, and BEC basics.',
  refs: ['Pathria & Beale — Statistical Mechanics', 'Reif — Fundamentals of Statistical and Thermal Physics', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Microstates & macrostates, phase space, Boltzmann entropy, microcanonical/canonical/grand canonical/isobaric-isothermal ensembles, partition function Z, two-level & Schottky systems, equipartition theorem, MB/BE/FD distributions, quantum gas pressure, blackbody radiation (Planck, Stefan-Boltzmann, Wien), Fermi energy, 2D/3D specific heat, BEC basics',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '12 tagged (2016–2026)'],
  ['Types', '10 MCQ · 2 NAT'],
  ['Focus', 'Distributions (11) · Ensembles (1)'],
  ['Traps', 'Degeneracy factors, k_B units, distinguishable vs indistinguishable, T-dependence of C_V'],
])}

${MAP('Big-Picture Concept Map — Statistical Physics', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="sp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="38" width="118" height="58" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="67" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Microstates</text>
  <text x="67" y="77" text-anchor="middle" font-size="9.5" fill="#3730a3">Phase space Ω</text>
  <text x="67" y="90" text-anchor="middle" font-size="9" fill="#4338ca">S = kB ln Ω</text>

  <line x1="126" y1="67" x2="152" y2="67" stroke="#475569" stroke-width="1.5" marker-end="url(#sp-arr)"/>

  <rect x="155" y="38" width="122" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="216" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Ensembles</text>
  <text x="216" y="77" text-anchor="middle" font-size="9.5" fill="#166534">NVE · NVT · μVT</text>
  <text x="216" y="90" text-anchor="middle" font-size="9" fill="#15803d">NPT → G(N,P,T)</text>

  <line x1="277" y1="67" x2="303" y2="67" stroke="#475569" stroke-width="1.5" marker-end="url(#sp-arr)"/>

  <rect x="306" y="38" width="120" height="58" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="366" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Partition Fn Z</text>
  <text x="366" y="77" text-anchor="middle" font-size="9.5" fill="#9a3412">F = −kB T ln Z</text>
  <text x="366" y="90" text-anchor="middle" font-size="9" fill="#c2410c">⟨E⟩ = −∂lnZ/∂β</text>

  <line x1="426" y1="67" x2="452" y2="67" stroke="#475569" stroke-width="1.5" marker-end="url(#sp-arr)"/>

  <rect x="455" y="18" width="217" height="44" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="563" y="37" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">Classical &amp; Quantum Stats</text>
  <text x="563" y="52" text-anchor="middle" font-size="9.5" fill="#9d174d">MB · BE (photons, BEC) · FD (metals)</text>

  <line x1="426" y1="78" x2="452" y2="96" stroke="#475569" stroke-width="1.5" marker-end="url(#sp-arr)"/>

  <rect x="455" y="74" width="217" height="44" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="563" y="93" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">Macroscopic Observables</text>
  <text x="563" y="108" text-anchor="middle" font-size="9.5" fill="#0369a1">P, CV, Blackbody, EF, Tc</text>
</svg>`, 'Flow from microscopic counting (Ω) to thermodynamic potentials via partition functions and quantum/classical distribution laws.')}

<h3 data-sec="1. Microstates, Macrostates & Phase Space">1. Microstates, Macrostates &amp; Phase Space</h3>
${C('Statistical mechanics links microscopic configurations to macroscopic thermodynamic observables. A <b>macrostate</b> is specified by macroscopic variables like $(N, V, E)$ or $(N, V, T)$. A <b>microstate</b> specifies the exact microscopic state of every particle—in classical mechanics a point $(q_1,\dots,q_{3N}, p_1,\dots,p_{3N})$ in $6N$-dimensional phase space, and in quantum mechanics a complete set of quantum numbers.')}

${bento(
  span(6, F('Boltzmann Entropy', '$S = k_B \\ln \\Omega$', 'Ω = number of accessible microstates')),
  span(6, F('Phase-Space Cell Volume', '$h_0^{3N} = h^{3N}$', 'Quantum uncertainty ΔqΔp ≥ h')),
  span(6, F('Number of Microstates (1 particle)', '$\\Omega = \\dfrac{1}{h^{3}} \\int d^3q\\, d^3p$', 'In 3D phase space')),
  span(6, F('Stirling’s Approximation', '$\\ln(N!) \\approx N\\ln N - N$', 'Valid for large N ≫ 1')),
)}

${DEF('Fundamental Postulate (Equal A Priori Probability)', 'For an isolated thermodynamic system in equilibrium with fixed $(N, V, E)$, every accessible microstate has the exact same probability $P_i = 1/\\Omega$.')}

${MAP('Phase Space Cell & Microstate Counting', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="18" width="200" height="130" fill="#f8fafc" stroke="#64748b" stroke-width="1.2" rx="4"/>
  <line x1="48" y1="128" x2="205" y2="128" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="48" y1="128" x2="48" y2="32" stroke="#0f172a" stroke-width="1.5"/>
  <text x="196" y="142" font-size="10" font-weight="700" fill="#0f172a">q</text>
  <text x="36" y="40" font-size="10" font-weight="700" fill="#0f172a">p</text>
  <rect x="78" y="62" width="38" height="32" fill="#c7d2fe" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="97" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#1e1b4b">Δq·Δp</text>
  <text x="120" y="54" font-size="9.5" fill="#4338ca">Area = h (1 cell)</text>
  <circle cx="90" cy="70" r="2.2" fill="#dc2626"/>
  <circle cx="152" cy="88" r="2.2" fill="#dc2626"/>
  <circle cx="130" cy="108" r="2.2" fill="#dc2626"/>
  <text x="120" y="162" text-anchor="middle" font-size="10" fill="#334155">1D phase space (2D plane)</text>

  <rect x="255" y="18" width="405" height="130" fill="#f8fafc" stroke="#64748b" stroke-width="1.2" rx="6"/>
  <text x="457" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">N Spins, Each with g Possible States (JAM PH 2023 Q5)</text>

  <rect x="278" y="52" width="160" height="78" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="358" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Ordered State</text>
  <text x="358" y="90" text-anchor="middle" font-size="10" fill="#7f1d1d">Ωord = 1 (all aligned)</text>
  <text x="358" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">Sord = kB ln 1 = 0</text>

  <line x1="438" y1="91" x2="472" y2="91" stroke="#475569" stroke-width="1.5" marker-end="url(#sp-arr)"/>
  <text x="455" y="83" text-anchor="middle" font-size="9" fill="#334155">ΔS</text>

  <rect x="476" y="52" width="164" height="78" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="558" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Disordered State</text>
  <text x="558" y="90" text-anchor="middle" font-size="10" fill="#14532d">Ωdis = g^N (equiprobable)</text>
  <text x="558" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Sdis = N kB ln g</text>
  <text x="457" y="162" text-anchor="middle" font-size="10" fill="#334155">Entropy difference: ΔS = Sdis − Sord = N kB ln g (for g = 4 → 2N kB ln 2)</text>
</svg>`, 'Left: phase-space quantization into cells of area h. Right: counting microstates for N independent spins with g states each.')}

${key('For $N$ distinguishable non-interacting spins with $g$ states each, the total number of microstates is $\\Omega = g^N$. If they are constrained to $n_1$ in state 1 and $n_2 = N-n_1$ in state 2, then $\\Omega = \\dfrac{N!}{n_1!\\,n_2!}$.')}
${trap('For a single gas particle of mass $m$ in a 3D box of volume $V$ with energy $\\le E$, the phase-space volume is $\\Omega(E) = \\dfrac{V}{h^3}\\dfrac{4\\pi}{3}(2mE)^{3/2}$. Don’t forget the factor of $1/N!$ for indistinguishable classical particles (Gibbs paradox fix)!')}

<h3 data-sec="2. Statistical Ensembles">2. Statistical Ensembles</h3>
${C('An <b>ensemble</b> is a large collection of imaginary, macroscopically identical copies of a system prepared under the same external constraints. Choosing the right ensemble makes calculations trivial because each ensemble maps directly to a specific thermodynamic potential.')}

${MAP('The Three Core Ensembles Compared', `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Microcanonical -->
  <rect x="14" y="14" width="204" height="130" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
  <rect x="34" y="42" width="164" height="72" rx="4" fill="#ffffff" stroke="#312e81" stroke-width="2.5"/>
  <text x="116" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Microcanonical (N, V, E)</text>
  <text x="116" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">Isolated System</text>
  <text x="116" y="84" text-anchor="middle" font-size="9.2" fill="#4338ca">No heat · No particle exchange</text>
  <text x="116" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4f46e5">Potential: S = kB ln Ω</text>
  <text x="116" y="132" text-anchor="middle" font-size="9" fill="#475569">Adiabatic, rigid, impermeable walls</text>

  <!-- Canonical -->
  <rect x="238" y="14" width="204" height="130" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
  <rect x="258" y="42" width="164" height="72" rx="4" fill="#ffffff" stroke="#15803d" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Canonical (N, V, T)</text>
  <text x="340" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Closed System + Heat Bath</text>
  <text x="340" y="84" text-anchor="middle" font-size="9.2" fill="#15803d">Energy exchanges · Fixed N</text>
  <text x="340" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#16a34a">Potential: F = −kB T ln Z</text>
  <text x="340" y="132" text-anchor="middle" font-size="9" fill="#475569">Diathermal, rigid, impermeable walls</text>

  <!-- Grand Canonical -->
  <rect x="462" y="14" width="204" height="130" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <rect x="482" y="42" width="164" height="72" rx="4" fill="#ffffff" stroke="#c2410c" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="564" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Grand Canonical (μ, V, T)</text>
  <text x="564" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">Open System + Reservoir</text>
  <text x="564" y="84" text-anchor="middle" font-size="9.2" fill="#c2410c">Energy &amp; particle exchange</text>
  <text x="564" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c">Potential: Φ = −kB T ln 𝒵 = −PV</text>
  <text x="564" y="132" text-anchor="middle" font-size="9" fill="#475569">Diathermal, rigid, permeable walls</text>
</svg>`, 'Each ensemble fixes a triplet of variables and yields its corresponding thermodynamic potential via the logarithm of its counting function.')}

${T(
  ['Ensemble', 'Fixed Variables', 'Probability of State $r$', 'Partition Function', 'Thermodynamic Potential'],
  [
    ['<b>Microcanonical</b>', '$N, V, E$', '$P_r = 1/\\Omega$', '$\\Omega(N, V, E)$', '$S = k_B \\ln \\Omega$'],
    ['<b>Canonical</b>', '$N, V, T$', '$P_r = e^{-\\beta E_r}/Z$', '$Z = \\sum_r e^{-\\beta E_r}$', '$F = -k_B T \\ln Z$'],
    ['<b>Grand Canonical</b>', '$\\mu, V, T$', '$P_r = e^{-\\beta(E_r - \\mu N_r)}/\\mathcal{Z}$', '$\\mathcal{Z} = \\sum_{N,r} e^{-\\beta(E_r - \\mu N)}$', '$\\Phi = -PV = -k_B T \\ln \\mathcal{Z}$'],
    ['<b>Isobaric–Isothermal</b>', '$N, P, T$', '$P_r = e^{-\\beta(E_r + PV_r)}/\\Delta$', '$\\Delta(N,P,T)$', '$G = -k_B T \\ln \\Delta$'],
  ]
)}

${key('<b>JAM PH 2018 Q17 favorite:</b> An ensemble characterized by constant $(N, P, T)$ is described by the <b>Gibbs free energy</b> $G(N, P, T) = H - TS = U + PV - TS$. Match fixed variables directly to the natural variables of the potential: $S(U,V,N)$, $F(T,V,N)$, $G(T,P,N)$, $\\Phi(T,V,\\mu)$.')}

<h3 data-sec="3. Canonical Partition Function & Two-Level Systems">3. Canonical Partition Function &amp; Two-Level Systems</h3>
${C('With $\\beta = 1/(k_B T)$, the <b>canonical partition function</b> $Z = \\sum_r g_r e^{-\\beta E_r}$ encodes every thermodynamic quantity of a closed system in thermal equilibrium. For $N$ non-interacting particles with single-particle partition function $Z_1$:')}

${bento(
  span(6, F('Distinguishable Particles', '$Z_N = (Z_1)^N$', 'e.g., localized spins / crystal sites')),
  span(6, F('Indistinguishable Particles', '$Z_N = \\dfrac{(Z_1)^N}{N!}$', 'Classical ideal gas (Gibbs correction)')),
  span(6, F('Mean Energy ⟨E⟩', '$\\langle E \\rangle = -\\dfrac{\\partial \\ln Z}{\\partial \\beta} = k_B T^2 \\dfrac{\\partial \\ln Z}{\\partial T}$', 'Internal energy U')),
  span(6, F('Helmholtz Free Energy', '$F = -k_B T \\ln Z$', 'Minimum at equilibrium (const T, V)')),
  span(6, F('Pressure &amp; Entropy', '$P = -\\left(\\dfrac{\\partial F}{\\partial V}\\right)_T,\\quad S = -\\left(\\dfrac{\\partial F}{\\partial T}\\right)_V$', 'Thermodynamic identities')),
  span(6, F('Specific Heat C_V', '$C_V = \\left(\\dfrac{\\partial U}{\\partial T}\\right)_V = \\dfrac{\\langle E^2\\rangle - \\langle E\\rangle^2}{k_B T^2}$', 'Fluctuation–dissipation relation')),
)}

${T(
  ['System', 'Energy Levels', 'Single-Particle $Z_1$', 'Mean Energy $\\langle E \\rangle$ (per particle)', 'High-$T$ Limit'],
  [
    ['<b>Two-level (0, ε)</b>', '$0,\\; \\varepsilon$', '$1 + e^{-\\beta\\varepsilon}$', '$\\dfrac{\\varepsilon}{e^{\\beta\\varepsilon} + 1}$', '$\\varepsilon / 2$'],
    ['<b>Two-level (−ε, +ε)</b>', '$-\\varepsilon,\\; +\\varepsilon$', '$2\\cosh(\\beta\\varepsilon)$', '$-\\varepsilon\\tanh(\\beta\\varepsilon)$', '$0$'],
    ['<b>1D Harmonic Osc.</b>', '$(n + \\tfrac{1}{2})\\hbar\\omega$', '$\\dfrac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$', '$\\dfrac{\\hbar\\omega}{2} + \\dfrac{\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}$', '$k_B T$'],
    ['<b>Ideal Gas (3D)</b>', '$p^2/(2m)$', '$\\dfrac{V}{\\lambda_{th}^3}$, $\\lambda_{th} = \\dfrac{h}{\\sqrt{2\\pi m k_B T}}$', '$\\dfrac{3}{2} k_B T$', '$\\dfrac{3}{2} k_B T$'],
  ]
)}

${trap('In a two-level system with levels $0$ and $\\varepsilon$ and <b>degeneracies</b> $g_0$ and $g_1$, the population ratio is $\\dfrac{N_1}{N_0} = \\dfrac{g_1}{g_0} e^{-\\varepsilon / (k_B T)}$. If the problem states "2% of atoms are in the excited state", then $N_1/N = 0.02$ and $N_0/N = 0.98$, so $N_1/N_0 = 0.02/0.98$ (NOT $0.02$).')}

<h3 data-sec="4. Equipartition Theorem & Specific Heats">4. Equipartition Theorem &amp; Specific Heats</h3>
${C('Each independent quadratic term in the Hamiltonian ($\\frac{1}{2}mv_i^2$, $\\frac{1}{2}I\\omega_i^2$, or $\\frac{1}{2}kx_i^2$) contributes $\\frac{1}{2} k_B T$ to the average energy per molecule (and $\\frac{1}{2} R$ to $C_V$ per mole).')}

${bento(
  span(6, F('Mean Energy (f quadratic modes)', '$U = \\dfrac{f}{2} N k_B T$', 'f = degrees of freedom')),
  span(6, F('Molar Heat Capacities', '$C_V = \\dfrac{f}{2} R,\\quad C_P = C_V + R$', 'γ = C_P/C_V = 1 + 2/f')),
  span(6, F('3D Metallic Solid (Low T)', '$C_V = \\gamma T + \\beta T^3$', 'Electrons (T) + Phonons (T³)')),
  span(6, F('2D Metallic Solid (Low T)', '$C_V = \\gamma T + \\beta T^2$', 'Electrons (T) + Phonons (T²)')),
)}

${T(
  ['Molecule / System', 'Trans. ($f_t$)', 'Rot. ($f_r$)', 'Active Vib. ($f_v$)', '$C_V$ (per mole)', '$\\gamma = C_P/C_V$'],
  [
    ['Monatomic gas (He, Ar)', '3', '0', '0', '$\\frac{3}{2} R$', '$5/3 \\approx 1.67$'],
    ['Diatomic (rigid, room $T$)', '3', '2', '0', '$\\frac{5}{2} R$', '$7/5 = 1.40$'],
    ['Diatomic (+1 vib mode)', '3', '2', '1 (×2 quad)', '$\\frac{7}{2} R$', '$9/7 \\approx 1.29$'],
    ['Non-linear polyatomic (+1 vib)', '3', '3', '1 (×2 quad)', '$4 R$', '$5/4 = 1.25$'],
    ['Classical solid (Dulong–Petit)', '0', '0', '3 (×2 quad)', '$3 R$', '—'],
  ]
)}

${key('<b>Why does 1 vibrational mode add $R$ (not $R/2$) to $C_V$?</b> Because a harmonic oscillator has <b>two</b> quadratic terms: kinetic ($p^2/2m$) and potential ($\\frac{1}{2}kx^2$). Thus a non-linear 3D polyatomic molecule with 1 active vibrational mode has $C_V = \\frac{3}{2}R + \\frac{3}{2}R + R = 4R$ (JAM PH 2018 Q15).')}

<h3 data-sec="5. MB, BE & FD Distribution Functions">5. MB, BE &amp; FD Distribution Functions</h3>
${C('The average occupation number $n(\\varepsilon)$ of a single-particle quantum state of energy $\\varepsilon$ depends on whether the particles are distinguishable classical particles, indistinguishable <b>bosons</b> (integer spin, symmetric wavefunction), or indistinguishable <b>fermions</b> (half-integer spin, antisymmetric wavefunction, Pauli exclusion).')}

${bento(
  span(4, F('Maxwell–Boltzmann (MB)', '$n_{MB} = e^{-\\beta(\\varepsilon - \\mu)}$', 'Classical, distinguishable')),
  span(4, F('Bose–Einstein (BE)', '$n_{BE} = \\dfrac{1}{e^{\\beta(\\varepsilon - \\mu)} - 1}$', 'Bosons, integer spin (s = 0,1,…)')),
  span(4, F('Fermi–Dirac (FD)', '$n_{FD} = \\dfrac{1}{e^{\\beta(\\varepsilon - \\mu)} + 1}$', 'Fermions, half-int spin (s = 1/2,…)')),
)}

${MAP('Distribution Functions vs (ε − μ) / kBT', `<svg viewBox="0 0 680 210" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="65" y="18" width="545" height="152" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <!-- Gridlines -->
  <line x1="65" y1="118" x2="610" y2="118" stroke="#e2e8f0" stroke-dasharray="4,3"/>
  <line x1="65" y1="68" x2="610" y2="68" stroke="#e2e8f0" stroke-dasharray="4,3"/>
  <line x1="250" y1="18" x2="250" y2="170" stroke="#94a3b8" stroke-dasharray="4,3"/>
  <!-- Axes -->
  <line x1="65" y1="170" x2="615" y2="170" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="65" y1="170" x2="65" y2="14" stroke="#0f172a" stroke-width="1.5"/>
  <!-- Y ticks -->
  <text x="58" y="173" text-anchor="end" font-size="9.5" fill="#334155">0</text>
  <text x="58" y="121" text-anchor="end" font-size="9.5" fill="#334155">1</text>
  <text x="58" y="71" text-anchor="end" font-size="9.5" fill="#334155">2</text>
  <text x="58" y="145" text-anchor="end" font-size="9" fill="#64748b">0.5</text>
  <!-- X ticks -->
  <text x="250" y="185" text-anchor="middle" font-size="9.5" fill="#334155">0 (ε = μ)</text>
  <text x="370" y="185" text-anchor="middle" font-size="9.5" fill="#334155">1</text>
  <text x="490" y="185" text-anchor="middle" font-size="9.5" fill="#334155">2</text>
  <text x="130" y="185" text-anchor="middle" font-size="9.5" fill="#334155">−1</text>
  <text x="340" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">x = (ε − μ) / kB T</text>
  <text x="24" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a" transform="rotate(-90 24 96)">n(ε)</text>

  <!-- FD curve: 1/(e^x + 1) -->
  <path d="M 70 128 C 120 130, 180 134, 250 144 C 310 154, 370 163, 490 167 L 605 169" fill="none" stroke="#2563eb" stroke-width="2.3"/>
  <!-- MB curve: e^-x -->
  <path d="M 190 78 C 215 98, 235 110, 250 118 C 300 144, 360 158, 490 166 L 605 169" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="6,3"/>
  <!-- BE curve: 1/(e^x - 1) for x > 0 -->
  <path d="M 275 20 C 288 68, 315 115, 370 141 C 425 157, 490 164, 605 169" fill="none" stroke="#dc2626" stroke-width="2.3"/>

  <!-- Legend -->
  <rect x="435" y="26" width="164" height="62" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="448" y1="42" x2="472" y2="42" stroke="#dc2626" stroke-width="2.3"/>
  <text x="479" y="45" font-size="9.5" font-weight="700" fill="#991b1b">BE: 1/(eˣ − 1)</text>
  <line x1="448" y1="59" x2="472" y2="59" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,2"/>
  <text x="479" y="62" font-size="9.5" font-weight="700" fill="#166534">MB: e⁻ˣ</text>
  <line x1="448" y1="76" x2="472" y2="76" stroke="#2563eb" stroke-width="2.3"/>
  <text x="479" y="79" font-size="9.5" font-weight="700" fill="#1e40af">FD: 1/(eˣ + 1) ≤ 1</text>

  <text x="155" y="108" font-size="9" fill="#1e40af">At ε = μ: nFD = 0.5</text>
  <text x="315" y="40" font-size="9" fill="#991b1b">Diverges as ε → μ+</text>
</svg>`, 'All three distributions converge to the Maxwell–Boltzmann tail when (ε − μ)/kBT ≫ 1 (high T, low density).')}

${VS(
  'Classical Limit (BE, FD → MB)',
  'Both $n_{BE}$ and $n_{FD}$ reduce to $n_{MB} = e^{-(\\varepsilon-\\mu)/k_B T}$ when:<br>$\\displaystyle e^{(\\varepsilon - \\mu)/(k_B T)} \\gg 1 \\iff \\frac{\\varepsilon - \\mu}{k_B T} \\gg 1$ (high temperature, low particle density, $n\\lambda_{th}^3 \\ll 1$).',
  'Quantum Gas Pressure Ordering',
  'At the same fixed $N, V, T$ for non-interacting particles:<br><b>$P_{FD} > P_{MB} > P_{BE}$</b><br>Fermions repel effectively (Pauli exclusion → higher pressure); bosons bunch together (effective attraction → lower pressure).'
)}

${T(
  ['Property', 'Maxwell–Boltzmann (MB)', 'Bose–Einstein (BE)', 'Fermi–Dirac (FD)'],
  [
    ['Distinguishability', 'Distinguishable', 'Indistinguishable', 'Indistinguishable'],
    ['Spin &amp; Symmetry', 'Classical (any)', 'Integer ($0,1,2,\\dots$) · Symmetric', 'Half-int ($\\frac{1}{2},\\frac{3}{2},\\dots$) · Antisymmetric'],
    ['Max occupancy / state', 'Unlimited', 'Unlimited', 'At most 1 (Pauli exclusion)'],
    ['Chemical potential $\\mu$', 'Usually $\\mu < 0$', '$\\mu \\le \\varepsilon_0$ (often $0$ for photons)', '$\\mu(0) = E_F > 0$'],
    ['Examples', 'Dilute gas at high $T$', 'Photons, phonons, $^4$He', 'Electrons, protons, $^3$He'],
  ]
)}

<h3 data-sec="6. Blackbody Radiation">6. Blackbody Radiation</h3>
${C('A blackbody cavity in thermal equilibrium at temperature $T$ is a gas of non-interacting, massless <b>photons</b> (bosons with zero chemical potential $\\mu = 0$ and 2 polarization states).')}

${bento(
  span(6, F('Planck’s Energy Density', '$u(\\nu)\\,d\\nu = \\dfrac{8\\pi h\\nu^3}{c^3}\\,\\dfrac{d\\nu}{e^{h\\nu/(k_B T)} - 1}$', 'Exact at all frequencies')),
  span(6, F('Stefan–Boltzmann Law', '$I = \\sigma T^4,\\quad U/V = a T^4$', 'σ = 5.67×10⁻⁸ W m⁻² K⁻⁴')),
  span(6, F('Wien’s Displacement Law', '$\\lambda_{\\max} T = b = 2.898 \\times 10^{-3}\\text{ m·K}$', 'Peak shifts blue as T rises')),
  span(6, F('Photon Gas Pressure &amp; C_V', '$P = \\dfrac{U}{3V} = \\dfrac{a}{3}T^4,\\quad C_V = 4a V T^3$', 'U = 3PV (ultrarelativistic)')),
)}

${MAP('Blackbody Spectral Radiance — Planck, Wien Shift & Rayleigh-Jeans', `<svg viewBox="0 0 680 210" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="65" y="18" width="555" height="152" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="65" y1="170" x2="625" y2="170" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="65" y1="170" x2="65" y2="14" stroke="#0f172a" stroke-width="1.5"/>
  <text x="342" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Wavelength λ (μm)</text>
  <text x="24" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a" transform="rotate(-90 24 96)">u(λ, T)</text>

  <!-- T1 = 6000K -->
  <path d="M 85 170 C 110 155, 130 58, 165 36 C 205 12, 245 78, 320 125 C 400 156, 510 164, 615 167" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <!-- T2 = 5000K -->
  <path d="M 92 170 C 122 162, 152 104, 198 84 C 245 64, 290 112, 370 142 C 445 160, 530 166, 615 168" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <!-- T3 = 4000K -->
  <path d="M 102 170 C 145 166, 185 138, 242 126 C 298 115, 345 138, 430 156 C 495 165, 555 167, 615 169" fill="none" stroke="#ea580c" stroke-width="2.2"/>
  <!-- Rayleigh-Jeans divergence -->
  <path d="M 205 18 C 228 60, 265 98, 330 122 C 410 150, 510 162, 615 166" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3"/>

  <!-- Wien peak dashed line -->
  <line x1="165" y1="36" x2="165" y2="170" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="198" y1="84" x2="198" y2="170" stroke="#16a34a" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="242" y1="126" x2="242" y2="170" stroke="#ea580c" stroke-width="1" stroke-dasharray="3,3"/>

  <!-- Labels -->
  <text x="176" y="32" font-size="9.5" font-weight="700" fill="#1e40af">T₁ = 6000 K (peak λ₁)</text>
  <text x="208" y="80" font-size="9.5" font-weight="700" fill="#166534">T₂ = 5000 K</text>
  <text x="252" y="122" font-size="9.5" font-weight="700" fill="#9a3412">T₃ = 4000 K</text>
  <text x="380" y="54" font-size="9.5" font-weight="700" fill="#991b1b">Rayleigh–Jeans (UV catastrophe)</text>
  <text x="415" y="138" font-size="9" fill="#475569">λmax · T = constant</text>
</svg>`, 'At short λ (high ν), Rayleigh–Jeans diverges while Planck decays exponentially (Wien limit). Area under curve ∝ T⁴.')}

${trap('Wien’s law gives $\\lambda_{\\max} T = b$ in wavelength form, while in frequency form $\\nu_{\\max} / T = \\text{const}$. Note that $\\lambda_{\\max} \\ne c / \\nu_{\\max}$ because the Jacobian $|d\\nu/d\\lambda| = c/\\lambda^2$ shifts the peak!')}

<h3 data-sec="7. Fermi Energy & Bose-Einstein Condensation (BEC)">7. Fermi Energy &amp; Bose–Einstein Condensation (BEC)</h3>
${C('For a free non-relativistic Fermi gas of spin-$\\frac{1}{2}$ electrons ($g_s = 2$) at $T = 0$, every state below the <b>Fermi energy</b> $E_F$ is completely filled ($n_F = 1$) and every state above $E_F$ is completely empty ($n_F = 0$).')}

${bento(
  span(6, F('3D Fermi Energy (spin 1/2)', '$E_F = \\dfrac{\\hbar^2}{2m}\\left(3\\pi^2 n\\right)^{2/3}$', 'n = N/V, EF ∝ n^(2/3)')),
  span(6, F('2D Fermi Energy (spin 1/2)', '$E_F = \\dfrac{\\pi \\hbar^2}{m}\\,n_{2D}$', 'EF ∝ n (linear)')),
  span(6, F('Average Energy at T = 0', '$\\langle E \\rangle_0 = \\dfrac{3}{5} E_F\\quad (3D)$', 'Zero-point degeneracy pressure')),
  span(6, F('Degeneracy Pressure (3D)', '$P_0 = \\dfrac{2}{5} n E_F \\propto n^{5/3}$', 'Keeps white dwarfs stable')),
)}

${MAP('Fermi–Dirac Occupancy nF(ε) at T = 0 vs Finite T', `<svg viewBox="0 0 680 190" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="65" y="18" width="545" height="136" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="65" y1="154" x2="615" y2="154" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="65" y1="154" x2="65" y2="14" stroke="#0f172a" stroke-width="1.5"/>

  <text x="58" y="157" text-anchor="end" font-size="9.5" fill="#334155">0</text>
  <text x="58" y="96" text-anchor="end" font-size="9.5" fill="#334155">0.5</text>
  <text x="58" y="38" text-anchor="end" font-size="9.5" fill="#334155">1.0</text>

  <!-- Step function T=0 -->
  <path d="M 65 34 L 330 34 L 330 154 L 605 154" fill="none" stroke="#1e293b" stroke-width="2.4"/>
  <!-- Finite T > 0 -->
  <path d="M 65 34 L 220 35 C 275 37, 308 62, 330 94 C 352 126, 385 151, 445 153 L 605 154" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,3"/>

  <!-- Half occupancy dot -->
  <circle cx="330" cy="94" r="4" fill="#dc2626"/>
  <line x1="65" y1="94" x2="330" y2="94" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <line x1="330" y1="94" x2="330" y2="154" stroke="#94a3b8" stroke-dasharray="3,3"/>

  <text x="330" y="169" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">ε = EF (μ)</text>
  <text x="342" y="183" text-anchor="middle" font-size="10" fill="#334155">Energy ε</text>
  <text x="24" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a" transform="rotate(-90 24 88)">nF(ε)</text>

  <text x="155" y="29" font-size="9.5" font-weight="700" fill="#1e293b">T = 0 K (sharp step)</text>
  <text x="378" y="82" font-size="9.5" font-weight="700" fill="#dc2626">T &gt; 0 K (smearing ~ kBT)</text>
  <text x="346" y="102" font-size="9" fill="#475569">nF(EF) = 1/2</text>
</svg>`, 'Only electrons within ~kBT of EF are thermally excited, explaining the linear electronic specific heat CV = γT.')}

${key('<b>Bose–Einstein Condensation (BEC) in 3D:</b> For non-interacting massive bosons, below the critical temperature $T_c$, a macroscopic fraction occupies the ground state $\\varepsilon = 0$: $\\dfrac{N_0}{N} = 1 - \\left(\\dfrac{T}{T_c}\\right)^{3/2}$ for $T < T_c$, with $\\mu = 0$ and $T_c \\propto \\dfrac{h^2}{m k_B} n^{2/3}$. (No BEC occurs in uniform 1D or 2D ideal Bose gases at finite $T$.)')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. JAM PH 2025 Q46 — Two-level MB population (NAT)',
  'In a two-level atomic system, the excited state is $0.2\\text{ eV}$ above the ground state. Considering the Maxwell–Boltzmann distribution, find the temperature (in K) at which $2\\%$ of the atoms are in the excited state. ($k_B = 8.62\\times 10^{-5}\\text{ eV/K}$)',
  'If $2\\%$ are in the excited state, then $98\\%$ are in the ground state:<br>$\\dfrac{N_1}{N_0} = \\dfrac{0.02}{0.98} = \\dfrac{1}{49} = e^{-\\Delta E/(k_B T)}$<br>$\\dfrac{\\Delta E}{k_B T} = \\ln(49) = 3.8918$<br>$T = \\dfrac{0.2}{8.62 \\times 10^{-5} \\times 3.8918} \\approx \\mathbf{596.2\\text{ K}}$ (accepted range 591–597 K).'
)}

${ex(
  '2. JAM PH 2024 Q49 — Fermi–Dirac occupancy (NAT)',
  'The Fermi energy of a system is $5.5\\text{ eV}$. At $500\\text{ K}$, find the energy (in eV) of a level for which the probability of occupancy is $0.2$. ($k_B = 8.62\\times 10^{-5}\\text{ eV/K}$)',
  '$n_F(\\varepsilon) = \\dfrac{1}{e^{(\\varepsilon - E_F)/(k_B T)} + 1} = 0.2 \\implies e^{(\\varepsilon - E_F)/(k_B T)} + 1 = 5 \\implies e^{(\\varepsilon - E_F)/(k_B T)} = 4$<br>$\\varepsilon - E_F = k_B T \\ln 4 = (8.62\\times 10^{-5})(500)(1.3863) = 0.05975\\text{ eV}$<br>$\\varepsilon = 5.5 + 0.06 = \\mathbf{5.56\\text{ eV}}$.'
)}

${ex(
  '3. JAM PH 2023 Q30 — Quantum gas pressure ordering (MCQ)',
  'A container has a fixed number of non-interacting particles at fixed $V, T$. If they obey FD, BE, and MB statistics, how do $P_{FD}$, $P_{BE}$, and $P_{MB}$ compare?',
  'Due to Pauli exclusion, fermions have higher kinetic energy and effective repulsion; bosons tend to bunch into lower states with effective attraction. Hence <b>$P_{FD} > P_{MB} > P_{BE}$</b>.'
)}

${ex(
  '4. JAM PH 2023 Q27 — Three-level mean energy (MCQ)',
  'Particles can occupy three states: $0, 1, 2\\text{ meV}$. At $T = 300\\text{ K}$ ($k_B = 0.086\\text{ meV/K}$), find the mean energy (in meV).',
  '$k_B T = 0.086 \\times 300 = 25.8\\text{ meV} \\gg 2\\text{ meV}$ (high-$T$ limit!).<br>In the high-$T$ limit, all three levels are nearly equally populated ($e^{-\\beta E_i} \\approx 1$), so:<br>$\\langle E \\rangle \\approx \\dfrac{0 + 1 + 2}{3} = \\mathbf{1.0\\text{ meV}}$ (exact $\\approx 0.97\\text{ meV}$).'
)}

${ex(
  '5. JAM PH 2023 Q05 — Spin system entropy difference (MCQ)',
  'A system has $N$ spins, each with 4 possible states. Find the entropy difference between the disordered state (all configurations equally probable) and the ordered state.',
  'Disordered: $\\Omega_{dis} = 4^N \\implies S_{dis} = k_B \\ln(4^N) = 2 N k_B \\ln 2$.<br>Ordered: $\\Omega_{ord} = 1 \\implies S_{ord} = k_B \\ln 1 = 0$.<br>$\\Delta S = S_{dis} - S_{ord} = \\mathbf{N k_B \\ln 4 = 2 N k_B \\ln 2}$.'
)}

${ex(
  '6. JAM PH 2022 Q03 — Classical two-level gas mean energy (MCQ)',
  'A classical ideal gas of $N$ molecules at temperature $T$ has two energy levels $-\\epsilon$ and $+\\epsilon$ per molecule. Find the mean energy of the gas.',
  'Single-particle partition function: $Z_1 = e^{\\beta\\epsilon} + e^{-\\beta\\epsilon} = 2\\cosh(\\beta\\epsilon)$.<br>Mean energy: $U = -N\\dfrac{\\partial \\ln Z_1}{\\partial \\beta} = -N\\epsilon\\tanh(\\beta\\epsilon) = \\mathbf{-N\\epsilon\\tanh\\!\\left(\\dfrac{\\epsilon}{k_B T}\\right)}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check $k_B$ units: $8.62\\times 10^{-5}\\text{ eV/K}$ vs $1.38\\times 10^{-23}\\text{ J/K}$.',
  'Always match fixed ensemble variables to the potential: $(N,V,E)\\to S$, $(N,V,T)\\to F$, $(N,P,T)\\to G$, $(\\mu,V,T)\\to \\Phi$.',
  'For two-level population problems, remember $N_1/N_0 = e^{-\\Delta E/k_B T}$ (use $0.02/0.98$, not $0.02$).',
  'Each active vibrational mode adds $R$ (not $R/2$) to molar $C_V$.',
  'Quantum pressure ordering: $P_{FD} > P_{MB} > P_{BE}$.',
  'Low-$T$ metallic specific heat: 3D $\\gamma T + \\beta T^3$; 2D $\\gamma T + \\beta T^2$.',
  'Classical limit of BE & FD: $e^{(\\varepsilon-\\mu)/k_B T} \\gg 1$ (high $T$, low density).',
  'Fermi energy scaling: $E_F \\propto n^{2/3}$ in 3D, $E_F \\propto n$ in 2D; BEC condensate fraction $N_0/N = 1 - (T/T_c)^{3/2}$ in 3D.',
])}
{{CTA}}`
