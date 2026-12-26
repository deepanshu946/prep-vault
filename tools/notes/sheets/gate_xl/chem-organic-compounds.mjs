// GATE XL0 Chemistry Ch 09: Organic Compounds & Functional Groups
// Build and lint: node tools/notes/build_sheet.mjs chem/organic-compounds --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/chem-organic-compounds.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  title: 'Organic Compounds & Functional Groups',
  subject: 'GATE XL0 · Chemistry',
  theme: 'emerald',
  lede: 'A high-yield revision sheet covering functional group interconversions across hydrocarbons, halides, alcohols, phenols, ethers, carbonyls, carboxylic acid derivatives, amines, diazonium salts, biomolecule chemistry, and classic qualitative identification tests.',
  refs: ['GATE XL0 Compulsory Chemistry Syllabus', 'PYQ Archive 2016–2026 (7 Qs: 3 MCQ · 4 MSQ)'],
  scope: 'hydrocarbons · halides/alcohols/phenols/ethers · aldehydes/ketones/acids · amines & diazonium · biomolecule chemistry · chemical tests.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Moderate–High (7 PYQs, 2016–2026)'],
  ['PYQ Split', 'Carbonyls/Acids 71% · Hydrocarbons 14% · Biomolecules 14%'],
  ['Format', '43% MCQ · 57% MSQ'],
  ['Theme', 'Emerald · Comprehensive Revision'],
])}
${MAP('Functional Group Interconversion Map', G.conceptMap, 'Every functional group connects via oxidation/reduction, nucleophilic substitution, or C–C bond formation.')}

${h3(1, 'Hydrocarbons — Alkanes, Alkenes, Alkynes & IHD')}
${C(r`<p><b>Index of Hydrogen Deficiency (IHD / DBE)</b> counts the total number of rings plus $\pi$-bonds in a neutral formula $\mathrm{C}_c\mathrm{H}_h\mathrm{N}_n\mathrm{O}_o\mathrm{X}_x$. Always compute IHD first in structure-elucidation problems.</p>`)}
${DEF('Index of Hydrogen Deficiency (IHD)', r`$$\mathrm{IHD} = c - \frac{h + x}{2} + \frac{n}{2} + 1$$Oxygens and divalent sulfur do not affect IHD. A benzene ring contributes $\mathrm{IHD}=4$ (1 ring + 3 $\pi$-bonds).`)}
${bento(
  span(6, F('Alkanes — Free-Radical Halogenation', r`$\mathrm{RH} + \mathrm{X}_2 \xrightarrow{h\nu} \mathrm{RX} + \mathrm{HX}$`, r`Selectivity: $\mathrm{Br}_2$ (3° $\approx 1600$ : 2° $82$ : 1° $1$) $\gg \mathrm{Cl}_2$ ($5 : 3.8 : 1$). Chiral radical intermediates give racemic mixtures or diastereomers if another stereocenter exists.`)),
  span(6, F('Alkynes — Acidity & Lindlar vs Birch', r`$\mathrm{R-C\equiv C-H} + \mathrm{NaNH}_2 \to \mathrm{R-C\equiv C^-Na^+}$`, r`$\mathrm{H}_2$/Lindlar catalyst $\to$ <b>cis</b>-alkene; $\mathrm{Na}/\mathrm{NH}_3(\ell)$ $\to$ <b>trans</b>-alkene. $\mathrm{HgSO}_4/\mathrm{H}_2\mathrm{SO}_4$ gives methyl ketone (via enol).`)),
)}
${SPLIT(G.alkeneReactions, [
  F('Ozonolysis (Reductive vs Oxidative)', r`$\mathrm{RCH=CHR'} \xrightarrow{\text{1. O}_3,\ \text{2. Zn/H}_2\mathrm{O}} \mathrm{RCHO} + \mathrm{R'CHO}$`, r`Oxidative ($\mathrm{H}_2\mathrm{O}_2$) gives carboxylic acids instead of aldehydes; terminal $=\mathrm{CH}_2$ yields $\mathrm{HCHO}$ (or $\mathrm{CO}_2+\mathrm{H}_2\mathrm{O}$).`),
  F('Hydration Regio- & Stereochemistry', r`<b>HBO:</b> anti-Markovnikov, <i>syn</i> (no rearr.)<br><b>OMD:</b> Markovnikov, no rearr.<br><b>H⁺/H₂O:</b> Markovnikov, rearr. possible`),
  F('Syn-Dihydroxylation & Epoxidation', r`$\mathrm{OsO}_4$ or cold dil. $\mathrm{KMnO}_4 \to$ <i>cis</i>-1,2-diol.<br>$\mathrm{mCPBA} \to$ epoxide (<i>syn</i> addition); acid/base opening gives <i>trans</i>-diol.`),
].join(''), 58)}
${box('trap', 'Trap — Stereochemistry of Radical Chlorination (GATE XL 2022)', r`<p>Chlorination at a carbon adjacent to an existing stereocenter creates a <b>new stereocenter</b>, producing a pair of <b>diastereomers</b> in unequal amounts (not a 50:50 racemate). Only achiral substrates yield racemic mixtures.</p>`)}

