// JEE Main Physics, Kinematics: the content of one sheet (cover + 4 content pages). Plain HTML from the blocks in base.mjs; $..$ is KaTeX.
// Pages are theme-free; base.assemble() wraps them, numbers them and derives the cover's contents from the h3 sections.
import fs from 'node:fs'
import path from 'node:path'
import { F, box, grid, h3, REPO } from '../base.mjs'

// real PYQ strip: only chapter-tagged papers exist (JEE Main 2019, 2024, 2025), so it is labelled as that sample
function pyqStrip(subject, chapter) {
  let tagged = 0, papers = 0
  const dir = path.join(REPO, 'content/pyq/jee_main')
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
    const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
    if (!d.questions.some((q) => q.chapter !== 'jee-unsorted')) continue
    papers++; tagged += d.questions.filter((q) => q.subject === subject && q.chapter === chapter).length
  }
  return { tagged, papers }
}
const { tagged, papers } = pyqStrip('phy', 'kinematics')

export const meta = {
  exam: 'JEE Main', paper: 'Paper 1', subject: 'Physics', subjectId: 'phy', chapterNo: 2, num: '02', title: 'Kinematics',
  lede: 'Motion without the forces: straight-line motion, graphs, relative velocity, projectiles and circular motion. The formulas, shortcuts and checks that most questions in this chapter rely on.',
  refs: ['NCERT XI · Motion in a Straight Line; Motion in a Plane', 'HC Verma Vol 1 · Rest and Motion; Circular Motion'],
  tagged, papers, updated: 'Oct 2026',
}

const fig1 = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Velocity–time graph with constant acceleration">
    <g class="ax"><path d="M30 125H235M30 125V12"/><path d="M228 121l7 4-7 4M26 20l4-7 4 7" class="ah"/></g>
    <path d="M30 95L190 40V125H30Z" class="area"/><path d="M30 95L190 40" class="ln"/><path d="M190 40V125" class="dash"/>
    <text x="236" y="140" class="tx">t</text><text x="38" y="14" class="tx">v</text>
    <text x="12" y="99" class="tx">u</text><text x="196" y="36" class="tx">v</text><text x="187" y="140" class="tx">t</text>
    <text x="86" y="112" class="tx big">area = s</text>
    <text x="100" y="64" class="tx" transform="rotate(-19 100 64)">slope = a</text>
  </svg>
  <div class="cap">For constant $a$ the $v$–$t$ graph is a straight line: slope $=a$, area $=$ displacement.</div>
