import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY Main Group Chemistry revision: Groups 1, 2 & 13–18 — boranes & Wade\'s rules, silicates & silicones, P/S oxoacids, halogens/interhalogens, xenon compounds, and acid–base/HSAB theories.',
  refs: ['Shriver & Atkins — Inorganic Chemistry', 'J.D. Lee — Concise Inorganic Chemistry', 'IIT JAM CY Official PYQs (2016–2026)'],
  scope: 'Groups 1 & 2 (s-block), Group 13 (boranes, diborane, borazine, Wade\'s rules), Group 14 (carbon allotropes, silicates, silicones, Rochow–Müller), Groups 15 & 16 (P/S oxides & oxoacids), Group 17 (halogens, interhalogens, pseudohalogens), Group 18 (xenon fluorides/oxides), Acid–Base & HSAB',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '31 tagged (2016–2026) · 20 MCQ, 7 NAT, 4 MSQ'],
  ['Weightage', 'High-yield core of Inorganic Chemistry (6–10 marks/yr)'],
  ['Focus', 'p-block compounds (21), oxides/oxoacids/halides (5), Xe/C (3), s-block (2)'],
  ['Traps', 'Bridge counts in P₄Oₙ/S-oxoacids, Wade\'s rule formula, lone pairs on Xe, Li/Na/K oxides'],
])}

${MAP('Big-Picture Main Group Chemistry Map', `
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="mg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="8" y="14" width="142" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="79" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Groups 1 &amp; 2 (s-block)</text>
  <text x="79" y="51" text-anchor="middle" font-size="9.5" fill="#78350f">Oxides / Peroxides /</text>
  <text x="79" y="64" text-anchor="middle" font-size="9.5" fill="#78350f">Superoxides · Li/Be</text>
  <text x="79" y="77" text-anchor="middle" font-size="9.5" fill="#78350f">anomalies · liq. NH₃</text>

  <line x1="150" y1="50" x2="174" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#mg-arr)"/>

  <rect x="176" y="14" width="154" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="253" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">Groups 13 &amp; 14</text>
  <text x="253" y="51" text-anchor="middle" font-size="9.5" fill="#0369a1">B₂H₆ (3c–2e) · Borazine</text>
  <text x="253" y="64" text-anchor="middle" font-size="9.5" fill="#0369a1">Wade\'s Rules · Silicates</text>
  <text x="253" y="77" text-anchor="middle" font-size="9.5" fill="#0369a1">Silicones · Graphite / Si</text>

  <line x1="330" y1="50" x2="354" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#mg-arr)"/>

  <rect x="356" y="14" width="154" height="72" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="433" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">Groups 15 &amp; 16</text>
  <text x="433" y="51" text-anchor="middle" font-size="9.5" fill="#5b21b6">P₄O₆ / P₄O₈ / P₄O₁₀ cages</text>
  <text x="433" y="64" text-anchor="middle" font-size="9.5" fill="#5b21b6">P &amp; S Oxoacids · Bridges</text>
  <text x="433" y="77" text-anchor="middle" font-size="9.5" fill="#5b21b6">Phosphazenes · S₄N₄</text>

  <line x1="510" y1="50" x2="534" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#mg-arr)"/>

  <rect x="536" y="14" width="136" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="604" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Groups 17 &amp; 18</text>
  <text x="604" y="51" text-anchor="middle" font-size="9.5" fill="#166534">Interhalogens · BrF₃</text>
  <text x="604" y="64" text-anchor="middle" font-size="9.5" fill="#166534">Pseudohalogens · Polyhalides</text>
  <text x="604" y="77" text-anchor="middle" font-size="9.5" fill="#166534">XeF₂/₄/₆ · XeO₃/₄ · VSEPR</text>

  <rect x="110" y="102" width="460" height="36" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="340" y="124" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">Unifying Lens: Acid–Base Theories (Brønsted · Lewis · Lux–Flood · Usanovich) &amp; Pearson HSAB Principle</text>
</svg>
`, 'All four blocks connect through structure, electron-deficiency, π-bonding ability (2pπ–2pπ vs 3dπ–2pπ), and acid–base/HSAB reactivity.')}

<h3 data-sec="Groups 1 & 2 (s-Block Elements)">1. Groups 1 &amp; 2 (s-Block Elements)</h3>
${C('Alkali metals (Group 1, $ns^1$) and alkaline earth metals (Group 2, $ns^2$) are strong reducing agents with low ionization enthalpies. Their chemistry in JAM CY focuses on oxide/peroxide/superoxide formation, diagonal relationships (Li–Mg, Be–Al), anomalous covalency, hydration enthalpy, and liquid NH₃ solutions.')}

${T(['Metal + excess O₂', 'Major Product', 'Oxide Ion', 'Magnetic / Color Property'], [
  ['Li + excess O₂', '$\\mathrm{Li_2O}$ (normal oxide)', '$\\mathrm{O^{2-}}$', 'Diamagnetic, white'],
  ['Na + excess O₂', '$\\mathrm{Na_2O_2}$ (peroxide)', '$\\mathrm{O_2^{2-}}$', 'Diamagnetic, pale yellow'],
  ['K, Rb, Cs + excess O₂', '$\\mathrm{MO_2}$ (superoxide)', '$\\mathrm{O_2^-}$', 'Paramagnetic (1 unpaired $e^-$), yellow-orange'],
])}

${bento(
  span(6, F('Hydration Enthalpy Order', '$\\mathrm{Li^+ > Na^+ > K^+ > Rb^+ > Cs^+}$', 'Smallest bare radius ⇒ largest hydrated radius & lowest ionic mobility')),
  span(6, F('Oxide Bond Order (O–O)', '$\\mathrm{O_2^+} (2.5) > \\mathrm{O_2} (2.0) > \\mathrm{O_2^-} (1.5) > \\mathrm{O_2^{2-}} (1.0)$', 'Higher bond order ⇒ shorter O–O bond length'))
)}

