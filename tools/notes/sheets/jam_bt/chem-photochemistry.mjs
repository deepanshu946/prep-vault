import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM BT revision sheet covering laws of photochemistry, Beer-Lambert law, quantum yield, Jablonski diagram, Stern-Volmer quenching, organic photoreactions (Norrish I/II, Paterno-Büchi), photochemical kinetics, and spectroscopy basics (IR, UV-Vis, NMR).',
  refs: ['Atkins’ Physical Chemistry', 'Banwell – Fundamentals of Molecular Spectroscopy', 'IIT JAM BT PYQs (2016–2026)'],
  scope: 'Grothuss-Draper & Stark-Einstein laws, Beer-Lambert law, quantum yield, Jablonski diagram (IC, ISC, fluorescence, phosphorescence), Stern-Volmer quenching, Norrish Type I & II, Paterno-Büchi, H2+Cl2 & O3 photochemistry, UV-Vis/IR/1H NMR basics',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '16 tagged (2 photochemistry, 14 spectroscopy-basics)'],
  ['Question Mix', '9 NAT · 4 MCQ · 3 MSQ'],
  ['High-Yield Core', 'Beer-Lambert numericals, quantum yield, Jablonski, IR & ¹H NMR'],
  ['Common Traps', 'Transmittance vs absorbance, log₁₀ vs ln, spin multiplicity rules']
])}
${MAP('Big-Picture Concept Map: Photochemistry & Spectroscopy', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pc-arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="50" width="115" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="67.5" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Light Absorption</text>
  <text x="67.5" y="88" text-anchor="middle" font-size="9.5" fill="#1e40af">Grothuss-Draper</text>
  <text x="67.5" y="99" text-anchor="middle" font-size="9.5" fill="#1e40af">Beer-Lambert Law</text>

  <line x1="125" y1="76" x2="155" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#pc-arr)"/>

  <rect x="157" y="50" width="118" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="216" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Primary Process</text>
  <text x="216" y="88" text-anchor="middle" font-size="9.5" fill="#166534">Stark-Einstein (Φ = 1)</text>
  <text x="216" y="99" text-anchor="middle" font-size="9.5" fill="#166534">S0 → S1, S2</text>

  <line x1="275" y1="62" x2="310" y2="34" stroke="#475569" stroke-width="1.4" marker-end="url(#pc-arr)"/>
  <line x1="275" y1="76" x2="310" y2="76" stroke="#475569" stroke-width="1.4" marker-end="url(#pc-arr)"/>
  <line x1="275" y1="90" x2="310" y2="118" stroke="#475569" stroke-width="1.4" marker-end="url(#pc-arr)"/>

  <rect x="312" y="10" width="142" height="44" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="383" y="29" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">Photophysical Decay</text>
  <text x="383" y="44" text-anchor="middle" font-size="9" fill="#854d0e">IC · ISC · Fluo · Phos</text>

  <rect x="312" y="59" width="142" height="36" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="383" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">Quenching (Q)</text>
  <text x="383" y="88" text-anchor="middle" font-size="9" fill="#9d174d">Stern-Volmer Kinetics</text>

  <rect x="312" y="102" width="142" height="44" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="383" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">Secondary Reactions</text>
  <text x="383" y="136" text-anchor="middle" font-size="9" fill="#5b21b6">Norrish I/II · H2+Cl2 · O3</text>

  <line x1="454" y1="32" x2="492" y2="54" stroke="#475569" stroke-width="1.4" marker-end="url(#pc-arr)"/>
  <line x1="454" y1="124" x2="492" y2="100" stroke="#475569" stroke-width="1.4" marker-end="url(#pc-arr)"/>

  <rect x="494" y="44" width="174" height="66" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
  <text x="581" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Spectroscopy Readout</text>
  <text x="581" y="81" text-anchor="middle" font-size="9.5" fill="#334155">UV-Vis: π → π*, n → π*</text>
  <text x="581" y="94" text-anchor="middle" font-size="9.5" fill="#334155">IR: ν̃(C=O), isotope shift</text>
  <text x="581" y="106" text-anchor="middle" font-size="9.5" fill="#334155">¹H NMR: n+1 splitting</text>
</svg>`, 'From photon absorption to photophysical relaxation, chemical reactions, and spectroscopic analysis.')}

<h3 data-sec="Laws of Photochemistry & Beer-Lambert Law">1. Laws of Photochemistry &amp; Beer-Lambert Law</h3>
${C('Photochemistry studies chemical and physical changes initiated by the absorption of UV or visible radiation (typically $200\\text{–}800\\,\\text{nm}$, corresponding to energies of $600\\text{–}150\\,\\text{kJ mol}^{-1}$). Two fundamental laws govern every photochemical process, while the Beer-Lambert law quantifies the fraction of incident light absorbed by a sample.')}
${bento(
  span(6, DEF('Grothuss-Draper Law (1st Law)', 'Only the light that is <b>absorbed</b> by a molecule can produce a photochemical change. Transmitted or scattered light causes no reaction. (Necessary but not sufficient: absorbed energy may simply dissipate as heat.)')),
  span(6, DEF('Stark-Einstein Law (2nd Law)', 'Each molecule that participates in a <b>primary</b> photochemical step absorbs exactly <b>one quantum (photon)</b> of radiation. Energy of one mole of photons (1 Einstein) is $E = N_A h \\nu = \\dfrac{N_A h c}{\\lambda}$.'))
)}
${bento(
  span(6, F('Energy of 1 Einstein', '$E = N_A h \\nu = \\frac{N_A h c}{\\lambda}$', 'At $\\lambda = 500\\,\\text{nm}$, $E \\approx 239\\,\\text{kJ mol}^{-1}$')),
  span(6, F('Beer-Lambert Law', '$A = \\log_{10}\\left(\\frac{I_0}{I}\\right) = -\\log_{10} T = \\varepsilon c l$', '$\\varepsilon$: molar absorptivity ($\\text{L mol}^{-1}\\,\\text{cm}^{-1}$), $c$: conc., $l$: path length (cm)')),
  span(12, F('Transmittance &amp; Absorbance Relation', '$T = \\frac{I}{I_0} = 10^{-\\varepsilon c l} \\quad \\Longrightarrow \\quad \\%T = 100 \\times 10^{-A}$', 'Absorbance is strictly additive for non-interacting mixtures: $A_{\\text{total}} = \\sum \\varepsilon_i c_i l$'))
)}
${MAP('UV-Vis Absorption Spectrum & Beer-Lambert Attenuation', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pc-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#334155"/>
    </marker>
  </defs>
  <!-- Left: UV-Vis Absorption band -->
  <text x="165" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Typical UV-Vis Absorption Spectrum</text>
  <line x1="45" y1="128" x2="300" y2="128" stroke="#334155" stroke-width="1.3" marker-end="url(#pc-ax)"/>
  <line x1="45" y1="128" x2="45" y2="28" stroke="#334155" stroke-width="1.3" marker-end="url(#pc-ax)"/>
  <text x="172" y="147" text-anchor="middle" font-size="10" fill="#334155">Wavelength λ (nm) →</text>
  <text x="18" y="80" text-anchor="middle" font-size="10" fill="#334155" transform="rotate(-90 18 80)">Absorbance A</text>
  <!-- Strong pi -> pi* band -->
  <path d="M 55 126 Q 90 124 108 60 Q 120 26 132 60 Q 150 122 185 126" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
  <text x="120" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">π → π* (λmax)</text>
  <text x="120" y="46" text-anchor="middle" font-size="8.5" fill="#1e3a8a">ε ~ 10⁴ (allowed)</text>
  <!-- Weak n -> pi* band -->
  <path d="M 185 126 Q 210 124 226 100 Q 238 86 250 100 Q 266 124 292 126" fill="#fce7f3" fill-opacity="0.7" stroke="#db2777" stroke-width="2"/>
  <text x="238" y="79" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9d174d">n → π*</text>
  <text x="238" y="91" text-anchor="middle" font-size="8.5" fill="#831843">ε ~ 10–100 (forbidden)</text>
  <line x1="120" y1="38" x2="120" y2="128" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,3"/>

  <!-- Right: Beer-Lambert linearity -->
  <text x="515" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Beer-Lambert Linearity &amp; Deviations</text>
  <line x1="385" y1="128" x2="645" y2="128" stroke="#334155" stroke-width="1.3" marker-end="url(#pc-ax)"/>
  <line x1="385" y1="128" x2="385" y2="28" stroke="#334155" stroke-width="1.3" marker-end="url(#pc-ax)"/>
  <text x="515" y="147" text-anchor="middle" font-size="10" fill="#334155">Concentration c (mol/L) →</text>
  <text x="360" y="80" text-anchor="middle" font-size="10" fill="#334155" transform="rotate(-90 360 80)">Absorbance A</text>
  <line x1="385" y1="128" x2="610" y2="34" stroke="#16a34a" stroke-width="2"/>
  <text x="505" y="60" font-size="9.5" font-weight="700" fill="#166534" transform="rotate(-23 505 60)">Ideal: slope = εl</text>
  <path d="M 385 128 L 495 82 Q 555 59 625 56" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="580" y="75" font-size="8.5" fill="#991b1b">High-conc.</text>
  <text x="580" y="86" font-size="8.5" fill="#991b1b">deviation</text>
</svg>`, 'Left: strong symmetry-allowed π→π* vs weak n→π* transition. Right: Beer-Lambert holds at dilute concentrations; deviations occur due to association, dissociation, stray light, or polychromatic beams.')}
${trap('<b>Percentage absorption vs transmittance:</b> If a solution absorbs $20\\%$ of incident light, $T = 1 - 0.20 = 0.80$ (NOT $0.20$). When concentration increases by a factor $k$, the new transmittance is $T_{\\text{new}} = T^k$, NOT $kT$! (Tested directly in JAM BT 2019 Q42.)')}

