import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Hydrogen isotopes, hydrides, H₂O₂ & water hardness alongside Group 1 & 2 trends, diagonal relationships, flame tests, Solvay process & biological roles.',
  refs: ['NCERT Class 11 Chemistry Ch. 9 (Hydrogen) & Ch. 10 (The s-Block Elements)', 'NEET UG PYQs (2017–2025)'],
  scope: 'Hydrogen, Isotopes, Hydrides, Water & Hardness, H₂O₂, Heavy Water, Alkali Metals (Group 1), Alkaline Earth Metals (Group 2), Diagonal Relationships, Important Compounds, Biological Importance',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '13 tagged (2017–2025)'],
  ['Weightage', 'Alkali 5 · Alk. Earth 4 · H₂ 4'],
  ['Focus', 'Match-list, trends, A–R & biological ions'],
  ['Traps', 'H–H bond energy, liq. NH₃ amide, BeCl₂'],
])}

${MAP('Big-Picture Concept Map: Hydrogen & s-Block Elements', `<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map connecting Hydrogen, Group 1 Alkali Metals, and Group 2 Alkaline Earth Metals">
  <defs>
    <marker id="sbh-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="230" y="10" width="220" height="32" rx="8" fill="#1e3a5f"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="system-ui,sans-serif">Hydrogen &amp; s-Block (ns¹, ns²)</text>

  <line x1="270" y1="42" x2="115" y2="70" stroke="#475569" stroke-width="1.6" marker-end="url(#sbh-arr)"/>
  <line x1="340" y1="42" x2="340" y2="70" stroke="#475569" stroke-width="1.6" marker-end="url(#sbh-arr)"/>
  <line x1="410" y1="42" x2="565" y2="70" stroke="#475569" stroke-width="1.6" marker-end="url(#sbh-arr)"/>

  <rect x="16" y="72" width="198" height="74" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="115" y="92" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Hydrogen (1s¹)</text>
  <text x="115" y="109" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Isotopes: ¹H, ²D, ³T (β⁻)</text>
  <text x="115" y="124" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Hydrides · Syngas · H₂O₂</text>
  <text x="115" y="139" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Hardness · Heavy Water (D₂O)</text>

  <rect x="241" y="72" width="198" height="74" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="340" y="92" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Group 1 · Alkali (ns¹)</text>
  <text x="340" y="109" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Li, Na, K, Rb, Cs, Fr</text>
  <text x="340" y="124" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Li–Mg diag. · Liq. NH₃ blue</text>
  <text x="340" y="139" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Solvay · NaOH · Na⁺/K⁺ pump</text>

  <rect x="466" y="72" width="198" height="74" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="565" y="92" text-anchor="middle" fill="#047857" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Group 2 · Alk. Earth (ns²)</text>
  <text x="565" y="109" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Be, Mg, Ca, Sr, Ba, Ra</text>
  <text x="565" y="124" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Be–Al diag. · BeCl₂ covalent</text>
  <text x="565" y="139" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">PoP · Cement · Mg²⁺/Ca²⁺ roles</text>
</svg>`, 'Every NEET question maps to one of these three pillars: hydrogen chemistry, Group 1 alkali trends &amp; compounds, or Group 2 alkaline earth anomalies &amp; salts.')}

<h3 data-sec="Hydrogen, Isotopes &amp; Dihydrogen">1. Hydrogen, Isotopes &amp; Dihydrogen</h3>
${C('Hydrogen ($1s^1$) resembles <b>alkali metals</b> (loses $1e^-$ to form $\\mathrm{H^+}$, forms oxides/halides/sulphides) and <b>halogens</b> (gains $1e^-$ to form $\\mathrm{H^-}$, diatomic gas, high IE). Because its ionisation enthalpy ($1312\\text{ kJ mol}^{-1}$) is much closer to halogens than to alkali metals, it is placed separately at the top of the periodic table.')}

${T(['Isotope', 'Symbol', 'Mass No. (n)', 'Abundance', 'Key Property / Use'], [
  ['Protium', '$^1_1\\mathrm{H}$', '1 (0 neutrons)', '99.985%', 'Most abundant; ordinary water'],
  ['Deuterium (heavy H)', '$^2_1\\mathrm{H}$ or D', '2 (1 neutron)', '0.0156%', 'Forms $\\mathrm{D_2O}$; reaction mechanism tracer'],
  ['Tritium', '$^3_1\\mathrm{H}$ or T', '3 (2 neutrons)', '$\\sim 10^{-15}\\%$', 'Radioactive ($\\beta^-$ emitter, $t_{1/2}=12.33\\text{ yr}$)'],
])}

