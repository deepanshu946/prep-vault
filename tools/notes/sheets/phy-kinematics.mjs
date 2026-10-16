// JEE Main Physics, Kinematics: cover + 4 content pages. Build and check with: node tools/notes/build_sheet.mjs phy/kinematics
// Chapter name, number, theme and the header/practice bar come from the shared builder ({{HEADER}} and {{CTA}} below).
import { C, F, box, grid, h3 } from '../base.mjs'

export const meta = {
  lede: 'Motion without the forces: vectors, straight-line motion, graphs, relative velocity, projectiles and circular motion. Each idea is explained in a few lines, then the formulas, then how it is used and asked.',
  refs: ['NCERT XI · Motion in a Straight Line; Motion in a Plane'],
  scope: 'vectors · motion in a straight line · graphs · relative velocity · projectile motion · circular motion.',
}

const fig2 = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Projectile trajectory with range and maximum height">
    <g class="ax"><path d="M20 125H238"/></g>
    <path d="M30 125Q130 -25 230 125" class="ln" fill="none"/>
    <path d="M130 125V50" class="dash"/><path d="M30 125L70 78" class="arrow"/><path d="M30 138H230" class="dim"/>
    <text x="122" y="147" class="tx">R</text><text x="134" y="92" class="tx">H</text>
    <text x="46" y="118" class="tx">θ</text><text x="62" y="86" class="tx">u</text>
    <text x="84" y="30" class="tx">top: vy = 0, a = g still</text>
  </svg>
  <div class="cap">$v_x=u\\cos\\theta$ never changes · $v_y=u\\sin\\theta-gt$</div>
