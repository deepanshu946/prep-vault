import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of intermolecular forces, gas laws, ideal gas & Dalton’s law, kinetic theory, real gases (van der Waals, Z, liquefaction), liquid state properties, and a rapid solid-state PYQ bridge.',
  refs: ['NCERT Class 11 Chemistry Ch. 5 (States of Matter)', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'Intermolecular forces, gas laws & graphs, ideal gas equation, Dalton’s law, Graham’s law, KTG & molecular speeds, real gases, van der Waals equation, compressibility factor Z, critical constants, liquefaction, viscosity, surface tension',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '15 tagged (8 gas/real-gas + 7 solid/liquid)'],
  ['Weightage', '1–2 MCQs/year (4–8 marks)'],
  ['Top Focus', 'Boyle’s law graphs, Ideal gas, Dalton’s law, Z & van der Waals a'],
  ['Classic Traps', 'R unit mismatch, T in °C vs K, Z < 1 vs Z > 1, a vs b meaning'],
])}

${MAP('Big-Picture Concept Map — States of Matter', `<svg id="som-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="som-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="118" height="48" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="67" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Intermolecular</text>
  <text x="67" y="55" text-anchor="middle" font-size="10" fill="#1e40af">Forces vs kT</text>

  <line x1="126" y1="44" x2="148" y2="44" stroke="#64748b" stroke-width="1.5" marker-end="url(#som-arr)"/>

  <rect x="150" y="20" width="118" height="48" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="209" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Gas Laws</text>
  <text x="209" y="55" text-anchor="middle" font-size="10" fill="#047857">PV = nRT &amp; Dalton</text>

  <line x1="268" y1="44" x2="290" y2="44" stroke="#64748b" stroke-width="1.5" marker-end="url(#som-arr)"/>

  <rect x="292" y="20" width="118" height="48" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="351" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">KTG &amp; Speeds</text>
  <text x="351" y="55" text-anchor="middle" font-size="10" fill="#b45309">u(mp) &lt; u(avg) &lt; u(rms)</text>

  <line x1="410" y1="44" x2="432" y2="44" stroke="#64748b" stroke-width="1.5" marker-end="url(#som-arr)"/>

  <rect x="434" y="20" width="118" height="48" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="493" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Real Gases</text>
  <text x="493" y="55" text-anchor="middle" font-size="10" fill="#b91c1c">Z, a, b &amp; Critical T</text>

  <line x1="552" y1="44" x2="574" y2="44" stroke="#64748b" stroke-width="1.5" marker-end="url(#som-arr)"/>

  <rect x="576" y="20" width="96" height="48" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="624" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Liquid State</text>
  <text x="624" y="55" text-anchor="middle" font-size="10" fill="#6d28d9">VP, γ, η</text>

  <rect x="92" y="96" width="220" height="42" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="202" y="114" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">Low P, High T → Ideal Limit (Z → 1)</text>
  <text x="202" y="129" text-anchor="middle" font-size="9.5" fill="#475569">Negligible molecular volume &amp; attraction</text>

  <rect x="368" y="96" width="220" height="42" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="478" y="114" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">High P, Low T → Liquefaction</text>
  <text x="478" y="129" text-anchor="middle" font-size="9.5" fill="#475569">Higher van der Waals a ⇒ easier to liquefy</text>

  <line x1="209" y1="68" x2="209" y2="94" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#som-arr)"/>
  <line x1="493" y1="68" x2="493" y2="94" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#som-arr)"/>
</svg>`, 'Competition between intermolecular attractions (pulling molecules together) and thermal energy (pulling them apart) decides whether matter is gas, liquid, or solid.')}

<h3 data-sec="1. Intermolecular Forces & Thermal Energy">1. Intermolecular Forces &amp; Thermal Energy</h3>
${C('Intermolecular forces (van der Waals forces + hydrogen bonding) are weak electrostatic attractions between neutral molecules. They are <strong>much weaker</strong> than covalent/ionic bonds. Their distance dependence ($E \\propto -1/r^n$) determines how quickly they fade with separation.')}

