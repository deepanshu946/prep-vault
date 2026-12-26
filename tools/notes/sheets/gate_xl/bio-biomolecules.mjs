// GATE XL Biochemistry Ch 01: Biomolecules
// Build and lint: node tools/notes/build_sheet.mjs bio/biomolecules --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SOURCE, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-biomolecules.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete exam-ready revision of GATE XL Biochemistry Ch 01: water, pH and biological buffers; amino acid chemistry, titration, peptide bonds, protein secondary/tertiary structure and sequencing; folding energetics; carbohydrate stereochemistry, disaccharides and polysaccharides; lipids and membranes; nucleic acids; and vitamins & coenzymes.',
  refs: ['Lehninger Principles of Biochemistry (8th ed.)', 'Voet & Voet Biochemistry (4th ed.)'],
  scope: 'water-pH-buffers · amino acids & proteins · protein folding · carbohydrates · lipids · nucleic acids · vitamins & coenzymes.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (79 PYQs, 2016–2026)'],
  ['PYQ Split', 'AA/Proteins 42% · Carbs 23% · NA 10% · Vit 10% · pH 8% · Fold/Lip 8%'],
  ['Format', '57% MCQ · 27% NAT · 16% MSQ'],
  ['Syllabus', 'GATE XL1 · Biochemistry Unit 1'],
])}
${MAP('Big-Picture Concept Map — Biomolecules', G.conceptMap, 'Water & noncovalent forces govern how amino acids, sugars, lipids, and nucleotides assemble into functional macromolecules; vitamins supply catalytic coenzymes.')}

${h3(1, 'Water, pH, Buffers & Noncovalent Forces')}
${C(r`<p>Life operates in aqueous solution. Water’s bent geometry ($\approx 104.5^\circ$), high electronegativity of oxygen, and ability to form up to <b>4 hydrogen bonds</b> per molecule (2 donors, 2 acceptors) give it a high dielectric constant ($\varepsilon \approx 80$), high specific heat, and high heat of vaporization.</p>`)}
${bento(
  span(6, F('Ion Product of Water (25°C)', r`$K_w = [\mathrm{H^+}][\mathrm{OH^-}] = 1.0 \times 10^{-14}\ \mathrm{M^2}$`, r`$\mathrm{pH} + \mathrm{pOH} = 14$ ; pure water: $[\mathrm{H^+}]=10^{-7}\ \mathrm{M}$`)),
  span(6, F('Acid Dissociation & pKₐ', r`$K_a = \dfrac{[\mathrm{H^+}][\mathrm{A^-}]}{[\mathrm{HA}]},\quad \mathrm{p}K_a = -\log_{10} K_a$`, r`stronger acid $\implies$ larger $K_a$, smaller $\mathrm{p}K_a$`)),
  span(12, F('Henderson–Hasselbalch Equation', r`$\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\dfrac{[\mathrm{A^-}]}{[\mathrm{HA}]}$`, r`when $[\mathrm{A^-}]=[\mathrm{HA}]$, $\mathrm{pH}=\mathrm{p}K_a$ (50% ionized); ratio $10:1 \implies \mathrm{pH}=\mathrm{p}K_a+1$`)),
  span(6, F('Weak Acid pH & Osmosis', r`$\mathrm{pH} \approx \tfrac{1}{2}(\mathrm{p}K_a - \log_{10} C) \;\;|\;\; \Pi = iCRT$`, r`weak acid: $C/K_a \ge 100$; hypertonic shrinks cell`)),
  span(6, box('key', 'Quick Rule — Buffer Capacity', r`<p>Maximum buffering occurs at <b>$\mathrm{pH} = \mathrm{p}K_a$</b>. Effective range is $\mathrm{p}K_a \pm 1$ ($[\mathrm{A^-}]/[\mathrm{HA}]$ from $0.1$ to $10$).</p>`)),
)}
${MATRIX('Noncovalent Interactions in Biomolecules',
  ['Interaction', 'Typical Energy (kJ/mol)', 'Distance Dependence', 'Key Biological Role'],
  [
    ['<b>Hydrogen bonds</b>', '10–30', r`Directional ($180^\circ$ optimal)`, 'Water cohesion, α-helix, β-sheet, DNA base pairing'],
    ['<b>Ionic (salt bridges)</b>', '20–40 (buried)', r`$1/r$ (weakened by $\varepsilon$ of water)`, 'Enzyme active sites, protein subunit contacts, histone–DNA'],
    ['<b>van der Waals</b>', '1–5', r`$1/r^6$ attraction, $1/r^{12}$ repulsion`, 'Close packing of hydrophobic protein cores & base stacking'],
    ['<b>Hydrophobic effect</b>', 'Entropy-driven', 'Aggregation of nonpolar surfaces', 'Protein folding, lipid bilayer assembly, micelle formation'],
  ],
)}
${grid(2,
  SOURCE('Lehninger', r`<p><b>Blood buffer:</b> bicarbonate ($\mathrm{p}K_a=6.1$). <b>ICF:</b> phosphate ($\mathrm{p}K_a=6.86$) & His ($\mathrm{p}K_R\approx 6.0$).</p>`),
  box('trap', 'Trap — Buffer Range', r`<p>Works within <b>$\mathrm{p}K_a \pm 1$</b>. Acetic acid ($K_a=1.74\times 10^{-5}$): $\mathrm{p}K_a = 4.76$.</p>`),
)}

