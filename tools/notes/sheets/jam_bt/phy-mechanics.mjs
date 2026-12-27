import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, NCERT, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete 10+2 Physics mechanics revision for IIT JAM BT: units & dimensions, kinematics, Newton’s laws, work-energy, momentum, rotation, gravitation, SHM, elasticity, and fluids.',
  refs: ['NCERT Class XI Physics Part I & II', 'IIT JAM Biotechnology PYQs (2016–2026)'],
  scope: 'Units & dimensions (6), Kinematics (7), Oscillations & SHM (5), Laws of motion (4), Work-energy & collisions (3), Gravitation (2), Rotation & COM (1), Solids & fluids (1).',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '29 total (2016–2026): 14 MCQ, 14 NAT, 1 MSQ'],
  ['Weightage', 'Kinematics (7), Units (6), SHM (5), Laws of Motion (4), Work-Energy (3)'],
  ['Focus', 'Direct formula application, SI/CGS unit conversion, vector triangles, scaling ratios'],
  ['Traps', 'cm vs m in NAT answers, constant-speed work = 0, sig figs with leading zeros, g = 9.8 vs 10'],
])}

${MAP('Big-Picture Mechanics Concept Map', `<svg id="mech-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:system-ui,sans-serif">
  <defs>
    <marker id="mech-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="16" width="112" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="64" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Units &amp; Dims</text>
  <text x="64" y="49" text-anchor="middle" font-size="9.5" fill="#334155">[M, L, T] · Sig Figs</text>

  <rect x="148" y="16" width="116" height="44" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="206" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Kinematics</text>
  <text x="206" y="49" text-anchor="middle" font-size="9.5" fill="#334155">1D · 2D · Relative</text>

  <rect x="292" y="16" width="116" height="44" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="350" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Laws of Motion</text>
  <text x="350" y="49" text-anchor="middle" font-size="9.5" fill="#334155">F = ma · Friction</text>

  <rect x="436" y="16" width="112" height="44" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="492" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Work &amp; Energy</text>
  <text x="492" y="49" text-anchor="middle" font-size="9.5" fill="#334155">W-E · Collisions</text>

  <rect x="572" y="16" width="100" height="44" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="622" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Rotation</text>
  <text x="622" y="49" text-anchor="middle" font-size="9.5" fill="#334155">COM · MI · L</text>

  <line x1="120" y1="38" x2="146" y2="38" stroke="#475569" stroke-width="1.5" marker-end="url(#mech-arr)"/>
  <line x1="264" y1="38" x2="290" y2="38" stroke="#475569" stroke-width="1.5" marker-end="url(#mech-arr)"/>
  <line x1="408" y1="38" x2="434" y2="38" stroke="#475569" stroke-width="1.5" marker-end="url(#mech-arr)"/>
  <line x1="548" y1="38" x2="570" y2="38" stroke="#475569" stroke-width="1.5" marker-end="url(#mech-arr)"/>

  <rect x="78" y="96" width="150" height="44" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="153" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Gravitation</text>
  <text x="153" y="129" text-anchor="middle" font-size="9.5" fill="#334155">g(h,d) · Orbit · Kepler</text>

  <rect x="265" y="96" width="150" height="44" rx="7" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="340" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">SHM &amp; Oscillations</text>
  <text x="340" y="129" text-anchor="middle" font-size="9.5" fill="#334155">Pendulum · Spring</text>

  <rect x="452" y="96" width="150" height="44" rx="7" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="527" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Solids &amp; Fluids</text>
  <text x="527" y="129" text-anchor="middle" font-size="9.5" fill="#334155">Moduli · P = ρgh</text>

  <line x1="350" y1="60" x2="153" y2="94" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mech-arr)"/>
  <line x1="492" y1="60" x2="340" y2="94" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mech-arr)"/>
  <line x1="350" y1="60" x2="527" y2="94" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mech-arr)"/>
</svg>`, 'JAM BT mechanics builds directly from dimensional consistency and kinematics into force-energy analysis, then branches into gravitation, SHM, and fluids.')}

<h3 data-sec="Units, Dimensions &amp; Significant Figures">1. Units, Dimensions &amp; Significant Figures</h3>
${C('Units & dimensions account for <b>6 PYQs (2016–2026)</b>. Most questions test either dimensional exponents (like Torque $[ML^2T^{-2}]$ in 2026 Q41) or significant figures (like $0.00361$ in 2024 Q10). Always convert CGS inputs ($\\text{g}$, $\\text{cm}$, $\\text{g cm}^{-3}$) to SI before substituting.')}

