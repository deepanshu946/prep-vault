// JEE Main Chemistry, Chemical Kinetics: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/chemical-kinetics --dpi 70
// Sources: Opus brief chem/chemical-kinetics.md; every number recomputed in Python.
// Left off (brief marks `verify`): whether "pseudo-first order" is named in the NTA list (kept, it is standard NCERT); the temperature coefficient 2 to 3 is shown as a rule of thumb only; derivation of the collision-theory rate expression is not required and is not given.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-chemical-kinetics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'How fast reactions go and why: rate and rate law, order and molecularity, integrated rate equations and half-lives for zero, first and second order, the Arrhenius equation and collision theory, catalysis, and reaction mechanisms. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Chemical Kinetics'],
  scope: 'rate of reaction, rate law, order and molecularity · integrated rate laws, half-life · pseudo-first-order · Arrhenius equation, activation energy · collision theory · effect of catalyst · elementary steps and rate-determining step · steady-state treatment.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Rate of reaction, rate law, order and molecularity')}
${C(r`<ul class="cl">
<li>Thermodynamics says whether a reaction can go; <b>kinetics</b> says how fast. The <b>rate</b> is the change of concentration per unit time. The <b>average</b> rate uses a time interval; the <b>instantaneous</b> rate is the slope of the concentration-time curve at one moment.</li>
<li>For $a\ce{A} + b\ce{B} \to c\ce{C} + d\ce{D}$ the rate of <b>reaction</b> is the same whichever species is followed once each is divided by its coefficient; a species is used up (negative sign) or formed (positive).</li>
<li>The <b>rate law</b> relates the rate to concentrations raised to experimental powers. It cannot be read from the balanced equation (except for an elementary step).</li>
</ul>`)}
${grid(2,
  F('Rate of reaction', r`$r=-\dfrac1a\dfrac{d[A]}{dt}=-\dfrac1b\dfrac{d[B]}{dt}=\dfrac1c\dfrac{d[C]}{dt}=\dfrac1d\dfrac{d[D]}{dt}$`, r`units mol L$^{-1}$ s$^{-1}$ (or atm s$^{-1}$ for gases)`),
  F('Rate law', r`$r=k\,[A]^x[B]^y,\quad \text{order}=x+y$`, r`$x,y$ found by experiment; $k$ is the rate constant (depends on $T$ and catalyst, not on concentrations)`))}
${T('Units of $k$ by order', ['Order $n$', 'Unit of $k$', 'General'], [
  ['zero', r`mol L$^{-1}$ s$^{-1}$`, r`$(\text{mol L}^{-1})^{1-n}\,\text{s}^{-1}$`],
  ['first', r`s$^{-1}$`, ''],
  ['second', r`L mol$^{-1}$ s$^{-1}$`, ''],
  ['third', r`L$^2$ mol$^{-2}$ s$^{-1}$`, '']])}
${VS({ title: 'Order', items: [
    r`Experimental; can be zero, fractional or even negative.`,
    r`Defined for the <b>overall</b> reaction, including complex, multistep ones.`,
    r`Sum of the powers in the rate law; the order for each reactant is its own power.`] },
  { title: 'Molecularity', items: [
    r`Theoretical; the number of species colliding in one <b>elementary</b> step: $1,2$ or (rarely) $3$, never $0$ or fractional.`,
    r`Meaningless for a complex reaction as a whole.`,
    r`For an elementary step the order <b>equals</b> the molecularity.`] })}
${STEPS('Order from initial-rate data', [
  r`Choose two experiments where only one concentration changes.`,
  r`Take the ratio of the rates: $\dfrac{r_2}{r_1}=\left(\dfrac{[A]_2}{[A]_1}\right)^x$, solve for $x$ (doubling the concentration doubles the rate: $x=1$; quadruples it: $x=2$; no change: $x=0$).`,
  r`Repeat for each reactant, add the powers, then use any run to find $k$.`])}