${h3(2, 'Amino Acids — Classification, Chirality & Spectroscopy')}
${C(r`<p>Proteins are built from <b>20 standard L-α-amino acids</b> (S-configuration at $\mathrm{C}_\alpha$, except <b>cysteine</b> which is <i>R</i> due to sulfur priority, and <b>glycine</b> which is achiral). Remember the exact chiral-center counts — a favorite GATE XL MSQ topic!</p>`)}
${T('Classification of the 20 Standard Amino Acids',
  ['Class', 'Amino Acids (3-letter / 1-letter)', 'Key Chemical / Structural Features'],
  [
    ['<b>Nonpolar, aliphatic (7)</b>', 'Gly (G), Ala (A), Pro (P), Val (V), Leu (L), Ile (I), Met (M)', r`Gly achiral; <b>Pro</b> is an imino acid (helix breaker); <b>Ile</b> has 2 chiral centers; Met has thioether`],
    ['<b>Aromatic (3)</b>', 'Phe (F), Tyr (Y), Trp (W)', r`Absorb UV at <b>280 nm</b>: Trp ($\varepsilon\approx 5500$) $\gg$ Tyr ($\varepsilon\approx 1490$) $\gg$ Phe ($\varepsilon\approx 200$)`],
    ['<b>Polar, uncharged (5)</b>', 'Ser (S), Thr (T), Cys (C), Asn (N), Gln (Q)', r`<b>Thr</b> has 2 chiral centers; <b>Cys</b> forms disulfide (–S–S–) cystine; Ser/Thr/Tyr are phosphorylation sites`],
    ['<b>Positively charged / Basic (3)</b>', 'Lys (K), Arg (R), His (H)', r`$\mathrm{p}K_R$: His $\approx 6.0$ (buffers at pH 7), Lys $\approx 10.5$, Arg $\approx 12.5$ (guanidinium group)`],
    ['<b>Negatively charged / Acidic (2)</b>', 'Asp (D), Glu (E)', r`$\mathrm{p}K_R$: Asp $\approx 3.7\text{–}3.9$, Glu $\approx 4.1\text{–}4.3$; deprotonated (COO⁻) at physiological pH 7.4`],
  ],
)}
${bento(
  span(6, F('Chiral Centers Count', r`$\text{Gly}: 0 \quad|\quad \text{Thr, Ile}: 2 \quad|\quad \text{other 17}: 1$`, r`2 chiral centers $\implies$ 4 stereoisomers (diastereomers)`)),
  span(6, F('Beer–Lambert UV 280 nm', r`$A_{280} = \varepsilon c l$`, r`Trp dominates protein absorbance; DNA absorbs at <b>260 nm</b>`)),
  span(12, F('Uncommon AA #21 & #22', r`$\text{Sec (U): selenocysteine} \quad|\quad \text{Pyl (O): pyrrolysine}$`, r`encoded by UGA and UAG stop codons in specific mRNA contexts`)),
)}
${box('key', 'Key Idea — Essential AA & Hydropathy', r`<p><b>Essential:</b> PVT TIM HALL (Phe, Val, Thr, Trp, Ile, Met, His, Arg [semi], Leu, Lys). Hydrophobic (Val, Leu, Ile) pack inside cores/membranes; charged (Lys, Arg, Asp, Glu) face water.</p>`)}

${h3(3, 'Acid–Base Titration & Isoelectric Point (pI)')}
${C(r`<p>At low pH, an amino acid is fully protonated (net charge $+1$ for neutral AA, $+2$ for basic AA). As $\mathrm{OH^-}$ is added, groups deprotonate in order of increasing $\mathrm{p}K_a$: first $\alpha\text{-COOH}$ ($\mathrm{p}K_1 \approx 2$), then any acidic R-group ($\mathrm{p}K_R \approx 4$), then His imidazole ($\mathrm{p}K_R \approx 6$), then $\alpha\text{-NH}_3^+$ ($\mathrm{p}K_2 \approx 9\text{–}10$), then Lys/Arg ($\mathrm{p}K_R \approx 10.5/12.5$).</p>`)}
${SPLIT(G.titrationCurve, [
  F('pI — Neutral Amino Acid', r`$\mathrm{pI} = \dfrac{\mathrm{p}K_1 + \mathrm{p}K_2}{2}$`, r`Gly: $(2.34+9.60)/2 = 5.97$`),
  F('pI — Acidic AA (Asp, Glu)', r`$\mathrm{pI} = \dfrac{\mathrm{p}K_1 + \mathrm{p}K_R}{2}$`, r`average the two <b>lowest</b> $\mathrm{p}K_a$ values`),
  F('pI — Basic AA (His, Lys, Arg)', r`$\mathrm{pI} = \dfrac{\mathrm{p}K_R + \mathrm{p}K_2}{2}$`, r`average the two <b>highest</b> $\mathrm{p}K_a$ values`),
  F('Net Charge Rule (pH vs pI)', r`$\mathrm{pH} \lt \mathrm{pI} \implies q \gt 0 \quad|\quad \mathrm{pH} \gt \mathrm{pI} \implies q \lt 0$`, r`at $\mathrm{pH}=\mathrm{pI}$: zwitterion, zero mobility in electrophoresis`),
].join(''), 62)}
${grid(2,
  STEPS('Computing Net Charge of a Peptide at Any pH', [
    r`List all ionizable groups: N-term ($\alpha\text{-NH}_3^+$), C-term ($\alpha\text{-COOH}$), plus R-groups of Asp, Glu, His, Cys, Tyr, Lys, Arg.`,
    r`For each group: if $\mathrm{pH} \lt \mathrm{p}K_a$, it is <b>protonated</b> (acidic $= 0$, basic $= +1$).`,
    r`If $\mathrm{pH} \gt \mathrm{p}K_a$, it is <b>deprotonated</b> (acidic $= -1$, basic $= 0$). Sum all charges.`,
  ]),
  box('trap', 'Trap — Exact Charge Near pKₐ', r`<p>When $\mathrm{pH} = \mathrm{p}K_a$, a group is <b>50% protonated</b>, so its fractional charge is $+0.5$ (basic) or $-0.5$ (acidic). Always use the Henderson–Hasselbalch fraction $\alpha = 1/(1+10^{\mathrm{p}K_a-\mathrm{pH}})$ for NAT questions asking exact charge!</p>`),
)}
${T('Standard pKₐ Values of Ionizable Groups (Lehninger)',
  ['Group', 'Approx. pKₐ', 'Charge (pH < pKₐ)', 'Charge (pH > pKₐ)'],
  [
    [r`$\alpha\text{-COOH}$ (C-terminus)`, '2.1–2.3', '0 (neutral)', '−1 (COO⁻)'],
    [r`Asp (β-COOH) / Glu (γ-COOH)`, '3.9 / 4.1', '0 (neutral)', '−1 (COO⁻)'],
    [r`<b>His (imidazole)</b>`, '<b>6.0</b>', '+1 (imidazolium)', '0 (neutral)'],
    [r`Cys (thiol, –SH)`, '8.3', '0 (neutral)', '−1 (thiolate)'],
    [r`$\alpha\text{-NH}_3^+$ (N-terminus)`, '9.2–9.8', '+1 (NH₃⁺)', '0 (neutral)'],
    [r`Tyr (phenolic –OH) / Lys (ε-NH₃⁺)`, '10.1 / 10.5', '0 / +1', '−1 / 0'],
    [r`Arg (guanidinium)`, '12.5', '+1', '0 (neutral)'],
  ],
)}

