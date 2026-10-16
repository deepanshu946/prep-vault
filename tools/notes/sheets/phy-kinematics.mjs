// JEE Main Physics, Kinematics: the content of one sheet. Pages are plain HTML built from the blocks in base.mjs; $..$ is KaTeX.
import fs from 'node:fs'
import path from 'node:path'
import { F, box, grid, h3, page, REPO } from '../base.mjs'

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
  lede: 'Motion without the forces: straight-line motion, graphs, relative velocity, projectiles and circular motion. The formulas below carry about every question this chapter produces.',
  refs: ['NCERT XI · Motion in a Straight Line; Motion in a Plane', 'HC Verma Vol 1 · Rest and Motion; Circular Motion'],
  tagged, papers,
}
// [section title, page it starts on (cover is page 1)]
export const sections = [['Motion in a straight line', 2], ['Relative velocity', 2], ['Projectile motion', 3], ['Uniform circular motion', 3], ['Last-minute checklist', 3]]

export function pages(theme) {
  const foot = (n) => ({ left: 'Prep Vault · JEE Main Physics', right: `Kinematics · page ${n} of 3` })
  const p2 = `
  <header class="ch">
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
    F('Equations of motion (constant a)', '$v=u+at$<br>$s=ut+\\tfrac12at^2$<br>$v^2=u^2+2as$'),
    F('Extras', '$s=\\dfrac{u+v}{2}\\,t$<br>$s_n=u+\\dfrac{a}{2}(2n-1)$', '$s_n$ = distance in the $n$th second'),
    F('Free fall / throw up', '$H=\\dfrac{u^2}{2g},\\ T=\\dfrac{2u}{g}$<br>$t=\\sqrt{2h/g},\\ v=\\sqrt{2gh}$', 'take $g=9.8$ or $10\\ \\mathrm{m\\,s^{-2}}$ as the paper says'))}
  <div class="two">
    <div class="fig">
      <svg viewBox="0 0 250 150" role="img" aria-label="Velocity–time graph with constant acceleration">
        <g class="ax"><path d="M30 125H235M30 125V12"/><path d="M228 121l7 4-7 4M26 20l4-7 4 7" class="ah"/></g>
        <path d="M30 95L190 40V125H30Z" class="area"/><path d="M30 95L190 40" class="ln"/><path d="M190 40V125" class="dash"/>
        <text x="236" y="140" class="tx">t</text><text x="38" y="14" class="tx">v</text>
        <text x="12" y="99" class="tx">u</text><text x="196" y="36" class="tx">v</text><text x="187" y="140" class="tx">t</text>
        <text x="86" y="112" class="tx big">area = s</text>
        <text x="100" y="64" class="tx" transform="rotate(-19 100 64)">slope = a</text>
      </svg>
      <div class="cap">Graph reading: slope of $x$–$t$ = $v$ · slope of $v$–$t$ = $a$ · area under $v$–$t$ = displacement · area under $a$–$t$ = $\\Delta v$</div>
    </div>
    <div class="col">
      ${box('key', 'Key idea', '<p>Speeding up or slowing down depends on the <b>relative sign</b> of $v$ and $a$, not on the sign of $a$. Same sign: speeding up. Opposite: slowing down.</p>')}
      ${box('trap', 'Trap', '<p>Equal <b>distances</b> at speeds $v_1,v_2$: average speed is the harmonic mean $\\dfrac{2v_1v_2}{v_1+v_2}$. Equal <b>times</b>: it is the arithmetic mean $\\dfrac{v_1+v_2}{2}$.</p>')}
    </div>
  </div>

  ${h3(2, 'Relative velocity')}
  ${grid(3,
    F('Relative velocity', '$\\vec v_{AB}=\\vec v_A-\\vec v_B$', 'velocity of A as seen from B'),
    F('Rain and man', '$\\tan\\theta=\\dfrac{v_{man}}{v_{rain}}$', '$\\theta$ from the vertical; umbrella tilts towards the direction the man moves'),
    F('Closest approach', '$d_{min}=\\dfrac{|\\vec r_{AB}\\times\\vec v_{AB}|}{|\\vec v_{AB}|}$', 'relative position $\\vec r_{AB}$ at the start'))}
  ${grid(2,
    F('River–boat: shortest time', '$t=\\dfrac{d}{v_b}$, drift $=\\dfrac{v_r\\,d}{v_b}$', 'head straight across; $v_b$ = boat speed in still water, $v_r$ = river speed'),
    F('River–boat: shortest path', '$\\sin\\theta=\\dfrac{v_r}{v_b}$ (upstream of the normal), $t=\\dfrac{d}{\\sqrt{v_b^2-v_r^2}}$', 'possible only if $v_b>v_r$. If $v_b<v_r$: least drift $=\\dfrac{d\\sqrt{v_r^2-v_b^2}}{v_b}$ at $\\cos\\theta=\\dfrac{v_b}{v_r}$'))}`

  const p3 = `
  ${h3(3, 'Projectile motion', 'launch speed $u$, angle $\\theta$ with the horizontal')}
  <div class="two">
    <div class="fig">
      <svg viewBox="0 0 250 150" role="img" aria-label="Projectile trajectory with range and maximum height">
        <g class="ax"><path d="M20 125H238"/></g>
        <path d="M30 125Q130 -25 230 125" class="ln" fill="none"/>
        <path d="M130 125V50" class="dash"/><path d="M30 125L70 78" class="arrow"/><path d="M30 138H230" class="dim"/>
        <text x="122" y="147" class="tx">R</text><text x="134" y="92" class="tx">H</text>
        <text x="46" y="118" class="tx">θ</text><text x="62" y="86" class="tx">u</text>
        <text x="84" y="30" class="tx">top: vy = 0, a = g still</text>
      </svg>
      <div class="cap">$v_x=u\\cos\\theta$ never changes · $v_y=u\\sin\\theta-gt$</div>
    </div>
    <div class="grid2 tight">
      ${F('Time of flight', '$T=\\dfrac{2u\\sin\\theta}{g}$')}
      ${F('Maximum height', '$H=\\dfrac{u^2\\sin^2\\theta}{2g}$')}
      ${F('Range', '$R=\\dfrac{u^2\\sin2\\theta}{g}$', '$R_{max}=\\dfrac{u^2}{g}$ at $45^\\circ$')}
      ${F('Trajectory', '$y=x\\tan\\theta-\\dfrac{gx^2}{2u^2\\cos^2\\theta}$')}
    </div>
  </div>
  ${grid(3,
    F('Useful links', '$\\tan\\theta=\\dfrac{4H}{R}$<br>$R=4H\\cot\\theta$', 'angles $\\theta$ and $90^\\circ-\\theta$ give the same range'),
    F('Horizontal launch from a height', '$t=\\sqrt{\\dfrac{2h}{g}},\\ \\ R=u\\sqrt{\\dfrac{2h}{g}}$', 'landing speed $\\sqrt{u^2+2gh}$'),
    F('Speed at a given height', '$v^2=u^2-2gy$', 'energy conservation, direction not needed'))}
  ${box('trap', 'Trap', '<p>At the top of the path the speed is <b>not zero</b> (it is $u\\cos\\theta$) and the acceleration is still $g$ downwards. Minimum speed is at the top.</p>')}
  ${box('pyq', 'How JEE asks it', '<p>Usually a numerical: find $R$ or $H$ when $\\theta$ is given indirectly (through the ratio $H:R$, or equal range at two angles), or a ball thrown off a tower/incline. Resolve first, then use the one-line results above.</p>')}

  ${h3(4, 'Uniform circular motion')}
  ${grid(3,
    F('Angular quantities', '$\\omega=\\dfrac{d\\theta}{dt},\\ v=\\omega r$<br>$T=\\dfrac{2\\pi}{\\omega}=\\dfrac1f$'),
    F('Centripetal acceleration', '$a_c=\\dfrac{v^2}{r}=\\omega^2r=v\\omega$', 'directed towards the centre'),
    F('Non-uniform circular motion', '$a_t=\\dfrac{dv}{dt}=\\alpha r$<br>$a=\\sqrt{a_c^2+a_t^2}$', '$a_t$ along the tangent, $a_c$ along the radius'))}
  ${box('key', 'Key idea', '<p>In <b>uniform</b> circular motion the speed is constant but the velocity is not: $|\\Delta\\vec v|=2v\\sin(\\theta/2)$ over an angle $\\theta$, so the average acceleration over one full turn is zero while $a_c$ is never zero.</p>')}

  ${h3(5, 'Last-minute checklist')}
  <ul class="check">
    <li>Fix a sign convention (up or right is positive) before you substitute into $v=u+at$.</li>
    <li>Distance in the $n$th second is $s_n$; distance in $n$ seconds is $s$. Read the question twice.</li>
    <li>For graphs, ask for slope first, then area. Units give the answer away.</li>
    <li>Projectile: split into $x$ and $y$; time is the only thing they share.</li>
    <li>River problems: pick the quantity being minimised (time or drift) before choosing the heading.</li>
  </ul>
  <div class="cta"><div><b>Now test it.</b> <span>Kinematics has ${tagged} tagged JEE Main PYQs plus bank questions on Prep Vault.</span></div><b>Practice this chapter →</b></div>`
  return [page(theme, p2, foot(2)), page(theme, p3, foot(3))]
}