${PTS('High-Yield s-Block Facts & Liquid NH₃ Solutions', [
  '<b>Thermal stability of carbonates & nitrates:</b> Increases down Group 1 and Group 2 because larger cations have lower polarizing power (Fajans\' rule). $\\mathrm{Li_2CO_3}$ decomposes easily to $\\mathrm{Li_2O + CO_2}$; $\\mathrm{LiNO_3}$ gives $\\mathrm{Li_2O + NO_2 + O_2}$, whereas other alkali nitrates give $\\mathrm{MNO_2 + O_2}$.',
  '<b>Liquid NH₃ solutions:</b> Alkali metals dissolve to give solvated cations $[\\mathrm{M(NH_3)_x}]^+$ and ammoniated electrons $[\\mathrm{e(NH_3)_y}]^-$. Dilute solutions are <b>deep blue, paramagnetic, and conducting</b>. Concentrated solutions ($>3\\text{ M}$) turn <b>bronze and diamagnetic</b>.',
  '<b>Anomalous Be & Li:</b> $\\mathrm{BeO}$ and $\\mathrm{Be(OH)_2}$ are <b>amphoteric</b>; $\\mathrm{BeCl_2}$ forms a covalent polymeric chain (solid) with $sp^3$ Be and 3c–2e-free dative Cl bridges, and a linear monomer in gas phase at high $T$.',
  '<b>Crown ethers & cryptands:</b> Size-selective complexation — 12-crown-4 binds $\\mathrm{Li^+}$, 15-crown-5 binds $\\mathrm{Na^+}$, 18-crown-6 binds $\\mathrm{K^+}$.',
])}

${key('Diagonal relationships arise from nearly identical ionic potential ($\\phi = z/r$): $\\mathrm{Li \\leftrightarrow Mg}$ (both form nitrides $\\mathrm{Li_3N}$, $\\mathrm{Mg_3N_2}$; both form only normal oxides) and $\\mathrm{Be \\leftrightarrow Al}$ (amphoteric oxides, covalent bridged halides).')}

<h3 data-sec="Group 13: Boranes, Diborane & Wade's Rules">2. Group 13: Boranes, Diborane &amp; Wade's Rules</h3>
${C('Boron compounds are electron-deficient ($\\mathrm{B}$ has only 3 valence $e^-$). To satisfy its octet, $\\mathrm{B_2H_6}$ uses two <b>3-centre 2-electron (3c–2e)</b> B–H–B "banana" bonds, while higher boranes adopt triangulated deltahedral cages governed by <b>Wade\'s rules</b> (PSEPT — Polyhedral Skeletal Electron Pair Theory).')}

<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="4" y="4" width="632" height="157" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="320" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Diborane (B₂H₆) — Four 2c–2e Terminal Bonds &amp; Two 3c–2e Bridging Banana Bonds</text>

  <!-- Banana bonds (shaded curves) -->
  <path d="M 220 92 Q 320 34 420 92 Q 320 56 220 92 Z" fill="#bae6fd" opacity="0.65" stroke="#0284c7" stroke-width="1.2"/>
  <path d="M 220 92 Q 320 150 420 92 Q 320 128 220 92 Z" fill="#bae6fd" opacity="0.65" stroke="#0284c7" stroke-width="1.2"/>

  <!-- Terminal bonds -->
  <line x1="220" y1="92" x2="148" y2="52" stroke="#334155" stroke-width="2.2"/>
  <line x1="220" y1="92" x2="148" y2="132" stroke="#334155" stroke-width="2.2"/>
  <line x1="420" y1="92" x2="492" y2="52" stroke="#334155" stroke-width="2.2"/>
  <line x1="420" y1="92" x2="492" y2="132" stroke="#334155" stroke-width="2.2"/>

  <!-- B–B dashed reference -->
  <line x1="238" y1="92" x2="402" y2="92" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="320" y="88" text-anchor="middle" font-size="9.5" fill="#475569">B···B = 178 pm</text>

  <!-- Atoms -->
  <circle cx="220" cy="92" r="18" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
  <text x="220" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">B</text>
  <circle cx="420" cy="92" r="18" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
  <text x="420" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">B</text>

  <!-- Terminal H -->
  <circle cx="148" cy="52" r="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
  <text x="148" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Hₜ</text>
  <circle cx="148" cy="132" r="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
  <text x="148" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Hₜ</text>
  <circle cx="492" cy="52" r="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
  <text x="492" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Hₜ</text>
  <circle cx="492" cy="132" r="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
  <text x="492" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Hₜ</text>

  <!-- Bridging H -->
  <circle cx="320" cy="56" r="12" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
  <text x="320" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">H_b</text>
  <circle cx="320" cy="128" r="12" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
  <text x="320" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">H_b</text>

  <!-- Labels -->
  <text x="112" y="96" text-anchor="middle" font-size="9.5" fill="#334155">∠HₜBHₜ = 122°</text>
  <text x="112" y="109" text-anchor="middle" font-size="9.5" fill="#334155">B–Hₜ = 119 pm</text>
  <text x="536" y="96" text-anchor="middle" font-size="9.5" fill="#0369a1">∠H_bBH_b = 97°</text>
  <text x="536" y="109" text-anchor="middle" font-size="9.5" fill="#0369a1">B–H_b = 134 pm</text>
</svg>

${STEPS('How to Classify Any Borane Using Wade\'s Rules', [
  'Write the borane as $[\\mathrm{B_n H_m}]^{q-}$. Total skeletal electrons $S = 3n + m + q - 2n = n + m + q$ (each $\\mathrm{BH}$ unit contributes <b>2 skeletal $e^-$</b>; each extra $\\mathrm{H}$ or negative charge contributes <b>1 skeletal $e^-$</b>).',
  'Divide by 2 to get <b>Skeletal Electron Pairs (SEP)</b> = $\\tfrac{1}{2}(n + m + q)$.',
  'Match SEP against vertex count $n$: $(n+1) \\to$ <b>closo</b>, $(n+2) \\to$ <b>nido</b>, $(n+3) \\to$ <b>arachno</b>, $(n+4) \\to$ <b>hypho</b>.',
])}

