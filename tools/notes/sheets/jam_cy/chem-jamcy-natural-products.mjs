import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY revision for Carbohydrates, Amino Acids & Peptides, Nucleic Acids, Terpenes, Alkaloids & Steroids with 6 labeled diagrams and 6 worked PYQs.',
  refs: ['Morrison & Boyd — Organic Chemistry', 'Finar Vol. II — Stereochemistry & Chemistry of Natural Products', 'IIT JAM Chemistry PYQs (2016–2026)'],
  scope: 'Monosaccharides, mutarotation, Haworth projections, glycosidic bonds, disaccharides & polysaccharides, Kiliani-Fischer & Ruff degradation, amino acids & pI, Sanger/Edman/Merrifield, DNA/RNA base pairing, terpenes & isoprene rule, alkaloids & steroids',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–2026)', '24 questions (10 MCQ, 8 MSQ, 6 NAT)'],
  ['Subtopic split', 'Biomolecules: 19 PYQs · Alkaloids/Steroids/Terpenes: 5 PYQs'],
  ['Top tested skills', 'Meso aldaric acid counting, osazone identity, pI calculation, H-bonds in DNA, isoprene head-to-tail count'],
  ['Classic traps', 'Sucrose is non-reducing; Aspartame has L-Asp–L-Phe-OMe; lycopene has conjugated polyene, not carbonyl'],
])}

