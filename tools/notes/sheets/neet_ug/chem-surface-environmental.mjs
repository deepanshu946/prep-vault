import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of Surface Chemistry & Environmental Chemistry: adsorption isotherms, industrial catalysis, colloids, Hardy–Schulze rule, smog, ozone depletion, acid rain, BOD, and green chemistry.',
  refs: ['NCERT Class XII Chemistry Ch. 5 (Surface Chemistry)', 'NCERT Class XI Chemistry Ch. 14 (Environmental Chemistry)', 'NEET UG PYQs (2017–2025)'],
  scope: 'Adsorption & physisorption vs chemisorption, Freundlich isotherm, catalysis & enzymes, colloids (types, micelles, preparation, purification, Tyndall, Brownian, charge, coagulation, emulsions), tropospheric & stratospheric pollution, smog, acid rain, ozone hole, BOD & eutrophication, green chemistry',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['PYQs (2017–25)', '12 MCQs (~1–2 per paper)'],
  ['Weightage', 'Colloids 42% · Pollution 42% · Adsorption/Catalysis 16%'],
  ['Top Focus', 'Sol charge, Hardy–Schulze, smog, ozone hole, catalysts'],
  ['Recurring Traps', 'Eutrophication definition, AgI sol sign, non-GHGs'],
])}

