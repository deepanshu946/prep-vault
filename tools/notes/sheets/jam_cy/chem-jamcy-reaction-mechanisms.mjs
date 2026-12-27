import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY revision sheet for Organic Reaction Mechanisms: substitution (SN1/SN2/SNi/NGP), elimination (E1/E2/E1cb), aromatic substitution (EAS/NAS/benzyne), rearrangements, named reactions, organometallics, and pericyclic highlights.',
  refs: ['Clayden, Greeves & Warren — Organic Chemistry', 'Morrison & Boyd / Solomons & Fryhle', 'IIT JAM Chemistry (CY) PYQs 2016–2026'],
  scope: 'SN1, SN2, SNi, NGP; E1, E2, E1cb (Zaitsev/Hofmann); EAS, SNAr, Benzyne; Wagner-Meerwein, Pinacol, Beckmann, Hofmann/Curtius, Favorskii, Baeyer-Villiger; Aldol, Claisen, Cannizzaro, Wittig, Michael, Grignard, Diels-Alder; Oxidation-Reduction',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '98 tagged (68 MCQ, 22 MSQ, 8 NAT)'],
  ['Weightage', 'Highest-yield Organic block (~30% of CY paper)'],
  ['Top Focus', 'FGI sequences (30), Named rxns & rearrangements (22), Sub/Elim (10), Ox/Red (11)'],
  ['Classic Traps', 'NGP retention, Hofmann vs Zaitsev, anti-periplanar E2, Beckmann anti-migration, Wittig E/Z'],
])}

${MAP('Big-Picture Reaction Mechanism Map', `<svg viewBox="0 0 700 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of organic reaction mechanisms">
  <defs>
    <marker id="jrm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="260" y="10" width="180" height="36" rx="8" fill="#1e293b"/>
  <text x="350" y="33" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="13" font-weight="700">Reaction Mechanisms</text>

  <line x1="290" y1="46" x2="85" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#jrm-arr)"/>
  <line x1="320" y1="46" x2="215" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#jrm-arr)"/>
  <line x1="350" y1="46" x2="350" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#jrm-arr)"/>
  <line x1="380" y1="46" x2="485" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#jrm-arr)"/>
  <line x1="410" y1="46" x2="615" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#jrm-arr)"/>

  <rect x="15" y="85" width="120" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="75" y="104" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Substitution</text>
  <text x="75" y="120" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="10">SN1, SN2, SNi, NGP</text>

  <rect x="150" y="85" width="120" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="210" y="104" text-anchor="middle" fill="#78350f" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Elimination</text>
  <text x="210" y="120" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="10">E1, E2, E1cb</text>

  <rect x="285" y="85" width="130" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="350" y="104" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Aromatic Sub.</text>
  <text x="350" y="120" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">EAS, SNAr, Benzyne</text>

  <rect x="430" y="85" width="120" height="44" rx="6" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="490" y="104" text-anchor="middle" fill="#4c1d95" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Rearrangements</text>
  <text x="490" y="120" text-anchor="middle" fill="#5b21b6" font-family="system-ui,sans-serif" font-size="10">WM, Pinacol, Beckmann</text>

  <rect x="565" y="85" width="120" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="625" y="104" text-anchor="middle" fill="#881337" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Named / Pericyclic</text>
  <text x="625" y="120" text-anchor="middle" fill="#9f1239" font-family="system-ui,sans-serif" font-size="10">Aldol, Wittig, Diels-Alder</text>

  <rect x="75" y="148" width="550" height="26" rx="5" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="165" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600">Core Drivers: Intermediate Stability (C⁺ / C⁻ / Radical) · Stereoelectronics · Solvent · Kinetic vs Thermodynamic Control</text>
</svg>`, 'All five mechanistic families interlock in IIT JAM CY multi-step FGI (functional group interconversion) problems.')}

<h3 data-sec="Nucleophilic Substitution: SN1, SN2, SNi, NGP">1. Nucleophilic Substitution: SN1, SN2, SNi &amp; NGP</h3>
${C('Aliphatic nucleophilic substitution depends on substrate structure, nucleophile strength/bulk, leaving group ability, and solvent polarity/proticity. Always check for stereochemical outcome (inversion, racemization, or retention) and neighbouring group participation (NGP).')}

