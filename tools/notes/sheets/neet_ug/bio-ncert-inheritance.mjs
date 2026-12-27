import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield NEET UG revision of Principles of Inheritance and Variation: Mendel’s laws, crosses, non-Mendelian deviations, linkage and recombination, sex determination, pedigree analysis, and Mendelian/chromosomal disorders.',
  refs: ['NCERT Class 12 Biology, Chapter 5 (Principles of Inheritance & Variation)', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'Mendel’s laws, monohybrid/dihybrid/test/back crosses, incomplete dominance, codominance, multiple alleles (ABO), pleiotropy, polygenic inheritance, linkage & recombination (Morgan/Sturtevant), sex determination (XX-XY, XX-XO, ZZ-ZW, haplodiploidy), pedigree symbols, Mendelian & chromosomal disorders',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '42 (2017–2025)'],
  ['Weightage', '4–5 Qs / year'],
  ['Focus', 'Deviations (16), Linkage (11), Disorders (7)'],
  ['Traps', 'Ratios, genotypes, pedigree symbols, chromosome nos.'],
])}

${MAP('Big-Picture Concept Map — Principles of Inheritance & Variation', `<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of Principles of Inheritance and Variation">
  <defs>
    <marker id="inh-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L7,4 L0,7 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="240" y="6" width="200" height="30" rx="6" fill="#4f46e5"/>
  <text x="340" y="25" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">INHERITANCE &amp; VARIATION</text>

  <line x1="270" y1="36" x2="72" y2="60" stroke="#4f46e5" stroke-width="1.3" marker-end="url(#inh-arr)"/>
  <line x1="305" y1="36" x2="206" y2="60" stroke="#4f46e5" stroke-width="1.3" marker-end="url(#inh-arr)"/>
  <line x1="340" y1="36" x2="340" y2="60" stroke="#4f46e5" stroke-width="1.3" marker-end="url(#inh-arr)"/>
  <line x1="375" y1="36" x2="474" y2="60" stroke="#4f46e5" stroke-width="1.3" marker-end="url(#inh-arr)"/>
  <line x1="410" y1="36" x2="608" y2="60" stroke="#4f46e5" stroke-width="1.3" marker-end="url(#inh-arr)"/>

  <rect x="10" y="62" width="124" height="30" rx="5" fill="#eef2ff" stroke="#6366f1" stroke-width="1.2"/>
  <text x="72" y="81" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="700">Mendel’s Laws</text>

  <rect x="144" y="62" width="124" height="30" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="206" y="81" text-anchor="middle" fill="#78350f" font-size="10.2" font-weight="700">Deviations</text>

  <rect x="278" y="62" width="124" height="30" rx="5" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
  <text x="340" y="81" text-anchor="middle" fill="#064e3b" font-size="10.2" font-weight="700">Linkage &amp; Mapping</text>

  <rect x="412" y="62" width="124" height="30" rx="5" fill="#fce7f3" stroke="#db2777" stroke-width="1.2"/>
  <text x="474" y="81" text-anchor="middle" fill="#831843" font-size="10.2" font-weight="700">Sex Determination</text>

  <rect x="546" y="62" width="124" height="30" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="608" y="81" text-anchor="middle" fill="#7f1d1d" font-size="10.2" font-weight="700">Genetic Disorders</text>

  <text x="72" y="110" text-anchor="middle" fill="#374151" font-size="9">Monohybrid 3:1</text>
  <text x="72" y="124" text-anchor="middle" fill="#374151" font-size="9">Dihybrid 9:3:3:1</text>
  <text x="72" y="138" text-anchor="middle" fill="#374151" font-size="9">Test Cross 1:1</text>

  <text x="206" y="110" text-anchor="middle" fill="#374151" font-size="9">Incomplete 1:2:1</text>
  <text x="206" y="124" text-anchor="middle" fill="#374151" font-size="9">Codominance / ABO</text>
  <text x="206" y="138" text-anchor="middle" fill="#374151" font-size="9">Pleiotropy / Polygenic</text>

  <text x="340" y="110" text-anchor="middle" fill="#374151" font-size="9">Morgan (Drosophila)</text>
  <text x="340" y="124" text-anchor="middle" fill="#374151" font-size="9">Sturtevant (1 cM = 1%)</text>
  <text x="340" y="138" text-anchor="middle" fill="#374151" font-size="9">Sutton &amp; Boveri</text>

  <text x="474" y="110" text-anchor="middle" fill="#374151" font-size="9">XX-XY &amp; XX-XO</text>
  <text x="474" y="124" text-anchor="middle" fill="#374151" font-size="9">ZZ-ZW (Birds)</text>
  <text x="474" y="138" text-anchor="middle" fill="#374151" font-size="9">Haplodiploidy (Bee)</text>

  <text x="608" y="110" text-anchor="middle" fill="#374151" font-size="9">Pedigree Analysis</text>
  <text x="608" y="124" text-anchor="middle" fill="#374151" font-size="9">Mendelian (Single gene)</text>
  <text x="608" y="138" text-anchor="middle" fill="#374151" font-size="9">Chromosomal (Aneuploidy)</text>
</svg>`, 'High-yield roadmap linking all 5 NEET syllabus subtopics and their exact PYQ counts.')}