<!--pb-->
${h3(2, 'Alkyl Halides, Alcohols, Phenols & Ethers')}
${C(r`<p>Nucleophilic substitution ($\mathrm{S_N1}$ vs $\mathrm{S_N2}$) and elimination ($\mathrm{E1}$ vs $\mathrm{E2}$) compete constantly. Match the substrate, nucleophile/base strength, and solvent polarity to predict the major product.</p>`)}
${MATRIX('Substitution vs Elimination Competition',
  ['Substrate', 'Strong Nu / Weak Base', 'Strong Bulky Base (t-BuOK)', 'Weak Nu / Polar Protic'],
  [
    ['<b>Methyl / 1°</b>', r`$\mathrm{S_N2}$ (inversion)`, r`$\mathrm{E2}$ (Hofmann alkene)`, r`No rxn / slow $\mathrm{S_N2}$`],
    ['<b>2°</b>', r`$\mathrm{S_N2}$ (aprotic solvent)`, r`$\mathrm{E2}$ (Zaitsev / Hofmann)`, r`$\mathrm{S_N1} + \mathrm{E1}$ (rearr. possible)`],
    ['<b>3°</b>', r`$\mathrm{E2}$ (if basic Nu)`, r`$\mathrm{E2}$ (major)`, r`$\mathrm{S_N1}$ (racemization) + $\mathrm{E1}$`],
  ],
)}
${MAP('Alcohol Differentiation: Lucas & Victor Meyer Tests', G.halideAlcoholSvg, 'Lucas test measures carbocation formation rate; Victor Meyer converts alcohols to nitroalkanes and checks base-induced color.')}
${bento(
  span(6, F('Phenols — Acidity & Key Reactions', r`$\mathrm{p}K_a \approx 10$ (stabilized by resonance of $\mathrm{PhO^-}$)`, r`<b>Reimer–Tiemann:</b> $\mathrm{CHCl}_3/\mathrm{NaOH} \to$ salicylaldehyde.<br><b>Kolbe:</b> $\mathrm{CO}_2/\mathrm{NaOH} \to$ salicylic acid.<br><b>Br₂/H₂O:</b> 2,4,6-tribromophenol (white ppt).`)),
  span(6, F('Ethers — Williamson & HI Cleavage', r`$\mathrm{R-O^-Na^+} + \mathrm{R'-X} \xrightarrow{\mathrm{S_N2}} \mathrm{R-O-R'}$`, r`Always use a <b>1° or methyl halide</b>. Cleavage with $\mathrm{HI}$ gives $\mathrm{S_N2}$ on less hindered carbon unless a 3°/benzylic carbocation can form ($\mathrm{S_N1}$).`)),
)}
${box('key', 'Key Idea — Dehydration & Rearrangement', r`<p>Acid-catalyzed dehydration of alcohols ($\mathrm{H}_2\mathrm{SO}_4, \Delta$) proceeds via carbocation ($\mathrm{E1}$). Check for <b>1,2-hydride or 1,2-methyl shifts</b> to yield the most substituted (Zaitsev) alkene.</p>`)}