${bento(
  span(6, F('Synthesis gas (Water gas)', '$\\mathrm{C(s) + H_2O(g) \\xrightarrow{1270\\,K} CO(g) + H_2(g)}$', 'Coal gasification; also from hydrocarbons')),
  span(6, F('Water-gas shift reaction', '$\\mathrm{CO(g) + H_2O(g) \\xrightarrow[FeCrO_4]{673\\,K} CO_2(g) + H_2(g)}$', 'Boosts $\\mathrm{H_2}$ yield; $\\mathrm{CO_2}$ scrubbed by sodium arsenite')),
  span(6, F('Lab preparation', '$\\mathrm{Zn + 2HCl \\to ZnCl_2 + H_2\\uparrow}$', 'Or $\\mathrm{Zn + 2NaOH \\to Na_2ZnO_2 + H_2\\uparrow}$')),
  span(6, F('H–H bond dissociation enthalpy', '$\\Delta H_{\\text{diss}} = 435.88\\text{ kJ mol}^{-1}$', '<b>HIGHEST</b> for any single bond between two atoms of an element')),
)}

${NCERT('Due to the high H–H bond dissociation enthalpy, dihydrogen is relatively inert at room temperature; reactions proceed via catalysts or high temperature.')}
${trap('<b>NEET 2023 PYQ Trap:</b> Statement saying "H–H bond dissociation enthalpy is <i>lowest</i>" is <b>FALSE</b>. It is the <i>highest</i> single-bond enthalpy between two atoms of any element. Also, $\\mathrm{H_2}$ reduces oxides of metals <b>less active than iron</b> (e.g. CuO, PbO, Fe₃O₄ partially) — NOT highly electropositive metals like Na, K, Al.')}

<h3 data-sec="Hydrides Classification">2. Hydrides Classification</h3>
${C('Binary compounds of hydrogen with other elements (except noble gases) fall into three classes. NEET frequently asks <b>match-the-column</b> questions on hydride nature.')}

${MATRIX('Classification of Hydrides', ['Hydride Type', 'Elements / Examples', 'Bonding &amp; Key Properties'], [
  ['<b>Ionic / Saline</b>', 's-block (except Be, Mg); e.g. $\\mathrm{NaH, KH, CaH_2}$', 'Stoichiometric, crystalline, non-volatile, high m.p.; conduct electricity in <b>molten</b> state (liberate $\\mathrm{H_2}$ at anode). $\\mathrm{BeH_2, MgH_2}$ are polymeric/covalent.'],
  ['<b>Covalent — Electron-deficient</b>', 'Group 13; e.g. $\\mathrm{B_2H_6, (AlH_3)_n}$', 'Too few electrons for conventional Lewis structure; act as <b>Lewis acids</b> (electron acceptors).'],
  ['<b>Covalent — Electron-precise</b>', 'Group 14; e.g. $\\mathrm{CH_4, SiH_4, GeH_4}$', 'Exact electrons needed for bonds; tetrahedral geometry.'],
  ['<b>Covalent — Electron-rich</b>', 'Groups 15–17; e.g. $\\mathrm{NH_3, H_2O, HF}$', 'Carry lone pairs; act as <b>Lewis bases</b>; show strong H-bonding (high b.p.).'],
  ['<b>Metallic / Interstitial</b>', 'd- &amp; f-block (Groups 3–5, 10–12; <i>hydride gap</i>: Groups 7–9)', 'Non-stoichiometric (e.g. $\\mathrm{LaH_{2.87}, TiH_{1.5-1.8}}$); conduct heat &amp; electricity; store hydrogen.'],
])}

${key('Quick mnemonic for match-list PYQs: <b>B₂H₆ = electron-deficient</b>, <b>GeH₄/CH₄ = electron-precise</b>, <b>HF/NH₃/H₂O = electron-rich</b>, <b>MgH₂/NaH = ionic (though MgH₂ has significant covalent character, NCERT/NEET classifies it ionic in match-lists)</b>.')}

<h3 data-sec="Water, Hardness &amp; Heavy Water">3. Water, Hardness &amp; Heavy Water (D₂O)</h3>
${C('Hard water contains dissolved $\\mathrm{Ca^{2+}}$ and $\\mathrm{Mg^{2+}}$ ions and does not lather with soap because insoluble scum ($\\mathrm{(RCOO)_2Ca/Mg}$) precipitates.')}

