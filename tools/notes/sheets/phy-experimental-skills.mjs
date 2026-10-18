// JEE Main Physics, Experimental Skills: long concept sheet. Build with: node tools/notes/build_sheet.mjs phy/experimental-skills --dpi 55
// Sources: Opus brief content/learn/research/jee_main/phy/experimental-skills.md + Haiku notes experimental-skills-concepts.md; every formula and example re-derived (numbers rechecked in Python).
// Careful points: screw-gauge zero error is stated through the closed-jaw reading (the brief marks the "above/below the reference line" wording as unverified); the metre-scale moments formula is written with explicit distances.
// The list of experiments is from a secondary source (the brief says so); the sheet teaches the principle and formula of each.
// Figures: ./figs/phy-experimental-skills.mjs (Haiku agent, checked in the main session) and meterBridge from ./figs/phy-current-electricity.mjs.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/phy-experimental-skills.mjs'
import * as CE from './figs/phy-current-electricity.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'What the practical part of JEE Main asks: reading a vernier calliper and a screw gauge (least count, zero error), estimating the error in a result, and knowing for each standard experiment what is measured, the working formula, the graph and the main source of error. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT Laboratory Manual · Physics XI and XII (the matching experiments)'],
  scope: 'vernier callipers · screw gauge · least count and zero error · errors in an experiment · simple pendulum · Young\'s modulus · surface tension · viscosity · resonance tube · specific heat · metre bridge · half-deflection method · focal lengths · prism · refractive index by a travelling microscope · diode.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Vernier callipers')}
${DEF('Vernier principle', r`A sliding scale (the vernier) whose divisions are a little shorter than those of the main scale lets you read a fraction of a main-scale division. The smallest reading it can give is the <b>least count</b>, $LC=1\ \text{MSD}-1\ \text{VSD}$. If $N$ vernier divisions equal $N-1$ main-scale divisions, $LC=\dfrac{1\ \text{MSD}}{N}$.`)}
${SPLIT(G.vernier, [PTS('Reading it', [
  r`<b>MSR</b>: the main-scale reading just to the left of the vernier zero.`,
  r`<b>VSR</b>: the number of the vernier division that lines up exactly with some main-scale division; only that division matters.`,
  r`Reading $=\text{MSR}+\text{VSR}\times LC$, then correct for zero error.`
])].join(''), 96)}
${grid(3,
  F('Least count', r`$LC=1\,\text{MSD}-1\,\text{VSD}$`, r`$n$ VSD $=m$ MSD: $LC=\left(1-\dfrac mn\right)\text{MSD}$`),
  F('The $n$-th MSD meets the $(n+1)$-th VSD', r`$LC=\dfrac{\text{MSD}}{n+1}$`, r`$n$ MSD $=(n+1)$ VSD, so $1$ VSD $=\dfrac{n}{n+1}$ MSD`),
  F('Zero error', r`$\text{true}=\text{observed}-e$`, r`$e$ = reading with the jaws closed: positive if the vernier zero is to the right of the main zero (subtract it), negative if to the left (add its size)`))}
${T('Least counts to recognise', ['Scale', 'Least count'], [
  [r`$10$ VSD $=9$ MSD, MSD $=1$ mm`, r`$0.1$ mm $=0.01$ cm`],
  [r`$50$ VSD $=49$ MSD, MSD $=0.5$ mm (travelling microscope)`, r`$0.01$ mm`],
  [r`$50$ VSD $=48$ MSD, MSD $=0.05$ mm`, r`$0.002$ mm`],
  [r`$20$ VSD $=19$ MSD, $LC=0.1$ mm`, r`MSD $=2$ mm`]])}
