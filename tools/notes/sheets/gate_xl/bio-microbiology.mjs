// GATE XL Microbiology Ch 01 (bio/microbiology) — Comprehensive Revision Sheet
// Build and lint: node tools/notes/build_sheet.mjs bio/microbiology --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-microbiology.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE XL (XL3) Microbiology revision sheet covering history, sterilization kinetics (D/Z/F₀), 16S rRNA taxonomy, prokaryotic envelope & flagella, batch/Monod/chemostat growth, metabolism & methanogenesis, Hfr genetics, virology & Baltimore I–VII, toxins, antimicrobials, and biogeochemical ecology.',
  refs: ['GATE XL Official Syllabus · XL3 Microbiology (2016–2026)', 'Prescott · Brock · Pelczar Microbiology'],
  scope: 'history · sterilization (D/Z/F₀) · taxonomy & 16S rRNA · prokaryotic structure · growth & chemostat · metabolism · genetics & Hfr · virology · pathogenesis · antimicrobials · ecology.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High · 135 PYQs (2016–2026)'],
  ['Top Subtopics', 'Structure (23) · Growth (18) · Metab. (16) · Steril. (13)'],
  ['Format', '85 MCQ · 28 MSQ · 22 NAT'],
  ['Section', 'GATE XL · XL3 Microbiology'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'From Pasteur & Koch pure-culture foundations to prokaryotic physiology, genetics, virology, host–pathogen interactions, and ecosystem cycling.')}

${h3(1, 'History of Microbiology & Landmark Discoveries')}
${C(r`<p>GATE XL frequently tests <b>who disproved spontaneous generation</b> (MSQ favorite), <b>Koch’s postulates</b>, and the origins of pure-culture and vaccination techniques.</p>`)}
${MATRIX('Key Scientists & Milestone Contributions',
  ['Scientist (Era)', 'Breakthrough / Experiment', 'High-Yield GATE Note'],
  [
    ['<b>Antonie van Leeuwenhoek</b> (1676)', 'Single-lens microscope; first observed “animalcules”', 'Father of Microbiology & Protozoology'],
    ['<b>Francesco Redi</b> (1668)', 'Meat-in-jars (open vs gauze vs sealed)', 'First experimental challenge to spontaneous generation (maggots)'],
    ['<b>Lazzaro Spallanzani</b> (1765)', 'Boiled broth in hermetically sealed flasks', 'Countered Needham; critics claimed “vital force” (air) excluded'],
    ['<b>Louis Pasteur</b> (1861)', 'Swan-neck flask; fermentation; rabies/anthrax vaccines', 'Definitively disproved spontaneous generation; pasteurization'],
    ['<b>John Tyndall</b> (1877)', 'Dust-free box; intermittent boiling (Tyndallization)', 'Discovered heat-resistant bacterial endospores (with F. Cohn)'],
    ['<b>Robert Koch</b> (1876–1884)', 'Pure culture (agar, with Hesse); anthrax, TB, cholera', '<b>Koch’s postulates</b> link one microbe to one disease'],
    ['<b>Joseph Lister</b> (1867)', 'Carbolic acid (phenol) antiseptic surgery', 'Father of Antiseptic Surgery'],
    ['<b>Edward Jenner</b> (1796) / <b>A. Fleming</b> (1928)', 'Smallpox cowpox vaccine / Penicillin (<i>P. notatum</i>)', 'Immunization foundation / first true antibiotic'],
    ['<b>Winogradsky & Beijerinck</b> (1880s)', 'Enrichment culture; lithotrophy; N₂ fixation; TMV', 'Microbial ecology & “contagium vivum fluidum”'],
    ['<b>Carl Woese</b> (1977)', '16S/18S rRNA oligonucleotide phylogenetics', 'Three-domain tree: <b>Bacteria, Archaea, Eukarya</b>'],
  ],
)}
${grid(2,
  STEPS('Koch’s Postulates & Key Exceptions', [
    r`Microbe present in <b>all diseased</b> hosts, absent in healthy hosts.`,
    r`Isolate and grow in <b>pure culture</b> outside the host.`,
    r`Pure culture causes the <b>same disease</b> in a healthy susceptible host.`,
    r`<b>Re-isolate</b> the identical microbe from the experimentally infected host.`,
    r`<b>Exceptions:</b> obligate intracellular/uncultivable pathogens (<i>M. leprae</i>, <i>T. pallidum</i>), asymptomatic carriers, polymicrobial disease.`,
  ]),
  box('key', 'MSQ Alert — Disproving Spontaneous Generation', r`<p><b>Disproved it:</b> Redi, Spallanzani, Pasteur, Tyndall, Schulze & Schwann (acid/heated air).<br><b>Supported it:</b> John Needham (briefly boiled mutton gravy sealed with corks).<br><b>Molecular Koch’s postulates</b> (Falkow) link a specific <b>virulence gene</b> rather than the whole organism to disease.</p>`),
)}

