// GATE XL Biochemistry Ch 03: Metabolism
// Build and lint: node tools/notes/build_sheet.mjs bio/metabolism --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-metabolism.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Central pathways of bioenergetics and intermediary metabolism: glycolysis, gluconeogenesis, glycogen, TCA cycle, oxidative phosphorylation, pentose phosphate pathway, lipid β-oxidation & synthesis, amino acid catabolism & urea cycle, photosynthesis (light, Calvin, C4, CAM), hormonal regulation, and inborn errors of metabolism.',
  refs: ['Lehninger Principles of Biochemistry (Ch. 13–20)', 'Voet & Voet; Stryer Biochemistry', 'GATE XL1 · Biochemistry (2016–2026)'],
  scope: 'glycolysis & gluconeogenesis · glycogen · TCA & PDH · ETC & OxPhos · PPP · fatty acids, phospholipids & ketones · urea & N₂ fixation · photosynthesis · regulation & metabolic disorders.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (38 PYQs, 2016–2026)'],
  ['PYQ Split', 'Photosynthesis 42% · Glycolysis 16% · OxPhos 13% · TCA 11% · Lipids 8% · PPP 5% · N-metab 5%'],
  ['Format', '23 MCQ · 9 MSQ · 6 NAT'],
  ['Syllabus', 'GATE XL1 · Section I (Biochemistry)'],
])}
${MAP('Big-Picture Concept Map — Central Carbon & Nitrogen Hub', G.conceptMap, 'Catabolism converges on Acetyl-CoA and TCA to feed NADH/FADH₂ into oxidative phosphorylation; photosynthesis runs the reductive carbon cycle using light-derived ATP and NADPH.')}

${h3(1, 'Bioenergetics Foundations & Metabolic Overview')}
${C(r`<p>Cellular metabolism couples <b>exergonic catabolism</b> (fuel oxidation generating ATP, NADH, FADH₂, and NADPH) to <b>endergonic anabolism</b> (biosynthesis of macromolecules). Spontaneous reactions satisfy $\Delta G \lt 0$ under physiological concentrations, whereas $\Delta G^{\circ\prime}$ applies at $25^\circ\text{C}$, $1\text{ M}$ solutes, and $\text{pH } 7.0$.</p>`)}
${bento(
  span(6, F('Free Energy & Equilibrium', r`$\Delta G = \Delta G^{\circ\prime} + RT\ln Q,\quad \Delta G^{\circ\prime} = -RT\ln K'_{\text{eq}}$`, r`at $298\text{ K}$: $RT \approx 2.48\text{ kJ mol}^{-1}$; ATP hydrolysis $\Delta G^{\circ\prime} = -30.5\text{ kJ mol}^{-1}$`)),
  span(6, F('Redox Potential & $\\Delta G^{\\circ\\prime}$', r`$\Delta G^{\circ\prime} = -nF\Delta E^{\circ\prime},\quad \Delta E^{\circ\prime} = E^{\circ\prime}_{\text{acceptor}} - E^{\circ\prime}_{\text{donor}}$`, r`Faraday constant $F = 96.485\text{ kJ mol}^{-1}\text{ V}^{-1}$; $\Delta E^{\circ\prime} \gt 0 \implies$ spontaneous`)),
  span(6, F('Respiratory Quotient (RQ)', r`$\text{RQ} = \dfrac{\text{moles CO}_2\text{ produced}}{\text{moles O}_2\text{ consumed}}$`, r`Carbs $= 1.0$ · Proteins $\approx 0.8$ · Lipids $\approx 0.7$ · Mixed diet $\approx 0.82$`)),
  span(6, F('Energy Charge (Atkinson)', r`$\text{EC} = \dfrac{[\text{ATP}] + 0.5\,[\text{ADP}]}{[\text{ATP}] + [\text{ADP}] + [\text{AMP}]}$`, r`healthy cells maintain $\text{EC} \approx 0.85\text{–}0.95$; high EC inhibits catabolism`)),
)}
${box('key', 'Key Idea — Thermodynamic Coupling', r`<p>Endergonic reactions ($\Delta G \gt 0$) are driven forward by coupling to ATP hydrolysis ($\Delta G^{\circ\prime} = -30.5\text{ kJ mol}^{-1}$), making the overall $\Delta G_{\text{net}} \lt 0$. Phosphoryl-transfer potential order: <b>PEP ($-61.9$) &gt; 1,3-BPG ($-49.3$) &gt; Creatine-P ($-43.0$) &gt; ATP ($-30.5$) &gt; G6P ($-13.8\text{ kJ mol}^{-1}$)</b>.</p>`)}
${T('Key Activated Electron & Group Carriers',
  ['Carrier', 'Group / Electrons Carried', 'Primary Role in Metabolism', 'Key Vitamin Precursor'],
  [
    ['<b>ATP / ADP / AMP</b>', 'Phosphoryl group ($\\text{P}_i$, $\\text{PP}_i$)', 'Universal free-energy currency', 'Adenine + Ribose'],
    ['<b>NADH / NAD⁺</b>', '$2e^- + \\text{H}^+$ (hydride)', 'Catabolic oxidations → ETC', 'Niacin (B₃)'],
    ['<b>NADPH / NADP⁺</b>', '$2e^- + \\text{H}^+$ (hydride)', 'Anabolism (FA, sterols), GSH antioxidant', 'Niacin (B₃)'],
    ['<b>FADH₂ / FMNH₂</b>', '$2e^- + 2\\text{H}^+$ (tightly bound)', 'SDH, Acyl-CoA DH, Complex I/II', 'Riboflavin (B₂)'],
    ['<b>Coenzyme A (CoA-SH)</b>', 'Acyl groups (thioester)', 'Acetyl-CoA, fatty acyl-CoA activation', 'Pantothenate (B₅)'],
    ['<b>TPP / Biotin / PLP</b>', 'Aldehydes / CO₂ / Amino groups', 'PDH, TK / PC, ACC / Transaminases', 'B₁ / B₇ / B₆'],
  ],
)}