<!--pb-->
${h3(4, 'Peptide Bond Geometry & Ramachandran Plot')}
${C(r`<p>Amino acids link via a condensation reaction forming an <b>amide (peptide) bond</b> between the $\alpha$-carboxyl of residue $i$ and the $\alpha$-amino of residue $i+1$. Resonance delocalizes the nitrogen lone pair into the carbonyl oxygen, locking <b>6 atoms</b> ($\mathrm{C}_{\alpha 1}, \mathrm{C}, \mathrm{O}, \mathrm{N}, \mathrm{H}, \mathrm{C}_{\alpha 2}$) in a single rigid plane.</p>`)}
${SPLIT(G.peptideBond, [
  DEF('Partial Double-Bond Character', r`The peptide $\mathrm{C\text{–}N}$ bond length is <b>1.32 Å</b> — intermediate between single (1.49 Å) and double (1.27 Å) — giving $\sim 40\%$ double-bond character and a rotational barrier of $\sim 88\ \mathrm{kJ/mol}$.`),
  F('Backbone Dihedral Angles', r`$\phi: \mathrm{N\text{–}C_\alpha} \quad|\quad \psi: \mathrm{C_\alpha\text{–}C} \quad|\quad \omega: \mathrm{C\text{–}N}\ (180^\circ\ \textit{trans})$`, r`only $\phi$ and $\psi$ rotate freely; <i>cis</i> occurs in ~10% of X–Pro bonds`),
].join(''), 58)}
${SPLIT(G.ramachandranPlot, [
  DEF('Reading the Ramachandran Plot', r`Plots $\psi$ (y-axis) vs $\phi$ (x-axis) from $-180^\circ$ to $+180^\circ$. Most of the map is sterically forbidden because side-chain $\mathrm{C}_\beta$ atoms clash with backbone carbonyl O or amide H.`),
  PTS('Key Allowed-Region Exceptions', [
    r`<b>Glycine (G):</b> no $\mathrm{C}_\beta$ ($\mathrm{R=H}$) $\implies$ occupies the largest allowed area, including positive $\phi$.`,
    r`<b>Proline (P):</b> pyrrolidine ring locks $\phi \approx -65^\circ$ $\implies$ smallest allowed area.`,
    r`<b>Left-handed α-helix</b> ($\phi=+57^\circ, \psi=+47^\circ$): rare in L-amino acids; favored by Gly.`,
  ]),
].join(''), 56)}

${h3(5, 'Protein Structure Hierarchy, Fibrous Proteins & Sequencing')}
${C(r`<p>Proteins fold into four hierarchical levels: <b>Primary (1°)</b> linear sequence (peptide + disulfide bonds), <b>Secondary (2°)</b> local regular H-bonded backbones (α-helix, β-sheet, β-turn), <b>Tertiary (3°)</b> overall 3D fold of one polypeptide, and <b>Quaternary (4°)</b> assembly of multiple subunits (e.g. hemoglobin $\alpha_2\beta_2$).</p>`)}
${MATRIX('Secondary Structure Parameters (High-Yield for NAT)',
  ['Structure', 'Residues / Turn', 'Pitch / Rise per Res.', 'H-Bonding & Key Facts'],
  [
    ['<b>α-Helix (right-handed)</b>', '3.6 res / turn', r`Pitch 5.4 Å · Rise <b>1.5 Å/res</b>`, r`$\mathrm{C=O}_i \cdots \mathrm{H}\text{–}\mathrm{N}_{i+4}$; R-groups point <b>outward</b>; dipole $+\text{N}\to -\text{C}$`],
    ['<b>3₁₀-Helix</b>', '3.0 res / turn', r`Pitch 6.0 Å · Rise 2.0 Å/res`, r`$\mathrm{C=O}_i \cdots \mathrm{H}\text{–}\mathrm{N}_{i+3}$; tighter, often short helix ends`],
    ['<b>π-Helix</b>', '4.4 res / turn', r`Rise 1.15 Å/res`, r`$\mathrm{C=O}_i \cdots \mathrm{H}\text{–}\mathrm{N}_{i+5}$; wider, rare`],
    ['<b>β-Sheet (antiparallel)</b>', '2 res / repeat', r`Rise <b>3.47 Å/res</b> (6.95 Å repeat)`, 'Straight, stronger H-bonds; more stable than parallel'],
    ['<b>β-Sheet (parallel)</b>', '2 res / repeat', r`Rise <b>3.25 Å/res</b> (6.50 Å repeat)`, 'Angled H-bonds; typically buried inside globular folds'],
    ['<b>β-Turn (Type I / II)</b>', '4 residues', '180° chain reversal', r`$\mathrm{C=O}_1 \cdots \mathrm{H}\text{–}\mathrm{N}_4$; rich in <b>Pro (pos 2)</b> & <b>Gly (pos 3)</b>`],
    ['<b>Collagen triple helix</b>', '3.3 res / turn', r`Rise 2.9 Å/res (left-handed α)`, r`Repeat <b>(Gly–X–Y)ₙ</b>; X = Pro, Y = Hydroxyproline (Vit C req.)`],
  ],
)}
${bento(
  span(6, F('Transmembrane α-Helix Length', r`$L = N \times 1.5$ Å`, r`~20–25 hydrophobic residues $\implies$ 30–37.5 Å bilayer span`)),
  span(6, F('Avg Residue Mass in Protein', r`$\text{MW} \approx N \times 110\ \mathrm{Da}$`, r`after losing $18\ \mathrm{Da}$ ($\mathrm{H_2O}$) per peptide bond formed`)),
)}
${T('Protease & Chemical Cleavage Specificity (Sequencing PYQs)',
  ['Reagent / Enzyme', 'Cleaves Peptide Bond On', 'Specificity / Notes'],
  [
    ['<b>Trypsin</b>', 'C-terminal (carbonyl) side of', '<b>Lys (K), Arg (R)</b> (not followed by Pro)'],
    ['<b>Chymotrypsin</b>', 'C-terminal (carbonyl) side of', 'Aromatic/bulky nonpolar: <b>Phe (F), Tyr (Y), Trp (W)</b> (also Leu, Met)'],
    ['<b>Elastase</b>', 'C-terminal (carbonyl) side of', 'Small nonpolar: <b>Ala (A), Gly (G), Ser (S), Val (V)</b>'],
    ['<b>Pepsin</b>', 'N-terminal (amino) side of', '<b>Phe, Tyr, Trp, Leu</b> (active at acidic pH ~1.5–2)'],
    ['<b>CNBr (Cyanogen bromide)</b>', 'C-terminal (carbonyl) side of', '<b>Met (M)</b> (converts Met to homoserine lactone)'],
    ['<b>Edman (PITC)</b>', 'Removes N-terminal residue', 'Sequential sequencing up to ~50 residues (gentle)'],
    ['<b>Sanger (FDNB) / Dansyl</b>', 'Labels N-terminal residue', 'Identifies N-terminus only (hydrolyzes whole peptide)'],
    ['<b>Carboxypeptidase A / B</b>', 'C-terminal residue', 'A: non-basic (not Pro/Arg/Lys); B: Arg, Lys'],
  ],
)}