${h3(2, 'Methods of Sterilization, Disinfection & Thermal Death Kinetics')}
${C(r`<p><b>Sterilization</b> destroys <i>all</i> viable forms including bacterial endospores. <b>Disinfection</b> eliminates vegetative pathogens from inanimate objects (spores may survive). <b>Antisepsis</b> applies safely to living tissue.</p>`)}
${MATRIX('Physical & Chemical Sterilization Methods',
  ['Method / Agent', 'Standard Conditions / Mechanism', 'Primary Application & Limitations'],
  [
    ['<b>Autoclave (Moist heat)</b>', r`$121^\circ\text{C}$, $15\text{ psi}$ ($103\text{ kPa}$), 15–20 min; protein denaturation`, 'Media, glassware, surgical tools. Bio-indicator: <i>Geobacillus stearothermophilus</i>'],
    ['<b>Hot-Air Oven (Dry heat)</b>', r`160–170 °C, 1–2 h; oxidative damage`, 'Oils, powders, empty glassware. Bio-indicator: <i>Bacillus atrophaeus</i>'],
    ['<b>Pasteurization</b>', r`LTLT: 63 °C / 30 min · HTST: 72 °C / 15 s · UHT: 140 °C / 2–4 s`, 'Kills milk pathogens (<i>Coxiella burnetii</i>, <i>Mycobacterium</i>); not sterile'],
    ['<b>Tyndallization</b>', r`100 °C for 30 min on 3 consecutive days`, 'Heat-labile media; germinated spores killed on days 2 & 3'],
    ['<b>Membrane Filtration</b>', r`0.22 µm (bacteria) · 0.45 µm (coliforms) · HEPA (0.3 µm)`, 'Antibiotics, sera, vitamins, laminar air flow'],
    ['<b>Ionizing Radiation</b>', r`$\gamma$-rays ($^{60}\text{Co}$), X-rays; dsDNA breaks & ROS`, 'Cold sterilization of disposable plastics, syringes'],
    ['<b>Non-Ionizing UV</b>', r`254–260 nm; thymine (pyrimidine) dimers`, 'Surface/air only (poor penetration); photoreactivation reverses damage'],
    ['<b>Alcohols (70% Ethanol)</b>', 'Protein denaturation + lipid dissolution (needs water)', 'Skin antiseptic; 100% alcohol evaporates too fast & coagulates surface'],
    ['<b>Aldehydes / EtO Gas</b>', r`Alkylates $-\text{NH}_2,-\text{SH},-\text{COOH}$ groups`, 'Glutaraldehyde (endoscopes); Ethylene oxide (heat-sensitive plastics)'],
    ['<b>Heavy Metals (Ag, Cu, Hg)</b>', r`<b>Oligodynamic action</b>: trace ions bind thiol ($-\text{SH}$) enzymes`, 'Antiseptic/bactericidal at very low ppm (e.g. AgNO₃, Cu surfaces)'],
    ['<b>Phenolics & Halogens</b>', r`Membrane disruption / oxidation ($\text{Cl}_2$, $\text{I}_2$, iodophors)`, 'Phenol coefficient compares disinfectant efficacy vs phenol'],
  ],
)}
${SPLIT(G.decimalReduction, [
  F('Decimal Reduction Time ($D$-value)', r`$D = \dfrac{t}{\log_{10} N_0 - \log_{10} N} \implies t = D \log_{10}\!\left(\dfrac{N_0}{N}\right)$`, r`Time at fixed $T$ to reduce viable population by <b>1 log (90%)</b>; $k = 2.303/D$.`),
  F('Thermal Resistance Constant ($Z$-value)', r`$Z = \dfrac{T_2 - T_1}{\log_{10} D_1 - \log_{10} D_2} \implies D_2 = D_1 \cdot 10^{(T_1-T_2)/Z}$`, r`$\Delta T$ required to change the $D$-value by a factor of <b>10</b>.`),
  F('Thermal Death Time ($F$-value / $F_0$)', r`$F_0 = D_{121^\circ\text{C}} \cdot n \quad (\text{12D concept for } C.\ \text{botulinum})$`, r`Equivalent minutes at $121^\circ\text{C}$ ($Z=10^\circ\text{C}$); $12\times 0.21\approx 2.5\text{ min}$.`),
].join(''), 70)}
${box('trap', 'Trap — Oligodynamic Action & Sterilizer Controls', r`<p><b>Oligodynamic action</b> (GATE XL 2026) specifically describes bactericidal/antiseptic activity of trace heavy metals (<b>Ag, Cu</b>). For autoclaving, chemical strips change color at temperature only, whereas <b>biological indicators</b> (<i>G. stearothermophilus</i> spores) verify true sterility.</p>`)}

${h3(3, 'Taxonomy, Nomenclature & Microbial Diversity')}
${C(r`<p>Modern prokaryotic taxonomy (<i>Bergey’s Manual of Systematic Bacteriology</i>) is phylogenetic, anchored in <b>16S rRNA</b> (Bacteria/Archaea) and <b>18S rRNA</b> (Eukarya) sequences because rRNA genes are universal, functionally conserved, and rarely undergo horizontal gene transfer.</p>`)}
${MATRIX('Three Domains of Life — Diagnostic Comparisons',
  ['Feature', 'Bacteria', 'Archaea', 'Eukarya'],
  [
    ['<b>Cell wall</b>', 'Peptidoglycan (murein; muramic acid)', 'Pseudomurein / S-layer / protein (no muramic acid)', 'Cellulose (plants), chitin (fungi), none (animals)'],
    ['<b>Membrane lipids</b>', 'Ester-linked, unbranched fatty acids (bilayer)', '<b>Ether-linked</b>, branched isoprenoid chains (bilayer/monolayer)', 'Ester-linked fatty acids + sterols'],
    ['<b>Ribosome / Initiator tRNA</b>', '70S · fMet (formylmethionine)', '70S · Met (methionine)', '80S (cyto) · Met'],
    ['<b>RNA polymerase</b>', '1 core enzyme (4 subunits, rifampicin-sensitive)', '1 complex enzyme (8–12 subunits, rifampicin-resistant)', '3 distinct polymerases (I, II, III)'],
    ['<b>Introns / Histones</b>', 'Rare / HU-like proteins (no histones)', 'Present in tRNA/rRNA / histones in many', 'Common / true histones'],
    ['<b>Methanogenesis</b>', 'Absent', '<b>Unique to Archaea</b> (Euryarchaeota)', 'Absent'],
  ],
)}
${grid(2,
  T('High-Yield Bacterial Morphology & Spore Matrix',
    ['Organism', 'Gram & Shape', 'Spore / Key Trait'],
    [
      ['<i>E. coli</i>', 'Gram− rod', 'Non-spore · facultative anaerobe'],
      ['<i>B. subtilis</i>', 'Gram+ rod', '<b>Spore former</b> · aerobe'],
      ['<i>Clostridium spp.</i>', 'Gram+ rod', '<b>Spore former</b> · obligate anaerobe'],
      ['<i>S. aureus</i>', 'Gram+ cocci (clusters)', 'Non-spore · catalase+, coagulase+'],
      ['<i>L. monocytogenes</i>', 'Gram+ rod', 'Non-spore · intracellular, tumbling'],
      ['<i>M. tuberculosis</i>', 'Acid-fast rod', 'Mycolic acid wall (Ziehl–Neelsen)'],
      ['<i>Mycoplasma</i>', 'Pleomorphic (no wall)', 'Sterols in membrane; smallest free cell'],
    ],
  ),
  T('Binomial Epithet Origins (GATE XL Favorite)',
    ['Organism', 'Epithet Meaning / Source'],
    [
      ['<i>Klebsiella pneumoniae</i>', '<b>Disease</b> it causes (pneumonia)'],
      ['<i>Salmonella typhimurium</i>', 'Causes <b>stupor in mice</b> (<i>typhi</i> + <i>murium</i>)'],
      ['<i>Staphylococcus aureus</i>', '<b>Golden</b> colony pigment (<i>aureus</i>)'],
      ['<i>Penicillium chrysogenum</i>', '<b>Gold/yellow</b> pigment (<i>chryso-</i>)'],
      ['<i>Staphylococcus pyogenes</i>', '<b>Pus-forming</b> (<i>pyo-genes</i>)'],
      ['<i>Clostridium botulinum</i>', '<b>Sausage</b> (<i>botulus</i>, food poisoning)'],
    ],
  ),
)}
${bento(
  span(6, DEF('DNA–DNA Hybridization & ANI Species Cutoff', r`Two strains belong to the same species if <b>DDH $\ge 70\%$</b>, <b>$\Delta T_m \le 5^\circ\text{C}$</b>, <b>16S rRNA identity $\ge 97\%$</b> (strict: $98.7\%$), or <b>ANI $\ge 95\%$</b>.`)),
  span(6, DEF('Major Bacterial Phyla to Recognize', r`<b>Proteobacteria</b> ($\alpha$: <i>Rhizobium</i>, <i>Agrobacterium</i>; $\beta$: <i>Nitrosomonas</i>; $\gamma$: <i>E. coli</i>, <i>Vibrio</i>, <i>Pseudomonas</i>; $\delta$: <i>Desulfovibrio</i>; $\varepsilon$: <i>H. pylori</i>) · <b>Firmicutes</b> (low G+C Gram+) · <b>Actinobacteria</b> (high G+C Gram+, <i>Streptomyces</i>).`)),
)}

