import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY revision sheet on spectroscopic, electroanalytical, thermal, and titrimetric instrumental methods with core equations, selection rules, curves, and worked PYQ archetypes.',
  refs: ['Skoog, Holler & Crouch — Principles of Instrumental Analysis', 'Mendham et al. — Vogel’s Quantitative Chemical Analysis', 'Official IIT JAM CY PYQs'],
  scope: 'UV-Vis & fluorescence, AAS/AES, IR/Raman, NMR/ESR, Mass spectrometry, polarography & cyclic voltammetry (Ilkovic/Randles-Sevcik), TGA/DTA/DSC, conductometric & potentiometric titrations',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '4–7 Qs/yr (integrated)'],
  ['Weightage', '8–14 marks'],
  ['Focus', 'Equations, curves & selection rules'],
  ['Traps', 'Units, signs & reversibility criteria']
])}

${MAP('Big-Picture Concept Map: Instrumental Methods', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Instrumental Methods Concept Map">
  <defs>
    <marker id="im-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="12" font-weight="700">INSTRUMENTAL ANALYSIS</text>

  <line x1="270" y1="42" x2="88" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>
  <line x1="315" y1="42" x2="255" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>
  <line x1="365" y1="42" x2="425" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>
  <line x1="410" y1="42" x2="592" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>

  <rect x="14" y="75" width="148" height="68" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="88" y="94" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">SPECTROSCOPIC</text>
  <text x="88" y="110" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">UV-Vis • Fluorescence</text>
  <text x="88" y="123" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">AAS / AES • IR / Raman</text>
  <text x="88" y="136" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">NMR / ESR • Mass Spec</text>

  <rect x="181" y="75" width="148" height="68" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.3"/>
  <text x="255" y="94" text-anchor="middle" fill="#065f46" font-family="system-ui,sans-serif" font-size="11" font-weight="700">ELECTROANALYTICAL</text>
  <text x="255" y="111" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Polarography (DME)</text>
  <text x="255" y="124" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Ilkovic • Half-wave E</text>
  <text x="255" y="137" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">CV • Randles-Sevcik</text>

  <rect x="351" y="75" width="148" height="68" rx="6" fill="#fff7ed" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="425" y="94" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="11" font-weight="700">THERMAL METHODS</text>
  <text x="425" y="111" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">TGA (mass vs T)</text>
  <text x="425" y="124" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">DTA (ΔT vs T)</text>
  <text x="425" y="137" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">DSC (dH/dt vs T)</text>

  <rect x="518" y="75" width="148" height="68" rx="6" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.3"/>
  <text x="592" y="94" text-anchor="middle" fill="#9d174d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">TITRIMETRIC</text>
  <text x="592" y="111" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Conductometric</text>
  <text x="592" y="124" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Potentiometric</text>
  <text x="592" y="137" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">1st / 2nd Derivative</text>
</svg>`, 'Four pillars of instrumental methods tested in IIT JAM CY: spectroscopy, electroanalysis, thermal analysis, and instrumental titrimetry.')}

<h3 data-sec="UV-Vis & Fluorescence">1. UV-Vis Spectroscopy & Molecular Fluorescence</h3>
${C('UV-Vis absorption (200–800 nm) probes valence electronic transitions. Molar absorptivity $\\varepsilon$ measures transition probability: spin- and Laporte-allowed charge-transfer bands have $\\varepsilon \\sim 10^4\\text{ L mol}^{-1}\\text{ cm}^{-1}$, whereas Laporte-forbidden $d\\text{–}d$ transitions have $\\varepsilon \\sim 10\\text{–}100$.')}
${bento(
  span(6, F('Beer–Lambert Law', '$A = \\log_{10}\\frac{I_0}{I} = -\\log_{10} T = \\varepsilon c l$', '$\\varepsilon$ in $\\text{L mol}^{-1}\\text{ cm}^{-1}$, $c$ in mol/L, $l$ in cm')),
  span(6, F('Percent Transmittance', '$\\%T = 100 \\times 10^{-A}$', 'At $A = 1$, $T = 0.1$ ($10\\%T$); at $A = 2$, $1\\%T$')),
  span(6, F('Fluorescence Quantum Yield', '$\\Phi_F = \\frac{k_f}{k_f + k_{ic} + k_{isc} + k_q[Q]}$', 'Ratio of photons emitted to photons absorbed')),
  span(6, F('Stern–Volmer Quenching', '$\\frac{I_0}{I} = \\frac{\\Phi_0}{\\Phi} = 1 + k_q \\tau_0 [Q] = 1 + K_{SV}[Q]$', 'Linear plot gives $K_{SV}$ for dynamic quenching'))
)}

${MAP('Jablonski Diagram: Absorption, Fluorescence & Phosphorescence', `<svg viewBox="0 0 680 215" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jablonski Diagram">
  <defs>
    <marker id="im-jarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="im-jblue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="im-jgreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="im-jred" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Energy axis -->
  <line x1="42" y1="190" x2="42" y2="20" stroke="#475569" stroke-width="1.4" marker-end="url(#im-jarr)"/>
  <text x="26" y="105" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="11" font-weight="600" transform="rotate(-90 26 105)">Energy</text>

  <!-- S0 ground state -->
  <line x1="90" y1="180" x2="290" y2="180" stroke="#0f172a" stroke-width="2.4"/>
  <line x1="90" y1="170" x2="290" y2="170" stroke="#64748b" stroke-width="1"/>
  <line x1="90" y1="160" x2="290" y2="160" stroke="#64748b" stroke-width="1"/>
  <text x="190" y="198" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">S0 (Ground Singlet)</text>

  <!-- S1 excited singlet -->
  <line x1="90" y1="76" x2="290" y2="76" stroke="#2563eb" stroke-width="2.4"/>
  <line x1="90" y1="64" x2="290" y2="64" stroke="#60a5fa" stroke-width="1"/>
  <line x1="90" y1="52" x2="290" y2="52" stroke="#60a5fa" stroke-width="1"/>
  <line x1="90" y1="40" x2="290" y2="40" stroke="#60a5fa" stroke-width="1"/>
  <text x="190" y="29" text-anchor="middle" fill="#1d4ed8" font-family="system-ui,sans-serif" font-size="11" font-weight="700">S1 (Excited Singlet)</text>

  <!-- T1 triplet -->
  <line x1="415" y1="112" x2="600" y2="112" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="415" y1="100" x2="600" y2="100" stroke="#fca5a5" stroke-width="1"/>
  <line x1="415" y1="88" x2="600" y2="88" stroke="#fca5a5" stroke-width="1"/>
  <text x="508" y="75" text-anchor="middle" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="11" font-weight="700">T1 (Excited Triplet)</text>

  <!-- Absorption -->
  <line x1="130" y1="179" x2="130" y2="42" stroke="#2563eb" stroke-width="2" marker-end="url(#im-jblue)"/>
  <text x="118" y="114" text-anchor="end" fill="#1d4ed8" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Absorption</text>
  <text x="118" y="126" text-anchor="end" fill="#64748b" font-family="system-ui,sans-serif" font-size="9">(10⁻¹⁵ s)</text>

  <!-- VR wavy arrow in S1 -->
  <path d="M 185 40 Q 191 46 185 52 Q 179 58 185 64 Q 191 70 185 75" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="196" y="60" fill="#475569" font-family="system-ui,sans-serif" font-size="9.5">VR (10⁻¹² s)</text>

  <!-- Fluorescence -->
  <line x1="255" y1="77" x2="255" y2="178" stroke="#059669" stroke-width="2" marker-end="url(#im-jgreen)"/>
  <text x="266" y="126" fill="#047857" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Fluorescence</text>
  <text x="266" y="138" fill="#64748b" font-family="system-ui,sans-serif" font-size="9">(10⁻⁹ – 10⁻⁶ s)</text>

  <!-- ISC horizontal dashed -->
  <path d="M 292 76 L 345 76 Q 355 82 365 88 Q 375 94 412 88" fill="none" stroke="#9333ea" stroke-width="1.7" stroke-dasharray="4,3"/>
  <text x="355" y="68" text-anchor="middle" fill="#7e22ce" font-family="system-ui,sans-serif" font-size="10" font-weight="600">ISC (spin-flip)</text>

  <!-- Phosphorescence -->
  <line x1="510" y1="113" x2="510" y2="178" stroke="#dc2626" stroke-width="2" marker-end="url(#im-jred)"/>
  <line x1="415" y1="180" x2="600" y2="180" stroke="#0f172a" stroke-width="2.4"/>
  <text x="522" y="145" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Phosphorescence</text>
  <text x="522" y="157" fill="#64748b" font-family="system-ui,sans-serif" font-size="9">(10⁻⁴ – 10 s, λ longer)</text>
</svg>`, 'Stokes shift occurs because vibrational relaxation (VR) dissipates energy before emission. Phosphorescence (T1 → S0) is spin-forbidden, hence slower and at longer wavelength than fluorescence (S1 → S0).')}

${T(
  ['Deviation from Beer–Lambert', 'Cause', 'Fix / Note'],
  [
    ['Chemical', 'Dissociation, association, complexation, pH shift', 'Buffer solution; monitor at isosbestic point'],
    ['Instrumental', 'Polychromatic light, stray radiation', 'Use narrow slit & monochromator at $\\lambda_{\\max}$'],
    ['Real (concentration)', 'High conc. ($>0.01\\text{ M}$) changes refractive index $n$', 'Dilute sample; Beer’s law is a limiting law']
  ]
)}
${trap('Fluorescence intensity $I_F$ is proportional to $c$ only at LOW absorbance ($\\varepsilon c l < 0.05$). At high concentrations, inner-filter effect and self-quenching cause downward curvature.')}

<h3 data-sec="AAS & AES">2. Atomic Absorption (AAS) & Atomic Emission (AES)</h3>
${C('Atomic spectroscopy measures free gaseous atoms in ground or excited states. AAS requires a line source matching the analyte (Hollow Cathode Lamp, HCL) and a chopper to reject continuous flame emission. AES (including ICP-AES) requires NO external light source because thermally excited atoms emit characteristic wavelengths.')}

${MAP('AAS vs AES Instrument Layout', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AAS and AES schematics">
  <defs>
    <marker id="im-aarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- AAS Row -->
  <text x="14" y="34" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">AAS:</text>
  <rect x="62" y="14" width="102" height="32" rx="5" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="113" y="34" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">Hollow Cathode</text>
  <line x1="164" y1="30" x2="188" y2="30" stroke="#475569" stroke-width="1.4" marker-end="url(#im-aarr)"/>

  <rect x="190" y="14" width="76" height="32" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="228" y="34" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">Chopper</text>
  <line x1="266" y1="30" x2="290" y2="30" stroke="#475569" stroke-width="1.4" marker-end="url(#im-aarr)"/>

  <rect x="292" y="14" width="96" height="32" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="340" y="34" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">Flame / GF</text>
  <line x1="388" y1="30" x2="412" y2="30" stroke="#475569" stroke-width="1.4" marker-end="url(#im-aarr)"/>

  <rect x="414" y="14" width="112" height="32" rx="5" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="470" y="34" text-anchor="middle" fill="#065f46" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">Monochromator</text>
  <line x1="526" y1="30" x2="550" y2="30" stroke="#475569" stroke-width="1.4" marker-end="url(#im-aarr)"/>

  <rect x="552" y="14" width="108" height="32" rx="5" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.2"/>
  <text x="606" y="34" text-anchor="middle" fill="#9d174d" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">PMT Detector</text>

  <!-- AES Row -->
  <text x="14" y="88" fill="#065f46" font-family="system-ui,sans-serif" font-size="11" font-weight="700">AES:</text>
  <rect x="292" y="68" width="96" height="32" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="340" y="88" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">Flame / ICP</text>
  <line x1="388" y1="84" x2="412" y2="84" stroke="#475569" stroke-width="1.4" marker-end="url(#im-aarr)"/>

  <rect x="414" y="68" width="112" height="32" rx="5" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="470" y="88" text-anchor="middle" fill="#065f46" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">Monochromator</text>
  <line x1="526" y1="84" x2="550" y2="84" stroke="#475569" stroke-width="1.4" marker-end="url(#im-aarr)"/>

  <rect x="552" y="68" width="108" height="32" rx="5" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.2"/>
  <text x="606" y="88" text-anchor="middle" fill="#9d174d" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">PMT / CCD</text>
</svg>`, 'In AAS, the chopper modulates the HCL beam so the AC amplifier rejects DC emission from the flame. AES (e.g., ICP-AES) omits the external source and directly disperses emitted light.')}

