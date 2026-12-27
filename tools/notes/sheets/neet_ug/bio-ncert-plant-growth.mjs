import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 11 Plant Growth & Development revision: growth kinetics (arithmetic vs geometric, sigmoid curve), differentiation/plasticity, all 5 PGRs (discovery, chemistry, functions, agricultural uses), photoperiodism, vernalisation, and seed dormancy.',
  refs: ['NCERT Class 11 Biology Ch. 13 (Old Ch. 15): Plant Growth and Development', 'NEET UG PYQs (2017–2025, 19 tagged questions)'],
  scope: 'Growth phases & rates, arithmetic vs geometric growth, sigmoid curve, differentiation/dedifferentiation/redifferentiation, plasticity & heterophylly, PGRs (Auxin, Gibberellin, Cytokinin, Ethylene, ABA), photoperiodism (SDP/LDP/DNP), vernalisation, seed dormancy',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '19 MCQs (1–3 per year)'],
  ['Subtopic Split', 'PGRs: 11 | Growth/Diff: 6 | Photo/Vern: 2'],
  ['High-Yield Focus', '2,4-D weeds, GA in sugarcane & conifers, cytokinin senescence delay, ethylene in cucumber, dedifferentiation'],
  ['Common Traps', 'ABA as promoter vs inhibitor, site of light perception (leaves, not shoot apex), 2,4-D on monocots vs dicots'],
])}

