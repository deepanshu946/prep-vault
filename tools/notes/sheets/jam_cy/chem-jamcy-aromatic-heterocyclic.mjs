import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY revision sheet on Hückel aromaticity, annulenes, electrophilic aromatic substitution (EAS), reactivity/directing effects, and 5-/6-membered & fused heterocycles.',
  refs: ['Clayden, Greeves & Warren — Organic Chemistry', 'Morrison & Boyd / Solomons & Fryhle', 'IIT JAM CY Official PYQs (2016–2026)'],
  scope: 'Aromaticity, anti-aromaticity, non-aromaticity, Frost circles, annulenes, polycyclic & heterocyclic aromaticity, EAS mechanism, EDG/EWG directing groups, Friedel-Crafts, naphthalene, pyrrole, furan, thiophene, pyridine, quinoline, isoquinoline, indole, Paal-Knorr, Skraup, Bischler-Napieralski, Chichibabin.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '14 total (7 MCQ, 4 MSQ, 3 NAT)'],
  ['Subtopic Split', 'Heterocycles: 8 | EAS & Arom.: 6'],
  ['High-Yield Core', 'Counting aromatic/anti-aromatic rings, EAS rates'],
  ['Top JAM Traps', 'Pyrrole vs pyridine basicity, FC rearrangement, C2 vs C3'],
])}

${MAP('Big-Picture Concept Map — Aromaticity & Heterocyclic Chemistry', `<svg id="ah-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="ah-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="118" height="48" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="67" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">Aromaticity</text>
  <text x="67" y="55" text-anchor="middle" font-size="9.5" fill="#4338ca">4n+2, Frost, Annulenes</text>

  <line x1="126" y1="44" x2="146" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#ah-arr)"/>

  <rect x="148" y="20" width="122" height="48" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="209" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#064e3b">EAS Mechanism</text>
  <text x="209" y="55" text-anchor="middle" font-size="9.5" fill="#047857">σ-Complex, EDG / EWG</text>

  <line x1="270" y1="44" x2="290" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#ah-arr)"/>

  <rect x="292" y="20" width="124" height="48" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="354" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">5-Ring π-Excessive</text>
  <text x="354" y="55" text-anchor="middle" font-size="9.5" fill="#b45309">Pyrrole, Furan, Thiophene</text>

  <line x1="416" y1="44" x2="436" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#ah-arr)"/>

  <rect x="438" y="20" width="114" height="48" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="495" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">6-Ring π-Deficient</text>
  <text x="495" y="55" text-anchor="middle" font-size="9.5" fill="#b91c1c">Pyridine (NAS / EAS)</text>

  <line x1="552" y1="44" x2="572" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#ah-arr)"/>

  <rect x="574" y="20" width="98" height="48" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="623" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">Fused Rings</text>
  <text x="623" y="55" text-anchor="middle" font-size="9.5" fill="#6d28d9">Indole, Quinoline</text>

  <rect x="90" y="92" width="150" height="40" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="165" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Counting NATs</text>
  <text x="165" y="123" text-anchor="middle" font-size="9.2" fill="#475569">JAM 2016, 2021, 2022</text>

  <rect x="265" y="92" width="150" height="40" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="340" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Synthesis Pathways</text>
  <text x="340" y="123" text-anchor="middle" font-size="9.2" fill="#475569">Paal-Knorr, Skraup, Chichibabin</text>

  <rect x="440" y="92" width="150" height="40" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="515" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Regioselectivity</text>
  <text x="515" y="123" text-anchor="middle" font-size="9.2" fill="#475569">C2 vs C3 | C5/C8 vs C2</text>

  <line x1="67" y1="68" x2="140" y2="92" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="354" y1="68" x2="340" y2="92" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="495" y1="68" x2="515" y2="92" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="623" y1="68" x2="545" y2="92" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
</svg>`, 'Flow from Hückel criteria through EAS and heterocyclic reactivity tested repeatedly in JAM CY.')}

<h3 data-sec="Aromaticity, Anti-aromaticity & Non-aromaticity">1. Aromaticity, Anti-aromaticity & Non-aromaticity</h3>
${C('A cyclic molecule is classified by four strict criteria: <b>(1) Cyclic</b>, <b>(2) Planar</b>, <b>(3) Completely conjugated</b> (every ring atom has an available p-orbital), and <b>(4) π-electron count</b>. Remember that lone pairs and empty p-orbitals only count if they are aligned parallel to the ring p-orbitals.')}