${VS(
  'Temporary Hardness',
  ['Caused by <b>bicarbonates</b>: $\\mathrm{Ca(HCO_3)_2, Mg(HCO_3)_2}$', '<b>Boiling:</b> decomposes bicarbonates to insoluble $\\mathrm{Mg(OH)_2\\downarrow}$ and $\\mathrm{CaCO_3\\downarrow}$', '<b>Clark’s method:</b> calculated slaked lime $\\mathrm{Ca(OH)_2}$ precipitates $\\mathrm{CaCO_3\\downarrow}$ and $\\mathrm{Mg(OH)_2\\downarrow}$'],
  'Permanent Hardness',
  ['Caused by <b>chlorides &amp; sulphates</b>: $\\mathrm{CaCl_2, MgCl_2, CaSO_4, MgSO_4}$', '<b>Washing soda ($\\mathrm{Na_2CO_3}$):</b> precipitates $\\mathrm{CaCO_3/MgCO_3}$', '<b>Calgon’s method:</b> $\\mathrm{Na_6P_6O_{18}}$ sequesters $\\mathrm{Ca^{2+}/Mg^{2+}}$ as soluble complexes', '<b>Ion-exchange (Permutit/zeolite):</b> $\\mathrm{Na_2Al_2Si_2O_8\\cdot xH_2O}$ swaps $\\mathrm{Na^+}$ for $\\mathrm{Ca^{2+}/Mg^{2+}}$', '<b>Synthetic resin:</b> cation ($\mathrm{RSO_3H}$) + anion ($\mathrm{RNH_3OH}$) exchangers give pure demineralised water']
)}

${bento(
  span(6, F('Clark’s reaction (Mg)', '$\\mathrm{Mg(HCO_3)_2 + 2Ca(OH)_2 \\to 2CaCO_3\\downarrow + Mg(OH)_2\\downarrow + 2H_2O}$', 'Note: $\\mathrm{Mg(OH)_2}$ precipitates, not $\\mathrm{MgCO_3}$ (lower $K_{sp}$)')),
  span(6, F('Heavy water ($\\mathrm{D_2O}$)', 'Moderator in nuclear reactors · exchange reaction tracer', 'Higher b.p. (374.4 K), m.p. (276.8 K) &amp; density than $\\mathrm{H_2O}$')),
)}

<h3 data-sec="Hydrogen Peroxide (H₂O₂)">4. Hydrogen Peroxide (H₂O₂)</h3>
${C('$\\mathrm{H_2O_2}$ has a <b>non-planar, open-book structure</b> to minimise lone-pair–lone-pair repulsion between the two oxygen atoms. It is a weaker acid than water? No — it is a slightly <b>stronger acid</b> than $\\mathrm{H_2O}$ ($K_a \\approx 10^{-12}$) and acts as both <b>oxidising</b> and <b>reducing</b> agent in acidic and basic media.')}

<div class="diagram-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Open-book non-planar structure of H2O2 in gas phase and solid phase">
  <rect x="10" y="8" width="320" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="170" y="28" text-anchor="middle" fill="#1e3a5f" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Gas Phase (Open-Book)</text>
  <polygon points="105,60 155,44 155,112 105,128" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.2"/>
  <polygon points="155,44 235,54 235,122 155,112" fill="#e0f2fe" fill-opacity="0.55" stroke="#0284c7" stroke-width="1.2"/>
  <line x1="155" y1="68" x2="155" y2="100" stroke="#dc2626" stroke-width="2.5"/>
  <circle cx="155" cy="68" r="9" fill="#dc2626"/>
  <circle cx="155" cy="100" r="9" fill="#dc2626"/>
  <text x="155" y="72" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="system-ui,sans-serif">O</text>
  <text x="155" y="104" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="system-ui,sans-serif">O</text>
  <line x1="155" y1="68" x2="115" y2="86" stroke="#334155" stroke-width="2"/>
  <line x1="155" y1="100" x2="215" y2="86" stroke="#334155" stroke-width="2"/>
  <circle cx="115" cy="86" r="7.5" fill="#1e293b"/>
  <circle cx="215" cy="86" r="7.5" fill="#1e293b"/>
  <text x="115" y="90" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="system-ui,sans-serif">H</text>
  <text x="215" y="90" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="system-ui,sans-serif">H</text>
  <text x="170" y="138" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Dihedral = 111.5° · ∠OOH = 94.8° · O–O = 147.5 pm</text>

  <rect x="350" y="8" width="320" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="510" y="28" text-anchor="middle" fill="#1e3a5f" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Solid Phase (110 K, H-bonded)</text>
  <polygon points="448,58 495,44 495,112 448,126" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="1.2"/>
  <polygon points="495,44 565,58 565,126 495,112" fill="#fde68a" fill-opacity="0.45" stroke="#b45309" stroke-width="1.2"/>
  <line x1="495" y1="68" x2="495" y2="100" stroke="#dc2626" stroke-width="2.5"/>
  <circle cx="495" cy="68" r="9" fill="#dc2626"/>
  <circle cx="495" cy="100" r="9" fill="#dc2626"/>
  <text x="495" y="72" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="system-ui,sans-serif">O</text>
  <text x="495" y="104" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="system-ui,sans-serif">O</text>
  <line x1="495" y1="68" x2="458" y2="88" stroke="#334155" stroke-width="2"/>
  <line x1="495" y1="100" x2="548" y2="84" stroke="#334155" stroke-width="2"/>
  <circle cx="458" cy="88" r="7.5" fill="#1e293b"/>
  <circle cx="548" cy="84" r="7.5" fill="#1e293b"/>
  <text x="458" y="92" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="system-ui,sans-serif">H</text>
  <text x="548" y="88" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="system-ui,sans-serif">H</text>
  <text x="510" y="138" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Dihedral = 90.2° · ∠OOH = 101.9° · O–O = 145.8 pm</text>
