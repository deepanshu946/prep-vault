import { bento, span, F, C, T, box, h3 } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, GALLERY, DIMCHK, MATRIX, NCERT, SOURCE } from '../../blocks.mjs'

const ex = (title, stem, ans) => `<div class="ex"><div class="eh">${title}</div><p>${stem}</p><p class="ans"><b>Solution:</b> ${ans}</p></div>`
const trap = (body) => box('trap', 'Exam Trap', `<p>${body}</p>`)
const key = (body) => box('key', 'Key Idea', `<p>${body}</p>`)
import {
  conceptMap,
  ironCarbonDiagram,
  gatingSystem,
  rollingGeom,
  merchantCircle,
  arcWeldingVI,
  blankingClearance,
} from './figs/me-me-production-engineering.mjs'

export const meta = {
  lede: 'Complete GATE ME Production Engineering cheatsheet: materials & Fe–C, casting, rolling/forging/sheet metal, welding (38% weightage), metal cutting, machining, and NTM/CNC.',
  refs: ['P.N. Rao — Manufacturing Technology (Vol 1 & 2)', 'Kalpakjian & Schmid — Manufacturing Engineering & Technology'],
  scope: 'engineering-materials, casting, metal-forming, sheet-metal-forming-processes, welding-process, metal-cutting, machining, advance-machine-tools',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['Weightage', '161 PYQs (2010–2026) — highest-yield ME topic (~10–14 marks/paper)'],
  ['Types', 'MCQ: 100 · NAT: 58 · MSQ: 3 (heavy on welding, casting & cutting NATs)'],
  ['Top Subtopic', 'Welding (61) · Casting (25) · Sheet Metal (17) · Adv. Machine Tools (17)'],
])}
${MAP('Concept Map', conceptMap, 'Core pillars of GATE ME Production Engineering and the five NAT formula engines.')}

${h3(1, 'Engineering Materials & Heat Treatment', '5 PYQs')}
${key('In GATE ME, surface hardening temperature order is: <b>Nitriding (500–550°C)</b> &lt; Cyaniding &lt; Carburizing (900–950°C).')}
${C('Carbon content divides ferrous alloys: <b>steels</b> (&lt; 2.1% C) vs <b>cast irons</b> (2.1–6.67% C). Phase transformations on the Fe–Fe₃C diagram govern hardness, ductility, and machinability.')}
${bento(
  span(6, F('Lever Rule (Weight Fraction)', '$w_{\\alpha} = \\frac{C_{\\beta} - C_0}{C_{\\beta} - C_{\\alpha}}, \\quad w_{\\beta} = 1 - w_{\\alpha}$', 'Tie-line across two-phase field')),
  span(6, F('Eutectoid Reaction (727°C, 0.8% C)', '$\\gamma \\rightleftharpoons \\alpha + \\mathrm{Fe}_3\\mathrm{C}\\;(\\text{Pearlite})$', 'Eutectic at 1147°C, 4.3% C')),
)}
${bento(
  span(12, MAP('Iron–Carbon Phase Diagram', ironCarbonDiagram, 'Key invariant points: eutectoid (0.8% C, 727°C) and eutectic (4.3% C, 1147°C).')),
)}
${VS(
  { title: 'Annealing / Normalizing', items: ['Annealing: furnace cool → softest, coarse pearlite', 'Normalizing: air cool → finer pearlite, stronger', 'Stress relief: sub-critical heating'] },
  { title: 'Hardening / Surface Hardening', items: ['Quenching: γ → martensite (BCT, brittle)', 'Tempering: reheat to reduce brittleness', 'Nitriding: lowest temp (500–550°C), NH₃ gas'] },
)}

