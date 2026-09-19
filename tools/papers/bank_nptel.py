import json, os
I = "img/nptel/noc21_bt19/"
TAGS = ["gate_xl", "jam_bt", "gatb"]
Q = [
("w1q2","msq",[2,3],"bio/plant-biology/secondary-metabolites","Which of the following is TRUE about secondary metabolites?",
 ["They are required for growth and confer a selective advantage.","They are not required for growth and do not confer a selective advantage.","They are specialized molecules that can be toxins.","They are specialized molecules that can play a role in defense."],
 "Secondary metabolites are not needed for growth but give a selective advantage; many act as toxins or defence compounds (alkaloids, terpenes, phenolics)."),
("w1q4","mcq",1,"chem/organic-basics/stereochemistry","Which configuration does the given alanine molecule have?",["R","S","Both","Neither"],
 "Priorities: NH₂ > COOH > CH₃ > H. With H on the hashed (back) bond, NH₂ → COOH → CH₃ runs counter-clockwise, so the centre is S (L-alanine).",[I+"w1q4.png"]),
("w1q5","mcq",2,"bio/biomolecules/water-ph-buffers","What is the approximate molarity of pure water at 25 °C?",["1.0 M","0.0 M","55.5 M","Pure water cannot have a molarity"],
 "1 L of water weighs ~1000 g; 1000 / 18.02 g mol⁻¹ ≈ 55.5 mol, so 55.5 M."),
("w1q6","nat",1000,"bio/biomolecules/water-ph-buffers","How many times greater is the H⁺ ion concentration in a solution with pH 3 compared to a solution with pH 6?",None,
 "[H⁺] = 10⁻ᵖᴴ, so 10⁻³ / 10⁻⁶ = 10³ = 1000."),
("w1q7","mcq",0,"bio/cell-biology/organelles","Which of the following are not matched correctly?",["Caffeine – protein","Chromosomes – supra-molecular complex","Lysosome – organelle","Ribosomes – supra-molecular complex"],
 "Caffeine is a small purine alkaloid, not a protein. The other pairs are correct."),
("w1q8","mcq",1,"bio/biomolecules/water-ph-buffers","High ionic mobility of H⁺ ions in proton transfer reactions is due to:",["Small size of H⁺","Movement of H⁺ ions by proton hopping","Movement of H⁺ ions by proton tunneling","Presence of proton motive force"],
 "Protons move through the hydrogen-bonded water network by 'hopping' (Grotthuss mechanism): bonds rearrange rather than one ion diffusing the whole way."),
("w1q9","mcq",1,"chem/organic-basics/stereochemistry","Match the following. (Note: D refers to the notation prescribed by comparing with the configuration of glyceraldehyde.)",
 ["1-(D) 2-(B) 3-(A) 4-(C)","1-(C) 2-(D) 3-(A) 4-(B)","1-(C) 2-(D) 3-(B) 4-(A)","1-(B) 2-(D) 3-(C) 4-(A)"],
 "1-Hexene has a terminal C=C (one carbon carries two H), so it cannot show geometric isomerism (C). Glycine has no chiral centre, so it is achiral (D). Structure 3 has both OH groups inverted relative to D-erythrose, making it L-erythrose, the enantiomer (A). Structure 4 differs at one centre, making it a diastereomer (D-threose type) (B).",[I+"w1q9.png"]),
("w1q10","mcq",3,"bio/biomolecules/nucleic-acids","Identify if each of the statements below are true (T) or false (F) and choose the correct option accordingly:\n\ni. Lipids can store more energy than Carbohydrates per unit mass\n\nii. Cell membrane is made up of only phospholipids\n\niii. If adenine makes up 30% of all the bases in a double-stranded DNA fragment then the percentage of cytosine would be 35%\n\niv. The tertiary structure of Haemoglobin contains 4 polypeptide chains",
 ["i.F; ii.F; iii.T; iv.T","i.T; ii.F; iii.T; iv.F","i.T; ii.T; iii.T; iv.F","i.T; ii.F; iii.F; iv.F"],
 "i: true (~9 vs ~4 kcal/g). ii: false, since membranes also contain proteins, cholesterol and glycolipids. iii: false, because A = T = 30% leaves 40% for G + C, so C = 20%. iv: false, because four chains is quaternary structure."),
("w2q1","mcq",2,"bio/biomolecules/water-ph-buffers","Identify if each of the statements below are TRUE (T) or FALSE (F) and choose the corresponding correct option.\n\nI. The neutral pH of water is independent of temperature\n\nII. The solvation of hydrogen ions is mediated by the hydrogen bond network\n\nIII. The unusual polarity, specific heat capacity and surface tension of water are due to its hydrogen bond network\n\nIV. The ionic product of water is constant",
 ["TTTF","FFTT","FTTT","TTFF"],
 "I is false: Kw rises with temperature, so neutral pH is below 7 at higher temperatures. II and III are true. IV is accepted as true: Kw = 10⁻¹⁴ is constant at a given temperature (25 °C)."),
("w2q2","mcq",3,"chem/equilibrium/acids-bases","The components of poison ivy and poison oak that produce the characteristic itchy rash are catechols substituted with long-chain alkyl groups (pKa ≈ 8). Upon exposure to poison ivy, which of the following is the best course to treat the rash using ingredients present at home?",
 ["Cold water with soap","Cold water with soap and salt","Cold water with soap and lemon juice","Cold water with soap and baking soda"],
 "Baking soda (pH ~8.3) deprotonates part of the catechol (pKa ≈ 8), making it more water-soluble and easier to wash off. Lemon juice would keep it neutral and oily.",[I+"w2q2.png"]),
("w2q3","msq",[1,2],"bio/animal-physiology/respiratory","Which of the following statements are TRUE with respect to the blood buffer system?",
 ["During hypoventilation the concentration of CO₂ decreases and pH decreases","During hypoventilation the concentration of CO₂ increases and pH decreases","During hyperventilation the concentration of CO₂ decreases and pH increases","During hyperventilation the concentration of CO₂ increases and pH increases"],
 "CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Hypoventilation retains CO₂, giving acidosis; hyperventilation blows off CO₂, giving alkalosis."),
("w2q4","mcq",2,"bio/techniques/electrophoresis","Three proteins in a sample were separated using SDS-PAGE. Protein A had a molecular weight of 10 kDa and migrated 15 cm. Protein B had a molecular weight of 100 kDa and migrated 5 cm. Protein C migrated 10 cm. What is the approximate molecular weight (in kDa) of Protein C?",
 ["63.7","50.0","31.6","75.0"],
 "In SDS-PAGE, log(MW) is linear with migration distance. 10 cm is midway, so log MW = (1 + 2)/2 = 1.5 and MW = 10¹·⁵ ≈ 31.6 kDa."),
("w2q5","msq",[0,1],"bio/cell-biology/organelles","Lysosomes are acidic organelles in which molecules are broken down by hydrolytic enzymes. If these enzymes leaked into the cytoplasm of the cell, they could degrade many cellular components, leading to cell death. However, these enzymes have low activities in the cytosol. Why might this be?",
 ["Cytosolic pH is lower than the optimum pH of lysosomal enzymes.","Cytosolic pH is higher than the optimum pH of lysosomal enzymes.","The lysosomal enzymes are inactivated by the cytosolic components.","The concentration of lysosomal enzymes decreases when leaked."],
 "Lysosomal hydrolases work best near pH 5; the cytosol is ~pH 7.2, so they are far from their optimum. The NPTEL key accepts both pH options.",[],
 {"flag":"Source key accepts both A and B, but only B (cytosolic pH higher) is scientifically correct. Consider converting to MCQ with answer B."}),
("w2q6","mcq",1,"bio/cell-biology/protein-targeting","In eukaryotic cells, disulfide bonds are formed in the rough endoplasmic reticulum and the mitochondrial intermembrane space. These bonds are mostly found in secretory proteins, lysosomal proteins, and the exoplasmic domains of membrane proteins. What does this tell us about the regions these proteins are present in?",
 ["They have a neutral pH.","They are oxidizing environments.","They are reducing environments.","They are free of water molecules."],
 "Forming S–S from two –SH groups is an oxidation, so these compartments (and the extracellular space) are oxidising. The cytosol is reducing (glutathione)."),
("w2q7","mcq",3,"bio/biomolecules/water-ph-buffers","What is the ratio of concentrations of acetic acid and acetate required to make a buffer system of pH 5.00? (pKa of acetic acid is 4.76)",
 ["0.240","1.738","0.256","0.575"],
 "pH = pKa + log([A⁻]/[HA]), so [A⁻]/[HA] = 10⁰·²⁴ = 1.738 and [HA]/[A⁻] = 0.575."),
]
GLY = "A 100 mL solution of 0.1 M glycine at pH 1.72 was titrated with 2 M NaOH solution. Given below is a diagram of the titration curve obtained. The key points in the titration are marked I, II and III. For the statement below, identify the appropriate key point.\n\n"
for qid, st, a, sol in [
 ("w2q8","The carboxyl group is fully negatively charged (deprotonated) and the amino group is fully positively charged (protonated).",1,"Point II (0.5 equivalents past pKa₁, pH ≈ 5.97 = pI) is the zwitterion: –COO⁻ and –NH₃⁺."),
 ("w2q9","The average net charge of Glycine is 0.5.",0,"At point I (pH = pKa₁ = 2.34) half the carboxyl groups are deprotonated: the average charge is +1 × ½ + 0 × ½ = +0.5."),
 ("w2q10","Half of the amino groups are ionised.",2,"At point III (pH = pKa₂ = 9.60) the –NH₃⁺ / –NH₂ ratio is 1:1."),
 ("w2q11","This is the worst pH region for buffering power.",1,"Buffering is best at pH = pKa (points I and III) and weakest at the equivalence point II, where the curve is steepest.")]:
    Q.append((qid,"mcq",a,"bio/biomolecules/amino-acids-proteins",GLY+st,["I","II","III"],sol,[I+"w2q8.png"]))