${h3(4, 'Prokaryotic Cell Structure & Ultrastructure (Highest Weightage)')}
${C(r`<p>Prokaryotic envelope architecture governs Gram staining, antibiotic susceptibility, osmotic stability, and immune recognition. The diagram below contrasts the <b>Gram-positive</b> and <b>Gram-negative</b> envelopes side by side.</p>`)}
${G.gramCellWall}
${bento(
  span(7, DEF('Peptidoglycan (Murein) Chemistry', r`Glycan backbone: <b>NAG–$\beta$(1→4)–NAM</b> alternating sugars (lysozyme cleaves $\beta$-1,4). Tetrapeptide on NAM: <b>L-Ala – D-Glu – <i>meso</i>-DAP (Gram−) / L-Lys (Gram+) – D-Ala</b>. Gram+ adds a <b>pentaglycine (Gly₅)</b> bridge.`)),
  span(5, DEF('Protoplast vs Spheroplast', r`<b>Gram+ + Lysozyme</b> (isotonic) → <b>Protoplast</b> (no wall).<br><b>Gram− + Lysozyme + EDTA</b> → <b>Spheroplast</b> (outer membrane remnants).`)),
  span(6, DEF('Lipopolysaccharide (LPS) — Gram− Only', r`Composed of <b>Lipid A</b> (endotoxin; anchors in outer membrane, triggers TNF-$\alpha$/IL-1 septic shock), <b>Core polysaccharide</b> (KDO + heptose), and <b>O-antigen</b> (variable somatic serotype; immune evasion).`)),
  span(6, DEF('Acid-Fast & Wall-Less Exceptions', r`<b>Mycobacteria</b> contain waxy <b>mycolic acids</b> linked to arabinogalactan–PG; resist Gram stain, stained by Ziehl–Neelsen (carbol fuchsin, red). <b>Mycoplasma</b> lacks PG and incorporates <b>cholesterol/sterols</b> from host.`)),
)}
${grid(2,
  MATRIX('Bacterial Flagellum Basal Body Rings (MSQ Favorite)',
    ['Ring', 'Location', 'Gram−', 'Gram+'],
    [
      ['<b>L ring</b>', 'Outer membrane (<b>L</b>PS)', 'Present', 'Absent'],
      ['<b>P ring</b>', '<b>P</b>eptidoglycan layer', 'Present', 'Absent'],
      ['<b>MS ring</b>', 'Inner <b>M</b>embrane / <b>S</b>upramembrane', 'Present', 'Present'],
      ['<b>C ring</b>', '<b>C</b>ytoplasm (switch complex, FliG/M/N)', 'Present', 'Present'],
    ],
  ),
  box('key', 'Motility, Chemotaxis & Endospores', r`<p><b>Motor:</b> MotA/MotB stator uses <b>H⁺ (PMF)</b> or Na⁺ (<i>Vibrio</i>) gradient—not ATP—to spin the filament (flagellin).<br><b>Chemotaxis:</b> Attractant inhibits <b>CheA</b> → less <b>CheY-P</b> → CCW rotation → <b>smooth run</b>. Low attractant → CW → <b>tumble</b>.<br><b>Endospores:</b> Core dehydrated with <b>Ca²⁺–dipicolinic acid (DPA)</b> + <b>SASPs</b> (protect DNA from UV/heat); thick PG <b>cortex</b>; keratin-like protein <b>coat</b>.</p>`),
)}
${C(r`<p><b>Other Prokaryotic Structures:</b> <b>Capsule</b> (glycocalyx; antiphagocytic virulence factor, India ink negative stain) · <b>Fimbriae</b> (short, adhesion) vs <b>Sex pilus</b> (conjugation, F-plasmid encoded) · <b>Inclusion bodies</b> (PHB carbon storage, volutin/polyphosphate metachromatic granules, magnetosomes Fe₃O₄, gas vesicles buoyancy, carboxysomes RuBisCO).</p>`)}