${MAP('Big-Picture Map: Natural Products in IIT JAM CY', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="np-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="32" rx="8" fill="#1e293b"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Natural Products (24 PYQs)</text>
  <line x1="290" y1="42" x2="105" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#np-map-arr)"/>
  <line x1="340" y1="42" x2="270" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#np-map-arr)"/>
  <line x1="340" y1="42" x2="430" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#np-map-arr)"/>
  <line x1="390" y1="42" x2="585" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#np-map-arr)"/>

  <rect x="18" y="72" width="155" height="68" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="95" y="92" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Carbohydrates</text>
  <text x="95" y="109" text-anchor="middle" fill="#334155" font-size="9.5">Mutarotation · Haworth</text>
  <text x="95" y="123" text-anchor="middle" fill="#334155" font-size="9.5">Osazone · HNO₃ · KF/Ruff</text>

  <rect x="185" y="72" width="155" height="68" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="262" y="92" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Amino Acids &amp; Peptides</text>
  <text x="262" y="109" text-anchor="middle" fill="#334155" font-size="9.5">Zwitterion · pI calc</text>
  <text x="262" y="123" text-anchor="middle" fill="#334155" font-size="9.5">Sanger · Edman · Merrifield</text>

  <rect x="352" y="72" width="145" height="68" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="424" y="92" text-anchor="middle" fill="#a16207" font-size="11" font-weight="700">Nucleic Acids</text>
  <text x="424" y="109" text-anchor="middle" fill="#334155" font-size="9.5">Purines · Pyrimidines</text>
  <text x="424" y="123" text-anchor="middle" fill="#334155" font-size="9.5">A=T (2H) · G≡C (3H)</text>

  <rect x="509" y="72" width="153" height="68" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="585" y="92" text-anchor="middle" fill="#be185d" font-size="11" font-weight="700">Terpenes &amp; Alkaloids</text>
  <text x="585" y="109" text-anchor="middle" fill="#334155" font-size="9.5">Isoprene rule · H→T links</text>
  <text x="585" y="123" text-anchor="middle" fill="#334155" font-size="9.5">Chiral centers · Steroids</text>
</svg>`, 'High-yield topic breakdown mapped directly to IIT JAM CY 2016–2026 questions.')}

<h3 data-sec="Carbohydrates: Structure & Mutarotation">1. Carbohydrates: Structure, Stereochemistry &amp; Mutarotation</h3>
${C('Carbohydrates are polyhydroxy aldehydes (<strong>aldoses</strong>) or ketones (<strong>ketoses</strong>) with empirical formula $C_x(H_2O)_y$ (exceptions: rhamnose $C_6H_{12}O_5$, deoxyribose $C_5H_{10}O_4$). In Fischer projection, the <strong>D/L configuration</strong> is determined by the highest-numbered chiral carbon (bottom-most stereocenter): <strong>–OH on the right → D</strong>, <strong>–OH on the left → L</strong>.')}

${bento(
  span(6, F('Stereoisomers of aldose', '$2^n$', 'n = number of chiral carbons (aldohexose: n=4 ⇒ 16 isomers: 8D + 8L)')),
  span(6, F('Stereoisomers of ketose', '$2^n$', 'ketohexose (e.g. fructose): n=3 ⇒ 8 isomers: 4D + 4L')),
)}

${VS('Epimers vs Anomers',
  '<strong>Epimers</strong>', 'Diastereomers that differ in configuration at <em>only one</em> chiral carbon (not the anomeric carbon).<br>• D-Glucose &amp; D-Mannose: <strong>C-2 epimers</strong><br>• D-Glucose &amp; D-Galactose: <strong>C-4 epimers</strong>',
  '<strong>Anomers</strong>', 'Cyclic diastereomers that differ in configuration specifically at the newly formed <strong>anomeric carbon</strong> (C-1 in aldoses, C-2 in ketoses).<br>• In D-sugars: <strong>α-anomer</strong> has –OH <em>down</em> (trans to C-6 CH₂OH); <strong>β-anomer</strong> has –OH <em>up</em> (cis to C-6 CH₂OH).'
)}

${C('<strong>Mutarotation</strong> is the spontaneous change in specific optical rotation of a freshly prepared aqueous solution of a pure anomer until it reaches an equilibrium mixture via the open-chain aldehyde/ketone intermediate. For D-glucose at 25 °C: $\\alpha$-D-glucopyranose ($[\\alpha]_D = +112^\\circ$) and $\\beta$-D-glucopyranose ($[\\alpha]_D = +18.7^\\circ$) equilibrate to $+52.7^\\circ$. <strong>β-D-glucopyranose predominates (64%)</strong> because all four –OH groups and the –CH₂OH group occupy <strong>equatorial</strong> positions in the $^4C_1$ chair conformation.')}

<div class="fig">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="4" y="4" width="672" height="177" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="23" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Mutarotation of D-Glucose (aqueous equilibrium at 25 °C, [α]D = +52.7°)</text>

  <!-- alpha-D-glucopyranose (left) -->
  <g transform="translate(30,42)">
    <polygon points="45,25 95,25 120,62 95,99 45,99 20,62" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <circle cx="95" cy="25" r="7" fill="#f8fafc"/>
    <text x="95" y="29" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">O</text>
    <!-- C1-OH down (alpha) -->
    <line x1="120" y1="62" x2="120" y2="88" stroke="#1e293b" stroke-width="1.5"/>
    <text x="120" y="100" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">OH</text>
    <!-- C5 CH2OH up -->
    <line x1="45" y1="25" x2="45" y2="8" stroke="#1e293b" stroke-width="1.5"/>
    <text x="45" y="5" text-anchor="middle" fill="#1e293b" font-size="9.5">CH₂OH</text>
    <!-- C1 label -->
    <text x="131" y="58" fill="#475569" font-size="9">C1</text>
    <text x="70" y="122" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">α-D-Glucopyranose</text>
    <text x="70" y="135" text-anchor="middle" fill="#475569" font-size="9.5">~36% · [α]D = +112° (OH axial)</text>
  </g>

  <!-- equilibrium arrow left -->
  <line x1="192" y1="95" x2="242" y2="95" stroke="#475569" stroke-width="1.5"/>
  <polygon points="242,95 235,91 235,99" fill="#475569"/>
  <polygon points="192,95 199,91 199,99" fill="#475569"/>

  <!-- Open chain (center) -->
  <g transform="translate(250,38)">
    <rect x="0" y="8" width="180" height="92" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="90" y="28" text-anchor="middle" fill="#a16207" font-size="10.5" font-weight="700">Open-Chain Aldehyde</text>
    <text x="90" y="48" text-anchor="middle" fill="#1e293b" font-size="10">CHO – (CHOH)₄ – CH₂OH</text>
    <text x="90" y="66" text-anchor="middle" fill="#475569" font-size="9.5">Trace amount (&lt; 0.02%)</text>
    <text x="90" y="84" text-anchor="middle" fill="#15803d" font-size="9.2" font-weight="600">Gives Tollens / Fehling test!</text>
  </g>

  <!-- equilibrium arrow right -->
  <line x1="438" y1="95" x2="488" y2="95" stroke="#475569" stroke-width="1.5"/>
  <polygon points="488,95 481,91 481,99" fill="#475569"/>
  <polygon points="438,95 445,91 445,99" fill="#475569"/>

  <!-- beta-D-glucopyranose (right) -->
  <g transform="translate(495,42)">
    <polygon points="45,25 95,25 120,62 95,99 45,99 20,62" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
    <circle cx="95" cy="25" r="7" fill="#f8fafc"/>
    <text x="95" y="29" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">O</text>
    <!-- C1-OH up (beta) -->
    <line x1="120" y1="62" x2="120" y2="36" stroke="#1e293b" stroke-width="1.5"/>
    <text x="120" y="32" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">OH</text>
    <!-- C5 CH2OH up -->
    <line x1="45" y1="25" x2="45" y2="8" stroke="#1e293b" stroke-width="1.5"/>
    <text x="45" y="5" text-anchor="middle" fill="#1e293b" font-size="9.5">CH₂OH</text>
    <text x="131" y="68" fill="#475569" font-size="9">C1</text>
    <text x="70" y="122" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">β-D-Glucopyranose</text>
    <text x="70" y="135" text-anchor="middle" fill="#475569" font-size="9.5">~64% · [α]D = +18.7° (all eq.)</text>
  </g>
</svg>
</div>

${key('The equilibrium ratio of α to β can be calculated from specific rotations: $x(+112^\\circ) + (1-x)(+18.7^\\circ) = +52.7^\\circ \\Rightarrow x \\approx 0.36$ (36% α, 64% β).')}

<h3 data-sec="Reactions of Monosaccharides">2. Reactions of Monosaccharides: Oxidation, Osazones &amp; Chain Length</h3>
${MATRIX('High-Yield Monosaccharide Reactions',
  ['Reagent / Reaction', 'Product', 'Key Exam Observation'],
  [
    ['Br₂ / H₂O (mild oxidation)', 'Aldonic acid (C-1 → COOH)', 'Oxidizes aldoses only; ketoses (fructose) do NOT react.'],
    ['Conc. HNO₃ (strong oxidation)', 'Aldaric acid (C-1 &amp; C-6 → COOH)', 'Check symmetry! Meso aldaric acid = optically inactive.'],
    ['Tollens / Fehling / Benedict', 'Silver mirror / red Cu₂O↓', 'Positive for ALL reducing sugars (including fructose via enediol tautomerism!).'],
    ['NaBH₄ or H₂/Ni (reduction)', 'Alditol (polyhydric alcohol)', 'Glucose → D-glucitol (sorbitol); Fructose → sorbitol + mannitol.'],
    ['3 eq. PhNHNH₂ / H⁺ (osazone)', 'Osazone (bis-hydrazone at C-1, C-2)', 'C-2 stereocenter destroyed! D-glucose, D-mannose &amp; D-fructose give the <strong>same osazone</strong>.'],
    ['HIO₄ (periodic acid cleavage)', 'HCOOH, HCHO, CO₂', '1 mol HIO₄ per vicinal diol/α-hydroxycarbonyl; glucose consumes 5 mol HIO₄ → 5 HCOOH + 1 HCHO.'],
  ]
)}

${trap('<strong>Meso aldaric acid counting (JAM CY 2026!):</strong> When oxidized with conc. HNO₃, an aldohexose becomes a dicarboxylic acid with 4 chiral centers (C-2 to C-5). For it to be <em>meso</em>, there must be a plane of symmetry between C-2/C-5 and C-3/C-4. Out of the 16 stereoisomers of glucose, <strong>only 2 pairs = 4 stereoisomers</strong> (allose, galactose, and their enantiomers — wait: D-allose = L-allose? No, D-allose gives meso-allaric acid and L-allose IS the same meso compound! So in the 16 stereoisomers, only <strong>2 distinct meso aldaric acids</strong> exist, arising from <strong>allose (D/L pair) and galactose (D/L pair)</strong> — 4 stereoisomers total, 2 D-aldohexoses!). Always check carefully whether the question asks for <em>number of stereoisomers</em> or <em>number of D-isomers</em>.')}

<div class="fig">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="4" y="4" width="672" height="147" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="23" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Chain Lengthening (Kiliani–Fischer) &amp; Chain Shortening (Ruff Degradation)</text>

  <!-- Left: Aldopentose -->
  <rect x="26" y="54" width="130" height="46" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="91" y="74" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">D-Aldopentose</text>
  <text x="91" y="89" text-anchor="middle" fill="#475569" font-size="9.5">e.g. D-Arabinose (C₅)</text>

  <!-- Top arrow: Kiliani-Fischer -->
  <path d="M 158 64 Q 340 28 518 64" fill="none" stroke="#16a34a" stroke-width="1.8"/>
  <polygon points="518,64 510,59 512,67" fill="#16a34a"/>
  <text x="340" y="40" text-anchor="middle" fill="#15803d" font-size="9.8" font-weight="700">Kiliani–Fischer Synthesis (+1 Carbon)</text>
  <text x="340" y="54" text-anchor="middle" fill="#334155" font-size="9">1. HCN → cyanohydrin  2. H₂/Pd-BaSO₄, H₃O⁺ (or Ba(OH)₂ → lactone → Na-Hg)</text>

  <!-- Right: Aldohexose -->
  <rect x="520" y="54" width="134" height="46" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="587" y="74" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">C-2 Epimeric Aldohexoses</text>
  <text x="587" y="89" text-anchor="middle" fill="#475569" font-size="9.5">D-Glucose + D-Mannose (C₆)</text>

  <!-- Bottom arrow: Ruff -->
  <path d="M 518 90 Q 340 128 158 90" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <polygon points="158,90 166,95 164,87" fill="#dc2626"/>
  <text x="340" y="122" text-anchor="middle" fill="#b91c1c" font-size="9.8" font-weight="700">Ruff Degradation (−1 Carbon, oxidative decarboxylation)</text>
  <text x="340" y="136" text-anchor="middle" fill="#334155" font-size="9">1. Br₂/H₂O → aldonic acid  2. Ca²⁺ salt  3. H₂O₂ / Fe³⁺ (−CO₂)</text>
</svg>
</div>

<h3 data-sec="Disaccharides & Polysaccharides">3. Disaccharides &amp; Polysaccharides</h3>
${T(['Sugar', 'Monomer Units', 'Glycosidic Linkage', 'Reducing?', 'Mutarotation?'],
  [
    ['<strong>Sucrose</strong> (table sugar)', 'α-D-Glucose + β-D-Fructose', 'α-1,2-glycosidic (both anomeric Cs locked)', '<span style="color:#dc2626">No</span>', 'No'],
    ['<strong>Maltose</strong> (malt sugar)', 'α-D-Glucose + D-Glucose', 'α-1,4-glycosidic', '<span style="color:#16a34a">Yes</span>', 'Yes'],
    ['<strong>Lactose</strong> (milk sugar)', 'β-D-Galactose + D-Glucose', 'β-1,4-glycosidic', '<span style="color:#16a34a">Yes</span>', 'Yes'],
    ['<strong>Cellobiose</strong>', 'β-D-Glucose + D-Glucose', 'β-1,4-glycosidic', '<span style="color:#16a34a">Yes</span>', 'Yes'],
    ['<strong>Starch</strong> (amylose)', 'α-D-Glucose polymer', 'α-1,4 (linear helical)', 'No (negligible)', 'No'],
    ['<strong>Starch</strong> (amylopectin)', 'α-D-Glucose polymer', 'α-1,4 + α-1,6 branches', 'No', 'No'],
    ['<strong>Glycogen</strong>', 'α-D-Glucose polymer', 'α-1,4 + frequent α-1,6 branches', 'No', 'No'],
    ['<strong>Cellulose</strong>', 'β-D-Glucose polymer', 'β-1,4 (linear H-bonded sheets)', 'No', 'No'],
  ]
)}

${NCERT('<strong>Invert sugar:</strong> Sucrose is dextrorotatory ($+66.5^\\circ$). Upon hydrolysis it yields equimolar D-glucose ($+52.7^\\circ$) and D-fructose ($-92.4^\\circ$), giving a levorotatory mixture ($-19.9^\\circ$). This sign reversal is called <em>inversion</em>.')}

<h3 data-sec="Amino Acids & Isoelectric Point">4. Amino Acids, Zwitterions &amp; Isoelectric Point (pI)</h3>
${C('All 20 standard proteinogenic α-amino acids except <strong>glycine</strong> (achiral) are chiral; naturally occurring ones have the <strong>L-configuration</strong> (equivalent to <strong>S</strong> for all except <strong>cysteine</strong>, which is <strong>R</strong> because –CH₂SH has higher CIP priority than –COOH). In aqueous solution around neutral pH, amino acids exist as dipolar <strong>zwitterions</strong> ($^+\\text{H}_3\\text{N–CHR–COO}^-$).')}

${bento(
  span(4, F('Neutral amino acid', '$\\mathrm{p}I = \\frac{\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2}}{2}$', 'e.g. Gly, Ala, Val, Leu')),
  span(4, F('Acidic amino acid', '$\\mathrm{p}I = \\frac{\\mathrm{p}K_{a1} + \\mathrm{p}K_{aR}}{2}$', 'Avg of two LOWER pKₐ values (Asp, Glu)')),
  span(4, F('Basic amino acid', '$\\mathrm{p}I = \\frac{\\mathrm{p}K_{aR} + \\mathrm{p}K_{a2}}{2}$', 'Avg of two HIGHER pKₐ values (Lys, Arg, His)')),
)}

<div class="fig">
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="4" y="4" width="672" height="167" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="22" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Titration Curve of Glutamic Acid (Acidic Amino Acid · JAM CY 2023 NAT)</text>

  <!-- Axes -->
  <line x1="70" y1="145" x2="620" y2="145" stroke="#334155" stroke-width="1.5"/>
  <line x1="70" y1="145" x2="70" y2="34" stroke="#334155" stroke-width="1.5"/>
  <text x="345" y="164" text-anchor="middle" fill="#334155" font-size="10">Equivalents of OH⁻ added →</text>
  <text x="24" y="92" text-anchor="middle" fill="#334155" font-size="10" transform="rotate(-90 24 92)">pH</text>

  <!-- Y ticks -->
  <text x="62" y="125" text-anchor="end" fill="#475569" font-size="9">2</text>
  <text x="62" y="100" text-anchor="end" fill="#475569" font-size="9">4</text>
  <text x="62" y="75" text-anchor="end" fill="#475569" font-size="9">7</text>
  <text x="62" y="48" text-anchor="end" fill="#475569" font-size="9">10</text>

  <!-- Curve -->
  <path d="M 75 138 Q 110 124 150 120 Q 190 118 220 110 Q 255 98 295 96 Q 345 94 375 80 Q 425 54 475 50 Q 540 46 600 36" fill="none" stroke="#2563eb" stroke-width="2.4"/>

  <!-- pKa markers -->
  <circle cx="150" cy="120" r="4" fill="#dc2626"/>
  <text x="150" y="135" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">pK₁ = 2.19</text>

  <circle cx="295" cy="96" r="4" fill="#dc2626"/>
  <text x="295" y="86" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">pK_R = 4.25</text>

  <circle cx="475" cy="50" r="4" fill="#dc2626"/>
  <text x="475" y="41" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">pK₂ = 9.67</text>

  <!-- pI highlight -->
  <line x1="220" y1="110" x2="220" y2="145" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="4,3"/>
  <circle cx="220" cy="110" r="5" fill="#16a34a"/>
  <text x="220" y="101" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">pI = 3.22</text>
  <text x="530" y="128" text-anchor="middle" fill="#475569" font-size="9">Net charge at pI = 0</text>
  <text x="530" y="140" text-anchor="middle" fill="#475569" font-size="9">pH &lt; pI: cation (+) · pH &gt; pI: anion (−)</text>
</svg>
</div>

<h3 data-sec="Peptides, Sequencing & Synthesis">5. Peptides, Sequencing &amp; Solid-Phase Synthesis</h3>
${C('A <strong>peptide bond</strong> (–CO–NH–) has ~40% double-bond character due to amide resonance, making it <strong>planar and rigid</strong> with restricted rotation (predominantly <em>trans</em>). <strong>Aspartame</strong> (artificial sweetener, JAM CY 2024) is the methyl ester of the dipeptide <strong>L-Aspartyl-L-phenylalanine</strong> (L-Asp–L-Phe-OCH₃).')}

${DEF('N-Terminal Sequencing: Sanger vs Edman',
  '• <strong>Sanger’s Reagent (DNFB / 1-fluoro-2,4-dinitrobenzene):</strong> Tags N-terminal residue via S<sub>N</sub>Ar; complete acid hydrolysis yields yellow DNP-amino acid but <em>destroys the rest of the peptide</em>.<br>• <strong>Edman Degradation (PITC / phenyl isothiocyanate):</strong> Mildly cleaves <em>only</em> the N-terminal amino acid as a PTH derivative while keeping the remaining peptide intact — allowing automated sequential reading!'
)}

<div class="fig">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="4" y="4" width="672" height="112" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="22" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Edman Degradation Cycle (N-Terminal Peptide Sequencing)</text>

  <rect x="24" y="42" width="135" height="54" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="91" y="64" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700">1. Peptide (N-term)</text>
  <text x="91" y="80" text-anchor="middle" fill="#334155" font-size="9">H₂N–AA₁–AA₂–AA₃</text>

  <line x1="160" y1="69" x2="215" y2="69" stroke="#475569" stroke-width="1.5"/>
  <polygon points="215,69 208,65 208,73" fill="#475569"/>
  <text x="187" y="59" text-anchor="middle" fill="#475569" font-size="8.5">Ph-N=C=S</text>
  <text x="187" y="82" text-anchor="middle" fill="#475569" font-size="8.5">(PITC, pH 8)</text>

  <rect x="218" y="42" width="145" height="54" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="290" y="64" text-anchor="middle" fill="#a16207" font-size="10" font-weight="700">2. PTC-Peptide</text>
  <text x="290" y="80" text-anchor="middle" fill="#334155" font-size="9">Thiourea intermediate</text>

  <line x1="364" y1="69" x2="419" y2="69" stroke="#475569" stroke-width="1.5"/>
  <polygon points="419,69 412,65 412,73" fill="#475569"/>
  <text x="391" y="59" text-anchor="middle" fill="#475569" font-size="8.5">CF₃COOH</text>
  <text x="391" y="82" text-anchor="middle" fill="#475569" font-size="8.5">(anhydrous)</text>

  <rect x="422" y="42" width="234" height="54" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="539" y="64" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">3. PTH–AA₁ + Intact Shorter Peptide</text>
  <text x="539" y="80" text-anchor="middle" fill="#334155" font-size="9">Identify PTH–AA₁ by HPLC; repeat on AA₂–AA₃…</text>
</svg>
</div>

${STEPS('Merrifield Solid-Phase Peptide Synthesis (C → N direction)', [
  '<strong>Anchor C-terminus:</strong> Boc-protected amino acid attached to chloromethylated polystyrene resin via ester bond.',
  '<strong>Deprotect:</strong> Remove N-terminal Boc group with TFA (trifluoroacetic acid).',
  '<strong>Couple:</strong> Activate next Boc-amino acid with <strong>DCC</strong> (dicyclohexylcarbodiimide) and couple to free NH₂.',
  '<strong>Repeat &amp; Cleave:</strong> Iterate deprotect/couple cycles, then cleave final peptide from resin using anhydrous HF.',
])}

<h3 data-sec="Nucleic Acids: DNA & RNA">6. Nucleic Acids (DNA &amp; RNA)</h3>
${C('Nucleic acids are polymers of <strong>nucleotides</strong> (base + pentose sugar + phosphate) linked by <strong>3′→5′ phosphodiester bonds</strong>. A <strong>nucleoside</strong> lacks the phosphate group (base + sugar). <strong>Purines</strong> (double-ring): Adenine (A), Guanine (G). <strong>Pyrimidines</strong> (single-ring): Cytosine (C), Thymine (T, DNA only), Uracil (U, RNA only).')}

<div class="fig">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="4" y="4" width="672" height="147" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="23" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Watson–Crick Base Pairing in Double-Stranded DNA (JAM CY 2026)</text>

  <!-- A = T block -->
  <rect x="30" y="38" width="290" height="96" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="175" y="58" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Adenine (Purine)  ═  Thymine (Pyrimidine)</text>
  <rect x="50" y="70" width="90" height="44" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="95" y="96" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="700">A</text>
  <!-- 2 dashed H-bonds -->
  <line x1="142" y1="84" x2="208" y2="84" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
  <line x1="142" y1="100" x2="208" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
  <rect x="210" y="70" width="90" height="44" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="255" y="96" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="700">T</text>
  <text x="175" y="127" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">2 Hydrogen Bonds (N–H···O and N···H–N)</text>

  <!-- G ≡ C block -->
  <rect x="360" y="38" width="290" height="96" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="505" y="58" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Guanine (Purine)  ≡  Cytosine (Pyrimidine)</text>
  <rect x="380" y="70" width="90" height="44" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="425" y="96" text-anchor="middle" fill="#14532d" font-size="13" font-weight="700">G</text>
  <!-- 3 dashed H-bonds -->
  <line x1="472" y1="80" x2="538" y2="80" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
  <line x1="472" y1="92" x2="538" y2="92" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
  <line x1="472" y1="104" x2="538" y2="104" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
  <rect x="540" y="70" width="90" height="44" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="585" y="96" text-anchor="middle" fill="#14532d" font-size="13" font-weight="700">C</text>
  <text x="505" y="127" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">3 Hydrogen Bonds (higher G≡C = higher Tm)</text>
</svg>
</div>

${VS('DNA vs RNA',
  '<strong>DNA (Deoxyribonucleic acid)</strong>', '• Sugar: 2-deoxy-D-ribose<br>• Bases: A, T, G, C<br>• Usually double-stranded antiparallel helix<br>• Chargaff’s rule: [A]=[T], [G]=[C]',
  '<strong>RNA (Ribonucleic acid)</strong>', '• Sugar: D-ribose (has 2′-OH)<br>• Bases: A, U, G, C<br>• Usually single-stranded (mRNA, tRNA, rRNA)<br>• Alkaline hydrolysis easier (2′-OH attacks P)'
)}

<h3 data-sec="Terpenes, Alkaloids & Steroids">7. Terpenes, Alkaloids &amp; Steroids</h3>
${C('<strong>Isoprene Rule (Ruzicka):</strong> Terpenes (terpenoids) are built from <strong>isoprene units</strong> (2-methyl-1,3-butadiene, $C_5H_8$), usually linked <strong>head-to-tail</strong> (branched end = head, unbranched end = tail). <em>Tail-to-tail</em> linkage occurs in the center of triterpenes (squalene, $C_{30}$) and tetraterpenes (β-carotene, lycopene, $C_{40}$).')}

${T(['Class', 'Isoprene Units', 'Carbon Count', 'Examples'],
  [
    ['Hemiterpene', '1', 'C₅', 'Isoprene'],
    ['Monoterpene', '2', 'C₁₀', 'Limonene, menthol, camphor, citral, geraniol, α-pinene'],
    ['Sesquiterpene', '3', 'C₁₅', 'Farnesol, cadinene, santonin'],
    ['Diterpene', '4', 'C₂₀', 'Phytol, vitamin A (retinol), abietic acid'],
    ['Triterpene', '6', 'C₃₀', 'Squalene (biosynthetic precursor to steroids)'],
    ['Tetraterpene', '8', 'C₄₀', 'β-Carotene, <strong>lycopene</strong> (red tomato pigment, conjugated polyene)'],
  ]
)}

${DEF('Alkaloids & Steroids Basics',
  '• <strong>Alkaloids:</strong> Naturally occurring basic nitrogen-containing heterocycles (usually bitter, physiologically active): <em>nicotine</em> (pyridine + pyrrolidine), <em>atropine</em>, <em>morphine</em>, <em>quinine</em>, <em>coniine</em>. Exam questions frequently test <strong>counting stereogenic centers</strong> (sp³ carbons bonded to 4 different groups; bridged nitrogens can also be chiral if inversion is locked).<br>• <strong>Steroids:</strong> Contain the fused tetracyclic <strong>cyclopenta[a]phenanthrene</strong> skeleton (three 6-membered rings A, B, C + one 5-membered ring D). Example: <strong>cholesterol</strong> (C₂₇), testosterone, progesterone, estradiol.'
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. [JAM CY 2026 | NAT] Stereogenic centers in an alkaloid',
  'How do you systematically count stereogenic centers in a fused polycyclic alkaloid like morphine or cocaine?',
  'Check every <strong>sp³ carbon</strong> attached to 4 distinct groups (follow ring paths in both directions until they differ). Exclude all sp²/sp carbons, CH₃, and symmetrical CH₂ groups. For bridgehead carbons, verify the two ring paths are non-identical. Typical answer for morphine: <strong>5 stereogenic centers</strong>.'
)}
${ex('2. [JAM CY 2026 | MCQ] DNA Hydrogen Bonds',
  'In DNA, the number of hydrogen bonds holding each A–T base pair and each G–C base pair, respectively, are:',
  '<strong>2 and 3.</strong> Adenine–Thymine forms 2 H-bonds; Guanine–Cytosine forms 3 H-bonds (conferring higher thermal stability / melting temperature $T_m$ to GC-rich DNA).'
)}
${ex('3. [JAM CY 2025 | MCQ] Table Sugar',
  'Identify the structural features of table sugar (sucrose).',
  'Sucrose is a <strong>non-reducing disaccharide</strong> of α-D-glucopyranose and β-D-fructofuranose linked via an <strong>α-1,2-glycosidic bond</strong> between both anomeric carbons (C-1 of glucose and C-2 of fructose).'
)}
${ex('4. [JAM CY 2024 | MSQ] Same Osazone Formation',
  'Which monosaccharides produce the exact same osazone as D-glucose upon reaction with excess phenylhydrazine?',
  '<strong>D-Mannose and D-Fructose.</strong> Osazone formation occurs at C-1 and C-2, destroying the chirality at C-2. Therefore, any C-2 epimer (D-mannose) or corresponding ketose (D-fructose) with identical C-3 to C-6 configurations yields the identical osazone.'
)}
${ex('5. [JAM CY 2023 | NAT] Isoelectric Point of Glutamic Acid',
  'Calculate the isoelectric point (pI) of glutamic acid ($\\mathrm{p}K_{a1} = 2.19$, $\\mathrm{p}K_{aR} = 4.25$, $\\mathrm{p}K_{a2} = 9.67$).',
  'Glutamic acid is an <strong>acidic amino acid</strong>, so average the two <em>lower</em> pKₐ values:<br>$\\mathrm{p}I = \\frac{2.19 + 4.25}{2} = \\frac{6.44}{2} = \\mathbf{3.22}$.'
)}
${ex('6. [JAM CY 2020 | NAT] Head-to-Tail Isoprene Linkages',
  'In a linear acyclic diterpene/sesquiterpene chain built strictly head-to-tail from $n$ isoprene units, how many head-to-tail linkages exist?',
  'Each isoprene unit has 5 carbons. Count total C atoms and divide by 5 to get $n$. For a single linear chain, there are $n - 1$ head-to-tail linkages; trace every C–C bond connecting a branched C-2 (head) of one unit to the CH₂ C-4 (tail) of the next unit. Remember: lycopene (C₄₀) has a central <em>tail-to-tail</em> bond.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the IIT JAM CY exam', [
  '<strong>Mutarotation:</strong> β-D-glucose (64%) &gt; α-D-glucose (36%) because all ring substituents are equatorial.',
  '<strong>Reducing sugars:</strong> All monosaccharides (including fructose) + maltose, lactose, cellobiose. <strong>Sucrose is NOT reducing.</strong>',
  '<strong>Osazone identity:</strong> D-glucose = D-mannose = D-fructose (identical C-3, C-4, C-5).',
  '<strong>pI rule:</strong> Acidic AA → average of 2 lowest pKₐ; Basic AA → average of 2 highest pKₐ.',
  '<strong>DNA H-bonds:</strong> A=T (2 H-bonds), G≡C (3 H-bonds).',
  '<strong>Terpenes:</strong> Always count carbons in multiples of 5; spot tail-to-tail junction in squalene (C₃₀) and lycopene (C₄₀).',
])}
{{CTA}}`
