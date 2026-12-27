import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, NCERT, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet for Particle Systems: centre of mass, variable-mass rocket motion, 1D/2D collisions in Lab & CM frames, angular momentum, torque, and conservation laws.',
  refs: ['Kleppner & Kolenkow — An Introduction to Mechanics', 'D. S. Mathur — Mechanics', 'IIT JAM PH Official PYQs (2016–2026)'],
  scope: 'Centre of mass (discrete & continuous), linear momentum & impulse, Galilean invariance, constant-power motion, variable-mass systems (rocket equation, chains), 1D & 2D collisions (coefficient of restitution, Lab vs CM frame), angular momentum & torque, energy & phase-space plots',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '14 questions (8 MCQ · 4 NAT · 2 MSQ)'],
  ['Subtopic split', 'Collisions (7) · Conservation laws (6) · Centre of mass (1)'],
  ['High-yield focus', '2D elastic collisions, inelastic + spring, bouncing ball, constant-power motion, L–τ angle'],
  ['Top traps', 'Mixing Lab & CM angles · Using ΔK = 0 for inelastic collisions · Forgetting factor of 2 in bouncing time'],
])}

${MAP('Big-Picture Concept Map — System of Particles', `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="ps-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="8" width="200" height="36" rx="8" fill="#1e293b" stroke="#0f172a"/>
  <text x="340" y="30" text-anchor="middle" fill="#f8fafc" font-weight="700" font-size="12">System of N Particles</text>

  <line x1="270" y1="44" x2="95" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#ps-arr)"/>
  <line x1="340" y1="44" x2="340" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#ps-arr)"/>
  <line x1="410" y1="44" x2="585" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#ps-arr)"/>

  <rect x="12" y="76" width="166" height="40" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="95" y="93" text-anchor="middle" fill="#1e3a8a" font-weight="700">Centre of Mass (CM)</text>
  <text x="95" y="108" text-anchor="middle" fill="#334155" font-size="10">M·a_cm = F_ext</text>

  <rect x="246" y="76" width="188" height="40" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="340" y="93" text-anchor="middle" fill="#92400e" font-weight="700">Momentum &amp; Collisions</text>
  <text x="340" y="108" text-anchor="middle" fill="#334155" font-size="10">1D/2D · e · Lab vs CM</text>

  <rect x="498" y="76" width="170" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
  <text x="583" y="93" text-anchor="middle" fill="#065f46" font-weight="700">Energy &amp; Angular Mom.</text>
  <text x="583" y="108" text-anchor="middle" fill="#334155" font-size="10">K = K_cm + K_rel · τ = dL/dt</text>

  <line x1="95" y1="116" x2="95" y2="132" stroke="#64748b" stroke-width="1.2" marker-end="url(#ps-arr)"/>
  <line x1="340" y1="116" x2="340" y2="132" stroke="#64748b" stroke-width="1.2" marker-end="url(#ps-arr)"/>
  <line x1="583" y1="116" x2="583" y2="132" stroke="#64748b" stroke-width="1.2" marker-end="url(#ps-arr)"/>

  <rect x="12" y="134" width="166" height="24" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="95" y="150" text-anchor="middle" fill="#475569" font-size="10">Discrete · Continuous · Shift</text>

  <rect x="246" y="134" width="188" height="24" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="150" text-anchor="middle" fill="#475569" font-size="10">Rocket eq. · Chains · Bounce</text>

  <rect x="498" y="134" width="170" height="24" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="583" y="150" text-anchor="middle" fill="#475569" font-size="10">Work–Power · Phase space</text>
</svg>`, 'Every JAM PH particle-system problem reduces to choosing the right frame (Lab vs CM) and identifying which quantity (P, L, or E) is conserved.')}

<h3 data-sec="Centre of mass">1. Centre of mass (discrete &amp; continuous)</h3>
${C('For a system of $N$ particles of masses $m_i$ at position vectors $\\vec{r}_i$, the <b>centre of mass</b> behaves as a single point mass $M = \\sum m_i$ acted upon only by the net <i>external</i> force (internal forces cancel pairwise by Newton’s third law).')}

