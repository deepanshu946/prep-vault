"""JAM BT 2021 (IISc). Stems/options from the official paper's text layer, overridden where math or figures need it.
Not included: Q15 (hydrogenation stereochemistry not verifiable from the drawings)."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from paperlib import parse_jam_key, write_paper, jam_meta, JAM, draft_text

Y = 2021
D = "D"
O = ["(A)", "(B)", "(C)", "(D)"]
T = lambda head, cols, *rows: head + "\n\n| " + " | ".join(cols) + " |\n|" + "---|" * len(cols) + "\n" + "\n".join("| " + " | ".join(r) + " |" for r in rows)
R = [
(1,"chem/equilibrium/concentration","An acid contains C, H and O atoms. On combustion analysis, 0.454 g of the acid gives 0.418 g of H₂O and 1.023 g of CO₂. What is the empirical formula of the acid?",["C₄H₅O₂","C₃H₆O","CH₂O","C₅H₈O"],"C = 1.023 × 12/44 = 0.279 g (0.0233 mol); H = 0.418 × 2/18 = 0.0464 g (0.0464 mol); O = 0.454 − 0.279 − 0.046 = 0.129 g (0.0080 mol). C : H : O ≈ 2.9 : 5.8 : 1 ≈ 3 : 6 : 1 ⇒ C₃H₆O."),
(2,"chem/organic-compounds/carbonyls-acids","Ethyl butyrate is responsible for the odour of pineapple. Which one of the following is the structure of ethyl butyrate?",O,"Ethyl butyrate is the ester CH₃CH₂CH₂C(=O)OCH₂CH₃: a propyl group on the carbonyl and an ethyl on the ester oxygen (C).",["q02.png"]),
(3,"bio/genetics/mendelian","",D,"AB × OO gives A-O and B-O children only: blood group A or B."),
(4,"bio/plant-biology/systematics","",D,"Both form seeds, but gymnosperm ovules/seeds are naked while angiosperm seeds are enclosed in an ovary (fruit)."),
(5,"bio/ecology/ecosystems","",D,"Ecosystem ecology studies energy and nutrient flows between biotic and abiotic components."),
(6,"bio/microbiology/microbial-genetics","",D,"Auxotrophs are mutants that require a nutrient that the wild type (prototroph) can make."),
(7,"bio/immunology/vaccines","",D,"Convalescent plasma supplies ready-made antibodies from another person: artificially acquired passive immunity."),
(8,"bio/microbiology/pathogenesis","",D,"Endotoxin is the lipopolysaccharide (lipid A) of the Gram-negative outer membrane."),
(9,"phy/mechanics/units","The moment of force in terms of fundamental dimensions is",["MLT⁻¹","MLT⁻²","ML⁻¹T⁻¹","ML²T⁻²"],"Torque = force × distance: MLT⁻² × L = ML²T⁻²."),
(10,"math/matrices/matrices","Let $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -5 \\\\ 0 & 1 \\end{pmatrix}$. If $AX + 3B = 0$, then the determinant of X is",["−18","−6","6","18"],"AX = −3B ⇒ det A · det X = (−3)² det B = 9 × 2 = 18. det A = 1, so det X = 18."),
(11,"bio/genetics/linkage-mapping","",D,"Parental combinations dominate (2340 + 770) and recombinants are rare (47 + 43), unlike a 9:3:3:1 ratio: the two genes are tightly linked on the same chromosome."),
(12,"chem/organic-basics/stereochemistry","IUPAC name of the following molecule is",D,"The longest chain has six carbons, numbered to give substituents 2 (methyl) and 4 (methyl, bromo): 4-bromo-2,4-dimethylhexane.",["q12.png"]),
(13,"bio/biomolecules/carbohydrates","",D,"Cyclisation makes C-1 a new stereocentre (anomeric carbon), giving α and β anomers."),
(14,"chem/organic-basics/substitution-elimination","The following methylation is carried out in various solvents such as benzene, tetrahydrofuran (THF), dimethoxyethane (DME), dimethyl sulfoxide (DMSO) and N,N-dimethylformamide (DMF). Which one of the following is TRUE for the effect of solvent on the reaction rate?",D,"The SN2 alkylation of the enolate is fastest in polar aprotic solvents that solvate Na⁺ but leave the anion 'naked': DMSO > DMF > DME > THF > benzene.",["q14.png"]),
(16,"chem/organic-basics/stereochemistry","Which one of the following isomers is thermodynamically most stable?",O,"The chair with both substituents equatorial (A) avoids 1,3-diaxial interactions.",["q16.png"]),
(17,"bio/metabolism/glycolysis-gluconeogenesis","",D,"With a C-2 carbonyl, aldolase can cleave between C-3 and C-4 of fructose-1,6-bisphosphate to give two trioses (DHAP + G3P)."),
(18,"bio/animal-physiology/digestive","",D,"Bile salts are amphipathic and emulsify dietary fat for lipase action."),
(19,"bio/animal-physiology/reproductive","",D,"Urine pregnancy tests detect hCG secreted by the trophoblast."),
(20,"bio/immunology/innate","",D,"Phagocytosis (innate immunity) evolved long before adaptive immunity (antibodies, MHC presentation, thymus)."),
(21,"bio/techniques/microscopy","",D,"DIC (Nomarski) gives a pseudo-3D relief image of live, unstained, transparent specimens."),
(22,"phy/mechanics/kinematics","Which one of the following represents the motion of an object with a positive acceleration?",O,"A velocity–time line with positive slope means constant positive acceleration (C); a rising position line is constant velocity.",["q22.png"]),
(23,"phy/mechanics/kinematics","",D,"Range R = v² sin 2θ/g: sin 2θ = 1000 × 9.8/120² = 0.681 ⇒ 2θ = 42.9° ⇒ θ = 21.4°."),
(24,"math/algebra/equations","If $x + \\frac{1}{x} = 1$, then the value of $x^6 + \\frac{1}{x^6}$ is",D,"x² − x + 1 = 0 ⇒ (x + 1)(x² − x + 1) = 0 ⇒ x³ = −1 ⇒ x⁶ = 1. So x⁶ + 1/x⁶ = 2."),
(25,"math/calculus/integration","The value of the integral $\\int_0^4 (x - f(x))\\,dx$, where f(x) = 0 for 0 ≤ x < 1, 1 for 1 ≤ x < 2, 2 for 2 ≤ x < 3, 3 for 3 ≤ x < 4, 4 for 4 ≤ x < 5, is",D,"∫₀⁴ x dx = 8 and ∫₀⁴ f(x) dx = 0 + 1 + 2 + 3 = 6, so the integral is 2."),
(26,"bio/plant-biology/anatomy","",D,"Ovules are attached to the ovary wall at the placenta (via the funiculus)."),
(27,"bio/molecular-biology/genetic-material","",D,"Genome size does not track organismal complexity (e.g. amoebae, lilies vs humans): the C-value paradox."),
(28,"bio/cell-biology/membranes-transport",T("Match the cell junctions listed in Group A with their correct functions listed in Group B.",("Group A","Group B"),("(I) Adherens junction","(P) Joins actin bundles in neighbouring cells"),("(II) Desmosome","(Q) Joins intermediate filaments in neighbouring cells"),("(III) Tight junction","(R) Seals neighbouring cells"),("(IV) Gap junction","(S) Allows diffusion of molecules between adjacent cells")),D,"Adherens – actin; desmosome – intermediate filaments; tight junction – seal; gap junction – small-molecule passage."),
(29,"bio/molecular-biology/epigenetics-rnai","",D,"X inactivation in females achieves dosage compensation of X-linked genes."),
(30,"bio/cell-biology/cell-cycle","",D,"In mitosis sister chromatids separate; in meiosis I homologous chromosomes separate (sister chromatids stay together)."),
(31,"chem/photochemistry/spectroscopy-basics","",D,"IR excites vibrations (not electronic transitions), band intensities depend on dipole change (not mass), and absorption is by functional groups rather than elements. Only (C) is true."),
(32,"bio/biomolecules/lipids","Oleic acid is",["A saturated fatty acid","An unsaturated fatty acid","Insoluble in water","Soluble in acetone"],"Oleic acid (cis-Δ9 18:1) is monounsaturated, insoluble in water and soluble in organic solvents such as acetone."),
(33,"bio/cell-signalling/signal-transduction","",D,"Epinephrine (β-adrenergic) and many prostaglandins act through GPCR–adenylyl cyclase–cAMP; retinoic acid and cortisol bind nuclear receptors."),
(34,"bio/metabolism/oxphos","",D,"Ubiquinone accepts electrons one at a time (semiquinone) and is a small lipid-soluble carrier diffusing in the inner membrane; it is hydrophobic, not a proton shuttle in the intermembrane space."),
(35,"bio/molecular-biology/transcription","",D,"The genetic code and TATA-like promoter elements (archaeal/eukaryotic TATA; bacterial −10 TATAAT) are shared; the key also accepts post-translational modification. Coupled transcription–translation is prokaryotic only."),
(36,"bio/rdna/markers-fingerprinting","",D,"DNA fingerprinting (STR/VNTR) and RFLP analysis are forensic tools; co-IP and EMSA study protein interactions."),
(37,"bio/molecular-biology/replication","",D,"DnaA binds oriC to open DNA and load the helicase; RhoA is a small GTPase and σ factors act in transcription."),
(38,"bio/evolution/natural-selection","",D,"Analogous structures do the same job but evolved independently: butterfly vs bat wings, bat vs bird wings (as wings) and dolphin flippers vs fish fins. Human hands and bat wings are homologous."),
(39,"phy/electromagnetism/magnetism","",D,"qV = KE, so KE increases; r = mv/(qB) increases with v. The period 2πm/(qB) is independent of v, and the magnetic force does no work."),
(40,"math/algebra/sets-functions","A function f: D → ℝ is defined as $f(x) = \\dfrac{x^2 + 1}{x^2 + x + 1}$, where D ⊆ ℝ is the domain. The domain(s) on which the function f(x) is one-to-one is/are",["Natural numbers","Integers","Rational numbers","Irrational numbers"],"f(a) = f(b) with a ≠ b requires ab = 1. Among natural numbers or integers, only a = b = ±1 satisfy ab = 1, so f is injective there; for rationals (e.g. 2 and ½) and irrationals (√2 and 1/√2) it is not."),
(41,"chem/equilibrium/concentration","1.45 g of sucrose (C₁₂H₂₂O₁₁) is dissolved in 30.0 mL of water. Molality (rounded off to 3 decimals) of the resulting solution is ____ m.",None,"n = 1.45/342.3 = 4.24 × 10⁻³ mol in 0.0300 kg water: m = 0.141 mol/kg."),
(42,"bio/genetics/population-genetics","",None,"Chromosome 4 is an autosome: each of 15 people carries two copies, so up to 30 different alleles."),
(43,"chem/organic-compounds/hydrocarbons","",None,"2-Butene (C₄H₈, 56.1 g/mol): 30/56.1 = 0.535 mol needs 0.535 mol H₂ = 1.08 g."),
(44,"chem/equilibrium/concentration","",None,"1000 g/L ÷ 18.02 g/mol = 55.5 M."),
(45,"bio/molecular-biology/translation","",None,"Methionine has a single codon, AUG."),
(46,"bio/biomolecules/amino-acids-proteins","",None,"A linear peptide of n residues has n − 1 peptide bonds: 19."),
(47,"bio/immunology/antibodies","",None,"IgG = 2 light (2 × 24) + 2 heavy (~50 kDa each) ≈ 150 kDa."),
(48,"bio/genetics/mendelian","",None,"Heterozygous loci A/a, C/c, D/d (BB fixed): 2³ = 8 gamete genotypes."),
(49,"phy/modern-physics/dual-nature","The de Broglie wavelength of a proton moving at a speed of 1.0 m/s is ____ Å. [Planck's constant = 6.626 × 10⁻³⁴ m² kg/s; m_p = 1.67 × 10⁻²⁷ kg]",None,"λ = h/mv = 6.626 × 10⁻³⁴/1.67 × 10⁻²⁷ = 3.97 × 10⁻⁷ m = 3967 Å."),
(50,"math/trig-geometry/coordinate","",None,"Distance = |15 − 7|/√(2² + 5²) = 8/√29 = 1.49."),
(51,"bio/enzymes-bioenergetics/bioenergetics","",None,"K = 38/2 = 19. ΔG°′ = −RT ln K = −8.315 × 298.15 × ln 19 = −7300 J/mol."),
(52,"chem/organic-basics/stereochemistry","",None,"Strychnine has six stereocentres (C7, C8, C12, C13, C14, C16)."),
(53,"bio/cell-biology/chromatin","",None,"The histone octamer: two each of H2A, H2B, H3 and H4 = 8 polypeptides."),
(54,"bio/rdna/pcr","",None,"With one primer the template is copied linearly, one new strand per cycle: 25 single-stranded products after 25 cycles (per template)."),
(55,"bio/biomolecules/nucleic-acids","",None,"A = T = 32%, so G + C = 36% and C = 18%."),
(56,"bio/techniques/microscopy","",None,"Total magnification = objective × eyepiece = 100 × 10 = 1000×."),
(57,"bio/genetics/population-genetics","",None,"2pq = 2 × 0.2 × 0.8 = 0.32."),
(58,"phy/electromagnetism/current","In the circuit shown below, the power dissipated across the 3 Ω resistor is ____ W.",None,"6 Ω ∥ 3 Ω = 2 Ω, in series with 6 Ω and 2 Ω: 10 Ω total, I = 30/10 = 3 A. Voltage across the parallel pair = 6 V ⇒ P(3 Ω) = 6²/3 = 12 W.",["q58.png"]),
(59,"math/trig-geometry/trigonometry","The equation $\\sin\\frac{\\theta}{2}\\left(\\sin\\frac{\\theta}{2} + \\cos\\frac{\\theta}{2}\\right) = \\beta$ has a solution, where β is a natural number. Then β is ____.",None,"LHS = sin²(θ/2) + sin(θ/2)cos(θ/2) = ½ + ½(sin θ − cos θ), which ranges over [½ − √2/2, ½ + √2/2] ≈ [−0.21, 1.21]. The only natural number in range is 1."),
(60,"bio/animal-physiology/circulatory","",None,"Continuity: A₁v₁ = 2A₂v₂ ⇒ π(2)²(30) = 2π(1)²v ⇒ v = 60 cm/s."),
]
keys, alts, missing = parse_jam_key("sources/papers/jam_BT2021_key.pdf")
assert not missing, missing
meta = jam_meta(Y, "https://jam2026.iitb.ac.in/files/BT2021.pdf", "https://jam2026.iitb.ac.in/files/BT2021.pdf")
print(write_paper("jam_bt", Y, meta, R, keys, alts=alts, img=f"img/jam_bt/{Y}/", draft=draft_text("sources/papers/jam_BT2021.pdf"), **JAM))