<h3 data-sec="Mendel's Laws & Crosses">1. Mendel’s Laws &amp; Crosses</h3>
${C('Gregor Johann Mendel conducted hybridization experiments on garden pea (<em>Pisum sativum</em>) for seven years (1856–1863). He selected <b>7 pairs of contrasting traits</b> located on <b>4 different chromosomes</b> (chr 1, 4, 5, 7) and used statistical analysis and mathematical logic for the first time in biology.')}

${T(['Character', 'Dominant Trait', 'Recessive Trait', 'Character', 'Dominant Trait', 'Recessive Trait'], [
  ['Stem height', 'Tall (T)', 'Dwarf (t)', 'Pod colour', 'Green (G)', 'Yellow (g)'],
  ['Flower colour', 'Violet (V)', 'White (v)', 'Seed shape', 'Round (R)', 'Wrinkled (r)'],
  ['Flower position', 'Axial (A)', 'Terminal (a)', 'Seed colour', 'Yellow (Y)', 'Green (y)'],
  ['Pod shape', 'Inflated (I)', 'Constricted (i)', '—', '—', '—'],
])}

${bento(
  span(6, DEF('Law of Dominance', 'Characters are controlled by discrete units called <b>factors</b> occurring in pairs. In a dissimilar pair of factors, one member dominates (<b>dominant</b>) the other (<b>recessive</b>). Explains 3:1 monohybrid ratio in $F_2$.')),
  span(6, DEF('Law of Segregation', 'Alleles do not show any blending; both characters are recovered as such in $F_2$. During gamete formation, alleles segregate so each gamete receives only one factor (<b>Purity of Gametes</b>).'))
)}
${DEF('Law of Independent Assortment', 'When two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair. Holds true only for genes on <b>different chromosomes</b> or far apart on the same chromosome.')}

${bento(
  span(6, F('Monohybrid Phenotypic Ratio', '3 : 1', 'Tall : Dwarf in $F_2$')),
  span(6, F('Monohybrid Genotypic Ratio', '1 : 2 : 1', '$TT : Tt : tt$ in $F_2$')),
  span(6, F('Dihybrid Phenotypic Ratio', '9 : 3 : 3 : 1', 'Round-Yellow : Round-Green : Wrinkled-Yellow : Wrinkled-Green')),
  span(6, F('Dihybrid Genotypic Ratio', '1:2:1:2:4:2:1:2:1', '9 distinct genotypes in $F_2$'))
)}

${bento(
  span(6, F('Number of Gametes', '2^n', '$n$ = number of heterozygous loci')),
  span(6, F('Number of $F_2$ Genotypes', '3^n', 'Phenotypes = $2^n$ (complete dominance)'))
)}