${grid(2,
  box('trap', 'Trap', r`<p>A <b>positive</b> zero error means the reading is too high, so subtract it; a <b>negative</b> one means too low, so add its size. Keep every quantity in the same unit (mm or cm) before applying the correction.</p>`),
  QC(r`A vernier has $LC=0.1$ mm. It reads $15.5$ mm and the zero error is $+0.4$ mm. Corrected length?`, r`$15.5-0.4=15.1$ mm.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Screw gauge')}
${SPLIT(G.screwGauge, [DEF('Screw gauge', r`A screw of known <b>pitch</b> (the distance it advances in one full turn of the thimble) with a circular scale on the thimble. One circular division is $\dfrac{\text{pitch}}{\text{number of divisions}}$ of advance: that is the least count. It measures wire diameters and sheet thicknesses.`),
  PTS('Reading it', [
    r`<b>MSR</b> (pitch-scale reading): the last mark on the linear scale uncovered by the thimble.`,
    r`<b>CSR</b>: the circular-scale division that lies on the reference line.`,
    r`Reading $=\text{MSR}+\text{CSR}\times LC$, then correct for zero error.`
  ])].join(''), 96)}
${grid(3,
  F('Pitch', r`$\text{pitch}=\dfrac{\text{linear advance}}{\text{number of rotations}}$`, r`$5$ rotations moving $2.5$ mm give a pitch of $0.5$ mm`),
  F('Least count', r`$LC=\dfrac{\text{pitch}}{\text{circular divisions}}$`, r`pitch $0.5$ mm, $50$ divisions: $0.01$ mm; $100$ divisions: $0.005$ mm`),
  F('Change of scale', r`$LC\propto\dfrac{\text{pitch}}{N}$`, r`pitch up $75\%$ and divisions down $50\%$: $LC\times\dfrac{1.75}{0.5}=3.5$ ($0.01\to0.035$ mm)`))}
${grid(2,
  F('Zero error from the closed reading', r`closed reading $+x$ divisions: $e=+x\times LC$<br>scale short of zero by $x$ divisions: $e=-x\times LC$`, r`true reading $=$ observed $-\,e$; a closed reading of, say, $95$ on a $100$-division scale is a <b>negative</b> error of $5$ divisions`),
  T('Least count from recorded data', ['Readings', 'Least count'], [
    [r`$1.24$, $1.25$, $1.23$, $1.21$ mm`, r`$0.01$ mm (the place value of the last digit)`],
    [r`$3.14$ cm with a vernier`, r`$0.01$ cm`]]))}
${grid(2,
  box('key', 'Key idea', r`<p>For the least count only <b>three things</b> matter: pitch (or the MSD), the number of divisions, and which division coincides. Everything else in a question is a twist on these.</p>`),
  QC(r`Pitch $0.5$ mm, $50$ divisions. MSR $3$ mm, CSR $35$, zero error $-0.03$ mm. Diameter?`, r`observed $=3+35\times0.01=3.35$ mm; true $=3.35-(-0.03)=3.38$ mm.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Errors and graphs in an experiment')}
${C(r`<ul class="cl">
<li>The <b>least count</b> is the smallest reading an instrument can give and is taken as the absolute error of a single reading.</li>
<li>For a result $Q=\dfrac{x^ay^b}{z^c}$ the <b>relative errors</b> combine, each multiplied by its power: $\dfrac{\Delta Q}{Q}=|a|\dfrac{\Delta x}x+|b|\dfrac{\Delta y}y+|c|\dfrac{\Delta z}z$. For sums and differences, absolute errors add.</li>
<li>Many experiments are best analysed by a <b>graph</b> whose slope or intercept is the wanted quantity: choose the axes the question names.</li>
</ul>`)}
${grid(2,
  F('Error in $g$ from a pendulum', r`$\dfrac{\Delta g}{g}=\dfrac{\Delta L}{L}+2\dfrac{\Delta T}{T}$`, r`$g=\dfrac{4\pi^2L}{T^2}$; time many oscillations to make $\dfrac{\Delta T}T$ small`),
  T('Graph methods', ['Experiment', 'Plot', 'Slope or intercept'], [
    ['Pendulum', r`$T^2$ against $L$`, r`slope $=\dfrac{4\pi^2}{g}$`],
    ['Lens or mirror', r`$\dfrac1v$ against $\dfrac1u$`, r`intercepts $=\dfrac1f$`],
    ['Prism', r`$\delta$ against $i$`, r`minimum gives $\delta_m$`],
    ['Ohm\'s law', r`$I$ against $V$`, r`slope $=\dfrac1R$`],
    ['Stokes', r`$v_t$ against $r^2$`, r`straight line through the origin`]]))}
${grid(2,
  box('trap', 'Trap', r`<p>Do not add errors of a product as absolute values: the <b>relative</b> errors add, and powers multiply them. In a pendulum the length is measured to the <b>centre of the bob</b> (thread plus bob radius).</p>`),
  QC(r`$L=100.0$ cm with $\Delta L=0.1$ cm; $20$ oscillations take $40.0$ s with $\Delta t=0.1$ s. Percentage error in $g$?`, r`$\dfrac{\Delta g}{g}=\dfrac{0.1}{100}+2\times\dfrac{0.1}{40}=0.1\%+0.5\%=0.6\%$.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'The experiments: what, formula, graph, error')}
${NOTE(r`<p>The list of experiments below comes from a secondary source, not the NTA document. Learn the principle and working formula of each; JEE Main asks about the basic approach, observations and the main source of error.</p>`)}
${T('Mechanics, heat and properties of matter', ['Experiment', 'Principle and formula', 'Main care or error'], [
  ['Simple pendulum', r`$T=2\pi\sqrt{L/g}$, small amplitude; damping: a plot of (amplitude)$^2$ against time is an exponential decay`, 'length to the bob centre; time $20$ oscillations'],
  ['Mass by moments (metre scale)', r`$m\,x=M\,y$, so $m=M\dfrac yx$, where $x$ and $y$ are the measured distances of $m$ and $M$ from the pivot`, 'pivot at the balance point of the empty scale'],
  ['Young\'s modulus (Searle)', r`$Y=\dfrac{MgL}{\pi r^2\,\Delta l}$`, 'radius from a screw gauge; stay within the elastic limit'],
  ['Surface tension (capillary rise)', r`$h=\dfrac{2T\cos\theta}{r\rho g}$, $h\propto\dfrac1r$`, 'clean tube; detergent lowers $T$'],
  ['Viscosity (Stokes)', r`$v_t=\dfrac{2r^2(\rho-\sigma)g}{9\eta}$`, 'use the radius; sphere must reach terminal speed'],
  ['Specific heat (mixtures)', r`$m_1c_1(T_1-T)=(m_2c_2+m_cc_c)(T-T_2)$`, 'include the calorimeter; stir; heat loss']])}
${SPLIT(G.resonanceTube, [PTS('Speed of sound: resonance tube', [
  r`A tuning fork of frequency $f$ over an air column that is lengthened by raising the water level. Resonance (a loud note) first at $l_1+e=\dfrac\lambda4$, again at $l_2+e=\dfrac{3\lambda}4$.`,
  r`Subtract to remove the end correction $e$: $\lambda=2(l_2-l_1)$, $v=f\lambda$, and $e=\dfrac{l_2-3l_1}{2}\approx0.3\,d$.`
])].join(''), 96)}
${T('Electricity, optics and modern physics', ['Experiment', 'Principle and formula', 'Main care or error'], [
  ['Resistivity (metre bridge)', r`$X=\dfrac{R(100-l)}{l}$ ($R$ in the left gap), $\rho=\dfrac{X\pi r^2}{L}$`, 'interchange $R$ and $X$ to cancel end errors'],
  ['Ohm\'s law', r`$R=V/I$; slope of the $I$-$V$ line is $1/R$`, 'wire heating changes $R$; small currents'],
  ['Galvanometer by half deflection', r`$G=\dfrac{RS}{R-S}\approx S$ for $R\gg S$; figure of merit $k=\dfrac{E}{(R+G)\theta}$`, 'keep $R$ unchanged after the shunt is on'],
  ['Focal length: concave mirror', r`$u=v=2f$ (object at the centre of curvature)`, 'parallax removed by moving the eye'],
  ['Focal length: convex lens', r`$\dfrac1f=\dfrac1v-\dfrac1u$; $f=\dfrac{uv}{u+v}$ in magnitudes`, r`graph of $\dfrac1v$ against $\dfrac1u$`],
  ['Prism', r`$\mu=\dfrac{\sin\frac{A+\delta_m}{2}}{\sin\frac A2}$ from the least deviation`, r`read $\delta_m$ at the flat of the $i$-$\delta$ curve`],
  ['Refractive index (travelling microscope)', r`$\mu=\dfrac{\text{real depth}}{\text{apparent depth}}=\dfrac{R_3-R_1}{R_3-R_2}$`, r`$R_1$ mark, $R_2$ mark through the slab, $R_3$ top surface`],
  ['Diode characteristics', r`dynamic resistance $r=\dfrac{\Delta V}{\Delta I}$ on the forward curve`, 'reverse current is very small'],
  ['Identifying components (multimeter)', 'resistor: same both ways; diode: one way only; LED: one way and glows; capacitor: deflects then settles', 'check polarity before connecting']])}
${SPLIT(CE.meterBridge, [PTS('Metre bridge: the details that are asked', [
  r`Balance point $l$ measured from the end where the <b>known</b> resistance $R$ sits: $\dfrac{R}{X}=\dfrac{l}{100-l}$.`,
  r`Interchanging $R$ and $X$ and averaging cancels the error from the copper strips at the ends; with end corrections $\alpha$, $\beta$ use $l+\alpha$ and $100-l+\beta$.`,
  r`Aim for $l$ near $50$ cm: that is where the percentage error in $X$ is smallest.`
])].join(''), 96)}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Worked examples')}
${grid(2,
  ex('Vernier reading', r`<p>$1$ MSD $=1$ mm, $10$ VSD $=9$ MSD. MSR $52$ mm, the $6$th VSD coincides, zero error $+0.02$ mm. Length?</p>`, r`$LC=0.1$ mm; observed $52+6\times0.1=52.6$ mm; true $52.6-0.02=52.58$ mm`),
  ex('Travelling microscope', r`<p>$50$ VSD $=49$ MSD and one MSD is $0.5$ mm. The least count?</p>`, r`$LC=\dfrac{0.5}{50}=0.01$ mm`))}
${grid(2,
  ex('Screw gauge: five turns', r`<p>The thimble moves $2.5$ mm in $5$ rotations and has $100$ divisions. Least count?</p>`, r`pitch $=\dfrac{2.5}{5}=0.5$ mm; $LC=\dfrac{0.5}{100}=0.005$ mm`),
  ex('Changed pitch', r`<p>A screw gauge has $LC=0.01$ mm. Pitch is raised by $75\%$ and the divisions cut by $50\%$. New least count?</p>`, r`$0.01\times\dfrac{1.75}{0.5}=0.035$ mm $=35\times10^{-3}$ mm`))}
${grid(2,
  ex('Resonance tube', r`<p>$f=512$ Hz; resonances at $l_1=16.0$ cm and $l_2=50.0$ cm. Speed of sound and end correction?</p>`, r`$\lambda=2(l_2-l_1)=68$ cm; $v=f\lambda=512\times0.68\approx348$ m/s; $e=\dfrac{l_2-3l_1}{2}=1.0$ cm`),
  ex('Half deflection', r`<p>With $R=2970\ \Omega$ the galvanometer deflects fully; a shunt $S=30\ \Omega$ halves the deflection. Resistance $G$?</p>`, r`$G=\dfrac{RS}{R-S}=\dfrac{2970\times30}{2940}\approx30.3\ \Omega$`))}
${grid(2,
  ex('Metre bridge', r`<p>$R=10\ \Omega$ in the left gap, balance at $l=40$ cm. Unknown $X$?</p>`, r`$X=\dfrac{R(100-l)}{l}=\dfrac{10\times60}{40}=15\ \Omega$`),
  ex('Refractive index', r`<p>Microscope readings: mark alone $R_1=2.000$ cm; through the slab $R_2=2.400$ cm; top surface $R_3=3.200$ cm. $\mu$?</p>`, r`$\mu=\dfrac{R_3-R_1}{R_3-R_2}=\dfrac{1.200}{0.800}=1.5$`))}

${h3(6, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Which instrument and which coinciding division? Are all readings in the same unit? Is the zero error positive or negative, and did you subtract it with its sign? For errors: relative errors, powers as multipliers.</p>`)}
<ul class="check">
  <li>Vernier $LC=1\ \text{MSD}-1\ \text{VSD}$; $n$ MSD $=(n+1)$ VSD gives $\text{MSD}/(n+1)$; reading $=\text{MSR}+\text{VSR}\times LC-e$.</li>
  <li>Screw gauge $LC=\text{pitch}/N$; pitch $=$ advance per rotation; reading $=\text{MSR}+\text{CSR}\times LC-e$.</li>
  <li>Least count from data: the place value of the last recorded digit.</li>
  <li>Errors: relative errors add, multiplied by powers; $\Delta g/g=\Delta L/L+2\Delta T/T$.</li>
  <li>Resonance tube $v=2f(l_2-l_1)$, $e=(l_2-3l_1)/2$; metre bridge $X=R(100-l)/l$; half deflection $G=RS/(R-S)$.</li>
  <li>Pendulum: $T^2$ against $L$, length to the centre of the bob; prism $\delta_m$ from the flat of the curve; $\mu=\text{real}/\text{apparent depth}$.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}`, { title: 'Experimental Skills', meta })