${MATRIX(
  ['Feature', 'SN2 (Concerted)', 'SN1 (Stepwise)', 'SNi (Internal Return)'],
  [
    ['Rate Law', '$r = k[\\text{R-X}][\\text{Nu}^-]$', '$r = k[\\text{R-X}]$', '$r = k[\\text{ROH}][\\text{SOCl}_2]$'],
    ['Intermediate', 'None (1 pentacoordinate TS)', 'Carbocation ($\\text{R}^+$)', 'Tight ion pair ($\\text{R}^+\\text{ClSO}_2^-$)'],
    ['Stereochemistry', '100% Walden Inversion', 'Racemization (slight excess inversion)', 'Retention (without pyridine)'],
    ['Substrate Order', '$\\text{Me} > 1^\\circ > 2^\\circ \\gg 3^\\circ$', '$3^\\circ > 2^\\circ > 1^\\circ > \\text{Me}$', 'Chiral $2^\\circ$ alcohols + $\\text{SOCl}_2$'],
    ['Best Solvent', 'Polar aprotic (DMSO, DMF, acetone)', 'Polar protic ($\\text{H}_2\\text{O}$, EtOH, AcOH)', 'Neat / nonpolar (ether, dioxane)'],
    ['Rearrangement', 'Never', 'Yes (1,2-H / 1,2-Me / ring expansion)', 'No (ion pair stays tight)'],
  ]
)}

${bento(
  span(6, F('Leaving Group Order', '$\\text{OTf}^- > \\text{OTs}^- \\approx \\text{OMs}^- > \\text{I}^- > \\text{Br}^- > \\text{Cl}^- \\gg \\text{F}^-$', 'Weak conjugate bases leave fastest')),
  span(6, F('SOCl₂ Stereochem Switch', '$\\text{ROH} + \\text{SOCl}_2 \\xrightarrow{\\text{no base}} \\text{Retention};\\quad \\xrightarrow{\\text{Py}} \\text{Inversion}$', 'Pyridine releases free Cl⁻ for backside SN2')),
)}

${DEF('Neighbouring Group Participation (NGP / Anchimeric Assistance)', 'A built-in donor group (β-S, β-O, β-N, β-COO⁻, π-bond, or cyclopropyl σ-bond) positioned anti-periplanar to the leaving group displaces it intramolecularly via a cyclic intermediate (episulfonium, aziridinium, bromonium, phenonium, or lactone). A second SN2 attack opens the ring, giving <b>double inversion = overall retention of configuration</b> and dramatically faster solvolysis rates.')}

${MAP('Energy Profiles: SN2 vs SN1 &amp; NGP Double Inversion', `<svg viewBox="0 0 700 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Energy profiles for SN2 and SN1 reactions and NGP retention">
  <!-- Left: SN2 -->
  <line x1="40" y1="150" x2="215" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="40" y1="150" x2="40" y2="25" stroke="#334155" stroke-width="1.5"/>
  <path d="M 55 115 Q 125 18 198 130" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="126" cy="70" r="4" fill="#2563eb"/>
  <text x="126" y="55" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Single TS (1 step)</text>
  <text x="58" y="132" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">R-X + Nu⁻</text>
  <text x="165" y="144" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">R-Nu + X⁻</text>
  <text x="128" y="170" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">SN2: Inversion</text>

  <!-- Middle: SN1 -->
  <line x1="255" y1="150" x2="455" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="255" y1="150" x2="255" y2="25" stroke="#334155" stroke-width="1.5"/>
  <path d="M 270 118 Q 315 15 352 88 Q 388 38 438 130" fill="none" stroke="#d97706" stroke-width="2.5"/>
  <circle cx="315" cy="64" r="3.5" fill="#d97706"/>
  <circle cx="352" cy="88" r="4" fill="#dc2626"/>
  <circle cx="392" cy="66" r="3.5" fill="#d97706"/>
  <text x="315" y="48" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">TS1 (RDS)</text>
  <text x="352" y="106" text-anchor="middle" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">R⁺</text>
  <text x="396" y="52" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">TS2</text>
  <text x="355" y="170" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">SN1: Racemization</text>

  <!-- Right: NGP box -->
  <rect x="480" y="30" width="205" height="120" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="582" y="50" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">NGP (Anchimeric Assistance)</text>
  <text x="582" y="72" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">Step 1: Internal Nu: backside</text>
  <text x="582" y="86" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">displacement → cyclic ion (inv #1)</text>
  <text x="582" y="110" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">Step 2: External Nu⁻ opens ring</text>
  <text x="582" y="124" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">at less hindered C (inv #2)</text>
  <text x="582" y="141" text-anchor="middle" fill="#15803d" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Net: RETENTION + Rate ×10³–10¹¹</text>
  <text x="582" y="170" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">NGP: Double Inversion</text>
</svg>`, 'Compare the single-step SN2 profile, two-step SN1 profile with planar carbocation intermediate, and NGP double inversion.')}