${T(['Physical Quantity', 'SI Unit', 'Dimensional Formula', 'Quick Equivalence / Note'], [
  ['Force ($F = ma$)', 'N ($\\text{kg m s}^{-2}$)', '$[M^1 L^1 T^{-2}]$', '$1\\text{ N} = 10^5\\text{ dyne}$'],
  ['Work / Energy / Torque', 'J or $\\text{N}\\cdot\\text{m}$', '$[M^1 L^2 T^{-2}]$', 'Same dimensions; torque is vector'],
  ['Power ($P = W/t$)', 'W ($\\text{J s}^{-1}$)', '$[M^1 L^2 T^{-3}]$', '$1\\text{ hp} = 746\\text{ W}$'],
  ['Linear Momentum / Impulse', '$\\text{kg m s}^{-1}$', '$[M^1 L^1 T^{-1}]$', '$J = \\Delta p = F\\Delta t$'],
  ['Angular Momentum ($L = r\\times p$)', '$\\text{kg m}^2\\text{ s}^{-1}$', '$[M^1 L^2 T^{-1}]$', 'Same as Planck’s constant $h$'],
  ['Moment of Inertia ($I = mr^2$)', '$\\text{kg m}^2$', '$[M^1 L^2 T^0]$', 'Rotational analog of mass'],
  ['Pressure / Stress / Young’s Modulus', 'Pa ($\\text{N m}^{-2}$)', '$[M^1 L^{-1} T^{-2}]$', '$1\\text{ atm} \\approx 1.013\\times 10^5\\text{ Pa}$'],
  ['Spring Constant ($k = F/x$)', '$\\text{N m}^{-1}$', '$[M^1 L^0 T^{-2}]$', 'Same as surface tension'],
  ['Gravitational Constant ($G$)', '$\\text{N m}^2\\text{ kg}^{-2}$', '$[M^{-1} L^3 T^{-2}]$', '$6.67\\times 10^{-11}$ SI units'],
])}

${bento(
  span(6, F('Density SI Conversion', '$1\\text{ g cm}^{-3} = 10^3\\text{ kg m}^{-3}$', 'Used directly in fluid pressure NATs')),
  span(6, F('Error Propagation ($Z = A^a B^b$)', '$\\frac{\\Delta Z}{Z} = |a|\\frac{\\Delta A}{A} + |b|\\frac{\\Delta B}{B}$', 'Fractional errors always add')),
)}

${DIMCHK('Principle of Homogeneity: Only quantities with identical dimensional formulas can be added, subtracted, or equated. Arguments of $\\sin$, $\\cos$, $\\exp$, and $\\log$ must be dimensionless $[M^0 L^0 T^0]$.')}

${PTS('Significant Figures Rules (2024 Q10)', [
  '<b>All non-zero digits</b> are significant ($1234 \\rightarrow 4$ SF).',
  '<b>Trapped zeros</b> between non-zero digits are significant ($1.005 \\rightarrow 4$ SF).',
  '<b>Leading zeros</b> are NEVER significant ($0.00361 \\rightarrow 3$ SF: $3, 6, 1$).',
  '<b>Trailing zeros</b> after a decimal point are significant ($2.300 \\rightarrow 4$ SF); in scientific notation ($3.60\\times 10^{-3} \\rightarrow 3$ SF).',
  '<b>Exact numbers</b> (counting objects, $2$ in $2\\pi r$) have infinite significant figures.',
])}
${trap('In 2024 Q10, students miscount leading zeros in <b>0.00361</b> as 5 or 6 sig figs. Leading zeros only locate the decimal point; the answer is <b>3</b>.')}

<h3 data-sec="Kinematics: 1D, Relative Motion &amp; Projectiles">2. Kinematics: 1D, Relative Motion &amp; Projectiles</h3>
${C('Kinematics is the <b>highest-yield topic (7 PYQs)</b> in JAM BT Physics. Questions focus on constant-acceleration equations (especially vertical free fall), relative velocity (rain–umbrella), and ground-to-ground projectile range.')}