${h3(2, 'Glycolysis (EMP Pathway) — Steps, Enzymes & Regulation')}
${C(r`<p><b>Glycolysis</b> occurs in the <b>cytosol</b> of all cells and converts one 6-carbon <b>glucose</b> into two 3-carbon <b>pyruvate</b> molecules without requiring oxygen. It proceeds in two phases: an <b>energy-investment phase</b> (steps 1–5, consuming 2 ATP) and an <b>energy-payoff phase</b> (steps 6–10, yielding 4 ATP via substrate-level phosphorylation and 2 NADH). Net equation: $\text{Glucose} + 2\text{NAD}^+ + 2\text{ADP} + 2\text{P}_i \to 2\text{Pyruvate} + 2\text{NADH} + 2\text{H}^+ + 2\text{ATP} + 2\text{H}_2\text{O}$.</p>`)}
${MAP('Glycolysis (10 Steps) & Gluconeogenesis Bypasses', G.glycolysisFlow, 'Three irreversible steps (HK/GK, PFK-1, PK) are bypassed in gluconeogenesis by G6Pase, FBPase-1, and PC + PEPCK.')}
${grid(2,
  F('Three Irreversible Regulated Steps', r`<b>HK/GK · PFK-1 · PK</b>`, r`Large negative $\Delta G$ in vivo; primary control points bypassed in gluconeogenesis`),
  F('Net Glycolysis Yield (per Glucose)', r`$\text{Aerobic: } 2\text{ Pyr} + 2\text{ ATP} + 2\text{ NADH}$<br>$\text{Anaerobic: } 2\text{ Lactate} + 2\text{ ATP}$`, r`In yeast: $2\text{ Ethanol} + 2\text{ CO}_2 + 2\text{ ATP}$`),
)}
${grid(2,
  box('trap', 'Hexokinase vs Glucokinase', r`<p><b>HK I–III</b>: low $K_m$, <b>inhibited by G6P</b>. <b>Glucokinase (liver/β-cell)</b>: high $K_m$, <b>NOT inhibited by G6P</b> (<i>GATE XL 2026!</i>).</p>`),
  box('key', 'Aldolase Dual Specificity', r`<p>Cleaves <b>F-1,6-BP</b> $\rightleftharpoons$ DHAP + G3P; liver Aldolase B also cleaves <b>Fructose-1-P</b> (<i>GATE XL 2025 MSQ!</i>).</p>`),
)}
${MATRIX('Complete 10-Step Glycolysis Summary (Investment 1–5 · Payoff 6–10)',
  ['Step & Reaction', 'Enzyme (Class)', 'Energy / Cofactor', 'Key Regulatory Feature'],
  [
    ['1. Glucose $\\to$ G6P', '<b>Hexokinase / Glucokinase</b> ★', '$-1$ ATP (Mg²⁺)', 'HK $\\dashv$ G6P; GK not $\\dashv$ G6P'],
    ['2. G6P $\\rightleftharpoons$ F6P', 'Phosphoglucose isomerase', 'Reversible', 'Near equilibrium'],
    ['3. F6P $\\to$ F-1,6-BP', '<b>PFK-1</b> ★ (committed step)', '$-1$ ATP (Mg²⁺)', '$+$ AMP, F-2,6-BP; $\\dashv$ ATP, citrate, H⁺'],
    ['4. F-1,6-BP $\\rightleftharpoons$ DHAP + G3P', 'Aldolase (lyase)', '6C $\\to$ 2×3C', 'Also cleaves F-1-P (liver)'],
    ['5. DHAP $\\rightleftharpoons$ G3P', 'Triose phosphate isomerase (TPI)', 'Perfect enzyme', '$k_{\\text{cat}}/K_m \\approx 10^8\\text{ M}^{-1}\\text{s}^{-1}$'],
    ['6. 2 G3P $\\rightleftharpoons$ 2 1,3-BPG', 'GAPDH (dehydrogenase)', '$+2$ NADH, $+2\\text{ P}_i$', '$\\dashv$ Iodoacetate (Cys SH); arsenate uncouples'],
    ['7. 2 1,3-BPG $\\rightleftharpoons$ 2 3-PG', 'Phosphoglycerate kinase (PGK)', '$+2$ ATP (SLP)', 'Arsenate bypasses SLP here'],
    ['8. 2 3-PG $\\rightleftharpoons$ 2 2-PG', 'Phosphoglycerate mutase', '2,3-BPG primer', 'Mutase (isomerase)'],
    ['9. 2 2-PG $\\rightleftharpoons$ 2 PEP', 'Enolase (lyase)', '$-2\\text{ H}_2\\text{O}$ (Mg²⁺)', '$\\dashv$ <b>Fluoride (F⁻)</b> (used in blood tubes)'],
    ['10. 2 PEP $\\to$ 2 Pyruvate', '<b>Pyruvate kinase (PK)</b> ★', '$+2$ ATP (SLP)', '$+$ F-1,6-BP (feed-forward); $\\dashv$ ATP, Ala, PKA'],
  ],
)}
${grid(2,
  box('key', 'Fate of Pyruvate & NAD⁺ Regeneration', r`<p><b>1. Lactate (Anaerobic muscle, RBCs):</b> LDH reduces pyruvate $\to$ lactate, regenerating NAD⁺ so GAPDH can keep running.<br><b>2. Ethanol (Yeast):</b> Pyruvate decarboxylase (TPP, $-\text{CO}_2$) $\to$ acetaldehyde $\to$ ethanol (ADH).<br><b>3. Acetyl-CoA (Aerobic):</b> PDH complex in mitochondrial matrix.</p>`),
  box('trap', '2,3-BPG Shunt in Erythrocytes', r`<p>RBCs divert 1,3-BPG via bisphosphoglycerate mutase to <b>2,3-BPG</b>, which stabilizes deoxy-Hb (shifts O₂ curve right) while skipping PGK’s ATP synthesis (net 0 ATP on this branch).</p>`),
)}

