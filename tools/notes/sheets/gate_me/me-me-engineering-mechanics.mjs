// GATE ME: Engineering Mechanics (me/me-engineering-mechanics)
// Build and lint: node tools/notes/build_sheet.mjs me/me-engineering-mechanics --exam gate_me --dpi 70
import { C, F, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/me-me-engineering-mechanics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete last-minute revision guide for GATE ME Engineering Mechanics: force systems & FBDs, equilibrium, trusses & zero-force members, Coulomb & belt friction, centroids & moments of inertia, virtual work, particle & rigid-body kinematics (ICR), kinetics, impulse–momentum & impact, and SDOF mechanical vibrations.',
  refs: ['GATE ME Official Syllabus (Engineering Mechanics)', 'Hibbeler — Engineering Mechanics (Statics & Dynamics)', 'Beer & Johnston — Vector Mechanics for Engineers'],
  scope: 'free-body diagrams & equilibrium · trusses & frames · friction · inertia & virtual work · kinematics, kinetics & vibrations.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Core Foundation (4–7 marks typical)'],
  ['Dominant Topics', 'Friction · Trusses · Inertia · Impact · SDOF Vibrations'],
  ['Format', 'MCQ & NAT (sign discipline + unit checks)'],
  ['Textbooks', 'Hibbeler · Beer & Johnston · Meriam & Kraige'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'GATE ME Engineering Mechanics splits into Statics (equilibrium, trusses, friction, centroids/inertia, virtual work) and Dynamics (kinematics, kinetics, impact, and single-degree-of-freedom vibrations).')}
${box('key', 'Exam Strategy — Statics vs Dynamics', r`<p>In GATE ME, <b>Statics</b> questions reward clean FBDs and zero-force shortcuts, while <b>Dynamics</b> questions reward choosing the right conservation law (Work–Energy vs Impulse–Momentum) over brute-force kinematics.</p>`)}

${h3(1, 'Force Systems, Free-Body Diagrams & Equilibrium')}
${C(r`<p>Every statics problem begins by isolating the body with a clean <b>Free-Body Diagram (FBD)</b> showing all applied forces, weight at the centroid, and support reactions. For a rigid body in 2D equilibrium, net force and net moment about <i>any</i> point must vanish.</p>`)}
${bento(
  span(4, F('Resultant of 2 Forces', r`$R = \sqrt{F_1^2 + F_2^2 + 2F_1 F_2 \cos\theta}$`, r`direction $\tan\alpha = \frac{F_2\sin\theta}{F_1 + F_2\cos\theta}$`)),
  span(4, F('Moment of a Force (3D)', r`$\vec{M}_O = \vec{r} \times \vec{F}$`, r`scalar 2D: $M = F \cdot d_{\perp}$ (CCW $+$)`)),
  span(4, F('Lami\'s Theorem (3 Coplanar)', r`$\dfrac{F_1}{\sin\alpha} = \dfrac{F_2}{\sin\beta} = \dfrac{F_3}{\sin\gamma}$`, r`concurrent & in equilibrium only`)),
  span(6, F('2D Equilibrium Equations', r`$\sum F_x = 0,\quad \sum F_y = 0,\quad \sum M_O = 0$`, r`3 independent equations (6 in 3D)`)),
  span(6, F('Couple Moment (Free Vector)', r`$M_c = F \cdot d$`, r`same moment about every point; cannot be balanced by a single force`)),
)}
${MATRIX('2D Support Reactions & Degrees of Constraint',
  ['Support Type', 'Unknowns', 'Reaction Components', 'Allowed Motion'],
  [
    ['<b>Roller / Smooth Surface</b>', '1', r`Normal force $N \perp$ surface`, 'Translation along surface + rotation'],
    ['<b>Hinge / Pin Joint</b>', '2', r`$R_x, R_y$ (no moment)`, 'Rotation about pin axis only'],
    ['<b>Fixed / Built-in End</b>', '3', r`$R_x, R_y, M_z$`, 'None (fully constrained)'],
    ['<b>Link / Cable (massless)</b>', '1', r`Axial force $T$ along member`, 'Perpendicular sway + rotation'],
  ],
)}
${grid(2,
  DEF('Varignon\'s Theorem', r`The moment of the resultant force about any point $O$ equals the algebraic sum of the moments of its individual components about $O$: $\vec{r}\times\vec{R} = \sum (\vec{r}\times\vec{F}_i)$.`),
  box('trap', 'Trap — Non-Concurrent Forces', r`<p><b>Never</b> apply Lami's theorem to non-concurrent forces or more than 3 forces. If 3 non-parallel forces keep a rigid body in equilibrium, their lines of action <i>must</i> intersect at a single point.</p>`),
)}

