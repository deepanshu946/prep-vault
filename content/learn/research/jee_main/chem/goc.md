---
chapter: goc
name: Some Basic Principles of Organic Chemistry
nta_topics: ["Tetravalency of carbon; shapes of simple molecules, hybridisation (s and p); classification of organic compounds based on functional groups, including those containing halogens, oxygen, nitrogen and sulphur; homologous series; isomerism, structural and stereoisomerism; nomenclature (trivial and IUPAC); covalent bond fission, homolytic and heterolytic: free radicals, carbocations and carbanions; stability of carbocations and free radicals; electrophiles and nucleophiles; electronic displacement in a covalent bond: inductive effect, electromeric effect, resonance and hyperconjugation; common types of organic reactions: substitution, addition, elimination and rearrangement (recalled, verify)"]
ncert: ["XI: Organic Chemistry: Some Basic Principles and Techniques"]
reference_books: ["Morrison & Boyd, Organic Chemistry: Structure and Bonding; Stereochemistry", "Clayden, Organic Chemistry: Delocalisation and conjugation; Stereochemistry", "MS Chouhan, Advanced Problems in Organic Chemistry: General Organic Chemistry; Isomerism"]
tier: high
confidence: high
---
## Subtopics (revision order)
- nomenclature: IUPAC rules, functional-group priority, common names (catechol, resorcinol, quinol, anisole, aniline = aminobenzene).
- electronic-effects: I, M (resonance), electromeric, hyperconjugation; stability of intermediates; aromaticity; acidity/basicity orders.
- reaction-types: fission, electrophiles/nucleophiles, substitution/addition/elimination/rearrangement, carbocation rearrangement.
- isomerism: structural (chain, position, functional, metamerism, tautomerism, ring-chain), geometrical, optical; stereoisomer counts.

## Must-know formulas
### Isomerism counts
**Optical isomers, n different chiral centres (unsymmetrical molecule)**: $N = 2^n$: no meso forms.
**Symmetrical molecule, n chiral centres, n even**: active $=2^{n-1}$, meso $=2^{n/2-1}$: e.g. tartaric acid n=2: 2 active + 1 meso = 3.
**Symmetrical molecule, n odd**: active $=2^{n-1}-2^{(n-1)/2}$, meso $=2^{(n-1)/2}$: e.g. 2,3,4-trihydroxyglutaric acid: 2 active + 2 meso.
**Geometrical isomers, n stereogenic C=C, unsymmetrical ends**: $2^n$.
**Geometrical, symmetrical polyene**: n even: $2^{n-1}+2^{n/2-1}$; n odd: $2^{n-1}+2^{(n-1)/2}$: hexa-2,4-diene gives 3 (EE, ZZ, EZ); octa-2,4,6-triene gives 6.
**Degree of unsaturation (DBE)**: $\text{DBE}=C-\frac{H+X}{2}+\frac{N}{2}+1$: O, S ignored; each ring or $\pi$ bond = 1; benzene ring = 4.
**Specific rotation**: $[\alpha]=\frac{\alpha_{obs}}{l\,c}$: l in dm, c in g mL$^{-1}$.
**Enantiomeric excess**: $ee=\frac{[\alpha]_{mix}}{[\alpha]_{pure}}\times100\% = \%major-\%minor$.

### Structural isomer counts (memorise)
| Formula | Count |
|---|---|
| C4H10 / C5H12 / C6H14 / C7H16 | 2 / 3 / 5 / 9 |
| C4H8 (alkenes incl. cis/trans) | 4 (but-1-ene, cis- and trans-but-2-ene, 2-methylpropene); +2 cyclic = 6 |
| C4H9X (structural) | 4 (one, 2-halobutane, is chiral: 5 counting enantiomers) |
| C4H10O | 4 alcohols + 3 ethers = 7 structural |
| C5H10O carbonyls | 4 aldehydes + 3 ketones = 7 |
| C3H9N amines | 4 (propan-1-amine, propan-2-amine, N-methylethanamine, N,N-dimethylmethanamine) |
| C7H8O aromatic | 5 (3 cresols, benzyl alcohol, anisole) |
| Monochloro products of isopentane (2-methylbutane), structural | 4 |

