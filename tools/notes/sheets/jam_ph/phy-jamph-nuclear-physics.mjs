import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision for Nuclear Physics: nuclear size/density, SEMF & binding energy curve, radioactive decay & Bateman equilibrium, nuclear reactions, Q-value, fission yield, and shell model basics.',
  refs: ['Arthur Beiser — Concepts of Modern Physics', 'Kenneth S. Krane — Introductory Nuclear Physics', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Nuclear radius, density & magnetic moments, mass defect & binding energy curve, SEMF & mirror nuclei, liquid drop & shell model, radioactive decay (α/β/γ), Bateman equations, secular & transient equilibrium, dating & detector efficiency, Q-value & threshold energy, fission & fusion.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '16 tagged (6 NAT · 7 MCQ · 3 MSQ)'],
  ['Subtopic Split', '8 Binding Energy · 8 Radioactivity'],
  ['High-Yield Focus', 'SEMF, Bateman decay, Q-value, dating, closest approach'],
  ['Top Traps', 'Mass vs activity units, N_A/M molar mass, ln 2 vs 1/λ, T_A ≫ T_B'],
])}

${MAP('Big-Picture Concept Map — Nuclear Physics', `<svg id="np-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="np-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="116" height="60" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="66" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Nuclear Structure</text>
  <text x="66" y="82" text-anchor="middle" font-size="9.5" fill="#334155">R = R₀ A¹ᐟ³ · ρ = const</text>
  <text x="66" y="95" text-anchor="middle" font-size="9.5" fill="#334155">Spin &amp; mag. moment</text>

  <line x1="124" y1="72" x2="148" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#np-arr)"/>

  <rect x="150" y="16" width="134" height="52" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="217" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Binding Energy</text>
  <text x="217" y="53" text-anchor="middle" font-size="9.5" fill="#334155">SEMF · B/A curve · Mirror</text>

  <rect x="150" y="80" width="134" height="52" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="217" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Nuclear Models</text>
  <text x="217" y="117" text-anchor="middle" font-size="9.5" fill="#334155">Liquid Drop · Shell (magic)</text>

  <line x1="284" y1="42" x2="314" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#np-arr)"/>
  <line x1="284" y1="106" x2="314" y2="106" stroke="#475569" stroke-width="1.4" marker-end="url(#np-arr)"/>

  <rect x="316" y="16" width="154" height="52" rx="8" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.5"/>
  <text x="393" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Radioactive Decay</text>
  <text x="393" y="53" text-anchor="middle" font-size="9.5" fill="#334155">α, β, γ · N = N₀ e⁻λᵗ · Bateman</text>

  <rect x="316" y="80" width="154" height="52" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="393" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Nuclear Reactions</text>
  <text x="393" y="117" text-anchor="middle" font-size="9.5" fill="#334155">Q-value · Threshold Kth</text>

  <line x1="470" y1="42" x2="500" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#np-arr)"/>
  <line x1="470" y1="106" x2="500" y2="106" stroke="#475569" stroke-width="1.4" marker-end="url(#np-arr)"/>

  <rect x="502" y="16" width="168" height="52" rx="8" fill="#ecfeff" stroke="#06b6d4" stroke-width="1.5"/>
  <text x="586" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">Equilibrium &amp; Dating</text>
  <text x="586" y="53" text-anchor="middle" font-size="9.5" fill="#334155">Secular · Transient · K–Ar</text>

  <rect x="502" y="80" width="168" height="52" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>
  <text x="586" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Fission &amp; Fusion</text>
  <text x="586" y="117" text-anchor="middle" font-size="9.5" fill="#334155">²³⁵U twin-peak · p-p / D-T</text>
</svg>`, 'JAM PH splits marks evenly between binding energy/structure (50%) and radioactivity/decay kinetics (50%).')}

<h3 data-sec="Nuclear Properties, Radius & Density">1. Nuclear Properties, Radius, Density &amp; Magnetic Moments</h3>
${C('A nucleus $^A_Z X_N$ contains $Z$ protons and $N = A - Z$ neutrons, collectively called nucleons ($A$ = mass number). Because the strong nuclear force is short-range ($\\sim 1\\text{–}2\\text{ fm}$) and saturates, nucleons pack like an incompressible liquid drop: volume scales linearly with $A$, so nuclear density is approximately constant across all nuclei.')}