${bento(
  span(4, F('1st Equation', '$v = u + at$', 'No displacement $s$')),
  span(4, F('2nd Equation', '$s = ut + \\tfrac{1}{2}at^2$', 'No final velocity $v$')),
  span(4, F('3rd Equation', '$v^2 = u^2 + 2as$', 'No time $t$')),
  span(4, F('Max Height (vertical)', '$H = \\frac{u^2}{2g}$', 'At top, $v = 0$')),
  span(4, F('Time of Flight (vertical)', '$T = \\frac{2u}{g}$', 'Ascent = descent = $u/g$')),
  span(4, F('$n$-th Second Displacement', '$s_n = u + \\frac{a}{2}(2n - 1)$', 'For drop from rest: $1:3:5$')),
)}

${key('For a ball dropped from rest ($u=0$), height $h = \\frac{1}{2}gt^2$ and impact speed $v = \\sqrt{2gh}$. For a ball thrown up with speed $u$, it passes every intermediate height $h &lt; H$ twice with the same speed $v = \\sqrt{u^2 - 2gh}$.')}

<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start;margin:10px 0">
<div>
${C('<b>Relative Velocity (Rain–Umbrella, 2023 Q10):</b> If rain falls vertically at $v_r$ and wind blows horizontally from west to east at $v_w$, the resultant rain velocity relative to a standing person tilts toward the east. The umbrella must tilt <b>into the wind</b> (toward the west) at angle $\\theta$ to the vertical:')}
${F('Umbrella Tilt Angle', '$\\tan\\theta = \\frac{v_w}{v_r}$', 'Tilt toward the source of wind (west if wind blows west → east)')}
</div>
<div style="border:1px solid #cbd5e1;border-radius:8px;padding:8px;background:#f8fafc">
<svg id="mech-rain" viewBox="0 0 280 165" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:system-ui,sans-serif">
  <defs>
    <marker id="mech-ra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="mech-rb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="mech-rc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <text x="140" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Rain–Umbrella Vector Triangle</text>
  <line x1="90" y1="30" x2="90" y2="122" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#mech-ra)"/>
  <text x="58" y="80" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1d4ed8">v_r = 40</text>
  <line x1="90" y1="125" x2="178" y2="125" stroke="#dc2626" stroke-width="2.2" marker-end="url(#mech-rb)"/>
  <text x="134" y="142" text-anchor="middle" font-size="10.5" font-weight="600" fill="#dc2626">v_w = 16 (W→E)</text>
  <line x1="90" y1="30" x2="176" y2="122" stroke="#0f766e" stroke-width="2.2" marker-end="url(#mech-rc)"/>
  <text x="155" y="68" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f766e">v_net</text>
  <path d="M 90 58 A 28 28 0 0 0 109 50" fill="none" stroke="#334155" stroke-width="1.4"/>
  <text x="108" y="66" font-size="10" font-weight="700" fill="#334155">θ</text>
  <text x="232" y="100" text-anchor="middle" font-size="9.5" fill="#475569">tan θ = 16/40</text>
  <text x="232" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">θ ≈ 21.8° W</text>
</svg>
</div>
</div>

${MAP('Ground-to-Ground Projectile Trajectory', `<svg id="mech-proj" viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:system-ui,sans-serif">
  <defs>
    <marker id="mech-pa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="mech-pv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <line x1="40" y1="138" x2="600" y2="138" stroke="#334155" stroke-width="1.8" marker-end="url(#mech-pa)"/>
  <line x1="55" y1="145" x2="55" y2="20" stroke="#334155" stroke-width="1.8" marker-end="url(#mech-pa)"/>
  <path d="M 55 138 Q 315 -35 555 138" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="55" y1="138" x2="115" y2="75" stroke="#2563eb" stroke-width="2" marker-end="url(#mech-pv)"/>
  <text x="122" y="72" font-size="11" font-weight="700" fill="#1d4ed8">u</text>
  <path d="M 88 138 A 33 33 0 0 0 78 114" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <text x="95" y="128" font-size="10.5" font-weight="700" fill="#dc2626">θ</text>
  <line x1="305" y1="51" x2="305" y2="138" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="305" cy="51" r="4" fill="#0f766e"/>
  <line x1="305" y1="51" x2="365" y2="51" stroke="#0f766e" stroke-width="1.8" marker-end="url(#mech-pv)"/>
  <text x="372" y="54" font-size="10" font-weight="600" fill="#0f766e">v_x = u cos θ (v_y = 0)</text>
  <text x="275" y="98" text-anchor="end" font-size="10.5" font-weight="700" fill="#0f766e">H_max</text>
  <text x="305" y="155" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Range R = u² sin(2θ) / g</text>
  <text x="555" y="155" text-anchor="middle" font-size="9.5" fill="#475569">(R, 0)</text>
</svg>`, 'At maximum height, vertical velocity is zero while horizontal velocity u cos θ remains constant throughout the flight.')}