## Facts, trends and reactions
### Inductive effect
- -I order: $-\mathrm{NR_3^+} > -\mathrm{NO_2} > -\mathrm{CN} > -\mathrm{SO_3H} > -\mathrm{CHO} > -\mathrm{COR} > -\mathrm{COOH} > -\mathrm{F} > -\mathrm{Cl} > -\mathrm{Br} > -\mathrm{I} > -\mathrm{OH} > -\mathrm{OR} > -\mathrm{NH_2} > -\mathrm{C_6H_5} > -\mathrm{H}$.
- +I order: $-\mathrm{O^-} > -\mathrm{COO^-} > -\mathrm{C(CH_3)_3} > -\mathrm{CH(CH_3)_2} > -\mathrm{CH_2CH_3} > -\mathrm{CH_3} > -\mathrm{H}$; also D > H.
- Inductive effect is permanent, through sigma bonds, dies off after about 3 carbons.
- Hybridisation: sp C is more electronegative than sp2 > sp3 (s-character 50, 33, 25%).

### Resonance (mesomeric) effect
- +M (donate lone pair into $\pi$ system): $-\mathrm{O^-}, -\mathrm{NH_2}, -\mathrm{NHR}, -\mathrm{NR_2}, -\mathrm{OH}, -\mathrm{OR}, -\mathrm{NHCOR}, -\mathrm{OCOR}, -\mathrm{X}$ (halogens). Order roughly $-\mathrm{O^-} > -\mathrm{NR_2} \approx -\mathrm{NH_2} > -\mathrm{OH} > -\mathrm{OR} > -\mathrm{NHCOR} > -\mathrm{X}$.
- -M (pull $\pi$ density): $-\mathrm{NO_2}, -\mathrm{CN}, -\mathrm{CHO}, -\mathrm{COR}, -\mathrm{COOH}, -\mathrm{COOR}, -\mathrm{CONH_2}, -\mathrm{SO_3H}$.
- Halogens: -I > +M, net deactivating but ortho/para directing.
- Resonance rules: more covalent bonds, octets complete, less charge separation, negative charge on the more electronegative atom = more stable contributor. Equivalent contributors give big stabilisation (carboxylate, benzene).
- Electromeric effect: temporary, only in presence of attacking reagent, on multiple bonds (+E toward the attacking electrophile, -E away).

### Hyperconjugation
- sigma(C-H) donation from alpha-H into adjacent empty p / $\pi^*$; number of hyperconjugative structures = number of alpha-H.
- Alkene stability (heat of hydrogenation lower = more stable): tetrasubstituted > trisubstituted > disubstituted > monosubstituted > ethene; trans > cis (sterics). E.g. 2,3-dimethylbut-2-ene > 2-methylbut-2-ene > cis-but-2-ene > propene.
- Baker-Nathan: in some reactions CH3- > CH3CH2- > (CH3)2CH- > (CH3)3C- as donors (hyperconjugation order, opposite to +I).

### Reactive intermediates
| Intermediate | Hybridisation / shape | Stability order |
|---|---|---|
| Carbocation | sp2, planar, empty p | tropylium, $(\mathrm{C_6H_5})_3\mathrm{C^+} > (\mathrm{C_6H_5})_2\mathrm{CH^+} > \mathrm{C_6H_5CH_2^+} \approx$ allyl and 3° > 2° > 1° > $\mathrm{CH_3^+}$; $\mathrm{CH_3OCH_2^+}$ strongly stabilised (+M of O); vinyl and phenyl cations very unstable |
| Free radical | sp2 (near planar) | benzyl ≈ allyl > 3° > 2° > 1° > $\mathrm{CH_3^\bullet}$ > vinyl |
| Carbanion | sp3 pyramidal (sp2 when conjugated) | $\mathrm{CH_3^-}$ > 1° > 2° > 3°; stabilised by -I/-M groups and s-character: $\mathrm{HC{\equiv}C^-} > \mathrm{CH_2{=}CH^-} > \mathrm{CH_3CH_2^-}$ |
| Carbene (:CH2) | singlet sp2 (paired), triplet (unpaired) | from CHCl3 + base gives :CCl2 (Reimer-Tiemann, carbylamine) |