</svg>
</div>

${bento(
  span(6, F('Volume strength &amp; Molarity', '$\\text{Volume strength} = 11.2 \\times M = 5.6 \\times N$', '$10\\text{ V H}_2\\text{O}_2 \\approx 3\\%\\text{ w/v} \\approx 0.89\\text{ M}$')),
  span(6, F('Storage &amp; Decomposition', '$2\\mathrm{H_2O_2 \\xrightarrow{h\\nu/MnO_2} 2H_2O + O_2}$', 'Stored in wax-lined glass/plastic bottles with <b>urea</b> stabiliser')),
)}

<h3 data-sec="Group 1: Alkali Metals">5. Group 1: Alkali Metals ($ns^1$)</h3>
${C('Soft, silvery-white metals with very low IE₁ and strongly negative $E^\\circ$. <b>Atomic/ionic radius</b> increases down the group; <b>IE₁ and hydration enthalpy</b> decrease down the group. <b>Density anomaly:</b> K is <i>lighter</i> than Na ($\\mathrm{Li < K < Na < Rb < Cs}$) due to sudden volume increase from 3d subshell availability.')}

<div class="diagram-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 154" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Periodic trends down Group 1 and Group 2 for atomic radius, ionization enthalpy, and hydration enthalpy">
  <rect x="8" y="6" width="664" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="26" text-anchor="middle" fill="#1e3a5f" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Periodic Trends Down Group 1 (Li → Cs) &amp; Group 2 (Be → Ba)</text>
  <line x1="60" y1="120" x2="630" y2="120" stroke="#64748b" stroke-width="1.5"/>
  <line x1="60" y1="42" x2="60" y2="120" stroke="#64748b" stroke-width="1.5"/>
  <text x="140" y="136" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui,sans-serif">Li / Be</text>
  <text x="260" y="136" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui,sans-serif">Na / Mg</text>
  <text x="380" y="136" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui,sans-serif">K / Ca</text>
  <text x="500" y="136" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui,sans-serif">Rb / Sr</text>
  <text x="610" y="136" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui,sans-serif">Cs / Ba</text>
  <!-- Atomic radius (increasing) -->
  <polyline points="140,104 260,88 380,72 500,59 610,48" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <circle cx="140" cy="104" r="3.5" fill="#2563eb"/><circle cx="610" cy="48" r="3.5" fill="#2563eb"/>
  <text x="530" y="47" fill="#1d4ed8" font-size="10.2" font-weight="700" font-family="system-ui,sans-serif">Atomic / Ionic Radius ↑</text>
  <!-- IE1 (decreasing) -->
  <polyline points="140,48 260,68 380,82 500,93 610,102" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <circle cx="140" cy="48" r="3.5" fill="#dc2626"/><circle cx="610" cy="102" r="3.5" fill="#dc2626"/>
  <text x="152" y="48" fill="#b91c1c" font-size="10.2" font-weight="700" font-family="system-ui,sans-serif">IE₁ ↓ (Electronegativity ↓)</text>
  <!-- Hydration enthalpy (decreasing sharply) -->
  <polyline points="140,56 260,80 380,96 500,107 610,113" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="6,4"/>
  <text x="385" y="112" fill="#047857" font-size="10.2" font-weight="700" font-family="system-ui,sans-serif">|ΔhydH| ↓ (Li⁺ &amp; Be²⁺ highest)</text>