<!--pb-->
${h3(3, 'Aldehydes, Ketones & Carboxylic Acids (High Yield · 5/7 PYQs)')}
${C(r`<p>Carbonyls and carboxylic acid derivatives account for <b>over 70% of GATE XL0 PYQs</b> in this chapter. Master the distinction between $\alpha$-H enolate reactions, non-$\alpha$-H disproportionation, and acyl substitution.</p>`)}
${MAP('Carbonyl Reaction Hub', G.carbonylMap, 'Aldehydes are more reactive than ketones toward nucleophilic addition due to less steric hindrance and lower +I effect.')}
${bento(
  span(12, F('Aldol & Cross-Aldol Condensation', r`$\alpha$-H + dil. $\mathrm{NaOH} \to \beta$-hydroxy carbonyl $\xrightarrow{\Delta}$ $\alpha,\beta$-enone`, r`Intramolecular aldol favors 5- and 6-membered rings. Cross-aldol works cleanly when only <b>one</b> partner has $\alpha$-H.`)),
  span(6, F('Cannizzaro & Haloform Reactions', r`No $\alpha$-H + conc. $\mathrm{NaOH} \to \mathrm{RCOO^-} + \mathrm{RCH}_2\mathrm{OH}$`, r`<b>Haloform ($\mathrm{Br}_2/\mathrm{NaOH}$ or $\mathrm{I}_2/\mathrm{NaOH}$):</b> converts $\mathrm{CH}_3\mathrm{CO}-$ or $\mathrm{CH}_3\mathrm{CH(OH)}-$ to $\mathrm{RCOO^-}$ + $\mathrm{CHX}_3$ (GATE XL 2019).`)),
  span(6, F('Claisen & Dieckmann Condensations', r`Ester ($\alpha$-H) + $\mathrm{RO^-} \to \beta$-keto ester`, r`Requires a stoichiometric base and acidic workup ($\mathrm{H}_3\mathrm{O}^+$). Needs at least <b>two</b> $\alpha$-H to drive equilibrium.`)),
  span(12, F('Carboxylic Acid Derivatives Reactivity', r`$\mathrm{RCOCl} \gt (\mathrm{RCO})_2\mathrm{O} \gt \mathrm{RCOOR'} \gt \mathrm{RCONH}_2$`, r`Follows leaving-group ability ($\mathrm{Cl^-} \gt \mathrm{RCOO^-} \gt \mathrm{RO^-} \gt \mathrm{NH}_2^-$). $\mathrm{LiAlH}_4$ reduces all to alcohols/amines; $\mathrm{NaBH}_4$ reduces only $\mathrm{RCHO}$, $\mathrm{R}_2\mathrm{CO}$, $\mathrm{RCOCl}$.`)),
)}
${T('Selective Reductions & Deoxygenations',
  ['Reagent', 'Aldehyde / Ketone', 'Ester / Acid', 'Alkene / Alkyne'],
  [
    [r`$\mathrm{NaBH}_4$ (MeOH)`, r`Alcohol (1° / 2°)`, r`No reaction`, r`No reaction`],
    [r`$\mathrm{LiAlH}_4$ (ether)`, r`Alcohol (1° / 2°)`, r`1° Alcohol`, r`No reaction`],
    [r`$\mathrm{DIBAL\text{-}H}$ (−78 °C)`, r`Alcohol`, r`Aldehyde (controlled)`, r`No reaction`],
    [r`$\mathrm{Zn\text{-}Hg/HCl}$ (Clemmensen)`, r`$-\mathrm{CH}_2-$ (acid-stable)`, r`—`, r`—`],
    [r`$\mathrm{NH}_2\mathrm{NH}_2/\mathrm{OH}^-$ (Wolff–Kishner)`, r`$-\mathrm{CH}_2-$ (base-stable)`, r`—`, r`—`],
  ],
)}