<svg viewBox="0 0 640 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="mg-warr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="320" y="23" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Wade\'s Rules Structural Progression (Vertex Removal from Closed Deltahedron)</text>

  <rect x="20" y="36" width="132" height="86" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="86" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">closo</text>
  <text x="86" y="72" text-anchor="middle" font-size="10" fill="#166534">[BₙHₙ]²⁻</text>
  <text x="86" y="88" text-anchor="middle" font-size="9.5" fill="#166534">SEP = n + 1</text>
  <text x="86" y="103" text-anchor="middle" font-size="9" fill="#15803d">e.g., B₆H₆²⁻ (octahedral)</text>
  <text x="86" y="115" text-anchor="middle" font-size="9" fill="#15803d">0 missing vertices</text>

  <line x1="152" y1="79" x2="176" y2="79" stroke="#475569" stroke-width="1.5" marker-end="url(#mg-warr)"/>
  <text x="164" y="72" text-anchor="middle" font-size="8.5" fill="#475569">−1 vtx</text>

  <rect x="178" y="36" width="132" height="86" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="244" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">nido (nest)</text>
  <text x="244" y="72" text-anchor="middle" font-size="10" fill="#0369a1">BₙHₙ₊₄</text>
  <text x="244" y="88" text-anchor="middle" font-size="9.5" fill="#0369a1">SEP = n + 2</text>
  <text x="244" y="103" text-anchor="middle" font-size="9" fill="#0284c7">e.g., B₅H₉, B₂H₆</text>
  <text x="244" y="115" text-anchor="middle" font-size="9" fill="#0284c7">1 missing vertex</text>

  <line x1="310" y1="79" x2="334" y2="79" stroke="#475569" stroke-width="1.5" marker-end="url(#mg-warr)"/>
  <text x="322" y="72" text-anchor="middle" font-size="8.5" fill="#475569">−1 vtx</text>

  <rect x="336" y="36" width="132" height="86" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="402" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">arachno (web)</text>
  <text x="402" y="72" text-anchor="middle" font-size="10" fill="#78350f">BₙHₙ₊₆</text>
  <text x="402" y="88" text-anchor="middle" font-size="9.5" fill="#78350f">SEP = n + 3</text>
  <text x="402" y="103" text-anchor="middle" font-size="9" fill="#b45309">e.g., B₄H₁₀, B₅H₁₁</text>
  <text x="402" y="115" text-anchor="middle" font-size="9" fill="#b45309">2 missing vertices</text>

  <line x1="468" y1="79" x2="492" y2="79" stroke="#475569" stroke-width="1.5" marker-end="url(#mg-warr)"/>
  <text x="480" y="72" text-anchor="middle" font-size="8.5" fill="#475569">−1 vtx</text>

  <rect x="494" y="36" width="126" height="86" rx="7" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="557" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">hypho</text>
  <text x="557" y="72" text-anchor="middle" font-size="10" fill="#5b21b6">BₙHₙ₊₈</text>
  <text x="557" y="88" text-anchor="middle" font-size="9.5" fill="#5b21b6">SEP = n + 4</text>
  <text x="557" y="103" text-anchor="middle" font-size="9" fill="#6d28d9">e.g., [B₅H₁₃]</text>
  <text x="557" y="115" text-anchor="middle" font-size="9" fill="#6d28d9">3 missing vertices</text>
</svg>

${VS('Borazine (B₃N₃H₆) vs Benzene (C₆H₆)', [
  '<b>Structure:</b> Both are planar, $D_{3h}$ / $D_{6h}$ 6-membered rings with $sp^2$ atoms and $6\\pi$ electrons (isoelectronic & isosteric).',
  '<b>Polarity & Reactivity:</b> Benzene is nonpolar and undergoes electrophilic substitution. Borazine has <b>polar B($\\delta^+$)–N($\\delta^-$) bonds</b>, so it readily undergoes <b>addition reactions</b> (e.g., with HCl, H₂O) — $\\mathrm{Cl^-}$ attacks B, $\\mathrm{H^+}$ attacks N.',
  '<b>Synthesis (JAM 2026 PYQ):</b> $\\mathrm{3B_2H_6 + 6NH_3 \\xrightarrow{200\\text{–}300\\,^\\circ\\text{C}} 2B_3N_3H_6 + 12H_2}$. (At low $T$ with excess $\\mathrm{NH_3}$, it forms the ionic adduct $[\\mathrm{H_2B(NH_3)_2}]^+ [\\mathrm{BH_4}]^-$ — unsymmetrical cleavage!)',
])}

${trap('Cleavage of $\\mathrm{B_2H_6}$: <b>Small Lewis bases</b> ($\\mathrm{NH_3, CH_3NH_2}$) cause <b>unsymmetrical cleavage</b> giving $[\\mathrm{H_2BL_2}]^+[\\mathrm{BH_4}]^-$. <b>Bulky/soft bases</b> ($\\mathrm{NMe_3, CO, THF, SMe_2}$) cause <b>symmetrical cleavage</b> giving $2\\,\\mathrm{L\\cdot BH_3}$ (e.g., $\\mathrm{BH_3\\cdot CO}$).')}

<h3 data-sec="Group 14: Carbon Allotropes, Silicates & Silicones">3. Group 14: Carbon Allotropes, Silicates &amp; Silicones</h3>
${C('Group 14 shows the dramatic transition from strong $2p\\pi\\text{–}2p\\pi$ bonding in carbon ($\mathrm{C=C}$, $\mathrm{CO_2}$ gas) to negligible $3p\\pi\\text{–}3p\\pi$ overlap in silicon ($\mathrm{SiO_2}$ network solid, unstable $\mathrm{Si_2H_6}$).')}