${bento(
  span(4, F('Aromatic', '$(4n + 2)\\pi\\text{ e}^-$', 'n = 0, 1, 2… (2, 6, 10, 14π)')),
  span(4, F('Anti-aromatic', '$4n\\pi\\text{ e}^-$', 'n = 1, 2, 3… (4, 8, 12π), planar')),
  span(4, F('Non-aromatic', 'Breaks rule 1, 2 or 3', 'Non-planar or sp³ C present'))
)}

${T(['Species', 'Ring Size', 'π e⁻', 'Planar?', 'Class', 'Key JAM CY Note'], [
  ['Cyclopropenyl cation (C₃H₃⁺)', '3', '2', 'Yes', 'Aromatic', 'n = 0; very stable carbocation'],
  ['Cyclopropenyl anion (C₃H₃⁻)', '3', '4', 'Yes', 'Anti-aromatic', 'Extremely unstable'],
  ['Cyclobutadiene (C₄H₄)', '4', '4', 'Yes', 'Anti-aromatic', 'Rectangular (localized), diradical'],
  ['Cyclopentadienyl anion (C₅H₅⁻)', '5', '6', 'Yes', 'Aromatic', 'pKₐ of cyclopentadiene ≈ 16'],
  ['Cyclopentadienyl cation (C₅H₅⁺)', '5', '4', 'Yes', 'Anti-aromatic', 'Very unstable'],
  ['Benzene (C₆H₆)', '6', '6', 'Yes', 'Aromatic', 'Resonance energy ≈ 36 kcal/mol'],
  ['Tropylium cation (C₇H₇⁺)', '7', '6', 'Yes', 'Aromatic', 'Water-soluble ionic salt (Ag⁺ ppt)'],
  ['Cyclooctatetraene (C₈H₈)', '8', '8', 'No (tub)', 'Non-aromatic', 'Dianion C₈H₈²⁻ is 10π aromatic!'],
  ['[10]-Annulene', '10', '10', 'No', 'Non-aromatic', 'Internal H–H steric clash'],
  ['[14]-Annulene / [18]-Annulene', '14 / 18', '14 / 18', 'Yes', 'Aromatic', 'Diotropic ring current in ¹H NMR'],
  ['Azulene (C₁₀H₈)', '5 + 7', '10', 'Yes', 'Aromatic', 'Dipole moment μ ≈ 1.08 D (C₅⁻–C₇⁺)'],
])}

<svg id="ah-frost" viewBox="0 0 680 162" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="6" y="6" width="668" height="150" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Frost Circle (Polygon Rule): Vertex-Down Inscribed in Circle of Radius 2β</text>

  <!-- Cyclobutadiene -->
  <circle cx="120" cy="86" r="42" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,2"/>
  <polygon points="120,44 162,86 120,128 78,86" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="65" y1="86" x2="175" y2="86" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="120" cy="128" r="3.5" fill="#1e293b"/>
  <text x="120" y="138" text-anchor="middle" font-size="8.5" fill="#475569">↑↓</text>
  <circle cx="78" cy="86" r="3.5" fill="#ef4444"/>
  <text x="69" y="83" text-anchor="end" font-size="8.5" fill="#ef4444">↑</text>
  <circle cx="162" cy="86" r="3.5" fill="#ef4444"/>
  <text x="171" y="83" text-anchor="start" font-size="8.5" fill="#ef4444">↑</text>
  <text x="120" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">C₄H₄ (4π) Anti-aromatic</text>

  <!-- Benzene -->
  <circle cx="340" cy="86" r="42" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,2"/>
  <polygon points="340,44 376,65 376,107 340,128 304,107 304,65" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <line x1="285" y1="86" x2="395" y2="86" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="340" y="124" text-anchor="middle" font-size="8.5" fill="#065f46">↑↓</text>
  <text x="295" y="110" text-anchor="end" font-size="8.5" fill="#065f46">↑↓</text>
  <text x="385" y="110" text-anchor="start" font-size="8.5" fill="#065f46">↑↓</text>
  <text x="340" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">C₆H₆ (6π) Aromatic</text>

  <!-- Cyclopentadienyl anion -->
  <circle cx="560" cy="86" r="42" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,2"/>
  <polygon points="560,128 600,99 585,52 535,52 520,99" fill="none" stroke="#6366f1" stroke-width="1.8"/>
  <line x1="505" y1="86" x2="615" y2="86" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="560" y="124" text-anchor="middle" font-size="8.5" fill="#312e81">↑↓</text>
  <text x="513" y="102" text-anchor="end" font-size="8.5" fill="#312e81">↑↓</text>
  <text x="607" y="102" text-anchor="start" font-size="8.5" fill="#312e81">↑↓</text>
  <text x="560" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#4338ca">C₅H₅⁻ (6π) Aromatic</text>