<!--pb-->
${h3(4, 'Amines, Diazonium Salts & Basicity')}
${C(r`<p>Basicity in amines depends on lone-pair availability (inductive, resonance, and solvation effects). In aqueous solution, methylamines follow <b>2° &gt; 1° &gt; 3° &gt; NH₃</b>, whereas ethylamines follow <b>2° &gt; 3° &gt; 1° &gt; NH₃</b>.</p>`)}
${MAP('Amine Synthesis, Hinsberg Test & Diazonium Chemistry', G.amineDiazonium, 'Hoffmann bromamide removes the carbonyl carbon (−1 C). Gabriel phthalimide yields pure 1° aliphatic amines only.')}
${bento(
  span(12, F('Aryl Diazonium Substitutions (ArN₂⁺Cl⁻)', r`$\mathrm{CuCl/HCl} \to \mathrm{ArCl};\quad \mathrm{CuBr/HBr} \to \mathrm{ArBr};\quad \mathrm{CuCN/KCN} \to \mathrm{ArCN}$`, r`$\mathrm{H}_3\mathrm{PO}_2/\mathrm{H}_2\mathrm{O} \to \mathrm{ArH}$ (deamination); $\mathrm{HBF}_4, \Delta \to \mathrm{ArF}$ (Balz–Schiemann); $\mathrm{H}_2\mathrm{O}, \Delta \to \mathrm{ArOH}$.`)),
  span(12, F('Hinsberg Test (PhSO₂Cl + aq. NaOH)', r`<b>1°:</b> soluble sulfonamide &nbsp;·&nbsp; <b>2°:</b> insoluble sulfonamide &nbsp;·&nbsp; <b>3°:</b> no reaction (insoluble)`)),
)}
${box('trap', 'Trap — Aniline Direct Nitration & Friedel–Crafts', r`<p>Aniline does <b>not</b> undergo Friedel–Crafts alkylation/acylation (forms salt with $\mathrm{AlCl}_3$). Direct nitration with $\mathrm{HNO}_3/\mathrm{H}_2\mathrm{SO}_4$ gives significant <i>m</i>-nitroaniline (~47%) because protonated $-\mathrm{NH}_3^+$ is strongly <i>meta</i>-directing. Protect first with $\mathrm{Ac}_2\mathrm{O}$!</p>`)}

${h3(5, 'Biomolecule Chemistry & Peptide Tests')}
${C(r`<p>Biomolecule questions in GATE XL0 test stereochemistry and diagnostic reactions of monosaccharides and amino acids/peptides—especially mutarotation, osazone identity, isoelectric point ($\mathrm{pI}$), and N-terminal sequencing.</p>`)}
${MAP('Carbohydrate Mutarotation & Peptide Identification', G.biomoleculeChems, 'Mutarotation interconverts α- and β-anomers via the open-chain aldehyde. Epimers differing only at C2 form the same osazone.')}
${bento(
  span(6, F('Isoelectric Point (pI) of Amino Acids', r`Neutral AA: $\mathrm{pI} = \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$`, r`Acidic (Asp, Glu): average the <b>two acidic</b> $\mathrm{p}K_a$s. Basic (Lys, Arg, His): average the <b>two basic</b> $\mathrm{p}K_a$s.`)),
  span(6, F('Reducing vs Non-Reducing Sugars', r`Free hemiacetal / hemiketal $\to$ <b>Reducing</b>`, r`Glucose, fructose, maltose, lactose reduce Tollens/Fehling. <b>Sucrose</b> (α-1,2-glycosidic bond locks both anomeric Cs) is non-reducing.`)),
)}