${h3(5, 'Microbial Growth, Nutrition & Continuous Culture')}
${C(r`<p>In a closed batch culture, bacteria follow a four-phase logistic–exponential–decay trajectory. In an open continuous culture (<b>chemostat</b>), dilution rate $D = F/V$ sets the exact steady-state growth rate $\mu$.</p>`)}
${GALLERY('Batch Growth Curve & Monod Saturation Kinetics', G.growthCurve, G.monodPlot)}
${bento(
  span(6, F('Exponential Growth & Generation Time', r`$N = N_0 \cdot 2^n \implies n = \dfrac{\log_{10}(N/N_0)}{0.301}$<br>$g = \dfrac{t}{n} = \dfrac{0.693}{\mu},\quad \mu = \dfrac{2.303\log_{10}(N/N_0)}{t}$`)),
  span(6, F('Viable Count (Serial Dilution CFU/mL)', r`$\text{CFU/mL} = \dfrac{\text{Colonies counted}}{\text{Volume plated (mL)} \times \text{Dilution factor}}$`, r`Count only plates with <b>30–300 colonies</b>.`)),
  span(12, F('Monod Equation (Substrate-Limited Growth)', r`$\mu = \mu_{\max}\dfrac{S}{K_s + S} \qquad \text{Yield: } Y_{X/S} = \dfrac{\Delta X}{-\Delta S} = \dfrac{X}{S_0 - S}$`, r`$K_s$ is the substrate affinity constant (value of $S$ where $\mu = \mu_{\max}/2$). Lower $K_s$ = higher substrate affinity.`)),
)}
${SPLIT(G.chemostatPlot, [
  F('Steady-State Balance ($D = F/V$)', r`At steady state ($dX/dt = 0$): <b>$\mu = D$</b>`, r`$F$ = feed flow rate, $V$ = reactor volume; residence time $\tau = 1/D$.`),
  F('Residual Substrate & Biomass', r`$S = \dfrac{K_s D}{\mu_{\max} - D},\qquad X = Y_{X/S}(S_0 - S)$`, r`Increasing $D$ increases $S$ hyperbolically and reduces $X$.`),
  F('Critical Washout ($D_c$) & Max Output ($D_m$)', r`$D_c = \dfrac{\mu_{\max} S_0}{K_s + S_0},\quad D_m = \mu_{\max}\!\left(1 - \sqrt{\dfrac{K_s}{K_s+S_0}}\right)$`, r`For $D \ge D_c$, biomass drops to <b>0</b> and $S = S_0$ (total washout).`),
].join(''), 70)}
${grid(2,
  MATRIX('Oxygen Tolerance & ROS-Detoxifying Enzymes',
    ['Group', 'O₂ Requirement', 'SOD', 'Catalase'],
    [
      ['Obligate aerobe', 'Required (final e⁻ acceptor)', '+', '+'],
      ['Facultative anaerobe', 'Optional (better with O₂)', '+', '+'],
      ['Microaerophile', 'Low O₂ (2–10%)', '+', '+ (low)'],
      ['Aerotolerant anaerobe', 'Tolerated, not used', '+', '−'],
      ['Obligate anaerobe', 'Toxic (dies in O₂)', '−', '−'],
    ],
  ),
  box('trap', 'Culture Media & Uncultivable Bacteria (MSQ)', r`<p><b>MacConkey agar:</b> Selective (bile salts, crystal violet for Gram−) + Differential (lactose fermenters → pink).<br><b>Uncultivable on standard lab agar:</b> <i>Treponema pallidum</i>, <i>Mycobacterium leprae</i>, <i>Rickettsia</i>, <i>Chlamydia</i> (obligate intracellular).<br><b>Diauxic growth:</b> two exponential phases separated by a second lag (e.g. glucose then lactose via catabolite repression / <i>lac</i> operon).</p>`),
)}