</div>`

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
  `<header class="ch">
    <div class="ch-n">Chapter ${meta.num}</div>
    <h2>Kinematics</h2>
    <div class="ch-meta">
      <span class="chip"><b>${tagged}</b> tagged PYQs in ${papers} papers (2019, 2024–25)</span>
      ${meta.refs.map((r) => `<span class="chip">${r}</span>`).join('')}
    </div>
    <p class="ch-scope"><b>Covers:</b> frame of reference · motion in a straight line · position–time and velocity–time graphs · uniform and non-uniform motion · uniformly accelerated motion · relative velocity · motion in a plane · projectile motion · uniform circular motion.</p>
  </header>
  ${h3(1, 'Motion in a straight line')}
  ${grid(2,
    F('Definitions', '$v=\\dfrac{dx}{dt},\\quad a=\\dfrac{dv}{dt}=v\\dfrac{dv}{dx}$', 'use $a=v\\,dv/dx$ when $a$ is given as a function of position'),
    F('Average speed vs velocity', '$\\text{speed}=\\dfrac{\\text{total distance}}{\\text{total time}},\\ \\ \\vec v_{av}=\\dfrac{\\Delta\\vec x}{\\Delta t}$', 'speed $\\ge |\\vec v_{av}|$ always'))}
  ${grid(3,
    F('Equations of motion (uniform acceleration)', '$v=u+at$<br>$s=ut+\\tfrac12at^2$<br>$v^2=u^2+2as$'),
    F('Extras', '$s=\\dfrac{u+v}{2}\\,t$<br>$s_n=u+\\dfrac{a}{2}(2n-1)$', '$s_n$ = distance in the $n$th second'),
    F('Free fall / throw up', '$H=\\dfrac{u^2}{2g},\\ T=\\dfrac{2u}{g}$<br>$t=\\sqrt{2h/g},\\ v=\\sqrt{2gh}$', 'take $g=9.8$ or $10\\ \\mathrm{m\\,s^{-2}}$ as the paper says'))}
  <div class="two">
    ${fig1}
    <div class="col">
      ${box('key', 'Key idea', '<p>Speeding up or slowing down depends on the <b>relative sign</b> of $v$ and $a$, not on the sign of $a$. Same sign: speeding up. Opposite: slowing down.</p>')}
      ${box('trap', 'Trap', '<p>Equal <b>distances</b> at speeds $v_1,v_2$: average speed is the harmonic mean $\\dfrac{2v_1v_2}{v_1+v_2}$. Equal <b>times</b>: it is the arithmetic mean $\\dfrac{v_1+v_2}{2}$.</p>')}
    </div>
  </div>
  ${h3(2, 'Reading motion graphs')}
  ${grid(3,
    F('Position–time graph', 'slope $=v$<br>straight line: $v$ constant<br>horizontal line: at rest', 'a curve means $a\\ne0$; slope of the tangent is the instantaneous $v$'),
    F('Velocity–time graph', 'slope $=a$<br>area $=$ displacement<br>crosses the axis: turns back', 'for distance, count every area as positive'),
    F('Acceleration–time graph', 'area $=\\Delta v$<br>$v_f=u+\\text{area}$<br>horizontal line: $a$ constant', 'a jump in $a$ is a kink, not a jump, in the $v$–$t$ graph'))}
  ${grid(2,
    F('Distance vs displacement', '$d=\\int|v|\\,dt,\\qquad \\Delta x=\\int v\\,dt$', 'they differ as soon as the particle turns back, so split the integral where $v=0$'),
    F('From rest, uniform acceleration', '$s_1:s_2:s_3=1:3:5$<br>$t_1:t_2:t_3=1:(\\sqrt2-1):(\\sqrt3-\\sqrt2)$', 'first line: distances in equal times (successive seconds go as odd numbers); second line: times for equal distances'))}`,

  // ---------- page 3 ----------
  `${h3(3, 'Variable acceleration and chase problems')}
  ${grid(3,
    F('Acceleration as a function of time', '$v=u+\\displaystyle\\int a\\,dt$<br>$x=x_0+\\displaystyle\\int v\\,dt$', 'for $a=kt$: $v=u+\\tfrac12kt^2$, $x=ut+\\tfrac16kt^3$'),
    F('Acceleration as a function of position', '$\\displaystyle\\int v\\,dv=\\int a\\,dx$<br>$\\tfrac12(v^2-u^2)=\\displaystyle\\int a\\,dx$', 'limits: the starting speed and position'),
    F('Acceleration as a function of speed', '$dt=\\dfrac{dv}{a(v)}$', 'integrate for $v(t)$; use $v\\,dv=a\\,dx$ to get $x$ against $v$'))}
  ${grid(2,
    F('Stopping distance', '$s=\\dfrac{u^2}{2|a|}$', 'with a reaction time $t_r$ add $u\\,t_r$ before braking starts'),
    F('Chase and meeting', '$x_{rel}=u_{rel}t+\\tfrac12a_{rel}t^2$', 'with $u_{rel}=u_1-u_2$ and $a_{rel}=a_1-a_2$; they meet when $x_{rel}$ equals the starting gap'))}
  ${box('key', 'Key idea', '<p>In the frame of one body, a two-body chase becomes one-body motion with $u_{rel}$ and $a_{rel}$. If the equation has no positive real root for $t$, they never meet.</p>')}
  ${box('trap', 'Trap', '<p>When $a$ changes with time, $v=u+at$ is <b>not</b> valid. Integrate instead, and use the initial values as the lower limits.</p>')}

  ${h3(4, 'Relative velocity')}
  ${grid(3,
    F('Relative velocity', '$\\vec v_{AB}=\\vec v_A-\\vec v_B$', 'velocity of A as seen from B'),
    F('Relative speed in a plane', '$|\\vec v_{AB}|=\\sqrt{v_A^2+v_B^2-2v_Av_B\\cos\\varphi}$', '$\\varphi$ is the angle between $\\vec v_A$ and $\\vec v_B$'),
    F('Closest approach', '$d_{min}=\\dfrac{|\\vec r_{AB}\\times\\vec v_{AB}|}{|\\vec v_{AB}|}$', 'relative position $\\vec r_{AB}$ at the start; they collide only if $d_{min}=0$'))}
  ${grid(3,
    F('Rain and man', '$\\tan\\theta=\\dfrac{v_{man}}{v_{rain}}$', '$\\theta$ from the vertical; the umbrella tilts towards the direction the man moves'),
    F('Rain seen by a walking man', '$\\vec v_{rm}=\\vec v_r-\\vec v_m$<br>$|\\vec v_{rm}|=\\sqrt{v_r^2+v_m^2}$', 'rain falling vertically, man walking horizontally'),
    F('Aircraft in wind', '$\\vec v_{ground}=\\vec v_{air}+\\vec v_{wind}$', 'the same triangle as the river–boat problem'))}
  ${grid(2,
    F('River–boat: shortest time', '$t=\\dfrac{d}{v_b}$, drift $=\\dfrac{v_r\\,d}{v_b}$', 'head straight across; $v_b$ = boat speed in still water, $v_r$ = river speed'),
    F('River–boat: shortest path', '$\\sin\\theta=\\dfrac{v_r}{v_b}$ (upstream of the normal), $t=\\dfrac{d}{\\sqrt{v_b^2-v_r^2}}$', 'possible only if $v_b>v_r$. If $v_b<v_r$: least drift $=\\dfrac{d\\sqrt{v_r^2-v_b^2}}{v_b}$ at $\\cos\\theta=\\dfrac{v_b}{v_r}$'))}
  ${box('pyq', 'How JEE asks it', '<p>Mostly numerical: two vehicles or a boat and a river, with the answer asked as a time, a minimum distance or an angle. Write the relative velocity vector first, then decide what is being minimised.</p>')}`,

  // ---------- page 4 ----------
  `${h3(5, 'Projectile motion', 'launch speed $u$, angle $\\theta$ with the horizontal')}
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
    F('Useful links', '$\\tan\\theta=\\dfrac{4H}{R}$<br>$R=4H\\cot\\theta$', 'angles $\\theta$ and $90^\\circ-\\theta$ give the same range'),
    F('Horizontal launch from a height', '$t=\\sqrt{\\dfrac{2h}{g}},\\ \\ R=u\\sqrt{\\dfrac{2h}{g}}$', 'landing speed $\\sqrt{u^2+2gh}$; direction $\\tan\\beta=\\dfrac{gt}{u}$ below horizontal'),
    F('Speed at a given height', '$v^2=u^2-2gy$', 'energy conservation, direction not needed'))}
  ${grid(2,
    F('Time to reach a given height', '$h=u\\sin\\theta\\,t-\\tfrac12gt^2$', 'two roots (going up, coming down): their sum is $T$ and their product is $2h/g$'),
    F('Direction of velocity', '$\\tan\\varphi=\\dfrac{v_y}{v_x}=\\tan\\theta-\\dfrac{gt}{u\\cos\\theta}$', '$\\varphi$ measured from the horizontal'))}
  ${box('trap', 'Trap', '<p>At the top of the path the speed is <b>not zero</b> (it is $u\\cos\\theta$) and the acceleration is still $g$ downwards. Minimum speed is at the top.</p>')}
  <h3 data-sec="Projectile on an incline"><span class="num">6</span>Projectile on an incline <span class="h-sub">incline angle $\\alpha$, launch angle $\\theta$ measured from the incline, thrown up the slope</span></h3>
  ${grid(3,
    F('Time of flight', '$T=\\dfrac{2u\\sin\\theta}{g\\cos\\alpha}$', 'axes along and perpendicular to the incline: $a_x=-g\\sin\\alpha$, $a_y=-g\\cos\\alpha$'),
    F('Range along the incline', '$R=\\dfrac{2u^2\\sin\\theta\\cos(\\theta+\\alpha)}{g\\cos^2\\alpha}$', 'down the incline replace $\\alpha$ by $-\\alpha$'),
    F('Maximum range', '$R_{max}=\\dfrac{u^2}{g(1+\\sin\\alpha)}$ up<br>$R_{max}=\\dfrac{u^2}{g(1-\\sin\\alpha)}$ down', 'up the slope at $\\theta=45^\\circ-\\alpha/2$ from the incline'))}
  ${box('key', 'Key idea', '<p>Two projectiles in the air at the same time both accelerate at $g$, so each sees the other moving in a <b>straight line at constant velocity</b>. Use the relative-velocity method for mid-air collisions.</p>')}
  ${box('pyq', 'How JEE asks it', '<p>Usually a numerical: find $R$ or $H$ when $\\theta$ is given indirectly (through the ratio $H:R$, or equal range at two angles), or a ball thrown off a tower or an incline. Resolve first, then use the one-line results above.</p>')}`,

  // ---------- page 5 ----------
  `${h3(7, 'Uniform circular motion')}
  ${grid(3,
    F('Angular quantities', '$\\omega=\\dfrac{d\\theta}{dt},\\ v=\\omega r$<br>$T=\\dfrac{2\\pi}{\\omega}=\\dfrac1f$'),
    F('Centripetal acceleration', '$a_c=\\dfrac{v^2}{r}=\\omega^2r=v\\omega$', 'directed towards the centre'),
    F('Non-uniform circular motion', '$a_t=\\dfrac{dv}{dt}=\\alpha r$<br>$a=\\sqrt{a_c^2+a_t^2}$', '$a_t$ along the tangent, $a_c$ along the radius'))}
  ${grid(2,
    F('Rotation with constant acceleration', '$\\omega=\\omega_0+\\alpha t$<br>$\\theta=\\omega_0t+\\tfrac12\\alpha t^2$<br>$\\omega^2=\\omega_0^2+2\\alpha\\theta$', 'number of turns $N=\\theta/2\\pi$'),
    F('Change in velocity', '$|\\Delta\\vec v|=2v\\sin\\dfrac{\\theta}{2}$', 'over an arc of angle $\\theta$; the speed itself does not change'))}
  ${box('key', 'Key idea', '<p>In <b>uniform</b> circular motion the speed is constant but the velocity is not, so the average acceleration over one full turn is zero while $a_c$ is never zero.</p>')}

  ${h3(8, 'Worked examples')}
  ${grid(2,
    ex('Braking with reaction time', '<p>A car at $20\\ \\mathrm{m\\,s^{-1}}$ brakes with deceleration $5\\ \\mathrm{m\\,s^{-2}}$ after a $0.5\\ \\mathrm{s}$ reaction time. Total stopping distance?</p>', '$20\\times0.5+\\dfrac{20^2}{2\\times5}=10+40=50\\ \\mathrm{m}$'),
    ex('Distance and displacement', '<p>A particle has $x=t^3-6t^2+9t$ (SI). Find the distance and displacement in the first $3\\ \\mathrm{s}$.</p>', '$v=3(t-1)(t-3)$ is zero at $t=1,3$; $x(1)=4$, $x(3)=0$: distance $8\\ \\mathrm{m}$, displacement $0$'),
    ex('Projectile', '<p>A ball is thrown at $20\\ \\mathrm{m\\,s^{-1}}$ at $30^\\circ$ above the horizontal, $g=10\\ \\mathrm{m\\,s^{-2}}$. Find $T$, $H$, $R$.</p>', '$T=2\\ \\mathrm{s},\\ H=5\\ \\mathrm{m},\\ R=20\\sqrt3\\approx34.6\\ \\mathrm{m}$'),
    ex('River crossing', '<p>River speed $4\\ \\mathrm{m\\,s^{-1}}$, boat $5\\ \\mathrm{m\\,s^{-1}}$ in still water, width $100\\ \\mathrm{m}$. Shortest time and shortest path?</p>', 'Time: $20\\ \\mathrm{s}$ with drift $80\\ \\mathrm{m}$. Path: $\\sin\\theta=\\tfrac45$, $t=\\dfrac{100}{3}\\approx33.3\\ \\mathrm{s}$'))}

  ${h3(9, 'Last-minute checklist')}
  <ul class="check">
    <li>Fix a sign convention (up or right is positive) before you substitute into $v=u+at$.</li>
    <li>Distance in the $n$th second is $s_n$; distance in $n$ seconds is $s$. Read the question twice.</li>
    <li>For graphs, ask for slope first, then area. Units give the answer away.</li>
    <li>Projectile: split into $x$ and $y$; time is the only thing they share.</li>
    <li>River problems: pick the quantity being minimised (time or drift) before choosing the heading.</li>
  </ul>
  <div class="cta"><div><b>Now test it.</b> <span>Kinematics has ${tagged} tagged JEE Main PYQs plus bank questions on Prep Vault.</span></div><b>Practice this chapter →</b></div>`,
]