${MAP('Punnett Square — Monohybrid Cross &amp; Test Cross Comparison', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Monohybrid cross and test cross Punnett squares">
  <!-- Left: Monohybrid F1 x F1 -->
  <text x="160" y="18" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Monohybrid F1 × F1 (Tt × Tt)</text>
  <rect x="90" y="34" width="70" height="42" fill="#eef2ff" stroke="#6366f1" stroke-width="1.2"/>
  <rect x="160" y="34" width="70" height="42" fill="#f8fafc" stroke="#6366f1" stroke-width="1.2"/>
  <rect x="90" y="76" width="70" height="42" fill="#f8fafc" stroke="#6366f1" stroke-width="1.2"/>
  <rect x="160" y="76" width="70" height="42" fill="#fef2f2" stroke="#6366f1" stroke-width="1.2"/>
  <text x="125" y="29" text-anchor="middle" fill="#4f46e5" font-size="10.5" font-weight="700">T</text>
  <text x="195" y="29" text-anchor="middle" fill="#4f46e5" font-size="10.5" font-weight="700">t</text>
  <text x="76" y="59" text-anchor="middle" fill="#4f46e5" font-size="10.5" font-weight="700">T</text>
  <text x="76" y="101" text-anchor="middle" fill="#4f46e5" font-size="10.5" font-weight="700">t</text>
  <text x="125" y="59" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">TT (Tall)</text>
  <text x="195" y="59" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Tt (Tall)</text>
  <text x="125" y="101" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Tt (Tall)</text>
  <text x="195" y="101" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">tt (Dwarf)</text>
  <text x="160" y="138" text-anchor="middle" fill="#475569" font-size="9.5">Phenotype: 3 Tall : 1 Dwarf | Genotype: 1:2:1</text>

  <!-- Divider -->
  <line x1="340" y1="16" x2="340" y2="142" stroke="#cbd5e1" stroke-dasharray="4,3"/>

  <!-- Right: Test Cross -->
  <text x="515" y="18" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Test Cross (Tt × tt) — Finds Unknown Genotype</text>
  <rect x="445" y="34" width="70" height="42" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
  <rect x="515" y="34" width="70" height="42" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
  <rect x="445" y="76" width="70" height="42" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <rect x="515" y="76" width="70" height="42" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="480" y="29" text-anchor="middle" fill="#059669" font-size="10.5" font-weight="700">t</text>
  <text x="550" y="29" text-anchor="middle" fill="#059669" font-size="10.5" font-weight="700">t</text>
  <text x="431" y="59" text-anchor="middle" fill="#059669" font-size="10.5" font-weight="700">T</text>
  <text x="431" y="101" text-anchor="middle" fill="#d97706" font-size="10.5" font-weight="700">t</text>
  <text x="480" y="59" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">Tt (Dom)</text>
  <text x="550" y="59" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">Tt (Dom)</text>
  <text x="480" y="101" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">tt (Rec)</text>
  <text x="550" y="101" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">tt (Rec)</text>
  <text x="515" y="138" text-anchor="middle" fill="#475569" font-size="9.5">Monohybrid Test Cross: 1:1 | Dihybrid: 1:1:1:1</text>
</svg>`, 'Test cross always crosses the organism of dominant phenotype (unknown genotype) with the homozygous recessive parent (tt).')}

${VS(['Back Cross', 'Test Cross'], [
  ['Cross of $F_1$ progeny with <b>any</b> of the two parents ($TT$ or $tt$).', 'Cross of $F_1$ (or unknown dominant phenotype) with the <b>homozygous recessive</b> parent ($tt$) only.'],
  ['Every test cross is a back cross.', 'Not every back cross is a test cross.'],
  ['Used in plant breeding to transfer desired genes.', 'Used to determine the <b>genotype</b> of a dominant phenotype.'],
])}

${NCERT('In 1900, three scientists — <b>de Vries, Correns, and von Tschermak</b> — independently rediscovered Mendel’s results on the inheritance of characters.')}
${trap('A dihybrid cross gives <b>9:3:3:1</b> only when the two genes assort independently. If someone crosses black seed (BB/Bb) with white seed (bb) to find its genotype, the answer is always <b>homozygous recessive (bb)</b>.')}

<h3 data-sec="Deviations from Mendelian Ratios">2. Deviations from Mendelian Ratios (16 PYQs)</h3>
${C('Most NEET questions in this chapter come from <b>non-Mendelian inheritance</b>. Memorize every exact ratio, example organism, and genetic mechanism below.')}

${MATRIX(['Pattern', 'Key Feature', 'Exact $F_2$ Ratio', 'NCERT Examples'], [
  ['<b>Incomplete Dominance</b>', '$F_1$ is intermediate between both parents; phenotypic = genotypic ratio', '<b>1 : 2 : 1</b><br>(Red : Pink : White)', 'Dog flower / Snapdragon (<i>Antirrhinum</i> sp.), <i>Mirabilis jalapa</i>, Starch grain size (<i>Bb</i>)'],
  ['<b>Codominance</b>', '$F_1$ resembles <b>both</b> parents equally (no blending)', '<b>1 : 2 : 1</b>', 'ABO blood group ($I^A I^B$ = AB), Coat colour in cattle (roan)'],
  ['<b>Multiple Alleles</b>', 'More than 2 alleles for a single gene in a <b>population</b> (only 2 in an individual)', 'Depends on cross (6 genotypes, 4 phenotypes)', 'ABO blood group ($I^A, I^B, i$ — chr 9)'],
  ['<b>Pleiotropy</b>', '<b>Single gene</b> exhibits multiple phenotypic expressions', '—', 'Phenylketonuria (PAH gene), Starch synthesis in pea (<i>B</i> gene: seed shape &amp; grain size)'],
  ['<b>Polygenic Inheritance</b>', '<b>Many genes</b> control one trait; additive effect; bell-shaped curve', 'Continuous variation', 'Human skin colour (3 genes: A, B, C), Human height'],
])}

${MAP('Incomplete Dominance vs Polygenic Inheritance Curve', `<svg viewBox="0 0 680 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Incomplete dominance and polygenic inheritance diagram">
  <!-- Left: Incomplete dominance -->
  <text x="160" y="18" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Incomplete Dominance (Snapdragon)</text>
  <circle cx="95" cy="48" r="16" fill="#dc2626"/>
  <text x="95" y="52" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700">RR</text>
  <text x="160" y="52" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">×</text>
  <circle cx="225" cy="48" r="16" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="225" y="52" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">rr</text>
  <line x1="160" y1="62" x2="160" y2="82" stroke="#64748b" stroke-width="1.3"/>
  <circle cx="160" cy="96" r="16" fill="#f472b6"/>
  <text x="160" y="100" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700">Rr</text>
  <text x="160" y="128" text-anchor="middle" fill="#475569" font-size="9.2">F1: All Pink (Rr) | F2: 1 Red : 2 Pink : 1 White</text>

  <line x1="340" y1="16" x2="340" y2="132" stroke="#cbd5e1" stroke-dasharray="4,3"/>

  <!-- Right: Polygenic bell curve -->
  <text x="515" y="18" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Polygenic Trait (Human Skin Colour)</text>
  <line x1="380" y1="112" x2="650" y2="112" stroke="#334155" stroke-width="1.2"/>
  <path d="M 390 110 C 425 108, 450 42, 515 36 C 580 42, 605 108, 640 110" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
  <text x="405" y="126" text-anchor="middle" fill="#475569" font-size="8.5">aabbcc</text>
  <text x="405" y="137" text-anchor="middle" fill="#64748b" font-size="8">(Lightest)</text>
  <text x="515" y="126" text-anchor="middle" fill="#4f46e5" font-size="8.5" font-weight="700">AaBbCc</text>
  <text x="515" y="137" text-anchor="middle" fill="#4f46e5" font-size="8">(Intermediate)</text>
  <text x="625" y="126" text-anchor="middle" fill="#475569" font-size="8.5">AABBCC</text>
  <text x="625" y="137" text-anchor="middle" fill="#64748b" font-size="8">(Darkest)</text>
</svg>`, 'Incomplete dominance gives 1:2:1 (both phenotypic &amp; genotypic). Polygenic traits show continuous bell-shaped distribution.')}

${T(['ABO Blood Group', 'Possible Genotypes', 'Antigen on RBC', 'Antibody in Plasma'], [
  ['A', '$I^A I^A$, $I^A i$', 'A', 'anti-B'],
  ['B', '$I^B I^B$, $I^B i$', 'B', 'anti-A'],
  ['AB (Codominant)', '$I^A I^B$', 'A &amp; B', 'None'],
  ['O (Recessive)', '$i i$', 'None', 'anti-A &amp; anti-B'],
])}

${key('<b>Starch synthesis gene (<i>B</i>) in pea:</b> For <i>starch grain size</i>, $Bb$ is <b>incomplete dominance</b> (intermediate size). For <i>seed shape</i>, $Bb$ is <b>complete dominance</b> (Round). Same gene, two different dominance relationships!')}
${trap('<b>Pink × Red</b> in Snapdragon ($Rr \\times RR$) gives <b>50% Red ($RR$) : 50% Pink ($Rr$)</b> — NO white flowers! (NEET 2024 PYQ).')}

<h3 data-sec="Linkage, Recombination & Gene Mapping">3. Linkage, Recombination &amp; Gene Mapping (11 PYQs)</h3>
${C('<b>Chromosomal Theory of Inheritance</b> was proposed by <b>Walter Sutton and Theodore Boveri (1902)</b>, noting parallelism between chromosome behaviour and Mendelian factors during meiosis. Experimental verification was given by <b>Thomas Hunt Morgan</b> using <i>Drosophila melanogaster</i> (fruit fly).')}

${PTS('Why Morgan chose Drosophila melanogaster', [
  'Easily grown on simple synthetic medium in the laboratory.',
  'Short life cycle of about <b>2 weeks</b>; single mating produces large number of progeny.',
  'Clear differentiation of sexes (male and female easily distinguishable).',
  'Many hereditary variations visible with low-power microscopes.',
])}

${VS(['Linkage', 'Recombination'], [
  ['Physical association of two or more genes on the <b>same chromosome</b>.', 'Generation of <b>non-parental</b> gene combinations via crossing over.'],
  ['Inversely proportional to distance between genes.', 'Directly proportional to distance between genes.'],
  ['Morgan’s Cross A (<i>y, w</i>): <b>1.3%</b> recombination (tightly linked).', 'Morgan’s Cross B (<i>w, m</i>): <b>37.2%</b> recombination (loosely linked).'],
])}

${bento(
  span(6, F('Recombination Frequency', 'RF = \\frac{\\text{Recombinants}}{\\text{Total Progeny}} \\times 100\\%', 'Max theoretical RF = 50% (independent assortment)')),
  span(6, F('Map Unit (Sturtevant)', '1\\%\\text{ RF} = 1\\text{ map unit (cM)}', 'Proposed by Alfred Sturtevant (Morgan’s student)'))
)}

${MAP('Morgan’s Dihybrid Crosses in Drosophila (X-linked Genes)', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linkage distance chart for yellow, white, and miniature genes in Drosophila">
  <!-- Chromosome bar -->
  <text x="340" y="18" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700">Relative Distance on Drosophila X-Chromosome</text>
  <rect x="60" y="42" width="560" height="14" rx="7" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
  <!-- Gene loci -->
  <circle cx="95" cy="49" r="7" fill="#dc2626"/>
  <text x="95" y="34" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">y (yellow)</text>

  <circle cx="130" cy="49" r="7" fill="#2563eb"/>
  <text x="130" y="75" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">w (white)</text>

  <circle cx="565" cy="49" r="7" fill="#059669"/>
  <text x="565" y="34" text-anchor="middle" fill="#065f46" font-size="10" font-weight="700">m (miniature)</text>

  <!-- Brackets -->
  <line x1="95" y1="88" x2="130" y2="88" stroke="#dc2626" stroke-width="1.8"/>
  <text x="112" y="104" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">1.3% RF</text>
  <text x="112" y="116" text-anchor="middle" fill="#64748b" font-size="8.5">(Tightly linked)</text>

  <line x1="130" y1="88" x2="565" y2="88" stroke="#059669" stroke-width="1.8"/>
  <text x="348" y="104" text-anchor="middle" fill="#059669" font-size="9.5" font-weight="700">37.2% RF (Loosely linked)</text>
  <text x="348" y="116" text-anchor="middle" fill="#64748b" font-size="8.5">Parental = 62.8% | Recombinants = 37.2%</text>
</svg>`, 'Alfred Sturtevant used recombination frequency between gene pairs on the same chromosome to construct the first genetic map (NEET 2023 PYQ).')}