${h3(2, 'Trusses & Frames')}
${C(r`<p>An <b>ideal pin-jointed truss</b> has all loads applied only at joints, frictionless pins, and straight two-force members carrying pure <b>axial tension or compression</b>. Frames contain at least one multi-force member (bending + shear + axial).</p>`)}
${bento(
  span(6, F('Static Determinacy (2D Truss)', r`$m + r = 2j$`, r`$m$ members, $r$ reactions, $j$ joints`)),
  span(6, F('Indeterminate / Unstable', r`$m + r > 2j \text{ (indet.)},\quad m + r < 2j \text{ (unstable)}$`, r`check geometric stability separately`)),
)}
${VS(
  { title: 'Method of Joints', items: [
    r`Writes $\sum F_x = 0, \sum F_y = 0$ at each joint`,
    'Best when you need <b>all</b> member forces',
    'Start at a joint with ≤ 2 unknown forces',
    'Assumed tension = positive; arrow pulls away from joint',
  ]},
  { title: 'Method of Sections', items: [
    r`Cuts through ≤ 3 unknown members; uses $\sum M = 0$`,
    'Best when GATE asks for <b>1 or 2 specific</b> members',
    'Take moments where 2 unknown lines of action intersect',
    'One equation solves the 3rd unknown directly',
  ]},
)}
${box('key', 'Zero-Force Member Rules (Fastest GATE Shortcut)', r`<p>1) At an <b>unloaded</b> joint with exactly <b>2 non-collinear</b> members, both members carry zero force. 2) At an <b>unloaded</b> joint with <b>3 members</b> where 2 are collinear, the 3rd non-collinear member carries zero force.</p>`)}

${h3(3, 'Dry Friction, Wedges, Ladders & Belt Friction')}
${C(r`<p>Coulomb dry friction opposes impending or actual relative sliding between contacting surfaces. Remember: static friction $f_s$ is <b>self-adjusting</b> up to its limiting value $\mu_s N$ — do not blindly set $f = \mu_s N$ unless motion is impending!</p>`)}
${SPLIT(G.inclinedFbd, [
  DEF('Angle of Friction & Repose', r`The friction angle $\phi = \tan^{-1}(\mu_s)$ is the angle between normal $N$ and total reaction $R$. A block just starts sliding down a rough incline when the slope angle equals the <b>angle of repose</b>: $\theta = \phi = \tan^{-1}(\mu_s)$.`),
  bento(
    span(12, F('Static vs Kinetic Friction', r`$f_s \le \mu_s N,\qquad f_k = \mu_k N \quad (\mu_k < \mu_s)$`, r`independent of apparent contact area`)),
    span(12, F('Impending Motion on Incline', r`$N = mg\cos\theta,\qquad f_{\max} = \mu_s mg\cos\theta$`, r`slides if $\tan\theta > \mu_s$`)),
  ),
].join(''), 44)}
${SPLIT(G.beltFriction, [
  DEF('Flat & V-Belt Friction', r`For a belt wrapping a pulley over contact angle $\theta$ (always in <b>radians</b>!), the tight-side tension $T_2$ exceeds slack-side tension $T_1$ exponentially due to capstan friction.`),
  bento(
    span(12, F('Flat Belt Tension Ratio', r`$\dfrac{T_2}{T_1} = e^{\mu\theta}$`, r`$\theta$ in radians; power $P = (T_2 - T_1)v$`)),
    span(12, F('V-Belt Tension Ratio', r`$\dfrac{T_2}{T_1} = e^{\mu\theta / \sin\beta}$`, r`$2\beta$ = included groove angle`)),
  ),
].join(''), 42)}
${bento(
  span(6, F('Screw Jack — Raising Load', r`$P = W\tan(\alpha + \phi)$`, r`lead angle $\tan\alpha = l / (\pi d_m)$`)),
  span(6, F('Self-Locking Condition', r`$\phi > \alpha \quad (\eta < 50\%)$`, r`load does not unwind when $P = 0$`)),
)}