${T(['Silicate Class', 'Shared O per SiO₄', 'Repeat Anion Unit', 'Examples'], [
  ['Orthosilicate (nesosilicate)', '0', '$\\mathrm{SiO_4^{4-}}$', 'Zircon ($\\mathrm{ZrSiO_4}$), Olivine'],
  ['Pyrosilicate (sorosilicate)', '1', '$\\mathrm{Si_2O_7^{6-}}$', 'Thortveitite ($\\mathrm{Sc_2Si_2O_7}$)'],
  ['Cyclic / Single chain (inosilicate)', '2', '$(\\mathrm{SiO_3^{2-}})_n$', 'Beryl ($\\mathrm{Si_6O_{18}^{12-}}$), Pyroxenes'],
  ['Double chain (amphibole)', '2.5 (alt. 2 & 3)', '$(\\mathrm{Si_4O_{11}^{6-}})_n$', 'Asbestos (tremolite)'],
  ['Sheet (phyllosilicate)', '3', '$(\\mathrm{Si_2O_5^{2-}})_n$', 'Talc, Mica, Kaolinite'],
  ['3D Framework (tectosilicate)', '4', '$\\mathrm{SiO_2}$', 'Quartz, Feldspar, Zeolites'],
])}

<svg viewBox="0 0 640 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="4" y="4" width="632" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="320" y="22" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Silicate Structural Units (Tetrahedral SiO₄⁴⁻ Building Block — Circles = O, Dots = Si)</text>

  <!-- Ortho -->
  <g transform="translate(80,70)">
    <polygon points="0,-24 -22,16 22,16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
    <circle cx="0" cy="-24" r="5" fill="#fff" stroke="#0284c7" stroke-width="1.3"/>
    <circle cx="-22" cy="16" r="5" fill="#fff" stroke="#0284c7" stroke-width="1.3"/>
    <circle cx="22" cy="16" r="5" fill="#fff" stroke="#0284c7" stroke-width="1.3"/>
    <circle cx="0" cy="3" r="4" fill="#0f172a"/>
    <text x="0" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Ortho: SiO₄⁴⁻</text>
    <text x="0" y="51" text-anchor="middle" font-size="8.5" fill="#475569">0 shared O</text>
  </g>

  <!-- Pyro -->
  <g transform="translate(230,70)">
    <polygon points="-20,-22 -42,16 2,16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
    <polygon points="24,-22 2,16 46,16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
    <circle cx="2" cy="16" r="5.5" fill="#bae6fd" stroke="#0369a1" stroke-width="1.6"/>
    <circle cx="-20" cy="3" r="3.8" fill="#0f172a"/>
    <circle cx="24" cy="3" r="3.8" fill="#0f172a"/>
    <text x="2" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Pyro: Si₂O₇⁶⁻</text>
    <text x="2" y="51" text-anchor="middle" font-size="8.5" fill="#475569">1 shared O</text>
  </g>

  <!-- Chain -->
  <g transform="translate(405,70)">
    <polygon points="-40,-18 -60,16 -20,16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
    <polygon points="0,-18 -20,16 20,16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
    <polygon points="40,-18 20,16 60,16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
    <circle cx="-20" cy="16" r="5" fill="#bae6fd" stroke="#0369a1" stroke-width="1.4"/>
    <circle cx="20" cy="16" r="5" fill="#bae6fd" stroke="#0369a1" stroke-width="1.4"/>
    <circle cx="-40" cy="5" r="3.5" fill="#0f172a"/>
    <circle cx="0" cy="5" r="3.5" fill="#0f172a"/>
    <circle cx="40" cy="5" r="3.5" fill="#0f172a"/>
    <text x="0" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Chain: (SiO₃²⁻)ₙ</text>
    <text x="0" y="51" text-anchor="middle" font-size="8.5" fill="#475569">2 shared O</text>
  </g>

  <!-- Sheet -->
  <g transform="translate(560,70)">
    <polygon points="0,-24 -20,2 20,2" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
    <polygon points="-20,2 -36,24 -4,24" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
    <polygon points="20,2 4,24 36,24" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
    <circle cx="-20" cy="2" r="4.5" fill="#bae6fd" stroke="#0369a1" stroke-width="1.3"/>
    <circle cx="20" cy="2" r="4.5" fill="#bae6fd" stroke="#0369a1" stroke-width="1.3"/>
    <circle cx="0" cy="-7" r="3.2" fill="#0f172a"/>
    <circle cx="-20" cy="16" r="3.2" fill="#0f172a"/>
    <circle cx="20" cy="16" r="3.2" fill="#0f172a"/>
    <text x="0" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Sheet: (Si₂O₅²⁻)ₙ</text>
    <text x="0" y="51" text-anchor="middle" font-size="8.5" fill="#475569">3 shared O</text>
  </g>
</svg>

${PTS('Silicones & Carbon Allotropes (High-Yield JAM Points)', [
  '<b>Rochow–Müller process (JAM 2026 PYQ):</b> $\\mathrm{2CH_3Cl + Si \\xrightarrow{\\text{Cu catalyst, } 300\\,^\\circ C} (CH_3)_2SiCl_2}$. Hydrolysis of $\\mathrm{R_2SiCl_2}$ gives linear silicones; $\\mathrm{RSiCl_3}$ gives cross-linked 3D silicones; $\\mathrm{R_3SiCl}$ acts as a <b>chain terminator</b>.',
  '<b>Graphite (JAM 2026 MSQ):</b> $sp^2$ hybridized carbon in hexagonal layers, C–C bond length $141.5\\text{ pm}$, interlayer spacing $335\\text{ pm}$ (van der Waals forces). Conducts electricity <b>parallel to layers</b> (delocalized $\\pi$ electrons); insulator perpendicular to layers. Thermodynamically the <b>most stable allotrope</b> of carbon ($\\Delta_f H^\\circ = 0$).',
  '<b>Why $\\mathrm{Si_2H_6}$ is less stable than $\\mathrm{C_2H_6}$ (JAM 2022 MSQ):</b> (1) Weaker Si–Si bond vs C–C bond, (2) availability of vacant $3d$ orbitals on Si enabling nucleophilic attack, (3) higher polarity of Si–H bonds (Si is less electronegative than H).',
])}