- Carbocation rearrangement: 1,2-hydride or 1,2-methyl shift to a more stable cation (e.g. 3,3-dimethylbut-1-ene + HCl gives mainly 2-chloro-2,3-dimethylbutane); ring expansion of cyclobutylmethyl cation to cyclopentyl.

### Aromaticity (Hückel)
- Aromatic: cyclic, planar, fully conjugated, $(4n+2)\,\pi$ electrons. Antiaromatic: same but $4n$. Non-aromatic: fails cyclic/planar/conjugated.
- Aromatic: benzene, naphthalene, pyridine, pyrrole, furan, thiophene, cyclopentadienyl anion, cycloheptatrienyl (tropylium) cation, cyclopropenyl cation, cyclooctatetraene dianion.
- Antiaromatic: cyclobutadiene, cyclopentadienyl cation, cyclopropenyl anion. Non-aromatic: cyclooctatetraene (tub shape), cyclohexa-1,3-diene.
- Heteroatoms: S is in thiophene and cysteine/methionine; O in furan; N in pyridine/pyrrole (tyrosine has no S).

### Acidity orders
- General: $\mathrm{RSO_3H} > \mathrm{RCOOH} > \mathrm{C_6H_5OH} > \mathrm{H_2O} > \mathrm{ROH} > \mathrm{HC{\equiv}CH} > \mathrm{NH_3} > \mathrm{CH_2{=}CH_2} > \mathrm{CH_3CH_3}$.
- Carboxylic acids (+I lowers acidity): HCOOH > CH3COOH > CH3CH2COOH (> CH3CH2CH2COOH, see traps).
- Haloacids: $\mathrm{F{-}CH_2COOH} > \mathrm{Cl} > \mathrm{Br} > \mathrm{I}$; $\mathrm{Cl_3CCOOH} > \mathrm{Cl_2CHCOOH} > \mathrm{ClCH_2COOH}$; 2-chlorobutanoic > 3- > 4-chlorobutanoic.
- Benzoic acids: p-nitro > m-nitro > benzoic > p-methyl > p-methoxy; benzoic (pKa 4.2) > acetic (4.76). Ortho effect: nearly any ortho substituent raises acidity above benzoic.
- Phenols: picric acid >> 2,4-dinitrophenol > p-nitrophenol > o-nitrophenol (intramolecular H-bond) > m-nitrophenol > phenol > m-cresol > p-cresol; p-chlorophenol > phenol.
- Alcohols: methanol > 1° > 2° > 3° (solvation of alkoxide).
- C-H acids: terminal alkyne (pKa ~25) acidic enough to react with Na, NaNH2, ammoniacal AgNO3 / Cu2Cl2; 1,3-dicarbonyl CH2 (pKa ~9 to 13).

### Basicity orders (details in nitrogen-compounds)
- Aqueous: $(\mathrm{C_2H_5})_2\mathrm{NH} > (\mathrm{C_2H_5})_3\mathrm{N} > \mathrm{C_2H_5NH_2} > \mathrm{NH_3}$; $(\mathrm{CH_3})_2\mathrm{NH} > \mathrm{CH_3NH_2} > (\mathrm{CH_3})_3\mathrm{N} > \mathrm{NH_3}$.
- Aliphatic amine > NH3 > aniline > diphenylamine > triphenylamine; amides barely basic; guanidine strongest neutral organic base (resonance-stabilised cation).
- Pyridine (sp2 N, pKb ~8.8) more basic than aniline (9.4); pyrrole essentially non-basic (lone pair in the aromatic sextet).