<h3 data-sec="Sex Determination Mechanisms">4. Sex Determination Mechanisms (4 PYQs)</h3>
${C('Henking (1891) traced a specific nuclear structure through spermatogenesis in insects and named it the <b>X-body</b>. Later it was identified as the X-chromosome. All sex determination systems in NCERT are compared below.')}

${T(['Mechanism', 'Male', 'Female', 'Heterogametic Sex', 'NCERT Examples'], [
  ['<b>XX–XY</b>', 'XY', 'XX', 'Male', 'Humans, <i>Drosophila</i>'],
  ['<b>XX–XO</b>', 'XO (1 less chr)', 'XX', 'Male', 'Grasshopper, many insects'],
  ['<b>ZZ–ZW</b>', 'ZZ', 'ZW', 'Female', 'Birds (fowl, peacock)'],
  ['<b>Haplodiploidy</b>', 'Haploid (n = 16)', 'Diploid (2n = 32)', '— (arrhenotoky)', 'Honey bee (<i>Apis mellifera</i>)'],
])}

${MAP('Honey Bee Haplodiploidy (Arrhenotoky)', `<svg viewBox="0 0 680 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Honey bee haplodiploidy sex determination diagram">
  <rect x="80" y="16" width="140" height="32" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="1.2"/>
  <text x="150" y="36" text-anchor="middle" fill="#831843" font-size="10.5" font-weight="700">Female (Queen) 2n = 32</text>
  <rect x="460" y="16" width="140" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="530" y="36" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Male (Drone) n = 16</text>

  <line x1="150" y1="48" x2="150" y2="70" stroke="#64748b" stroke-width="1.3"/>
  <text x="192" y="63" fill="#64748b" font-size="8.5">Meiosis</text>
  <line x1="530" y1="48" x2="530" y2="70" stroke="#64748b" stroke-width="1.3"/>
  <text x="572" y="63" fill="#64748b" font-size="8.5">Mitosis</text>

  <rect x="95" y="72" width="110" height="24" rx="5" fill="#fdf2f8" stroke="#db2777"/>
  <text x="150" y="88" text-anchor="middle" fill="#9d174d" font-size="9.5">Gametes: n = 16</text>
  <rect x="475" y="72" width="110" height="24" rx="5" fill="#eff6ff" stroke="#2563eb"/>
  <text x="530" y="88" text-anchor="middle" fill="#1e40af" font-size="9.5">Sperms: n = 16</text>

  <line x1="205" y1="84" x2="290" y2="104" stroke="#db2777" stroke-width="1.3"/>
  <line x1="475" y1="84" x2="390" y2="104" stroke="#2563eb" stroke-width="1.3"/>
  <text x="340" y="109" text-anchor="middle" fill="#065f46" font-size="10" font-weight="700">Fertilization → Female (2n = 32)</text>

  <text x="150" y="114" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="700">Parthenogenesis → Male (n = 16)</text>
</svg>`, 'Male honey bees (drones) produce sperms by MITOSIS; they have no father and cannot have sons, but have a grandfather and grandsons.')}

