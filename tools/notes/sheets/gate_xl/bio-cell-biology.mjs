// GATE XL1 Biochemistry Ch 05: Cell Biology
// Build and lint: node tools/notes/build_sheet.mjs bio/cell-biology --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, MATRIX, PATTERN, PTS, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-cell-biology.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Comprehensive revision sheet covering prokaryotic and eukaryotic cell architecture, organelles and mitochondrial compartmentalization, membrane biophysics and ion transport (Nernst/GHK/ATPases), protein targeting signals, cytoskeleton and motor proteins, cell cycle checkpoints and ploidy, apoptosis/ECM/junctions, and chromatin epigenetics.',
  refs: ['GATE XL1 · Biochemistry (2016–2026 PYQs)', 'Alberts · Molecular Biology of the Cell', 'Lodish · Molecular Cell Biology'],
  scope: 'cell structure · organelles · membranes & transport · protein targeting · cytoskeleton · cell cycle & meiosis · apoptosis & ECM · chromatin.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (36 PYQs · 2016–2026)'],
  ['PYQ Split', 'Organelles 36% · Membranes 28% · Chromatin 14% · Cytoskeleton 11%'],
  ['Format', '26 MCQ · 6 MSQ · 4 NAT'],
  ['Syllabus', 'GATE XL1 · Biochemistry Ch 05'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every cellular function is organized around compartmentalization: membranes define boundaries, signals route proteins, cytoskeleton powers transport and division, and chromatin encodes transcriptional access.')}

${h3(1, 'Cell Structure — Prokaryotes vs Eukaryotes')}
${C(r`<p>All living cells share a lipid plasma membrane, DNA genome, RNA, and ribosomes. <b>Prokaryotes</b> (Bacteria &amp; Archaea) lack membrane-bound organelles and organize their genome in a cytosolic nucleoid. <b>Eukaryotes</b> segregate transcription (nucleus), bioenergetics (mitochondria/chloroplasts), and biosynthesis/degradation (endomembrane system) into specialized compartments that boost metabolic efficiency and prevent conflicting reactions.</p>`)}
${MATRIX('Prokaryotic vs Eukaryotic Cell Organization',
  ['Feature', 'Prokaryotes (Bacteria / Archaea)', 'Eukaryotes (Animal / Plant / Fungi)'],
  [
    ['<b>Typical Diameter</b>', r`$0.5\text{–}5\ \mu\text{m}$ (high SA/V ratio)`, r`$10\text{–}100\ \mu\text{m}$`],
    ['<b>Nucleus &amp; Envelope</b>', r`Absent; DNA lies in cytosolic <b>nucleoid</b>`, r`Double membrane with <b>nuclear pores (NPC)</b> &amp; lamina`],
    ['<b>Genome Topology</b>', r`Usually single circular dsDNA, histone-free (Archaea have histone-like proteins), plasmids`, r`Multiple linear chromosomes complexed with histones (H2A/H2B/H3/H4 + H1); introns present`],
    ['<b>Ribosomes</b>', r`<b>70S</b> (50S + 30S subunits); coupled transcription–translation`, r`<b>80S</b> (60S + 40S) cytosolic; <b>70S</b> inside mitochondria &amp; chloroplasts`],
    ['<b>Cell Wall Chemistry</b>', r`Bacteria: <b>peptidoglycan</b> (NAG–NAM cross-linked by peptides); Archaea: pseudopeptidoglycan / S-layer`, r`Plants: cellulose; Fungi: chitin; Animals: <b>no cell wall</b> (ECM instead)`],
    ['<b>Membrane Lipids</b>', r`Bacteria: ester-linked fatty acids; Archaea: <b>ether-linked branched isoprenoids</b> (monolayer/bilayer)`, r`Ester-linked fatty acyl phospholipids + sterols (cholesterol in animals, ergosterol in fungi, phytosterols in plants)`],
    ['<b>Cytoskeleton</b>', r`Homologs: FtsZ (tubulin), MreB (actin), Crescentin (IF)`, r`True microtubules, actin microfilaments &amp; intermediate filaments`],
    ['<b>Cell Division</b>', r`Binary fission (no mitotic spindle)`, r`Mitosis (somatic) &amp; Meiosis (gametes) via spindle`],
  ],
)}
${grid(2,
  DEF('Gram-Positive vs Gram-Negative Envelope', r`<b>Gram (+)</b>: thick peptidoglycan ($20\text{–}80\text{ nm}$) with teichoic/lipoteichoic acids; retains crystal violet (purple). <b>Gram (−)</b>: thin peptidoglycan ($2\text{–}7\text{ nm}$) inside a periplasmic space, plus an <b>outer membrane</b> containing <b>LPS (endotoxin)</b> and porins; stains pink with safranin. Lysozyme cleaves $\beta(1\to 4)$ NAG–NAM bonds; penicillin blocks transpeptidation.`),
  box('key', 'Endosymbiotic Origin of Mitochondria &amp; Chloroplasts', r`<p>Both organelles originated from engulfed $\alpha$-proteobacteria / cyanobacteria: <b>double membrane</b> (inner = bacterial, outer = host vesicle), <b>circular dsDNA</b> without histones, <b>70S ribosomes</b> (sensitive to chloramphenicol/streptomycin, resistant to cycloheximide), autonomous binary fission, and inner-membrane <b>cardiolipin</b>.</p>`),
)}

${h3(2, 'Eukaryotic Organelles &amp; Endomembrane System')}
${C(r`<p>The <b>endomembrane system</b> forms a functionally connected secretory and endocytic network: nuclear envelope $\to$ ER $\to$ Golgi $\to$ lysosomes / vacuoles / plasma membrane. Mitochondria, peroxisomes, and chloroplasts are <b>not</b> part of the endomembrane system and import proteins post-translationally from the cytosol. Note that <i>Organelles</i> accounts for the single largest share of GATE XL Cell Biology PYQs (<b>13/36 = 36%</b>).</p>`)}
${G.eukaryoticCell}
${C(r`<p><b>How to read this diagram:</b> Follow the biosynthetic flow outward from the double-membraned <b>nucleus</b> (chromatin + rRNA-producing nucleolus) through the contiguous <b>rough ER</b> (80S ribosome-studded cisternae for secreted/membrane proteins and N-glycosylation) and tubular <b>smooth ER</b> (lipid/steroid synthesis, detoxification, Ca$^{2+}$ storage) to the polarized <b>Golgi stack</b> (<i>cis</i> faces ER; <i>trans</i> buds vesicles to lysosomes or plasma membrane). <b>Mitochondria</b> provide ATP via cristae-embedded OXPHOS; <b>lysosomes</b> maintain pH $\approx 4.8$ via V-ATPase; <b>peroxisomes</b> neutralize H$_2$O$_2$ via catalase.</p>`)}
${MATRIX('Organelle Marker Enzymes, Structure &amp; Key Functions',
  ['Organelle', 'Membrane(s)', 'Diagnostic Marker Enzyme(s)', 'Core Functions &amp; Exam Clues'],
  [
    ['<b>Nucleus</b>', 'Double + NPC', 'DNA/RNA polymerases, Lamin A/B/C', 'Genome storage, replication, transcription; nucleolus = rRNA &amp; ribosome assembly'],
    ['<b>Rough ER</b>', 'Single', 'Glucose-6-phosphatase, Signal peptidase, Oligosaccharyltransferase', 'Co-translational insertion, disulfide bonds (PDI), BiP folding, <b>N-linked glycosylation</b>'],
    ['<b>Smooth ER</b>', 'Single', 'Cytochrome P450 monooxygenases, G6Pase, Ca$^{2+}$-ATPase (SERCA)', 'Phospholipid/steroid synthesis, xenobiotic detox (liver), glycogenolysis, Ca$^{2+}$ store'],
    ['<b>Golgi Apparatus</b>', 'Single (polarized)', 'Galactosyltransferase, Mannosidase II, GlcNAc phosphotransferase', '<i>cis</i>→<i>medial</i>→<i>trans</i>: trimming N-glycans, <b>O-glycosylation</b>, sulfation, <b>M6P tag</b>'],
    ['<b>Lysosome</b>', 'Single', r`Acid phosphatase, Cathepsins, $\beta$-glucuronidase`, 'Intracellular digestion, autophagy, phagocytosis; pH 4.5–5.0 via <b>V-type H$^+$-ATPase</b>'],
    ['<b>Peroxisome</b>', 'Single', '<b>Catalase</b>, Urate oxidase, D-amino acid oxidase', r`$\beta$-oxidation of <b>VLCFAs</b> ($>C_{22}$), plasmalogen synthesis, H$_2$O$_2$ breakdown`],
    ['<b>Cytosol</b>', 'None', 'Lactate dehydrogenase (LDH), Hexokinase, PFK-1', 'Glycolysis, PPP, fatty acid synthesis, protein folding (Hsp70/Hsp90), proteasome'],
    ['<b>Plasma Membrane</b>', 'Single bilayer', 'Na$^+$/K$^+$-ATPase, 5′-nucleotidase, Adenylyl cyclase', 'Ion gradients, signaling receptors, adhesion, endocytosis/exocytosis'],
    ['<b>Chloroplast</b>', 'Double + thylakoid', 'RuBisCO (stroma), Photosystems I/II (thylakoid)', 'Light reactions (thylakoid lumen low pH), Calvin cycle (stroma), own circular DNA'],
    ['<b>Plant Vacuole</b>', 'Single (tonoplast)', 'V-type H$^+$-ATPase, tonoplast invertase', 'Turgor pressure, ion/pigment storage, lytic breakdown (replaces animal lysosome)'],
  ],
)}
${T('Mitochondrial Sub-Compartment Map (High-Yield PYQ Target)',
  ['Compartment', 'Permeability / Key Lipid', 'Exact Enzyme Locations'],
  [
    ['<b>Outer Membrane (OMM)</b>', r`Permeable to $<5\text{ kDa}$ via <b>VDAC porins</b>`, '<b>Monoamine oxidase (MAO)</b>, Kynurenine hydroxylase, Acyl-CoA synthetase, TOM complex'],
    ['<b>Intermembrane Space (IMS)</b>', 'Similar to cytosol (pH ~7.0); high H$^+$ during ETS', '<b>Adenylate kinase</b>, Nucleoside diphosphate kinase, <b>Cytochrome $c$</b> (loosely on IMM outer face)'],
    ['<b>Inner Membrane (IMM)</b>', 'Impermeable to ions; ~20% <b>cardiolipin</b>; folded into cristae', 'ETC Complexes I–IV, <b>Succinate dehydrogenase (Complex II)</b>, <b>ATP synthase ($F_0F_1$)</b>, Adenine nucleotide translocase, TIM22/23'],
    ['<b>Matrix</b>', 'Protein-dense, alkaline (pH ~7.8–8.0)', r`<b>Pyruvate dehydrogenase (PDH)</b>, Citrate synthase &amp; all soluble TCA enzymes (except SDH!), $\beta$-oxidation, Urea cycle (first 2 steps: CPS-I, OTC), mtDNA`],
  ],
)}
${grid(2,
  box('trap', 'Trap — Lysosome vs Peroxisome', r`<p><b>Lysosomes</b> bud from the TGN and receive proteins via <b>M6P</b>; their enzymes work at <b>pH 4.8</b>. <b>Peroxisomes</b> import proteins <i>post-translationally</i> from the cytosol using <b>PTS1 (SKL) / PTS2</b>; they generate &amp; destroy H$_2$O$_2$ via <b>catalase</b> and lack DNA/ribosomes. Defective peroxisome biogenesis causes <b>Zellweger syndrome</b>; defective M6P tagging causes <b>I-cell disease</b>.</p>`),
  box('key', 'Cell Fractionation Order (Differential Centrifugation)', r`<p>Increasing $g$-force pellets structures by size/density: <b>Whole cells/Debris</b> ($600g$) $\to$ <b>Nuclei</b> ($1{,}000g$) $\to$ <b>Mitochondria, Lysosomes, Peroxisomes</b> ($15{,}000g$) $\to$ <b>Microsomes (ER/Golgi/PM fragments)</b> ($100{,}000g$) $\to$ <b>Ribosomes &amp; Cytosol</b> ($>150{,}000g$).</p>`),
)}

${h3(3, 'Biological Membranes &amp; Transport')}
${C(r`<p>The <b>Fluid Mosaic Model</b> (Singer &amp; Nicolson, 1972) describes membranes as a dynamic two-dimensional liquid of amphipathic lipids interspersed with mobile integral and peripheral proteins. Lipids diffuse rapidly laterally ($D \sim 10^{-8}\text{ cm}^2/\text{s}$, measured by <b>FRAP</b>) and rotate freely, but undergo transverse <b>flip-flop</b> extremely slowly unless catalyzed by ATP-dependent transporters.</p>`)}
${G.fluidMosaic}
${C(r`<p><b>Diagram guide:</b> Phospholipid polar headgroups face aqueous compartments while hydrophobic acyl chains form a $\sim 3\text{ nm}$ nonpolar core. <b>Cholesterol</b> wedges between acyl tails with its polar –OH near headgroups. <b>Glycocalyx</b> (oligosaccharides on glycoproteins and glycolipids) faces strictly <i>extracellularly</i> for recognition and protection. <b>Integral proteins</b> span the bilayer via hydrophobic $\alpha$-helices (~20–25 nonpolar residues) or $\beta$-barrels (porins); <b>peripheral proteins</b> associate electrostatically with headgroups or integral domains.</p>`)}
${bento(
  span(6, F('Membrane Fluidity &amp; Cholesterol Buffer', r`$\uparrow$ <b>Unsaturation</b> $\Rightarrow$ kinks $\Rightarrow \uparrow$ fluidity ($\downarrow T_m$)<br>$\downarrow$ <b>Chain length</b> $\Rightarrow \uparrow$ fluidity ($\downarrow T_m$)`, r`<b>Cholesterol</b> buffers $T_m$: $\uparrow$ fluidity below $T_m$, $\downarrow$ fluidity above $T_m$.`)),
  span(6, F('Lipid Asymmetry Enzymes', r`<b>Flippase</b> (ATP): outer$\to$inner (PS, PE)<br><b>Floppase</b> (ATP): inner$\to$outer (PC, SM)<br><b>Scramblase</b> (no ATP): bidirectional`, r`Outer: PC, SM, glycolipids. Inner: PS, PE, PIP$_2$.`)),
  span(6, F('Nernst Equilibrium Potential ($E_x$)', r`$E_x = \dfrac{RT}{zF}\ln\dfrac{[X]_{\text{out}}}{[X]_{\text{in}}} = \dfrac{2.303RT}{zF}\log_{10}\dfrac{[X]_{\text{out}}}{[X]_{\text{in}}}$`, r`At $25^\circ\text{C}$: $\mathbf{59.2/z}\text{ mV}$. At $37^\circ\text{C}$: $\mathbf{61.5/z}\text{ mV}$. Typical neuron: $E_{\text{K}}\approx -89\text{ mV}$, $E_{\text{Na}}\approx +67\text{ mV}$, $E_{\text{Cl}}\approx -64\text{ mV}$.`)),
  span(6, F('Goldman–Hodgkin–Katz (GHK) Voltage', r`$V_m = \dfrac{RT}{F}\ln\dfrac{P_{\text{K}}[\text{K}^+]_o + P_{\text{Na}}[\text{Na}^+]_o + P_{\text{Cl}}[\text{Cl}^-]_i}{P_{\text{K}}[\text{K}^+]_i + P_{\text{Na}}[\text{Na}^+]_i + P_{\text{Cl}}[\text{Cl}^-]_o}$`, r`Note <b>Cl$^-$ is inverted</b> ($i$ over $o$) because $z=-1$. Resting $V_m \approx -70\text{ mV}$ sits near $E_{\text{K}}$ since $P_{\text{K}} \gg P_{\text{Na}}$.`)),
)}
${MATRIX('Membrane Transport Mechanisms',
  ['Mechanism', 'Energy / Driving Force', 'Carrier / Protein', 'Representative Examples &amp; Kinetics'],
  [
    ['<b>Simple Diffusion</b>', r`Passive (down $\Delta\mu$)`, 'None (through bilayer)', 'O$_2$, CO$_2$, N$_2$, ethanol, steroids; linear rate vs $[S]$ (no saturation)'],
    ['<b>Facilitated Diffusion</b>', r`Passive (down $\Delta\mu$)`, 'Channel or Uniporter', r`<b>GLUT1–4</b> (glucose), Aquaporins (H$_2$O), K$^+$/Na$^+$ channels; hyperbolic ($K_t, V_{\max}$)`],
    ['<b>Primary Active</b>', 'Direct ATP / light / redox', 'ATP-driven Pump', '<b>Na$^+$/K$^+$-ATPase</b>, SERCA, V-ATPase, F-ATPase, ABC transporters'],
    ['<b>Secondary Active</b>', 'Ion gradient (indirect ATP)', 'Symporter / Antiporter', '<b>SGLT1</b> (Na$^+$/glucose symport), NCX (Na$^+$/Ca$^{2+}$ antiport), Lac permease (H$^+$/lactose)'],
    ['<b>Group Translocation</b>', '<b>PEP</b> (chemical modification)', 'Bacterial <b>PTS</b> (EI, HPr, EII)', r`Glucose $\to$ <b>Glucose-6-phosphate</b> during uptake in <i>E. coli</i> (trapped inside!)`],
  ],
)}
${T('Major ATP-Driven Pump Families',
  ['Class', 'Key Structural Feature', 'Examples &amp; Pharmacology'],
  [
    ['<b>P-type</b>', 'Transient covalent <b>phospho-aspartate</b> intermediate', '<b>Na$^+$/K$^+$-ATPase</b> (<b>3 Na$^+$ out / 2 K$^+$ in</b> per ATP; electrogenic; blocked by <b>ouabain / digoxin</b>), SERCA (Ca$^{2+}$; blocked by thapsigargin), H$^+$/K$^+$-ATPase (stomach)'],
    ['<b>V-type</b>', 'Multi-subunit proton pump; no phospho-intermediate', 'Acidifies <b>lysosomes, endosomes, vacuoles</b>, osteoclast lacunae (blocked by bafilomycin)'],
    ['<b>F-type</b>', 'Reversible rotary turbine ($F_0F_1$)', 'Mitochondrial IMM, thylakoid, bacterial PM (synthesizes ATP from H$^+$ motive force)'],
    ['<b>ABC</b>', '2 TMD + 2 NBD (ATP-binding cassettes)', '<b>MDR1 / P-glycoprotein</b> (drug efflux), <b>CFTR</b> (ATP-gated Cl$^-$ channel; defective in cystic fibrosis), TAP (antigen peptide import to ER)'],
  ],
)}
${grid(2,
  box('key', 'Lipid Rafts &amp; Detergent-Resistant Membranes', r`<p>Microdomains enriched in <b>sphingolipids</b> (SM, glycosphingolipids) and <b>cholesterol</b> form a thicker, liquid-ordered ($L_o$) phase that clusters GPI-anchored proteins, Src-family kinases, and signaling receptors.</p>`),
  box('trap', 'Trap — Pure Bilayer Vesicles &amp; Membrane Potential', r`<p>A pure phospholipid bilayer is <b>impermeable to ions</b> (K$^+$, Cl$^-$). If vesicles loaded with 50 mM KCl are diluted into water, a concentration gradient $\Delta[\text{K}^+]$ <b>exists</b>, but <b>no membrane potential develops</b> unless a selective ionophore (e.g., <b>valinomycin</b> for K$^+$) or K$^+$ channel is added!</p>`),
)}

${h3(4, 'Protein Targeting, Sorting &amp; Vesicular Trafficking')}
${C(r`<p>Proteins synthesized on cytosolic ribosomes reach their final destination via short intrinsic <b>sorting signals</b> (signal peptides, patches, or C-terminal tags). Two major pathways operate: <b>co-translational translocation</b> into the ER (default for secreted, plasma-membrane, and lysosomal proteins) and <b>post-translational import</b> into the nucleus, mitochondria, peroxisomes, and chloroplasts.</p>`)}
${G.vesicularTrafficking}
${C(r`<p><b>Diagram guide:</b> Newly folded secretory cargo leaves the ER in <b>COPII-coated vesicles</b> (assembled by Sar1-GTP) toward the <b><i>cis</i>-Golgi</b>. Escaped ER-resident proteins carrying a <b>KDEL</b> (soluble) or <b>KKXX</b> (membrane) tag are captured in the acidic Golgi and returned via <b>COPI-coated retrograde vesicles</b> (Arf1-GTP). At the <b><i>trans</i>-Golgi network (TGN)</b>, proteins tagged with <b>mannose-6-phosphate (M6P)</b> bind M6P receptors and travel in clathrin-coated vesicles to endosomes/lysosomes. Cell-surface receptors enter via <b>clathrin/AP2-mediated endocytosis</b> pinched off by the GTPase <b>dynamin</b>.</p>`)}
${MATRIX('Master Table of Intracellular Protein Targeting Signals',
  ['Destination', 'Signal Sequence / Motif', 'Cleaved?', 'Key Receptor / Machinery'],
  [
    ['<b>ER Lumen / Secretory</b>', 'N-terminal <b>hydrophobic core</b> (16–30 aa; Leu/Val-rich)', 'Yes (signal peptidase)', r`<b>SRP</b> binds peptide $\to$ arrests translation $\to$ SRP receptor $\to$ <b>Sec61</b> translocon`],
    ['<b>ER Retention</b>', 'C-terminal <b>KDEL</b> (soluble) or <b>KKXX</b> (membrane)', 'No', r`KDEL receptor in Golgi (high affinity at low pH) $\to$ <b>COPI</b> retrograde return`],
    ['<b>Lysosome</b>', '<b>Mannose-6-phosphate (M6P)</b> on N-glycan', 'Removed in lysosome', r`GlcNAc phosphotransferase (<i>cis</i>-Golgi) $\to$ M6P receptor (TGN) $\to$ clathrin`],
    ['<b>Nucleus (Import)</b>', 'Internal basic <b>NLS</b> (Lys/Arg-rich, e.g. PKKKRKV)', 'No', r`<b>Importin-$\alpha/\beta$</b> through NPC; cargo released by nuclear <b>Ran-GTP</b>`],
    ['<b>Nucleus (Export)</b>', 'Internal Leu-rich <b>NES</b>', 'No', '<b>Exportin (CRM1) + Ran-GTP</b>; hydrolyzed to Ran-GDP in cytosol'],
    ['<b>Mitochondria (Matrix)</b>', r`N-terminal <b>amphipathic $\alpha$-helix</b> (+ charged &amp; hydrophobic faces)`, 'Yes (MPP)', r`Hsp70 (unfolded) $\to$ <b>TOM</b> (OMM) $\to$ <b>TIM23</b> (IMM); needs $\Delta\psi$ &amp; matrix ATP`],
    ['<b>Peroxisome</b>', 'C-terminal <b>PTS1 (SKL)</b> or N-terminal <b>PTS2</b>', 'PTS1: No', r`<b>Pex5</b> (PTS1) / Pex7 (PTS2) $\to$ imports <b>folded, oligomeric</b> proteins!`],
    ['<b>Chloroplast (Stroma)</b>', 'N-terminal Ser/Thr-rich <b>transit peptide</b>', 'Yes (SPP)', '<b>TOC</b> (outer) &amp; <b>TIC</b> (inner) complexes; needs ATP/GTP'],
  ],
)}
${grid(2,
  STEPS('SNARE-Mediated Vesicle Docking &amp; Fusion', [
    r`<b>Rab-GTP</b> on vesicle recruits tethering factors on target membrane (specificity step).`,
    r`<b>v-SNARE</b> (synaptobrevin) zippers with <b>t-SNAREs</b> (syntaxin + SNAP-25) into a 4-helix bundle, pulling bilayers together for fusion.`,
    r`<b>NSF + $\alpha$-SNAP</b> hydrolyze ATP to disassemble the spent SNARE complex for reuse.`,
  ]),
  box('trap', 'Trap — Signal Removal &amp; Folded Import', r`<p>1. Removing an ER signal peptide redirects a secreted protein to the <b>cytosol</b>.<br>2. Adding <b>KDEL</b> to a secreted protein traps it in the <b>ER lumen</b>.<br>3. Unlike mitochondria/ER (require <i>unfolded</i> chains), <b>nucleus and peroxisomes</b> import <i>fully folded</i> proteins!<br>4. <b>Ran-GTP</b> is high in the <b>nucleus</b> (RCC1 GEF) and low in the cytosol (RanGAP1).</p>`),
)}

${h3(5, 'Cytoskeleton, Molecular Motors &amp; Inhibitors')}
${C(r`<p>The eukaryotic cytoskeleton provides mechanical integrity, intracellular highways for organelle transport, cell motility, and the mitotic spindle. Three biopolymer networks cooperate dynamically: <b>microtubules</b> (25 nm), <b>actin microfilaments</b> (7 nm), and <b>intermediate filaments</b> (10 nm).</p>`)}
${G.cytoskeletonGrid}
${C(r`<p><b>Diagram guide:</b> <b>Microtubules</b> are hollow cylinders built from <b>13 protofilaments</b> of $\alpha/\beta$-tubulin heterodimers ($\alpha$ at minus end, $\beta$ at plus end); loss of the <b>GTP cap</b> triggers rapid depolymerization (<i>catastrophe</i>). <b>Actin filaments</b> assemble as a double helix of ATP-bound G-actin displaying <b>treadmilling</b> (net addition at barbed $+$ end, loss at pointed $-$ end). <b>Intermediate filaments</b> are symmetric, coiled-coil dimers forming antiparallel tetramers—they have <b>no polarity</b>, consume <b>no NTP</b>, and have <b>no motor proteins</b>.</p>`)}
${MATRIX('Cytoskeletal Systems Compared',
  ['Property', 'Microtubules (MT)', 'Microfilaments (Actin)', 'Intermediate Filaments (IF)'],
  [
    ['<b>Diameter &amp; Structure</b>', '<b>25 nm</b> hollow tube (13 protofilaments)', '<b>7 nm</b> two-stranded helix', '<b>10 nm</b> rope-like cable (8 protofilaments)'],
    ['<b>Building Block</b>', r`$\alpha/\beta$-tubulin heterodimer`, 'G-actin monomer', 'Fibrous proteins (keratin, vimentin, desmin, GFAP, neurofilament, <b>nuclear lamins</b>)'],
    ['<b>Nucleotide Binding</b>', r`<b>GTP</b> (hydrolyzed on $\beta$-tubulin)`, '<b>ATP</b> (hydrolyzed on actin)', '<b>None</b> (non-enzymatic assembly)'],
    ['<b>Polarity</b>', 'Polar ($+$ fast, $-$ anchored at MTOC)', 'Polar ($+$ barbed, $-$ pointed)', '<b>Nonpolar</b> (no $+$ or $-$ ends)'],
    ['<b>Unique Dynamics</b>', '<b>Dynamic instability</b> (rescue/catastrophe)', '<b>Treadmilling</b>', 'Highly stable; disassembled by phosphorylation (e.g. lamins in mitosis)'],
    ['<b>Motor Proteins</b>', r`<b>Kinesin</b> (mostly $\to +$); <b>Dynein</b> ($\to -$)`, r`<b>Myosin</b> (I, II, V $\to +$; VI $\to -$)`, '<b>None</b>'],
  ],
)}
${T('Molecular Motors &amp; Cilia/Flagella Architecture',
  ['Motor / Structure', 'Track &amp; Direction', 'ATPase &amp; Cellular Role'],
  [
    ['<b>Kinesin-1</b>', r`MT: <b>$-$ $\to$ $+$</b> (anterograde)`, 'Processive homodimer (hand-over-hand); carries vesicles toward cell periphery / axon terminal'],
    ['<b>Cytoplasmic Dynein</b>', r`MT: <b>$+$ $\to$ $-$</b> (retrograde)`, 'Requires dynactin adaptor; positions Golgi near centrosome; retrograde axonal transport'],
    ['<b>Axonemal Dynein</b>', 'MT doublet sliding', 'Powers <b>9+2</b> motile cilia &amp; flagella (basal body / centriole has <b>9+0</b> triplets!)'],
    ['<b>Myosin II / V</b>', r`Actin: <b>$-$ $\to$ $+$</b>`, 'Myosin II: bipolar thick filaments in muscle &amp; contractile ring. Myosin V: processive cargo transport'],
  ],
)}
${MATRIX('High-Yield Cytoskeletal Drugs &amp; Inhibitors (GATE XL Favorite)',
  ['Drug', 'Target', 'Molecular Action', 'Cell Cycle / Functional Effect'],
  [
    ['<b>Colchicine / Nocodazole</b>', 'Tubulin dimers', 'Binds free tubulin; <b>blocks polymerization</b>', r`Depolymerizes MTs $\to$ arrests cells in <b>metaphase (mitosis)</b>`],
    ['<b>Vincristine / Vinblastine</b>', 'Tubulin dimers', 'Inhibits MT assembly (vinca alkaloids)', 'Anticancer; disrupts mitotic spindle'],
    ['<b>Taxol (Paclitaxel)</b>', 'Microtubules', '<b>Stabilizes MTs</b>; blocks depolymerization', r`Freezes spindle $\to$ mitotic arrest (G2/M)`],
    ['<b>Cytochalasin B / D</b>', 'Actin $+$ end', 'Caps barbed ($+$) end; <b>blocks elongation</b>', 'Blocks cytokinesis (contractile ring), phagocytosis, motility'],
    ['<b>Latrunculin A</b>', 'G-actin monomers', 'Sequesters monomers; promotes disassembly', 'Rapid collapse of actin cortex'],
    ['<b>Phalloidin</b>', 'F-actin filaments', '<b>Stabilizes F-actin</b>; inhibits depolymerization', 'Toxic mushroom alkaloid; used as fluorescent actin stain'],
  ],
)}
${box('trap', 'Trap — Colchicine vs Taxol (MSQ Alert!)', r`<p>Both <b>colchicine</b> and <b>taxol</b> arrest dividing cells in <b>mitosis (metaphase)</b>, but by <b>opposite mechanisms</b>: colchicine <i>prevents polymerization</i> (causing MT shrinkage), whereas taxol <i>prevents depolymerization</i> (over-stabilizing MTs). Dynamic instability is essential for chromosome alignment and anaphase A shortening!</p>`)}

${h3(6, 'Cell Cycle, Checkpoints, Mitosis &amp; Meiosis')}
${C(r`<p>The eukaryotic cell cycle consists of <b>Interphase</b> (G1, S, G2 — ~90% of cycle time) and <b>M phase</b> (mitosis + cytokinesis — ~10%). Progression is driven by oscillatory accumulation and destruction of <b>cyclins</b> binding constitutively expressed <b>cyclin-dependent kinases (CDKs)</b>, tightly policed by checkpoints that halt division upon DNA damage or unattached chromosomes.</p>`)}
${G.cellCycleCheckpoints}
${C(r`<p><b>Diagram guide:</b> Mitogens activate <b>Cyclin D–CDK4/6</b>, which hyperphosphorylates tumor suppressor <b>Rb</b>, releasing transcription factor <b>E2F</b> to push cells past the <b>G1/S Restriction Point (R-point)</b>. DNA damage activates ATM/ATR $\to$ <b>p53</b> $\to$ CDK inhibitor <b>p21</b>, arresting G1/S or G2/M. Entry into M phase requires active <b>Cyclin B–CDK1 (MPF)</b> (activated by Cdc25 phosphatase removing Wee1 inhibitory phosphate). At metaphase, unattached kinetochores generate <b>Mad2</b> to inhibit the E3 ubiquitin ligase <b>APC/C–Cdc20</b>; once bioriented, APC/C destroys <b>securin</b> (freeing <b>separase</b> to cleave cohesin) and <b>Cyclin B</b> (triggering mitotic exit).</p>`)}
${MATRIX('DNA Content (C), Ploidy (N) &amp; Chromatids Across Cell Cycle Stages',
  ['Stage', 'Ploidy', 'DNA Content', 'Key Molecular Event (Human $2N=46$)'],
  [
    ['<b>G0 / G1</b>', '$2N$', '<b>$2C$</b>', '46 unreplicated chromosomes (46 chromatids); cell growth &amp; R-point check'],
    ['<b>S Phase</b>', '$2N$', r`$2C \to 4C$`, 'Semi-conservative DNA replication; histone synthesis; cohesin loading'],
    ['<b>G2 Phase</b>', '$2N$', '<b>$4C$</b>', '46 duplicated chromosomes (<b>92 sister chromatids</b>); DNA repair; MPF builds'],
    ['<b>Mitosis: Prophase → Metaphase</b>', '$2N$', '<b>$4C$</b>', 'Condensin compacts DNA; NEBD (lamin phosphorylation); alignment at metaphase plate'],
    ['<b>Mitosis: Anaphase → Telophase</b>', '$2N$ (each pole)', r`$4C \to 2C$ per cell`, r`Cohesin cleaved $\to$ sister chromatids separate; contractile ring (actin–myosin II) divides cell`],
    ['<b>Meiosis I (End / Telophase I)</b>', '<b>$1N$ (reductional)</b>', '<b>$2C$</b>', '23 duplicated chromosomes (46 chromatids); homologous pairs separated; crossing over in <b>Pachytene</b>'],
    ['<b>Meiosis II (End / Gametes)</b>', '<b>$1N$</b>', '<b>$1C$</b>', '23 unreplicated chromosomes (23 chromatids); sister chromatids separated'],
  ],
)}
${grid(2,
  T('Mitosis vs Meiosis I vs Meiosis II',
    ['Feature', 'Mitosis', 'Meiosis I', 'Meiosis II'],
    [
      ['Homolog pairing / synapsis', 'No', '<b>Yes (Zygotene)</b>', 'No'],
      ['Crossing over (chiasmata)', 'No', '<b>Yes (Pachytene)</b>', 'No'],
      ['Cohesin cleavage', 'All at anaphase', '<b>Arms only</b> (Shugoshin protects centromere)', 'Centromeric cohesin'],
      ['Products from 1 diploid cell', '2 ($2N, 2C$)', '2 ($1N, 2C$)', '4 ($1N, 1C$)'],
    ],
  ),
  box('key', 'FACS / Flow Cytometry DNA Histogram', r`<p>Cells stained with stoichiometric DNA dye (<b>Propidium Iodide / DAPI</b>) sort by fluorescence:<br>
  • <b>Sub-G1 ($<2C$)</b>: apoptotic DNA fragmentation.<br>
  • <b>G0/G1 peak ($2C$)</b>: tallest peak in asynchronous cells.<br>
  • <b>S phase ($2C\text{–}4C$)</b>: flat plateau between peaks.<br>
  • <b>G2/M peak ($4C$)</b>: exactly <b>2× fluorescence</b> of G1!<br>
  Hydroxyurea/aphidicolin stalls in <b>S/G1</b>; <b>nocodazole/colchicine</b> shifts population into a giant <b>G2/M ($4C$)</b> peak.</p>`),
)}

${h3(7, 'Apoptosis, Extracellular Matrix &amp; Cell Junctions')}
${C(r`<p><b>Apoptosis</b> is genetically programmed, energy-dependent cell suicide that eliminates damaged or surplus cells without triggering inflammation. Cells shrink, condense chromatin, activate endogenous endonucleases (<b>CAD</b>) generating a classic <b>180–200 bp DNA ladder</b>, flip <b>phosphatidylserine (PS)</b> to the outer leaflet (eat-me signal for Annexin V / macrophages), and bud into membrane-bound apoptotic bodies.</p>`)}
${G.apoptosisPathways}
${C(r`<p><b>Diagram guide:</b> In the <b>extrinsic pathway</b>, extracellular death ligands (FasL, TNF-$\alpha$) trimerize receptors (Fas/TNFR), recruiting adaptor <b>FADD</b> and procaspase-8 into the <b>DISC</b> to activate initiator <b>Caspase-8</b>. In the <b>intrinsic (mitochondrial) pathway</b>, stress/DNA damage tips the Bcl-2 balance toward pro-apoptotic <b>Bax/Bak</b> (oligomerizing in OMM for MOMP), releasing <b>Cytochrome $c$</b>. Cyt $c$ binds <b>Apaf-1 + dATP</b> to assemble the heptameric <b>apoptosome</b>, activating initiator <b>Caspase-9</b>. Both initiator caspases cleave executioner <b>Caspase-3/7</b>.</p>`)}
${grid(2,
  T('Apoptosis vs Necrosis',
    ['Feature', 'Apoptosis', 'Necrosis'],
    [
      ['Cell volume', '<b>Shrinkage</b> &amp; blebbing', '<b>Swelling</b> &amp; lysis'],
      ['Membrane', 'Intact (PS exposed)', 'Ruptured'],
      ['DNA cleavage', '<b>Internucleosomal</b> (180–200 bp ladder)', 'Random smear'],
      ['Energy (ATP)', '<b>Required</b> (active)', 'Depleted (passive)'],
      ['Inflammation', '<b>None</b> (clean clearance)', '<b>Strong</b> response'],
    ],
  ),
  box('key', 'Extracellular Matrix (ECM) Essentials', r`<p><b>Collagen:</b> triple helix with <b>Gly–X–Y</b> repeats (Pro/Hyp); requires <b>Vitamin C</b> for prolyl/lysyl hydroxylase (deficiency = scurvy).<br>
  <b>Elastin:</b> desmosine cross-linked recoil fibers.<br>
  <b>Fibronectin:</b> binds integrins via <b>RGD motif</b> &amp; collagen.<br>
  <b>Laminin:</b> basal lamina scaffold.<br>
  <b>GAGs / Proteoglycans:</b> negatively charged (hyaluronan, heparan sulfate, chondroitin sulfate) bind water for compression resistance.<br>
  <b>Integrins:</b> $\alpha\beta$ heterodimeric ECM receptors mediating outside-in &amp; inside-out signaling.</p>`),
)}
${MATRIX('Intercellular Junctions &amp; Cytoskeletal Anchors',
  ['Junction Type', 'Transmembrane Proteins', 'Cytoskeletal Link', 'Primary Mechanical / Signaling Role'],
  [
    ['<b>Tight Junction</b> (<i>zonula occludens</i>)', '<b>Claudins, Occludins</b>, JAMs', 'Actin (via ZO-1)', 'Seals paracellular space; maintains apical–basolateral membrane polarity'],
    ['<b>Adherens Junction</b> (<i>zonula adherens</i>)', '<b>E-cadherin</b> (Ca$^{2+}$-dependent)', r`<b>Actin</b> (via $\alpha/\beta$-catenin)`, 'Belt-like cell–cell adhesion; coordinates tissue morphogenesis'],
    ['<b>Desmosome</b> (<i>macula adherens</i>)', '<b>Desmoglein, Desmocollin</b> (cadherins)', '<b>Intermediate filaments</b> (keratin)', 'Spot-weld rivets resisting mechanical shear (skin, cardiac muscle)'],
    ['<b>Hemidesmosome</b>', r`<b>Integrin ($\alpha_6\beta_4$)</b>`, '<b>Intermediate filaments</b> (keratin)', 'Anchors epithelial cell base to <b>basal lamina</b>'],
    ['<b>Gap Junction</b>', r`<b>Connexins</b> (6 $\to$ connexon)`, 'None (channel)', r`Direct electrical/metabolic coupling ($<1\text{ kDa}$: cAMP, Ca$^{2+}$, IP$_3$)`],
    ['<b>Plasmodesmata</b> (plants)', 'Membrane-lined pore + desmotubule', 'ER continuous', 'Symplastic cytoplasmic continuity between plant cells'],
  ],
)}

${h3(8, 'Chromatin Architecture &amp; Epigenetic Modifications')}
${C(r`<p>A human diploid nucleus ($\sim 6\text{–}10\ \mu\text{m}$ diameter) packs $\sim 2\text{ m}$ of DNA ($\approx 6 \times 10^9\text{ bp} \times 0.34\text{ nm/bp}$) — a roughly <b>10,000-fold linear compaction</b> by metaphase. Packaging is accomplished by basic, positively charged <b>histone proteins</b> (rich in <b>Lys and Arg</b>) that neutralize the negatively charged DNA sugar–phosphate backbone.</p>`)}
${G.chromatinLevels}
${C(r`<p><b>Diagram guide:</b> B-form duplex DNA (<b>2 nm</b>, 0.34 nm/bp, 10.5 bp/turn) wraps <b>$\sim 1.65$ left-handed superhelical turns (147 bp)</b> around an octamer core containing two copies each of <b>H2A, H2B, H3, and H4</b> to form the <b>11 nm nucleosome core particle</b>. Linker histone <b>H1</b> seals the entry/exit DNA (giving ~166 bp chromatosome) and promotes folding into the <b>30 nm fiber</b> (solenoid/zigzag). Non-histone SMC complexes (<b>cohesin &amp; condensin</b>) organize 300 nm looped domains and the 1400 nm metaphase chromosome.</p>`)}
${MATRIX('Histone Writers, Readers &amp; Erasers (Active GATE XL Topic!)',
  ['Role', 'Enzyme / Domain Family', 'Target &amp; Modification', 'Effect on Chromatin &amp; Transcription'],
  [
    ['<b>Writer</b>', '<b>HAT / KAT</b> (Histone Acetyltransferase; e.g. p300/CBP, GCN5)', 'Adds acetyl group to Lys (e.g. H3K9ac, H3K27ac)', r`<b>Neutralizes (+) charge</b> on Lys $\to$ weakens DNA grip $\to$ <b>euchromatin (ON)</b>`],
    ['<b>Eraser</b>', '<b>HDAC</b> (Histone Deacetylase; sirtuins use NAD$^+$)', 'Removes acetyl group from Lys', r`Restores (+) charge $\to$ tighter wrapping $\to$ <b>compact / repressed (OFF)</b>`],
    ['<b>Writer</b>', '<b>HMT / KMT</b> (Histone Methyltransferase; uses <b>SAM</b>)', 'Methylates Lys/Arg (mono-, di-, tri-)', 'Charge-neutral; context-dependent: <b>H3K4me3 = ON</b>; <b>H3K9me3 / H3K27me3 = OFF</b>'],
    ['<b>Eraser</b>', '<b>HDM / KDM</b> (Histone Demethylase; e.g. LSD1, JmjC)', 'Removes methyl groups from Lys', 'Reverses methylation-dependent activation or silencing'],
    ['<b>Reader</b>', '<b>Bromodomain</b> (e.g. BRD4)', 'Recognizes <b>acetyl-Lys</b>', 'Recruits chromatin remodelers &amp; Pol II elongation factors'],
    ['<b>Reader</b>', '<b>Chromodomain</b> (HP1, Polycomb)', 'Recognizes <b>methyl-Lys</b> (H3K9me3 / H3K27me3)', 'Nucleates heterochromatin spreading &amp; gene silencing'],
    ['<b>Reader</b>', '<b>PHD finger / Tudor / MBT</b>', 'Recognizes specific methyl-Lys / Arg marks', 'Integrates combinatorial histone code at promoters/enhancers'],
  ],
)}
${grid(2,
  T('Euchromatin vs Heterochromatin',
    ['Property', 'Euchromatin', 'Heterochromatin'],
    [
      ['Condensation', 'Loose, open (interphase)', 'Highly condensed (stains dark)'],
      ['Transcription', '<b>Active</b>', '<b>Silenced</b>'],
      ['DNase I sensitivity', '<b>Hypersensitive</b>', 'Resistant'],
      ['Replication timing', 'Early S phase', 'Late S phase'],
      ['Marks / Types', 'H3K4me3, H3K27ac, high Ac', '<b>Constitutive</b> (centromere/telomere, H3K9me3); <b>Facultative</b> (Barr body, H3K27me3)'],
    ],
  ),
  box('trap', 'Trap — HAT Inhibitor Effect (GATE XL 2026)', r`<p>Inhibiting <b>HAT (histone acetyltransferase)</b> blocks acetylation of histone lysine tails, keeping them <b>positively charged</b> so they bind negatively charged DNA tightly. This shifts the balance toward HDAC-mediated <b>compaction</b> and causes widespread transcriptional <b>repression</b>. Note that HATs and HMTs are <b>writers</b>; HDACs/HDMs are <b>erasers</b>; bromo/chromodomains are <b>readers</b>.</p>`),
)}

${h3(9, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Nernst Equilibrium Potential', r`<p>A mammalian cell at $37^\circ\text{C}$ has $[\text{K}^+]_{\text{in}} = 140\text{ mM}$ and $[\text{K}^+]_{\text{out}} = 5\text{ mM}$. Calculate the equilibrium potential $E_{\text{K}}$ (in mV, to the nearest integer). Given $2.303RT/F = 61.5\text{ mV}$ at $37^\circ\text{C}$.</p><p><b>Solution:</b> Apply the Nernst equation with $z = +1$:</p><p>$E_{\text{K}} = \dfrac{61.5}{+1}\log_{10}\!\left(\dfrac{5}{140}\right) = 61.5 \times (-1.447) = -89.0\text{ mV}$.</p><p><i>Sanity check:</i> Because K$^+$ leaves the cell down its concentration gradient, the interior becomes <b>negative</b>, so $E_{\text{K}} < 0$.</p>`, r`Answer: $\mathbf{-89\text{ mV}}$`),
  ex('Example 2 · KCl Vesicle Dilution (GATE XL 2025 style)', r`<p>Pure phospholipid vesicles prepared in $50\text{ mM}$ KCl are diluted into pure water. Evaluate statements <b>P:</b> The diluted vesicles develop a membrane potential. <b>Q:</b> A K$^+$ concentration difference exists across the vesicular membrane.</p><p><b>Solution:</b> Inside has $50\text{ mM}$ KCl while outside approaches $0\text{ mM}$, so a K$^+$ gradient clearly exists (<b>Q is TRUE</b>). However, a pure phospholipid bilayer is <b>impermeable to both K$^+$ and Cl$^-$</b> (no ion channels or valinomycin present), so no selective ion flux or charge separation occurs (<b>P is FALSE</b>).</p>`, r`Answer: <b>P is FALSE, Q is TRUE</b>`),
)}
${grid(2,
  ex('Example 3 · DNA Mass &amp; Ploidy (GATE XL 2023 NAT style)', r`<p>A mature rat sperm cell contains $2.5\ \mu\text{g}$ of genomic DNA (haploid genome). What is the genomic DNA mass (in $\mu\text{g}$) in a somatic cell in the <b>G2 phase</b> of the cell cycle? Also find the DNA mass per daughter cell after Meiosis I.</p><p><b>Solution:</b> Sperm is haploid ($1N, 1C$) $= 2.5\ \mu\text{g}$.<br>• Diploid somatic G1 ($2N, 2C$) $= 2 \times 2.5 = 5.0\ \mu\text{g}$.<br>• After S phase, somatic G2 ($2N, 4C$) $= 2 \times 5.0 = 10.0\ \mu\text{g}$.<br>• After Meiosis I ($1N, 2C$) $= 5.0\ \mu\text{g}$ per cell.</p>`, r`Answer: G2 = $\mathbf{10.0\ \mu\text{g}}$ (Meiosis I = $5.0\ \mu\text{g}$)`),
  ex('Example 4 · FACS DNA Content Profile', r`<p>In a propidium iodide FACS histogram of asynchronous cells, the G0/G1 peak sits at fluorescence intensity $200\text{ AU}$ with $55\%$ of cells, S phase spans $200\text{–}400\text{ AU}$ ($25\%$), and the second peak sits at $400\text{ AU}$ ($20\%$). Cells are then treated with <b>nocodazole</b> for $18\text{ h}$. Predict the change in the histogram.</p><p><b>Solution:</b> Fluorescence $200\text{ AU} = 2C$ (G0/G1) and $400\text{ AU} = 4C$ (G2/M). Nocodazole binds tubulin and <b>depolymerizes spindle microtubules</b>, triggering the <b>SAC checkpoint</b> at metaphase. Dividing cells accumulate at $4C$, causing the <b>$400\text{ AU}$ (G2/M) peak to dominate</b> while the $200\text{ AU}$ peak shrinks sharply.</p>`, r`Answer: Accumulation in <b>G2/M peak ($400\text{ AU}$, $4C$)</b>`),
)}
${grid(2,
  ex('Example 5 · Nucleosome Wrapping &amp; Compaction (GATE XL 2023/2025 NAT)', r`<p><b>(a)</b> B-DNA measures $0.34\text{ nm/bp}$ and a nucleosome core has diameter $11\text{ nm}$. If wrapped DNA length / diameter $= 4.51$, find bp wrapped.<br><b>(b)</b> DNA in a $1\text{ cm}$ chromatin fiber contains $5 \times 10^9\text{ bp}$. Find its fold compaction.</p><p><b>Solution:</b><br><b>(a)</b> $L_{\text{wrap}} = 11 \times 4.51 = 49.61\text{ nm} \implies N = \dfrac{49.61}{0.34} = 145.9 \approx \mathbf{146\text{ bp}}$.<br><b>(b)</b> Contour length $= 5\times 10^9 \times 0.34\text{ nm} = 1.70\times 10^9\text{ nm} = 170\text{ cm}$. Compaction $= \dfrac{170\text{ cm}}{1\text{ cm}} = \mathbf{170}$.</p>`, r`Answer: (a) $\mathbf{146\text{ bp}}$ &nbsp;|&nbsp; (b) $\mathbf{170}$-fold`),
  ex('Example 6 · Protein Targeting Signal Mutants (GATE XL 2024 style)', r`<p>Predict the final cellular location of each engineered protein:<br><b>(i)</b> A lysosomal hydrolase whose N-glycan lacks the <b>M6P</b> modification.<br><b>(ii)</b> A cytosolic GFP fused with an N-terminal <b>amphipathic $\alpha$-helix</b>.<br><b>(iii)</b> An ER-resident chaperone (BiP) with its C-terminal <b>KDEL</b> deleted.<br><b>(iv)</b> A nuclear protein whose basic <b>NLS</b> is mutated to Ala.</p><p><b>Solution:</b><br><b>(i)</b> Fails to bind M6P receptor in TGN $\to$ <b>secreted extracellularly</b> (I-cell phenotype).<br><b>(ii)</b> Amphipathic $\alpha$-helix acts as MTS $\to$ <b>mitochondrial matrix</b>.<br><b>(iii)</b> No COPI retrieval from Golgi $\to$ <b>secreted extracellularly</b>.<br><b>(iv)</b> Cannot bind Importin-$\alpha/\beta$ $\to$ trapped in <b>cytosol</b>.</p>`, r`Answer: (i) Secreted · (ii) Mito matrix · (iii) Secreted · (iv) Cytosol`),
)}

${h3(10, 'Last-Minute High-Yield Exam Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`<b>Mitochondria:</b> OMM = <b>MAO</b> &amp; porins; IMS = adenylate kinase &amp; Cyt $c$; IMM = ETC, <b>SDH (Complex II)</b>, ATP synthase, cardiolipin; Matrix = PDH, TCA, $\beta$-ox.`,
  r`<b>Membranes &amp; Nernst:</b> Cholesterol buffers fluidity ($\uparrow$ below $T_m$, $\downarrow$ above $T_m$). Na$^+$/K$^+$-ATPase: <b>3 Na$^+$ out / 2 K$^+$ in</b> (ouabain). Bacterial <b>PTS</b>: Glc $\to$ G6P. $61.5/z$ mV at $37^\circ$C; pure vesicles need ionophores.`,
  r`<b>Targeting:</b> SRP $\to$ ER; <b>KDEL</b> $\to$ COPI; <b>M6P</b> $\to$ lysosome; <b>NLS</b>+Ran-GTP $\to$ nucleus (folded); <b>MTS</b> $\to$ mito (unfolded); <b>PTS1 (SKL)</b> $\to$ peroxisome (folded).`,
  r`<b>Cytoskeleton &amp; junctions:</b> MT (25 nm, 13 protofilaments, GTP), Actin (7 nm, ATP), IF (10 nm, nonpolar). <b>Desmosomes</b> = cadherins + IF. Colchicine (blocks assembly) vs Taxol (blocks disassembly).`,
  r`<b>Cycle &amp; chromatin:</b> G1 ($2N,2C$) $\to$ G2 ($2N,4C$) $\to$ Meiosis I ($1N,2C$) $\to$ II ($1N,1C$). Extrinsic <b>Casp-8</b> / Intrinsic <b>Casp-9</b> $\to$ <b>Casp-3</b>. Nucleosome = <b>147 bp</b> + H1. <b>HAT/HMT = writers</b>; HDAC/HDM = erasers.`,
])}
{{CTA}}`