<h3 data-sec="Quantum Yield & Photochemical Reactions">2. Quantum Yield (&Phi;) &amp; Photochemical Kinetics</h3>
${C('The <b>quantum yield</b> ($\\Phi$) measures the efficiency of a photochemical process. By the Stark-Einstein law, the primary quantum yield is strictly $\\Phi_{\\text{primary}} = 1$. Overall (measured) quantum yields can be far less than 1 or enormously greater than 1 depending on secondary reactions.')}
${bento(
  span(6, F('Quantum Yield (Definition)', '$\\Phi = \\frac{\\text{Number of molecules reacted}}{\\text{Number of photons absorbed}} = \\frac{\\text{Rate of reaction}}{I_{\\text{abs}}}$', 'Unitless; $I_{\\text{abs}}$ in einsteins $\\text{L}^{-1}\\,\\text{s}^{-1}$')),
  span(6, F('Fluorescence Quantum Yield', '$\\Phi_f = \\frac{k_f}{k_f + k_{\\text{IC}} + k_{\\text{ISC}}} = k_f \\tau_f$', '$\tau_f$ is the observed fluorescence lifetime'))
)}
${T(['Case', 'Range of $\\Phi$', 'Reason / Mechanism', 'Classic Example'], [
  ['Ideal primary', '$\\Phi = 1$', '1 photon produces 1 molecule of product directly', 'Direct photolysis in inert matrix'],
  ['Low yield', '$\\Phi < 1$ (e.g., $0.01\\text{–}0.5$)', 'Deactivation (IC, ISC, fluorescence), quenching, recombination', '$\text{NH}_3$ photolysis ($\\Phi \\approx 0.25$)'],
  ['High yield (chain)', '$\\Phi \\gg 1$ (up to $10^6$)', 'Free-radical chain propagation after 1 initiation photon', '$\\text{H}_2 + \\text{Cl}_2 \\xrightarrow{h\\nu} 2\\,\\text{HCl}$ ($\\Phi \\approx 10^4\\text{–}10^6$)'],
  ['Photosensitized', 'Variable', 'Donor $D^*$ transfers energy to acceptor $A$ (no direct $A$ absorption)', 'Hg-sensitized $\\text{H}_2$ dissociation; chlorophyll']
])}
${key('<b>H₂ + Cl₂ photochemical reaction:</b> Initiation: $\\text{Cl}_2 + h\\nu \\to 2\\,\\text{Cl}^\\bullet$. Propagation: $\\text{Cl}^\\bullet + \\text{H}_2 \\to \\text{HCl} + \\text{H}^\\bullet$, then $\\text{H}^\\bullet + \\text{Cl}_2 \\to \\text{HCl} + \\text{Cl}^\\bullet$. Rate law: $\\frac{d[\\text{HCl}]}{dt} \\propto I_{\\text{abs}}^{1/2}[\\text{Cl}_2]$ (with wall/radical recombination termination). <b>Ozone (O₃) photochemistry (Chapman cycle):</b> $\\text{O}_2 + h\\nu\\,(<242\\,\\text{nm}) \\to 2\\,\\text{O}$; $\\text{O} + \\text{O}_2 + M \\to \\text{O}_3 + M$; photolysis $\\text{O}_3 + h\\nu\\,(200\\text{–}310\\,\\text{nm}) \\to \\text{O}_2 + \\text{O}$.')}