${bento(
  span(4, F('Time of Flight', '$T = \\frac{2u\\sin\\theta}{g}$', 'Depends only on $u_y$')),
  span(4, F('Max Height', '$H = \\frac{u^2\\sin^2\\theta}{2g}$', 'Ratio $4H/R = \\tan\\theta$')),
  span(4, F('Horizontal Range', '$R = \\frac{u^2\\sin 2\\theta}{g}$', 'Max at $\\theta=45^\\circ$; same for $\\theta$ and $90^\\circ-\\theta$')),
)}

<h3 data-sec="Laws of Motion, Friction &amp; Circular Dynamics">3. Laws of Motion, Friction &amp; Circular Dynamics</h3>
${C('Newton’s laws connect force to acceleration (<b>4 PYQs</b>). Always draw a Free-Body Diagram (FBD), resolve forces along perpendicular axes, and separate <b>net force</b> from individual applied forces.')}

${DEF('Newton’s Three Laws', '<b>1st Law (Inertia):</b> A body remains at rest or in uniform motion unless acted on by a net external force. <b>2nd Law:</b> $\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a}$ (for constant $m$). <b>3rd Law:</b> Action and reaction are equal in magnitude, opposite in direction, and act on <i>different</i> bodies.')}

<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start;margin:10px 0">
<div>
${bento(
  span(12, F('Static &amp; Kinetic Friction', '$f_s \\le \\mu_s N, \\qquad f_k = \\mu_k N$', 'Generally $\\mu_s &gt; \\mu_k$')),
  span(12, F('Angle of Repose', '$\\tan\\theta_r = \\mu_s$', 'Block just begins to slide down incline')),
  span(12, F('Centripetal Force', '$F_c = \\frac{mv^2}{r} = m\\omega^2 r$', 'Directed radially inward')),
)}
</div>
<div style="border:1px solid #cbd5e1;border-radius:8px;padding:8px;background:#f8fafc">
<svg id="mech-fbd" viewBox="0 0 280 165" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:system-ui,sans-serif">
  <defs>
    <marker id="mech-fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="mech-fr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="mech-fg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <polygon points="35,140 240,140 240,55" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <path d="M 72 140 A 37 37 0 0 0 68 126" fill="none" stroke="#334155" stroke-width="1.3"/>
  <text x="79" y="133" font-size="10" font-weight="700" fill="#334155">θ</text>
  <g transform="translate(155,86) rotate(-22.5)">
    <rect x="-22" y="-18" width="44" height="24" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="0" y="-2" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">m</text>
    <line x1="0" y1="-18" x2="0" y2="-56" stroke="#16a34a" stroke-width="2" marker-end="url(#mech-fg)"/>
    <text x="12" y="-50" font-size="10" font-weight="700" fill="#16a34a">N</text>
    <line x1="22" y1="-6" x2="62" y2="-6" stroke="#dc2626" stroke-width="2" marker-end="url(#mech-fr)"/>
    <text x="64" y="-10" font-size="10" font-weight="700" fill="#dc2626">f</text>
    <line x1="-22" y1="-6" x2="-62" y2="-6" stroke="#1d4ed8" stroke-width="2" marker-end="url(#mech-fa)"/>
    <text x="-58" y="-16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">mg sin θ</text>
  </g>
  <line x1="155" y1="86" x2="155" y2="145" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#mech-fa)"/>
  <text x="172" y="148" font-size="9.5" font-weight="700" fill="#1d4ed8">mg</text>
  <text x="135" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Inclined Plane FBD (N = mg cos θ)</text>
</svg>
</div>
</div>

