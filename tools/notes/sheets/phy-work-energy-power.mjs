// JEE Main Physics, Work, Energy & Power: cover + 4 content pages. Build and check: node tools/notes/build_sheet.mjs phy/work-energy-power
import { C, F, T, box, grid, h3 } from '../base.mjs'

export const meta = {
  lede: 'How forces transfer energy: work, kinetic and potential energy, conservation, power and collisions. Each idea is explained in plain words, then the formulas, then how it is used and asked.',
  refs: ['NCERT XI · Work, Energy and Power'],
  scope: 'work by constant and variable forces · work-energy theorem · potential energy, conservation · power · collisions in one and two dimensions.',
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

const figU = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Potential energy curve with a stable minimum and an unstable maximum">
    <g class="ax"><path d="M20 128H235M20 128V12"/><path d="M228 124l7 4-7 4M16 20l4-7 4 7" class="ah"/></g>
    <path d="M25 70C40 118 60 120 80 112C105 100 125 40 150 42C175 44 200 90 232 104" class="ln" fill="none"/>
    <circle cx="68" cy="117" r="3.5" fill="currentColor"/><circle cx="148" cy="41" r="3.5" fill="currentColor"/>
    <text x="36" y="140" class="tx">stable</text><text x="120" y="32" class="tx">unstable</text>
    <text x="238" y="141" class="tx">x</text><text x="26" y="14" class="tx">U</text>
  </svg>
  <div class="cap">Slope of $U$ is $-F$: zero at both marked points; a minimum is stable, a maximum unstable.</div>
</div>`

export const content = [
  // ---------- page 2 ----------
  `{{HEADER}}
  ${h3(1, 'Work and the work-energy theorem')}
  ${C('<p>A force does <b>work</b> only through the part of the displacement along it. Work is a scalar: positive when the force helps the motion, negative when it opposes it, zero when it is perpendicular. The <b>work-energy theorem</b> links work to motion: the net work on a body equals the change in its kinetic energy.</p>')}
  ${grid(3,
    F('Work by a constant force', '$W=\\vec F\\cdot\\vec s=Fs\\cos\\theta$', '$\\theta$ between force and displacement'),
    F('Work by a variable force', '$W=\\displaystyle\\int\\vec F\\cdot d\\vec r$', 'the area under the $F$–$x$ graph, counted with sign'),
    F('Work-energy theorem', '$W_{net}=\\Delta K=\\tfrac12mv^2-\\tfrac12mu^2$', 'true for all forces, conservative or not'))}
  ${grid(2,
    F('Kinetic energy', '$K=\\tfrac12mv^2=\\dfrac{p^2}{2m}$<br>$p=\\sqrt{2mK}$', 'for equal momentum the lighter body has more energy'),
    T('Work done by common forces', ['Force', 'Work'], [['Gravity, lifting through $h$', '$-mgh$ (gravity), $+mgh$ (you)'], ['Spring, from $x_1$ to $x_2$', '$\\tfrac12k(x_1^2-x_2^2)$'], ['Friction, sliding distance $s$', '$-fs$ (heat produced)'], ['Normal force, tension in a circle', '$0$ (perpendicular to motion)'], ['Pulling up $1/n$ of a chain off a table', '$\\dfrac{MgL}{2n^2}$']]))}
  ${box('trap', 'Trap', '<p>Work by <b>static</b> friction can be non-zero (a crate on an accelerating truck), and the normal force on a moving wedge is not zero either. Use $W=\\vec F\\cdot\\vec s$ with the displacement of the point where the force acts.</p>')}

  ${h3(2, 'Potential energy and conservation')}
  ${C('<p>A force is <b>conservative</b> if its work depends only on the end points (gravity, spring, electric force). Then it has a potential energy $U$, and $K+U$ stays constant. Friction and drag are non-conservative: they change the total mechanical energy.</p>')}
  ${grid(3,
    F('Gravitational PE', '$U=mgh$', 'near the Earth, measured from a chosen level'),
    F('Spring PE', '$U=\\tfrac12kx^2$', '$x$ from the natural length'),
    F('Force from PE', '$F=-\\dfrac{dU}{dx}$', 'the force points downhill on the $U$ curve'))}
  ${grid(2,
    F('Conservation of energy', '$K_1+U_1=K_2+U_2$<br>$W_{nc}=\\Delta(K+U)$', 'with friction: $W_{nc}=-fs$ is lost as heat'),
    F('Equilibrium', '$\\dfrac{dU}{dx}=0$<br>stable $\\dfrac{d^2U}{dx^2}>0$, unstable $<0$', 'neutral equilibrium: $U$ is constant'))}`,

  // ---------- page 3 ----------
  `<div class="two">
    ${figU}
    <div class="col">
      ${box('key', 'How it is used and asked', '<p>Energy conservation avoids solving the motion: use it when only gravity or springs act and you need a speed or a compression, not a time. Choose two positions, write $K+U$ at each and equate. Asked as the speed at the bottom of a slide or pendulum, the compression of a spring, or whether a bead reaches the top of a loop.</p>')}
    </div>
  </div>
  ${grid(3,
    F('Vertical circle: string', 'top: $v\\ge\\sqrt{gr}$<br>bottom: $v\\ge\\sqrt{5gr}$', 'energy between top and bottom gives the $\\sqrt5$'),
    F('Vertical circle: light rod', 'top: $v\\ge0$<br>bottom: $v\\ge2\\sqrt{gr}$', 'a rod can push, so the top speed may be zero'),
    F('Pendulum bob', '$v=\\sqrt{2g\\ell(1-\\cos\\theta)}$', '$\\theta$ from the vertical, released from rest at that angle'))}
  ${grid(3,
    F('Block on a smooth hemisphere', 'leaves the surface where $\\cos\\theta=\\dfrac23$', '$\\theta$ from the vertical, starting at the top'),
    F('Mass dropped on a spring', '$mg(h+x)=\\tfrac12kx^2$', '$x$ is the maximum compression'),
    F('Mass hung on a spring', 'equilibrium $x=\\dfrac{mg}{k}$<br>released from the natural length: $x_{max}=\\dfrac{2mg}{k}$', 'half the energy goes to the spring'))}
  ${grid(2,
    F('Loop-the-loop', '$h_{min}=\\tfrac52\\,r$', 'least release height on a smooth track of radius $r$, so that $v_{bottom}^2=5gr$'),
    F('Rough incline, energy form', '$v^2=2g(\\sin\\theta-\\mu\\cos\\theta)\\,s$', 'from rest, after sliding a distance $s$ down the slope'))}
  ${box('trap', 'Trap', '<p>With friction or an inelastic step, mechanical energy is <b>not</b> conserved (total energy is). Do not write $K+U=$ const across a collision.</p>')}

  ${h3(3, 'Power')}
  ${C('<p>Power is the rate of doing work. At constant power a machine slows as the resisting force grows. Questions give $F(t)$ on a mass from rest ($v=\\int a\\,dt$, then $P=Fv$), a vehicle at a given power, or a pump.</p>')}
  ${grid(3,
    F('Power', '$P=\\dfrac{dW}{dt}=\\vec F\\cdot\\vec v$<br>$P_{av}=\\dfrac{W}{t}$', 'watt; $1\\ \\mathrm{hp}=746\\ \\mathrm{W}$'),
    F('Efficiency', '$\\eta=\\dfrac{P_{out}}{P_{in}}\\times100\\%$', 'always below $100\\%$'),
    F('Pumping and lifting', '$P=\\dfrac{mgh}{t}=\\rho Q\\,gh$', '$Q$ is the volume flow rate'))}
  ${grid(2,
    F('Vehicle at constant power', '$F=\\dfrac{P}{v},\\quad v_{max}=\\dfrac{P}{F_{resist}}$', 'acceleration $a=\\dfrac{P/v-F_{resist}}{m}$'),
    F('Power from the motion', '$P=\\dfrac{d}{dt}\\left(\\tfrac12mv^2\\right)=mva$', 'when $F$ is the only force doing work'))}`,

  // ---------- page 4 ----------
  `${h3(4, 'Collisions')}
  ${C('<p><b>Momentum is conserved in every collision</b> (there is no external impulse during the short contact). <b>Kinetic energy</b> is conserved only in an <b>elastic</b> collision. The <b>coefficient of restitution</b> $e$ measures how elastic it is: $e=1$ elastic, $e=0$ perfectly inelastic (the bodies stick).</p>')}
  ${grid(3,
    F('Restitution', '$e=\\dfrac{v_2-v_1}{u_1-u_2}$', 'speed of separation over speed of approach, along the line of impact'),
    F('Perfectly inelastic', '$v=\\dfrac{m_1u_1+m_2u_2}{m_1+m_2}$<br>$\\Delta K=\\frac{m_1m_2}{2(m_1+m_2)}(u_1-u_2)^2$', 'maximum loss of kinetic energy'),
    F('Explosion or recoil', '$m_1v_1=m_2v_2$<br>$K_1:K_2=m_2:m_1$', 'from rest: the lighter piece gets more energy; the released energy is $K_1+K_2$'))}
  ${grid(2,
    F('Elastic, one dimension', '$v_1=\\dfrac{(m_1-m_2)u_1+2m_2u_2}{m_1+m_2}$<br>$v_2=\\dfrac{(m_2-m_1)u_2+2m_1u_1}{m_1+m_2}$', 'both $p$ and $K$ conserved'),
    F('General $e$, one dimension', '$v_1=\\dfrac{(m_1-em_2)u_1+(1+e)m_2u_2}{m_1+m_2}$<br>$v_2=\\dfrac{(m_2-em_1)u_2+(1+e)m_1u_1}{m_1+m_2}$', 'put $e=1$ to recover the elastic result'))}
  ${grid(2,
    T('Special elastic cases', ['Situation', 'Result'], [['Equal masses, one at rest', 'velocities exchange'], ['Heavy hits light at rest', 'light moves at about $2u$'], ['Light hits heavy at rest', 'light rebounds with about $u$'], ['KE passed to a target at rest', '$\\dfrac{4m_1m_2}{(m_1+m_2)^2}$'], ['Equal masses, oblique, one at rest', 'final velocities at $90^\\circ$']]),
    `<div class="col">
      ${F('Ball and the floor', 'rebound speed $v=eu$<br>height after $n$ bounces $h\\,e^{2n}$', 'dropped from $h$; total path $h\\,\\dfrac{1+e^2}{1-e^2}$')}
      ${F('Ballistic pendulum', '$v_{bullet}=\\dfrac{m+M}{m}\\sqrt{2gh}$', 'bullet embeds, then the block rises $h$')}
    </div>`)}
  ${grid(3,
    F('Spring in a collision', '$\\tfrac12\\mu(u_1-u_2)^2=\\tfrac12kx^2$', 'at maximum compression both move together; $\\mu=\\dfrac{m_1m_2}{m_1+m_2}$'),
    F('Oblique hit on a wall', 'normal: $v_n\\to-e\\,v_n$<br>tangential: unchanged<br>impulse $J=(1+e)\\,mu\\cos\\theta$', '$\\theta$ from the normal, smooth wall'),
    F('Jet on a wall', '$F=\\rho Av^2$ (absorbed)<br>$F=2\\rho Av^2$ (rebounds elastically)', 'force from the rate of change of momentum of the water'))}
  ${grid(2,
    box('trap', 'Trap', '<p>In an oblique collision $e$ acts only along the <b>normal</b>; the tangential component is unchanged. Momentum is conserved only along directions with no external impulse.</p>'),
    box('pyq', 'How it is asked', '<p>Mass ratio from the outgoing speeds in an elastic collision, speed after sticking together, $e$ from bounce heights, KE lost, or the compression of a spring struck by a moving block.</p>'))}`,

  // ---------- page 5 ----------
  `${h3(5, 'What is conserved when')}
  ${grid(2,
    T('Conservation at a glance', ['Situation', 'Momentum', 'Kinetic energy'], [['Elastic collision', 'yes', 'yes'], ['Inelastic collision', 'yes', 'no (some lost)'], ['Perfectly inelastic (stick together)', 'yes', 'no (maximum loss)'], ['Explosion', 'yes', 'no (increases)'], ['Sliding with friction', 'no (external force)', 'no (heat)']]),
    box('key', 'Which tool?', '<p><b>Force and time:</b> impulse and momentum. <b>Force and distance:</b> work and energy. <b>A collision:</b> momentum first. <b>Speed after a change of height or a spring:</b> energy. When two tools both fit, pick the one with fewer unknowns.</p>'))}

  ${h3(6, 'Worked examples')}
  ${grid(2,
    ex('Variable force', '<p>A force $F=3x^2+2$ (N) acts on a body from $x=0$ to $x=2\\ \\mathrm{m}$. Work done?</p>', '$W=\\displaystyle\\int_0^2(3x^2+2)\\,dx=\\left[x^3+2x\\right]_0^2=12\\ \\mathrm{J}$'),
    ex('Mass dropped on a spring', '<p>$2\\ \\mathrm{kg}$ falls $0.5\\ \\mathrm{m}$ onto a spring $k=800\\ \\mathrm{N\\,m^{-1}}$, $g=10$. Maximum compression?</p>', '$20(0.5+x)=400x^2\\Rightarrow40x^2-2x-1=0$, $x=\\dfrac{2+\\sqrt{164}}{80}\\approx0.185\\ \\mathrm{m}$'),
    ex('Elastic collision', '<p>$2\\ \\mathrm{kg}$ at $6\\ \\mathrm{m\\,s^{-1}}$ strikes a $4\\ \\mathrm{kg}$ body at rest, elastically. Velocities after?</p>', '$v_1=\\dfrac{(2-4)6}{6}=-2$, $v_2=\\dfrac{2\\cdot2\\cdot6}{6}=4\\ \\mathrm{m\\,s^{-1}}$; $K$: $36\\ \\mathrm{J}\\to4+32=36\\ \\mathrm{J}$'),
    ex('Bullet and block', '<p>A $10\\ \\mathrm{g}$ bullet at $400\\ \\mathrm{m\\,s^{-1}}$ embeds in a $1.99\\ \\mathrm{kg}$ block at rest. Common speed and energy lost?</p>', '$v=\\dfrac{0.01\\times400}{2}=2\\ \\mathrm{m\\,s^{-1}}$; $K$: $800\\ \\mathrm{J}\\to4\\ \\mathrm{J}$, lost $796\\ \\mathrm{J}$'),
    ex('Power of an engine', '<p>A $20\\ \\mathrm{kW}$ engine pulls a vehicle at a steady $10\\ \\mathrm{m\\,s^{-1}}$. Force exerted?</p>', '$F=\\dfrac{P}{v}=\\dfrac{20000}{10}=2000\\ \\mathrm{N}$'),
    ex('Vertical circle', '<p>A bob on a $1\\ \\mathrm{m}$ string passes the top at the minimum speed. Its speed at the bottom ($g=10$)?</p>', '$v_{top}^2=gr=10$; $v_{bot}^2=v_{top}^2+4gr=50$, $v\\approx7.07\\ \\mathrm{m\\,s^{-1}}$'),
    ex('Chain on a table', '<p>A uniform cable of mass $4\\ \\mathrm{kg}$ and length $2\\ \\mathrm{m}$ has $\\tfrac14$ of its length hanging over the edge. Work to pull it fully up ($g=10$)?</p>', '$W=\\dfrac{MgL}{2n^2}=\\dfrac{4\\times10\\times2}{2\\times16}=2.5\\ \\mathrm{J}$'),
    ex('Bouncing ball', '<p>A ball dropped from $2\\ \\mathrm{m}$ has $e=0.5$. Height after the first bounce and total path travelled?</p>', '$h_1=e^2h=0.5\\ \\mathrm{m}$; path $=h\\dfrac{1+e^2}{1-e^2}=2\\times\\dfrac{1.25}{0.75}\\approx3.33\\ \\mathrm{m}$'))}

  ${h3(7, 'Last-minute checklist')}
  <ul class="check">
    <li>Work is $\\vec F\\cdot\\vec s$: check the sign, and that the displacement is of the point where the force acts.</li>
    <li>A graph of $F$ against $x$: work is the area, signed. A $U$ curve: force is minus the slope.</li>
    <li>Collisions: write momentum first, then $e$ or energy. Keep the sign of each velocity.</li>
    <li>For power problems, find $v$ at the instant first, then $P=Fv$.</li>
  </ul>
  {{CTA}}`,
]