${VS(
  ['Feature', 'AAS (Absorption)', 'ICP-AES (Emission)'],
  [
    ['Population used', 'Ground state atoms ($N_0$)', 'Excited state atoms ($N_1$)'],
    ['Light source', 'Element-specific HCL / EDL', 'None (Ar plasma at 6000–10000 K)'],
    ['Multi-element', 'Sequential (one lamp per element)', 'Simultaneous (very fast)'],
    ['Temp. sensitivity', 'Low (most atoms in ground state)', 'High (Boltzmann: $N_1/N_0 = (g_1/g_0)e^{-\\Delta E/kT}$)']
  ]
)}
${key('Matrix interference in AAS (e.g., phosphate suppressing $\\text{Ca}^{2+}$ signal) is eliminated by adding a <strong>releasing agent</strong> ($\text{La}^{3+}$ or $\text{Sr}^{2+}$), a <strong>protective agent</strong> (EDTA), or using the <strong>standard addition method</strong>.')}

<h3 data-sec="IR & Raman">3. Infrared (IR) & Raman Spectroscopy</h3>
${C('IR spectroscopy measures vibrational absorption of infrared light; Raman measures inelastic scattering of monochromatic visible/NIR laser light. Their selection rules are fundamentally complementary.')}
${bento(
  span(6, F('Hooke’s Law (Wavenumber)', '$\\bar{\\nu} = \\frac{1}{2\\pi c}\\sqrt{\\frac{k}{\\mu}}$', 'Reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$')),
  span(6, F('Vibrational Modes', '$3N-6\\text{ (non-linear)},\\; 3N-5\\text{ (linear)}$', '$N$ = number of atoms in molecule')),
  span(6, F('IR Selection Rule', '$\\left(\\frac{d\\mu}{dQ}\\right)_0 \\neq 0$', 'Change in dipole moment during vibration')),
  span(6, F('Raman Selection Rule', '$\\left(\\frac{d\\alpha}{dQ}\\right)_0 \\neq 0$', 'Change in polarizability during vibration'))
)}
${T(
  ['Molecule / Mode', 'IR Active?', 'Raman Active?', 'Why?'],
  [
    ['Homonuclear diatomics ($\text{O}_2, \text{N}_2, \text{H}_2$)', 'No', 'Yes', 'Zero dipole moment; polarizability changes'],
    ['$\text{CO}_2$ symmetric stretch', 'No', 'Yes', 'Centro-symmetric; dipole stays zero'],
    ['$\text{CO}_2$ antisymmetric stretch & bend', 'Yes', 'No', 'Breaks symmetry; dipole changes'],
    ['$\text{H}_2\text{O}$ (all 3 modes)', 'Yes', 'Yes', 'No center of inversion']
  ]
)}
${key('<strong>Rule of Mutual Exclusion:</strong> For any molecule with a <strong>center of inversion ($i$)</strong>, no vibrational mode can be simultaneously IR-active and Raman-active. Stokes lines ($\\nu_0 - \\nu_v$) are always more intense than anti-Stokes lines ($\\nu_0 + \\nu_v$) at room temperature by Boltzmann population.')}