### Nucleophiles and electrophiles
- Electrophiles: $\mathrm{H^+, NO_2^+, Br^+}$ (from Br2/FeBr3), $\mathrm{R^+, RCO^+}$, $\mathrm{SO_3}$, BF3, AlCl3 (Lewis acids), carbonyl C.
- Nucleophiles: $\mathrm{OH^-, RO^-, CN^-, X^-, RS^-}$, H2O, ROH, NH3, RNH2 (lone pairs), C=C $\pi$ (weak).
- Protic solvent (e.g. methanol): $\mathrm{RS^-} > \mathrm{I^-} > \mathrm{CN^-} > \mathrm{CH_3O^-} > \mathrm{Br^-} > \mathrm{NH_3} > \mathrm{Cl^-} > \mathrm{CH_3COO^-} > \mathrm{F^-} > \mathrm{CH_3OH}$ (Swain-Scott n toward CH3I). Aprotic (DMSO, DMF): $\mathrm{F^-} > \mathrm{Cl^-} > \mathrm{Br^-} > \mathrm{I^-}$.
- Same attacking atom: nucleophilicity follows basicity ($\mathrm{RO^-} > \mathrm{HO^-} > \mathrm{RCOO^-} > \mathrm{ROH}$).

### Nomenclature
- Functional-group priority (suffix): carboxylic acid > sulphonic acid > anhydride > ester > acid halide > amide > nitrile > aldehyde > ketone > alcohol > amine > alkene ≈ alkyne. Always prefixes only: halo, nitro, alkoxy, alkyl.
- Lowest locant set; then alphabetical order for prefixes (di, tri, sec, tert ignored; iso, neo counted).
- Common names: benzene-1,2-diol catechol; 1,3-diol resorcinol; 1,4-diol hydroquinone (quinol); methoxybenzene anisole; aminobenzene = aniline (same compound); methylbenzene toluene; hydroxybenzene phenol; vinyl CH2=CH-; allyl CH2=CHCH2-.

### Types of reaction (name the mechanism)
| Reaction | Type |
|---|---|
| Williamson ether synthesis | nucleophilic substitution (SN2) |
| Friedel-Crafts alkylation/acylation, nitration | electrophilic substitution |
| Br2/CCl4 on alkene | electrophilic addition |
| Cl2/hν on alkane, NBS allylic bromination | free-radical substitution |
| HCN to C=O, Grignard to C=O | nucleophilic addition |
| alc. KOH on R-X, acid dehydration of alcohol | elimination |
| Pinacol, Hofmann bromamide (1,2-shift), carbocation shifts | rearrangement |

## Standard results and shortcuts
- Stability of carbocation decides: SN1 rate, E1, Markovnikov direction, dehydration ease.
- More alpha-H means more hyperconjugation means more stable alkene/carbocation/radical.
- Chiral centre = sp3 C with 4 different groups; a compound with a plane or centre of symmetry is optically inactive even with chiral centres (meso).
- Geometrical isomerism needs two different groups on each C of C=C (or ring); terminal =CH2 gives none.
- Tautomerism needs alpha-H on sp3 carbon next to C=O (keto-enol); benzaldehyde and HCHO show none.

## Method templates
- **Rank acidity**: stabilise the conjugate base. Order of weight: atom (charge on more electronegative/larger atom), resonance, induction (-I raises acidity, distance weakens it), hybridisation, ortho/solvation.
- **Rank carbocation/radical stability**: resonance (benzyl/allyl, lone-pair neighbour) first, then hyperconjugation count, then +I.
- **Count stereoisomers**: find chiral centres and stereogenic C=C; check symmetry; use $2^n$ or the symmetric formulas; subtract meso duplicates.
- **Count products of free-radical halogenation**: list distinct H environments (structural), then flag new chiral centres (each gives a racemic pair; a second centre next to an existing one gives diastereomers).
- **DBE first** for any molecular-formula question.