</svg>

${key('<b>Bredt & Quasi-aromaticity:</b> Cyclopropenone and tropone are aromatic in their dipolar resonance forms (2π and 6π cations). In <b>¹H NMR</b>, aromatic protons appear deshielded (δ 6.5–8.5 ppm); outer protons of [18]-annulene appear at δ 9.3 ppm while inner protons are strongly shielded at δ −3.0 ppm!')}
${trap('<b>Cyclooctatetraene (COT)</b> is <b>NOT</b> anti-aromatic — it escapes anti-aromaticity by adopting a non-planar <i>tub</i> shape, making it <b>non-aromatic</b>. Similarly, <b>[10]-annulene</b> is non-aromatic due to transannular H–H repulsion; bridging it with CH₂ (1,6-methano[10]annulene) restores planarity and aromaticity.')}

<h3 data-sec="Electrophilic Aromatic Substitution (EAS)">2. Electrophilic Aromatic Substitution (EAS)</h3>
${C('EAS proceeds via a two-step addition–elimination mechanism. Step 1 is <b>rate-determining (RDS)</b>: the aromatic π-cloud attacks the electrophile E⁺ to form a resonance-stabilized, non-aromatic <b>Wheland intermediate (σ-complex / arenium ion)</b>. Step 2 is fast deprotonation to restore aromaticity.')}

<svg id="ah-eas" viewBox="0 0 680 158" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="6" y="6" width="668" height="146" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <line x1="60" y1="128" x2="640" y2="128" stroke="#475569" stroke-width="1.3"/>
  <line x1="60" y1="128" x2="60" y2="20" stroke="#475569" stroke-width="1.3"/>
  <text x="35" y="75" text-anchor="middle" font-size="10" font-weight="600" fill="#334155" transform="rotate(-90 35 75)">Energy (G)</text>
  <text x="350" y="144" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Reaction Coordinate</text>

  <!-- Unsubstituted curve -->
  <path d="M 90,104 C 160,104 205,36 250,36 C 295,36 315,74 350,74 C 385,74 410,50 450,50 C 490,50 530,112 600,112" fill="none" stroke="#3b82f6" stroke-width="2.2"/>
  <!-- EDG curve (lower TS1) -->
  <path d="M 90,104 C 160,104 205,58 250,58 C 295,58 315,86 350,86 C 385,86 410,64 450,64 C 490,64 530,112 600,112" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5,3"/>
  <!-- EWG curve (higher TS1) -->
  <path d="M 90,104 C 160,104 205,22 250,22 C 295,22 315,62 350,62 C 385,62 410,38 450,38 C 490,38 530,112 600,112" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5,3"/>

  <text x="115" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">ArH + E⁺</text>
  <text x="250" y="18" text-anchor="middle" font-size="8.8" font-weight="700" fill="#b91c1c">EWG (slower)</text>
  <text x="250" y="33" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">TS1 (RDS)</text>
  <text x="250" y="54" text-anchor="middle" font-size="8.8" font-weight="700" fill="#047857">EDG (faster)</text>
  <text x="350" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">σ-complex</text>
  <text x="450" y="45" text-anchor="middle" font-size="8.8" fill="#1d4ed8">TS2 (fast)</text>
  <text x="580" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">ArE + H⁺</text>
</svg>