${key('<b>π-Participation &amp; Non-classical Norbornyl Cation:</b> In <i>anti</i>-7-norbornenyl tosylate, the C=C π-bond assists solvolysis ~10¹¹× faster than the saturated analogue, giving complete retention at C7. In <i>exo</i>-2-norbornyl tosylate, σ-participation accelerates solvolysis ~350× over the <i>endo</i> isomer.')}
${trap('<b>Allylic/Benzylic &amp; α-Halocarbonyl Substrates:</b> Even though they are 1°, allylic/benzylic halides undergo <i>both</i> SN1 (resonance-stabilized C⁺) and fast SN2 (π-overlap stabilizes TS). α-Halocarbonyls (e.g., PhCOCH₂Br) react extraordinarily fast in SN2 (not SN1).')}

<h3 data-sec="Elimination Reactions: E1, E2, E1cb">2. Elimination Reactions: E1, E2 &amp; E1cb</h3>
${C('Eliminations compete directly with substitutions. In E2, the leaving group (X) and β-hydrogen <b>must be anti-periplanar (180° dihedral)</b> for optimal σ<sub>C-H</sub> → σ*<sub>C-X</sub> overlap. In cyclohexane rings, this strictly translates to <b>trans-diaxial</b> geometry.')}

${MATRIX(
  ['Feature', 'E2 (Concerted)', 'E1 (Carbocation)', 'E1cb (Carbanion)'],
  [
    ['Rate Law', '$r = k[\\text{R-X}][\\text{B}^-]$', '$r = k[\\text{R-X}]$', '$r = k[\\text{R-X}][\\text{B}^-]$ (RDS: loss of X)'],
    ['Base Requirement', 'Strong base (EtO⁻, t-BuO⁻, DBU)', 'Weak base / heat', 'Strong base + EWG on β-C'],
    ['Leaving Group', 'Good (Br, I, OTs)', 'Good (H₂O⁺, Br, OTs)', 'Poor (OH, F, NR₃⁺, OR)'],
    ['Stereochemistry', 'Strictly <i>anti</i>-periplanar (180°)', 'Non-stereospecific', 'Often <i>syn</i> or non-stereospecific'],
    ['Major Alkene', 'Zaitsev (small base) / Hofmann (bulky)', 'Zaitsev (most substituted)', 'Hofmann (less substituted / conjugated)'],
  ]
)}