${h3(2, 'Casting & Solidification', '25 PYQs')}
${key('For equal side/diameter $a = d$, a cube and a sphere have the exact same modulus $V/A = a/6$, so they solidify in the same time.')}
${C('Molten metal enters via pouring basin → tapered sprue → runner → gate → cavity. A <b>riser</b> feeds liquid metal to compensate solidification shrinkage so the casting stays sound.')}
${bento(
  span(6, F('Chvorinov’s Rule', '$t_s = C \\left(\\frac{V}{A}\\right)^n \\quad (n \\approx 2)$', 'Ratio $t_1/t_2 = [(V/A)_1 / (V/A)_2]^2$')),
  span(6, F('Sprue Aspiration / Flow Rate', '$Q = A_t v_t = A_t \\sqrt{2 g h_t}, \\quad \\frac{A_2}{A_1} = \\sqrt{\\frac{h_1}{h_2}}$', 'Tapered sprue prevents air aspiration')),
  span(6, F('Riser Design (Caine’s / Modulus)', '$M_r \\ge 1.2\\,M_c \\implies \\left(\\frac{V}{A}\\right)_r \\ge 1.2\\left(\\frac{V}{A}\\right)_c$', 'Riser must solidify after casting')),
  span(6, F('Solidification Shrinkage & Fluidity', '$V_r \\ge 3 \\times \\text{shrinkage volume}$', 'High pouring temp & pure metals → higher fluidity')),
)}
${bento(
  span(12, MAP('Sand Casting Gating System', gatingSystem, 'Cope, drag, pouring basin, sprue, runner, gate, core, metal chill, and riser.')),
)}
${MATRIX(
  'Common Casting Defects & Fixes',
  ['Defect', 'Root Cause', 'Fix'],
  [
    ['Dross', 'Lighter oxides/impurities floating on top surface', 'Skim bob, bottom gating, clean melt'],
    ['Scab', 'Sand expands & flakes; metal penetrates behind it', 'Improve sand refractoriness & binder'],
    ['Blowhole / Pinholes', 'Entrapped gas or moisture in sand mold', 'Increase permeability, proper venting'],
    ['Hot tear / Crack', 'Restrained contraction at high temperature', 'Add fillets, use collapsible cores'],
    ['Misrun / Cold shut', 'Premature solidification before filling', 'Raise pouring temp, increase gate area'],
  ],
)}

${h3(3, 'Metal Forming — Bulk Deformation', '10 PYQs')}
${C('Plastic deformation at constant volume ($V_0 = V_f$). Above recrystallization temperature ($0.4\\text{–}0.5\\,T_m$) is <b>hot working</b>; below is <b>cold working</b> (strain hardening).')}
${bento(
  span(6, F('True Stress & True Strain', '$\\varepsilon = \\ln\\left(\\frac{l_f}{l_0}\\right) = \\ln\\left(\\frac{A_0}{A_f}\\right), \\quad \\sigma = K\\varepsilon^n$', 'Engineering: $e = \\Delta l/l_0$')),
  span(6, F('Rolling — Max Draft & Bite Angle', '$\\Delta h_{\\max} = \\mu^2 R, \\quad \\cos\\alpha = 1 - \\frac{\\Delta h}{2R}$', 'Self-entry requires $\\tan\\alpha \\le \\mu$')),
  span(6, F('Rolling — Contact Length & Force', '$L_p = \\sqrt{R\\,\\Delta h}, \\quad F = \\bar{\\sigma}\\,w\\,L_p$', 'Neutral point: $V_{\\text{strip}} = V_{\\text{roll}}$')),
  span(6, F('Extrusion & Wire Drawing', '$\\sigma_d = \\bar{\\sigma}\\ln\\left(\\frac{A_0}{A_f}\\right), \\quad r_{\\max} = 1 - e^{-1} \\approx 63.2\\%$', 'Ideal work, frictionless limit')),
)}
${bento(
  span(12, MAP('Rolling Mill Bite Geometry', rollingGeom, 'Draft Δh = h₀ − h_f, contact angle α, and projected arc length L_p = √(RΔh).')),
)}
${trap('In rolling feasibility problems, always check $\\Delta h \\le \\mu^2 R$ first! If $\\Delta h > \\mu^2 R$, rolling is NOT feasible in a single pass without increasing friction $\\mu$ or roll radius $R$.')}

