import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Civil revision sheet for Structural Analysis: determinacy, trusses, ILD, energy methods, slope-deflection, MDM, arches & matrix basics.',
  refs: ['IS 800 / Standard Structural Analysis Texts', 'SSC JE Civil PYQs 2017–2024'],
  scope: 'Determinacy & Stability (Ds, Dk), Trusses, Influence Line Diagrams (ILD), Strain Energy / Castigliano / Unit Load, Slope-Deflection & Moment Distribution, Three-Hinged & Two-Hinged Arches, Matrix Methods Basics',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '270 tagged (determinate-structures: 258, indeterminate: 8, arches: 2, ILD: 2)'],
  ['Focus', 'Ds/Dk formulas, beam slopes/deflections, MDM stiffness & COF, 3-hinged arch thrust, ILD ordinates'],
  ['Traps', 'Internal hinge count (m′ − 1), 3EI/L vs 4EI/L stiffness, sign of ILD shear, zero-force members']
])}

${MAP('Structural Analysis Concept Map', `<svg id="sa-map" viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="sa-map-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="110" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="63" y="61" text-anchor="middle" font-weight="700" fill="#1e3a8a">Classification</text>
  <text x="63" y="76" text-anchor="middle" font-size="9.5" fill="#1e40af">Ds, Dk, Stability</text>

  <line x1="118" y1="64" x2="148" y2="30" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-map-arr)"/>
  <line x1="118" y1="64" x2="148" y2="96" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-map-arr)"/>

  <rect x="150" y="10" width="142" height="42" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="221" y="29" text-anchor="middle" font-weight="700" fill="#14532d">Determinate (Ds = 0)</text>
  <text x="221" y="43" text-anchor="middle" font-size="9.5" fill="#166534">Trusses · ILD · 3-Hinged Arch</text>

  <rect x="150" y="74" width="142" height="42" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="221" y="93" text-anchor="middle" font-weight="700" fill="#78350f">Indeterminate (Ds &gt; 0)</text>
  <text x="221" y="107" text-anchor="middle" font-size="9.5" fill="#92400e">Force vs Displacement</text>

  <line x1="292" y1="31" x2="328" y2="31" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-map-arr)"/>
  <line x1="292" y1="95" x2="328" y2="95" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-map-arr)"/>

  <rect x="330" y="10" width="154" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
  <text x="407" y="29" text-anchor="middle" font-weight="700" fill="#0f172a">Deflection / Energy</text>
  <text x="407" y="43" text-anchor="middle" font-size="9.5" fill="#334155">Castigliano · Unit Load · Double Int.</text>

  <rect x="330" y="74" width="154" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
  <text x="407" y="93" text-anchor="middle" font-weight="700" fill="#0f172a">Force / Flex. Methods</text>
  <text x="407" y="107" text-anchor="middle" font-size="9.5" fill="#334155">Consistency · 2-Hinged Arch</text>

  <line x1="484" y1="95" x2="518" y2="64" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-map-arr)"/>
  <line x1="484" y1="31" x2="518" y2="64" stroke="#475569" stroke-width="1.3" marker-end="url(#sa-map-arr)"/>

  <rect x="520" y="34" width="150" height="58" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="595" y="54" text-anchor="middle" font-weight="700" fill="#831843">Stiffness / Matrix</text>
  <text x="595" y="70" text-anchor="middle" font-size="9.5" fill="#9d174d">Slope-Deflection · MDM</text>
  <text x="595" y="83" text-anchor="middle" font-size="9.5" fill="#9d174d">k-matrix (unknowns = Dk)</text>
</svg>`, 'Flow from determinacy classification to determinate tools, force methods, and displacement/stiffness methods.')}

<h3 data-sec="Determinacy & Stability">1. Determinacy & Stability (Ds and Dk)</h3>
${C('Static indeterminacy ($D_s$) counts redundant forces beyond equilibrium equations. Kinematic indeterminacy ($D_k$, degrees of freedom) counts independent joint displacements/rotations.')}