<!--pb-->
${h3(6, 'Qualitative Chemical Tests Summary')}
${MAP('Carbonyl Identification Decision Flow', G.chemTestsFlow, 'Always run 2,4-DNP first to confirm C=O, then Tollens/Fehling for aldehydes, and iodoform for the CH₃CO– motif.')}
${T('Master Table of Organic Identification Tests',
  ['Test / Reagent', 'Positive Substrate', 'Observation', 'Key Exception / Note'],
  [
    ['<b>Tollens</b> [Ag(NH₃)₂]⁺', r`All aldehydes, $\alpha$-hydroxy ketones`, 'Silver mirror', 'Benzaldehyde ✓; ketones ✗'],
    ['<b>Fehling</b> Cu²⁺/tartrate', r`Aliphatic aldehydes`, r`Red $\mathrm{Cu}_2\mathrm{O}$ ppt`, '<b>Benzaldehyde ✗</b> (no red ppt)'],
    ['<b>Iodoform</b> I₂/NaOH', r`$\mathrm{CH}_3\mathrm{CO}-$ or $\mathrm{CH}_3\mathrm{CH(OH)}-$`, r`Yellow $\mathrm{CHI}_3$ ppt`, 'Ethanol ✓; propanal ✗'],
    ['<b>Lucas</b> conc. HCl/ZnCl₂', r`Alcohols (1°, 2°, 3°)`, 'Cloudy turbidity', '3° instant; 2° ~5 min; 1° none'],
    ['<b>Victor Meyer</b>', r`Alcohols via $\mathrm{RI} \to \mathrm{RNO}_2$`, 'Color in NaOH', '1° red; 2° blue; 3° colorless'],
    ['<b>Hinsberg</b> PhSO₂Cl', r`Amines (1°, 2°, 3°)`, 'NaOH solubility', '1° soluble; 2° insoluble; 3° NR'],
    ['<b>FeCl₃ (neutral)</b>', r`Phenols / enols`, 'Violet/blue color', 'Carboxylic acids give no violet'],
  ],
)}

${h3(7, 'Worked Examples (GATE XL0 PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · IHD & Ozonolysis Product', r`<p>An alkene $\mathrm{C}_6\mathrm{H}_{12}$ gives only <b>propanal</b> on reductive ozonolysis ($\mathrm{O}_3$, $\mathrm{Zn}/\mathrm{H}_2\mathrm{O}$). Identify the alkene and its IHD.</p><p><b>Solution:</b> $\mathrm{IHD} = 6 - \tfrac{12}{2} + 1 = 1$ (one double bond or one ring). Since ozonolysis yields 2 equiv. of propanal ($\mathrm{CH}_3\mathrm{CH}_2\mathrm{CHO}$), stitch the two $\mathrm{C=O}$ carbons together.</p>`, r`Answer: <b>3-Hexene</b> ($\mathrm{IHD}=1$)`),
  ex('Example 2 · Haloform Reaction (GATE XL 2019)', r`<p>Which compound yields a carboxylic acid upon treatment with $\mathrm{Br}_2/\mathrm{NaOH}$ followed by $\mathrm{H}_3\mathrm{O}^+$?</p><p><b>Solution:</b> A positive haloform (bromoform) reaction requires the $\mathrm{CH}_3\mathrm{CO}-$ or $\mathrm{CH}_3\mathrm{CH(OH)}-$ group. <b>Acetophenone</b> ($\mathrm{PhCOCH}_3$) gives $\mathrm{PhCOOH} + \mathrm{CHBr}_3$, whereas benzophenone lacks $\mathrm{CH}_3\mathrm{CO}-$, and benzaldehyde gives no bromoform.</p>`, r`Answer: <b>Acetophenone</b> (methyl ketone)`),
)}
${grid(2,
  ex('Example 3 · Cross-Aldol vs Cannizzaro', r`<p>Predict the major product when $\mathrm{PhCHO}$ is treated with: (a) conc. $\mathrm{NaOH}$, $\Delta$; (b) $\mathrm{CH}_3\mathrm{CHO}$ in dil. $\mathrm{NaOH}$, $\Delta$.</p><p><b>Solution:</b> (a) Benzaldehyde has <b>no $\alpha$-H</b>, so conc. $\mathrm{NaOH}$ drives Cannizzaro disproportionation to benzoate ($\mathrm{PhCOO^-}$) and benzyl alcohol ($\mathrm{PhCH}_2\mathrm{OH}$). (b) Acetaldehyde supplies the enolate, attacking $\mathrm{PhCHO}$ to give cinnamaldehyde after dehydration.</p>`, r`Answer: (a) <b>PhCOO⁻ + PhCH₂OH</b> · (b) <b>Cinnamaldehyde</b>`),
  ex('Example 4 · Multi-Step Synthesis', r`<p>Identify the product sequence:<br>$\mathrm{C}_6\mathrm{H}_5\mathrm{NH}_2 \xrightarrow{\mathrm{NaNO}_2/\mathrm{HCl},\ 0^\circ\mathrm{C}} A \xrightarrow{\mathrm{CuCN}} B \xrightarrow{\mathrm{H}_3\mathrm{O}^+,\ \Delta} C$.</p><p><b>Solution:</b> Diazotization gives benzene diazonium chloride ($A$). Sandmeyer with $\mathrm{CuCN}$ replaces $-\mathrm{N}_2^+$ with $-\mathrm{CN}$ to give benzonitrile ($B$). Complete acidic hydrolysis converts nitrile to carboxylic acid ($C$).</p>`, r`Answer: $C =$ <b>Benzoic acid</b> ($\mathrm{PhCOOH}$)`),
)}
${grid(2,
  ex('Example 5 · Chemical Test Identification', r`<p>A compound $\mathrm{C}_3\mathrm{H}_6\mathrm{O}$ gives an orange ppt with 2,4-DNP, a yellow ppt with $\mathrm{I}_2/\mathrm{NaOH}$, and <b>no</b> silver mirror with Tollens reagent. Identify the compound.</p><p><b>Solution:</b> $\mathrm{IHD} = 3 - 3 + 1 = 1$. Positive 2,4-DNP confirms $\mathrm{C=O}$. Negative Tollens rules out propanal. Positive iodoform confirms the $\mathrm{CH}_3\mathrm{CO}-$ group.</p>`, r`Answer: <b>Acetone</b> ($\mathrm{CH}_3\mathrm{COCH}_3$)`),
  ex('Example 6 · Amino Acid Isoelectric Point (pI)', r`<p>Glutamic acid has $\mathrm{p}K_{a1}=2.19$ ($\alpha$-COOH), $\mathrm{p}K_{aR}=4.25$ (side-chain COOH), and $\mathrm{p}K_{a2}=9.67$ ($\alpha$-$\mathrm{NH}_3^+$). Calculate its $\mathrm{pI}$.</p><p><b>Solution:</b> Glutamic acid is an <b>acidic</b> amino acid, so the zwitterion lies between the two acidic deprotonations: $\mathrm{pI} = \dfrac{2.19 + 4.25}{2} = \dfrac{6.44}{2}$.</p>`, r`Answer: $\mathrm{pI} = \mathbf{3.22}$`),
)}