${h3(3, 'Gluconeogenesis & Glycogen Metabolism')}
${C(r`<p><b>Gluconeogenesis</b> synthesizes glucose from non-carbohydrate precursors—<b>lactate</b> (Cori cycle), <b>alanine/glucogenic amino acids</b> (Cahill cycle), <b>glycerol</b>, and <b>propionyl-CoA</b> (odd-chain FAs)—primarily in the <b>liver</b> ($\sim 90\%$) and kidney cortex. It is <b>NOT</b> simply the reverse of glycolysis: <b>4 bypass enzymes</b> circumvent the 3 irreversible glycolytic steps at a cost of <b>4 ATP + 2 GTP + 2 NADH</b> per glucose.</p>`)}
${T('Gluconeogenesis Bypasses vs Glycolysis (Reciprocal Control)',
  ['Glycolytic Step', 'Gluconeogenesis Bypass Enzyme(s)', 'Compartment', 'Allosteric / Hormonal Control'],
  [
    ['Pyruvate $\\leftarrow$ PEP (PK)', '<b>Pyruvate carboxylase (PC)</b><br><b>PEPCK</b>', 'Mitochondria<br>Cytosol/Mito', 'PC $+$ <b>Acetyl-CoA</b> (biotin, $-1$ ATP)<br>PEPCK induced by glucagon/cortisol ($-1$ GTP)'],
    ['F6P $\\leftarrow$ F-1,6-BP (PFK-1)', '<b>Fructose-1,6-bisphosphatase (FBPase-1)</b>', 'Cytosol', '$+$ Citrate; $\\dashv$ <b>AMP, F-2,6-BP</b>'],
    ['Glucose $\\leftarrow$ G6P (HK/GK)', '<b>Glucose-6-phosphatase (G6Pase)</b>', 'ER lumen (liver/kidney)', 'Absent in muscle & brain (cannot export free Glc)'],
  ],
)}
${bento(
  span(12, F('Overall Gluconeogenesis Equation', r`$2\text{Pyr} + 4\text{ATP} + 2\text{GTP} + 2\text{NADH} + 2\text{H}^+ + 4\text{H}_2\text{O} \longrightarrow \text{Glc} + 4\text{ADP} + 2\text{GDP} + 6\text{P}_i + 2\text{NAD}^+$`, r`6 high-energy $\sim\text{P}$ consumed per glucose`)),
  span(12, F('F-2,6-BP: Master Bifunctional Switch', r`$\text{Insulin (dephos)} \to \text{PFK-2 ON} \to \uparrow\text{F-2,6-BP} \implies \text{Glycolysis ON}$<br>$\text{Glucagon/PKA (phos)} \to \text{FBPase-2 ON} \to \downarrow\text{F-2,6-BP} \implies \text{Gluconeogenesis ON}$`, r`single tandem enzyme controlled by PKA / PP1`)),
)}
${grid(2,
  DEF('Cori Cycle & Cahill (Glucose-Alanine) Cycle', r`<b>Cori Cycle:</b> Exercising muscle produces <i>lactate</i> $\to$ blood $\to$ liver converts lactate to glucose $\to$ blood $\to$ muscle (net shift of 4 ATP cost to liver).<br><b>Cahill Cycle:</b> Muscle exports <i>alanine</i> carrying both carbon skeleton and toxic NH₃ to the liver for gluconeogenesis + urea synthesis.`),
  box('key', 'Glycogen Metabolism (Liver vs Muscle)', r`<p><b>Glycogenesis:</b> G6P $\to$ G1P $\to$ UDP-Glucose (uses UTP) $\to$ <b>Glycogen synthase</b> ($\alpha$-1,4 bonds; primed by <i>glycogenin</i>) + <b>Branching enzyme</b> ($\alpha$-1,6).<br><b>Glycogenolysis:</b> <b>Glycogen phosphorylase</b> (PLP, phosphorolysis $\to$ G1P) + <b>Debranching enzyme</b> (transferase + $\alpha$-1,6-glucosidase).<br><i>Liver</i> maintains blood glucose; <i>muscle</i> lacks G6Pase and uses G6P locally for ATP.</p>`),
)}

${h3(4, 'PDH Complex & The Citric Acid (TCA / Krebs) Cycle')}
${C(r`<p>The <b>Pyruvate Dehydrogenase (PDH) complex</b> links cytosolic glycolysis to the mitochondrial TCA cycle by irreversibly decarboxylating pyruvate (3C) to <b>Acetyl-CoA (2C)</b> + CO₂ + NADH. It contains 3 enzymes (<b>E1</b>: pyruvate dehydrogenase, <b>E2</b>: dihydrolipoyl transacetylase, <b>E3</b>: dihydrolipoyl dehydrogenase) and <b>5 cofactors</b>: <b>TPP (B₁), Lipoate, CoA-SH (B₅), FAD (B₂), NAD⁺ (B₃)</b> ("<i>Tender Loving Care For Nancy</i>").</p>`)}
${SPLIT(G.tcaCycle, [
  F('Per Acetyl-CoA entering TCA', r`$3\text{ NADH} + 1\text{ FADH}_2 + 1\text{ GTP} + 2\text{ CO}_2$<br>$\approx 3(2.5) + 1(1.5) + 1 = \mathbf{10\text{ ATP}}$`, r`per glucose ($2\times$): $6\text{ NADH} + 2\text{ FADH}_2 + 2\text{ GTP} + 4\text{ CO}_2$`),
  F('PDH Link Reaction (per Glucose)', r`$2\text{ Pyr} + 2\text{ CoA} + 2\text{ NAD}^+ \to 2\text{ Acetyl-CoA} + 2\text{ CO}_2 + 2\text{ NADH}$`, r`yields $2\times 2.5 = 5\text{ ATP}$ in ETC`),
  F('Allosteric & Covalent Control', r`PDH: $\dashv$ AcCoA, NADH, ATP, PDK · $+$ ADP, Ca²⁺, insulin`, r`TCA: CS ($\dashv$ ATP/NADH/citrate) · IDH ($+$ ADP/Ca²⁺) · $\alpha$-KGDH ($+$ Ca²⁺)`),
  box('trap', 'PYQ Trap — 90% PDH Deficiency', r`<p>A 90% loss of PDH activity blocks pyruvate entry into TCA under aerobic conditions → pyruvate accumulates and is shunted to <b>lactate</b> (lactic acidosis) and alanine; Acetyl-CoA & TCA flux drop. (<i>GATE XL 2026!</i>)</p>`),
].join(''), 52)}
${grid(2,
  F('Anaplerotic & Cataplerotic Reactions', r`$\text{Pyruvate} + \text{CO}_2 + \text{ATP} \xrightarrow{\text{PC}} \text{OAA}$`, r`replenishes TCA intermediates diverted to heme, AA, FA & glucose`),
  box('key', 'Glyoxylate Cycle (Plants & Bacteria)', r`<p>Allows conversion of <b>fatty acids (Acetyl-CoA) into net glucose</b> (humans lack this). Bypasses the two CO₂-losing steps of TCA via <b>isocitrate lyase</b> and <b>malate synthase</b>.</p>`),
)}