${MAP('E2 Anti-Periplanar Requirement &amp; Zaitsev vs Hofmann Regioselectivity', `<svg viewBox="0 0 700 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E2 anti-periplanar Newman projection and Zaitsev vs Hofmann selectivity">
  <!-- Newman projection / anti-periplanar -->
  <text x="120" y="24" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">E2 Anti-Periplanar (180°)</text>
  <line x1="120" y1="45" x2="120" y2="125" stroke="#334155" stroke-width="2"/>
  <circle cx="120" cy="85" r="24" fill="none" stroke="#64748b" stroke-width="2"/>
  <text x="120" y="40" text-anchor="middle" fill="#dc2626" font-family="system-ui,sans-serif" font-size="12" font-weight="700">H (β)</text>
  <text x="120" y="142" text-anchor="middle" fill="#2563eb" font-family="system-ui,sans-serif" font-size="12" font-weight="700">X (α-LG)</text>
  <!-- Front bonds -->
  <line x1="120" y1="85" x2="90" y2="108" stroke="#334155" stroke-width="1.8"/>
  <line x1="120" y1="85" x2="150" y2="108" stroke="#334155" stroke-width="1.8"/>
  <text x="76" y="114" text-anchor="end" fill="#334155" font-family="system-ui,sans-serif" font-size="10">R1</text>
  <text x="164" y="114" text-anchor="start" fill="#334155" font-family="system-ui,sans-serif" font-size="10">R2</text>
  <!-- Back bonds -->
  <line x1="99" y1="73" x2="82" y2="62" stroke="#64748b" stroke-width="1.6"/>
  <line x1="141" y1="73" x2="158" y2="62" stroke="#64748b" stroke-width="1.6"/>
  <text x="74" y="60" text-anchor="end" fill="#64748b" font-family="system-ui,sans-serif" font-size="10">R3</text>
  <text x="166" y="60" text-anchor="start" fill="#64748b" font-family="system-ui,sans-serif" font-size="10">R4</text>
  <text x="120" y="162" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="9.5">In chair cyclohexane: trans-diaxial</text>

  <!-- Divider -->
  <line x1="250" y1="20" x2="250" y2="160" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 3"/>

  <!-- Zaitsev vs Hofmann -->
  <text x="475" y="24" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">Regioselectivity in 2-Bromobutane / 2-X-Butane</text>

  <rect x="280" y="45" width="175" height="98" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="367" y="66" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Zaitsev (More Substituted)</text>
  <text x="367" y="88" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="11">CH₃–CH=CH–CH₃ (2-butene)</text>
  <text x="367" y="109" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Small base: EtO⁻ / MeO⁻</text>
  <text x="367" y="126" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Good LG: Br⁻, I⁻, OTs⁻</text>

  <rect x="485" y="45" width="185" height="98" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="577" y="66" text-anchor="middle" fill="#78350f" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Hofmann (Less Substituted)</text>
  <text x="577" y="88" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="11">CH₂=CH–CH₂–CH₃ (1-butene)</text>
  <text x="577" y="109" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Bulky base: t-BuOK, LDA</text>
  <text x="577" y="126" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Poor LG: F⁻, NR₃⁺, SR₂⁺</text>

  <text x="475" y="162" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="9.5">Pyrolytic syn-eliminations: Cope (R₃N⁺-O⁻), Xanthate/Chugaev, Ester pyrolysis → Hofmann</text>
</svg>`, 'E2 requires strict anti-periplanar geometry (trans-diaxial in chairs). Bulky bases or poor leaving groups switch selectivity from Zaitsev to Hofmann.')}

${VS('Substitution vs Elimination Quick Rules',
  ['<b>Strong base, unhindered 1°:</b> SN2 dominates', '<b>Strong base, bulky/2°/3°:</b> E2 dominates'],
  ['<b>Weak base / polar protic, 3° (cold):</b> SN1', '<b>Weak base / heat, 3° (Δ):</b> E1 dominates']
)}
${trap('<b>Menthyl vs Neomenthyl Chloride:</b> In menthyl chloride, the bulky <i>i</i>-Pr group locks the chair so Cl is equatorial; ring-flip puts Cl axial with only <i>one</i> trans-diaxial H → exclusive Hofmann alkene (2-menthene). In neomenthyl chloride, both C2 and C4 have trans-diaxial H → Zaitsev alkene (3-menthene) ~200× faster.')}

<h3 data-sec="Aromatic Substitution: EAS, SNAr &amp; Benzyne">3. Aromatic Substitution: EAS, SNAr &amp; Benzyne</h3>
${C('Aromatic rings undergo electrophilic substitution (EAS) via a carbocationic σ-complex (Wheland intermediate), while electron-deficient aryl halides undergo nucleophilic aromatic substitution (SNAr) via an anionic Meisenheimer complex. Unactivated aryl halides with strong bases like NaNH₂/NH₃(l) proceed via a <b>benzyne</b> intermediate.')}

${MATRIX(
  ['Mechanism', 'Intermediate', 'Substrate Requirement', 'Key Regiochemistry / Isotope Effect'],
  [
    ['<b>EAS</b> (SEAr)', 'Arenium / σ-complex (C⁺)', 'Electron-rich ring (+M/+I)', 'EDG: o/p-director; EWG: m-director; Halogens: deactivating o/p'],
    ['<b>SNAr</b> (Add-Elim)', 'Meisenheimer complex (C⁻)', 'o/p-NO₂, CN, COR + good LG', 'Rate order: <b>Ar–F ≫ Ar–Cl &gt; Ar–Br &gt; Ar–I</b> (C–F polarizes ipso C)'],
    ['<b>Benzyne</b> (Elim-Add)', 'Ar-yne (strained triple bond)', 'Unactivated Ar–X + NaNH₂/NH₃', '<i>Cine</i> substitution (~50:50 ipso/ortho with ¹⁴C label)'],
    ['<b>SRN1</b>', 'Radical anion (ArX•⁻)', 'Ar–I/Br + Nu⁻ + hν/e⁻', 'Retention of ipso position; no rearrangement'],
  ]
)}

