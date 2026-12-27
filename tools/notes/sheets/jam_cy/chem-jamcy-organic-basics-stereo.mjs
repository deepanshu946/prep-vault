import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Chemistry revision of stereochemistry, conformational analysis, polarimetry, electronic effects, aromaticity, and acidity/basicity.',
  refs: ['Clayden, Greeves & Warren — Organic Chemistry', 'Eliel & Wilen — Stereochemistry of Organic Compounds', 'IIT JAM CY Official PYQs (2016–2026)'],
  scope: 'Chirality, CIP R/S & E/Z, axial & planar chirality (allenes/biphenyls), symmetry elements, enantiomers/diastereomers/meso, optical activity & ee%, ethane/butane/cyclohexane conformations & A-values, inductive/resonance/hyperconjugation/aromaticity (Hückel 4n+2), acidity & basicity',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '39 tagged (2016–2026) — 15 MCQ, 5 MSQ, 19 NAT'],
  ['Weightage', 'Optical isomerism 23 · Electronic/steric 10 · Conformations 6'],
  ['Focus', 'Polarimetry NATs, stereoisomer counts, symmetry (σ, i, Sₙ), chair flips, pKₐ order'],
  ['Traps', 'dl vs mL in [α] formula; cis-1,2 chair flip to enantiomer; meso subtraction; steric inhibition of resonance'],
])}

