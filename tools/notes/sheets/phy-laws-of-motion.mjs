// JEE Main Physics, Laws of Motion: cover + 4 content pages. Build and check: node tools/notes/build_sheet.mjs phy/laws-of-motion
import { C, F, box, grid, h3 } from '../base.mjs'

export const meta = {
  lede: 'Force, momentum, friction and circular dynamics. Each idea is explained in plain words, then the formulas, then where it is used and how questions are framed around it.',
  refs: ['NCERT XI · Laws of Motion'],
  scope: "Newton's laws · momentum and impulse · equilibrium · pulleys and blocks · friction · circular motion, banking · pseudo force.",
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

const figFriction = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Friction against applied force: static friction rises to a limit, then drops to the kinetic value">
    <g class="ax"><path d="M30 125H235M30 125V12"/><path d="M228 121l7 4-7 4M26 20l4-7 4 7" class="ah"/></g>
    <path d="M30 125L130 45" class="ln"/><path d="M130 45L138 72H232" class="ln"/>
    <path d="M30 45H130" class="dash"/><path d="M130 45V125" class="dash"/>
    <text x="236" y="140" class="tx">F</text><text x="36" y="14" class="tx">f</text>
    <text x="6" y="49" class="tx">μsN</text><text x="190" y="66" class="tx">μkN</text>
    <text x="52" y="96" class="tx" transform="rotate(-38 52 96)">static: f = F</text>
    <text x="150" y="60" class="tx">sliding starts</text>
  </svg>
  <div class="cap">Static friction matches the applied force up to $\\mu_sN$; once sliding, it is the constant $\\mu_kN$.</div>
</div>`

const figBank = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Car on a banked road with weight, normal force and the horizontal resultant towards the centre">
    <path d="M25 128H235" class="dim"/><path d="M40 128L210 62" class="ln"/><path d="M40 128 L40 128" class="ln"/>
    <rect x="112" y="76" width="26" height="12" class="area" transform="rotate(-21 125 82)"/>
    <path d="M125 82L109 40" class="arrow"/><path d="M125 82V120" class="arrow"/><path d="M125 82H78" class="dash"/>
    <text x="96" y="38" class="tx">N</text><text x="129" y="118" class="tx">mg</text><text x="48" y="78" class="tx">to centre</text>
    <text x="176" y="122" class="tx">θ</text><path d="M168 128 A28 28 0 0 0 163 116" class="dim"/>
  </svg>
  <div class="cap">Horizontal part of $N$ supplies the centripetal force; vertical part balances $mg$.</div>
</div>`

export const content = [
  // ---------- page 2 ----------
  `{{HEADER}}
  ${h3(1, "Newton's laws, momentum, equilibrium")}
  ${C('<p><b>First law:</b> a body stays at rest or in uniform motion unless a net force acts (inertia). <b>Second law:</b> the net force is the rate of change of momentum. <b>Third law:</b> forces come in equal and opposite pairs acting on <b>different</b> bodies at the same instant, so they never cancel each other.</p>')}
  ${grid(3,
    F('Second law', '$\\vec F=\\dfrac{d\\vec p}{dt}=m\\vec a$', 'constant mass; applied separately along each axis'),
    F('Impulse', '$\\vec J=\\displaystyle\\int\\vec F\\,dt=\\Delta\\vec p$<br>$F_{av}=\\dfrac{\\Delta p}{\\Delta t}$', 'area under the $F$–$t$ graph'),
    F('Momentum conservation', '$\\sum\\vec p_{before}=\\sum\\vec p_{after}$', 'when no external force acts; gun and bullet: $v_{gun}=-\\dfrac{m}{M}v_{bullet}$'))}
  ${grid(2,
    F('Equilibrium of concurrent forces', '$\\sum\\vec F=0$; for three forces $\\dfrac{F_1}{\\sin\\alpha}=\\dfrac{F_2}{\\sin\\beta}=\\dfrac{F_3}{\\sin\\gamma}$', "Lami's theorem: each angle lies opposite its force"),
    F('Apparent weight in a lift', '$N=m(g+a)$ accelerating up<br>$N=m(g-a)$ accelerating down', 'free fall: $N=0$; the scale reads $N$, not $mg$'))}
  ${box('pyq', 'How it is asked', '<p>Force on a body from a given $x(t)$ or $v(t)$, impulse from an $F$–$t$ graph, recoil of a gun, a lift with a spring balance, three strings holding a weight (Lami).</p>')}

  ${h3(2, 'Blocks, strings and pulleys')}
  ${C('<p>Draw a free-body diagram for each body, take axes along the motion and write $\\sum F=ma$ for each one. An inextensible string adds one more equation: the connected bodies have the same acceleration along the string.</p>')}
  ${grid(3,
    F('Atwood machine', '$a=\\frac{(m_1-m_2)g}{m_1+m_2}$<br>$T=\\frac{2m_1m_2g}{m_1+m_2}$', 'ideal pulley, massless string'),
    F('Table and hanging mass', '$a=\\frac{m_2g}{m_1+m_2}$<br>$T=\\frac{m_1m_2g}{m_1+m_2}$', '$m_1$ on a smooth table, $m_2$ hanging'),
    F('Contact force', '$a=\\frac{F}{m_1+m_2}$<br>$N=\\frac{m_2F}{m_1+m_2}$', '$F$ pushes $m_1$, which pushes $m_2$'))}
  ${grid(2,
    F('Movable pulley', 'load moves half as far as the free end<br>$a_{load}=\\dfrac{a_{end}}{2}$', 'the pulley takes two string segments, so the force on it is $2T$'),
    F('Spring force', '$F=kx$', 'an ideal spring pulled by $F$ at each end reads $F$, not $2F$'))}
  ${box('trap', 'Trap', '<p>Tension is the same along one ideal string over an ideal pulley, but <b>not</b> across different strings or over a pulley with mass. Write the constraint before you solve.</p>')}`,

  // ---------- page 3 ----------
  `${h3(3, 'Friction')}
  ${C('<p>Friction opposes <b>relative sliding</b> between surfaces. <b>Static</b> friction adjusts itself to the applied force up to a limit $\\mu_sN$; once sliding starts, <b>kinetic</b> friction is the constant $\\mu_kN$, a little smaller. It depends on the normal force and the surfaces, not on the contact area.</p>')}
  <div class="two">
    ${figFriction}
    <div class="col">
      ${F('Laws of friction', '$f_s\\le\\mu_sN,\\quad f_k=\\mu_kN$<br>$\\mu_s>\\mu_k$', 'rolling friction is smaller than sliding friction')}
      ${F('Angle of repose', '$\\tan\\theta=\\mu_s$', 'the steepest slope on which a block stays at rest')}
    </div>
  </div>
  ${grid(3,
    F('Smooth incline', '$a=g\\sin\\theta$', 'normal force $N=mg\\cos\\theta$ if nothing else pushes across the slope'),
    F('Rough incline, sliding down', '$a=g(\\sin\\theta-\\mu_k\\cos\\theta)$', 'it slides only if $\\tan\\theta>\\mu_s$'),
    F('Rough incline, moving up', '$a=g(\\sin\\theta+\\mu\\cos\\theta)$', 'deceleration, since friction acts down the slope'))}
  ${grid(2,
    F('Least force to slide a block', '$F_{min}=\\dfrac{\\mu mg}{\\sqrt{1+\\mu^2}}$', 'applied at angle $\\phi$ above the horizontal with $\\tan\\phi=\\mu$; pulling lifts part of the weight: $N=mg-F\\sin\\phi$'),
    F('Block on a block (smooth floor)', '$a_{max}=\\mu g$<br>pull lower block $M$: $F_{max}=\\mu(M+m)g$<br>pull upper block $m$: $F_{max}=\\mu mg\\,\\dfrac{M+m}{M}$', 'limit of no slipping between them'))}
  ${grid(3,
    F('At rest on an incline', '$f=mg\\sin\\theta$', 'static friction balances the slope component; it is not $\\mu_sN$ unless about to slip'),
    F('Sliding to a stop', '$s=\\dfrac{u^2}{2\\mu g}$, $t=\\dfrac{u}{\\mu g}$', 'on a rough horizontal surface; independent of mass'),
    F('Push or pull at an angle', '$N=mg\\mp F\\sin\\phi$<br>$a=\\dfrac{F\\cos\\phi-\\mu N}{m}$', 'minus for a pull (lifts the block), plus for a push'))}
  ${grid(2,
    box('trap', 'Trap', '<p>Static friction is <b>self-adjusting</b>: write $\\mu_sN$ only at the point of slipping. Friction does not depend on contact area, a favourite statement question.</p>'),
    box('pyq', 'How it is asked', '<p>Largest force before blocks slip, whether a block slides down an incline of given angle, speed or distance after sliding, and statement questions on the laws of friction.</p>'))}`,

  // ---------- page 4 ----------
  `${h3(4, 'Circular dynamics and banking')}
  ${C('<p>Centripetal force is not a new force: it is the <b>net real force towards the centre</b> (tension, gravity, friction or normal force). Choose the radial direction, resolve along it and set the sum equal to $mv^2/r$.</p>')}
  ${grid(3,
    F('Centripetal force', '$F=\\dfrac{mv^2}{r}=m\\omega^2r$', 'directed towards the centre'),
    F('Level road', '$v_{max}=\\sqrt{\\mu rg}$', 'friction supplies the force; independent of mass'),
    F('Banked road, no friction', '$\\tan\\theta=\\dfrac{v^2}{rg}$', 'also the lean angle of a cyclist on a turn'))}
  <div class="two">
    ${figBank}
    <div class="col">
      ${F('Banked road with friction', '$v_{max}=\\sqrt{rg\\,\\dfrac{\\mu+\\tan\\theta}{1-\\mu\\tan\\theta}}$<br>$v_{min}=\\sqrt{rg\\,\\dfrac{\\tan\\theta-\\mu}{1+\\mu\\tan\\theta}}$', 'at $v_{min}$ friction acts up the slope; $v_{min}$ needs $\\tan\\theta>\\mu$')}
      ${F('Conical pendulum', '$\\tan\\theta=v^2/(rg)=\\omega^2r/g$<br>$T=2\\pi\\sqrt{\\ell\\cos\\theta/g}$', '$r=\\ell\\sin\\theta$, with $\\theta$ the angle from the vertical')}
    </div>
  </div>
  ${grid(3,
    F('Vertical circle (string)', 'top: $v\\ge\\sqrt{gr}$<br>bottom: $v\\ge\\sqrt{5gr}$', 'at the top the tension can fall to zero'),
    F('Tension at an angle', '$T-mg\\cos\\theta=\\dfrac{mv^2}{r}$', '$\\theta$ from the downward vertical; $T_{bottom}-T_{top}=6mg$'),
    F('Convex bridge or hill', '$N=mg-\\dfrac{mv^2}{r}$', 'the car leaves the surface at $v=\\sqrt{gr}$'))}
  ${grid(3,
    F('Concave dip', '$N=mg+\\dfrac{mv^2}{r}$', 'the road pushes harder than the weight at the bottom of a dip'),
    F('Rotor (wall of death)', '$\\mu N=mg,\\ N=m\\omega^2r$<br>$\\omega_{min}=\\sqrt{\\dfrac{g}{\\mu r}}$', 'friction holds the rider up'),
    F('Speed in a vertical circle', '$v^2=u^2-2gr(1-\\cos\\theta)$', 'from the lowest point, $\\theta$ measured from the downward vertical'))}
  ${grid(2,
    F('Rod rotating about one end', '$T(x)=\\dfrac{M\\omega^2}{2L}\\,(L^2-x^2)$', 'tension at distance $x$ from the axis; largest at the pivot'),
    F('Simple pendulum, release angle', 'extreme point: $a=g\\sin\\theta_0$<br>lowest point: $a=2g(1-\\cos\\theta_0)$', 'at the extreme the speed is zero, so only the tangential part is left; the two are equal when $\\theta_0\\approx53^\\circ$'))}
  ${box('pyq', 'How it is asked', '<p>Banking angle or the safe speed range, the speed ratio for equal centripetal force at different radii, the minimum speed at the top of a vertical circle, tension at a given angle, or the acceleration of a pendulum bob at two positions.</p>')}`,

  // ---------- page 5 ----------
  `${h3(5, 'Pseudo force')}
  ${C('<p>In a frame that accelerates with $\\vec a$, add a <b>pseudo force</b> $-m\\vec a$ to every body and then use Newton\'s laws as usual. Use either the ground frame or the accelerating frame, never both together.</p>')}
  ${grid(3,
    F('Pseudo force', '$\\vec F_{ps}=-m\\vec a_{frame}$', 'opposite to the frame\'s acceleration'),
    F('Pendulum in an accelerating car', '$\\tan\\theta=\\dfrac{a}{g}$<br>$g_{eff}=\\sqrt{g^2+a^2}$', 'the bob hangs along the effective gravity'),
    F('Rotating frame', '$F_{cf}=m\\omega^2r$ outward', 'the centrifugal force exists only in the rotating frame'))}
  ${box('key', 'Key idea', '<p>In a lift accelerating up, $g$ is replaced by $g+a$ for everything inside it: a pendulum is faster, a floating block displaces more water, a spring balance reads more.</p>')}

  ${h3(6, 'Worked examples')}
  ${grid(2,
    ex('Atwood machine', '<p>$m_1=3\\ \\mathrm{kg}$ and $m_2=2\\ \\mathrm{kg}$ hang over an ideal pulley, $g=10\\ \\mathrm{m\\,s^{-2}}$. Find $a$ and $T$.</p>', '$a=\\dfrac{(3-2)10}{5}=2\\ \\mathrm{m\\,s^{-2}}$; $T=\\dfrac{2\\cdot3\\cdot2\\cdot10}{5}=24\\ \\mathrm{N}$'),
    ex('Rough incline', '<p>A block slides down a $37^\\circ$ incline with $\\mu_k=0.25$ ($\\sin37^\\circ=0.6$, $\\cos37^\\circ=0.8$). Its acceleration?</p>', '$a=10(0.6-0.25\\times0.8)=4\\ \\mathrm{m\\,s^{-2}}$'),
    ex('Banked road', '<p>A frictionless road of radius $100\\ \\mathrm{m}$ is banked for $20\\ \\mathrm{m\\,s^{-1}}$. Find the angle ($g=10$).</p>', '$\\tan\\theta=\\dfrac{20^2}{100\\times10}=0.4$, so $\\theta\\approx21.8^\\circ$'),
    ex('Vertical circle', '<p>A ball on a $0.5\\ \\mathrm{m}$ string is whirled in a vertical circle. Least speed at the bottom?</p>', '$v=\\sqrt{5gr}=\\sqrt{5\\times10\\times0.5}=5\\ \\mathrm{m\\,s^{-1}}$'),
    ex('Lift', '<p>A $60\\ \\mathrm{kg}$ person stands on a scale in a lift accelerating upwards at $2\\ \\mathrm{m\\,s^{-2}}$. Scale reading?</p>', '$N=m(g+a)=60\\times12=720\\ \\mathrm{N}$'),
    ex('Two strings', '<p>A $100\\ \\mathrm{N}$ weight hangs from two strings, each $30^\\circ$ from the vertical. Tension in each?</p>', '$2T\\cos30^\\circ=100$, so $T=\\dfrac{100}{\\sqrt3}\\approx57.7\\ \\mathrm{N}$'))}

  ${h3(7, 'Last-minute checklist')}
  <ul class="check">
    <li>Draw a free-body diagram for every body and name each force by what causes it.</li>
    <li>Pick axes along the acceleration. Write the constraint (string, pulley) as its own equation.</li>
    <li>Friction: decide first whether the body moves; use $\\mu_sN$ only at the limit.</li>
    <li>Circular motion: sum the forces along the radius and set it equal to $mv^2/r$.</li>
    <li>Pseudo force: stay in one frame for the whole problem.</li>
  </ul>
  {{CTA}}`,
]