${h3(6, 'Protein Folding, Energetics & Denaturation')}
${C(r`<p>Folding is a spontaneous ($\Delta G \lt 0$) transition from a disordered polypeptide to a unique native conformation, driven primarily by the <b>hydrophobic effect</b> (burying nonpolar side chains releases ordered cage water, giving large positive $\Delta S_{\text{water}}$).</p>`)}
${SPLIT(G.foldingFunnel, [
  DEF('Anfinsen’s Dogma & RNase A', r`Using 8 M urea + β-mercaptoethanol (β-ME) to denature and reduce 4 disulfide bonds of RNase A, Anfinsen showed that removing urea before β-ME restored ~100% activity — proving <b>primary sequence alone encodes 3D structure</b>.`),
  PTS('Key Folding Concepts', [
    r`<b>Levinthal’s Paradox:</b> Random search takes longer than the age of the universe; proteins fold in ms–s via local nuclei and pathways.`,
    r`<b>Molten Globule:</b> Intermediate with native-like 2° structure, compact size, and fluctuating 3° core.`,
    r`<b>Chaperones:</b> Hsp70 (prevents aggregation of nascent chains); GroEL/GroES (ATP-dependent barrel).`,
  ]),
].join(''), 58)}
${bento(
  span(6, F('Denaturants — Noncovalent', r`$\text{Heat · pH extremes · Urea · GuHCl · SDS}$`, r`disrupt H-bonds, ionic & hydrophobic interactions`)),
  span(6, F('Disulfide Reductants', r`$\beta\text{-ME · DTT · TCEP}$`, r`break covalent –S–S– bonds to –SH`)),
  span(12, F('Misfolding Diseases', r`$\text{Amyloid } \beta\text{-sheets · Prions (PrP}^{Sc}\text{)}$`, r`insoluble cross-β fibrils (Alzheimer’s, Parkinson’s, BSE)`)),
)}
${T('Classic Fibrous vs Globular Proteins',
  ['Protein', 'Class / Motif', 'Primary Structural Role'],
  [
    ['<b>α-Keratin</b>', 'Fibrous · coiled-coil α-helix', 'Hair, nails, skin; rich in Cys disulfide cross-links'],
    ['<b>Silk fibroin</b>', 'Fibrous · antiparallel β-sheet', 'Gly–Ala–Gly–Ala repeats; high tensile strength, flexible'],
    ['<b>Collagen</b>', 'Fibrous · triple helix (Gly-X-Y)', 'Tendons, bone, cornea; Vit C needed for Pro/Lys hydroxylation'],
    ['<b>Myoglobin / Hemoglobin</b>', 'Globular · mostly α-helix (heme)', 'O₂ storage (hyperbolic) vs cooperative transport (sigmoidal)'],
  ],
)}

<!--pb-->
${h3(7, 'Carbohydrates — Monosaccharides, Stereochemistry & Mutarotation')}
${C(r`<p>Carbohydrates have the empirical formula $(\mathrm{CH_2O})_n$ ($n \ge 3$). Classified by carbonyl group into <b>aldoses</b> (aldehyde at C1, e.g. glucose, galactose, ribose) and <b>ketoses</b> (ketone at C2, e.g. fructose, ribulose), and by carbon count (triose, tetrose, pentose, hexose).</p>`)}
${SPLIT(G.sugarStructures, [
  F('Stereoisomer Count Rule', r`$N_{\text{stereoisomers}} = 2^n$`, r`$n$ = number of chiral carbons; aldohexose ($n=4$) $\implies 16$ isomers (8 D, 8 L)`),
  F('Epimers vs Anomers', r`$\text{Epimer: differ at 1 non-anomeric C} \quad|\quad \text{Anomer: differ at C1/C2}$`, r`Glc & <b>Man</b> = C2 epimers; Glc & <b>Gal</b> = C4 epimers`),
  DEF('Mutarotation', r`When pure α-D-glucose ($[\alpha]_D = +112.2^\circ$) or β-D-glucose ($+18.7^\circ$) dissolves in water, it equilibrates via the open-chain form to <b>$+52.7^\circ$</b> (≈64% β, 36% α, &lt;0.02% linear).`),
].join(''), 58)}
${MATRIX('Major Disaccharides & Reducing Property (Very High-Yield)',
  ['Disaccharide', 'Monomers & Linkage', 'Reducing?', 'Key Source / Exam Note'],
  [
    ['<b>Maltose</b>', r`Glc($\alpha 1\to 4$)Glc`, '<b>Yes</b>', 'Starch hydrolysis product; malt sugar'],
    ['<b>Isomaltose</b>', r`Glc($\alpha 1\to 6$)Glc`, '<b>Yes</b>', 'Branch-point disaccharide of amylopectin & glycogen'],
    ['<b>Cellobiose</b>', r`Glc($\beta 1\to 4$)Glc`, '<b>Yes</b>', 'Cellulose hydrolysis product; indigestible by humans'],
    ['<b>Lactose</b>', r`Gal($\beta 1\to 4$)Glc`, '<b>Yes</b>', 'Milk sugar; cleaved by β-galactosidase (lactase)'],
    ['<b>Sucrose</b>', r`Glc($\alpha 1\leftrightarrow 2\beta$)Fru`, '<b>NO</b>', 'Table sugar; both anomeric carbons locked in bond!'],
    ['<b>Trehalose</b>', r`Glc($\alpha 1\leftrightarrow 1\alpha$)Glc`, '<b>NO</b>', 'Insect hemolymph & fungi; both anomeric C1 locked!'],
  ],
)}
${grid(2,
  box('key', 'Reducing Sugar Tests', r`<p>Free anomeric –OH reduces $\mathrm{Cu^{2+}\to Cu_2O}$ (<b>Benedict’s / Fehling’s</b>) or $\mathrm{Ag^+\to Ag^0}$ (<b>Tollens’</b>). Non-reducing: <b>sucrose & trehalose</b>.</p>`),
  box('trap', 'Trap — Ketoses Test Positive', r`<p>Fructose reduces Benedict’s via alkaline enediol tautomerism. Use <b>Seliwanoff’s test</b> (fast cherry-red) to detect ketoses.</p>`),
)}
${T('Key Monosaccharides & Diagnostic Chemical Tests',
  ['Sugar / Test', 'Classification / Reagent', 'Exam Takeaway'],
  [
    ['<b>D-Glucose / D-Galactose / D-Mannose</b>', 'Aldohexoses (C₆H₁₂O₆)', 'Gal = C4 epimer of Glc; Man = C2 epimer of Glc'],
    ['<b>D-Fructose</b>', 'Ketohexose (furanose/pyranose)', 'Sweetest natural sugar; reducing via enediol'],
    ['<b>D-Ribose / 2-Deoxy-D-ribose</b>', 'Aldopentoses', 'RNA vs DNA sugar backbone (lacks C2′–OH in DNA)'],
    ['<b>Molisch / Iodine (I₂) test</b>', 'α-naphthol+H₂SO₄ / I₂', 'General carb test (violet ring) / starch blue, glycogen red-brown'],
  ],
)}