${bento(
  span(6, F('Nuclear Radius', '$R = R_0 A^{1/3}$', '$R_0 \\approx 1.2\\text{ fm}$ ($1.2 \\times 10^{-15}\\text{ m}$); $V \\propto A$')),
  span(6, F('Nuclear Mass Density', '$\\rho = \\frac{m_N A}{\\frac{4}{3}\\pi R_0^3 A} = \\frac{3m_N}{4\\pi R_0^3} \\approx 2.3 \\times 10^{17}\\text{ kg m}^{-3}$', 'Independent of $A$!')),
  span(6, F('Atomic Mass Unit', '$1\\text{ u} = 1.6605 \\times 10^{-27}\\text{ kg} = 931.5\\text{ MeV}/c^2$', 'Defined as $1/12$ mass of $^{12}\\text{C}$ atom')),
  span(6, F('Rutherford Closest Approach', '$d_{\\min} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Z_1 Z_2 e^2}{K}$', 'Set kinetic energy $K = U_{\\text{Coulomb}}$ (head-on)'))
)}

${T(['Particle', 'Mass ($u$)', 'Charge', 'Spin', 'Magnetic Moment (magnitude)'], [
  ['Electron ($e^-$)', '$0.00055$', '$-e$', '$1/2$', '$\\mu_e \\approx 1\\,\\mu_B \\approx 9.27 \\times 10^{-24}\\text{ J T}^{-1}$'],
  ['Proton ($p$)', '$1.00728$', '$+e$', '$1/2$', '$\\mu_p \\approx 2.79\\,\\mu_N \\approx 1.41 \\times 10^{-26}\\text{ J T}^{-1}$'],
  ['Neutron ($n$)', '$1.00867$', '$0$', '$1/2$', '$\\mu_n \\approx 1.91\\,\\mu_N \\approx 0.966 \\times 10^{-26}\\text{ J T}^{-1}$'],
])}

${key('<strong>Magnetic moment ordering (JAM PH 2024 Q05):</strong> Since the nuclear magneton $\\mu_N = \\frac{e\\hbar}{2m_p}$ is $\\sim 1836$ times smaller than the Bohr magneton $\\mu_B = \\frac{e\\hbar}{2m_e}$, we strictly have $\\mu_e \\gg \\mu_p > \\mu_n > 0$. Even though the neutron is electrically neutral, it has a nonzero magnetic moment due to its internal charged quark substructure.')}

<div class="svg-wrap" style="margin:12px 0;text-align:center;">
  <svg id="np-closest" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
    <defs>
      <marker id="np-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>
    <line x1="30" y1="60" x2="640" y2="60" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 4"/>
    <circle cx="80" cy="60" r="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>
    <text x="80" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">α</text>
    <text x="80" y="92" text-anchor="middle" font-size="9.5" fill="#1e3a8a">Z₁ = 2, K = ½mv²</text>
    <line x1="94" y1="60" x2="265" y2="60" stroke="#dc2626" stroke-width="2" marker-end="url(#np-arr2)"/>
    <text x="180" y="50" text-anchor="middle" font-size="9.5" fill="#b91c1c">head-on collision</text>
    <circle cx="310" cy="60" r="10" fill="none" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="310" y="42" text-anchor="middle" font-size="9" fill="#475569">v = 0 (turning pt)</text>
    <circle cx="520" cy="60" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="520" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Target</text>
    <text x="520" y="71" text-anchor="middle" font-size="9.5" fill="#92400e">charge +Ze</text>
    <line x1="310" y1="88" x2="520" y2="88" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="310" y1="82" x2="310" y2="94" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="520" y1="82" x2="520" y2="94" stroke="#0f172a" stroke-width="1.2"/>
    <text x="415" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">d_min = (1/4πε₀) · (2Ze²) / K</text>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:2px;">Figure 1: Head-on α-scattering turning point. Note that nuclear radius R must satisfy R &lt; d_min for pure Coulomb scattering to hold.</div>
</div>

${NCERT('JAM PH 2019 Q31 (MSQ): R = 1.2 A^{1/3} fm implies (i) nuclear volume V ∝ A and (ii) nuclear density ρ is constant (independent of A). It does NOT imply surface area ∝ A (area ∝ A^{2/3}).')}

<h3 data-sec="Binding Energy & SEMF">2. Binding Energy, Mass Defect &amp; Semi-Empirical Mass Formula (SEMF)</h3>
${C('The mass of a stable nucleus is always <em>less</em> than the sum of the masses of its constituent protons and neutrons. This difference is the <strong>mass defect</strong> $\\Delta m$, converted into the <strong>nuclear binding energy</strong> $B$. Higher binding energy per nucleon ($B/A$) means a more tightly bound, more stable nucleus.')}