${key('<b>Dizygotic (fraternal) twins</b> of opposite sex (a boy and a girl) develop from <b>two separate eggs</b> fertilized by <b>two different sperms</b> (one carrying X, one carrying Y). They are genetically no more similar than ordinary siblings (NEET 2025 PYQ).')}

<h3 data-sec="Pedigree Analysis & Symbols">5. Pedigree Analysis &amp; Symbols</h3>
${C('Analysis of traits in several generations of a family is called <b>pedigree analysis</b>. Memorize the exact standard NCERT symbols — especially consanguineous mating (double line).')}

${MAP('Standard NCERT Human Pedigree Symbols', `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Standard pedigree analysis symbols">
  <!-- Male -->
  <rect x="30" y="16" width="28" height="28" fill="#fff" stroke="#1e293b" stroke-width="1.6"/>
  <text x="44" y="60" text-anchor="middle" fill="#334155" font-size="9">Male</text>
  <!-- Female -->
  <circle cx="118" cy="30" r="14" fill="#fff" stroke="#1e293b" stroke-width="1.6"/>
  <text x="118" y="60" text-anchor="middle" fill="#334155" font-size="9">Female</text>
  <!-- Sex unspecified -->
  <polygon points="196,15 211,30 196,45 181,30" fill="#fff" stroke="#1e293b" stroke-width="1.6"/>
  <text x="196" y="60" text-anchor="middle" fill="#334155" font-size="9">Unspecified</text>
  <!-- Affected -->
  <rect x="256" y="16" width="28" height="28" fill="#1e293b" stroke="#1e293b" stroke-width="1.6"/>
  <text x="270" y="60" text-anchor="middle" fill="#334155" font-size="9">Affected</text>
  <!-- Mating -->
  <rect x="326" y="20" width="20" height="20" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="346" y1="30" x2="368" y2="30" stroke="#1e293b" stroke-width="1.5"/>
  <circle cx="378" cy="30" r="10" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
  <text x="357" y="60" text-anchor="middle" fill="#334155" font-size="9">Mating</text>
  <!-- Consanguineous mating -->
  <rect x="430" y="20" width="20" height="20" fill="#fff" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="450" y1="27" x2="472" y2="27" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="450" y1="33" x2="472" y2="33" stroke="#dc2626" stroke-width="1.5"/>
  <circle cx="482" cy="30" r="10" fill="#fff" stroke="#dc2626" stroke-width="1.5"/>
  <text x="461" y="60" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="700">Relatives (Double)</text>
  <!-- Parents with children -->
  <rect x="545" y="14" width="18" height="18" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="563" y1="23" x2="591" y2="23" stroke="#1e293b" stroke-width="1.4"/>
  <circle cx="600" cy="23" r="9" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="577" y1="23" x2="577" y2="42" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="556" y1="42" x2="598" y2="42" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="556" y1="42" x2="556" y2="54" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="598" y1="42" x2="598" y2="54" stroke="#1e293b" stroke-width="1.4"/>
  <rect x="549" y="54" width="14" height="14" fill="#1e293b"/>
  <circle cx="598" cy="61" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
  <text x="577" y="84" text-anchor="middle" fill="#334155" font-size="9">Affected boy &amp; Normal girl</text>

  <text x="340" y="102" text-anchor="middle" fill="#475569" font-size="9">Quick Rule: Trait skips generations → Recessive | Affected parents have unaffected child → Dominant | Male-to-male absent → X-linked</text>
</svg>`, 'Consanguineous mating (mating between relatives) is shown by a DOUBLE horizontal line (NEET 2023 PYQ).')}