${bento(
  span(6, F('Discrete CM position', '$\\vec{R}_{\\text{cm}} = \\dfrac{\\sum_{i=1}^N m_i \\vec{r}_i}{\\sum_{i=1}^N m_i} = \\dfrac{1}{M}\\sum_i m_i \\vec{r}_i$', 'Valid in any inertial frame')),
  span(6, F('Continuous CM position', '$\\vec{R}_{\\text{cm}} = \\dfrac{1}{M}\\int \\vec{r}\\,dm = \\dfrac{\\int \\vec{r}\\,\\rho(\\vec{r})\\,dV}{\\int \\rho(\\vec{r})\\,dV}$', 'For 1D rod: $dm = \\lambda(x)\\,dx$')),
  span(6, F('CM velocity & momentum', '$\\vec{V}_{\\text{cm}} = \\dfrac{\\sum m_i \\vec{v}_i}{M} = \\dfrac{\\vec{P}_{\\text{tot}}}{M}$', 'Constant if $\\vec{F}_{\\text{ext}} = 0$')),
  span(6, F('CM equation of motion', '$M\\vec{A}_{\\text{cm}} = \\vec{F}_{\\text{ext}} = \\dfrac{d\\vec{P}_{\\text{tot}}}{dt}$', 'Internal forces do not move CM')),
)}

${T('Standard centre-of-mass positions (from base / centre)', ['Body (uniform density)', 'CM location', 'Quick note'], [
  ['Uniform rod of length $L$', '$L/2$ from either end', 'If $\\rho(x)=\\rho_0(1+x/L)$: $x_{\\text{cm}}=5L/9$'],
  ['Semicircular ring (radius $R$)', '$y_{\\text{cm}} = \\dfrac{2R}{\\pi}$', 'From centre, along symmetry axis'],
  ['Semicircular disc (radius $R$)', '$y_{\\text{cm}} = \\dfrac{4R}{3\\pi}$', 'Mass concentrated closer to diameter'],
  ['Hollow hemisphere (radius $R$)', '$y_{\\text{cm}} = \\dfrac{R}{2}$', 'From centre of flat base'],
  ['Solid hemisphere (radius $R$)', '$y_{\\text{cm}} = \\dfrac{3R}{8}$', 'From centre of flat base'],
  ['Hollow cone (height $h$)', '$y_{\\text{cm}} = \\dfrac{h}{3}$', 'From circular base'],
  ['Solid cone (height $h$)', '$y_{\\text{cm}} = \\dfrac{h}{4}$', 'From circular base'],
  ['Triangular lamina (height $h$)', '$y_{\\text{cm}} = \\dfrac{h}{3}$', 'Intersection of medians (centroid)'],
])}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <!-- Left: Non-uniform rod -->
  <text x="175" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">Non-uniform Rod: ρ(x) = ρ0(1 + x/L)</text>
  <line x1="40" y1="78" x2="315" y2="78" stroke="#64748b" stroke-width="1.2"/>
  <rect x="45" y="64" width="250" height="22" rx="3" fill="#dbeafe" stroke="#2563eb"/>
  <rect x="128" y="64" width="83" height="22" fill="#93c5fd" stroke="none"/>
  <rect x="211" y="64" width="84" height="22" fill="#3b82f6" stroke="none"/>
  <line x1="184" y1="54" x2="184" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
  <circle cx="184" cy="75" r="4.5" fill="#dc2626"/>
  <text x="45" y="108" text-anchor="middle" fill="#334155" font-size="10">x = 0</text>
  <text x="170" y="108" text-anchor="middle" fill="#64748b" font-size="10">L/2</text>
  <text x="184" y="46" text-anchor="middle" fill="#dc2626" font-weight="700" font-size="10">CM = 5L/9</text>
  <text x="295" y="108" text-anchor="middle" fill="#334155" font-size="10">x = L</text>
  <text x="175" y="132" text-anchor="middle" fill="#475569" font-size="10">Denser right half shifts CM past L/2</text>

  <!-- Divider -->
  <line x1="340" y1="15" x2="340" y2="140" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Right: Semicircular disc CM -->
  <text x="510" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">Semicircular Disc (radius R)</text>
  <path d="M 430 112 A 80 80 0 0 1 590 112 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <line x1="415" y1="112" x2="605" y2="112" stroke="#64748b" stroke-width="1.2"/>
  <line x1="510" y1="112" x2="510" y2="26" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
  <circle cx="510" cy="78" r="4.5" fill="#dc2626"/>
  <text x="548" y="81" fill="#dc2626" font-weight="700" font-size="10">y_cm = 4R/(3π)</text>
  <text x="510" y="128" text-anchor="middle" fill="#334155" font-size="10">Origin (0, 0)</text>
  <text x="425" y="128" text-anchor="middle" fill="#334155" font-size="10">−R</text>
  <text x="595" y="128" text-anchor="middle" fill="#334155" font-size="10">+R</text>
</svg>
</div>

