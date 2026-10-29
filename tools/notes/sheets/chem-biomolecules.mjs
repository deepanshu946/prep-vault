// JEE Main Chemistry, Biomolecules: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/biomolecules --dpi 70
// Sources: Opus brief chem/biomolecules.md + NCERT XII Biomolecules; structures drawn with tools/notes/molfig.py (mols/biomolecules.json; stereo labels checked with RDKit CIP); numbers recomputed in Python.
// Left off (brief marks `verify`): vitamin source lists are NCERT-style examples; hormone detail kept short; the osmotic-pressure use of proteins is in the Solutions sheet.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as M from './figs/chem-biomolecules-mols.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The chemistry of life: carbohydrates (glucose structure and the evidence for it, anomers, mutarotation, disaccharides and polysaccharides), amino acids, peptides and proteins (structure levels, denaturation, tests), enzymes, nucleic acids (DNA, RNA, base pairing), vitamins and hormones. Each idea is explained first, then the structures drawn and the facts tabulated.',
  refs: ['NCERT XII · Biomolecules'],
  scope: 'classification of carbohydrates, glucose and fructose, anomers, mutarotation · sucrose, maltose, lactose, starch, cellulose, glycogen · amino acids, zwitterion, peptide bond, protein structure, denaturation · enzymes · nucleic acids · vitamins and their deficiency diseases · hormones.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Carbohydrates: glucose, fructose and the cyclic structures')}
${C(r`<ul class="cl">
<li><b>Carbohydrates</b> are polyhydroxy aldehydes or ketones (or compounds that give them on hydrolysis), $\ce{C_x(H2O)_y}$ in general. <b>Monosaccharides</b> cannot be hydrolysed (glucose, fructose, galactose, ribose); <b>oligosaccharides</b> give $2$ to $10$ units on hydrolysis (disaccharides: sucrose, maltose, lactose); <b>polysaccharides</b> give many (starch, cellulose, glycogen). <b>Aldoses</b> have $\ce{-CHO}$ (glucose, an aldohexose); <b>ketoses</b> have $\ce{C=O}$ (fructose, a ketohexose).</li>
<li><b>Reducing sugars</b> have a free hemiacetal or hemiketal (anomeric) carbon and reduce Tollens' and Fehling's reagents: all monosaccharides, maltose, lactose. <b>Non-reducing</b>: sucrose (both anomeric carbons are tied in the glycosidic bond), starch, cellulose.</li>
</ul>`)}
${M.glucose_w}
${T('Evidence for the open-chain structure of glucose', ['Reaction', 'Result', 'Shows'], [
  ['HI, prolonged heating', r`$n$-hexane`, 'six carbons in a straight chain'],
  [r`$\ce{NH2OH}$; $\ce{HCN}$`, 'oxime; cyanohydrin', r`a carbonyl group $\ce{C=O}$`],
  [r`$\ce{Br2}$ water`, r`gluconic acid $\ce{C6H12O7}$: $\ce{C6H12O6 + Br2 + H2O -> C6H12O7 + 2HBr}$`, 'the carbonyl is an aldehyde'],
  [r`acetic anhydride`, r`pentaacetate ($M=180+5\times42=390$)`, 'five OH groups on different carbons'],
  [r`$\ce{HNO3}$`, 'saccharic (glucaric) acid, a dicarboxylic acid', r`a primary alcohol $\ce{-CH2OH}$ at the other end`]])}
${T('Evidence for the cyclic (hemiacetal) structure', ['Observation', 'Explanation'], [
  [r`no Schiff's test, no $\ce{NaHSO3}$ adduct; the pentaacetate does not react with $\ce{NH2OH}$`, r`no free $\ce{-CHO}$ (it is tied up in the ring)`],
  [r`two crystalline forms: $\alpha$ (m.p. $419$ K) and $\beta$ ($423$ K)`, r`<b>anomers</b>: differ only at C-1; the ring is formed by C-5 $\ce{OH}$ adding to $\ce{C-1=O}$ (hemiacetal, six-membered <b>pyranose</b>)`],
  ['<b>mutarotation</b>', r`the specific rotation of either anomer (+$112^\circ$ for $\alpha$, +$18.7^\circ$ for $\beta$) changes with time to the equilibrium value +$52.7^\circ$ (through the open chain)`],
  ['D and L', r`configuration of the carbon farthest from the carbonyl (C-5 of glucose) compared with D-glyceraldehyde (OH on the right in the Fischer projection); unrelated to the sign (+) or (−) of rotation`],
  ['fructose', r`ketohexose, $[\alpha]=-92.4^\circ$; cyclises to the five-membered <b>furanose</b> ring through the C-5 OH`]])}