<h3 data-sec="NMR & ESR">4. NMR & ESR (EPR) Spectroscopy</h3>
${C('NMR probes nuclear spin transitions ($I \\neq 0$, e.g., $^1\\text{H}, ^{13}\\text{C}, ^{19}\\text{F}, ^{31}\\text{P}$) in the radiofrequency region; ESR probes unpaired electron spin transitions ($S \\neq 0$) in the microwave region (~9.5 GHz X-band).')}
${bento(
  span(6, F('Larmor Frequency (NMR)', '$\\nu = \\frac{\\gamma B_0}{2\\pi}$', 'Chemical shift $\\delta = \\frac{\\nu_s - \\nu_{\\text{ref}}}{\\nu_{\\text{oper}}} \\times 10^6\\text{ ppm}$')),
  span(6, F('Resonance Condition (ESR)', '$h\\nu = g \\mu_B B_0$', 'Free electron $g_e = 2.0023$; $\\mu_B = 9.274 \\times 10^{-24}\\text{ J/T}$')),
  span(6, F('Spin-Spin Splitting', '$\\text{Lines} = 2nI + 1$', 'For $I=1/2$: $n+1$ rule (Pascal’s triangle)')),
  span(6, F('Relaxation Times', '$T_1\\text{ (spin-lattice)},\\; T_2\\text{ (spin-spin)}$', 'Linewidth $\\Delta\\nu_{1/2} = \\frac{1}{\\pi T_2}$'))
)}
${trap('Because $\\gamma_e \\approx 658\\,\\gamma_p$, ESR resonance occurs at <strong>microwave</strong> frequencies for the same magnetic field where NMR occurs at <strong>radiofrequencies</strong>. In ESR, the <strong>first derivative</strong> ($dA/dB$) is plotted to sharpen overlapping hyperfine lines.')}

