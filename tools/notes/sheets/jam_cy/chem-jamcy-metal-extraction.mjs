import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete revision of metallurgical extraction: ores & concentration, calcination vs roasting, Ellingham diagram thermodynamics, blast furnace (Fe), Hall-Héroult (Al), self-reduction, and refining (Mond, van Arkel, zone refining).',
  refs: ['NCERT Class XII Ch. 6 (General Principles and Processes of Isolation of Elements)', 'J. D. Lee Concise Inorganic Chemistry', 'IIT JAM Chemistry PYQs (2016–2026)'],
  scope: 'Ores & minerals, froth flotation/magnetic/leaching, roasting vs calcination, Ellingham diagram (slope, intersections, kinks, reducing agents), blast furnace (Fe), self-reduction (Cu, Pb, Hg), Hall-Héroult (Al), Mond/van Arkel/zone refining',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '5 tagged (2 MCQ, 3 MSQ)'],
  ['Weightage', 'High-yield Inorganic (MSQ heavy)'],
  ['Core Focus', 'Ellingham, froth flotation, Hall-Héroult, self-reduction, refining'],
  ['Top Traps', 'MSQ partial pairs, fluorspar/cryolite roles, slope sign of ΔG° vs T'],
])}

${MAP('Big-Picture Metallurgy Concept Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="me-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="28" width="112" height="58" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="64" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">1. Ore &amp; Gangue</text>
  <text x="64" y="67" text-anchor="middle" font-size="9.5" fill="#4338ca">Oxides, Sulfides,</text>
  <text x="64" y="79" text-anchor="middle" font-size="9.5" fill="#4338ca">Carbonates, Halides</text>

  <line x1="120" y1="57" x2="144" y2="57" stroke="#475569" stroke-width="1.5" marker-end="url(#me-map-arr)"/>

  <rect x="148" y="28" width="118" height="58" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="207" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">2. Concentration</text>
  <text x="207" y="67" text-anchor="middle" font-size="9.5" fill="#0e7490">Froth Flotation</text>
  <text x="207" y="79" text-anchor="middle" font-size="9.5" fill="#0e7490">Magnetic / Leaching</text>

  <line x1="266" y1="57" x2="290" y2="57" stroke="#475569" stroke-width="1.5" marker-end="url(#me-map-arr)"/>

  <rect x="294" y="28" width="114" height="58" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="351" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">3. To Oxide</text>
  <text x="351" y="67" text-anchor="middle" font-size="9.5" fill="#b45309">Roasting (O₂)</text>
  <text x="351" y="79" text-anchor="middle" font-size="9.5" fill="#b45309">Calcination (Δ, no O₂)</text>

  <line x1="408" y1="57" x2="432" y2="57" stroke="#475569" stroke-width="1.5" marker-end="url(#me-map-arr)"/>

  <rect x="436" y="28" width="114" height="58" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="493" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">4. Reduction</text>
  <text x="493" y="67" text-anchor="middle" font-size="9.5" fill="#b91c1c">Ellingham / Blast</text>
  <text x="493" y="79" text-anchor="middle" font-size="9.5" fill="#b91c1c">Self / Hall-Héroult</text>

  <line x1="550" y1="57" x2="572" y2="57" stroke="#475569" stroke-width="1.5" marker-end="url(#me-map-arr)"/>

  <rect x="576" y="28" width="96" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="624" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">5. Refining</text>
  <text x="624" y="67" text-anchor="middle" font-size="9.5" fill="#15803d">Mond / van Arkel</text>
  <text x="624" y="79" text-anchor="middle" font-size="9.5" fill="#15803d">Zone / Electrolytic</text>

  <rect x="148" y="106" width="398" height="36" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="347" y="122" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Thermodynamic Backbone: ΔG° = ΔH° − TΔS° (Ellingham Diagram)</text>
  <text x="347" y="135" text-anchor="middle" font-size="9" fill="#64748b">Reduction is feasible when ΔG°(coupled) &lt; 0  |  Lower curve reduces upper curve</text>
</svg>`, 'End-to-end metallurgical extraction sequence from ore dressing to ultrapure metal.')}

<h3 data-sec="Minerals, Ores & Occurrence">1. Minerals, Ores &amp; Occurrence</h3>
${DEF('Mineral vs Ore', 'A <b>mineral</b> is a naturally occurring chemical substance in the Earth’s crust obtained by mining. An <b>ore</b> is a mineral from which the metal can be extracted <i>economically and profitably</i>. <b>Gangue (matrix)</b> is the unwanted rocky/earthy impurity (e.g., $\\mathrm{SiO}_2$) associated with the ore.')}
${key('Every ore is a mineral, but every mineral is <b>not</b> an ore. For example, clay and bauxite are both minerals of aluminium, but only bauxite is its ore.')}
${T(
  ['Metal', 'Principal Ore(s)', 'Formula / Type', 'Key Extraction Method'],
  [
    ['<b>Aluminium (Al)</b>', 'Bauxite', '$\\mathrm{AlO}_x(\\mathrm{OH})_{3-2x}$ (Hydrated oxide)', 'Bayer leaching + Hall–Héroult electrolysis'],
    ['<b>Iron (Fe)</b>', 'Haematite, Magnetite, Siderite', '$\\mathrm{Fe}_2\\mathrm{O}_3$, $\\mathrm{Fe}_3\\mathrm{O}_4$, $\\mathrm{FeCO}_3$', 'Blast furnace reduction (CO / C)'],
    ['<b>Copper (Cu)</b>', 'Copper pyrites, Malachite, Cuprite, Copper glance', '$\\mathrm{CuFeS}_2$, $\\mathrm{CuCO}_3\\!\\cdot\\!\\mathrm{Cu(OH)}_2$, $\\mathrm{Cu}_2\\mathrm{O}$, $\\mathrm{Cu}_2\\mathrm{S}$', 'Froth flotation + Roasting + Self-reduction'],
    ['<b>Zinc (Zn)</b>', 'Zinc blende, Calamine, Zincite', '$\\mathrm{ZnS}$, $\\mathrm{ZnCO}_3$, $\\mathrm{ZnO}$', 'Roasting + Coke reduction (vertical retort)'],
    ['<b>Lead (Pb)</b>', 'Galena, Cerussite', '$\\mathrm{PbS}$, $\\mathrm{PbCO}_3$', 'Froth flotation + Self-reduction / Carbon reduction'],
    ['<b>Mercury (Hg)</b>', 'Cinnabar', '$\\mathrm{HgS}$', 'Roasting / Self-reduction (direct to Hg)'],
    ['<b>Silver (Ag)</b>', 'Argentite (Silver glance)', '$\\mathrm{Ag}_2\\mathrm{S}$', 'MacArthur–Forrest cyanide leaching + Zn displacement'],
    ['<b>Gold (Au)</b>', 'Native state / Quartz veins', '$\\mathrm{Au}$', 'Cyanide leaching ($\\mathrm{NaCN/KCN + O_2}$) + Zn'],
    ['<b>Tin (Sn)</b>', 'Cassiterite (Tin stone)', '$\\mathrm{SnO}_2$', 'Gravity washing + Magnetic (removes wolframite)'],
    ['<b>Titanium (Ti)</b>', 'Rutile, Ilmenite', '$\\mathrm{TiO}_2$, $\\mathrm{FeTiO}_3$', 'Kroll process ($\\mathrm{TiCl}_4$ + Mg) + van Arkel'],
  ]
)}

<h3 data-sec="Concentration of Ores">2. Concentration (Benefaction) of Ores</h3>
${C('Before chemical conversion, gangue must be removed based on differences in <b>physical or chemical properties</b> between ore and matrix.')}

${MAP('Concentration & Ore-Dressing Schematic', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="10" y="14" width="210" height="148" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="115" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Froth Flotation Cell (Sulfide Ores)</text>
  <rect x="35" y="72" width="160" height="72" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.2"/>
  <ellipse cx="115" cy="72" rx="80" ry="11" fill="#bae6fd" stroke="#0284c7"/>
  <circle cx="70" cy="67" r="6" fill="#fff" stroke="#0284c7"/>
  <circle cx="95" cy="64" r="7" fill="#fff" stroke="#0284c7"/>
  <circle cx="122" cy="66" r="6" fill="#fff" stroke="#0284c7"/>
  <circle cx="148" cy="63" r="7" fill="#fff" stroke="#0284c7"/>
  <line x1="115" y1="42" x2="115" y2="128" stroke="#334155" stroke-width="2.5"/>
  <rect x="95" y="124" width="40" height="7" rx="3" fill="#334155"/>
  <text x="115" y="54" text-anchor="middle" font-size="8.5" fill="#0f172a">Compressed air + Froth (Ore)</text>
  <text x="115" y="106" text-anchor="middle" font-size="8.5" fill="#0369a1">Water + Collector + Frother</text>
  <circle cx="62" cy="138" r="3" fill="#78716c"/><circle cx="76" cy="139" r="3.5" fill="#78716c"/>
  <circle cx="152" cy="137" r="3" fill="#78716c"/><circle cx="166" cy="139" r="3.5" fill="#78716c"/>
  <text x="115" y="155" text-anchor="middle" font-size="8" fill="#57534e">Gangue settles at bottom</text>

  <rect x="236" y="14" width="210" height="148" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="341" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Magnetic Separation</text>
  <circle cx="280" cy="84" r="18" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <circle cx="398" cy="84" r="18" fill="#fce7f3" stroke="#be185d" stroke-width="2"/>
  <text x="398" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9d174d">MAG</text>
  <line x1="280" y1="66" x2="398" y2="66" stroke="#334155" stroke-width="2"/>
  <line x1="280" y1="102" x2="398" y2="102" stroke="#334155" stroke-width="2"/>
  <text x="339" y="57" text-anchor="middle" font-size="8.5" fill="#334155">Conveyor Belt (Crushed Ore)</text>
  <rect x="355" y="128" width="42" height="22" rx="3" fill="#fbcfe8" stroke="#be185d"/>
  <text x="376" y="142" text-anchor="middle" font-size="7.5" fill="#831843">Magnetic</text>
  <rect x="403" y="128" width="36" height="22" rx="3" fill="#e2e8f0" stroke="#64748b"/>
  <text x="421" y="142" text-anchor="middle" font-size="7.5" fill="#334155">Non-mag</text>
  <line x1="406" y1="101" x2="421" y2="128" stroke="#64748b" stroke-dasharray="3 2"/>
  <line x1="392" y1="101" x2="376" y2="128" stroke="#be185d" stroke-dasharray="3 2"/>

  <rect x="462" y="14" width="208" height="148" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="566" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Chemical Leaching</text>
  <rect x="480" y="50" width="172" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="566" y="68" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Bayer’s Process (Al₂O₃)</text>
  <text x="566" y="83" text-anchor="middle" font-size="8.5" fill="#15803d">Bauxite + NaOH → Na[Al(OH)₄]</text>
  <rect x="480" y="106" width="172" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="566" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Cyanide Process (Ag, Au)</text>
  <text x="566" y="139" text-anchor="middle" font-size="8.5" fill="#15803d">M + CN⁻ + O₂ → [M(CN)₂]⁻ → +Zn</text>
</svg>`, 'Three high-yield ore concentration methods tested in IIT JAM CY.')}