</svg>
</div>

${T(['Property / Reaction', 'Group 1 Key Facts', 'High-Yield Exception / Trap'], [
  ['<b>Reducing power (aq.)</b>', '$\\mathrm{Li > Cs > Rb > K > Na}$', 'Li is strongest despite highest IE₁ due to huge $\\Delta_{\\text{hyd}}H$'],
  ['<b>Oxides in excess $\\mathrm{O_2}$</b>', 'Li → $\\mathrm{Li_2O}$ (oxide); Na → $\\mathrm{Na_2O_2}$ (peroxide); K, Rb, Cs → $\\mathrm{MO_2}$ (superoxide)', '$\\mathrm{KO_2}$ absorbs $\\mathrm{CO_2}$ and releases $\\mathrm{O_2}$ (submarines/space)'],
  ['<b>Liquid $\\mathrm{NH_3}$ solution</b>', 'Deep <b>blue</b>, conducting, <b>paramagnetic</b> reducing agent', 'Due to <b>ammoniated electrons</b> $\\mathrm{[e(NH_3)_y]^-}$ — NOT amide!'],
  ['<b>Concentrated in $\\mathrm{NH_3}$</b>', 'Turns <b>bronze</b>, becomes <b>diamagnetic</b>', 'Electron pairing at high metal concentration'],
  ['<b>Biological role</b>', '$\\mathrm{Na^+}$: extracellular, nerve signals, water balance · $\\mathrm{K^+}$: intracellular, enzyme activation, glucose oxidation to ATP', 'Na–K pump maintains cell potential (NEET 2020)'],
])}

${key('<b>Lithium–Magnesium Diagonal Relationship:</b> Both are harder than their group mates, form normal oxides ($\\mathrm{Li_2O, MgO}$), form nitrides directly ($\\mathrm{Li_3N, Mg_3N_2}$), have thermally unstable carbonates/nitrates, and their chlorides ($\\mathrm{LiCl, MgCl_2}$) are deliquescent and soluble in ethanol.')}

<h3 data-sec="Flame Test Colours (Groups 1 &amp; 2)">6. Flame Test Colours (Groups 1 &amp; 2)</h3>
${C('Heat excites outer valence electrons to higher energy levels; upon returning, they emit visible photons. <b>Be and Mg</b> have very high IE — flame energy cannot excite their electrons, so they give <b>no flame colour</b>.')}

<div class="diagram-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flame test colours for Group 1 and Group 2 metals">
  <rect x="8" y="8" width="664" height="84" rx="8" fill="#0f172a"/>
  <text x="340" y="25" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Flame Test Colours · Characteristic Visible Emission</text>

  <rect x="20" y="36" width="76" height="44" rx="6" fill="#dc2626"/>
  <text x="58" y="56" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Li</text>
  <text x="58" y="72" text-anchor="middle" fill="#fee2e2" font-size="9.5" font-family="system-ui,sans-serif">Crimson red</text>

  <rect x="104" y="36" width="76" height="44" rx="6" fill="#eab308"/>
  <text x="142" y="56" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Na</text>
  <text x="142" y="72" text-anchor="middle" fill="#1e293b" font-size="9.5" font-family="system-ui,sans-serif">Golden yellow</text>

  <rect x="188" y="36" width="76" height="44" rx="6" fill="#9333ea"/>
  <text x="226" y="56" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">K</text>
  <text x="226" y="72" text-anchor="middle" fill="#f3e8ff" font-size="9.5" font-family="system-ui,sans-serif">Violet (lilac)</text>

  <rect x="272" y="36" width="76" height="44" rx="6" fill="#be123c"/>
  <text x="310" y="56" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Rb</text>
  <text x="310" y="72" text-anchor="middle" fill="#ffe4e6" font-size="9.5" font-family="system-ui,sans-serif">Red-violet</text>

  <rect x="356" y="36" width="76" height="44" rx="6" fill="#2563eb"/>
  <text x="394" y="56" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Cs</text>
  <text x="394" y="72" text-anchor="middle" fill="#dbeafe" font-size="9.5" font-family="system-ui,sans-serif">Blue</text>

  <rect x="440" y="36" width="76" height="44" rx="6" fill="#ea580c"/>
  <text x="478" y="56" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Ca</text>
  <text x="478" y="72" text-anchor="middle" fill="#ffedd5" font-size="9.5" font-family="system-ui,sans-serif">Brick red</text>

  <rect x="524" y="36" width="66" height="44" rx="6" fill="#e11d48"/>
  <text x="557" y="56" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Sr</text>
  <text x="557" y="72" text-anchor="middle" fill="#ffe4e6" font-size="9.5" font-family="system-ui,sans-serif">Crimson</text>

  <rect x="598" y="36" width="66" height="44" rx="6" fill="#16a34a"/>
  <text x="631" y="56" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Ba</text>
  <text x="631" y="72" text-anchor="middle" fill="#dcfce7" font-size="9.5" font-family="system-ui,sans-serif">Apple green</text>