${h3(4, 'Sheet Metal Forming Processes', '17 PYQs')}
${key('Shear on a punch/die lowers the <b>peak shearing force</b> (not the total work done). Typical clearance $c$ is 3–8% of sheet thickness $t$.')}
${C('Shearing operations cut sheet metal using a punch and die with radial clearance $c$ (typically 3–8% of sheet thickness $t$).')}
${bento(
  span(6, F('Punching / Blanking Force', '$F = \\tau_u \\cdot L \\cdot t$', '$L$ = perimeter ($\pi D$ for round hole)')),
  span(6, F('Shear Force with Shear Angle $s$', '$F_s = \\frac{F \\cdot p t}{p t + s}$', 'Shear reduces peak force; work stays same')),
  span(6, F('Deep Drawing Ratio (LDR)', '$\\mathrm{LDR} = \\frac{D_b}{d_p} \\le 2.0, \\quad D_b = \\sqrt{d^2 + 4dh}$', 'For cylindrical cup, neglect flange')),
  span(6, F('Bending Allowance', '$\\mathrm{BA} = \\theta(R + k t)$', '$\\theta$ in rad; $k=0.33$ ($R<2t$), $0.5$ ($R\\ge 2t$)')),
)}
${bento(
  span(12, MAP('Blanking vs Punching Clearance', blankingClearance, 'Size the tool that produces the desired part: Die = D for blanking; Punch = D for punching.')),
)}

${h3(5, 'Welding Process', '61 PYQs — 38% of Total!')}
${key('At the operating point, source voltage equals arc voltage ($V_{\\text{source}} = V_{\\text{arc}}$). Higher arc length $L$ raises voltage and drops current.')}
${C('Welding is the single highest-yield subtopic in GATE ME Production. Master V–I power source characteristics, heat input, melting efficiency, resistance spot welding, and process selection.')}
${bento(
  span(6, F('Arc Welding V–I & Heat Input', '$V = V_0 - \\frac{V_0}{I_{\\mathrm{sc}}}I, \\quad H = \\frac{\\eta V I}{v}$', 'Linear arc: $V = a + bL$ (J/mm)')),
  span(6, F('Melting Efficiency & Weld Area', '$\\eta_m = \\frac{A_w \\cdot v \\cdot H_m}{\\eta V I}$', '$H_m$ = specific melting energy (J/mm³)')),
  span(6, F('Resistance Spot Welding Heat', '$Q = I^2 R t = \\eta_{\\text{loss}}\\text{-adjusted}$', 'Nugget vol $\\propto d^2 t$')),
  span(6, F('Solid-State & Duty Cycle', '$\\frac{I_2}{I_1} = \\sqrt{\\frac{\\mathrm{DC}_1}{\\mathrm{DC}_2}}$', 'Higher duty cycle lowers max current')),
)}
${bento(
  span(12, MAP('Arc Welding V–I Characteristic', arcWeldingVI, 'Drooping CC source (SMAW/TIG) keeps current steady; flat CV source (MIG/SAW) is self-regulating.')),
)}
${MATRIX(
  'Welding Process Selection Guide',
  ['Process', 'Power / Shielding', 'Key GATE Fact'],
  [
    ['SMAW', 'CC (AC/DC), flux-coated stick', 'Versatile, manual, slag protects pool'],
    ['TIG (GTAW)', 'CC, non-consumable W + Ar/He', 'Cleanest welds (Al, Mg, thin SS)'],
    ['MIG (GMAW)', 'CV, consumable wire + Ar/CO₂', 'High deposition, low-alloy steel'],
    ['SAW', 'CV, granular flux blanket', 'Very thick plates, flat/horizontal only'],
    ['Laser (LBW)', 'High-energy beam, keyhole', 'Tailor-welded blanks (dissimilar thickness)'],
    ['FSW', 'Solid-state, rotating pin/shoulder', 'No melting — best for Al aerospace alloys'],
  ],
)}