${h3(8, 'Last-Minute Checklist')}
${grid(2,
  PTS('High-Yield Exam Rules', [
    r`Always compute $\mathrm{IHD} = c - \frac{h+x}{2} + \frac{n}{2} + 1$ before proposing structures.`,
    r`<b>Aldol</b> needs $\alpha$-H; <b>Cannizzaro</b> needs <i>no</i> $\alpha$-H; <b>Haloform</b> needs $\mathrm{CH}_3\mathrm{CO}-$ or $\mathrm{CH}_3\mathrm{CH(OH)}-$.`,
    r`<b>Tollens</b> oxidizes both aliphatic & aromatic aldehydes; <b>Fehling</b> fails for benzaldehyde.`,
    r`Acid derivative reactivity: $\mathrm{RCOCl} \gt \mathrm{anhydride} \gt \mathrm{ester} \gt \mathrm{amide}$.`,
    r`<b>Glucose = Mannose = Fructose</b> give the same osazone; <b>sucrose</b> is non-reducing.`,
  ]),
  DIMCHK('Common Traps to Avoid', [
    r`Radical chlorination next to a chiral center gives <b>diastereomers</b>, not a racemate.`,
    r`Aniline + $\mathrm{HNO}_3/\mathrm{H}_2\mathrm{SO}_4$ gives significant <i>meta</i> product; acetylate first.`,
    r`$\mathrm{NaBH}_4$ does <i>not</i> reduce esters or carboxylic acids.`,
    r`For acidic/basic amino acids, average the <b>two closest</b> $\mathrm{p}K_a$ values (acidic pair or basic pair).`,
  ]),
)}
{{CTA}}`