${MAP('Three Pathways of Aromatic Substitution', `<svg viewBox="0 0 700 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EAS, SNAr, and Benzyne mechanism pathways">
  <rect x="18" y="18" width="210" height="98" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="123" y="38" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">1. EAS (Electrophilic)</text>
  <text x="123" y="59" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="10">ArH + E⁺ → [σ-complex]⁺</text>
  <text x="123" y="77" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="10">fast -H⁺ → ArE</text>
  <text x="123" y="99" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">kH/kD ≈ 1 (no primary KIE)*</text>

  <rect x="245" y="18" width="210" height="98" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="350" y="38" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">2. SNAr (Add–Elim)</text>
  <text x="350" y="59" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">ArX + Nu⁻ → [Meisenheimer]⁻</text>
  <text x="350" y="77" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">fast -X⁻ → ArNu</text>
  <text x="350" y="99" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">F leaves FASTEST (RDS = addn)</text>

  <rect x="472" y="18" width="210" height="98" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="577" y="38" text-anchor="middle" fill="#4c1d95" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">3. Benzyne (Elim–Add)</text>
  <text x="577" y="59" text-anchor="middle" fill="#5b21b6" font-family="system-ui,sans-serif" font-size="10">ArX + NH₂⁻ → [Benzyne]</text>
  <text x="577" y="77" text-anchor="middle" fill="#5b21b6" font-family="system-ui,sans-serif" font-size="10">+ NH₃ → ArNH₂ (ipso + cine)</text>
  <text x="577" y="99" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Trapped by Furan (Diels–Alder)</text>
</svg>`, '*Sulfonation is reversible and shows a primary kinetic isotope effect (kH/kD &gt; 1).')}

${key('<b>Benzyne Regioselectivity (Ar-OCH₃ + NaNH₂):</b> Nucleophile adds to give the <i>more stable carbanion</i> (closest to an inductively electron-withdrawing –OCH₃ group, i.e., <i>meta</i>-anisidine is the major product).')}

<h3 data-sec="Molecular Rearrangements">4. Molecular Rearrangements</h3>
${C('Rearrangements account for a massive share of IIT JAM CY named-reaction PYQs (22 tagged). Group them by the electron-deficient centre: <b>C⁺</b> (Wagner–Meerwein, Pinacol), <b>N</b> (Beckmann, Hofmann, Curtius, Lossen, Schmidt), <b>O</b> (Baeyer–Villiger), and <b>C–C ring contraction</b> (Favorskii).')}

${MATRIX(
  ['Rearrangement', 'Substrate → Product', 'Key Rule / Migratory Aptitude'],
  [
    ['<b>Wagner–Meerwein</b>', 'Alcohol/halide → Rearranged C⁺', '1,2-shift to form more stable C⁺ or relieve ring strain'],
    ['<b>Pinacol–Pinacolone</b>', '1,2-Diol (H⁺) → Ketone/Aldehyde', 'Best C⁺ forms first; migration: $\\text{H} > \\text{Ar}(+M) > \\text{Ph} > 3^\\circ > 2^\\circ > 1^\\circ$'],
    ['<b>Beckmann</b>', 'Ketoxime (TsCl/H⁺) → Amide', 'Group <b>anti</b> to –OH migrates (100% stereospecific, retention)'],
    ['<b>Hofmann / Curtius</b>', '$\\text{RCONH}_2$ ($\\text{Br}_2$/OH⁻) or $\\text{RCON}_3$ (Δ) → $\\text{RNH}_2$', 'Loss of 1 carbon; proceeds via isocyanate ($\\text{R–N=C=O}$); <b>retention</b> at chiral R'],
    ['<b>Favorskii</b>', 'α-Haloketone (OR⁻) → Ester/Acid', 'Symmetrical cyclopropanone intermediate; ring contraction'],
    ['<b>Baeyer–Villiger</b>', 'Ketone (mCPBA) → Ester / Lactone', 'Retention at chiral R; $\\text{H} > 3^\\circ > \\text{cyclohexyl} > 2^\\circ \\approx \\text{Ph} > 1^\\circ > \\text{Me}$'],
  ]
)}