${bento(
  span(6, F('Mass Defect & Binding Energy', '$B = [Z m_p + N m_n - M_{\\text{nuc}}(A,Z)]c^2$', 'Using atomic masses: $B = [Z m(^1\\text{H}) + N m_n - M_{\\text{atom}}(A,Z)]c^2$')),
  span(6, F('Binding Energy per Nucleon', '$\\frac{B}{A} \\approx 8.0\\text{–}8.8\\text{ MeV}$ for $A > 20$', 'Peak at $^{56}\\text{Fe}$ ($8.79\\text{ MeV/nucleon}$)'))
)}

<div class="svg-wrap" style="margin:12px 0;text-align:center;">
  <svg id="np-ba-curve" viewBox="0 0 680 195" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
    <defs>
      <marker id="np-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
      </marker>
      <marker id="np-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>
    <!-- Axes -->
    <line x1="60" y1="160" x2="640" y2="160" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="60" y1="160" x2="60" y2="18" stroke="#0f172a" stroke-width="1.5"/>
    <!-- Grid lines -->
    <line x1="60" y1="128" x2="640" y2="128" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="60" y1="96" x2="640" y2="96" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="60" y1="64" x2="640" y2="64" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="60" y1="32" x2="640" y2="32" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3"/>
    <!-- Y labels -->
    <text x="52" y="163" text-anchor="end" font-size="9.5" fill="#475569">0</text>
    <text x="52" y="131" text-anchor="end" font-size="9.5" fill="#475569">2</text>
    <text x="52" y="99" text-anchor="end" font-size="9.5" fill="#475569">4</text>
    <text x="52" y="67" text-anchor="end" font-size="9.5" fill="#475569">6</text>
    <text x="52" y="35" text-anchor="end" font-size="9.5" fill="#475569">8</text>
    <text x="18" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a" transform="rotate(-90 18 90)">B / A (MeV)</text>
    <!-- X labels -->
    <text x="60" y="176" text-anchor="middle" font-size="9.5" fill="#475569">0</text>
    <text x="155" y="176" text-anchor="middle" font-size="9.5" fill="#475569">40</text>
    <text x="250" y="176" text-anchor="middle" font-size="9.5" fill="#475569">80</text>
    <text x="345" y="176" text-anchor="middle" font-size="9.5" fill="#475569">120</text>
    <text x="440" y="176" text-anchor="middle" font-size="9.5" fill="#475569">160</text>
    <text x="535" y="176" text-anchor="middle" font-size="9.5" fill="#475569">200</text>
    <text x="630" y="176" text-anchor="middle" font-size="9.5" fill="#475569">240</text>
    <text x="350" y="191" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Mass Number A</text>
    <!-- B/A Curve -->
    <path d="M 65 143 L 70 46 L 78 70 L 89 41 L 98 33 L 118 28 L 155 24 L 193 20 L 245 23 L 320 26 L 410 31 L 520 35 L 625 40" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Key points -->
    <circle cx="70" cy="46" r="3.5" fill="#1e3a8a"/>
    <text x="86" y="42" font-size="9" font-weight="700" fill="#1e3a8a">⁴He (7.07)</text>
    <circle cx="89" cy="41" r="3" fill="#1e3a8a"/>
    <text x="108" y="55" font-size="8.5" fill="#1e3a8a">¹²C</text>
    <circle cx="193" cy="20" r="4" fill="#dc2626"/>
    <text x="200" y="14" font-size="9.5" font-weight="700" fill="#b91c1c">⁵⁶Fe (8.79 MeV)</text>
    <circle cx="625" cy="40" r="3.5" fill="#dc2626"/>
    <text x="580" y="57" font-size="9" font-weight="700" fill="#b91c1c">²³⁸U (7.57)</text>
    <!-- Fusion & Fission arrows -->
    <path d="M 88 118 Q 130 92 175 74" fill="none" stroke="#16a34a" stroke-width="1.8" marker-end="url(#np-arr3)"/>
    <text x="135" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Fusion</text>
    <path d="M 605 88 Q 480 74 360 66" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#np-arr4)"/>
    <text x="485" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">Fission (→ higher B/A)</text>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:2px;">Figure 2: Binding energy per nucleon (B/A) vs mass number A. Local peaks at doubly magic ⁴He, ¹²C, ¹⁶O reflect extra stability.</div>
</div>

${C('<strong>Weizsäcker Semi-Empirical Mass Formula (SEMF):</strong> Based on the liquid drop model, the total binding energy $B(A, Z)$ is the sum of five terms:')}
${span(12, F('SEMF Binding Energy', '$B(A,Z) = a_v A - a_s A^{2/3} - a_c \\frac{Z(Z-1)}{A^{1/3}} - a_a \\frac{(A - 2Z)^2}{A} + \\delta(A,Z)$', 'Typical: $a_v \\approx 15.8$, $a_s \\approx 18.3$, $a_c \\approx 0.71$, $a_a \\approx 23.2$ MeV'))}