</svg>
</div>

<h3 data-sec="Group 2: Alkaline Earth Metals">7. Group 2: Alkaline Earth Metals ($ns^2$)</h3>
${C('Smaller radii, higher IE₁ and IE₂, and higher hydration enthalpies than Group 1. <b>Be</b> shows anomalous behaviour and a <b>diagonal relationship with Al</b>: both form amphoteric oxides/hydroxides ($\\mathrm{Be(OH)_2, Al(OH)_3}$), covalent halides with bridged polymeric/dimeric structures ($\\mathrm{BeCl_2, AlCl_3}$), and resist acid attack due to passive oxide film.')}

<div class="diagram-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lattice enthalpy versus hydration enthalpy governing solubility of Group 2 sulphates and hydroxides">
  <rect x="8" y="6" width="664" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" fill="#1e3a5f" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Solubility of Group 2 Salts: Lattice (U) vs Hydration (ΔhydH) Enthalpy</text>

  <rect x="24" y="38" width="308" height="82" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
  <text x="178" y="56" text-anchor="middle" fill="#047857" font-size="11.2" font-weight="700" font-family="system-ui,sans-serif">Hydroxides: Be(OH)₂ → Ba(OH)₂</text>
  <text x="178" y="74" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Small OH⁻ ⇒ U drops FASTER than ΔhydH</text>
  <text x="178" y="92" text-anchor="middle" fill="#047857" font-size="10.8" font-weight="700" font-family="system-ui,sans-serif">Solubility INCREASES down the group ↑</text>
  <text x="178" y="109" text-anchor="middle" fill="#475569" font-size="9.6" font-family="system-ui,sans-serif">Basicity also ↑ · Be(OH)₂ is AMPHOTERIC</text>

  <rect x="348" y="38" width="308" height="82" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="502" y="56" text-anchor="middle" fill="#1d4ed8" font-size="11.2" font-weight="700" font-family="system-ui,sans-serif">Sulphates &amp; Carbonates: Be → Ba</text>
  <text x="502" y="74" text-anchor="middle" fill="#334155" font-size="10.2" font-family="system-ui,sans-serif">Large SO₄²⁻/CO₃²⁻ ⇒ ΔhydH drops FASTER than U</text>
  <text x="502" y="92" text-anchor="middle" fill="#1d4ed8" font-size="10.8" font-weight="700" font-family="system-ui,sans-serif">Solubility DECREASES down the group ↓</text>
  <text x="502" y="109" text-anchor="middle" fill="#475569" font-size="9.6" font-family="system-ui,sans-serif">Thermal stability of MCO₃ ↑ (BeCO₃ &lt; ... &lt; BaCO₃)</text>
</svg>
</div>

${bento(
  span(6, F('BeCl₂ structure', 'Solid: polymeric chain · Vapour (&lt;1200 K): dimer · &gt;1200 K: linear monomer', 'Covalent &amp; soluble in organic solvents (NEET 2021)')),
  span(6, F('Biological Mg²⁺ &amp; Ca²⁺', '$\\mathrm{Mg^{2+}}$: chlorophyll, ATP phosphate-transfer enzymes · $\\mathrm{Ca^{2+}}$: bones, teeth, clotting', 'Avg. adult: 25 g Mg, 1200 g Ca (NEET 2019)')),
)}

<h3 data-sec="Important Industrial Compounds &amp; Solvay Process">8. Important Compounds &amp; Solvay Process</h3>
${C('The <b>Solvay process</b> manufactures washing soda ($\\mathrm{Na_2CO_3\\cdot 10H_2O}$) cheaply using brine, $\\mathrm{NH_3}$, and $\\mathrm{CO_2}$ (from $\\mathrm{CaCO_3}$). It <b>cannot</b> be used for $\\mathrm{K_2CO_3}$ because $\\mathrm{KHCO_3}$ is too soluble to precipitate.')}