${MAP('Stereospecific Migration in Beckmann, Hofmann/Curtius &amp; Baeyer–Villiger', `<svg viewBox="0 0 700 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beckmann, Hofmann, and Baeyer-Villiger migration summary">
  <rect x="18" y="15" width="210" height="98" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="123" y="36" text-anchor="middle" fill="#9a3412" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Beckmann Rearrangement</text>
  <text x="123" y="58" text-anchor="middle" fill="#7c2d12" font-family="system-ui,sans-serif" font-size="10">R1(R2)C=N–OH → R2–CO–NHR1</text>
  <text x="123" y="78" text-anchor="middle" fill="#9a3412" font-family="system-ui,sans-serif" font-size="10">R1 is ANTI to –OH</text>
  <text x="123" y="97" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="9.5">Cyclohexanone oxime → ε-caprolactam</text>

  <rect x="245" y="15" width="210" height="98" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="350" y="36" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Hofmann / Curtius / Schmidt</text>
  <text x="350" y="58" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="10">R–CO–X → [R–N=C=O] → R–NH₂</text>
  <text x="350" y="78" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10">All convert PhCOCl → PhNH₂</text>
  <text x="350" y="97" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="9.5">100% Retention at migrating chiral C</text>

  <rect x="472" y="15" width="210" height="98" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="577" y="36" text-anchor="middle" fill="#9d174d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Baeyer–Villiger Oxidation</text>
  <text x="577" y="58" text-anchor="middle" fill="#831843" font-family="system-ui,sans-serif" font-size="10">R–CO–R' + mCPBA → R–CO–OR'</text>
  <text x="577" y="78" text-anchor="middle" fill="#9d174d" font-family="system-ui,sans-serif" font-size="10">More e⁻-rich group migrates to O</text>
  <text x="577" y="97" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="9.5">Aldehydes → R–COOH (H migrates)</text>
</svg>`, 'All three rearrangements share concerted 1,2-migration with complete retention of configuration at the migrating stereocentre.')}

${trap('<b>Beckmann vs Baeyer–Villiger:</b> Beckmann is governed by <i>stereochemistry</i> (the group <b>anti</b> to –OH always migrates, regardless of electronic nature). Baeyer–Villiger is governed by <i>electronic density</i> (the most electron-rich / best C⁺-stabilizing group migrates).')}

<h3 data-sec="Named Carbonyl Reactions &amp; Organometallics">5. Named Carbonyl Reactions &amp; Organometallics</h3>
${MATRIX(
  ['Reaction', 'Reagents &amp; Key Intermediate', 'Product &amp; Stereochemical Rule'],
  [
    ['<b>Aldol</b>', 'Aldehyde/ketone + OH⁻/H⁺ (enolate)', 'β-Hydroxy carbonyl → α,β-unsaturated carbonyl (Δ). Zimmerman–Traxler 6-ring TS: <i>Z</i>-enolate → <i>syn</i>, <i>E</i>-enolate → <i>anti</i>'],
    ['<b>Claisen / Dieckmann</b>', 'Ester (α-H) + RO⁻ (1 equiv min.)', 'β-Keto ester. Needs at least 2 α-H (final deprotonation drives equilibrium)'],
    ['<b>Cannizzaro</b>', 'Aldehyde (no α-H) + conc. NaOH', 'Disproportionation: 1° alcohol + carboxylate salt (hydride transfer)'],
    ['<b>Wittig</b>', '$\text{R}_2\text{C=O} + \text{Ph}_3\text{P=CHR}\'$ (oxaphosphetane)', 'Alkene. <b>Unstabilized ylide → Z</b>; <b>Stabilized ylide → E</b>'],
    ['<b>Michael + Robinson</b>', 'Enolate + α,β-unsaturated carbonyl', '1,5-Dicarbonyl; followed by intramolecular aldol → cyclohexenone'],
    ['<b>Grignard (RMgX)</b>', 'RMgX/ether, then H₃O⁺', 'HCHO → 1° alc; RCHO → 2° alc; RCOR\'/RCO₂R\' → 3° alc. Check product chirality!'],
  ]
)}