${h3(6, 'Microbial Metabolism, Fermentation & Bioenergetics')}
${C(r`<p>Microbes diversify energy capture far beyond eukaryotes: <b>glycolytic variants</b>, diverse <b>fermentations</b>, <b>anaerobic respiration</b> using non-O₂ acceptors, <b>chemolithotrophy</b>, and <b>methanogenesis</b>.</p>`)}
${MATRIX('Central Carbon Pathways Compared (per Glucose)',
  ['Pathway', 'Key Unique Enzymes', 'Net ATP / NADH / NADPH', 'Representative Microbes'],
  [
    ['<b>EMP (Glycolysis)</b>', 'PFK-1, aldolase, pyruvate kinase', '<b>2 ATP · 2 NADH · 0 NADPH</b>', 'Most bacteria, yeast, eukaryotes'],
    ['<b>ED (Entner–Doudoroff)</b>', '6-PG dehydratase, KDPG aldolase', '<b>1 ATP · 1 NADH · 1 NADPH</b>', '<i>Pseudomonas</i>, <i>Zymomonas</i>, <i>Rhizobium</i>'],
    ['<b>PPP (Hexose Monophosphate)</b>', 'G6PD, transketolase, transaldolase', '0 ATP · 0 NADH · <b>2 NADPH</b>', 'Biosynthesis (ribose-5-P, erythrose-4-P)'],
    ['<b>Phosphoketolase (Heterolactic)</b>', 'Phosphoketolase', '<b>1 ATP</b> (+ lactate, ethanol, CO₂)', '<i>Leuconostoc</i>, <i>Lactobacillus</i>'],
    ['<b>Glyoxylate Bypass</b>', 'Isocitrate lyase, malate synthase', 'Skips 2 CO₂ steps of TCA', 'Growth on C₂ (acetate/fatty acids)'],
  ],
)}
${grid(2,
  T('Major Microbial Fermentations (SLP Only)',
    ['Fermentation', 'End Products', 'Typical Genus / Test'],
    [
      ['Homolactic', '2 Lactate', '<i>Lactococcus</i>, <i>Streptococcus</i>'],
      ['Heterolactic', 'Lactate + Ethanol + CO₂', '<i>Leuconostoc</i>'],
      ['Alcoholic', '2 Ethanol + 2 CO₂', '<i>Saccharomyces</i> (yeast), <i>Zymomonas</i>'],
      ['Mixed-acid', 'Lactate, acetate, succinate, formate, H₂, CO₂', '<i>E. coli</i> (<b>MR+</b>, VP−)'],
      ['2,3-Butanediol', 'Butanediol, acetoin, ethanol, CO₂', '<i>Enterobacter</i> (MR−, <b>VP+</b>)'],
      ['Propionic', 'Propionate + Acetate + CO₂', '<i>Propionibacterium</i> (Swiss cheese)'],
      ['Butyric / ABE', 'Butyrate, acetone, butanol, ethanol', '<i>Clostridium acetobutylicum</i>'],
    ],
  ),
  box('key', 'Anaerobic Respiration, Methanogenesis & Phototrophy', r`<p><b>Electron acceptors (decreasing $\Delta E_0'$):</b> $\text{O}_2 \gt \text{NO}_3^- \text{ (denitrif.)} \gt \text{Mn}^{4+}/\text{Fe}^{3+} \gt \text{SO}_4^{2-} \text{ (Desulfovibrio)} \gt \text{CO}_2 \text{ (methanogens)}$.<br><b>Methanogenesis (Archaea only):</b> $\text{CO}_2 + 4\text{H}_2 \to \text{CH}_4 + 2\text{H}_2\text{O}$ using unique coenzymes: <b>methanofuran</b>, <b>H₄MPT</b>, <b>F₄₂₀</b> (fluorescent), <b>CoM</b>, <b>CoB</b>, <b>F₄₃₀</b> (Ni-porphyrin in MCR).<br><b>Phototrophy:</b> Cyanobacteria (oxygenic, PSII + PSI, H₂O donor); Purple/Green sulfur bacteria (anoxygenic, single PS, H₂S donor, no O₂ evolved).</p>`),
)}
${DEF('IMViC Diagnostic Panel (Enterobacteriaceae)', r`<b>I</b>ndole (tryptophanase), <b>M</b>ethyl Red (mixed-acid, pH &lt; 4.4), <b>V</b>oges–Proskauer (acetoin), <b>C</b>itrate (utilization). Classic signature: <b><i>E. coli</i> = ++−−</b> vs <b><i>Enterobacter aerogenes</i> = −−++</b>.`)}

${h3(7, 'Microbial Genetics, HGT & Hfr Mapping')}
${C(r`<p>Bacteria evolve rapidly through three mechanisms of <b>horizontal gene transfer (HGT)</b>: <b>transformation</b>, <b>conjugation</b>, and <b>transduction</b>. Distinguishing their DNase sensitivity and phage/pilus requirement is a staple GATE XL question.</p>`)}
${G.horizontalGeneTransfer}
${bento(
  span(6, DEF('Conjugation Outcomes & Crossover Rule', r`<b>F⁺ × F⁻</b> → both F⁺ (plasmid only). <b>Hfr × F⁻</b> → recipient stays <b>F⁻</b> (usually). <b>Minimum crossovers for viable recombinant:</b> <b>2 (even number)</b>; a single crossover linearizes the circular F⁻ chromosome (lethal).`)),
  span(6, DEF('Hfr Interrupted Mating & Recombination', r`Chromosome map length in <i>E. coli</i> = <b>100 min</b>. Genes enter in strict linear order after transfer origin (<i>oriT</i>); recombination frequency decreases exponentially with distance from <i>oriT</i>.`)),
  span(6, DEF('Plasmids & Transposons', r`<b>F-plasmid</b> (conjugation), <b>R-plasmid</b> (drug resistance), <b>Col-plasmid</b> (colicins), <b>Ti-plasmid</b> (<i>Agrobacterium</i>). <b>Incompatibility:</b> plasmids sharing the same replication/partition origin cannot stably coexist. <b>IS elements</b> encode only transposase flanked by inverted repeats.`)),
  span(6, DEF('DNA Repair & Ames Test', r`<b>Photoreactivation:</b> photolyase (blue light) splits UV thymine dimers. <b>NER:</b> UvrABC excises bulky lesions. <b>MMR:</b> MutS/L/H (targets unmethylated new strand). <b>SOS response:</b> RecA cleaves LexA. <b>Ames test:</b> screens mutagens via reversion of <i>Salmonella</i> <b>His⁻ → His⁺</b>.`)),
)}