<div class="diagram-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solvay process flow diagram for sodium carbonate manufacture">
  <defs>
    <marker id="sbh-sol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a5f"/>
    </marker>
  </defs>
  <rect x="12" y="20" width="136" height="50" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="80" y="42" text-anchor="middle" fill="#92400e" font-size="10.8" font-weight="700" font-family="system-ui,sans-serif">Brine + NH₃ + CO₂</text>
  <text x="80" y="58" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Carbonation tower</text>

  <line x1="148" y1="45" x2="180" y2="45" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#sbh-sol)"/>

  <rect x="182" y="20" width="144" height="50" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="254" y="42" text-anchor="middle" fill="#1d4ed8" font-size="10.8" font-weight="700" font-family="system-ui,sans-serif">NaHCO₃ (s) ppt.</text>
  <text x="254" y="58" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">+ NH₄Cl (aq) filtrate</text>

  <line x1="326" y1="45" x2="362" y2="45" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#sbh-sol)"/>

  <rect x="364" y="20" width="142" height="50" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="435" y="42" text-anchor="middle" fill="#047857" font-size="10.8" font-weight="700" font-family="system-ui,sans-serif">Heat (Δ) Calcination</text>
  <text x="435" y="58" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">→ Na₂CO₃ + CO₂ + H₂O</text>

  <line x1="506" y1="45" x2="540" y2="45" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#sbh-sol)"/>

  <rect x="542" y="20" width="126" height="50" rx="7" fill="#1e3a5f"/>
  <text x="605" y="42" text-anchor="middle" fill="#fff" font-size="10.8" font-weight="700" font-family="system-ui,sans-serif">Washing Soda</text>
  <text x="605" y="58" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="system-ui,sans-serif">Na₂CO₃·10H₂O</text>

  <line x1="254" y1="70" x2="254" y2="92" stroke="#1e3a5f" stroke-width="1.4" marker-end="url(#sbh-sol)"/>
  <rect x="130" y="94" width="250" height="28" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.1"/>
  <text x="255" y="112" text-anchor="middle" fill="#1e293b" font-size="9.8" font-family="system-ui,sans-serif">NH₄Cl + Ca(OH)₂ → 2NH₃↑ (recycled) + CaCl₂ (by-product)</text>
</svg>
</div>