${bento(
  span(6, F('Hard vs Soft Nucleophiles', '1,2-addn: $\\text{RMgX}, \\text{RLi}, \\text{LiAlH}_4$ &nbsp;|&nbsp; 1,4-addn: $\\text{R}_2\\text{CuLi}$', 'Gilman reagents selectively do conjugate (Michael) addition')),
  span(6, F('Pericyclic: Diels–Alder', '$4\\pi\\text{ (s-cis diene)} + 2\\pi\\text{ (dienophile)} \\xrightarrow{\\Delta} \\text{cyclohexene}$', 'Concerted, stereospecific syn-addition; <b>endo</b> major (kinetic)')),
)}

<h3 data-sec="Pericyclic &amp; Oxidation–Reduction Highlights">6. Pericyclic &amp; Oxidation–Reduction Highlights</h3>
${C('IIT JAM CY regularly tests <b>Woodward–Hoffmann rules</b> for electrocyclic ring opening/closure (such as the Ergosterol → Vitamin D₂ synthesis in 2025) and stereospecific alkene oxidations (<b>OsO₄/NMO</b> syn-dihydroxylation vs <b>mCPBA/H₃O⁺</b> anti-dihydroxylation).')}

${MATRIX(
  ['Electron Count', 'Thermal (Δ)', 'Photochemical (hν)', 'Example / JAM CY Context'],
  [
    ['$4n\\pi$ (e.g., 4π, 8π)', '<b>Conrotatory</b>', '<b>Disrotatory</b>', '1,3-butadiene ⇌ cyclobutene'],
    ['$(4n+2)\\pi$ (e.g., 6π)', '<b>Disrotatory</b>', '<b>Conrotatory</b>', 'Ergosterol (6π hν conrotatory opening) → Previtamin D₂ → [1,7]-H shift → Vitamin D₂'],
  ]
)}