${h3(5, 'Oxidative Phosphorylation — ETC, Chemiosmosis & Inhibitors')}
${C(r`<p><b>Oxidative phosphorylation</b> couples electron transfer from matrix NADH and FADH₂ to molecular O₂ along the inner mitochondrial membrane (IMM) to <b>proton pumping</b> into the intermembrane space (IMS). The resulting <b>proton-motive force</b> ($\Delta p = \Delta\Psi - \frac{2.3RT}{F}\Delta\text{pH}$) drives <b>F₀F₁ ATP Synthase (Complex V)</b> via Boyer’s <i>binding-change mechanism</i> (O, L, T conformations of $\beta$ subunits; rotating $c$-ring and $\gamma$ stalk).</p>`)}
${MAP('Electron Transport Chain, Proton Gradient & Classic Inhibitors', G.etcChemiosmosis, 'Electron flow order: NADH → Complex I → Q → Complex III → Cyt c → Complex IV → O₂ (FADH₂ bypasses Complex I via Complex II → Q).')}
${T('Mitochondrial Respiratory Complexes & Energy Coupling',
  ['Complex', 'Name & Prosthetic Groups', 'Electron Path', 'H⁺ Pumped', 'Classic Inhibitors'],
  [
    ['<b>I</b>', 'NADH Dehydrogenase (FMN, Fe-S)', 'NADH → CoQ', '<b>4 H⁺</b>', 'Rotenone, Amytal, Piericidin A'],
    ['<b>II</b>', 'Succinate DH (FAD, Fe-S, heme b)', 'Succinate → CoQ', '<b>0 H⁺</b>', 'Malonate (comp.), TTFA, Carboxin'],
    ['<b>III</b>', 'Cytochrome bc₁ (heme b, c₁, Rieske Fe-S)', 'QH₂ → Cyt c (Q-cycle)', '<b>4 H⁺</b>', 'Antimycin A, Myxothiazol'],
    ['<b>IV</b>', 'Cytochrome c Oxidase (Cu_A, heme a, a₃, Cu_B)', 'Cyt c → ½O₂ (H₂O)', '<b>2 H⁺</b>', 'CN⁻, CO, N₃⁻ (azide), H₂S'],
    ['<b>V</b>', 'F₀F₁ ATP Synthase ($c$-ring, $\\alpha_3\\beta_3\\gamma$)', 'H⁺ IMS → Matrix', '~4 H⁺ / ATP', 'Oligomycin (F₀), Venturicidin'],
  ],
)}
${bento(
  span(12, F('P/O Ratio & ATP Equivalents', r`$\text{NADH}: 10\text{ H}^+ / 4\text{ H}^+ = \mathbf{2.5\text{ ATP}} \quad|\quad \text{FADH}_2: 6\text{ H}^+ / 4\text{ H}^+ = \mathbf{1.5\text{ ATP}}$`, r`3 H⁺ through F₀ ring + 1 H⁺ for Pᵢ/ADP symport (ANT/PiC) = 4 H⁺/ATP`)),
  span(12, F('Cytosolic NADH Shuttle Systems', r`<b>Malate–Aspartate</b> (heart, liver, kidney) $\to$ matrix NADH ($2.5\text{ ATP}$) $\implies \mathbf{32\text{ ATP / Glc}}$<br><b>Glycerol-3-P</b> (muscle, brain) $\to$ FADH₂ ($1.5\text{ ATP}$) $\implies \mathbf{30\text{ ATP / Glc}}$`, r`IMM is impermeable to cytosolic NADH itself`)),
)}
${grid(2,
  MATRIX('Effect of ETC Blockers vs Uncouplers vs Oligomycin',
    ['Agent Type', 'O₂ Consumption', 'ATP Synthesis', 'Proton Gradient (Δp)'],
    [
      ['<b>CN⁻ / Rotenone / Antimycin A</b>', '<b>↓↓ Stops</b>', '<b>↓↓ Stops</b>', '↓↓ Collapses'],
      ['<b>Oligomycin (Complex V)</b>', '<b>↓↓ Stops</b>*', '<b>↓↓ Stops</b>', '<b>↑↑ Hyperpolarized</b>'],
      ['<b>DNP / FCCP / UCP1 (Uncoupler)</b>', '<b>↑↑ Surges</b>', '<b>↓↓ Stops (Heat!)</b>', '<b>↓↓ Dissipated</b>'],
    ],
  ),
  box('trap', 'Key Distinction — Oligomycin + Uncoupler', r`<p>*Oligomycin stops O₂ uptake because the back-pressure of $\Delta p$ halts proton pumping. Adding an <b>uncoupler (DNP/FCCP)</b> afterward immediately restores <b>high O₂ consumption</b> while ATP stays zero—whereas uncouplers cannot rescue CN⁻ or rotenone! Note: plant mitochondria also have an <b>alternative oxidase (AOX)</b> resistant to cyanide.</p>`),
)}

${h3(6, 'Pentose Phosphate Pathway (PPP / HMP Shunt)')}
${C(r`<p>The <b>PPP</b> operates in the <b>cytosol</b> (especially active in liver, adipose, adrenal cortex, mammary gland, and RBCs) with <b>no ATP produced or consumed</b>. It fulfills two vital functions: (1) generating <b>NADPH</b> for reductive biosynthesis and protecting RBCs from oxidative stress via glutathione reductase, and (2) supplying <b>Ribose-5-phosphate (R5P)</b> for nucleotide/nucleic acid synthesis.</p>`)}
${MAP('Pentose Phosphate Pathway — Oxidative & Non-Oxidative Phases', G.pppFlow, 'Oxidative phase yields 2 NADPH + 1 CO₂ + ribulose-5-P per G6P; non-oxidative phase interconverts 3C–7C sugars via transketolase (TPP) and transaldolase.')}
${bento(
  span(6, F('Oxidative Phase (Irreversible)', r`$\text{G6P} + 2\text{NADP}^+ \to \text{Ru5P} + 2\text{NADPH} + \text{CO}_2$`, r`rate-limiting: <b>G6PD</b> ($+$ NADP⁺; $\dashv$ NADPH)`)),
  span(6, F('Non-Oxidative Phase (Reversible)', r`$3\text{ C}_5\text{-P (15C)} \rightleftharpoons 2\text{ F6P} + 1\text{ G3P}$`, r`<b>TK</b>: 2C (<b>TPP/B₁</b>) · <b>TA</b>: 3C (no cofactor)`)),
)}
${grid(2,
  F('4 Modes of PPP Operation', r`1. R5P+NADPH · 2. R5P only · 3. NADPH recycle · 4. NADPH+ATP`, r`matches cellular nucleotide vs reducing-power demand`),
  box('trap', 'NADPH Yield & G6PD Deficiency', r`<p>Oxidative PPP yields <b>2 NADPH + 1 CO₂ / G6P</b> (<i>GATE XL 2026 NAT!</i>). <b>G6PD deficiency</b> triggers hemolytic anemia (Heinz bodies) under oxidative stress.</p>`),
)}