${h3(6, 'Metal Cutting & Machining', '26 PYQs')}
${key('Increasing positive rake angle $\\alpha$ lowers shear strain, reduces cutting force $F_c$, and improves surface finish.')}
${C('Orthogonal cutting models chip formation on a single shear plane $\\phi$. Merchant’s circle connects cutting force $F_c$, thrust force $F_t$, shear force $F_s$, and rake-face friction $F$.')}
${bento(
  span(6, F('Chip Thickness Ratio & Shear Angle', '$r = \\frac{t}{t_c} = \\frac{V_c}{V}, \\quad \\tan\\phi = \\frac{r\\cos\\alpha}{1 - r\\sin\\alpha}$', '$r < 1$ always (chip thickens)')),
  span(6, F('Merchant’s Relation & Cutting Power', '$2\\phi + \\beta - \\alpha = 90^\\circ, \\quad P_c = F_c V$', 'Lee–Shaffer: $\\phi + \\beta - \\alpha = 45^\\circ$')),
  span(6, F('Friction & Shear Forces', '$F = F_c\\sin\\alpha + F_t\\cos\\alpha, \\quad N = F_c\\cos\\alpha - F_t\\sin\\alpha$', '$\\mu = \\tan\\beta = F/N$')),
  span(6, F('Taylor’s Tool Life Equation', '$V T^n = C$', 'HSS: $n \\approx 0.12$; Carbide: $0.25$; Ceramic: $0.5$')),
)}
${bento(
  span(12, MAP('Merchant’s Circle Force Diagram', merchantCircle, 'Diameter R links three orthogonal pairs: (F_c, F_t), (F_s, F_n), and (F, N).')),
)}
${bento(
  span(6, F('MRR — Turning / Slab Milling', '$\\mathrm{MRR}_{\\text{turn}} = \\pi D f N \\cdot d \\quad (f\\text{ in mm/rev})$', 'Milling: $\\mathrm{MRR} = w \\cdot d \\cdot f_m$')),
  span(6, F('Milling Approach & Feed Rate', '$A = \\sqrt{d(D - d)}, \\quad f_m = f_z \\cdot Z \\cdot N$', 'Total travel $L_t = L + A$')),
)}

${h3(7, 'Advance Machine Tools — NTM, CNC & Fixtures', '17 PYQs')}
${key('G-codes: G00 rapid, G01 linear, G02 CW arc, G03 CCW arc. M-codes: M03 spindle CW, M05 stop, M30 program end.')}
${C('Non-traditional machining (NTM) removes material via electrical, chemical, thermal, or ultrasonic energy — ideal for hard, brittle, or complex parts.')}
${MATRIX(
  'Non-Traditional Machining (NTM) Quick Table',
  ['Process', 'Energy / Tool', 'Key Application & Fact'],
  [
    ['USM', 'Ultrasonic + abrasive slurry', 'Ceramics & glass (brittle non-conductors)'],
    ['ECM', 'Electrochemical dissolution', 'Conductive alloys, zero tool wear, burr-free'],
    ['EDM', 'Thermal sparks in dielectric', 'Hard dies/molds, conductive only; $R_a$ ↑ with $I$'],
    ['LBM / EBM', 'Focused photon / electron beam', 'Micro-drilling, narrow HAZ'],
    ['AJM / WJM', 'High-velocity jet + abrasive', 'Delicate, heat-sensitive composites'],
  ],
)}
${bento(
  span(6, F('CNC — BLU & Stepper Resolution', '$\\mathrm{BLU} = \\frac{p}{N_s} = \\frac{\\text{pitch}}{\\text{steps/rev}}$', 'Feedback encoder: $p / \\text{pulses/rev}$')),
  span(6, F('3–2–1 Location Principle', '$6\\text{ DOF} = 3\\text{ (primary)} + 2\\text{ (sec.)} + 1\\text{ (tert.)}$', 'Removes 3 translations + 3 rotations')),
)}