${h3(8, 'Virology, Bacteriophage λ & Baltimore Classification')}
${C(r`<p>Viruses are obligate intracellular acellular agents containing either DNA or RNA (never both). <b>Baltimore classification</b> groups all viruses into <b>7 classes</b> solely by genome chemistry and how they synthesize <b>(+) mRNA</b>.</p>`)}
${MATRIX('Baltimore Classification (Groups I–VII)',
  ['Group', 'Genome Type', 'Route to (+) mRNA', 'Representative Viruses'],
  [
    ['<b>I</b>', 'dsDNA', 'Direct transcription by host RNA pol II', 'Adenovirus, Herpesvirus, Poxvirus, T4, <b>λ phage</b>'],
    ['<b>II</b>', 'ssDNA', 'Convert to dsDNA intermediate → transcribe', 'Parvovirus, Bacteriophage <b>ΦX174</b>, M13'],
    ['<b>III</b>', 'dsRNA', 'Viral RdRp transcribes (−) strand', 'Reovirus, <b>Rotavirus</b>'],
    ['<b>IV</b>', '(+) ssRNA', 'Acts directly as mRNA (RdRp made in host)', 'Poliovirus, SARS-CoV-2, Dengue, <b>TMV</b>, MS2'],
    ['<b>V</b>', '(−) ssRNA', 'Packaged viral RdRp makes (+) mRNA', 'Influenza, Rabies, Ebola, Measles'],
    ['<b>VI</b>', '(+) ssRNA-RT', 'RT → dsDNA → integrate → host pol II', '<b>HIV</b> (Retrovirus), HTLV'],
    ['<b>VII</b>', 'dsDNA-RT', 'Gapped circular dsDNA → repair → transcribe (RT)', '<b>Hepatitis B</b> (Hepadnavirus)'],
  ],
)}
${G.virusCycles}
${grid(2,
  box('key', 'λ Phage Genetic Switch — cI vs Cro (MSQ)', r`<p><b>cI (λ repressor):</b> favors <b>lysogeny</b>. Binds cooperatively to $O_R1$ and $O_R2$ → activates its own promoter $P_{RM}$ while repressing $P_R$ (blocks <i>cro</i>).<br><b>Cro protein:</b> favors <b>lysis</b>. Binds <b>$O_R3$ first</b> → blocks $P_{RM}$ (turns off <i>cI</i> transcription) and drives lytic early/late genes.<br><b>SOS induction:</b> UV damage activates <b>RecA</b> → stimulates autocleavage of cI → Cro takes over → excision &amp; lysis.</p>`),
  box('trap', 'One-Step Growth Curve & Subviral Agents', r`<p><b>Eclipse period:</b> no intact infectious virions inside cell.<br><b>Latent period:</b> from adsorption to cell lysis (includes eclipse).<br><b>Burst size:</b> $\text{Total PFU released} / \text{Infected cells}$ (typically 50–200).<br><b>Viroids:</b> naked circular ssRNA (plant pathogens, no capsid).<br><b>Prions:</b> infectious misfolded protein ($\text{PrP}^{\text{Sc}}$, no nucleic acid; resists boiling/UV).</p>`),
)}

${h3(9, 'Pathogenesis, Virulence & Bacterial Toxins')}
${C(r`<p>Pathogenicity depends on <b>adherence</b> (fimbriae, adhesins), <b>invasion</b> (invasins, Type III/IV secretion needles), <b>immune evasion</b> (capsules, antigenic variation, IgA protease), and <b>toxin production</b>. Low <b>ID₅₀</b> means high infectivity; low <b>LD₅₀</b> means high lethality.</p>`)}
${MATRIX('Exotoxins vs Endotoxins (Classic Comparison)',
  ['Property', 'Exotoxins', 'Endotoxins'],
  [
    ['<b>Chemical nature</b>', 'Secreted <b>proteins</b> (often A–B subunits)', '<b>Lipid A</b> moiety of Gram− outer membrane <b>LPS</b>'],
    ['<b>Source / Gene</b>', 'Gram+ &amp; Gram− · often plasmid or <b>prophage</b>', '<b>Gram− only</b> · chromosomal, released on lysis'],
    ['<b>Heat stability</b>', r`Heat-labile (denatured at 60–80 °C)`, '<b>Heat-stable</b> (survives autoclaving)'],
    ['<b>Potency / Specificity</b>', 'Extremely potent (ng/kg) · specific target', 'Moderate potency · systemic (fever, DIC, septic shock)'],
    ['<b>Toxoid vaccine?</b>', '<b>Yes</b> (formalin-inactivated toxoid)', '<b>No</b> (poorly immunogenic lipid)'],
  ],
)}
${T('High-Yield Exotoxin Mechanisms (Match-the-Following Favorite)',
  ['Toxin (Organism)', 'Class / Gene', 'Exact Molecular Target & Effect'],
  [
    ['<b>Diphtheria</b> (<i>C. diphtheriae</i>)', 'A–B (β-prophage)', 'ADP-ribosylates <b>EF-2</b> → halts host protein synthesis'],
    ['<b>Cholera</b> (<i>V. cholerae</i>)', 'A–B₅ (CTXφ phage)', 'ADP-ribosylates <b>Gαs</b> → ↑↑ cAMP → watery diarrhea'],
    ['<b>Pertussis</b> (<i>B. pertussis</i>)', 'A–B', 'ADP-ribosylates <b>Gαi</b> → ↑ cAMP → whooping cough'],
    ['<b>Tetanus</b> (<i>C. tetani</i>)', 'A–B (neurotoxin)', 'Cleaves synaptobrevin → blocks <b>GABA/glycine</b> → spastic paralysis'],
    ['<b>Botulinum</b> (<i>C. botulinum</i>)', 'A–B (neurotoxin)', 'Cleaves SNAREs → blocks <b>ACh release</b> → flaccid paralysis'],
    ['<b>Shiga</b> (<i>S. dysenteriae</i>)', 'A–B₅', 'Cleaves <b>28S rRNA</b> (60S) → stops protein synthesis'],
    ['<b>TSST-1</b> (<i>S. aureus</i>)', 'Superantigen', 'Cross-links MHC-II &amp; TCR → massive cytokine storm'],
  ],
)}

${h3(10, 'Antimicrobials, MIC/MBC & Drug Resistance')}
${C(r`<p>Selective toxicity exploits structural differences between prokaryotic (70S ribosome, peptidoglycan, DHPS) and eukaryotic (80S, no PG, dietary folate) cells. <b>Bactericidal</b> drugs kill cells directly; <b>bacteriostatic</b> drugs halt growth so host immunity clears the infection.</p>`)}
${G.antibioticTargets}
${bento(
  span(6, DEF('MIC, MBC & Kirby–Bauer Disk Diffusion', r`<b>MIC</b> (Minimum Inhibitory Conc.): lowest concentration showing <b>no visible growth</b> (turbidity).<br><b>MBC</b> (Minimum Bactericidal Conc.): lowest concentration giving <b>$\ge 99.9\%$ (3-log) kill</b> on subculture. If $\text{MBC/MIC} \le 4$ → bactericidal.`)),
  span(6, DEF('Antiviral & Antifungal Targets (GATE XL 2026)', r`<b>Viral protease inhibitors:</b> Ritonavir, Indinavir, Saquinavir, Lopinavir (block HIV Gag–Pol cleavage).<br><b>Nucleoside analogs:</b> Acyclovir (HSV), AZT/zidovudine (HIV RT).<br><b>Neuraminidase:</b> Oseltamivir (Influenza).<br><b>Antifungals:</b> Polyenes (Amphotericin B binds ergosterol), Azoles (block ergosterol synthesis), Echinocandins (β-1,3-glucan).`)),
  span(12, DEF('Four Major Antibiotic Resistance Mechanisms', r`<b>1. Enzymatic inactivation:</b> β-lactamases / ESBLs cleave β-lactam ring; acetyltransferases modify aminoglycosides.<br><b>2. Target modification:</b> MRSA <b><i>mecA</i> → PBP2a</b> (low β-lactam affinity); VRE <b>D-Ala-D-Ala → D-Ala-D-Lac</b>; mutated <i>rpoB</i> (rifampicin).<br><b>3. Efflux pumps:</b> active export (tetracyclines, fluoroquinolones). &nbsp;<b>4. Reduced permeability:</b> Gram− porin loss (e.g. OprD in <i>P. aeruginosa</i>).`)),
)}