${key('<b>Negative-mass (cavity) trick:</b> To find the CM of a body with a hole cut out, treat the removed part as a negative mass $-m_{\\text{cut}}$ at its own CM: $\\vec{R}_{\\text{cm}} = \\dfrac{M\\vec{R} - m_{\\text{cut}}\\vec{r}_{\\text{cut}}}{M - m_{\\text{cut}}}$.')}
${trap('<b>Shifting CM trap:</b> When you add a mass $m_4$ at $x_0$ to a system of total mass $M$ already having CM at $x_{\\text{old}}$, do <i>not</i> forget to divide by the <i>new</i> total mass $M + m_4$: $x_{\\text{new}} = \\dfrac{Mx_{\\text{old}} + m_4 x_0}{M + m_4}$.')}

<h3 data-sec="Linear momentum & conservation">2. Linear momentum, impulse &amp; Galilean invariance</h3>
${C('If no net external force acts on a system ($\\vec{F}_{\\text{ext}} = 0$), its total linear momentum $\\vec{P} = \\sum m_i \\vec{v}_i$ is strictly conserved regardless of how complicated internal forces or energy losses are. During a short collision of duration $\\Delta t$, the <b>impulse</b> $\\vec{J}$ changes momentum directly.')}

${bento(
  span(6, F('Impulse–momentum theorem', '$\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}_{\\text{ext}}\\,dt = \\Delta \\vec{P}$', 'Area under $F(t)$–$t$ curve')),
  span(6, F('Galilean momentum transform', '$\\vec{p}_i\\,\\prime = \\vec{p}_i - m_i\\vec{u}$', 'Frame $S\\prime$ moves at $\\vec{u}$ w.r.t. $S$')),
  span(6, F('Work–energy theorem', '$W_{\\text{net}} = \\Delta K = \\tfrac{1}{2}m(v_f^2 - v_i^2)$', 'Average power $P_{\\text{avg}} = \\Delta K / \\Delta t$')),
  span(6, F('Constant-power motion (from rest)', '$v(t) = \\sqrt{\\dfrac{2Pt}{m}},\\quad x(t) = \\dfrac{2}{3}\\sqrt{\\dfrac{2P}{m}}\\,t^{3/2}$', 'Used directly in JAM 2020 Q52')),
)}

${VS('Galilean transformation ($S \\to S\\prime$ moving at $\\vec{u}$)', 'Invariant quantities', 'Frame-dependent quantities', [
  'Relative velocity: $\\vec{v}_1\\,\\prime - \\vec{v}_2\\,\\prime = \\vec{v}_1 - \\vec{v}_2$',
  'Individual velocity $\\vec{v}_i\\,\\prime = \\vec{v}_i - \\vec{u}$',
  'Acceleration: $\\vec{a}_i\\,\\prime = \\vec{a}_i$ (same forces)',
  'Individual momentum $\\vec{p}_i\\,\\prime = \\vec{p}_i - m_i\\vec{u}$',
  'Conservation of $\\vec{P}$ holds in every inertial frame',
  'Kinetic energy $K$ and work $W$ depend on frame',
])}

${key('<b>Galilean invariance check (JAM 2025 Q28):</b> Since $\\vec{p}_1\\,\\prime = \\vec{p}_1 - m_1\\vec{u}$ and $\\vec{p}_2\\,\\prime = \\vec{p}_2 - m_2\\vec{u}$, the mass-weighted difference $\\dfrac{\\vec{p}_1\\,\\prime}{m_1} - \\dfrac{\\vec{p}_2\\,\\prime}{m_2} = \\dfrac{\\vec{p}_1}{m_1} - \\dfrac{\\vec{p}_2}{m_2}$ is invariant across inertial frames.')}