${T(['Structure Type', '2D Static ($D_s$)', '3D Static ($D_s$)', '2D Kinematic ($D_k$)'], [
  ['Pin-jointed truss', '$m + r - 2j$', '$m + r - 3j$', '$2j - r$'],
  ['Rigid-jointed frame', '$3m + r - 3j - r_r$', '$6m + r - 6j - r_r$', '$3j - r$ (extensible) / $3j - r - m$ (inextensible)'],
  ['Continuous beam', '$r - 3 - r_r$', '—', '$3j - r$ (with axial) / $j - r_\\theta$ (bending only)'],
  ['Hybrid / hinged beam', '$3m + r - 3j - (m\' - 1)$', '—', 'Add $+1$ rotation per member end at internal hinge']
])}

${bento(
  span(6, F('External Static Indeterminacy', '$D_{se} = r - 3$ (2D), $\\; r - 6$ (3D)', 'Reactions $r$ minus equilibrium eqs')),
  span(6, F('Internal Hinge Release', '$r_r = m\' - 1$ (2D)', '$m\'$ = members meeting at hinge'))
)}

${key('A structure is <b>statically stable</b> externally only if reactions are not all parallel and not all concurrent at a single point (minimum $r = 3$ in 2D, $r = 6$ in 3D).')}
${trap('For a frame with an <b>internal hinge</b> connecting 3 members, the number of releases is $m\' - 1 = 3 - 1 = 2$, NOT $3$. Always subtract $(m\' - 1)$ from $D_s$.')}

<h3 data-sec="Trusses">2. Plane Trusses (Joints & Sections)</h3>
${C('Assumptions for ideal trusses: pin-connected frictionless joints, straight members, loads applied only at joints, self-weight neglected (so every member carries only axial tension or compression).')}

${VS(
  ['Method of Joints', 'Isolate a joint (2 equilibrium eqs: $\\Sigma F_x = 0$, $\\Sigma F_y = 0$). Best when finding forces in <b>all</b> members; start at a joint with $\\le 2$ unknowns.'],
  ['Method of Sections', 'Cut a section through <b>at most 3</b> unknown members (3 eqs: $\\Sigma F_x = 0$, $\\Sigma F_y = 0$, $\\Sigma M = 0$). Best for a single specific member force rapidly.']
)}

<div style="margin:8px 0;text-align:center;">
<svg id="sa-truss" viewBox="0 0 640 130" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <!-- Truss outline -->
  <line x1="60" y1="100" x2="540" y2="100" stroke="#1e293b" stroke-width="2.2"/>
  <line x1="180" y1="28" x2="420" y2="28" stroke="#1e293b" stroke-width="2.2"/>
  <line x1="60" y1="100" x2="180" y2="28" stroke="#1e293b" stroke-width="2.2"/>
  <line x1="420" y1="28" x2="540" y2="100" stroke="#1e293b" stroke-width="2.2"/>
  <!-- Verticals & diagonals -->
  <line x1="180" y1="100" x2="180" y2="28" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="300" y1="100" x2="300" y2="28" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="420" y1="100" x2="420" y2="28" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="180" y1="100" x2="300" y2="28" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="300" y1="28" x2="420" y2="100" stroke="#1e293b" stroke-width="1.8"/>
  <!-- Supports -->
  <polygon points="60,100 50,116 70,116" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
  <circle cx="540" cy="108" r="7" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
  <!-- Section cut line -->
  <line x1="255" y1="8" x2="255" y2="122" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="255" y="128" text-anchor="middle" fill="#dc2626" font-weight="700" font-size="10">Section X-X (max 3 members cut)</text>
  <!-- Force labels -->
  <text x="240" y="21" text-anchor="middle" fill="#2563eb" font-weight="700">U (top chord)</text>
  <text x="240" y="64" text-anchor="end" fill="#16a34a" font-weight="700">D</text>
  <text x="240" y="114" text-anchor="middle" fill="#7c3aed" font-weight="700">L (bottom chord)</text>
  <!-- Loads -->
  <line x1="180" y1="4" x2="180" y2="24" stroke="#b91c1c" stroke-width="2"/>
  <polygon points="180,26 175,18 185,18" fill="#b91c1c"/>
  <text x="180" y="12" dx="12" fill="#b91c1c" font-weight="700">P</text>
  <line x1="420" y1="4" x2="420" y2="24" stroke="#b91c1c" stroke-width="2"/>
  <polygon points="420,26 415,18 425,18" fill="#b91c1c"/>
  <text x="420" y="12" dx="12" fill="#b91c1c" font-weight="700">P</text>
  <text x="60" y="92" text-anchor="end" dx="-6" font-weight="600" fill="#334155">A</text>
  <text x="540" y="92" dx="6" font-weight="600" fill="#334155">B</text>
