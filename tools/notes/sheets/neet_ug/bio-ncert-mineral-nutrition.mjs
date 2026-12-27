import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 11 Mineral Nutrition revision: hydroponics, macro & micronutrients, deficiency & Mn toxicity, absorption, nitrogen cycle, and biological N₂ fixation.',
  refs: ['NCERT Class 11 Biology — Chapter 12: Mineral Nutrition', 'NEET UG 2017–2025 Official PYQs'],
  scope: 'Hydroponics, criteria for essentiality, macronutrients & micronutrients (ionic forms & roles), deficiency symptoms (chlorosis, necrosis, delayed flowering), Mn toxicity, solute absorption & translocation, nitrogen cycle, biological N₂ fixation (Rhizobium, Frankia, nitrogenase, leghaemoglobin, nodule formation), fate of ammonia.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '7 MCQs (match-list & direct recall)'],
  ['Weightage', 'High-yield Botany (~1–2 Qs/year)'],
  ['Core Focus', 'Essential elements (5) & N-metabolism (2)'],
  ['Top Traps', 'Fe³⁺ form, Mn toxicity, Nitrococcus vs Nitrobacter'],
])}

${MAP('Big-Picture Concept Map — Mineral Nutrition', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="mn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="118" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="67" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Hydroponics</text>
  <text x="67" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Sachs (1860)</text>
  <text x="67" y="100" text-anchor="middle" font-size="9" fill="#475569">Soil-less culture</text>

  <line x1="126" y1="77" x2="152" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#mn-arr)"/>

  <rect x="155" y="18" width="142" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="226" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">Macronutrients (9)</text>
  <text x="226" y="52" text-anchor="middle" font-size="9" fill="#334155">C, H, O, N, P, K, Ca, Mg, S</text>
  <text x="226" y="64" text-anchor="middle" font-size="9" fill="#475569">&gt;10 mmol/kg dry wt</text>

  <rect x="155" y="84" width="142" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="226" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Micronutrients (8)</text>
  <text x="226" y="118" text-anchor="middle" font-size="9" fill="#334155">Fe, Mn, Cu, Mo, Zn, B, Cl, Ni</text>
  <text x="226" y="130" text-anchor="middle" font-size="9" fill="#475569">&lt;10 mmol/kg dry wt</text>

  <line x1="297" y1="45" x2="328" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#mn-arr)"/>
  <line x1="297" y1="111" x2="328" y2="88" stroke="#475569" stroke-width="1.5" marker-end="url(#mn-arr)"/>

  <rect x="331" y="48" width="128" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="395" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Deficiency &amp;</text>
  <text x="395" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Toxicity</text>
  <text x="395" y="99" text-anchor="middle" font-size="9" fill="#475569">Chlorosis, Necrosis, Mn</text>

  <line x1="459" y1="77" x2="485" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#mn-arr)"/>

  <rect x="488" y="18" width="182" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="579" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">Nitrogen Cycle</text>
  <text x="579" y="52" text-anchor="middle" font-size="9" fill="#334155">Ammonification → Nitrification</text>
  <text x="579" y="64" text-anchor="middle" font-size="9" fill="#475569">→ Denitrification</text>

  <rect x="488" y="84" width="182" height="54" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="579" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">Biological N₂ Fixation</text>
  <text x="579" y="118" text-anchor="middle" font-size="9" fill="#334155">Rhizobium + Nitrogenase</text>
  <text x="579" y="130" text-anchor="middle" font-size="9" fill="#475569">Leghaemoglobin + 16 ATP</text>
</svg>`, 'Flow of Mineral Nutrition: identifying essentiality via hydroponics, classifying the 17 essential elements, diagnosing deficiency/toxicity, and mastering nitrogen metabolism.')}

<h3 data-sec="Hydroponics & Essentiality">1. Hydroponics &amp; Criteria for Essentiality</h3>
${C('Plants obtain most minerals from soil. <strong>Hydroponics</strong> (soil-less culture of plants in a defined nutrient solution) was first demonstrated by German botanist <strong>Julius von Sachs (1860)</strong>. By omitting one mineral at a time, scientists identify essential elements and their deficiency symptoms. Commercially, hydroponics is used to grow <strong>tomato, seedless cucumber, and lettuce</strong>.')}

<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="10" y="6" width="660" height="143" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="24" y="25" font-size="11" font-weight="700" fill="#0f172a">Hydroponics Experimental Setup (Julius von Sachs, 1860)</text>

  <!-- Container -->
  <rect x="230" y="62" width="140" height="72" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="230" y="54" width="140" height="12" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
  <text x="300" y="114" text-anchor="middle" font-size="10" font-weight="600" fill="#0369a1">Nutrient Solution</text>
  <text x="300" y="126" text-anchor="middle" font-size="8.5" fill="#0c4a6e">(defined mineral salts)</text>

  <!-- Plant -->
  <path d="M 300 54 L 300 22" stroke="#15803d" stroke-width="3" fill="none"/>
  <ellipse cx="286" cy="30" rx="14" ry="6" transform="rotate(-25 286 30)" fill="#22c55e" stroke="#15803d" stroke-width="1"/>
  <ellipse cx="314" cy="30" rx="14" ry="6" transform="rotate(25 314 30)" fill="#22c55e" stroke="#15803d" stroke-width="1"/>
  <!-- Roots -->
  <path d="M 300 66 Q 285 82 280 96 M 300 66 Q 300 84 298 100 M 300 66 Q 315 80 322 95" stroke="#92400e" stroke-width="1.5" fill="none"/>

  <!-- Cotton plug -->
  <rect x="292" y="48" width="16" height="8" rx="2" fill="#ffffff" stroke="#64748b" stroke-width="1"/>

  <!-- Aeration tube -->
  <path d="M 150 95 L 245 95 L 245 110" stroke="#475569" stroke-width="2" fill="none"/>
  <circle cx="245" cy="100" r="2.2" fill="#ffffff" stroke="#0284c7" stroke-width="0.8"/>
  <circle cx="250" cy="92" r="2" fill="#ffffff" stroke="#0284c7" stroke-width="0.8"/>
  <circle cx="241" cy="84" r="1.8" fill="#ffffff" stroke="#0284c7" stroke-width="0.8"/>
  <rect x="112" y="83" width="42" height="24" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
  <text x="133" y="99" text-anchor="middle" font-size="9" font-weight="600" fill="#1e293b">Air Pump</text>

  <!-- Funnel -->
  <path d="M 352 38 L 368 38 L 362 50 L 362 88 L 358 88 L 358 50 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="415" y="48" font-size="9.5" fill="#334155">Funnel for adding</text>
  <text x="415" y="60" font-size="9.5" fill="#334155">water &amp; nutrients</text>

  <!-- Labels -->
  <text x="415" y="92" font-size="9.5" fill="#334155">• Aeration prevents root hypoxia</text>
  <text x="415" y="108" font-size="9.5" fill="#334155">• Purified water + mineral salts</text>
  <text x="415" y="124" font-size="9.5" fill="#334155">• Used to detect deficiency</text>
  <text x="415" y="136" font-size="9.5" fill="#334155">  symptoms directly</text>
</svg>

${DEF('Criteria for Essentiality (Arnon &amp; Stout)', 'An element is essential if: (1) It is <strong>absolutely necessary</strong> for normal growth and reproduction — in its absence the plant cannot complete its life cycle or set seeds; (2) Its requirement is <strong>specific and non-replaceable</strong> by another element; (3) It is <strong>directly involved</strong> in the metabolism of the plant.')}

${PTS('Essential vs Beneficial Elements (NCERT)', [
  '<strong>17 Essential Elements</strong> are required by all higher plants (out of &gt;60 found in plant tissues).',
  '<strong>Non-mineral (Framework) Elements:</strong> C, H, O — mainly obtained from CO₂ and H₂O.',
  '<strong>Beneficial Elements</strong> (required by some higher plants): <strong>Na</strong> (Sodium), <strong>Si</strong> (Silicon), <strong>Co</strong> (Cobalt), and <strong>Se</strong> (Selenium).',
  '<strong>Critical Concentration:</strong> Concentration of an essential element below which plant growth is retarded.',
])}

<h3 data-sec="Macro vs Micronutrients">2. Macronutrients vs Micronutrients</h3>
${C('Essential elements are grouped into two broad categories based on quantitative requirement — <strong>Macronutrients</strong> (&gt;10 mmole kg⁻¹ of dry matter) and <strong>Micronutrients / Trace elements</strong> (&lt;10 mmole kg⁻¹ of dry matter).')}

<svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="8" y="8" width="322" height="126" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="169" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">9 MACRONUTRIENTS (&gt;10 mmol/kg dry wt)</text>
  <rect x="22" y="42" width="44" height="32" rx="5" fill="#bbf7d0" stroke="#16a34a"/><text x="44" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">C</text>
  <rect x="74" y="42" width="44" height="32" rx="5" fill="#bbf7d0" stroke="#16a34a"/><text x="96" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">H</text>
  <rect x="126" y="42" width="44" height="32" rx="5" fill="#bbf7d0" stroke="#16a34a"/><text x="148" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">O</text>
  <rect x="178" y="42" width="44" height="32" rx="5" fill="#86efac" stroke="#15803d"/><text x="200" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">N</text>
  <rect x="230" y="42" width="44" height="32" rx="5" fill="#86efac" stroke="#15803d"/><text x="252" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">P</text>
  <rect x="280" y="42" width="38" height="32" rx="5" fill="#86efac" stroke="#15803d"/><text x="299" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">K</text>
  <rect x="74" y="84" width="52" height="32" rx="5" fill="#86efac" stroke="#15803d"/><text x="100" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">Ca</text>
  <rect x="142" y="84" width="52" height="32" rx="5" fill="#86efac" stroke="#15803d"/><text x="168" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">Mg</text>
  <rect x="210" y="84" width="52" height="32" rx="5" fill="#86efac" stroke="#15803d"/><text x="236" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">S</text>
  <text x="169" y="128" text-anchor="middle" font-size="8.5" fill="#166534">Primary: N, P, K  |  Secondary: Ca, Mg, S</text>

  <rect x="348" y="8" width="324" height="126" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="510" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">8 MICRONUTRIENTS (&lt;10 mmol/kg dry wt)</text>
  <rect x="364" y="42" width="66" height="32" rx="5" fill="#fde68a" stroke="#d97706"/><text x="397" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Fe</text>
  <rect x="440" y="42" width="66" height="32" rx="5" fill="#fde68a" stroke="#d97706"/><text x="473" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Mn</text>
  <rect x="516" y="42" width="66" height="32" rx="5" fill="#fde68a" stroke="#d97706"/><text x="549" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Cu</text>
  <rect x="592" y="42" width="66" height="32" rx="5" fill="#fde68a" stroke="#d97706"/><text x="625" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Mo</text>
  <rect x="364" y="84" width="66" height="32" rx="5" fill="#fcd34d" stroke="#b45309"/><text x="397" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Zn</text>
  <rect x="440" y="84" width="66" height="32" rx="5" fill="#fcd34d" stroke="#b45309"/><text x="473" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">B</text>
  <rect x="516" y="84" width="66" height="32" rx="5" fill="#fcd34d" stroke="#b45309"/><text x="549" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Cl</text>
  <rect x="592" y="84" width="66" height="32" rx="5" fill="#fcd34d" stroke="#b45309"/><text x="625" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Ni</text>
  <text x="510" y="128" text-anchor="middle" font-size="8.5" fill="#92400e">Fe is required in largest amount among micronutrients</text>
</svg>

${MATRIX(['Element', 'Absorbed Form', 'Major Role (High-Yield NEET)'], [
  ['<strong>Nitrogen (N)</strong>', '$\\text{NO}_3^-$ (mainly), $\\text{NO}_2^-$, $\\text{NH}_4^+$', 'Proteins, nucleic acids, vitamins, hormones; greatest requirement'],
  ['<strong>Phosphorus (P)</strong>', '$\\text{H}_2\\text{PO}_4^-$ or $\\text{HPO}_4^{2-}$', 'Cell membranes, proteins, nucleic acids, nucleotides, phosphorylation'],
  ['<strong>Potassium (K)</strong>', '$\\text{K}^+$', '<strong>Turgidity of cells</strong>, stomatal opening/closing, anion-cation balance, protein synthesis'],
  ['<strong>Calcium (Ca)</strong>', '$\\text{Ca}^{2+}$', '<strong>Middle lamella</strong> (Ca pectate), mitotic spindle, meristematic tissues'],
  ['<strong>Magnesium (Mg)</strong>', '$\\text{Mg}^{2+}$', '<strong>Chlorophyll ring structure</strong>, maintains <strong>ribosome structure</strong>, activates respiration/photosynthesis enzymes (RuBisCO, PEPcase)'],
  ['<strong>Sulphur (S)</strong>', '$\\text{SO}_4^{2-}$', 'Cysteine &amp; methionine, coenzyme A, thiamine, biotin, ferredoxin'],
  ['<strong>Iron (Fe)</strong>', '$\\text{Fe}^{3+}$ (ferric)', '<strong>Activator of catalase</strong>, ferredoxin, cytochromes, essential for chlorophyll formation'],
  ['<strong>Manganese (Mn)</strong>', '$\\text{Mn}^{2+}$', '<strong>Photolysis (splitting) of water</strong> in photosynthesis (PS II), activates carboxylases'],
  ['<strong>Zinc (Zn)</strong>', '$\\text{Zn}^{2+}$', '<strong>Synthesis of auxin (IAA)</strong>, activates carboxylases'],
  ['<strong>Copper (Cu)</strong>', '$\\text{Cu}^{2+}$', 'Redox reactions, reversibly oxidised from $\\text{Cu}^+$ to $\\text{Cu}^{2+}$'],
  ['<strong>Boron (B)</strong>', '$\\text{BO}_3^{3-}$ or $\\text{B}_4\\text{O}_7^{2-}$', '<strong>Pollen germination</strong>, Ca²⁺ uptake, membrane functioning, cell elongation &amp; differentiation, carbohydrate translocation'],
  ['<strong>Molybdenum (Mo)</strong>', '$\\text{MoO}_2^{2+}$ (molybdate)', 'Component of <strong>nitrogenase</strong> and <strong>nitrate reductase</strong>'],
  ['<strong>Chlorine (Cl)</strong>', '$\\text{Cl}^-$', 'Solute conc., anion-cation balance (with Na⁺, K⁺), water-splitting reaction (O₂ evolution)'],
])}

${trap('<strong>Iron (Fe)</strong> is absorbed mainly as <strong>ferric ions ($\\text{Fe}^{3+}$)</strong> — NOT $\\text{Fe}^{2+}$! This was tested directly in NEET 2018. Also note: <strong>Mg</strong> is in the porphyrin ring of chlorophyll, whereas <strong>Fe</strong> is NOT a structural component of chlorophyll (it is only required for chlorophyll synthesis).')}

${key('Four broad functional categories (NCERT): (1) <strong>Structural elements of biomolecules</strong> (C, H, O, N); (2) <strong>Energy-related compounds</strong> (Mg in chlorophyll, P in ATP); (3) <strong>Enzyme activators/inhibitors</strong> (Mg²⁺ → RuBisCO/PEPcase; Zn²⁺ → alcohol dehydrogenase; Mo → nitrogenase); (4) <strong>Osmotic potential</strong> (K⁺ controls opening/closing of stomata).')}

<h3 data-sec="Deficiency & Toxicity">3. Deficiency Symptoms &amp; Toxicity of Micronutrients</h3>
${C('The part of the plant showing deficiency symptoms depends on the <strong>mobility</strong> of the element. <strong>Mobile elements (N, P, K, Mg)</strong> are remobilised to younger tissues, so symptoms appear first in <strong>senescent (older) leaves</strong>. <strong>Immobile elements (Ca, S)</strong> are structural and not released, so symptoms appear first in <strong>young leaves</strong>.')}

<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="8" y="6" width="664" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Axes -->
  <line x1="70" y1="118" x2="620" y2="118" stroke="#334155" stroke-width="1.5"/>
  <line x1="70" y1="118" x2="70" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="345" y="135" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e293b">Concentration of Essential Element in Plant Tissue</text>
  <text x="26" y="70" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e293b" transform="rotate(-90 26 70)">Growth / Yield</text>

  <!-- Zones -->
  <rect x="71" y="22" width="179" height="95" fill="#fee2e2" opacity="0.45"/>
  <rect x="250" y="22" width="190" height="95" fill="#dcfce7" opacity="0.45"/>
  <rect x="440" y="22" width="178" height="95" fill="#ffedd5" opacity="0.45"/>

  <!-- Curve -->
  <path d="M 75 114 Q 160 90 250 42 L 440 42 Q 525 46 608 106" fill="none" stroke="#0f172a" stroke-width="2.5"/>

  <!-- Critical concentration line -->
  <line x1="250" y1="22" x2="250" y2="118" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="250" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">Critical Conc.</text>

  <!-- Toxic threshold line -->
  <line x1="440" y1="22" x2="440" y2="118" stroke="#ea580c" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="440" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#c2410c">Toxicity Threshold</text>

  <!-- Zone labels -->
  <text x="160" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Deficient</text>
  <text x="160" y="78" text-anchor="middle" font-size="8.5" fill="#7f1d1d">(Growth retarded)</text>
  <text x="345" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Adequate / Optimal</text>
  <text x="345" y="78" text-anchor="middle" font-size="8.5" fill="#14532d">(Maximum yield)</text>
  <text x="530" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">Toxic Zone</text>
  <text x="530" y="78" text-anchor="middle" font-size="8.5" fill="#7c2d12">(Dry wt drops ≥10%)</text>
</svg>

${T(['Symptom', 'Elements Responsible (NCERT Exact)'], [
  ['<strong>Chlorosis</strong> (loss of chlorophyll / yellowing)', '<strong>N, K, Mg, S, Fe, Mn, Zn, Mo</strong> (Mnemonic: <em>MoNKS FeMg Zn</em>)'],
  ['<strong>Necrosis</strong> (death of leaf tissue)', '<strong>Ca, Mg, Cu, K</strong> (Mnemonic: <em>CaMg CuK</em>)'],
  ['<strong>Inhibition of cell division</strong>', '<strong>N, K, S, Mo</strong>'],
  ['<strong>Delay in flowering</strong>', '<strong>N, S, Mo</strong>'],
])}

${NCERT('<strong>Toxicity of Micronutrients:</strong> Any mineral ion concentration in tissues that reduces the dry weight of tissues by about <strong>10 per cent</strong> is considered toxic. <strong>Manganese (Mn) toxicity</strong> appears as <strong>brown spots surrounded by chlorotic veins</strong>. Because Mn competes with <strong>Fe and Mg</strong> for uptake and with Mg for binding with enzymes, and inhibits <strong>Ca translocation</strong> in shoot apex, Mn toxicity actually induces deficiencies of <strong>Fe, Mg, and Ca</strong>!')}

<h3 data-sec="Absorption & Translocation">4. Absorption &amp; Translocation of Solutes</h3>
${VS(
  ['<strong>Phase 1: Passive Uptake (Apoplast)</strong>', 'Rapid initial uptake of ions into the <strong>free space / outer space</strong> of cells (apoplast). Proceeds passively through <strong>ion-channels</strong> (trans-membrane proteins acting as selective pores).'],
  ['<strong>Phase 2: Active Uptake (Symplast)</strong>', 'Slow uptake into the <strong>inner space</strong> of cells (symplast). Both entry and exit across membranes require <strong>metabolic energy (ATP)</strong>.']
)}
${bento(
  span(6, F('Flux', '\\text{Movement of ions across membrane}', 'Influx (inward) vs Efflux (outward)')),
  span(6, F('Translocation', '\\text{Xylem sap (water + mineral salts)}', 'Driven by transpiration pull'))
)}
${C('<strong>Soil as Reservoir:</strong> Soil supplies minerals, harbours nitrogen-fixing bacteria and microbes, holds water, supplies air to roots, and acts as a matrix that stabilises the plant.')}

<h3 data-sec="Nitrogen Cycle">5. Nitrogen Cycle &amp; Microbial Transformations</h3>
${C('Nitrogen is a limiting nutrient for both natural and agricultural ecosystems. Two N atoms are joined by a very strong <strong>triple covalent bond ($\\text{N}\\equiv\\text{N}$)</strong>. Conversion of $\\text{N}_2$ to ammonia ($\\text{NH}_3$) is called <strong>nitrogen fixation</strong>.')}

<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="mn-n2a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="6" y="6" width="668" height="173" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>

  <!-- Atmospheric N2 -->
  <rect x="255" y="18" width="170" height="36" rx="18" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="340" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">Atmospheric N₂</text>

  <!-- NH3 -->
  <rect x="60" y="114" width="120" height="38" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="120" y="137" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">NH₃ / NH₄⁺</text>

  <!-- NO2- -->
  <rect x="280" y="114" width="120" height="38" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="340" y="137" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">NO₂⁻ (Nitrite)</text>

  <!-- NO3- -->
  <rect x="500" y="114" width="120" height="38" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="560" y="137" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">NO₃⁻ (Nitrate)</text>

  <!-- Bio N2 fixation arrow -->
  <path d="M 275 54 Q 180 72 135 110" fill="none" stroke="#16a34a" stroke-width="1.8" marker-end="url(#mn-n2a)"/>
  <text x="160" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Biological N₂ Fixation</text>
  <text x="160" y="84" text-anchor="middle" font-size="8.5" fill="#475569">(Rhizobium, Azotobacter)</text>

  <!-- Industrial / Electrical fixation arrow -->
  <path d="M 405 54 Q 495 72 545 110" fill="none" stroke="#2563eb" stroke-width="1.8" marker-end="url(#mn-n2a)"/>
  <text x="515" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Electrical / Industrial</text>
  <text x="515" y="84" text-anchor="middle" font-size="8.5" fill="#475569">(Lightning, Haber process)</text>

  <!-- Nitrification arrows -->
  <line x1="180" y1="133" x2="275" y2="133" stroke="#d97706" stroke-width="1.8" marker-end="url(#mn-n2a)"/>
  <text x="228" y="125" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Nitrification 1</text>
  <text x="228" y="158" text-anchor="middle" font-size="8" fill="#475569">Nitrosomonas</text>
  <text x="228" y="168" text-anchor="middle" font-size="8" fill="#475569">Nitrococcus</text>

  <line x1="400" y1="133" x2="495" y2="133" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#mn-n2a)"/>
  <text x="448" y="125" text-anchor="middle" font-size="9" font-weight="700" fill="#6d28d9">Nitrification 2</text>
  <text x="448" y="160" text-anchor="middle" font-size="8" fill="#475569">Nitrobacter</text>

  <!-- Denitrification arrow -->
  <path d="M 560 112 Q 560 56 430 36" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#mn-n2a)"/>
  <text x="595" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">Denitrification</text>
  <text x="595" y="66" text-anchor="middle" font-size="8" fill="#475569">Pseudomonas, Thiobacillus</text>

  <!-- Ammonification label -->
  <text x="120" y="165" text-anchor="middle" font-size="8.5" font-weight="600" fill="#334155">↑ Ammonification (decaying biomass)</text>
</svg>

${STEPS('Key Nitrification &amp; Denitrification Reactions', [
  '<strong>Ammonification:</strong> Decomposition of organic nitrogen of dead plants and animals into ammonia ($\\text{NH}_3$).',
  '<strong>Nitrification Step 1:</strong> $2\\text{NH}_3 + 3\\text{O}_2 \\rightarrow 2\\text{NO}_2^- + 2\\text{H}^+ + 2\\text{H}_2\\text{O}$ by chemoautotrophs <strong><em>Nitrosomonas</em></strong> and <strong><em>Nitrococcus</em></strong>.',
  '<strong>Nitrification Step 2:</strong> $2\\text{NO}_2^- + \\text{O}_2 \\rightarrow 2\\text{NO}_3^-$ by chemoautotroph <strong><em>Nitrobacter</em></strong>. Nitrate is absorbed by plants and reduced to ammonia in leaves.',
  '<strong>Denitrification:</strong> Reduction of soil nitrate ($\\text{NO}_3^-$) back to $\\text{N}_2$ by <strong><em>Pseudomonas</em></strong> and <strong><em>Thiobacillus</em></strong>.',
])}

<h3 data-sec="Biological N2 Fixation">6. Biological N₂ Fixation &amp; Root Nodule Formation</h3>
${C('Only certain <strong>prokaryotes</strong> possess the enzyme <strong>nitrogenase</strong> (a <strong>Mo-Fe protein</strong>) capable of reducing $\\text{N}_2$ to $\\text{NH}_3$. Nitrogenase is <strong>extremely sensitive to molecular oxygen ($\\text{O}_2$)</strong> and requires anaerobic conditions — provided in legume root nodules by the pink pigment <strong>leghaemoglobin</strong> (oxygen scavenger).')}

${bento(
  span(12, F('Nitrogenase Reaction (NEET 2020)', '\\text{N}_2 + 8\\text{e}^- + 8\\text{H}^+ + 16\\text{ATP} \\xrightarrow{\\text{nitrogenase}} 2\\text{NH}_3 + \\text{H}_2 + 16\\text{ADP} + 16\\text{P}_i', '8 ATP per NH₃ produced; products are 2NH₃ + H₂')),
)}

${T(['Category', 'Examples (NCERT Exact)'], [
  ['<strong>Symbiotic (Legumes)</strong>', '<strong><em>Rhizobium</em></strong> — alfalfa, sweet clover, sweet pea, lentils, garden pea, broad bean, clover beans'],
  ['<strong>Symbiotic (Non-legumes)</strong>', '<strong><em>Frankia</em></strong> — produces root nodules on non-leguminous plants like <strong><em>Alnus</em></strong>'],
  ['<strong>Free-living Aerobic</strong>', '<strong><em>Azotobacter</em></strong> and <strong><em>Beijerinckia</em></strong>'],
  ['<strong>Free-living Anaerobic</strong>', '<strong><em>Rhodospirillum</em></strong> (and <em>Bacillus</em>)'],
  ['<strong>Cyanobacteria (Free-living)</strong>', '<strong><em>Anabaena</em></strong> and <strong><em>Nostoc</em></strong>'],
])}

<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="mn-na" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="6" y="6" width="668" height="116" rx="10" fill="#eef2ff" stroke="#818cf8"/>
  <text x="20" y="24" font-size="10.5" font-weight="700" fill="#3730a3">Root Nodule Formation Steps (Rhizobium–Legume Symbiosis)</text>

  <rect x="18" y="38" width="114" height="68" rx="7" fill="#ffffff" stroke="#6366f1"/>
  <text x="75" y="57" text-anchor="middle" font-size="9.5" font-weight="700" fill="#312e81">1. Colonisation</text>
  <text x="75" y="72" text-anchor="middle" font-size="8.2" fill="#334155">Rhizobium multiplies</text>
  <text x="75" y="84" text-anchor="middle" font-size="8.2" fill="#334155">&amp; attaches to</text>
  <text x="75" y="96" text-anchor="middle" font-size="8.2" fill="#334155">root hairs</text>

  <line x1="132" y1="72" x2="148" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#mn-na)"/>

  <rect x="150" y="38" width="114" height="68" rx="7" fill="#ffffff" stroke="#6366f1"/>
  <text x="207" y="57" text-anchor="middle" font-size="9.5" font-weight="700" fill="#312e81">2. Curling</text>
  <text x="207" y="72" text-anchor="middle" font-size="8.2" fill="#334155">Root hair curls</text>
  <text x="207" y="84" text-anchor="middle" font-size="8.2" fill="#334155">around invading</text>
  <text x="207" y="96" text-anchor="middle" font-size="8.2" fill="#334155">bacteria</text>

  <line x1="264" y1="72" x2="280" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#mn-na)"/>

  <rect x="282" y="38" width="118" height="68" rx="7" fill="#ffffff" stroke="#6366f1"/>
  <text x="341" y="57" text-anchor="middle" font-size="9.5" font-weight="700" fill="#312e81">3. Infection Thread</text>
  <text x="341" y="72" text-anchor="middle" font-size="8.2" fill="#334155">Thread carries</text>
  <text x="341" y="84" text-anchor="middle" font-size="8.2" fill="#334155">bacteria into the</text>
  <text x="341" y="96" text-anchor="middle" font-size="8.2" fill="#334155">inner cortex</text>

  <line x1="400" y1="72" x2="416" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#mn-na)"/>

  <rect x="418" y="38" width="118" height="68" rx="7" fill="#ffffff" stroke="#6366f1"/>
  <text x="477" y="57" text-anchor="middle" font-size="9.5" font-weight="700" fill="#312e81">4. Differentiation</text>
  <text x="477" y="72" text-anchor="middle" font-size="8.2" fill="#334155">Modified into rod-</text>
  <text x="477" y="84" text-anchor="middle" font-size="8.2" fill="#334155">shaped bacteroids;</text>
  <text x="477" y="96" text-anchor="middle" font-size="8.2" fill="#334155">cortex cells divide</text>

  <line x1="536" y1="72" x2="552" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#mn-na)"/>

  <rect x="554" y="38" width="108" height="68" rx="7" fill="#fce7f3" stroke="#db2777"/>
  <text x="608" y="57" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9d174d">5. Mature Nodule</text>
  <text x="608" y="72" text-anchor="middle" font-size="8.2" fill="#334155">Pink (leghaemo-</text>
  <text x="608" y="84" text-anchor="middle" font-size="8.2" fill="#334155">globin) + vascular</text>
  <text x="608" y="96" text-anchor="middle" font-size="8.2" fill="#334155">connection</text>
</svg>

${PTS('Fate of Ammonia (Assimilation into Amino Acids)', [
  '<strong>Reductive Amination:</strong> $\\alpha$-ketoglutaric acid $+\\text{NH}_4^+ + \\text{NADPH} \\xrightarrow{\\text{glutamate dehydrogenase}} \\text{glutamate} + \\text{H}_2\\text{O} + \\text{NADP}$.',
  '<strong>Transamination:</strong> Transfer of amino group from one amino acid to the keto group of a keto acid, catalysed by <strong>transaminase</strong>.',
  '<strong>Amides:</strong> <strong>Asparagine</strong> and <strong>glutamine</strong> contain more nitrogen than amino acids and are transported via <strong>xylem vessels</strong>.',
  '<strong>Ureides:</strong> In some plants (e.g., <strong>soyabean</strong>), fixed nitrogen is exported as ureides (especially high N:C ratio).',
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2023 — Match List-I with List-II', 'A. Iron, B. Zinc, C. Boron, D. Molybdenum with I. Synthesis of auxin, II. Component of nitrate reductase, III. Activator of catalase, IV. Cell elongation and differentiation.', '<strong>A–III</strong> (Iron activates catalase), <strong>B–I</strong> (Zinc is required for auxin synthesis), <strong>C–IV</strong> (Boron for cell elongation &amp; differentiation / pollen germination), <strong>D–II</strong> (Molybdenum is a component of nitrate reductase).')}
${ex('2. NEET 2022 — Match List-I with List-II', '(a) Manganese, (b) Magnesium, (c) Boron, (d) Iron with (i) Activates catalase, (ii) Pollen germination, (iii) Activates enzymes of respiration, (iv) Splitting of water during photosynthesis.', '<strong>(a)–(iv)</strong> (Mn: photolysis of water), <strong>(b)–(iii)</strong> (Mg: activates enzymes of respiration &amp; photosynthesis), <strong>(c)–(ii)</strong> (B: pollen germination), <strong>(d)–(i)</strong> (Fe: activates catalase).')}
${ex('3. NEET 2021 — Nitrogen Metabolism Match', '(a) <em>Nitrococcus</em>, (b) <em>Rhizobium</em>, (c) <em>Thiobacillus</em>, (d) <em>Nitrobacter</em> with (i) Denitrification, (ii) $\\text{NH}_3 \\to \\text{NO}_2^-$, (iii) $\\text{NO}_2^- \\to \\text{NO}_3^-$, (iv) $\\text{N}_2 \\to \\text{NH}_3$.', '<strong>(a)–(ii)</strong>, <strong>(b)–(iv)</strong>, <strong>(c)–(i)</strong>, <strong>(d)–(iii)</strong>. Key trap: <em>Nitrococcus</em> converts $\\text{NH}_3 \\to \\text{NO}_2^-$, whereas <em>Nitrobacter</em> converts $\\text{NO}_2^- \\to \\text{NO}_3^-$.')}
${ex('4. NEET 2020 — Products of Nitrogenase', 'The product(s) of reaction catalysed by nitrogenase in root nodules of leguminous plants is/are?', '<strong>Ammonia ($\\text{NH}_3$) and hydrogen ($\\text{H}_2$)</strong>. From $\\text{N}_2 + 8\\text{e}^- + 8\\text{H}^+ + 16\\text{ATP} \\to 2\\text{NH}_3 + \\text{H}_2 + 16\\text{ADP} + 16\\text{P}_i$.')}
${ex('5. NEET 2018 — Absorbed Form of Iron', 'In which of the following forms is iron absorbed by plants?', '<strong>Ferric ($\\text{Fe}^{3+}$)</strong> — NOT ferrous ($\\text{Fe}^{2+}$).')}
${ex('6. NEET 2017 &amp; 2018 — Mg &amp; K Roles', '(a) Element maintaining turgor in cells? (b) Main constituent of chlorophyll ring &amp; maintains ribosome structure?', '(a) <strong>Potassium ($\\text{K}^+$)</strong> maintains cell turgidity and controls stomatal opening/closing. (b) <strong>Magnesium ($\\text{Mg}^{2+}$)</strong> forms the central atom of the chlorophyll ring and maintains ribosome structure.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Recall the 9 macros (C, H, O, N, P, K, Ca, Mg, S) and 8 micros (Fe, Mn, Cu, Mo, Zn, B, Cl, Ni).',
  'Remember: Fe is absorbed as <strong>Fe³⁺</strong>; Mn toxicity causes <strong>brown spots + chlorotic veins</strong> and induces Fe, Mg, Ca deficiency.',
  'Chlorosis = <strong>N, K, Mg, S, Fe, Mn, Zn, Mo</strong>; Necrosis = <strong>Ca, Mg, Cu, K</strong>; Delayed flowering = <strong>N, S, Mo</strong>.',
  'Mobile (old leaves first) = N, P, K, Mg; Immobile (young leaves first) = Ca, S.',
  '<em>Nitrosomonas/Nitrococcus</em>: NH₃ → NO₂⁻; <em>Nitrobacter</em>: NO₂⁻ → NO₃⁻; <em>Pseudomonas/Thiobacillus</em>: denitrification.',
  'Nitrogenase (Mo-Fe protein) needs <strong>16 ATP per N₂</strong> (8 ATP per NH₃) and yields <strong>2NH₃ + H₂</strong>; protected by pink <strong>leghaemoglobin</strong>.',
])}
{{CTA}}`