</div>`

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const content = [
  // ---------- page 2 ----------
  `{{HEADER}}
  ${h3(1, 'Vectors')}
  ${C('<p>A <b>scalar</b> has only a size (distance, speed). A <b>vector</b> has size and direction (displacement, velocity, acceleration) and adds by the triangle rule, not by plain arithmetic.</p>')}
  ${grid(3,
    F('Resultant of two vectors', '$R=\\sqrt{A^2+B^2+2AB\\cos\\theta}$<br>$\\tan\\alpha=\\dfrac{B\\sin\\theta}{A+B\\cos\\theta}$', '$\\theta$ between them, tail to tail; $\\alpha$ from $\\vec A$. Range $|A-B|$ to $A+B$; for $\\vec A-\\vec B$ the cosine term is negative'),
    F('Resolution and unit vector', '$A_x=A\\cos\\theta,\\ A_y=A\\sin\\theta$<br>$\\hat A=\\dfrac{\\vec A}{|\\vec A|}$, $|\\vec A|=\\sqrt{A_x^2+A_y^2+A_z^2}$', '$\\theta$ measured from the $x$-axis; components add independently'),
    F('Dot and cross product', '$\\vec A\\cdot\\vec B=AB\\cos\\theta$<br>$\\phantom{\\vec A\\cdot\\vec B}=A_xB_x+A_yB_y+A_zB_z$<br>$|\\vec A\\times\\vec B|=AB\\sin\\theta$', 'dot $=0$ if perpendicular, cross $=0$ if parallel (right-hand rule)'))}

  ${h3(2, 'Motion in a straight line')}
  ${C('<p>In one dimension direction is just a sign: displacement and velocity carry it, distance and speed do not. Choose a positive direction, then use the equation that leaves out what you neither know nor need.</p>')}
  ${grid(2,
    F('Definitions', '$v=\\dfrac{dx}{dt},\\quad a=\\dfrac{dv}{dt}=v\\dfrac{dv}{dx}$', 'use $a=v\\,dv/dx$ when $a$ is given as a function of position'),
    F('Average speed vs velocity', '$\\text{speed}=\\dfrac{\\text{total distance}}{\\text{total time}},\\ \\ \\vec v_{av}=\\dfrac{\\Delta\\vec x}{\\Delta t}$', 'speed $\\ge |\\vec v_{av}|$ always'))}
  ${grid(3,
    F('Equations of motion (uniform acceleration)', '$v=u+at$<br>$s=ut+\\tfrac12at^2$<br>$v^2=u^2+2as$'),
    F('Extras', '$s=\\dfrac{u+v}{2}\\,t$<br>$s_n=u+\\dfrac{a}{2}(2n-1)$', '$s_n$ = distance in the $n$th second'),
    F('Free fall / throw up', '$H=\\dfrac{u^2}{2g},\\ T=\\dfrac{2u}{g}$<br>$t=\\sqrt{2h/g},\\ v=\\sqrt{2gh}$', '$g=9.8$ or $10$ as the paper says'))}
  ${grid(2,
    box('key', 'Key idea', '<p>Speeding up or slowing down depends on the <b>relative sign</b> of $v$ and $a$, not on the sign of $a$. Same sign: speeding up. Opposite: slowing down.</p>'),
    box('trap', 'Trap', '<p>Equal <b>distances</b> at speeds $v_1,v_2$ give the harmonic mean $\\dfrac{2v_1v_2}{v_1+v_2}$. Equal <b>times</b> give the arithmetic mean $\\dfrac{v_1+v_2}{2}$.</p>'))}

  ${h3(3, 'Reading motion graphs')}
  ${grid(3,
    F('Position–time graph', 'slope $=v$<br>straight line: $v$ constant<br>horizontal line: at rest', 'a curve means $a\\ne0$; tangent slope is $v$'),
    F('Velocity–time graph', 'slope $=a$<br>area $=$ displacement<br>crosses the axis: turns back', 'for distance, count every area as positive'),
    F('Acceleration–time graph', 'area $=\\Delta v$<br>$v_f=u+\\text{area}$<br>horizontal line: $a$ constant', 'a jump in $a$ is a kink, not a jump, in the $v$–$t$ graph'))}`,

  // ---------- page 3 ----------
  `${grid(2,
    F('Distance vs displacement', '$d=\\int|v|\\,dt,\\qquad \\Delta x=\\int v\\,dt$', 'they differ as soon as the particle turns back, so split the integral where $v=0$'),
    F('From rest, uniform acceleration', '$s_1:s_2:s_3=1:3:5$<br>$t_1:t_2:t_3=1:(\\sqrt2-1):(\\sqrt3-\\sqrt2)$', 'first line: distances in equal times; second line: times for equal distances'))}

  ${h3(4, 'Variable acceleration and chase problems')}
  ${C('<p>When $a$ is not constant the three equations stop working. Integrate instead, using the rate as given: a function of time, of position or of speed.</p>')}
  ${grid(3,
    F('Acceleration as a function of time', '$v=u+\\displaystyle\\int a\\,dt$<br>$x=x_0+\\displaystyle\\int v\\,dt$', 'for $a=kt$: $v=u+\\tfrac12kt^2$, $x=ut+\\tfrac16kt^3$'),
    F('Acceleration as a function of position', '$\\displaystyle\\int v\\,dv=\\int a\\,dx$<br>$\\tfrac12(v^2-u^2)=\\displaystyle\\int a\\,dx$', 'limits: the starting speed and position'),
    F('Acceleration as a function of speed', '$dt=\\dfrac{dv}{a(v)}$', 'integrate for $v(t)$; use $v\\,dv=a\\,dx$ to get $x$ against $v$'))}
  ${grid(2,
    F('Stopping distance', '$s=\\dfrac{u^2}{2|a|}$', 'with a reaction time $t_r$ add $u\\,t_r$ before braking starts'),
    F('Chase and meeting', '$x_{rel}=u_{rel}t+\\tfrac12a_{rel}t^2$', 'with $u_{rel}=u_1-u_2$, $a_{rel}=a_1-a_2$; they meet when $x_{rel}$ equals the starting gap'))}
  ${box('key', 'How it is used', '<p>A two-body chase becomes one-body motion with $u_{rel}$ and $a_{rel}$; no positive root for $t$ means they never meet. <b>Trap:</b> $v=u+at$ fails when $a$ changes with time.</p>')}

  ${h3(5, 'Relative velocity')}
  ${C('<p>Velocity is always measured relative to something. $\\vec v_{AB}$ is how A moves as seen from B: subtract B\'s velocity from A\'s. Rivers, rain, wind and two vehicles are all one vector triangle.</p>')}
  ${grid(3,
    F('Relative velocity', '$\\vec v_{AB}=\\vec v_A-\\vec v_B$', 'velocity of A as seen from B'),
    F('Relative speed in a plane', '$|\\vec v_{AB}|=\\sqrt{v_A^2+v_B^2-2v_Av_B\\cos\\varphi}$', '$\\varphi$ is the angle between $\\vec v_A$ and $\\vec v_B$'),
    F('Closest approach', '$d_{min}=\\dfrac{|\\vec r_{AB}\\times\\vec v_{AB}|}{|\\vec v_{AB}|}$', '$\\vec r_{AB}$ is the starting separation; they collide only if $d_{min}=0$'))}
  ${grid(3,
    F('Rain and man', '$\\vec v_{rm}=\\vec v_r-\\vec v_m$<br>$\\tan\\theta=\\dfrac{v_m}{v_r}$', 'vertical rain, man walking: $|\\vec v_{rm}|=\\sqrt{v_r^2+v_m^2}$; $\\theta$ from the vertical, umbrella tilts towards his motion'),
    F('Aircraft in wind', '$\\vec v_{ground}=\\vec v_{air}+\\vec v_{wind}$', 'the same triangle as the river–boat problem'),
    F('Trains and overtaking', '$v_{rel}=v_1\\pm v_2$<br>$t=\\dfrac{L_1+L_2}{v_{rel}}$', 'minus for the same direction, plus for opposite directions'))}
  ${grid(2,
    F('River–boat: shortest time', '$t=\\dfrac{d}{v_b}$, drift $=\\dfrac{v_r\\,d}{v_b}$', 'head straight across; $v_b$ = boat speed in still water, $v_r$ = river speed'),
    F('River–boat: shortest path', '$\\sin\\theta=\\dfrac{v_r}{v_b}$ (upstream of the normal), $t=\\dfrac{d}{\\sqrt{v_b^2-v_r^2}}$', 'needs $v_b>v_r$; if $v_b<v_r$ least drift is $\\dfrac{d\\sqrt{v_r^2-v_b^2}}{v_b}$ at $\\cos\\theta=\\dfrac{v_b}{v_r}$'))}`,

  // ---------- page 4 ----------
  `${h3(6, 'Projectile motion', 'launch speed $u$, angle $\\theta$ with the horizontal')}
  ${C('<p>Horizontal and vertical motions are independent: horizontally the speed is constant, vertically the acceleration is $g$ downwards. Time is the only quantity the two share.</p>')}
  <div class="two">
    ${fig2}
    <div class="grid2 tight">
      ${F('Time of flight', '$T=\\dfrac{2u\\sin\\theta}{g}$')}
      ${F('Maximum height', '$H=\\dfrac{u^2\\sin^2\\theta}{2g}$')}
      ${F('Range', '$R=\\dfrac{u^2\\sin2\\theta}{g}$', '$R_{max}=\\dfrac{u^2}{g}$ at $45^\\circ$')}
      ${F('Trajectory', '$y=x\\tan\\theta\\left(1-\\dfrac{x}{R}\\right)$', 'same as $y=x\\tan\\theta-\\dfrac{gx^2}{2u^2\\cos^2\\theta}$')}
    </div>
  </div>
  ${grid(3,
    F('Useful links', '$\\tan\\theta=\\dfrac{4H}{R}$<br>$R=4H\\cot\\theta$', 'angles $\\theta$ and $90^\\circ-\\theta$ give the same range, with $t_1t_2=2R/g$'),
    F('Horizontal launch from a height', '$t=\\sqrt{\\dfrac{2h}{g}},\\ \\ R=u\\sqrt{\\dfrac{2h}{g}}$', 'landing speed $\\sqrt{u^2+2gh}$; direction $\\tan\\beta=\\dfrac{gt}{u}$ below horizontal'),
    F('Speed at a given height', '$v^2=u^2-2gy$', 'energy conservation, direction not needed'))}
  ${grid(2,
    F('Time to reach a given height', '$h=u\\sin\\theta\\,t-\\tfrac12gt^2$', 'two roots (going up, coming down): their sum is $T$, their product is $2h/g$'),
    F('Direction of velocity', '$\\tan\\varphi=\\dfrac{v_y}{v_x}=\\tan\\theta-\\dfrac{gt}{u\\cos\\theta}$', '$\\varphi$ measured from the horizontal'))}
  ${grid(2,
    box('trap', 'Trap', '<p>At the top the speed is <b>not zero</b> (it is $u\\cos\\theta$) and $a$ is still $g$. Minimum speed is at the top.</p>'),
    box('pyq', 'How it is asked', '<p>Often via the trajectory: for $y=ax-bx^2$ read off $\\tan\\theta=a$, $u^2\\cos^2\\theta=g/2b$. Or $R$ and $H$ as a ratio.</p>'))}

  <h3 data-sec="Projectile on an incline"><span class="num">7</span>Projectile on an incline <span class="h-sub">incline angle $\\alpha$, launch angle $\\theta$ measured from the incline, thrown up the slope</span></h3>
  ${C('<p>Tilt the axes: $x$ along the slope and $y$ perpendicular to it. The same projectile equations hold, with $g$ split into $g\\sin\\alpha$ along the slope and $g\\cos\\alpha$ across it.</p>')}
  ${grid(3,
    F('Time of flight', '$T=\\dfrac{2u\\sin\\theta}{g\\cos\\alpha}$', '$a_x=-g\\sin\\alpha$, $a_y=-g\\cos\\alpha$'),
    F('Range along the incline', '$R=\\dfrac{2u^2\\sin\\theta\\cos(\\theta+\\alpha)}{g\\cos^2\\alpha}$', 'down the incline replace $\\alpha$ by $-\\alpha$'),
    F('Maximum range', '$R_{max}=\\dfrac{u^2}{g(1+\\sin\\alpha)}$ up<br>$R_{max}=\\dfrac{u^2}{g(1-\\sin\\alpha)}$ down', 'up the slope at $\\theta=45^\\circ-\\alpha/2$ from the incline'))}
  ${box('key', 'Key idea', '<p>Two projectiles in the air together both accelerate at $g$, so each sees the other move in a <b>straight line at constant velocity</b>. Use relative velocity for mid-air meetings.</p>')}`,

  // ---------- page 5 ----------
  `${h3(8, 'Uniform circular motion')}
  ${C('<p>Velocity changes direction even at constant speed, so a body in circular motion accelerates. That acceleration points to the centre and equals $v^2/r$; a change in speed adds a tangential part.</p>')}
  ${grid(3,
    F('Angular quantities', '$\\omega=\\dfrac{d\\theta}{dt},\\ v=\\omega r$<br>$T=\\dfrac{2\\pi}{\\omega}=\\dfrac1f$'),
    F('Centripetal acceleration', '$a_c=\\dfrac{v^2}{r}=\\omega^2r=v\\omega$', 'directed towards the centre'),
    F('Non-uniform circular motion', '$a_t=\\dfrac{dv}{dt}=\\alpha r$<br>$a=\\sqrt{a_c^2+a_t^2}$', '$a_t$ along the tangent, $a_c$ along the radius'))}
  ${grid(2,
    F('Rotation with constant acceleration', '$\\omega=\\omega_0+\\alpha t$<br>$\\theta=\\omega_0t+\\tfrac12\\alpha t^2$<br>$\\omega^2=\\omega_0^2+2\\alpha\\theta$', 'number of turns $N=\\theta/2\\pi$'),
    F('Change in velocity', '$|\\Delta\\vec v|=2v\\sin\\dfrac{\\theta}{2}$', 'over an arc of angle $\\theta$; the speed itself does not change'))}
  ${box('key', 'How it is asked', '<p>Mostly through angular speed and the centripetal acceleration of a point on a rotating body, or clock hands: convert each hand to its own $\\omega$, then to an arc length. In <b>uniform</b> motion the average acceleration over one full turn is zero while $a_c$ is never zero.</p>')}

  ${h3(9, 'Worked examples')}
  ${grid(2,
    ex('Braking with reaction time', '<p>A car at $20\\ \\mathrm{m\\,s^{-1}}$ brakes at $5\\ \\mathrm{m\\,s^{-2}}$ after a $0.5\\ \\mathrm{s}$ reaction time. Total stopping distance?</p>', '$20\\times0.5+\\dfrac{20^2}{2\\times5}=10+40=50\\ \\mathrm{m}$'),
    ex('Distance and displacement', '<p>A particle has $x=t^3-6t^2+9t$ (SI). Distance and displacement in the first $3\\ \\mathrm{s}$?</p>', '$v=3(t-1)(t-3)$, zero at $t=1,3$; $x(1)=4$, $x(3)=0$: distance $8\\ \\mathrm{m}$, displacement $0$'),
    ex('Projectile', '<p>A ball is thrown at $20\\ \\mathrm{m\\,s^{-1}}$ at $30^\\circ$ above the horizontal, $g=10\\ \\mathrm{m\\,s^{-2}}$. Find $T$, $H$, $R$.</p>', '$T=2\\ \\mathrm{s},\\ H=5\\ \\mathrm{m},\\ R=20\\sqrt3\\approx34.6\\ \\mathrm{m}$'),
    ex('River crossing', '<p>River $4\\ \\mathrm{m\\,s^{-1}}$, boat $5\\ \\mathrm{m\\,s^{-1}}$ in still water, width $100\\ \\mathrm{m}$. Shortest time and shortest path?</p>', 'Time $20\\ \\mathrm{s}$ (drift $80\\ \\mathrm{m}$). Path: $\\sin\\theta=\\tfrac45$, $t=\\dfrac{100}{3}\\approx33.3\\ \\mathrm{s}$'))}

  ${h3(10, 'Last-minute checklist')}
  <ul class="check">
    <li>Fix a sign convention (up or right is positive) before you substitute into $v=u+at$.</li>
    <li>Distance in the $n$th second is $s_n$; distance in $n$ seconds is $s$. Read the question twice.</li>
    <li>For graphs, ask for slope first, then area. Units give the answer away.</li>
    <li>Projectile: split into $x$ and $y$; time is the only thing they share.</li>
    <li>River problems: pick the quantity being minimised (time or drift) before choosing the heading.</li>
  </ul>
  {{CTA}}`,
]