</svg>
</div>

${PTS('Zero-Force Member Quick Rules (No Load at Joint)', [
  '<b>2 non-collinear members</b> meet at an unloaded joint $\\Rightarrow$ <b>both</b> carry zero force.',
  '<b>3 members</b> meet at an unloaded joint where 2 are collinear $\\Rightarrow$ the <b>3rd (non-collinear)</b> member carries zero force.',
  '<b>Perfect truss:</b> $m = 2j - 3$ (2D); <b>Deficient:</b> $m < 2j - 3$; <b>Redundant:</b> $m > 2j - 3$.'
])}

<h3 data-sec="Influence Line Diagrams">3. Influence Line Diagrams (ILD)</h3>
${C('An ILD plots the variation of a response ($R_A$, $V_C$, $M_C$) at a <b>fixed section</b> as a <b>unit point load ($1$)</b> moves across the span. By <b>Müller-Breslau Principle</b>: the ILD shape for any response is the deflected shape obtained by releasing the corresponding restraint and applying a unit displacement/rotation.')}

<div style="margin:8px 0;text-align:center;">
<svg id="sa-ild-ssb" viewBox="0 0 660 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <!-- Panel 1: ILD for R_A -->
  <text x="105" y="16" text-anchor="middle" font-weight="700" fill="#0f172a">ILD for Reaction RA</text>
  <line x1="25" y1="95" x2="185" y2="95" stroke="#334155" stroke-width="1.8"/>
  <polygon points="25,95 25,35 185,95" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
  <text x="20" y="33" text-anchor="end" fill="#1d4ed8" font-weight="700">1</text>
  <text x="25" y="110" text-anchor="middle" fill="#334155">A</text>
  <text x="185" y="110" text-anchor="middle" fill="#334155">B</text>
  <text x="105" y="128" text-anchor="middle" fill="#475569" font-size="9.5">Ordinate = (L - x) / L</text>

  <!-- Panel 2: ILD for Shear V_C -->
  <text x="330" y="16" text-anchor="middle" font-weight="700" fill="#0f172a">ILD for Shear VC at C</text>
  <line x1="245" y1="78" x2="415" y2="78" stroke="#334155" stroke-width="1.8"/>
  <polygon points="245,78 313,78 313,115" fill="#fee2e2" fill-opacity="0.8" stroke="#dc2626" stroke-width="1.8"/>
  <polygon points="313,78 313,34 415,78" fill="#dcfce7" fill-opacity="0.8" stroke="#16a34a" stroke-width="1.8"/>
  <text x="308" y="124" text-anchor="end" fill="#b91c1c" font-weight="700">-a/L</text>
  <text x="318" y="34" fill="#15803d" font-weight="700">+b/L</text>
  <text x="245" y="138" text-anchor="middle" fill="#334155">A</text>
  <text x="313" y="138" text-anchor="middle" fill="#334155">C</text>
  <text x="415" y="138" text-anchor="middle" fill="#334155">B</text>
  <text x="330" y="150" text-anchor="middle" fill="#475569" font-size="9.5">Jump at C = +1 (a + b = L)</text>

  <!-- Panel 3: ILD for Moment M_C -->
  <text x="555" y="16" text-anchor="middle" font-weight="700" fill="#0f172a">ILD for Moment MC at C</text>
  <line x1="470" y1="100" x2="640" y2="100" stroke="#334155" stroke-width="1.8"/>
  <polygon points="470,100 540,34 640,100" fill="#f3e8ff" fill-opacity="0.8" stroke="#7c3aed" stroke-width="2"/>
  <text x="540" y="29" text-anchor="middle" fill="#6d28d9" font-weight="700">ab / L</text>
  <text x="470" y="114" text-anchor="middle" fill="#334155">A</text>
  <text x="540" y="114" text-anchor="middle" fill="#334155">C</text>
  <text x="640" y="114" text-anchor="middle" fill="#334155">B</text>
  <text x="555" y="128" text-anchor="middle" fill="#475569" font-size="9.5">Max at C when a = b = L/2: L/4</text>