${grid(2,
  box('key', 'Key idea', r`<p>D- and L-glucose differ at every stereocentre; $\alpha$ and $\beta$ differ only at C-1 (anomers). Glucose gives no Schiff's test although it is an aldose: in solution it is mostly the ring form, and only a little open chain.</p>`),
  QC(r`Preparation of glucose, and the oxidation product of glucose with bromine water and with nitric acid.`, r`Hydrolysis of sucrose (dilute $\ce{HCl}$/$\ce{H2SO4}$, boil) or starch (dilute $\ce{H2SO4}$, $393$ K, $2$ to $3$ atm). $\ce{Br2}$ water: gluconic acid; $\ce{HNO3}$: saccharic acid.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Disaccharides and polysaccharides')}
${M.disacch_w}
${T('Disaccharides and polysaccharides', ['Sugar', 'Units and link', 'Reducing?'], [
  ['sucrose (cane sugar)', r`$\alpha$-D-glucose C-1 to $\beta$-D-fructose C-2 ($\alpha$,$\beta$-1,2 link)`, 'no'],
  ['maltose', r`two $\alpha$-D-glucose, C-1 to C-4 ($\alpha$-1,4)`, 'yes'],
  ['lactose (milk sugar)', r`$\beta$-D-galactose C-1 to C-4 of $\beta$-D-glucose ($\beta$-1,4)`, 'yes'],
  [r`starch: amylose ($15$ to $20\%$)`, r`$\alpha$-D-glucose, C-1 to C-4, unbranched, water soluble; blue with iodine`, 'no'],
  [r`starch: amylopectin ($80$ to $85\%$)`, r`$\alpha$-D-glucose, C-1 to C-4 chains with C-1 to C-6 branches, insoluble`, 'no'],
  ['cellulose', r`$\beta$-D-glucose, C-1 to C-4, linear (humans cannot digest it)`, 'no'],
  ['glycogen (animal starch)', r`like amylopectin but more highly branched; stored in liver and muscle`, 'no']])}
${grid(2,
  PTS('Hydrolysis and invert sugar', [
    r`$\ce{C12H22O11 + H2O -> C6H12O6 (glucose) + C6H12O6 (fructose)}$ with dilute acid or invertase.`,
    r`Sucrose is dextrorotatory ($+66.5^\circ$); the hydrolysate is laevorotatory because fructose ($-92.4^\circ$) outweighs glucose ($+52.7^\circ$): the mixture is called <b>invert sugar</b>.`,
    r`Maltose gives $2$ glucose; lactose gives glucose + galactose.`]),
  box('trap', 'Trap', r`<p>Sucrose is a non-reducing sugar (negative Fehling's test); maltose and lactose are reducing. Amylose is water soluble, amylopectin is not. Cellulose has $\beta$ links, starch $\alpha$ links. The linkage between sugars is <b>glycosidic</b>, between amino acids <b>peptide</b>, between nucleotides <b>phosphodiester</b>.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Amino acids, peptides and proteins')}
${M.protein_w}
${C(r`<ul class="cl">
<li>$\alpha$-<b>Amino acids</b> $\ce{H2N-CHR-COOH}$: all natural ones except glycine are chiral (L-configuration). They exist as <b>zwitterions</b> ($\ce{H3N+-CHR-COO-}$): crystalline, high melting, water soluble, amphoteric; the <b>isoelectric point</b> is the pH of zero net charge. Neutral amino acids have equal numbers of $\ce{NH2}$ and $\ce{COOH}$; acidic ones (aspartic, glutamic) have more $\ce{COOH}$; basic ones (lysine, arginine, histidine) more $\ce{NH2}$. Proline is a secondary (imino) acid; cysteine and methionine contain sulphur.</li>
<li><b>Essential amino acids</b> (10, must come from the diet): valine, leucine, isoleucine, phenylalanine, tryptophan, threonine, methionine, lysine, arginine, histidine. Non-essential: glycine, alanine, serine, cysteine, tyrosine, proline, aspartic and glutamic acids, asparagine, glutamine.</li>
</ul>`)}
${T('Protein structure and facts', ['Level or fact', 'Detail'], [
  ['primary', r`the amino-acid sequence, held by covalent <b>peptide bonds</b> ($n-1$ bonds in an $n$-residue chain)`],
  ['secondary', r`$\alpha$-helix (right-handed) or $\beta$-pleated sheet, by H bonds between backbone C=O and N$-$H`],
  ['tertiary', r`overall folding (fibrous or globular): H bonds, disulphide bridges, van der Waals and electrostatic forces`],
  ['quaternary', r`arrangement of two or more polypeptide subunits (haemoglobin: $4$)`],
  ['fibrous vs globular', r`fibrous: parallel chains, insoluble (keratin, myosin); globular: spherical, soluble (insulin, albumins)`],
  ['<b>denaturation</b>', r`heat, pH change or reagents destroy the secondary and tertiary structure, the <b>primary structure stays</b>, activity is lost (boiled egg-white albumin coagulates; curdling of milk)`],
  ['ninhydrin test', r`purple (Ruhemann’s purple) with $\alpha$-amino acids and proteins; proline gives yellow`],
  ['biuret test', r`violet in alkaline $\ce{CuSO4}$ with peptide bonds (two or more)`],
  ['enzymes', r`biological catalysts, mostly proteins, highly specific and efficient at body temperature; names end in -ase (maltase, invertase, urease); inhibited by poisons`],
  ['counting', r`$3$ different amino acids, each once: $3!=6$ tripeptides; with repetition allowed $k^n$`]])}
${grid(2,
  box('key', 'Key idea', r`<p>Hydrolysis of proteins gives only $\alpha$-amino acids. Peptide = amide link formed with loss of water; the sequence is read from the N-terminal (free $\ce{NH2}$) to the C-terminal (free $\ce{COOH}$). Glycine is the only achiral standard amino acid.</p>`),
  QC(r`Number of peptide bonds in a pentapeptide, and number of tripeptides from three different amino acids used once each.`, r`$5-1=4$; $3!=6$.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Nucleic acids')}
${M.nucleic_w}
${T('DNA and RNA', ['Feature', 'DNA', 'RNA'], [
  ['sugar', r`2-deoxy-D-ribose`, 'D-ribose'],
  ['bases', r`A, G (purines); C, T (pyrimidines)`, r`A, G; C, U (uracil replaces T)`],
  ['structure', 'double helix, two antiparallel strands, complementary', 'usually single strand'],
  ['pairing', r`A=T ($2$ H bonds), G$\equiv$C ($3$); Chargaff: %A $=$ %T, %G $=$ %C`, r`A=U, G$\equiv$C within folded regions`],
  ['function', 'stores heredity, replicates', r`protein synthesis: messenger (mRNA), ribosomal (rRNA), transfer (tRNA)`]])}
${grid(2,
  PTS('Building blocks', [
    r`<b>Nucleoside</b> = base + pentose sugar (the base on C-1′). <b>Nucleotide</b> = nucleoside + phosphate (on C-5′).`,
    r`Nucleotides are linked by <b>phosphodiester</b> bonds (C-5′ of one to C-3′ of the next): the sugar-phosphate backbone.`,
    r`The sugar is D-ribose or 2-deoxy-D-ribose in the <b>furanose</b> form, $\beta$-linked to the base; a viral genome may be RNA.`]),
  box('trap', 'Trap', r`<p>DNA has deoxyribose and thymine; RNA has ribose and uracil. The sugar in nucleic acids is in the <b>five-membered</b> (furanose) form, not pyranose. Base pairing A$-$T has two H bonds and G$-$C three, so G-C rich DNA melts at a higher temperature.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, r`Vitamins and hormonesr`)}
${C(r`<p>Vitamins are organic compounds needed in small amounts that the body cannot make. <b>Fat-soluble</b>: A, D, E, K (stored in the liver and adipose tissue). <b>Water-soluble</b>: B group and C (excreted in urine, must be supplied regularly), <b>except vitamin $\ce{B12}$</b>, which is stored in the liver. So the stored ones are A, D, E, K and $\ce{B12}$.</p>`)}
${T(`Vitamins: source and deficiency disease`, ['Vitamin', 'Source (examples)', 'Deficiency'], [
  ['A (retinol)', 'fish liver oil, carrots, butter, milk', 'xerophthalmia, night blindness'],
  ['B1 (thiamine)', 'yeast, milk, green vegetables, cereals', 'beriberi'],
  ['B2 (riboflavin)', 'milk, egg white, liver, kidney', 'cheilosis, fissures at the mouth corners, digestive disorders'],
  ['B6 (pyridoxine)', 'yeast, milk, egg yolk, cereals, grams', 'convulsions'],
  [r`$\ce{B12}$ (cyanocobalamin, contains Co)`, 'meat, fish, egg, curd', 'pernicious anaemia'],
  ['C (ascorbic acid)', 'citrus fruits, amla, green leafy vegetables', 'scurvy (bleeding gums)'],
  ['D', 'sunlight, fish, egg yolk', 'rickets (children), osteomalacia (adults)'],
  ['E', 'vegetable oils (wheat germ, sunflower)', 'fragile red blood cells, muscular weakness'],
  ['K', 'green leafy vegetables', 'increased blood-clotting time']])}
${T('Hormones (chemical messengers from endocrine glands)', ['Type', 'Examples and deficiency'], [
  ['proteins and peptides', 'insulin (lowers blood glucose; deficiency: diabetes mellitus) and glucagon'],
  ['amino-acid derivatives', 'thyroxine (iodinated tyrosine; deficiency: goitre, hypothyroidism), adrenaline'],
  ['steroids', 'oestrogens, androgens (testosterone), progesterone, glucocorticoids']])}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Worked examples')}
${grid(2,
  ex('Reducing sugar', r`<p>Which of glucose, fructose, sucrose, maltose, lactose, starch, cellulose give a positive Fehling's test?</p>`, r`glucose, fructose (it isomerises to an aldose in base), maltose, lactose; not sucrose, starch, cellulose`),
  ex('Stored vitamins', r`<p>How many of A, B1, B6, B12, C, D, E, K are stored in the body?</p>`, r`A, D, E, K and $\ce{B12}$: $5$`))}
${grid(2,
  ex('Peptides', r`<p>Tripeptides from glycine, alanine and valine, each used once, and from two amino acids (Gly, Ala) with repetition allowed, length $3$.</p>`, r`$3!=6$; $2^3=8$`),
  ex('Molar mass', r`<p>Molar mass of glucose pentaacetate; and the mass of glucose from $342$ g of sucrose on complete hydrolysis.</p>`, r`$180+5\times42=390$; $342$ g sucrose is $1$ mol $\to$ $1$ mol glucose $=180$ g (and $180$ g fructose)`))}
${grid(2,
  ex('Structure evidence', r`<p>Which reaction proves glucose has a straight six-carbon chain, and which an aldehyde group?</p>`, r`prolonged heating with $\ce{HI}$ gives $n$-hexane; $\ce{Br2}$ water oxidises $\ce{-CHO}$ to $\ce{-COOH}$ (gluconic acid)`),
  ex('Nucleic acids', r`<p>A DNA sample has $30\%$ adenine. Percent of cytosine and the number of H bonds per A-T and G-C pair?</p>`, r`%T $=30$, so %G $+$ %C $=40$, %C $=20$; A=T $2$ H bonds, G$\equiv$C $3$`))}

${h3(7, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Free anomeric carbon (reducing)? $\alpha$ or $\beta$ link? Which linkage name: glycosidic, peptide, phosphodiester? Which structure level does denaturation destroy?</p>`)}
<ul class="check">
  <li>Glucose: aldohexose, $[\alpha]$ $+52.7^\circ$ at equilibrium ($\alpha$ $+112^\circ$, $\beta$ $+18.7^\circ$); fructose $-92.4^\circ$; D/L from C-5; anomers differ at C-1; pyranose vs furanose; open-chain evidence: HI, $\ce{NH2OH}$, $\ce{Br2}$ water, acetylation, $\ce{HNO3}$.</li>
  <li>Reducing: monosaccharides, maltose, lactose; non-reducing: sucrose, starch, cellulose; invert sugar; amylose (soluble, blue with $\ce{I2}$), amylopectin, glycogen.</li>
  <li>Amino acids: zwitterion, $10$ essential, glycine achiral; $n-1$ peptide bonds; $k!$ tripeptides; ninhydrin purple; biuret violet; structures: primary (sequence), secondary (H bonds, helix, sheet), tertiary, quaternary; denaturation keeps the primary.</li>
  <li>DNA: deoxyribose, A, T, G, C, double helix; RNA: ribose, U, single strand (mRNA, rRNA, tRNA); nucleotide = base + sugar + phosphate; phosphodiester link.</li>
  <li>Vitamins: A, D, E, K fat soluble (stored); B and C water soluble except $\ce{B12}$ (stored); deficiency diseases: A night blindness, B1 beriberi, B12 pernicious anaemia, C scurvy, D rickets, K clotting; hormones: insulin, thyroxine, steroids.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}`, { title: 'Biomolecules', meta })