${MATRIX('Types of Intermolecular Forces', ['Force Type', 'Interacting Species', 'Energy vs r', 'Key Examples'], [
  ['<strong>Dispersion (London)</strong>', 'Non-polar ↔ Non-polar', '$E \\propto -1/r^6$', 'He, Ne, $\\text{H}_2$, $\\text{O}_2$, $\\text{CH}_4$, $\\text{CO}_2$, $\\text{Cl}_2$'],
  ['<strong>Dipole–Dipole</strong>', 'Polar ↔ Polar', '$E \\propto -1/r^3$ (stationary)<br>$E \\propto -1/r^6$ (rotating)', 'HCl, $\\text{SO}_2$, $\\text{NH}_3$, $\\text{H}_2\\text{O}$'],
  ['<strong>Dipole–Induced Dipole</strong>', 'Polar ↔ Non-polar', '$E \\propto -1/r^6$', 'HCl + $\\text{O}_2$, $\\text{H}_2\\text{O}$ + Xe'],
  ['<strong>Hydrogen Bonding</strong>', 'H bonded to F, O, or N', '10–100 kJ/mol (strongest IMF)', 'HF, $\\text{H}_2\\text{O}$, $\\text{NH}_3$, alcohols'],
  ['<strong>Ion–Dipole</strong>', 'Ion ↔ Polar molecule', '$E \\propto -1/r^2$', '$\\text{Na}^+$ / $\\text{Cl}^-$ hydrated in $\\text{H}_2\\text{O}$'],
])}

${bento(
  span(6, DEF('Thermal Energy', 'Energy of a body arising from motion of its atoms/molecules; directly proportional to absolute temperature $T$. Higher thermal energy increases molecular randomness and opposes intermolecular forces.')),
  span(6, key('<strong>State transition rule:</strong><br>Gas $\\xrightleftharpoons[\\text{heat}]{\\text{cool / compress}}$ Liquid $\\xrightleftharpoons[\\text{heat}]{\\text{cool}}$ Solid.<br>Intermolecular force strength: <strong>Solid &gt; Liquid &gt; Gas</strong>.<br>Thermal energy: <strong>Gas &gt; Liquid &gt; Solid</strong>.'))
)}

${NCERT('London forces are always attractive and their magnitude depends on the polarisability of the particle. Larger atoms/molecules (more electrons, more surface area) have stronger London forces (e.g. b.p.: $\\text{F}_2 < \\text{Cl}_2 < \\text{Br}_2 < \\text{I}_2$).')}

<h3 data-sec="2. Gas Laws & Graphical Representations">2. Gas Laws &amp; Graphical Representations</h3>
${C('The four classical gas laws fix two of the four state variables $(P, V, n, T)$ and relate the remaining two. <strong>NEET UG loves graphical questions</strong> — especially Boyle’s law isotherms at different temperatures (2021, 2023 PYQs).')}

${T(['Law', 'Constant', 'Relation', 'Linear Graph', 'Curve Shape'], [
  ['<strong>Boyle’s Law</strong>', '$n, T$', '$P \\propto 1/V \\Rightarrow PV = k$', '$P$ vs $1/V$ (line through origin)<br>$PV$ vs $P$ (horizontal line)', '$P$ vs $V$: rectangular hyperbola (isotherm)'],
  ['<strong>Charles’ Law</strong>', '$n, P$', '$V \\propto T \\Rightarrow V/T = k$', '$V$ vs $T$(K) (through origin)<br>$V$ vs $t$(°C) (intercept $-273.15^\\circ$C)', 'Straight line (isobar)'],
  ['<strong>Gay-Lussac’s Law</strong>', '$n, V$', '$P \\propto T \\Rightarrow P/T = k$', '$P$ vs $T$(K) (through origin)', 'Straight line (isochore)'],
  ['<strong>Avogadro’s Law</strong>', '$P, T$', '$V \\propto n \\Rightarrow V/n = k$', '$V$ vs $n$ (through origin)', 'Straight line'],
])}