${MATRIX('Substituent Effects: Reactivity & Directing Orientation', ['Category', 'Examples', 'Electronic Effect', 'Orientation', 'Rate vs Benzene'], [
  ['Strong Activators', '−NH₂, −NR₂, −OH, −O⁻', 'Strong +M > −I', 'ortho / para', '10⁴ – 10¹⁰× faster'],
  ['Moderate Activators', '−OCH₃, −NHCOCH₃, −OCOR', '+M > −I', 'ortho / para', '10² – 10³× faster'],
  ['Weak Activators', '−R (alkyl), −Ph, −CH=CH₂', '+I / hyperconj.', 'ortho / para', '10¹ – 25× faster'],
  ['Halogens (Exception!)', '−F, −Cl, −Br, −I', '−I > +M', 'ortho / para', '0.03 – 0.15× (deactivating)'],
  ['Moderate Deactivators', '−CHO, −COR, −COOR, −SO₃H', '−M, −I', 'meta', '10⁻³ – 10⁻⁴× slower'],
  ['Strong Deactivators', '−NO₂, −CN, −CF₃, −NR₃⁺', 'Strong −M / −I', 'meta', '10⁻⁵ – 10⁻⁷× slower'],
])}

${bento(
  span(6, F('Primary Kinetic Isotope Effect', '$k_H / k_D \\approx 1$', 'No C–H cleavage in RDS (nitration, bromination)')),
  span(6, F('Sulfonation Exception', '$k_H / k_D \\approx 2\\text{–}6$', 'Reversible; deprotonation is partially RDS'))
)}

${T(['EAS Reaction', 'Reagents', 'Active Electrophile', 'Key Trap / Limitation'], [
  ['Nitration', 'conc. HNO₃ / conc. H₂SO₄', 'NO₂⁺ (nitronium)', 'Aniline protonates to −NH₃⁺ → meta product (~47%)'],
  ['Halogenation', 'Br₂ / FeBr₃ or Cl₂ / AlCl₃', 'Br⁺–FeBr₄⁻ complex', 'Phenol/aniline give 2,4,6-tribromo even without catalyst'],
  ['Sulfonation', 'SO₃ / H₂SO₄ (oleum)', 'SO₃ (neutral)', 'Reversible; naphthalene gives C1 (kinetic) / C2 (thermo)'],
  ['FC Alkylation', 'R–Cl / AlCl₃', 'R⁺ (carbocation)', 'Rearrangement, polyalkylation, fails on −NO₂/−NR₂'],
  ['FC Acylation', 'RCOCl / AlCl₃', 'R–C≡O⁺ (acylium)', 'No rearrangement, no polyacylation; reduce via Clemmensen/Wolff-Kishner'],
])}

${trap('<b>Friedel-Crafts Alkylation of n-propyl chloride</b> gives mainly <b>isopropylbenzene</b> (cumene) due to 1,2-hydride shift. Similarly, to synthesize <b><i>tert</i>-butylbenzene</b>, use (CH₃)₃CCl/AlCl₃, isobutene/H⁺, or isobutyl chloride/AlCl₃ (rearranges to t-Bu⁺)!')}

<h3 data-sec="Naphthalene & Polycyclic Aromatic Substitution">3. Naphthalene & Polycyclic Aromatics</h3>
${C('Naphthalene has a total resonance energy of ~61 kcal/mol (only 25 kcal/mol for the second ring, less than benzene’s 36 kcal/mol). Therefore, naphthalene is <b>more reactive</b> than benzene toward EAS. Substitution occurs preferentially at the <b>C1 (α) position</b> because the α-σ-complex has <b>2 intact benzene-like resonance structures</b>, whereas the β-σ-complex has only 1.')}
${bento(
  span(6, F('Kinetic Control (Low T)', '$\\text{C1 (}\\alpha\\text{) product}$', 'Lower ΔG‡, e.g., sulfonation at 80 °C')),
  span(6, F('Thermodynamic Control (High T)', '$\\text{C2 (}\\beta\\text{) product}$', 'Less steric hindrance, e.g., sulfonation at 160 °C'))
)}
${NCERT('1-Naphthol is prepared by: (i) fusion of sodium 1-naphthalenesulfonate with NaOH at 300 °C, (ii) acid hydrolysis of 1-naphthylamine (Bucherer reaction), or (iii) diazotization of 1-naphthylamine followed by boiling with H₂O.')}