${MAP('Big-Picture Concept Map: Plant Growth & Development', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pgd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4b5563"/>
    </marker>
  </defs>
  <rect x="240" y="6" width="200" height="32" rx="6" fill="#0f766e" stroke="#115e59" stroke-width="1.2"/>
  <text x="340" y="26" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">Plant Growth &amp; Development</text>

  <line x1="270" y1="38" x2="88" y2="66" stroke="#4b5563" stroke-width="1.2" marker-end="url(#pgd-arr)"/>
  <line x1="318" y1="38" x2="256" y2="66" stroke="#4b5563" stroke-width="1.2" marker-end="url(#pgd-arr)"/>
  <line x1="364" y1="38" x2="424" y2="66" stroke="#4b5563" stroke-width="1.2" marker-end="url(#pgd-arr)"/>
  <line x1="410" y1="38" x2="592" y2="66" stroke="#4b5563" stroke-width="1.2" marker-end="url(#pgd-arr)"/>

  <rect x="10" y="68" width="156" height="76" rx="6" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.1"/>
  <text x="88" y="86" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">1. Growth Kinetics</text>
  <text x="88" y="102" text-anchor="middle" fill="#334155" font-size="9.2">Meristematic, Elongation</text>
  <text x="88" y="116" text-anchor="middle" fill="#334155" font-size="9.2">Arithmetic vs Geometric</text>
  <text x="88" y="130" text-anchor="middle" fill="#334155" font-size="9.2">Sigmoid curve, AGR &amp; RGR</text>

  <rect x="178" y="68" width="156" height="76" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.1"/>
  <text x="256" y="86" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">2. Cell Fate &amp; Plasticity</text>
  <text x="256" y="102" text-anchor="middle" fill="#334155" font-size="9.2">Differentiation</text>
  <text x="256" y="116" text-anchor="middle" fill="#334155" font-size="9.2">Dediff. &amp; Redifferentiation</text>
  <text x="256" y="130" text-anchor="middle" fill="#334155" font-size="9.2">Heterophylly (Dev / Env)</text>

  <rect x="346" y="68" width="156" height="76" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.1"/>
  <text x="424" y="86" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">3. Five PGRs (Hormones)</text>
  <text x="424" y="102" text-anchor="middle" fill="#334155" font-size="9.2">Promoters: Auxin, GA, CK</text>
  <text x="424" y="116" text-anchor="middle" fill="#334155" font-size="9.2">Inhibitor: ABA (stress)</text>
  <text x="424" y="130" text-anchor="middle" fill="#334155" font-size="9.2">Dual: Ethylene (gas)</text>

  <rect x="514" y="68" width="156" height="76" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.1"/>
  <text x="592" y="86" text-anchor="middle" fill="#be185d" font-size="10.5" font-weight="700">4. Flowering &amp; Dormancy</text>
  <text x="592" y="102" text-anchor="middle" fill="#334155" font-size="9.2">Photoperiodism: SDP/LDP</text>
  <text x="592" y="116" text-anchor="middle" fill="#334155" font-size="9.2">Vernalisation (cold temp)</text>
  <text x="592" y="130" text-anchor="middle" fill="#334155" font-size="9.2">Seed dormancy &amp; breaking</text>
</svg>`, 'All 19 NEET UG PYQs (2017–2025) map cleanly onto these four pillars, with Plant Growth Regulators (PGRs) alone contributing 58% of questions.')}

<h3 data-sec="1. Growth & Phases of Growth">1. Growth &amp; Phases of Growth</h3>
${DEF('Growth', 'An <strong>irreversible permanent increase</strong> in size of an organ, its parts, or even an individual cell. Generally accompanied by metabolic processes (both anabolic and catabolic) that occur at the expense of energy. Example: expansion of a leaf is growth.')}
${C('<strong>Plant growth is unique</strong> because plants retain the capacity for unlimited growth throughout their life due to the presence of <strong>meristems</strong> at certain locations. This is called the <strong>open form of growth</strong>, where new cells are always being added to the plant body by the activity of meristem.')}
${T(
  ['Meristem / Zone', 'Key Cellular Features', 'Role / Location'],
  [
    ['<strong>Meristematic Phase</strong> (Root/Shoot Apex)', 'Constantly dividing; cells rich in <strong>protoplasm</strong>, large conspicuous <strong>nuclei</strong>, thin primary cellulosic walls with abundant <strong>plasmodesmatal connections</strong>.', 'Primary growth (increase in length).'],
    ['<strong>Elongation Phase</strong> (Proximal to apex)', 'Increased <strong>vacuolation</strong>, cell enlargement, and new cell wall deposition.', 'Maximum increase in cell volume and organ length.'],
    ['<strong>Maturation Phase</strong> (Further away)', 'Cells attain maximal size in terms of wall thickening and protoplasmic modifications.', 'Structural and functional specialisation (differentiation).'],
  ]
)}
${NCERT('Lateral meristems (vascular cambium and cork cambium) appear later in life and cause increase in <strong>girth</strong> (secondary growth) in dicotyledons and gymnosperms.')}
${key('Growth is measured at the cellular level principally as an increase in the amount of <strong>protoplasm</strong>. Because this is hard to measure directly, parameters used include <strong>fresh weight, dry weight, length, area, volume, and cell number</strong> (e.g., 1 single maize root apical meristem gives >17,500 new cells/hour; watermelon cells increase in size up to 3,50,000 times).')}

<h3 data-sec="2. Arithmetic vs Geometric Growth & Sigmoid Curve">2. Arithmetic vs Geometric Growth &amp; Sigmoid Curve</h3>
${VS(
  'Arithmetic Growth',
  'Only <strong>one daughter cell</strong> continues to divide after mitosis while the other differentiates and matures.<br>Plot of length vs time is a <strong>linear</strong> straight line.<br>Example: <strong>root elongating at a constant rate</strong>.',
  'Geometric Growth',
  '<strong>Both daughter cells</strong> retain the ability to divide after mitosis.<br>Plot of size/weight vs time is an <strong>S-shaped (sigmoid) curve</strong>.<br>Example: <strong>early zygote / embryo development</strong> &amp; most living organisms in natural environments.'
)}
${bento(
  span(6, F('Arithmetic Growth', 'L_t = L_0 + r t', 'L₀ = length at time 0; r = growth rate (elongation per unit time)')),
  span(6, F('Geometric Growth', 'W_1 = W_0 e^{rt}', 'W₀ = initial size; r = relative growth rate (efficiency index)'))
)}
${bento(
  span(6, F('Absolute Growth Rate (AGR)', '\\text{AGR} = \\frac{\\Delta W}{\\Delta t}', 'Measurement and comparison of total growth per unit time')),
  span(6, F('Relative Growth Rate (RGR)', '\\text{RGR} = \\frac{\\Delta W}{W_0 \\cdot \\Delta t}', 'Growth per unit time expressed on a common basis (per initial parameter)'))
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 210" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Left plot: Arithmetic -->
  <rect x="8" y="8" width="315" height="194" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="165" y="26" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">A. Arithmetic Growth (Linear)</text>
  <line x1="48" y1="168" x2="298" y2="168" stroke="#334155" stroke-width="1.4"/>
  <line x1="48" y1="168" x2="48" y2="42" stroke="#334155" stroke-width="1.4"/>
  <text x="173" y="188" text-anchor="middle" fill="#475569" font-size="10">Time (t)</text>
  <text x="24" y="108" text-anchor="middle" fill="#475569" font-size="10" transform="rotate(-90 24 108)">Length (L)</text>
  <line x1="48" y1="142" x2="286" y2="54" stroke="#0d9488" stroke-width="2.5"/>
  <circle cx="48" cy="142" r="3" fill="#0d9488"/>
  <text x="64" y="140" fill="#0f766e" font-size="9.5" font-weight="600">L0</text>
  <text x="195" y="76" fill="#0f766e" font-size="10" font-weight="700">Lt = L0 + rt</text>
  <text x="195" y="92" fill="#475569" font-size="8.8">Constant rate (root tip)</text>
  <!-- Mitosis sketch -->
  <text x="172" y="158" text-anchor="middle" fill="#64748b" font-size="8.5">1 dividing + 1 differentiating cell</text>

  <!-- Right plot: Geometric / Sigmoid -->
  <rect x="357" y="8" width="315" height="194" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="515" y="26" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">B. Geometric Growth (Sigmoid Curve)</text>
  <line x1="397" y1="168" x2="647" y2="168" stroke="#334155" stroke-width="1.4"/>
  <line x1="397" y1="168" x2="397" y2="42" stroke="#334155" stroke-width="1.4"/>
  <text x="522" y="188" text-anchor="middle" fill="#475569" font-size="10">Time (t)</text>
  <text x="373" y="108" text-anchor="middle" fill="#475569" font-size="10" transform="rotate(-90 373 108)">Size / Weight (W)</text>
  <!-- Shaded phase bands -->
  <rect x="398" y="42" width="66" height="125" fill="#fef9c3" opacity="0.45"/>
  <rect x="464" y="42" width="96" height="125" fill="#dcfce7" opacity="0.5"/>
  <rect x="560" y="42" width="84" height="125" fill="#dbeafe" opacity="0.45"/>
  <!-- Sigmoid path -->
  <path d="M 398 160 C 445 158, 468 148, 512 102 C 546 66, 568 58, 642 56" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="431" y="54" text-anchor="middle" fill="#854d0e" font-size="8.8" font-weight="700">Lag</text>
  <text x="512" y="54" text-anchor="middle" fill="#166534" font-size="8.8" font-weight="700">Log (Exp.)</text>
  <text x="602" y="54" text-anchor="middle" fill="#1e40af" font-size="8.8" font-weight="700">Stationary</text>
  <text x="520" y="140" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700">W1 = W0 e^(rt)</text>
  <text x="520" y="154" text-anchor="middle" fill="#475569" font-size="8.5">Limited nutrient supply causes plateau</text>
</svg>
</div>

${C('<strong>Conditions for Growth:</strong> (1) <strong>Water</strong> — turgidity for cell enlargement + medium for enzymatic activities; (2) <strong>Oxygen</strong> — metabolic energy release; (3) <strong>Nutrients</strong> — macro &amp; micro elements for protoplasm synthesis and energy; (4) <strong>Optimum temperature</strong>; (5) <strong>Light and gravity</strong> also affect certain phases/stages of growth.')}
${trap('Two leaves A (5 cm² → 10 cm²) and B (50 cm² → 55 cm²) have the <strong>same AGR</strong> (+5 cm²/day), but leaf A has a much higher <strong>RGR</strong> (100% vs 10%)!')}

<h3 data-sec="3. Differentiation, Dedifferentiation, Redifferentiation & Plasticity">3. Differentiation, Dedifferentiation, Redifferentiation &amp; Plasticity</h3>
<div style="margin:8px 0;">
<svg viewBox="0 0 680 118" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pgd-darr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="10" y="22" width="136" height="66" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="78" y="45" text-anchor="middle" fill="#0369a1" font-size="10.2" font-weight="700">Meristematic Cell</text>
  <text x="78" y="61" text-anchor="middle" fill="#334155" font-size="8.6">Divides continuously</text>
  <text x="78" y="74" text-anchor="middle" fill="#334155" font-size="8.6">Unspecialised</text>

  <line x1="146" y1="55" x2="188" y2="55" stroke="#334155" stroke-width="1.4" marker-end="url(#pgd-darr)"/>
  <text x="167" y="46" text-anchor="middle" fill="#0f766e" font-size="8.2" font-weight="700">Diff.</text>

  <rect x="190" y="22" width="136" height="66" rx="6" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.2"/>
  <text x="258" y="45" text-anchor="middle" fill="#0f766e" font-size="10.2" font-weight="700">Mature / Permanent</text>
  <text x="258" y="61" text-anchor="middle" fill="#334155" font-size="8.6">Loses division power</text>
  <text x="258" y="74" text-anchor="middle" fill="#334155" font-size="8.6">e.g. Tracheary element</text>

  <line x1="326" y1="55" x2="368" y2="55" stroke="#334155" stroke-width="1.4" marker-end="url(#pgd-darr)"/>
  <text x="347" y="46" text-anchor="middle" fill="#b45309" font-size="8.2" font-weight="700">Dediff.</text>

  <rect x="370" y="22" width="136" height="66" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="438" y="45" text-anchor="middle" fill="#b45309" font-size="10.2" font-weight="700">Regains Division</text>
  <text x="438" y="61" text-anchor="middle" fill="#334155" font-size="8.6">Interfascicular cambium</text>
  <text x="438" y="74" text-anchor="middle" fill="#334155" font-size="8.6">Cork cambium / Callus</text>

  <line x1="506" y1="55" x2="548" y2="55" stroke="#334155" stroke-width="1.4" marker-end="url(#pgd-darr)"/>
  <text x="527" y="46" text-anchor="middle" fill="#7c3aed" font-size="8.2" font-weight="700">Rediff.</text>

  <rect x="550" y="22" width="120" height="66" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="610" y="45" text-anchor="middle" fill="#6d28d9" font-size="10.2" font-weight="700">Secondary Tissue</text>
  <text x="610" y="61" text-anchor="middle" fill="#334155" font-size="8.6">2° xylem, 2° phloem</text>
  <text x="610" y="74" text-anchor="middle" fill="#334155" font-size="8.6">Cork &amp; 2° cortex</text>
  <text x="340" y="106" text-anchor="middle" fill="#475569" font-size="9">Dedifferentiation is a pre-requisite for redifferentiation (NEET 2025 PYQ!). Plant differentiation is also OPEN.</text>
</svg>
</div>

${T(
  ['Term', 'Definition', 'Exact NCERT / NEET PYQ Example'],
  [
    ['<strong>Differentiation</strong>', 'Cells from root/shoot apical meristems and cambium mature to perform specific functions.', 'Formation of <strong>tracheary element</strong> (cells lose protoplasm, develop strong elastic lignocellulosic secondary walls).'],
    ['<strong>Dedifferentiation</strong>', 'Living differentiated cells that lost capacity to divide <strong>regain the capacity to divide</strong> under certain conditions.', 'Formation of <strong>interfascicular cambium</strong> and <strong>cork cambium</strong> from fully developed parenchyma cells (NEET 2024). Leaf mesophyll → <strong>callus</strong> in tissue culture (NEET 2023).'],
    ['<strong>Redifferentiation</strong>', 'Dedifferentiated meristematic cells divide and produce cells that <strong>once again lose capacity to divide</strong> but mature for specific functions.', 'Secondary xylem, secondary phloem, cork, secondary cortex formed from secondary meristems.'],
  ]
)}
${DEF('Plasticity', 'The ability of plants to follow different pathways in response to <strong>environment</strong> or <strong>phases of life</strong> to form different kinds of structures (NEET 2021). Classic example: <strong>heterophylly</strong>.')}
${VS(
  'Developmental Heterophylly',
  'Triggered by <strong>phases of life</strong> (juvenile vs mature leaves differ in shape).<br>Examples: <strong>Cotton, Coriander, and Larkspur</strong>.',
  'Environmental Heterophylly',
  'Triggered by <strong>environment</strong> (submerged aquatic vs aerial leaves differ in shape).<br>Example: <strong>Buttercup</strong> (<em>Ranunculus</em>).'
)}
${key('<strong>Development = Growth + Differentiation</strong>. Controlled by <strong>intrinsic factors</strong> (intracellular = genetic; intercellular = PGRs) and <strong>extrinsic factors</strong> (light, temperature, water, oxygen, nutrition).')}

<h3 data-sec="4. Plant Growth Regulators (PGRs): Discovery & Chemical Nature">4. Plant Growth Regulators (PGRs): Discovery &amp; Chemical Nature</h3>
${C('PGRs are small, simple molecules of diverse chemical composition that fall into two broad groups based on function: <strong>Plant Growth Promoters</strong> (cell division, enlargement, flowering, fruiting, seed formation: <strong>Auxins, Gibberellins, Cytokinins</strong>) and <strong>Plant Growth Inhibitors</strong> (responses to wounds/stresses, dormancy, abscission: <strong>ABA</strong>). <strong>Ethylene</strong> could fit either group, but is largely an inhibitor of growth activities.')}

${TIMELINE([
  ['Auxin', 'Charles Darwin &amp; Francis Darwin (canary grass coleoptile phototropism) → <strong>F. W. Went</strong> isolated auxin from tips of <strong>oat (<em>Avena</em>) seedlings</strong>.'],
  ['Gibberellin', '<strong>E. Kurosawa</strong> (1926) saw sterile filtrates of fungus <em><strong>Gibberella fujikuroi</strong></em> caused foolish seedling (bakanae) disease in rice. Active substance: <strong>GA₃</strong>.'],
  ['Cytokinin', '<strong>F. Skoog &amp; coworkers</strong> (tobacco internodal callus needed coconut milk/yeast extract/DNA) → <strong>Miller et al.</strong> (1955) crystallised <strong>kinetin</strong>.'],
  ['ABA', 'Mid-1960s: 3 independent researchers reported <strong>inhibitor-B</strong>, <strong>abscission II</strong>, and <strong>dormin</strong> — all proved chemically identical and named <strong>ABA</strong>.'],
  ['Ethylene', '<strong>H. H. Cousins</strong> (1910) confirmed volatile substance released from <strong>ripened oranges</strong> hastened ripening of stored unripened bananas.'],
])}

${T(
  ['PGR', 'Chemical Nature', 'Natural Form(s)', 'Synthetic Form(s)'],
  [
    ['<strong>Auxins</strong>', 'Indole compounds', '<strong>IAA</strong> (Indole-3-acetic acid), <strong>IBA</strong> (Indole butyric acid)', '<strong>NAA</strong>, <strong>2,4-D</strong> (2,4-dichlorophenoxyacetic acid)'],
    ['<strong>Gibberellins</strong>', 'Terpenes (diterpene)', '<strong>GA₁, GA₂, GA₃</strong> (>100 reported; <strong>GA₃</strong> most intensively studied)', '—'],
    ['<strong>Cytokinins</strong>', 'Adenine derivatives', '<strong>Zeatin</strong> (from corn kernels &amp; coconut milk)', '<strong>Kinetin</strong> (modified adenine; does not occur naturally in plants)'],
    ['<strong>ABA</strong>', 'Carotenoid derivative', 'Abscisic acid (ABA)', '—'],
    ['<strong>Ethylene</strong>', 'Gaseous hydrocarbon', '<strong>C₂H₄</strong> (gaseous PGR)', '<strong>Ethephon</strong> (aqueous solution releasing ethylene slowly)'],
  ]
)}

<h3 data-sec="5. Deep Dive: Functions & Agricultural Uses of All 5 PGRs">5. Deep Dive: Functions &amp; Agricultural Uses of All 5 PGRs</h3>

${DEF('A. Auxins (Greek: auxein = to grow)', 'Produced by the <strong>growing apices of stems and roots</strong>, from where they migrate to regions of action.')}
${PTS('Key Functions &amp; Uses of Auxins', [
  '<strong>Rooting initiation</strong> in stem cuttings (widely used in plant propagation).',
  '<strong>Promote flowering</strong> e.g. in <strong>pineapples</strong>.',
  '<strong>Prevent fruit &amp; leaf drop</strong> at early stages, but <strong>promote abscission</strong> of older mature leaves and fruits.',
  '<strong>Apical dominance:</strong> growing apical bud inhibits growth of lateral (axillary) buds. <strong>Decapitation</strong> (removal of shoot tips) promotes lateral buds — widely applied in <strong>tea plantations</strong> and <strong>hedge-making</strong>.',
  '<strong>Parthenocarpy:</strong> induces seedless fruits e.g. in <strong>tomatoes</strong> (NEET 2025).',
  '<strong>Herbicides (weedicides):</strong> <strong>2,4-D</strong> kills <strong>broad-leaved dicotyledonous weeds</strong> but does <strong>NOT affect mature monocotyledonous plants</strong> (grasses). Used by gardeners to prepare <strong>weed-free lawns</strong> (NEET 2021, 2024).',
  'Controls <strong>xylem differentiation</strong> and helps in cell division.',
])}

${DEF('B. Gibberellins (GA)', 'Acidic PGRs (>100 types: GA₁, GA₂, GA₃...). Found in both fungi and higher plants; <strong>GA₃</strong> is the first discovered and best studied.')}
${PTS('Key Functions &amp; Uses of Gibberellins', [
  'Increase in <strong>length of axis</strong> → used to increase the length of <strong>grape stalks</strong>.',
  'Cause fruits like <strong>apple</strong> to elongate and improve their shape.',
  '<strong>Delay senescence</strong> → fruits can be left on the tree longer to extend market period.',
  '<strong>GA₃</strong> speeds up the <strong>malting process</strong> in the brewing industry.',
  '<strong>Sugarcane yield:</strong> spraying sugarcane with GA increases <strong>stem length</strong>, increasing yield by as much as <strong>20 tonnes per acre</strong> (NEET 2020, 2024).',
  '<strong>Juvenile conifers:</strong> spraying GA hastens the <strong>maturity period</strong>, leading to <strong>early seed production</strong> (NEET 2023).',
  '<strong>Bolting</strong> (internode elongation just prior to flowering) in <strong>beet, cabbages</strong>, and many plants with rosette habit.',
])}

${DEF('C. Cytokinins (CK)', 'Synthesised in regions where rapid cell division occurs (<strong>root apices, developing shoot buds, young fruits</strong>).')}
${PTS('Key Functions &amp; Uses of Cytokinins', [
  'Produce <strong>new leaves</strong>, <strong>chloroplasts in leaves</strong>, <strong>lateral shoot growth</strong>, and <strong>adventitious shoot formation</strong>.',
  'Help <strong>overcome apical dominance</strong> (antagonistic to auxin).',
  'Promote <strong>nutrient mobilisation</strong>, which helps in the <strong>delay of leaf senescence</strong> (<strong>Richmond-Lang effect</strong> — NEET 2025).',
])}

${DEF('D. Ethylene (C₂H₄ — Gaseous PGR)', 'Synthesised in large amounts by <strong>tissues undergoing senescence</strong> and <strong>ripening fruits</strong>.')}
${PTS('Key Functions &amp; Uses of Ethylene', [
  '<strong>Horizontal growth of seedlings</strong>, <strong>swelling of the axis</strong>, and <strong>apical hook formation</strong> in dicot seedlings (triple response).',
  '<strong>Promotes senescence and abscission</strong> of leaves and flowers.',
  '<strong>Highly effective in fruit ripening</strong> (enhances respiration rate = <strong>respiratory climactic</strong>).',
  '<strong>Breaks seed and bud dormancy</strong>: initiates germination in <strong>peanut seeds</strong>, sprouting of <strong>potato tubers</strong>.',
  'Rapid <strong>internode/petiole elongation</strong> in <strong>deep water rice plants</strong> (keeps leaves/upper shoot above water).',
  'Promotes <strong>root growth &amp; root hair formation</strong> (increases absorption surface).',
  'Initiates <strong>flowering &amp; synchronises fruit-set in pineapples</strong>; induces flowering in <strong>mango</strong>.',
  '<strong>Ethephon</strong> (most widely used source): hastens fruit ripening in <strong>tomatoes &amp; apples</strong>; accelerates abscission in flowers/fruits (<strong>thinning of cotton, cherry, walnut</strong>); promotes <strong>female flowers in cucumbers</strong> → increases yield (NEET 2022).',
])}

${DEF('E. Abscisic Acid (ABA — Stress Hormone)', 'Acts as a general <strong>plant growth inhibitor</strong> and an inhibitor of plant metabolism.')}
${PTS('Key Functions &amp; Uses of ABA', [
  'Inhibits <strong>seed germination</strong>.',
  'Stimulates the <strong>closure of stomata</strong> in epidermis → increases tolerance of plants to various kinds of stresses (<strong>stress hormone</strong>).',
  'Plays an important role in <strong>seed development, maturation, and dormancy</strong> (helps seeds withstand desiccation &amp; unfavourable factors).',
  'Acts as an <strong>antagonist to GAs</strong> in most situations (especially seed germination &amp; dormancy).',
])}
${trap('<strong>ABA is strictly a plant growth inhibitor</strong>, NOT a promoter (NEET 2025 trap statement D). <strong>Ethylene</strong> is the gaseous PGR, and GA₃ is acidic (not basic).')}

<h3 data-sec="6. Photoperiodism, Vernalisation & Seed Dormancy">6. Photoperiodism, Vernalisation &amp; Seed Dormancy</h3>
${DEF('Photoperiodism', 'The response of plants to periods of day/night for flowering. The <strong>site of perception of light/dark duration is the LEAVES</strong> (NOT the shoot apex! — NEET 2021). A hypothetical hormonal substance (<strong>florigen</strong>) migrates from leaves to shoot apices to induce flowering.')}

<div style="margin:8px 0;">
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <text x="340" y="18" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Photoperiodism: Critical Duration &amp; Night-Break Effect (24 h Cycle)</text>
  <!-- Labels -->
  <text x="16" y="54" fill="#0f172a" font-size="10" font-weight="700">SDP</text>
  <text x="16" y="66" fill="#64748b" font-size="8.2">Long night</text>
  <text x="16" y="102" fill="#0f172a" font-size="10" font-weight="700">LDP</text>
  <text x="16" y="114" fill="#64748b" font-size="8.2">Short night</text>
  <text x="16" y="150" fill="#0f172a" font-size="10" font-weight="700">DNP</text>
  <text x="16" y="162" fill="#64748b" font-size="8.2">No correlation</text>

  <!-- SDP bars -->
  <rect x="90" y="38" width="84" height="26" rx="3" fill="#fef08a" stroke="#ca8a04"/>
  <rect x="174" y="38" width="146" height="26" rx="3" fill="#1e293b"/>
  <text x="132" y="55" text-anchor="middle" fill="#854d0e" font-size="8.8" font-weight="700">Light</text>
  <text x="247" y="55" text-anchor="middle" fill="#e2e8f0" font-size="8.8" font-weight="700">Unbroken Dark</text>
  <text x="336" y="55" fill="#15803d" font-size="9.2" font-weight="700">✓ Flowers</text>

  <rect x="405" y="38" width="84" height="26" rx="3" fill="#fef08a" stroke="#ca8a04"/>
  <rect x="489" y="38" width="66" height="26" rx="1" fill="#1e293b"/>
  <rect x="555" y="38" width="10" height="26" fill="#facc15"/>
  <rect x="565" y="38" width="70" height="26" rx="1" fill="#1e293b"/>
  <text x="560" y="33" text-anchor="middle" fill="#ca8a04" font-size="7.8" font-weight="700">Flash</text>
  <text x="644" y="55" fill="#dc2626" font-size="9.2" font-weight="700">✗ No</text>

  <!-- LDP bars -->
  <rect x="90" y="86" width="152" height="26" rx="3" fill="#fef08a" stroke="#ca8a04"/>
  <rect x="242" y="86" width="78" height="26" rx="3" fill="#1e293b"/>
  <text x="166" y="103" text-anchor="middle" fill="#854d0e" font-size="8.8" font-weight="700">Above Critical Light</text>
  <text x="281" y="103" text-anchor="middle" fill="#e2e8f0" font-size="8.8">Short</text>
  <text x="336" y="103" fill="#15803d" font-size="9.2" font-weight="700">✓ Flowers</text>

  <rect x="405" y="86" width="84" height="26" rx="3" fill="#fef08a" stroke="#ca8a04"/>
  <rect x="489" y="86" width="66" height="26" rx="1" fill="#1e293b"/>
  <rect x="555" y="86" width="10" height="26" fill="#facc15"/>
  <rect x="565" y="86" width="70" height="26" rx="1" fill="#1e293b"/>
  <text x="644" y="103" fill="#15803d" font-size="9.2" font-weight="700">✓ Yes</text>

  <!-- DNP bar -->
  <rect x="90" y="134" width="230" height="26" rx="3" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="205" y="151" text-anchor="middle" fill="#0369a1" font-size="9">Any day/night length (e.g. tomato, maize, cucumber)</text>
  <text x="336" y="151" fill="#15803d" font-size="9.2" font-weight="700">✓ Flowers</text>

  <line x1="205" y1="32" x2="205" y2="122" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="205" y="129" text-anchor="middle" fill="#dc2626" font-size="7.5" font-weight="700">Critical Duration</text>
</svg>
</div>

${T(
  ['Category', 'Requirement', 'Key Notes'],
  [
    ['<strong>Short Day Plants (SDP)</strong>', 'Light exposure <strong>less than</strong> critical duration (need uninterrupted long night).', 'Also called long-night plants. Brief flash of light in dark period inhibits flowering.'],
    ['<strong>Long Day Plants (LDP)</strong>', 'Light exposure <strong>greater than</strong> critical duration.', 'Also called short-night plants. Brief flash of light in dark period induces flowering.'],
    ['<strong>Day-Neutral Plants (DNP)</strong>', 'No correlation between light duration and flowering response.', 'Flower after attaining vegetative maturity.'],
  ]
)}

${DEF('Vernalisation', 'Promotion of flowering by a period of <strong>low temperature</strong> (cold treatment). Prevents precocious reproductive development late in the growing season and enables the plant to reach maturity.')}
${NCERT('Seen in <strong>winter varieties</strong> of annual plants (<strong>wheat, barley, rye</strong> — planted in autumn, over-winter as seedlings, harvested in mid-summer) and <strong>biennial monocarpic plants</strong> (<strong>sugarbeet, cabbages, carrots</strong> — grow vegetatively in 1st season, flower &amp; die in 2nd season). Cold treatment stimulates a subsequent photoperiodic flowering response.')}

${DEF('Seed Dormancy', 'Inability of certain viable seeds to germinate even when external conditions are favourable, because dormancy is controlled by <strong>endogenous conditions</strong> within the seed itself.')}
${VS(
  'Causes of Seed Dormancy',
  '1. <strong>Impermeable &amp; hard seed coat</strong>.<br>2. <strong>Chemical inhibitors:</strong> <strong>ABA</strong>, <strong>phenolic acids</strong>, <strong>para-ascorbic acid</strong> (NOT gibberellic acid! — NEET 2020).<br>3. <strong>Immature embryos</strong>.',
  'Overcoming Seed Dormancy',
  '1. <strong>Mechanical abrasion</strong> (knives, sandpaper, vigorous shaking) or <strong>microbial action</strong> / digestive tract.<br>2. <strong>Chilling conditions</strong> (stratification).<br>3. Application of <strong>Gibberellic acid (GA)</strong> and <strong>nitrates</strong>.'
)}

<h3 data-sec="7. Promoter vs Inhibitor Balance (Antagonism & Synergy)">7. Promoter vs Inhibitor Balance (Antagonism &amp; Synergy)</h3>
<div style="margin:8px 0;">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="10" y="14" width="205" height="92" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="112" y="34" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">Growth Promoters</text>
  <text x="112" y="54" text-anchor="middle" fill="#334155" font-size="9.5">• Auxin (apical dominance)</text>
  <text x="112" y="70" text-anchor="middle" fill="#334155" font-size="9.5">• Gibberellin (stem, germination)</text>
  <text x="112" y="86" text-anchor="middle" fill="#334155" font-size="9.5">• Cytokinin (cell div, anti-ageing)</text>

  <rect x="242" y="14" width="196" height="92" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.2"/>
  <text x="340" y="34" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">Key Antagonistic Pairs</text>
  <text x="340" y="56" text-anchor="middle" fill="#334155" font-size="9.2">Auxin ↔ Cytokinin (apical dom.)</text>
  <text x="340" y="72" text-anchor="middle" fill="#334155" font-size="9.2">GA ↔ ABA (seed dormancy)</text>
  <text x="340" y="88" text-anchor="middle" fill="#334155" font-size="9.2">CK/GA ↔ Ethylene (senescence)</text>

  <rect x="465" y="14" width="205" height="92" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="567" y="34" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="700">Inhibitor &amp; Dual Role</text>
  <text x="567" y="54" text-anchor="middle" fill="#334155" font-size="9.5">• ABA (dormancy, stomata close)</text>
  <text x="567" y="70" text-anchor="middle" fill="#334155" font-size="9.5">• Ethylene (gas; ripening,</text>
  <text x="567" y="84" text-anchor="middle" fill="#334155" font-size="9.5">abscission, female cucumber)</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Multi-Statement PGR &amp; Diff (NEET 2025)', 'Identify the correct statements: (A) Parthenocarpy can be induced by auxins. (B) PGRs can promote as well as inhibit growth. (C) Dedifferentiation is a pre-requisite for redifferentiation. (D) ABA is a plant growth promoter. (E) Apical dominance promotes lateral bud growth.', '<strong>A, B, and C only.</strong> Auxins induce parthenocarpy (e.g. tomato). PGRs act as promoters or inhibitors. Dedifferentiation must occur before redifferentiation. (D) is false because ABA is an inhibitor; (E) is false because apical dominance <em>inhibits</em> lateral buds.')}
${ex('2. Nutrient Mobilisation &amp; Senescence (NEET 2025)', 'Which phytohormone promotes nutrient mobilisation which helps in the delay of leaf senescence in plants?', '<strong>Cytokinin</strong> (Richmond-Lang effect). It delays chlorophyll degradation and senescence by mobilising nutrients to leaves.')}
${ex('3. Sugarcane &amp; Juvenile Conifers (NEET 2020, 2023, 2024)', 'Spraying sugarcane crop or juvenile conifers with which PGR increases stem length (yield by 20 tonnes/acre) and hastens maturity for early seed production?', '<strong>Gibberellin (GA₃).</strong> GA causes stem/internode elongation in sugarcane and shortens the juvenile period in conifers.')}
${ex('4. Weed-Free Lawns (NEET 2021, 2024)', 'Why does auxin (2,4-D) kill weeds in a lawn without damaging the grass?', '<strong>2,4-D selectively kills broad-leaved dicotyledonous weeds</strong> and does <strong>not affect mature monocotyledonous plants</strong> (grasses).')}
${ex('5. Cucumber Yield &amp; Gaseous PGR (NEET 2022)', 'Which phytohormone is gaseous and increases cucumber yield by promoting female flowers?', '<strong>Ethylene</strong> (applied commercially as <strong>ethephon</strong>). It induces female flowers in cucumbers and synchronises flowering in pineapples.')}
${ex('6. Dedifferentiation &amp; Site of Light Perception (NEET 2021, 2023, 2024)', '(a) Formation of interfascicular cambium from parenchyma cells, or leaf mesophyll forming callus in tissue culture is called ___? (b) Site of perception of light during photoperiodism is ___?', '<strong>(a) Dedifferentiation</strong> (mature cells regain capacity to divide). <strong>(b) Leaves</strong> (NOT shoot apex — florigen then travels from leaves to shoot apex).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the NEET UG exam', [
  'Arithmetic growth = $L_t = L_0 + rt$ (linear, root elongation). Geometric = $W_1 = W_0 e^{rt}$ (sigmoid: lag → log → stationary).',
  'Dedifferentiation examples: <strong>interfascicular cambium</strong>, <strong>cork cambium</strong>, and <strong>callus from mesophyll</strong>. Redifferentiation = secondary xylem/phloem/cork.',
  'Plasticity / heterophylly: <strong>cotton, coriander, larkspur</strong> (developmental) vs <strong>buttercup</strong> (environmental).',
  'Auxin: <strong>2,4-D</strong> (dicot weeds, safe on monocot grass), parthenocarpy (tomato), apical dominance (tea plantations, hedge-making).',
  'Gibberellin: <strong>GA₃</strong>, sugarcane (+20 t/acre), juvenile conifers (early seeds), bolting (beet, cabbage), malting.',
  'Cytokinin: <strong>zeatin</strong> (natural), <strong>kinetin</strong> (synthetic), delays senescence via nutrient mobilisation, overcomes apical dominance.',
  'Ethylene: gaseous PGR, <strong>ethephon</strong>, fruit ripening (respiratory climactic), <strong>female flowers in cucumber</strong>, deep-water rice elongation, triple response.',
  'ABA: <strong>stress hormone</strong>, closes stomata, inhibitor of germination/growth, antagonistic to GA.',
  'Seed dormancy inhibitors: <strong>ABA, phenolic acids, para-ascorbic acid</strong> (NOT GA). Photoperiodism perception = <strong>leaves</strong>.',
])}
{{CTA}}`