<h3 data-sec="Groups 15 & 16: Phosphorus & Sulfur Oxides and Oxoacids">4. Groups 15 &amp; 16: Phosphorus &amp; Sulfur Oxides and Oxoacids</h3>
${C('Phosphorus forms cage oxides based on the tetrahedral $\\mathrm{P_4}$ skeleton by inserting 6 bridging oxygens (P–O–P) and 0–4 terminal oxygens (P=O). Both P and S oxoacids are heavily tested for bond counts, oxidation states, basicity, and reducing power.')}

<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="4" y="4" width="632" height="157" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="320" y="23" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">P₄O₁₀ Cage Structure (6 P–O–P Bridges + 4 Terminal P=O Bonds)</text>

  <!-- P-O-P edges -->
  <line x1="200" y1="54" x2="132" y2="118" stroke="#64748b" stroke-width="1.6"/>
  <line x1="200" y1="54" x2="268" y2="118" stroke="#64748b" stroke-width="1.6"/>
  <line x1="200" y1="54" x2="200" y2="136" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 2"/>
  <line x1="132" y1="118" x2="268" y2="118" stroke="#64748b" stroke-width="1.6"/>
  <line x1="132" y1="118" x2="200" y2="136" stroke="#64748b" stroke-width="1.6"/>
  <line x1="268" y1="118" x2="200" y2="136" stroke="#64748b" stroke-width="1.6"/>

  <!-- Terminal P=O bonds -->
  <line x1="200" y1="54" x2="200" y2="33" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="132" y1="118" x2="105" y2="132" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="268" y1="118" x2="295" y2="132" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="200" y1="136" x2="200" y2="152" stroke="#dc2626" stroke-width="2.2"/>

  <!-- Bridging O nodes -->
  <circle cx="166" cy="86" r="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <circle cx="234" cy="86" r="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <circle cx="200" cy="95" r="6.5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <circle cx="200" cy="118" r="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <circle cx="166" cy="127" r="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <circle cx="234" cy="127" r="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>

  <!-- P nodes -->
  <circle cx="200" cy="54" r="11" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
  <text x="200" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">P</text>
  <circle cx="132" cy="118" r="11" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
  <text x="132" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">P</text>
  <circle cx="268" cy="118" r="11" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
  <text x="268" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">P</text>
  <circle cx="200" cy="136" r="10" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
  <text x="200" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">P</text>

  <!-- Summary table on right -->
  <rect x="342" y="38" width="276" height="108" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="480" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Phosphorus Oxide Cage Family</text>
  <text x="356" y="76" font-size="10" fill="#1e293b">• P₄O₆  →  6 P–O–P bridges,  0 P=O bonds</text>
  <text x="356" y="96" font-size="10" fill="#1e293b">• P₄O₈  →  6 P–O–P bridges,  2 P=O bonds</text>
  <text x="356" y="116" font-size="10" fill="#1e293b">• P₄O₁₀ →  6 P–O–P bridges,  4 P=O bonds</text>
  <text x="356" y="135" font-size="9" fill="#64748b">All retain the 6 P–O–P bridge skeleton!</text>
</svg>

${T(['Oxoacid', 'Formula', 'Ox. State', 'Basicity', 'Key Bond Feature'], [
  ['Hypophosphorous', '$\\mathrm{H_3PO_2}$', '+1', '1 (monobasic)', '1 P=O, 1 P–OH, 2 P–H (strong reducer)'],
  ['Phosphorous', '$\\mathrm{H_3PO_3}$', '+3', '2 (dibasic)', '1 P=O, 2 P–OH, 1 P–H (reducer)'],
  ['Orthophosphoric', '$\\mathrm{H_3PO_4}$', '+5', '3 (tribasic)', '1 P=O, 3 P–OH, 0 P–H'],
  ['Pyrophosphoric', '$\\mathrm{H_4P_2O_7}$', '+5', '4', '1 P–O–P bridge, 2 P=O, 4 P–OH'],
  ['Metaphosphoric', '$(\\mathrm{HPO_3})_n$', '+5', '$n$', 'Obtained by heating $\\mathrm{H_3PO_4 > 320\\,^\\circ C}$'],
  ['Pyrosulfuric (oleum)', '$\\mathrm{H_2S_2O_7}$', '+6', '2', '<b>1 S–O–S bridge</b> (JAM 2023 PYQ)'],
  ['Dithionic', '$\\mathrm{H_2S_2O_6}$', '+5', '2', '1 S–S bond, 0 S–O–S'],
  ['Peroxymonosulfuric', '$\\mathrm{H_2SO_5}$ (Caro)', '+6', '2', '1 O–O peroxide bond'],
  ['Peroxydisulfuric', '$\\mathrm{H_2S_2O_8}$ (Marshall)', '+6', '2', '1 S–O–O–S peroxide bridge'],
])}

${key('<b>Thermal dehydration of $\\mathrm{H_3PO_4}$ (JAM 2025 PYQ):</b> $\\mathrm{P_4O_{10} + 6H_2O \\to 4H_3PO_4}$. Heating $\\mathrm{H_3PO_4}$ at $220\\,^\\circ\\text{C}$ gives pyrophosphoric acid ($\\mathrm{H_4P_2O_7}$); heating <b>above $320\\,^\\circ\\text{C}$</b> gives metaphosphoric acid ($\\mathrm{HPO_3}$).')}