${VS('Apparent Weight in a Lift', [
  ['Accelerating up ($+a$)', '$N = m(g + a)$ (feels heavier)'],
  ['Accelerating down ($-a$)', '$N = m(g - a)$ (feels lighter)'],
  ['Constant velocity ($a=0$)', '$N = mg$'],
  ['Free fall ($a=g$)', '$N = 0$ (weightlessness)'],
])}
${NCERT('Maximum safe speed on a flat curved road: $v_{\\max} = \\sqrt{\\mu_s r g}$. On a frictionless banked road at angle $\\theta$: $v = \\sqrt{r g \\tan\\theta}$.')}

<h3 data-sec="Work, Energy, Power &amp; Collisions">4. Work, Energy, Power &amp; Collisions</h3>
${C('Work, energy, and power appear in <b>3 PYQs</b>. The classic JAM BT trap is computing $F d \\cos\\theta$ when a body moves at <b>constant speed on a frictionless surface</b> — if there is no acceleration and no friction, the net work done is <b>zero</b> (2024 Q55)!')}

${bento(
  span(4, F('Work Done', '$W = \\vec{F}\\cdot\\vec{s} = Fs\\cos\\theta$', 'Variable force: $W = \\int F\\,dx$')),
  span(4, F('Work–Energy Theorem', '$W_{\\text{net}} = \\Delta K = \\tfrac{1}{2}mv^2 - \\tfrac{1}{2}mu^2$', 'Holds for ALL forces')),
  span(4, F('Power', '$P = \\frac{dW}{dt} = \\vec{F}\\cdot\\vec{v}$', 'Instantaneous power')),
  span(6, F('Potential Energy', '$U_g = mgh, \\qquad U_s = \\tfrac{1}{2}kx^2$', 'Conservative forces only')),
  span(6, F('Momentum–KE Relation', '$K = \\frac{p^2}{2m} \\iff p = \\sqrt{2mK}$', 'At equal $p$, lighter body has more $K$')),
)}

${T(['Collision Type', 'Coefficient $e$', 'Linear Momentum', 'Kinetic Energy', 'Final Speed Note'], [
  ['Elastic', '$e = 1$', 'Conserved', 'Conserved', 'Equal masses swap velocities'],
  ['Inelastic', '$0 &lt; e &lt; 1$', 'Conserved', 'Not conserved (loss)', '$e = (v_2 - v_1)/(u_1 - u_2)$'],
  ['Perfectly Inelastic', '$e = 0$', 'Conserved', 'Max KE loss', 'Bodies stick: $v = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$'],
])}

${trap('Work done is zero when: (1) $F = 0$ (constant speed, no friction), (2) $s = 0$, or (3) $\\vec{F} \\perp \\vec{s}$ (centripetal force, carrying a load horizontally at constant height).')}

<h3 data-sec="Centre of Mass, Rotational Motion &amp; Moment of Inertia">5. Centre of Mass, Rotational Motion &amp; Moment of Inertia</h3>
${C('Rotation &amp; centre of mass (<b>1 PYQ</b>, 2025 Q53) mirrors linear mechanics under $x\\to\\theta$, $v\\to\\omega$, $a\\to\\alpha$, $m\\to I$, $F\\to\\tau$, $p\\to L$.')}

${bento(
  span(6, F('Centre of Mass (2D)', '$x_{\\text{cm}} = \\frac{\\sum m_i x_i}{\\sum m_i}, \\quad y_{\\text{cm}} = \\frac{\\sum m_i y_i}{\\sum m_i}$', 'Origin distance: $r = \\sqrt{x_{\\text{cm}}^2 + y_{\\text{cm}}^2}$')),
  span(6, F('Torque &amp; Angular Momentum', '$\\tau = rF\\sin\\theta = I\\alpha, \\quad L = I\\omega$', 'If $\\tau_{\\text{ext}} = 0$, $I_1\\omega_1 = I_2\\omega_2$')),
  span(6, F('Parallel Axis Theorem', '$I = I_{\\text{cm}} + Md^2$', 'Axis parallel to CM axis at distance $d$')),
  span(6, F('Perpendicular Axis (planar)', '$I_z = I_x + I_y$', 'Valid only for flat 2D laminae')),
)}