${h3(4, 'Centroids, Moments of Inertia & Virtual Work')}
${C(r`<p>The <b>centroid</b> is the geometric center (first moment of area = 0), while the <b>moment of inertia</b> (second moment of area $I$ or mass $I_m$) measures resistance to bending or angular acceleration. Always check whether the axis passes through the centroid before using the parallel-axis theorem.</p>`)}
${bento(
  span(6, F('Centroid (Composite Areas)', r`$\bar{x} = \dfrac{\sum A_i x_i}{\sum A_i},\qquad \bar{y} = \dfrac{\sum A_i y_i}{\sum A_i}$`, r`subtract cutouts as negative $A_i$`)),
  span(6, F('Parallel-Axis Theorem', r`$I = I_c + A d^2,\qquad I_m = I_{cm} + m d^2$`, r`$I_c$ must be about the centroidal axis`)),
  span(6, F('Perpendicular-Axis Theorem', r`$I_z = I_x + I_y$`, r`2D planar lamina only; $x,y$ in plane`)),
  span(6, F('Radius of Gyration', r`$k = \sqrt{\dfrac{I}{A}},\qquad k_m = \sqrt{\dfrac{I_m}{m}}$`, r`effective distance of concentrated area/mass`)),
)}
${MATRIX('Standard Centroidal Area & Mass Moments of Inertia',
  ['Shape', 'Area Moment $I_c$', 'Mass Moment $I_{cm}$ (axis through CM)', 'Base / Edge Axis'],
  [
    ['<b>Rectangle ($b \\times h$)</b>', r`$bh^3 / 12$`, r`$m(b^2+h^2)/12$ (normal)`, r`$bh^3 / 3$`],
    ['<b>Triangle ($b \\times h$)</b>', r`$bh^3 / 36$`, '—', r`$bh^3 / 12$ (base)`],
    ['<b>Circle / Solid Disc ($R$)</b>', r`$\pi R^4 / 4$ ($J = \pi R^4/2$)`, r`$\frac{1}{2}mR^2$ (polar)`, r`$\frac{3}{2}mR^2$ (edge)`],
    ['<b>Slender Rod ($L$)</b>', '—', r`$\frac{1}{12}mL^2$`, r`$\frac{1}{3}mL^2$ (end)`],
    ['<b>Solid Sphere ($R$)</b>', '—', r`$\frac{2}{5}mR^2$`, r`$\frac{7}{5}mR^2$ (tangent)`],
  ],
)}
${grid(2,
  DEF('Principle of Virtual Work', r`For a system in equilibrium under ideal constraints (no friction, inextensible links), the total virtual work done by active forces during any kinematically admissible virtual displacement vanishes: $\delta W = \sum \vec{F}_i \cdot \delta\vec{r}_i = 0$.`),
  F('Stability of Equilibrium', r`$\dfrac{dV}{dq} = 0;\quad \text{Stable: } \dfrac{d^2V}{dq^2} > 0,\quad \text{Unstable: } \dfrac{d^2V}{dq^2} < 0$`, r`$V$ = potential energy`),
)}