<!--pb-->
${h3(8, 'Polysaccharides — Storage, Structural & Heteropolysaccharides')}
${C(r`<p><b>Homopolysaccharides</b> contain a single sugar monomer (starch, glycogen, cellulose, chitin); <b>heteropolysaccharides</b> contain two or more different monomers (peptidoglycan, agarose, and all glycosaminoglycans/GAGs).</p>`)}
${T('Complete Polysaccharide Comparison Table',
  ['Polysaccharide', 'Type & Monomer(s)', 'Glycosidic Linkage', 'Role / Key Exam Fact'],
  [
    ['<b>Amylose</b>', 'Homo · D-Glc', r`$\alpha(1\to 4)$ linear helical`, '20–30% of starch; stains deep blue with I₂'],
    ['<b>Amylopectin</b>', 'Homo · D-Glc', r`$\alpha(1\to 4)$ + $\alpha(1\to 6)$ branches`, '70–80% of starch; branch every 24–30 residues'],
    ['<b>Glycogen</b>', 'Homo · D-Glc', r`$\alpha(1\to 4)$ + $\alpha(1\to 6)$ branches`, 'Animal storage (liver/muscle); branch every <b>8–12 res</b>'],
    ['<b>Inulin</b>', 'Homo · D-Fru', r`$\beta(2\to 1)$ linear`, 'Plant storage (NOT a Glc polymer); GFR marker'],
    ['<b>Cellulose</b>', 'Homo · D-Glc', r`$\beta(1\to 4)$ linear`, 'Plant cell wall; most abundant organic polymer on Earth'],
    ['<b>Chitin</b>', 'Homo · GlcNAc', r`$\beta(1\to 4)$ linear`, 'Arthropod exoskeleton & fungal cell wall'],
    ['<b>Peptidoglycan</b>', 'Hetero · NAG + NAM', r`$\beta(1\to 4)$ + peptide cross-links`, 'Bacterial cell wall; target of lysozyme & penicillin'],
    ['<b>Hyaluronic acid</b>', 'Hetero (GAG) · GlcUA + GlcNAc', r`$\beta(1\to 3)$ / $\beta(1\to 4)$`, 'Synovial fluid, vitreous humor; <b>unsulfated</b> GAG'],
    ['<b>Chondroitin SO₄</b>', 'Hetero (GAG) · GlcUA + GalNAc-SO₄', r`$\beta(1\to 3)$ / $\beta(1\to 4)$`, 'Cartilage, tendons, tensile strength'],
    ['<b>Heparin</b>', 'Hetero (GAG) · IdoUA/GlcUA + GlcNSO₃', r`$\alpha(1\to 4)$`, 'Mast cells; highest negative charge; <b>anticoagulant</b>'],
    ['<b>Keratan SO₄</b>', 'Hetero (GAG) · Gal + GlcNAc-SO₄', r`$\beta(1\to 4)$ / $\beta(1\to 3)$`, 'Cornea, cartilage; <b>no uronic acid</b>'],
  ],
)}
${SOURCE('Lehninger / Voet', r`<p><b>Glycoprotein Linkages:</b> <b>N-linked</b> oligosaccharides attach to the amide N of <b>Asn</b> in the consensus motif <b>Asn–X–Ser/Thr</b> (X ≠ Pro), initiated in the ER. <b>O-linked</b> attach to the hydroxyl O of <b>Ser or Thr</b> (or hydroxylysine in collagen), built in the Golgi.</p>`)}
${T('Glycoconjugates: Proteoglycans vs Glycoproteins vs Glycolipids',
  ['Class', 'Dominant Component', 'Linkage & Core Sugar', 'Biological Role'],
  [
    ['<b>Proteoglycans</b>', 'Carbohydrate (up to 95% GAGs)', 'O-linked to Ser via Xyl–Gal–Gal', 'ECM hydration, shock absorption (aggrecan)'],
    ['<b>Glycoproteins</b>', 'Protein (short branched oligos)', 'N-linked (Asn) or O-linked (Ser/Thr)', 'Antibodies, hormones, cell-surface receptors'],
    ['<b>Glycolipids</b>', 'Lipid (ceramide) + short sugar', 'β-glycosidic to C1 of ceramide', 'Myelin, ABO blood group antigens, signaling'],
  ],
)}
${bento(
  span(6, F('Starch vs Glycogen Branching', r`$\text{Amylopectin: } 1/24\text{–}30 \;\;|\;\; \text{Glycogen: } 1/8\text{–}12$`, r`more non-reducing ends $\implies$ faster glycogen mobilization`)),
  span(6, F('Digestion of α vs β Linkages', r`$\alpha\text{-amylase: }\alpha(1\to 4) \;\;|\;\; \text{cellulase: }\beta(1\to 4)$`, r`humans lack cellulase; lysozyme cleaves NAG–NAM $\beta(1\to 4)$`)),
)}