${T(['Rigid Body (Mass $M$)', 'Axis through CM', '$I_{\\text{cm}}$', 'Radius of Gyration $k$'], [
  ['Uniform thin rod (length $L$)', 'Perpendicular to rod', '$\\frac{1}{12}ML^2$', '$L/\\sqrt{12}$'],
  ['Thin ring / hoop (radius $R$)', 'Axis perpendicular to plane', '$MR^2$', '$R$'],
  ['Uniform disc / solid cylinder', 'Axis perpendicular to plane', '$\\frac{1}{2}MR^2$', '$R/\\sqrt{2}$'],
  ['Solid sphere (radius $R$)', 'Any diameter', '$\\frac{2}{5}MR^2$', '$\\sqrt{2/5}\\,R$'],
  ['Hollow spherical shell ($R$)', 'Any diameter', '$\\frac{2}{3}MR^2$', '$\\sqrt{2/3}\\,R$'],
])}
${key('In pure rolling without slipping ($v = R\\omega$), total kinetic energy is $K = \\frac{1}{2}Mv^2(1 + k^2/R^2)$. Solid sphere reaches the bottom of an incline first (smallest $k^2/R^2 = 2/5$).')}

<h3 data-sec="Gravitation &amp; Kepler's Laws">6. Gravitation &amp; Kepler's Laws</h3>
${C('Gravitation (<b>2 PYQs</b>) frequently asks scaling ratios for acceleration due to gravity $g = GM/R^2$ (e.g., 2022 Q52) as well as orbital speed, escape speed, and Kepler’s period law.')}

${bento(
  span(4, F('Surface Gravity', '$g = \\frac{GM}{R^2}$', 'Ratio: $g_p/g_e = (M_p/M_e)(R_e/R_p)^2$')),
  span(4, F('Altitude ($h \\ll R$)', '$g_h = g\\left(1 - \\frac{2h}{R}\\right)$', 'Exact: $g/(1+h/R)^2$')),
  span(4, F('Depth ($d$)', '$g_d = g\\left(1 - \\frac{d}{R}\\right)$', 'At centre ($d=R$): $g = 0$')),
  span(6, F('Orbital vs Escape Speed', '$v_o = \\sqrt{\\frac{GM}{R}} = \\sqrt{gR}, \\quad v_e = \\sqrt{2}\\,v_o$', '$v_e \\approx 11.2\\text{ km s}^{-1}$ for Earth')),
  span(6, F('Kepler’s 3rd Law', '$T^2 \\propto a^3$', '$a$ = semi-major axis')),
)}

${MAP('Kepler’s Laws: Elliptical Orbit &amp; Equal Areas', `<svg id="mech-kep" viewBox="0 0 640 155" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:system-ui,sans-serif">
  <ellipse cx="320" cy="80" rx="210" ry="58" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
  <path d="M 190 80 L 112 66 A 210 58 0 0 0 112 94 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2"/>
  <path d="M 190 80 L 520 56 A 210 58 0 0 1 520 104 Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.2"/>
  <circle cx="190" cy="80" r="10" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
  <text x="190" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Sun (Focus)</text>
  <circle cx="110" cy="80" r="4.5" fill="#ea580c"/>
  <text x="72" y="83" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">Perihelion</text>
  <text x="72" y="96" text-anchor="middle" font-size="9" fill="#9a3412">(fastest)</text>
  <circle cx="530" cy="80" r="4.5" fill="#2563eb"/>
  <text x="572" y="83" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Aphelion</text>
  <text x="572" y="96" text-anchor="middle" font-size="9" fill="#1e40af">(slowest)</text>
  <text x="380" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Area A1 = Area A2 in equal time Δt (dA/dt = L / 2m = constant)</text>
  <text x="148" y="83" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">A1</text>
  <text x="415" y="83" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">A2</text>
</svg>`, 'Kepler’s 2nd law is a direct consequence of conservation of angular momentum (L = mvr sin θ = constant).')}

<h3 data-sec="Simple Harmonic Motion (SHM) &amp; Oscillations">7. Simple Harmonic Motion (SHM) &amp; Oscillations</h3>
${C('Oscillations &amp; waves account for <b>5 PYQs</b>. Simple pendulum length scaling ($T\\propto\\sqrt{l}$, 2026 Q22) and vertical spring force constant ($k = mg/x$, 2023 Q47) are favourite recurring NAT/MCQ archetypes.')}

