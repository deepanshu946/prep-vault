import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield SSC CGL Chemistry revision: atomic structure & radioactivity, periodic trends, bonding & reactions, acids-bases-salts, ores & alloys, carbon compounds, and everyday chemistry.',
  refs: ['NCERT Class 9 & 10 Science', 'NCERT Class 11 & 12 Chemistry (Select Units)', 'SSC CGL PYQs 2017–2026'],
  scope: 'Atomic structure, radioactive decay, periodic trends, chemical bonding, chemical reactions, acids/bases/salts, metals/non-metals, ores, alloys, carbon compounds, gases, everyday chemistry',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '388 tagged questions (2017–2026); Atomic Structure & Radioactivity dominates recent Tier-1 shifts.'],
  ['Focus', 'Decay laws (α, β−, β+, γ), Bohr energy levels, pH & indicators, common salts, ores, alloys, and gases.'],
  ['Traps', 'β+ vs β− effect on Z; baking soda vs washing soda; roasting vs calcination; isotopes vs isobars.'],
])}

${MAP('SSC Chemistry — 6-Pillar Concept Map', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SSC Chemistry concept map">
  <defs>
    <marker id="chem-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="34" rx="7" fill="#0f172a"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="13" font-weight="700">SSC CGL CHEMISTRY</text>

  <line x1="270" y1="44" x2="72" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#chem-map-arr)"/>
  <line x1="300" y1="44" x2="178" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#chem-map-arr)"/>
  <line x1="328" y1="44" x2="286" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#chem-map-arr)"/>
  <line x1="354" y1="44" x2="394" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#chem-map-arr)"/>
  <line x1="382" y1="44" x2="502" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#chem-map-arr)"/>
  <line x1="412" y1="44" x2="608" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#chem-map-arr)"/>

  <rect x="14" y="78" width="102" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="65" y="100" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Atomic Structure</text>
  <text x="65" y="116" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Bohr, Isotopes,</text>
  <text x="65" y="128" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">α / β / γ Decay</text>

  <rect x="124" y="78" width="102" height="58" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="175" y="100" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Periodic Table</text>
  <text x="175" y="116" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Blocks, Radius,</text>
  <text x="175" y="128" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">IE, EN Trends</text>

  <rect x="234" y="78" width="102" height="58" rx="6" fill="#fefce8" stroke="#eab308" stroke-width="1.2"/>
  <text x="285" y="100" text-anchor="middle" fill="#713f12" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Bonding &amp; Rxns</text>
  <text x="285" y="116" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Ionic, Covalent,</text>
  <text x="285" y="128" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Redox, Series</text>

  <rect x="344" y="78" width="102" height="58" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
  <text x="395" y="100" text-anchor="middle" fill="#7f1d1d" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Acids &amp; Bases</text>
  <text x="395" y="116" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">pH, Indicators,</text>
  <text x="395" y="128" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Common Salts</text>

  <rect x="454" y="78" width="102" height="58" rx="6" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.2"/>
  <text x="505" y="100" text-anchor="middle" fill="#4c1d95" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Metals &amp; Alloys</text>
  <text x="505" y="116" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Ores, Metallurgy,</text>
  <text x="505" y="128" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Nichrome, Brass</text>

  <rect x="564" y="78" width="102" height="58" rx="6" fill="#ecfeff" stroke="#06b6d4" stroke-width="1.2"/>
  <text x="615" y="100" text-anchor="middle" fill="#164e63" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Carbon &amp; Daily</text>
  <text x="615" y="116" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Allotropes, Gases,</text>
  <text x="615" y="128" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Polymers, Glass</text>
</svg>
`, 'Atomic structure & radioactivity account for the largest share of tagged PYQs, followed by reactions, everyday chemistry, and acids/bases.')}

<h3 data-sec="Atomic Structure & Radioactivity">1. Atomic Structure &amp; Radioactivity</h3>
${C('An atom consists of a tiny positively charged <b>nucleus</b> (protons + neutrons, called nucleons) surrounded by negatively charged <b>electrons</b> in quantised energy shells ($K, L, M, N$). Atomic number $Z$ equals the number of protons; mass number $A = Z + N$.')}

${T(['Particle', 'Symbol', 'Charge', 'Relative Mass', 'Discoverer'], [
  ['Electron', 'e⁻', '−1 (−1.6 × 10⁻¹⁹ C)', '1/1836 u (negligible)', 'J. J. Thomson (1897)'],
  ['Proton', 'p⁺', '+1 (+1.6 × 10⁻¹⁹ C)', '1 u', 'E. Goldstein / Rutherford'],
  ['Neutron', 'n⁰', '0 (neutral)', '1 u', 'James Chadwick (1932)'],
])}

${bento(
  span(6, F('Bohr Energy Levels (H-atom)', '$E_n = -\\frac{13.6}{n^2}\\text{ eV}$', 'As $n$ increases, spacing $\\Delta E$ between successive levels DECREASES (converges to 0).')),
  span(6, F('Max Electrons per Shell', '$2n^2$', '$K(n=1)=2,\\ L(n=2)=8,\\ M(n=3)=18,\\ N(n=4)=32$')),
)}

${MAP('Bohr Shell Model & Energy-Level Convergence', `
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bohr atom model and energy level diagram">
  <circle cx="115" cy="70" r="56" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="115" cy="70" r="38" fill="none" stroke="#64748b" stroke-width="1.3"/>
  <circle cx="115" cy="70" r="22" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <circle cx="115" cy="70" r="9" fill="#ef4444"/>
  <text x="115" y="73" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="8" font-weight="700">p+n</text>
  <circle cx="137" cy="70" r="3.5" fill="#1d4ed8"/>
  <circle cx="115" cy="32" r="3.5" fill="#0f766e"/>
  <circle cx="65" cy="44" r="3.5" fill="#7c3aed"/>
  <text x="148" y="64" fill="#1d4ed8" font-family="system-ui,sans-serif" font-size="9" font-weight="600">n=1 (K)</text>
  <text x="122" y="25" fill="#0f766e" font-family="system-ui,sans-serif" font-size="9" font-weight="600">n=2 (L)</text>
  <text x="16" y="34" fill="#475569" font-family="system-ui,sans-serif" font-size="9" font-weight="600">n=3 (M)</text>

  <line x1="280" y1="120" x2="540" y2="120" stroke="#1d4ed8" stroke-width="2"/>
  <text x="550" y="123" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10" font-weight="600">n = 1   −13.6 eV</text>

  <line x1="280" y1="54" x2="540" y2="54" stroke="#0f766e" stroke-width="1.8"/>
  <text x="550" y="57" fill="#0f766e" font-family="system-ui,sans-serif" font-size="10" font-weight="600">n = 2   −3.4 eV</text>

  <line x1="280" y1="30" x2="540" y2="30" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="550" y="33" fill="#7c3aed" font-family="system-ui,sans-serif" font-size="10" font-weight="600">n = 3   −1.51 eV</text>

  <line x1="280" y1="18" x2="540" y2="18" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 2"/>
  <text x="550" y="21" fill="#475569" font-family="system-ui,sans-serif" font-size="10" font-weight="600">n = ∞    0 eV</text>

  <line x1="255" y1="120" x2="255" y2="54" stroke="#ef4444" stroke-width="1.5"/>
  <text x="247" y="90" text-anchor="end" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">ΔE = 10.2 eV</text>
  <line x1="255" y1="54" x2="255" y2="30" stroke="#ea580c" stroke-width="1.5"/>
  <text x="247" y="45" text-anchor="end" fill="#c2410c" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">ΔE = 1.89 eV</text>
</svg>
`, 'Left: Bohr shells around the nucleus. Right: Energy gaps shrink sharply as n increases (10.2 eV vs 1.89 eV).')}

${T(['Term', 'Definition', 'SSC Example'], [
  ['Isotopes', 'Same $Z$, different $A$ (same element, diff. neutrons)', 'Protium, Deuterium, Tritium (H); C-12, C-14'],
  ['Isobars', 'Same $A$, different $Z$ (different elements)', 'Argon-40 ($Z=18$) and Calcium-40 ($Z=20$)'],
  ['Isotones', 'Same number of neutrons ($A - Z$)', 'C-14 ($N=8$) and O-16 ($N=8$)'],
  ['Isoelectronic', 'Same number of electrons', 'O²⁻, F⁻, Ne, Na⁺, Mg²⁺ (all 10 e⁻)'],
])}

${T(['Decay Type', 'Emitted Particle', 'Change in Z', 'Change in A', 'Key Effect / Penetrating Power'], [
  ['Alpha (α)', '⁴₂He nucleus (2p + 2n)', 'Z − 2', 'A − 4', 'Highest ionising, lowest penetrating power'],
  ['Beta-minus (β⁻)', 'Electron (e⁻) + antineutrino', 'Z + 1', 'No change', 'Neutron converts to proton'],
  ['Beta-plus (β⁺)', 'Positron (e⁺) + neutrino', 'Z − 1', 'No change', 'Proton converts to neutron'],
  ['Gamma (γ)', 'EM photon (high energy)', 'No change', 'No change', 'Highest penetrating, lowest ionising power'],
])}

${key('<b>Nuclear Fission vs Fusion:</b> In both, total mass of products is <b>less than</b> reactants (mass defect $\\Delta m$ converts to energy via $E = \\Delta m c^2$). Fission splits heavy nuclei (U-235 in reactors); Fusion combines light nuclei (H → He in the Sun).')}
${trap('<b>β⁻ increases $Z$ by 1; β⁺ decreases $Z$ by 1.</b> Neither changes mass number $A$. Always read carefully whether the question asks for beta-minus or beta-plus.')}

<h3 data-sec="Periodic Table & Trends">2. Periodic Table &amp; Trends</h3>
${C('Mendeleev arranged elements by atomic mass; <b>Moseley’s Modern Periodic Law</b> (1913) arranges them by <b>atomic number ($Z$)</b> into <b>7 periods</b> and <b>18 groups</b> across four blocks: s (Groups 1–2), p (Groups 13–18), d (Groups 3–12, transition metals), and f (lanthanoids &amp; actinoids).')}

${MAP('Periodic Trends Across Period & Down Group', `
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Periodic table trends diagram">
  <defs>
    <marker id="chem-per-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="130" y="34" width="420" height="82" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
  <text x="340" y="64" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="13" font-weight="700">MODERN PERIODIC TABLE (18 Groups × 7 Periods)</text>
  <text x="340" y="84" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="10.5">Left: Metals (s, d, f blocks)   •   Right: Non-metals &amp; Noble Gases (p block)</text>
  <text x="340" y="102" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="9.5">Effective nuclear charge increases →   |   Number of shells increases ↓</text>

  <line x1="150" y1="20" x2="530" y2="20" stroke="#1e293b" stroke-width="1.8" marker-end="url(#chem-per-arr)"/>
  <text x="340" y="13" text-anchor="middle" fill="#1d4ed8" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Left → Right:  IE ↑   EN ↑   EA ↑   Atomic Radius ↓   Metallic ↓</text>

  <line x1="108" y1="40" x2="108" y2="112" stroke="#1e293b" stroke-width="1.8" marker-end="url(#chem-per-arr)"/>
  <text x="100" y="68" text-anchor="end" fill="#15803d" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">Top → Bottom:</text>
  <text x="100" y="82" text-anchor="end" fill="#15803d" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">Radius ↑  Metallic ↑</text>
  <text x="100" y="96" text-anchor="end" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">IE ↓   EN ↓</text>

  <rect x="130" y="124" width="135" height="22" rx="4" fill="#dbeafe"/>
  <text x="197" y="139" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">Most Metallic: Cs / Fr</text>
  <rect x="275" y="124" width="130" height="22" rx="4" fill="#fee2e2"/>
  <text x="340" y="139" text-anchor="middle" fill="#991b1b" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">Most EN: Fluorine (F)</text>
  <rect x="415" y="124" width="135" height="22" rx="4" fill="#dcfce7"/>
  <text x="482" y="139" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">Highest EA: Chlorine (Cl)</text>
</svg>
`, 'Key periodic extremes: F is most electronegative, Cl has highest electron affinity (electron gain enthalpy), and He has highest ionisation energy.')}

${MATRIX('High-Yield Periodic Facts', [
  ['Smallest atom (radius)', 'Helium (He) / Hydrogen (H in non-nobles)'],
  ['Highest Ionisation Energy', 'Helium (He)'],
  ['Highest Electronegativity', 'Fluorine (F = 4.0 on Pauling scale)'],
  ['Highest Electron Affinity', 'Chlorine (Cl) > Fluorine (F)'],
  ['Liquid at room temp (25 °C)', 'Mercury (Hg, metal) & Bromine (Br, non-metal)'],
  ['Noble gases (Group 18)', 'He, Ne, Ar (most abundant in air), Kr, Xe, Rn'],
])}

<h3 data-sec="Chemical Bonding & Reactions">3. Chemical Bonding &amp; Reactions</h3>
${T(['Bond Type', 'Mechanism', 'Key Properties', 'Examples'], [
  ['Ionic (Electrovalent)', 'Complete transfer of e⁻ (metal → non-metal)', 'High MP/BP, conducts electricity when molten/aq.', 'NaCl, MgO, CaCl₂'],
  ['Covalent', 'Mutual sharing of e⁻ (non-metal + non-metal)', 'Low MP/BP, poor conductors (except graphite)', 'H₂O, CH₄, CO₂, O₂, N₂'],
  ['Coordinate (Dative)', 'Shared pair donated by one atom only', 'Intermediate polarity', 'NH₄⁺, H₃O⁺, SO₂, CO'],
  ['Hydrogen Bond', 'H bonded to F, O, or N attracted to lone pair', 'Raises boiling point, makes ice float on water', 'H₂O, HF, NH₃, DNA'],
])}

${bento(
  span(6, DEF('Oxidation &amp; Reduction (OIL RIG)', '<b>Oxidation Is Loss</b> of electrons (gain of O, loss of H, oxidation number ↑). <b>Reduction Is Gain</b> of electrons (gain of H, loss of O, oxidation number ↓).')),
  span(6, DEF('Oxidising vs Reducing Agent', 'The substance that gets <b>reduced</b> is the oxidising agent (e.g., KMnO₄, O₂, Cl₂). The one that gets <b>oxidised</b> is the reducing agent (e.g., H₂, CO, C).')),
)}

${T(['Reaction Type', 'General Pattern', 'Classic SSC Example'], [
  ['Combination', 'A + B → AB', 'CaO + H₂O → Ca(OH)₂ (slaked lime, exothermic)'],
  ['Decomposition', 'AB → A + B', 'CaCO₃ → CaO + CO₂ (thermal); 2H₂O → 2H₂ + O₂ (electrolysis)'],
  ['Displacement', 'A + BC → AC + B', 'Fe + CuSO₄ → FeSO₄ + Cu (blue turns pale green)'],
  ['Double Displacement', 'AB + CD → AD + CB', 'AgNO₃ + NaCl → AgCl↓ (white ppt) + NaNO₃'],
  ['Neutralisation', 'Acid + Base → Salt + H₂O', 'HCl + NaOH → NaCl + H₂O (exothermic)'],
])}

${key('<b>Reactivity Series (Top → Bottom):</b> <b>K &gt; Na &gt; Ca &gt; Mg &gt; Al &gt; Zn &gt; Fe &gt; Pb &gt; [H] &gt; Cu &gt; Hg &gt; Ag &gt; Au &gt; Pt</b>. Metals above H displace H₂ gas from dilute acids; K and Na are stored in <b>kerosene oil</b>.')}

<h3 data-sec="Acids, Bases & Salts">4. Acids, Bases &amp; Salts</h3>
${C('Acids release $H^+$ ions in water (sour taste, pH &lt; 7); bases release $OH^-$ ions (bitter, soapy, pH &gt; 7). Water-soluble bases are called <b>alkalis</b>.')}

${MAP('The pH Scale (0 to 14) with Common Substances', `
<svg viewBox="0 0 680 122" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="pH scale diagram from 0 to 14">
  <defs>
    <linearGradient id="chem-ph-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="30%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#22c55e"/>
      <stop offset="72%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#4338ca"/>
    </linearGradient>
  </defs>
  <rect x="40" y="34" width="600" height="24" rx="5" fill="url(#chem-ph-grad)"/>
  <text x="40" y="26" text-anchor="middle" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="10" font-weight="700">0</text>
  <text x="126" y="26" text-anchor="middle" fill="#c2410c" font-family="system-ui,sans-serif" font-size="10" font-weight="700">2</text>
  <text x="211" y="26" text-anchor="middle" fill="#b45309" font-family="system-ui,sans-serif" font-size="10" font-weight="700">4</text>
  <text x="297" y="26" text-anchor="middle" fill="#65a30d" font-family="system-ui,sans-serif" font-size="10" font-weight="700">6</text>
  <text x="340" y="26" text-anchor="middle" fill="#15803d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">7</text>
  <text x="426" y="26" text-anchor="middle" fill="#0891b2" font-family="system-ui,sans-serif" font-size="10" font-weight="700">9</text>
  <text x="469" y="26" text-anchor="middle" fill="#0284c7" font-family="system-ui,sans-serif" font-size="10" font-weight="700">10</text>
  <text x="554" y="26" text-anchor="middle" fill="#4f46e5" font-family="system-ui,sans-serif" font-size="10" font-weight="700">12</text>
  <text x="640" y="26" text-anchor="middle" fill="#312e81" font-family="system-ui,sans-serif" font-size="10" font-weight="700">14</text>

  <line x1="83" y1="58" x2="83" y2="76" stroke="#475569" stroke-width="1"/>
  <text x="83" y="88" text-anchor="middle" fill="#1e293b" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Gastric Juice</text>
  <text x="83" y="100" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="8.5">(~1.2)</text>

  <line x1="150" y1="58" x2="150" y2="76" stroke="#475569" stroke-width="1"/>
  <text x="150" y="88" text-anchor="middle" fill="#1e293b" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Lemon</text>
  <text x="150" y="100" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="8.5">(~2.2)</text>

  <line x1="254" y1="58" x2="254" y2="76" stroke="#475569" stroke-width="1"/>
  <text x="254" y="88" text-anchor="middle" fill="#1e293b" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Rain/Milk</text>
  <text x="254" y="100" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="8.5">(5.6 / 6.5)</text>

  <line x1="340" y1="58" x2="340" y2="76" stroke="#15803d" stroke-width="1.3"/>
  <text x="340" y="88" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="9" font-weight="700">Pure Water</text>
  <text x="340" y="100" text-anchor="middle" fill="#15803d" font-family="system-ui,sans-serif" font-size="8.5">Neutral (7.0)</text>

  <line x1="395" y1="58" x2="395" y2="76" stroke="#475569" stroke-width="1"/>
  <text x="395" y="88" text-anchor="middle" fill="#1e293b" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Blood</text>
  <text x="395" y="100" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="8.5">(7.35–7.45)</text>

  <line x1="469" y1="58" x2="469" y2="76" stroke="#475569" stroke-width="1"/>
  <text x="469" y="88" text-anchor="middle" fill="#1e293b" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Milk of Magnesia</text>
  <text x="469" y="100" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="8.5">(~10)</text>

  <line x1="600" y1="58" x2="600" y2="76" stroke="#475569" stroke-width="1"/>
  <text x="600" y="88" text-anchor="middle" fill="#1e293b" font-family="system-ui,sans-serif" font-size="9" font-weight="600">NaOH</text>
  <text x="600" y="100" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="8.5">(~14)</text>

  <text x="190" y="116" text-anchor="middle" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">← STRONGER ACID (H+ ↑)</text>
  <text x="490" y="116" text-anchor="middle" fill="#3730a3" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">STRONGER BASE (OH− ↑) →</text>
</svg>
`, 'Acid rain has pH < 5.6; tooth decay starts below pH 5.5; human blood is tightly buffered around 7.4.')}

${T(['Indicator', 'Colour in Acid', 'Colour in Base', 'Neutral'], [
  ['Litmus (from Lichen)', 'Red', 'Blue', 'Purple'],
  ['Phenolphthalein', 'Colourless', 'Pink', 'Colourless'],
  ['Methyl Orange', 'Red / Pink', 'Yellow', 'Orange'],
  ['Turmeric (natural)', 'Yellow', 'Reddish-brown', 'Yellow'],
])}

${T(['Common Name', 'Chemical Name', 'Formula', 'Primary Use'], [
  ['Baking Soda', 'Sodium hydrogen carbonate', 'NaHCO₃', 'Antacid, baking powder, fire extinguisher'],
  ['Washing Soda', 'Sodium carbonate decahydrate', 'Na₂CO₃·10H₂O', 'Water softening, glass & soap making'],
  ['Bleaching Powder', 'Calcium oxychloride', 'CaOCl₂', 'Water disinfection, bleaching cotton'],
  ['Plaster of Paris (POP)', 'Calcium sulphate hemihydrate', 'CaSO₄·½H₂O', 'Casts, false ceilings (sets with water)'],
  ['Gypsum', 'Calcium sulphate dihydrate', 'CaSO₄·2H₂O', 'Heated at 373 K to make POP; cement retarder'],
  ['Caustic Soda', 'Sodium hydroxide', 'NaOH', 'Soap making (saponification), paper'],
  ['Blue Vitriol', 'Copper(II) sulphate pentahydrate', 'CuSO₄·5H₂O', 'Fungicide, electroplating'],
])}

${MATRIX('Natural Acids — Quick Match', [
  ['Vinegar', 'Acetic acid'],
  ['Lemon / Orange', 'Citric acid'],
  ['Tamarind / Grape', 'Tartaric acid'],
  ['Curd / Sour milk', 'Lactic acid'],
  ['Ant / Nettle sting', 'Formic (methanoic) acid'],
  ['Tomato / Spinach', 'Oxalic acid'],
  ['Apple', 'Malic acid'],
  ['Aqua Regia (3:1)', '3 HCl : 1 HNO₃ (dissolves Au & Pt)'],
])}

<h3 data-sec="Metals, Non-Metals, Ores & Alloys">5. Metals, Non-Metals, Ores &amp; Alloys</h3>
${C('Metals are generally lustrous, malleable, ductile, and good conductors of heat and electricity. <b>Copper</b> has very high thermal conductivity (used in utensil bottoms for even heating). <b>Nichrome</b> (Ni + Cr + Fe) is used in electric heater coils due to its <b>high resistivity</b> and <b>high melting point</b>.')}

${T(['Metal', 'Principal Ore(s)', 'Chemical Formula'], [
  ['Aluminium (Al)', 'Bauxite (main), Cryolite', 'Al₂O₃·2H₂O'],
  ['Iron (Fe)', 'Haematite, Magnetite, Siderite', 'Fe₂O₃, Fe₃O₄, FeCO₃'],
  ['Copper (Cu)', 'Chalcopyrite (Copper pyrites), Malachite', 'CuFeS₂'],
  ['Zinc (Zn)', 'Zinc blende, Calamine', 'ZnS, ZnCO₃'],
  ['Lead (Pb)', 'Galena', 'PbS'],
  ['Mercury (Hg)', 'Cinnabar', 'HgS'],
  ['Silver (Ag)', 'Argentite (Silver glance)', 'Ag₂S'],
  ['Uranium (U)', 'Pitchblende (Uraninite)', 'U₃O₈'],
])}

${T(['Alloy', 'Composition', 'Key Use / SSC Note'], [
  ['Brass', 'Cu + Zn', 'Musical instruments, hardware'],
  ['Bronze', 'Cu + Sn', 'Statues, coins, bells'],
  ['Solder', 'Pb + Sn', 'Electrical welding (low MP)'],
  ['Stainless Steel', 'Fe + Cr + Ni (+ C)', 'Rust-resistant utensils, surgical tools'],
  ['Nichrome', 'Ni + Cr + Fe (+ Mn)', 'Heating elements (high resistivity & MP)'],
  ['Duralumin', 'Al + Cu + Mg + Mn', 'Aircraft bodies (light & strong)'],
  ['German Silver', 'Cu + Zn + Ni', 'Contains NO silver! (ornaments)'],
  ['Amalgam', 'Hg + another metal', 'Dental fillings (Fe, Pt do not form amalgam)'],
])}

${trap('<b>Roasting vs Calcination:</b> <b>Roasting</b> heats <i>sulphide</i> ores in <b>excess air</b> (ZnS → ZnO). <b>Calcination</b> heats <i>carbonate</i> ores in <b>limited/no air</b> (ZnCO₃ → ZnO).')}

<h3 data-sec="Carbon Compounds & Everyday Chemistry">6. Carbon Compounds &amp; Everyday Chemistry</h3>
${C('Carbon forms huge chains due to <b>catenation</b> and <b>tetravalency</b>. Its crystalline allotropes are <b>Diamond</b> (hardest, 3D tetrahedral, insulator), <b>Graphite</b> (hexagonal layers, good conductor, lubricant), and <b>Fullerene</b> (C₆₀ buckyball).')}

${T(['Hydrocarbon Series', 'General Formula', 'Bond Type', 'Example'], [
  ['Alkanes (saturated)', 'CₙH₂ₙ₊₂', 'Single (C–C)', 'Methane (CH₄), Ethane (C₂H₆)'],
  ['Alkenes (unsaturated)', 'CₙH₂ₙ', 'Double (C=C)', 'Ethene (C₂H₄) — fruit ripening'],
  ['Alkynes (unsaturated)', 'CₙH₂ₙ₋₂', 'Triple (C≡C)', 'Ethyne / Acetylene (C₂H₂) — welding'],
])}

${T(['Gas / Substance', 'Formula', 'Key Test / Everyday Fact'], [
  ['Carbon Dioxide', 'CO₂', 'Turns lime water milky; dry ice = solid CO₂'],
  ['Nitrous Oxide', 'N₂O', 'Laughing gas (anaesthetic)'],
  ['Methane', 'CH₄', 'Marsh gas, main component of biogas & CNG'],
  ['LPG', 'Butane + Propane', 'Odour added via ethyl mercaptan (C₂H₅SH)'],
  ['Chlorine', 'Cl₂', 'Greenish-yellow, bleaches moist litmus'],
  ['Hydrogen', 'H₂', 'Burns with a “pop” sound; lightest gas'],
  ['Teflon (PTFE)', '(C₂F₄)ₙ', 'Non-stick cookware coating'],
  ['Vulcanisation', 'Rubber + Sulphur', 'Makes natural rubber hard & elastic'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Alpha Particle Identity (SSC CGL 2025 T1)',
  'What does an alpha particle represent in the process of alpha decay?',
  'An alpha (α) particle is a <b>helium nucleus ($^4_2\\text{He}^{2+}$)</b> consisting of <b>2 protons and 2 neutrons</b> (zero electrons). Thus, alpha decay reduces atomic number $Z$ by 2 and mass number $A$ by 4.')}

${ex('2. Beta Decay Effect on Z and A (SSC CGL 2025 T1)',
  'Which type of radioactive decay increases the atomic number by 1 while keeping the mass number unchanged?',
  '<b>Beta-minus ($\\beta^-$) decay.</b> A neutron transforms into a proton, an electron, and an antineutrino ($n \\to p + e^- + \\bar{\\nu}$). So $Z \\to Z+1$ and $A$ stays constant. <i>(Trap: $\\beta^+$ decay decreases $Z$ by 1.)</i>')}

${ex('3. Nuclear Fission Mass Defect (SSC CGL 2025 T1)',
  'In nuclear fission, the total mass of the products compared to the original reactants is:',
  '<b>Less than the total mass of the reactants.</b> The missing mass (mass defect $\\Delta m$) is converted into a huge amount of binding energy according to Einstein’s $E = \\Delta m c^2$.')}

${ex('4. Bohr Model Energy Gap (SSC CGL 2025 T1)',
  'As we move to higher energy levels (larger $n$) in the Bohr model of a hydrogen atom, the energy difference between successive levels:',
  '<b>Decreases.</b> Since $E_n = -13.6/n^2$ eV, $E_2 - E_1 = 10.2$ eV, whereas $E_3 - E_2 = 1.89$ eV and $E_4 - E_3 = 0.66$ eV.')}

${ex('5. Heating Element &amp; Indicator (SSC CGL 2025 T1/T2)',
  'Why is nichrome used in electric heaters, and which indicator turns red in acid and blue in base?',
  '<b>Nichrome</b> has <b>high electrical resistivity</b> (generates high heat $I^2Rt$) and a <b>high melting point</b> without oxidising easily. The acid-base indicator that turns red in acid and blue in base is <b>litmus</b> (extracted from lichen).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Must-know before exam day', [
  'Alpha: Z−2, A−4 (He nucleus)  |  β⁻: Z+1, A same  |  β⁺: Z−1, A same  |  γ: no change.',
  'Periodic extremes: F = most electronegative, Cl = highest electron affinity, He = highest IE.',
  'Acids & Bases: Litmus (R/B), Phenolphthalein (C/P), Methyl Orange (R/Y). Blood pH ≈ 7.4.',
  'Salts: Baking soda NaHCO₃, Washing soda Na₂CO₃·10H₂O, Bleaching powder CaOCl₂, POP CaSO₄·½H₂O.',
  'Ores & Alloys: Bauxite (Al), Haematite (Fe), Cinnabar (Hg), Galena (Pb); Brass (Cu+Zn), Bronze (Cu+Sn), Solder (Pb+Sn), German silver (no Ag).',
  'Everyday: Copper bottom = high thermal conductivity; Nichrome = high resistivity + MP; Ethyl mercaptan = LPG smell.',
])}
{{CTA}}`