<!--pb-->
${h3(9, 'Lipids, Fatty Acids & Biological Membranes')}
${C(r`<p>Lipids are hydrophobic or amphipathic biomolecules soluble in nonpolar solvents. They store dense metabolic energy ($\sim 9\ \mathrm{kcal/g}$ vs $4\ \mathrm{kcal/g}$ for carbs/proteins), form membrane bilayers, and act as hormones and intracellular signals.</p>`)}
${SPLIT(G.lipidBilayer, [
  F('Melting Point Rules (Fatty Acids)', r`$\uparrow\text{Chain length}\implies\uparrow T_m \quad|\quad \uparrow\textit{cis}\ \text{double bonds}\implies\downarrow T_m$`, r`<i>cis</i> kinks prevent tight packing; <i>trans</i> pack like saturated`),
  F('Key Fatty Acid Notations', r`$\text{Palmitic (16:0) · Stearic (18:0) · Oleic (18:1 } \Delta^9\text{)}$<br>$\text{Linoleic (18:2 } \omega\text{-6) · } \alpha\text{-Linolenic (18:3 } \omega\text{-3)}$`, r`ω-3 & ω-6 are <b>essential</b> fatty acids in humans`),
  DEF('Membrane Fluidity Buffer', r`<b>Cholesterol</b> intercalates between phospholipids: at <b>high T</b> it restrains acyl chains (decreases fluidity); at <b>low T</b> it prevents tight packing (increases fluidity), broadening the phase transition $T_m$.`),
].join(''), 58)}
${bento(
  span(4, F('Triacylglycerols (TAGs)', r`$\text{Glycerol} + 3\ \text{FA}$`, r`nonpolar energy storage in adipocytes`)),
  span(4, F('Sphingolipids', r`$\text{Sphingosine} + \text{FA}$`, r`ceramide; + P-choline = sphingomyelin`)),
  span(4, F('Lipid Indices', r`$\text{Iodine}\propto\text{unsat.}$`, r`saponification no. $\propto 1/\text{MW}$`)),
)}
${T('Major Classes of Lipids & Membrane Properties',
  ['Lipid Class', 'Backbone & Head Group', 'Key Biological Function'],
  [
    ['<b>Glycerophospholipids</b>', 'Glycerol + 2 FA + PO₄⁻ + X (choline/Ser/Eth/Ino)', 'Major structural bilayer lipid (e.g. PC, PS, PE, PI)'],
    ['<b>Sphingomyelin</b>', 'Sphingosine + 1 FA + phosphocholine', 'Myelin sheath of neurons; lipid rafts'],
    ['<b>Glycolipids</b>', 'Ceramide + mono- or oligosaccharide', 'ABO blood groups (outer leaflet only), cell recognition'],
    ['<b>Sterols (Cholesterol)</b>', '4 fused steroid rings + 1 –OH (amphipathic)', 'Fluidity buffer; precursor of bile salts, Vit D & steroid hormones'],
    ['<b>Eicosanoids</b>', 'Arachidonate (20:4 ω-6) derivatives', 'Prostaglandins, thromboxanes, leukotrienes (inflammation)'],
  ],
)}
${box('key', 'Key Idea — Membrane Asymmetry & Lipid Movement', r`<p><b>Lateral diffusion</b> within one leaflet is very fast ($\sim 1\ \mu\mathrm{m/s}$). <b>Transverse flip-flop</b> between leaflets is extremely slow spontaneously and requires ATP-dependent <b>flippases</b> (inward, e.g. PS) or <b>floppases</b> (outward). Phosphatidylserine (PS) on the outer leaflet is a classic signal for <b>apoptosis</b>.</p>`)}
${T('Common Fatty Acids, Notation & Melting Points (Tₘ)',
  ['Fatty Acid', 'Shorthand / ω', 'Double Bonds', 'Melting Point (Tₘ)'],
  [
    ['<b>Lauric / Myristic</b>', '12:0 / 14:0', '0 (saturated)', '44°C / 54°C'],
    ['<b>Palmitic / Stearic</b>', '16:0 / 18:0', '0 (saturated)', '63°C / 70°C'],
    ['<b>Oleic acid</b>', '18:1 (Δ⁹, ω-9)', '1 (<i>cis</i>)', '13°C'],
    ['<b>Linoleic acid</b>', '18:2 (Δ⁹,¹², ω-6)', '2 (<i>cis</i>, essential)', '−5°C'],
    ['<b>α-Linolenic / Arachidonic</b>', '18:3 (ω-3) / 20:4 (ω-6)', '3 / 4 (<i>cis</i>, PUFA)', '−11°C / −49°C'],
  ],
)}

<!--pb-->
${h3(10, 'Nucleic Acids — Nucleotides, DNA Forms & Chemical Stability')}
${C(r`<p>Nucleotides consist of a <b>nitrogenous base</b> (purine or pyrimidine), a <b>pentose sugar</b> (ribose in RNA, 2′-deoxyribose in DNA), and <b>1–3 phosphate groups</b>. Bases link to sugar C1′ via a <b>β-N-glycosidic bond</b>; adjacent nucleotides connect via <b>3′→5′ phosphodiester bonds</b> giving a negatively charged backbone with strict $5'\to 3'$ polarity.</p>`)}
${SPLIT(G.dnaHelix, [
  F('Chargaff’s Rules (dsDNA only)', r`$[A]=[T],\quad [G]=[C],\quad [A+G]=[T+C]$`, r`Purines = Pyrimidines = 50%; does <b>NOT</b> hold for ssDNA or RNA`),
  F('DNA Melting Temperature ($T_m$)', r`$T_m = 69.3 + 0.41(\%\mathrm{GC})\ ^\circ\mathrm{C}$`, r`Wallace rule (short oligos): $T_m = 2(A+T) + 4(G+C)$`),
  DEF('Hyperchromic Shift (260 nm)', r`Unstacking bases during denaturation increases UV absorbance at <b>260 nm by ~35–40%</b>. Purity ratio: pure DNA $A_{260}/A_{280} \approx \mathbf{1.8}$; pure RNA $\approx \mathbf{2.0}$.`),
].join(''), 58)}
${bento(
  span(6, F('Purines (2 rings, 9-atom)', r`$\text{Adenine (A), Guanine (G)}$`, r`N9 linked to C1′ of sugar`)),
  span(6, F('Pyrimidines (1 ring, 6-atom)', r`$\text{Cytosine (C), Thymine (T), Uracil (U)}$`, r`N1 linked to C1′; T = 5-methyl-U`)),
  span(12, F('RNA Alkaline Hydrolysis', r`$2'\text{-OH attacks } 3'\text{-P} \to 2',3'\text{-cyclic P}$`, r`DNA lacks 2′-OH $\implies$ stable in dilute alkali!`)),
)}
${grid(2,
  PTS('RNA Classes & Special Features', [
    r`<b>mRNA:</b> coding template; 5′ m⁷G cap + 3′ poly(A) tail in eukaryotes.`,
    r`<b>tRNA:</b> ~75–90 nt, cloverleaf 2° / L-shaped 3°; 3′ CCA carries amino acid.`,
    r`<b>rRNA:</b> catalytic ribozyme (peptidyl transferase) of the ribosome.`,
    r`<b>snRNA / miRNA / siRNA:</b> splicing (spliceosome) and post-transcriptional silencing.`,
  ]),
  box('trap', 'Trap — DNA Damage & Renaturation', r`<p><b>Depurination</b> (loss of A/G) happens much faster than depyrimidination. Spontaneous <b>deamination of C → U</b> is why DNA uses thymine (so repair enzymes recognize U as damage). High $C_0 t_{1/2}$ indicates low copy-number unique sequences.</p>`),
)}
${T('DNA vs RNA Quick Comparison',
  ['Property', 'DNA (Deoxyribonucleic acid)', 'RNA (Ribonucleic acid)'],
  [
    ['<b>Pentose sugar</b>', '2′-Deoxy-D-ribose (no C2′–OH)', 'D-Ribose (has reactive C2′–OH)'],
    ['<b>Bases</b>', 'A, G, C, <b>T</b> (5-methyl-U)', 'A, G, C, <b>U</b>'],
    ['<b>Alkaline stability</b>', 'Stable in dilute NaOH', 'Rapidly hydrolyzed via 2′,3′-cyclic phosphate'],
    ['<b>UV purity (A₂₆₀/A₂₈₀)</b>', 'Pure ≈ <b>1.8</b>', 'Pure ≈ <b>2.0</b>'],
  ],
)}