${bento(
  span(4, F('SHM Equation', '$a = -\\omega^2 x$', '$x = A\\sin(\\omega t + \\phi)$')),
  span(4, F('Simple Pendulum', '$T = 2\\pi\\sqrt{\\frac{l}{g}}$', 'Independent of mass $m$')),
  span(4, F('Spring–Mass System', '$T = 2\\pi\\sqrt{\\frac{m}{k}}$', 'At eqm: $kx = mg$')),
  span(6, F('Velocity &amp; Acceleration', '$v = \\omega\\sqrt{A^2 - x^2}, \\quad a_{\\max} = \\omega^2 A$', '$v_{\\max} = \\omega A$ at mean position')),
  span(6, F('Total Energy in SHM', '$E = \\tfrac{1}{2}kA^2 = \\tfrac{1}{2}m\\omega^2 A^2$', '$K = U$ at $x = \\pm A/\\sqrt{2}$')),
)}

${MAP('SHM Energy Distribution vs Displacement x', `<svg id="mech-shm" viewBox="0 0 640 150" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:system-ui,sans-serif">
  <line x1="80" y1="120" x2="560" y2="120" stroke="#334155" stroke-width="1.6"/>
  <line x1="320" y1="128" x2="320" y2="18" stroke="#334155" stroke-width="1.4" stroke-dasharray="3 2"/>
  <line x1="120" y1="30" x2="520" y2="30" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="530" y="34" font-size="10" font-weight="700" fill="#0f766e">E = ½kA²</text>
  <path d="M 120 30 Q 320 210 520 30" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <text x="190" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">U = ½kx²</text>
  <path d="M 120 120 Q 320 -60 520 120" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <text x="450" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">K = ½k(A²−x²)</text>
  <text x="120" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">−A</text>
  <text x="320" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">0 (mean)</text>
  <text x="520" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">+A</text>
</svg>`, 'At x = 0, KE is maximum and PE = 0. At x = ±A, PE is maximum and KE = 0. The two curves intersect at x = ±A/√2.')}

${key('Springs in <b>series</b>: $1/k_{\\text{eq}} = 1/k_1 + 1/k_2$. Springs in <b>parallel</b>: $k_{\\text{eq}} = k_1 + k_2$. If a spring of constant $k$ is cut into $n$ equal pieces, each piece has constant $nk$.')}

<h3 data-sec="Elasticity &amp; Fluid Mechanics">8. Elasticity &amp; Fluid Mechanics</h3>
${C('Solids &amp; fluids (<b>1 PYQ</b>, 2023 Q48) focuses on hydrostatic pressure $P = \\rho g h$, Hooke’s law moduli, buoyancy, and Bernoulli’s equation.')}

${bento(
  span(4, F('Young’s Modulus', '$Y = \\frac{F/A}{\\Delta L/L} = \\frac{FL}{A\\Delta L}$', 'SI unit: Pa ($\\text{N m}^{-2}$)')),
  span(4, F('Bulk Modulus', '$B = -\\frac{\\Delta P}{\\Delta V/V}$', 'Compressibility $= 1/B$')),
  span(4, F('Hydrostatic Pressure', '$P = P_0 + \\rho g h$', 'Gauge pressure $= \\rho g h$')),
  span(6, F('Equation of Continuity', '$A_1 v_1 = A_2 v_2$', 'Incompressible, steady flow')),
  span(6, F('Bernoulli’s Equation', '$P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{const}$', 'Energy conservation per unit volume')),
)}

${NCERT('Archimedes’ Principle: Upthrust (buoyant force) $F_B = \\rho_{\\text{fluid}} V_{\\text{sub}} g$. A body floats when its average density $\\rho_{\\text{body}} \\le \\rho_{\\text{fluid}}$, with submerged fraction $V_{\\text{sub}}/V = \\rho_{\\text{body}}/\\rho_{\\text{fluid}}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Vertical Throw &amp; Unit Trap (JAM BT 2026 Q45)',
  'A ball is thrown vertically upward with speed $19.6\\text{ m/s}$ ($g = 9.8\\text{ m/s}^2$). Find the maximum height reached <b>in cm</b>.',
  '$H = \\frac{u^2}{2g} = \\frac{(19.6)^2}{2\\times 9.8} = 19.6\\text{ m} = \\mathbf{1960\\text{ cm}}$.')}