${MAP('Boyle’s Law Isotherms (P vs V &amp; P vs 1/V) — High-Yield NEET Graph', `<svg id="som-boyle" viewBox="0 0 680 190" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <!-- Left Panel: P vs V -->
  <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">P vs V Isotherms (T₃ &gt; T₂ &gt; T₁)</text>
  <line x1="50" y1="160" x2="300" y2="160" stroke="#334155" stroke-width="1.5"/>
  <line x1="50" y1="160" x2="50" y2="30" stroke="#334155" stroke-width="1.5"/>
  <text x="305" y="164" font-size="11" font-weight="600" fill="#334155">V</text>
  <text x="42" y="34" text-anchor="end" font-size="11" font-weight="600" fill="#334155">P</text>
  <!-- Hyperbolas -->
  <path d="M 65 100 Q 100 135 280 152" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="242" y="143" font-size="10.5" font-weight="700" fill="#2563eb">T₁</text>
  <path d="M 75 68 Q 115 118 280 138" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="242" y="128" font-size="10.5" font-weight="700" fill="#059669">T₂</text>
  <path d="M 90 42 Q 135 100 280 120" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="242" y="108" font-size="10.5" font-weight="700" fill="#dc2626">T₃</text>
  <text x="165" y="180" text-anchor="middle" font-size="9.5" fill="#64748b">Higher T shifts hyperbola away from origin</text>

  <!-- Right Panel: P vs 1/V -->
  <text x="515" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">P vs 1/V Straight Lines (Slope = nRT)</text>
  <line x1="390" y1="160" x2="640" y2="160" stroke="#334155" stroke-width="1.5"/>
  <line x1="390" y1="160" x2="390" y2="30" stroke="#334155" stroke-width="1.5"/>
  <text x="646" y="164" font-size="11" font-weight="600" fill="#334155">1/V</text>
  <text x="382" y="34" text-anchor="end" font-size="11" font-weight="600" fill="#334155">P</text>
  <!-- Lines through origin -->
  <line x1="390" y1="160" x2="610" y2="112" stroke="#3b82f6" stroke-width="2"/>
  <text x="615" y="114" font-size="10.5" font-weight="700" fill="#2563eb">T₁</text>
  <line x1="390" y1="160" x2="590" y2="75" stroke="#10b981" stroke-width="2"/>
  <text x="595" y="77" font-size="10.5" font-weight="700" fill="#059669">T₂</text>
  <line x1="390" y1="160" x2="545" y2="38" stroke="#ef4444" stroke-width="2"/>
  <text x="550" y="42" font-size="10.5" font-weight="700" fill="#dc2626">T₃</text>
  <text x="515" y="180" text-anchor="middle" font-size="9.5" fill="#64748b">Higher T ⇒ steeper slope (T₃ &gt; T₂ &gt; T₁)</text>
</svg>`, 'For constant n, slope of P vs 1/V is nRT. For Charles’ law V vs T, slope is nR/P, so lower pressure P gives a steeper isobar!')}

${MAP('Charles’ Law Isobars (V vs t in °C) — Extrapolation to Absolute Zero', `<svg id="som-charles" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <line x1="60" y1="125" x2="620" y2="125" stroke="#334155" stroke-width="1.5"/>
  <line x1="360" y1="132" x2="360" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="628" y="129" font-size="10.5" font-weight="600" fill="#334155">t (°C)</text>
  <text x="352" y="25" text-anchor="end" font-size="10.5" font-weight="600" fill="#334155">V</text>
  <circle cx="110" cy="125" r="4" fill="#dc2626"/>
  <text x="110" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">−273.15 °C (0 K)</text>
  <text x="360" y="142" text-anchor="middle" font-size="10" fill="#475569">0 °C</text>
  <!-- Isobars meeting at -273.15 C -->
  <line x1="110" y1="125" x2="560" y2="28" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="360" y1="71" x2="560" y2="28" stroke="#ef4444" stroke-width="2"/>
  <text x="565" y="32" font-size="10" font-weight="700" fill="#dc2626">P₁ (lowest)</text>
  <line x1="110" y1="125" x2="575" y2="60" stroke="#10b981" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="360" y1="90" x2="575" y2="60" stroke="#10b981" stroke-width="2"/>
  <text x="580" y="64" font-size="10" font-weight="700" fill="#059669">P₂</text>
  <line x1="110" y1="125" x2="590" y2="92" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="360" y1="108" x2="590" y2="92" stroke="#3b82f6" stroke-width="2"/>
  <text x="595" y="96" font-size="10" font-weight="700" fill="#2563eb">P₃ (highest)</text>
  <text x="235" y="55" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">P₁ &lt; P₂ &lt; P₃</text>
</svg>`, 'All Charles’ law isobars extrapolate linearly to V = 0 at −273.15 °C (absolute zero). Slope ∝ 1/P, so P₁ &lt; P₂ &lt; P₃.')}