<h3 data-sec="Group 17: Halogens, Interhalogens & Pseudohalogens">5. Group 17: Halogens, Interhalogens &amp; Pseudohalogens</h3>
${C('Halogens form interhalogens $\\mathrm{XX\'_n}$ ($n = 1, 3, 5, 7$) where the <b>larger, less electronegative</b> halogen is central. Interhalogens are more reactive than diatomic halogens (except $\\mathrm{F_2}$) because the $\\mathrm{X\\text{–}X\'}$ bond is weaker than $\\mathrm{X\\text{–}X}$.')}

${T(['Type', 'Examples', 'Hybridization', 'Shape (VSEPR)', 'Lone Pairs on Central X'], [
  ['$\\mathrm{XX\'}$', '$\\mathrm{ClF, BrF, ICl}$', '—', 'Linear', '3'],
  ['$\\mathrm{XX\'_3}$', '$\\mathrm{ClF_3, BrF_3, IF_3}$', '$sp^3d$', 'Bent T-shaped', '2 (equatorial)'],
  ['$\\mathrm{XX\'_5}$', '$\\mathrm{BrF_5, IF_5}$', '$sp^3d^2$', 'Square pyramidal', '1 (axial)'],
  ['$\\mathrm{XX\'_7}$', '$\\mathrm{IF_7}$', '$sp^3d^3$', 'Pentagonal bipyramidal', '0'],
])}

${bento(
  span(6, F('BrF₃ Auto-ionization', '$\\mathrm{2BrF_3 \\rightleftharpoons BrF_2^+ + BrF_4^-}$', 'With $\\mathrm{SbF_5}$ (Lewis acid): $[\\mathrm{BrF_2}]^+[\\mathrm{SbF_6}]^-$ (JAM 2025)')),
  span(6, F('Bond Dissociation Order', '$\\mathrm{Cl_2 > Br_2 > F_2 > I_2}$', '$\\mathrm{F_2}$ is weak due to lone-pair–lone-pair repulsion'))
)}

${PTS('Pseudohalogens & Polyhalide Ions', [
  '<b>Pseudohalogens (halide-like anions):</b> $\\mathrm{CN^-}$ (cyanogen $\\mathrm{(CN)_2}$), $\\mathrm{SCN^-}$ (thiocyanogen $\\mathrm{(SCN)_2}$), $\\mathrm{OCN^-}$, $\\mathrm{N_3^-}$ (azide), $\\mathrm{SeCN^-}$. They form insoluble Ag/Pb/Hg salts and oxidize similarly to halogens.',
  '<b>Polyhalides:</b> $\\mathrm{I_3^-}$ is <b>linear</b> ($sp^3d$, 3 equatorial LP on central I). $\\mathrm{ICl_2^+}$ is bent ($sp^3$, 2 LP). $\\mathrm{ICl_4^-}$ is square planar ($sp^3d^2$, 2 LP).',
  '<b>Acid strength of halo-oxoacids:</b> $\\mathrm{HClO < HClO_2 < HClO_3 < HClO_4}$ (more $=O$ stabilizes conjugate base). For same oxidation state: $\\mathrm{HOCl > HOBr > HOI}$ (higher EN of Cl).',
])}

<h3 data-sec="Group 18: Xenon Fluorides & Oxides (VSEPR)">6. Group 18: Xenon Fluorides &amp; Oxides (VSEPR)</h3>
${C('Noble gas chemistry is dominated by xenon fluorides ($\\mathrm{XeF_2, XeF_4, XeF_6}$) and their hydrolysis products ($\\mathrm{XeOF_4, XeO_2F_2, XeO_3, XeO_4}$). Counting steric number $= \\sigma\\text{-bonds} + \\text{lone pairs}$ predicts every geometry accurately.')}