${h3(11, 'Microbial Ecology, Biogeochemical Cycles & Interactions')}
${C(r`<p>Microbes drive every major planetary element cycle through coupled redox reactions across aerobic and anaerobic gradients (as visualized in a stratified <b>Winogradsky column</b>).</p>`)}
${MATRIX('Key Biogeochemical Cycles & Signature Microbes',
  ['Cycle / Step', 'Chemical Transformation', 'Signature Microorganisms & Notes'],
  [
    ['<b>N₂ Fixation</b>', r`$\text{N}_2 + 8\text{H}^+ + 8e^- + 16\text{ATP} \to 2\text{NH}_3 + \text{H}_2$`, '<i>Rhizobium</i> (symbiotic), <i>Azotobacter</i>, <i>Frankia</i>, Cyanobacteria. <b>Nitrogenase</b> (Mo–Fe) is O₂-sensitive (heterocysts, leghemoglobin)'],
    ['<b>Nitrification</b> (aerobic)', r`$\text{NH}_4^+ \to \text{NO}_2^- \to \text{NO}_3^-$`, 'Step 1: <i>Nitrosomonas</i> (AOB) · Step 2: <i>Nitrobacter</i> (NOB); chemolithoautotrophs'],
    ['<b>Denitrification</b> (anaerobic)', r`$\text{NO}_3^- \to \text{NO}_2^- \to \text{NO} \to \text{N}_2\text{O} \to \text{N}_2$`, '<i>Pseudomonas</i>, <i>Paracoccus</i>; returns N to atmosphere'],
    ['<b>Anammox</b> (anaerobic)', r`$\text{NH}_4^+ + \text{NO}_2^- \to \text{N}_2 + 2\text{H}_2\text{O}$`, '<i>Brocadia</i> (Planctomycetes); anammoxosome + hydrazine intermediate'],
    ['<b>Sulfur Cycle</b>', r`$\text{SO}_4^{2-} \leftrightarrow \text{H}_2\text{S} \leftrightarrow \text{S}^0$`, 'Reduction: <i>Desulfovibrio</i> (anaerobic) · Oxidation: <i>Thiobacillus</i>, <i>Beggiatoa</i> (acid mine drainage)'],
    ['<b>Carbon Cycle</b>', r`$\text{CO}_2 \leftrightarrow \text{CH}_2\text{O} \leftrightarrow \text{CH}_4$`, r`Methanogens produce CH₄; methanotrophs (<i>Methylococcus</i>) oxidize CH₄`],
  ],
)}
${grid(2,
  box('key', 'Biofilms & Quorum Sensing (Cell–Cell Signaling)', r`<p><b>Gram− bacteria:</b> acyl-homoserine lactones (<b>AHL</b>); <b>LuxI</b> synthesizes, <b>LuxR</b> binds &amp; activates genes (e.g. <i>Vibrio fischeri</i> bioluminescence, <i>P. aeruginosa</i> biofilm).<br><b>Gram+ bacteria:</b> modified <b>autoinducing peptides (AIP)</b> sensed by two-component histidine kinase.<br><b>Universal signal:</b> <b>AI-2</b> (furanosyl borate diester, <i>luxS</i>).</p>`),
  box('trap', 'Wastewater & Winogradsky Column Stratification', r`<p><b>BOD (Biochemical Oxygen Demand):</b> O₂ consumed by aerobic microbes oxidizing organic matter (5-day standard, BOD₅). High BOD = heavy organic pollution.<br><b>Winogradsky column (bottom → top):</b> anaerobic H₂S zone (<i>Desulfovibrio</i>, <i>Clostridium</i>) → green sulfur (<i>Chlorobium</i>) → purple sulfur (<i>Chromatium</i>) → purple non-sulfur → aerobic cyanobacteria/diatoms at top.</p>`),
)}