${ex('2. Average Net Force in Take-off (JAM BT 2025 Q54)',
  'An insect of mass $5\\text{ g}$ accelerates vertically over $100\\text{ cm}$ from rest to $4\\text{ m s}^{-1}$. Find the magnitude of the average net force (in N).',
  '$m = 0.005\\text{ kg}$, $s = 1\\text{ m}$. Using $v^2 = u^2 + 2as$: $a = \\frac{16}{2\\times 1} = 8\\text{ m s}^{-2}$. Thus $F_{\\text{net}} = ma = 0.005\\times 8 = \\mathbf{0.04\\text{ N}}$ (if question asks total push by legs, $N = m(g+a) = 0.005(9.8+8) = \\mathbf{0.089\\text{ N}}$ — matches key 0.08–0.10 N!).')}

${ex('3. Centre of Mass of Equilateral Triangle (JAM BT 2025 Q53)',
  'Masses $100\\text{ g}$, $200\\text{ g}$, $300\\text{ g}$ sit at $A(0,0)$, $B(2,0)$, $C(1,\\sqrt{3})$ of an equilateral triangle of side $2\\text{ m}$. Find the distance of the COM from the origin $A$.',
  '$M = 600\\text{ g}$. $x_{\\text{cm}} = \\frac{100(0)+200(2)+300(1)}{600} = \\frac{7}{6}\\text{ m}$. $y_{\\text{cm}} = \\frac{300\\sqrt{3}}{600} = \\frac{\\sqrt{3}}{2}\\text{ m}$. Distance $r = \\sqrt{(7/6)^2 + (3/4)} = \\sqrt{49/36 + 27/36} = \\sqrt{76/36} = \\mathbf{1.45\\text{ m}}$.')}

${ex('4. Constant-Speed Pulling Trap (JAM BT 2024 Q55)',
  'A $20\\text{ kg}$ box is pulled at <b>constant speed</b> across a frictionless floor by a rope at $45^\\circ$ for $20\\text{ m}$. Find the work done.',
  'Constant speed on a frictionless horizontal floor means $\\Delta K = 0$ and $\\Delta U = 0$. By the work–energy theorem, $W_{\\text{net}} = \\mathbf{0\\text{ J}}$.')}

${ex('5. Hydrostatic Pressure on a Whale (JAM BT 2023 Q48)',
  'Whales dive to $2\\text{ km}$. Ignoring atmospheric pressure, find the pressure in $\\times 10^6\\text{ Pa}$ ($\\rho = 1\\text{ g cm}^{-3}$, $g = 10\\text{ m s}^{-2}$).',
  'Convert to SI: $h = 2000\\text{ m}$, $\\rho = 1000\\text{ kg m}^{-3}$. $P = \\rho g h = 1000\\times 10\\times 2000 = 20\\times 10^6\\text{ Pa} \\Rightarrow \\mathbf{20.0}$.')}

${ex('6. Planet Gravity Scaling (JAM BT 2022 Q52)',
  'A planet has radius $1/4$ and mass $1/80$ of Earth ($g_e = 10\\text{ m/s}^2$). Find $g_p$.',
  '$\\frac{g_p}{g_e} = \\frac{M_p}{M_e}\\left(\\frac{R_e}{R_p}\\right)^2 = \\frac{1}{80}\\times 4^2 = \\frac{16}{80} = 0.2 \\Rightarrow g_p = 0.2\\times 10 = \\mathbf{2.0\\text{ m/s}^2}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Always check output units</b> in NATs: cm vs m (2026 Q45), $\\times 10^6\\text{ Pa}$ vs Pa (2023 Q48), g vs kg.',
  '<b>Check $g$ value</b> given in the stem: $9.8\\text{ m s}^{-2}$ or $10\\text{ m s}^{-2}$.',
  '<b>Dimensional sanity:</b> Torque and Energy are both $[ML^2T^{-2}]$; $k$ is $[MT^{-2}]$; $G$ is $[M^{-1}L^3T^{-2}]$.',
  '<b>Rain–umbrella:</b> Tilt the umbrella <i>into</i> the wind direction at $\\tan\\theta = v_w/v_r$.',
  '<b>Pendulum scaling:</b> $T \\propto \\sqrt{l}$ (doubling length multiplies $T$ by $\\sqrt{2}$).',
  '<b>Constant-speed frictionless motion:</b> Net force = 0 and net work done = 0.',
])}
{{CTA}}`