## Common traps and misconceptions
- Halogens: -I dominates (deactivate), +M directs ortho/para.
- -OCH3 is -I but +M: activating on benzene, but at the meta position only -I acts (m-methoxybenzoic acid is stronger than benzoic).
- Aminobenzene and aniline are the same compound (jee_main-20240201s1-q39).
- Propanoic vs butanoic acid: textbook +I order puts CH3CH2COOH above CH3CH2CH2COOH, while measured pKa (4.87 vs 4.82) slightly reverses it; JEE answer keys use the +I order (jee_main-20240408s2-q36).
- Carbanion stability is the reverse of carbocation for alkyl groups.
- Free radicals and carbocations rearrange; carbanions usually do not (in JEE problems).
- Cyclooctatetraene is non-aromatic, not antiaromatic (non-planar).
- Meso compounds have chiral centres but are achiral.

## How JEE Main asks it
Mostly MCQ: order questions (acidity, basicity, stability, -I/-M power), statement I/II, match-list (reaction vs mechanism, isomer type), "number of compounds which ..." integer counts (heteroatom S, aromatic species, chiral centres, optically active isomers). IUPAC name / priority order MCQs. Some cross-chapter: CHN data -> formula -> reaction.

## PYQ evidence
110 tagged (75 in 2019/2024/2025): electronic-effects 36, isomerism 31, nomenclature 23, reaction-types 20. 63 have text stems.
- jee_main-20260404s1-q63: "Increasing order of electron withdrawing power of following functional groups is: a. $-\mathrm{CN}$ b. $-\mathrm{COOH}$ c. $-\mathrm{NO_2}$ d. $-\mathrm{I}$"
- jee_main-20240408s2-q36: "The correct sequence of acidic strength of the following aliphatic acids in their decreasing order is: $CH_{3}CH_{2}COOH$, $CH_{3}COOH$, $CH_{3}CH_{2}CH_{2}COOH$, HCOOH"
- jee_main-20240130s2-q58: "2 - chlorobutane + $Cl_{2}$ $\rightarrow$ $C_{4}H_{8}Cl_{2}$ (isomers) Total number of optically active isomers shown by $C_{4}H_{8}Cl_{2}$, obtained in the above reaction is ___."
- jee_main-20240129s1-q54: "Number of compounds among the following which contain sulphur as heteroatom is ___. Furan, Thiophene, Pyridine, Pyrrole, Cysteine, Tyrosine"
- jee_main-20260122s1-q51: "The correct order of reactivity of $\mathrm{CH_3Br}$ in methanol with the following nucleophiles is"

## Figures worth drawing
- Resonance structures of carboxylate, phenoxide and p-nitrophenoxide (charge on O of NO2).
- Hyperconjugation in ethyl cation; energy ladder of carbocations.
- Hückel table: aromatic / antiaromatic / non-aromatic examples with $\pi$ counts.
- Fischer projections of tartaric acid (d, l, meso) with mirror plane.
- Two-column table of -I/+I and +M/-M groups.

## Needs verification
- NTA topic wording (recalled).
- 2-chlorobutane + Cl2: second Cl at C1 gives 1,2- (chiral), at C2 gives 2,2- (achiral), at C3 gives 2,3- (dl pair + meso), at C4 gives 1,3- (chiral). Optically active = 2 + 2 + 2 = 6 by our count; not cross-checked with the official key.
- Exact protic nucleophilicity sequence beyond I- > Br- > Cl- > F- and RS- top: taken from Swain-Scott n values recalled from memory; check the specific PYQ options before printing a full ladder.
- Pyridine pKb (~8.8) recalled.