${bento(
  span(6, F('Froth Flotation Collectors', '\\text{Pine oil, fatty acids, xanthates}', 'Make sulfide ore hydrophobic (non-wettable by water).')),
  span(6, F('Froth Stabilizers', '\\text{Cresols, aniline}', 'Stabilize the froth so ore bubbles do not burst quickly.'))
)}
${bento(
  span(6, F('Depressant (ZnS vs PbS)', '\\mathrm{NaCN} + \\mathrm{ZnS} \\to \\mathrm{Na}_2[\\mathrm{Zn(CN)}_4]', 'Selectively prevents ZnS from frothing while PbS floats.')),
  span(6, F('Hydraulic Washing', '\\text{Density difference (oxide ores)}', 'Also called levigation; removes lighter siliceous gangue.'))
)}
${NCERT('Sulfide ores are concentrated by <b>froth flotation</b> (JAM CY 2025 Q03). Preferential wetting of sulfide particles by oil and gangue by water is the governing principle.')}
${trap('<b>NaCN is a depressant</b> in froth flotation of PbS + ZnS mixtures, NOT a collector. It forms a soluble complex with ZnS, keeping it in the aqueous pulp while PbS rises with the froth.')}

<h3 data-sec="Conversion to Oxide: Calcination vs Roasting">3. Conversion to Oxide: Calcination vs Roasting</h3>
${C('Metal oxides are easier to reduce than carbonates or sulfides because $\\Delta G_f^\\circ$ of $\\mathrm{SO}_2$/$\\mathrm{CO}_2$ makes oxide reduction thermodynamically favorable in the Ellingham diagram.')}
${VS(
  ['Calcination', 'Heating concentrated ore <b>below its melting point</b> in the <b>absence or limited supply of air</b>.', 'Used for <b>hydrated oxides &amp; carbonates</b>.', '$\\mathrm{Fe}_2\\mathrm{O}_3\\!\\cdot\\!x\\mathrm{H}_2\\mathrm{O} \\xrightarrow{\\Delta} \\mathrm{Fe}_2\\mathrm{O}_3 + x\\mathrm{H}_2\\mathrm{O}$<br>$\\mathrm{CaCO}_3 \\xrightarrow{\\Delta} \\mathrm{CaO} + \\mathrm{CO}_2\\uparrow$<br>$\\mathrm{ZnCO}_3 \\xrightarrow{\\Delta} \\mathrm{ZnO} + \\mathrm{CO}_2\\uparrow$'],
  ['Roasting', 'Heating concentrated ore <b>below its melting point</b> in a <b>regular supply of excess air ($\\mathrm{O}_2$)</b>.', 'Used for <b>sulfide ores</b>.', '$2\\mathrm{ZnS} + 3\\mathrm{O}_2 \\xrightarrow{\\Delta} 2\\mathrm{ZnO} + 2\\mathrm{SO}_2\\uparrow$<br>$2\\mathrm{PbS} + 3\\mathrm{O}_2 \\xrightarrow{\\Delta} 2\\mathrm{PbO} + 2\\mathrm{SO}_2\\uparrow$<br>$2\\mathrm{Cu}_2\\mathrm{S} + 3\\mathrm{O}_2 \\xrightarrow{\\Delta} 2\\mathrm{Cu}_2\\mathrm{O} + 2\\mathrm{SO}_2\\uparrow$']
)}
${key('Volatile impurities ($\\mathrm{As, S, P}$) are removed as oxides during roasting, and the ore becomes porous for easier subsequent reduction.')}