<h3 data-sec="Variable-mass systems">3. Variable-mass systems (rocket equation)</h3>
${C('When a body continuously gains or loses mass (such as a rocket expelling exhaust gas, a falling chain, or sand pouring onto a conveyor belt), apply $\\vec{F}_{\\text{ext}} = d\\vec{P}/dt$ to a fixed <i>closed</i> system of constant total mass $M$ over an infinitesimal interval $dt$.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="ps-r1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="ps-r2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- At time t -->
  <text x="150" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">At time t</text>
  <rect x="95" y="45" width="90" height="42" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="140" y="70" text-anchor="middle" font-weight="700" fill="#1e3a8a">M</text>
  <line x1="185" y1="66" x2="235" y2="66" stroke="#2563eb" stroke-width="2" marker-end="url(#ps-r1)"/>
  <text x="210" y="57" text-anchor="middle" fill="#2563eb" font-weight="700">v</text>
  <text x="140" y="114" text-anchor="middle" fill="#475569" font-size="10">P(t) = M·v</text>

  <!-- Arrow between -->
  <text x="330" y="70" text-anchor="middle" font-size="16" fill="#64748b">→</text>
  <text x="330" y="88" text-anchor="middle" font-size="10" fill="#64748b">+ dt</text>

  <!-- At time t + dt -->
  <text x="510" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">At time t + dt</text>
  <!-- Exhaust -->
  <circle cx="430" cy="66" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="430" y="70" text-anchor="middle" font-weight="700" fill="#991b1b" font-size="10">−dM</text>
  <line x1="416" y1="66" x2="368" y2="66" stroke="#dc2626" stroke-width="2" marker-end="url(#ps-r2)"/>
  <text x="392" y="55" text-anchor="middle" fill="#dc2626" font-size="10">v + v_rel</text>
  <!-- Rocket -->
  <rect x="468" y="45" width="90" height="42" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="513" y="70" text-anchor="middle" font-weight="700" fill="#1e3a8a">M + dM</text>
  <line x1="558" y1="66" x2="612" y2="66" stroke="#2563eb" stroke-width="2" marker-end="url(#ps-r1)"/>
  <text x="585" y="57" text-anchor="middle" fill="#2563eb" font-weight="700">v + dv</text>
  <text x="505" y="114" text-anchor="middle" fill="#475569" font-size="10">Thrust = v_rel · (dM/dt)  [dM &lt; 0 for rocket]</text>
</svg>
</div>

${DERIVE('General Variable-Mass (Rocket) Equation', [
  'At time $t$: $P(t) = Mv$. At $t + dt$: rocket has mass $M + dM$ moving at $v + dv$; expelled mass $(-dM)$ moves at $v + v_{\\text{rel}}$ (where $v_{\\text{rel}}$ is exhaust velocity relative to the rocket).',
  'Change in momentum: $dP = (M + dM)(v + dv) + (-dM)(v + v_{\\text{rel}}) - Mv \\approx M\\,dv - v_{\\text{rel}}\\,dM$.',
  'Setting $F_{\\text{ext}} = dP/dt$ gives the <b>thrust equation</b>: $M\\dfrac{dv}{dt} = F_{\\text{ext}} + v_{\\text{rel}}\\dfrac{dM}{dt}$.',
  'For a rocket in gravity-free space ($F_{\\text{ext}} = 0$, $v_{\\text{rel}} = -u_e$ constant): $\\int_{v_0}^v dv = -u_e \\int_{M_0}^M \\dfrac{dM}{M} \\implies v = v_0 + u_e \\ln\\!\\left(\\dfrac{M_0}{M}\\right)$.',
])}

${bento(
  span(6, F('Rocket with uniform gravity', '$v(t) = v_0 + u_e \\ln\\!\\left(\\dfrac{M_0}{M}\\right) - gt$', 'Thrust $F_{\\text{th}} = u_e \\left|\\dfrac{dM}{dt}\\right|$')),
  span(6, F('Conveyor belt (sand added at rest)', '$F_{\\text{ext}} = v\\dfrac{dM}{dt}$', '$v_{\\text{rel}} = -v$; half power becomes heat')),
)}
${trap('<b>Do not write $F = d(Mv)/dt$ directly for a single body!</b> Writing $F = M\\dot{v} + v\\dot{M}$ implicitly assumes the entering/leaving mass is at rest in the lab frame ($v_{\\text{rel}} = -v$). Always use $M\\dot{v} = F_{\\text{ext}} + v_{\\text{rel}}\\dot{M}$.')}

<h3 data-sec="Collisions in 1D & coefficient of restitution">4. Collisions in 1D &amp; coefficient of restitution</h3>
${C('During any collision between two particles, <b>total linear momentum is always conserved</b> (assuming external impulses like friction are negligible during the brief impact). The kinetic energy loss is quantified by the <b>coefficient of restitution</b> $e$.')}

${bento(
  span(6, F('Coefficient of restitution', '$e = \\dfrac{v_2 - v_1}{u_1 - u_2} = \\dfrac{\\text{speed of separation}}{\\text{speed of approach}}$', 'Range: $0 \\le e \\le 1$')),
  span(6, F('Loss of KE in 1D collision', '$\\Delta K_{\\text{loss}} = \\dfrac{1}{2}\\mu (1 - e^2)(u_1 - u_2)^2$', 'Reduced mass $\\mu = \\dfrac{m_1 m_2}{m_1 + m_2}$')),
  span(6, F('Final velocity $v_1$ (general $e$)', '$v_1 = \\dfrac{(m_1 - em_2)u_1 + m_2(1+e)u_2}{m_1 + m_2}$', 'If $e=1, m_1=m_2$: velocities swap')),
  span(6, F('Final velocity $v_2$ (general $e$)', '$v_2 = \\dfrac{(m_2 - em_1)u_2 + m_1(1+e)u_1}{m_1 + m_2}$', 'If $e=0$: $v_1 = v_2 = V_{\\text{cm}}$')),
)}

${MATRIX('Classification of 1D Collisions', ['Type', 'e', 'Momentum P', 'Kinetic Energy K', 'Special outcome'], [
  ['<b>Elastic</b>', '$e = 1$', 'Conserved', 'Conserved ($\\Delta K = 0$)', 'For $m_1 = m_2$, $v_1 = u_2$, $v_2 = u_1$'],
  ['<b>Inelastic</b>', '$0 < e < 1$', 'Conserved', 'Decreases ($\\Delta K < 0$)', 'Partial bounce / heat & sound'],
  ['<b>Perfectly inelastic</b>', '$e = 0$', 'Conserved', 'Maximum loss', 'Bodies stick: $v_f = V_{\\text{cm}}$'],
])}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 145" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <!-- Ground -->
  <line x1="30" y1="118" x2="650" y2="118" stroke="#334155" stroke-width="2"/>
  <!-- Bounce arcs -->
  <path d="M 80 30 Q 120 30 140 118" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 140 118 Q 200 10 260 118" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 260 118 Q 305 55 350 118" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 350 118 Q 382 80 414 118" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 414 118 Q 436 96 458 118" fill="none" stroke="#2563eb" stroke-width="2"/>
  <!-- Balls -->
  <circle cx="80" cy="30" r="6" fill="#dc2626"/>
  <circle cx="200" cy="64" r="5" fill="#2563eb"/>
  <circle cx="305" cy="87" r="4.5" fill="#2563eb"/>
  <circle cx="382" cy="99" r="4" fill="#2563eb"/>
  <!-- Labels -->
  <text x="64" y="34" text-anchor="end" font-weight="700" fill="#dc2626">h</text>
  <text x="200" y="54" text-anchor="middle" font-weight="700" fill="#1e3a8a">e²h</text>
  <text x="305" y="77" text-anchor="middle" font-weight="700" fill="#1e3a8a">e⁴h</text>
  <text x="382" y="90" text-anchor="middle" fill="#1e3a8a" font-size="10">e⁶h</text>
  <text x="112" y="135" text-anchor="middle" fill="#475569" font-size="10">t0</text>
  <text x="200" y="135" text-anchor="middle" fill="#475569" font-size="10">2e·t0</text>
  <text x="305" y="135" text-anchor="middle" fill="#475569" font-size="10">2e²·t0</text>
  <text x="382" y="135" text-anchor="middle" fill="#475569" font-size="10">2e³·t0</text>
  <rect x="480" y="28" width="175" height="68" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="567" y="48" text-anchor="middle" font-weight="700" fill="#0f172a">Bouncing Ball (GP Sums)</text>
  <text x="567" y="67" text-anchor="middle" fill="#334155" font-size="10">H_tot = h · (1+e²) / (1−e²)</text>
  <text x="567" y="84" text-anchor="middle" fill="#334155" font-size="10">T_tot = t0 · (1+e) / (1−e)</text>
</svg>
</div>

<h3 data-sec="Collisions in 2D: Lab vs CM frame">5. Collisions in 2D: Lab vs CM frame</h3>
${C('In a 2D elastic collision where projectile $m_1$ hits stationary target $m_2$, switching to the <b>centre-of-mass (CM) frame</b> makes the problem trivial: the two particles simply rotate their velocity vectors by the same angle $\\theta_{\\text{cm}}$ without changing their speeds.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="ps-v1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="ps-v2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="ps-v3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <!-- Lab frame -->
  <text x="155" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">Lab Frame (m2 at rest)</text>
  <line x1="35" y1="90" x2="290" y2="90" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
  <circle cx="135" cy="90" r="6" fill="#2563eb"/>
  <line x1="55" y1="90" x2="127" y2="90" stroke="#2563eb" stroke-width="2" marker-end="url(#ps-v1)"/>
  <text x="88" y="82" text-anchor="middle" fill="#2563eb" font-weight="700">u1</text>
  <line x1="135" y1="90" x2="235" y2="42" stroke="#2563eb" stroke-width="2" marker-end="url(#ps-v1)"/>
  <text x="200" y="50" fill="#2563eb" font-weight="700">v1</text>
  <line x1="135" y1="90" x2="225" y2="128" stroke="#dc2626" stroke-width="2" marker-end="url(#ps-v2)"/>
  <text x="195" y="128" fill="#dc2626" font-weight="700">v2</text>
  <text x="178" y="81" fill="#334155" font-size="10">θ1</text>
  <text x="175" y="106" fill="#334155" font-size="10">θ2</text>

  <!-- Vector triangle -->
  <line x1="335" y1="15" x2="335" y2="142" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="510" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">Velocity Triangle: v1 = V_cm + v1*</text>
  <line x1="395" y1="112" x2="515" y2="112" stroke="#059669" stroke-width="2.2" marker-end="url(#ps-v3)"/>
  <text x="455" y="128" text-anchor="middle" fill="#059669" font-weight="700">V_cm</text>
  <line x1="515" y1="112" x2="575" y2="48" stroke="#dc2626" stroke-width="2.2" marker-end="url(#ps-v2)"/>
  <text x="562" y="86" fill="#dc2626" font-weight="700">v1*</text>
  <line x1="395" y1="112" x2="575" y2="48" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ps-v1)"/>
  <text x="470" y="70" fill="#2563eb" font-weight="700">v1 (Lab)</text>
  <text x="442" y="105" fill="#334155" font-size="10">θ1</text>
  <text x="536" y="105" fill="#334155" font-size="10">θ_cm</text>
</svg>
</div>

${bento(
  span(6, F('Lab vs CM scattering angle', '$\\tan\\theta_1 = \\dfrac{\\sin\\theta_{\\text{cm}}}{\\cos\\theta_{\\text{cm}} + m_1/m_2}$', 'Reciprocity: $\\theta_2 = \\frac{\\pi - \\theta_{\\text{cm}}}{2}$')),
  span(6, F('Maximum Lab angle ($m_1 > m_2$)', '$\\sin\\theta_{1,\\max} = \\dfrac{m_2}{m_1}$', 'Occurs when $\\vec{v}_1 \\perp \\vec{v}_1^*$')),
  span(6, F('Equal-mass elastic ($m_1 = m_2$)', '$\\theta_1 + \\theta_2 = 90^\\circ,\\quad v_1 = u_1\\cos\\theta_1,\\quad v_2 = u_1\\sin\\theta_1$', 'For $\\theta_1=30^\\circ$: $v_1 = \\frac{\\sqrt{3}}{2}u_1$')),
  span(6, F('CM frame speeds ($m_2$ at rest)', '$v_1^* = \\dfrac{m_2}{m_1+m_2}u_1,\\quad v_2^* = \\dfrac{m_1}{m_1+m_2}u_1$', 'Unchanged in magnitude if elastic')),
)}

${key('<b>Identical-mass elastic rule (JAM 2023 Q36):</b> For $m_1 = m_2$ with target at rest, the two particles always emerge at right angles ($\\theta_1 + \\theta_2 = 90^\\circ$), with $p_1 = p\\cos\\theta_1$, $p_2 = p\\sin\\theta_1$, and $K_1/K_2 = \\cot^2\\theta_1$.')}

<h3 data-sec="Angular momentum, torque & phase space">6. Angular momentum, torque &amp; energy phase space</h3>
${C('For a particle of momentum $\\vec{p}$ at position $\\vec{r}$, the angular momentum is $\\vec{L} = \\vec{r}\\times\\vec{p}$ and the torque is $\\vec{\\tau} = \\vec{r}\\times\\vec{F} = d\\vec{L}/dt$. For a system of particles, Koenig’s theorem separates motion into CM and relative parts.')}

${bento(
  span(6, F('Koenig’s theorem (angular mom.)', '$\\vec{L} = \\vec{R}_{\\text{cm}}\\times M\\vec{V}_{\\text{cm}} + \\sum_i \\vec{r}_i\\,\\prime \\times m_i\\vec{v}_i\\,\\prime$', 'Orbital + spin about CM')),
  span(6, F('Koenig’s theorem (kinetic energy)', '$K = \\dfrac{1}{2}MV_{\\text{cm}}^2 + \\dfrac{1}{2}\\sum_i m_i v_i\\,\\prime^2$', 'CM translation + internal KE')),
  span(6, F('Angle between $\\vec{L}$ and $\\vec{\\tau}$', '$\\cos\\phi = \\dfrac{\\vec{L}\\cdot\\vec{\\tau}}{|\\vec{L}|\\,|\\vec{\\tau}|},\\quad \\vec{\\tau} = \\dfrac{d\\vec{L}}{dt}$', 'At $\\phi = 45^\\circ$: $\\vec{L}\\cdot\\vec{\\tau} = \\frac{1}{\\sqrt{2}}L\\tau$')),
  span(6, F('Inverted harmonic oscillator', '$E = \\tfrac{1}{2}mv^2 - \\tfrac{1}{2}kx^2$', 'For $E < 0$: hyperbola $x^2 - \\frac{m}{k}v^2 = \\frac{2|E|}{k}$')),
)}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <!-- Left: U(x) = -1/2 k x^2 -->
  <text x="160" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">Potential: U(x) = −½kx²</text>
  <line x1="40" y1="50" x2="280" y2="50" stroke="#94a3b8" stroke-width="1"/>
  <line x1="160" y1="28" x2="160" y2="140" stroke="#94a3b8" stroke-width="1"/>
  <path d="M 55 135 Q 160 -20 265 135" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="40" y1="90" x2="280" y2="90" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="275" y="85" text-anchor="end" fill="#dc2626" font-weight="700" font-size="10">E &lt; 0</text>
  <text x="160" y="102" text-anchor="middle" fill="#dc2626" font-size="9">forbidden</text>
  <text x="108" y="84" text-anchor="middle" fill="#334155" font-size="9">−x0</text>
  <text x="212" y="84" text-anchor="middle" fill="#334155" font-size="9">+x0</text>

  <!-- Right: Phase space v(x) for E < 0 -->
  <line x1="335" y1="15" x2="335" y2="142" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="510" y="18" text-anchor="middle" font-weight="700" fill="#1e293b">Phase Space v(x) for E &lt; 0</text>
  <line x1="370" y1="84" x2="650" y2="84" stroke="#94a3b8" stroke-width="1"/>
  <line x1="510" y1="28" x2="510" y2="140" stroke="#94a3b8" stroke-width="1"/>
  <!-- Asymptotes -->
  <line x1="420" y1="30" x2="600" y2="138" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="420" y1="138" x2="600" y2="30" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <!-- Hyperbola branches -->
  <path d="M 405 38 Q 495 84 405 130" fill="none" stroke="#059669" stroke-width="2.2"/>
  <path d="M 615 38 Q 525 84 615 130" fill="none" stroke="#059669" stroke-width="2.2"/>
  <text x="644" y="80" text-anchor="end" fill="#475569" font-size="10">x</text>
  <text x="516" y="34" fill="#475569" font-size="10">v</text>
  <text x="458" y="96" text-anchor="middle" fill="#dc2626" font-size="9">−x0</text>
  <text x="562" y="96" text-anchor="middle" fill="#dc2626" font-size="9">+x0</text>
  <text x="510" y="136" text-anchor="middle" fill="#059669" font-size="10">Two hyperbolic branches (open along x-axis)</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Shifting centre of mass (JAM PH 2022 Q45 · NAT)',
  'Three masses $m_1 = 1$, $m_2 = 2$, $m_3 = 3$ on the $x$-axis have their CM at $x = 1$. Another mass $m_4 = 4$ is placed at $x_0$ and the new CM is at $x = 3$. Find $x_0$.',
  'Old total mass $M = 1+2+3 = 6$ at $x_{\\text{old}} = 1$, so $\\sum_{i=1}^3 m_i x_i = 6 \\times 1 = 6$. Adding $m_4 = 4$ at $x_0$ gives new total mass $M\\prime = 10$. Thus:<br>$x_{\\text{new}} = \\dfrac{6 + 4x_0}{10} = 3 \\implies 6 + 4x_0 = 30 \\implies x_0 = \\mathbf{6.0}$.')}

${ex('2. Constant-power motion (JAM PH 2020 Q52 · NAT)',
  'A vehicle of mass $600\\text{ kg}$ with an engine operating at constant power $P$ accelerates from rest on a straight horizontal road, covering $600\\text{ m}$ in $1\\text{ min}$. Find $P$ in kW.',
  'From $P = Fv = mv\\frac{dv}{dt} = \\frac{d}{dt}(\\frac{1}{2}mv^2)$, integrating from rest gives $v = \\sqrt{2Pt/m}$. Integrating again:<br>$x = \\dfrac{2}{3}\\sqrt{\\dfrac{2P}{m}}\\,t^{3/2} \\implies 600 = \\dfrac{2}{3}\\sqrt{\\dfrac{2P}{600}}\\,(60)^{3/2}$.<br>Squaring: $\\dfrac{2P}{600} = \\dfrac{(900)^2}{60^3} = \\dfrac{810000}{216000} = 3.75 \\implies P = 300 \\times 3.75 = 1125\\text{ W} = \\mathbf{1.125\\text{ kW}}$.')}

${ex('3. Bouncing ball total time (JAM PH 2024 Q26 · MCQ)',
  'A ball is dropped from height $h$ onto the ground with coefficient of restitution $e$. The time required for the ball to stop bouncing is proportional to what?',
  'First fall takes $t_0 = \\sqrt{2h/g}$. After the $n$-th bounce, upward speed is $e^n \\sqrt{2gh}$, so the round-trip time of the $n$-th bounce is $2e^n t_0$.<br>$T_{\\text{total}} = t_0 + 2et_0 + 2e^2 t_0 + \\cdots = t_0 + \\dfrac{2et_0}{1-e} = t_0\\,\\dfrac{1+e}{1-e} \\propto \\mathbf{\\dfrac{1+e}{1-e}}$.')}

${ex('4. 2D elastic collision at 90° (JAM PH 2021 Q57 · NAT)',
  'Particle $A$ (mass $m$) moving with $v\\hat{i}$ collides elastically with stationary particle $B$ (mass $2m$). After collision, $A$ moves with $v_A\\hat{j}$. If $v_A^2 = k v_B^2$, find $k$.',
  'By momentum conservation: $mv\\hat{i} = mv_A\\hat{j} + 2m\\vec{v}_B \\implies 2\\vec{v}_B = v\\hat{i} - v_A\\hat{j}$, so $4v_B^2 = v^2 + v_A^2$.<br>By elastic KE conservation: $\\frac{1}{2}mv^2 = \\frac{1}{2}mv_A^2 + \\frac{1}{2}(2m)v_B^2 \\implies v^2 = v_A^2 + 2v_B^2$.<br>Substitute $v^2$ into the momentum equation: $4v_B^2 = (v_A^2 + 2v_B^2) + v_A^2 = 2v_A^2 + 2v_B^2 \\implies 2v_B^2 = 2v_A^2 \\implies v_A^2 = v_B^2 \\implies k = \\mathbf{1.0}$.')}

${ex('5. Inelastic collision with a spring (JAM PH 2021 Q25 · MCQ)',
  'A mass $m$ connected to a spring of constant $k$ (fixed to a wall) is hit collinearly and completely inelastically by mass $2m$ having kinetic energy $E$. Find the maximum compression $x_{\\max}$ of the spring.',
  'Incoming speed satisfies $\\frac{1}{2}(2m)u^2 = E \\implies u = \\sqrt{E/m}$.<br>During the collision, momentum is conserved: $2mu = (m+2m)V \\implies V = \\frac{2}{3}u$.<br>The KE <i>after</i> the collision converts into spring energy: $\\frac{1}{2}kx_{\\max}^2 = \\frac{1}{2}(3m)V^2 = \\frac{1}{2}(3m)\\frac{4}{9}u^2 = \\frac{2}{3}E \\implies x_{\\max} = \\mathbf{\\sqrt{\\dfrac{4E}{3k}}}$.')}

${ex('6. Angle between L and τ (JAM PH 2020 Q53 · NAT)',
  'The angular momentum of a particle varies as $\\vec{L} = (4\\hat{x} + \\alpha t^2\\hat{y})\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ with $\\alpha = 1$. When does the angle between $\\vec{L}$ and $\\vec{\\tau}$ become $45^\\circ$?',
  'Torque is $\\vec{\\tau} = \\dfrac{d\\vec{L}}{dt} = 2\\alpha t\\hat{y} = 2t\\hat{y}$, which points strictly along $+\\hat{y}$.<br>Thus the angle between $\\vec{L} = (4, t^2)$ and $\\hat{y}$ is $45^\\circ$ when the $x$- and $y$-components of $\\vec{L}$ are equal: $t^2 = 4 \\implies t = \\mathbf{2.0\\text{ s}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM PH exam', [
  '<b>Never conserve KE during a sticking collision</b> (like bullet + block on a spring): conserve $P$ first, then equate post-collision KE to $\\frac{1}{2}kx_{\\max}^2$.',
  '<b>CM position integrals:</b> memorize rod ($L/2$, or $5L/9$ for $1+x/L$), semicircular ring ($2R/\\pi$), disc ($4R/3\\pi$), hollow/solid hemisphere ($R/2$, $3R/8$), hollow/solid cone ($h/3$, $h/4$).',
  '<b>Bouncing ball GP sums:</b> distance $\\propto (1+e^2)/(1-e^2)$, time $\\propto (1+e)/(1-e)$.',
  '<b>Equal-mass 2D elastic collision</b> with stationary target always has $\\theta_1 + \\theta_2 = 90^\\circ$.',
  '<b>Galilean invariance:</b> relative velocities and $\\vec{p}_1/m_1 - \\vec{p}_2/m_2$ are invariant across inertial frames.',
  '<b>Variable-mass thrust:</b> always start from $M\\dot{v} = F_{\\text{ext}} + v_{\\text{rel}}\\dot{M}$ with correct sign of $\\dot{M}$.',
])}
{{CTA}}`