<h3 data-sec="Mendelian & Chromosomal Disorders">6. Mendelian &amp; Chromosomal Disorders (7 PYQs)</h3>
${C('Genetic disorders are broadly classified into <b>Mendelian disorders</b> (alteration/mutation in a single gene) and <b>Chromosomal disorders</b> (absence, excess, or abnormal arrangement of chromosomes).')}

${T(['Mendelian Disorder', 'Inheritance Type', 'Molecular Cause / Chromosome', 'Key Clinical Feature'], [
  ['<b>Colour blindness</b>', 'X-linked recessive', 'Defect in red or green cone gene', 'Cannot distinguish red &amp; green (8% males, 0.4% females)'],
  ['<b>Haemophilia</b>', 'X-linked recessive', 'Defect in clotting protein (Factor VIII/IX)', 'Non-stop bleeding; Queen Victoria pedigree'],
  ['<b>Sickle-cell anaemia</b>', 'Autosomal recessive', '<b>Chr 11</b>: GAG → GUG (Glu → Val at 6th pos of $\\beta$-globin)', 'RBCs become sickle-shaped under low $O_2$'],
  ['<b>Phenylketonuria (PKU)</b>', 'Autosomal recessive', '<b>Chr 12</b>: lacks phenylalanine hydroxylase', 'Phe → phenylpyruvic acid; mental retardation (pleiotropy)'],
  ['<b>$\\alpha$-Thalassemia</b>', 'Autosomal recessive', '<b>Chr 16</b>: HBA1 &amp; HBA2 (4 alleles)', 'Reduced synthesis of $\\alpha$-globin chains'],
  ['<b>$\\beta$-Thalassemia</b>', 'Autosomal recessive', '<b>Chr 11</b>: HBB gene (2 alleles)', 'Reduced synthesis of $\\beta$-globin chains'],
  ['<b>Myotonic dystrophy</b>', 'Autosomal dominant', 'Dominant mutation', 'Progressive muscle weakness (NCERT pedigree example)'],
])}

