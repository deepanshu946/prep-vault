import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE revision sheet for Theory of Machines & Machine Design: mechanisms, inversions, gears, cams, flywheels, governors, clutches, brakes, bearings, belts, balancing, and shaft design.',
  refs: ['Rattan — Theory of Machines', 'Bhandari — Design of Machine Elements', 'SSC JE ME PYQs 2017–2024'],
  scope: 'Mechanisms & DOF, inversions, gears & gear trains, cams, flywheels, governors, clutches, brakes, bearings, belt drives, balancing & vibrations, shaft design',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '292 tagged (258 Mechanisms, 15 Balancing/Vibration, 15 Shafts/Bolts/Bearings, 4 Gears/Cams).'],
  ['Focus', 'Grashof inversions, flywheel vs governor, uniform wear vs pressure, Porter/Hartnell governors, belt tension ratio, shaft torsion.'],
  ['Traps', 'Lower vs higher pair DOF, flywheel energy vs governor speed range, collar vs pivot bearing, max belt power at Tc = Tmax/3.'],
])}

${MAP('Theory of Machines & Machine Design Map', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TOM and Design concept map">
  <defs>
    <marker id="td-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="112" height="44" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="64" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Kinematics</text>
  <text x="64" y="76" text-anchor="middle" font-size="9.5" fill="#334155">DOF &amp; Inversions</text>

  <line x1="120" y1="64" x2="144" y2="64" stroke="#475569" stroke-width="1.4" marker-end="url(#td-map-arr)"/>

  <rect x="148" y="42" width="112" height="44" rx="7" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5"/>
  <text x="204" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Transmission</text>
  <text x="204" y="76" text-anchor="middle" font-size="9.5" fill="#334155">Gears, Cams, Belts</text>

  <line x1="260" y1="64" x2="284" y2="64" stroke="#475569" stroke-width="1.4" marker-end="url(#td-map-arr)"/>

  <rect x="288" y="42" width="116" height="44" rx="7" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
  <text x="346" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Speed Control</text>
  <text x="346" y="76" text-anchor="middle" font-size="9.5" fill="#334155">Flywheel &amp; Governor</text>

  <line x1="404" y1="64" x2="428" y2="64" stroke="#475569" stroke-width="1.4" marker-end="url(#td-map-arr)"/>

  <rect x="432" y="42" width="112" height="44" rx="7" fill="#fce7f3" stroke="#be185d" stroke-width="1.5"/>
  <text x="488" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Friction Elements</text>
  <text x="488" y="76" text-anchor="middle" font-size="9.5" fill="#334155">Clutch, Brake, Bearing</text>

  <line x1="544" y1="64" x2="568" y2="64" stroke="#475569" stroke-width="1.4" marker-end="url(#td-map-arr)"/>

  <rect x="572" y="42" width="100" height="44" rx="7" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
  <text x="622" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Dynamics &amp; Design</text>
  <text x="622" y="76" text-anchor="middle" font-size="9.5" fill="#334155">Balance &amp; Shafts</text>

  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#64748b">Motion → Power Transfer → Regulation → Engagement/Support → Strength &amp; Stability</text>
</svg>`, 'Core SSC JE roadmap from kinematic pairs to shaft design.')}

<h3 data-sec="Mechanisms, DOF & Inversions">1. Mechanisms, DOF &amp; Inversions</h3>
${C('A <strong>kinematic pair</strong> connects two links with constrained relative motion. <strong>Lower pairs</strong> have surface/area contact (turning, sliding, screw, spherical); <strong>higher pairs</strong> have point or line contact (cam-follower, gear teeth, ball bearing).')}
${bento(
  span(6, F('Kutzbach Criterion (Planar)', '$F = 3(l - 1) - 2j - h$', 'l = links, j = binary lower pairs, h = higher pairs')),
  span(6, F('Grashof’s Law (4-Bar)', '$s + l \\le p + q$', 's = shortest, l = longest; enables full rotation'))
)}
${MAP('Four-Bar Kinematic Chain (Grashof)', `<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-bar chain schematic">
  <line x1="150" y1="128" x2="460" y2="128" stroke="#334155" stroke-width="3.2"/>
  <path d="M 135 128 L 165 128 M 142 128 L 136 138 M 150 128 L 144 138 M 158 128 L 152 138" stroke="#64748b" stroke-width="1.5"/>
  <path d="M 445 128 L 475 128 M 452 128 L 446 138 M 460 128 L 454 138 M 468 128 L 462 138" stroke="#64748b" stroke-width="1.5"/>

  <line x1="150" y1="128" x2="215" y2="54" stroke="#1d4ed8" stroke-width="3.2"/>
  <line x1="215" y1="54" x2="415" y2="42" stroke="#15803d" stroke-width="3.2"/>
  <line x1="415" y1="42" x2="460" y2="128" stroke="#b45309" stroke-width="3.2"/>

  <circle cx="150" cy="128" r="5" fill="#fff" stroke="#0f172a" stroke-width="2"/>
  <circle cx="215" cy="54" r="5" fill="#fff" stroke="#0f172a" stroke-width="2"/>
  <circle cx="415" cy="42" r="5" fill="#fff" stroke="#0f172a" stroke-width="2"/>
  <circle cx="460" cy="128" r="5" fill="#fff" stroke="#0f172a" stroke-width="2"/>

  <text x="160" y="84" font-size="11" font-weight="700" fill="#1d4ed8">s (Crank)</text>
  <text x="315" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">p (Coupler)</text>
  <text x="454" y="82" font-size="11" font-weight="700" fill="#b45309">q (Rocker)</text>
  <text x="305" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">d (Fixed Frame)</text>

  <text x="142" y="122" text-anchor="end" font-size="10" fill="#0f172a">O2</text>
  <text x="208" y="45" text-anchor="end" font-size="10" fill="#0f172a">A</text>
  <text x="424" y="36" text-anchor="start" font-size="10" fill="#0f172a">B</text>
  <text x="468" y="122" text-anchor="start" font-size="10" fill="#0f172a">O4</text>
</svg>`, 'Fixing the link adjacent to shortest (s) gives crank-rocker; fixing shortest gives double-crank; fixing opposite gives double-rocker.')}

${T(['Chain', 'Fixed Link', 'Inversion / Application'], [
  ['4-bar chain', 'Shortest link (s)', 'Double crank (drag-link, coupled wheels of locomotive)'],
  ['4-bar chain', 'Adjacent to s', 'Crank-rocker (beam engine, wiper)'],
  ['4-bar chain', 'Opposite to s', 'Double rocker (Watt indicator, Ackermann steering)'],
  ['Single slider-crank', 'Cylinder (1)', 'Reciprocating IC engine, compressor'],
  ['Single slider-crank', 'Connecting rod (3)', 'Crank & slotted lever quick-return (shaper), oscillating cylinder'],
  ['Single slider-crank', 'Crank (2)', 'Whitworth quick-return, rotary IC (Gnome) engine'],
  ['Single slider-crank', 'Slider (4)', 'Pendulum pump (bull engine), hand pump'],
  ['Double slider-crank', 'Slotted plate (1)', 'Elliptical trammel'],
  ['Double slider-crank', 'Link connecting sliders', 'Oldham coupling (parallel offset shafts)'],
  ['Double slider-crank', 'Either slider fixed', 'Scotch yoke (converts rotary to SHM)'],
])}
${key('For a ternary joint connecting 3 links, count <strong>j = 2</strong> equivalent binary joints. In general, an n-ary joint counts as <strong>(n - 1)</strong> binary joints.')}
${trap('A structure has <strong>F = 0</strong> (rigid frame), a constrained mechanism has <strong>F = 1</strong>, and an unconstrained linkage has <strong>F &ge; 2</strong>. If <strong>F &lt; 0</strong>, it is a statically indeterminate (super) structure.')}

<h3 data-sec="Gears & Gear Trains">2. Gears &amp; Gear Trains</h3>
${C('The <strong>law of gearing</strong> states that the common normal at the point of contact between two mating teeth must always pass through a fixed point called the <strong>pitch point</strong> to maintain constant angular velocity ratio.')}
${bento(
  span(4, F('Module & Pitch', '$m = \\frac{D}{T},\\; p_c = \\pi m$', 'p_d = 1/m (diametral pitch)')),
  span(4, F('Center Distance', '$C = \\frac{m(T_1 + T_2)}{2}$', 'for external spur gears')),
  span(4, F('Velocity Ratio', '$\\frac{\\omega_1}{\\omega_2} = \\frac{N_1}{N_2} = \\frac{T_2}{T_1}$', 'inverse of teeth count'))
)}
${T(['Gear / Train Type', 'Key Feature / Formula'], [
  ['Involute profile', 'Constant pressure angle (14.5° or 20°), center distance can vary slightly, cheaper to cut.'],
  ['Cycloidal profile', 'Variable pressure angle (0 at pitch point), no interference, stronger teeth, exact center distance needed.'],
  ['Interference', 'Avoided by increasing pressure angle, increasing teeth (min T for 20° full depth ≈ 18), or stubbing teeth.'],
  ['Simple train', 'Speed ratio depends only on first (driver) and last (driven) gear; idler changes direction only.'],
  ['Compound train', 'Two gears fixed on same shaft; ratio = product of teeth on drivers / product of teeth on drivens.'],
  ['Reverted train', 'First and last shafts are coaxial: r1 + r2 = r3 + r4.'],
  ['Epicyclic (planetary)', 'At least one gear axis moves; analyzed by tabular method (N_gear - N_arm).'],
])}

<h3 data-sec="Cams & Followers">3. Cams &amp; Followers</h3>
${C('Cams are classified by <strong>follower motion</strong> (dwell-rise-dwell, rise-return-rise, dwell-rise-return-dwell), <strong>follower shape</strong> (knife-edge, roller, flat-faced, spherical), and <strong>follower path</strong> (radial, offset).')}
${MAP('Cam Follower Displacement Curves (Rise)', `<svg viewBox="0 0 640 135" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cam follower displacement diagrams">
  <line x1="50" y1="108" x2="220" y2="108" stroke="#334155" stroke-width="1.3"/>
  <line x1="50" y1="108" x2="50" y2="20" stroke="#334155" stroke-width="1.3"/>
  <line x1="50" y1="108" x2="210" y2="28" stroke="#1d4ed8" stroke-width="2.2"/>
  <text x="135" y="125" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Uniform Velocity (∞ accel at ends)</text>

  <line x1="255" y1="108" x2="425" y2="108" stroke="#334155" stroke-width="1.3"/>
  <line x1="255" y1="108" x2="255" y2="20" stroke="#334155" stroke-width="1.3"/>
  <path d="M 255 108 C 300 108, 370 28, 415 28" fill="none" stroke="#15803d" stroke-width="2.2"/>
  <text x="340" y="125" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">SHM (smooth, finite jerk at ends)</text>

  <line x1="460" y1="108" x2="620" y2="108" stroke="#334155" stroke-width="1.3"/>
  <line x1="460" y1="108" x2="460" y2="20" stroke="#334155" stroke-width="1.3"/>
  <path d="M 460 108 Q 520 108, 540 68 T 610 28" fill="none" stroke="#b45309" stroke-width="2.2"/>
  <text x="540" y="125" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Cycloidal (best high-speed)</text>

  <text x="36" y="30" text-anchor="end" font-size="9.5" fill="#475569">h</text>
  <text x="210" y="119" font-size="9" fill="#475569">θ</text>
  <text x="415" y="119" font-size="9" fill="#475569">θ</text>
  <text x="610" y="119" font-size="9" fill="#475569">θ</text>
</svg>`, 'Uniform velocity causes shock; SHM gives cosine acceleration; cycloidal has zero acceleration and zero jerk at start and end.')}
${trap('Not a follower-movement cam type? Common SSC distractors mix up <strong>shape</strong> (disc, cylindrical, wedge) with <strong>follower movement</strong> (rise-return-rise, dwell-rise-dwell). Read the question classification carefully.')}

<h3 data-sec="Flywheels & Governors">4. Flywheels &amp; Governors</h3>
${C('A <strong>flywheel</strong> absorbs and releases excess energy during each cycle to limit <em>fluctuation of speed</em>. A <strong>governor</strong> automatically adjusts fuel/steam supply to regulate <em>mean speed</em> when the external load changes.')}
${MAP('Turning Moment Diagram (Flywheel Energy Fluctuation)', `<svg viewBox="0 0 640 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Turning moment diagram">
  <line x1="56" y1="120" x2="600" y2="120" stroke="#334155" stroke-width="1.4"/>
  <line x1="56" y1="120" x2="56" y2="18" stroke="#334155" stroke-width="1.4"/>
  <line x1="56" y1="74" x2="590" y2="74" stroke="#b45309" stroke-width="1.5" stroke-dasharray="5 4"/>

  <path d="M 60 120 Q 150 6, 260 74 T 460 74 Q 530 112, 585 74" fill="none" stroke="#1d4ed8" stroke-width="2.3"/>
  <path d="M 88 74 Q 155 18, 260 74 Z" fill="#dbeafe" opacity="0.8"/>

  <text x="165" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">+ΔE (Energy Stored)</text>
  <text x="360" y="96" text-anchor="middle" font-size="10" fill="#475569">-ΔE (Released)</text>
  <text x="588" y="68" text-anchor="end" font-size="10" font-weight="700" fill="#b45309">Tmean</text>
  <text x="48" y="28" text-anchor="end" font-size="10" fill="#334155">T</text>
  <text x="598" y="135" text-anchor="end" font-size="10" fill="#334155">θ (crank angle)</text>
  <text x="165" y="136" text-anchor="middle" font-size="9.5" fill="#64748b">Speed max at end of +ΔE loop</text>
</svg>`, 'Shaded area above Tmean represents maximum fluctuation of energy (ΔE) absorbed by the flywheel.')}

${bento(
  span(4, F('Fluctuation of Energy', '$\\Delta E = I \\omega^2 C_s$', 'I = mk², Cs = (N1-N2)/N')),
  span(4, F('Rim Tensile Stress', '$\\sigma = \\rho v^2$', 'hoop stress in flywheel rim')),
  span(4, F('Governor Sensitiveness', '$S = \\frac{N}{N_1 - N_2} = \\frac{1}{C_s}$', 'high S = small speed range'))
)}
${T(['Governor Type', 'Controlling Force', 'Key Property / SSC Note'], [
  ['Watt', 'Dead weight of flyballs only', 'Low speed; h = 895 / N² (m)'],
  ['Porter', 'Central dead weight + balls', 'Dead weight (sleeve) adds major controlling force'],
  ['Proell', 'Central dead weight + ball extension', 'Balls on extension of lower arms; lower speed than Porter'],
  ['Hartnell', 'Spring-loaded', 'High speed, compact; stiffness k controls isochronism'],
  ['Isochronous', 'Constant equilibrium speed', 'Infinite sensitiveness; desirable when constant speed is needed at all loads'],
])}
${key('Tensile force in the <strong>arms of a flywheel</strong> is mainly due to the <strong>centrifugal force</strong> of the rim (and bending during acceleration/braking).')}

<h3 data-sec="Clutches, Brakes & Bearings">5. Clutches, Brakes &amp; Bearings</h3>
${C('Friction clutches transmit torque using axial force. For <strong>new clutches</strong> assume <em>uniform pressure</em>; for <strong>old/worn clutches</strong> (design basis) assume <em>uniform wear</em> because it gives a lower, safer torque capacity.')}
${bento(
  span(6, F('Uniform Pressure (New)', '$R_m = \\frac{2}{3}\\frac{R^3 - r^3}{R^2 - r^2}$', 'p = constant')),
  span(6, F('Uniform Wear (Worn)', '$R_m = \\frac{R + r}{2}$', 'p·r = constant; design standard'))
)}
${T(['Element', 'Key Classification / Formula'], [
  ['Positive vs Friction clutch', 'Jaw/dog clutch = positive (no slip). Single/multi-plate, cone, centrifugal = friction.'],
  ['Brakes', 'Shoe/block (self-locking if μ ≥ x/a), band (T1/T2 = e^(μθ)), disc (automotive).'],
  ['Flat pivot bearing', 'End of shaft; sliding friction torque T = (2/3)μWR (UP) or (1/2)μWR (UW).'],
  ['Collar bearing', 'Bearing surface along shaft (not at end) to carry axial thrust.'],
  ['Rolling contact life', 'L10 = (C / P)^k × 10⁶ rev (k = 3 for ball, k = 10/3 for roller).'],
])}

<h3 data-sec="Belt Drives">6. Belt Drives</h3>
${MAP('Flat Belt Tension & Wrap Angle', `<svg viewBox="0 0 640 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Open belt drive schematic">
  <circle cx="170" cy="68" r="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
  <circle cx="470" cy="68" r="46" fill="#f0fdf4" stroke="#15803d" stroke-width="2.2"/>
  <line x1="170" y1="32" x2="470" y2="22" stroke="#334155" stroke-width="2.5"/>
  <line x1="170" y1="104" x2="470" y2="114" stroke="#334155" stroke-width="2.5"/>

  <text x="320" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Slack side (T2)</text>
  <text x="320" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Tight side (T1) — keep at bottom for larger θ</text>
  <text x="170" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Driver</text>
  <text x="470" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Driven</text>
  <text x="122" y="72" text-anchor="end" font-size="9.5" fill="#475569">θ</text>
</svg>`, 'For open belt, wrap angle θ = π - 2α; for crossed belt, θ = π + 2α (higher torque capacity).')}
${bento(
  span(4, F('Belt Tension Ratio', '$\\frac{T_1}{T_2} = e^{\\mu \\theta}$', 'θ in radians (smaller pulley)')),
  span(4, F('Centrifugal Tension', '$T_c = m v^2$', 'm = mass per unit length')),
  span(4, F('Max Power Condition', '$T_c = \\frac{T_{\\max}}{3}$', '$v = \\sqrt{\\frac{T_{\\max}}{3m}}$'))
)}
${trap('<strong>Creep</strong> is due to unequal elastic stretching of tight and slack sides (always present). <strong>Slip</strong> is relative motion between belt and pulley due to insufficient friction.')}

<h3 data-sec="Balancing, Vibrations & Shaft Design">7. Balancing, Vibrations &amp; Shaft Design</h3>
${bento(
  span(4, F('Static & Dynamic', '$\\Sigma F = 0,\\; \\Sigma M = 0$', 'static: single plane; dynamic: two planes')),
  span(4, F('Natural Frequency', '$\\omega_n = \\sqrt{\\frac{k}{m}}$', 'critical/whirling speed ωc = ωn')),
  span(4, F('Shaft Torsion', '$\\frac{T}{J} = \\frac{\\tau}{r} = \\frac{G\\theta}{L}$', '$T = \\frac{\\pi}{16} \\tau d^3$'))
)}
${T(['Topic', 'Key Formula / Fact'], [
  ['Combined Bending + Torsion', 'Teq = √(M² + T²) (MSS/Guest); Meq = ½(M + √(M² + T²)) (Max Principal Stress).'],
  ['Damping Ratio ζ', 'ζ < 1 underdamped, ζ = 1 critical, ζ > 1 overdamped. Log decrement δ = ln(x1/x2).'],
  ['Reciprocating mass', 'Primary force = mrω²cosθ; Secondary = mrω²cos(2θ)/n. Cannot be completely balanced by revolving mass.'],
  ['Lathe feed shaft', 'Long shaft with keyway along the front of the bed is the <strong>feed rod</strong> (not lead screw).'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Shaft Minimum Diameter (SSC JE 2024)',
  'A solid circular shaft transmits 15,000 N·m torque with maximum allowable shear stress 50 N/mm². Find minimum diameter d.',
  'T = 15 × 10⁶ N·mm. Using $T = \\frac{\\pi}{16}\\tau d^3$: $d^3 = \\frac{16 \\times 15 \\times 10^6}{\\pi \\times 50} \\approx 1.528 \\times 10^6 \\Rightarrow d \\approx \\mathbf{115.2\\text{ mm}}$.')}
${ex('2. Flywheel Fluctuation of Energy',
  'A flywheel of I = 200 kg·m² rotates at mean speed ω = 20 rad/s with coefficient of fluctuation of speed Cs = 0.02. Find ΔE.',
  '$\\Delta E = I \\omega^2 C_s = 200 \\times 20^2 \\times 0.02 = \\mathbf{1600\\text{ J}}$.')}
${ex('3. Maximum Power Belt Speed',
  'A belt of mass 0.5 kg/m can withstand maximum tension 600 N. Find the belt speed for maximum power transmission.',
  '$T_c = T_{\\max}/3 = 200\\text{ N}$. Since $T_c = mv^2$, $v = \\sqrt{200/0.5} = \\sqrt{400} = \\mathbf{20\\text{ m/s}}$.')}
${ex('4. Watt Governor Height',
  'Find the height of a simple Watt governor rotating at 100 rpm.',
  '$h = \\frac{895}{N^2} = \\frac{895}{100^2} = \\mathbf{0.0895\\text{ m} = 89.5\\text{ mm}}$.')}
${ex('5. DOF of Four-Bar Mechanism',
  'Calculate the degree of freedom of a planar 4-bar linkage with 4 links and 4 pin joints.',
  '$F = 3(l - 1) - 2j - h = 3(4 - 1) - 2(4) - 0 = 9 - 8 = \\mathbf{1}$ (constrained mechanism).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Rapid revision checks', [
  'Kutzbach: F = 3(l - 1) - 2j - h; ternary joint counts as 2 binary joints.',
  'Grashof: s + l ≤ p + q; adjacent fixed → crank-rocker, shortest fixed → double crank.',
  'Involute gears: constant pressure angle; center distance can vary slightly.',
  'Flywheel controls cyclic speed fluctuation (ΔE = Iω²Cs); governor controls mean speed under load change.',
  'Clutches: uniform wear (Rm = (R+r)/2) is used for design; uniform pressure for new clutch.',
  'Collar bearing = axial thrust along shaft; pivot bearing = axial thrust at end of shaft.',
  'Belt max power: Tc = Tmax / 3, v = √(Tmax / 3m).',
  'Shaft torsion: T = (π/16) τ d³; watch N·m to N·mm (×10³) conversion.',
])}
{{CTA}}`
