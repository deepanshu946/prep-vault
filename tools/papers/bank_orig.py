import json, os
ALL = ["tifr", "gate_xl", "jam_bt", "gatb"]
Q = [
("enzyme-inhibitor","bio/enzymes-bioenergetics/enzyme-inhibition",
 "Initial rates of an enzyme were measured with and without a fixed concentration of compound X.\n\n| [S] (μM) | v, no X (μM/min) | v, with X (μM/min) |\n|---|---|---|\n| 5 | 50 | 33 |\n| 10 | 67 | 50 |\n| 20 | 80 | 67 |\n| 1000 | 100 | 99 |\n\nWhat is the most likely mode of action of X?",
 ["Competitive inhibition: apparent K_m doubles, V_max unchanged","Non-competitive inhibition: V_max halves, K_m unchanged","Uncompetitive inhibition: both V_max and K_m halve","X is an activator"],0,
 "Without X: v = 100·[S]/(5 + [S]), so V_max = 100 and K_m = 5 μM (check: at 5 μM, v = 50). With X: at 1000 μM the rate is back to about 100, so V_max is unchanged. At [S] = 10 μM, v = 50 = V_max/2, so the apparent K_m = 10 μM, doubled. Same V_max with a raised K_m means competitive inhibition."),
("pulse-chase","bio/cell-biology/protein-targeting",
 "Cells secreting a glycoprotein are pulse-labelled with ³⁵S-methionine for 5 min and then chased. In normal cells, label is seen in the ER at 5 min, the Golgi at 20 min and secretory granules at 60 min. In a mutant, label stays in the ER even at 60 min, and the protein carries only high-mannose (endoglycosidase H-sensitive) glycans. Which defect best explains this?",
 ["Loss of COPII-mediated ER-to-Golgi export","Loss of the signal recognition particle","Loss of clathrin-mediated endocytosis","Loss of the lysosomal mannose-6-phosphate receptor"],0,
 "The protein does enter the ER (it is labelled there and glycosylated), so SRP-dependent targeting works. It never gets Golgi (Endo H-resistant) processing, so the block is at exit from the ER, which depends on COPII vesicles. Endocytosis and M6P sorting act later."),
("diffusion-time","phy/thermal/kinetic-theory",
 "A small protein takes about 0.1 s to diffuse 10 μm in the cytoplasm. Roughly how long would it take to diffuse along a 1 mm long axon by diffusion alone?",
 ["10 s","100 s","1000 s","10⁵ s"],2,
 "Diffusion time scales with distance squared ($t \\propto x^2/D$). The distance grows 100×, so time grows 10⁴×: 0.1 s × 10⁴ = 1000 s (~17 min). This is why long axons need motor-driven transport."),
("beer-lambert","bio/techniques/spectroscopy",
 "An NADH-producing reaction is followed at 340 nm in a 1 cm cuvette. The absorbance rises from 0.000 to 0.311 (ε₃₄₀ of NADH = 6220 M⁻¹ cm⁻¹; the substrates do not absorb). How much NADH was formed?",
 ["5 μM","50 μM","500 μM","5 mM"],1,
 "Beer–Lambert: c = A/(εl) = 0.311/6220 = 5.0 × 10⁻⁵ M = 50 μM."),
("epistasis","bio/genetics/gene-interaction",
 "In a signalling pathway controlling flowering, loss-of-function mutant *a* flowers early (constitutively), while loss-of-function mutant *b* never flowers. The *a b* double mutant never flowers. Which pathway is most consistent with these data?",
 ["A inhibits B, and B promotes flowering","B inhibits A, and A promotes flowering","A and B act in parallel pathways","A promotes flowering independently of B"],0,
 "In a linear switch pathway the double mutant shows the phenotype of the downstream gene. Here *a b* looks like *b*, so B is downstream of A. Losing A causes flowering, so A normally represses; losing B blocks flowering, so B promotes it: A ⊣ B → flowering."),
("carrier-freq","bio/genetics/population-genetics",
 "An autosomal recessive disorder affects 1 in 400 newborns in a randomly mating population. Approximately what fraction of the population are unaffected carriers?",
 ["0.25%","5%","9.5%","19%"],2,
 "q² = 1/400, so q = 0.05 and p = 0.95. Carriers = 2pq = 2 × 0.95 × 0.05 = 0.095, about 9.5%, far more than the 0.25% who are affected."),
("kleiber","bio/metabolism/metabolic-regulation",
 "Whole-body metabolic rate scales roughly as M^{3/4} (Kleiber's law). Animal Y is 16 times heavier than animal Z. Compared with Z, the metabolic rate per gram of tissue in Y is about",
 ["16 times higher","2 times higher","the same","half"],3,
 "Total rate ∝ M^{3/4}, so the rate per gram ∝ M^{−1/4}. (16)^{−1/4} = 1/2: each gram of the larger animal burns energy about half as fast."),
("rescue-control","bio/rdna/gene-transfer-therapy",
 "A student finds that knocking out gene *G* with CRISPR stops cells from migrating. Which additional experiment most directly shows that loss of *G* itself, not an off-target mutation, causes the phenotype?",
 ["Show that the knockout cells still divide normally","Re-express a guide-resistant wild-type copy of G in the knockout cells and restore migration","Show that G mRNA is absent in the knockout cells","Knock out a second, unrelated gene and show that migration is unaffected"],1,
 "A rescue experiment tests sufficiency: if putting back G (made immune to the guide RNA) restores migration, the phenotype must come from losing G. Confirming the knockout (C) or adding an unrelated control (D) cannot rule out off-target hits."),
("mark-recapture-bias","bio/ecology/population-ecology",
 "In a mark–recapture study, 100 butterflies are marked and released. Unknown to the researcher, one-third of the marks wash off before the second sample. The second sample of 90 butterflies contains 10 marked individuals. Compared with the true population size, the Lincoln–Petersen estimate will be",
 ["accurate","an underestimate by a factor of about 1.5","an overestimate by a factor of about 1.5","an overestimate by a factor of 3"],2,
 "The estimate is N = (100 × 90)/10 = 900, but only about 67 marked animals were really present, so the true N ≈ (67 × 90)/10 ≈ 600. Lost marks shrink the recapture count, so the population is overestimated about 1.5-fold."),
("od-growth","bio/microbiology/growth-nutrition",
 "An *E. coli* culture in exponential phase has OD₆₀₀ = 0.05 at 10:00 and 0.40 at 11:30. Assuming growth stays exponential, what is the doubling time?",
 ["15 min","30 min","45 min","90 min"],1,
 "0.05 → 0.40 is an 8-fold increase = 2³, so three doublings in 90 min: 30 min each."),
]
qs = [{"id": f"orig-tifr-{k}", "subject": t.split('/')[0], "chapter": t.split('/')[1], "subtopic": t.split('/')[2],
       "exam_tags": [x for x in ALL if not (k == "diffusion-time" and x == "gate_xl")],
       "type": "mcq", "stem": stem, "options": opts, "answer": a, "solution": sol, "images": [], "reviewed": False}
      for k, t, stem, opts, a, sol in Q]
doc = {"meta": {"kind": "original", "source": "Original TIFR-style questions (drafted by Claude)", "source_url": "n/a", "license": "Original content of this site",
       "notes": "Experiment/data-reasoning style; needs human review before publishing."}, "questions": qs}
os.makedirs("content/bank/original", exist_ok=True)
json.dump(doc, open("content/bank/original/tifr_style_01.json", "w"), indent=1, ensure_ascii=False)
print(len(qs))