${T(['Term', 'Formula', 'Physical Origin', 'Sign'], [
  ['Volume', '$+a_v A$', 'Short-range strong attraction scales with nucleon count $A$', 'Positive (+)'],
  ['Surface', '$-a_s A^{2/3}$', 'Surface nucleons have fewer neighbors (like surface tension)', 'Negative (−)'],
  ['Coulomb', '$-a_c Z(Z-1)/A^{1/3}$', 'Electrostatic repulsion among $Z$ protons; $R \\propto A^{1/3}$', 'Negative (−)'],
  ['Asymmetry', '$-a_a (A-2Z)^2/A$', 'Pauli exclusion favors $N = Z$; excess neutrons raise Fermi energy', 'Negative (−)'],
  ['Pairing', '$\\delta(A,Z)$', 'Even-even: $+a_p A^{-1/2}$; odd-$A$: $0$; odd-odd: $-a_p A^{-1/2}$', '$+, 0, -$'],
])}

${key('<strong>Mirror Nuclei (JAM PH 2025 Q29):</strong> Two nuclei $(A, Z)$ and $(A, Z\')$ with $Z\' = A - Z$ (protons and neutrons swapped) have identical volume, surface, asymmetry, and pairing terms. Their binding energy difference comes <em>solely</em> from the Coulomb term:<br/>$|B(A,Z) - B(A,Z\')| = a_c \\frac{|Z^2 - Z\'^2|}{A^{1/3}} = a_c \\frac{A|2Z - A|}{A^{1/3}} = a_c A^{2/3}|Z - Z\'|$.<br/>(Using $Z^2$ approximation as given in JAM 2025, or $Z(Z-1) - Z\'(Z\'-1) = (Z - Z\')(A - 1)$ in the exact form.)')}

<h3 data-sec="Liquid Drop & Shell Models">3. Liquid Drop Model &amp; Nuclear Shell Model Basics</h3>
${VS('Liquid Drop Model', [
  'Treats nucleus as incompressible, charged fluid drop',
  'Explains SEMF, saturation of nuclear force, constant $\\rho$',
  'Explains <strong>nuclear fission</strong> (surface vs Coulomb deformation)',
  'Fails to explain magic numbers &amp; nuclear spin/parity'
], 'Nuclear Shell Model', [
  'Treats nucleons moving in a mean central potential + <strong>spin-orbit coupling</strong> ($-\\alpha \\mathbf{L}\\cdot\\mathbf{S}$)',
  'Explains <strong>magic numbers: 2, 8, 20, 28, 50, 82, 126</strong>',
  'Predicts ground-state spin &amp; parity ($I^\\pi$) for odd-$A$ nuclei',
  'All even-even nuclei have ground state $I^\\pi = 0^+$'
])}

<div class="svg-wrap" style="margin:12px 0;text-align:center;">
  <svg id="np-nz" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
    <line x1="65" y1="130" x2="540" y2="130" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="65" y1="130" x2="65" y2="14" stroke="#0f172a" stroke-width="1.4"/>
    <text x="305" y="149" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Proton Number Z</text>
    <text x="26" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a" transform="rotate(-90 26 72)">Neutron Number N</text>
    <!-- N = Z line -->
    <line x1="65" y1="130" x2="360" y2="18" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 4"/>
    <text x="342" y="34" font-size="9" fill="#64748b">N = Z</text>
    <!-- Stability belt -->
    <path d="M 65 130 Q 190 78 460 18" fill="none" stroke="#16a34a" stroke-width="10" stroke-linecap="round" opacity="0.28"/>
    <path d="M 65 130 Q 190 78 460 18" fill="none" stroke="#15803d" stroke-width="2"/>
    <text x="245" y="96" font-size="9.5" font-weight="700" fill="#166534">Line of Stability (N &gt; Z for A &gt; 40)</text>
    <!-- Decay arrows -->
    <rect x="490" y="22" width="175" height="96" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="502" y="42" font-size="10" font-weight="700" fill="#0f172a">Decay Directions:</text>
    <text x="502" y="60" font-size="9.5" fill="#1d4ed8">β⁻ (n→p): above belt (N/Z high)</text>
    <text x="502" y="78" font-size="9.5" fill="#dc2626">β⁺/EC (p→n): below belt (N/Z low)</text>
    <text x="502" y="96" font-size="9.5" fill="#7c3aed">α-decay: heavy nuclei (Z &gt; 82)</text>
    <text x="502" y="111" font-size="9" fill="#475569">→ ΔZ = −2, ΔN = −2</text>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:2px;">Figure 3: N vs Z stability chart. Coulomb repulsion pushes heavy stable nuclei to N/Z ≈ 1.5 (e.g., ²⁰⁸Pb: Z=82, N=126, doubly magic).</div>