<h3 data-sec="Jablonski Diagram">3. Jablonski Diagram &amp; Photophysical Processes</h3>
${C('Upon absorbing a UV/Vis photon, a molecule in the singlet ground state ($S_0$) is promoted vertically (<b>Franck-Condon principle</b>: electronic transition is much faster than nuclear motion) to an excited vibrational level of $S_1$ or $S_2$. The Jablonski diagram maps all radiative and non-radiative relaxation pathways.')}
${MAP('Jablonski Diagram: Radiative vs Non-Radiative Transitions', `<svg viewBox="0 0 680 225" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pc-up" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#2563eb"/>
    </marker>
    <marker id="pc-fl" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#16a34a"/>
    </marker>
    <marker id="pc-ph" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#dc2626"/>
    </marker>
    <marker id="pc-nr" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#64748b"/>
    </marker>
  </defs>
  <!-- Energy axis -->
  <line x1="36" y1="205" x2="36" y2="20" stroke="#334155" stroke-width="1.4" marker-end="url(#pc-nr)"/>
  <text x="18" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 18 115)">Energy (E) →</text>

  <!-- S0 -->
  <line x1="75" y1="192" x2="310" y2="192" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="75" y1="183" x2="310" y2="183" stroke="#94a3b8" stroke-width="1"/>
  <line x1="75" y1="174" x2="310" y2="174" stroke="#94a3b8" stroke-width="1"/>
  <text x="64" y="196" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">S₀</text>

  <!-- S1 -->
  <line x1="75" y1="112" x2="310" y2="112" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="75" y1="103" x2="310" y2="103" stroke="#94a3b8" stroke-width="1"/>
  <line x1="75" y1="94" x2="310" y2="94" stroke="#94a3b8" stroke-width="1"/>
  <text x="64" y="116" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">S₁</text>

  <!-- S2 -->
  <line x1="75" y1="48" x2="310" y2="48" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="75" y1="39" x2="310" y2="39" stroke="#94a3b8" stroke-width="1"/>
  <text x="64" y="52" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">S₂</text>

  <!-- T1 -->
  <line x1="400" y1="142" x2="575" y2="142" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="400" y1="133" x2="575" y2="133" stroke="#94a3b8" stroke-width="1"/>
  <line x1="400" y1="124" x2="575" y2="124" stroke="#94a3b8" stroke-width="1"/>
  <text x="586" y="146" text-anchor="start" font-size="11" font-weight="700" fill="#0f172a">T₁</text>

  <!-- Absorption S0 -> S2 and S0 -> S1 -->
  <line x1="115" y1="192" x2="115" y2="41" stroke="#2563eb" stroke-width="2" marker-end="url(#pc-up)"/>
  <line x1="150" y1="192" x2="150" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#pc-up)"/>
  <text x="108" y="150" text-anchor="end" font-size="9.5" font-weight="700" fill="#1e40af">Abs</text>
  <text x="108" y="161" text-anchor="end" font-size="8.5" fill="#1e3a8a">~10⁻¹⁵ s</text>

  <!-- IC wavy arrow S2 -> S1 -->
  <path d="M 195 48 L 201 56 L 189 64 L 201 72 L 189 80 L 195 92" fill="none" stroke="#64748b" stroke-width="1.6" marker-end="url(#pc-nr)"/>
  <text x="208" y="72" font-size="9.5" font-weight="700" fill="#475569">IC (S₂→S₁)</text>
  <text x="208" y="83" font-size="8.5" fill="#64748b">~10⁻¹² s</text>

  <!-- Fluorescence S1 -> S0 -->
  <line x1="252" y1="112" x2="252" y2="190" stroke="#16a34a" stroke-width="2" marker-end="url(#pc-fl)"/>
  <text x="246" y="148" text-anchor="end" font-size="9.5" font-weight="700" fill="#166534">Fluorescence</text>
  <text x="246" y="160" text-anchor="end" font-size="8.5" fill="#166534">S₁→S₀ (~10⁻⁹ s)</text>

  <!-- ISC S1 -> T1 -->
  <path d="M 310 112 L 325 117 L 336 109 L 349 121 L 361 115 L 374 127 L 398 131" fill="none" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="4,2" marker-end="url(#pc-nr)"/>
  <text x="355" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">ISC (spin flip)</text>
  <text x="355" y="113" text-anchor="middle" font-size="8.5" fill="#6d28d9">~10⁻⁸–10⁻⁵ s</text>

  <!-- Phosphorescence T1 -> S0 -->
  <line x1="470" y1="142" x2="470" y2="190" stroke="#dc2626" stroke-width="2" marker-end="url(#pc-ph)"/>
  <text x="480" y="164" font-size="9.5" font-weight="700" fill="#991b1b">Phosphorescence</text>
  <text x="480" y="176" font-size="8.5" fill="#991b1b">T₁→S₀ (10⁻³–10² s)</text>

  <!-- Labels column -->
  <text x="355" y="213" text-anchor="middle" font-size="9.5" fill="#334155">Energy order: E(S₂) &gt; E(S₁) &gt; E(T₁) &gt; E(S₀)   |   λ(Phos) &gt; λ(Fluo) &gt; λ(Abs) (Stokes shift)</text>
</svg>`, 'Solid arrows = radiative transitions (Abs, Fluorescence, Phosphorescence). Wavy/dashed arrows = non-radiative transitions (IC, ISC).')}
${T(['Process', 'Transition', 'Spin Allowed?', 'Radiative?', 'Typical Timescale'], [
  ['Absorption', '$S_0 \\to S_1, S_2$', 'Yes ($\\Delta S = 0$)', 'Yes', '$10^{-15}\\,\\text{s}$'],
  ['Vibrational Relaxation (VR)', '$S_n^* \\to S_n$ ($v=0$)', 'Yes', 'No (heat)', '$10^{-12}\\text{–}10^{-11}\\,\\text{s}$'],
  ['Internal Conversion (IC)', '$S_2 \\to S_1$ or $S_1 \\to S_0$', 'Yes ($\\Delta S = 0$)', 'No (heat)', '$10^{-12}\\,\\text{s}$'],
  ['Fluorescence', '$S_1 \\to S_0$', 'Yes ($\\Delta S = 0$)', 'Yes', '$10^{-9}\\text{–}10^{-7}\\,\\text{s}$'],
  ['Intersystem Crossing (ISC)', '$S_1 \\to T_1$', 'Forbidden ($\\Delta S = 1$)', 'No (heat)', '$10^{-8}\\text{–}10^{-5}\\,\\text{s}$'],
  ['Phosphorescence', '$T_1 \\to S_0$', 'Forbidden ($\\Delta S = 1$)', 'Yes', '$10^{-3}\\text{–}10^{2}\\,\\text{s}$']
])}
${key('<b>Kasha’s Rule:</b> Emission (fluorescence or phosphorescence) occurs almost exclusively from the <b>lowest excited state</b> of a given multiplicity ($S_1$ for fluorescence, $T_1$ for phosphorescence), regardless of which higher state was initially populated. <b>Stokes Shift:</b> $\\lambda_{\\text{emission}} > \\lambda_{\\text{absorption}}$ because vibrational relaxation dissipates some energy as heat before emission.')}

