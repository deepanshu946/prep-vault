import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield NEET UG revision of NCERT Class 11 Chapter 9 (Biomolecules): chemical analysis, primary vs secondary metabolites, amino acids & proteins (1°–4°), carbohydrates, lipids, nucleic acids, and enzyme kinetics, classes, inhibition & cofactors.',
  refs: ['NCERT Class 11 Biology Ch. 9 — Biomolecules', 'NEET UG Official PYQs (2017–2025, 29 Qs)'],
  scope: 'Biomolecule analysis · Amino acids & proteins · Carbohydrates & lipids · Nucleic acids · Primary vs secondary metabolites · Enzymes (kinetics, inhibition, classes, cofactors)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '29 (2017–25)'], ['Weightage', '3–4 Qs / yr'], ['Focus', 'Enzymes (10) · Proteins (7) · Carbs/Lipids (7)'], ['Traps', 'N/C-terminal swap · Malonate/SDH · Cellulose vs starch · Cofactors']])}
${MAP('Big-Picture Concept Map — Biomolecules', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biomolecules concept map">
  <defs>
    <marker id="bm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="32" rx="8" fill="#1e293b"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">LIVING TISSUE</text>
  <line x1="295" y1="42" x2="170" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#bm-arr)"/>
  <line x1="385" y1="42" x2="510" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#bm-arr)"/>
  <rect x="35" y="72" width="270" height="30" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="170" y="91" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Acid-Soluble Pool (&lt; 1000 Da · Filtrate)</text>
  <rect x="375" y="72" width="270" height="30" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="510" y="91" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Acid-Insoluble Pool (&gt; 1000 Da · Retentate)</text>
  <line x1="110" y1="102" x2="110" y2="124" stroke="#475569" stroke-width="1.3" marker-end="url(#bm-arr)"/>
  <line x1="230" y1="102" x2="230" y2="124" stroke="#475569" stroke-width="1.3" marker-end="url(#bm-arr)"/>
  <line x1="440" y1="102" x2="440" y2="124" stroke="#475569" stroke-width="1.3" marker-end="url(#bm-arr)"/>
  <line x1="580" y1="102" x2="580" y2="124" stroke="#475569" stroke-width="1.3" marker-end="url(#bm-arr)"/>
  <rect x="18" y="126" width="150" height="38" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="93" y="142" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Biomicromolecules</text>
  <text x="93" y="156" text-anchor="middle" fill="#475569" font-size="9" font-family="system-ui,sans-serif">Amino acids · Sugars · Bases</text>
  <rect x="180" y="126" width="142" height="38" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="251" y="142" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Inorganic + Metabolites</text>
  <text x="251" y="156" text-anchor="middle" fill="#475569" font-size="9" font-family="system-ui,sans-serif">Ions · Primary &amp; Secondary</text>
  <rect x="355" y="126" width="160" height="38" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="435" y="142" text-anchor="middle" fill="#166534" font-size="10" font-weight="600" font-family="system-ui,sans-serif">True Macromolecules</text>
  <text x="435" y="156" text-anchor="middle" fill="#15803d" font-size="9" font-family="system-ui,sans-serif">Proteins · Polysacc. · Nucleic acids</text>
  <rect x="525" y="126" width="138" height="38" rx="6" fill="#fef2f2" stroke="#dc2626"/>
  <text x="594" y="142" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Lipids (Exception!)</text>
  <text x="594" y="156" text-anchor="middle" fill="#b91c1c" font-size="9" font-family="system-ui,sans-serif">MW &lt; 800 Da · Forms vesicles</text>
</svg>`, 'Grinding living tissue in trichloroacetic acid (CCl3COOH) separates the cytoplasmic micromolecules (filtrate) from macromolecular polymers and membrane-bound lipids (retentate).')}

<h3 data-sec="1. Biomolecule Analysis & Chemical Composition">1. Biomolecule Analysis &amp; Chemical Composition</h3>
${C('To analyse organic compounds in a living tissue (e.g., vegetable or liver), we grind it in <b>trichloroacetic acid (\\(\\text{Cl}_3\\text{CCOOH}\\))</b> using a mortar and pestle to obtain a thick slurry. Straining through cheesecloth yields two fractions: the <b>acid-soluble pool (filtrate)</b> containing cytoplasmic biomicromolecules (MW \\(18\\text{–}800\\text{ Da}\\)), and the <b>acid-insoluble fraction (retentate)</b> containing biomacromolecules (MW \\(> 10,000\\text{ Da}\\)).')}
${bento(
  span(6, F('Inorganic Analysis (Ash Test)', '\\text{Wet tissue} \\xrightarrow{\\text{dry}} \\text{Dry wt} \\xrightarrow{\\text{burn}} \\text{Ash}', 'Oxidation releases CO₂ & H₂O; ash contains Na⁺, K⁺, Ca²⁺, Mg²⁺, SO₄²⁻, PO₄³⁻')),
  span(6, F('Macromolecule Rule', '\\text{MW}_{\\text{lipids}} < 800\\text{ Da}', 'Lipids are NOT strictly macromolecules; they appear in retentate due to insoluble vesicles'))
)}
${T('Average Composition of Living Cells vs Earth’s Crust (NCERT)', ['Component', '% of Total Cellular Mass', 'Exam Note / Element', 'Human Body %', 'Earth’s Crust %'], [
  ['Water', '70–90%', 'Carbon (C)', '18.5%', '0.03%'],
  ['Proteins', '10–15%', 'Oxygen (O)', '65.0%', '46.6%'],
  ['Carbohydrates', '3%', 'Hydrogen (H)', '0.5%', '0.14%'],
  ['Lipids', '2%', 'Nitrogen (N)', '3.3%', 'Very little'],
  ['Nucleic acids', '5–7%', 'Silicon (Si)', 'Negligible', '27.7%'],
  ['Ions', '1%', 'Calcium (Ca)', '1.5%', '3.6%']
])}
${key('Relative abundance of <b>C and H</b> with respect to other elements is higher in any living organism than in the Earth’s crust.')}
${trap('In the acid-insoluble fraction, there are <b>only four types</b> of organic compounds: proteins, nucleic acids, polysaccharides, and lipids. Lipids are strictly small molecular weight compounds (&lt; 800 Da) that aggregate into water-insoluble vesicles upon grinding, so they get trapped in the retentate.')}

<h3 data-sec="2. Primary vs Secondary Metabolites">2. Primary vs Secondary Metabolites</h3>
${VS(
  'Primary Metabolites',
  ['Directly involved in growth, development, and reproduction.', 'Identifiable functions in normal physiological processes.', 'Found in all living tissues (plants, animals, microbes).', 'Examples: amino acids, sugars, nucleic acids, lipids, ATP.'],
  'Secondary Metabolites',
  ['Not directly essential for primary growth/metabolism of the organism.', 'No known direct role in host physiology (often defense/ecological).', 'Found mainly in plants, fungi, and microbial cells.', 'Examples: alkaloids, flavonoids, rubber, essential oils, antibiotics, pigments.']
)}
${T('NCERT Table 9.3 — Major Secondary Metabolites', ['Category', 'Examples'], [
  ['Pigments', 'Carotenoids, Anthocyanins'],
  ['Alkaloids', 'Morphine, Codeine'],
  ['Terpenoids', 'Monoterpenes, Diterpenes'],
  ['Essential oils', 'Lemon grass oil, etc.'],
  ['Toxins', 'Abrin, Ricin'],
  ['Lectins', 'Concanavalin A'],
  ['Drugs', 'Vinblastin, Curcumin'],
  ['Polymeric substances', 'Rubber, Gums, Cellulose']
])}
${NCERT('Many secondary metabolites are useful to human welfare (rubber, drugs, spices, scents, pigments) and some have ecological importance.')}

<h3 data-sec="3. Amino Acids & Zwitterion">3. Amino Acids &amp; Zwitterion Form</h3>
${DEF('Amino Acids', 'Organic compounds containing an <b>amino group (\\(-\\text{NH}_2\\))</b> and an <b>acidic carboxyl group (\\(-\\text{COOH}\\))</b> attached as substituents to the same <b>α-carbon</b>. Hence they are called <b>α-amino acids</b> (substituted methanes). There are <b>20 standard amino acids</b> that occur in proteins.')}
${C('The chemical and physical properties of amino acids depend on the amino, carboxyl, and variable <b>R-group</b>. Depending on the number of amino and carboxyl groups, they are classified as: <b>acidic</b> (glutamic acid, aspartic acid), <b>basic</b> (lysine, arginine), and <b>neutral</b> (valine, glycine, alanine). <b>Aromatic amino acids</b> include tyrosine, phenylalanine, and tryptophan.')}
<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Amino acid zwitterion pH equilibrium">
  <defs>
    <marker id="bm-zarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="20" y="16" width="175" height="84" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="107" y="34" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Acidic pH (Cationic, +1)</text>
  <text x="107" y="60" text-anchor="middle" fill="#0f172a" font-size="13" font-family="ui-monospace,monospace">H₃N⁺–CH(R)–COOH</text>
  <text x="107" y="84" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="system-ui,sans-serif">High [H⁺] · Net charge +1</text>
  <line x1="202" y1="54" x2="245" y2="54" stroke="#334155" stroke-width="1.4" marker-end="url(#bm-zarr)"/>
  <line x1="245" y1="64" x2="202" y2="64" stroke="#334155" stroke-width="1.4" marker-end="url(#bm-zarr)"/>
  <text x="223" y="47" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">−H⁺</text>
  <text x="223" y="78" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">+H⁺</text>
  <rect x="252" y="16" width="176" height="84" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
  <text x="340" y="34" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Isoelectric pI (Zwitterion, 0)</text>
  <text x="340" y="60" text-anchor="middle" fill="#0f172a" font-size="13" font-family="ui-monospace,monospace">H₃N⁺–CH(R)–COO⁻</text>
  <text x="340" y="84" text-anchor="middle" fill="#1e40af" font-size="9.5" font-family="system-ui,sans-serif">Neutral net charge · Both charges</text>
  <line x1="435" y1="54" x2="478" y2="54" stroke="#334155" stroke-width="1.4" marker-end="url(#bm-zarr)"/>
  <line x1="478" y1="64" x2="435" y2="64" stroke="#334155" stroke-width="1.4" marker-end="url(#bm-zarr)"/>
  <text x="456" y="47" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">−H⁺</text>
  <text x="456" y="78" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">+H⁺</text>
  <rect x="485" y="16" width="175" height="84" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="572" y="34" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Basic pH (Anionic, −1)</text>
  <text x="572" y="60" text-anchor="middle" fill="#0f172a" font-size="13" font-family="ui-monospace,monospace">H₂N–CH(R)–COO⁻</text>
  <text x="572" y="84" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="system-ui,sans-serif">Low [H⁺] · Net charge −1</text>
</svg>
</div>
${bento(
  span(4, F('Glycine', 'R = -H', 'Simplest · Optically inactive')),
  span(4, F('Alanine', 'R = -CH_3', 'Neutral · Non-polar')),
  span(4, F('Serine', 'R = -CH_2OH', 'Polar · Hydroxyl group'))
)}
${trap('Glycine is the <b>only</b> standard amino acid without a chiral α-carbon (because two identical H atoms are attached). Essential amino acids must be supplied in the diet; non-essential ones are synthesized by our body.')}

<h3 data-sec="4. Proteins & Levels of Structure">4. Proteins &amp; Levels of Structure (1°–4°)</h3>
${C('Proteins are <b>heteropolymers</b> of amino acids linked by <b>peptide bonds</b> (\\(-\\text{CO}-\\text{NH}-\\)) formed via dehydration synthesis between the \\(-\\text{COOH}\\) group of one amino acid and the \\(-\\text{NH}_2\\) group of the next. <b>Collagen</b> is the most abundant protein in the animal world; <b>RuBisCO</b> (Ribulose bisphosphate carboxylase-oxygenase) is the most abundant protein in the whole biosphere.')}
<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Levels of protein structure">
  <rect x="12" y="14" width="155" height="100" rx="8" fill="#f8fafc" stroke="#64748b"/>
  <text x="89" y="33" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">1° Primary</text>
  <line x1="28" y1="64" x2="150" y2="64" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="34" cy="64" r="6" fill="#2563eb"/><circle cx="62" cy="64" r="6" fill="#16a34a"/>
  <circle cx="90" cy="64" r="6" fill="#d97706"/><circle cx="118" cy="64" r="6" fill="#dc2626"/>
  <circle cx="146" cy="64" r="6" fill="#7c3aed"/>
  <text x="34" y="82" text-anchor="middle" fill="#334155" font-size="8.5" font-family="system-ui,sans-serif">N-term</text>
  <text x="146" y="82" text-anchor="middle" fill="#334155" font-size="8.5" font-family="system-ui,sans-serif">C-term</text>
  <text x="89" y="102" text-anchor="middle" fill="#64748b" font-size="9" font-family="system-ui,sans-serif">Linear sequence · Peptide bonds</text>

  <rect x="180" y="14" width="155" height="100" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="257" y="33" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700" font-family="system-ui,sans-serif">2° Secondary</text>
  <path d="M 200 72 Q 214 42 228 72 T 256 72 T 284 72 T 312 72" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="257" y="102" text-anchor="middle" fill="#1e40af" font-size="9" font-family="system-ui,sans-serif">α-helix / β-sheet · H-bonds</text>

  <rect x="348" y="14" width="155" height="100" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="425" y="33" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="system-ui,sans-serif">3° Tertiary</text>
  <path d="M 380 65 C 378 40, 420 38, 430 62 C 440 86, 472 78, 468 54 C 462 36, 412 88, 398 76" fill="none" stroke="#d97706" stroke-width="2.5"/>
  <text x="425" y="102" text-anchor="middle" fill="#92400e" font-size="9" font-family="system-ui,sans-serif">3D hollow woollen ball</text>

  <rect x="516" y="14" width="152" height="100" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="592" y="33" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui,sans-serif">4° Quaternary</text>
  <circle cx="574" cy="54" r="14" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
  <text x="574" y="58" text-anchor="middle" fill="#166534" font-size="10" font-weight="700" font-family="system-ui,sans-serif">α₁</text>
  <circle cx="610" cy="54" r="14" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="610" y="58" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700" font-family="system-ui,sans-serif">β₁</text>
  <circle cx="574" cy="80" r="14" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="574" y="84" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700" font-family="system-ui,sans-serif">β₂</text>
  <circle cx="610" cy="80" r="14" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
  <text x="610" y="84" text-anchor="middle" fill="#166534" font-size="10" font-weight="700" font-family="system-ui,sans-serif">α₂</text>
  <text x="592" y="106" text-anchor="middle" fill="#166534" font-size="9" font-family="system-ui,sans-serif">Hb: 4 subunits (2α + 2β)</text>
</svg>
</div>
${T('NCERT Table 9.5 — Some Proteins and Their Functions', ['Protein', 'Function'], [
  ['Collagen', 'Intercellular ground substance (most abundant animal protein)'],
  ['Trypsin', 'Enzyme (protease)'],
  ['Insulin', 'Hormone (regulates blood glucose)'],
  ['Antibody', 'Fights infectious agents'],
  ['Receptor', 'Sensory reception (smell, taste, hormone)'],
  ['GLUT-4', 'Enables glucose transport into cells']
])}
${trap('<b>NEET 2023 PYQ Trap:</b> Left end of a protein is the <b>first amino acid = N-terminal</b> amino acid; right end is the <b>last amino acid = C-terminal</b> amino acid. Questions often swap N- and C-terminal! Also: in proteins, only <b>right-handed helices</b> are observed.')}

<h3 data-sec="5. Carbohydrates & Polysaccharides">5. Carbohydrates &amp; Polysaccharides</h3>
${C('Polysaccharides are long chains of monosaccharide sugars linked by <b>glycosidic bonds</b> (formed by dehydration). In a polysaccharide chain like glycogen, the <b>right end is the reducing end</b> and the <b>left end is the non-reducing end</b>.')}
${MATRIX('High-Yield Polysaccharides Comparison', ['Polysaccharide', 'Monomer', 'Bond / Branching', 'Function / Iodine Test'], [
  ['Starch', 'α-D-glucose (homopolymer)', 'α(1→4) linear + α(1→6) branch', 'Plant energy store · Forms helical coils → traps I₂ → <b>BLUE</b>'],
  ['Glycogen', 'α-D-glucose (homopolymer)', 'α(1→4) + α(1→6) highly branched', 'Animal energy store (liver, muscle) · Red-brown with I₂'],
  ['Cellulose', 'β-D-glucose (homopolymer)', 'β(1→4) unbranched linear chains', 'Plant cell wall, paper, cotton · <b>NO helices → NO blue colour with I₂</b>'],
  ['Inulin', 'Fructose (homopolymer)', 'β(2→1) glycosidic', 'Plant storage (dahlia, chicory)'],
  ['Chitin', 'N-acetylglucosamine (NAG)', 'β(1→4) unbranched (complex)', 'Exoskeleton of arthropods &amp; fungal cell wall']
])}
${key('Why does <b>cellulose</b> NOT give a blue colour with iodine? Because cellulose does <b>not contain complex helices</b> and therefore cannot hold \\(\\text{I}_2\\) molecules (NEET 2023 PYQ).')}

<h3 data-sec="6. Lipids">6. Lipids</h3>
${C('Lipids are generally <b>water-insoluble</b> organic compounds containing C, H, and O (less O than carbohydrates). A simple lipid is a <b>fatty acid</b> (carboxyl group attached to an R-group of 1–19 carbons) or <b>glycerol</b> (trihydroxy propane), which combine via <b>ester bonds</b> to form monoglycerides, diglycerides, and triglycerides.')}
${bento(
  span(6, F('Palmitic vs Arachidonic', '\\text{Palmitic: } 16\\text{C} \\quad|\\quad \\text{Arachidonic: } 20\\text{C}', 'Including the carboxyl carbon! Both are NCERT fatty acids.')),
  span(6, F('Saturated vs Unsaturated', '\\text{Fats: higher MP} \\quad|\\quad \\text{Oils: lower MP}', 'Oils (e.g., gingelly oil) stay liquid even in winter due to double bonds.'))
)}
${NCERT('<b>Phospholipids</b> (e.g., <b>Lecithin</b>) contain phosphorus and a phosphorylated organic compound in addition to fatty acids and glycerol. They are the primary constituents of cell membranes. Neural tissues have lipids with more complex structures (glycolipids, sphingolipids).')}

<h3 data-sec="7. Nucleic Acids (DNA & RNA)">7. Nucleic Acids (DNA &amp; RNA)</h3>
${C('Nucleic acids are polynucleotides composed of repeating <b>nucleotide</b> monomers. Each nucleotide has three chemically distinct components: a <b>heterocyclic nitrogenous base</b> (Purines: Adenine, Guanine; Pyrimidines: Cytosine, Thymine, Uracil), a <b>pentose sugar</b> (deoxyribose in DNA, ribose in RNA), and a <b>phosphate group</b>.')}
<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nucleotide and phosphodiester bond schematic">
  <rect x="20" y="34" width="66" height="44" rx="22" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="53" y="60" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="system-ui,sans-serif">PO₄³⁻</text>
  <line x1="86" y1="56" x2="128" y2="56" stroke="#334155" stroke-width="2"/>
  <text x="107" y="48" text-anchor="middle" fill="#475569" font-size="8.5" font-family="system-ui,sans-serif">Ester</text>
  <polygon points="158,28 192,50 180,88 136,88 124,50" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="158" y="62" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Pentose</text>
  <text x="158" y="75" text-anchor="middle" fill="#1e40af" font-size="8.5" font-family="system-ui,sans-serif">Sugar</text>
  <text x="130" y="42" fill="#334155" font-size="8" font-family="system-ui,sans-serif">5'</text>
  <text x="176" y="96" fill="#334155" font-size="8" font-family="system-ui,sans-serif">3'</text>
  <line x1="192" y1="50" x2="232" y2="50" stroke="#334155" stroke-width="2"/>
  <text x="212" y="42" text-anchor="middle" fill="#475569" font-size="8.5" font-family="system-ui,sans-serif">N-glyc.</text>
  <rect x="232" y="30" width="96" height="40" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
  <text x="280" y="54" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Base (A/G/C/T)</text>
  <line x1="340" y1="18" x2="340" y2="112" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <text x="510" y="28" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Nucleoside vs Nucleotide (NEET 2025)</text>
  <rect x="365" y="40" width="135" height="34" rx="6" fill="#eff6ff" stroke="#2563eb"/>
  <text x="432" y="61" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Sugar + Base = Nucleoside</text>
  <rect x="515" y="40" width="145" height="34" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="587" y="61" text-anchor="middle" fill="#92400e" font-size="10" font-weight="600" font-family="system-ui,sans-serif">+ PO₄³⁻ = Nucleotide</text>
  <text x="510" y="96" text-anchor="middle" fill="#475569" font-size="9.5" font-family="system-ui,sans-serif">Adjacent nucleotides linked by 3'→5' phosphodiester bond</text>
  <text x="510" y="112" text-anchor="middle" fill="#64748b" font-size="9" font-family="system-ui,sans-serif">B-DNA: 10 bp/turn · Pitch 34 Å (3.4 nm) · Rise 3.4 Å/bp</text>
</svg>
</div>
${T('Nitrogenous Base → Nucleoside → Nucleotide (Direct NCERT Table)', ['Nitrogenous Base', 'Nucleoside (+ Sugar)', 'Nucleotide (+ Phosphate)'], [
  ['Adenine (A)', 'Adenosine', 'Adenylic acid (AMP)'],
  ['Guanine (G)', 'Guanosine', 'Guanylic acid (GMP)'],
  ['Cytosine (C)', 'Cytidine', 'Cytidylic acid (CMP)'],
  ['Thymine (T)', 'Thymidine', 'Thymidylic acid (TMP)'],
  ['Uracil (U)', 'Uridine', 'Uridylic acid (UMP)']
])}
${key('In Watson–Crick <b>B-DNA</b>: two antiparallel polynucleotide strands wind around a common axis in a right-handed helix. <b>A = T</b> (2 H-bonds) and <b>G ≡ C</b> (3 H-bonds).')}

<h3 data-sec="8. Enzymes: Kinetics, Inhibition & Catalytic Cycle">8. Enzymes: Kinetics, Inhibition &amp; Catalytic Cycle</h3>
${C('Almost all enzymes are <b>proteins</b> (exception: <b>ribozymes</b>, which are catalytic RNAs). Enzymes accelerate reactions by lowering the <b>activation energy (\\(E_a\\))</b> of the transition state without altering the net energy change (\\(\\Delta G\\)) between substrate and product. They are not consumed in the reaction.')}
<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Enzyme activation energy curve">
  <line x1="60" y1="130" x2="640" y2="130" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="130" x2="60" y2="16" stroke="#334155" stroke-width="1.5"/>
  <text x="30" y="75" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif" transform="rotate(-90 30 75)">Potential Energy</text>
  <text x="350" y="148" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">Progress of Reaction →</text>
  <path d="M 80 78 Q 200 78 265 26 Q 330 78 420 106 L 610 106" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <path d="M 80 78 Q 200 78 265 56 Q 330 82 420 106 L 610 106" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="6 3"/>
  <text x="115" y="72" fill="#0f172a" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Substrate (S)</text>
  <text x="530" y="99" fill="#0f172a" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Product (P)</text>
  <text x="265" y="18" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">Transition State</text>
  <line x1="265" y1="26" x2="265" y2="56" stroke="#2563eb" stroke-width="1.5"/>
  <text x="355" y="40" fill="#dc2626" font-size="9.5" font-family="system-ui,sans-serif">Ea without enzyme (solid)</text>
  <text x="355" y="56" fill="#16a34a" font-size="9.5" font-family="system-ui,sans-serif">Ea with enzyme (dashed, lower)</text>
  <line x1="590" y1="78" x2="590" y2="106" stroke="#475569" stroke-width="1.4" stroke-dasharray="2 2"/>
  <text x="582" y="94" text-anchor="end" fill="#475569" font-size="9" font-family="system-ui,sans-serif">ΔG (unchanged)</text>
</svg>
</div>
${STEPS('Catalytic Cycle of Enzyme Action (NEET 2024 PYQ)', [
  '<b>1.</b> Substrate (S) binds to the active site of the enzyme (E), fitting into the active site.',
  '<b>2.</b> Binding induces the enzyme to alter its shape, fitting more tightly around the substrate (<b>ES complex</b>).',
  '<b>3.</b> The active site breaks the chemical bonds of the substrate and forms the new <b>enzyme–product (EP) complex</b>.',
  '<b>4.</b> The enzyme releases the products (P), and the free enzyme is ready to bind to another substrate molecule.'
])}
${bento(
  span(6, F('Michaelis–Menten Constant', 'K_m = [S] \\text{ at } v = \\frac{V_{\\max}}{2}', 'Lower Km = higher substrate affinity')),
  span(6, F('Temperature Effect', '\\text{Rate doubles per } 10^\\circ\\text{C rise}', 'Low T preserves (inactive); High T denatures'))
)}
<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Competitive vs non-competitive inhibition plot">
  <line x1="65" y1="130" x2="640" y2="130" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="130" x2="65" y2="16" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="30" x2="620" y2="30" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="58" y="34" text-anchor="end" fill="#334155" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">Vmax</text>
  <line x1="65" y1="80" x2="620" y2="80" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2 3"/>
  <text x="58" y="84" text-anchor="end" fill="#64748b" font-size="9" font-family="system-ui,sans-serif">½Vmax</text>
  <text x="350" y="148" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">Substrate Concentration [S] →</text>
  <text x="22" y="75" text-anchor="middle" fill="#334155" font-size="10" font-weight="600" font-family="system-ui,sans-serif" transform="rotate(-90 22 75)">Velocity (v)</text>
  <path d="M 65 130 Q 110 42 280 34 T 620 31" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <path d="M 65 130 Q 190 60 360 40 T 620 32" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="6 3"/>
  <path d="M 65 130 Q 120 75 280 68 T 620 66" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="390" y="25" fill="#16a34a" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">Normal (No inhibitor)</text>
  <text x="415" y="53" fill="#2563eb" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">Competitive: Km ↑, Vmax same</text>
  <text x="415" y="78" fill="#dc2626" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">Non-competitive: Vmax ↓, Km same</text>
</svg>
</div>
${key('<b>Competitive inhibition:</b> Inhibitor closely resembles the substrate structurally and binds to the active site. Example: <b>Malonate</b> inhibits <b>Succinic dehydrogenase (SDH)</b> (competes with succinate). Overcome by increasing \\([S]\\).')}

<h3 data-sec="9. Enzyme Classes & Cofactors">9. Enzyme Classes (IUBMB) &amp; Cofactors</h3>
${T('The 6 Major Classes of Enzymes (4–13 Subclasses each)', ['Class', 'Reaction Catalyzed', 'Example / NEET Clue'], [
  ['1. Oxidoreductases / Dehydrogenases', 'Oxidation–reduction between S and S’', 'Succinic dehydrogenase'],
  ['2. Transferases', 'Transfer of a group G (other than H): S–G + S’ → S + S’–G', 'Kinases, Transaminases (NEET 2025)'],
  ['3. Hydrolases', 'Hydrolysis of ester, ether, peptide, glycosidic, C–C, P–N bonds', 'Lipase (ester), Protease (peptide), Amylase (glycosidic), Nuclease (phosphodiester)'],
  ['4. Lyases', 'Removal of groups leaving double bonds (non-hydrolytic)', 'Aldolase, Decarboxylase'],
  ['5. Isomerases', 'Inter-conversion of optical, geometric, or positional isomers', 'Phosphohexose isomerase'],
  ['6. Ligases', 'Linking two compounds using ATP (C–O, C–S, C–N, P–O bonds)', 'DNA ligase']
])}
${DEF('Holoenzyme = Apoenzyme + Cofactor', '<b>Apoenzyme</b> is the protein portion of the enzyme (NEET 2025). <b>Cofactor</b> is the non-protein constituent that makes the enzyme catalytically active. Three kinds of cofactors exist:')}
${bento(
  span(4, F('Prosthetic Group', 'Tightly bound organic', 'Haem in Peroxidase & Catalase (H₂O₂ → H₂O + O₂)')),
  span(4, F('Co-enzyme', 'Transiently bound organic', 'NAD, NADP (contain vitamin Niacin)')),
  span(4, F('Metal Ion', 'Coordinate bonds', 'Zn²⁺ in Carboxypeptidase (NEET 2024)'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 — Apoenzyme &amp; Haem', 'Q: (a) The protein portion of an enzyme is called? (b) Which enzyme contains Haem as its prosthetic group?', 'A: (a) <b>Apoenzyme</b>. (b) <b>Peroxidase</b> and <b>Catalase</b>, which catalyse the breakdown of hydrogen peroxide to water and oxygen.')}
${ex('2. NEET 2025 — Enzyme Class Identification', 'Q: Name the class of enzyme that catalyses: S–G + S# → S + S#–G (where G is a group other than H).', 'A: <b>Transferases</b> (Class 2). They transfer functional groups other than hydrogen between a pair of substrates.')}
${ex('3. NEET 2024 — Hydrolase Bond Matching', 'Q: Match: A. Lipase, B. Nuclease, C. Protease, D. Amylase with the bonds they hydrolyse.', 'A: A–<b>Ester bond</b>, B–<b>Phosphodiester bond</b>, C–<b>Peptide bond</b>, D–<b>Glycosidic bond</b>.')}
${ex('4. NEET 2024 — Cofactor &amp; Inhibition', 'Q: (a) Cofactor of carboxypeptidase? (b) Inhibition of succinic dehydrogenase by malonate is an example of?', 'A: (a) <b>Zinc (Zn²⁺)</b>. (b) <b>Competitive inhibition</b> (malonate resembles succinate).')}
${ex('5. NEET 2023 — Protein Termini &amp; Hb', 'Q: Statement I: Left end of protein is first amino acid (C-terminal) and right end is last (N-terminal). Statement II: Adult human Hb has 4 subunits (2α + 2β). Choose correct.', 'A: <b>Statement I is false</b> (left = N-terminal, right = C-terminal). <b>Statement II is true</b>.')}
${ex('6. NEET 2023 — Cellulose Iodine Test', 'Q: Why does cellulose not form a blue colour with iodine?', 'A: Because cellulose is a linear unbranched polymer of β-D-glucose and <b>does not contain complex helices</b>, so it cannot hold I₂ molecules.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam — verify you recall every one:', [
  '<b>Acid-soluble vs insoluble:</b> Micromolecules (&lt; 1000 Da) in filtrate; macromolecules + lipid vesicles in retentate.',
  '<b>Most abundant proteins:</b> Collagen (animal world) · RuBisCO (biosphere).',
  '<b>Termini:</b> Protein: left = N-terminal, right = C-terminal. Polysaccharide: left = non-reducing, right = reducing.',
  '<b>Cofactors:</b> Haem → Peroxidase &amp; Catalase; NAD/NADP → Niacin; Zn²⁺ → Carboxypeptidase.',
  '<b>Inhibition:</b> Competitive (malonate vs succinate on SDH) raises Km, Vmax unchanged. Non-competitive lowers Vmax, Km unchanged.',
  '<b>Cellulose vs Starch:</b> Starch has α(1→4) helices (blue with I₂); cellulose has β(1→4) linear chains (no blue colour).'
])}
{{CTA}}`