<svg viewBox="0 0 640 152" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="4" y="4" width="632" height="144" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="320" y="23" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Xenon Fluorides &amp; Oxyfluorides — VSEPR Geometries &amp; Lone Pairs on Xe</text>

  <!-- XeF2 -->
  <g transform="translate(88,82)">
    <line x1="0" y1="-32" x2="0" y2="32" stroke="#334155" stroke-width="1.8"/>
    <circle cx="0" cy="0" r="13" fill="#e9d5ff" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="0" y="4" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Xe</text>
    <circle cx="0" cy="-32" r="9" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.3"/>
    <text x="0" y="-29" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">F</text>
    <circle cx="0" cy="32" r="9" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.3"/>
    <text x="0" y="35" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">F</text>
    <text x="0" y="53" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">XeF₂ · Linear</text>
    <text x="0" y="64" text-anchor="middle" font-size="8.5" fill="#64748b">sp³d · 3 LP</text>
  </g>

  <!-- XeF4 -->
  <g transform="translate(242,82)">
    <line x1="-26" y1="-16" x2="26" y2="16" stroke="#334155" stroke-width="1.6"/>
    <line x1="-26" y1="16" x2="26" y2="-16" stroke="#334155" stroke-width="1.6"/>
    <circle cx="0" cy="0" r="13" fill="#e9d5ff" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="0" y="4" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Xe</text>
    <circle cx="-26" cy="-16" r="8.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.3"/>
    <text x="-26" y="-13" text-anchor="middle" font-size="8" font-weight="700" fill="#14532d">F</text>
    <circle cx="26" cy="-16" r="8.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.3"/>
    <text x="26" y="-13" text-anchor="middle" font-size="8" font-weight="700" fill="#14532d">F</text>
    <circle cx="-26" cy="16" r="8.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.3"/>
    <text x="-26" y="19" text-anchor="middle" font-size="8" font-weight="700" fill="#14532d">F</text>
    <circle cx="26" cy="16" r="8.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.3"/>
    <text x="26" y="19" text-anchor="middle" font-size="8" font-weight="700" fill="#14532d">F</text>
    <text x="0" y="53" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">XeF₄ · Sq. planar</text>
    <text x="0" y="64" text-anchor="middle" font-size="8.5" fill="#64748b">sp³d² · 2 LP</text>
  </g>

  <!-- XeF6 -->
  <g transform="translate(398,82)">
    <line x1="0" y1="-28" x2="0" y2="28" stroke="#334155" stroke-width="1.5"/>
    <line x1="-28" y1="0" x2="28" y2="0" stroke="#334155" stroke-width="1.5"/>
    <line x1="-19" y1="-19" x2="19" y2="19" stroke="#334155" stroke-width="1.3"/>
    <circle cx="0" cy="0" r="13" fill="#e9d5ff" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="0" y="4" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Xe</text>
    <circle cx="0" cy="-28" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <circle cx="0" cy="28" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <circle cx="-28" cy="0" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <circle cx="28" cy="0" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <circle cx="-19" cy="-19" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <circle cx="19" cy="19" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <text x="0" y="53" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">XeF₆ · Dist. oct.</text>
    <text x="0" y="64" text-anchor="middle" font-size="8.5" fill="#64748b">sp³d³ · 1 LP</text>
  </g>

  <!-- XeOF4 -->
  <g transform="translate(552,82)">
    <line x1="0" y1="0" x2="0" y2="-30" stroke="#dc2626" stroke-width="2.2"/>
    <line x1="-26" y1="10" x2="26" y2="10" stroke="#334155" stroke-width="1.4"/>
    <line x1="-18" y1="22" x2="18" y2="-2" stroke="#334155" stroke-width="1.4"/>
    <circle cx="0" cy="0" r="13" fill="#e9d5ff" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="0" y="4" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Xe</text>
    <circle cx="0" cy="-30" r="8.5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
    <text x="0" y="-27" text-anchor="middle" font-size="8" font-weight="700" fill="#991b1b">O</text>
    <circle cx="-26" cy="10" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <circle cx="26" cy="10" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <circle cx="-18" cy="22" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <circle cx="18" cy="-2" r="7.5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <text x="0" y="53" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">XeOF₄ · Sq. pyr.</text>
    <text x="0" y="64" text-anchor="middle" font-size="8.5" fill="#64748b">sp³d² · 1 LP</text>
  </g>
</svg>

${T(['Species', 'Hybridization', 'Lone Pairs', 'Shape', 'Hydrolysis / Key Note'], [
  ['$\\mathrm{XeF_2}$', '$sp^3d$', '3', 'Linear', 'Hydrolyzes to $\\mathrm{Xe + O_2 + HF}$'],
  ['$\\mathrm{XeF_4}$', '$sp^3d^2$', '2', 'Square planar', 'Disproportionates to $\\mathrm{Xe + XeO_3 + O_2 + HF}$'],
  ['$\\mathrm{XeF_6}$', '$sp^3d^3$', '1', 'Distorted octahedral', 'Partial → $\\mathrm{XeOF_4, XeO_2F_2}$; Complete → $\\mathrm{XeO_3}$'],
  ['$\\mathrm{XeO_3}$', '$sp^3$', '1', 'Trigonal pyramidal', 'Explosive solid; $\\mathrm{XeO_4}$ is tetrahedral (0 LP)'],
  ['$\\mathrm{XeO_2F_2}$', '$sp^3d$', '1', 'See-saw', 'O atoms occupy equatorial positions'],
])}

<h3 data-sec="Acid–Base Theories & Pearson HSAB Principle">7. Acid–Base Theories &amp; Pearson HSAB Principle</h3>
${C('Modern inorganic reactions are classified by Brønsted–Lowry ($\mathrm{H^+}$ transfer), Lewis ($e^-$-pair transfer), Lux–Flood ($\mathrm{O^{2-}}$ transfer, e.g., $\\mathrm{CaO + SiO_2 \\to CaSiO_3}$), and Pearson\'s Hard–Soft Acid–Base (HSAB) principle.')}

${MATRIX(['Category', 'Hard (small, high charge, low polarizability)', 'Soft (large, low charge, high polarizability)', 'Borderline'], [
  ['Acids', '$\\mathrm{H^+, Li^+, Na^+, Mg^{2+}, Al^{3+}, BF_3, Ti^{4+}, Fe^{3+}}$', '$\\mathrm{Cu^+, Ag^+, Au^+, Hg^{2+}, Pt^{2+}, Pd^{2+}, BH_3}$', '$\\mathrm{Fe^{2+}, Co^{2+}, Ni^{2+}, Cu^{2+}, Zn^{2+}, Pb^{2+}}$'],
  ['Bases', '$\\mathrm{F^-, OH^-, O^{2-}, H_2O, NH_3, CO_3^{2-}, RO^-}$', '$\\mathrm{I^-, S^{2-}, RSH, CN^-, CO, PR_3, C_2H_4}$', '$\\mathrm{Br^-, NO_2^-, SO_3^{2-}, N_2, C_5H_5N}$'],
])}