</svg>
</div>

${T(['Quantity / Rule', 'Formula / Key Result'], [
  ['Effect of point load $W$ at ordinate $y$', '$\\text{Response} = W \\times y$'],
  ['Effect of UDL $w$ over length', '$\\text{Response} = w \\times (\\text{Area under ILD})$'],
  ['Max BM under single rolling load $W$', 'At midspan: $WL/4$'],
  ['Max BM for wheel loads under a given load', 'Average load on left segment $=$ average load on right segment'],
  ['Absolute max BM for 2 equal loads $W$ spaced $d$ apart', 'When CG & nearest load are equidistant from midspan']
])}

${key('For <b>determinate</b> structures, all ILDs are composed of <b>straight lines</b>. For <b>indeterminate</b> structures, ILDs are <b>curved</b>.')}

<h3 data-sec="Strain Energy & Deflections">4. Strain Energy, Castigliano & Beam Deflections</h3>
${bento(
  span(6, F('Axial Strain Energy', '$U = \\int_0^L \\frac{P^2}{2AE}\\,dx$', 'Prismatic bar: $\\frac{P^2 L}{2AE}$')),
  span(6, F('Bending Strain Energy', '$U = \\int_0^L \\frac{M^2}{2EI}\\,dx$', 'Dominant in beams & frames')),
  span(6, F('Castigliano’s 1st Theorem', '$\\Delta_i = \\frac{\\partial U}{\\partial P_i}$', 'Linearly elastic structures')),
  span(6, F('Unit Load Method', '$\\Delta = \\int \\frac{Mm}{EI}\\,dx + \\sum \\frac{PpL}{AE}$', '$m, p$ from unit dummy load'))
)}

${T(['Beam & Loading (Uniform $EI$, Length $L$)', 'Max Slope $\\theta_{\\max}$', 'Max Deflection $\\Delta_{\\max}$'], [
  ['Cantilever, point load $P$ at free end', '$\\dfrac{PL^2}{2EI}$', '$\\dfrac{PL^3}{3EI}$'],
  ['Cantilever, UDL $w$ over full span', '$\\dfrac{wL^3}{6EI}$', '$\\dfrac{wL^4}{8EI}$'],
  ['Cantilever, UVL $w$ at fixed end to $0$ at free', '$\\dfrac{wL^3}{24EI}$', '$\\dfrac{wL^4}{30EI}$'],
  ['Cantilever, moment $M$ at free end', '$\\dfrac{ML}{EI}$', '$\\dfrac{ML^2}{2EI}$'],
  ['SSB, central point load $P$', '$\\dfrac{PL^2}{16EI}$', '$\\dfrac{PL^3}{48EI}$'],
  ['SSB, UDL $w$ over full span', '$\\dfrac{wL^3}{24EI}$', '$\\dfrac{5wL^4}{384EI}$'],
  ['Fixed beam, central point load $P$', '$0$ at ends', '$\\dfrac{PL^3}{192EI}$'],
  ['Fixed beam, UDL $w$ over full span', '$0$ at ends', '$\\dfrac{wL^4}{384EI}$']
])}

${key('<b>Macaulay’s Method</b> is called the <b>method of singularity functions</b> because it uses step brackets $\\langle x - a \\rangle^n$ to write a single bending moment equation across multiple loads.')}

<h3 data-sec="Slope-Deflection & Moment Distribution">5. Slope-Deflection & Moment Distribution (MDM)</h3>
${C('Both are <b>displacement (stiffness)</b> methods where joint rotations ($\\theta$) and sways ($\\Delta$) are the primary unknowns.')}

${F('Slope-Deflection Equation (Member AB)', '$M_{AB} = M_{FAB} + \\frac{2EI}{L}\\left(2\\theta_A + \\theta_B - \\frac{3\\Delta}{L}\\right)$', 'Clockwise moments & rotations positive')}