${MAP('Big-Picture Concept Map — Organic Basics & Stereochemistry', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="jost-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="52" width="118" height="50" rx="8" fill="#0f172a"/>
  <text x="67" y="73" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Organic Basics</text>
  <text x="67" y="90" text-anchor="middle" fill="#cbd5e1" font-size="9.5">&amp; Stereochemistry</text>

  <line x1="126" y1="67" x2="170" y2="30" stroke="#475569" stroke-width="1.4" marker-end="url(#jost-arr)"/>
  <line x1="126" y1="77" x2="170" y2="77" stroke="#475569" stroke-width="1.4" marker-end="url(#jost-arr)"/>
  <line x1="126" y1="87" x2="170" y2="124" stroke="#475569" stroke-width="1.4" marker-end="url(#jost-arr)"/>

  <rect x="174" y="8" width="146" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="247" y="27" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">1. Optical Isomerism</text>
  <text x="247" y="42" text-anchor="middle" fill="#1d4ed8" font-size="9">Chirality · R/S · E/Z · [α] &amp; ee</text>

  <rect x="174" y="56" width="146" height="44" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="247" y="75" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">2. Conformations</text>
  <text x="247" y="90" text-anchor="middle" fill="#15803d" font-size="9">Ethane · Butane · Chairs · A-val</text>

  <rect x="174" y="104" width="146" height="44" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="247" y="123" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="700">3. Electronic Effects</text>
  <text x="247" y="138" text-anchor="middle" fill="#a16207" font-size="9">I · R · H · Aromaticity · pKa</text>

  <line x1="320" y1="30" x2="365" y2="30" stroke="#475569" stroke-width="1.3" marker-end="url(#jost-arr)"/>
  <line x1="320" y1="78" x2="365" y2="78" stroke="#475569" stroke-width="1.3" marker-end="url(#jost-arr)"/>
  <line x1="320" y1="126" x2="365" y2="126" stroke="#475569" stroke-width="1.3" marker-end="url(#jost-arr)"/>

  <rect x="369" y="8" width="145" height="44" rx="7" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="441" y="27" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600">Symmetry: σ, i, Sₙ</text>
  <text x="441" y="42" text-anchor="middle" fill="#475569" font-size="9">Allenes · Biphenyls · Meso</text>

  <rect x="369" y="56" width="145" height="44" rx="7" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="441" y="75" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600">Chair Flip &amp; Strain</text>
  <text x="441" y="90" text-anchor="middle" fill="#475569" font-size="9">1,3-diaxial · cis/trans</text>

  <rect x="369" y="104" width="145" height="44" rx="7" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="441" y="123" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600">Hückel 4n+2 &amp; SIR</text>
  <text x="441" y="138" text-anchor="middle" fill="#475569" font-size="9">Ortho effect · Acid/Base</text>

  <line x1="514" y1="30" x2="548" y2="55" stroke="#475569" stroke-width="1.2" marker-end="url(#jost-arr)"/>
  <line x1="514" y1="78" x2="548" y2="78" stroke="#475569" stroke-width="1.2" marker-end="url(#jost-arr)"/>
  <line x1="514" y1="126" x2="548" y2="100" stroke="#475569" stroke-width="1.2" marker-end="url(#jost-arr)"/>

  <rect x="552" y="42" width="120" height="72" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="612" y="65" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">High-Yield NAT</text>
  <text x="612" y="81" text-anchor="middle" fill="#b91c1c" font-size="9">α = [α]·l·c</text>
  <text x="612" y="95" text-anchor="middle" fill="#b91c1c" font-size="9">ee% &amp; isomer</text>
  <text x="612" y="108" text-anchor="middle" fill="#b91c1c" font-size="9">counting</text>
</svg>
`, 'JAM CY allocates 23 of 39 PYQs to optical isomerism, with polarimetry NATs and stereoisomer counting as top repeaters.')}

<h3 data-sec="1. Chirality, Symmetry & Stereoisomerism">1. Chirality, Symmetry &amp; Stereoisomerism</h3>
${C('A molecule is <strong>chiral</strong> if and only if it is <em>non-superimposable on its mirror image</em>. The exact group-theoretical criterion is the absence of any <strong>improper rotation axis</strong> $S_n$. Because $S_1 \\equiv \\sigma$ (plane of symmetry) and $S_2 \\equiv i$ (center of inversion), checking for $\\sigma$, $i$, and higher $S_n$ (e.g. $S_4$) is both necessary and sufficient. Note that a chiral molecule <em>may</em> possess a proper rotation axis $C_n$ ($n \\ge 2$); such molecules are chiral yet <em>dissymmetric</em> (not asymmetric).')}

${bento(
  span(6, F('Enantiomers', 'Non-superimposable mirror images', 'Identical mp, bp, NMR, solubility; opposite [α]')),
  span(6, F('Diastereomers', 'Non-mirror-image stereoisomers', 'Different physical, spectral &amp; chemical properties')),
  span(6, F('Meso compound', 'Has ≥2 stereocenters + σ or i', 'Achiral, optically inactive; internally compensated')),
  span(6, F('Racemic mixture (±)', '50:50 mixture of enantiomers', 'Optically inactive; externally compensated (ee = 0%)')),
)}

<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="20" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Symmetry &amp; Stereoisomer Relationship Decision Tree</text>

  <rect x="240" y="30" width="200" height="30" rx="6" fill="#1e293b"/>
  <text x="340" y="49" text-anchor="middle" fill="#fff" font-size="10" font-weight="600">Same molecular formula?</text>

  <line x1="290" y1="60" x2="150" y2="85" stroke="#475569" stroke-width="1.2"/>
  <text x="195" y="72" fill="#dc2626" font-size="9" font-weight="700">No</text>
  <rect x="75" y="85" width="150" height="28" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="150" y="103" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="600">Not isomers</text>

  <line x1="390" y1="60" x2="450" y2="85" stroke="#475569" stroke-width="1.2"/>
  <text x="435" y="72" fill="#16a34a" font-size="9" font-weight="700">Yes</text>
  <rect x="355" y="85" width="190" height="28" rx="6" fill="#eff6ff" stroke="#2563eb"/>
  <text x="450" y="103" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">Same connectivity? (No → Constitutional)</text>

  <line x1="400" y1="113" x2="210" y2="140" stroke="#475569" stroke-width="1.2"/>
  <text x="275" y="127" fill="#16a34a" font-size="9" font-weight="700">Has σ, i, or Sₙ</text>
  <rect x="75" y="140" width="270" height="32" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="210" y="159" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700">ACHIRAL (Identical / Meso / Racemic pair)</text>

  <line x1="500" y1="113" x2="520" y2="140" stroke="#475569" stroke-width="1.2"/>
  <text x="530" y="127" fill="#7c3aed" font-size="9" font-weight="700">No σ, i, Sₙ</text>
  <rect x="370" y="140" width="260" height="32" rx="6" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="500" y="159" text-anchor="middle" fill="#4c1d95" font-size="9.5" font-weight="700">CHIRAL (Mirror: Enantiomer | Else: Diastereomer)</text>
</svg>

${T(['Molecular System', 'Total Stereoisomers', 'Optically Active', 'Meso Forms'], [
  ['Unsymmetrical, $n$ chiral centers', '$2^n$', '$2^n$', '0'],
  ['Symmetrical, $n$ even (e.g. tartaric acid, $n=2$)', '$2^{n-1} + 2^{(n/2)-1}$', '$2^{n-1}$', '$2^{(n/2)-1}$'],
  ['Symmetrical, $n$ odd (e.g. 2,3,4-pentanetriol, $n=3$)', '$2^{n-1}$', '$2^{n-1} - 2^{(n-1)/2}$', '$2^{(n-1)/2}$'],
  ['Restricted C=C + chiral centers ($m$ total units)', 'Check symmetry carefully', 'Subtract meso pairs', 'Draw &amp; verify $\\sigma, i$'],
])}

${key('A molecule with $S_4$ symmetry (like <em>trans</em>-1,3-dimethylcyclobutane derivatives or specific spiro/allene isomers) is <strong>achiral</strong> even if it has neither $\\sigma$ nor $i$! Always check $S_4$ in JAM CY symmetry MCQs.')}
${trap('In <code>jam_cy-2026-q17</code>, you are asked for molecules that possess $\\sigma$ as the <strong>ONLY</strong> element of symmetry. If a molecule also has a $C_2$ axis or an inversion center $i$, exclude it immediately.')}

<h3 data-sec="2. CIP Rules (R/S, E/Z) & Axial/Planar Chirality">2. CIP Rules (R/S, E/Z) &amp; Axial/Planar Chirality</h3>
${STEPS('Cahn–Ingold–Prelog (CIP) Priority &amp; R/S Assignment', [
  'Assign priorities <strong>1 &gt; 2 &gt; 3 &gt; 4</strong> by highest <strong>atomic number (Z)</strong> of the atom directly attached to the stereocenter (isotopes: higher mass wins, e.g. T &gt; D &gt; H).',
  'If tied, move outward sphere-by-sphere along the highest-Z path until the first point of difference. Do <strong>not</strong> sum atomic numbers.',
  'Expand multiple bonds into duplicate phantom atoms: C=O counts as C(O,O); C≡N counts as C(N,N,N).',
  'View down the C–(4) bond (lowest priority away / on dash): <strong>1 → 2 → 3 clockwise = R</strong>; <strong>counter-clockwise = S</strong>.',
  '<strong>Shortcut (Fischer / 3D):</strong> If group (4) is on a <em>wedge</em> (or horizontal bond in Fischer), determine the apparent direction and <strong>reverse it</strong>.',
])}

${C('<strong>E/Z Nomenclature (Alkenes &amp; Oximes):</strong> Compare the two substituents on each $sp^2$ carbon independently using CIP rules. Higher-priority groups on the <strong>same side</strong> = <strong>Z</strong> (<em>zusammen</em>); on <strong>opposite sides</strong> = <strong>E</strong> (<em>entgegen</em>). For axial chirality (allenes, alkylidenecycloalkanes, biphenyls), view down the chiral axis: assign <strong>front pair (1 &gt; 2)</strong> and <strong>back pair (3 &gt; 4)</strong>. The front pair always has higher priority than the back pair. Trace 1 → 2 → 3: clockwise = <strong>P / R<sub>a</sub></strong> (or <em>aR</em>); counter-clockwise = <strong>M / S<sub>a</sub></strong> (or <em>aS</em>).')}

<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="0" y="0" width="680" height="155" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Left: Allene -->
  <text x="170" y="22" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Allene Axial Chirality (Even =)</text>
  <line x1="95" y1="80" x2="245" y2="80" stroke="#1e293b" stroke-width="2.5"/>
  <line x1="95" y1="85" x2="245" y2="85" stroke="#1e293b" stroke-width="2.5"/>
  <circle cx="95" cy="82" r="5" fill="#2563eb"/>
  <circle cx="170" cy="82" r="5" fill="#0f172a"/>
  <circle cx="245" cy="82" r="5" fill="#16a34a"/>
  <!-- Front plane vertical -->
  <line x1="95" y1="45" x2="95" y2="120" stroke="#2563eb" stroke-width="1.8"/>
  <text x="80" y="42" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">a (1)</text>
  <text x="80" y="131" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">b (2)</text>
  <!-- Back plane wedge/dash -->
  <line x1="245" y1="82" x2="290" y2="55" stroke="#16a34a" stroke-width="2.5"/>
  <line x1="245" y1="82" x2="290" y2="110" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 3"/>
  <text x="305" y="54" fill="#15803d" font-size="10" font-weight="700">a (3)</text>
  <text x="305" y="114" fill="#15803d" font-size="10" font-weight="700">b (4)</text>
  <text x="170" y="144" text-anchor="middle" fill="#475569" font-size="9">Orthogonal planes → Chiral if a ≠ b on BOTH ends</text>

  <line x1="345" y1="15" x2="345" y2="140" stroke="#cbd5e1" stroke-dasharray="3 3"/>

  <!-- Right: Biphenyl -->
  <text x="512" y="22" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Biphenyl Atropisomerism</text>
  <polygon points="390,82 412,52 448,52 470,82 448,112 412,112" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="470" y1="82" x2="535" y2="82" stroke="#0f172a" stroke-width="2.5"/>
  <polygon points="535,82 557,48 593,48 615,82 593,116 557,116" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8" stroke-dasharray="5 2"/>
  <text x="456" y="45" fill="#dc2626" font-size="9.5" font-weight="700">X</text>
  <text x="456" y="125" fill="#dc2626" font-size="9.5" font-weight="700">Y</text>
  <text x="548" y="42" fill="#dc2626" font-size="9.5" font-weight="700">X'</text>
  <text x="548" y="129" fill="#dc2626" font-size="9.5" font-weight="700">Y'</text>
  <text x="512" y="144" text-anchor="middle" fill="#475569" font-size="9">Bulky ortho groups lock rotation; chiral if X≠Y and X'≠Y'</text>
</svg>

${trap('<strong>Cumulenes:</strong> Even number of cumulated double bonds (allenes, $\\text{C=C=C}$) are <em>orthogonal</em> → can show <strong>optical isomerism</strong> (chiral). Odd number of double bonds (butatriene, $\\text{C=C=C=C}$) are <em>coplanar</em> → show <strong>geometrical (E/Z) isomerism</strong>, NOT optical isomerism!')}

<h3 data-sec="3. Polarimetry, Optical Activity & Enantiomeric Excess">3. Polarimetry, Optical Activity &amp; Enantiomeric Excess</h3>
${C('Polarimetry is the <strong>#1 NAT calculation topic</strong> in IIT JAM CY. Always convert path length $l$ to <strong>decimeters (dm)</strong> ($1\\text{ dm} = 10\\text{ cm}$) and concentration $c$ to <strong>g/mL</strong> (or g/cm³) before plugging into Biot’s law.')}

${bento(
  span(6, F('Specific Rotation', '[\\alpha]_D^T = \\frac{\\alpha_{\\text{obs}}}{l \\cdot c}', '$l$ in dm (10 cm = 1 dm), $c$ in g/mL')),
  span(6, F('Observed Rotation', '\\alpha_{\\text{obs}} = [\\alpha]_D^T \\cdot l \\cdot c', 'Directly proportional to concentration &amp; tube length')),
  span(6, F('Optical Purity / ee%', '\\%\\,\\text{ee} = \\frac{[\\alpha]_{\\text{sample}}}{[\\alpha]_{\\text{pure}}} \\times 100', 'Equals $\\%R - \\%S$ (for $R$ major)')),
  span(6, F('Major &amp; Minor %', '\\%_{\\text{major}} = \\frac{100 + \\text{ee}}{2},\\quad \\%_{\\text{minor}} = \\frac{100 - \\text{ee}}{2}', 'Check: Major + Minor = 100%')),
)}

${NCERT('Note that (+) / (−) [dextro / levo] is an experimental sign of rotation of plane-polarized light and bears NO fixed correlation with the CIP descriptors R/S or D/L.')}
${key('If a pure enantiomer of molarity $M$ is mixed with an <strong>equal volume</strong> of racemic mixture of the same molarity $M$, the total molarity remains $M$ while the enantiomeric concentration halves ($c_{\\text{eff}} = M/2$), so $\\alpha_{\\text{obs}}$ is <strong>half</strong> that of the pure solution.')}

<h3 data-sec="4. Conformational Analysis (Ethane, Butane & Cyclohexane)">4. Conformational Analysis (Ethane, Butane &amp; Cyclohexane)</h3>
${C('<strong>Ethane:</strong> Staggered is <strong>12 kJ/mol</strong> (2.9 kcal/mol) more stable than eclipsed (4 kJ/mol per H–H eclipsing interaction). <strong>n-Butane:</strong> Looking down C2–C3, the stability order is <strong>anti (180°) &gt; gauche (60°) &gt; eclipsed (120°) &gt; fully eclipsed (0°, syn-periplanar)</strong>. Exceptions where gauche beats anti occur when favorable intramolecular H-bonding or dipole/hyperconjugative stabilization (the <strong>gauche effect</strong>, e.g., 1,2-difluoroethane, ethylene glycol) exceeds steric repulsion.')}

<svg viewBox="0 0 680 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="0" y="0" width="680" height="180" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="20" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">n-Butane Potential Energy vs Dihedral Angle (C2–C3)</text>
  <!-- Axes -->
  <line x1="65" y1="145" x2="640" y2="145" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="145" x2="65" y2="35" stroke="#334155" stroke-width="1.5"/>
  <text x="28" y="92" transform="rotate(-90 28 92)" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Energy (kJ/mol)</text>
  <!-- Y ticks -->
  <text x="58" y="148" text-anchor="end" fill="#475569" font-size="8.5">0</text>
  <text x="58" y="128" text-anchor="end" fill="#475569" font-size="8.5">3.8</text>
  <text x="58" y="88" text-anchor="end" fill="#475569" font-size="8.5">16</text>
  <text x="58" y="55" text-anchor="end" fill="#475569" font-size="8.5">19</text>
  <line x1="65" y1="125" x2="640" y2="125" stroke="#e2e8f0" stroke-dasharray="3 3"/>
  <line x1="65" y1="85" x2="640" y2="85" stroke="#e2e8f0" stroke-dasharray="3 3"/>
  <line x1="65" y1="52" x2="640" y2="52" stroke="#e2e8f0" stroke-dasharray="3 3"/>

  <!-- Energy curve: 0=52, 60=125, 120=85, 180=145, 240=85, 300=125, 360=52 -->
  <path d="M 80 52 C 115 52, 130 125, 168 125 C 206 125, 222 85, 260 85 C 298 85, 315 145, 353 145 C 391 145, 408 85, 446 85 C 484 85, 500 125, 538 125 C 576 125, 592 52, 628 52" fill="none" stroke="#2563eb" stroke-width="2.6"/>

  <!-- Key points -->
  <circle cx="80" cy="52" r="4" fill="#dc2626"/>
  <text x="80" y="43" text-anchor="middle" fill="#991b1b" font-size="8.5" font-weight="700">Fully ecl.</text>
  <circle cx="168" cy="125" r="4" fill="#ca8a04"/>
  <text x="168" y="139" text-anchor="middle" fill="#854d0e" font-size="8.5" font-weight="700">Gauche</text>
  <circle cx="260" cy="85" r="4" fill="#ea580c"/>
  <text x="260" y="76" text-anchor="middle" fill="#9a3412" font-size="8.5" font-weight="700">Eclipsed</text>
  <circle cx="353" cy="145" r="4.5" fill="#16a34a"/>
  <text x="353" y="135" text-anchor="middle" fill="#14532d" font-size="9" font-weight="700">Anti (min)</text>
  <circle cx="446" cy="85" r="4" fill="#ea580c"/>
  <circle cx="538" cy="125" r="4" fill="#ca8a04"/>
  <text x="538" y="139" text-anchor="middle" fill="#854d0e" font-size="8.5" font-weight="700">Gauche</text>
  <circle cx="628" cy="52" r="4" fill="#dc2626"/>

  <!-- X ticks -->
  <text x="80" y="162" text-anchor="middle" fill="#475569" font-size="8.5">0°</text>
  <text x="168" y="162" text-anchor="middle" fill="#475569" font-size="8.5">60°</text>
  <text x="260" y="162" text-anchor="middle" fill="#475569" font-size="8.5">120°</text>
  <text x="353" y="162" text-anchor="middle" fill="#475569" font-size="8.5">180°</text>
  <text x="446" y="162" text-anchor="middle" fill="#475569" font-size="8.5">240°</text>
  <text x="538" y="162" text-anchor="middle" fill="#475569" font-size="8.5">300°</text>
  <text x="628" y="162" text-anchor="middle" fill="#475569" font-size="8.5">360°</text>
</svg>

<p><strong>Cyclohexane Chairs, Ring Flip &amp; A-Values:</strong> On a chair flip, every <strong>axial</strong> bond becomes <strong>equatorial</strong> and vice versa, while <em>up stays up</em> and <em>down stays down</em>. The energy preference for the equatorial position over axial is the <strong>A-value</strong> ($\Delta G^\circ = -\Delta G_{\text{ax}\to\text{eq}}$).</p>

<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="0" y="0" width="680" height="150" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="20" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">cis-1,2-Dimethylcyclohexane Chair Flip → Interconverts to Its Enantiomer!</text>

  <!-- Chair 1 -->
  <polygon points="90,95 140,70 190,90 240,65 190,108 140,120" fill="none" stroke="#1e293b" stroke-width="2"/>
  <line x1="140" y1="70" x2="140" y2="38" stroke="#dc2626" stroke-width="2.2"/>
  <text x="140" y="33" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">Me (ax, up)</text>
  <line x1="190" y1="90" x2="225" y2="78" stroke="#2563eb" stroke-width="2.2"/>
  <text x="242" y="81" fill="#2563eb" font-size="9.5" font-weight="700">Me (eq, up)</text>
  <text x="165" y="138" text-anchor="middle" fill="#475569" font-size="9">(1R, 2S)-conformer</text>

  <!-- Equilibrium arrows -->
  <text x="340" y="82" text-anchor="middle" fill="#0f172a" font-size="18" font-weight="700">⇌</text>
  <text x="340" y="100" text-anchor="middle" fill="#475569" font-size="8.5">Ring flip (rapid at RT)</text>

  <!-- Chair 2 -->
  <polygon points="440,65 490,90 540,70 590,95 540,120 490,108" fill="none" stroke="#1e293b" stroke-width="2"/>
  <line x1="490" y1="90" x2="455" y2="78" stroke="#2563eb" stroke-width="2.2"/>
  <text x="438" y="81" text-anchor="end" fill="#2563eb" font-size="9.5" font-weight="700">Me (eq, up)</text>
  <line x1="540" y1="70" x2="540" y2="38" stroke="#dc2626" stroke-width="2.2"/>
  <text x="540" y="33" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">Me (ax, up)</text>
  <text x="515" y="138" text-anchor="middle" fill="#475569" font-size="9">Non-superimposable mirror image!</text>
</svg>

${T(['Substituent on Cyclohexane', 'A-Value (kcal/mol)', 'A-Value (kJ/mol)', 'Conformational Note'], [
  ['−F / −CN / −OH', '0.15 / 0.2 / 0.9', '0.6 / 0.8 / 3.8', 'Linear −CN has very small A-value'],
  ['−Cl / −Br / −I', '0.5 / 0.5 / 0.45', '2.1 / 2.1 / 1.9', 'Longer C–I bond offsets larger radius'],
  ['−Me / −Et / −iPr', '1.7 / 1.8 / 2.15', '7.1 / 7.5 / 9.0', 'Hydrogens rotate away from ring'],
  ['−Ph (phenyl)', '2.9', '12.1', 'Prefers plane parallel to axial C–H'],
  ['−tBu (tert-butyl)', '4.9 (locking group)', '20.5', '&gt;99.9% equatorial — locks chair conformation'],
])}

${trap('In <code>jam_cy-2026-q01</code>, <strong>cis-1,2-dimethylcyclohexane</strong> (and <em>cis</em>-1,4? No, <em>cis</em>-1,4 is achiral!) is a classic chiral-conformer molecule that rapidly interconverts into its <strong>enantiomer</strong> upon chair flipping — hence optically inactive at room temperature (meso by dynamic averaging).')}

<h3 data-sec="5. Electronic Effects & Aromaticity (Hückel 4n+2)">5. Electronic Effects &amp; Aromaticity (Hückel 4n+2)</h3>
${MATRIX(['Effect', 'Mechanism', 'Distance Dependence', 'Key Order / Example'], [
  ['Inductive (±I)', 'σ-bond electronegativity polarization', 'Dies off rapidly after C3', '−I: −NR₃⁺ &gt; −NO₂ &gt; −CN &gt; −COOH &gt; −F &gt; −Cl &gt; −Br &gt; −I'],
  ['Resonance / Mesomeric (±R/M)', 'π-orbital / lone-pair delocalization', 'Distance-independent in conjugated π', '+R: −O⁻ &gt; −NR₂ &gt; −OH &gt; −OR &gt; −NHCOR &gt; −X'],
  ['Hyperconjugation (H)', 'σ(C–H) → p / π* no-bond resonance', 'Adjacent sp²/sp carbon only', 'Alkene / carbocation stability: α-H count (3° &gt; 2° &gt; 1°)'],
  ['Steric (SIR / SIP)', 'Bulk forces π-system out of plane', 'Local (ortho positions)', 'Destroys coplanarity → shuts off resonance'],
])}

${C('<strong>Hückel’s Rule for Aromaticity:</strong> A molecule is <strong>aromatic</strong> if it is (1) cyclic, (2) planar, (3) completely conjugated (uninterrupted $p$-orbital loop), and (4) contains <strong>$(4n+2)$ $\\pi$-electrons</strong> ($2, 6, 10, 14,\\dots$). If it satisfies (1)–(3) but has <strong>$4n$ $\\pi$-electrons</strong> ($4, 8, 12,\\dots$), it is <strong>anti-aromatic</strong> (severely destabilized; often distorts out of plane to become <em>non-aromatic</em>, like tub-shaped COT).')}

<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="0" y="0" width="680" height="140" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="19" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Frost Circle MO Levels — Inscribed Polygon (Vertex Down)</text>

  <!-- Cyclobutadiene 4pi -->
  <circle cx="115" cy="76" r="36" fill="none" stroke="#cbd5e1" stroke-dasharray="3 2"/>
  <polygon points="115,40 151,76 115,112 79,76" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="70" y1="76" x2="160" y2="76" stroke="#94a3b8" stroke-dasharray="2 2"/>
  <circle cx="115" cy="112" r="3.5" fill="#dc2626"/>
  <circle cx="79" cy="76" r="3.5" fill="#dc2626"/>
  <circle cx="151" cy="76" r="3.5" fill="#dc2626"/>
  <text x="115" y="130" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="700">C₄H₄ (4π) · Anti-aromatic</text>

  <!-- Cyclopentadienyl anion 6pi -->
  <circle cx="340" cy="76" r="36" fill="none" stroke="#cbd5e1" stroke-dasharray="3 2"/>
  <polygon points="340,112 374,87 361,47 319,47 306,87" fill="none" stroke="#16a34a" stroke-width="1.6"/>
  <line x1="295" y1="76" x2="385" y2="76" stroke="#94a3b8" stroke-dasharray="2 2"/>
  <circle cx="340" cy="112" r="3.5" fill="#16a34a"/>
  <circle cx="374" cy="87" r="3.5" fill="#16a34a"/>
  <circle cx="306" cy="87" r="3.5" fill="#16a34a"/>
  <text x="340" y="130" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700">Cp⁻ (6π) · Aromatic</text>

  <!-- Benzene 6pi -->
  <circle cx="565" cy="76" r="36" fill="none" stroke="#cbd5e1" stroke-dasharray="3 2"/>
  <polygon points="565,112 596,94 596,58 565,40 534,58 534,94" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <line x1="520" y1="76" x2="610" y2="76" stroke="#94a3b8" stroke-dasharray="2 2"/>
  <circle cx="565" cy="112" r="3.5" fill="#2563eb"/>
  <circle cx="596" cy="94" r="3.5" fill="#2563eb"/>
  <circle cx="534" cy="94" r="3.5" fill="#2563eb"/>
  <text x="565" y="130" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">C₆H₆ (6π) · Aromatic</text>
</svg>

<h3 data-sec="6. Acidity & Basicity Trends">6. Acidity &amp; Basicity Trends</h3>
${C('Evaluate acidity by comparing the stability of the <strong>conjugate base (A⁻)</strong>; evaluate basicity by comparing the availability of the <strong>lone pair</strong> (or stability of the conjugate acid BH⁺). Use <strong>ARIO</strong> order: Atom → Resonance → Induction → Orbital hybridization ($sp &gt; sp^2 &gt; sp^3$).')}

${VS('Key Acid/Base Effects in Substituted Benzenes',
  '<strong>Ortho Effect (Benzoic Acids):</strong> Nearly ALL <em>ortho</em>-substituted benzoic acids (even electron-donating −Me, −OMe!) are <strong>stronger acids</strong> than benzoic acid due to steric inhibition of resonance (SIR) forcing −COOH out of the ring plane, removing cross-conjugation with the ring.',
  '<strong>SIR in Anilines (Basicity):</strong> <em>N,N</em>-dimethyl-<em>o</em>-toluidine is a <strong>much stronger base</strong> than <em>N,N</em>-dimethylaniline because the ortho-Me twists the −NMe₂ group out of conjugation, localizing the lone pair on N.'
)}

${PTS('High-Yield Acidity & Basicity Benchmarks (approx. pKₐ)', [
  '<strong>Strong → Weak Acids:</strong> Sulfonic acids (−2) &gt; Carboxylic acids (4–5) &gt; Phenols (~10) &gt; Water (15.7) &gt; Alcohols (16–18) &gt; Terminal alkynes (25) &gt; Amines (35) &gt; Alkanes (50).',
  '<strong>Nitrophenols:</strong> <em>o</em>-nitrophenol (7.2) &lt; <em>p</em>-nitrophenol (7.15) &lt; <em>m</em>-nitrophenol (8.4) &lt; phenol (10.0) — <em>p</em> is slightly stronger than <em>o</em> due to intramolecular H-bonding in <em>o</em>-nitrophenol.',
  '<strong>Aqueous Amine Basicity (Me):</strong> $2^\\circ &gt; 1^\\circ &gt; 3^\\circ &gt; \\text{NH}_3$; <strong>(Et):</strong> $2^\\circ &gt; 3^\\circ &gt; 1^\\circ &gt; \\text{NH}_3$. Gas phase: $3^\\circ &gt; 2^\\circ &gt; 1^\\circ &gt; \\text{NH}_3$.',
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Polarimetry of Pure + Racemic Mixture (JAM CY 2026 Q51, NAT)',
  'The specific rotation $[\\alpha]_D^{25}$ of (S)-2-pentanol (MW = 88.15 g/mol) is $+13.0^\\circ$. A 1 M solution of (S)-2-pentanol is mixed with an equal volume of 1 M racemic 2-pentanol. Find the observed rotation $\\alpha$ in a 10 cm polarimeter tube.',
  'Total molarity stays 1 M; effective optically active concentration is $c_{\\text{eff}} = 0.5\\text{ M} = 0.5 \\times 88.15 / 1000 = 0.04408\\text{ g/mL}$. Tube length $l = 10\\text{ cm} = 1\\text{ dm}$. Thus $\\alpha = [\\alpha] \\cdot l \\cdot c_{\\text{eff}} = 13.0 \\times 1 \\times 0.04408 = \\mathbf{+0.573^\\circ}$. (Official key: 0.56–0.58.)')}

${ex('2. Enantiomeric Excess from Specific Rotation (JAM CY 2024 Q52, NAT)',
  'Optically pure sample has $[\\alpha] = +75.3^\\circ$. A synthetic sample shows $[\\alpha] = +66.3^\\circ$ under identical conditions. Find the enantiomeric excess (ee) rounded to the nearest integer.',
  '$\\%\\,\\text{ee} = \\frac{66.3}{75.3} \\times 100 = 88.05\\% \\approx \\mathbf{88\\%}$. (Major enantiomer = 94%, minor = 6%.)')}

${ex('3. Specific Rotation Calculation (JAM CY 2023 Q42, NAT)',
  'A 0.06 g/mL solution of (S)-1-phenylethanol placed in a 5 cm long polarimeter tube shows an observed rotation of $+1.2^\\circ$. Calculate $[\\alpha]$.',
  'Convert tube length: $l = 5\\text{ cm} = 0.5\\text{ dm}$. Plug into Biot’s law: $[\\alpha] = \\frac{1.2}{0.5 \\times 0.06} = \\frac{1.2}{0.03} = \\mathbf{+40^\\circ}$. (Official key: 39.0–41.0.)')}

${ex('4. Chair Flip Interconversion to Enantiomer (JAM CY 2026 Q01, MCQ)',
  'Which dimethylcyclohexane interconverts into its enantiomer upon ring flipping in its chair conformation?',
  '<strong><em>cis</em>-1,2-Dimethylcyclohexane</strong>. One chair is (1R,2S) with (ax,eq) methyls; flipping produces (1R,2S) with (eq,ax) methyls, which is its exact non-superimposable mirror image. (<em>cis</em>-1,4 and <em>trans</em>-1,4 are achiral; <em>trans</em>-1,2 flips between diaxial and diequatorial diastereomers.)')}

${ex('5. Stereoisomer Counting with Symmetry (JAM CY Archetype)',
  'How many total stereoisomers exist for 2,3-butanediol? How many are optically active and how many are meso?',
  'It has $n = 2$ symmetrically substituted chiral centers. Using the even-$n$ symmetrical formula: Total $= 2^{n-1} + 2^{(n/2)-1} = 2 + 1 = \\mathbf{3}$ (one enantiomeric pair: $(2R,3R)$ and $(2S,3S)$, plus 1 <strong>meso</strong> $(2R,3S)$ form).')}

${ex('6. Acidity Order — Electronic &amp; Steric Effects',
  'Arrange in increasing order of acidity: (A) phenol, (B) <em>p</em>-methoxyphenol, (C) <em>p</em>-nitrophenol, (D) benzoic acid.',
  '−OMe is +R (destabilizes phenoxide), −NO₂ is −R/−I (strongly stabilizes phenoxide), and benzoate has two equivalent O atoms sharing negative charge. Increasing acidity: <strong>(B) &lt; (A) &lt; (C) &lt; (D)</strong>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM CY exam', [
  'Always check $l$ in <strong>decimeters</strong> ($10\\text{ cm} = 1\\text{ dm}$) and $c$ in <strong>g/mL</strong> in $[\\alpha] = \\alpha/(l \\cdot c)$.',
  'Test for chirality using <strong>absence of $\\sigma$, $i$, and $S_n$ (especially $S_4$)</strong> — never stop at checking chiral carbons alone.',
  'Even cumulenes (allenes) → chiral; odd cumulenes (butatrienes) → E/Z geometric isomers.',
  'On cyclohexane chair flip: <strong>ax ↔ eq</strong>, while <strong>up stays up</strong> and <strong>down stays down</strong>.',
  'Check <strong>Hückel 4n+2</strong> AND planarity/conjugation before calling a ring aromatic or anti-aromatic.',
  'Remember the <strong>ortho effect</strong> in benzoic acids and <strong>SIR</strong> in substituted anilines.',
])}
{{CTA}}`