${h3(8, 'Worked examples')}
${ex('Chvorinov’s Rule (Casting — NAT)',
  'Aluminium is cast in a cube ($20\\times 20\\times 20\\,\\text{mm}$) and a sphere ($d = 20\\,\\text{mm}$). Find $t_{\\text{cube}} / t_{\\text{sphere}}$.',
  'For cube: $V/A = a/6 = 20/6$. For sphere: $V/A = d/6 = 20/6$. Since $(V/A)_{\\text{cube}} = (V/A)_{\\text{sphere}}$, $t_{\\text{cube}}/t_{\\text{sphere}} = 1.0$.'
)}
${ex('Rolling Feasibility & Max Draft (Forming — MCQ)',
  'A 30 mm plate is rolled to 27 mm using two rolls of diameter 500 mm ($R = 250\\,\\text{mm}$), $\\mu = 0.12$. Check feasibility and find $\\Delta h_{\\max}$.',
  'Required draft $\\Delta h = 30 - 27 = 3\\,\\text{mm}$. Maximum draft $\\Delta h_{\\max} = \\mu^2 R = (0.12)^2 \\times 250 = 3.6\\,\\text{mm}$. Since $3 \\le 3.6\\,\\text{mm}$, rolling IS feasible.'
)}
${ex('Arc Welding Operating Point (Welding — NAT)',
  'Power source has $V_0 = 80\\,\\text{V}$, $I_{\\mathrm{sc}} = 400\\,\\text{A}$. Arc voltage is $V = 20 + 4L$ (mm). Find current $I$ when $L = 5\\,\\text{mm}$.',
  'Arc voltage: $V = 20 + 4(5) = 40\\,\\text{V}$. Source: $V = 80 - (80/400)I = 80 - 0.2I$. Equating: $40 = 80 - 0.2I \\implies I = 200\\,\\text{A}$.'
)}
${ex('Merchant’s Circle Friction Force (Metal Cutting — NAT)',
  'Orthogonal cutting with rake angle $\\alpha = 10^\\circ$ gives $F_c = 1000\\,\\text{N}$ and $F_t = 400\\,\\text{N}$. Find friction force $F$ along rake face.',
  '$F = F_c\\sin\\alpha + F_t\\cos\\alpha = 1000(0.1736) + 400(0.9848) = 173.6 + 393.9 = 567.5\\,\\text{N}$.'
)}
${ex('Taylor’s Tool Life (Machining — NAT)',
  'Tool life is 64 min at $V_1 = 30\\,\\text{m/min}$ with $n = 0.25$. Find tool life $T_2$ at $V_2 = 60\\,\\text{m/min}$.',
  '$V_1 T_1^n = V_2 T_2^n \\implies (V_2/V_1) = (T_1/T_2)^n \\implies 2 = (64/T_2)^{0.25} \\implies 16 = 64/T_2 \\implies T_2 = 4\\,\\text{min}$.'
)}

${h3(9, 'Last-minute checklist')}
${PTS('High-Yield Exam Reminders', [
  'Welding (61 PYQs): remember CC = SMAW/TIG (drooping), CV = MIG/SAW (flat), LBW = tailor-welded blanks, FSW = solid-state for Al.',
  'Casting (25 PYQs): Chvorinov $t \\propto (V/A)^2$; cube & sphere of equal side/diameter have the same solidification time.',
  'Forming (10 PYQs): always verify $\\Delta h \\le \\mu^2 R$ and constant-volume $h_0 w_0 l_0 = h_f w_f l_f$.',
  'Sheet Metal (17 PYQs): Blanking → Die = D; Punching → Punch = D. Clearance $c$ goes on the other tool.',
  'Metal Cutting (12 PYQs): $r = t/t_c < 1$, $\\tan\\phi = r\\cos\\alpha/(1 - r\\sin\\alpha)$, $2\\phi + \\beta - \\alpha = 90^\\circ$.',
  'NTM (17 PYQs): USM for ceramics/glass; ECM for zero tool wear; EDM for conductive hard dies only.',
])}
{{CTA}}`