<h3 data-sec="3. Ideal Gas Equation, Dalton's Law & Graham's Law">3. Ideal Gas Equation, Dalton’s Law &amp; Graham’s Law</h3>
${bento(
  span(6, F('Ideal Gas Equation', '$PV = nRT = \\frac{m}{M}RT$', 'Combined form of Boyle, Charles, Avogadro')),
  span(6, F('Density &amp; Molar Mass', '$d = \\frac{PM}{RT} \\quad \\Rightarrow \\quad M = \\frac{dRT}{P}$', 'At fixed $P, T$: $d \\propto M$')),
  span(6, F('Combined Gas Law', '$\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$', 'For fixed moles $n$; $T$ always in Kelvin')),
  span(6, F('Dalton’s Law of Partial Pressure', '$P_{\\text{total}} = P_1 + P_2 + P_3 + \\cdots$', 'Non-reacting gases at constant $T, V$')),
  span(6, F('Partial Pressure &amp; Mole Fraction', '$P_i = x_i P_{\\text{total}}, \\quad x_i = \\frac{n_i}{n_{\\text{total}}}$', '$\\sum x_i = 1$')),
  span(6, F('Aqueous Tension Correction', '$P_{\\text{dry gas}} = P_{\\text{total}} - P_{\\text{H}_2\\text{O}}$', 'Gas collected over water'))
)}

${T(['Unit System', 'Value of $R$', 'Use When $P, V$ Are In'], [
  ['SI (Energy)', '$8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$', '$P$ in Pa, $V$ in $\\text{m}^3$ (or energy in J)'],
  ['atm–L', '$0.0821\\text{ L atm K}^{-1}\\text{ mol}^{-1}$', '$P$ in atm, $V$ in L'],
  ['bar–L', '$0.08314\\text{ L bar K}^{-1}\\text{ mol}^{-1}$', '$P$ in bar, $V$ in L (used in NEET 2022!)'],
  ['Calories', '$1.987 \\approx 2\\text{ cal K}^{-1}\\text{ mol}^{-1}$', 'Thermochemistry in cal'],
])}

${bento(
  span(12, F('Graham’s Law of Diffusion / Effusion (at constant $P, T$)', '$\\frac{r_1}{r_2} = \\sqrt{\\frac{d_2}{d_1}} = \\sqrt{\\frac{M_2}{M_1}} = \\frac{t_2}{t_1}$', 'Rate $r = V/t$. If pressures differ: $r_1/r_2 = (P_1/P_2)\\sqrt{M_2/M_1}$.'))
)}

${trap('<strong>NEET 2022 Dalton’s Law trap:</strong> $P_i = x_i P_{\\text{total}}$ is correct, and $P_{\\text{total}} = n_{\\text{total}} \\frac{RT}{V}$ is correct. Watch out for wrong forms like $P_1 = x_1^2 P_{\\text{total}}$ or $P = n_1 + n_2 + n_3$ (missing $RT/V$). Also remember <strong>$1\\text{ bar} = 10^5\\text{ Pa} = 0.987\\text{ atm}$</strong>.')}

<h3 data-sec="4. Kinetic Theory of Gases & Molecular Speeds">4. Kinetic Theory of Gases &amp; Molecular Speeds</h3>
${C('The Kinetic Molecular Theory (KTG) explains macroscopic gas laws from microscopic motion. Two key assumptions break down for real gases at high $P$ and low $T$: <strong>(i) negligible volume of gas molecules</strong> compared to container volume, and <strong>(ii) zero intermolecular attractions</strong> between gas molecules.')}

${bento(
  span(6, F('KTG Pressure Equation', '$PV = \\frac{1}{3}mNu_{\\text{rms}}^2 = \\frac{1}{3}M_{\\text{total}}u_{\\text{rms}}^2$', 'Links microscopic speed to pressure')),
  span(6, F('Average Kinetic Energy', '$KE_{\\text{avg}} = \\frac{3}{2}nRT \\quad (\\text{per mol: } \\frac{3}{2}RT)$', 'Per molecule: $\\frac{3}{2}k_BT$; depends only on $T$')),
  span(4, F('Most Probable ($u_{\\text{mp}}$)', '$\\sqrt{\\frac{2RT}{M}}$', 'Peak of M–B curve')),
  span(4, F('Average ($u_{\\text{avg}}$)', '$\\sqrt{\\frac{8RT}{\\pi M}}$', 'Mean speed of all molecules')),
  span(4, F('Root Mean Square ($u_{\\text{rms}}$)', '$\\sqrt{\\frac{3RT}{M}}$', 'Used in $KE$ formula'))
)}