${h3(12, 'Worked Examples (GATE XL PYQ-Style Quantitative Problems)')}
${grid(2,
  ex('Example 1 · Generation Time & Specific Growth Rate', r`<p>A batch culture of <i>E. coli</i> grows exponentially from $N_0 = 2\times 10^4$ to $N = 1.6\times 10^6\text{ cells/mL}$ in $4\text{ h}$. Calculate the number of generations $n$, generation time $g$ (min), and specific growth rate $\mu\text{ (h}^{-1}\text{)}$.</p><p><b>Solution:</b> $\dfrac{N}{N_0} = \dfrac{1.6\times 10^6}{2\times 10^4} = 80$.<br>$n = \dfrac{\log_{10} 80}{\log_{10} 2} = \dfrac{1.9031}{0.3010} = 6.322$.<br>$g = \dfrac{240\text{ min}}{6.322} = 37.96\text{ min}$.<br>$\mu = \dfrac{\ln 2}{g\text{ (h)}} = \dfrac{0.6931}{0.6327} = 1.096\text{ h}^{-1}$.</p>`, r`Answer: $n=\mathbf{6.32},\ g=\mathbf{38.0\text{ min}},\ \mu=\mathbf{1.10\text{ h}^{-1}}$`),
  ex('Example 2 · Serial Dilution & Viable Count', r`<p>A $1\text{ mL}$ milk sample is diluted serially through five $1:10$ tubes ($10^{-1}\to 10^{-5}$). Plating $0.1\text{ mL}$ of the $10^{-5}$ tube yields $180$ colonies. Find CFU/mL of the original sample.</p><p><b>Solution:</b> Total dilution factor $= \text{tube dilution} \times \text{volume plated}$<br>$= 10^{-5} \times 0.1 = 10^{-6}\text{ mL}$.<br>$\text{CFU/mL} = \dfrac{180}{0.1 \times 10^{-5}} = 180 \times 10^6$.</p>`, r`Answer: $\mathbf{1.8 \times 10^8\text{ CFU/mL}}$`),
)}
${grid(2,
  ex('Example 3 · D-Value Sterilization Time (GATE XL 2026 NAT)', r`<p>The decimal reduction time ($D$-value) of <i>E. coli</i> at a given temperature is $1\text{ min}$. Assuming constant death rate and no growth, find the time required to reduce $10^6$ viable bacteria to $1$ viable bacterium.</p><p><b>Solution:</b> $t = D \cdot (\log_{10} N_0 - \log_{10} N)$<br>$= 1 \times (\log_{10} 10^6 - \log_{10} 1) = 1 \times (6 - 0) = 6\text{ min}$.</p>`, r`Answer: $\mathbf{6\text{ min}}$`),
  ex('Example 4 · Z-Value & D-Value Scaling', r`<p>Bacterial spores have $D_{121^\circ\text{C}} = 2.0\text{ min}$ and $Z = 10^\circ\text{C}$. What is the $D$-value at $131^\circ\text{C}$, and how long does a 4-log reduction take at $131^\circ\text{C}$?</p><p><b>Solution:</b> $D_2 = D_1 \cdot 10^{(T_1 - T_2)/Z} = 2.0 \cdot 10^{(121-131)/10} = 2.0 \times 10^{-1} = 0.2\text{ min}$.<br>For a 4-log reduction: $t = 4 \times D_{131} = 4 \times 0.2 = 0.8\text{ min}$ ($48\text{ s}$).</p>`, r`Answer: $D_{131}=\mathbf{0.2\text{ min}},\ t=\mathbf{0.8\text{ min}}$`),
)}
${grid(2,
  ex('Example 5 · Hfr Interrupted Mating & Crossovers (GATE XL 2026)', r`<p>In an Hfr × F⁻ cross, genes enter at: <i>arg</i> (8 min), <i>leu</i> (15 min), <i>pro</i> (22 min), <i>trp</i> (34 min). (a) What is the transfer order? (b) What is the minimum number of crossovers needed to integrate a linear Hfr fragment into the circular F⁻ chromosome?</p><p><b>Solution:</b> (a) Genes closest to <i>oriT</i> enter earliest, giving order <i>oriT–arg–leu–pro–trp</i>. (b) An odd number of crossovers breaks the circular recipient chromosome; therefore an <b>even minimum of 2 crossovers</b> is required.</p>`, r`Answer: <i>arg→leu→pro→trp</i>; <b>$\mathbf{2}$ crossovers</b>`),
  ex('Example 6 · Monod Kinetics & Chemostat Washout', r`<p>An organism grows in a chemostat with $\mu_{\max} = 0.8\text{ h}^{-1}$, $K_s = 0.2\text{ g/L}$, $Y_{X/S} = 0.5\text{ g/g}$, and feed $S_0 = 4.0\text{ g/L}$ at dilution rate $D = 0.6\text{ h}^{-1}$. Find steady-state residual substrate $S$, biomass $X$, and critical washout rate $D_c$.</p><p><b>Solution:</b> $S = \dfrac{K_s D}{\mu_{\max}-D} = \dfrac{0.2\times 0.6}{0.8-0.6} = \dfrac{0.12}{0.2} = 0.6\text{ g/L}$.<br>$X = Y(S_0 - S) = 0.5\times(4.0-0.6) = 1.7\text{ g/L}$.<br>$D_c = \dfrac{\mu_{\max} S_0}{K_s + S_0} = \dfrac{0.8\times 4.0}{0.2+4.0} = \dfrac{3.2}{4.2} = 0.762\text{ h}^{-1}$.</p>`, r`Answer: $S=\mathbf{0.6\text{ g/L}},\ X=\mathbf{1.7\text{ g/L}},\ D_c=\mathbf{0.762\text{ h}^{-1}}$`),
)}

${h3(13, 'Last-Minute Exam Hall Checklist')}
${PTS('Rapid-Fire Recall Before You Submit', [
  r`<b>Sterilization:</b> Autoclave $121^\circ\text{C}/15\text{ psi}/15\text{ min}$ (<i>G. stearothermophilus</i>); $t=D\log(N_0/N)$; Ag/Cu = oligodynamic action.`,
  r`<b>Cell wall &amp; flagella:</b> Gram+ (thick PG, teichoic acid, Gly₅, protoplast) · Gram− (LPS/Lipid A, thin PG, L/P/MS/C rings, spheroplast).`,
  r`<b>Growth &amp; chemostat:</b> $g=0.693/\mu$; $\mu=\mu_{\max}S/(K_s+S)$; steady state $\mu=D$; $S=K_s D/(\mu_{\max}-D)$; washout at $D\ge D_c$.`,
  r`<b>Metabolism:</b> EMP (2 ATP, 2 NADH) vs ED (1 ATP, 1 NADH, 1 NADPH); <i>E. coli</i> IMViC = ++−−; methanogenesis = Archaea only (F₄₂₀, CoM).`,
  r`<b>Genetics &amp; virology:</b> Hfr×F⁻ needs ≥2 crossovers (recipient stays F⁻); λ phage: cI = lysogeny, Cro binds $O_R3$ = lysis; HIV = VI, HBV = VII.`,
  r`<b>Antibiotics &amp; toxins:</b> 30S (aminoglycosides cidal, tetracyclines static) · 50S (macrolides, chloramphenicol); Diphtheria = EF-2, Cholera = Gαs.`,
])}
{{CTA}}`