</div>

<h3 data-sec="Radioactive Decay Law & Modes">4. Radioactive Decay Law, Activity, Half-Life &amp; Modes (α, β, γ)</h3>
${C('Radioactive decay is a stochastic Poisson process: the rate of decay is proportional to the number of undecayed parent nuclei $N(t)$.')}

${bento(
  span(6, F('Exponential Decay Law', '$N(t) = N_0 e^{-\\lambda t}$', '$\\lambda$ = decay constant ($\\text{s}^{-1}$)')),
  span(6, F('Activity (Decay Rate)', '$R(t) = \\left|\\frac{dN}{dt}\\right| = \\lambda N(t) = R_0 e^{-\\lambda t}$', '$1\\text{ Bq} = 1\\text{ s}^{-1}$; $1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}$')),
  span(6, F('Half-Life & Mean Life', '$T_{1/2} = \\frac{\\ln 2}{\\lambda} = \\tau \\ln 2 \\approx 0.693\\tau$', 'After $n$ half-lives: $N = N_0 / 2^n$')),
  span(6, F('Number of Nuclei in Mass m', '$N = \\frac{m}{M} N_A$', '$M$ = molar mass ($\\text{g/mol}$), $N_A = 6.022 \\times 10^{23}$'))
)}

${T(['Mode', 'Equation', 'ΔA, ΔZ', 'Spectrum / Key Fact'], [
  ['$\\alpha$-decay', '$^A_Z X \\to {}^{A-4}_{Z-2}Y + {}^4_2\\text{He}$', '$-4,\\,-2$', 'Discrete line spectrum; quantum tunneling through Coulomb barrier'],
  ['$\\beta^-$-decay', '$^A_Z X \\to {}^A_{Z+1}Y + e^- + \\bar{\\nu}_e$', '$0,\\,+1$', 'Continuous $e^-$ energy spectrum (3-body decay); $n \\to p + e^- + \\bar{\\nu}_e$'],
  ['$\\beta^+$-decay', '$^A_Z X \\to {}^A_{Z-1}Y + e^+ + \\nu_e$', '$0,\\,-1$', 'Continuous spectrum; threshold requires $Q > 2m_e c^2 = 1.022\\text{ MeV}$'],
  ['Electron Capture', '$^A_Z X + e^- \\to {}^A_{Z-1}Y + \\nu_e$', '$0,\\,-1$', 'Competes with $\\beta^+$; emits characteristic X-rays (no $2m_e c^2$ barrier)'],
  ['$\\gamma$-decay', '$^A_Z X^* \\to {}^A_Z X + \\gamma$', '$0,\\,0$', 'Discrete photon lines; de-excitation without changing $A$ or $Z$'],
])}

${trap('<strong>Detector efficiency &amp; dating:</strong> If a detector measures count rate $C_{\\text{obs}}$ while true activity is $A_{\\text{true}} = \\lambda N$, then efficiency $\\eta = C_{\\text{obs}} / A_{\\text{true}}$. For <strong>$^{40}\\text{K}/^{40}\\text{Ar}$ rock dating</strong> (JAM 2020 Q60): assuming zero initial daughter, $N_D = N_0 - N_P = N_P(e^{\\lambda t} - 1) \\implies t = \\frac{1}{\\lambda}\\ln\\left(1 + \\frac{N_D}{N_P}\\right)$.')}

<h3 data-sec="Successive Decay & Equilibrium">5. Successive Radioactive Decay &amp; Equilibrium (Bateman Equations)</h3>
${C('Consider the chain $A \\xrightarrow{\\lambda_A} B \\xrightarrow{\\lambda_B} C$ with $N_A(0) = N_0$ and $N_B(0) = 0$. The rate equation for daughter $B$ is $\\frac{dN_B}{dt} = \\lambda_A N_A - \\lambda_B N_B$.')}