${key('<strong>Speed Ratio (always in this order):</strong><br>$u_{\\text{mp}} : u_{\\text{avg}} : u_{\\text{rms}} = \\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3} = 1 : 1.128 : 1.224$<br>So <strong>$u_{\\text{mp}} &lt; u_{\\text{avg}} &lt; u_{\\text{rms}}$</strong> at every temperature. Remember to put molar mass $M$ in <strong>kg/mol</strong> when using $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$.')}

${MAP('Maxwell–Boltzmann Molecular Speed Distribution', `<svg id="som-mb" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <line x1="60" y1="150" x2="630" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="150" x2="60" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="636" y="154" font-size="10.5" font-weight="600" fill="#334155">Speed (u)</text>
  <text x="48" y="25" text-anchor="end" font-size="10" font-weight="600" fill="#334155">Fraction</text>
  <text x="48" y="37" text-anchor="end" font-size="10" font-weight="600" fill="#334155">ΔN/N</text>

  <!-- T1 curve (taller, narrower, peak left) -->
  <path d="M 60 150 Q 120 140 165 55 Q 205 -15 260 65 Q 320 135 500 149" fill="#3b82f6" fill-opacity="0.10" stroke="#2563eb" stroke-width="2.2"/>
  <text x="200" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">T₁ (lower T)</text>

  <!-- T2 curve (flatter, broader, peak right) -->
  <path d="M 60 150 Q 150 145 225 90 Q 300 40 385 95 Q 465 138 610 149" fill="#ef4444" fill-opacity="0.08" stroke="#dc2626" stroke-width="2.2"/>
  <text x="335" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">T₂ (higher T)</text>

  <!-- Markers on T1 -->
  <line x1="200" y1="38" x2="200" y2="150" stroke="#2563eb" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="200" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">u(mp)</text>
  <line x1="226" y1="44" x2="226" y2="150" stroke="#059669" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="232" y="177" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">u(avg)</text>
  <line x1="248" y1="54" x2="248" y2="150" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="268" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed">u(rms)</text>

  <text x="515" y="45" text-anchor="middle" font-size="9.5" fill="#475569">Total area under both</text>
  <text x="515" y="59" text-anchor="middle" font-size="9.5" fill="#475569">curves = 1 (same N)</text>
  <text x="515" y="77" text-anchor="middle" font-size="9.5" fill="#64748b">Higher T or lower M ⇒</text>
  <text x="515" y="91" text-anchor="middle" font-size="9.5" fill="#64748b">flatter curve, peak shifts right</text>
</svg>`, 'At higher T (or smaller molar mass M), the peak drops and shifts to higher speed while the total area remains constant.')}

<h3 data-sec="5. Real Gases, van der Waals Equation & Liquefaction">5. Real Gases, van der Waals Equation &amp; Liquefaction</h3>
${C('Real gases obey $PV = nRT$ only at <strong>low pressure</strong> and <strong>high temperature</strong>. Deviation from ideal behaviour is measured by the compressibility factor $Z$.')}

${bento(
  span(12, F('van der Waals Equation (for $n$ moles)', '$\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$', '$a$ = intermolecular attraction correction ($\\text{atm L}^2\\text{ mol}^{-2}$); $b$ = excluded volume ($\\text{L mol}^{-1}$, $b = 4 \\times V_{\\text{molecule}}$)')),
  span(6, F('Compressibility Factor ($Z$)', '$Z = \\frac{PV}{nRT} = \\frac{V_{\\text{real}}}{V_{\\text{ideal}}}$', 'Ideal gas: $Z = 1$ at all $P, T$')),
  span(6, F('Boyle Temperature ($T_B$)', '$T_B = \\frac{a}{Rb}$', 'Temperature where real gas obeys Boyle’s law over an appreciable $P$ range'))
)}

${T(['Condition', '$Z$ Value', 'Dominant Effect', 'Physical Meaning'], [
  ['Ideal gas', '$Z = 1$', 'Balanced / none', '$V_{\\text{real}} = V_{\\text{ideal}}$'],
  ['Moderate $P$ (most gases)', '$Z < 1$', '<strong>Attractions ($a$) dominate</strong>', 'Negative deviation; gas is <strong>more compressible</strong> than ideal'],
  ['Very high $P$ (and $\\text{H}_2$, He at 273 K)', '$Z > 1$', '<strong>Repulsions ($b$) dominate</strong>', 'Positive deviation; gas is <strong>less compressible</strong> than ideal'],
])}