${h3(7, 'Lipid Metabolism — β-Oxidation, Synthesis, Phospholipids & Ketones')}
${C(r`<p>Fatty acids provide the highest energy density ($\sim 9\text{ kcal g}^{-1}$) because they are nearly fully reduced hydrocarbons. <b>β-Oxidation</b> breaks fatty acids down to Acetyl-CoA in the <b>mitochondrial matrix</b>, whereas <b>de novo fatty acid synthesis</b> builds palmitate (C16:0) from Acetyl-CoA in the <b>cytosol</b>—preventing futile cycling via spatial separation and <b>Malonyl-CoA</b> inhibition of CPT-I.</p>`)}
${MAP('Carnitine Shuttle, 4-Step β-Oxidation Spiral & Ketogenesis', G.betaOxidation, 'Each cycle shortens acyl-CoA by 2C, yielding 1 FADH₂ + 1 NADH + 1 Acetyl-CoA. Excess Acetyl-CoA in fasting liver feeds ketogenesis.')}
${bento(
  span(6, F('Palmitate (C16:0) Net ATP Yield', r`$7\text{ FADH}_2 + 7\text{ NADH} + 8\text{ AcCoA} - 2 = \mathbf{106\text{ ATP}}$`, r`general even-chain ($2n$ C): $(n-1)$ spirals, $n$ Acetyl-CoA`)),
  span(6, F('FA Synthesis (Palmitate)', r`$8\text{ AcCoA} + 7\text{ ATP} + 14\text{ NADPH} \to \text{Palmitate}$`, r`rate-limiting: <b>ACC</b> (biotin; $+$ citrate, insulin; $\dashv$ glucagon/AMPK)`)),
)}
${grid(2,
  box('key', 'Odd-Chain & Unsaturated FAs', r`<p><b>Odd-chain FAs</b> yield a final <b>Propionyl-CoA (3C)</b> → Succinyl-CoA (<i>biotin + Vitamin B₁₂</i>), which is <b>glucogenic</b>! Unsaturated FAs need <i>enoyl-CoA isomerase</i> (and <i>2,4-dienoyl-CoA reductase</i> for polyunsaturated).</p>`),
  box('key', 'Ketogenesis (Liver Mitochondria)', r`<p>During fasting/diabetes, excess Acetyl-CoA forms <b>HMG-CoA</b> → <b>acetoacetate</b>, <b>D-β-OH-butyrate</b>, and <b>acetone</b>. Liver <i>cannot</i> use ketones (lacks <b>SCOT / thiophorase</b>); brain & heart oxidize them during starvation.</p>`),
)}
${MATRIX('Key Lipid Biosynthesis & Transport Pathways',
  ['Pathway', 'Location & Key Enzyme', 'Core Concept / GATE XL Fact'],
  [
    ['<b>De novo FA Synthesis</b>', 'Cytosol · <b>ACC</b> & <b>FAS complex</b> (ACP)', 'Builds 2C units using Malonyl-CoA & NADPH; stops at C16:0 (palmitate); citrate shuttle exports Acetyl-CoA'],
    ['<b>Kennedy Pathway</b>', 'ER membrane · Phosphocholine cytidylyltransferase', 'Major route for <b>phospholipid (PC / PE) biosynthesis</b> via CDP-choline/CDP-ethanolamine + DAG (<i>GATE XL 2026!</i>)'],
    ['<b>Cholesterol Synthesis</b>', 'Cytosol/ER · <b>HMG-CoA reductase</b> ★', 'Acetyl-CoA → HMG-CoA → Mevalonate → IPP/DMAPP → Squalene → Cholesterol. <b>Statins</b> competitively inhibit HMG-CoA reductase'],
    ['<b>Lipoproteins</b>', 'Blood plasma', 'Chylomicrons (dietary TG) → VLDL (hepatic TG) → LDL (delivers chol. to tissues) → HDL (reverse chol. transport)'],
  ],
)}

${h3(8, 'Nitrogen Metabolism — Amino Acids, Urea Cycle & N₂ Fixation')}
${C(r`<p>Unlike carbohydrates and fats, excess amino acids <b>cannot be stored</b>. Their $\alpha$-amino groups are collected via <b>transamination</b> (PLP-dependent aminotransferases transferring $-\text{NH}_2$ to $\alpha$-KG → <b>glutamate</b>), released as toxic $\text{NH}_4^+$ by <b>glutamate dehydrogenase (GDH)</b> in liver mitochondria, and detoxified into water-soluble <b>urea</b> for renal excretion. The remaining carbon skeletons are <b>glucogenic</b> (pyruvate/TCA), <b>ketogenic</b> (<b>leucine, lysine</b> only!), or both (Phe, Tyr, Trp, Ile, Thr).</p>`)}
${MAP('Urea Cycle — Mitochondrial & Cytosolic Compartments', G.ureaCycle, 'CPS-I & OTC run in the mitochondrial matrix; ASS, ASL & Arginase run in the cytosol. Fumarate re-enters the TCA cycle (Krebs bicycle).')}
${grid(2,
  F('Overall Urea Cycle Equation', r`$\text{NH}_4^+ + \text{HCO}_3^- + \text{Asp} + 3\text{ATP} \to \text{Urea} + \text{Fum} + 2\text{ADP} + \text{AMP} + \text{PP}_i$`, r`4 high-energy $\sim\text{P}$ bonds consumed`),
  DEF('Regulation of CPS-I & Excretion Modes', r`<b>CPS-I</b> requires <b>N-acetylglutamate (NAG)</b> as obligate activator. Animals are <b>ammonotelic</b> (fish, NH₃), <b>ureotelic</b> (mammals, urea), or <b>uricotelic</b> (birds/reptiles, uric acid).`),
)}
${box('trap', 'Nitrogenase Complex (Biological N₂ Fixation)', r`<p>Converts inert $\text{N}_2 \to \text{NH}_3$ in diazotrophs (<i>Rhizobium, Azotobacter, Anabaena</i>): $\text{N}_2 + 8\text{H}^+ + 8e^- + \mathbf{16\text{ ATP}} \to 2\text{NH}_3 + \text{H}_2 + 16\text{ADP} + 16\text{P}_i$. Contains Fe-protein + MoFe-protein; <b>irreversibly inactivated by O₂</b> (protected by <i>leghemoglobin</i> in root nodules & thick-walled <i>heterocysts</i> in cyanobacteria).</p>`)}