<h3 data-sec="Thermodynamic Principles & Ellingham Diagram">4. Thermodynamic Principles &amp; Ellingham Diagram</h3>
${DEF('Ellingham Diagram', 'A graphical plot of <b>standard Gibbs energy of formation ($\\Delta G^\\circ$) vs absolute temperature ($T$)</b> for the formation of oxides (or sulfides/halides) per <b>1 mole of $\\mathrm{O}_2$</b> consumed: $\\frac{2}{y}\\mathrm{M} + \\mathrm{O}_2 \\to \\frac{2}{y}\\mathrm{M}_x\\mathrm{O}_y$.')}

${bento(
  span(6, F('Gibbs–Helmholtz Relation', '\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ', 'Straight line: intercept = ΔH°, slope = −ΔS°.')),
  span(6, F('Sign of Slope for Metal Oxides', '\\text{Slope} = -\\Delta S^\\circ > 0', 'O₂(g) is consumed ⇒ ΔS° &lt; 0 ⇒ upward line.'))
)}

${MAP('Ellingham Diagram for Oxide Formation (per mol O₂)', `<svg viewBox="0 0 680 235" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="65" y="18" width="540" height="175" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="65" y1="18" x2="65" y2="193" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="65" y1="193" x2="605" y2="193" stroke="#0f172a" stroke-width="1.5"/>

  <text x="58" y="30" text-anchor="end" font-size="9" fill="#334155">0</text>
  <text x="58" y="70" text-anchor="end" font-size="9" fill="#334155">−200</text>
  <text x="58" y="110" text-anchor="end" font-size="9" fill="#334155">−400</text>
  <text x="58" y="150" text-anchor="end" font-size="9" fill="#334155">−600</text>
  <text x="58" y="190" text-anchor="end" font-size="9" fill="#334155">−800</text>
  <text x="18" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a" transform="rotate(-90 18 108)">ΔG° (kJ / mol O₂)</text>

  <text x="65" y="208" text-anchor="middle" font-size="9" fill="#334155">273</text>
  <text x="200" y="208" text-anchor="middle" font-size="9" fill="#334155">673</text>
  <text x="335" y="208" text-anchor="middle" font-size="9" fill="#334155">1073</text>
  <text x="470" y="208" text-anchor="middle" font-size="9" fill="#334155">1473</text>
  <text x="605" y="208" text-anchor="middle" font-size="9" fill="#334155">1873</text>
  <text x="335" y="226" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Temperature T (K)</text>

  <line x1="65" y1="62" x2="540" y2="26" stroke="#dc2626" stroke-width="2"/>
  <text x="546" y="30" font-size="9" font-weight="700" fill="#dc2626">2CO + O₂ → 2CO₂</text>

  <line x1="65" y1="100" x2="590" y2="48" stroke="#ea580c" stroke-width="2"/>
  <text x="594" y="51" font-size="8.5" font-weight="700" fill="#ea580c">2Fe + O₂ → 2FeO</text>

  <line x1="65" y1="114" x2="590" y2="112" stroke="#0891b2" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="594" y="115" font-size="8.5" font-weight="700" fill="#0891b2">C + O₂ → CO₂ (flat)</text>

  <line x1="65" y1="78" x2="590" y2="152" stroke="#1d4ed8" stroke-width="2.2"/>
  <text x="594" y="155" font-size="8.5" font-weight="700" fill="#1d4ed8">2C + O₂ → 2CO</text>

  <line x1="65" y1="158" x2="420" y2="128" stroke="#16a34a" stroke-width="2"/>
  <line x1="420" y1="128" x2="545" y2="100" stroke="#16a34a" stroke-width="2"/>
  <circle cx="420" cy="128" r="3" fill="#16a34a"/>
  <text x="415" y="142" text-anchor="middle" font-size="8" fill="#15803d">kink (b.p.)</text>
  <text x="549" y="102" font-size="8.5" font-weight="700" fill="#15803d">2Mg + O₂ → 2MgO</text>

  <circle cx="315" cy="96" r="4.5" fill="#7c3aed" stroke="#fff" stroke-width="1"/>
  <text x="315" y="86" text-anchor="middle" font-size="8.5" font-weight="700" fill="#6d28d9">~983 K (C/CO₂ = C/CO)</text>
</svg>`, 'At any temperature, the species on the lower line can reduce the oxide on the upper line (net ΔG° &lt; 0).')}