<!--pb-->
${h3(11, 'Vitamins, Coenzymes & Deficiency Diseases')}
${C(r`<p>Vitamins are organic micronutrients required in trace amounts. Most <b>water-soluble vitamins (B-complex)</b> are direct precursors of catalytic <b>coenzymes</b> that transfer specific chemical groups; <b>fat-soluble vitamins (A, D, E, K)</b> regulate vision, calcium homeostasis, redox protection, and blood clotting.</p>`)}
${T('Master Table: Water-Soluble Vitamins & Coenzymes (8 PYQs!)',
  ['Vitamin', 'Active Coenzyme Form', 'Group Transferred / Reaction', 'Deficiency Disease'],
  [
    ['<b>B₁ (Thiamine)</b>', 'TPP (Thiamine pyrophosphate)', 'Aldehydes / oxidative decarboxylation (PDH, α-KGDH)', 'Beriberi, Wernicke–Korsakoff'],
    ['<b>B₂ (Riboflavin)</b>', 'FMN, FAD', '2H (1e⁻ or 2e⁻ redox); succinate DH', 'Cheilosis, angular stomatitis'],
    ['<b>B₃ (Niacin)</b>', 'NAD⁺, NADP⁺', 'Hydride ion (:H⁻, 2e⁻ redox); dehydrogenases', 'Pellagra (3 D’s)'],
    ['<b>B₅ (Pantothenic acid)</b>', 'Coenzyme A (CoA-SH)', 'Acyl groups (thioester bond)', 'Rare; fatigue, paresthesia'],
    ['<b>B₆ (Pyridoxine)</b>', 'PLP (Pyridoxal phosphate)', 'Amino groups (transamination, decarboxylation)', 'Microcytic anemia, neuropathy'],
    ['<b>B₇ (Biotin)</b>', 'Biocytin (enzyme-bound)', 'CO₂ / carboxyl group (carboxylases, ATP-req.)', 'Dermatitis (raw egg avidin)'],
    ['<b>B₉ (Folic acid)</b>', 'THF (Tetrahydrofolate)', '1-carbon units (–CH₃, –CH₂–, –CHO)', 'Megaloblastic anemia, NTDs'],
    ['<b>B₁₂ (Cobalamin)</b>', 'Methyl- / 5′-deoxyadenosyl-cobalamin', 'CH₃ transfer (Met synthase) & H/alkyl shifts', 'Pernicious anemia'],
    ['<b>C (Ascorbic acid)</b>', 'Ascorbate (reducing agent)', 'Prolyl/lysyl hydroxylase (collagen); Fe²⁺ state', 'Scurvy (defective collagen)'],
  ],
)}
${bento(
  span(6, F('Vitamin A (Retinol)', r`$\text{Vision (11-}\textit{cis}\text{-retinal)}$`, r`<b>Pro-Vit A:</b> α/β-carotene, β-cryptoxanthin; <b>NOT:</b> lycopene, lutein, zeaxanthin`)),
  span(6, F('Vitamin D (Calcitriol)', r`$\text{Ca}^{2+}/\text{P}_i\text{ homeostasis}$`, r`derived from 7-dehydrocholesterol; def.: rickets / osteomalacia`)),
  span(6, F('Vitamin E (Tocopherol)', r`$\text{Lipid antioxidant}$`, r`protects PUFA membranes from free-radical peroxidation`)),
  span(6, F('Vitamin K (Phylloquinone)', r`$\gamma\text{-carboxylation of Glu}$`, r`clotting factors II, VII, IX, X; inhibited by warfarin`)),
)}
${box('key', 'Key Idea — Coenzyme Families by Reaction Type', r`<p><b>Redox:</b> NAD⁺/NADP⁺ (B₃), FMN/FAD (B₂). <b>Decarboxylation:</b> TPP (B₁, oxidative), PLP (B₆, amino acids). <b>1-Carbon transfer:</b> Biotin (B₇, CO₂), THF (B₉, methyl/formyl), Cobalamin (B₁₂, methyl). <b>Acyl transfer:</b> CoA (B₅). <b>Pro-Vit A rule:</b> must contain at least one unsubstituted <b>β-ionone ring</b> (lycopene has none!).</p>`)}
${T('High-Yield Vitamin Traps & Absorption Facts',
  ['Vitamin / Factor', 'Key Biochemical Fact', 'Classic GATE XL Question Angle'],
  [
    ['<b>β-Carotene vs Lycopene</b>', 'α/β-carotene & β-cryptoxanthin convert to retinal', 'Lycopene, lutein & zeaxanthin have <b>NO pro-Vit A activity</b>'],
    ['<b>Biotin (B₇) & Avidin</b>', r`Raw egg white protein avidin binds biotin ($K_d\approx 10^{-15}\ \mathrm{M}$)`, 'Strongest known noncovalent protein–ligand interaction'],
    ['<b>Vitamin B₁₂</b>', 'Contains central cobalt (Co) in a corrin ring', 'Requires gastric <b>intrinsic factor</b> for ileal absorption'],
    ['<b>Vitamin K</b>', 'Cofactor for γ-glutamyl carboxylase (Ca²⁺ binding)', 'Antagonized by warfarin & dicoumarol (anticoagulants)'],
  ],
)}