${h3(9, 'Photosynthesis — Light Reactions (Z-Scheme) & Carbon Fixation')}
${C(r`<p><b>Photosynthesis is the single highest-weightage subtopic in GATE XL Metabolism (16 of 38 PYQs, 42%!).</b> It converts light energy into chemical energy across two stages: (1) <b>Light reactions</b> in thylakoid membranes (Z-scheme, photolysis of H₂O, ATP & NADPH generation), and (2) <b>Dark / Carbon-fixation reactions</b> in the chloroplast stroma (Calvin–Benson C3 cycle, plus C4 and CAM adaptations to curb photorespiration).</p>`)}
${MAP('Photosynthetic Z-Scheme — Electron Flow from H₂O to NADPH', G.photosynthesisZ, 'Non-cyclic linear path: H₂O → PSII (P680) → Pheo → PQ → Cyt b₆f → PC → PSI (P700) → A₀/A₁/Fe-S → Fd → FNR → NADPH. Cyclic flow recycles e⁻ from Fd back to PQ/Cyt b₆f to make extra ATP (no O₂, no NADPH).')}
${T('Light-Reaction Complexes & Photophosphorylation',
  ['Assembly / Carrier', 'Location', 'Primary Function / Key Fact'],
  [
    [r`<b>Photosystem II (P680)</b>`, r`Grana (stacked thylakoids)`, r`Splits water via Mn₄CaO₅ OEC ($2\text{H}_2\text{O} \to \text{O}_2 + 4\text{H}^+ + 4e^-$); reduces PQ → PQH₂. Inhibited by <b>DCMU (diuron)</b>.`],
    [r`<b>Cytochrome b₆f</b>`, r`Uniformly distributed`, r`Transfers $e^-$ from PQH₂ → oxidized <b>plastocyanin (PC)</b>; pumps H⁺ into thylakoid lumen (Q-cycle).`],
    [r`<b>Photosystem I (P700)</b>`, r`Stroma lamellae (unstacked)`, r`Receives $e^-$ from PC; drives $e^-$ to ferredoxin (Fd) → FNR → <b>NADPH</b>. Inhibited by <b>Paraquat</b>.`],
    [r`<b>ATP Synthase (CF₀CF₁)</b>`, r`Stroma lamellae`, r`Uses lumen→stroma H⁺ gradient (PMF mostly $\Delta\text{pH}$) to make stroma ATP for Calvin cycle.`],
  ],
)}
${box('key', 'Generalized Equation & Van Niel Hypothesis (GATE XL 2025)', r`<p>Comparing oxygenic green plants ($\text{CO}_2 + 2\text{H}_2\text{O} \to (\text{CH}_2\text{O}) + \text{H}_2\text{O} + \text{O}_2$) with anoxygenic purple sulfur bacteria ($\text{CO}_2 + 2\text{H}_2\text{S} \to (\text{CH}_2\text{O}) + \text{H}_2\text{O} + 2\text{S}$) revealed the general formula $\text{CO}_2 + 2\text{H}_2\text{A} \xrightarrow{h\nu} (\text{CH}_2\text{O}) + \text{H}_2\text{O} + 2\text{A}$, proving <b>O₂ comes from H₂O, not CO₂</b>.</p>`)}
${MATRIX('Calvin Cycle (C3) vs C4 (Hatch–Slack) vs CAM Pathways',
  ['Feature', 'C3 Cycle (Wheat, Rice)', 'C4 Pathway (Sugarcane, Maize)', 'CAM Pathway (Pineapple, Agave)'],
  [
    ['<b>Primary CO₂ Acceptor</b>', 'RuBP (5C)', 'PEP (3C) in mesophyll', 'PEP (3C) at night'],
    ['<b>Primary Enzyme</b>', '<b>RuBisCO</b>', '<b>PEP carboxylase</b> (mesophyll)', '<b>PEP carboxylase</b> (night)'],
    ['<b>First Stable Product</b>', '<b>3-PGA (3C)</b>', '<b>Oxaloacetate / OAA (4C)</b>', '<b>Oxaloacetate / Malate (4C)</b>'],
    ['<b>Separation of Fixation</b>', 'None (single cell)', '<b>Spatial</b> (Kranz anatomy: M vs BS)', '<b>Temporal</b> (Night vs Day)'],
    ['<b>Decarboxylation</b>', '—', '<b>Malic enzyme</b> (NADP-ME), PEPCK, or NAD-ME', 'Malic enzyme (in vacuole→cytosol)'],
    ['<b>Energy Cost / CO₂</b>', '<b>3 ATP + 2 NADPH</b>', '<b>5 ATP + 2 NADPH</b>', '<b>5–6 ATP + 2 NADPH</b>'],
    ['<b>Cost per Glucose (6 CO₂)</b>', '<b>18 ATP + 12 NADPH</b>', '<b>30 ATP + 12 NADPH</b>', '<b>30+ ATP + 12 NADPH</b>'],
    ['<b>Photorespiration</b>', 'High (hot/dry conditions)', 'Minimal / Negligible', 'Minimal (stomata closed by day)'],
  ],
)}
${grid(2,
  DEF('3 Phases of Calvin–Benson Cycle', r`<b>1. Fixation:</b> $3\text{ RuBP} + 3\text{ CO}_2 \xrightarrow{\text{RuBisCO}} 6\text{ 3-PGA}$ (activated by light/high pH/Mg²⁺/RuBisCO activase).<br><b>2. Reduction:</b> $6\text{ 3-PGA} \xrightarrow{6\text{ATP},\,6\text{NADPH}} 6\text{ G3P}$ (1 exits as net product).<br><b>3. Regeneration:</b> $5\text{ G3P} \xrightarrow{3\text{ATP}} 3\text{ RuBP}$ (uses TK, TA, aldolase, SBPase, PRK).`),
  box('trap', 'Photorespiration (C2 Cycle) & Malic Enzymes', r`<p>When RuBisCO fixes <b>O₂ instead of CO₂</b>, it produces 1 <b>3-PGA</b> + 1 <b>2-phosphoglycolate</b> (toxic), salvaged across <b>chloroplast → peroxisome → mitochondrion</b> (losing 25% of fixed C as CO₂ and costing ATP). In C4/CAM, <b>malic enzymes</b> decarboxylate malate $\to$ pyruvate + CO₂ + NAD(P)H to concentrate CO₂ around RuBisCO! (<i>GATE XL 2025 MSQ!</i>)</p>`),
)}

${h3(10, 'Hormonal & Allosteric Regulation of Metabolism')}
${C(r`<p>Metabolic homeostasis coordinates tissues across the <b>fed–fasted cycle</b> via antagonistic peptide hormones. <b>Insulin</b> (pancreatic $\beta$-cells, high blood glucose) promotes <b>dephosphorylation</b> (PP1 activation) and anabolic storage; <b>Glucagon</b> ($\alpha$-cells, low glucose) and <b>Epinephrine</b> (adrenal medulla, stress/exercise) activate <b>cAMP/PKA phosphorylation cascades</b> to mobilize fuel.</p>`)}
${MATRIX('Fed State (High Insulin/Glucagon) vs Fasting/Starvation (Low Insulin/Glucagon)',
  ['Pathway / Organ', 'Fed State (Insulin ↑)', 'Fasting / Exercise (Glucagon / Epi ↑)', 'Key Regulatory Switch'],
  [
    ['<b>Glycolysis (Liver)</b>', '<b>ON ↑</b>', '<b>OFF ↓</b>', 'PFK-2 ↑ F-2,6-BP (insulin); PK dephos.'],
    ['<b>Gluconeogenesis (Liver)</b>', '<b>OFF ↓</b>', '<b>ON ↑</b>', 'PEPCK & G6Pase induced; FBPase-1 active'],
    ['<b>Glycogen Synthesis</b>', '<b>ON ↑</b>', '<b>OFF ↓</b>', 'Glycogen synthase active when <b>dephos.</b>'],
    ['<b>Glycogenolysis</b>', '<b>OFF ↓</b>', '<b>ON ↑</b>', 'Glycogen phosphorylase active when <b>phos.</b>'],
    ['<b>Lipogenesis (Liver/Adipose)</b>', '<b>ON ↑</b>', '<b>OFF ↓</b>', 'ACC active (dephos., citrate); malonyl-CoA ↑'],
    ['<b>Lipolysis & β-Oxidation</b>', '<b>OFF ↓</b>', '<b>ON ↑</b>', 'HSL phos. (PKA); CPT-I uninhibited (malonyl-CoA ↓)'],
    ['<b>Ketogenesis (Liver)</b>', '<b>OFF ↓</b>', '<b>ON ↑</b> (prolonged)', 'Excess Acetyl-CoA + low OAA'],
    ['<b>Protein / Urea</b>', 'Synthesis ↑', 'Catabolism ↑ (muscle→Ala)', 'Cortisol & glucagon upregulate urea enzymes'],
  ],
)}
${grid(2,
  DEF('AMPK — Cellular Energy Sensor', r`Activated by rising <b>AMP/ATP ratio</b> during exercise or hypoxia. AMPK switches <b>OFF anabolism</b> (inhibits ACC, HMG-CoA reductase, mTOR, glycogen synthase) and switches <b>ON catabolism</b> (GLUT4 translocation, PFK-2 activation in heart, β-oxidation).`),
  box('key', 'Starvation Fuel Hierarchy (Days → Weeks)', r`<p><b>0–4 h:</b> Absorptive dietary glucose.<br><b>4–24 h:</b> Liver glycogenolysis → gluconeogenesis.<br><b>1–3 days:</b> Gluconeogenesis (muscle Ala, adipose glycerol) peaks.<br><b>&gt;3 days:</b> Brain adapts to <b>ketone bodies</b> ($\sim 60\text{–}70\%$ of fuel), sparing muscle protein.</p>`),
)}