${T(
  ['Reaction Line', 'Change in Gas Moles ($\\Delta n_g$)', 'Entropy Change ($\\Delta S^\\circ$)', 'Slope ($-\\Delta S^\\circ$)'],
  [
    ['$2\\mathrm{M(s)} + \\mathrm{O}_2\\mathrm{(g)} \\to 2\\mathrm{MO(s)}$', '$-1$', 'Negative ($< 0$)', '<b>Positive (upward)</b>'],
    ['$\\mathrm{C(s)} + \\mathrm{O}_2\\mathrm{(g)} \\to \\mathrm{CO}_2\\mathrm{(g)}$', '$0$', '$\approx 0$', '<b>Nearly zero (horizontal)</b>'],
    ['$2\\mathrm{C(s)} + \\mathrm{O}_2\\mathrm{(g)} \\to 2\\mathrm{CO(g)}$', '$+1$', 'Positive ($> 0$)', '<b>Negative (downward)</b>'],
    ['$2\\mathrm{CO(g)} + \\mathrm{O}_2\\mathrm{(g)} \\to 2\\mathrm{CO}_2\\mathrm{(g)}$', '$-1$', 'Negative ($< 0$)', '<b>Positive (upward)</b>'],
  ]
)}
${key('<b>Rule of Intersections:</b> Below ~983 K, $\\mathrm{CO}$ is a better reducing agent than $\\mathrm{C}$ (for $\\mathrm{Fe}_2\\mathrm{O}_3$). Above ~983 K, the $2\\mathrm{C} + \\mathrm{O}_2 \\to 2\\mathrm{CO}$ line drops steeply below the $\\mathrm{CO}/\\mathrm{CO}_2$ and $\\mathrm{Fe}/\\mathrm{FeO}$ lines, making <b>coke (C)</b> the better reducing agent at high $T$.')}
${trap('<b>Limitations of Ellingham diagram:</b> (1) It gives only thermodynamic <i>feasibility</i>, NOT reaction <i>kinetics</i> (rate). (2) It assumes equilibrium with pure solids/liquids at $1$ bar ($a=1$), ignoring solid solutions or alloying.')}