${bento(
  span(12, F('Bateman Solution for Daughter B', '$N_B(t) = \\frac{\\lambda_A}{\\lambda_B - \\lambda_A} N_0 \\left(e^{-\\lambda_A t} - e^{-\\lambda_B t}\\right)$', 'Valid when $\\lambda_A \\neq \\lambda_B$ (JAM 2025 Q08, 2022 Q21, 2021 Q19)')),
  span(6, F('Ratio N_B(t) / N_A(t)', '$\\frac{N_B(t)}{N_A(t)} = \\frac{\\lambda_A}{\\lambda_B - \\lambda_A}\\left(1 - e^{-(\\lambda_B - \\lambda_A)t}\\right)$', 'Since $N_A(t) = N_0 e^{-\\lambda_A t}$')),
  span(6, F('Time of Maximum N_B', '$t_m = \\frac{\\ln(\\lambda_B / \\lambda_A)}{\\lambda_B - \\lambda_A}$', 'At $t = t_m$: $\\lambda_A N_A = \\lambda_B N_B$')),
  span(6, F('Small-t Leading Order (t ≪ 1/λ)', '$N_B(t) \\approx \\lambda_A N_0 t$', 'Expand $e^{-x} \\approx 1 - x$; independent of $\\lambda_B$!')),
  span(6, F('Secular Equilibrium (λ_A ≪ λ_B)', '$\\frac{N_B}{N_A} \\approx \\frac{\\lambda_A}{\\lambda_B} = \\frac{T_B}{T_A} \\implies \\lambda_A N_A \\approx \\lambda_B N_B$', 'Requires $T_A \\gg T_B$ and $t \\gg T_B$'))
)}

<div class="svg-wrap" style="margin:12px 0;text-align:center;">
  <svg id="np-eq" viewBox="0 0 680 158" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
    <!-- Panel 1: Secular -->
    <g transform="translate(20,10)">
      <rect x="0" y="0" width="195" height="128" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <text x="97" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Secular (T_A ≫ T_B)</text>
      <line x1="22" y1="108" x2="180" y2="108" stroke="#64748b" stroke-width="1"/>
      <line x1="22" y1="108" x2="22" y2="28" stroke="#64748b" stroke-width="1"/>
      <line x1="22" y1="45" x2="178" y2="48" stroke="#2563eb" stroke-width="2"/>
      <path d="M 22 108 Q 50 48 100 47 L 178 48" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
      <text x="150" y="39" font-size="8.5" fill="#1e3a8a">A_A</text>
      <text x="145" y="64" font-size="8.5" fill="#b91c1c">A_B → A_A</text>
      <text x="100" y="121" text-anchor="middle" font-size="8.5" fill="#475569">time t</text>
    </g>
    <!-- Panel 2: Transient -->
    <g transform="translate(242,10)">
      <rect x="0" y="0" width="195" height="128" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <text x="97" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Transient (T_A &gt; T_B)</text>
      <line x1="22" y1="108" x2="180" y2="108" stroke="#64748b" stroke-width="1"/>
      <line x1="22" y1="108" x2="22" y2="28" stroke="#64748b" stroke-width="1"/>
      <path d="M 22 45 Q 90 66 178 88" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 22 108 Q 55 46 85 52 Q 130 62 178 78" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
      <text x="145" y="96" font-size="8.5" fill="#1e3a8a">A_A</text>
      <text x="145" y="64" font-size="8.5" fill="#b91c1c">A_B &gt; A_A</text>
      <text x="100" y="121" text-anchor="middle" font-size="8.5" fill="#475569">time t</text>
    </g>
    <!-- Panel 3: No Equilibrium -->
    <g transform="translate(464,10)">
      <rect x="0" y="0" width="195" height="128" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <text x="97" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">No Eq. (T_A &lt; T_B)</text>
      <line x1="22" y1="108" x2="180" y2="108" stroke="#64748b" stroke-width="1"/>
      <line x1="22" y1="108" x2="22" y2="28" stroke="#64748b" stroke-width="1"/>
      <path d="M 22 36 Q 60 88 178 104" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 22 108 Q 50 76 75 74 Q 120 75 178 88" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
      <text x="48" y="60" font-size="8.5" fill="#1e3a8a">A_A</text>
      <text x="142" y="72" font-size="8.5" fill="#b91c1c">A_B</text>
      <text x="100" y="121" text-anchor="middle" font-size="8.5" fill="#475569">time t</text>
    </g>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:2px;">Figure 4: Activity vs time for parent A (solid blue) and daughter B (dashed red). In transient equilibrium, A_B/A_A → λ_B/(λ_B − λ_A) &gt; 1.</div>
</div>

<h3 data-sec="Nuclear Reactions, Q-Value & Threshold">6. Nuclear Reactions, Q-Value &amp; Threshold Energy</h3>
${C('For a general nuclear reaction $a + X \\to Y + b$ (shorthand $X(a,b)Y$), conservation of total energy, linear momentum, angular momentum, charge ($Z$), nucleon number ($A$), and parity all hold. The <strong>Q-value</strong> is the net nuclear energy released.')}