<h3 data-sec="Quenching & Stern-Volmer Equation">4. Fluorescence Quenching &amp; Stern-Volmer Kinetics</h3>
${C('<b>Quenching</b> is any process that decreases the fluorescence intensity (or quantum yield) of a fluorophore $F^*$ via interaction with a quencher molecule $Q$: $F^* + Q \\xrightarrow{k_q} F + Q$ (dynamic/collisional) or by forming a non-fluorescent ground-state complex $F + Q \\rightleftharpoons FQ$ (static).')}
${bento(
  span(12, F('Stern-Volmer Equation', '$\\frac{I_0}{I} = \\frac{\\Phi_0}{\\Phi} = \\frac{\\tau_0}{\\tau} = 1 + k_q \\tau_0 [Q] = 1 + K_{\\text{SV}}[Q]$', '$I_0, I$: intensity without/with quencher; $\\tau_0$: unquenched lifetime; $K_{\\text{SV}} = k_q \\tau_0$: Stern-Volmer constant'))
)}
${MAP('Stern-Volmer Plot: Dynamic vs Static vs Combined Quenching', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pc-sv" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
      <polygon points="0 0, 7 2.5, 0 5" fill="#334155"/>
    </marker>
  </defs>
  <line x1="70" y1="128" x2="360" y2="128" stroke="#334155" stroke-width="1.3" marker-end="url(#pc-sv)"/>
  <line x1="70" y1="128" x2="70" y2="20" stroke="#334155" stroke-width="1.3" marker-end="url(#pc-sv)"/>
  <text x="215" y="147" text-anchor="middle" font-size="10" fill="#334155">Quencher concentration [Q] →</text>
  <text x="42" y="75" text-anchor="middle" font-size="10" fill="#334155" transform="rotate(-90 42 75)">I₀ / I</text>
  <text x="62" y="106" text-anchor="end" font-size="10" font-weight="700" fill="#0f172a">1</text>

  <!-- Linear dynamic quenching -->
  <line x1="70" y1="102" x2="335" y2="42" stroke="#2563eb" stroke-width="2.2"/>
  <text x="225" y="54" font-size="9.5" font-weight="700" fill="#1e40af" transform="rotate(-13 225 54)">Pure dynamic or static</text>
  <text x="225" y="88" font-size="9" fill="#1e40af">slope = K_SV = kq τ₀</text>

  <!-- Upward curvature (both) -->
  <path d="M 70 102 Q 205 78 320 22" fill="none" stroke="#dc2626" stroke-width="1.9" stroke-dasharray="5,3"/>
  <text x="262" y="29" font-size="9" font-weight="700" fill="#991b1b">Both (upward)</text>

  <!-- Comparison box on right -->
  <rect x="405" y="24" width="255" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="532" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Dynamic vs Static Quenching</text>
  <line x1="418" y1="53" x2="647" y2="53" stroke="#cbd5e1" stroke-width="1"/>
  <text x="420" y="70" font-size="9.5" fill="#1e40af" font-weight="700">Dynamic (Collisional):</text>
  <text x="420" y="83" font-size="9" fill="#334155">• τ₀/τ = I₀/I (lifetime decreases)</text>
  <text x="420" y="95" font-size="9" fill="#334155">• K_SV INCREASES with temperature</text>
  <text x="420" y="112" font-size="9.5" fill="#991b1b" font-weight="700">Static (Complexation):</text>
  <text x="420" y="124" font-size="9" fill="#334155">• τ₀/τ = 1 (lifetime unchanged)</text>
</svg>`, 'Intercept is always 1. Measuring fluorescence lifetime τ distinguishes dynamic from static quenching.')}

<h3 data-sec="Organic Photoreactions">5. Organic Photoreactions: Norrish I, Norrish II &amp; Paterno-Büchi</h3>
${C('Carbonyl compounds undergo $n \\to \\pi^*$ excitation to generate reactive diradical-like excited states ($S_1$ or $T_1$). Three named reactions are tested repeatedly in JAM BT and related chemistry exams.')}
${MAP('Norrish Type I, Norrish Type II & Paterno-Büchi Pathways', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Panel 1: Norrish I -->
  <rect x="8" y="10" width="212" height="130" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="114" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Norrish Type I (α-cleavage)</text>
  <text x="114" y="56" text-anchor="middle" font-size="11" fill="#0f172a">R–C(=O)–R'  →  hν</text>
  <line x1="114" y1="64" x2="114" y2="82" stroke="#1e40af" stroke-width="1.5"/>
  <text x="114" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">R–Ċ=O  +  •R'</text>
  <text x="114" y="114" text-anchor="middle" font-size="9" fill="#334155">Decarbonylation: −CO</text>
  <text x="114" y="128" text-anchor="middle" font-size="9" fill="#334155">Forms R• + R'• → R–R' / alkene</text>

  <!-- Panel 2: Norrish II -->
  <rect x="234" y="10" width="212" height="130" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
  <text x="340" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Norrish Type II (γ-H abs.)</text>
  <text x="340" y="56" text-anchor="middle" font-size="10.5" fill="#0f172a">Ketone with γ-C–H  →  hν</text>
  <line x1="340" y1="64" x2="340" y2="82" stroke="#166534" stroke-width="1.5"/>
  <text x="340" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">1,4-Diradical (6-ring TS)</text>
  <text x="340" y="114" text-anchor="middle" font-size="9" fill="#334155">β-cleavage → alkene + enol</text>
  <text x="340" y="128" text-anchor="middle" font-size="9" fill="#334155">or cyclization → cyclobutanol</text>

  <!-- Panel 3: Paterno-Buchi -->
  <rect x="460" y="10" width="212" height="130" rx="8" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.4"/>
  <text x="566" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Paterno-Büchi ([2+2])</text>
  <text x="566" y="56" text-anchor="middle" font-size="10.5" fill="#0f172a">R2C=O* + C=C  →  hν</text>
  <line x1="566" y1="64" x2="566" y2="82" stroke="#9d174d" stroke-width="1.5"/>
  <text x="566" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9d174d">Oxetane (4-mem. O-ring)</text>
  <text x="566" y="114" text-anchor="middle" font-size="9" fill="#334155">Via most stable 1,4-diradical</text>
  <text x="566" y="128" text-anchor="middle" font-size="9" fill="#334155">Triplet carbonyl typical</text>
</svg>`, 'Key structural requirement for Norrish II: presence of a γ-hydrogen atom (three carbons away from C=O).')}