${T(['Compound', 'Formula &amp; Preparation', 'Key Uses / Properties'], [
  ['<b>Caustic soda</b>', '$\\mathrm{NaOH}$ · Castner–Kellner cell (Hg cathode)', 'Soap, paper, petroleum refining, reagent'],
  ['<b>Quick lime</b>', '$\\mathrm{CaO}$ · $\\mathrm{CaCO_3 \\xrightarrow{1070-1270\\,K} CaO + CO_2}$', 'Cement, flux; slakes vigorously with water'],
  ['<b>Slaked lime</b>', '$\\mathrm{Ca(OH)_2}$ · $\\mathrm{CaO + H_2O}$', 'Whitewash, mortar, Clark’s method; bleaching powder with $\\mathrm{Cl_2}$'],
  ['<b>Plaster of Paris</b>', '$\\mathrm{CaSO_4\\cdot\\tfrac{1}{2}H_2O}$ · Gypsum heated at <b>393 K</b>', 'Sets back to gypsum ($\\cdot 2H_2O$); &gt;393 K gives <i>dead burnt plaster</i> ($\\mathrm{CaSO_4}$)'],
  ['<b>Portland cement</b>', 'CaO 50–60%, $\\mathrm{SiO_2}$ 20–25%, $\\mathrm{Al_2O_3}$ 5–10%, MgO 2–3%', '<b>Gypsum (2–3%)</b> added to slow down setting time'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2023 — Metallic Na in Liquid Ammonia (Assertion–Reason)',
  'Assertion A: Metallic sodium dissolves in liquid ammonia giving a deep blue solution, which is paramagnetic. Reason R: The deep blue solution is due to the formation of amide.',
  '<b>A is true, R is false.</b> The deep blue colour, electrical conductivity, and paramagnetism arise from <b>ammoniated electrons</b> $\\mathrm{[e(NH_3)_y]^-}$. Sodium amide ($\\mathrm{NaNH_2}$) forms only slowly on standing or with catalysts.')}

${ex('2. NEET 2023 — Incorrect Statements about Hydrogen',
  'Which statements are NOT correct? (A) $\\mathrm{H_2}$ reduces heavy metal oxides to metals. (B) $\\mathrm{D_2O}$ is used to study reaction mechanisms. (C) $\\mathrm{H_2}$ makes saturated fats from oils. (D) H–H bond dissociation enthalpy is lowest among single bonds.',
  '<b>(D) is incorrect</b> (and any claim that $\\mathrm{H_2}$ reduces highly electropositive metal oxides like Na/K/Al). The H–H bond dissociation enthalpy ($435.88\\text{ kJ mol}^{-1}$) is the <b>highest</b> for any single bond between two atoms of an element.')}

${ex('3. NEET 2022 — Match the Hydrides',
  'Match: (a) $\\mathrm{MgH_2}$, (b) $\\mathrm{GeH_4}$, (c) $\\mathrm{B_2H_6}$, (d) $\\mathrm{HF}$ with (i) electron-precise, (ii) electron-deficient, (iii) electron-rich, (iv) ionic.',
  '<b>(a)–(iv), (b)–(i), (c)–(ii), (d)–(iii).</b> $\\mathrm{GeH_4}$ (Group 14) is electron-precise, $\\mathrm{B_2H_6}$ (Group 13) is electron-deficient, and $\\mathrm{HF}$ (Group 17) is electron-rich.')}

${ex('4. NEET 2021 — Covalent Alkaline Earth Halide',
  'Among $\\mathrm{BeCl_2, MgCl_2, CaCl_2, BaCl_2}$, which halide is covalent and soluble in organic solvents?',
  '<b>$\\mathrm{BeCl_2}$.</b> By Fajan’s rules, tiny $\\mathrm{Be^{2+}}$ has the highest polarising power, giving $\\mathrm{BeCl_2}$ predominantly covalent character (polymeric solid, dimeric vapour).')}

${ex('5. NEET 2019 — Amphoteric Hydroxide &amp; Temporary Hardness',
  '(i) Which Group 2 hydroxide is amphoteric? (ii) Name the method used to remove temporary hardness.',
  '<b>(i) $\\mathrm{Be(OH)_2}$</b> (dissolves in both acid and alkali to form beryllate $\\mathrm{[Be(OH)_4]^{2-}}$). <b>(ii) Clark’s method</b> (or boiling) removes temporary hardness caused by $\\mathrm{Ca(HCO_3)_2}$ and $\\mathrm{Mg(HCO_3)_2}$.')}

${ex('6. NEET 2020 &amp; 2019 — Biological Roles of s-Block Ions',
  'Which metal ion activates enzymes for glucose oxidation to ATP and transmits nerve signals with $\\mathrm{Na^+}$? Which alkaline earth ion is the cofactor for ATP phosphate-transfer enzymes?',
  '<b>$\\mathrm{K^+}$</b> (potassium) works with $\\mathrm{Na^+}$ in nerve transmission and activates intracellular enzymes. <b>$\\mathrm{Mg^{2+}}$</b> (magnesium) is the cofactor for all enzymes utilising ATP in phosphate transfer.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>H–H bond energy:</b> highest single-bond enthalpy between two identical atoms (not lowest).',
  '<b>Hydrides:</b> Group 13 = deficient ($\\mathrm{B_2H_6}$); Group 14 = precise ($\\mathrm{GeH_4}$); Groups 15–17 = rich ($\\mathrm{NH_3, H_2O, HF}$).',
  '<b>$\mathrm{H_2O_2}$ structure:</b> non-planar open-book; gas dihedral $111.5^\\circ$, solid dihedral $90.2^\\circ$.',
  '<b>Liq. $\\mathrm{NH_3}$ + alkali metal:</b> deep blue &amp; paramagnetic due to <b>ammoniated electrons</b> (turns bronze &amp; diamagnetic when concentrated).',
  '<b>Flame colours:</b> Li crimson, Na yellow, K violet, Rb red-violet, Cs blue; Ca brick red, Sr crimson, Ba apple green; Be &amp; Mg none.',
  '<b>Solvay process:</b> only for $\\mathrm{Na_2CO_3}$ (not $\\mathrm{K_2CO_3}$ because $\\mathrm{KHCO_3}$ is too soluble); $\\mathrm{CaCl_2}$ is the by-product.',
  '<b>Diagonal pairs:</b> Li–Mg and Be–Al; $\\mathrm{Be(OH)_2}$ is amphoteric and $\\mathrm{BeCl_2}$ is covalent.',
  '<b>PoP &amp; Cement:</b> PoP = $\\mathrm{CaSO_4\\cdot\\tfrac{1}{2}H_2O}$ (at 393 K); gypsum slows cement setting.',
  '<b>Bio ions:</b> $\\mathrm{Na^+/K^+}$ (nerve signals, glucose → ATP), $\\mathrm{Mg^{2+}}$ (chlorophyll, ATP transfer), $\\mathrm{Ca^{2+}}$ (bones, clotting).',
])}
{{CTA}}`