${MAP('Stereospecific Alkene Dihydroxylation: cis vs trans + OsO₄/NMO', `<svg viewBox="0 0 700 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alkene syn dihydroxylation stereochemistry">
  <rect x="20" y="16" width="315" height="86" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="177" y="38" text-anchor="middle" fill="#065f46" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">cis-Alkene + OsO₄ / NMO (syn)</text>
  <text x="177" y="62" text-anchor="middle" fill="#047857" font-family="system-ui,sans-serif" font-size="10.5">→ meso-1,2-Diol (achiral, σ-plane)</text>
  <text x="177" y="84" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Mnemonic: CIS + SYN = MESO (for symmetric alkene)</text>

  <rect x="365" y="16" width="315" height="86" rx="7" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="522" y="38" text-anchor="middle" fill="#991b1b" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">trans-Alkene + OsO₄ / NMO (syn)</text>
  <text x="522" y="62" text-anchor="middle" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="10.5">→ (±) Racemic 1,2-Diol (chiral pair)</text>
  <text x="522" y="84" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Anti-addition (mCPBA, H₃O⁺): CIS→racemic, TRANS→meso</text>
</svg>`, 'CIS + SYN = MESO; TRANS + ANTI = MESO (for symmetrical alkenes like oct-4-ene).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Benzoyl Chloride → Aniline (JAM CY 2026 Q35, MSQ)',
  'Which reagent sequences convert benzoyl chloride ($\text{PhCOCl}$) to aniline ($\text{PhNH}_2$)?',
  '<b>Three classic 1-carbon-loss pathways work:</b> (i) $\\text{NaN}_3/\\Delta$, then $\\text{H}_2\\text{O}$ (<b>Curtius</b> rearrangement via $\\text{PhNCO}$); (ii) $\\text{NH}_3$, then $\\text{Br}_2/\\text{NaOH}$ (<b>Hofmann</b> bromamide); (iii) $\\text{NH}_2\\text{OH}$, then $\\text{H}^+$ or $\\text{TsCl}$ (<b>Lossen</b> rearrangement). All proceed via isocyanate intermediate.'
)}
${ex('2. Grignard Addition Giving Achiral Product (JAM CY 2025 Q36, MSQ)',
  'Predict whether treating a ketone/aldehyde/ester with $\\text{CH}_3\\text{MgBr}$/ether followed by $\\text{H}_3\\text{O}^+$ yields an achiral alcohol.',
  'An alcohol $\\text{R}^1\\text{R}^2\\text{C(OH)(CH}_3)$ is <b>achiral</b> whenever at least two groups on the carbinol carbon are identical—i.e., when starting from <b>acetone</b> ($\\text{R}^1=\\text{R}^2=\\text{Me}$), <b>acetaldehyde</b> ($\\text{R}^1=\\text{H},\\text{R}^2=\\text{Me}$), or <b>any ester</b> (adds 2 equiv of $\\text{CH}_3\\text{MgBr}$ to give $\\text{R}^1\\text{C(OH)(CH}_3)_2$).'
)}
${ex('3. Symmetric Alkene → meso Diol (JAM CY 2025 Q23, MCQ)',
  'An organic compound P ($\\text{C}_8\\text{H}_{16}$) gives a <i>meso</i> compound upon oxidation with $\\text{OsO}_4$/NMO. Identify P.',
  'DoU = $(2(8)+2-16)/2 = 1$ (one double bond). $\\text{OsO}_4$/NMO performs <b>syn-dihydroxylation</b>. For a <i>meso</i> diol, the alkene must be symmetrical and <i>cis</i>: <b>(Z)-oct-4-ene</b> (<i>cis</i>-4-octene). (<i>E</i>)-oct-4-ene would give a racemic (±) mixture.'
)}
${ex('4. Ergosterol → Vitamin D₂ Pericyclic Steps (JAM CY 2025 Q21, MCQ)',
  'Name the pericyclic reactions involved in converting Ergosterol to Vitamin D₂.',
  'Step 1: Photochemical ($h\\nu$) <b>6π electrocyclic ring opening</b> (conrotatory) of the cyclohexadiene ring in Ergosterol gives Previtamin D₂. Step 2: Thermal ($\\Delta$) <b>[1,7]-sigmatropic hydrogen shift</b> (antarafacial) converts Previtamin D₂ to Vitamin D₂.'
)}
${ex('5. Wittig Stereochemistry',
  'Predict the major alkene stereoisomer from benzaldehyde + (a) $\\text{Ph}_3\\text{P=CHCH}_2\\text{CH}_3$, (b) $\\text{Ph}_3\\text{P=CHCO}_2\\text{Et}$.',
  '(a) Unstabilized ylide reacts irreversibly via a puckered transition state → <b>(Z)-1-phenylbut-1-ene</b> (<i>cis</i>). (b) Stabilized ester ylide reacts via a planar/reversible-like TS → <b>(E)-ethyl cinnamate</b> (<i>trans</i>).'
)}
${ex('6. Baeyer–Villiger Oxidation of Unsymmetrical Ketone',
  'Predict the major ester from treating phenyl isopropyl ketone ($\text{Ph–CO–CHMe}_2$) with mCPBA.',
  'Compare migratory aptitudes: $3^\\circ > \\text{cyclohexyl} > 2^\\circ \\approx \\text{Ph} > 1^\\circ > \\text{Me}$. Here isopropyl ($2^\\circ$) slightly out-migrates or competes with phenyl; for <i>tert</i>-butyl phenyl ketone ($\\text{Ph–CO–CMe}_3$), $3^\\circ$ ($t$-Bu) migrates exclusively to give $\\text{Ph–CO}_2\\text{–CMe}_3$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the IIT JAM CY exam', [
  '<b>SOCl₂ trap:</b> Retention without pyridine (SNi), inversion with pyridine (SN2).',
  '<b>NGP:</b> Always look for β-S, β-N, β-O, β-COO⁻, or C=C <i>anti</i> to the leaving group → retention + huge rate boost.',
  '<b>E2 in chairs:</b> Draw the chair, flip if needed, and check for a <b>trans-diaxial</b> β-H before picking Zaitsev/Hofmann.',
  '<b>SNAr vs Benzyne:</b> o/p-EWG present → SNAr (Ar–F fastest); unactivated Ar–X + NaNH₂/NH₃ → benzyne (cine substitution).',
  '<b>Beckmann vs Baeyer–Villiger:</b> Beckmann = group <b>anti</b> to –OH; Baeyer–Villiger = most electron-rich group migrates.',
  '<b>Oxidation stereochem:</b> CIS + SYN (OsO₄) = MESO; TRANS + SYN = racemic (±). Reverse for anti (mCPBA/H₃O⁺).',
  '<b>Ergosterol → Vitamin D₂:</b> Photochemical 6π conrotatory electrocyclic opening + thermal [1,7]-H shift.',
])}
{{CTA}}`