${bento(
  span(6, F('HSAB Stability Rule', '$\\text{Hard–Hard (ionic)} \\quad \\text{\\&} \\quad \\text{Soft–Soft (covalent)}$', 'Explains $\\mathrm{AgI}$ insolubility & $\\mathrm{HgS}$ stability')),
  span(6, F('Boron Halide Lewis Acidity', '$\\mathrm{BI_3 > BBr_3 > BCl_3 > BF_3}$', '$2p\\pi\\text{–}2p\\pi$ back-bonding is strongest in $\\mathrm{BF_3}$'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. [JAM CY 2026 — NAT] P–O–P bridges in P₄O₈',
  'The total number of P–O–P bridge(s) in the solid-state structure of $\\mathrm{P_4O_8}$ is ___.',
  'All three phosphorus cage oxides ($\\mathrm{P_4O_6, P_4O_8, P_4O_{10}}$) retain the intact tetrahedral $\\mathrm{P_4}$ skeleton with <b>6 P–O–P bridges</b>. The extra 2 oxygens in $\\mathrm{P_4O_8}$ form terminal $\\mathrm{P=O}$ bonds. <b>Answer: 6</b>.')}

${ex('2. [JAM CY 2026 — MCQ] Single lone pair on Xenon',
  'Identify the molecule that has ONLY one lone pair of electrons on xenon: $\\mathrm{XeF_2, XeF_4, XeO_3, XeO_4}$.',
  'Count valence $e^-$ on Xe = 8: $\\mathrm{XeF_2}$ has $(8-2)/2=3$ LP; $\\mathrm{XeF_4}$ has $(8-4)/2=2$ LP; $\\mathrm{XeO_3}$ forms 3 double bonds using 6 $e^-$ ⇒ $(8-6)/2 = \\mathbf{1\\text{ LP}}$ (trigonal pyramidal); $\\mathrm{XeO_4}$ has 0 LP. <b>Answer: XeO₃</b>.')}

${ex('3. [JAM CY 2025 — MCQ] SbF₅ in BrF₃',
  'Dissolution of $\\mathrm{SbF_5}$ in $\\mathrm{BrF_3}$ produces:',
  '$\\mathrm{BrF_3}$ auto-ionizes as $2\\mathrm{BrF_3 \\rightleftharpoons BrF_2^+ + BrF_4^-}$. $\\mathrm{SbF_5}$ is a strong Lewis acid (fluoride ion acceptor), so it abstracts $\\mathrm{F^-}$ from $\\mathrm{BrF_3}$ to give <b>$[\\mathrm{BrF_2}]^+ [\\mathrm{SbF_6}]^-$</b>.')}

${ex('4. [JAM CY 2025 — MCQ] Hydrolysis & heating of P₄O₁₀',
  'Hydrolysis of $\\mathrm{P_4O_{10}}$ produces compound R, which on heating above $320\\,^\\circ\\text{C}$ yields compound S. Identify R and S.',
  'Complete hydrolysis: $\\mathrm{P_4O_{10} + 6H_2O \\to 4H_3PO_4}$ (R = orthophosphoric acid). Dehydration above $320\\,^\\circ\\text{C}$ yields <b>metaphosphoric acid, $\\mathrm{HPO_3}$</b> (S).')}

${ex('5. [JAM CY 2024 — NAT] Stoichiometry of P₄ oxidation',
  'In the oxidation of phosphorus with oxygen, $0.2\\text{ mol}$ of $\\mathrm{P_4}$ produces ___ g of $\\mathrm{P_4O_{10}}$. (P = 31, O = 16)',
  'Balanced equation: $\\mathrm{P_4 + 5O_2 \\to P_4O_{10}}$. Molar mass of $\\mathrm{P_4O_{10}} = 4(31) + 10(16) = 124 + 160 = 284\\text{ g/mol}$. Mass $= 0.2 \\times 284 = \\mathbf{56.8\\text{ g}}$.')}

${ex('6. [JAM CY 2023 — MCQ] S–O–S bond in sulfur oxoacids',
  'Which oxoacid of sulfur contains an $\\mathrm{S\\text{–}O\\text{–}S}$ bond?',
  '<b>Pyrosulfuric acid (oleum), $\\mathrm{H_2S_2O_7}$</b> has one $\\mathrm{S\\text{–}O\\text{–}S}$ bridge. By contrast, $\\mathrm{H_2S_2O_6}$ has an $\\mathrm{S\\text{–}S}$ bond, and $\\mathrm{H_2S_2O_8}$ has a peroxide $\\mathrm{S\\text{–}O\\text{–}O\\text{–}S}$ bridge.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the JAM CY hall', [
  '<b>s-block:</b> Li → $\\mathrm{Li_2O}$, Na → $\\mathrm{Na_2O_2}$, K/Rb/Cs → $\\mathrm{MO_2}$ (paramagnetic). Liquid $\\mathrm{NH_3}$ dilute = blue & paramagnetic.',
  '<b>Boranes:</b> $\\mathrm{B_2H_6}$ has 4 terminal (2c–2e) + 2 bridging (3c–2e) bonds. Wade: $n+1$ closo, $n+2$ nido, $n+3$ arachno. $\\mathrm{B_2H_6 + 2NH_3 \\xrightarrow{300\\,^\\circ C} B_3N_3H_6}$ (borazine).',
  '<b>Silicates & Silicones:</b> Ortho (0), pyro (1), chain/cyclic (2), sheet (3), 3D (4) shared oxygens. Rochow–Müller uses <b>Cu catalyst</b>.',
  '<b>P & S oxoacids:</b> All $\\mathrm{P_4O_6/O_8/O_{10}}$ have 6 P–O–P bridges. $\\mathrm{H_3PO_2}$ monobasic, $\\mathrm{H_3PO_3}$ dibasic, $\\mathrm{H_2S_2O_7}$ has S–O–S.',
  '<b>Interhalogens & Xe:</b> $\\mathrm{SbF_5 + BrF_3 \\to [BrF_2]^+[SbF_6]^-}$. Lone pairs: $\\mathrm{XeF_2}$ (3), $\\mathrm{XeF_4}$ (2), $\\mathrm{XeF_6 / XeOF_4 / XeO_3}$ (1), $\\mathrm{XeO_4}$ (0).',
  '<b>Acid–Base & HSAB:</b> $\\mathrm{BF_3 < BCl_3 < BBr_3 < BI_3}$. Hard–Hard & Soft–Soft stabilize adducts.',
])}
{{CTA}}`