${T(['Chromosomal Disorder', 'Karyotype', 'Type of Aneuploidy', 'Key Features (NCERT)'], [
  ['<b>Down’s Syndrome</b>', '<b>47, +21</b>', 'Trisomy of chr 21', 'Described by Langdon Down (1866). Short stature, small round head, furrowed tongue, partially open mouth, <b>broad palm with single palm crease</b>, retarded mental development.'],
  ['<b>Klinefelter’s Syndrome</b>', '<b>47, XXY</b>', 'Extra X in male', 'Overall masculine development + feminine features (<b>gynaecomastia</b>). <b>Sterile</b> male.'],
  ['<b>Turner’s Syndrome</b>', '<b>45, XO</b>', 'Monosomy of X in female', '<b>Sterile</b> female, rudimentary ovaries, lack of secondary sexual characters.'],
])}

${trap('<b>Do NOT confuse:</b> <i>Langdon Down (1866)</i> described Down’s syndrome (NOT Klinefelter’s!). Also, <b>$\\alpha$-thalassemia = chr 16</b> and <b>$\\beta$-thalassemia = chr 11</b> (NEET 2024 match-list PYQ).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 — Dihybrid F2 Ratio', 'Genes R and Y follow independent assortment. If RRYY produces round yellow seeds and rryy produces wrinkled green seeds, what is the phenotypic ratio of the $F_2$ generation?', 'Standard Mendelian dihybrid cross: $F_1$ is $RrYy$ (all Round Yellow). Selfing $RrYy \\times RrYy$ yields <b>9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green</b>.')}
${ex('2. NEET 2024 — ABO Blood Group Genotypes', 'Father is $B^+$, mother is $A^+$, and child is $O^+$. What are their respective genotypes?', 'Since the child is O ($ii$), each parent must donate one $i$ allele. Therefore: Father = <b>$I^B i$</b>, Mother = <b>$I^A i$</b>, Child = <b>$ii$</b>.')}
${ex('3. NEET 2024 — Incomplete Dominance Cross', 'A pink-flowered Snapdragon plant is crossed with a red-flowered Snapdragon plant. What phenotypes are expected in the progeny?', '$Rr$ (Pink) $\\times$ $RR$ (Red) $\\rightarrow$ 50% $RR$ (Red) and 50% $Rr$ (Pink). <b>Red and Pink flowers only (1:1)</b>; zero white flowers.')}
${ex('4. NEET 2024 — Test Cross Definition', 'Black seed colour ($BB/Bb$) is dominant over white ($bb$). To find the genotype of a black-seeded plant, cross it with which genotype?', 'Perform a <b>test cross</b> by crossing it with the homozygous recessive parent: <b>$bb$ (white seed)</b>. If all progeny are black $\\rightarrow BB$; if 1:1 black:white $\\rightarrow Bb$.')}
${ex('5. NEET 2024 — Match List (Chromosomes & Disorders)', 'Match: (A) Down’s syndrome, (B) $\\alpha$-Thalassemia, (C) $\\beta$-Thalassemia, (D) Klinefelter’s syndrome.', 'A → <b>21st chromosome</b> (trisomy 21); B → <b>16th chromosome</b> (HBA1/HBA2); C → <b>11th chromosome</b> (HBB); D → <b>X chromosome</b> (47, XXY).')}
${ex('6. NEET 2023 — First Genetic Map', 'Who first used the frequency of recombination between gene pairs on the same chromosome as a measure of distance to map their position?', '<b>Alfred Sturtevant</b> (student of T. H. Morgan). 1% recombination frequency = 1 map unit (centimorgan, cM).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the NEET UG exam', [
  'Ratios: Monohybrid 3:1 (genotypic 1:2:1) | Dihybrid 9:3:3:1 | Test cross 1:1 (monohybrid), 1:1:1:1 (dihybrid) | Incomplete dominance 1:2:1.',
  'Deviations: Incomplete (Snapdragon), Codominance (AB blood), Multiple alleles (ABO), Pleiotropy (PKU, pea starch gene), Polygenic (skin colour).',
  'Linkage: Morgan’s <i>Drosophila</i> — $y, w$ = 1.3% RF (tight); $w, m$ = 37.2% RF (loose). Sturtevant = genetic mapping.',
  'Sex determination: XX-XY (Human, <i>Drosophila</i>), XX-XO (Grasshopper), ZZ-ZW (Birds), Haplodiploidy (Honey bee, male n=16 by mitosis).',
  'Disorders: Down’s (47, +21, single palm crease), Klinefelter’s (47, XXY, gynaecomastia), Turner’s (45, XO, sterile female).',
  'Chromosomes: $\\alpha$-Thalassemia = chr 16 | $\\beta$-Thalassemia &amp; Sickle-cell anaemia = chr 11 | PKU = chr 12.',
])}
{{CTA}}`
