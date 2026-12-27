import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Hydrostatics & buoyancy, continuity & Euler–Bernoulli flow, viscosity (Poiseuille, Stokes, Reynolds), surface tension & capillarity, and elastic moduli inter-relations (Y, K, η, σ) — tuned to IIT JAM PH PYQs.',
  refs: ['Halliday, Resnick & Walker — Fundamentals of Physics', 'D. S. Mathur — Elements of Properties of Matter', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Hydrostatics, Archimedes buoyancy, continuity equation (differential & integral), Euler & Bernoulli equations, Torricelli jet, Venturimeter, viscosity, Poiseuille law, Stokes law & terminal velocity, Reynolds number, surface tension, Laplace excess pressure, capillary rise, elastic moduli Y, K, η, σ relations',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '8 tagged (5 MCQ, 3 NAT)'],
  ['Top Subtopic', 'Euler–Bernoulli (7/8 PYQs)'],
  ['Second Focus', 'Continuity ∂ρ/∂t + ∇·J = 0 (1 NAT)'],
  ['Core Traps', 'Gauge vs absolute P; impact P = ρv² (not ½ρv²); Torricelli range symmetry'],
])}

${MAP('Big-Picture Concept Map — Fluids & General Properties of Matter', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="10.5">
  <defs>
    <marker id="fl-m0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="34" rx="7" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="340" y="25" text-anchor="middle" font-weight="700" fill="#1e1b4b">Fluids &amp; Matter</text>
  <text x="340" y="38" text-anchor="middle" font-size="9" fill="#4338ca">Continuum · Conservation Laws</text>

  <line x1="270" y1="44" x2="72" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#fl-m0)"/>
  <line x1="305" y1="44" x2="206" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#fl-m0)"/>
  <line x1="340" y1="44" x2="340" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#fl-m0)"/>
  <line x1="375" y1="44" x2="474" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#fl-m0)"/>
  <line x1="410" y1="44" x2="608" y2="76" stroke="#4f46e5" stroke-width="1.2" marker-end="url(#fl-m0)"/>

  <rect x="10" y="78" width="124" height="58" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="72" y="96" text-anchor="middle" font-weight="700" fill="#0f172a">Hydrostatics</text>
  <text x="72" y="111" text-anchor="middle" font-size="9" fill="#475569">P = P0 + ρgh</text>
  <text x="72" y="124" text-anchor="middle" font-size="9" fill="#475569">Buoyancy · Pascal</text>

  <rect x="144" y="78" width="124" height="58" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="206" y="96" text-anchor="middle" font-weight="700" fill="#78350f">Ideal Flow ★</text>
  <text x="206" y="111" text-anchor="middle" font-size="9" fill="#92400e">Continuity · Euler</text>
  <text x="206" y="124" text-anchor="middle" font-size="9" fill="#92400e">Bernoulli · Torricelli</text>

  <rect x="278" y="78" width="124" height="58" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="340" y="96" text-anchor="middle" font-weight="700" fill="#0f172a">Viscosity</text>
  <text x="340" y="111" text-anchor="middle" font-size="9" fill="#475569">Poiseuille · Stokes</text>
  <text x="340" y="124" text-anchor="middle" font-size="9" fill="#475569">Reynolds Number</text>

  <rect x="412" y="78" width="124" height="58" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="474" y="96" text-anchor="middle" font-weight="700" fill="#0f172a">Surface Tension</text>
  <text x="474" y="111" text-anchor="middle" font-size="9" fill="#475569">Laplace ΔP</text>
  <text x="474" y="124" text-anchor="middle" font-size="9" fill="#475569">Capillary Rise</text>

  <rect x="546" y="78" width="124" height="58" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="608" y="96" text-anchor="middle" font-weight="700" fill="#0f172a">Elasticity</text>
  <text x="608" y="111" text-anchor="middle" font-size="9" fill="#475569">Y, K, η, σ</text>
  <text x="608" y="124" text-anchor="middle" font-size="9" fill="#475569">Inter-relations</text>
</svg>`, 'Stars (★) mark the highest-yield IIT JAM PH PYQ cluster: Euler–Bernoulli & Continuity equations account for all 8 tagged questions (2016–2026).')}

<h3 data-sec="Hydrostatics & Buoyancy">1. Hydrostatics, Pascal's Law & Buoyancy</h3>
${DEF('Hydrostatic Equilibrium', 'A fluid at rest cannot sustain any tangential (shear) stress. Therefore, the force exerted by a static fluid on any surface is strictly normal to the surface, and pressure $P$ at a point is a scalar that acts equally in all directions (Pascal’s law).')}
${C('Integrating the vertical force balance $\\frac{dP}{dz} = -\\rho g$ downward by depth $h$ in an incompressible fluid of uniform density $\\rho$ gives the hydrostatic pressure law. For a fluid in a container accelerating with constant acceleration $\\vec{a}$, the effective gravity is $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$, and free surfaces tilt at angle $\\tan\\alpha = a_x / (g + a_z)$ perpendicular to $\\vec{g}_{\\text{eff}}$.')}
${bento(
  span(6, F('Hydrostatic Pressure', '$P(h) = P_0 + \\rho g h$', '$P - P_0$ is gauge pressure; $P$ is absolute pressure')),
  span(6, F('Buoyant Force (Archimedes)', '$F_B = \\rho_L V_{\\text{sub}} g$', 'Acts upward through the center of buoyancy')),
  span(6, F('Submerged Fraction', '$f = \\dfrac{V_{\\text{sub}}}{V} = \\dfrac{\\rho_{\\text{body}}}{\\rho_L}$', 'Floating equilibrium: $F_B = mg$')),
  span(6, F('Pascal Hydraulic Press', '$\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2},\\; A_1 d_1 = A_2 d_2$', 'Force multiplied; work $F_1 d_1 = F_2 d_2$ conserved')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="10.5">
  <defs>
    <marker id="fl-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
    <marker id="fl-m1r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <!-- Left Panel: Hydrostatic Pressure Profile -->
  <rect x="20" y="14" width="290" height="150" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="165" y="31" text-anchor="middle" font-weight="700" fill="#0f172a">Hydrostatic Pressure vs Depth</text>
  <!-- Fluid column -->
  <rect x="55" y="46" width="85" height="96" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="55" y1="46" x2="140" y2="46" stroke="#1d4ed8" stroke-width="2"/>
  <text x="97" y="42" text-anchor="middle" font-size="9.5" fill="#1e3a8a">P0 (air)</text>
  <!-- Depth arrow -->
  <line x1="42" y1="46" x2="42" y2="142" stroke="#334155" stroke-width="1.2" marker-end="url(#fl-m1)"/>
  <text x="34" y="96" text-anchor="end" font-size="9.5" fill="#334155">h</text>
  <!-- Linear P(h) triangle -->
  <line x1="165" y1="46" x2="165" y2="142" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="165" y1="46" x2="275" y2="142" stroke="#0f766e" stroke-width="2.2"/>
  <line x1="165" y1="142" x2="275" y2="142" stroke="#0f766e" stroke-width="1.2" marker-end="url(#fl-m1)"/>
  <text x="220" y="156" text-anchor="middle" font-size="9.5" fill="#0f766e">P(h) = P0 + ρgh</text>
  <text x="242" y="92" font-size="9" fill="#0f766e">Slope = ρg</text>

  <!-- Right Panel: Archimedes Buoyancy -->
  <rect x="340" y="14" width="320" height="150" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="500" y="31" text-anchor="middle" font-weight="700" fill="#0f172a">Floating Equilibrium (Archimedes)</text>
  <!-- Tank -->
  <rect x="395" y="64" width="140" height="80" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <line x1="395" y1="64" x2="535" y2="64" stroke="#0369a1" stroke-width="2"/>
  <!-- Floating Block (75% submerged) -->
  <rect x="435" y="48" width="60" height="64" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="1.4"/>
  <line x1="435" y1="64" x2="495" y2="64" stroke="#0369a1" stroke-width="1.6" stroke-dasharray="3,2"/>
  <text x="465" y="60" text-anchor="middle" font-size="8.5" fill="#78350f">25%</text>
  <text x="465" y="92" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">75% sub.</text>
  <!-- Forces -->
  <line x1="465" y1="112" x2="465" y2="140" stroke="#b91c1c" stroke-width="2" marker-end="url(#fl-m1r)"/>
  <text x="480" y="136" font-size="9.5" font-weight="600" fill="#b91c1c">mg</text>
  <line x1="465" y1="48" x2="465" y2="34" stroke="#0f766e" stroke-width="2" marker-end="url(#fl-m1)"/>
  <text x="482" y="43" font-size="9.5" font-weight="600" fill="#0f766e">FB</text>
  <!-- Equation note -->
  <text x="598" y="88" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">ρs V g = ρL Vsub g</text>
  <text x="598" y="106" text-anchor="middle" font-size="9.5" fill="#0f766e">⇒ ρL = ρs / 0.75</text>
  <text x="598" y="122" text-anchor="middle" font-size="9.5" fill="#0f766e">= (4/3) ρs</text>
</svg>
</div>

${key('For a floating body with two immiscible liquids of densities $\\rho_1$ and $\\rho_2$ ($\\rho_1 < \\rho_b < \\rho_2$), the fraction submerged in the denser liquid is $f_2 = \\frac{\\rho_b - \\rho_1}{\\rho_2 - \\rho_1}$.')}
${trap('<b>Apparent weight in a fluid</b> is $W_{\\text{app}} = W_{\\text{air}} - F_B = \\rho_s V g (1 - \\rho_L/\\rho_s)$. Never confuse the volume of the <i>entire</i> object $V$ with the <i>submerged</i> volume $V_{\\text{sub}}$ when floating.')}

<h3 data-sec="Continuity Equation">2. Equation of Continuity (Integral & Differential)</h3>
${C('Conservation of mass in a fluid states that the net rate of mass flowing out of any closed control volume $V$ must equal the rate of decrease of mass inside $V$. Defining the mass current density $\\vec{J} = \\rho \\vec{v}$ (units: $\\text{kg}\\,\\text{m}^{-2}\\,\\text{s}^{-1}$), we apply the divergence theorem:')}
${DERIVE([
  'Start from integral mass conservation: $\\displaystyle \\frac{d}{dt} \\int_V \\rho\\,dV = -\\oint_S (\\rho\\vec{v})\\cdot d\\vec{A}$.',
  'Apply Gauss’s divergence theorem to the surface integral: $\\displaystyle \\int_V \\frac{\\partial \\rho}{\\partial t}\\,dV = -\\int_V \\nabla\\cdot(\\rho\\vec{v})\\,dV$.',
  'Since the control volume $V$ is arbitrary, the integrand vanishes identically: $\\displaystyle \\frac{\\partial \\rho}{\\partial t} + \\nabla\\cdot\\vec{J} = 0$.',
])}
${bento(
  span(6, F('Differential Continuity', '$\\dfrac{\\partial \\rho}{\\partial t} + \\nabla \\cdot (\\rho \\vec{v}) = 0$', 'General compressible, unsteady flow')),
  span(6, F('Incompressible Flow', '$\\nabla \\cdot \\vec{v} = 0 \\iff A_1 v_1 = A_2 v_2 = Q$', 'Constant $\\rho$; volume flux $Q$ conserved')),
)}
${VS('Steady vs Unsteady · Compressible vs Incompressible',
  ['Steady flow ($\\partial/\\partial t = 0$)', 'Unsteady flow ($\\partial/\\partial t \\neq 0$)'],
  [
    ['Continuity', '$\\nabla\\cdot(\\rho\\vec{v}) = 0$', '$\\partial\\rho/\\partial t = -\\nabla\\cdot\\vec{J}$'],
    ['Streamlines & pathlines', 'Coincide identically', 'Generally differ in time'],
    ['JAM PH Example', 'Pipe / Venturimeter / Torricelli', '2022 Q55: integrate $\\partial\\rho/\\partial t$ in $t$'],
  ]
)}
${trap('In <b>2022 Q55</b>, $\\vec{J}(x,y,z,t)$ is given directly as a function of $x,y,z,t$ — do NOT multiply by $\\rho$ again! Just compute $\\partial\\rho/\\partial t = -\\nabla\\cdot\\vec{J}$ and integrate with respect to $t$ from $0$ to $1$.')}

<h3 data-sec="Euler & Bernoulli Equations">3. Euler's Equation & Bernoulli's Principle</h3>
${DEF('Ideal Fluid', 'A fluid that is <b>incompressible</b> ($\\rho = \\text{const}$), <b>non-viscous</b> ($\\eta = 0$), and in <b>steady, streamline</b> flow. Euler’s equation is simply Newton’s second law per unit volume for an ideal fluid.')}
${bento(
  span(12, F('Euler’s Equation of Motion', '$\\rho \\left( \\dfrac{\\partial \\vec{v}}{\\partial t} + (\\vec{v} \\cdot \\nabla)\\vec{v} \\right) = -\\nabla P + \\rho \\vec{g}$', 'Material derivative $D\\vec{v}/Dt$ on left; pressure-gradient + body force on right')),
  span(12, F('Bernoulli’s Equation (along a streamline)', '$P + \\dfrac{1}{2}\\rho v^2 + \\rho g y = \\text{constant}$', 'Pressure energy + KE + PE per unit volume is conserved')),
  span(6, F('Head Form (length units)', '$\\dfrac{P}{\\rho g} + \\dfrac{v^2}{2g} + y = H$', 'Pressure head + velocity head + elevation head')),
  span(6, F('Torricelli’s Efflux Speed', '$v = \\sqrt{2g(h - h_1)}$', 'Hole at height $h_1$ from ground; water surface at $h$')),
  span(6, F('Jet Horizontal Range', '$D = 2\\sqrt{h_1(h - h_1)}$', 'Max range $D_{\\max} = h$ at $h_1 = h/2$')),
  span(6, F('Venturimeter Flow Rate', '$Q = A_1 A_2 \\sqrt{\\dfrac{2\\Delta P}{\\rho(A_1^2 - A_2^2)}}$', 'Horizontal pipe: $\\Delta P = P_1 - P_2 = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="10.5">
  <defs>
    <marker id="fl-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="fl-m2g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <!-- Ground -->
  <line x1="20" y1="152" x2="660" y2="152" stroke="#334155" stroke-width="2"/>
  <!-- Left Panel: Torricelli Tank -->
  <rect x="45" y="28" width="90" height="124" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
  <line x1="45" y1="28" x2="135" y2="28" stroke="#1e40af" stroke-width="2"/>
  <!-- Small hole at h1 -->
  <rect x="133" y="88" width="6" height="8" fill="#ffffff" stroke="none"/>
  <!-- Parabolic jet -->
  <path d="M 135 92 Q 215 92 275 152" fill="none" stroke="#2563eb" stroke-width="2.4" marker-end="url(#fl-m2)"/>
  <!-- Height markers -->
  <line x1="30" y1="28" x2="30" y2="152" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="23" y="92" text-anchor="end" font-weight="600" fill="#0f172a">h</text>
  <line x1="150" y1="92" x2="150" y2="152" stroke="#0f766e" stroke-width="1.2"/>
  <text x="163" y="125" font-size="9.5" fill="#0f766e">h1</text>
  <line x1="150" y1="28" x2="150" y2="92" stroke="#b45309" stroke-width="1.2"/>
  <text x="172" y="62" font-size="9.5" fill="#b45309">h − h1</text>
  <!-- Range D -->
  <line x1="135" y1="164" x2="275" y2="164" stroke="#0f766e" stroke-width="1.3" marker-start="url(#fl-m2g)" marker-end="url(#fl-m2g)"/>
  <text x="205" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">D = 2√[h1(h − h1)]</text>
  <text x="180" y="18" text-anchor="middle" font-weight="700" fill="#0f172a">Torricelli Jet (2024 Q24)</text>

  <!-- Right Panel: Diverging Conical Pipe (2016 Q30) -->
  <rect x="355" y="12" width="305" height="132" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="507" y="28" text-anchor="middle" font-weight="700" fill="#0f172a">Diverging Conical Pipe (2016 Q30)</text>
  <!-- Cone walls -->
  <polygon points="385,68 625,42 625,112 385,86" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <!-- Streamlines -->
  <line x1="385" y1="77" x2="618" y2="77" stroke="#2563eb" stroke-width="1.4" marker-end="url(#fl-m2)"/>
  <path d="M 385 72 Q 505 64 618 55" fill="none" stroke="#60a5fa" stroke-width="1.1"/>
  <path d="M 385 82 Q 505 90 618 99" fill="none" stroke="#60a5fa" stroke-width="1.1"/>
  <!-- Annotations -->
  <text x="382" y="102" text-anchor="middle" font-size="9" fill="#1e3a8a">A0, P0, v0</text>
  <text x="615" y="126" text-anchor="end" font-size="9" fill="#0f766e">A(x)↑ ⇒ v(x)↓ ⇒ P(x)↑</text>
  <text x="507" y="138" text-anchor="middle" font-size="9" fill="#475569">P(x) = P0 + ½ρv0²[1 − (A0/A(x))²]</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="10">
  <defs>
    <marker id="fl-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <text x="340" y="16" text-anchor="middle" font-weight="700" fill="#0f172a">Venturimeter — Constriction Increases Speed &amp; Drops Pressure</text>
  <!-- Pipe outline -->
  <path d="M 60 36 L 200 36 L 265 56 L 395 56 L 460 36 L 620 36 L 620 96 L 460 96 L 395 76 L 265 76 L 200 96 L 60 96 Z" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <!-- Flow arrows -->
  <line x1="90" y1="66" x2="175" y2="66" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#fl-m3)"/>
  <line x1="275" y1="66" x2="385" y2="66" stroke="#dc2626" stroke-width="2.2" marker-end="url(#fl-m3)"/>
  <line x1="485" y1="66" x2="585" y2="66" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#fl-m3)"/>
  <text x="132" y="54" text-anchor="middle" font-weight="600" fill="#1e1b4b">A1, v1 (slow)</text>
  <text x="132" y="84" text-anchor="middle" fill="#4338ca">P1 (high)</text>
  <text x="330" y="50" text-anchor="middle" font-weight="700" fill="#991b1b">A2 &lt; A1, v2 (fast)</text>
  <text x="330" y="90" text-anchor="middle" font-weight="600" fill="#b91c1c">P2 &lt; P1 (low)</text>
  <text x="535" y="54" text-anchor="middle" font-weight="600" fill="#1e1b4b">A1, v1 (slow)</text>
  <text x="535" y="84" text-anchor="middle" fill="#4338ca">P1 (recovered)</text>
  <text x="340" y="118" text-anchor="middle" font-size="9.5" fill="#475569">Pitot tube uses same principle at stagnation point (v2 = 0):  v = √[2(Pstag − Pstatic) / ρ]</text>
</svg>
</div>

${key('<b>Range symmetry in Torricelli’s tank:</b> holes at height $h_1$ and $(h - h_1)$ give the <i>exact same</i> horizontal range $D$. Maximum range occurs at the midpoint $h_1 = h/2$, where $D_{\\max} = h$.')}
${trap('<b>Dynamic impact pressure on a flat plate (2023 Q25):</b> when a vertical jet of speed $v$ strikes a flat plate and spreads horizontally (final vertical velocity $= 0$), the force per unit area is $\\Delta P = \\frac{\\dot{m} v}{A} = \\rho v^2$ (NOT $\\frac{1}{2}\\rho v^2$!).')}

<h3 data-sec="Viscosity, Poiseuille & Stokes">4. Viscosity, Poiseuille's Law, Stokes' Law & Reynolds Number</h3>
${C('Real fluids resist relative sliding between adjacent layers via internal friction (viscosity $\\eta$, SI unit $\\text{Pa}\\cdot\\text{s} = \\text{kg}\\,\\text{m}^{-1}\\,\\text{s}^{-1}$, CGS unit Poise where $1\\,\\text{Pa}\\cdot\\text{s} = 10\\,\\text{Poise}$). Newton’s law of viscosity gives the shear stress $\\tau = F/A = \\eta \\frac{dv}{dy}$.')}
${bento(
  span(6, F('Poiseuille Pipe Flow Rate', '$Q = \\dfrac{\\pi \\Delta P R^4}{8 \\eta L}$', 'Strong $R^4$ dependence; hydraulic resistance $R_h = \\frac{8\\eta L}{\\pi R^4}$')),
  span(6, F('Parabolic Velocity Profile', '$v(r) = \\dfrac{\\Delta P}{4\\eta L}(R^2 - r^2) = v_{\\max}\\!\\left(1 - \\dfrac{r^2}{R^2}\\right)$', 'Average speed $\\bar{v} = v_{\\max}/2$')),
  span(6, F('Stokes’ Drag Force', '$F_d = 6\\pi \\eta r v$', 'Valid for small sphere in laminar regime ($Re \\ll 1$)')),
  span(6, F('Terminal Velocity', '$v_t = \\dfrac{2 r^2 (\\rho_s - \\rho_L) g}{9 \\eta}$', 'Balance: $mg = F_B + 6\\pi\\eta r v_t$')),
  span(12, F('Reynolds Number', '$Re = \\dfrac{\\rho v D}{\\eta}$', 'Dimensionless ratio of inertial to viscous forces: $Re < 2000$ laminar; $2000$–$4000$ transitional; $Re > 4000$ turbulent')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="10">
  <defs>
    <marker id="fl-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="fl-m4r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
    <marker id="fl-m4g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <!-- Left Panel: Poiseuille parabolic profile -->
  <rect x="18" y="12" width="320" height="124" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="178" y="28" text-anchor="middle" font-weight="700" fill="#0f172a">Poiseuille Laminar Flow in Pipe</text>
  <line x1="50" y1="42" x2="310" y2="42" stroke="#334155" stroke-width="2"/>
  <line x1="50" y1="118" x2="310" y2="118" stroke="#334155" stroke-width="2"/>
  <line x1="50" y1="80" x2="310" y2="80" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <!-- Parabola -->
  <path d="M 100 42 Q 250 80 100 118" fill="none" stroke="#2563eb" stroke-width="2"/>
  <line x1="100" y1="80" x2="173" y2="80" stroke="#2563eb" stroke-width="1.6" marker-end="url(#fl-m4)"/>
  <line x1="100" y1="62" x2="148" y2="62" stroke="#2563eb" stroke-width="1.2" marker-end="url(#fl-m4)"/>
  <line x1="100" y1="98" x2="148" y2="98" stroke="#2563eb" stroke-width="1.2" marker-end="url(#fl-m4)"/>
  <text x="182" y="83" font-size="9.5" font-weight="600" fill="#1d4ed8">vmax</text>
  <text x="72" y="40" font-size="8.5" fill="#475569">v = 0 (no-slip)</text>
  <text x="235" y="106" font-size="9" fill="#475569">v̄ = ½ vmax</text>

  <!-- Right Panel: Stokes Terminal Velocity -->
  <rect x="358" y="12" width="304" height="124" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="28" text-anchor="middle" font-weight="700" fill="#0f172a">Falling Sphere (Terminal Velocity)</text>
  <circle cx="465" cy="78" r="18" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
  <text x="465" y="82" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">r, ρs</text>
  <!-- Weight down -->
  <line x1="465" y1="96" x2="465" y2="128" stroke="#b91c1c" stroke-width="2" marker-end="url(#fl-m4r)"/>
  <text x="478" y="122" font-size="9.5" font-weight="600" fill="#b91c1c">mg</text>
  <!-- Buoyancy + Drag up -->
  <line x1="455" y1="60" x2="455" y2="38" stroke="#0f766e" stroke-width="1.8" marker-end="url(#fl-m4g)"/>
  <text x="440" y="46" text-anchor="end" font-size="9" fill="#0f766e">FB</text>
  <line x1="475" y1="60" x2="475" y2="38" stroke="#2563eb" stroke-width="1.8" marker-end="url(#fl-m4)"/>
  <text x="488" y="46" font-size="9" fill="#2563eb">6πηrvt</text>
  <!-- Equation -->
  <text x="588" y="74" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">a = 0 at v = vt</text>
  <text x="588" y="92" text-anchor="middle" font-size="9" fill="#475569">vt ∝ r² (ρs − ρL) / η</text>
</svg>
</div>

${key('<b>Temperature effect on viscosity:</b> For <b>liquids</b>, $\\eta$ decreases exponentially with $T$ (cohesive forces weaken). For <b>gases</b>, $\\eta \\propto \\sqrt{T}$ increases with $T$ (faster momentum transfer).')}

<h3 data-sec="Surface Tension & Capillarity">5. Surface Tension, Laplace Excess Pressure & Capillary Rise</h3>
${C('Surface tension $T$ (or $\\gamma$, unit $\\text{N/m} = \\text{J/m}^2$) is the force per unit length acting tangentially in the liquid surface, equal numerically to the surface energy per unit area. Because a curved interface pulls inward toward its center of curvature, the pressure on the <i>concave</i> side exceeds the pressure on the <i>convex</i> side by the Young–Laplace excess pressure.')}
${MATRIX('Excess Pressure ΔP (Young–Laplace)', [
  ['System / Interface', 'No. of free surfaces', 'Excess pressure ΔP'],
  ['Liquid drop (in air)', '1', '$\\Delta P = 2T / R$'],
  ['Soap bubble (in air)', '2 (inner + outer)', '$\\Delta P = 4T / R$'],
  ['Air bubble (inside liquid)', '1', '$\\Delta P = 2T / R$'],
  ['Cylindrical liquid jet', '1', '$\\Delta P = T / R$'],
  ['General principal radii $R_1, R_2$', '1', '$\\Delta P = T\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)$'],
])}
${bento(
  span(6, F('Capillary Rise (Jurin’s Law)', '$h = \\dfrac{2 T \\cos\\theta}{\\rho g r}$', 'Positive ($h>0$) for wetting ($\\theta < 90^\\circ$); depression for Hg ($\\theta > 90^\\circ$)')),
  span(6, F('Work to Blow Soap Bubble', '$W = T \\Delta A = 8\\pi R^2 T$', 'Factor of 2 for inner & outer surfaces')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="10">
  <defs>
    <marker id="fl-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <text x="180" y="18" text-anchor="middle" font-weight="700" fill="#0f172a">Capillary Rise (θ &lt; 90°, e.g., water in glass)</text>
  <!-- Bath -->
  <rect x="75" y="102" width="210" height="30" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="75" y1="102" x2="285" y2="102" stroke="#1d4ed8" stroke-width="1.6"/>
  <!-- Tube -->
  <rect x="162" y="28" width="36" height="86" fill="#e0f2fe" stroke="#334155" stroke-width="1.5"/>
  <!-- Concave meniscus -->
  <path d="M 162 42 Q 180 56 198 42" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <!-- Height h -->
  <line x1="215" y1="48" x2="215" y2="102" stroke="#0f766e" stroke-width="1.3" marker-start="url(#fl-m5)" marker-end="url(#fl-m5)"/>
  <text x="225" y="78" font-weight="600" fill="#0f766e">h</text>
  <!-- Contact angle -->
  <text x="148" y="42" text-anchor="end" font-size="9" fill="#0f766e">θ</text>
  <text x="180" y="37" text-anchor="middle" font-size="8.5" fill="#1e3a8a">2r</text>
  <!-- Right Panel: Key note -->
  <rect x="340" y="26" width="320" height="96" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="500" y="48" text-anchor="middle" font-weight="700" fill="#0f172a">Insufficient-Length Tube Rule</text>
  <text x="500" y="70" text-anchor="middle" font-size="9.5" fill="#334155">If tube length h′ &lt; h, liquid rises to the top</text>
  <text x="500" y="86" text-anchor="middle" font-size="9.5" fill="#334155">and flattens its meniscus (does NOT overflow):</text>
  <text x="500" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">h′ R′ = h R = 2T / (ρg)</text>
</svg>
</div>

<h3 data-sec="Elasticity & Moduli Relations">6. Elasticity & Inter-relations of Moduli (Y, K, η, σ)</h3>
${C('Within the elastic limit (Hooke’s law), stress is directly proportional to strain. For a homogeneous, isotropic elastic solid, only <b>two</b> of the four constants — Young’s modulus $Y$, Bulk modulus $K$, Shear modulus (modulus of rigidity) $\\eta$, and Poisson’s ratio $\\sigma$ — are independent.')}
${MATRIX('Elastic Moduli Definitions', [
  ['Modulus', 'Formula', 'Physical meaning'],
  ['Young’s Modulus $Y$', '$\\dfrac{F/A}{\\Delta L/L}$', 'Resistance to uniaxial stretching/compression'],
  ['Bulk Modulus $K$', '$-\\dfrac{\\Delta P}{\\Delta V/V}$', 'Resistance to uniform hydrostatic compression ($\\beta = 1/K$ compressibility)'],
  ['Shear Modulus $\\eta$', '$\\dfrac{F_t/A}{\\theta}$', 'Resistance to shape change at constant volume'],
  ['Poisson’s Ratio $\\sigma$', '$-\\dfrac{\\Delta d/d}{\\Delta L/L}$', 'Lateral contraction per unit longitudinal extension'],
])}
${bento(
  span(4, F('Relation 1', '$Y = 3K(1 - 2\\sigma)$', 'Since $K > 0 \\Rightarrow \\sigma < \\frac{1}{2}$')),
  span(4, F('Relation 2', '$Y = 2\\eta(1 + \\sigma)$', 'Since $\\eta > 0 \\Rightarrow \\sigma > -1$')),
  span(4, F('Relation 3', '$\\dfrac{9}{Y} = \\dfrac{3}{\\eta} + \\dfrac{1}{K}$', 'Eliminates $\\sigma$ directly')),
  span(6, F('Poisson’s Ratio from K, η', '$\\sigma = \\dfrac{3K - 2\\eta}{6K + 2\\eta}$', 'Theoretical range: $-1 < \\sigma < \\frac{1}{2}$')),
  span(6, F('Elastic Energy Density', '$u = \\dfrac{1}{2}(\\text{stress})(\\text{strain}) = \\dfrac{1}{2}Y\\varepsilon^2$', 'Work stored per unit volume')),
)}
${trap('For an <b>incompressible</b> solid ($K \\to \\infty$), $\\sigma = 0.5$ and $Y = 3\\eta$. Typical metals have $\\sigma \\approx 0.25$–$0.35$. Never confuse $\\sigma$ outside $(-1, 0.5)$ — such materials violate thermodynamic stability ($K>0, \\eta>0$).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Differential Continuity Equation [JAM PH 2022 Q55 · NAT]',
  'A current density for a fluid flow is given by $\\vec{J}(x,y,z,t) = \\dfrac{8e^t}{1+x^2+y^2+z^2}\\hat{x}$. At $t=0$, mass density $\\rho(x,y,z,0) = 1$. Find $\\rho(1,1,1,1)$.',
  'Using $\\frac{\\partial\\rho}{\\partial t} = -\\nabla\\cdot\\vec{J} = -\\frac{\\partial J_x}{\\partial x}$:<br/>$\\frac{\\partial J_x}{\\partial x} = 8e^t \\cdot \\frac{-2x}{(1+x^2+y^2+z^2)^2} = \\frac{-16x e^t}{(1+x^2+y^2+z^2)^2}$.<br/>So $\\frac{\\partial\\rho}{\\partial t} = \\frac{16x e^t}{(1+x^2+y^2+z^2)^2}$.<br/>Integrating from $t=0$ to $t=1$: $\\rho(x,y,z,1) - 1 = \\frac{16x (e - 1)}{(1+x^2+y^2+z^2)^2}$.<br/>At $(1,1,1)$: $1+x^2+y^2+z^2 = 4$, so $\\rho(1,1,1,1) = 1 + \\frac{16(e-1)}{16} = e \\approx \\mathbf{2.72}$.')}

${ex('2. Torricelli Jet Range [JAM PH 2024 Q24 · MCQ]',
  'A tank filled with water up to height $h$ has a small hole at height $h_1$ from the ground ($h_1 < h$). The emerging jet hits the ground at horizontal distance $D$. Find $D$ and the condition for $D_{\\max}$.',
  'Efflux speed: $v = \\sqrt{2g(h-h_1)}$. Time to fall distance $h_1$: $t = \\sqrt{2h_1/g}$.<br/>Range: $D = v t = \\sqrt{2g(h-h_1)}\\sqrt{\\frac{2h_1}{g}} = \\mathbf{2\\sqrt{h_1(h-h_1)}}$.<br/>Maximizing $h_1(h-h_1)$ gives $h_1 = h/2$ and $D_{\\max} = h$.')}

${ex('3. Impact Pressure of Falling Water Jet [JAM PH 2023 Q25 · MCQ]',
  'Water flows down through a hole at the bottom of a tank with speed $v_0 = 5\\,\\text{m/s}$, falls vertically a distance $s = 0.1\\,\\text{m}$ onto a flat plate, and spreads horizontally. Find the pressure (in $\\text{kN/m}^2$) exerted on the plate ($g = 9.8\\,\\text{m/s}^2$, $\\rho = 1000\\,\\text{kg/m}^3$).',
  'Speed just before striking the plate: $v^2 = v_0^2 + 2gs = 25 + 2(9.8)(0.1) = 26.96\\,\\text{m}^2/\\text{s}^2$.<br/>Impact pressure (momentum destroyed per unit time per unit area): $P = \\rho v^2 = 1000 \\times 26.96 = 26{,}960\\,\\text{Pa} \\approx \\mathbf{27\\,\\text{kN/m}^2}$.')}

${ex('4. Horizontal Pipe Bernoulli [JAM PH 2020 Q43 · NAT]',
  'Water flows horizontally at absolute pressure $P_1 = 4\\times 10^5\\,\\text{Pa}$ and speed $v_1 = 6\\,\\text{m/s}$. If it exits at $P_2 = 10^5\\,\\text{Pa}$, find $v_2$ ($\\rho = 1000\\,\\text{kg/m}^3$).',
  '$P_1 + \\frac{1}{2}\\rho v_1^2 = P_2 + \\frac{1}{2}\\rho v_2^2 \\Rightarrow \\frac{1}{2}(1000)(v_2^2 - 36) = 3\\times 10^5$.<br/>$v_2^2 - 36 = 600 \\Rightarrow v_2 = \\sqrt{636} \\approx \\mathbf{25.2\\,\\text{m/s}}$.')}

${ex('5. Syringe Ejection Speed [JAM PH 2018 Q54 · NAT]',
  'A syringe exerts a pressure of $1.5\\,\\text{atm}$ to release water horizontally into air ($1\\,\\text{atm} = 10^5\\,\\text{Pa}$, $\\rho = 10^3\\,\\text{kg/m}^3$). Find the ejection speed.',
  'Pressure difference $\\Delta P = (1.5 - 1)\\times 10^5 = 0.5\\times 10^5\\,\\text{Pa}$.<br/>From Bernoulli (ignoring plunger speed): $\\frac{1}{2}\\rho v^2 = \\Delta P \\Rightarrow v = \\sqrt{\\frac{2\\times 0.5\\times 10^5}{10^3}} = \\sqrt{100} = \\mathbf{10\\,\\text{m/s}}$.')}

${ex('6. Floating Object Density [JAM PH 2021 Q04 · MCQ]',
  'An object of density $\\rho$ floats in a liquid with $75\\%$ of its volume submerged. Find the density of the liquid.',
  'In equilibrium, weight equals buoyant force: $\\rho V g = \\rho_L (0.75 V) g \\Rightarrow \\rho_L = \\dfrac{\\rho}{0.75} = \\mathbf{\\dfrac{4}{3}\\rho}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the JAM PH hall', [
  'Differential continuity: $\\partial\\rho/\\partial t + \\nabla\\cdot\\vec{J} = 0$ — check whether $\\vec{J}$ is given directly or $\\vec{v}$ is given.',
  'Bernoulli: always check <b>gauge vs absolute</b> pressure; in horizontal pipes, $P\\downarrow \\iff v\\uparrow$.',
  'Torricelli: $v = \\sqrt{2g(h-h_1)}$ and $D = 2\\sqrt{h_1(h-h_1)}$ with $D_{\\max} = h$ at $h_1 = h/2$.',
  'Jet hitting a flat plate: $P = \\rho v^2$ (momentum flux), NOT $\\frac{1}{2}\\rho v^2$.',
  'Poiseuille $Q \\propto R^4$, Stokes $v_t \\propto r^2(\\rho_s-\\rho_L)/\\eta$, Reynolds $Re = \\rho v D / \\eta$.',
  'Surface tension: drop $\\Delta P = 2T/R$, soap bubble $\\Delta P = 4T/R$, capillary rise $h = 2T\\cos\\theta/(\\rho g r)$.',
  'Elasticity: $Y = 3K(1-2\\sigma) = 2\\eta(1+\\sigma)$, $\\frac{9}{Y} = \\frac{3}{\\eta} + \\frac{1}{K}$, and $-1 < \\sigma < 0.5$.',
])}
{{CTA}}`