<!--pb-->
${h3(12, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · pKₐ from Kₐ (GATE XL 2025 NAT)', r`<p>The equilibrium dissociation constant of acetic acid is $K_a = 1.74\times 10^{-5}\ \mathrm{M}$. Find its $\mathrm{p}K_a$ (rounded to 1 decimal place).</p><p><b>Solution:</b> $\mathrm{p}K_a = -\log_{10}(1.74\times 10^{-5}) = 5 - \log_{10}(1.74)$. Since $\log_{10}(1.74) \approx 0.2405$, $\mathrm{p}K_a = 5 - 0.2405 = 4.7595$.</p>`, r`Answer: $\mathbf{4.8}$ (4.7–4.8 accepted)`),
  ex('Example 2 · Henderson–Hasselbalch Buffer', r`<p>A phosphate buffer ($\mathrm{p}K_a = 6.86$) contains $0.08\ \mathrm{M}\ \mathrm{HPO_4^{2-}}$ and $0.02\ \mathrm{M}\ \mathrm{H_2PO_4^-}$. Calculate its pH.</p><p><b>Solution:</b> $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\dfrac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 6.86 + \log_{10}\!\dfrac{0.08}{0.02} = 6.86 + \log_{10}(4) = 6.86 + 0.6021 = 7.4621$.</p>`, r`Answer: $\mathbf{7.46}$`),
)}
${grid(2,
  ex('Example 3 · Isoelectric Point of Glutamate', r`<p>Given $\mathrm{p}K_1 = 2.19$, $\mathrm{p}K_R = 4.25$, and $\mathrm{p}K_2 = 9.67$ for glutamic acid, calculate its pI.</p><p><b>Solution:</b> Glutamic acid is acidic (side chain carries −1 charge when deprotonated). The zwitterion (net charge 0) sits between $\mathrm{p}K_1$ and $\mathrm{p}K_R$: $\mathrm{pI} = \dfrac{2.19 + 4.25}{2} = \dfrac{6.44}{2}$.</p>`, r`Answer: $\mathbf{3.22}$`),
  ex('Example 4 · Transmembrane α-Helix (GATE XL 2026 NAT)', r`<p>A 25-residue α-helical protein segment spans a mammalian lipid bilayer. Estimate the membrane thickness (Å).</p><p><b>Solution:</b> Each residue in a canonical right-handed α-helix contributes an axial rise of <b>1.5 Å</b> (5.4 Å pitch / 3.6 res/turn). Thickness $= 25 \times 1.5 = 37.5$ Å.</p>`, r`Answer: <b>37.5 Å</b>`),
)}
${grid(2,
  ex('Example 5 · Chargaff Rule & GC Content', r`<p>A double-stranded B-DNA molecule contains 22% Adenine and is 1050 bp long. Find the % Cytosine and total H-bonds.</p><p><b>Solution:</b> $[T]=[A]=22\% \implies [A+T]=44\%$. Thus $[G+C]=56\% \implies [C]=28\%$. Total A–T pairs $=0.44\times 1050=462$; G–C pairs $=0.56\times 1050=588$. H-bonds $= 2(462)+3(588)=924+1764=2688$.</p>`, r`Answer: $\mathbf{28\%\ C}$ and $\mathbf{2688\ \text{H-bonds}}$`),
  ex('Example 6 · Net Charge of Peptide at pH 7.0', r`<p>Find the approximate net charge of the tetrapeptide <b>Asp–Lys–His–Glu</b> at pH 7.0 (use $\alpha\text{-NH}_3^+=9.5$, $\alpha\text{-COOH}=2.2$, Asp $=3.9$, Glu $=4.1$, His $=6.0$, Lys $=10.5$).</p><p><b>Solution:</b> N-term ($+1$), C-term ($-1$), Asp ($-1$), Glu ($-1$), Lys ($+1$). For His ($\mathrm{p}K_R=6.0$), fraction protonated $= \dfrac{1}{1+10^{7.0-6.0}} = \dfrac{1}{11} \approx +0.09$. Sum $= (+1)+(-1)+(-1)+(-1)+(+1)+0.09 = -0.91 \approx -1$.</p>`, r`Answer: $\mathbf{-0.91}$ (approx. $\mathbf{-1}$)`),
)}

${h3(13, 'Last-Minute Exam Checklist & Sanity Checks')}
${grid(2,
  DIMCHK('Numerical Sanity Checks (NAT Questions)', [
    r`<b>α-helix:</b> always multiply residues by 1.5 Å (not 5.4 Å!).`,
    r`<b>pI check:</b> acidic AA $\implies$ pI $\approx 2.8\text{–}3.3$; neutral $\approx 5.5\text{–}6.2$; basic $\approx 7.6\text{–}10.8$.`,
    r`<b>H-bonds in dsDNA:</b> total $= 2N_{\text{bp}} + N_{\text{GC}}$, strictly between $2N_{\text{bp}}$ and $3N_{\text{bp}}$.`,
  ]),
  PTS('5 High-Yield Facts to Memorize Cold', [
    r`<b>2 chiral centers:</b> only <b>Thr & Ile</b>. Achiral: <b>Gly</b>. Cys is <i>R</i>.`,
    r`<b>Non-reducing disaccharides:</b> <b>sucrose & trehalose</b> (all others common are reducing).`,
    r`<b>Unsulfated GAG:</b> hyaluronic acid. <b>No uronic acid:</b> keratan sulfate.`,
    r`<b>DNA vs RNA stability:</b> RNA hydrolyzes in alkali due to 2′-OH; pure DNA $A_{260}/A_{280}=1.8$.`,
    r`<b>No pro-vitamin A activity:</b> lycopene, lutein, zeaxanthin (only α/β-carotene, β-cryptoxanthin).`,
  ]),
)}
{{CTA}}`