${MAP('Big-Picture Concept Map — Surface & Environmental Chemistry', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="se-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="8" width="200" height="34" rx="8" fill="#0f172a"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Surface &amp; Environmental</text>

  <line x1="270" y1="42" x2="105" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#se-arr)"/>
  <line x1="340" y1="42" x2="340" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#se-arr)"/>
  <line x1="410" y1="42" x2="575" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#se-arr)"/>

  <rect x="18" y="68" width="174" height="76" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="105" y="88" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">Adsorption &amp; Catalysis</text>
  <text x="105" y="106" text-anchor="middle" fill="#334155" font-size="10">Physisorption vs Chemisorption</text>
  <text x="105" y="121" text-anchor="middle" fill="#334155" font-size="10">Freundlich: x/m = kP^(1/n)</text>
  <text x="105" y="136" text-anchor="middle" fill="#334155" font-size="10">Zeolites, Enzymes, Industrial</text>

  <rect x="233" y="68" width="214" height="76" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="88" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">Colloids (5 PYQs)</text>
  <text x="340" y="106" text-anchor="middle" fill="#334155" font-size="10">8 Types · Micelles (CMC, Krafft)</text>
  <text x="340" y="121" text-anchor="middle" fill="#334155" font-size="10">Tyndall · Brownian · AgI Charge</text>
  <text x="340" y="136" text-anchor="middle" fill="#334155" font-size="10">Hardy–Schulze · Emulsions</text>

  <rect x="488" y="68" width="174" height="76" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="575" y="88" text-anchor="middle" fill="#c2410c" font-size="11.5" font-weight="700">Env. Pollution (5 PYQs)</text>
  <text x="575" y="106" text-anchor="middle" fill="#334155" font-size="10">GHG · Acid Rain · Smog</text>
  <text x="575" y="121" text-anchor="middle" fill="#334155" font-size="10">Ozone Hole (CFCs, PSCs)</text>
  <text x="575" y="136" text-anchor="middle" fill="#334155" font-size="10">BOD · Eutrophication · Green</text>
</svg>`, 'High-yield roadmap linking the three NEET UG subtopics directly to NCERT Chapters and PYQ frequency.')}

<h3 data-sec="Adsorption &amp; Freundlich Isotherm">1. Adsorption &amp; Freundlich Isotherm</h3>
${C('<strong>Adsorption</strong> is the accumulation of molecular species at the surface rather than in the bulk of a solid or liquid. Because surface particles have unbalanced residual attractive forces, adsorption is always accompanied by a decrease in surface energy: it is an <strong>exothermic</strong> process ($\\Delta H < 0$). Since adsorbed molecules lose freedom of movement, $\\Delta S < 0$. For spontaneity, $\\Delta G = \\Delta H - T\\Delta S < 0$, which requires $|\\Delta H| > |T\\Delta S|$. At equilibrium, $\\Delta G = 0$ and $\\Delta H = T\\Delta S$.')}

${VS('Physisorption vs Chemisorption', [
  ['Nature of forces', 'Weak van der Waals forces', 'Strong chemical bonds (covalent / ionic)'],
  ['Enthalpy ($\\Delta H_{\\text{ads}}$)', 'Low: $20\\text{–}40\\text{ kJ mol}^{-1}$', 'High: $80\\text{–}240\\text{ kJ mol}^{-1}$'],
  ['Specificity', 'Not specific (all gases adsorb)', 'Highly specific (requires bond formation)'],
  ['Reversibility', 'Reversible', 'Irreversible'],
  ['Effect of Temperature', 'Decreases continuously as $T$ increases', 'First increases (activation energy), then decreases'],
  ['Layer formation', 'Multimolecular layers at high $P$', 'Unimolecular (monolayer) only'],
  ['Activation Energy', 'No appreciable $E_a$ needed', 'High $E_a$ often required'],
])}

${bento(
  span(6, F('Freundlich Adsorption Isotherm', '$\\frac{x}{m} = k P^{1/n} \\quad (n > 1)$', 'Valid at moderate pressure; $k, n$ depend on gas and solid at fixed $T$.')),
  span(6, F('Logarithmic Linear Form', '$\\log\\left(\\frac{x}{m}\\right) = \\log k + \\frac{1}{n}\\log P$', 'Straight line: slope $= 1/n$ ($0 \\le 1/n \\le 1$), intercept $= \\log k$.')),
)}

<div class="fig"><svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Left plot: x/m vs P -->
  <text x="165" y="18" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Freundlich Isotherm: x/m vs Pressure (P)</text>
  <line x1="48" y1="152" x2="300" y2="152" stroke="#334155" stroke-width="1.5"/>
  <line x1="48" y1="152" x2="48" y2="30" stroke="#334155" stroke-width="1.5"/>
  <text x="174" y="172" text-anchor="middle" fill="#334155" font-size="10.5">Pressure (P)</text>
  <text x="20" y="92" text-anchor="middle" fill="#334155" font-size="10.5" transform="rotate(-90 20 92)">x/m</text>
  <!-- Curve T1 < T2 < T3 -->
  <path d="M 48 152 Q 80 65, 290 48" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <path d="M 48 152 Q 85 90, 290 74" fill="none" stroke="#16a34a" stroke-width="1.9" stroke-dasharray="5,3"/>
  <path d="M 48 152 Q 95 112, 290 100" fill="none" stroke="#ea580c" stroke-width="1.9" stroke-dasharray="2,3"/>
  <text x="255" y="42" fill="#1d4ed8" font-size="10" font-weight="700">T1 (low)</text>
  <text x="255" y="69" fill="#16a34a" font-size="10" font-weight="700">T2</text>
  <text x="255" y="95" fill="#ea580c" font-size="10" font-weight="700">T3 (high)</text>
  <line x1="215" y1="30" x2="215" y2="152" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="215" y="164" text-anchor="middle" fill="#64748b" font-size="9">Ps (saturation)</text>
  <text x="112" y="138" fill="#475569" font-size="9">Low P: x/m ∝ P^1</text>

  <!-- Right plot: log(x/m) vs log P -->
  <text x="515" y="18" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Linear Form: log(x/m) vs log P</text>
  <line x1="388" y1="152" x2="648" y2="152" stroke="#334155" stroke-width="1.5"/>
  <line x1="388" y1="152" x2="388" y2="30" stroke="#334155" stroke-width="1.5"/>
  <text x="518" y="172" text-anchor="middle" fill="#334155" font-size="10.5">log P</text>
  <text x="362" y="92" text-anchor="middle" fill="#334155" font-size="10.5" transform="rotate(-90 362 92)">log(x/m)</text>
  <line x1="388" y1="120" x2="615" y2="44" stroke="#7c3aed" stroke-width="2.3"/>
  <!-- Slope triangle -->
  <line x1="468" y1="93" x2="548" y2="93" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="548" y1="93" x2="548" y2="66" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="556" y="83" fill="#7c3aed" font-size="10" font-weight="700">slope = 1/n</text>
  <text x="415" y="124" fill="#0f172a" font-size="9.5" font-weight="600">intercept = log k</text>
</svg><div class="fig-cap"><strong>Figure 1.</strong> Freundlich isotherm at three temperatures ($T_1 &lt; T_2 &lt; T_3$) showing physical adsorption decreases with rising $T$, and its linear log–log plot with slope $1/n$ and intercept $\log k$.</div></div>

${NCERT('At very low pressure, $1/n = 1 \\Rightarrow x/m \\propto P$. At very high pressure (saturation pressure $P_s$), $1/n = 0 \\Rightarrow x/m = k$ (independent of pressure). For easily liquefiable gases (higher critical temperature $T_c$), physisorption is greater: $\\mathrm{SO_2 > NH_3 > HCl > CO_2 > CH_4 > N_2 > H_2}$.')}

${trap('<strong>Adsorption vs Absorption:</strong> Water vapour is <em>adsorbed</em> on silica gel (surface only) but <em>absorbed</em> by anhydrous $\\mathrm{CaCl_2}$ (enters the bulk). When both occur together, it is called <strong>sorption</strong>.')}

<h3 data-sec="Catalysis &amp; Enzymes">2. Catalysis &amp; Enzymes</h3>
${C('A <strong>catalyst</strong> increases reaction rate by providing an alternative pathway with lower activation energy ($E_a$) without changing $\\Delta G$, $\\Delta H$, or the equilibrium constant $K$. <strong>Homogeneous catalysis</strong>: reactants and catalyst are in the same phase (e.g., $\\mathrm{NO(g)}$ in lead chamber process for $\\mathrm{SO_2}$ oxidation, $\\mathrm{H^+(aq)}$ in ester hydrolysis). <strong>Heterogeneous catalysis</strong>: reactants and catalyst are in different phases (e.g., $\\mathrm{Fe(s)}$ in Haber process, $\\mathrm{Pt(s)}$ in Ostwald process, $\\mathrm{V_2O_5(s)}$ in Contact process).')}

${T('High-Yield Industrial Catalysts (PYQ Favourite — NEET 2025)', ['Process / Reaction', 'Catalyst', 'Phase / Type'], [
  ['Haber process ($\\mathrm{N_2 + 3H_2 \\rightleftharpoons 2NH_3}$)', 'Finely divided $\\mathrm{Fe}$ + $\\mathrm{Mo}$ promoter', 'Heterogeneous (s/g)'],
  ['Ostwald process ($\\mathrm{NH_3 \\to NO}$)', '$\\mathrm{Pt/Rh}$ gauze', 'Heterogeneous (s/g)'],
  ['Contact process ($\\mathrm{2SO_2 + O_2 \\to 2SO_3}$)', '$\\mathrm{V_2O_5}$ (or platinised asbestos)', 'Heterogeneous (s/g)'],
  ['Wacker oxidation ($\\mathrm{C_2H_4 \\to CH_3CHO}$)', '$\\mathrm{PdCl_2}$ / $\\mathrm{CuCl_2}$', 'Homogeneous / Redox'],
  ['Wilkinson catalyst (hydrogenation)', '$\\mathrm{[(PPh_3)_3RhCl]}$', 'Homogeneous'],
  ['Ziegler–Natta (polyethene)', '$\\mathrm{TiCl_4 + Al(CH_3)_3}$', 'Coordination'],
  ['Methanol to gasoline', 'ZSM-5 (zeolite)', 'Shape-selective'],
])}

${DEF('Shape-Selective Catalysis (Zeolites)', 'Microporous aluminosilicates with honeycomb structures (general formula $\\mathrm{M_{x/n}[(AlO_2)_x(SiO_2)_y]\\cdot mH_2O}$). Activity depends on pore size ($260\\text{–}740\\text{ pm}$) and size/shape of reactant and product molecules. <strong>ZSM-5</strong> converts alcohols directly into gasoline by dehydration.')}

${key('<strong>Enzyme Catalysis:</strong> Enzymes are highly specific, highly efficient biological catalysts (optimum $T = 298\\text{–}310\\text{ K}$, optimum $\\mathrm{pH} = 5\\text{–}7$). Mechanism follows two steps: $\\mathrm{E + S \\rightleftharpoons ES^* \\to E + P}$ (activated complex breaks to release product and regenerate enzyme). Examples: invertase (sucrose $\\to$ glucose + fructose), zymase (glucose $\\to$ ethanol + $\\mathrm{CO_2}$), urease (urea $\\to \\mathrm{NH_3 + CO_2}$).')}

<h3 data-sec="Colloids: Classification &amp; Micelles">3. Colloids: Classification &amp; Micelles</h3>
${C('A <strong>colloid</strong> is a heterogeneous system in which one substance (dispersed phase) is dispersed as very fine particles (diameter $1\\text{ nm}$ to $1000\\text{ nm}$, i.e., $10\\text{–}10^4\\text{ \\AA}$) in another substance (dispersion medium). True solutions have particles $<1\\text{ nm}$; suspensions have particles $>1000\\text{ nm}$.')}

${T('Eight Types of Colloidal Systems', ['Dispersed Phase', 'Dispersion Medium', 'Type of Colloid', 'Classic Examples'], [
  ['Solid', 'Solid', 'Solid sol', 'Coloured glasses, gemstones'],
  ['Solid', 'Liquid', 'Sol', 'Paints, cell fluids, gold sol'],
  ['Solid', 'Gas', 'Aerosol', 'Smoke, dust'],
  ['Liquid', 'Solid', 'Gel', 'Cheese, butter, jellies'],
  ['Liquid', 'Liquid', 'Emulsion', 'Milk, hair cream, cod liver oil'],
  ['Liquid', 'Gas', 'Aerosol', 'Fog, mist, cloud, insecticide sprays'],
  ['Gas', 'Solid', 'Solid sol', '<strong>Pumice stone</strong>, foam rubber'],
  ['Gas', 'Liquid', 'Foam', 'Froth, whipped cream, soap lather'],
])}

${NCERT('<strong>NEET 2023 PYQ:</strong> <strong>Pumice stone</strong> is a <em>solid sol</em> (gas dispersed in solid). Note that a gas dispersed in another gas is always a homogeneous true solution, never a colloid.')}

${VS('Lyophilic vs Lyophobic Sols', [
  ['Affinity for medium', 'Solvent-loving; strong attraction', 'Solvent-hating; weak/no attraction'],
  ['Preparation', 'Direct mixing (easy)', 'Special methods required (chemical, Bredig)'],
  ['Stability', 'Very stable; self-stabilised', 'Less stable; need stabilising agent'],
  ['Reversibility', 'Reversible sols', 'Irreversible sols'],
  ['Coagulation', 'Hard to coagulate; need excess electrolyte', 'Easily coagulated by small electrolyte'],
  ['Examples', 'Starch, gum, gelatin, egg albumin', 'Metal sols (Au, Ag), $\\mathrm{Fe(OH)_3}$, $\\mathrm{As_2S_3}$'],
])}

${C('Based on particle type, colloids are also classified as: <strong>Multimolecular</strong> (aggregates of many small atoms/molecules $<1\\text{ nm}$, e.g., Au sol, $\\mathrm{S_8}$ sol), <strong>Macromolecular</strong> (single large molecules of colloidal size, e.g., starch, cellulose, proteins, nylon), and <strong>Associated colloids (Micelles)</strong> (behave as normal electrolytes at low concentration, aggregate at or above <strong>CMC</strong> — Critical Micelle Concentration — and above <strong>Krafft temperature $T_k$</strong>).')}

<div class="fig"><svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="se-marr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Left: Soap anion -->
  <text x="145" y="20" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Soap Anion (e.g., Stearate)</text>
  <path d="M 45 78 L 62 66 L 79 78 L 96 66 L 113 78 L 130 66 L 147 78 L 164 66 L 181 78" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <circle cx="195" cy="72" r="14" fill="#3b82f6"/>
  <text x="195" y="76" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">COO-</text>
  <text x="113" y="102" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="600">Hydrophobic tail (R)</text>
  <text x="113" y="115" text-anchor="middle" fill="#64748b" font-size="9">non-polar, oil-soluble</text>
  <text x="195" y="102" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="600">Hydrophilic head</text>
  <text x="195" y="115" text-anchor="middle" fill="#64748b" font-size="9">polar, water-soluble</text>
  <text x="145" y="148" text-anchor="middle" fill="#334155" font-size="9.5">Above CMC (&gt;10^-4 to 10^-3 mol/L) &amp; Tk</text>

  <line x1="255" y1="86" x2="310" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#se-marr)"/>

  <!-- Right: Spherical Micelle around oil droplet -->
  <text x="485" y="20" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Spherical Micelle (Oil in Water)</text>
  <circle cx="485" cy="95" r="26" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="485" y="99" text-anchor="middle" fill="#854d0e" font-size="9.5" font-weight="700">Oil / Grease</text>
  <!-- Tails + Heads radiating -->
  <line x1="485" y1="69" x2="485" y2="44" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="485" cy="40" r="6" fill="#3b82f6"/>
  <line x1="485" y1="121" x2="485" y2="146" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="485" cy="150" r="6" fill="#3b82f6"/>
  <line x1="459" y1="95" x2="434" y2="95" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="430" cy="95" r="6" fill="#3b82f6"/>
  <line x1="511" y1="95" x2="536" y2="95" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="540" cy="95" r="6" fill="#3b82f6"/>
  <!-- Diagonals -->
  <line x1="467" y1="77" x2="449" y2="59" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="445" cy="55" r="6" fill="#3b82f6"/>
  <line x1="503" y1="77" x2="521" y2="59" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="525" cy="55" r="6" fill="#3b82f6"/>
  <line x1="467" y1="113" x2="449" y2="131" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="445" cy="135" r="6" fill="#3b82f6"/>
  <line x1="503" y1="113" x2="521" y2="131" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="525" cy="135" r="6" fill="#3b82f6"/>
  <!-- Labels -->
  <text x="598" y="65" fill="#1d4ed8" font-size="9.5" font-weight="600">Ionic heads face</text>
  <text x="598" y="77" fill="#1d4ed8" font-size="9.5" font-weight="600">water (H2O)</text>
  <text x="598" y="116" fill="#854d0e" font-size="9.5" font-weight="600">Hydrophobic tails</text>
  <text x="598" y="128" fill="#854d0e" font-size="9.5" font-weight="600">dissolve oil core</text>
</svg><div class="fig-cap"><strong>Figure 2.</strong> Micelle formation by soap anions ($\mathrm{RCOO^-}$) above CMC and Krafft temperature. Hydrophobic tails trap the grease droplet inside while polar $\mathrm{COO^-}$ heads face outward into water.</div></div>

<h3 data-sec="Preparation, Purification &amp; Properties of Colloids">4. Preparation, Purification &amp; Properties of Colloids</h3>
${STEPS('Preparation &amp; Purification Methods', [
  ['Chemical Methods', 'Double decomposition ($\\mathrm{As_2O_3 + 3H_2S \\to As_2S_3}$ sol), Oxidation ($\\mathrm{SO_2 + 2H_2S \\to 3S}$ sol), Reduction ($\\mathrm{AuCl_3 + HCHO \\to Au}$ sol), Hydrolysis ($\\mathrm{FeCl_3 + 3H_2O \\to Fe(OH)_3}$ sol).'],
  ['Bredig’s Arc Method', 'Electrical dispersion + condensation in ice-cooled water; prepares metal sols ($\\mathrm{Au, Ag, Pt}$).'],
  ['Peptization', 'Converting a fresh precipitate into a colloidal sol by shaking with dispersion medium and a small amount of electrolyte (peptizing agent).'],
  ['Purification', '<strong>Dialysis</strong> (semipermeable membrane removes true-solution ions), <strong>Electrodialysis</strong> (faster using electric field), <strong>Ultrafiltration</strong> (collodion-soaked filter paper retains colloid particles).'],
])}

${C('<strong>Key Properties of Colloids:</strong> (1) <strong>Colligative properties</strong> are smaller than true solutions of the same mass concentration because colloidal particles are huge aggregates ($N$ is smaller). (2) <strong>Tyndall effect</strong> (scattering of light by colloidal particles) is observed <em>only when</em> (a) particle diameter is not much smaller than the wavelength of light, and (b) refractive indices of dispersed phase and medium differ greatly. (3) <strong>Brownian movement</strong>: continuous zig-zag motion due to unbalanced bombardment by medium molecules; prevents settling and stabilises the sol.')}

${bento(
  span(6, F('Charge on Sols (Preferential Adsorption)', '$\\mathrm{AgI/I^-}$ (neg) vs $\\mathrm{AgI/Ag^+}$ (pos)', 'Excess $\\mathrm{KI}$ gives negative sol; excess $\\mathrm{AgNO_3}$ gives positive sol.')),
  span(6, F('Helmholtz Electrical Double Layer', 'Fixed layer + Diffused layer $= \\zeta$ potential', 'Opposite charges across the boundary produce the electrokinetic (zeta) potential.')),
)}

${T('Common Positively &amp; Negatively Charged Sols', ['Positively Charged Sols', 'Negatively Charged Sols'], [
  ['Hydrated metallic oxides: $\\mathrm{Al_2O_3\\cdot xH_2O}$, $\\mathrm{CrO_3\\cdot xH_2O}$, $\\mathrm{Fe_2O_3\\cdot xH_2O}$', 'Metals: $\\mathrm{Cu, Ag, Au}$ sols'],
  ['Basic dye stuffs: methylene blue sol', 'Metallic sulphides: $\\mathrm{As_2S_3, Sb_2S_3, CdS}$'],
  ['Haemoglobin (blood)', 'Acid dyes: eosin, congo red sols'],
  ['Oxides: $\\mathrm{TiO_2}$ sol', 'Starch, gum, gelatin, clay, charcoal'],
])}

${DEF('Hardy–Schulze Rule &amp; Coagulation', '<strong>Coagulation (precipitation)</strong> occurs when the charge on colloidal particles is neutralised. The <strong>Hardy–Schulze rule</strong> states: <em>the greater the valence of the flocculating ion (opposite in sign to the sol), the greater its coagulating power</em>. <strong>Coagulation value</strong> is the minimum millimoles of electrolyte per litre required to cause complete coagulation in 2 hours (smaller coagulation value = higher coagulating power).')}

<div class="fig"><svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Left chart: Negatively charged sol As2S3 -->
  <text x="165" y="20" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Coagulating Power for (-ve) As2S3 Sol</text>
  <line x1="55" y1="142" x2="295" y2="142" stroke="#334155" stroke-width="1.5"/>
  <rect x="80" y="114" width="44" height="28" rx="4" fill="#93c5fd" stroke="#2563eb"/>
  <text x="102" y="109" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700">Low</text>
  <text x="102" y="158" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Na+</text>
  <rect x="150" y="82" width="44" height="60" rx="4" fill="#3b82f6" stroke="#1d4ed8"/>
  <text x="172" y="77" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700">Med</text>
  <text x="172" y="158" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Ba2+</text>
  <rect x="220" y="42" width="44" height="100" rx="4" fill="#1d4ed8" stroke="#1e3a8a"/>
  <text x="242" y="37" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Highest</text>
  <text x="242" y="158" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Al3+</text>

  <!-- Right chart: Positively charged sol Fe(OH)3 -->
  <text x="515" y="20" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Coagulating Power for (+ve) Fe(OH)3 Sol</text>
  <line x1="395" y1="142" x2="645" y2="142" stroke="#334155" stroke-width="1.5"/>
  <rect x="410" y="118" width="42" height="24" rx="4" fill="#fdba74" stroke="#ea580c"/>
  <text x="431" y="158" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Cl-</text>
  <rect x="468" y="92" width="42" height="50" rx="4" fill="#fb923c" stroke="#c2410c"/>
  <text x="489" y="158" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">SO4 2-</text>
  <rect x="526" y="64" width="42" height="78" rx="4" fill="#ea580c" stroke="#9a3412"/>
  <text x="547" y="158" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">PO4 3-</text>
  <rect x="584" y="38" width="42" height="104" rx="4" fill="#9a3412" stroke="#7c2d12"/>
  <text x="605" y="33" text-anchor="middle" fill="#7c2d12" font-size="9.5" font-weight="700">Max</text>
  <text x="605" y="158" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">[Fe(CN)6]4-</text>
</svg><div class="fig-cap"><strong>Figure 3.</strong> Hardy–Schulze rule: coagulating power increases sharply with the magnitude of the counter-ion charge (both valence and sign matter!).</div></div>

${key('<strong>Emulsions &amp; Gold Number:</strong> Two types of emulsions: <strong>O/W</strong> (oil dispersed in water, e.g., milk, vanishing cream) and <strong>W/O</strong> (water dispersed in oil, e.g., butter, cream). <strong>Gold number</strong> measures protective power of a lyophilic colloid: smaller the gold number, greater the protective power (gelatin is a very strong protector).')}

<h3 data-sec="Tropospheric Pollution: GHGs, Acid Rain &amp; Smog">5. Tropospheric Pollution: GHGs, Acid Rain &amp; Smog</h3>
${C('The <strong>troposphere</strong> (0–10 km) contains air, water vapour, dust, and clouds. Major gaseous air pollutants are oxides of sulphur ($\\mathrm{SO_2, SO_3}$), nitrogen ($\\mathrm{NO, NO_2}$), carbon ($\\mathrm{CO, CO_2}$), $\\mathrm{H_2S}$, hydrocarbons, and ozone.')}

${bento(
  span(6, F('Greenhouse Gases (GHGs)', '$\\mathrm{CO_2, CH_4, O_3, CFCs, N_2O, H_2O_{(g)}}$', 'Trap outgoing IR radiation $\\to$ global warming. $\\mathrm{O_2, N_2, Ar}$ are NOT GHGs.')),
  span(6, F('Acid Rain Condition', '$\\mathrm{pH < 5.6}$', 'Normal rainwater has $\\mathrm{pH} \\approx 5.6$ due to dissolved $\\mathrm{CO_2}$ ($\\mathrm{H_2CO_3}$).')),
)}

${C('<strong>Enhancement of $\\mathrm{SO_x}$ Pollution (NEET 2022):</strong> Oxidation of $\\mathrm{SO_2}$ to $\\mathrm{SO_3}$ is accelerated in polluted air by <strong>particulate matter</strong> (catalytic surface), <strong>ozone ($\\mathrm{O_3}$)</strong>, and <strong>hydrogen peroxide ($\\mathrm{H_2O_2}$)</strong>:')}
${bento(
  span(12, F('SO₂ Oxidation Pathways', '$2\\mathrm{SO_2 + O_2 \\xrightarrow{PM} 2SO_3} \\quad|\\quad \\mathrm{SO_2 + O_3 \\to SO_3 + O_2} \\quad|\\quad \\mathrm{SO_2 + H_2O_2 \\to H_2SO_4}$', 'Forms sulphuric acid aerosol and acid rain, which corrodes marble: $\\mathrm{CaCO_3 + H_2SO_4 \\to CaSO_4 + H_2O + CO_2}$.')),
)}

${VS('Classical Smog vs Photochemical Smog', [
  ['Alternative name', 'London smog (sulphurous smog)', 'Los Angeles smog'],
  ['Climate / Time', 'Cool, humid climate', 'Warm, dry, sunny climate'],
  ['Main components', 'Smoke + Fog + $\\mathrm{SO_2}$', '$\\mathrm{O_3}$ + $\\mathrm{NO_2}$ + hydrocarbons + PAN + acrolein + HCHO'],
  ['Chemical nature', '<strong>Reducing</strong> mixture', '<strong>Oxidising</strong> mixture'],
  ['Key irritant / eye-stinger', '$\\mathrm{SO_2}$ / $\\mathrm{H_2SO_4}$ mist', 'PAN (peroxyacetyl nitrate), acrolein, $\\mathrm{O_3}$'],
])}

${trap('<strong>Non-common nitrogen oxide pollutant (NEET 2018):</strong> $\\mathrm{N_2O_5}$ is <em>not</em> a common atmospheric pollutant introduced directly by natural and human activities. The major pollutant oxides of nitrogen are $\\mathrm{NO}$ and $\\mathrm{NO_2}$.')}

<h3 data-sec="Stratospheric Pollution &amp; Ozone Hole">6. Stratospheric Pollution &amp; Ozone Hole</h3>
${C('The <strong>stratosphere</strong> (10–50 km) contains the protective <strong>ozone layer</strong>, which absorbs harmful UV-B radiation ($\\lambda = 255\\text{ nm}$). Ozone is formed photochemically: $\\mathrm{O_2 \\xrightarrow{h\\nu} O + O}$, then $\\mathrm{O + O_2 \\rightleftharpoons O_3}$. <strong>CFCs (chlorofluorocarbons / Freons)</strong> are non-reactive, non-flammable refrigerants that drift to the stratosphere and release $\\dot{\\mathrm{Cl}}$ radicals under UV light.')}

<div class="fig"><svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Background layers -->
  <rect x="20" y="14" width="640" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="34" y="34" fill="#5b21b6" font-size="11" font-weight="700">STRATOSPHERE (10–50 km) — Ozone Layer (O3)</text>
  <!-- Ozone depletion cycle -->
  <rect x="42" y="44" width="136" height="32" rx="5" fill="#ffffff" stroke="#7c3aed"/>
  <text x="110" y="64" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">CF2Cl2 + hv → Cl·</text>
  <text x="195" y="64" text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="700">→</text>
  <rect x="212" y="44" width="166" height="32" rx="5" fill="#ffffff" stroke="#7c3aed"/>
  <text x="295" y="64" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Cl· + O3 → ClO· + O2</text>
  <text x="395" y="64" text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="700">→</text>
  <rect x="412" y="44" width="228" height="32" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="526" y="64" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="600">ClO· + O → Cl· + O2 (catalytic!)</text>

  <!-- Troposphere -->
  <rect x="20" y="96" width="640" height="75" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="34" y="116" fill="#075985" font-size="11" font-weight="700">TROPOSPHERE (0–10 km) — Greenhouse Effect &amp; Smog</text>
  <!-- Earth surface -->
  <rect x="34" y="150" width="612" height="14" rx="4" fill="#166534"/>
  <text x="340" y="160" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Earth Surface (absorbs solar UV/visible, re-emits IR heat)</text>
  <!-- Incoming/outgoing rays -->
  <line x1="120" y1="122" x2="155" y2="149" stroke="#d97706" stroke-width="2"/>
  <text x="90" y="138" fill="#b45309" font-size="9" font-weight="600">Sunlight</text>
  <line x1="280" y1="149" x2="320" y2="122" stroke="#dc2626" stroke-width="2"/>
  <text x="342" y="138" fill="#991b1b" font-size="9" font-weight="600">IR trapped by CO2, CH4, CFCs, N2O, H2O</text>
  <line x1="560" y1="122" x2="530" y2="149" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
</svg><div class="fig-cap"><strong>Figure 4.</strong> Comparison of stratospheric ozone depletion (catalytic $\dot{\mathrm{Cl}}$ radical chain) and tropospheric greenhouse warming (IR trapping by GHGs).</div></div>

${NCERT('<strong>Antarctic Ozone Hole (Spring):</strong> In winter, <strong>Polar Stratospheric Clouds (PSCs)</strong> provide a surface where $\\mathrm{ClONO_2}$ hydrolyses to $\\mathrm{HOCl}$ and reacts with $\\mathrm{HCl}$ to form $\\mathrm{Cl_2}$. When sunlight returns in spring, photolysis splits $\\mathrm{HOCl \\xrightarrow{h\\nu} \\dot{O}H + \\dot{C}l}$ and $\\mathrm{Cl_2 \\xrightarrow{h\\nu} 2\\dot{C}l}$, triggering rapid ozone destruction.')}

<h3 data-sec="Water Pollution, BOD, Eutrophication &amp; Green Chemistry">7. Water Pollution, BOD, Eutrophication &amp; Green Chemistry</h3>
${bento(
  span(6, F('Clean Water BOD', '$\\text{BOD} < 5\\text{ ppm}$', 'Biochemical Oxygen Demand measures dissolved $\\mathrm{O_2}$ used by microbes to decompose organic matter.')),
  span(6, F('Highly Polluted Water BOD', '$\\text{BOD} \\ge 17\\text{ ppm}$', 'High organic load $\\to$ microbes consume dissolved $\\mathrm{O_2}$ $\\to$ fish suffocate.')),
)}

${DEF('Eutrophication', 'The process in which <strong>nutrient-enriched</strong> water bodies (excess phosphates &amp; nitrates from fertilisers/detergents) support dense plant/algae populations (algal bloom). When these die and decompose, bacteria consume dissolved oxygen, leading to a sharp <strong>decrease in oxygen level</strong> and death of aquatic life.')}

${T('International Standards for Drinking Water', ['Parameter', 'Max Prescribed Limit', 'Effect of Excess'], [
  ['Fluoride ($\\mathrm{F^-}$)', '$1\\text{ ppm}$ (up to $2\\text{ ppm}$)', 'Brown mottling of teeth; $>10\\text{ ppm}$ harms bones/teeth'],
  ['Lead ($\\mathrm{Pb}$)', '$50\\text{ ppb}$', 'Damages kidney, liver, reproductive system'],
  ['Sulphate ($\\mathrm{SO_4^{2-}}$)', '$500\\text{ ppm}$', 'Laxative effect at high levels'],
  ['Nitrate ($\\mathrm{NO_3^-}$)', '$50\\text{ ppm}$', 'Methemoglobinemia (<strong>blue baby syndrome</strong>)'],
])}

${PTS('Green Chemistry in Everyday Life', [
  '<strong>Dry cleaning of clothes:</strong> Liquefied $\\mathrm{CO_2}$ with a suitable detergent replaces toxic tetrachloroethene ($\\mathrm{Cl_2C=CCl_2}$).',
  '<strong>Bleaching of paper &amp; clothes:</strong> Hydrogen peroxide ($\\mathrm{H_2O_2}$) with catalyst replaces chlorine gas ($\\mathrm{Cl_2}$).',
  '<strong>Synthesis of chemicals:</strong> Ethanal ($\\mathrm{CH_3CHO}$) is produced commercially by one-step oxidation of ethene in the presence of ionic catalyst ($\\mathrm{PdCl_2/CuCl_2}$, ~90% yield).',
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Industrial Catalysts (NEET 2025)', 'Match List-I with List-II: (A) Haber process, (B) Wacker oxidation, (C) Wilkinson catalyst, (D) Ziegler catalyst with (I) $\\mathrm{Fe}$, (II) $\\mathrm{PdCl_2}$, (III) $\\mathrm{[(PPh_3)_3RhCl]}$, (IV) $\\mathrm{TiCl_4 + Al(CH_3)_3}$.', 'Direct recall from NCERT Surface Chemistry &amp; Coordination: A–I ($\\mathrm{Fe}$), B–II ($\\mathrm{PdCl_2}$), C–III ($\\mathrm{[(PPh_3)_3RhCl]}$), D–IV ($\\mathrm{TiCl_4 + Al(CH_3)_3}$).')}

${ex('2. Eutrophication Statements (NEET 2023)', 'Statement I: Nutrient-deficient water bodies lead to eutrophication. Statement II: Eutrophication leads to decrease in the level of oxygen in the water bodies.', '<strong>Statement I is incorrect</strong> (eutrophication is caused by <em>nutrient-enriched</em> water bodies, not nutrient-deficient ones). <strong>Statement II is correct</strong> (decomposition of excess algae depletes dissolved $\\mathrm{O_2}$).')}

${ex('3. Type of Colloid (NEET 2023)', 'Pumice stone is an example of which type of colloidal system?', 'Pumice stone consists of gas bubbles trapped inside a solid matrix (gas dispersed in solid), so it is a <strong>solid sol</strong>.')}

${ex('4. Tyndall Effect (NEET 2021)', 'Which system exhibits the Tyndall effect: starch solution, NaCl solution, urea solution, or glucose solution?', '<strong>Starch solution</strong> is a colloid (particles $1\\text{–}1000\\text{ nm}$) and scatters light, exhibiting the Tyndall effect. NaCl, urea, and glucose form true solutions ($<1\\text{ nm}$).')}

${ex('5. Charge on AgI Sol (NEET 2019)', 'Which mixture of solutions leads to formation of negatively charged colloidal $\\mathrm{[AgI]I^-}$ sol?', 'Mix <strong>excess $\\mathrm{KI}$</strong> with a smaller amount of $\\mathrm{AgNO_3}$ (e.g., $50\\text{ mL}$ of $2\\text{ M KI} + 50\\text{ mL}$ of $1\\text{ M AgNO}_3$). The $\\mathrm{AgI}$ precipitate preferentially adsorbs common $\\mathrm{I^-}$ ions from excess $\\mathrm{KI}$.')}

${ex('6. Coagulating Power (NEET 2018)', 'On which properties does the coagulating power of an ion depend?', 'By the <strong>Hardy–Schulze rule</strong>, coagulating power depends on <strong>both the magnitude and the sign of the charge</strong> on the flocculating ion (opposite sign to the sol, higher valence = greater power).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam — verify you recall every item', [
  'Physisorption: van der Waals, $20\\text{–}40\\text{ kJ/mol}$, reversible, decreases with $T$, multilayer. Chemisorption: $80\\text{–}240\\text{ kJ/mol}$, irreversible, monolayer.',
  'Freundlich isotherm: $x/m = kP^{1/n}$ ($0 \\le 1/n \\le 1$); linear plot of $\\log(x/m)$ vs $\\log P$ has slope $1/n$ and intercept $\\log k$.',
  'Catalysts: Haber ($\\mathrm{Fe}$), Ostwald ($\\mathrm{Pt}$), Contact ($\\mathrm{V_2O_5}$), Wacker ($\\mathrm{PdCl_2}$), Wilkinson ($\\mathrm{[(PPh_3)_3RhCl]}$), Ziegler ($\\mathrm{TiCl_4+Al(CH_3)_3}$), ZSM-5 (alcohol $\\to$ gasoline).',
  'Colloids: Pumice stone = solid sol (gas in solid). Micelles form above CMC and Krafft temp ($T_k$).',
  'Hardy–Schulze: For $(-)$ sol, $\\mathrm{Al^{3+} > Ba^{2+} > Na^+}$. For $(+)$ sol, $\\mathrm{[Fe(CN)_6]^{4-} > PO_4^{3-} > SO_4^{2-} > Cl^-}$.',
  'Greenhouse gases: $\\mathrm{CO_2, CH_4, O_3, CFCs, N_2O, H_2O_{(g)}}$. Acid rain: $\\mathrm{pH < 5.6}$.',
  'Smog: Classical = cool/humid, $\\mathrm{SO_2}$, reducing. Photochemical = warm/sunny, $\\mathrm{O_3/NO_2/PAN}$, oxidising.',
  'Ozone hole: CFCs $\\to \\dot{\\mathrm{Cl}}$ radical chain; PSCs hydrolyse $\\mathrm{ClONO_2}$; spring photolysis of $\\mathrm{HOCl}$ and $\\mathrm{Cl_2}$.',
  'Water: Clean $\\text{BOD} < 5\\text{ ppm}$, polluted $\\ge 17\\text{ ppm}$. Eutrophication = nutrient-<em>enriched</em> water $\\to$ $\\mathrm{O_2}$ depletion. Excess $\\mathrm{NO_3^-}$ = blue baby syndrome.',
])}

{{CTA}}`