<h3 data-sec="Mass Spectrometry">5. Mass Spectrometry (MS)</h3>
${C('MS ionizes molecules in the gas phase, separates ions by their mass-to-charge ratio ($m/z$), and detects relative abundance. It is NOT a true absorption/emission spectroscopy (no photons involved).')}
${T(
  ['Analyzer / Ionization', 'Principle / Type', 'Key Exam Feature'],
  [
    ['EI (Electron Impact, 70 eV)', 'Hard ionization', 'Extensive fragmentation; library-searchable'],
    ['ESI / MALDI', 'Soft ionization', 'Minimal fragmentation; biomolecules / polymers'],
    ['TOF (Time of Flight)', '$t = L\\sqrt{\\frac{m}{2z e V}}$', 'Lighter ions arrive first; unlimited mass range'],
    ['Magnetic Sector', '$\\frac{m}{z} = \\frac{B^2 r^2 e}{2V}$', 'Scan $B$ or $V$ to focus ions onto slit']
  ]
)}
${PTS('High-Yield MS Rules', [
  '<strong>Nitrogen Rule:</strong> Odd nominal molecular weight $M^+$ $\\iff$ odd number of N atoms (for neutral C, H, N, O, S, halogen molecules).',
  '<strong>Isotope Peaks:</strong> $\\text{Cl}$ gives $M : M+2 = 3:1$; $\\text{Br}$ gives $M : M+2 = 1:1$.',
  '<strong>McLafferty Rearrangement:</strong> Requires a $\\gamma$-hydrogen on a carbonyl/alkene; eliminates a neutral alkene (even mass loss) to give a radical cation.'
])}