<h3 data-sec="5-Membered Heterocycles: Pyrrole, Furan & Thiophene">4. 5-Membered Heterocycles (π-Excessive)</h3>
${C('Pyrrole, furan, and thiophene are <b>6π-electron, 5-membered aromatic rings</b> (the heteroatom contributes one lone pair in a p-orbital). Because 6π electrons are shared across 5 atoms, each ring carbon carries &gt;1 electron density (<b>π-excessive</b>) and undergoes EAS <b>much faster than benzene</b>.')}

${MATRIX('Comparison of 5-Membered Aromatic Heterocycles', ['Property', 'Pyrrole (NH)', 'Furan (O)', 'Thiophene (S)', 'Benzene'], [
  ['Resonance Energy', '~21 kcal/mol', '~16 kcal/mol', '~29 kcal/mol', '~36 kcal/mol'],
  ['Aromaticity Order', '2nd', '3rd (least)', '1st (most)', 'Higher than all'],
  ['EAS Reactivity Order', '1st (fastest, ~10⁵×)', '2nd (~10³×)', '3rd (~10²×)', '1 (baseline)'],
  ['Dipole Moment', '1.8 D (N⁺ → ring⁻)', '0.7 D (O⁻ ← ring⁺)', '0.5 D (S⁻ ← ring⁺)', '0 D'],
  ['Basicity (pKₐ of BH⁺)', '≈ −3.8 (non-basic)', 'non-basic', 'non-basic', '—'],
  ['Preferred EAS Site', 'C2 (α)', 'C2 (α)', 'C2 (α)', 'Any C'],
])}

${key('<b>Why C2 (α) Attack Wins in 5-Membered Rings:</b> C2-substitution generates <b>3 resonance structures</b> for the σ-complex (one with full octet on the heteroatom), whereas C3-substitution generates only <b>2 resonance structures</b>.')}
${trap('<b>Pyrrole is NOT basic</b> — its lone pair is part of the aromatic 6π sextet! In fact, the N–H proton is weakly acidic (pKₐ ≈ 17.5). Protonation of pyrrole occurs at <b>C2</b> (not N) to preserve conjugation of the remaining double bond with N. <b>Furan</b> undergoes Diels-Alder reactions as a diene because of its low aromaticity (~16 kcal/mol).')}

<h3 data-sec="6-Membered Heterocycles: Pyridine & Basicity">5. 6-Membered Heterocycle: Pyridine (π-Deficient)</h3>
${C('Pyridine is isoelectronic with benzene: 5 carbons + 1 N each contribute <b>1 electron</b> from their p-orbitals to form the 6π sextet. The nitrogen lone pair resides in an <b>sp² hybrid orbital</b> in the plane of the ring, completely <b>outside</b> the π-system.')}

<svg id="ah-lonepair" viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="6" y="6" width="668" height="144" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>

  <!-- Pyrrole side -->
  <text x="175" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">Pyrrole (pKₐH ≈ −3.8 | Non-basic)</text>
  <polygon points="175,44 218,74 202,118 148,118 132,74" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
  <circle cx="175" cy="83" r="18" fill="none" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="175" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">N–H</text>
  <!-- p-orbital lone pair symbol -->
  <ellipse cx="175" cy="96" rx="7" ry="11" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>
  <text x="175" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">:</text>
  <text x="175" y="143" text-anchor="middle" font-size="9.2" fill="#475569">Lone pair in p-orbital → part of 6π sextet</text>

  <line x1="340" y1="18" x2="340" y2="142" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/>

  <!-- Pyridine side -->
  <text x="505" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">Pyridine (pKₐH ≈ 5.2 | Basic)</text>
  <polygon points="505,42 544,64 544,104 505,124 466,104 466,64" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>
  <circle cx="505" cy="83" r="20" fill="none" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="505" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">N</text>
  <!-- sp2 lone pair sticking out -->
  <ellipse cx="505" cy="134" rx="10" ry="5" fill="#fecaca" stroke="#dc2626" stroke-width="1.2"/>
  <text x="505" y="137" text-anchor="middle" font-size="9" font-weight="700" fill="#7f1d1d">• •</text>
  <text x="505" y="145" text-anchor="middle" font-size="9.2" fill="#475569">Lone pair in sp² orbital → free for H⁺ / E⁺</text>
</svg>