${bento(
  span(6, F('Q-Value (Masses)', '$Q = [(m_a + m_X) - (m_Y + m_b)]c^2$', 'Positive: exothermic; Negative: endothermic')),
  span(6, F('Q-Value (Kinetic Energies)', '$Q = (K_Y + K_b) - (K_a + K_X)$', 'If target $X$ at rest: $K_X = 0$')),
  span(6, F('Q-Value (Binding Energies)', '$Q = (B_Y + B_b) - (B_a + B_X)$', 'Products minus reactants (opposite to mass!)')),
  span(6, F('Threshold KE (Endothermic)', '$K_{\\text{th}} = -Q\\left(1 + \\frac{m_a}{m_X}\\right)$', 'Must exceed $|Q|$ to conserve momentum'))
)}

<h3 data-sec="Nuclear Fission & Fusion">7. Nuclear Fission &amp; Fusion</h3>
${C('<strong>Fission:</strong> A heavy nucleus ($A \\approx 235$) absorbs a thermal neutron and splits into two lighter fragments plus 2–3 neutrons, releasing $\\approx 200\\text{ MeV}$ per $^{235}\\text{U}$ fission. Because $B/A$ rises from $\\approx 7.6\\text{ MeV}$ to $\\approx 8.5\\text{ MeV}$, the mass defect converts to kinetic energy of fragments.<br/><strong>Fusion:</strong> Light nuclei combine (e.g., $p\\text{-}p$ chain in the Sun, $\\text{D} + \\text{T} \\to {}^4\\text{He} + n + 17.6\\text{ MeV}$), releasing higher energy <em>per nucleon</em> than fission.')}

<div class="svg-wrap" style="margin:12px 0;text-align:center;">
  <svg id="np-fission" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
    <line x1="65" y1="125" x2="620" y2="125" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="65" y1="125" x2="65" y2="16" stroke="#0f172a" stroke-width="1.4"/>
    <text x="342" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Fragment Mass Number A</text>
    <text x="22" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a" transform="rotate(-90 22 70)">Relative Yield (%)</text>
    <!-- X ticks -->
    <text x="110" y="138" text-anchor="middle" font-size="9" fill="#475569">75</text>
    <text x="215" y="138" text-anchor="middle" font-size="9" fill="#475569">95</text>
    <text x="325" y="138" text-anchor="middle" font-size="9" fill="#475569">118</text>
    <text x="435" y="138" text-anchor="middle" font-size="9" fill="#475569">140</text>
    <text x="540" y="138" text-anchor="middle" font-size="9" fill="#475569">160</text>
    <!-- Twin-peak asymmetric yield curve -->
    <path d="M 85 124 Q 130 123 160 112 Q 190 50 215 24 Q 245 55 275 102 Q 305 122 325 122 Q 350 122 375 102 Q 405 55 435 24 Q 460 50 490 112 Q 520 123 565 124" fill="rgba(234,88,12,0.14)" stroke="#ea580c" stroke-width="2.2"/>
    <text x="215" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">Light peak (~95)</text>
    <text x="435" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">Heavy peak (~140)</text>
    <text x="325" y="112" text-anchor="middle" font-size="8.5" fill="#475569">dip (~0.01%)</text>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:2px;">Figure 5: Asymmetric fission yield for thermal-neutron fission of ²³⁵U (JAM PH 2019 Q03). Symmetric fission (A ≈ 118) is strongly suppressed.</div>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. SEMF &amp; Mirror Nuclei (JAM PH 2025 Q29 style)',
  'Given $B(A,Z) = a_1 A - a_2 A^{2/3} - a_3 \\frac{Z^2}{A^{1/3}} - a_4 \\frac{(A-2Z)^2}{A}$, find $B(A,Z) - B(A,Z\')$ for a mirror nucleus with $Z\' = A - Z$.',
  'All terms except Coulomb are symmetric under $Z \\leftrightarrow A - Z$ (since $(A - 2Z\')^2 = (2Z - A)^2 = (A - 2Z)^2$). Thus:<br/>$B(A,Z) - B(A,Z\') = -a_3 \\frac{Z^2 - (A-Z)^2}{A^{1/3}} = -a_3 \\frac{A(2Z-A)}{A^{1/3}} = a_3 A^{2/3}(A - 2Z)$.')}

${ex('2. Reaction Q-Value &amp; Product KE (JAM PH 2024 Q54)',
  'For ${}^4_2\\text{He} + {}^{14}_7\\text{N} \\to {}^{17}_8\\text{O} + {}^1_1\\text{H}$ with masses $4.003, 14.003, 16.999, 1.008\\text{ u}$, stationary $^{14}\\text{N}$, and $K_\\alpha = 5.314\\text{ MeV}$, $K_p = 4.012\\text{ MeV}$, find $K_O$.',
  '$\\Delta m = (4.003 + 14.003) - (16.999 + 1.008) = -0.001\\text{ u}$.<br/>$Q = -0.001 \\times 931.5 \\approx -0.9315\\text{ MeV}$.<br/>$K_O = K_\\alpha + Q - K_p = 5.314 - 0.932 - 4.012 = \\mathbf{0.37 \\approx 0.4\\text{ MeV}}$.')}