${h3(5, 'Kinematics of Particles & Rigid Bodies')}
${C(r`<p>Kinematics describes motion <i>without</i> referencing the forces causing it. In curvilinear motion, acceleration splits into a <b>tangential</b> component (changes speed) and a <b>normal</b> component (changes direction, always pointing toward the center of curvature).</p>`)}
${SPLIT(G.projectilePlot, [
  bento(
    span(12, F('Projectile Range & Max Height', r`$R = \dfrac{v_0^2 \sin 2\theta}{g},\qquad H = \dfrac{v_0^2 \sin^2\theta}{2g}$`, r`max range at $\theta = 45^\circ$`)),
    span(12, F('Time of Flight & Trajectory', r`$T = \dfrac{2v_0\sin\theta}{g},\qquad y = x\tan\theta - \dfrac{gx^2}{2v_0^2\cos^2\theta}$`, r`equal $R$ for $\theta$ and $90^\circ - \theta$`)),
  ),
].join(''), 44)}
${bento(
  span(6, F('Rectilinear Differential Forms', r`$a = \dfrac{dv}{dt} = v\dfrac{dv}{ds} = \dfrac{d^2s}{dt^2}$`, r`use $v\,dv = a\,ds$ when $a = a(s)$`)),
  span(6, F('Normal & Tangential Accel.', r`$a_t = \dfrac{dv}{dt},\qquad a_n = \dfrac{v^2}{\rho}$`, r`$|a| = \sqrt{a_t^2 + a_n^2}$`)),
  span(6, F('Rigid-Body General Plane Motion', r`$\vec{v}_B = \vec{v}_A + \vec{\omega} \times \vec{r}_{B/A}$`, r`at ICR: $\vec{v}_{\text{ICR}} = 0 \implies v_P = \omega r_{P/\text{ICR}}$`)),
  span(6, F('Pure Rolling Condition (Wheel $R$)', r`$v_C = \omega R,\qquad a_C = \alpha R$`, r`contact point has $v = 0$ (instantaneous center)`)),
)}
${DIMCHK('Dimensional & Limiting-Case Check', [
  r`Centripetal acceleration $a_n = v^2/\rho$: $(\text{m/s})^2 / \text{m} = \text{m/s}^2$.`,
  r`Pure rolling wheel: contact point $v = 0$, center $v_C = \omega R$, topmost point $2v_C = 2\omega R$ relative to ground.`,
])}

${h3(6, 'Kinetics, Work–Energy & Impulse–Momentum')}
${C(r`<p>Choose the fastest kinetics formulation for the question: <b>Newton/D'Alembert</b> for instantaneous acceleration/forces, <b>Work–Energy</b> for force–velocity–displacement problems, and <b>Impulse–Momentum</b> for force–time or collision (impact) problems.</p>`)}
${bento(
  span(6, F('Newton\'s 2nd Law & D\'Alembert', r`$\sum \vec{F} = m\vec{a} \iff \sum \vec{F} - m\vec{a} = 0$`, r`add inertia force $-m\vec{a}$ for dynamic equilibrium`)),
  span(6, F('Work–Energy Theorem', r`$T_1 + U_{1\to 2} = T_2,\qquad T = \dfrac{1}{2}mv^2 + \dfrac{1}{2}I_c\omega^2$`, r`spring work $U_s = -\frac{1}{2}k(x_2^2 - x_1^2)$`)),
  span(6, F('Impulse–Momentum Principle', r`$\int_{t_1}^{t_2} \vec{F}\,dt = m\vec{v}_2 - m\vec{v}_1$`, r`if $\sum F_{\text{ext}} = 0$, momentum is conserved`)),
  span(6, F('Direct Central Impact', r`$e = \dfrac{v_2' - v_1'}{v_1 - v_2}$`, r`$e=1$ elastic · $e=0$ plastic · $0<e<1$ inelastic`)),
)}
${SPLIT(G.impactPlot, [
  DEF('Energy Loss in Direct Central Impact', r`For a two-body collision along the line of impact, momentum is always conserved ($m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'$), but kinetic energy is lost whenever $e < 1$.`),
  F('KE Lost in Impact', r`$\Delta KE = \dfrac{1}{2}\dfrac{m_1 m_2}{m_1 + m_2}(v_1 - v_2)^2(1 - e^2)$`, r`for $m_1 = m_2$: fractional loss $= \frac{1-e^2}{2}$`, 'trap'),
].join(''), 42)}
${DERIVE('Rolling Down an Incline (No Slip)', [
  [r`$mgh = \frac{1}{2}mv^2 + \frac{1}{2}I_c\omega^2$`, r`Energy conservation with $\omega = v/R$`],
  [r`$a = \dfrac{g\sin\theta}{1 + k^2/R^2}$`, r`Substitute $I_c = mk^2$ and differentiate`],
  [r`$a_{\text{sphere}} > a_{\text{disc}} > a_{\text{ring}}$`, r`$k^2/R^2 = 2/5 < 1/2 < 1$`],
])}