<h3 data-sec="Polarography & Cyclic Voltammetry">6. Polarography & Cyclic Voltammetry (CV)</h3>
${C('Polarography uses a Dropping Mercury Electrode (DME) as the working electrode to measure diffusion-limited current ($i_d$) as a function of applied DC potential. Cyclic Voltammetry (CV) sweeps the potential linearly forward and backward at a stationary electrode at scan rate $v$ (V/s).')}
${bento(
  span(12, F('Ilkovic Equation (Polarography)', '$i_d = 607\\, n\\, D^{1/2}\\, m^{2/3}\\, t^{1/6}\\, C$', '$i_d$ in $\\mu$A, $D$ in $\\text{cm}^2/\\text{s}$, $m$ in mg/s, $t$ in s, $C$ in mM (at $25^\\circ$C; factor 708 for max current)')),
  span(6, F('Heyrovsky–Ilkovic Eq.', '$E = E_{1/2} + \\frac{0.0591}{n}\\log\\left(\\frac{i_d - i}{i}\\right)$', 'At $i = i_d/2$, $E = E_{1/2}$ (independent of $C$)')),
  span(6, F('Randles–Sevcik Eq. (CV)', '$i_p = (2.69 \\times 10^5)\\, n^{3/2}\\, A\\, D^{1/2}\\, C\\, v^{1/2}$', 'At $25^\\circ$C: $i_p \\propto v^{1/2}$ confirms diffusion control'))
)}