${h3(11, 'Metabolic Disorders (Inborn Errors & Clinical Biochemistry)')}
${C(r`<p>Single-enzyme deficiencies disrupt flux through core pathways, causing substrate accumulation, toxic bypass metabolites, or energy failure. Memorize the exact <b>deficient enzyme</b>, <b>accumulated metabolite</b>, and <b>hallmark presentation</b> for each high-yield disorder.</p>`)}
${T('High-Yield Metabolic & Glycogen Storage Disorders',
  ['Disorder', 'Deficient Enzyme', 'Accumulation / Pathway', 'Classic Clinical Hallmarks'],
  [
    ['<b>Phenylketonuria (PKU)</b>', 'Phenylalanine hydroxylase (or BH₄)', 'Phenylalanine, phenylpyruvate', 'Intellectual disability, musty odor, fair skin/hair; Tyr becomes essential'],
    ['<b>Alkaptonuria</b>', 'Homogentisate 1,2-dioxygenase', 'Homogentisic acid (Tyr catab.)', 'Urine turns black on standing; ochronosis & arthritis'],
    ['<b>Maple Syrup Urine (MSUD)</b>', 'Branched-chain $\\alpha$-ketoacid DH', 'Leu, Ile, Val & ketoacids', 'Sweet/maple-odor urine, neurotoxicity (needs B₁, B₂, B₃, B₅, lipoate)'],
    ['<b>Classic Galactosemia</b>', 'Gal-1-P uridyltransferase (GALT)', 'Galactose-1-P, galactitol', 'Cataracts, hepatomegaly, jaundice after milk; avoid lactose'],
    ['<b>von Gierke (GSD Type I)</b>', '<b>Glucose-6-phosphatase</b>', 'Liver/kidney glycogen, G6P', 'Severe fasting hypoglycemia, lactic acidosis, hyperuricemia, hyperlipidemia'],
    ['<b>Pompe (GSD Type II)</b>', 'Lysosomal $\\alpha$-1,4-glucosidase', 'Lysosomal glycogen', 'Cardiomegaly, hypotonia ("floppy infant")'],
    ['<b>McArdle (GSD Type V)</b>', 'Muscle glycogen phosphorylase', 'Muscle glycogen', 'Exercise intolerance, painful cramps, myoglobinuria, "second-wind"'],
    ['<b>G6PD Deficiency</b>', 'Glucose-6-P dehydrogenase', 'Low NADPH / GSH (PPP)', 'X-linked hemolytic anemia under oxidative stress, Heinz bodies'],
    ['<b>MCAD Deficiency</b>', 'Medium-chain acyl-CoA DH', 'C₆–C₁₀ dicarboxylic acids', 'Non-ketotic fasting hypoglycemia, sudden infant death risk'],
    ['<b>Ornithine Transcarbamylase</b>', 'OTC (urea cycle, mito)', 'Carbamoyl-P → orotic acid, NH₄⁺', 'X-linked hyperammonemia, lethargy, cerebral edema'],
    ['<b>Lesch–Nyhan Syndrome</b>', 'HGPRT (purine salvage)', 'Uric acid (de novo ↑)', 'Hyperuricemia, gout, choreoathetosis, self-mutilation'],
    ['<b>Tay–Sachs Disease</b>', 'Hexosaminidase A', 'GM₂ ganglioside (lysosome)', 'Cherry-red macular spot, neurodegeneration, no hepatomegaly'],
  ],
)}

