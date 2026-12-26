// GATE XL Zoology Ch 06: Animal Anatomy & Physiology
// Build and lint: node tools/notes/build_sheet.mjs bio/animal-physiology --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-animal-physiology.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Comprehensive organ-system physiology for GATE XL (Zoology): digestive enzymes & absorption, cardiac cycle & ECG, lung volumes & Bohr/Haldane shifts, nephron countercurrent & GFR, action potentials & autonomic control, sliding-filament contraction, endocrine negative-feedback axes, and human reproduction.',
  refs: ['GATE XL · Section XL4 (Zoology) — Animal Anatomy & Physiology', 'NCERT XI–XII · Human Physiology & Reproduction'],
  scope: 'digestive · circulatory · respiratory · excretory · nervous · muscular-skeletal · endocrine · reproductive.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (29 PYQs · 2016–2026)'],
  ['Top Subtopics', 'Endocrine 31% · Respiratory 17% · Excretory 17%'],
  ['Format', '24 MCQ · 3 NAT · 2 MSQ'],
  ['Exam', 'GATE XL · Section XL4 (Zoology)'],
])}
${MAP('Big-Picture Organ-System Concept Map', G.conceptMap, 'Homeostasis links nutrient absorption, gas transport, renal clearance, neural/muscular output, and endocrine feedback.')}

${h3(1, 'Digestive System — Enzymes, Secretions & Absorption')}
${C(r`<p>Digestion breaks macromolecules into absorbable monomers via <b>enzymatic hydrolysis</b> across the mouth, stomach, and small intestine, while the large intestine reabsorbs water and electrolytes and hosts vitamin K/B₁₂–producing flora.</p>`)}
${T('Major Digestive Enzymes, Source, Site & Products',
  ['Region', 'Key Enzymes / Secretions', 'Substrate → Product', 'Regulation / Notes'],
  [
    ['<b>Mouth</b>', 'Salivary amylase (ptyalin), lysozyme', 'Starch → Maltose + dextrins', 'pH 6.8; moistens bolus'],
    ['<b>Stomach</b>', 'HCl (parietal), Pepsinogen (chief), Intrinsic factor', 'Proteins → Peptones/proteoses', 'pH 1.5–2.0; IF needed for B₁₂'],
    ['<b>Pancreas</b>', 'Trypsinogen, Chymotrypsinogen, Lipase, Amylase, Nucleases', 'Proteins, TAGs, Starch, DNA/RNA', 'CCK stimulates enzyme release; Secretin → HCO₃⁻'],
    ['<b>Bile (Liver)</b>', 'Bile salts (no enzymes)', 'Large fat globules → Emulsified micelles', 'Stored in gall bladder; amphipathic'],
    ['<b>Brush border</b>', 'Enterokinase, Maltase, Lactase, Sucrase, Dipeptidases', 'Oligomers → Monosaccharides, AA', 'Enterokinase activates trypsinogen → trypsin'],
  ],
)}
${bento(
  span(6, F('GI Hormones & Primary Actions', r`$\text{Gastrin}\to\uparrow\text{HCl}\quad|\quad \text{Secretin}\to\uparrow\text{HCO}_3^-$<br>$\text{CCK}\to\uparrow\text{bile \& pancreatic enzymes}$`, r`GIP / GLP-1 inhibit gastric emptying & boost insulin`)),
  span(6, F('Nutrient Absorption Pathways', r`$\text{Glucose/Galactose: } \text{SGLT1 (Na}^+\text{-cotransport)}$<br>$\text{Fructose: } \text{GLUT5 (facilitated)}$`, r`long-chain FAs → chylomicrons → lacteals (lymph)`)),
)}
${grid(2,
  DEF('Ruminant & Herbivore Adaptations', r`Symbiotic bacteria and protozoa in the <b>rumen</b> (cattle) or <b>caecum</b> (rabbits/horses) secrete <b>cellulase</b> to ferment cellulose into volatile fatty acids (VFAs: acetate, propionate, butyrate).`),
  box('trap', 'Trap — Bile Contains No Enzymes', r`<p>Bile salts emulsify lipids mechanically to increase surface area for pancreatic lipase; bile contains zero hydrolytic enzymes. Deficiency of intrinsic factor causes <b>pernicious anaemia</b> (B₁₂ malabsorption).</p>`),
)}