${MAP('Compressibility Factor Z vs P for Real Gases (at ~273 K)', `<svg id="som-z" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <line x1="65" y1="155" x2="625" y2="155" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="155" x2="65" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="632" y="159" font-size="10.5" font-weight="600" fill="#334155">P</text>
  <text x="54" y="26" text-anchor="end" font-size="10.5" font-weight="600" fill="#334155">Z</text>

  <!-- Z = 1 ideal line -->
  <line x1="65" y1="90" x2="620" y2="90" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="56" y="94" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e293b">1.0</text>
  <text x="605" y="83" text-anchor="end" font-size="9.5" fill="#475569">Ideal gas (Z = 1)</text>

  <!-- H2 and He (always Z > 1) -->
  <path d="M 65 90 Q 250 68 580 30" fill="none" stroke="#8b5cf6" stroke-width="2"/>
  <text x="480" y="34" font-size="10" font-weight="700" fill="#6d28d9">H₂, He (Z &gt; 1 always)</text>

  <!-- N2 -->
  <path d="M 65 90 Q 150 102 250 88 Q 410 66 580 42" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="585" y="45" font-size="10" font-weight="700" fill="#2563eb">N₂</text>

  <!-- CH4 -->
  <path d="M 65 90 Q 160 128 280 96 Q 430 62 580 56" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="585" y="60" font-size="10" font-weight="700" fill="#059669">CH₄</text>

  <!-- CO2 (deepest dip) -->
  <path d="M 65 90 Q 170 150 320 112 Q 460 76 580 70" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <text x="215" y="143" font-size="10" font-weight="700" fill="#dc2626">CO₂ (deep dip, large a)</text>

  <text x="65" y="172" font-size="9.5" fill="#64748b">At P → 0, all real gases converge to Z = 1</text>
  <text x="520" y="172" text-anchor="middle" font-size="9.5" fill="#dc2626">Dip below 1: attractive force (a) dominates</text>
</svg>`, 'Low pressure: Z ≈ 1. Moderate pressure: Z &lt; 1 (attractions win, e.g., CO₂, NH₃). High pressure: Z &gt; 1 (volume b wins).')}

${bento(
  span(4, F('Critical Temperature ($T_c$)', '$T_c = \\frac{8a}{27Rb}$', 'Max $T$ at which liquefaction is possible')),
  span(4, F('Critical Pressure ($P_c$)', '$P_c = \\frac{a}{27b^2}$', 'Min $P$ to liquefy at $T_c$')),
  span(4, F('Critical Volume ($V_c$)', '$V_c = 3b$', 'Molar volume at critical point; $Z_c = \\frac{P_c V_c}{RT_c} = \\frac{3}{8}$'))
)}

${MAP('Andrew’s Isotherms of CO₂ (Liquefaction &amp; Critical Point)', `<svg id="som-andrew" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <line x1="65" y1="155" x2="620" y2="155" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="155" x2="65" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="628" y="159" font-size="10.5" font-weight="600" fill="#334155">V</text>
  <text x="54" y="26" text-anchor="end" font-size="10.5" font-weight="600" fill="#334155">P</text>

  <!-- Two-phase dome -->
  <path d="M 155 150 Q 250 40 355 150" fill="#eff6ff" fill-opacity="0.7" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="255" y="138" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">Liquid + Gas</text>

  <!-- Below Tc isotherm (e.g., 21.5 C) -->
  <path d="M 135 28 L 160 112 L 325 112 Q 400 130 560 144" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="565" y="147" font-size="9.5" font-weight="700" fill="#2563eb">T &lt; Tᶜ (21.5 °C)</text>
  <text x="242" y="106" text-anchor="middle" font-size="9" font-weight="600" fill="#1e40af">constant P (condensation)</text>

  <!-- Critical isotherm Tc = 30.98 C -->
  <path d="M 155 28 Q 190 78 253 78 Q 335 78 560 120" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <circle cx="253" cy="78" r="4.5" fill="#dc2626"/>
  <text x="253" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Critical Point (30.98 °C, 73 atm)</text>
  <text x="565" y="123" font-size="9.5" font-weight="700" fill="#dc2626">Tᶜ = 30.98 °C</text>

  <!-- Above Tc isotherm (50 C) -->
  <path d="M 195 28 Q 280 72 560 95" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="565" y="98" font-size="9.5" font-weight="700" fill="#059669">T &gt; Tᶜ (gas only)</text>
</svg>`, 'Above Tᶜ (30.98 °C for CO₂), the gas cannot be liquefied by pressure alone regardless of how high P is.')}