${grid(2,
  box('trap', 'Trap', r`<p>Rate of disappearance of a species is not the rate of reaction unless its coefficient is $1$: for $\ce{2N2O5 -> 4NO2 + O2}$, $-\dfrac{d[\ce{N2O5}]}{dt}=2r$. Do not read the order from the stoichiometry: $\ce{H2 + I2 -> 2HI}$-type equations can be of any order.</p>`),
  QC(r`Doubling $[\ce{A}]$ doubles the rate, and doubling $[\ce{B}]$ quadruples it. Rate law and the effect of doubling both?`, r`$r=k[A][B]^2$, order $3$; doubling both gives $2\times4=8$ times the rate.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Integrated rate laws and half-life')}
${SPLIT(G.orderPlots, [C(r`<ul class="cl">
<li><b>Zero order</b>: the rate does not depend on concentration (a catalyst surface saturated with reactant: $\ce{NH3}$ on hot platinum at high pressure, $\ce{HI}$ on gold). The concentration falls linearly and reaches zero at a finite time.</li>
<li><b>First order</b>: rate $\propto[A]$. Concentration decays exponentially and never quite reaches zero; the fraction reacting per unit time is constant (radioactive decay, $\ce{N2O5}$ and $\ce{H2O2}$ decomposition).</li>
<li><b>Second order</b>: rate $\propto[A]^2$; the tail is longer than first order.</li>
</ul>`)].join(''), 96)}
${T('Integrated rate equations and half-lives', ['', 'Zero order', 'First order', r`Second order ($\ce{2A}$ or equal)`], [
  [r`integrated`, r`$[A]=[A]_0-kt$`, r`$k=\dfrac{2.303}{t}\log\dfrac{[A]_0}{[A]}$; $[A]=[A]_0e^{-kt}$`, r`$\dfrac1{[A]}-\dfrac1{[A]_0}=kt$`],
  ['half-life $t_{1/2}$', r`$\dfrac{[A]_0}{2k}$`, r`$\dfrac{0.693}{k}$ (independent of $[A]_0$)`, r`$\dfrac1{k[A]_0}$`],
  ['straight-line plot', r`$[A]$ against $t$; slope $-k$`, r`$\ln[A]$ (or $\log[A]$) against $t$; slope $-k$ ($-k/2.303$)`, r`$1/[A]$ against $t$; slope $+k$`],
  [r`$t_{1/2}$ against $[A]_0$`, 'direct proportion', 'horizontal line (constant)', 'inverse'],
  ['general', r`$t_{1/2}\propto[A]_0^{\,1-n}$`, '', '']])}
${SPLIT(G.linearPlots, [PTS('Telling the order from a plot', [
  r`Straight line for $[A]$ against $t$: zero order; for $\ln[A]$ against $t$: first order; for $1/[A]$ against $t$: second order.`,
  r`The slope gives $k$ (for the $\log$ plot the slope is $-k/2.303$).`,
  r`Successive half-lives tell the same story: equal for first order, each half as long as the one before for zero order, each twice as long for second order.`])].join(''), 96)}
${grid(3,
  F('After $n$ half-lives (first order)', r`$[A]=\dfrac{[A]_0}{2^n},\quad n=\dfrac{t}{t_{1/2}}$`, r`fraction left $=\left(\tfrac12\right)^{t/t_{1/2}}$`),
  F('Fractional lives (first order)', r`$t_{75\%}=2t_{1/2},\ t_{87.5\%}=3t_{1/2}$`, r`$t_{90\%}=\dfrac{2.303}{k}=3.32\,t_{1/2}$; $t_{99\%}=2t_{90\%}=6.64\,t_{1/2}$; $t_{99.9\%}\approx10\,t_{1/2}$`),
  F('Zero order completion', r`$t_{complete}=\dfrac{[A]_0}{k}$`, r`exactly twice the half-life, $2t_{1/2}$`))}
${grid(2,
  F(r`Gas phase, $\ce{A(g) -> B(g) + C(g)}$`, r`$k=\dfrac{2.303}{t}\log\dfrac{p_i}{2p_i-p_t}$`, r`$p_i$ initial pressure of A, $p_t$ total at time $t$; $p_A=2p_i-p_t$`),
  F('Any measured property', r`$k=\dfrac{2.303}{t}\log\dfrac{X_\infty-X_0}{X_\infty-X_t}$`, r`volume of titrant, optical rotation, absorbance: $X_\infty-X_t\propto[A]$ left`))}
${grid(2,
  PTS('Special cases', [
    r`<b>Pseudo-first order</b>: one reactant is in large excess, so its concentration is nearly constant and the rate looks first order: acid hydrolysis of ethyl acetate (water in excess), inversion of cane sugar.`,
    r`<b>Parallel reactions</b> $\ce{A -> B}$ ($k_1$), $\ce{A -> C}$ ($k_2$), both first order: $k_{eff}=k_1+k_2$ and $[B]/[C]=k_1/k_2$.`,
    r`<b>Radioactive decay</b> is first order: $t=\dfrac{2.303}{k}\log\dfrac{N_0}{N}$; wood with $^{14}$C at $1/8$ of the atmosphere is $3$ half-lives old $=17190$ y ($t_{1/2}=5730$ y).`]),
  box('trap', 'Trap', r`<p>Zero-order $t_{1/2}$ depends on $[A]_0$: never use $0.693/k$ for it. For a first-order reaction the half-life is the same for every starting amount, which also means it does not depend on the volume. Use the $\log$ values given in the question, with $2.303$.</p>`))}
${grid(2,
  QC(r`A first-order reaction is $50\%$ complete in $120$ min. Time for $90\%$?`, r`$t_{90\%}=120\times\dfrac{\log10}{\log2}=120\times3.322\approx399$ min.`),
  QC(r`$t_{1/2}=6.93$ min for a first-order reaction. Time for $99\%$?`, r`$k=0.1$ min$^{-1}$; $t=\dfrac{2.303}{0.1}\log100=46$ min.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Temperature dependence, collision theory and catalysis')}
${C(r`<ul class="cl">
<li>A reaction needs reactant molecules to <b>collide</b> with energy at least the <b>activation energy</b> $E_a$ and with the right orientation. The fraction of molecules with energy $\ge E_a$ is $e^{-E_a/RT}$; a $10$ K rise roughly doubles to triples this (the rate), mostly because that tail of the distribution grows, not because collisions are much more frequent.</li>
<li>A <b>catalyst</b> gives an alternative path with a lower $E_a$; it speeds the forward and backward reactions equally and so changes neither $\Delta H$, $\Delta G$ nor $K$.</li>
</ul>`)}
${SPLIT(G.arrhenius_s, [F('Arrhenius equation', r`$k=A\,e^{-E_a/RT},\quad \ln k=\ln A-\dfrac{E_a}{RT}$`, r`$A$ frequency (pre-exponential) factor; $R=8.314$ J K$^{-1}$ mol$^{-1}$, $T$ in K, $E_a$ in J mol$^{-1}$; slope of $\ln k$ against $1/T$ is $-E_a/R$, intercept $\ln A$`),
  F('Two temperatures', r`$\log\dfrac{k_2}{k_1}=\dfrac{E_a}{2.303R}\left(\dfrac1{T_1}-\dfrac1{T_2}\right)$`, r`$=\dfrac{E_a}{2.303R}\dfrac{T_2-T_1}{T_1T_2}$; $E_a$ larger gives a stronger temperature effect`)].join(''), 62)}
${grid(3,
  F('From $k=Ae^{-B/T}$', r`$E_a=B\,R$`, r`$B$ in kelvin; $B=28000$ K gives $E_a=233$ kJ mol$^{-1}$`),
  F('With catalyst', r`$\dfrac{k_{cat}}{k}=e^{(E_a-E_a')/RT}$`, r`same $A$; lowering $E_a$ by $20$ kJ at $300$ K raises $k$ about $3000$-fold`),
  F('Energy profile', r`$E_a(\text{fwd})-E_a(\text{rev})=\Delta H$`, r`the catalysed path has a lower barrier in both directions`))}
${SPLIT(G.maxwell, [PTS('Reading the distribution', [
    r`The area under each curve is $1$ (all molecules). The shaded part to the right of $E_a$ is the fraction able to react.`,
    r`At $T+10$ K the curve flattens and shifts right: the peak falls but the tail beyond $E_a$ grows markedly.`,
    r`The most probable energy changes only a little, so the rate rises because of the <b>tail</b>.`,
    r`A catalyst moves the $E_a$ line to the left instead of changing the curves.`])].join(''), 96)}
${T('Collision theory in brief', ['Idea', 'Statement'], [
  ['rate', r`$r=P\,Z_{AB}\,e^{-E_a/RT}$: steric factor $P$ ($\lt1$) $\times$ collision frequency $Z_{AB}\times$ fraction with $E\ge E_a$`],
  ['threshold energy', r`reactants must climb to the activated complex: $E_{threshold}=E_a+$ average energy of reactants`],
  ['temperature coefficient', r`$k_{T+10}/k_T\approx2$ to $3$ (rule of thumb from NCERT, not a law)`],
  ['effective collision', 'enough energy and correct orientation; most collisions are ineffective']])}
${SPLIT(G.catalystProfile, [PTS('What a catalyst does', [
  r`Opens a path with a lower activation energy: $E_a'\lt E_a$ for the forward and the reverse reaction alike.`,
  r`Leaves $\Delta H$, $\Delta G$, $K$ and the equilibrium composition unchanged; it only brings equilibrium sooner.`,
  r`Is not used up, and does not start a reaction that is thermodynamically impossible.`])].join(''), 96)}
${grid(2,
  box('why', 'Why it works', r`<p>The $e^{-E_a/RT}$ term decides almost everything: a $10$ K rise at $300$ K with $E_a=50$ kJ mol$^{-1}$ raises the fraction above $E_a$ by $1.9$ times. The smaller the $E_a$, the less sensitive the rate to temperature.</p>`),
  QC(r`$k$ doubles when $T$ rises from $300$ K to $310$ K. Find $E_a$.`, r`$E_a=\dfrac{2.303R\log2\times300\times310}{10}=53.6$ kJ mol$^{-1}$.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Reaction mechanism')}
${C(r`<p>Most reactions are a sequence of <b>elementary steps</b>. The overall rate is controlled by the <b>slowest</b> step, the rate-determining step (RDS): the rate law is written from the molecularity of that step, with any fast pre-equilibrium intermediate replaced by the reactants that make it. An <b>intermediate</b> is formed in one step and used in the next; it never appears in the overall equation.</p>`)}
${grid(2,
  F('Steady state', r`$\ce{A ->[k_1] B ->[k_2] C}:\ \dfrac{d[B]}{dt}=0\Rightarrow[B]=\dfrac{k_1}{k_2}[A]$`, r`the intermediate B is used up as fast as it forms`),
  F('Rate from the RDS', r`$r=k[\text{species in RDS}]$`, r`write the RDS, then eliminate any intermediate with the preceding fast equilibrium: e.g. $\ce{2NO + O2 -> 2NO2}$ third order overall`))}
${grid(2,
  PTS('What a mechanism must satisfy', [
    r`The elementary steps add up to the overall equation.`,
    r`The rate law from the RDS agrees with the experimental rate law.`,
    r`Unimolecular and bimolecular steps are common; termolecular steps are rare (three-body collisions are improbable).`]),
  box('trap', 'Trap', r`<p>A rate law of a given order does not prove a mechanism, it only fits it. Order $0$ for a reactant means it is not involved up to and including the RDS; molecularity of $0$ or a fractional value is impossible.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Worked examples')}
${grid(2,
  ex('Order from data', r`<p>Rate (mol L$^{-1}$ s$^{-1}$) for $[A]=0.1,0.2,0.1$ and $[B]=0.1,0.1,0.2$: $2\times10^{-3},4\times10^{-3},8\times10^{-3}$. Rate law, $k$?</p>`, r`$A$ doubles: rate $\times2$, order $1$; $B$ doubles: rate $\times4$, order $2$. $r=k[A][B]^2$; $k=\dfrac{2\times10^{-3}}{0.1\times0.01}=2$ L$^2$ mol$^{-2}$ s$^{-1}$`),
  ex('First-order $k$', r`<p>A first-order reaction is $25\%$ complete in $30$ min. $k$ and $t_{1/2}$?</p>`, r`$k=\dfrac{2.303}{30}\log\dfrac{100}{75}=9.6\times10^{-3}$ min$^{-1}$; $t_{1/2}=\dfrac{0.693}{k}=72$ min`))}
${grid(2,
  ex('Zero order', r`<p>A zero-order reaction has $[A]_0=0.5$ M and $k=0.01$ M min$^{-1}$. $t_{1/2}$ and the time to completion?</p>`, r`$t_{1/2}=\dfrac{0.5}{2\times0.01}=25$ min; complete in $\dfrac{0.5}{0.01}=50$ min`),
  ex('Second order', r`<p>$k=0.01$ L mol$^{-1}$ s$^{-1}$, $[A]_0=0.5$ M. $t_{1/2}$?</p>`, r`$\dfrac1{k[A]_0}=\dfrac1{0.01\times0.5}=200$ s`))}
${grid(2,
  ex('Gas-phase pressure', r`<p>$\ce{A(g) -> B(g) + C(g)}$: $p_i=0.5$ atm and $p_t=0.8$ atm at $10$ min. $k$?</p>`, r`$p_A=2(0.5)-0.8=0.2$; $k=\dfrac{2.303}{10}\log\dfrac{0.5}{0.2}=0.0916$ min$^{-1}$`),
  ex('Activation energy', r`<p>$k=(5.5\times10^{11}\ \text{s}^{-1})e^{-28000\,\text{K}/T}$. $E_a$?</p>`, r`$E_a=28000\times8.314=2.33\times10^5$ J mol$^{-1}$ $=233$ kJ mol$^{-1}$`))}
${grid(2,
  ex('Carbon dating', r`<p>Wood has $^{14}$C/$^{12}$C equal to $1/8$ of the atmospheric ratio; $t_{1/2}=5730$ y. Age?</p>`, r`$\dfrac18=\left(\dfrac12\right)^3$: $3\times5730=17190$ y`),
  ex('Fraction left', r`<p>$^{82}$Br has $t_{1/2}=36$ h. Fraction left after $24$ h?</p>`, r`$2^{-24/36}=2^{-2/3}=0.63$`))}
${grid(2,
  ex('Order from half-lives', r`<p>The half-life is $100$ s at $0.1$ M and $50$ s at $0.2$ M. Order and $k$?</p>`, r`$t_{1/2}\propto1/[A]_0$: second order; $k=\dfrac1{t_{1/2}[A]_0}=\dfrac1{100\times0.1}=0.1$ L mol$^{-1}$ s$^{-1}$`),
  ex('Equal rate constants', r`<p>$k_1=10^{10}e^{-20000/T}$ and $k_2=10^{12}e^{-24000/T}$. At what $T$ are they equal?</p>`, r`$\ln\dfrac{A_1}{A_2}=\dfrac{B_1-B_2}{T}$: $T=\dfrac{-4000}{\ln0.01}=869$ K`))}
${grid(2,
  ex('Catalyst', r`<p>A catalyst lowers $E_a$ from $100$ to $80$ kJ mol$^{-1}$ at $300$ K. Factor in $k$ (same $A$)?</p>`, r`$e^{20000/(8.314\times300)}=e^{8.02}\approx3.0\times10^3$`),
  ex('Parallel reactions', r`<p>$\ce{A -> B}$ ($k_1=3\times10^{-3}$ s$^{-1}$) and $\ce{A -> C}$ ($k_2=1\times10^{-3}$ s$^{-1}$). Overall $k$, half-life, $[B]/[C]$?</p>`, r`$k=4\times10^{-3}$ s$^{-1}$; $t_{1/2}=\dfrac{0.693}{0.004}=173$ s; $[B]/[C]=3$`))}

${h3(6, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Order from experiment, not the equation. Which order do the units of $k$ or the half-life behaviour point to? Temperature in kelvin? Which $\log$ values does the question give?</p>`)}
<ul class="check">
  <li>$r=k[A]^x[B]^y$; units of $k$: $(\text{mol L}^{-1})^{1-n}\text{s}^{-1}$; rate of reaction $=$ rate of change divided by the coefficient.</li>
  <li>Zero: $[A]_0-[A]=kt$, $t_{1/2}=[A]_0/2k$. First: $k=\frac{2.303}{t}\log\frac{[A]_0}{[A]}$, $t_{1/2}=0.693/k$. Second: $\frac1{[A]}-\frac1{[A]_0}=kt$, $t_{1/2}=\frac1{k[A]_0}$.</li>
  <li>$t_{1/2}$ constant: first order; $\propto[A]_0$: zero; $\propto1/[A]_0$: second. First order: $t_{75\%}=2t_{1/2}$, $t_{90\%}=3.32t_{1/2}$, $t_{99\%}=6.64t_{1/2}$.</li>
  <li>Gas $\ce{A -> B + C}$: $k=\frac{2.303}{t}\log\frac{p_i}{2p_i-p_t}$; parallel first order: $k_{eff}=k_1+k_2$; pseudo-first order when one reactant is in excess.</li>
  <li>$k=Ae^{-E_a/RT}$; $\log\frac{k_2}{k_1}=\frac{E_a}{2.303R}\frac{T_2-T_1}{T_1T_2}$; $E_a=BR$ from $e^{-B/T}$; $E_a(\text{fwd})-E_a(\text{rev})=\Delta H$.</li>
  <li>Catalyst lowers $E_a$ (both ways), not $\Delta H$, $K$ or the equilibrium; the RDS fixes the rate law; molecularity is $1,2,3$ only.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}`, { title: 'Chemical Kinetics', meta })