<!--pb-->
${h3(2, 'Circulatory System — Heart, Conduction, ECG & Cardiac Output')}
${C(r`<p>Mammals and birds possess a <b>4-chambered heart</b> with complete double circulation: right heart pumps deoxygenated blood to the lungs (low pressure), while the left heart pumps oxygenated blood to the systemic aorta (high pressure).</p>`)}
${MAP('Heart Conduction System & ECG Waveform', G.heartWiggers, 'The SA node sets the pacemaker rhythm; AV nodal delay lets atria finish emptying before ventricular systole.')}
${bento(
  span(6, F('Cardiac Output & Mean Arterial Pressure', r`$\text{CO} = \text{HR} \times \text{SV}\quad (\approx 70\times 70 = 4.9\text{ L/min})$<br>$\text{SV} = \text{EDV} - \text{ESV},\qquad \text{EF} = \text{SV}/\text{EDV}$`, r`normal EF $\approx 55\text{–}70\%$ ($\text{EDV}\approx 120\text{ mL},\ \text{ESV}\approx 50\text{ mL}$)`)),
  span(6, F('Blood Pressure & Poiseuille Resistance', r`$\text{MAP} = \text{DP} + \tfrac{1}{3}(\text{SP}-\text{DP}) = \text{CO}\times \text{TPR}$<br>$R = \dfrac{8\eta L}{\pi r^4}$`, r`halving arteriole radius increases resistance $16\times$`)),
)}
${T('Cardiac Cycle Events, Valve Status & Heart Sounds',
  ['Phase', 'ECG Wave', 'AV Valves', 'Semilunar Valves', 'Key Event / Sound'],
  [
    ['Atrial systole', 'P wave', 'Open', 'Closed', 'Last ~20% ventricular filling (EDV)'],
    ['Isovolumetric contraction', 'QRS complex', '<b>Shut → S1 (Lub)</b>', 'Closed', 'Ventricular pressure rises sharply'],
    ['Ventricular ejection', 'ST segment', 'Closed', 'Open', 'Blood pumped into aorta & pulmonary trunk'],
    ['Isovolumetric relaxation', 'T wave', 'Closed', '<b>Shut → S2 (Dub)</b>', 'Ventricular repolarization; pressure drops'],
    ['Passive filling', 'T–P interval', 'Open', 'Closed', '80% of filling occurs passively'],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Countercurrent Retes (PYQ 2026)', r`<p><b>Retia mirabilia</b> (outgoing arteries intertwined with returning veins) in seal flippers, whale flukes, and tuna muscles act as <b>countercurrent heat exchangers</b>, conserving core body heat in cold water.</p>`),
  box('trap', 'Trap — Frank–Starling vs Laplace', r`<p><b>Frank–Starling law:</b> increased venous return (↑EDV/preload) stretches sarcomeres and increases stroke volume. <b>Double-walled LV</b> is ~3× thicker than RV to overcome high systemic resistance.</p>`),
)}

<!--pb-->
${h3(3, 'Respiratory System — Spirometry, Gas Transport & Bohr–Haldane')}
${C(r`<p>Pulmonary ventilation moves air down pressure gradients generated by the <b>diaphragm</b> and <b>external intercostals</b> (Boyle's law: $P_1V_1=P_2V_2$). Gas exchange across the alveolar–capillary membrane obeys <b>Fick's law of diffusion</b>.</p>`)}
${MAP('Hemoglobin–O₂ Dissociation, Bohr Shift & Fetal HbF', G.o2Dissociation, 'Cooperative binding of O₂ to the 4 heme subunits of HbA gives a sigmoidal curve (Hill coefficient n ≈ 2.8), enabling high loading in lungs and sharp unloading in tissues.')}
${bento(
  span(6, F('Lung Capacities (Classic GATE NAT)', r`$\text{VC} = \text{TV} + \text{IRV} + \text{ERV}$<br>$\text{IC} = \text{TV} + \text{IRV},\qquad \text{FRC} = \text{ERV} + \text{RV}$`, r`$\text{TLC} = \text{VC} + \text{RV} = \text{IC} + \text{FRC}$`)),
  span(6, F('Alveolar Ventilation & CO₂ Transport', r`$\dot{V}_A = (\text{TV} - V_D) \times f$<br>$\text{CO}_2:\ 70\%\ \text{HCO}_3^- \mid 23\%\ \text{carbamino} \mid 7\%\ \text{dissolved}$`, r`carbonic anhydrase inside RBCs drives $\text{CO}_2+\text{H}_2\text{O}\rightleftharpoons\text{H}_2\text{CO}_3$`)),
)}
${MATRIX('Factors Shifting the Hb–O₂ Dissociation Curve',
  ['Direction', 'Triggers / Physiological State', 'Effect on $P_{50}$ & O₂ Affinity', 'Where It Helps'],
  [
    ['<b>Right shift (Bohr)</b>', '↑$P_{\text{CO}_2}$, ↑H⁺ (↓pH), ↑2,3-BPG, ↑Temp', '↑$P_{50}$, <b>↓O₂ affinity</b> (releases O₂)', 'Active skeletal muscle, high altitude'],
    ['<b>Left shift</b>', '↓$P_{\text{CO}_2}$, ↓H⁺ (↑pH), ↓2,3-BPG, ↓Temp, CO, <b>HbF</b>', '↓$P_{50}$, <b>↑O₂ affinity</b> (holds O₂)', 'Lungs; fetal placenta extracting O₂ from HbA'],
    ['<b>Haldane effect</b>', 'O₂ binding to Hb in pulmonary capillaries', 'Promotes <b>CO₂ & H⁺ unloading</b>', 'Lungs (facilitates exhalation of CO₂)'],
  ],
)}
${grid(2,
  DEF('Surfactant & Pneumocytes', r`<b>Type I pneumocytes</b> form the thin alveolar barrier for gas diffusion; <b>Type II pneumocytes</b> secrete <b>dipalmitoyl phosphatidylcholine (surfactant)</b>, lowering surface tension to prevent alveolar collapse (atelectasis).`),
  box('trap', 'Trap — Residual Volume (RV)', r`<p><b>RV</b> (~1100–1200 mL) cannot be measured by simple spirometry because it remains in the lungs after maximal expiration; thus <b>FRC</b> and <b>TLC</b> also require helium dilution or plethysmography.</p>`),
)}

<!--pb-->
${h3(4, 'Excretory System — Nephron, GFR, Clearance & Countercurrent')}
${C(r`<p>The kidney filters ~180 L/day of plasma across glomerular capillaries, then selectively reabsorbs ~99% of water and essential solutes while secreting wastes. Nephrons also regulate blood pressure via the <b>renin–angiotensin–aldosterone system (RAAS)</b>.</p>`)}
${MAP('Nephron Segments & Countercurrent Multiplier', G.nephronCountercurrent, 'The thick ascending limb actively pumps NaCl out without water (NKCC2), establishing the corticomedullary osmotic gradient (300 → 1200 mOsm/L).')}
${bento(
  span(6, F('Net Filtration Pressure (NFP) & GFR', r`$\text{NFP} = P_{\text{GC}} - (P_{\text{BC}} + \pi_{\text{GC}})$<br>$\text{GFR} \approx 125\text{ mL/min}\ (180\text{ L/day})$`, r`typical values: $55 - (15 + 30) = 10\text{ mmHg}$`)),
  span(6, F('Renal Clearance ($C$)', r`$C_x = \dfrac{U_x \cdot V}{P_x}\quad (\text{mL/min})$`, r`<b>Inulin</b>: $C=\text{GFR}$ | <b>Glucose</b>: $C=0$ (healthy) | <b>PAH</b>: $C\approx\text{RPF}$`)),
)}
${T('Nitrogenous Waste Excretion & Hormonal Regulation',
  ['Feature / Hormone', 'Mechanism / Primary Site', 'Physiological Outcome'],
  [
    ['<b>Ammonotelism</b>', 'Bony fishes, aquatic amphibians', 'Most toxic, highest water loss (NH₃)'],
    ['<b>Ureotelism</b>', 'Mammals, adult amphibians, sharks', 'Moderate toxicity, urea cycle in liver'],
    ['<b>Uricotelism</b>', 'Birds, reptiles, insects', 'Least toxic, paste/pellet, conserves water'],
    ['<b>ADH (Vasopressin)</b>', 'Collecting duct (V₂ receptor → AQP2)', '↑Water reabsorption → concentrated urine'],
    ['<b>Aldosterone</b>', 'DCT & cortical collecting duct (ENaC)', '↑Na⁺ & H₂O retention, ↑K⁺/H⁺ secretion'],
    ['<b>ANP (Atrial)</b>', 'Atria (stretch); opposes RAAS', '↑GFR, ↑Na⁺/H₂O excretion (↓BP)'],
  ],
)}
${grid(2,
  NCERT(r`<p><b>Healthy urinary glucose = 0 mg/dL (PYQ 2024):</b> at normal blood glucose (100 mg/dL), SGLT2/SGLT1 in the PCT completely reabsorb filtered glucose. Glycosuria appears only above the renal threshold (~180 mg/dL).</p>`),
  box('trap', 'Trap — Sweat Glands & Thermoregulation', r`<p>Human <b>eccrine sweat glands</b> secrete hypotonic fluid primarily for <b>evaporative cooling</b> (thermoregulation), not as a major route for nitrogenous waste excretion.</p>`),
)}

<!--pb-->
${h3(5, 'Nervous System — Action Potential, Synapse, ANS & Sensory')}
${C(r`<p>Neurons transmit information as <b>all-or-none action potentials</b> along axons and integrate excitatory (<b>EPSP</b>) and inhibitory (<b>IPSP</b>) signals at synapses. Resting membrane potential ($V_m \approx -70\text{ mV}$) is maintained by the <b>Na⁺/K⁺-ATPase</b> (3 Na⁺ out : 2 K⁺ in) and K⁺ leak channels.</p>`)}
${MAP('Action Potential vs Sub-Threshold Graded EPSP', G.synapseAction, 'Once depolarization crosses threshold (−55 mV), voltage-gated Na⁺ channels open rapidly (positive feedback), driving Vm toward +30 mV before K⁺ efflux repolarizes the membrane.')}
${bento(
  span(6, F('Nernst & Goldman Equations', r`$E_{\text{ion}} = \dfrac{61.5}{z}\log_{10}\!\dfrac{[\text{ion}]_o}{[\text{ion}]_i}\quad (\text{at } 37^\circ\text{C})$`, r`typical: $E_{\text{K}^+}\approx -90\text{ mV}$, $E_{\text{Na}^+}\approx +60\text{ mV}$, $E_{\text{Cl}^-}\approx -70\text{ mV}$`)),
  span(6, F('Chemical Synapse Sequence', r`$\text{AP}\to\text{Ca}^{2+}\to\text{SNARE}\to\text{ACh}$`, r`ACh binds nicotinic AChR (Na⁺ influx → EPSP); AChE degrades ACh`)),
)}
${MATRIX('Autonomic Nervous System: Sympathetic vs Parasympathetic',
  ['Organ / Feature', 'Sympathetic (Fight-or-Flight)', 'Parasympathetic (Rest-and-Digest)'],
  [
    ['<b>Origin / Ganglia</b>', 'Thoracolumbar (T1–L2); chain ganglia', 'Craniosacral (CN III, VII, IX, X; S2–S4); near organ'],
    ['<b>Postganglionic NT</b>', 'Norepinephrine (adrenergic); ACh on sweat', 'Acetylcholine (muscarinic)'],
    ['<b>Heart / Airways</b>', '↑HR, ↑contractility (β₁); bronchodilation (β₂)', '↓HR (M₂); bronchoconstriction'],
    ['<b>Pupil / GI</b>', 'Pupil dilation (mydriasis); ↓GI motility', 'Pupil constriction (miosis); ↑GI motility'],
  ],
)}
${grid(2,
  DEF('Glial Cells & Sensory Receptors (PYQ 2022)', r`<b>Microglia</b>: resident brain macrophages (phagocytosis). <b>Oligodendrocytes</b> (CNS) / <b>Schwann cells</b> (PNS): myelin sheath for saltatory conduction. <b>Retinal ON-bipolar cells</b>: visual transduction (depolarize to light).`),
  box('trap', 'Trap — Absolute vs Relative Refractory Period', r`<p>During the <b>absolute refractory period</b>, voltage-gated Na⁺ channels are inactivated, so <i>no</i> stimulus can fire a second AP. During the <b>relative refractory period</b> (hyperpolarization), only a suprathreshold stimulus succeeds.</p>`),
)}

<!--pb-->
${h3(6, 'Muscular & Skeletal System — Sliding Filament Model')}
${C(r`<p>Skeletal muscle contraction is driven by ATP-dependent cycling of <b>myosin cross-bridges</b> pulling thin <b>actin</b> filaments toward the M-line. The functional contractile unit between two consecutive Z-discs is the <b>sarcomere</b>.</p>`)}
${MAP('Sarcomere Structure & Band Changes During Contraction', G.sarcomereSliding, 'Thick (myosin) and thin (actin) filaments do NOT shorten; they slide past each other, narrowing the I-band and H-zone while the A-band stays constant.')}
${STEPS('Excitation–Contraction Coupling & Cross-Bridge Cycle', [
  r`<b>NMJ:</b> ACh triggers muscle AP → travels down <b>T-tubules</b> → opens <b>RyR</b> channels on sarcoplasmic reticulum (SR) → releases <b>Ca²⁺</b>.`,
  r`<b>Troponin binding:</b> Ca²⁺ binds <b>troponin-C</b> → shifts <b>tropomyosin</b> off actin's myosin-binding sites.`,
  r`<b>Power stroke:</b> Myosin–ADP–Pi binds actin → Pi & ADP released → myosin pivots, pulling actin inward.`,
  r`<b>Detachment & reset:</b> New <b>ATP binds myosin</b> → head detaches (no ATP = <b>rigor mortis</b>) → ATP hydrolysis re-cocks the head.`,
  r`<b>Relaxation:</b> <b>SERCA pump</b> actively returns Ca²⁺ into SR using ATP → tropomyosin re-covers binding sites.`,
])}
${T('Muscle Fiber Types Comparison',
  ['Property', 'Type I (Slow Oxidative)', 'Type IIa (Fast Oxidative)', 'Type IIb / IIx (Fast Glycolytic)'],
  [
    ['<b>Color / Myoglobin</b>', 'Red (high myoglobin)', 'Pink–red (moderate)', 'White (low myoglobin)'],
    ['<b>ATP Source</b>', 'Aerobic (many mitochondria)', 'Aerobic + glycolytic', 'Anaerobic glycolysis'],
    ['<b>Fatigue Resistance</b>', 'Very high (posture, marathon)', 'Moderate–high', 'Low (sprints, power bursts)'],
  ],
)}

<!--pb-->
${h3(7, 'Endocrine System — Highest Weightage (31% of PYQs)')}
${C(r`<p>Hormones act as long-distance chemical messengers via either <b>membrane receptors</b> (peptides & catecholamines → cAMP/IP₃ second messengers) or <b>intracellular nuclear receptors</b> (steroids & thyroid hormones → direct transcription regulation).</p>`)}
${MAP('Hypothalamus–Pituitary–Target Negative Feedback Axes', G.endocrineAxes, 'Long-loop negative feedback from target-gland hormones (T₃/T₄, cortisol, sex steroids) inhibits both the hypothalamus and anterior pituitary to maintain homeostasis.')}
${T('Chemical Classification, Source & Action of Key Hormones (PYQ Hot-Zone)',
  ['Class', 'Representative Hormones', 'Receptor / Signaling', 'Source & Primary Action'],
  [
    ['<b>Peptide / Protein</b>', 'Insulin, Glucagon, PTH, Calcitonin, GH, PRL, FSH, LH, TSH, ACTH, ADH, Oxytocin', 'Membrane GPCR / RTK (cAMP, IP₃/DAG)', 'Anterior/posterior pit., pancreas, parathyroid, thyroid C-cells'],
    ['<b>Steroid (Cholesterol)</b>', 'Cortisol, Aldosterone, Estrogen, Progesterone, Testosterone (precursor: <b>pregnenolone</b>)', 'Intracellular / nuclear (gene expression)', 'Adrenal cortex, ovary, testis, placenta'],
    ['<b>Tyrosine derivative</b>', '<b>T₃ / T₄</b> (requires <b>iodine</b>), Epinephrine, Norepinephrine', 'T₃/T₄: nuclear; Epi/NE: β/α-GPCR', 'Thyroid follicles (BMR); adrenal medulla (heart/BP)'],
    ['<b>Tryptophan derivative</b>', '<b>Melatonin</b>', 'Membrane MT₁/MT₂ GPCR', 'Pineal gland (circadian rhythm)'],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Calcium & Glucose Pairs', r`<p><b>Glucose:</b> Insulin (β-cells, ↓blood glucose, GLUT4) vs Glucagon (α-cells, ↑blood glucose).<br><b>Ca²⁺:</b> PTH (↑blood Ca²⁺) vs Calcitonin (thyroid C-cells, ↓blood Ca²⁺, bone deposition).</p>`),
  box('trap', 'Trap — Posterior Pituitary Hormones', r`<p><b>ADH</b> and <b>oxytocin</b> are <i>synthesized</i> in the hypothalamus (supraoptic & paraventricular nuclei) and merely <i>stored/released</i> by the posterior pituitary (neurohypophysis).</p>`),
)}

<!--pb-->
${h3(8, 'Reproductive System — Gametogenesis & Menstrual Cycle')}
${C(r`<p>Human reproduction is governed by the <b>HPG axis</b>: pulsatile hypothalamic <b>GnRH</b> drives anterior pituitary <b>LH</b> and <b>FSH</b>, which control gametogenesis and sex-steroid synthesis in the gonads.</p>`)}
${MAP('28-Day Menstrual Cycle Hormone Profile', G.menstrualCycle, 'High estrogen late in the follicular phase switches from negative to positive feedback, triggering the mid-cycle LH surge that induces ovulation around day 14.')}
${bento(
  span(6, F('Male Gonadal Cells (HPG Axis)', r`$\text{LH}\to\text{Leydig cells}\to\text{Testosterone}$<br>$\text{FSH}\to\text{Sertoli cells}\to\text{ABP + Inhibin}$`, r`Sertoli cells also form the blood–testis barrier`)),
  span(6, F('Female Ovarian Cells (Two-Cell Theory)', r`$\text{LH}\to\text{Theca cells}\to\text{Androgens}$<br>$\text{FSH}\to\text{Granulosa cells}\to\text{Estrogen (aromatase)}$`, r`corpus luteum secretes <b>progesterone</b> (sustained by hCG if pregnant)`)),
)}
${T('Spermatogenesis vs Oogenesis',
  ['Feature', 'Spermatogenesis', 'Oogenesis'],
  [
    ['<b>Onset & Completion</b>', 'Starts at puberty; continuous', 'Starts in fetus (arrested Prophase I); completes after fertilization'],
    ['<b>Meiotic Output</b>', '4 haploid spermatids per 1° spermatocyte', '1 haploid ovum + 2–3 polar bodies per 1° oocyte'],
    ['<b>Post-fertilization</b>', 'Acrosome reaction + cortical reaction prevent polyspermy', 'Zygote → morula → blastocyst (implants day 6–7)'],
  ],
)}

<!--pb-->
${h3(9, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Spirometry NAT (GATE XL 2024)', r`<p>Given $\text{RV}=900\text{ mL}$, $\text{ERV}=800\text{ mL}$, $\text{TV}=200\text{ mL}$, and $\text{TLC}=5500\text{ mL}$. Find $\text{IRV}$.</p><p><b>Solution:</b> $\text{TLC}=\text{RV}+\text{ERV}+\text{TV}+\text{IRV}$.<br>$5500 = 900+800+200+\text{IRV} = 1900+\text{IRV}$.</p>`, r`Answer: $\text{IRV} = \mathbf{3600\text{ mL}}$`),
  ex('Example 2 · Vital Capacity NAT (GATE XL 2022)', r`<p>If $\text{VC}=4900\text{ mL}$, $\text{TV}=500\text{ mL}$, and $\text{IRV}=3300\text{ mL}$, find $\text{ERV}$.</p><p><b>Solution:</b> $\text{VC}=\text{TV}+\text{IRV}+\text{ERV}$.<br>$4900 = 500+3300+\text{ERV} = 3800+\text{ERV}$.</p>`, r`Answer: $\text{ERV} = \mathbf{1100\text{ mL}}$`),
)}
${grid(2,
  ex('Example 3 · Cardiac Output & EF', r`<p>A resting adult has $\text{HR}=72\text{ beats/min}$, $\text{EDV}=125\text{ mL}$, and $\text{ESV}=50\text{ mL}$. Calculate $\text{SV}$, $\text{CO}$, and $\text{EF}$.</p><p><b>Solution:</b> $\text{SV}=\text{EDV}-\text{ESV}=125-50=75\text{ mL}$.<br>$\text{CO}=\text{HR}\times\text{SV}=72\times 75=5400\text{ mL/min}=5.4\text{ L/min}$.<br>$\text{EF}=75/125=0.60=60\%$.</p>`, r`Answer: $\text{SV}=75\text{ mL},\ \text{CO}=\mathbf{5.4\text{ L/min}},\ \text{EF}=\mathbf{60\%}$`),
  ex('Example 4 · GFR & Renal Clearance', r`<p>Plasma inulin concentration $P=0.2\text{ mg/mL}$, urine inulin $U=25\text{ mg/mL}$, urine flow rate $V=1.0\text{ mL/min}$. Find GFR.</p><p><b>Solution:</b> Since inulin is freely filtered and neither reabsorbed nor secreted, $\text{GFR}=C_{\text{inulin}}=\dfrac{U\cdot V}{P}=\dfrac{25\times 1.0}{0.2}$.</p>`, r`Answer: $\text{GFR} = \mathbf{125\text{ mL/min}}$`),
)}
${grid(2,
  ex('Example 5 · Bohr Shift & $P_{50}$', r`<p>During intense exercise, tissue pH falls from $7.4$ to $7.2$ and $P_{\text{CO}_2}$ rises. How do $P_{50}$ and O₂ affinity of adult HbA change?</p><p><b>Solution:</b> ↑H⁺ and ↑$P_{\text{CO}_2}$ stabilize the deoxy (T) state of HbA, shifting the curve to the <b>right</b> (Bohr effect). A higher $P_{\text{O}_2}$ is needed for 50% saturation, so $P_{50}$ <b>increases</b> and O₂ affinity <b>decreases</b>, unloading more O₂ to working muscle.</p>`, r`Answer: <b>Right shift; ↑$P_{50}$; ↓O₂ affinity</b>`),
  ex('Example 6 · Sarcomere Band Changes', r`<p>A skeletal muscle sarcomere contracts from $2.6\ \mu\text{m}$ to $2.0\ \mu\text{m}$. If the thick filament (A-band) is $1.6\ \mu\text{m}$, how do the A-band, I-band, and H-zone change?</p><p><b>Solution:</b> Filaments slide without changing length: <b>A-band</b> stays constant at $1.6\ \mu\text{m}$. Total I-band shrinks by $0.6\ \mu\text{m}$ (from $1.0\ \mu\text{m}$ to $0.4\ \mu\text{m}$), and the <b>H-zone narrows</b> (eventually vanishing).</p>`, r`Answer: <b>A-band constant; I-band &amp; H-zone shorten</b>`),
)}

${h3(10, 'Last-Minute High-Yield Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`<b>Endocrine (31% of PYQs):</b> know chemical class (peptide vs steroid vs tyrosine/tryptophan derivative), iodine requirement for T₄, pregnenolone as steroid precursor, melatonin from pineal, and granulosa = estrogen / Leydig = testosterone.`,
  r`<b>Respiratory:</b> $\text{TLC}=\text{VC}+\text{RV}=\text{IRV}+\text{TV}+\text{ERV}+\text{RV}$; Bohr right-shift (↑H⁺, ↑CO₂, ↑2,3-BPG, ↑T); HbF left-shift.`,
  r`<b>Circulatory:</b> SA → AV → His → Purkinje; S1 (AV shut) & S2 (SL shut); $\text{CO}=\text{HR}\times\text{SV}$; retes = countercurrent heat exchangers.`,
  r`<b>Excretory:</b> $\text{GFR}\approx 125\text{ mL/min}$; $C=UV/P$; healthy urine glucose $=0$; ascending limb impermeable to H₂O; ADH → AQP2.`,
  r`<b>Nervous & Muscular:</b> AP depolarization (Na⁺ in) → repolarization (K⁺ out); microglia = brain phagocytosis; sliding filament (A-band constant, I/H shorten).`,
])}
{{CTA}}`