${h3(7, 'Mechanical Vibrations (SDOF Systems)')}
${C(r`<p>Single-degree-of-freedom (SDOF) systems oscillate about static equilibrium when disturbed. Always reduce series/parallel springs first, then extract $\omega_n = \sqrt{k_{\text{eq}}/m_{\text{eq}}}$ and damping ratio $\zeta = c / c_c$.</p>`)}
${bento(
  span(6, F('Natural Frequency', r`$\omega_n = \sqrt{\dfrac{k}{m}} = \sqrt{\dfrac{g}{\delta_{\text{st}}}}$`, r`in rad/s; $f_n = \omega_n / 2\pi$`)),
  span(6, F('Damping Ratio & Critical', r`$\zeta = \dfrac{c}{c_c},\qquad c_c = 2\sqrt{km} = 2m\omega_n$`, r`underdamped: $\zeta < 1$`)),
  span(6, F('Damped Natural Freq.', r`$\omega_d = \omega_n\sqrt{1 - \zeta^2}$`, r`period $T_d = 2\pi / \omega_d$`)),
  span(6, F('Logarithmic Decrement', r`$\delta = \ln\dfrac{x_1}{x_2} = \dfrac{2\pi\zeta}{\sqrt{1 - \zeta^2}} = \dfrac{1}{n}\ln\dfrac{x_0}{x_n}$`, r`for small $\zeta$: $\delta \approx 2\pi\zeta$`)),
  span(12, F('Spring Combinations', r`$k_{\text{par}} = k_1 + k_2,\qquad \dfrac{1}{k_{\text{ser}}} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$`, r`opposite to electrical resistors!`)),
)}
${box('key', 'Quick Check — Series vs Parallel Springs', r`<p>Springs in <b>parallel</b> share the same deflection ($k_{\text{eq}} = k_1 + k_2$). Springs in <b>series</b> share the same force ($1/k_{\text{eq}} = 1/k_1 + 1/k_2$). A cantilever beam tip stiffness is $k = 3EI/L^3$.</p>`)}
${grid(2,
  `<div style="padding-top:6px;overflow:visible">${G.dampedVibPlot}<p style="font-size:7pt;color:#46535F;margin:3px 0 0"><b>Free Vibration Regimes:</b> $\\zeta < 1$ oscillates and decays; $\\zeta = 1$ returns fastest without overshoot; $\\zeta > 1$ creeps back slowly.</p></div>`,
  `<div style="padding-top:6px;overflow:visible">${G.freqRespPlot}<p style="font-size:7pt;color:#46535F;margin:3px 0 0"><b>Forced Harmonic Response:</b> $M = \\frac{1}{\\sqrt{(1-r^2)^2 + (2\\zeta r)^2}}$. Peak occurs at $r = \\sqrt{1 - 2\\zeta^2}$ for $\\zeta < 0.707$.</p></div>`,
)}

${h3(8, 'Worked examples')}
${ex('Example 1 · Equilibrium & Lami\'s Theorem',
  r`<p>A $100\text{ N}$ block hangs from two cables making angles $30^\circ$ and $60^\circ$ with the horizontal ceiling. Find the tension in the steeper ($60^\circ$) cable.</p>
  <p><b>Thought Process:</b> Three concurrent forces meet at the knot ($W = 100\text{ N}$ downward, $T_1$ at $30^\circ$, $T_2$ at $60^\circ$). Angles opposite $T_1, T_2, W$ are $150^\circ, 120^\circ, 90^\circ$.</p>
  <p>$$\frac{T_2}{\sin 120^\circ} = \frac{100}{\sin 90^\circ} \implies T_2 = 100 \times \frac{\sqrt{3}}{2}$$</p>`,
  r`Answer: $T_2 = 50\sqrt{3} \approx 86.6\text{ N}$ (steeper cable carries more load).`)}