${h3(12, 'Worked Examples — GATE XL PYQ Archetypes')}
${box('key', 'NAT Quick-Check Rules', r`<p>Use modern P/O ratios (<b>2.5 ATP/NADH</b>, <b>1.5 ATP/FADH₂</b>) unless a question explicitly states legacy values (3 / 2). Always subtract <b>2 ATP equivalents</b> for fatty acid activation ($\text{ATP} \to \text{AMP} + \text{PP}_i$).</p>`)}
${grid(2,
  ex('Example 1 · ATP Yield of Glucose (Shuttle Dependence)', r`<p>Calculate the net ATP yield from complete aerobic oxidation of 1 mole of glucose via the <b>malate–aspartate shuttle</b> vs the <b>glycerol-3-P shuttle</b> (using modern P/O ratios: NADH $= 2.5$, FADH₂ $= 1.5$).</p><p><b>Step-by-step:</b><br>• Glycolysis: $2\text{ ATP (SLP)} + 2\text{ NADH (cytosolic)}$.<br>• PDH (2×): $2\text{ NADH} = 5.0\text{ ATP}$.<br>• TCA (2×): $2\text{ GTP} + 6\text{ NADH (15 ATP)} + 2\text{ FADH}_2\text{ (3 ATP)} = 20.0\text{ ATP}$.<br>• Subtotal before cytosolic NADH $= 2 + 5 + 20 = 27\text{ ATP}$.<br>• Malate–Aspartate ($2\times 2.5 = 5\text{ ATP}$): $27 + 5 = 32$.<br>• Glycerol-3-P ($2\times 1.5 = 3\text{ ATP}$): $27 + 3 = 30$.</p>`, r`Answer: <b>32 ATP</b> (Mal–Asp) / <b>30 ATP</b> (G3P)`),
  ex('Example 2 · Complete β-Oxidation of Palmitate (C16:0)', r`<p>Compute the net ATP yield when 1 mole of palmitic acid (C16:0) is completely oxidized to CO₂ and H₂O in liver mitochondria.</p><p><b>Step-by-step:</b><br>• Number of β-oxidation spirals $= \frac{16}{2} - 1 = 7$.<br>• Acetyl-CoA molecules produced $= \frac{16}{2} = 8$.<br>• From 7 spirals: $7\text{ FADH}_2 (7 \times 1.5 = 10.5) + 7\text{ NADH} (7 \times 2.5 = 17.5) = 28.0\text{ ATP}$.<br>• From 8 Acetyl-CoA in TCA: $8 \times 10 = 80.0\text{ ATP}$.<br>• Gross ATP $= 28 + 80 = 108\text{ ATP}$.<br>• Subtract activation cost (ATP $\to$ AMP + PPᵢ) $= \mathbf{-2\text{ ATP}}$.<br>• Net ATP $= 108 - 2 = \mathbf{106\text{ ATP}}$.</p>`, r`Answer: <b>106 ATP net</b> (per palmitate)`),
)}
${grid(2,
  ex('Example 3 · ΔG°′ from Redox Potentials (NAT)', r`<p>Given $E^{\circ\prime}(\text{NAD}^+/\text{NADH}) = -0.320\text{ V}$ and $E^{\circ\prime}(\tfrac{1}{2}\text{O}_2/\text{H}_2\text{O}) = +0.816\text{ V}$, calculate $\Delta G^{\circ\prime}$ for transferring $2e^-$ from NADH to O₂ ($F = 96.485\text{ kJ mol}^{-1}\text{ V}^{-1}$).</p><p><b>Step-by-step:</b><br>• $\Delta E^{\circ\prime} = E^{\circ\prime}_{\text{acc}} - E^{\circ\prime}_{\text{don}} = +0.816 - (-0.320) = +1.136\text{ V}$.<br>• $\Delta G^{\circ\prime} = -nF\Delta E^{\circ\prime} = -(2)(96.485)(1.136)$.<br>• $\Delta G^{\circ\prime} = -219.2\text{ kJ mol}^{-1}$ (enough energy to synthesize $\sim 2.5\text{ ATP}$ at cellular $\Delta G_p \approx +50\text{ kJ mol}^{-1}$).</p>`, r`Answer: $\Delta G^{\circ\prime} \approx \mathbf{-219.2\text{ kJ mol}^{-1}}$`),
  ex('Example 4 · Respiratory Quotient (RQ) Calculation', r`<p>Determine the exact RQ for complete oxidation of tripalmitin ($\text{C}_{51}\text{H}_{98}\text{O}_6$) and compare it with glucose ($\text{C}_6\text{H}_{12}\text{O}_6$).</p><p><b>Step-by-step:</b><br>• <b>Glucose:</b> $\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \to 6\text{CO}_2 + 6\text{H}_2\text{O} \implies \text{RQ} = 6/6 = \mathbf{1.00}$.<br>• <b>Tripalmitin:</b> $\text{C}_{51}\text{H}_{98}\text{O}_6 + \frac{145}{2}\text{O}_2 \to 51\text{CO}_2 + 49\text{H}_2\text{O}$.<br>  Check O balance: $6 + 145 = 151 = 2(51) + 49$.<br>• $\text{RQ} = \dfrac{51}{72.5} \approx \mathbf{0.703}$.</p>`, r`Answer: Lipid RQ $\approx \mathbf{0.70}$ · Glucose RQ $= \mathbf{1.00}$`),
)}
${grid(2,
  ex('Example 5 · ETC Inhibitor & Uncoupler Rescue', r`<p>Isolated respiring mitochondria supplied with <b>succinate</b>, ADP, and Pᵢ are sequentially treated with: (1) <b>Rotenone</b>, (2) <b>Oligomycin</b>, (3) <b>DNP</b>, and (4) <b>KCN</b>. Predict the O₂ consumption rate after each step.</p><p><b>Step-by-step:</b><br>• <b>(1) Rotenone:</b> blocks Complex I only; succinate feeds <i>Complex II</i> → <b>O₂ uptake continues normally!</b><br>• <b>(2) Oligomycin:</b> blocks F₀ proton channel → high $\Delta p$ stalls ETC → <b>O₂ uptake drops sharply.</b><br>• <b>(3) DNP:</b> uncouples (dissipates $\Delta p$ as heat) → <b>O₂ uptake surges rapidly</b> (ATP remains 0).<br>• <b>(4) KCN:</b> blocks Complex IV → <b>O₂ uptake stops completely.</b></p>`, r`Answer: <b>Normal → ↓ → ↑↑ → 0</b>`),
  ex('Example 6 · PPP & Photosynthesis Stoichiometry', r`<p><b>(a)</b> How many moles of NADPH are produced when 3 moles of G6P pass through the oxidative PPP? <b>(b)</b> Compare total ATP + NADPH required to fix 6 CO₂ into 1 glucose in <b>C3</b> vs <b>C4</b> plants.</p><p><b>Step-by-step:</b><br>• <b>(a)</b> Oxidative PPP yields $2\text{ NADPH} + 1\text{ CO}_2$ per G6P (G6PD + 6-PGDH) $\implies 3 \times 2 = \mathbf{6\text{ mol NADPH}}$.<br>• <b>(b)</b> C3 Calvin cycle uses $3\text{ ATP} + 2\text{ NADPH}$ per CO₂ $\implies 6\times = \mathbf{18\text{ ATP} + 12\text{ NADPH}}$. C4 adds $2\text{ ATP}$ per CO₂ for PEP regeneration (PPDK: ATP $\to$ AMP + PPᵢ) $\implies \mathbf{30\text{ ATP} + 12\text{ NADPH}}$.</p>`, r`Answer: <b>(a) 6 NADPH · (b) 18 vs 30 ATP (+12 NADPH)</b>`),
)}

${h3(13, 'Last-Minute GATE XL Revision Checklist')}
${PTS('Must-Know Facts Before Entering the Exam Hall', [
  r`<b>Glycolysis vs Gluconeogenesis:</b> HK (inhibited by G6P) vs GK (not inhibited); PFK-1 vs FBPase-1 (switched by F-2,6-BP); PK vs PC+PEPCK; Fluoride inhibits enolase.`,
  r`<b>Energy Yields (Modern P/O 2.5 / 1.5):</b> Glucose $= 30$ (G3P shuttle) or $32$ (Mal–Asp); Palmitate (C16:0) $= 106\text{ ATP}$ net; TCA per Acetyl-CoA $= 3\text{ NADH} + 1\text{ FADH}_2 + 1\text{ GTP} + 2\text{ CO}_2\ (10\text{ ATP})$.`,
  r`<b>OxPhos Inhibitors:</b> I = Rotenone/Amytal · II = Malonate · III = Antimycin A · IV = CN⁻/CO/N₃⁻ · V = Oligomycin · Uncouplers = DNP/FCCP/UCP1 (O₂ ↑, ATP ↓, heat ↑).`,
  r`<b>PPP & Lipids:</b> Oxidative PPP gives <b>2 NADPH + 1 CO₂ / G6P</b>; Transketolase needs <b>TPP (B₁)</b>; CPT-I inhibited by <b>Malonyl-CoA</b>; <b>Kennedy pathway</b> = phospholipid biosynthesis; liver lacks SCOT (cannot burn ketones).`,
  r`<b>Photosynthesis (42% of PYQs):</b> Z-scheme H₂O → PSII → PQ → Cyt b₆f → PC → PSI → Fd → NADPH; C3 = RuBisCO → 3-PGA (18 ATP, 12 NADPH); C4 = PEP-C → OAA (30 ATP, 12 NADPH, Kranz anatomy); CAM = temporal separation.`,
  r`<b>Nitrogen & Disorders:</b> Urea cycle uses 4 ~P (CPS-I activated by NAG; fumarate → TCA); Nitrogenase = 16 ATP/N₂; von Gierke = G6Pase; PKU = PAH; Galactosemia = GALT; G6PD deficiency = hemolytic anemia.`,
])}
{{CTA}}`