${VS(
  'EAS on Pyridine (VERY SLOW)',
  '<ul><li>Reactivity comparable to <b>nitrobenzene</b> (deactivated).</li><li>Attacks exclusively at <b>C3 (β)</b> to avoid a positive charge on electronegative N.</li><li>Requires harsh conditions (300 °C, fuming H₂SO₄/KNO₃); fails Friedel-Crafts.</li></ul>',
  'NAS on Pyridine (FAST)',
  '<ul><li>Nu⁻ attacks preferentially at <b>C2 (α)</b> or <b>C4 (γ)</b> because the negative charge sits directly on N in the Meisenheimer intermediate.</li><li><b>Chichibabin reaction:</b> Pyridine + NaNH₂ (Δ) → <b>2-aminopyridine</b> (+ H₂).</li></ul>'
)}

${PTS('Basicity Order (Aqueous pKₐ of Conjugate Acid BH⁺)', [
  '<b>Piperidine</b> (sp³ N, 11.2) &gt; <b>Pyridine</b> (sp² N, 5.2) &gt; <b>Quinoline</b> (4.9) &gt; <b>Isoquinoline</b> (5.4) &gt; <b>Aniline</b> (4.6) &gt; <b>Pyrrole</b> (−3.8)',
  '<b>2,6-Di-tert-butylpyridine</b> is a classic JAM non-nucleophilic hindered base (basic toward small H⁺, non-reactive toward bulky R–X).',
])}

<h3 data-sec="Fused Heterocycles & Regioselectivity">6. Fused Heterocycles: Indole, Quinoline & Isoquinoline</h3>
${C('Fused heterocycles combine a benzene ring with a 5- or 6-membered heterocycle. The key JAM rule is: <b>EAS always hits the most electron-rich ring</b>, while <b>NAS always hits the electron-deficient pyridine ring</b>.')}

<svg id="ah-regio" viewBox="0 0 680 162" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="6" y="6" width="668" height="150" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Preferred Attack Sites: EAS (Green Circle) vs NAS (Red Square)</text>

  <!-- Indole -->
  <g transform="translate(88,82)">
    <polygon points="-38,-18 -8,-34 22,-18 22,18 -8,34 -38,18" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
    <polygon points="22,-18 54,-8 54,8 22,18" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>
    <text x="34" y="28" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">NH(1)</text>
    <circle cx="54" cy="-8" r="7" fill="#10b981"/>
    <text x="54" y="-5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">3</text>
    <text x="8" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Indole</text>
    <text x="8" y="67" text-anchor="middle" font-size="8.8" fill="#475569">EAS: C3 (most reactive)</text>
  </g>

  <!-- Quinoline -->
  <g transform="translate(315,82)">
    <polygon points="-42,-18 -12,-34 18,-18 18,18 -12,34 -42,18" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>
    <polygon points="18,-18 48,-34 78,-18 78,18 48,34 18,18" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
    <text x="48" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">N(1)</text>
    <circle cx="-12" cy="-34" r="7" fill="#10b981"/>
    <text x="-12" y="-31" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">5</text>
    <circle cx="-12" cy="34" r="7" fill="#10b981"/>
    <text x="-12" y="37" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">8</text>
    <rect x="71" y="11" width="14" height="14" rx="2" fill="#ef4444"/>
    <text x="78" y="21" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">2</text>
    <text x="18" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Quinoline</text>
    <text x="18" y="69" text-anchor="middle" font-size="8.8" fill="#475569">EAS: C5/C8 | NAS: C2</text>
  </g>

  <!-- Isoquinoline -->
  <g transform="translate(535,82)">
    <polygon points="-42,-18 -12,-34 18,-18 18,18 -12,34 -42,18" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>
    <polygon points="18,-18 48,-34 78,-18 78,18 48,34 18,18" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
    <text x="86" y="21" text-anchor="start" font-size="9" font-weight="700" fill="#991b1b">N(2)</text>
    <circle cx="-12" cy="-34" r="7" fill="#10b981"/>
    <text x="-12" y="-31" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">5</text>
    <circle cx="-12" cy="34" r="7" fill="#10b981"/>
    <text x="-12" y="37" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">8</text>
    <rect x="41" y="27" width="14" height="14" rx="2" fill="#ef4444"/>
    <text x="48" y="37" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">1</text>
    <text x="18" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Isoquinoline</text>
    <text x="18" y="69" text-anchor="middle" font-size="8.8" fill="#475569">EAS: C5/C8 | NAS: C1</text>
  </g>
</svg>