<h3 data-sec="Spectroscopy Basics (IR & ¹H NMR)">6. Spectroscopy Basics: IR &amp; ¹H NMR (High-Yield JAM BT)</h3>
${C('14 of the 16 PYQs in this chapter cluster test <b>IR vibrational frequencies</b> and <b>¹H NMR splitting patterns</b> alongside Beer-Lambert law.')}
${bento(
  span(6, F('IR Vibrational Frequency (Hooke’s Law)', '$\\tilde{\\nu} = \\frac{1}{2\\pi c}\\sqrt{\\frac{k}{\\mu}}, \\quad \\mu = \\frac{m_1 m_2}{m_1 + m_2}$', 'Heavier isotope ($^2\\text{D}$ vs $^1\\text{H}$) lowers $\\tilde{\\nu}$: $\\frac{\\tilde{\\nu}_D}{\\tilde{\\nu}_H} = \\sqrt{\\frac{\\mu_H}{\\mu_D}}$')),
  span(6, F('¹H NMR Multiplicity ($n+1$ Rule)', '$\\text{Peaks} = n + 1$', '$n$ = number of chemically equivalent <b>neighboring</b> protons'))
)}
${T(['Substituent on Acetophenone (C=O)', 'Electronic Effect', 'Effect on C=O Bond Order', 'IR $\\tilde{\\nu}_{\\text{C=O}}$ Trend'], [
  ['$-\\text{NO}_2$ (EWG, para)', 'Withdrawing ($-M, -I$)', 'Increases C=O double-bond character', '<b>Highest</b> ($> 1690\\,\\text{cm}^{-1}$)'],
  ['$-\\text{H}$ (unsubstituted)', 'Reference', 'Baseline conjugation', 'Intermediate ($\\approx 1685\\,\\text{cm}^{-1}$)'],
  ['$-\\text{OCH}_3$ / $-\\text{NH}_2$ (EDG, para)', 'Donating ($+M$)', 'Resonance weakens C=O bond', '<b>Lowest</b> ($< 1675\\,\\text{cm}^{-1}$)']
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Beer-Lambert Transmittance (JAM BT 2019 Q42 — NAT)',
  'A $0.1\\%$ (w/v) solution of a protein absorbs $20\\%$ of the incident light. What fraction of light is transmitted if the concentration is increased to $0.4\\%$?',
  'Absorbed $= 20\\% \\Rightarrow$ transmitted fraction at $c_1 = 0.1\\%$ is $T_1 = 1 - 0.20 = 0.80$.<br>Since $A = -\\log_{10} T \\propto c$, when $c_2 = 4 c_1$: $T_2 = (T_1)^4 = (0.80)^4 = 0.4096 \\approx \\mathbf{0.41}$.')}
${ex('2. IR Isotope Shift (JAM BT 2020 Q52 — NAT)',
  'The vibrational frequency of $^1\\text{H}^{35}\\text{Cl}$ is $2990.6\\,\\text{cm}^{-1}$. Assuming equal force constant $k$, find the vibrational frequency of $^2\\text{D}^{35}\\text{Cl}$.',
  '$\\mu_{\\text{HCl}} = \\frac{1 \\times 35}{1 + 35} = 0.9722$, $\\quad \\mu_{\\text{DCl}} = \\frac{2 \\times 35}{2 + 35} = 1.8919$.<br>$\\tilde{\\nu}_{\\text{DCl}} = 2990.6 \\times \\sqrt{\\frac{0.9722}{1.8919}} = 2990.6 \\times 0.7168 \\approx \\mathbf{2144\\,\\text{cm}^{-1}}$.')}
${ex('3. ¹H NMR Signal Count (JAM BT 2024 Q47 — NAT)',
  'How many peaks appear in the ¹H NMR spectrum of methoxymethane ($\\text{CH}_3\\text{OCH}_3$)?',
  'All 6 protons are chemically equivalent by symmetry and have no adjacent protons to couple with. Therefore, they give <b>1 singlet peak</b>. Answer: $\\mathbf{1}$.')}
${ex('4. ¹H NMR Splitting Pattern (JAM BT 2022 Q49 — NAT)',
  'In the ¹H NMR spectrum of ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) at $400\\,\\text{MHz}$, the methyl ($-\\text{CH}_3$) group splits into how many peaks?',
  'The $-\\text{CH}_3$ protons are adjacent to the $-\\text{CH}_2-$ group ($n = 2$ neighboring protons). By the $n+1$ rule: $2 + 1 = \\mathbf{3}$ peaks (a <b>triplet</b>).')}
${ex('5. Quantum Yield Calculation (Standard Photochemistry Archetype)',
  'A sample absorbs $2.0 \\times 10^{-5}\\,\\text{einstein}$ of UV light at $300\\,\\text{nm}$, causing $5.0 \\times 10^{-6}\\,\\text{mol}$ of reactant $A$ to decompose. Find $\\Phi$.',
  '$\\Phi = \\dfrac{\\text{moles of } A \\text{ reacted}}{\\text{einsteins absorbed}} = \\dfrac{5.0 \\times 10^{-6}}{2.0 \\times 10^{-5}} = \\mathbf{0.25}$.')}
${ex('6. Stern-Volmer Quenching Constant (Standard Archetype)',
  'A fluorophore has $\\tau_0 = 5.0\\,\\text{ns}$. With $0.010\\,\\text{M}$ quencher, $I_0/I = 2.0$. Calculate $k_q$.',
  '$I_0/I = 1 + k_q \\tau_0 [Q] \\Rightarrow 2.0 = 1 + k_q (5.0 \\times 10^{-9})(0.010) \\Rightarrow k_q = \\dfrac{1}{5.0 \\times 10^{-11}} = \\mathbf{2.0 \\times 10^{10}\\,\\text{L mol}^{-1}\\,\\text{s}^{-1}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the exam hall', [
  '<b>Beer-Lambert shortcut:</b> $T_{\\text{new}} = T^{c_2/c_1}$. Convert % absorbed to $T = 1 - f_{\\text{abs}}$ first.',
  '<b>Laws:</b> Grothuss-Draper = only absorbed light reacts; Stark-Einstein = 1 photon per primary step ($E = N_A h c/\\lambda$).',
  '<b>Jablonski order:</b> $E(S_2) > E(S_1) > E(T_1) > E(S_0)$; $\\lambda_{\\text{phos}} > \\lambda_{\\text{fluo}} > \\lambda_{\\text{abs}}$.',
  '<b>Stern-Volmer:</b> $I_0/I = 1 + K_{\\text{SV}}[Q]$; dynamic quenching lowers $\\tau$, static quenching leaves $\\tau$ unchanged.',
  '<b>IR & NMR:</b> EWG raises $\\tilde{\\nu}_{\\text{C=O}}$, EDG lowers it; deuterium drops $\\tilde{\\nu}$ by $\\sim 1/\\sqrt{2}$; apply $n+1$ rule carefully.'
])}
{{CTA}}`