${ex('Example 2 · Flat Belt Friction',
  r`<p>A flat belt passes over a fixed pulley with wrap angle $\theta = 180^\circ$ ($\pi\text{ rad}$) and coefficient of friction $\mu = 0.25$. If the slack-side tension is $T_1 = 200\text{ N}$, find the maximum tight-side tension $T_2$ before slipping.</p>
  <p><b>Shortcut / Trap:</b> Always convert $\theta$ to <b>radians</b> before substituting into $e^{\mu\theta}$.</p>
  <p>$$T_2 = T_1 e^{\mu\theta} = 200\,e^{0.25\pi} = 200\,e^{0.7854} \approx 200 \times 2.193$$</p>`,
  r`Answer: $T_2 \approx 438.7\text{ N}$.`)}

${ex('Example 3 · Parallel-Axis Theorem (Composite Inertia)',
  r`<p>Find the mass moment of inertia of a uniform solid disc (mass $m = 4\text{ kg}$, radius $R = 0.5\text{ m}$) about an axis perpendicular to the disc passing through a point on its rim.</p>
  <p><b>Thought Process:</b> Centroidal polar inertia is $I_{cm} = \frac{1}{2}mR^2$. Shift distance is $d = R$.</p>
  <p>$$I_{\text{rim}} = \frac{1}{2}mR^2 + mR^2 = \frac{3}{2}mR^2 = \frac{3}{2}(4)(0.25)$$</p>`,
  r`Answer: $I_{\text{rim}} = 1.5\text{ kg}\cdot\text{m}^2$.`)}

${ex('Example 4 · Direct Central Impact & Energy Loss',
  r`<p>A $2\text{ kg}$ ball moving at $6\text{ m/s}$ strikes a stationary $2\text{ kg}$ ball head-on with coefficient of restitution $e = 0.5$. Find the kinetic energy lost in the collision.</p>
  <p><b>Shortcut:</b> Use the direct KE-loss formula instead of solving for $v_1', v_2'$ first.</p>
  <p>$$\Delta KE = \frac{1}{2}\frac{m_1 m_2}{m_1 + m_2}(v_1 - v_2)^2(1 - e^2) = \frac{1}{2}(1)(6)^2(1 - 0.25) = 18 \times 0.75$$</p>`,
  r`Answer: $\Delta KE = 13.5\text{ J}$ (75% of the max possible $18\text{ J}$ loss).`)}

${ex('Example 5 · SDOF Free Vibration & Damping Ratio',
  r`<p>A spring–mass–damper system has $m = 10\text{ kg}$, $k = 1000\text{ N/m}$, and $c = 40\text{ N}\cdot\text{s/m}$. Find the undamped natural frequency $\omega_n$, damping ratio $\zeta$, and damped frequency $\omega_d$.</p>
  <p>$$\omega_n = \sqrt{\frac{1000}{10}} = 10\text{ rad/s},\qquad c_c = 2\sqrt{km} = 200\text{ N}\cdot\text{s/m},\qquad \zeta = \frac{40}{200} = 0.2$$</p>
  <p>$$\omega_d = \omega_n\sqrt{1 - \zeta^2} = 10\sqrt{1 - 0.04} = 10\sqrt{0.96}$$</p>`,
  r`Answer: $\omega_n = 10\text{ rad/s}$, $\zeta = 0.20$ (underdamped), $\omega_d \approx 9.80\text{ rad/s}$.`)}

${h3(9, 'Last-minute checklist')}
${PTS('Key Checks Before Submitting', [
  r`Always draw a quick FBD first; never set $f = \mu_s N$ unless slipping is explicitly impending.`,
  r`Convert belt wrap angle $\theta$ to <b>radians</b> in $T_2/T_1 = e^{\mu\theta}$.`,
  r`Use zero-force member rules before writing joint equations on GATE truss questions.`,
  r`In parallel-axis theorem ($I = I_c + Ad^2$), $I_c$ must always be about the <b>centroidal</b> axis.`,
  r`For SDOF vibrations, remember springs in parallel <b>add</b> ($k_1 + k_2$) and damping ratio $\zeta = c/(2\sqrt{km})$.`,
  r`In direct central impact, check the sign convention for velocities and use $\Delta KE = \frac{1}{2}\mu_{\text{red}}(v_1 - v_2)^2(1-e^2)$.`,
])}
{{CTA}}`