${key('<strong>Liquefaction rule (NEET 2018 PYQ):</strong> Higher van der Waals constant $a$ $\\Rightarrow$ stronger intermolecular attraction $\\Rightarrow$ higher critical temperature $T_c$ $\\Rightarrow$ <strong>easier to liquefy</strong>. Example: $\\text{NH}_3 (4.17) &gt; \\text{CO}_2 (3.59) &gt; \\text{O}_2 (1.36) &gt; \\text{H}_2 (0.244)$ — so $\\text{NH}_3$ is most easily liquefied.')}

<h3 data-sec="6. Liquid State: Vapour Pressure, Surface Tension & Viscosity">6. Liquid State: Vapour Pressure, Surface Tension &amp; Viscosity</h3>
${T(['Property', 'Definition / Formula', 'Effect of Temperature', 'Effect of IMF'], [
  ['<strong>Vapour Pressure</strong>', 'Equilibrium pressure of vapour above a liquid in a closed vessel', '<strong>Increases</strong> with $T$ (Clausius–Clapeyron)', 'Stronger IMF ⇒ <strong>lower</strong> vapour pressure'],
  ['<strong>Surface Tension ($\\gamma$)</strong>', 'Force per unit length acting perpendicular to a line on the liquid surface (units: $\\text{N m}^{-1}$ or $\\text{J m}^{-2}$)', '<strong>Decreases</strong> with $T$ (zero at $T_c$)', 'Stronger IMF ⇒ <strong>higher</strong> $\\gamma$ (water drops spherical)'],
  ['<strong>Viscosity ($\\eta$)</strong>', 'Internal resistance to flow; $F = \\eta A \\frac{dv}{dx}$ (SI: $\\text{Pa}\\cdot\\text{s}$; CGS: poise)', '<strong>Decreases</strong> with $T$', 'Stronger IMF / H-bonding ⇒ <strong>higher</strong> $\\eta$ (glycerol &gt; water)'],
])}

${NCERT('<strong>Boiling point</strong> is the temperature at which the vapour pressure of a liquid equals the external atmospheric pressure. At 1 atm it is the <em>normal boiling point</em>; at 1 bar it is the <em>standard boiling point</em> (for water: 100 °C vs 99.6 °C).')}