<div style="margin:8px 0;text-align:center;">
<svg id="sa-fixed" viewBox="0 0 650 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <!-- Left: Fixed far end -->
  <rect x="14" y="10" width="296" height="112" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="162" y="28" text-anchor="middle" font-weight="700" fill="#0f172a">Far End Fixed (B)</text>
  <line x1="65" y1="68" x2="255" y2="68" stroke="#1e293b" stroke-width="2.6"/>
  <!-- Fixed hatching B -->
  <line x1="255" y1="48" x2="255" y2="88" stroke="#334155" stroke-width="2.5"/>
  <line x1="255" y1="52" x2="265" y2="46" stroke="#334155" stroke-width="1.2"/>
  <line x1="255" y1="62" x2="265" y2="56" stroke="#334155" stroke-width="1.2"/>
  <line x1="255" y1="72" x2="265" y2="66" stroke="#334155" stroke-width="1.2"/>
  <line x1="255" y1="82" x2="265" y2="76" stroke="#334155" stroke-width="1.2"/>
  <!-- Moment arrow at A -->
  <path d="M52,55 A16,16 0 1,1 52,81" fill="none" stroke="#2563eb" stroke-width="2"/>
  <polygon points="52,81 58,74 50,72" fill="#2563eb"/>
  <text x="68" y="49" fill="#1d4ed8" font-weight="700">M = 4EI / L</text>
  <text x="68" y="92" fill="#475569" font-size="9.5">for theta = 1 rad at A</text>
  <!-- Carry-over moment at B -->
  <text x="242" y="49" text-anchor="end" fill="#dc2626" font-weight="700">CO = +M/2</text>
  <text x="242" y="92" text-anchor="end" fill="#475569" font-size="9.5">COF = 0.5</text>
  <text x="162" y="112" text-anchor="middle" font-weight="600" fill="#1e3a8a">Stiffness k = 4EI / L</text>

  <!-- Right: Hinged far end -->
  <rect x="340" y="10" width="296" height="112" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="488" y="28" text-anchor="middle" font-weight="700" fill="#0f172a">Far End Hinged / Roller (B)</text>
  <line x1="391" y1="68" x2="581" y2="68" stroke="#1e293b" stroke-width="2.6"/>
  <!-- Hinge B -->
  <polygon points="581,68 571,84 591,84" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
  <!-- Moment arrow at A -->
  <path d="M378,55 A16,16 0 1,1 378,81" fill="none" stroke="#16a34a" stroke-width="2"/>
  <polygon points="378,81 384,74 376,72" fill="#16a34a"/>
  <text x="394" y="49" fill="#15803d" font-weight="700">M = 3EI / L</text>
  <text x="394" y="92" fill="#475569" font-size="9.5">for theta = 1 rad at A</text>
  <!-- Carry-over moment at B -->
  <text x="572" y="49" text-anchor="end" fill="#dc2626" font-weight="700">CO = 0</text>
  <text x="572" y="92" text-anchor="end" fill="#475569" font-size="9.5">COF = 0</text>
  <text x="488" y="112" text-anchor="middle" font-weight="600" fill="#14532d">Stiffness k = 3EI / L</text>
</svg>
</div>

${T(['Fixed Beam Loading', '$M_{FAB}$ (Left, anticlockwise)', '$M_{FBA}$ (Right, clockwise)'], [
  ['Central point load $P$', '$-PL/8$', '$+PL/8$'],
  ['Eccentric load $P$ at $a$ from A, $b$ from B', '$-Pab^2/L^2$', '$+Pa^2b/L^2$'],
  ['UDL $w$ over full span $L$', '$-wL^2/12$', '$+wL^2/12$'],
  ['Settlement $\\Delta$ (B below A)', '$-6EI\\Delta/L^2$', '$-6EI\\Delta/L^2$']
])}

${bento(
  span(6, F('Distribution Factor (DF)', '$DF_i = \\dfrac{k_i}{\\sum k}$', 'Sum of DFs at any joint $= 1$')),
  span(6, F('Carry-Over Factor (COF)', '$0.5$ (fixed far end), $\\; 0$ (hinged)', 'Moment transferred $= \\text{COF} \\times M$'))
)}