<h3 data-sec="Reduction to Crude Metal & Blast Furnace">5. Reduction to Crude Metal &amp; Blast Furnace (Fe)</h3>
${bento(
  span(6, F('Self-Reduction (Cu, Pb, Hg)', '\\mathrm{Cu}_2\\mathrm{S} + 2\\mathrm{Cu}_2\\mathrm{O} \\xrightarrow{\\Delta} 6\\mathrm{Cu} + \\mathrm{SO}_2', 'No external reducing agent; sulfide reduces its own oxide.')),
  span(6, F('Thermite (Aluminothermy)', '\\mathrm{Fe}_2\\mathrm{O}_3 + 2\\mathrm{Al} \\to 2\\mathrm{Fe} + \\mathrm{Al}_2\\mathrm{O}_3', 'Used for high-melting oxides of Cr, Mn, and welding.'))
)}

${MAP('Blast Furnace Temperature Zones (Iron Extraction)', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <polygon points="210,16 330,16 365,120 340,170 200,170 175,120" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
  <rect x="195" y="16" width="150" height="36" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>
  <rect x="186" y="52" width="168" height="38" fill="#fef9c3" stroke="#ca8a04" stroke-width="1"/>
  <rect x="176" y="90" width="188" height="40" fill="#fed7aa" stroke="#ea580c" stroke-width="1"/>
  <rect x="195" y="130" width="150" height="40" fill="#fecaca" stroke="#dc2626" stroke-width="1"/>

  <text x="270" y="38" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">500–800 K (Top)</text>
  <text x="270" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">900–1200 K (Middle)</text>
  <text x="270" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">1200–1500 K (Lower)</text>
  <text x="270" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">~2170 K (Hearth)</text>

  <text x="380" y="32" font-size="9" font-weight="600" fill="#0f172a">3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂</text>
  <text x="380" y="45" font-size="9" fill="#334155">Fe₃O₄ + 4CO → 3Fe + 4CO₂</text>

  <text x="380" y="68" font-size="9" font-weight="600" fill="#0f172a">CaCO₃ → CaO + CO₂ (flux)</text>
  <text x="380" y="81" font-size="9" fill="#334155">FeO + CO → Fe + CO₂</text>

  <text x="380" y="108" font-size="9" font-weight="600" fill="#0f172a">CaO + SiO₂ → CaSiO₃ (slag)</text>
  <text x="380" y="121" font-size="9" fill="#334155">FeO + C → Fe + CO (direct red.)</text>

  <text x="380" y="148" font-size="9" font-weight="600" fill="#0f172a">C + O₂ → CO₂ (exothermic)</text>
  <text x="380" y="161" font-size="9" fill="#334155">Pig iron (~4% C) tapped below slag</text>

  <text x="155" y="38" text-anchor="end" font-size="9" fill="#334155">Charge: Fe₂O₃</text>
  <text x="155" y="50" text-anchor="end" font-size="9" fill="#334155">+ Coke + CaCO₃</text>
  <text x="155" y="150" text-anchor="end" font-size="9" fill="#dc2626" font-weight="600">Hot air blast →</text>
</svg>`, 'Pig iron (~4% C) → Cast iron (~3% C, brittle) → Wrought iron (purest commercial Fe, ~0.2% C).')}

<h3 data-sec="Electrochemical Reduction: Hall–Héroult Process">6. Electrochemical Reduction: Hall–Héroult Process (Al)</h3>
${C('Pure $\\mathrm{Al}_2\\mathrm{O}_3$ (alumina) has a very high melting point (~2323 K) and is a poor electrical conductor. Therefore, it is dissolved in molten <b>cryolite ($\\mathrm{Na}_3\\mathrm{AlF}_6$)</b> and <b>fluorspar ($\\mathrm{CaF}_2$)</b> and electrolyzed at ~1173–1223 K.')}

${MAP('Hall–Héroult Electrolytic Cell for Aluminium', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="130" y="36" width="320" height="102" rx="6" fill="#fef2f2" stroke="#991b1b" stroke-width="2.5"/>
  <rect x="142" y="48" width="296" height="58" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <rect x="142" y="106" width="296" height="22" fill="#94a3b8" stroke="#475569"/>

  <rect x="195" y="14" width="22" height="62" fill="#1e293b"/>
  <rect x="279" y="14" width="22" height="62" fill="#1e293b"/>
  <rect x="363" y="14" width="22" height="62" fill="#1e293b"/>
  <line x1="185" y1="14" x2="395" y2="14" stroke="#0f172a" stroke-width="3"/>

  <text x="290" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Molten Al₂O₃ + Na₃AlF₆ + CaF₂ (~1200 K)</text>
  <text x="290" y="121" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Molten Aluminium (Al) — tapped out</text>
  <text x="120" y="22" text-anchor="end" font-size="9" font-weight="700" fill="#0f172a">Graphite Anodes (+)</text>
  <text x="120" y="122" text-anchor="end" font-size="9" font-weight="700" fill="#991b1b">Carbon-lined</text>
  <text x="120" y="134" text-anchor="end" font-size="9" font-weight="700" fill="#991b1b">Cathode (−)</text>

  <text x="466" y="60" font-size="9" font-weight="700" fill="#1e293b">Anode: C + O²⁻ → CO + 2e⁻</text>
  <text x="466" y="75" font-size="9" fill="#334155">C + 2O²⁻ → CO₂ + 4e⁻</text>
  <text x="466" y="102" font-size="9" font-weight="700" fill="#991b1b">Cathode: Al³⁺ + 3e⁻ → Al(l)</text>
  <text x="466" y="124" font-size="8.5" fill="#475569">~0.5 kg C burned per kg Al</text>
</svg>`, 'Overall reaction: 2Al₂O₃ + 3C → 4Al + 3CO₂. Graphite anodes must be periodically replaced.')}

