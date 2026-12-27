import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY revision sheet on Periodic Table, Effective Nuclear Charge (Slater’s rules), periodic trends, electronegativity scales, lanthanide contraction, inert pair effect, and homonuclear/heteronuclear diatomic MO configurations.',
  refs: ['J. D. Lee, Concise Inorganic Chemistry', 'Huheey, Keiter & Keiter, Inorganic Chemistry', 'Shriver & Atkins, Inorganic Chemistry', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'Slater’s rules (Zeff), atomic/ionic/van der Waals radii, ionization energy, electron affinity, electronegativity (Pauling/Mulliken/Allred-Rochow), diagonal relationship, lanthanide contraction, inert pair effect, and diatomic MO configurations (bond order, magnetism).',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '12 (2016–2026)'], ['Weightage', '2–4 marks / paper'], ['Focus', 'Trends, Zeff, MO bond order & magnetism'], ['Traps', 'B < Be & O < N IE, isoelectronic radii, s–p mixing']])}

${MAP('Big-Picture Concept Map: Periodic Properties & Diatomic Configurations', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="jpt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="20" y="52" width="130" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="85" y="73" text-anchor="middle" font-weight="700" fill="#0369a1">Slater's Rules</text>
  <text x="85" y="90" text-anchor="middle" fill="#0c4a6e" font-size="10">Zeff = Z − σ</text>

  <line x1="150" y1="65" x2="195" y2="35" stroke="#475569" stroke-width="1.4" marker-end="url(#jpt-arr)"/>
  <line x1="150" y1="77" x2="195" y2="77" stroke="#475569" stroke-width="1.4" marker-end="url(#jpt-arr)"/>
  <line x1="150" y1="90" x2="195" y2="120" stroke="#475569" stroke-width="1.4" marker-end="url(#jpt-arr)"/>

  <rect x="200" y="10" width="145" height="44" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="272" y="29" text-anchor="middle" font-weight="700" fill="#92400e">Radii Trends</text>
  <text x="272" y="44" text-anchor="middle" fill="#78350f" font-size="10">Covalent · Ionic · vdW</text>

  <rect x="200" y="58" width="145" height="40" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="272" y="75" text-anchor="middle" font-weight="700" fill="#166534">IE &amp; EA</text>
  <text x="272" y="90" text-anchor="middle" fill="#14532d" font-size="10">Half/Full-shell anomalies</text>

  <rect x="200" y="102" width="145" height="44" rx="7" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="272" y="121" text-anchor="middle" font-weight="700" fill="#5b21b6">Electronegativity</text>
  <text x="272" y="136" text-anchor="middle" fill="#4c1d95" font-size="10">Pauling · Mulliken · AR</text>

  <line x1="345" y1="32" x2="395" y2="32" stroke="#475569" stroke-width="1.4" marker-end="url(#jpt-arr)"/>
  <line x1="345" y1="124" x2="395" y2="124" stroke="#475569" stroke-width="1.4" marker-end="url(#jpt-arr)"/>

  <rect x="400" y="10" width="135" height="44" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="467" y="29" text-anchor="middle" font-weight="700" fill="#991b1b">d &amp; f Effects</text>
  <text x="467" y="44" text-anchor="middle" fill="#7f1d1d" font-size="10">Lanthanide · Inert pair</text>

  <rect x="400" y="102" width="135" height="44" rx="7" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.4"/>
  <text x="467" y="121" text-anchor="middle" font-weight="700" fill="#3730a3">Diagonal Relation</text>
  <text x="467" y="136" text-anchor="middle" fill="#312e81" font-size="10">Li–Mg · Be–Al · B–Si</text>

  <line x1="535" y1="77" x2="552" y2="77" stroke="#475569" stroke-width="1.4" marker-end="url(#jpt-arr)"/>
  <rect x="556" y="38" width="112" height="78" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
  <text x="612" y="62" text-anchor="middle" font-weight="700" fill="#0f172a">Diatomic MO</text>
  <text x="612" y="79" text-anchor="middle" fill="#334155" font-size="10">s–p mixing</text>
  <text x="612" y="94" text-anchor="middle" fill="#334155" font-size="10">Bond order</text>
  <text x="612" y="109" text-anchor="middle" fill="#334155" font-size="10">μ = √n(n+2) BM</text>
</svg>`, 'Every periodic property is governed by effective nuclear charge (Zeff), orbital penetration, and shielding; JAM CY pairs these trends directly with MO bond order and magnetic moment.')}

<h3 data-sec="Effective Nuclear Charge & Slater's Rules">1. Effective Nuclear Charge ($Z_{\\text{eff}}$) &amp; Slater's Rules</h3>
${C('An electron in a multi-electron atom does not feel the full nuclear charge $Z$ because inner and same-shell electrons screen (shield) it. Slater’s rules give a quick semi-empirical estimate of the shielding constant $\\sigma$ and hence $Z_{\\text{eff}}$.')}
${bento(
  span(6, F('Effective Nuclear Charge', '$Z_{\\text{eff}} = Z - \\sigma$', 'Governs radius, IE, EA, and EN')),
  span(6, F('Orbital Penetration Order', '$s > p > d > f$', 'Same principal quantum number n')),
)}
${STEPS('Slater’s Rules Procedure', [
  'Write the electron configuration in Slater groups: $(1s)\\,(2s,2p)\\,(3s,3p)\\,(3d)\\,(4s,4p)\\,(4d)\\,(4f)\\,(5s,5p)\\dots$',
  'For a chosen electron, ignore all electrons in groups to the **right** (they contribute $0.00$).',
  'For an electron in an $(ns,np)$ group: other electrons in the same group contribute **$0.35$** each (except $1s$, which contributes **$0.30$**); electrons in $(n-1)$ shell contribute **$0.85$** each; electrons in $(n-2)$ or lower contribute **$1.00$** each.',
  'For an electron in a $(nd)$ or $(nf)$ group: other electrons in the same group contribute **$0.35$** each; **all** electrons in groups to the left contribute **$1.00$** each.',
])}

<div class="fig"><svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <circle cx="95" cy="75" r="14" fill="#dc2626"/>
  <text x="95" y="79" text-anchor="middle" fill="#fff" font-weight="700" font-size="10">+Z</text>
  <circle cx="95" cy="75" r="34" fill="none" stroke="#64748b" stroke-dasharray="4,3" stroke-width="1.3"/>
  <circle cx="95" cy="75" r="54" fill="none" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="95" cy="75" r="68" fill="none" stroke="#16a34a" stroke-width="1.6"/>
  <circle cx="149" cy="75" r="4.5" fill="#0284c7"/>
  <circle cx="163" cy="75" r="5" fill="#16a34a"/>
  <text x="95" y="18" text-anchor="middle" font-size="10" fill="#166534" font-weight="700">n shell (0.35)</text>
  <text x="95" y="34" text-anchor="middle" font-size="9.5" fill="#0369a1">n−1 (0.85)</text>
  <text x="95" y="136" text-anchor="middle" font-size="9.5" fill="#475569">n−2 (1.00)</text>

  <rect x="210" y="20" width="445" height="110" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="432" y="42" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="12">Shielding Efficiency &amp; Slater Contribution Matrix</text>
  <line x1="225" y1="52" x2="640" y2="52" stroke="#cbd5e1" stroke-width="1"/>
  <text x="235" y="70" font-weight="700" fill="#334155">Target electron</text>
  <text x="365" y="70" font-weight="700" fill="#334155">Same group</text>
  <text x="465" y="70" font-weight="700" fill="#334155">(n − 1) shell</text>
  <text x="565" y="70" font-weight="700" fill="#334155">(n − 2) &amp; inner</text>
  <text x="235" y="92" fill="#0369a1">1s electron</text>
  <text x="365" y="92" fill="#0f172a">0.30</text>
  <text x="465" y="92" fill="#64748b">—</text>
  <text x="565" y="92" fill="#64748b">—</text>
  <text x="235" y="110" fill="#166534">ns / np electron</text>
  <text x="365" y="110" fill="#0f172a">0.35</text>
  <text x="465" y="110" fill="#0f172a">0.85</text>
  <text x="565" y="110" fill="#0f172a">1.00</text>
  <text x="235" y="124" fill="#92400e">nd / nf electron</text>
  <text x="365" y="124" fill="#0f172a">0.35</text>
  <text x="465" y="124" fill="#dc2626">1.00 (all left)</text>
  <text x="565" y="124" fill="#dc2626">1.00 (all left)</text>
</svg><div class="cap">Fig. 1 — Concentric shielding shells around nucleus (+Z) and Slater’s shielding coefficients (σ).</div></div>

${key('Across a period, $Z_{\\text{eff}}$ increases by $\\approx +0.65$ per unit increase in $Z$ (since each added valence electron only shields by $0.35$). Down a group of $s/p$ elements, $Z_{\\text{eff}}$ stays nearly constant while $n$ increases, so atomic size grows.')}
${trap('For a **3d transition metal** like Fe ($1s^2 2s^2 2p^6 3s^2 3p^6 3d^6 4s^2$), do **NOT** put $4s$ and $3d$ in the same group. A $4s$ electron is shielded by $3d$ (at $0.85$ each), whereas a $3d$ electron is **NOT** shielded by $4s$ ($0.00$).')}

<h3 data-sec="Atomic, Ionic & van der Waals Radii">2. Atomic, Ionic &amp; van der Waals Radii</h3>
${C('Because electron clouds have no sharp boundary, atomic size is defined operationally by internuclear distance in bonded or non-bonded states.')}
${MATRIX('Types of Atomic Radii',
  ['Radius Type', 'Definition', 'Relative Magnitude', 'Typical Examples'],
  [
    ['Covalent ($r_{\\text{cov}}$)', 'Half the single-bond internuclear distance between two identical atoms', 'Smallest', '$\\mathrm{Cl_2, H_2, C}$ (diamond)'],
    ['Metallic ($r_{\\text{met}}$)', 'Half the internuclear distance between adjacent metal atoms in crystal lattice', 'Intermediate ($r_{\\text{met}} > r_{\\text{cov}}$)', '$\\mathrm{Na, Cu, Fe}$'],
    ['van der Waals ($r_{\\text{vdW}}$)', 'Half the closest internuclear distance between non-bonded molecules/atoms', 'Largest ($r_{\\text{vdW}} \\gg r_{\\text{cov}}$)', 'Noble gases ($\\mathrm{He, Ne, Ar}$), $\\mathrm{Cl\\cdots Cl}$'],
  ]
)}

<div class="fig"><svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <rect x="18" y="15" width="205" height="108" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="120" y="34" text-anchor="middle" font-weight="700" fill="#854d0e">Covalent Radius</text>
  <circle cx="95" cy="72" r="24" fill="#fde047" fill-opacity="0.45" stroke="#ca8a04" stroke-width="1.4"/>
  <circle cx="131" cy="72" r="24" fill="#fde047" fill-opacity="0.45" stroke="#ca8a04" stroke-width="1.4"/>
  <circle cx="95" cy="72" r="2.5" fill="#0f172a"/>
  <circle cx="131" cy="72" r="2.5" fill="#0f172a"/>
  <line x1="95" y1="72" x2="131" y2="72" stroke="#0f172a" stroke-width="1.3"/>
  <text x="113" y="112" text-anchor="middle" font-size="10" fill="#713f12">rcov = d / 2 (overlap)</text>

  <rect x="238" y="15" width="205" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="340" y="34" text-anchor="middle" font-weight="700" fill="#0369a1">van der Waals Radius</text>
  <circle cx="304" cy="72" r="24" fill="#7dd3fc" fill-opacity="0.35" stroke="#0284c7" stroke-width="1.4"/>
  <circle cx="376" cy="72" r="24" fill="#7dd3fc" fill-opacity="0.35" stroke="#0284c7" stroke-width="1.4"/>
  <circle cx="304" cy="72" r="2.5" fill="#0f172a"/>
  <circle cx="376" cy="72" r="2.5" fill="#0f172a"/>
  <line x1="304" y1="72" x2="376" y2="72" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="340" y="112" text-anchor="middle" font-size="10" fill="#0c4a6e">rvdW = d / 2 (no overlap)</text>

  <rect x="458" y="15" width="205" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="560" y="34" text-anchor="middle" font-weight="700" fill="#166534">Isoelectronic (10 e⁻)</text>
  <circle cx="490" cy="72" r="20" fill="#86efac" stroke="#16a34a" stroke-width="1.3"/>
  <text x="490" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">F⁻</text>
  <circle cx="534" cy="72" r="15" fill="#86efac" stroke="#16a34a" stroke-width="1.3"/>
  <text x="534" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#14532d">Na⁺</text>
  <circle cx="574" cy="72" r="12" fill="#86efac" stroke="#16a34a" stroke-width="1.3"/>
  <text x="574" y="75" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">Mg²⁺</text>
  <circle cx="612" cy="72" r="9.5" fill="#86efac" stroke="#16a34a" stroke-width="1.3"/>
  <text x="612" y="75" text-anchor="middle" font-size="8" font-weight="700" fill="#14532d">Al³⁺</text>
  <text x="560" y="112" text-anchor="middle" font-size="10" fill="#14532d">Higher +Z → smaller radius</text>
</svg><div class="cap">Fig. 2 — Comparison of covalent vs van der Waals radii and the isoelectronic series F⁻ &gt; Na⁺ &gt; Mg²⁺ &gt; Al³⁺ (JAM CY 2021).</div></div>

${bento(
  span(6, F('Cation vs Parent vs Anion', '$r_{\\text{cation}} < r_{\\text{atom}} < r_{\\text{anion}}$', 'Higher Zeff shrinks cations; repulsion expands anions')),
  span(6, F('Isoelectronic Trend', '$\\text{radius} \\propto 1 / Z_{\\text{eff}}$', 'Same electron count → higher Z means smaller size')),
)}
${NCERT('In Period 3, $\\mathrm{Ga}$ is slightly smaller than $\\mathrm{Al}$ ($r_{\\text{Ga}} \\approx 135\\,\\text{pm} < r_{\\text{Al}} \\approx 143\\,\\text{pm}$) due to poor shielding by the filled $3d^{10}$ subshell (d-block / scandide contraction).')}

<h3 data-sec="Ionization Energy & Electron Affinity">3. Ionization Energy ($IE$) &amp; Electron Affinity ($EA$)</h3>
${C('First ionization energy ($IE_1$) is the minimum energy to remove one electron from a gaseous neutral atom: $\\mathrm{M(g)} \\to \\mathrm{M^+(g) + e^-}$. Electron gain enthalpy ($\\Delta_{eg} H$) is the enthalpy change when an electron is added: $\\mathrm{X(g) + e^-} \\to \\mathrm{X^-(g)}$ (note: $EA = -\\Delta_{eg} H$).')}

<div class="fig"><svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <line x1="50" y1="145" x2="650" y2="145" stroke="#334155" stroke-width="1.4"/>
  <line x1="50" y1="20" x2="50" y2="145" stroke="#334155" stroke-width="1.4"/>
  <text x="18" y="85" transform="rotate(-90 18 85)" text-anchor="middle" font-weight="700" fill="#334155">IE₁ (kJ/mol)</text>
  <text x="350" y="166" text-anchor="middle" font-weight="700" fill="#334155">Period 2 Elements (Li → Ne)</text>
  <polyline fill="none" stroke="#0284c7" stroke-width="2.2" points="85,128 160,92 235,104 310,74 385,46 460,56 535,34 610,18"/>
  <circle cx="85" cy="128" r="4" fill="#0284c7"/><text x="85" y="140" text-anchor="middle">Li</text>
  <circle cx="160" cy="92" r="4.5" fill="#dc2626"/><text x="160" y="83" text-anchor="middle" fill="#dc2626" font-weight="700">Be (2s²)</text>
  <circle cx="235" cy="104" r="4.5" fill="#dc2626"/><text x="235" y="119" text-anchor="middle" fill="#dc2626" font-weight="700">B (2p¹)</text>
  <circle cx="310" cy="74" r="4" fill="#0284c7"/><text x="310" y="65" text-anchor="middle">C</text>
  <circle cx="385" cy="46" r="4.5" fill="#dc2626"/><text x="385" y="36" text-anchor="middle" fill="#dc2626" font-weight="700">N (2p³)</text>
  <circle cx="460" cy="56" r="4.5" fill="#dc2626"/><text x="460" y="72" text-anchor="middle" fill="#dc2626" font-weight="700">O (2p⁴)</text>
  <circle cx="535" cy="34" r="4" fill="#0284c7"/><text x="535" y="26" text-anchor="middle">F</text>
  <circle cx="610" cy="18" r="4" fill="#0284c7"/><text x="610" y="12" text-anchor="middle">Ne</text>
  <rect x="200" y="120" width="290" height="19" rx="4" fill="#fee2e2"/>
  <text x="345" y="133" text-anchor="middle" font-size="9.5" fill="#991b1b" font-weight="600">Anomalies: Be &gt; B (penetration) · N &gt; O (half-filled p³)</text>
</svg><div class="cap">Fig. 3 — Period 2 first ionization energy trend highlighting the two classic JAM CY exceptions: $IE_1(\\mathrm{Be}) > IE_1(\\mathrm{B})$ and $IE_1(\\mathrm{N}) > IE_1(\\mathrm{O})$.</div></div>

${VS('Key $IE$ &amp; $EA$ Anomalies',
  'Ionization Energy ($IE_1$)',
  ['$\\mathrm{Be > B}$ and $\\mathrm{Mg > Al}$: removing a less-penetrating $p^1$ electron is easier than breaking a full $s^2$.', '$\\mathrm{N > O}$ and $\\mathrm{P > S}$: half-filled $p^3$ has extra exchange stability; $p^4$ has spin-pairing repulsion.', '$\\mathrm{Ga > Al}$ (slightly) due to poor $3d^{10}$ shielding; $\\mathrm{Tl > In}$ due to poor $4f^{14}$ shielding.'],
  'Electron Affinity ($EA$)',
  ['$\\mathrm{Cl > F}$ ($349 > 328\\,\\text{kJ/mol}$): compact $2p$ orbital of $\\mathrm{F}$ causes strong inter-electronic repulsion.', 'Same pattern: $\\mathrm{S > O}$ and $\\mathrm{P > N}$.', 'Noble gases, $\\mathrm{Be, Mg, N}$ have near-zero or negative $EA$ (endothermic electron gain) due to stable closed/half-filled shells.'],
)}

<h3 data-sec="Electronegativity Scales">4. Electronegativity Scales (Pauling, Mulliken &amp; Allred-Rochow)</h3>
${C('Electronegativity ($\\chi$) is the tendency of a bonded atom to attract shared electrons toward itself. Unlike $IE$ and $EA$, it is a property of an atom in a molecule, not an isolated gas-phase atom.')}
${bento(
  span(12, F('Pauling Scale (Bond Energy)', '$|\\chi_A - \\chi_B| = 0.208\\,\\sqrt{\\Delta E_{\\text{eV}}} \\quad \\text{or} \\quad 0.102\\,\\sqrt{\\Delta E_{\\text{kJ/mol}}}$', 'Where $\\Delta = E_{A-B} - \\sqrt{E_{A-A} \\cdot E_{B-B}}$')),
  span(6, F('Mulliken Scale', '$\\chi_M = \\dfrac{IE_1 + EA}{2}$ (in eV)', 'Conversion: $\\chi_P = \\dfrac{\\chi_M}{2.8}$ (or $0.336(\\chi_M - 0.615)$)')),
  span(6, F('Allred–Rochow Scale', '$\\chi_{AR} = 0.359\\,\\dfrac{Z_{\\text{eff}}}{r_{\\text{cov}}^2} + 0.744$', '$r_{\\text{cov}}$ in $\\text{\\AA}$; $Z_{\\text{eff}}$ via Slater’s rules')),
)}
${trap('For Mulliken electronegativity, always check the units: if $IE_1$ and $EA$ are in $\\text{kJ/mol}$, divide by $540$ instead of $2.8$ to convert to Pauling scale: $\\chi_P = \\dfrac{IE_1 + EA}{540}$.')}

<h3 data-sec="Diagonal Relationship, Lanthanide Contraction & Inert Pair Effect">5. Diagonal Relationship, Lanthanide Contraction &amp; Inert Pair Effect</h3>
${C('Three heavy-hitter inorganic concepts connect the entire periodic table: (1) diagonal similarity in Period 2/3, (2) steady shrinkage across the $4f$ series, and (3) reluctance of $6s^2$ electrons to participate in bonding.')}

<div class="fig"><svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <rect x="15" y="14" width="295" height="120" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.3"/>
  <text x="162" y="34" text-anchor="middle" font-weight="700" fill="#3730a3">Diagonal Relationship (Similar q/r)</text>
  <text x="65" y="64" font-weight="700" fill="#1e1b4b">Li</text>
  <text x="145" y="64" font-weight="700" fill="#1e1b4b">Be</text>
  <text x="225" y="64" font-weight="700" fill="#1e1b4b">B</text>
  <text x="65" y="110" font-weight="700" fill="#475569">Na</text>
  <text x="145" y="110" font-weight="700" fill="#1e1b4b">Mg</text>
  <text x="225" y="110" font-weight="700" fill="#1e1b4b">Al</text>
  <text x="275" y="110" font-weight="700" fill="#1e1b4b">Si</text>
  <line x1="78" y1="68" x2="140" y2="98" stroke="#4f46e5" stroke-width="1.8"/>
  <line x1="158" y1="68" x2="220" y2="98" stroke="#4f46e5" stroke-width="1.8"/>
  <line x1="238" y1="68" x2="270" y2="98" stroke="#4f46e5" stroke-width="1.8"/>

  <rect x="335" y="14" width="330" height="120" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="500" y="34" text-anchor="middle" font-weight="700" fill="#991b1b">Lanthanide Contraction (4d ≈ 5d Radii)</text>
  <line x1="365" y1="112" x2="640" y2="112" stroke="#475569" stroke-width="1.2"/>
  <polyline fill="none" stroke="#16a34a" stroke-width="2" points="390,56 465,68 540,76 615,82"/>
  <polyline fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3" points="390,59 465,70 540,77 615,83"/>
  <text x="390" y="50" text-anchor="middle" font-size="9.5" fill="#166534">Zr/Hf</text>
  <text x="465" y="61" text-anchor="middle" font-size="9.5" fill="#166534">Nb/Ta</text>
  <text x="540" y="69" text-anchor="middle" font-size="9.5" fill="#166534">Mo/W</text>
  <text x="615" y="75" text-anchor="middle" font-size="9.5" fill="#166534">Ag/Au</text>
  <text x="500" y="127" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Solid green: 4d · Dashed red: 5d (nearly identical!)</text>
</svg><div class="cap">Fig. 4 — Diagonal relationships in s/p-block (left) and convergence of 4d/5d covalent radii due to poor $4f$ shielding (right).</div></div>

${T(['Effect', 'Origin', 'Key Exam Consequences'], [
  ['**Diagonal Relationship**', 'Moving right (+1 Z) and down (+1 shell) cancels out change in charge/radius ratio ($q/r$) and electronegativity', '$\\mathrm{Li}$ resembles $\\mathrm{Mg}$ (covalent organometallics, forms nitride $\\mathrm{Li_3N}$); $\\mathrm{Be}$ resembles $\\mathrm{Al}$ (amphoteric oxide, $\\mathrm{BeCl_2}$ bridged dimer); $\\mathrm{B}$ resembles $\\mathrm{Si}$.'],
  ['**Lanthanide Contraction**', 'Poor mutual shielding by the diffuse $4f$ orbitals across $\\mathrm{Ce}$ to $\\mathrm{Lu}$', 'Almost identical radii for 4d/5d pairs: **Zr ≈ Hf**, **Nb ≈ Ta**, **Mo ≈ W**; separation of lanthanides is difficult; basicity of $\\mathrm{Ln(OH)_3}$ decreases from $\\mathrm{La}$ to $\\mathrm{Lu}$.'],
  ['**Inert Pair Effect**', 'Relativistic stabilization + poor $d/f$ shielding lowers the energy of the $6s^2$ orbital in heavy p-block elements', 'Lower oxidation state $(n-2)$ becomes more stable down Groups 13–15: **Tl⁺ > Tl³⁺**, **Pb²⁺ > Pb⁴⁺**, **Bi³⁺ > Bi⁵⁺**. Hence $\\mathrm{PbO_2}$ and $\\mathrm{BiF_5}$ are strong oxidizing agents.'],
])}

<h3 data-sec="Diatomic MO Configurations & Magnetism">6. Diatomic MO Configurations, Bond Order &amp; Magnetism (11/12 PYQs!)</h3>
${C('Most JAM CY questions tagged under this chapter test MO energy ordering, bond order, and spin-only magnetic moment for homonuclear and heteronuclear diatomics of Period 2.')}

<div class="fig"><svg viewBox="0 0 680 170" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <rect x="20" y="14" width="305" height="142" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.3"/>
  <text x="172" y="33" text-anchor="middle" font-weight="700" fill="#0369a1">B₂, C₂, N₂ (with s–p mixing)</text>
  <line x1="120" y1="52" x2="225" y2="52" stroke="#dc2626" stroke-width="2"/><text x="234" y="56" font-size="9.5" fill="#dc2626">σ*2p</text>
  <line x1="120" y1="74" x2="165" y2="74" stroke="#dc2626" stroke-width="2"/>
  <line x1="180" y1="74" x2="225" y2="74" stroke="#dc2626" stroke-width="2"/><text x="234" y="78" font-size="9.5" fill="#dc2626">π*2p (degenerate)</text>
  <line x1="120" y1="100" x2="225" y2="100" stroke="#0284c7" stroke-width="2.2"/><text x="234" y="104" font-size="9.5" font-weight="700" fill="#0369a1">σ2p (pushed UP)</text>
  <line x1="120" y1="126" x2="165" y2="126" stroke="#16a34a" stroke-width="2.2"/>
  <line x1="180" y1="126" x2="225" y2="126" stroke="#16a34a" stroke-width="2.2"/><text x="234" y="130" font-size="9.5" font-weight="700" fill="#166534">π2p (lower!)</text>

  <rect x="355" y="14" width="305" height="142" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="507" y="33" text-anchor="middle" font-weight="700" fill="#92400e">O₂, F₂, Ne₂ (no s–p mixing)</text>
  <line x1="455" y1="52" x2="560" y2="52" stroke="#dc2626" stroke-width="2"/><text x="569" y="56" font-size="9.5" fill="#dc2626">σ*2p</text>
  <line x1="455" y1="74" x2="500" y2="74" stroke="#dc2626" stroke-width="2"/>
  <line x1="515" y1="74" x2="560" y2="74" stroke="#dc2626" stroke-width="2"/><text x="569" y="78" font-size="9.5" fill="#dc2626">π*2p (degenerate)</text>
  <line x1="455" y1="100" x2="500" y2="100" stroke="#16a34a" stroke-width="2.2"/>
  <line x1="515" y1="100" x2="560" y2="100" stroke="#16a34a" stroke-width="2.2"/><text x="569" y="104" font-size="9.5" font-weight="700" fill="#166534">π2p (higher)</text>
  <line x1="455" y1="126" x2="560" y2="126" stroke="#0284c7" stroke-width="2.2"/><text x="569" y="130" font-size="9.5" font-weight="700" fill="#0369a1">σ2p (lower!)</text>
</svg><div class="cap">Fig. 5 — The critical crossover between $\\mathrm{N_2}$ and $\\mathrm{O_2}$: $s$–$p$ mixing pushes $\\sigma_{2p}$ above $\\pi_{2p}$ for $\\mathrm{B_2, C_2, N_2}$.</div></div>

${bento(
  span(6, F('Bond Order', '$\\text{BO} = \\dfrac{N_b - N_a}{2}$', 'Higher BO → shorter bond, higher dissociation energy')),
  span(6, F('Spin-Only Magnetic Moment', '$\\mu = \\sqrt{n(n+2)}\\;\\mu_B$', '$n$ = number of unpaired electrons')),
)}
${T(['Species', 'Total $e^-$', 'Bond Order', 'Unpaired $e^-$ ($n$)', 'Magnetism'], [
  ['$\\mathrm{B_2}$', '10', '**1.0**', '**2** ($\\pi_{2p}^1 \\pi_{2p}^1$)', 'Paramagnetic ($\\mu = 2.83\\,\\mu_B$)'],
  ['$\\mathrm{C_2}$', '12', '**2.0**', '**0** ($\\pi_{2p}^4$)', 'Diamagnetic'],
  ['$\\mathrm{N_2}$ / $\\mathrm{CO}$ / $\\mathrm{CN^-}$', '14', '**3.0**', '**0**', 'Diamagnetic'],
  ['$\\mathrm{N_2^+}$ / $\\mathrm{NO}$', '13 / 15', '**2.5**', '**1**', 'Paramagnetic ($\\mu = 1.73\\,\\mu_B$)'],
  ['$\\mathrm{O_2}$ / $\\mathrm{NO^-}$', '16', '**2.0**', '**2** ($\\pi^*_{2p}\\,^1 \\pi^*_{2p}\\,^1$)', 'Paramagnetic ($\\mu = 2.83\\,\\mu_B$)'],
  ['$\\mathrm{F_2}$', '18', '**1.0**', '**0**', 'Diamagnetic'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Isoelectronic Ionic Radii (JAM CY 2021 Q02)',
  'For $\\mathrm{Na^+, Mg^{2+}, Al^{3+}}$ and $\\mathrm{F^-}$, what is the correct order of ionic radii?',
  'All four ions are **isoelectronic** with $10$ electrons ($1s^2 2s^2 2p^6$). Their nuclear charges are $Z = 9\\,(\\mathrm{F^-}), 11\\,(\\mathrm{Na^+}), 12\\,(\\mathrm{Mg^{2+}}), 13\\,(\\mathrm{Al^{3+}})$. Higher nuclear charge pulls the same $10$ electrons closer, so radius decreases with increasing $Z$: **$\\mathrm{Al^{3+} < Mg^{2+} < Na^+ < F^-}$** (or $\\mathrm{F^- > Na^+ > Mg^{2+} > Al^{3+}}$).')}

${ex('2. Slater’s Rules: $Z_{\\text{eff}}$ for Valence Electron in Nitrogen ($Z=7$)',
  'Calculate $Z_{\\text{eff}}$ experienced by a $2p$ electron in a neutral nitrogen atom ($1s^2 2s^2 2p^3$).',
  'Group as $(1s)^2\\,(2s,2p)^5$. For one $2p$ electron: there are **4 other electrons** in the same $(2s,2p)$ group ($4 \\times 0.35 = 1.40$) and **2 electrons** in the $(n-1)=1s$ shell ($2 \\times 0.85 = 1.70$). Total shielding $\\sigma = 1.40 + 1.70 = 3.10$. Therefore, **$Z_{\\text{eff}} = 7 - 3.10 = 3.90$**.')}

${ex('3. Electronegativity: Mulliken to Pauling Conversion',
  'An element has $IE_1 = 13.6\\,\\text{eV}$ and $EA = 0.75\\,\\text{eV}$. Estimate its Pauling electronegativity.',
  'Mulliken EN: $\\chi_M = (13.6 + 0.75)/2 = 7.175\\,\\text{eV}$. Converting to Pauling scale: $\\chi_P = \\chi_M / 2.8 = 7.175 / 2.8 \\approx \\mathbf{2.56}$.')}

${ex('4. Bond Order of $\\mathrm{NO^-}$ and $\\mathrm{N_2^+}$ (JAM CY 2024 Q48 &amp; 2019 Q41)',
  'Find the bond order of (a) $\\mathrm{NO^-}$ and (b) $\\mathrm{N_2^+}$.',
  '(a) $\\mathrm{NO^-}$ has $7 + 8 + 1 = 16$ electrons (isoelectronic with $\\mathrm{O_2}$). Valence MO: $(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p})^2(\\pi_{2p})^4(\\pi^*_{2p})^2$. Thus $N_b = 8, N_a = 4 \\implies \\mathbf{BO = 2.0}$.<br>(b) $\\mathrm{N_2^+}$ has $13$ electrons ($1$ removed from $\\sigma_{2p}$ bonding MO of $\\mathrm{N_2}$). Thus $\\mathbf{BO = (9 - 4)/2 = 2.5}$.')}

${ex('5. Spin-Only Magnetic Moment of $\\mathrm{B_2}$ (JAM CY 2023 Q50)',
  'Calculate the spin-only magnetic moment of the $\\mathrm{B_2}$ molecule in $\\mu_B$ (to two decimal places).',
  '$\\mathrm{B_2}$ has $10$ electrons. With $s$–$p$ mixing, $\\pi_{2p}$ lies below $\\sigma_{2p}$: $(\\sigma_{1s})^2(\\sigma^*_{1s})^2(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p_x})^1(\\pi_{2p_y})^1$. By Hund’s rule, $n = 2$ unpaired electrons. Thus $\\mu = \\sqrt{2(2+2)} = \\sqrt{8} \\approx \\mathbf{2.83\\,\\mu_B}$.')}

${ex('6. Periodic Anomalies &amp; Inert Pair Effect (JAM CY 2018/2019 Archetype)',
  'Which of the following statements is/are correct?<br>(A) $IE_1(\\mathrm{N}) > IE_1(\\mathrm{O})$ &nbsp; (B) $EA(\\mathrm{F}) > EA(\\mathrm{Cl})$ &nbsp; (C) $\\mathrm{Tl^+}$ is more stable than $\\mathrm{Tl^{3+}}$ in aqueous solution.',
  '(A) **Correct**: half-filled $2p^3$ in N is extra stable. (B) **Incorrect**: $EA(\\mathrm{Cl}) > EA(\\mathrm{F})$ due to inter-electronic repulsion in compact $2p$ of F. (C) **Correct**: inert pair effect stabilizes the $6s^2$ pair in Tl. Answer: **(A) and (C)**.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Slater’s rules: $(1s)$ same-group = $0.30$; $(ns,np)$ same = $0.35$, $(n-1) = 0.85$, inner = $1.00$; $(nd/nf)$ same = $0.35$, **all left = $1.00$**.',
  'Isoelectronic series: larger positive charge $\\Rightarrow$ smaller radius ($\\mathrm{Al^{3+} < Mg^{2+} < Na^+ < F^-}$).',
  'Classic anomalies: $IE_1$ has $\\mathrm{Be > B}$ and $\\mathrm{N > O}$; $EA$ has $\\mathrm{Cl > F}$ and $\\mathrm{S > O}$.',
  'Pauling vs Mulliken vs Allred–Rochow: know $\\chi_P = \\chi_M / 2.8$ (in eV) and $0.359 Z_{\\text{eff}}/r_{\\text{cov}}^2 + 0.744$.',
  'MO crossover: $\\mathrm{B_2, C_2, N_2}$ have $\\pi_{2p} < \\sigma_{2p}$ ($s$–$p$ mixing); $\\mathrm{O_2, F_2}$ have $\\sigma_{2p} < \\pi_{2p}$.',
  'Check spin-only magnetic moment $\\mu = \\sqrt{n(n+2)}\\,\\mu_B$: $n=1 \\to 1.73$, $n=2 \\to 2.83$, $n=3 \\to 3.87$.',
])}
{{CTA}}`