<h3 data-sec="Arches">6. Three-Hinged & Two-Hinged Arches</h3>
${C('Arches resist transverse loads primarily by <b>axial compression</b> and minimal bending moment. A <b>three-hinged arch</b> is statically determinate ($D_s = 4 - 3 - 1 = 0$), while a <b>two-hinged arch</b> is indeterminate to degree 1 ($D_s = 1$).')}

<div style="margin:8px 0;text-align:center;">
<svg id="sa-arch" viewBox="0 0 640 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <!-- Arch curve -->
  <path d="M90,106 Q320,-34 550,106" fill="none" stroke="#1e293b" stroke-width="3"/>
  <!-- Hinges A, B, C -->
  <circle cx="90" cy="106" r="5.5" fill="#fff" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="550" cy="106" r="5.5" fill="#fff" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="320" cy="36" r="5.5" fill="#fff" stroke="#dc2626" stroke-width="2.2"/>
  <text x="90" y="124" text-anchor="middle" font-weight="700" fill="#1e3a8a">Hinge A</text>
  <text x="550" y="124" text-anchor="middle" font-weight="700" fill="#1e3a8a">Hinge B</text>
  <text x="320" y="22" text-anchor="middle" font-weight="700" fill="#b91c1c">Crown Hinge C (MC = 0)</text>
  <!-- Horizontal thrust arrows -->
  <line x1="40" y1="106" x2="80" y2="106" stroke="#16a34a" stroke-width="2.2"/>
  <polygon points="82,106 74,101 74,111" fill="#16a34a"/>
  <text x="36" y="102" text-anchor="end" fill="#15803d" font-weight="700">H</text>
  <line x1="600" y1="106" x2="560" y2="106" stroke="#16a34a" stroke-width="2.2"/>
  <polygon points="558,106 566,101 566,111" fill="#16a34a"/>
  <text x="606" y="102" fill="#15803d" font-weight="700">H</text>
  <!-- Span & Rise -->
  <line x1="320" y1="42" x2="320" y2="106" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="326" y="76" fill="#334155" font-weight="600">Rise h</text>
  <line x1="96" y1="106" x2="544" y2="106" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="205" y="101" fill="#475569" font-size="9.5">Span L</text>
  <text x="435" y="101" fill="#475569" font-size="9.5">y = (4h/L²) x(L - x)</text>
</svg>
</div>

${bento(
  span(6, F('Horizontal Thrust (3-Hinged)', '$H = \\dfrac{M_{C,\\text{beam}}}{h}$', 'Since $M_C = 0$ at crown hinge')),
  span(6, F('3-Hinged Parabolic + Full UDL $w$', '$H = \\dfrac{wL^2}{8h}$, $\\; M_x = 0$', 'Zero bending moment everywhere!')),
  span(6, F('2-Hinged Arch (Force Method)', '$H = \\dfrac{\\int M_s y\\,dx}{\\int y^2\\,dx}$', 'Assumes $EI \\propto \\sec\\theta$')),
  span(6, F('Eddy’s Theorem', '$M_x = M_{\\text{beam}} - H y$', 'BM = vertical intercept $\\times H$'))
)}

${trap('In a <b>three-hinged parabolic arch</b> under full-span UDL, BM is zero everywhere. Under a <b>central point load $P$</b>, $H = \\frac{PL}{4h}$ and BM is NOT zero except at the three hinges.')}

<h3 data-sec="Matrix Methods Basics">7. Matrix Methods Basics (Flexibility vs Stiffness)</h3>
${VS(
  ['Flexibility (Force) Method', '<b>Unknowns:</b> Redundant forces ($D_s$)<br><b>Size of $[F]$:</b> $D_s \\times D_s$<br><b>Compatibility:</b> $[\\Delta] + [F][R] = 0$<br><b>Best when:</b> $D_s < D_k$'],
  ['Stiffness (Displacement) Method', '<b>Unknowns:</b> Joint displacements ($D_k$)<br><b>Size of $[K]$:</b> $D_k \\times D_k$<br><b>Equilibrium:</b> $[P] = [K][\\Delta]$<br><b>Best when:</b> $D_k < D_s$']
)}