Q.append(("w2q12","mcq",4,"bio/techniques/electrophoresis","Consider the statements:\n\nA. A mixture of hypothetical amino acids A and B (with pK₁s 2.5 and 3.4, and pK₂s 9.5 and 8.6, respectively) can be separated into its components using isoelectric focusing.\n\nB. In SDS-PAGE the protein mobility is determined by both their charge and size.\n\nC. Size exclusion chromatography is preferred for non-globular proteins.\n\nD. Specific activity of an enzyme increases during purification because the activity of the enzyme increases on purification.\n\nWhich are correct?",
 ["A and D","B, C and D","A, B and C","A, C and D","None of the above"],
 "A: pI(A) = (2.5 + 9.5)/2 = 6.0 and pI(B) = (3.4 + 8.6)/2 = 6.0, identical, so IEF cannot separate them. B: SDS masks intrinsic charge, so mobility depends on size only. C: SEC separates by hydrodynamic volume and is not specially suited to non-globular proteins. D: specific activity rises because contaminating protein is removed, not because the enzyme becomes more active. All four are false."))
qs = []
for row in Q:
    qid, typ, ans, tag, stem, opts, sol = row[:7]
    imgs = row[7] if len(row) > 7 else []
    s, c, t = tag.split("/")
    q = {"id": f"nptel-noc21_bt19-{qid}", "subject": s, "chapter": c, "subtopic": t, "exam_tags": TAGS, "type": typ, "stem": stem}
    if opts: q["options"] = opts
    q.update({"answer": ans, "solution": sol, "images": imgs, "reviewed": False})
    if len(row) > 8: q.update(row[8])
    qs.append(q)
doc = {"meta": {"kind": "concept_practice", "source": "NPTEL · Biochemistry (IIT Madras), noc21_bt19 assignments", "source_url": "https://archive.nptel.ac.in/content/storage2/courses/downloads_new/102106087/",
       "license": "CC BY-SA 4.0 (NPTEL). Adapted: string-answer questions omitted; solutions original.",
       "notes": "Weeks 1–2 extracted for pilot; weeks 3–12 downloaded in sources/nptel."}, "questions": qs}
os.makedirs("content/bank/nptel", exist_ok=True)
json.dump(doc, open("content/bank/nptel/noc21_bt19.json", "w"), indent=1, ensure_ascii=False)
print(len(qs))
