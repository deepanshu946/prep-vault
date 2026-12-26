// GATE XL Botany/Zoology Ch 04: Ecology & Environment
// Build and lint: node tools/notes/build_sheet.mjs bio/ecology --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-ecology.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Comprehensive GATE XL (Botany/Zoology) revision sheet covering ecosystem energetics, biogeochemical cycles, population growth and life tables, community interactions and Lotka–Volterra dynamics, biomes and island biogeography, biodiversity indices and IUCN conservation, and pollution/climate treaties.',
  refs: ['Odum & Barrett · Fundamentals of Ecology', 'Molles & Sher · Ecology: Concepts & Applications', 'GATE XL PYQs (2016–2026)'],
  scope: 'ecosystems & productivity · biogeochemical cycles · population ecology · community & succession · biomes & island biogeography · biodiversity & IUCN · pollution & climate.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '19 PYQs (2016–2026)'],
  ['Subtopic Split', 'Ecosystems 5 · Community 5 · Population 4 · Biomes 2 · Climate 2 · Biodiversity 1'],
  ['Format', '63% MCQ · 26% MSQ · 11% NAT'],
  ['High-Yield', 'Productivity · Interactions · Growth Curves · Niche · IUCN'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Energy flows one-way (10% rule) while nutrients cycle; populations assemble into interacting communities shaped by abiotic gradients, island size, and human disturbance.')}

${h3(1, 'Ecosystems, Productivity & Ecological Pyramids')}
${C(r`<p>An <b>ecosystem</b> couples a biotic community (producers, consumers, decomposers) with its abiotic matrix (light, temperature, water, pH, minerals). <b>Energy flows unidirectionally</b> (thermodynamically open), whereas <b>matter recycles</b> (closed on Earth). Match-the-following on productivity terms and soil-adapted plants appear frequently in GATE XL.</p>`)}
${bento(
  span(4, F('Gross Primary Productivity (GPP)', r`$\text{GPP} = \text{total C fixed}$`, r`units: $\text{g C m}^{-2}\text{ yr}^{-1}$ or $\text{kJ m}^{-2}\text{ yr}^{-1}$`)),
  span(4, F('Net Primary Productivity (NPP)', r`$\text{NPP} = \text{GPP} - R_a$`, r`biomass/energy stored after autotroph respiration`)),
  span(4, F('Net Community / Ecosystem Prod.', r`$\text{NCP} = \text{GPP}-(R_a+R_h)$`, r`$= \text{NPP} - R_h$; $>0$ acts as carbon sink`)),
  span(6, F('Lindeman’s 10% Law & Trophic Efficiency', r`$E_n = E_1 \times (0.10)^{n-1}$`, r`~90% lost as heat/metabolism at each step; typically limits food chains to 4–5 levels`)),
  span(6, F('Ecological Efficiencies (Cascade)', r`$\text{TE} = \text{CE} \times \text{AE} \times \text{PE}$`, r`Consumption ($I_n/P_{n-1}$), Assimilation ($A_n/I_n$), Production ($P_n/A_n$)`)),
)}
${GALLERY('Ecological Pyramids: Energy, Biomass & Numbers', G.energyPyramids)}
${C(r`<p><b>Diagram insight:</b> The <b>pyramid of energy</b> is <i>always upright</i> because the second law of thermodynamics forces heat loss at every transfer. The <b>pyramid of biomass</b> flips <i>inverted</i> in open-water marine/pond ecosystems because tiny phytoplankton have a very small standing crop yet divide rapidly enough to sustain a larger biomass of longer-lived zooplankton. The <b>pyramid of numbers</b> flips <i>inverted</i> in tree-based parasitic food chains (1 tree → dozens of birds → hundreds of lice → thousands of bacteria).</p>`)}
${MATRIX('Soil & Habitat Plant Adaptations (GATE XL Favorites)',
  ['Term', 'Adapted Habitat / Condition', 'Key Ecological Traits / Examples'],
  [
    ['<b>Oxylophytes</b>', 'Acidic soils (low pH, bog/peat)', 'Tolerate Al³⁺ toxicity & Ca²⁺ deficiency; <i>Sphagnum</i>, heath (<i>Erica</i>) — <i>2026 PYQ</i>'],
    ['<b>Calcicoles / Calciphytes</b>', 'Calcareous, alkaline, Ca²⁺-rich soil', 'Thriving on limestone/chalk; tolerate high pH & low Fe availability'],
    ['<b>Halophytes</b>', 'Saline soils / coastal marshes', 'Salt glands, succulent tissues, pneumatophores (mangroves: <i>Avicennia</i>, <i>Rhizophora</i>)'],
    ['<b>Psammophytes</b>', 'Sandy, mobile dunes', 'Deep fibrous roots, rolled leaves; <i>Ammophila</i>, <i>Spinifex</i>'],
    ['<b>Xerophytes</b>', 'Arid / water-scarce habitats', 'Thick cuticle, sunken stomata, CAM pathway, reduced leaf area (<i>Opuntia</i>)'],
    ['<b>Hydrophytes</b>', 'Aquatic / submerged habitats', 'Aerenchyma for buoyancy, reduced xylem, thin/absent cuticle (<i>Vallisneria</i>, <i>Hydrilla</i>)'],
    ['<b>Lithophytes / Chasmophytes</b>', 'Bare rock surfaces / rock crevices', 'Crustose lichens, mosses, drought-tolerant ferns'],
  ],
)}
${grid(2,
  box('key', 'Grazing (GFC) vs Detritus Food Chain (DFC)', r`<p><b>GFC</b> starts with living producers (grass → deer → lion) and dominates aquatic systems. <b>DFC</b> starts with dead organic matter (litter → fungi/bacteria → detritivores → predators) and channels the majority of energy flow in terrestrial forests.</p>`),
  box('trap', 'Trap — Standing Crop vs Standing State', r`<p><b>Standing crop</b> is the living biomass at a trophic level at a given instant (g/m²). <b>Standing state</b> is the amount of inorganic nutrients (C, N, P, Ca) present in the soil/water at that time. Do not swap them, and note <b>biomagnification</b> increases toxin concentration up trophic levels (lipophilic, non-degradable: DDT, methyl-Hg) whereas <b>bioaccumulation</b> is within one organism over time.</p>`),
)}

${h3(2, 'Biogeochemical Cycles & Microbial Transformations')}
${C(r`<p><b>Biogeochemical cycles</b> are divided into <b>gaseous cycles</b> (main reservoir: atmosphere or ocean; fast, well-buffered: C, N, O, H₂O) and <b>sedimentary cycles</b> (main reservoir: Earth’s crust/lithosphere; slow, easily disrupted: P, S, Ca). In GATE XL, the <b>nitrogen cycle</b> accounts for the highest conceptual density because nearly every arrow is microbially catalyzed.</p>`)}
${GALLERY('Microbially Mediated Nitrogen Cycle', G.nitrogenCarbonCycle)}
${C(r`<p><b>Diagram insight:</b> Although N₂ comprises 78% of the atmosphere, its strong triple bond (N≡N, 945 kJ/mol) makes it unavailable to eukaryotes. Only <b>diazotrophs</b> possessing the O₂-sensitive <b>nitrogenase</b> enzyme complex reduce N₂ to NH₄⁺. Ammonium can then be assimilated, oxidized aerobically in two steps (nitrification), or shunted directly back to N₂ anaerobically via <b>anammox</b> (Planctomycetes). Denitrification closes the loop by reducing NO₃⁻ back to N₂ under anoxic conditions.</p>`)}
${MATRIX('Key Nitrogen-Cycle Transformations, Microbes & Conditions',
  ['Process', 'Chemical Conversion', 'Key Microbes / Enzymes', 'O₂ Requirement'],
  [
    ['<b>Biological N-Fixation</b>', r`$\text{N}_2 + 8\text{H}^+ + 8e^- + 16\text{ATP} \to 2\text{NH}_3 + \text{H}_2$`, '<i>Rhizobium</i> (symbiotic), <i>Frankia</i>, <i>Azotobacter</i>, <i>Clostridium</i>, <i>Anabaena</i> / <b>Nitrogenase</b>', 'Strictly anoxic at active site (leghemoglobin / heterocyst)'],
    ['<b>Ammonification</b>', r`$\text{Organic-N} \to \text{NH}_4^+$`, 'Heterotrophic bacteria (<i>Bacillus</i>) & fungi', 'Aerobic or anaerobic'],
    ['<b>Nitrification (Step 1)</b>', r`$\text{NH}_4^+ \to \text{NO}_2^-$`, '<i>Nitrosomonas</i>, <i>Nitrosococcus</i> / Ammonia monooxygenase', 'Strictly aerobic (chemoautotrophs)'],
    ['<b>Nitrification (Step 2)</b>', r`$\text{NO}_2^- \to \text{NO}_3^-$`, '<i>Nitrobacter</i>, <i>Nitrospira</i> / Nitrite oxidoreductase', 'Strictly aerobic (chemoautotrophs)'],
    ['<b>Denitrification</b>', r`$\text{NO}_3^- \to \text{NO}_2^- \to \text{NO} \to \text{N}_2\text{O} \to \text{N}_2$`, '<i>Pseudomonas</i>, <i>Paracoccus</i>, <i>Thiobacillus denitrificans</i>', 'Facultative anaerobic (anoxic respiration)'],
    ['<b>Anammox</b>', r`$\text{NH}_4^+ + \text{NO}_2^- \to \text{N}_2 + 2\text{H}_2\text{O}$`, 'Planctomycetes (<i>Brocadia</i>, <i>Kuenenia</i>) in anammoxosome', 'Strictly anaerobic (major ocean N-loss)'],
  ],
)}
${T('Comparison of Major Biogeochemical Cycles',
  ['Cycle', 'Type & Main Reservoir', 'Biotic Entry & Key Sink', 'Human Perturbation / Ecological Note'],
  [
    ['<b>Carbon (C)</b>', 'Gaseous · Atmosphere (CO₂) & Deep Ocean (HCO₃⁻)', 'Photosynthesis & biological pump; fossil fuels, limestone', 'Fossil burning + deforestation drive radiative forcing & ocean acidification'],
    ['<b>Nitrogen (N)</b>', 'Gaseous · Atmosphere (N₂, 78%)', 'Nitrogenase (diazotrophs) & Haber–Bosch industrial synthesis', 'Fertilizer runoff causes algal blooms, N₂O emissions, soil acidification'],
    ['<b>Phosphorus (P)</b>', 'Sedimentary · Apatite rocks & marine sediments', 'Rock weathering → PO₄³⁻ uptake; <b>no gas phase</b>', 'Primary limiting nutrient in freshwater eutrophication'],
    ['<b>Sulfur (S)</b>', 'Sedimentary/Gaseous · Rocks, SO₄²⁻, H₂S, DMS', 'Sulfate reduction; marine phytoplankton emit DMS (cloud nuclei)', 'Coal combustion emits SO₂ → H₂SO₄ acid rain (pH &lt; 5.6)'],
  ],
)}
${grid(2,
  box('key', 'Why Nitrogenase Needs Anoxia', r`<p>Nitrogenase contains Fe- and MoFe-proteins that are <b>irreversibly inactivated by O₂</b>. Legume root nodules buffer O₂ with pink <b>leghemoglobin</b>; filamentous cyanobacteria isolate nitrogenase inside thick-walled <b>heterocysts</b> lacking Photosystem II (no O₂ evolution).</p>`),
  box('trap', 'Trap — Assimilatory vs Dissimilatory NO₃⁻ Reduction', r`<p><b>Assimilatory reduction</b> converts NO₃⁻ → NH₄⁺ → amino acids (uses energy, occurs aerobically in plants/microbes). <b>Dissimilatory denitrification</b> uses NO₃⁻ as the terminal electron acceptor in anaerobic respiration, releasing N₂O/N₂ gas and losing usable N from soil.</p>`),
)}

${h3(3, 'Population Ecology, Growth Models & Life Tables')}
${C(r`<p>A true <b>ecological population</b> is a group of <b>conspecific</b> (same species) individuals occupying a defined geographic area at the same time and capable of interbreeding. Its emergent properties include density, natality, mortality, age structure, dispersion, and sex ratio — properties an individual organism does not possess.</p>`)}
${bento(
  span(4, F('Exponential Growth (J-Shaped)', r`$\dfrac{dN}{dt} = rN \implies N_t = N_0 e^{rt}$`, r`doubling time $t_d = \dfrac{\ln 2}{r} \approx \dfrac{0.693}{r}$`)),
  span(4, F('Logistic Growth (S-Shaped)', r`$\dfrac{dN}{dt} = rN\!\left(1 - \dfrac{N}{K}\right)$`, r`max rate $= \dfrac{rK}{4}$ at inflection $N = \dfrac{K}{2}$`)),
  span(4, F('Lincoln–Petersen Mark–Recapture', r`$\hat{N} = \dfrac{M \cdot n}{m}$`, r`Chapman unbiased: $\dfrac{(M+1)(n+1)}{m+1}-1$`)),
  span(6, F('Life Table — Net Reproductive Rate & Gen. Time', r`$R_0 = \sum l_x m_x, \qquad T = \dfrac{\sum x\,l_x m_x}{R_0}$`, r`$R_0>1$ growing, $=1$ stable, $<1$ declining; $r \approx \dfrac{\ln R_0}{T}$`)),
  span(6, F('Leslie Matrix Projection (Age-Structured)', r`$\mathbf{n}_{t+1} = \mathbf{L}\,\mathbf{n}_t, \quad \mathbf{L} = \begin{pmatrix} F_0 & F_1 & F_2 \\ P_0 & 0 & 0 \\ 0 & P_1 & 0 \end{pmatrix}$`, r`top row = fecundities $F_i$; subdiagonal = survival $P_i$; dominant eigenvalue $\lambda = e^r$`)),
)}
${GALLERY('Population Growth & Survivorship Curves', G.growthCurves, G.survivorshipCurves)}
${C(r`<p><b>Diagram insights:</b> (Left) Unlimited resources generate a J-shaped exponential curve; finite carrying capacity $K$ bends growth into a sigmoid S-curve whose per-capita growth rate $r(1-N/K)$ declines linearly with $N$, while total population growth rate $dN/dt$ peaks at $N=K/2$. When a population is introduced to a new habitat (e.g., rabbits in an isolated grassland, <i>2025 MSQ</i>), lag + logistic, overshoot + damped oscillation, or boom–bust cycles are all theoretically possible depending on time lags. (Right) On a semilog plot, <b>Type I</b> curves stay flat until old age (low early mortality), <b>Type II</b> is linear (constant hazard rate), and <b>Type III</b> plummets early (massive juvenile loss).</p>`)}
${MATRIX('r-Selection vs K-Selection Life-History Strategies',
  ['Trait', 'r-Selected (Opportunistic)', 'K-Selected (Equilibrium)'],
  [
    ['<b>Environment</b>', 'Unpredictable, disturbed, colonizing habitats', 'Stable, predictable, resource-limited habitats'],
    ['<b>Population Size</b>', 'Variable; frequently well below $K$', 'Fairly constant; hovers near carrying capacity $K$'],
    ['<b>Body Size & Lifespan</b>', 'Small body, short lifespan, rapid maturation', 'Large body, long lifespan, delayed maturation'],
    ['<b>Reproduction</b>', 'Semelparous (single big event), many tiny offspring', 'Iteroparous (repeated), few large offspring'],
    ['<b>Parental Care & Curve</b>', 'Minimal/none · <b>Type III</b> survivorship', 'Extensive care · <b>Type I</b> (or II) survivorship'],
    ['<b>Examples</b>', 'Annual weeds, insects, oysters, bacteria, mice', 'Elephants, whales, primates, oak trees, albatross'],
  ],
)}
${grid(2,
  box('key', 'Spatial Dispersion & Variance-to-Mean Ratio', r`<p>Compute $s^2/\bar{x}$ from quadrat counts: <b>Random</b> ($s^2/\bar{x}\approx 1$, Poisson — wind-dispersed seeds); <b>Clumped / Aggregated</b> ($s^2/\bar{x} \gt 1$ — social herds, patchy resources, most common in nature); <b>Uniform / Regular</b> ($s^2/\bar{x} \lt 1$ — territorial birds, allelopathic shrubs).</p>`),
  box('trap', 'Trap — Density-Dependent vs Independent & Allee Effect', r`<p><b>Density-dependent</b> factors (competition, predation, disease, parasitism) regulate populations around $K$. <b>Density-independent</b> factors (floods, frost, fire, volcanic eruption) hit the same fraction regardless of $N$. The <b>Allee effect</b> causes <i>positive</i> density dependence at very low $N$ (too few mates or poor group defense → extinction risk below a critical threshold).</p>`),
)}

${h3(4, 'Community Ecology, Interactions, Niche & Succession')}
${C(r`<p>Species interactions reshape both distribution and abundance. Match-the-following questions distinguish subtle terms like <b>protocooperation</b> vs <b>obligate mutualism</b>, and <b>amensalism</b> vs <b>allelopathy</b> (<i>2022 &amp; 2024 PYQs</i>). Manipulative removal experiments reveal how interspecific competition shrinks a species’ fundamental niche down to its realized niche (<i>2026 Q101</i>).</p>`)}
${MATRIX('Classification of Two-Species Ecological Interactions',
  ['Interaction', 'Sp. 1 / Sp. 2', 'Core Definition', 'Classic GATE XL Examples'],
  [
    ['<b>Obligate Mutualism</b>', '(+ , +)', 'Neither survives naturally without the other', 'Lichens (fungus + alga), mycorrhiza, termites &amp; gut protozoa'],
    ['<b>Protocooperation</b>', '(+ , +)', 'Both benefit, but association is facultative (optional)', 'Hermit crab &amp; sea anemone; oxpecker &amp; cattle'],
    ['<b>Commensalism</b>', '(+ , 0)', 'One benefits; the other is unaffected', 'Epiphytes (orchids) on trees; remora fish &amp; shark'],
    ['<b>Neutralism</b>', '(0 , 0)', 'Neither species affects the other', 'Two non-interacting taxa sharing a broad habitat'],
    ['<b>Amensalism</b>', '(− , 0)', 'One harmed/inhibited; the other unaffected', '<i>Penicillium</i> inhibiting bacteria; large tree shading saplings'],
    ['<b>Allelopathy</b>', '(− , 0) or (− , −)', 'Direct biochemical inhibition via toxic exudates', 'Black walnut (<i>Juglans</i>, juglone); <i>Parthenium</i>, <i>Eucalyptus</i>'],
    ['<b>Competition</b>', '(− , −)', 'Shared limiting resource lowers fitness of both', '<i>Paramecium aurelia</i> vs <i>P. caudatum</i> (Gause); barnacles'],
    ['<b>Predation / Parasitism</b>', '(+ , −)', 'Consumer gains; prey killed (pred.) or exploited (para.)', 'Lynx–hare; tapeworm; parasitoid wasps (<i>Ichneumon</i>)'],
  ],
)}
${bento(
  span(12, F('Lotka–Volterra Competition Equations', r`$\dfrac{dN_1}{dt}=r_1 N_1\!\left(\dfrac{K_1-N_1-\alpha N_2}{K_1}\right),\qquad \dfrac{dN_2}{dt}=r_2 N_2\!\left(\dfrac{K_2-N_2-\beta N_1}{K_2}\right)$`, r`$\alpha$ = competitive effect of Sp. 2 on Sp. 1; $\beta$ = effect of Sp. 1 on Sp. 2`)),
  span(12, F('Lotka–Volterra Predator–Prey Equations', r`$\dfrac{dN}{dt}=rN - aNP, \qquad \dfrac{dP}{dt}=baNP - mP$`, r`equilibrium: $P^* = r/a,\ N^* = m/(ba)$; cyclic oscillations lag by 1/4 period`)),
)}
${GALLERY('Lotka–Volterra Competition Zero-Growth Isoclines', G.lvCompetition)}
${C(r`<p><b>Diagram insight:</b> Setting $dN_1/dt = 0$ gives the straight line joining $(K_1,0)$ and $(0, K_1/\alpha)$; setting $dN_2/dt = 0$ joins $(K_2/\beta,0)$ and $(0, K_2)$. <b>Stable coexistence (Panel 3)</b> occurs <i>only</i> when <b>intraspecific competition exceeds interspecific competition</b> for both species — i.e., each species inhibits itself more than its rival ($K_1/\alpha > K_2$ and $K_2/\beta > K_1$, so $\alpha < K_1/K_2$ and $\beta < K_2/K_1$).</p>`)}
${grid(2,
  DEF('Fundamental vs Realized Niche & Character Displacement', r`<b>Fundamental niche</b> (Hutchinson’s <i>n</i>-dimensional hypervolume) is the full abiotic range where a species can persist alone. <b>Realized niche</b> is the narrower portion occupied in the presence of competitors/predators. <b>Gause’s competitive exclusion</b> predicts complete competitors cannot coexist; coevolution reduces overlap via <b>resource partitioning</b> or <b>character displacement</b> (e.g., Darwin’s finch beak divergence in sympatry vs allopatry).`),
  box('key', 'Specialists vs Generalists (2022 MSQ)', r`<p><b>Specialists</b> have narrow niche breadths, strict diets/habitats, and high efficiency under stable conditions — e.g., Koala (eucalyptus), Giant Panda (bamboo), Monarch butterfly larvae (milkweed). <b>Generalists</b> tolerate wide conditions and diverse diets — e.g., brown rats, raccoons, humans, cockroaches. Specialists face much higher extinction risk during habitat fragmentation.</p>`),
)}
${T('Ecological Succession Models & Seral Patterns',
  ['Concept / Model', 'Core Mechanism', 'Key Examples / Exam Distinction'],
  [
    ['<b>Primary vs Secondary</b>', 'Bare substrate (no soil) vs disturbed site (soil &amp; seed bank intact)', 'Primary: lava, glacial till (slow). Secondary: abandoned farm, wildfire (fast)'],
    ['<b>Facilitation (Connell–Slatyer)</b>', 'Early colonizers modify environment to <i>help</i> later species establish', 'Lichens/mosses build soil on rock; N-fixers enrich glacial till'],
    ['<b>Tolerance</b>', 'Later species simply tolerate lower resources; early species neither help nor hurt', 'Shade-tolerant hardwoods eventually replace fast-growing pines'],
    ['<b>Inhibition</b>', 'Early species actively <i>prevent</i> late arrivals until disturbance removes them', 'Allelopathic shrubs or dense mats holding space until fire/grazing'],
    ['<b>Intermediate Disturbance (IDH)</b>', 'Species richness peaks at <i>intermediate</i> disturbance frequency/intensity', 'Low disturbance → competitive exclusion; high disturbance → only weeds survive'],
    ['<b>Trophic Cascade (Top-Down)</b>', 'Predators suppress herbivores, indirectly boosting primary producers', 'Adding gourami predators lowers guppies → algae blooms (<i>2026 Q85</i>)'],
  ],
)}

${h3(5, 'Biomes, Thermal Adaptation & Island Biogeography')}
${C(r`<p>Global <b>biomes</b> are governed primarily by <b>mean annual temperature</b> and <b>precipitation</b> (Whittaker’s biome diagram), modulated locally by altitude, rain-shadow effects, and ocean currents. At the organismal level, ectotherms display distinct <b>thermal performance curves (TPC)</b> reflecting climate variability (<i>2026 Q93</i>). At the landscape scale, island richness follows <b>MacArthur–Wilson equilibrium theory</b>.</p>`)}
${MATRIX('Major Terrestrial Biomes (Whittaker Summary)',
  ['Biome', 'Climate (Temp / Precip)', 'Characteristic Vegetation & Fauna', 'Soil / Productivity'],
  [
    ['<b>Tropical Rainforest</b>', 'Warm (~25–28°C) · High (&gt;200 cm)', 'Multilayered evergreen canopy, lianas, epiphytes; highest biodiversity', 'Nutrient-poor oxisols (fast cycling) · Highest NPP'],
    ['<b>Savanna / Tropical Grassland</b>', 'Warm · Seasonal rain (50–130 cm)', 'Tall grasses with scattered fire-adapted trees (<i>Acacia</i>); large grazers', 'Frequent fire &amp; herbivory prevent canopy closure'],
    ['<b>Hot Desert</b>', 'Extreme diurnal swing · &lt;25 cm', 'Succulents (CAM), deep-rooted shrubs, nocturnal reptiles/rodents', 'Thin sandy/saline soils · Lowest terrestrial NPP'],
    ['<b>Temperate Grassland</b>', 'Cold winter, hot summer · 30–80 cm', 'Prairie/steppe perennial grasses; bison, prairie dogs', 'Deep, fertile mollisol/chernozem (breadbaskets)'],
    ['<b>Temperate Deciduous</b>', '4 distinct seasons · 75–150 cm', 'Broadleaf oaks, maples, beeches shedding leaves in autumn', 'Rich mull humus; moderate–high NPP'],
    ['<b>Taiga / Boreal Forest</b>', 'Long harsh winter · 40–100 cm', 'Evergreen conifers (pine, spruce, fir); moose, lynx, wolves', 'Acidic podzols; slow litter decomposition'],
    ['<b>Arctic / Alpine Tundra</b>', 'Very cold (&lt;0°C avg) · Low precip', 'Treeless; mosses, lichens, sedges, dwarf shrubs; permafrost layer', 'Peat-rich gelisols · Very short growing season'],
  ],
)}
${GALLERY('Island Biogeography & Species–Area Relationship', G.islandBiogeo, G.biodiversityIndices)}
${C(r`<p><b>Diagram insights:</b> (Left) In <b>MacArthur–Wilson equilibrium theory</b>, immigration rate $I(S)$ falls as species fill the island, while extinction rate $E(S)$ rises due to smaller population sizes and stronger competition. The intersection gives equilibrium richness $S^*$ (where $I = E$) and species turnover rate $T^*$. <b>Near islands</b> receive more immigrants; <b>large islands</b> suffer lower extinction — so <i>near + large</i> islands support the highest $S^*$. (Right) The <b>Arrhenius species–area power law</b> $S = cA^z$ linearizes on a log–log plot as $\log S = \log c + z\log A$. Within a continuous mainland, $z\approx 0.10$–$0.20$; across isolated islands or habitat fragments, $z\approx 0.25$–$0.35$ (steeper species loss per area lost).</p>`)}
${grid(2,
  box('key', 'Thermal Performance Curves (2026 Q93)', r`<p><b>Tropical ectotherms</b> experience narrow seasonal temperatures, evolving <b>narrow thermal breadths</b> and living dangerously close to their upper critical thermal limit ($CT_{\max}$) — so small warming causes steep fitness drops. <b>Temperate ectotherms</b> evolve <b>broad thermal breadths</b> with a larger thermal safety margin below $CT_{\max}$.</p>`),
  box('trap', 'Classic Ecogeographical Rules', r`<p><b>Bergmann’s rule:</b> larger body size in colder climates (lower SA/V ratio conserves heat). <b>Allen’s rule:</b> shorter ears/limbs/tails in cold climates (e.g., arctic vs desert fox). <b>Gloger’s rule:</b> darker pigmentation in warm, humid equatorial regions. <b>Jordan’s rule:</b> more vertebrae in fishes living in colder waters.</p>`),
)}
${T('Freshwater Lake Stratification & Aquatic Zones',
  ['Zone / Layer', 'Physical Characteristic', 'Ecological / Biotic Feature'],
  [
    ['<b>Littoral / Limnetic / Profundal</b>', 'Shoreline rooted zone / Open sunlit / Deep dark', 'Photosynthesis stops below the <b>compensation depth</b> (GPP = R)'],
    ['<b>Epilimnion / Metalimnion / Hypolimnion</b>', 'Warm upper / Thermocline (rapid ΔT) / Cold bottom', 'Temperate lakes experience spring &amp; autumn turnover (mixing O₂ &amp; nutrients)'],
    ['<b>Oligotrophic vs Eutrophic Lake</b>', 'Deep, clear, low nutrients vs shallow, turbid, high N/P', 'Oligotrophic = high DO, low productivity; Eutrophic = algal blooms, anoxic bottom'],
  ],
)}

<!--pb-->
${h3(6, 'Biodiversity, Conservation, IUCN & Quantitative Indices')}
${C(r`<p>Biodiversity operates across three nested tiers: <b>genetic</b>, <b>species</b>, and <b>ecosystem</b> diversity. Robert Whittaker partitioned spatial species diversity into <b>α-diversity</b> (local/within-habitat richness), <b>β-diversity</b> (species turnover between habitats, $\beta = \gamma / \bar{\alpha}$), and <b>γ-diversity</b> (total regional richness across all habitats).</p>`)}
${bento(
  span(4, F('Shannon–Wiener Diversity ($H\'$)', r`$H' = -\sum_{i=1}^{S} p_i \ln p_i$`, r`sensitive to rare species; $p_i = n_i/N$; higher = more diverse`)),
  span(4, F('Simpson Dominance ($D$) &amp; Diversity', r`$D = \sum p_i^2;\ \ 1 - D$`, r`sensitive to abundant species; reciprocal $= 1/D$`)),
  span(4, F('Pielou’s Evenness ($J\'$)', r`$J' = \dfrac{H'}{H'_{\max}} = \dfrac{H'}{\ln S}$`, r`ranges $0$ (single dominant) to $1$ (perfectly equal)`)),
  span(6, F('Sørensen &amp; Jaccard Similarity Indices', r`$C_J = \dfrac{c}{a+b+c}, \qquad C_S = \dfrac{2c}{a+b+2c}$`, r`$c$ = shared species; $a,b$ = unique to sites 1 &amp; 2`)),
  span(6, F('Species–Area Power Law (Log Form)', r`$S = cA^z \iff \log S = \log c + z\log A$`, r`if area drops $10\times$ with $z=0.30$, fraction retained $= 0.1^{0.30} \approx 50\%$`)),
)}
${MATRIX('IUCN Red List Categories & Quantitative Thresholds',
  ['Category', 'Code', 'Core Quantitative Criterion (Decline / Range / Pop.)', 'Notable Indian Examples'],
  [
    ['<b>Extinct / Extinct in Wild</b>', 'EX / EW', 'No living individuals anywhere / only in captivity', 'Indian Cheetah (EX regionally), Pink-headed Duck (possibly EX)'],
    ['<b>Critically Endangered</b>', 'CR', '≥80–90% decline (10 yr/3 gen) · EOO &lt;100 km² · &lt;50 mature', '<b>Great Indian Bustard, Gharial, Pygmy Hog, Jerdon’s Courser, Indian Vultures, Malabar Civet</b> (<i>2025 MSQ</i>)'],
    ['<b>Endangered</b>', 'EN', '≥50–70% decline · EOO &lt;5,000 km² · &lt;250 mature', 'Bengal Tiger, Asian Elephant, Red Panda, Lion-tailed Macaque, Snow Leopard (VU/EN check)'],
    ['<b>Vulnerable</b>', 'VU', '≥30–50% decline · EOO &lt;20,000 km² · &lt;1,000 mature', 'One-horned Rhinoceros, Olive Ridley Turtle, Gaur, Dugong'],
    ['<b>Near Threatened / Least Concern</b>', 'NT / LC', 'Close to qualifying / widespread &amp; abundant', 'NT: Indian Wild Ass (regionally); LC: House Sparrow, Rhesus Macaque'],
  ],
)}
${grid(2,
  DEF('Biodiversity Hotspots (Norman Myers Criteria)', r`A region qualifies as a global hotspot only if it meets <b>both</b> criteria: (1) ≥<b>1,500 endemic vascular plant species</b> (~0.5% of world total), AND (2) has lost ≥<b>70% of its original natural habitat</b>. India hosts <b>4 hotspots</b>: <b>Himalaya</b>, <b>Indo-Burma</b>, <b>Western Ghats &amp; Sri Lanka</b>, and <b>Sundaland</b> (Nicobar Islands).`),
  box('key', 'In-Situ vs Ex-Situ Conservation &amp; SLOSS', r`<p><b>In-situ</b> protects species in natural habitats: National Parks, Wildlife Sanctuaries, Biosphere Reserves (core / buffer / transition zones), Sacred Groves. <b>Ex-situ</b> protects outside natural range: Seed banks, Cryopreservation (−196°C liquid N₂), Botanical gardens, Zoos, Tissue culture. <b>SLOSS debate</b> (Single Large Or Several Small): corridors reconnect fragments to counter edge effects &amp; genetic drift.</p>`),
)}
${box('trap', 'Trap — Keystone vs Umbrella vs Flagship vs Indicator Species', r`<p><b>Keystone</b> has a disproportionately huge effect relative to its low biomass (e.g., sea otter controlling urchins, fig trees, wolves in Yellowstone). <b>Umbrella</b> needs a vast range whose protection indirectly saves many species (tiger). <b>Flagship</b> is charismatic/iconic for public fundraising (giant panda). <b>Indicator</b> reflects ecosystem health/pollution (lichens for SO₂, stoneflies for clean oxygenated water).</p>`)}

${h3(7, 'Pollution, Water Quality & Global Climate Treaties')}
${C(r`<p>Environmental quality assessments center on <b>dissolved oxygen (DO)</b>, <b>biochemical oxygen demand (BOD₅)</b>, air pollutant photochemistry, and international treaties targeting ozone depletion, biodiversity, and greenhouse gases.</p>`)}
${bento(
  span(4, F('BOD₅ (Diluted Sample)', r`$\text{BOD}_5 = \dfrac{\text{DO}_i - \text{DO}_f}{P}$`, r`$P = \dfrac{V_{\text{sample}}}{V_{\text{bottle}}}$; measured after 5 days at 20°C in dark`)),
  span(4, F('COD vs BOD Relationship', r`$\text{COD} \ge \text{BOD}_5$`, r`COD oxidizes both biodegradable &amp; non-biodegradable organics (K₂Cr₂O₇)`)),
  span(4, F('Acid Rain Threshold &amp; Smog', r`$\text{Normal rain pH} \approx 5.6$`, r`acid rain $\lt 5.6$ (SO₂ → H₂SO₄, NOₓ → HNO₃); PAN + O₃ = photochemical smog`)),
  span(12, F('Global Warming Potential (GWP₁₀₀, relative to CO₂ = 1)', r`$\text{CO}_2 = 1 \quad|\quad \text{CH}_4 \approx 28\text{–}30 \quad|\quad \text{N}_2\text{O} \approx 265\text{–}273 \quad|\quad \text{CFCs} \approx 5{,}000\text{–}14{,}000 \quad|\quad \text{SF}_6 \approx 23{,}500$`, r`CO₂ dominates total radiative forcing due to massive concentration &amp; atmospheric persistence despite lower per-molecule GWP`)),
)}
${grid(2,
  MATRIX('Major Toxic Heavy Metals & Diseases',
    ['Pollutant', 'Disease / Syndrome', 'Source / Mechanism'],
    [
      ['<b>Methylmercury (Hg)</b>', 'Minamata disease', 'Industrial effluent; biomagnifies in fish (neurotoxin)'],
      ['<b>Cadmium (Cd)</b>', 'Itai-Itai disease', 'Mining runoff; replaces Ca in bone (osteomalacia)'],
      ['<b>Nitrate (NO₃⁻)</b>', 'Methemoglobinemia', 'Blue-baby syndrome; converts Hb → metHb'],
      ['<b>Arsenic (As)</b>', 'Blackfoot disease', 'Groundwater contamination; vascular/skin lesions'],
      ['<b>Fluoride (F⁻ &gt;1.5 ppm)</b>', 'Dental/skeletal fluorosis', 'Natural rock leaching into drinking water'],
    ],
  ),
  box('key', 'Classical vs Photochemical Smog &amp; Ozone Hole', r`<p><b>Classical (London) smog:</b> cool, humid, reducing — smoke + fog + SO₂. <b>Photochemical (LA) smog:</b> warm, sunny, oxidizing — NOₓ + VOCs + UV → ground-level O₃ + <b>PAN</b> (peroxyacetyl nitrate). <b>Stratospheric O₃ depletion:</b> CFCs release Cl• radicals under UV ($\text{Cl}^{\bullet} + \text{O}_3 \to \text{ClO}^{\bullet} + \text{O}_2$); 1 Cl• destroys ~10⁵ O₃ molecules, accelerated on polar stratospheric clouds (PSCs) in Antarctic spring.</p>`),
)}
${MATRIX('High-Yield International Environmental Treaties & Indian Legislation',
  ['Treaty / Act', 'Year', 'Core Objective / GATE XL One-Liner'],
  [
    ['<b>Ramsar Convention</b>', '1971', 'Conservation &amp; wise use of <b>wetlands</b> of international importance (Montreux Record)'],
    ['<b>Stockholm Conference</b>', '1972', 'First global UN environment summit (led to UNEP; 5 June = World Environment Day)'],
    ['<b>CITES</b>', '1973', 'Regulates international trade in endangered wild fauna &amp; flora'],
    ['<b>Montreal Protocol</b>', '1987', 'Phases out <b>ozone-depleting substances</b> (CFCs, halons); Kigali Amendment (2016) adds HFCs'],
    ['<b>Basel Convention</b>', '1989', 'Controls transboundary movement &amp; disposal of <b>hazardous wastes</b>'],
    ['<b>Rio Earth Summit (UNCED)</b>', '1992', 'Produced Agenda 21, <b>CBD</b> (biodiversity), and <b>UNFCCC</b> (climate framework)'],
    ['<b>Kyoto Protocol</b>', '1997', 'Legally binding GHG cuts for Annex I nations; Clean Development Mechanism (CDM)'],
    ['<b>Cartagena / Nagoya Protocols</b>', '2000 / 2010', 'CBD protocols: <b>Biosafety / LMOs</b> (Cartagena); <b>Access &amp; Benefit Sharing</b> (Nagoya)'],
    ['<b>Paris Agreement</b>', '2015', 'Limit warming well below <b>2°C (aim 1.5°C)</b> via Nationally Determined Contributions (NDCs)'],
    ['<b>Kunming–Montreal GBF</b>', '2022', '<b>30×30 target</b>: conserve 30% of land &amp; ocean by 2030'],
    ['<b>Indian Acts (Core 3)</b>', '1972 / 1986 / 2002', 'Wildlife Protection Act (1972) · Environment Protection Act (1986) · Biological Diversity Act (2002)'],
  ],
)}

<!--pb-->
${h3(8, 'Worked Examples (GATE XL PYQ-Style Quantitative Problems)')}
${C(r`<p>Master these six core numerical archetypes — GATE XL NAT questions regularly test Lindeman energy transfer, logistic growth, diversity indices, mark–recapture, species–area scaling, and life-table rates.</p>`)}
${grid(2,
  ex('Example 1 · Lindeman 10% Law (GATE XL 2022 Q102)', r`<p>A food chain comprises producers, herbivores, primary carnivores, and secondary carnivores. If producers contain $40\text{ kJ}$ of energy, calculate the energy stored in <b>secondary carnivores</b> using Lindeman’s 10% rule.</p><p><b>Step-by-step:</b><br>• T₁ (Producers) $= 40\text{ kJ}$<br>• T₂ (Herbivores) $= 40 \times 0.10 = 4.0\text{ kJ}$<br>• T₃ (1° Carnivores) $= 4.0 \times 0.10 = 0.40\text{ kJ}$<br>• T₄ (2° Carnivores) $= 0.40 \times 0.10 = 0.04\text{ kJ}$<br>Formula check: $E_4 = 40 \times (0.10)^{4-1} = 40 \times 10^{-3}$.</p>`, r`Answer: $\mathbf{0.04\text{ kJ}}$`),
  ex('Example 2 · Logistic Growth Rate &amp; Inflection', r`<p>A bacterial population grows logistically with $r = 0.20\text{ month}^{-1}$ and carrying capacity $K = 1000$. Find (a) $dN/dt$ at $N = 250$, and (b) maximum possible growth rate and population size where it occurs.</p><p><b>Step-by-step:</b><br>• (a) $\dfrac{dN}{dt} = rN\!\left(1 - \dfrac{N}{K}\right) = 0.20 \times 250 \times \left(1 - \dfrac{250}{1000}\right) = 50 \times 0.75 = 37.5$<br>• (b) Peak occurs at inflection $N = K/2 = 500$:<br>$\left(\dfrac{dN}{dt}\right)_{\max} = \dfrac{rK}{4} = \dfrac{0.20 \times 1000}{4} = 50$.</p>`, r`Answer: (a) $\mathbf{37.5\text{ /month}}$ · (b) $\mathbf{50\text{ /month at } N=500}$`),
)}
${grid(2,
  ex('Example 3 · Shannon ($H\'$), Evenness ($J\'$) &amp; Simpson ($D$)', r`<p>A forest plot has 4 tree species with counts $[40, 30, 20, 10]$ ($N = 100$). Compute Shannon–Wiener $H'$, Pielou’s evenness $J'$, Simpson dominance $D$, and Simpson diversity $1-D$.</p><p><b>Step-by-step:</b> Proportions $p_i = [0.4, 0.3, 0.2, 0.1]$.<br>• $H' = -\sum p_i\ln p_i = -(0.4\ln 0.4 + 0.3\ln 0.3 + 0.2\ln 0.2 + 0.1\ln 0.1) = 0.3665+0.3612+0.3219+0.2303 = 1.2799$<br>• $J' = H'/\ln 4 = 1.2799/1.3863 = 0.9232$<br>• $D = 0.4^2+0.3^2+0.2^2+0.1^2 = 0.16+0.09+0.04+0.01 = 0.30$<br>• $1 - D = 1 - 0.30 = 0.70$.</p>`, r`Answer: $H'=\mathbf{1.280}$, $J'=\mathbf{0.923}$, $D=\mathbf{0.30}$, $1-D=\mathbf{0.70}$`),
  ex('Example 4 · Lincoln–Petersen &amp; Chapman Mark–Recapture', r`<p>In a pond survey, $M = 80$ fish are captured, tagged, and released. One week later, $n = 60$ fish are caught, of which $m = 12$ carry tags. Estimate total population size $\hat{N}$ using both Lincoln–Petersen and Chapman’s unbiased estimator.</p><p><b>Step-by-step:</b><br>• Lincoln–Petersen: $\hat{N}_{LP} = \dfrac{M\cdot n}{m} = \dfrac{80 \times 60}{12} = 400$<br>• Chapman (reduces small-sample bias): $\hat{N}_C = \dfrac{(M+1)(n+1)}{m+1} - 1 = \dfrac{81 \times 61}{13} - 1 = 380.08 - 1 = 379.08 \approx 379$.</p>`, r`Answer: $\hat{N}_{LP} = \mathbf{400}$ · $\hat{N}_C \approx \mathbf{379}$`),
)}
${grid(2,
  ex('Example 5 · Species–Area Relationship ($S = cA^z$)', r`<p>(a) If $c = 10$, $z = 0.25$, and island area $A = 16\text{ km}^2$, find predicted species richness $S$. (b) On a different archipelago with $z = 0.30$, by what factor does $S$ increase when area increases $100\times$?</p><p><b>Step-by-step:</b><br>• (a) $S = 10 \times 16^{0.25} = 10 \times (2^4)^{1/4} = 10 \times 2 = 20$ species.<br>• (b) $\dfrac{S_2}{S_1} = \left(\dfrac{A_2}{A_1}\right)^z = 100^{0.30} = 10^{0.60} \approx 3.981$ (nearly $4\times$).</p>`, r`Answer: (a) $\mathbf{20\text{ species}}$ · (b) $\mathbf{3.98\times}$`),
  ex('Example 6 · Life Table ($R_0$, $T$, and approx. $r$)', r`<p>Given ages $x=[0,1,2,3]$, survivorship $l_x=[1.0, 0.5, 0.25, 0.0]$, and maternity $m_x=[0, 2.0, 4.0, 0]$, calculate net reproductive rate $R_0$, mean generation time $T$, and approximate intrinsic rate $r$.</p><p><b>Step-by-step:</b><br>• $l_x m_x = [0,\ 1.0,\ 1.0,\ 0] \implies R_0 = \sum l_x m_x = 2.0$ (growing)<br>• $x\,l_x m_x = [0,\ 1.0,\ 2.0,\ 0] \implies \sum x\,l_x m_x = 3.0$<br>• $T = \dfrac{3.0}{2.0} = 1.5$ time units<br>• $r \approx \dfrac{\ln R_0}{T} = \dfrac{\ln 2}{1.5} = \dfrac{0.6931}{1.5} = 0.4621\text{ /unit time}$.</p>`, r`Answer: $R_0=\mathbf{2.0}$, $T=\mathbf{1.5}$, $r\approx\mathbf{0.462}$`),
)}

${h3(9, 'Last-Minute Exam Hall Checklist')}
${PTS('Rapid-Fire Recall Before You Enter', [
  r`<b>Productivity:</b> $\text{NPP} = \text{GPP} - R_a$; $\text{NCP} = \text{GPP} - (R_a + R_h)$; energy pyramid is <i>always</i> upright; marine biomass &amp; tree-parasite number pyramids can invert.`,
  r`<b>Nitrogen Cycle:</b> N₂→NH₄⁺ (<i>Rhizobium</i>, nitrogenase, anoxic); NH₄⁺→NO₂⁻ (<i>Nitrosomonas</i>)→NO₃⁻ (<i>Nitrobacter</i>) (aerobic); NO₃⁻→N₂ (<i>Pseudomonas</i>, denitrification); NH₄⁺+NO₂⁻→N₂ (anammox, anaerobic).`,
  r`<b>Growth &amp; Curves:</b> Logistic max $dN/dt = rK/4$ at $N=K/2$; Type I = K-sel (humans), Type II = constant (birds/Hydra), Type III = r-sel (oysters/trees).`,
  r`<b>Interactions &amp; LV:</b> Coexistence requires intraspecific &gt; interspecific competition ($K_1/\alpha \gt K_2$ &amp; $K_2/\beta \gt K_1$). Protocooperation = facultative (+,+); Allelopathy = toxic chemical inhibition.`,
  r`<b>Biogeography &amp; Conservation:</b> MacArthur–Wilson: near + large island = max $S^*$. Arrhenius: $S=cA^z$ (islands $z\approx 0.25$–$0.35$). Hotspots: ≥1,500 endemic plants + ≥70% habitat loss (4 in India).`,
  r`<b>Pollution &amp; Treaties:</b> $\text{BOD}_5 = (\text{DO}_i - \text{DO}_f)/P$; COD ≥ BOD; acid rain pH &lt; 5.6; Montreal = O₃/CFCs; Kyoto/Paris = climate/GHGs; Ramsar = wetlands; CBD = biodiversity.`,
])}
{{CTA}}`