${ex('3. α-Particle Closest Approach (JAM PH 2023 Q50)',
  'A $3\\text{ MeV}$ $\\alpha$-particle approaches a $^{50}\\text{Sn}$ nucleus ($Z = 50$) head-on. Find $d_{\\min}$ in units of $10^{-14}\\text{ m}$.',
  '$d_{\\min} = \\frac{k(2e)(50e)}{K} = \\frac{8.99\\times 10^9 \\times 100 \\times (1.602\\times 10^{-19})^2}{3 \\times 10^6 \\times 1.602\\times 10^{-19}} = \\frac{8.99\\times 10^{11} \\times 1.602\\times 10^{-19}}{3\\times 10^6} = 4.80 \\times 10^{-14}\\text{ m}$. So $f = \\mathbf{4.8}$.')}

${ex('4. α-Detector Efficiency (JAM PH 2023 Q53)',
  'One gram of $^{232}_{90}\\text{Th}$ ($T_{1/2} = 4.4 \\times 10^{17}\\text{ s}$) gives $3000\\text{ counts s}^{-1}$. Find the detector efficiency.',
  '$N = \\frac{1}{232} \\times 6.022\\times 10^{23} = 2.596\\times 10^{21}$. $\\lambda = \\frac{0.693}{4.4\\times 10^{17}} = 1.575\\times 10^{-18}\\text{ s}^{-1}$.<br/>True activity $A = \\lambda N \\approx 4089\\text{ Bq}$. Efficiency $\\eta = \\frac{3000}{4089} \\approx \\mathbf{0.73}$ (73%).')}

${ex('5. ⁴⁰K/⁴⁰Ar Rock Dating (JAM PH 2020 Q60)',
  '${}^{40}\\text{K}$ decays to ${}^{40}\\text{Ar}$ with $T_{1/2} = 1.25\\times 10^9\\text{ yr}$. If ${}^{40}\\text{K}/{}^{40}\\text{Ar} = 50$, find the age of the rock.',
  '$\\frac{N_D}{N_P} = \\frac{1}{50} = 0.02$. $t = \\frac{T_{1/2}}{\\ln 2}\\ln(1 + 0.02) = \\frac{1.25\\times 10^9}{0.6931} \\times 0.01980 = 3.57 \\times 10^7\\text{ yr}$. So $m = \\mathbf{3.57}$.')}

${ex('6. Human Body ⁴⁰K Activity (JAM PH 2019 Q41)',
  'A $70\\text{ kg}$ human body has $3.24\\times 10^{-5}\\%$ $^{40}\\text{K}$ ($T_{1/2} = 3.942\\times 10^{16}\\text{ s}$). Find the activity in kBq.',
  '$m = 70\\text{ kg} \\times 3.24\\times 10^{-7} = 2.268\\times 10^{-5}\\text{ kg} = 0.02268\\text{ g}$.<br/>$N = \\frac{0.02268}{40} \\times 6.022\\times 10^{23} = 3.414\\times 10^{20}$.<br/>$A = \\frac{0.6931}{3.942\\times 10^{16}} \\times 3.414\\times 10^{20} = 6002\\text{ Bq} \\approx \\mathbf{6.00\\text{ kBq}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the JAM PH exam hall', [
  'Convert <strong>kg → g</strong> before using $N = (m/M)N_A$ with molar mass $M$ in g/mol.',
  'Always use $T_{1/2} = \\ln 2 / \\lambda$ (never confuse $\\lambda$ with $1/T_{1/2}$).',
  'For SEMF mirror nuclei, only the Coulomb term survives subtraction.',
  'For $Q$-value: $(m_i - m_f)c^2 = (K_f - K_i) = (B_f - B_i)$; remember $1\\text{ u} = 931.5\\text{ MeV}/c^2$.',
  'Bateman small-$t$ limit: $N_B(t) \\approx \\lambda_A N_0 t$; secular equilibrium requires $T_A \\gg T_B$ and $t \\gg T_B$.',
  'Magnetic moments: $\\mu_e \\gg \\mu_p > \\mu_n$; thermal $^{235}\\text{U}$ fission yield is <strong>asymmetric twin-peaked</strong> (~95 and ~140).',
  'Magic numbers: <strong>2, 8, 20, 28, 50, 82, 126</strong>; even-even ground states always have $I^\\pi = 0^+$.',
])}
{{CTA}}`;
