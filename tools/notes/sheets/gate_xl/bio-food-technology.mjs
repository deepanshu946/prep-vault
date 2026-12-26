// GATE XL Food Technology Ch 01 (XL5 · bio/food-technology, theme 'saffron')
// Build and lint: node tools/notes/build_sheet.mjs bio/food-technology --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-food-technology.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE XL5 Food Technology revision sheet integrating food chemistry, microbiology, dairy and commodity processing, food safety (HACCP/FSSAI), and core food engineering—heat transfer, thermal death kinetics, drying, freezing, membrane separation, and rheology.',
  refs: ['Fellows · Food Processing Technology', 'Fennema · Food Chemistry', 'Jay · Modern Food Microbiology', 'FSSAI Act 2006'],
  scope: 'water activity · carbohydrates & starch · proteins & Maillard · lipids & rancidity · pathogens, fermentation & HACCP/FSSAI · dairy, cereals, F&V, meat, beverages & additives · heat transfer, D/Z/F₀, drying, freezing, extrusion, membrane filtration & rheology.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'XL5 · 105 PYQs (2016–2026)'],
  ['PYQ Split', 'Food Engg 42% · Chem 29% · Prod 18% · Micro 11%'],
  ['Format', '61 MCQ · 23 NAT · 21 MSQ'],
  ['Target', '9–13 Page Comprehensive Sheet'],
])}
${MAP('Big-Picture Concept Map — How the Four XL5 Pillars Connect', G.conceptMap, 'Food Engineering carries the highest share (44/105 PYQs), followed by Food Chemistry (30), Food Products (19), and Food Microbiology (12).')}

