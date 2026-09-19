import json, os, re
rows = json.load(open("sources/medmcqa/medmcqa_val.json"))
FIX = {"transpo": "transport", "impoant": "important", "Aspaate": "Aspartate", "Aspaic": "Aspartic", "Ferropoin": "Ferroportin",
       "Baonella": "Bartonella", "Inseion": "Insertion", "shoer": "shorter", "Hydroxyprolinc": "Hydroxyproline"}
def fix(s):
    for a, b in FIX.items(): s = re.sub(rf"\b{a}", b, s)
    return s.strip()
# index in medmcqa_val.json -> (tag, our solution)
PICK = {
 1: ("bio/biomolecules/amino-acids-proteins", "One 2,3-BPG binds in the central cavity of deoxy-Hb, between the β chains. It stabilises the T state and lowers O₂ affinity (right shift)."),
 2: ("bio/biomolecules/vitamins-coenzymes", "Glycogen phosphorylase uses pyridoxal phosphate (vitamin B6); its phosphate group acts as an acid–base catalyst in phosphorolysis."),
 7: ("bio/biomolecules/vitamins-coenzymes", "Humans lack L-gulonolactone oxidase, the last enzyme of ascorbate synthesis, so vitamin C is essential in the diet."),
 13: ("bio/metabolism/lipid-metabolism", "Glucagon (via cAMP/PKA) phosphorylates and activates hormone-sensitive lipase in adipocytes, releasing fatty acids during fasting."),
 16: ("bio/metabolism/nitrogen-metabolism", "The brain lacks a urea cycle. It traps NH₃ on glutamate (glutamine synthetase) and exports glutamine."),
 36: ("bio/molecular-biology/rna-processing", "The 5′ cap is added to RNA polymerase II transcripts (mRNAs, most snRNAs). tRNAs are Pol III transcripts and are not capped."),
 46: ("bio/cell-biology/membranes-transport", "SGLT1 couples glucose uptake to the Na⁺ gradient made by the Na⁺/K⁺-ATPase: secondary active transport."),
 50: ("bio/biomolecules/amino-acids-proteins", "Histidine's imidazole side chain has pKa ≈ 6.0, the closest to physiological pH, so it buffers best."),
 57: ("bio/biomolecules/lipids", "Chylomicrons carry the most triglyceride and the least protein, so they are the largest and least dense lipoproteins."),
 72: ("bio/metabolism/nitrogen-metabolism", "Heme synthesis starts with succinyl-CoA + glycine → δ-aminolevulinate (ALA synthase)."),
 76: ("bio/biomolecules/amino-acids-proteins", "TCA, heat and isoelectric precipitation all precipitate proteins. Titration with reducing sugar is not a precipitation method."),
 105: ("bio/biomolecules/carbohydrates", "Maltose is a disaccharide (glucose-α1,4-glucose); the others are monosaccharides."),
 112: ("bio/molecular-biology/translation", "The Shine–Dalgarno sequence pairs with the 3′ end of 16S rRNA, positioning the start codon on the prokaryotic ribosome."),
 124: ("bio/cell-biology/chromatin", "Histones are rich in lysine and arginine; their positive charge binds DNA phosphates to form nucleosomes."),
 126: ("bio/molecular-biology/epigenetics-rnai", "CpG islands near promoters are the main targets of cytosine methylation, which silences genes."),
 127: ("bio/biomolecules/amino-acids-proteins", "Arginine's guanidinium group (pKa ≈ 12.5) is protonated at pH 7.4, giving a positive charge."),
 129: ("bio/metabolism/tca", "Succinyl-CoA synthetase forms GTP (in some tissues ATP) by substrate-level phosphorylation."),
 133: ("bio/metabolism/glycolysis-gluconeogenesis", "Pyruvate dehydrogenase is irreversible and both acetyl-CoA carbons are lost in the TCA cycle, so acetyl-CoA gives no net glucose."),
 137: ("bio/biomolecules/vitamins-coenzymes", "Coenzyme A contains pantothenic acid (vitamin B5)."),
 143: ("bio/metabolism/glycolysis-gluconeogenesis", "Phosphoglucomutase interconverts glucose-1-P and glucose-6-P in both glycogen synthesis and breakdown."),
 146: ("bio/cell-signalling/signal-transduction", "NO activates soluble guanylyl cyclase. cGMP then activates PKG, causing smooth-muscle relaxation."),
 148: ("bio/metabolism/tca", "Pyruvate carboxylase replenishes oxaloacetate: the classic anaplerotic reaction."),
 152: ("bio/biomolecules/amino-acids-proteins", "Phenylalanine, tryptophan and lysine are all essential. Asparagine, glycine and glutamine are not."),
 159: ("bio/molecular-biology/replication", "Klenow fragment is DNA Pol I without the N-terminal 5′→3′ exonuclease domain; it keeps polymerase and 3′→5′ proofreading activity."),
 199: ("bio/metabolism/glycolysis-gluconeogenesis", "Phosphoglucose isomerase converts an aldose (G6P) to a ketose (F6P): isomerisation."),
 200: ("bio/molecular-biology/epigenetics-rnai", "RNAi degrades or blocks the mRNA, reducing expression without altering the gene: a knock-down, not a knock-out."),
 205: ("bio/molecular-biology/translation", "Translation needs ribosomes (peptidyl transferase) and aminoacyl-tRNA synthetases. RNA polymerase acts in transcription."),
 217: ("bio/metabolism/lipid-metabolism", "The last thiolysis of an odd-chain fatty acid releases propionyl-CoA (3C), which is converted to succinyl-CoA."),
 218: ("bio/enzymes-bioenergetics/enzyme-catalysis", "Enzymes stabilise the transition state, lowering activation energy; they do not change ΔG or the equilibrium."),
 219: ("bio/biomolecules/lipids", "Oleic acid (18:1) has its double bond 9 carbons from the methyl (ω) end: ω-9. Linoleic is ω-6, linolenic ω-3."),
 237: ("bio/biomolecules/vitamins-coenzymes", "γ-Carboxylation of glutamate uses vitamin K. The other three carboxylations are biotin-dependent."),
 250: ("bio/rdna/pcr", "Dideoxynucleotides terminate chains and are used in Sanger sequencing, not PCR."),
 252: ("bio/molecular-biology/translation", "The 5′ cap is bound by eIF4E, recruiting the 40S subunit for cap-dependent initiation."),
 263: ("bio/techniques/flow-cytometry", "Forward scatter is roughly proportional to cell size. Side scatter reports granularity and internal complexity."),
 267: ("bio/molecular-biology/rna-processing", "Capping, splicing and polyadenylation are mRNA processing steps. Glycosylation is a protein modification."),
 289: ("bio/metabolism/glycolysis-gluconeogenesis", "Glycogen phosphorolysis gives glucose-1-P without spending ATP at hexokinase, so the net anaerobic yield is 3 ATP per glucose unit."),
 305: ("bio/molecular-biology/translation", "UGA (normally stop) encodes selenocysteine when a SECIS element is present in the mRNA."),
 306: ("bio/rdna/mutagenesis-editing", "Cas9 makes a double-strand break that is most often repaired by error-prone non-homologous end joining, creating indels (HDR is used when a template is supplied)."),
 312: ("bio/rdna/restriction-enzymes", "Type II restriction sites are palindromes: AAGCTT (HindIII) reads the same 5′→3′ on both strands."),
 323: ("bio/enzymes-bioenergetics/atp", "Creatine kinase transfers phosphate from creatine phosphate to ADP in one step, the fastest ATP buffer at the onset of exercise."),
 327: ("bio/metabolism/nitrogen-metabolism", "Phenylalanine hydroxylase converts phenylalanine to tyrosine (defective in PKU)."),
 328: ("bio/techniques/electrophoresis", "Glu→Val removes a negative charge, so at alkaline pH HbS moves more slowly towards the anode than HbA."),
 22: ("bio/microbiology/methods-sterilization", "Nucleic acids absorb UV maximally at ~260 nm, forming pyrimidine dimers; this is why UV kills microbes."),
 41: ("bio/immunology/innate", "IL-8 (CXCL8) is a chemokine that attracts neutrophils."),
 49: ("bio/microbiology/methods-sterilization", "Dry heat needs 160 °C for about 2 h versus 121 °C for about 15 min in an autoclave, so it is slow."),
 103: ("bio/immunology/tolerance-disorders", "A local skin challenge in an animal with high circulating antibody forms immune complexes in vessel walls: the Arthus reaction (type III hypersensitivity)."),
 121: ("bio/microbiology/taxonomy-diversity", "Staphylococci divide in several planes, forming grape-like clusters (Greek *staphyle* = bunch of grapes)."),
 131: ("bio/microbiology/growth-nutrition", "Campylobacter needs reduced O₂ (about 5%) and increased CO₂: a microaerophile."),
 183: ("bio/microbiology/pathogenesis", "Coagulase converts fibrinogen to fibrin, clotting plasma; this is the key marker of *S. aureus*."),
 212: ("bio/microbiology/methods-sterilization", "Dry heat kills by oxidising cell constituents; moist heat kills by coagulating proteins."),
 276: ("bio/techniques/microscopy", "Phase-contrast turns differences in refractive index (phase shifts) into differences in brightness, letting unstained cells be seen."),
 283: ("bio/microbiology/methods-sterilization", "Sterilisation removes all life, including resistant bacterial spores; disinfection does not."),
 290: ("bio/immunology/antibodies", "Papain cleaves above the hinge, giving 2 Fab fragments and 1 Fc. Pepsin gives one F(ab′)₂."),
 308: ("bio/microbiology/virology", "Cytopathic effect is the visible damage viruses cause to cultured cells (rounding, syncytia, inclusions)."),
 174: ("bio/immunology/lymphoid-organs-cells", "γδ T cells mostly lack CD4/CD8, recognise non-peptide antigens without MHC, and act early at epithelial barriers."),
}
qs = []
for i, (tag, sol) in PICK.items():
    r = rows[i]
    s, c, t = tag.split("/")
    qs.append({"id": f"medmcqa-{r['id']}", "subject": s, "chapter": c, "subtopic": t, "exam_tags": ["gate_xl", "jam_bt", "gatb", "tifr"] if c in ("biomolecules","metabolism","molecular-biology","immunology","microbiology") else ["gate_xl", "jam_bt", "gatb"],
               "type": "mcq", "stem": fix(r["question"]), "options": [fix(r[k]) for k in ("opa", "opb", "opc", "opd")],
               "answer": r["cop"], "solution": sol, "images": [], "reviewed": False})
doc = {"meta": {"kind": "concept_practice", "source": "MedMCQA (AIIMS / NEET-PG style questions), validation split",
       "source_url": "https://huggingface.co/datasets/openlifescienceai/medmcqa", "license": "Apache 2.0. Curated: clinical items dropped, text artefacts fixed, solutions original.",
       "notes": "Pilot: 57 of 196 Biochemistry/Microbiology single-answer rows kept. Source keys are noisy; every kept item's answer was checked."}, "questions": qs}
os.makedirs("content/bank/medmcqa", exist_ok=True)
json.dump(doc, open("content/bank/medmcqa/biochem_micro_val.json", "w"), indent=1, ensure_ascii=False)
print(len(qs))
for q in qs[:3]: print(q["stem"], q["options"], q["answer"])