${key('<b>Why Indole undergoes EAS at C3 (NOT C2):</b> C3-attack keeps the <b>benzene ring fully aromatic</b> in the σ-complex (stabilized by N’s lone pair). C2-attack destroys the benzene ring’s aromaticity!')}

<h3 data-sec="Named Heterocycle Syntheses">7. Named Heterocycle Syntheses (High-Yield JAM)</h3>
<svg id="ah-synth" viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="6" y="6" width="668" height="144" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>

  <!-- Paal-Knorr -->
  <rect x="18" y="18" width="204" height="120" rx="7" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="120" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Paal-Knorr Synthesis</text>
  <text x="120" y="56" text-anchor="middle" font-size="9.8" font-weight="600" fill="#0f172a">1,4-Diketone</text>
  <text x="120" y="72" text-anchor="middle" font-size="9.2" fill="#475569">↓ P₂O₅ / H⁺ → Furan</text>
  <text x="120" y="88" text-anchor="middle" font-size="9.2" fill="#475569">↓ RNH₂ / (NH₄)₂CO₃ → Pyrrole</text>
  <text x="120" y="104" text-anchor="middle" font-size="9.2" fill="#475569">↓ P₄S₁₀ (Lawesson) → Thiophene</text>
  <text x="120" y="124" text-anchor="middle" font-size="8.6" font-style="italic" fill="#b45309">2,5-disubstituted 5-rings</text>

  <!-- Skraup -->
  <rect x="238" y="18" width="204" height="120" rx="7" fill="#eef2ff" stroke="#6366f1" stroke-width="1.3"/>
  <text x="340" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Skraup Synthesis</text>
  <text x="340" y="56" text-anchor="middle" font-size="9.8" font-weight="600" fill="#0f172a">Aniline + Glycerol</text>
  <text x="340" y="74" text-anchor="middle" font-size="9.2" fill="#475569">+ conc. H₂SO₄ (dehydrates → acrolein)</text>
  <text x="340" y="90" text-anchor="middle" font-size="9.2" fill="#475569">+ PhNO₂ / As₂O₅ (oxidant)</text>
  <text x="340" y="106" text-anchor="middle" font-size="9.2" fill="#475569">+ FeSO₄ (moderator)</text>
  <text x="340" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="#4338ca">→ Quinoline</text>

  <!-- Chichibabin -->
  <rect x="458" y="18" width="204" height="120" rx="7" fill="#fef2f2" stroke="#ef4444" stroke-width="1.3"/>
  <text x="560" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Chichibabin &amp; Fischer</text>
  <text x="560" y="56" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">Chichibabin (NAS):</text>
  <text x="560" y="71" text-anchor="middle" font-size="9" fill="#475569">Pyridine + NaNH₂, Δ → 2-Aminopyridine</text>
  <line x1="478" y1="84" x2="642" y2="84" stroke="#fca5a5" stroke-width="1"/>
  <text x="560" y="101" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">Fischer Indole Synthesis:</text>
  <text x="560" y="116" text-anchor="middle" font-size="9" fill="#475569">PhNH–N=CR–CH₂R' + H⁺ → Indole</text>
  <text x="560" y="129" text-anchor="middle" font-size="8.4" font-style="italic" fill="#b91c1c">[3,3]-sigmatropic shift</text>
</svg>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Counting Aromatic Species [JAM CY 2016 / 2022 NAT Archetype]',
  'How many of the following species are <b>aromatic</b>? (i) Cyclopropenyl cation, (ii) Cyclobutadiene, (iii) Cyclopentadienyl anion, (iv) Cyclooctatetraene, (v) Tropylium cation, (vi) Furan, (vii) Cycloheptatrienyl anion.',
  '<b>Count:</b> (i) 2π planar cyclic = Aromatic ✓; (ii) 4π planar = Anti-aromatic ✗; (iii) 6π planar = Aromatic ✓; (iv) 8π non-planar tub = Non-aromatic ✗; (v) 6π planar = Aromatic ✓; (vi) 6π (O lone pair in p-orbital) = Aromatic ✓; (vii) 8π planar = Anti-aromatic ✗. <b>Answer: 4</b>.'
)}