${key('Both $[F]$ and $[K]$ are <b>square, symmetric, and positive definite</b> matrices, and $[F] = [K]^{-1}$ for the same coordinate system. Diagonal elements are always positive (Maxwell-Betti reciprocal theorem).')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Stiffness of Beam with Hinged Far End (SSC JE 2024)', 'If a unit rotation is caused at end A of a beam AB of length $L = 5\\text{ m}$ with far end B hinged, what moment must be applied at A?', 'For far end hinged, rotational stiffness $k = \\dfrac{3EI}{L} = \\dfrac{3EI}{5} = \\mathbf{0.6\\,EI}$. (If B were fixed, it would be $4EI/5 = 0.8\\,EI$.)')}

${ex('2. Cantilever Slope & Deflection (SSC JE 2024)', 'A cantilever beam of length $L$ carries a point load $P$ at the free end. Given $EI\\frac{dy}{dx} = -P\\left(Lx - \\frac{x^2}{2}\\right)$, find the maximum deflection.', 'Integrate once: $EI\\,y = -P\\left(\\frac{Lx^2}{2} - \\frac{x^3}{6}\\right) + C_1$. At $x = 0$, $y = 0 \\Rightarrow C_1 = 0$. At free end $x = L$: $y_{\\max} = -\\frac{P}{EI}\\left(\\frac{L^3}{2} - \\frac{L^3}{6}\\right) = \\mathbf{-\\dfrac{PL^3}{3EI}}$.')}

${ex('3. Static Indeterminacy of Hinged Frame', 'A 2D rigid portal frame has 2 fixed supports, 2 columns, 1 beam, and 1 internal hinge at the mid-span of the beam (joining 2 segments). Find $D_s$.', 'With 2 segments in the beam: $m = 4$, joints $j = 5$ (2 base + 2 corners + 1 hinge), reactions $r = 6$, release $r_r = m\' - 1 = 2 - 1 = 1$.<br>$D_s = 3m + r - 3j - r_r = 12 + 6 - 15 - 1 = \\mathbf{2}$.')}

${ex('4. Three-Hinged Parabolic Arch Thrust', 'A 3-hinged parabolic arch of span $L = 20\\text{ m}$ and central rise $h = 5\\text{ m}$ carries a UDL of $w = 10\\text{ kN/m}$ over the entire span. Find the horizontal thrust $H$.', '$H = \\dfrac{wL^2}{8h} = \\dfrac{10 \\times 20^2}{8 \\times 5} = \\dfrac{4000}{40} = \\mathbf{100\\text{ kN}}$. Bending moment at every section $= 0$.')}

${ex('5. ILD for Bending Moment', 'A simply supported beam of span $12\\text{ m}$ has a section C at $4\\text{ m}$ from left support A. A point load of $60\\text{ kN}$ moves across the span. Find the maximum BM at C.', 'Max ordinate of ILD for $M_C$ occurs at C itself: $y_{\\max} = \\dfrac{ab}{L} = \\dfrac{4 \\times 8}{12} = \\dfrac{8}{3}\\text{ m}$.<br>$M_{C,\\max} = W \\times y_{\\max} = 60 \\times \\dfrac{8}{3} = \\mathbf{160\\text{ kN}\\cdot\\text{m}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before the exam', [
  '$D_s$: Truss $= m+r-2j$; Frame $= 3m+r-3j-r_r$; Internal hinge release $= m\' - 1$.',
  'Perfect truss: $m = 2j - 3$ (2D). Know both zero-force member rules.',
  'ILD for SSB: $R_A = (L-x)/L$, $V_C$ jump $= +1$, $M_C$ peak $= ab/L$.',
  'Cantilever deflections: $PL^3/3EI$ (point), $wL^4/8EI$ (UDL), $wL^4/30EI$ (UVL).',
  'MDM: Fixed far end $\\Rightarrow k = 4EI/L$, $\\text{COF} = 0.5$. Hinged far end $\\Rightarrow k = 3EI/L$, $\\text{COF} = 0$.',
  '3-hinged parabolic arch + full UDL $\\Rightarrow H = wL^2/(8h)$ and $M_x = 0$ everywhere.',
  'Flexibility uses $D_s$ unknowns; Stiffness uses $D_k$ unknowns; $[F] = [K]^{-1}$.'
])}

{{CTA}}`