${h3(1, 'Water Activity & Moisture Sorption Isotherms')}
${C(r`<p><b>Water activity ($a_w$)</b> measures the thermodynamic availability of water for microbial growth and chemical reactions—not total moisture content. Free water has $a_w=1$; solutes (salt, sugar) and matrix binding lower $a_w$.</p>`)}
${DEF('Water Activity & Raoult’s Law (Ideal Dilute Solutions)', r`$a_w = \dfrac{p}{p_0} = \dfrac{\text{ERH (\%)}}{100} \approx \dfrac{n_w}{n_w + i\,n_s}$, where $p$ is vapor pressure above the food, $p_0$ is pure water vapor pressure at the same $T$, ERH is Equilibrium Relative Humidity, $n_w, n_s$ are moles of water and solute, and $i$ is the van ’t Hoff dissociation factor.`)}
${SPLIT(G.waterActivityIsotherm, [
  F('Moisture Content Basis', r`$M_{wb}=\dfrac{m_w}{m_w+m_s},\quad M_{db}=\dfrac{m_w}{m_s}$<br>$M_{db}=\dfrac{M_{wb}}{1-M_{wb}},\quad M_{wb}=\dfrac{M_{db}}{1+M_{db}}$`, r`always convert to <b>dry basis</b> for drying rate calculations`),
  F('BET Monolayer Equation', r`$\dfrac{a_w}{M(1-a_w)}=\dfrac{1}{M_0 C}+\dfrac{C-1}{M_0 C}\,a_w$`, r`$M_0$: monolayer moisture (maximum stability near $a_w=0.2$–$0.35$)`),
  F('Sorption Hysteresis', r`Desorption isotherm lies <b>above</b> adsorption isotherm at fixed $a_w$`, r`caused by capillary condensation (ink-bottle effect) & glass-transition changes`),
].join(''), 58)}
${MATRIX('Critical Water Activity Thresholds & Food Examples',
  ['$a_w$ Range', 'Microbial / Chemical Risk', 'Representative Foods'],
  [
    [r`<b>$0.95$–$1.00$</b>`, r`Most spoilage & pathogenic bacteria (<i>Pseudomonas</i>, <i>E. coli</i>, <i>Salmonella</i>, <i>C. botulinum</i> type A/B)`, r`Fresh meat, fish, milk, fruits, vegetables`],
    [r`<b>$0.88$–$0.95$</b>`, r`Halotolerant bacteria, most yeasts; rapid enzymatic & Maillard reactions`, r`Cured ham, bread, soft cheese, fermented sausage`],
    [r`<b>$0.80$–$0.88$</b>`, r`<i>Staphylococcus aureus</i> (aerobic min $\approx 0.86$); osmophilic yeasts`, r`Sweetened condensed milk, cake, salami`],
    [r`<b>$0.60$–$0.80$</b>`, r`Xerophilic molds (<i>Aspergillus</i>, <i>Penicillium</i>); <b>peak Maillard browning</b>`, r`Jams, dried fruits, honey, jerky, flour`],
    [r`<b>$0.25$–$0.60$</b>`, r`<b>Microbially safe</b> (no growth below $0.60$); minimal lipid oxidation at BET monolayer`, r`Crackers, milk powder, roasted coffee, dry pasta`],
    [r`<b>$\lt 0.25$</b>`, r`Dry-state <b>lipid oxidation accelerates</b> (loss of protective water layer over hydroperoxides)`, r`Freeze-dried foods, overly desiccated crisps`],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Humectants & Water Control', r`<p>NaCl lowers $a_w$ more strongly per gram than sucrose because of lower molar mass ($58.4$ vs $342\text{ g/mol}$) and ionic dissociation ($i\approx 2$). Glycerol and propylene glycol are used as intermediate-moisture food (IMF) humectants.</p>`),
  box('trap', 'Trap — High Moisture ≠ High $a_w$', r`<p>A food with 25% moisture can be safer than one with 15% moisture if the water is tightly bound by solutes or macromolecules (e.g., honey at ~18% moisture has $a_w\approx 0.58$–$0.62$).</p>`),
)}

${h3(2, 'Carbohydrates — Starch Gelatinization, Retrogradation & Pectins')}
${C(r`<p>Food carbohydrates provide energy, sweetness, viscosity, gel structure, and browning substrates. <b>Starch</b> consists of linear <b>amylose</b> ($\alpha$-1,4 glycosidic bonds) and branched <b>amylopectin</b> ($\alpha$-1,4 backbone with $\alpha$-1,6 branch points every 20–25 glucose units).</p>`)}
${bento(
  span(6, F('Amylose vs Amylopectin', r`Normal starch: $\sim 25\%$ amylose, $\sim 75\%$ amylopectin<br>Waxy starch: $\approx 100\%$ amylopectin`, r`amylose forms deep blue complex with $\text{I}_2$; forms firm gels`)),
  span(6, F('Reducing vs Non-Reducing Sugars', r`Reducing: glucose, fructose, maltose, lactose<br>Non-reducing: <b>sucrose</b>, trehalose`, r`free anomeric $-\text{OH}$ required for Maillard & Fehling’s test`)),
  span(6, F('Dietary Fiber & Prebiotics', r`Soluble: pectin, $\beta$-glucan, inulin, gums<br>Insoluble: cellulose, hemicellulose, lignin`, r`<b>Xylooligosaccharides (XOS)</b>: enzymatic/acid hydrolysis of xylan`)),
  span(6, F('Relative Sweetness (Sucrose = 100)', r`Fructose $170$ · Invert $130$ · Sucrose $100$<br>Glucose $74$ · Maltose $32$ · Lactose $16$`, r`saccharin $\sim 300\times$, aspartame $\sim 200\times$, sucralose $\sim 600\times$`)),
)}
${MATRIX('Starch Phase Transitions & Pectin Gelation',
  ['Process', 'Molecular Mechanism', 'Temperature / Conditions & Food Impact'],
  [
    ['<b>Gelatinization</b>', r`Granules absorb water, swell irreversibly, lose birefringence (Maltese cross), and leach amylose`, r`$60$–$75^\circ\text{C}$ (corn $\sim 62$–$72^\circ\text{C}$, potato $\sim 58$–$65^\circ\text{C}$); thickens sauces & soups`],
    ['<b>Gelation</b>', r`Cooling gelatinized paste allows leached amylose chains to form a 3D hydrogen-bonded network`, r`Rapid for high-amylose starch; waxy starch stays viscous/stringy`],
    ['<b>Retrogradation</b>', r`Recrystallization of amylose (hours) & amylopectin (days), expelling water (<b>syneresis</b>)`, r`Fastest near $4^\circ\text{C}$; causes <b>bread staling</b> (amylopectin); slowed by emulsifiers & freezing`],
    ['<b>Dextrinization</b>', r`Dry-heat partial hydrolysis of starch into shorter soluble dextrins`, r`$\gt 160^\circ\text{C}$, low moisture; forms brown toasted crust & nutty flavor`],
    ['<b>Pectin Gel (HM vs LM)</b>', r`HM (DE $\gt 50\%$): hydrophobic & H-bond network; LM (DE $\lt 50\%$): divalent cation ($\text{Ca}^{2+}$) egg-box bridges`, r`HM needs pH $2.8$–$3.5$ & $60$–$65\%$ sugar; LM gels at low sugar with $\text{Ca}^{2+}$`],
  ],
)}

${h3(3, 'Proteins, Denaturation & Non-Enzymatic Browning (Maillard vs Caramelization)')}
${C(r`<p>Proteins control emulsification, foaming, water binding, gelation, and enzymatic activity. <b>Denaturation</b> disrupts secondary, tertiary, and quaternary structure (via heat, pH, shear, salts) without breaking covalent peptide bonds.</p>`)}
${MAP('Maillard Non-Enzymatic Browning Pathway', G.maillardCaramel, 'Maillard browning requires a reducing sugar + free amino acid (especially lysine, decreasing its nutritional bioavailability).')}
${grid(2,
  MATRIX('Maillard vs Caramelization vs Enzymatic Browning',
    ['Feature', 'Maillard', 'Caramelization', 'Enzymatic (PPO)'],
    [
      ['<b>Substrates</b>', 'Reducing sugar + amine', 'Sugar only (no N)', r`Phenols + $\text{O}_2$`],
      ['<b>Temp / pH</b>', r`$\gt 120^\circ\text{C}$; alk. pH ($6$–$9$)`, r`$\gt 160^\circ\text{C}$; low or high pH`, r`Ambient; pH $5$–$7$`],
      ['<b>Pigments</b>', 'Melanoidins (N-rich)', 'Caramelans, caramelens', 'Melanin (o-quinones)'],
      ['<b>Control</b>', r`$\text{SO}_2$, low pH, low $T$/$a_w$`, 'Lower heat / add water', r`Blanching, acid, $\text{SO}_2$`],
    ],
  ),
  box('trap', 'Trap — Nutritional Loss & Biogenic Amines', r`<p>Excessive Maillard browning locks up the essential amino acid <b>lysine</b> and forms <b>acrylamide</b> (from asparagine + reducing sugar in fried starchy foods &gt;$120^\circ\text{C}$). Protein putrefaction generates foul-smelling diamines: <b>putrescine</b> (from ornithine) and <b>cadaverine</b> (from lysine).</p>`),
)}
${bento(
  span(6, F('Isoelectric Point (pI)', r`Net charge $= 0$ $\implies$ <b>min solubility</b>`, r`casein pI $= 4.6$ (curd/cheese); soy pI $\approx 4.5$`)),
  span(6, F('Major Food Proteins', r`Milk: casein ($80\%$), whey ($20\%$)<br>Wheat: gliadin + glutenin (gluten)`, r`gliadin gives extensibility; glutenin gives elasticity`)),
  span(12, F('Egg & Meat Proteins', r`Egg white: ovalbumin, conalbumin &nbsp;·&nbsp; Meat: myosin, actin, collagen`, r`collagen $\xrightarrow{\text{moist heat}}$ gelatin; myoglobin sets red color`)),
)}

${h3(4, 'Lipids, Rancidity, Smoke Point & Oil Modification')}
${C(r`<p>Triacylglycerols (TAGs) dominate edible fats/oils. Melting point rises with <b>chain length</b> and <b>saturation</b>, and drops sharply with <i>cis</i>-double bonds (kinks inhibit tight packing). Coconut oil has low unsaturation yet a <b>low melting point</b> because it is rich in <b>short/medium-chain fatty acids</b> (lauric, C12:0; caprylic/capric, C8/C10).</p>`)}
${MATRIX('Key Lipid Characterization Indices',
  ['Index', 'Definition', 'What It Tells You'],
  [
    ['<b>Iodine Value (IV)</b>', r`g $\text{I}_2$ absorbed per $100\text{ g}$ fat`, r`Degree of <b>unsaturation</b> (higher IV $\implies$ more double bonds)`],
    ['<b>Saponification Value (SV)</b>', r`mg $\text{KOH}$ to saponify $1\text{ g}$ fat`, 'Inversely proportional to mean <b>chain length</b> (coconut oil: high SV)'],
    ['<b>Acid Value (AV) / FFA</b>', r`mg $\text{KOH}$ to neutralize free fatty acids`, 'Extent of <b>hydrolytic rancidity</b> (lipase action)'],
    ['<b>Peroxide Value (PV)</b>', r`meq $\text{O}_2$ / kg fat`, 'Primary oxidation products (hydroperoxides) in early autoxidation'],
    ['<b>Reichert–Meissl (RM)</b>', r`mL $0.1\text{ N NaOH}$ for volatile water-soluble FAs`, 'Detects butter/ghee adulteration (high butyric C4:0 & caproic C6:0)'],
    ['<b>Smoke Point</b>', 'Temp where blue smoke appears continuously', 'Thermal frying stability; refined &gt; unrefined; drops as FFA rises'],
  ],
)}
${grid(2,
  box('key', 'Rancidity Mechanisms & Antioxidants', r`<p><b>Hydrolytic rancidity:</b> lipase cleaves TAG $\to$ glycerol + FFA (soapy/goaty flavor). <b>Oxidative rancidity (autoxidation):</b> free-radical chain reaction (<i>Initiation</i> $\to$ <i>Propagation</i> $\to$ <i>Termination</i>) forming hydroperoxides $\to$ aldehydes/ketones (hexanal, MDA). Controlled by <b>tocopherols</b> (natural vitamin E in vegetable oils), <b>BHA, BHT, TBHQ, propyl gallate</b>, vacuum/$\text{N}_2$ flushing, and chelating agents (citric acid, EDTA).</p>`),
  box('key', 'Hydrogenation & Interesterification', r`<p><b>Partial hydrogenation</b> uses Ni catalyst + $\text{H}_2$ to convert liquid oils into semi-solid shortenings, raising melting point and oxidative stability—but creates unhealthy <b><i>trans</i> fatty acids</b>. <b>Interesterification</b> (chemical or enzymatic) rearranges fatty acids on the glycerol backbone to tailor plasticity with <b>zero <i>trans</i> fat</b>.</p>`),
)}

${h3(5, 'Food Microbiology — Pathogens, Toxins & Spoilage')}
${C(r`<p>Microbial growth in foods is governed by <b>intrinsic factors</b> ($a_w$, pH, redox potential $E_h$, nutrients, antimicrobials) and <b>extrinsic factors</b> (temperature, RH, gas atmosphere). Low-acid foods ($\text{pH}\gt 4.6$, $a_w\gt 0.85$) are regulated strictly against <i>Clostridium botulinum</i>.</p>`)}
${MATRIX('High-Yield Foodborne Pathogens & Toxins (PYQ Favorite)',
  ['Organism / Agent', 'Toxin / Mechanism', 'High-Risk Food & Key Trait'],
  [
    ['<i>Clostridium botulinum</i>', '<b>Botulinum neurotoxin</b> (heat-labile, blocks ACh)', 'Low-acid canned foods; obligate anaerobe; <b>spores heat-resistant</b>'],
    ['<i>Staphylococcus aureus</i>', '<b>Enterotoxin</b> (heat-stable! survives boiling)', 'Cream pastries, salted ham; facultative, grows down to $a_w=0.86$'],
    ['<i>Bacillus cereus</i>', 'Emetic (heat-stable) / Diarrheal (heat-labile)', 'Reheated fried rice; spore-former'],
    ['<i>Salmonella</i> spp.', 'Infective (endotoxin, low–mod dose)', 'Poultry, raw eggs, spices; Gram− rod, non-spore'],
    ['<i>Listeria monocytogenes</i>', 'Infective (intracellular)', r`Soft cheese, deli meats; <b>psychrotrophic</b> (grows at $4^\circ\text{C}$!)`],
    ['<i>E. coli</i> O157:H7 (EHEC)', '<b>Shiga-like toxin</b> (verotoxin)', 'Undercooked beef, unpasteurized juice; acidic tolerance'],
    ['<i>Aspergillus flavus / parasiticus</i>', '<b>Aflatoxin B₁</b> (carcinogenic, liver)', 'Peanuts, maize, oilseeds stored warm & humid'],
    ['<i>Fusarium verticillioides</i>', '<b>Fumonisin</b>', 'Maize / corn kernels'],
    ['<i>Penicillium expansum</i>', '<b>Patulin</b>', 'Bruised apples, apple juice & cider'],
  ],
)}
${grid(2,
  bento(
    span(12, F('Microbial Growth Curve Phases', r`Lag $\to$ Log (Exponential) $\to$ Stationary $\to$ Death<br>$\mu = \dfrac{\ln(N/N_0)}{t},\quad g = \dfrac{\ln 2}{\mu} = \dfrac{0.693}{\mu}$`, r`$g$: generation (doubling) time; extend lag phase to extend shelf life`)),
    span(12, F('Food Temperature Classification', r`Psychrophiles ($-5$–$20^\circ\text{C}$) · Mesophiles ($20$–$45^\circ\text{C}$)<br>Thermophiles ($45$–$80^\circ\text{C}$)`, r`danger zone for bacterial pathogens: <b>$5^\circ\text{C}$ to $60^\circ\text{C}$</b>`)),
  ),
  MATRIX('Common Canned Food Spoilage Types',
    ['Spoilage', 'Typical Causative Agent', 'Can Appearance / Odor'],
    [
      ['<b>Flat sour</b>', '<i>Geobacillus stearothermophilus</i>', 'Flat ends; sour acid, no gas'],
      ['<b>TA (thermophilic anaerobe)</b>', '<i>Thermoanaerobacterium</i>', 'Hard swell; cheesy/butyric'],
      ['<b>Sulfur stinker</b>', '<i>Desulfotomaculum nigrificans</i>', r`Flat; black FeS, $\text{H}_2\text{S}$ smell`],
      ['<b>Putrefactive anaerobe</b>', '<i>Clostridium sporogenes</i>', 'Swell; putrid odor'],
    ],
  ),
)}

${h3(6, 'Fermentation, Probiotics, Prebiotics & Bacteriocins')}
${C(r`<p><b>Fermentation</b> converts sugars to organic acids, alcohols, or $\text{CO}_2$, lowering pH and extending shelf life while generating characteristic flavors and bioactive peptides.</p>`)}
${MATRIX('Industrial Food Fermentations & Key Microorganisms',
  ['Product', 'Starter Culture / Microorganism', 'Key Reaction / Notes'],
  [
    ['<b>Yogurt / Dahi</b>', '<i>Streptococcus thermophilus</i> + <i>Lactobacillus delbrueckii</i> subsp. <i>bulgaricus</i>', r`Symbiotic protocooperation; lactic acid $\to$ pH $4.5$`],
    ['<b>Cheddar / Cheese</b>', '<i>Lactococcus lactis</i> + <b>rennet (chymosin)</b>', r`Chymosin cleaves $\kappa$-casein (Phe105–Met106) to coagulate milk`],
    ['<b>Sauerkraut / Kimchi</b>', r`<i>Leuconostoc mesenteroides</i> $\to$ <i>L. plantarum</i>`, r`Sequential heterofermentative $\to$ homofermentative LAB`],
    ['<b>Bread / Beer / Wine</b>', '<i>Saccharomyces cerevisiae</i>', r`Embden–Meyerhof glycolysis $\to$ ethanol + $\text{CO}_2$`],
    ['<b>Vinegar</b>', '<i>Acetobacter</i> / <i>Gluconobacter</i>', r`Aerobic oxidation of ethanol $\to$ acetic acid`],
    ['<b>Citric Acid</b>', '<i>Aspergillus niger</i> (submerged)', 'Industrial acidulant & chelator'],
    ['<b>Idli / Dosa</b>', '<i>Leuconostoc mesenteroides</i> + wild yeasts', 'Batter leavening & lactic acid souring'],
  ],
)}
${grid(2,
  box('key', 'Probiotics, Prebiotics & Synbiotics', r`<p><b>Probiotics</b> are live microorganisms conferring health benefits when consumed in adequate amounts ($\ge 10^6$–$10^8\text{ CFU/g}$), e.g., <i>Lactobacillus acidophilus</i>, <i>Bifidobacterium</i>. <b>Prebiotics</b> are non-digestible substrates selectively fermented by gut flora (inulin, FOS, GOS, XOS). <b>Synbiotics</b> combine both.</p>`),
  box('key', 'Natural Antimicrobial — Nisin', r`<p><b>Nisin</b> (E234) is a polycyclic peptide <b>bacteriocin</b> produced by <i>Lactococcus lactis</i> subsp. <i>lactis</i>. It disrupts membranes of <b>Gram-positive</b> bacteria and spores (including <i>C. botulinum</i>, <i>Listeria</i>) and is approved in processed cheese and canned foods.</p>`),
)}

${h3(7, 'Food Safety — HACCP Principles, CCP Decision Tree & FSSAI')}
${C(r`<p><b>HACCP</b> (Hazard Analysis and Critical Control Points) is a preventive, science-based food safety management system targeting biological, chemical, and physical hazards before finished-product testing. Prerequisite programs (<b>GMP</b>, <b>GHP</b>, <b>SSOP</b>) must be in place first.</p>`)}
${MAP('The Seven HACCP Principles', G.haccpFlow, 'Every CCP must have measurable critical limits (time, temperature, pH, aw, chlorine ppm), a monitoring method, and pre-defined corrective actions.')}
${grid(2,
  STEPS('CCP Decision Tree (4 Sequential Questions)', [
    r`<b>Q1:</b> Do preventive control measures exist at this step? (No $\to$ modify step if needed for safety).`,
    r`<b>Q2:</b> Is this step specifically designed to eliminate/reduce the hazard to an acceptable level? (Yes $\to$ <b>CCP</b>).`,
    r`<b>Q3:</b> Could contamination occur or increase to unacceptable levels? (No $\to$ Not a CCP).`,
    r`<b>Q4:</b> Will a subsequent step eliminate or reduce the hazard? (No $\to$ <b>CCP</b>; Yes $\to$ Not a CCP).`,
  ]),
  box('key', 'FSSAI & Global Food Standards', r`<p><b>FSSAI</b> (Food Safety and Standards Act, <b>2006</b>; operational 2011) replaced PFA 1954, FPO 1955, MMPO 1992, etc. It enforces Registration ($\lt 12\text{ lakh}$), State License ($12\text{ lakh}$–$20\text{ Cr}$), and Central License ($\gt 20\text{ Cr}$). Global benchmarks: <b>ISO 22000</b> (FSMS), <b>Codex Alimentarius</b> (FAO/WHO standards), and <b>BRCGS / FSSC 22000</b>.</p>`),
)}

${h3(8, 'Dairy Technology & Commercial Fluid Milk Processing')}
${C(r`<p>Cow milk averages ~87.2% water, 3.7% fat, 3.4% protein (80% casein, 20% whey), 4.8% lactose, and 0.7% ash (pH $6.6$–$6.8$). <b>Casein micelles</b> are stabilized sterically by hydrophilic $\kappa$-casein hairs; calf stomach enzyme <b>rennet (chymosin)</b> clips the Phe105–Met106 bond, collapsing the micelle to form cheese curd.</p>`)}
${MAP('Commercial Fluid Milk Processing Line', G.milkProcessingFlow, 'Homogenization always precedes pasteurization in modern lines to inactivate native lipase (which otherwise causes rapid hydrolytic rancidity of sheared fat globules).')}
${MATRIX('Milk Heat Treatments & Quality Tests',
  ['Process / Test', 'Standard Condition / Reagent', 'Purpose / Positive Indicator'],
  [
    ['<b>LTLT (Batch)</b>', r`$63^\circ\text{C}$ for $30\text{ min}$`, 'Destroys <i>Coxiella burnetii</i> & TB; test: negative <b>alkaline phosphatase</b>'],
    ['<b>HTST (Continuous)</b>', r`$72^\circ\text{C}$ for $15\text{ s}$`, r`Industry standard; shelf life $5$–$7$ days at $\le 4^\circ\text{C}$`],
    ['<b>UHT (Aseptic)</b>', r`$135$–$150^\circ\text{C}$ for $2$–$4\text{ s}$`, 'Commercial sterility; 6–9 mo ambient; test: <b>turbidity test</b>'],
    ['<b>Homogenization</b>', r`$15$–$20\text{ MPa}$ ($2$-stage), $55$–$65^\circ\text{C}$`, r`Reduces fat globules from $3$–$5\text{ }\mu\text{m}$ to $\lt 1\text{ }\mu\text{m}$; stops creaming`],
    ['<b>Platform Tests</b>', r`MBR, Alcohol ($68\%$), COB`, 'MBR estimates bacterial load; COB/alcohol check heat stability & acidity'],
    ['<b>Butter / Ghee</b>', r`Churning ($10$–$12^\circ\text{C}$) / Clarification`, r`Butter: W/O emulsion ($\ge 80\%$ fat); ghee: $\le 0.3\%$ moisture`],
  ],
)}
${box('trap', 'Trap — Pasteurization Indicator Enzyme', r`<p><b>Alkaline phosphatase</b> is inactivated slightly above the HTST kill curve for <i>Coxiella burnetii</i>, so a <b>negative</b> phosphatase test confirms proper pasteurization. <b>Lactoperoxidase</b> survives HTST and is used to verify UHT/sterilization.</p>`)}

${h3(9, 'Cereals, Fruits & Vegetables, Meat, Beverages & Food Additives')}
${MATRIX('Commodity Processing Highlights Across Major Food Sectors',
  ['Sector', 'Key Unit Operations / Principles', 'High-Yield Exam Fact'],
  [
    ['<b>Cereals & Bakery</b>', r`Cleaning, conditioning, roller milling (break & reduction rolls), parboiling (soak $\to$ steam $\to$ dry)`, '<b>Parboiling</b> gelatinizes starch & migrates B-vitamins into rice endosperm; improves head rice yield. Dough strength: farinograph/alveograph.'],
    ['<b>Fruits & Vegetables</b>', r`Washing, peeling (lye/steam), <b>blanching</b> ($80$–$95^\circ\text{C}$), freezing, dehydration, CA storage`, r`<b>Blanching</b> inactivates peroxidase/PPO, expels trapped $\text{O}_2$, softens tissue. <b>Climacteric</b> fruits (banana, mango, apple) show ethylene & respiration burst; non-climacteric (citrus, grape) do not.`],
    ['<b>Meat & Poultry</b>', r`Slaughter, rigor mortis (ATP drop $\to$ pH $5.4$–$5.8$), curing ($\text{NaNO}_2$), smoking, chilling`, r`<b>Nitrite</b> ($\text{NaNO}_2$) forms <b>nitrosylhemochrome</b> (cured pink) & inhibits <i>C. botulinum</i>. <b>PSE</b> meat = rapid pH drop + high $T$; <b>DFD</b> meat = glycogen depletion (high pH).`],
    ['<b>Beverages</b>', 'Juice clarification (pectinase, bentonite), carbonation, tea/coffee fermentation & roasting', r`Black tea: enzymatic oxidation of catechins $\to$ theaflavins/thearubigins. Green tea: steamed to inactivate PPO.`],
  ],
)}
${grid(2,
  MATRIX('Food Additives — Classes & Examples (PYQ)',
    ['Additive Class', 'Key Examples'],
    [
      ['<b>Antioxidants</b>', 'BHA, BHT, TBHQ, propyl gallate, tocopherols'],
      ['<b>Antimicrobials</b>', r`Benzoate (low pH), sorbate, propionate, $\text{SO}_2$, nisin`],
      ['<b>Anti-caking agents</b>', r`Tricalcium phosphate, $\text{SiO}_2$, Mg silicate`],
      ['<b>Anti-foaming agents</b>', 'Mineral oil, dimethylpolysiloxane (PDMS)'],
      ['<b>Glazing agents</b>', 'Rice bran wax, carnauba wax, beeswax, shellac'],
      ['<b>Emulsifiers</b>', 'Lecithin, mono-/diglycerides, Tweens (polysorbates)'],
      ['<b>Sequestrants / Chelators</b>', 'EDTA, citric acid, polyphosphates'],
    ],
  ),
  MATRIX('Signature Flavoring Agents (Match-the-Column)',
    ['Food Item', 'Character-Impact Compound'],
    [
      ['<b>Cloves</b>', '<b>Eugenol</b> (phenolic)'],
      ['<b>Butter / cultured dairy</b>', '<b>Diacetyl</b> (2,3-butanedione)'],
      ['<b>Orange</b>', '<b>Limonene</b> (terpene)'],
      ['<b>Lemon</b>', '<b>Citral</b> (geranial/neral)'],
      ['<b>Garlic</b>', '<b>Diallyl disulfide</b> / allicin'],
      ['<b>Vanilla</b>', '<b>Vanillin</b> (4-hydroxy-3-methoxybenzaldehyde)'],
      ['<b>Cinnamon</b>', '<b>Cinnamaldehyde</b>'],
      ['<b>Almond</b>', '<b>Benzaldehyde</b>'],
    ],
  ),
)}

${h3(10, 'Food Engineering — Heat Transfer, LMTD & Fluid Flow')}
${C(r`<p>Food Engineering is the largest section of GATE XL5 (<b>44/105 PYQs</b>). Expect numerical problems on Fourier’s law, convective film resistance, countercurrent heat exchangers (LMTD), Reynolds number, friction factor, and pumping power.</p>`)}
${SPLIT(G.heatExchangerProfile, [
  F('Fourier’s Law (Conduction)', r`$q = -kA\dfrac{dT}{dx} = \dfrac{kA(T_1-T_2)}{L}$`, r`flat plate: $R_{th}=\dfrac{L}{kA}$; composite wall resistances add in series`),
  F('Newton’s Law & Overall $U$', r`$q = hA(T_s-T_\infty),\quad \dfrac{1}{U} = \dfrac{1}{h_i} + \dfrac{L}{k} + \dfrac{1}{h_o} + R_f$`, r`$R_f$: fouling resistance (milk protein/mineral scale)`),
  F('Log Mean Temp Difference (LMTD)', r`$\Delta T_{lm} = \dfrac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1 / \Delta T_2)},\quad q = U A\,\Delta T_{lm}$`, r`countercurrent always gives <b>higher LMTD</b> than cocurrent`),
].join(''), 56)}
${bento(
  span(6, F('Reynolds Number ($Re$) & Flow Regimes', r`$Re = \dfrac{\rho v D}{\mu} = \dfrac{4\,\rho Q}{\pi D \mu}$`, r`pipe: $Re \lt 2100$ <b>laminar</b>; $2100$–$4000$ transition; $Re \gt 4000$ <b>turbulent</b>`)),
  span(6, F('Dimensionless Heat & Mass Numbers', r`$Nu = \dfrac{hD}{k},\quad Pr = \dfrac{c_p \mu}{k},\quad Bi = \dfrac{h L_c}{k_s}$`, r`$Bi \lt 0.1$: <b>lumped capacitance</b> valid (negligible internal $T$ gradient)`)),
  span(6, F('Unsteady Conduction (Lumped)', r`$\dfrac{T - T_\infty}{T_i - T_\infty} = \exp\!\left(-\dfrac{hA}{\rho c_p V}\,t\right)$`, r`time constant $\tau = \rho c_p V / (hA)$`)),
  span(6, F('Constant-Pressure Cake Filtration', r`$\dfrac{t}{V} = \dfrac{\mu\,\alpha\,C}{2\,A^2\,\Delta P}\,V + \dfrac{\mu\,R_m}{A\,\Delta P}$`, r`incompressible cake: $\alpha$ constant; linear plot of $t/V$ vs $V$`)),
)}

${h3(11, 'Thermal Processing — D-Value, Z-Value, F₀ & 12D Botulinum Cook')}
${C(r`<p>Thermal destruction of vegetative cells and spores follows <b>first-order kinetics</b>: $\frac{dN}{dt} = -kN$. Food engineers express lethality in decimal time units ($D$, $Z$, and $F_0$) to design safe canning and UHT schedules without over-cooking nutrients.</p>`)}
${MAP('Survivor Curve (D-value) & TDT Curve (Z-value)', G.thermalDeathCurve, 'Typical values for Clostridium botulinum spores: D₁₂₁.₁ = 0.21 min, Z = 10°C, giving a commercial 12D sterilization requirement of F₀ = 2.52 min at 121.1°C.')}
${bento(
  span(6, F('D-Value (Decimal Reduction Time)', r`$D_T = \dfrac{2.303}{k} = \dfrac{t}{\log_{10}(N_0 / N)}$`, r`time at constant $T$ to reduce viable count by <b>90% (1 log cycle)</b>`)),
  span(6, F('Z-Value (Thermal Resistance Constant)', r`$Z = \dfrac{T_2 - T_1}{\log_{10}(D_1 / D_2)} \implies D_T = D_{ref}\,10^{(T_{ref}-T)/Z}$`, r`$\Delta T$ required to change $D$ by a factor of <b>10</b>`)),
  span(6, F('Sterilization Value ($F_0$) & 12D Concept', r`$F_0 = D_{121.1}\log_{10}\!\left(\dfrac{N_0}{N}\right) = \displaystyle\int_0^t 10^{(T(t)-121.1)/Z}\,dt$`, r`commercial sterility: $12D$ reduction of <i>C. botulinum</i> ($F_0 \approx 2.52\text{ min}$)`)),
  span(6, F('Q₁₀ & Arrhenius Sensitivity', r`$Q_{10} = \dfrac{k_{T+10}}{k_T} = 10^{10/Z}$`, r`microbial spores ($Z\approx 10^\circ\text{C}\Rightarrow Q_{10}\approx 10$) die faster than nutrients ($Z\approx 30^\circ\text{C}\Rightarrow Q_{10}\approx 2$) $\implies$ <b>HTST/UHT preserves quality!</b>`)),
)}

${h3(12, 'Drying, Freezing, Extrusion & Membrane Filtration')}
${MATRIX('Core Unit Operations in Food Engineering',
  ['Operation', 'Governing Equation / Principle', 'Critical Parameters & Food Applications'],
  [
    ['<b>Drying</b>', r`Constant-rate: $N_c = \dfrac{h(T_a-T_w)}{\lambda_v}$<br>Falling-rate: diffusion-controlled`, r`Critical moisture $X_c$ separates constant & falling rate periods. Spray drying (milk, coffee), drum drying (flakes), freeze drying (sublimation below triple point $0.01^\circ\text{C}$, $610\text{ Pa}$).`],
    ['<b>Freezing (Plank’s Eq.)</b>', r`$t_f = \dfrac{\rho\,\lambda_f}{T_f - T_a}\!\left(\dfrac{P\,a}{h} + \dfrac{R\,a^2}{k_s}\right)$`, r`Shape constants $(P, R)$: <b>slab</b> $(\tfrac{1}{2}, \tfrac{1}{8})$, <b>cylinder</b> $(\tfrac{1}{4}, \tfrac{1}{16})$, <b>sphere</b> $(\tfrac{1}{6}, \tfrac{1}{24})$. $a$ = thickness or diameter; $k_s$ = frozen food conductivity.`],
    ['<b>Extrusion Cooking</b>', 'HTST thermomechanical shear via single- or twin-screw inside heated barrel', r`Gelatinizes starch, denatures protein, kills microbes in seconds; moisture flashes off at die $\to$ puffed snacks, breakfast cereals, TVP.`],
    ['<b>Psychrometrics</b>', 'Dry-bulb ($T_{db}$), wet-bulb ($T_{wb}$), dew point ($T_{dp}$), RH, humidity ratio $H$', r`At saturation (RH $100\%$): $T_{db}=T_{wb}=T_{dp}$. Adiabatic drying follows constant wet-bulb lines.`],
  ],
)}
${MATRIX('Membrane Filtration Spectrum (Pressure-Driven)',
  ['Process', 'Pore Size / MWCO', 'Pressure', 'Retained Species / Dairy Use'],
  [
    ['<b>Microfiltration (MF)</b>', r`$0.1$–$10\text{ }\mu\text{m}$`, r`$0.1$–$0.3\text{ MPa}$`, 'Bacteria, fat globules, yeast (cold sterilization of milk)'],
    ['<b>Ultrafiltration (UF)</b>', r`$1$–$100\text{ nm}$ ($1$–$300\text{ kDa}$)`, r`$0.2$–$1.0\text{ MPa}$`, 'Proteins (whey protein concentrate WPC), enzymes'],
    ['<b>Nanofiltration (NF)</b>', r`$0.5$–$2\text{ nm}$ ($0.2$–$1\text{ kDa}$)`, r`$0.5$–$2.5\text{ MPa}$`, r`Divalent ions ($\text{Ca}^{2+},\text{Mg}^{2+}$), lactose, partial desalination`],
    ['<b>Reverse Osmosis (RO)</b>', r`$\lt 0.5\text{ nm}$ (dense)`, r`$3$–$8\text{ MPa}$`, r`All solutes/salts; water passes only ($\Delta P \gt \Delta\Pi$); juice concentration`],
  ],
)}

${h3(13, 'Food Rheology & Viscoelastic Models')}
${C(r`<p><b>Rheology</b> studies the deformation and flow of liquid and semi-solid foods under applied stress. The constitutive relationship between <b>shear stress ($\tau$, Pa)</b> and <b>shear rate ($\dot{\gamma}$, s⁻¹)</b> determines pump sizing, pipe pressure drop, and mouthfeel.</p>`)}
${SPLIT(G.rheologyCurves, [
  F('Power-Law (Ostwald–de Waele)', r`$\tau = K\,\dot{\gamma}^{\,n},\quad \eta_{app} = K\,\dot{\gamma}^{\,n-1}$`, r`$K$: consistency index ($\text{Pa}\cdot\text{s}^n$); $n$: flow behavior index`),
  F('Bingham Plastic & Herschel–Bulkley', r`Bingham: $\tau = \tau_0 + \mu_p\,\dot{\gamma}$<br>H–B: $\tau = \tau_0 + K\,\dot{\gamma}^{\,n}$`, r`no flow until applied stress $\tau$ exceeds yield stress $\tau_0$`),
  F('Time-Dependent Behavior', r`<b>Thixotropic:</b> $\eta_{app}\downarrow$ with time at const. $\dot{\gamma}$ (yogurt, ketchup)<br><b>Rheopectic:</b> $\eta_{app}\uparrow$ with time (rare; gypsum paste, whipped cream)`, r`distinguish from instantaneous shear-thinning/thickening`),
].join(''), 56)}
${grid(2,
  DIMCHK('Rheology Model Quick-ID', [
    r`$n = 1,\ \tau_0 = 0$: <b>Newtonian</b> (water, milk, clear juice, honey).`,
    r`$n \lt 1,\ \tau_0 = 0$: <b>Pseudoplastic / shear-thinning</b> (fruit puree, polymer solutions).`,
    r`$n \gt 1,\ \tau_0 = 0$: <b>Dilatant / shear-thickening</b> (concentrated raw corn starch slurry).`,
    r`$\tau_0 \gt 0$: <b>Bingham plastic</b> (tomato ketchup, mayonnaise) or <b>Herschel–Bulkley</b> (chocolate).`,
  ]),
  box('key', 'Viscoelasticity — Solid vs Liquid', r`<p><b>Deborah number</b> $De = t_{relax}/t_{obs}$ compares material relaxation time to observation time. Dynamic oscillatory tests report storage modulus <b>$G'$</b> (elastic/solid-like) and loss modulus <b>$G''$</b> (viscous/liquid-like), with $\tan\delta = G''/G'$.</p>`),
)}

${h3(14, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Thermal Sterilization (12D Botulinum Cook)', r`<p>A low-acid canned food contains $10^2$ spores/can of <i>C. botulinum</i> ($D_{121.1}=0.21\text{ min}$, $Z=10^\circ\text{C}$). Find: (a) the $12D$ process time $F_0$ at $121.1^\circ\text{C}$, and (b) the equivalent holding time needed at $111.1^\circ\text{C}$.</p><p><b>Step 1:</b> $F_0 = 12 \times D_{121.1} = 12 \times 0.21 = 2.52\text{ min}$.<br><b>Step 2:</b> $D_{111.1} = D_{121.1}\cdot 10^{(121.1-111.1)/10} = 0.21 \times 10^1 = 2.10\text{ min}$.<br><b>Step 3:</b> Equivalent time $t_{111.1} = 12 \times 2.10 = 25.2\text{ min}$.</p>`, r`Answer: $F_0 = \mathbf{2.52\text{ min}}$; $t_{111.1} = \mathbf{25.2\text{ min}}$`),
  ex('Example 2 · Mass Balance — Pearson Square (Milk Standardization)', r`<p>How many kg of cream ($40\%$ fat) and skim milk ($0.5\%$ fat) must be blended to prepare $1000\text{ kg}$ of standardized milk containing $3.5\%$ fat?</p><p><b>Pearson Square:</b><br>Parts cream $= |3.5 - 0.5| = 3.0$<br>Parts skim $= |40.0 - 3.5| = 36.5$<br>Total parts $= 3.0 + 36.5 = 39.5$<br>Cream $= 1000 \times \tfrac{3.0}{39.5} = 75.95\text{ kg}$<br>Skim $= 1000 - 75.95 = 924.05\text{ kg}$.</p>`, r`Answer: <b>75.95 kg cream</b> + <b>924.05 kg skim milk</b>`),
)}
${grid(2,
  ex('Example 3 · Mass Balance — Food Drying', r`<p>$500\text{ kg}$ of fresh carrots at $85\%$ moisture (wet basis) are dried to $10\%$ moisture (wb). Find (a) the mass of dried carrots and (b) the mass of water evaporated.</p><p><b>Solids balance:</b> Total solids $= 500 \times (1 - 0.85) = 75\text{ kg}$.<br>After drying, solids are $1 - 0.10 = 90\%$ of final product:<br>$m_{\text{final}} = 75 / 0.90 = 83.33\text{ kg}$.<br>Water removed $= 500 - 83.33 = 416.67\text{ kg}$.</p>`, r`Answer: <b>83.33 kg dried</b>; <b>416.67 kg water removed</b>`),
  ex('Example 4 · Plank’s Freezing Time (Slab Geometry)', r`<p>A $4\text{ cm}$ thick meat slab ($a=0.04\text{ m}$, $\rho=1050\text{ kg/m}^3$, $\lambda_f=250\text{ kJ/kg}$, $k_s=1.2\text{ W/(m}\cdot\text{K)}$, $T_f=-1^\circ\text{C}$) is frozen in air at $T_a=-31^\circ\text{C}$ with $h=25\text{ W/(m}^2\cdot\text{K)}$. Estimate freezing time $t_f$.</p><p><b>Slab constants:</b> $P=\frac{1}{2},\ R=\frac{1}{8}$; $\Delta T = 30\text{ K}$.<br>$Pa/h = (0.5 \times 0.04)/25 = 8.0 \times 10^{-4}\text{ m}^2\text{K/W}$.<br>$Ra^2/k_s = (0.125 \times 0.0016)/1.2 = 1.667 \times 10^{-4}\text{ m}^2\text{K/W}$.<br>$t_f = \frac{1050 \times 250000}{30}(9.667 \times 10^{-4}) = 8458\text{ s}$.</p>`, r`Answer: $t_f \approx \mathbf{8458\text{ s}}\ (\mathbf{2.35\text{ h}})$`),
)}
${grid(2,
  ex('Example 5 · Reynolds Number & LMTD (GATE XL 2026 Q111/Q122)', r`<p><b>(a)</b> Water ($\rho=1000\text{ kg/m}^3$, $\mu=0.001\text{ Pa}\cdot\text{s}$) flows at $Q=100\text{ L/min}$ through a $D=5\text{ cm}$ pipe. Find $Re$.<br>$Q = 0.1/60 = 1.667 \times 10^{-3}\text{ m}^3/\text{s}$.<br>$Re = \frac{4(1000)(1.667 \times 10^{-3})}{\pi(0.05)(0.001)} \approx 42{,}441$.<br><b>(b)</b> Countercurrent oil cools $410\to 340\text{ K}$; water heats $290\to 330\text{ K}$.<br>$\Delta T_1=80\text{ K}$, $\Delta T_2=50\text{ K} \implies \text{LMTD} = \frac{80-50}{\ln(80/50)} \approx 63.8\text{ K}$.</p>`, r`Answer: $Re = \mathbf{42{,}441}$ (turbulent); $\text{LMTD} = \mathbf{63.8\text{ K}}$`),
  ex('Example 6 · Water Activity (Raoult’s Law for Sucrose Syrup)', r`<p>Compute the approximate water activity $a_w$ of a sucrose syrup prepared by dissolving $342\text{ g}$ of sucrose ($M=342\text{ g/mol}$, non-electrolyte $i=1$) in $900\text{ g}$ of water ($M=18\text{ g/mol}$).</p><p><b>Moles:</b> $n_s = 342/342 = 1\text{ mol}$; $n_w = 900/18 = 50\text{ mol}$.<br><b>Raoult’s law:</b> $a_w \approx \frac{n_w}{n_w + n_s} = \frac{50}{50 + 1} = 0.9804$.</p><p><i>Note:</i> Real sucrose solutions deviate slightly lower at high concentration due to hydration/binding.</p>`, r`Answer: $a_w \approx \mathbf{0.980}$ (microbially perishable!)`),
)}

${h3(15, 'Last-Minute Exam Checklist')}
${PTS('Before You Enter the GATE XL5 Hall', [
  r`<b>Water activity:</b> no microbial growth below $0.60$; molds $\gt 0.70$, yeasts $\gt 0.80$, bacteria $\gt 0.88$; BET monolayer $0.2$–$0.35$ minimizes lipid oxidation.`,
  r`<b>Chemistry:</b> reducing sugar + amine $\to$ Maillard (kills lysine); coconut oil has low MP due to short-chain FAs; high SV = short chain, high IV = unsaturation.`,
  r`<b>Micro & Safety:</b> <i>C. botulinum</i> (heat-labile toxin, heat-resistant spore), <i>S. aureus</i> (heat-stable toxin), aflatoxin (<i>A. flavus</i>), nisin (<i>L. lactis</i>); HACCP = 7 principles.`,
  r`<b>Thermal kinetics:</b> $D=2.303/k=t/\log(N_0/N)$, $Z=(T_2-T_1)/\log(D_1/D_2)$, $12D$ botulinum cook $F_0=2.52\text{ min}$ at $121.1^\circ\text{C}$.`,
  r`<b>Unit conversions:</b> always check $\text{L/min}\to\text{m}^3/\text{s}$ ($\div 60{,}000$), $\text{cm}\to\text{m}$, $\text{kJ}\to\text{J}$ ($\times 1000$), and dry vs wet basis in drying mass balances.`,
])}
{{CTA}}`