${key('<b>Role of Cryolite ($\\mathrm{Na}_3\\mathrm{AlF}_6$) &amp; Fluorspar ($\\mathrm{CaF}_2$) (JAM CY 2023 Q38 MSQ):</b> Both (1) <b>lower the melting point</b> of the electrolytic bath and (2) <b>increase the electrical conductivity</b> of molten alumina.')}

<h3 data-sec="Refining (Purification) of Metals">7. Refining (Purification) of Metals</h3>
${MAP('Refining Method Selection Chart', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="8" y="14" width="124" height="96" rx="7" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="70" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">Distillation /</text>
  <text x="70" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">Liquation</text>
  <text x="70" y="69" text-anchor="middle" font-size="8.5" fill="#4338ca">Low b.p.: Zn, Hg</text>
  <text x="70" y="84" text-anchor="middle" font-size="8.5" fill="#4338ca">Low m.p.: Sn, Pb, Bi</text>
  <text x="70" y="99" text-anchor="middle" font-size="8" fill="#6366f1">(Physical)</text>

  <rect x="142" y="14" width="128" height="96" rx="7" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="206" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#164e63">Electrolytic</text>
  <text x="206" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#164e63">Refining</text>
  <text x="206" y="69" text-anchor="middle" font-size="8.5" fill="#0e7490">Cu, Zn, Ag, Au</text>
  <text x="206" y="84" text-anchor="middle" font-size="8.5" fill="#0e7490">Anode mud: Ag, Au, Pt</text>
  <text x="206" y="99" text-anchor="middle" font-size="8" fill="#0891b2">(Impure = anode)</text>

  <rect x="280" y="14" width="124" height="96" rx="7" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="342" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Zone Refining</text>
  <text x="342" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">(Semiconductors)</text>
  <text x="342" y="69" text-anchor="middle" font-size="8.5" fill="#b45309">Si, Ge, B, Ga, In</text>
  <text x="342" y="84" text-anchor="middle" font-size="8.5" fill="#b45309">Impurities more</text>
  <text x="342" y="99" text-anchor="middle" font-size="8" fill="#d97706">soluble in melt</text>

  <rect x="414" y="14" width="126" height="96" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="477" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">Mond Process</text>
  <text x="477" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">(Vapour Phase)</text>
  <text x="477" y="69" text-anchor="middle" font-size="8.5" fill="#b91c1c">Nickel (Ni)</text>
  <text x="477" y="84" text-anchor="middle" font-size="8.5" fill="#b91c1c">330–350 K: Ni(CO)₄</text>
  <text x="477" y="99" text-anchor="middle" font-size="8" fill="#dc2626">450–470 K: pure Ni</text>

  <rect x="550" y="14" width="122" height="96" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="611" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">van Arkel–de Boer</text>
  <text x="611" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">(Vapour Phase)</text>
  <text x="611" y="69" text-anchor="middle" font-size="8.5" fill="#15803d">Ti, Zr, Hf</text>
  <text x="611" y="84" text-anchor="middle" font-size="8.5" fill="#15803d">I₂ → MI₄(g)</text>
  <text x="611" y="99" text-anchor="middle" font-size="8" fill="#16a34a">W filament ~1800 K</text>
</svg>`, 'High-yield refining techniques mapped to their target elements and chemical principles.')}

${bento(
  span(6, F('Mond Process (Ni)', '\\mathrm{Ni} + 4\\mathrm{CO} \\underset{450\\text{–}470\\text{ K}}{\\overset{330\\text{–}350\\text{ K}}{\\rightleftharpoons}} [\\mathrm{Ni(CO)}_4]', 'Volatile nickel tetracarbonyl decomposes to pure Ni.')),
  span(6, F('van Arkel Process (Zr, Ti)', '\\mathrm{Zr} + 2\\mathrm{I}_2 \\underset{1800\\text{ K (W)}}{\\overset{870\\text{ K}}{\\rightleftharpoons}} \\mathrm{ZrI}_4', 'Removes O and N impurities completely.'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Ellingham Diagram Definition [JAM CY 2026 Q05 · MCQ]',
  'Ellingham diagram is a plot of _____.',
  '<b>$\\Delta G^\\circ$ vs $T$</b> (standard Gibbs free energy of formation of oxides/sulfides per mole of $\\mathrm{O}_2$ against absolute temperature $T$). The slope of the straight line is $-\\Delta S^\\circ$, and the y-intercept is $\\Delta H^\\circ$.')}

${ex('2. Sulfide Ore Concentration [JAM CY 2025 Q03 · MCQ]',
  'Sulfide ores are concentrated by which method?',
  '<b>Froth flotation</b>. Collectors (pine oil, xanthates) make sulfide particles hydrophobic so they attach to air bubbles in the froth, while siliceous gangue remains wetted by water and settles down.')}

${ex('3. Extraction &amp; Refining Pairs [JAM CY 2024 Q38 · MSQ]',
  'Elements and their processes of extraction/purification are given: (A) Ni – Mond process, (B) Zr – van Arkel method, (C) Al – Blast furnace, (D) Cu – Zone refining. Select the correct pair(s).',
  '<b>Correct: (A) and (B).</b> Mond process refines Ni via $\\mathrm{Ni(CO)}_4$, and van Arkel refines Zr/Ti via $\\mathrm{MI}_4$. Al is extracted by Hall–Héroult (not blast furnace), and zone refining is for semiconductors (Si, Ge, Ga, In), not bulk Cu.')}

${ex('4. Role of Fluorspar in Hall–Héroult [JAM CY 2023 Q38 · MSQ]',
  'The role(s) of fluorspar ($\\mathrm{CaF}_2$) in the electrolytic reduction of $\\mathrm{Al}_2\\mathrm{O}_3$ is/are to: (A) lower the melting point, (B) increase electrical conductivity, (C) act as anode, (D) prevent oxidation of Al.',
  '<b>Correct: (A) and (B).</b> Both cryolite ($\\mathrm{Na}_3\\mathrm{AlF}_6$) and fluorspar ($\\mathrm{CaF}_2$) lower the fusion temperature of alumina (~2323 K → ~1200 K) and increase the conductivity of the molten electrolyte.')}

${ex('5. Self-Reduction / Air Reduction [JAM CY 2018 Q31 · MSQ]',
  'Which of the following metal(s) is/are extracted from its/their sulfide ore(s) by self-reduction / air reduction method?',
  '<b>Cu, Pb (and Hg).</b> Partial roasting converts part of the sulfide to oxide; on further heating in the absence of air, the remaining sulfide reduces the oxide: $\\mathrm{Cu}_2\\mathrm{S} + 2\\mathrm{Cu}_2\\mathrm{O} \\to 6\\mathrm{Cu} + \\mathrm{SO}_2$ and $\\mathrm{PbS} + 2\\mathrm{PbO} \\to 3\\mathrm{Pb} + \\mathrm{SO}_2$.')}

${ex('6. Ellingham Crossover Temperature (Classic Archetype)',
  'Why is CO a better reducing agent than C for $\\mathrm{Fe}_2\\mathrm{O}_3$ below ~983 K, whereas C becomes better above ~983 K?',
  'Below ~983 K, the $2\\mathrm{CO} + \\mathrm{O}_2 \\to 2\\mathrm{CO}_2$ line lies <b>below</b> both the $\\mathrm{Fe}/\\mathrm{FeO}$ and $2\\mathrm{C} + \\mathrm{O}_2 \\to 2\\mathrm{CO}$ lines, giving a more negative $\\Delta G^\\circ$. Above ~983 K, the downward-sloping $2\\mathrm{C} + \\mathrm{O}_2 \\to 2\\mathrm{CO}$ line crosses below both, making coke (C) the thermodynamically superior reducing agent.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Ellingham diagram plots <b>ΔG° vs T</b> (slope = −ΔS°; downward slope only for $2\\mathrm{C}+\\mathrm{O}_2\\to 2\\mathrm{CO}$).',
  'Sulfide ores → <b>Froth flotation</b> (NaCN is a depressant for ZnS in PbS+ZnS ore).',
  'Calcination = carbonates/hydrated oxides (no air); Roasting = sulfides (excess air).',
  'Self-reduction applies to <b>Cu, Pb, Hg</b> (no external reducing agent required).',
  'Hall–Héroult: cryolite ($\\mathrm{Na}_3\\mathrm{AlF}_6$) + fluorspar ($\\mathrm{CaF}_2$) lower m.p. and increase conductivity.',
  'Refining: <b>Mond → Ni</b> ($\\mathrm{Ni(CO)}_4$), <b>van Arkel → Ti, Zr, Hf</b> ($\\mathrm{MI}_4$), <b>Zone refining → Si, Ge, Ga, In, B</b>.',
])}
{{CTA}}`