<h3 data-sec="7. Solid State Rapid PYQ Bridge (NEET 2018–2022)">7. Solid State Rapid PYQ Bridge (NEET 2018–2022)</h3>
${C('Several NEET UG PYQs tagged under <em>liquids-solids</em> test core solid-state formulas. Keep these four facts ready:')}
${T(['Topic', 'High-Yield Formula / Fact', 'NEET PYQ Anchor'], [
  ['<strong>Bravais Lattices</strong>', '14 lattices total; <strong>3 body-centred</strong> (cubic, tetragonal, orthorhombic)', 'NEET 2021'],
  ['<strong>BCC / FCC Edge–Radius</strong>', 'BCC: $4r = \\sqrt{3}a$, $Z = 2$ &nbsp;|&nbsp; FCC: $4r = \\sqrt{2}a$, $Z = 4$', 'NEET 2020 ($r = \\frac{\\sqrt{3}}{4}a$)'],
  ['<strong>Voids in HCP / CCP</strong>', 'If atoms = $N$: <strong>Octahedral voids = $N$</strong>, <strong>Tetrahedral voids = $2N$</strong>. For HCP ($N = 6$): 6 octahedral, 12 tetrahedral', 'NEET 2019, 2021'],
  ['<strong>Density &amp; Defects</strong>', '$d = \\frac{Z M}{N_A a^3}$. <strong>Frenkel defect:</strong> cation dislocated to interstitial site (density unchanged, electrically neutral). <strong>Schottky:</strong> equal cations &amp; anions missing (density decreases).', 'NEET 2018, 2022'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Ideal Gas Law in Bar (NEET 2022)',
  'A 10.0 L flask contains 64 g of $\\text{O}_2$ at $27^\\circ$C. Assuming ideal behaviour, find the pressure in bar. ($R = 0.0831\\text{ L bar K}^{-1}\\text{ mol}^{-1}$)',
  'Moles of $\\text{O}_2$: $n = \\frac{64}{32} = 2\\text{ mol}$. Temperature: $T = 27 + 273 = 300\\text{ K}$.<br>$P = \\frac{nRT}{V} = \\frac{2 \\times 0.0831 \\times 300}{10.0} = \\mathbf{4.986\\text{ bar}} \\approx \\mathbf{4.9\\text{ bar}}$.')}

${ex('2. Total Pressure of Gas Mixture — Dalton’s Law (NEET 2021)',
  'Find the total pressure (in atm) of a mixture of 4 g $\\text{O}_2$ and 2 g $\\text{H}_2$ in a 1 L vessel at $0^\\circ$C. ($R = 0.082\\text{ L atm mol}^{-1}\\text{ K}^{-1}$)',
  '$n_{\\text{O}_2} = \\frac{4}{32} = 0.125\\text{ mol}$, $n_{\\text{H}_2} = \\frac{2}{2} = 1\\text{ mol}$.<br>$n_{\\text{total}} = 1.125\\text{ mol}$. $T = 273\\text{ K}$.<br>$P_{\\text{total}} = \\frac{n_{\\text{total}} RT}{V} = \\frac{1.125 \\times 0.082 \\times 273}{1} = \\mathbf{25.18\\text{ atm}}$.')}

${ex('3. Compressibility Factor Z (NEET 2019)',
  'A gas at 350 K and 15 bar has molar volume 20% smaller than that of an ideal gas under the same conditions. Find $Z$ and the dominant force.',
  '$V_{\\text{real}} = (1 - 0.20)V_{\\text{ideal}} = 0.80 V_{\\text{ideal}} \\Rightarrow Z = \\frac{V_{\\text{real}}}{V_{\\text{ideal}}} = \\mathbf{0.8}$.<br>Since $Z &lt; 1$, <strong>attractive forces are dominant</strong> (gas is more compressible than ideal).')}

${ex('4. Ease of Liquefaction from van der Waals Constant a (NEET 2018)',
  'Given van der Waals constant $a$ for $\\text{NH}_3, \\text{H}_2, \\text{O}_2, \\text{CO}_2$ are $4.17, 0.244, 1.36, 3.59$ respectively. Which gas is most easily liquefied?',
  'Higher $a$ means stronger intermolecular attraction and higher critical temperature $T_c$.<br>Since $4.17$ is the largest value, <strong>$\\text{NH}_3$</strong> is most easily liquefied.')}

${ex('5. BCC Atomic Radius (NEET 2020)',
  'An element has a body-centred cubic (bcc) structure with cell edge $a = 288\\text{ pm}$. Calculate its atomic radius.',
  'In bcc, atoms touch along the body diagonal: $4r = \\sqrt{3}a$.<br>$r = \\frac{\\sqrt{3}}{4} \\times 288\\text{ pm} = 1.732 \\times 72 = \\mathbf{124.7\\text{ pm}}$.')}

${ex('6. Formula from HCP Lattice &amp; Octahedral Voids (NEET 2019)',
  'Anions A form an hcp lattice and cations C occupy 75% of the octahedral voids. What is the formula of the compound?',
  'Number of A = $N \\Rightarrow$ octahedral voids = $N$.<br>Number of C = $0.75 N = \\frac{3}{4}N$.<br>Ratio $\\text{C} : \\text{A} = \\frac{3}{4} : 1 = 3 : 4 \\Rightarrow$ formula is <strong>$\\text{C}_3\\text{A}_4$</strong>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Always convert $T$ to <strong>Kelvin</strong> ($t^\\circ\\text{C} + 273.15$) before using any gas law.',
  'Match $R$ to pressure/volume units: $0.0821$ (L atm), $0.08314$ (L bar), $8.314$ (SI: J, Pa, $\\text{m}^3$).',
  'Boyle’s law: $P$ vs $V$ hyperbola moves away from origin as $T$ increases; $P$ vs $1/V$ slope increases with $T$.',
  'Charles’ law: $V$ vs $t(^\\circ\\text{C})$ intercepts at $-273.15^\\circ\\text{C}$; lower $P$ gives a steeper isobar.',
  'Molecular speeds: $u_{\\text{mp}} &lt; u_{\\text{avg}} &lt; u_{\\text{rms}}$ in the ratio $\\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3}$.',
  'Real gases: $Z &lt; 1$ means attractive forces ($a$) dominate; $Z &gt; 1$ means repulsive forces ($b$) dominate.',
  'van der Waals $a$ measures intermolecular attraction; higher $a \\Rightarrow$ higher $T_c \\Rightarrow$ easier to liquefy.',
  'Surface tension ($\\gamma$) and viscosity ($\\eta$) both decrease with rising temperature; vapour pressure increases.',
])}
{{CTA}}`