${ex('2. Identifying Anti-aromatic Compounds [JAM CY 2021 MSQ Archetype]',
  'Which of the following is/are <b>anti-aromatic</b>? (A) Cyclopentadienyl cation, (B) Cyclobutadiene, (C) Cyclopropenyl anion, (D) Cyclooctatetraene.',
  'Check cyclic, planar, fully conjugated, and <b>4nπ</b>: (A) 4π ✓; (B) 4π ✓; (C) 4π ✓; (D) non-planar tub, hence <i>non-aromatic</i> ✗. <b>Answer: (A), (B), (C)</b>.'
)}

${ex('3. Rate of Mononitration [JAM CY 2025 MCQ Archetype]',
  'Arrange toluene (I), benzene (II), chlorobenzene (III), and nitrobenzene (IV) in decreasing order of rate of mononitration with conc. HNO₃/H₂SO₄.',
  '−CH₃ is a weak activator (+I/hyperconjugation); −Cl is a halogen deactivator (−I &gt; +M); −NO₂ is a strong deactivator (−M, −I). <b>Order: I &gt; II &gt; III &gt; IV</b>.'
)}

${ex('4. Synthesis of tert-Butylbenzene &amp; EAS MW [JAM CY 2023 / 2026 Archetype]',
  'Which reaction(s) give <i>tert</i>-butylbenzene as the major product? (A) Benzene + (CH₃)₃CCl / AlCl₃, (B) Benzene + (CH₃)₂C=CH₂ / H₂SO₄, (C) Benzene + (CH₃)₂CHCH₂Cl / AlCl₃, (D) Benzene + (CH₃)₃CCOCl / AlCl₃.',
  '(A) Direct t-Bu⁺ alkylation ✓; (B) Protonation of isobutene gives t-Bu⁺ ✓; (C) Isobutyl cation undergoes 1,2-H shift to t-Bu⁺ ✓; (D) Acylation gives <i>pivalophenone</i> (ArCOt-Bu), not t-butylbenzene ✗. <b>Answer: (A), (B), (C)</b>.'
)}

${ex('5. Heterocycle Basicity &amp; Protonation [JAM CY 2018 / 2020 Archetype]',
  'Compare the basicity of pyridine, pyrrole, and piperidine. Where does protonation of pyrrole occur in strong acid?',
  '<b>Basicity:</b> Piperidine (sp³ N, localized) &gt; Pyridine (sp² N, localized) &gt;&gt; Pyrrole (p-orbital N, delocalized in 6π sextet). In strong acid, pyrrole protonates at <b>C2</b> (not N) to maintain maximum conjugation of the remaining double bond with the nitrogen lone pair.'
)}

${ex('6. Multi-step Heterocycle Sequence [JAM CY 2016 / 2021 / 2026 Archetype]',
  'Predict major products X and Y: (a) Pyridine + NaNH₂ (Δ, then H₂O) → <b>X</b>; (b) Indole + (CH₃)₂N=CHCl (POCl₃/DMF, Vilsmeier-Haack) → <b>Y</b>.',
  '(a) Chichibabin amination (NAS at C2) gives <b>X = 2-aminopyridine</b>. (b) Indole undergoes EAS exclusively at C3 (keeping the benzene ring aromatic in the intermediate), giving <b>Y = indole-3-carboxaldehyde</b>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into JAM CY', [
  '<b>Aromaticity count:</b> Always check planarity FIRST (COT &amp; [10]-annulene are non-aromatic, not anti-aromatic).',
  '<b>Freeze the Frost Circle:</b> 4nπ planar = diradical triplet (anti-aromatic); (4n+2)π = closed-shell (aromatic).',
  '<b>Halogens in EAS:</b> −F/−Cl/−Br/−I are <b>deactivating</b> (−I &gt; +M) yet <b>ortho/para directing</b>.',
  '<b>5-ring vs 6-ring:</b> Pyrrole/furan/thiophene are π-excessive (EAS at C2); pyridine is π-deficient (EAS at C3, NAS at C2/C4).',
  '<b>Fused rings:</b> Indole EAS → <b>C3</b>; Quinoline EAS → <b>C5/C8</b>, NAS → <b>C2</b>; Isoquinoline NAS → <b>C1</b>.',
  '<b>Named syntheses:</b> 1,4-diketone = Paal-Knorr | Aniline + glycerol = Skraup | Pyridine + NaNH₂ = Chichibabin.',
])}
{{CTA}}`