${MAP('Cyclic Voltammogram: Reversible vs Irreversible Electron Transfer', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cyclic Voltammogram">
  <!-- Axes -->
  <line x1="65" y1="92" x2="640" y2="92" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="350" y1="168" x2="350" y2="18" stroke="#475569" stroke-width="1.2"/>
  <text x="646" y="96" fill="#334155" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600">E (V)</text>
  <text x="350" y="13" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600">Current (i)</text>
  <text x="80" y="106" fill="#64748b" font-family="system-ui,sans-serif" font-size="9">+ve (anodic)</text>
  <text x="580" y="106" fill="#64748b" font-family="system-ui,sans-serif" font-size="9">−ve (cathodic)</text>

  <!-- Reversible duck curve (IUPAC: cathodic down/right, anodic up/left) -->
  <path d="M 120 88 C 190 88, 280 86, 330 80 C 370 72, 415 24, 445 28 C 470 32, 495 62, 550 74" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 550 74 C 520 88, 450 96, 405 112 C 365 128, 335 162, 305 156 C 278 150, 225 108, 120 88" fill="none" stroke="#2563eb" stroke-width="2.2"/>

  <!-- Peak markers -->
  <circle cx="442" cy="28" r="3.5" fill="#1d4ed8"/>
  <text x="452" y="26" fill="#1d4ed8" font-family="system-ui,sans-serif" font-size="10" font-weight="700">Epc (ipc)</text>

  <circle cx="308" cy="156" r="3.5" fill="#1d4ed8"/>
  <text x="298" y="170" text-anchor="end" fill="#1d4ed8" font-family="system-ui,sans-serif" font-size="10" font-weight="700">Epa (ipa)</text>

  <!-- ΔEp bracket -->
  <line x1="308" y1="54" x2="442" y2="54" stroke="#059669" stroke-width="1.5"/>
  <line x1="308" y1="49" x2="308" y2="59" stroke="#059669" stroke-width="1.5"/>
  <line x1="442" y1="49" x2="442" y2="59" stroke="#059669" stroke-width="1.5"/>
  <text x="375" y="48" text-anchor="middle" fill="#047857" font-family="system-ui,sans-serif" font-size="10" font-weight="700">ΔEp = 59/n mV</text>

  <!-- Irreversible dashed curve -->
  <path d="M 350 86 C 415 80, 485 38, 520 44 C 545 49, 575 70, 610 80" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3"/>
  <text x="530" y="38" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">Irreversible (no return peak)</text>
</svg>`, 'For a reversible, diffusion-controlled redox couple at 25°C: ΔEp = |Epa − Epc| = 59/n mV (independent of scan rate v), |ipa/ipc| = 1, and ip ∝ v^(1/2).')}
${trap('Dissolved $\\text{O}_2$ gives TWO interfering reduction waves in polarography. Always purge with $\\text{N}_2$ or $\\text{Ar}$ before measurement. Add supporting electrolyte (e.g., 0.1 M KCl) to eliminate <strong>migration current</strong>.')}

<h3 data-sec="Thermal Analysis">7. Thermal Methods: TGA, DTA & DSC</h3>
${C('Thermal analysis tracks physical or chemical changes as a sample is heated at a controlled rate ($\\beta = dT/dt$).')}
${T(
  ['Technique', 'Measured Quantity', 'Key Info Obtained'],
  [
    ['TGA', 'Mass ($m$ or $\\%$) vs $T$', 'Decomposition steps, stoichiometry, water of hydration'],
    ['DTA', '$\\Delta T = T_{\\text{sample}} - T_{\\text{ref}}$ vs $T$', 'Endothermic (melting, dehydration) vs exothermic (crystallization, oxidation)'],
    ['DSC', 'Heat flow ($dH/dt$) vs $T$', 'Quantitative $\\Delta H$, heat capacity $C_p$, glass transition $T_g$']
  ]
)}

${MAP('Idealized TGA, DTA & DSC Curves', `<svg viewBox="0 0 680 170" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TGA and DSC Curves">
  <!-- Left: TGA -->
  <line x1="48" y1="142" x2="310" y2="142" stroke="#475569" stroke-width="1.3"/>
  <line x1="48" y1="142" x2="48" y2="20" stroke="#475569" stroke-width="1.3"/>
  <text x="179" y="160" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Temperature (T) →</text>
  <text x="20" y="82" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10" font-weight="600" transform="rotate(-90 20 82)">Mass (%)</text>
  <text x="179" y="16" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">TGA (e.g., CaC2O4·H2O)</text>
  <path d="M 55 36 L 105 36 L 122 66 L 175 66 L 195 96 L 245 96 L 262 124 L 300 124" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="122" y="30" fill="#475569" font-family="system-ui,sans-serif" font-size="8.5">−H2O</text>
  <text x="195" y="60" fill="#475569" font-family="system-ui,sans-serif" font-size="8.5">−CO</text>
  <text x="262" y="90" fill="#475569" font-family="system-ui,sans-serif" font-size="8.5">−CO2</text>
  <text x="281" y="118" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="8.5" font-weight="600">CaO</text>

  <!-- Right: DSC -->
  <line x1="382" y1="142" x2="652" y2="142" stroke="#475569" stroke-width="1.3"/>
  <line x1="382" y1="142" x2="382" y2="20" stroke="#475569" stroke-width="1.3"/>
  <text x="517" y="160" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Temperature (T) →</text>
  <text x="356" y="82" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10" font-weight="600" transform="rotate(-90 356 82)">Heat Flow</text>
  <text x="517" y="16" text-anchor="middle" fill="#065f46" font-family="system-ui,sans-serif" font-size="11" font-weight="700">DSC (Polymer transitions)</text>
  <path d="M 388 76 L 425 76 L 436 90 L 472 90 Q 492 90 502 42 Q 512 90 532 90 L 560 90 Q 582 90 594 134 Q 606 90 628 90 L 646 90" fill="none" stroke="#059669" stroke-width="2.2"/>
  <text x="436" y="106" text-anchor="middle" fill="#047857" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Tg (step)</text>
  <text x="502" y="34" text-anchor="middle" fill="#d97706" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Tc (exo)</text>
  <text x="594" y="140" text-anchor="middle" fill="#dc2626" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Tm (endo)</text>
</svg>`, 'Left: Classic 3-step TGA of calcium oxalate monohydrate (CaC2O4·H2O → CaC2O4 → CaCO3 → CaO). Right: DSC shows Tg as a baseline step change, Tc as an exothermic peak, and Tm as an endothermic peak (area ∝ ΔH).')}

<h3 data-sec="Conductometric & Potentiometric Titrations">8. Conductometric & Potentiometric Titrations</h3>
${C('<strong>Conductometric titrations</strong> follow conductance $G = 1/R$ during addition of titrant; the equivalence point is the sharp intersection of two linear segments (works well for colored/turbid or very dilute solutions). <strong>Potentiometric titrations</strong> measure EMF ($E$) between an indicator electrode (e.g., glass, Pt) and a reference electrode (SCE or Ag/AgCl); the endpoint is the inflection point of $E$ vs $V$, or the sharp peak of $\\Delta E / \\Delta V$ (and zero-crossing of $\\Delta^2 E / \\Delta V^2$).')}

${MAP('Conductometric Titration Curves (Volume of Base Added)', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Conductometric titration curves">
  <!-- 1: SA vs SB -->
  <g transform="translate(18,12)">
    <line x1="12" y1="88" x2="142" y2="88" stroke="#475569" stroke-width="1.2"/>
    <line x1="12" y1="88" x2="12" y2="12" stroke="#475569" stroke-width="1.2"/>
    <polyline points="16,22 76,78 136,24" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <text x="77" y="106" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">SA vs SB (V-shape)</text>
  </g>
  <!-- 2: WA vs SB -->
  <g transform="translate(182,12)">
    <line x1="12" y1="88" x2="142" y2="88" stroke="#475569" stroke-width="1.2"/>
    <line x1="12" y1="88" x2="12" y2="12" stroke="#475569" stroke-width="1.2"/>
    <polyline points="16,74 76,58 136,22" fill="none" stroke="#059669" stroke-width="2.2"/>
    <text x="77" y="106" text-anchor="middle" fill="#065f46" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">WA vs SB</text>
  </g>
  <!-- 3: SA vs WB -->
  <g transform="translate(346,12)">
    <line x1="12" y1="88" x2="142" y2="88" stroke="#475569" stroke-width="1.2"/>
    <line x1="12" y1="88" x2="12" y2="12" stroke="#475569" stroke-width="1.2"/>
    <polyline points="16,22 76,74 136,74" fill="none" stroke="#d97706" stroke-width="2.2"/>
    <text x="77" y="106" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">SA vs WB</text>
  </g>
  <!-- 4: WA vs WB -->
  <g transform="translate(510,12)">
    <line x1="12" y1="88" x2="142" y2="88" stroke="#475569" stroke-width="1.2"/>
    <line x1="12" y1="88" x2="12" y2="12" stroke="#475569" stroke-width="1.2"/>
    <polyline points="16,74 76,56 136,56" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
    <text x="77" y="106" text-anchor="middle" fill="#5b21b6" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">WA vs WB</text>
  </g>
</svg>`, 'Conductance is dominated by fast H⁺ (λ° = 350) and OH⁻ (λ° = 199 S·cm²/mol). After equivalence with a strong base (SB), excess OH⁻ causes a steep upward slope.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Beer–Lambert Law',
  'A solution of a complex with $\\varepsilon = 2500\\text{ L mol}^{-1}\\text{ cm}^{-1}$ shows $10\\%$ transmittance in a $2\\text{ cm}$ cell. Find its molar concentration.',
  '$A = -\\log_{10}(0.10) = 1.0$. Using $A = \\varepsilon c l$: $c = \\frac{1.0}{2500 \\times 2} = 2.0 \\times 10^{-4}\\text{ M}$.'
)}
${ex('2. Stern–Volmer Quenching',
  'A fluorophore has unquenched lifetime $\\tau_0 = 10\\text{ ns}$. When $[Q] = 0.02\\text{ M}$, fluorescence intensity drops by $50\\%$. Calculate $k_q$.',
  '$I_0/I = 2.0 = 1 + k_q \\tau_0 [Q] \\implies k_q \\tau_0 [Q] = 1$. Thus $k_q = \\frac{1}{(10 \\times 10^{-9})(0.02)} = 5.0 \\times 10^9\\text{ L mol}^{-1}\\text{ s}^{-1}$.'
)}
${ex('3. Ilkovic Equation Scaling',
  'In a polarographic experiment, the mercury drop time $t$ is increased by a factor of $64$ while keeping $n, D, m, C$ constant. By what factor does $i_d$ change?',
  'From $i_d \\propto t^{1/6}$, the factor is $64^{1/6} = (2^6)^{1/6} = 2$. Diffusion current doubles.'
)}
${ex('4. Cyclic Voltammetry Diagnostic',
  'A CV recorded at $25^\\circ$C shows $E_{pc} = -0.320\\text{ V}$ and $E_{pa} = -0.290\\text{ V}$, with $i_{pa}/i_{pc} = 1.0$. Determine $n$ and $E_{1/2}$.',
  '$\\Delta E_p = |{-0.290} - ({-0.320})| = 0.030\\text{ V} = 30\\text{ mV}$. For a reversible process, $n \\approx \\frac{59}{30} \\approx 2$. Half-wave potential $E_{1/2} = \\frac{E_{pa} + E_{pc}}{2} = -0.305\\text{ V}$.'
)}
${ex('5. TGA Stoichiometry',
  'A $1.00\\text{ g}$ sample of $\\text{CaC}_2\\text{O}_4\\cdot \\text{H}_2\\text{O}$ ($M = 146.1\\text{ g/mol}$) loses $12.3\\%$ mass at $150^\\circ$C. Which species is lost?',
  'Mass loss $= 0.123 \\times 146.1 \\approx 18.0\\text{ g/mol}$, which corresponds to exactly $1\\text{ mol}$ of $\\text{H}_2\\text{O}$ lost.'
)}
${ex('6. IR / Raman Mutual Exclusion',
  'Which of the following shows NO common band in its IR and Raman spectra: $\\text{H}_2\\text{O}$, $\\text{SO}_2$, $\\text{CO}_2$, $\\text{NH}_3$?',
  '$\\text{CO}_2$ ($D_{\\infty h}$) has a center of inversion ($i$). By the Rule of Mutual Exclusion, no vibrational mode is both IR- and Raman-active.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check Beer–Lambert units: $A$ is dimensionless; convert $\\%T$ to fraction $T$ before taking $-\\log_{10} T$.',
  'Memorize selection rules: IR needs $d\\mu/dQ \\neq 0$; Raman needs $d\\alpha/dQ \\neq 0$; mutual exclusion for centrosymmetric molecules.',
  'Polarography: Ilkovic exponents are $n^1 D^{1/2} m^{2/3} t^{1/6} C^1$. CV Randles–Sevcik: $n^{3/2} D^{1/2} v^{1/2}$.',
  'CV reversibility at $25^\\circ$C: $\\Delta E_p = 59/n\\text{ mV}$ and $|i_{pa}/i_{pc}| = 1$.',
  'DSC vs TGA: TGA measures mass loss; DSC measures heat flow (Tg step, Tc exo, Tm endo).'
])}
{{CTA}}`
