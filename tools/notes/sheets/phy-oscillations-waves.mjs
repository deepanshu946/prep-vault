// JEE Main Physics, Oscillations & Waves: a long concept sheet (cover + as many content pages as the chapter needs).
// Build and check with: node tools/notes/build_sheet.mjs phy/oscillations-waves
// Sections are separate constants so pages can be re-balanced at the bottom (`content`). Strings use String.raw, so LaTeX takes single backslashes.
// Sources: the Opus brief content/learn/research/jee_main/phy/oscillations-waves.md and the concept notes oscillations-waves-concepts.md; every formula re-derived here.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import { arrow, circle, dim, dot, fig, fx, ground, line, param, path, pts, rect, spring, svg, text, vspring } from '../figlib.mjs'

const r = String.raw
const TAU = 2 * Math.PI

export const meta = {
  lede: 'From a mass on a spring to a sound wave in an organ pipe: simple harmonic motion, its energy, springs and pendulums, then waves, standing waves, beats and the Doppler effect. Every idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XI · Oscillations; Waves'],
  scope: 'periodic motion · SHM and its equation · phase · spring and pendulum · energy in SHM · damped and forced oscillations · wave motion · progressive wave · superposition · reflection · standing waves in strings and organ pipes · beats · Doppler effect.',
}

// ---------------------------------------------------------------- figures
const figGraphs = (() => {
  const x0 = 30, x1 = 230, rows = [[26, (s) => Math.sin(TAU * s), 'x'], [74, (s) => Math.cos(TAU * s), 'v'], [122, (s) => -Math.sin(TAU * s), 'a']]
  const body = rows.map(([c, f, l]) => `${line(x0, c, x1, c, 'dash')}${path(fx((x) => c - 16 * f((x - x0) / (x1 - x0)), x0, x1), 'ln')}${text(12, c + 4, l, 'lbb')}`).join('')
  const mark = line(x0 + 50, 6, x0 + 50, 142, 'dash') + text(x1, 146, 'time', 'lbs', 'end')
  return fig(svg(250, 150, body + mark, 'Displacement, velocity and acceleration against time'), r`$v$ is ahead of $x$ by a quarter cycle; $a$ is always opposite to $x$`)
})()

const figCircle = (() => {
  const cx = 78, cy = 72, R = 50, th = 0.95, px = cx + R * Math.cos(th), py = cy - R * Math.sin(th)
  const body = circle(cx, cy, R, 'ln') + line(cx - R - 8, cy, cx + R + 8, cy, 'dash') + line(cx, cy - R - 8, cx, cy + R + 8, 'thin')
    + arrow(cx, cy, px, py, 'arr') + dot(px, py, 3, 'pt2') + line(px, py, cx, py, 'dash') + dot(cx, py, 3, 'pt')
    + path(`M${cx + 20} ${cy}A20 20 0 0 0 ${(cx + 20 * Math.cos(th)).toFixed(1)} ${(cy - 20 * Math.sin(th)).toFixed(1)}`, 'ln2')
    + text(cx + 24, cy - 8, 'ωt+φ', 'lbs') + text((cx + px) / 2 + 5, (cy + py) / 2 - 4, 'A', 'lbb') + text(cx - 12, py + 3, 'x', 'lbb')
    + text(cx + R + 12, 28, 'The shadow of a point', 'lb') + text(cx + R + 12, 40, 'moving uniformly on the', 'lb') + text(cx + R + 12, 52, 'circle, on a diameter,', 'lb') + text(cx + R + 12, 64, 'does SHM.', 'lb')
    + text(cx + R + 12, 90, 'speed on circle = Aω', 'lbs') + text(cx + R + 12, 102, 'one turn = one period', 'lbs')
  return fig(svg(250, 150, body, 'Reference circle'), r`Use it for the time between two positions`)
})()

const figLiss = (() => {
  const one = (fn, label) => fig(svg(100, 62, `${line(8, 28, 92, 28, 'dash')}${line(50, 4, 50, 52, 'dash')}${path(param(fn), 'ln')}${text(50, 60, label, 'lbs', 'middle')}`, `Lissajous figure: ${label}`))
  return FIGROW(
    one((s) => [50 + 36 * Math.sin(TAU * s), 28 - 20 * Math.sin(TAU * s)], 'δ = 0: straight line'),
    one((s) => [50 + 36 * Math.sin(TAU * s), 28 - 20 * Math.cos(TAU * s)], 'δ = π/2: ellipse'),
    one((s) => [50 + 22 * Math.sin(TAU * s), 28 - 22 * Math.cos(TAU * s)], 'δ = π/2, A = B: circle'))
})()

const figEnergy = (() => {
  const cx = 130, A = 92, y0 = 122, H = 96, X = (u) => cx + A * u
  const body = line(X(-1) - 4, y0, X(1) + 4, y0, 'ax') + line(cx, y0 + 3, cx, 14, 'dash')
    + line(X(-1), 22, X(1), 22, 'dash') + text(X(-1) - 2, 18, 'E', 'lbb', 'end')
    + path(fx((x) => y0 - H * ((x - cx) / A) ** 2, X(-1), X(1)), 'ln') + path(fx((x) => y0 - H * (1 - ((x - cx) / A) ** 2), X(-1), X(1)), 'ln2')
    + dot(X(-0.7071), y0 - H * 0.5) + dot(X(0.7071), y0 - H * 0.5)
    + text(X(0.78), y0 - H * 0.5 + 3, 'K = U', 'lbs') + text(X(-1), y0 + 12, 'x = −A', 'lbs', 'middle') + text(X(1), y0 + 12, 'x = +A', 'lbs', 'middle') + text(cx, y0 + 12, 'x = 0', 'lbs', 'middle')
    + text(X(0.28), y0 - H * 0.08 - 4, 'U', 'lbb') + text(X(0.12), 40, 'K', 'lbr')
  return fig(svg(250, 138, body, 'Kinetic and potential energy against displacement'), r`$U$ and $K$ are parabolas that add up to the flat line $E$`)
})()

const figSprings = (() => {
  const a = svg(120, 98, `${ground(14, 12, 14, 62, 'left')}${spring(14, 38, 74, 6, 5)}${rect(74, 24, 30, 28, 'fl')}${text(89, 41, 'm', 'lbb', 'middle')}${line(10, 62, 112, 62, 'wall')}${text(44, 28, 'k', 'lbb', 'middle')}${text(60, 90, 'F = −kx on the block', 'lbs', 'middle')}`, 'Horizontal spring and block')
  const b = svg(120, 98, `${line(30, 8, 90, 8, 'wall')}${vspring(60, 8, 44, 6, 5)}${rect(46, 44, 28, 22, 'fl')}${text(60, 59, 'm', 'lbb', 'middle')}${line(34, 44, 86, 44, 'dash')}${dim(100, 8, 100, 44)}${text(104, 30, 'x0', 'lbs')}${text(60, 90, 'kx0 = mg at rest', 'lbs', 'middle')}`, 'Vertical spring and block')
  const c = svg(120, 98, `${ground(10, 4, 10, 26, 'left')}${spring(10, 15, 48, 4, 4)}${spring(48, 15, 86, 4, 4)}${rect(86, 5, 22, 20, 'fl')}${text(60, 40, 'series: 1/k = 1/k1 + 1/k2', 'lbs', 'middle')}${ground(10, 50, 10, 80, 'left')}${spring(10, 58, 86, 7, 4)}${spring(10, 72, 86, 7, 4)}${line(86, 52, 86, 78, 'wall')}${text(60, 94, 'parallel: k = k1 + k2', 'lbs', 'middle')}`, 'Springs in series and in parallel')
  return FIGROW(fig(a), fig(b), fig(c))
})()

const figPend = (() => {
  const px = 64, py = 14, L = 104, th = 0.55, bx = px + L * Math.sin(th), by = py + L * Math.cos(th), t = [Math.cos(th), -Math.sin(th)]
  const body = line(px - 26, py, px + 26, py, 'wall') + line(px, py, px, py + L + 6, 'dash') + line(px, py, bx, by, 'ln')
    + path(`M${px} ${py + 30}A30 30 0 0 0 ${(px + 30 * Math.sin(th)).toFixed(1)} ${(py + 30 * Math.cos(th)).toFixed(1)}`, 'ln2') + text(px + 6, py + 44, 'θ', 'lbb')
    + circle(bx, by, 7, 'fl') + arrow(bx, by + 7, bx, by + 42, 'arr') + text(bx + 4, by + 40, 'mg', 'lbr')
    + arrow(bx - 3, by - 6, bx - 3 - 26 * Math.sin(th), by - 6 - 26 * Math.cos(th), 'arr2') + text(bx - 40, by - 24, 'T', 'lbb')
    + arrow(bx - 4, by + 3, bx - 4 - 34 * t[0], by + 3 + 34 * t[1], 'arr') + text(bx - 78, by + 28, 'mg sinθ', 'lbr')
    + text(px + 12, py + 56, 'l', 'tx')
  return fig(svg(170, 132, body, 'Simple pendulum and the restoring force'), r`only the part of $mg$ along the arc pulls the bob back: $F=-mg\sin\theta\approx-mg\theta$`)
})()

const figDamp = (() => {
  const x0 = 12, x1 = 238, y = 50, f = (x) => Math.exp(-(x - x0) / 70)
  const body = line(x0, y, x1, y, 'dash') + path(fx((x) => y - 40 * f(x), x0, x1), 'thin') + path(fx((x) => y + 40 * f(x), x0, x1), 'thin')
    + path(fx((x) => y - 40 * f(x) * Math.sin((x - x0) / 7), x0, x1, 200), 'ln') + text(x1, 12, 'amplitude shrinks as e^(−bt/2m)', 'lbs', 'end') + text(x1, 96, 'time', 'lbs', 'end')
  return fig(svg(250, 100, body, 'Damped oscillation'), r`the frequency barely changes while the amplitude dies away`)
})()

const figWaves = (() => {
  const x0 = 10, x1 = 240, y = 42, lam = 100, amp = 24
  const body = line(x0, y, x1, y, 'dash') + path(fx((x) => y - amp * Math.sin(TAU * (x - x0) / lam), x0, x1), 'ln')
    + dim(x0 + lam / 4, 8, x0 + lam / 4 + lam, 8) + text(x0 + lam / 4 + lam / 2, 5, 'wavelength λ', 'lbs', 'middle')
    + dim(x0 + 1.75 * lam + 16, y, x0 + 1.75 * lam + 16, y - amp) + text(x0 + 1.75 * lam + 21, y - 8, 'A', 'lbb')
    + arrow(x0 + 8, y + 10, x0 + 8, y + 34, 'arr') + text(x0 + 14, y + 46, 'particles move up and down', 'lbs')
    + arrow(x1 - 56, y + 56, x1 - 8, y + 56, 'arr2') + text(x1 - 58, y + 59, 'wave travels', 'lbs', 'end')
  const yy = 112, n = 46, tick = Array.from({ length: n }, (_, i) => { const s = i / (n - 1), p = s - (0.1 / (TAU * 2)) * Math.sin(TAU * 2 * s) * 3.2; return line(x0 + p * (x1 - x0), yy - 9, x0 + p * (x1 - x0), yy + 9, 'thin') }).join('')
  const c1 = x0, c2 = x0 + (x1 - x0) / 2
  return fig(svg(250, 140, body + tick + text(c1 + 2, 134, 'C', 'lbb') + text(c2 - 2, 134, 'C', 'lbb') + text((c1 + c2) / 2, 134, 'R', 'lbb', 'middle') + text(x1 - 20, 134, 'R', 'lbb', 'middle'), 'Transverse and longitudinal waves'), r`top: transverse (particles move across the wave) · bottom: longitudinal, C = compression, R = rarefaction`)
})()

const figPipes = (() => {
  const env = (cx, cy, L, k, a) => path(fx((x) => cy - a * Math.sin(k * Math.PI * (x - cx) / L), cx, cx + L), 'ln') + path(fx((x) => cy + a * Math.sin(k * Math.PI * (x - cx) / L), cx, cx + L), 'ln')
  const open = line(20, 22, 160, 22, 'wall') + line(20, 62, 160, 62, 'wall') + env(20, 42, 140, 1, 15) + text(20, 15, 'open pipe, fundamental', 'lbb') + text(20, 76, 'antinode', 'lbs', 'middle') + text(160, 76, 'antinode', 'lbs', 'middle') + text(90, 46, 'node', 'lbs', 'middle') + text(176, 46, 'L = λ/2', 'lb')
  const closed = line(20, 104, 160, 104, 'wall') + line(20, 144, 160, 144, 'wall') + line(20, 100, 20, 148, 'wall') + env(20, 124, 140, 0.5, 15) + text(20, 97, 'closed pipe, fundamental', 'lbb') + text(20, 158, 'node', 'lbs', 'middle') + text(160, 158, 'antinode', 'lbs', 'middle') + text(176, 127, 'L = λ/4', 'lb')
  const corr = path('M160 22A9 20 0 0 1 160 62', 'dash') + path('M160 104A9 20 0 0 1 160 144', 'dash') + text(176, 70, 'dashed: antinode', 'lbs') + text(176, 80, 'about 0.6 r outside', 'lbs')
  return fig(svg(250, 164, open + closed + corr, 'Open and closed organ pipes in the fundamental mode'), r`end correction $e\approx0.6r$ lengthens each open end`)
})()

const figBeats = (() => {
  const x0 = 12, x1 = 238, y = 46, f1 = 10, f2 = 12, A = 20
  const sum = (x) => { const s = (x - x0) / (x1 - x0); return (Math.sin(TAU * f1 * s) + Math.sin(TAU * f2 * s)) / 2 }
  const env = (x) => Math.abs(Math.cos(Math.PI * (f2 - f1) * (x - x0) / (x1 - x0)))
  const body = line(x0, y, x1, y, 'dash') + path(fx((x) => y - 2 * A * env(x), x0, x1), 'thin') + path(fx((x) => y + 2 * A * env(x), x0, x1), 'thin')
    + path(fx((x) => y - 2 * A * sum(x), x0, x1, 400), 'ln') + text(x0 + 2, 94, 'loud', 'lbs') + text(x0 + (x1 - x0) / 4, 94, 'soft', 'lbs', 'middle') + text(x0 + (x1 - x0) / 2, 94, 'loud', 'lbs', 'middle') + text(x0 + 3 * (x1 - x0) / 4, 94, 'soft', 'lbs', 'middle') + text(x1, 94, 'loud', 'lbs', 'end')
  return fig(svg(250, 102, body, 'Beats'), r`one beat = loud to loud: the loudness swells at $|f_1-f_2|$ times a second`)
})()

const figDoppler = (() => {
  const cy = 62, sx = 168, body = [1, 2, 3, 4].map((k) => circle(sx - 10 * k, cy, 15 * k, 'thin')).join('') + dot(sx, cy, 3.4, 'pt2') + arrow(sx + 4, cy, sx + 40, cy, 'arr') + text(sx + 24, cy - 8, 'v', 'tx', 'middle')
    + dot(236, cy, 3, 'pt') + text(236, cy + 14, 'ahead', 'lbs', 'middle') + text(236, cy - 8, 'higher f', 'lbs', 'middle') + dot(14, cy, 3, 'pt') + text(14, cy + 14, 'behind', 'lbs') + text(14, cy - 8, 'lower f', 'lbs')
  return fig(svg(250, 126, body, 'Wavefronts of a moving source'), r`crests bunch up ahead of the moving source and spread out behind it`)
})()

const figModes = () => {
  const env = (cx, cy, L, k, a) => path(fx((x) => cy - a * Math.sin(k * Math.PI * (x - cx) / L), cx, cx + L), 'ln') + path(fx((x) => cy + a * Math.sin(k * Math.PI * (x - cx) / L), cx, cx + L), 'ln')
  const ys = [34, 76, 118]
  const left = ys.map((y, i) => line(12, y, 112, y, 'dash') + env(12, y, 100, i + 1, 14) + dot(12, y, 2.2) + dot(112, y, 2.2) + text(117, y + 3, ['f', '2f', '3f'][i], 'lbb')).join('')
  const right = ys.map((y, i) => line(150, y, 224, y, 'dash') + env(150, y, 74, (2 * i + 1) / 2, 14) + line(150, y - 17, 150, y + 17, 'wall') + text(229, y + 3, ['f', '3f', '5f'][i], 'lbb')).join('')
  return fig(svg(250, 136, text(12, 11, 'string fixed both ends / open pipe', 'lbs') + text(150, 11, 'closed pipe', 'lbs') + left + right, 'Standing wave modes'), r`nodes (dots) are where the two envelopes touch · closed pipe: node at the wall, antinode at the open end`)
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

// ---------------------------------------------------------------- 1
const s1 = r`${h3(1, 'Periodic motion and SHM')}
${DEF('Simple harmonic motion', r`A motion in which the acceleration is proportional to the displacement from a fixed centre and always points towards it: $a=-\omega^2x$.`)}
${C(r`<p>A motion that repeats after a fixed time is <b>periodic</b>. SHM is the most important kind, because any small vibration about a stable equilibrium is SHM. Its law $F=-kx$ gives $\ddot x=-\omega^2x$ with $\omega^2=k/m$, and the solution is a sine or cosine.</p>
<ul class="cl">
<li><b>Amplitude</b> $A$ is the largest displacement. <b>Period</b> $T=2\pi/\omega$ is the time for one full cycle; <b>frequency</b> $f=1/T$; <b>angular frequency</b> $\omega=2\pi f$ (rad/s).</li>
<li><b>Phase</b> $\omega t+\phi$ says where the particle is in its cycle. The <b>phase constant</b> $\phi$ is fixed by the starting position and the starting direction of motion.</li>
<li>Speed is greatest at the mean position and zero at the ends. Acceleration is the reverse: zero at the mean position and largest ($\omega^2A$) at the ends.</li>
</ul>`)}
${FIGROW(figGraphs, figCircle)}
${grid(2,
  WHY(r`<p>$a=-\omega^2x$ is exactly what the $x$-component of uniform circular motion obeys, because the centripetal acceleration $\omega^2A$ points to the centre. That is why the circle gives the same $x$, $v$ and $a$ as SHM.</p>`),
  box('trap', 'Trap', r`<p>The phase constant needs <b>both</b> $x(0)$ and the direction of $v(0)$. A particle at $x=A/2$ moving out and one moving in have phases of opposite sign. Sine arguments are in radians.</p>`))}
${grid(3,
  F('Displacement', r`$x=A\sin(\omega t+\phi)$`, r`or $A\cos(\omega t+\phi')$: the same motion`),
  F('Velocity', r`$v=A\omega\cos(\omega t+\phi)$<br>$v=\omega\sqrt{A^2-x^2}$`, r`$v_{max}=A\omega$ at $x=0$; $v=0$ at $x=\pm A$`),
  F('Acceleration', r`$a=-\omega^2x$<br>$a_{max}=\omega^2A$`, r`towards the mean position; $0$ at $x=0$`))}
${grid(2,
  T('Time to travel (use the reference circle)', ['Path', 'Time'], [
    [r`$0\to\frac A2$`, r`$\frac T{12}$`], [r`$0\to\frac A{\sqrt2}$`, r`$\frac T8$`], [r`$\frac A2\to A$`, r`$\frac T6$`], [r`$0\to A$`, r`$\frac T4$`]], r`from $x=A\sin\omega t$: $t=\frac1\omega\sin^{-1}\frac xA$`),
  F(r`Link between $v$, $a$ and $x$`, r`$v^2+\omega^2x^2=\omega^2A^2$`, r`the $v$–$x$ graph is an ellipse; the $a$–$x$ graph is a straight line of slope $-\omega^2$`))}`
// ---------------------------------------------------------------- 2
const s2 = r`${h3(2, 'Is it SHM? Phase and combining SHMs')}
${STEPS('How to prove a motion is SHM', [
  r`Displace the body a small distance $x$ (or angle $\theta$) from equilibrium.`,
  r`Write the net restoring force $F$ (or torque $\tau$) in terms of that displacement.`,
  r`If $F=-(\text{constant})\,x$, it is SHM and $\omega^2=\dfrac{\text{constant}}{m}$. For rotation, $\tau=-C\theta$ and $\omega^2=\dfrac CI$, so $T=2\pi\sqrt{I/C}$.`])}
${grid(2,
  F('Phase constant from the start', r`$x(0)=A\sin\phi,\ \ v(0)=A\omega\cos\phi$`, r`start at $+A$: $\phi=\frac\pi2$ · at $x=0$ going $+$: $\phi=0$ · at $x=0$ going $-$: $\phi=\pi$ · at $-A$: $\phi=\frac{3\pi}2$`),
  F(r`Two SHMs, same direction and $\omega$`, r`$A=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\delta}$`, r`$\delta$ = phase difference: $0\to A_1+A_2$ · $\pi\to|A_1-A_2|$ · $\frac\pi2\to\sqrt{A_1^2+A_2^2}$; the result is again SHM of the same $\omega$`))}
${C(r`<p><b>At right angles.</b> Two SHMs of the same $\omega$ along $x$ and $y$ trace a straight line, an ellipse or a circle, depending on the phase difference $\delta$ (these are Lissajous figures). Different $\omega$ along $x$ and $y$ give more complex closed curves.</p>`)}
${figLiss}
${grid(2,
  VS({ title: 'These are SHM', items: [r`$\sin\omega t\pm\cos\omega t=\sqrt2\sin(\omega t\pm\frac\pi4)$`, r`$A_1\sin\omega t+A_2\cos\omega t$ (one $\omega$)`, r`a pendulum or spring at small amplitude`] },
     { title: 'Periodic but not SHM', items: [r`$\sin\omega t+\sin2\omega t$, or $\cos\omega t+\cos3\omega t$ (two $\omega$'s)`, r`$\sin^3\omega t$`, r`a ball bouncing elastically on the floor`] }),
  box('key', 'Key idea', r`<p>The test is $a\propto-x$, not "it repeats". $e^{-\omega^2t^2}$ and $1+\omega t+\omega^2t^2$ are not even periodic. A sum of SHMs with one common $\omega$ is always SHM; with different $\omega$ it is not.</p>`))}`

// ---------------------------------------------------------------- 3
const s3 = r`${h3(3, 'Energy in SHM')}
${C(r`<p>The total energy of a particle in SHM never changes: it only moves between kinetic energy (largest at the mean position) and potential energy (largest at the ends). It depends on the <b>square of the amplitude</b>, not on time.</p>
<ul class="cl">
<li>$E=\tfrac12kA^2=\tfrac12m\omega^2A^2=2\pi^2mf^2A^2$. Double the amplitude and the energy becomes four times.</li>
<li>Kinetic and potential energy each repeat <b>twice</b> per oscillation: their frequency is $2f$ and their period $T/2$. Their average over a cycle is $E/2$ each.</li>
</ul>`)}
${SPLIT(figEnergy, [
  F('Kinetic energy', r`$K=\tfrac12m\omega^2(A^2-x^2)$`, r`largest, $E$, at $x=0$`),
  F('Potential energy', r`$U=\tfrac12m\omega^2x^2=\tfrac12kx^2$`, r`largest, $E$, at $x=\pm A$ (zero of $U$ at $x=0$)`),
  F('Ratio at a position', r`$\dfrac KU=\dfrac{A^2-x^2}{x^2}$`, r`$K=U$ at $x=\pm\frac A{\sqrt2}$ · $K=3U$ at $x=\pm\frac A2$`)].join(''), 96)}
${T('Energy at a glance', ['Position', 'Kinetic', 'Potential', 'Speed', 'Acceleration'], [
  [r`$x=0$`, r`$E$`, r`$0$`, r`$A\omega$`, r`$0$`],
  [r`$x=\pm A/2$`, r`$\tfrac34E$`, r`$\tfrac14E$`, r`$\tfrac{\sqrt3}2A\omega$`, r`$\tfrac12\omega^2A$`],
  [r`$x=\pm A/\sqrt2$`, r`$\tfrac12E$`, r`$\tfrac12E$`, r`$\tfrac{A\omega}{\sqrt2}$`, r`$\tfrac{\omega^2A}{\sqrt2}$`],
  [r`$x=\pm A$`, r`$0$`, r`$E$`, r`$0$`, r`$\omega^2A$`]])}
${grid(2,
  box('trap', 'Trap', r`<p>The frequency of $K$ and $U$ is <b>twice</b> that of $x$, $v$ and $a$. "Average $K$ over a cycle" is $E/2$, not $E$. Do not mix the two when asked for a frequency.</p>`),
  box('key', 'Shortcut', r`<p>Work in $x^2$: $K=\eta E$ at $x=A\sqrt{1-\eta}$, and $U=\eta E$ at $x=A\sqrt{\eta}$. "Half the energy" is at $A/\sqrt2$ (about $0.71A$).</p>`))}`

// ---------------------------------------------------------------- 4
const s4 = r`${h3(4, 'Spring–mass systems')}
${C(r`<p>A block on a spring feels $F=-kx$, so $\omega=\sqrt{k/m}$. The period depends only on $m$ and $k$: not on the amplitude, and (for a vertical spring) not on $g$, because gravity only shifts the equilibrium by $mg/k$.</p>`)}
${figSprings}
${grid(3,
  F('Spring and block', r`$T=2\pi\sqrt{\dfrac mk}$<br>$f=\dfrac1{2\pi}\sqrt{\dfrac km}$`, r`the same on a table, hung vertically or on a smooth incline`),
  F('Vertical spring', r`$kx_0=mg$<br>$T=2\pi\sqrt{\dfrac{x_0}{g}}$`, r`$x_0$ = extension at equilibrium; measure $x$ from there`),
  F('Combinations', r`parallel: $k=k_1+k_2$<br>series: $\dfrac1k=\dfrac1{k_1}+\dfrac1{k_2}$`, r`two identical springs: $k_{series}=\frac k2$, $k_{par}=2k$, so $T_{series}=2T_{par}$. A spring cut into $n$ equal parts: each part has $k'=nk$ (stiffness $\propto1/$length)`))}
${grid(3,
  F('Two masses and a spring', r`$T=2\pi\sqrt{\dfrac\mu k},\ \mu=\dfrac{m_1m_2}{m_1+m_2}$`, r`both free on a smooth surface`),
  F('Spring with its own mass', r`$T=2\pi\sqrt{\dfrac{m+m_s/3}{k}}$`, r`ideal spring: $m_s=0$`),
  F('Block on a block', r`$A_{max}=\dfrac{\mu_sg}{\omega^2}$`, r`largest amplitude before the upper block slips; $\omega^2=\dfrac{k}{M+m}$`))}
${T('Other systems that oscillate (small amplitude)', ['System', 'Time period', 'Why'], [
  ['Liquid column of length $L$ in a U-tube', r`$2\pi\sqrt{\dfrac L{2g}}$`, r`weight of a $2x$ height difference restores`],
  ['Cylinder floating with $h$ submerged', r`$2\pi\sqrt{\dfrac m{A\rho g}}=2\pi\sqrt{\dfrac hg}$`, r`extra buoyancy $A\rho g\,x$ restores`],
  ['Ball in a tunnel through the Earth', r`$2\pi\sqrt{R/g}\approx84$ min`, r`inside, $g\propto r$, so $F\propto-x$`],
  ['Dipole in a field (small angle)', r`$2\pi\sqrt{\dfrac I{pE}}$`, r`torque $-pE\theta$`]])}
${grid(2,
  box('trap', 'Trap', r`<p>Series or parallel depends on what is <b>common</b>: the same extension (both ends tied together) is parallel; the same force (end to end) is series. Read the figure, not the wording.</p>`),
  QC(r`A spring–block system has period $T$. The mass is quadrupled. New period?`, r`$2T$, because $T\propto\sqrt m$.`))}`

// ---------------------------------------------------------------- 5
const s5 = r`${h3(5, 'Pendulums')}
${C(r`<p>For small angles (below about $10^\circ$) the restoring torque on a pendulum is proportional to its angle, so it swings in SHM. A simple pendulum's period does not depend on the bob's mass or on the amplitude; it depends on the length and on the <b>effective</b> gravity.</p>`)}
${SPLIT(figPend, DERIVE('Period of a simple pendulum', [
  [r`$\tau=-mgl\sin\theta\approx-mgl\,\theta$`, r`small angle: $\sin\theta\approx\theta$`],
  [r`$I\ddot\theta=-mgl\,\theta$, with $I=ml^2$`, 'torque equation about the pivot'],
  [r`$\omega^2=\dfrac gl$, so $T=2\pi\sqrt{\dfrac lg}$`, 'the mass cancels']], true), 78)}
${grid(3,
  F('Simple pendulum', r`$T=2\pi\sqrt{\dfrac lg}$`, r`seconds pendulum: $T=2$ s, $l\approx0.99$ m`),
  F('Physical pendulum', r`$T=2\pi\sqrt{\dfrac I{mgd}}$<br>$l_{eq}=\dfrac I{md}$`, r`$I$ about the pivot; $d$ = pivot to centre of mass`),
  F('Length comparable to $R$', r`$T=2\pi\sqrt{\dfrac1{g\left(\frac1l+\frac1R\right)}}$`, r`$l\to\infty$: $T=2\pi\sqrt{R/g}\approx84$ min`))}
${T('Effective gravity for a pendulum', ['Situation', r`$g_{eff}$`, 'Effect on $T$'], [
  ['Lift accelerating up (or slowing while going down) at $a$', r`$g+a$`, 'shorter'],
  ['Lift accelerating down at $a$', r`$g-a$`, 'longer; free fall: no oscillation'],
  ['Horizontal acceleration $a$ (train, car)', r`$\sqrt{g^2+a^2}$`, r`equilibrium tilts, $\tan\theta=a/g$`],
  [r`Bob in a liquid ($\rho_l$ liquid, $\rho_b$ bob, no drag)`, r`$g\left(1-\dfrac{\rho_l}{\rho_b}\right)$`, 'longer'],
  [r`Charged bob in a field $E$, charge $q$`, r`$g\pm\dfrac{qE}{m}$`, 'sign from the direction of the force']], r`Find $g_{eff}$ first, then $T'=T\sqrt{g/g_{eff}}$.`)}
${grid(3,
  F('Common bodies about a pivot', r`rod, end: $2\pi\sqrt{\dfrac{2L}{3g}}$<br>ring, rim: $2\pi\sqrt{\dfrac{2R}g}$<br>disc, rim: $2\pi\sqrt{\dfrac{3R}{2g}}$`, r`from $I=\frac13mL^2,\ 2mR^2,\ \frac32mR^2$ and $d=\frac L2,\ R,\ R$`),
  F('Small changes', r`$\dfrac{\Delta T}T=\dfrac12\dfrac{\Delta l}l-\dfrac12\dfrac{\Delta g}g$`, r`heated by $\Delta\theta$: $\dfrac{\Delta T}{T}=\dfrac12\alpha\Delta\theta$ (slower)`),
  F('Clock gaining or losing', r`lost per day $=\dfrac{\Delta T}{T}\times86400$ s`, r`at height $h\ll R$: $\frac{\Delta T}T=\frac hR$ · at depth $d$: $\frac d{2R}$`))}
${grid(2,
  WHY(r`<p>The pull is $mg\sin\theta$ and the inertia is $ml$: both carry $m$, so it cancels. A heavier bob is pulled harder but is harder to move.</p>`),
  box('key', 'Shortcut', r`<p>Liquid pendulum: $T'=T/\sqrt{1-\rho_l/\rho_b}$. With $\rho_l=\rho_b/16$, $T'=\dfrac{4}{\sqrt{15}}T$. Torsion pendulum: $T=2\pi\sqrt{I/C}$, with no $g$ at all.</p>`))}`

// ---------------------------------------------------------------- 6
const s6 = r`${h3(6, 'Damped and forced oscillations')}
${NOTE(r`<p>Not in every recalled syllabus list, but it appears in older papers and coaching material. Learn the exponential decay and the resonance condition; skip the algebra of the forced amplitude.</p>`)}
${C(r`<p>Real oscillators lose energy to friction or drag. With a drag force $-bv$ the amplitude dies away exponentially while the oscillation continues at a slightly lower frequency. If a periodic driving force acts, the system settles to oscillate at the <b>driver's</b> frequency, and the amplitude is largest when that frequency matches the natural frequency: <b>resonance</b>.</p>`)}
${SPLIT(figDamp, [
  F('Damped oscillation', r`$x=A_0e^{-bt/2m}\sin(\omega't+\phi)$`, r`$\omega'=\sqrt{\dfrac km-\dfrac{b^2}{4m^2}}$, a little below $\omega_0$`),
  F('Amplitude and energy', r`$A=A_0e^{-bt/2m}$ · $E=E_0e^{-bt/m}$`, r`$E\propto A^2$, so energy falls twice as fast`),
  F('Forced and resonance', r`resonance at $\omega_d\approx\omega_0$`, r`sharper and taller for less damping`)].join(''), 96)}
${box('key', 'How it is asked', r`<p>"Amplitude falls to half in $n$ oscillations; how long to fall to $1/N$?" Count halvings: $t=\tau\log_2N$ where $\tau$ is the time for one halving. No need to find $b$.</p>`)}`

// ---------------------------------------------------------------- 7
const s7 = r`${h3(7, 'Wave motion and the progressive wave')}
${DEF('Wave', r`A disturbance that travels through a medium (or space) carrying energy and momentum without carrying the medium itself.`)}
${VS({ title: 'Transverse wave', items: ['particles move across the direction of travel', 'crests and troughs; string, light, ripples', 'needs a medium that resists shear (solids) or surface tension'] },
     { title: 'Longitudinal wave', items: ['particles move along the direction of travel', 'compressions and rarefactions; sound in any medium', 'needs a medium with volume elasticity (gas, liquid, solid)'] })}
${SPLIT(figWaves, C(r`<ul class="cl">
<li>The <b>medium</b> sets the speed; the <b>source</b> sets the frequency. In a new medium $f$ is unchanged and $\lambda=v/f$ changes.</li>
<li>For $y=A\sin(kx-\omega t)$ the wave moves towards $+x$; for $y=A\sin(kx+\omega t)$, towards $-x$.</li>
<li>Each particle does SHM with the wave's $\omega$, lagging by $kx$ at position $x$.</li>
<li>Points a wavelength $\lambda$ apart move together; points $\lambda/2$ apart are exactly opposite.</li>
</ul>`), 96)}
${grid(3,
  F('Progressive wave', r`$y=A\sin(kx-\omega t+\phi)$<br>$k=\dfrac{2\pi}\lambda,\ \omega=2\pi f$`, r`$v=\dfrac\omega k=f\lambda$; the minus sign gives travel in $+x$`),
  F('Particle motion', r`$v_p=\dfrac{\partial y}{\partial t}=-A\omega\cos(kx-\omega t)$<br>$v_p=-v\dfrac{\partial y}{\partial x}$`, r`$v_{p,max}=A\omega$ (not $v$); $a_p=-\omega^2y$`),
  F('Phase and path difference', r`$\Delta\phi=\dfrac{2\pi}\lambda\Delta x=\omega\Delta t$`, r`$\Delta x=\lambda\Leftrightarrow\Delta\phi=2\pi$`))}`

// ---------------------------------------------------------------- 8
const s8 = r`${T('Speed of waves in different media', ['Medium', 'Wave speed', 'Notes'], [
  ['Stretched string', r`$v=\sqrt{T/\mu}$`, r`tension $T$, mass per unit length $\mu$`],
  ['Gas (Laplace)', r`$v=\sqrt{\dfrac{\gamma P}\rho}=\sqrt{\dfrac{\gamma RT}M}$`, r`adiabatic, not isothermal; $v\propto\sqrt T$; at fixed $T$ pressure does not matter`],
  ['Liquid', r`$v=\sqrt{B/\rho}$`, r`$B$ = bulk modulus`],
  ['Solid rod', r`$v=\sqrt{Y/\rho}$`, r`$Y$ = Young's modulus`],
  ['Air near room temperature', r`$v\approx331+0.61\,t$ m/s`, r`$t$ in $^\circ$C; about $340$ m/s at $15$–$20^\circ$C`]])}
${grid(3,
  F('Power on a string', r`$P=\tfrac12\mu\omega^2A^2v$`, r`energy per unit length $\tfrac12\mu\omega^2A^2$`),
  F('Intensity of sound', r`$I=2\pi^2f^2A^2\rho v$`, r`$I\propto A^2f^2$; point source: $I\propto\dfrac1{r^2}$, amplitude $\propto\dfrac1r$`),
  F('Sound level', r`$\beta=10\log_{10}\dfrac I{I_0}$ dB`, r`$I_0=10^{-12}$ W/m$^2$; ten times the intensity adds $10$ dB`))}
${grid(2,
  box('key', 'How it is asked', r`<p>Given $y=a\sin(bx-ct)$: read $A=a$, $k=b$, $\omega=c$, then $v=c/b$, $\lambda=2\pi/b$, direction from the sign, and the largest particle speed $ac$. Or: change the tension or the medium and ask how $v$ or $\lambda$ changes.</p>`),
  box('trap', 'Trap', r`<p>Wave speed $v$ and particle speed $v_p$ are different things. Sound speed in a gas does not depend on pressure by itself: $P/\rho$ is fixed once $T$ is fixed. Intensity goes as amplitude <b>squared</b>.</p>`))}

${h3(8, 'Superposition, reflection and standing waves')}
${C(r`<p>When waves meet, their displacements simply add (<b>superposition</b>). A wave and its own reflection travel in opposite directions and make a <b>standing wave</b>: a fixed pattern of <b>nodes</b> (never move) and <b>antinodes</b> (swing most), with no net flow of energy.</p>
<ul class="cl">
<li>A <b>fixed end</b> reflects the wave upside down (phase change $\pi$), and is a node. A <b>free end</b> reflects without a phase change, and is an antinode.</li>
<li>Node to node (or antinode to antinode) is $\lambda/2$; node to the next antinode is $\lambda/4$. Between two nodes all points move together; across a node the motion flips.</li>
</ul>`)}
${SPLIT(figModes(), [
  F('String fixed at both ends', r`$f_n=\dfrac{nv}{2L}=\dfrac n{2L}\sqrt{\dfrac T\mu}$`, r`$\lambda_n=\frac{2L}n$; the $n$th harmonic has $n$ loops, $n+1$ nodes`),
  F('Fixed at one end only', r`$f=\dfrac{(2n-1)v}{4L}$`, r`odd harmonics only: $f,\,3f,\,5f$`),
  F('Laws of a vibrating string', r`$f\propto\dfrac1L,\ \ f\propto\sqrt T,\ \ f\propto\dfrac1{\sqrt\mu}$`, r`$\mu=\pi r^2\rho$, so $f\propto\frac1{r\sqrt\rho}$`)].join(''), 96)}
${DERIVE('Standing wave from two opposite waves', [
  [r`$y_1=A\sin(kx-\omega t),\ \ y_2=A\sin(kx+\omega t)$`, 'incident and reflected wave'],
  [r`$y=y_1+y_2=2A\sin kx\cos\omega t$`, r`$\sin P+\sin Q=2\sin\frac{P+Q}2\cos\frac{P-Q}2$`],
  [r`nodes: $x=\dfrac{n\lambda}2$ (where $\sin kx=0$)`, r`amplitude at $x$ is $2A|\sin kx|$`],
  [r`antinodes: $x=\dfrac{(2n+1)\lambda}4$`, r`largest swing, amplitude $2A$`]])}
${grid(3,
  F('Superposition', r`$A_R=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\delta}$`, r`constructive: $\Delta x=n\lambda$ · destructive: $\Delta x=(n+\frac12)\lambda$`),
  F('Intensity ratio', r`$\dfrac{I_{max}}{I_{min}}=\left(\dfrac{A_1+A_2}{A_1-A_2}\right)^2$`, r`$I\propto A^2$; equal sources: $4I_0$ and $0$`),
  F('Harmonic names', r`1st harmonic $=$ fundamental<br>2nd harmonic $=$ 1st overtone`, r`closed pipe: 3rd harmonic is the 1st overtone`))}
${grid(2,
  box('key', 'Method', r`<p>Given the standing-wave equation, read $k$ from $\sin kx$, then $L=\dfrac{n\pi}{k}$ for a string fixed at both ends in its $n$th harmonic. Nodes are where $\sin kx=0$.</p>`),
  WHY(r`<p>A fixed end cannot move, so the reflected wave must cancel the incident one there: an inverted pulse, phase change $\pi$. A free end returns it upright.</p>`))}`

// ---------------------------------------------------------------- 9
const s9 = r`${h3(9, 'Sound and organ pipes')}
${C(r`<p>Sound is a longitudinal pressure wave. In a pipe the air column vibrates in standing waves. At a <b>closed</b> end the air cannot move: a displacement node (and a pressure antinode). At an <b>open</b> end the air moves freely: a displacement antinode (and a pressure node).</p>
<ul class="cl">
<li>An <b>open pipe</b> has antinodes at both ends, so it carries every harmonic $f,2f,3f,\dots$. A <b>closed pipe</b> has a node at one end and an antinode at the other, so only <b>odd</b> harmonics $f,3f,5f,\dots$, and its fundamental is half that of an open pipe of the same length.</li>
<li>The antinode sits a little <b>outside</b> an open end, so the pipe behaves as slightly longer: the <b>end correction</b> $e\approx0.6r$, with $r$ the radius.</li>
</ul>`)}
${SPLIT(figPipes, [
  F('Open pipe', r`$f_n=\dfrac{nv}{2L}$ ($n=1,2,3,\dots$)`, r`with end correction use $L+2e$`),
  F('Closed pipe', r`$f_n=\dfrac{(2n-1)\,v}{4L}$`, r`with end correction use $L+e$; odd harmonics only`),
  F('Same length', r`$f_{closed}=\tfrac12f_{open}$`, r`closed $1:3:5$; open $1:2:3$`)].join(''), 96)}
${grid(2,
  F('Resonance tube (closed, water level lowered)', r`$l_1+e=\dfrac\lambda4,\ \ l_2+e=\dfrac{3\lambda}4$`, r`$\lambda=2(l_2-l_1)$ · $v=2f(l_2-l_1)$ · $e=\dfrac{l_2-3l_1}{2}$. The <b>difference</b> removes the end correction`),
  F('Warm pipe or different gas', r`$\dfrac{f'}f=\dfrac{v'}v=\sqrt{\dfrac{T'}T}$`, r`kelvin; for another gas $v\propto\sqrt{\gamma/M}$`))}
${QC(r`An open pipe has fundamental $300$ Hz. One end is closed. New fundamental, next harmonic?`, r`$150$ Hz, then $450$ Hz.`)}`

// ---------------------------------------------------------------- 10
const s10 = r`${h3(10, 'Beats and the Doppler effect')}
${NOTE(r`<p>Doppler effect is not in every recalled syllabus list; it is included because it pairs with sound questions in older papers.</p>`)}
${DEF('Beat', r`The rise and fall of loudness when two sounds of nearly equal frequency are heard together. The beat frequency is $|f_1-f_2|$.`)}
${SPLIT(figBeats, [
  F('Beats', r`$f_{beat}=|f_1-f_2|$`, r`beat period $=\dfrac1{f_{beat}}$; about 10 per second is the most a listener can count`),
  F('Resultant of two close tones', r`$y=2A\cos(\pi\Delta f\,t)\sin(2\pi f_{av}t)$`, r`loudness follows the slow cosine envelope`)].join(''), 96)}
${grid(2,
  PTS('Which fork is higher?', [r`wax on a fork <b>lowers</b> its frequency; filing it <b>raises</b> it`, r`if beats decrease after waxing the unknown fork, it was the higher one`, r`a known fork $f_0$ and $n$ beats: the unknown is $f_0\pm n$`]),
  box('trap', 'Trap', r`<p>Beat frequency is the <b>difference</b>, never the sum. Counting loud-to-loud is one beat, not two.</p>`))}
${C(r`<p><b>Doppler effect.</b> A moving source changes the wavelength in the medium, and a moving observer meets crests at a different rate. The speed of sound is set by the medium and does not change.</p>`)}
${SPLIT(figDoppler, DERIVE('Moving source, observer at rest', [
  [r`crest spacing ahead: $\lambda'=\dfrac{v-v_s}{f}$`, r`the source moves $v_s/f$ between two crests`],
  [r`$f'=\dfrac{v}{\lambda'}=f\,\dfrac{v}{v-v_s}$`, r`crests travel at $v$ to the observer`]], true), 78)}
${grid(3,
  F('Doppler (sound)', r`$f'=f\,\dfrac{v-v_o}{v-v_s}$`, r`direction <b>source to observer</b> is positive; $v_o,v_s$ signed along it`),
  F('With wind $w$', r`$f'=f\,\dfrac{v+w-v_o}{v+w-v_s}$`, r`$w$ along source to observer`),
  F('Reflection from a moving wall', r`$f''=f\,\dfrac{v+u}{v-u}$`, r`wall moving toward the source at $u$: it is first an observer, then a source`))}
${grid(2,
  box('trap', 'Trap', r`<p>Always check the sign: the pitch must <b>rise</b> when source and observer approach. The shift is not symmetric: approaching changes $f$ more than receding at the same speed.</p>`),
  QC(r`A $1000$ Hz source passes you at $20$ m/s ($v=340$ m/s). Pitch before and after?`, r`$1062.5$ Hz approaching, $944.4$ Hz receding.`))}`

// ---------------------------------------------------------------- 11
const s11 = r`${h3(11, 'Worked examples')}
${grid(2,
  ex('Speed at a displacement', r`<p>SHM with amplitude $4$ cm and period $2$ s. Speed at $x=2$ cm?</p>`, r`$\omega=\pi$ rad/s; $v=\pi\sqrt{4^2-2^2}=2\sqrt3\,\pi\approx10.9$ cm/s`),
  ex('Cut spring', r`<p>A spring of $k=200$ N/m is cut into 4 equal parts. A $0.5$ kg block hangs on one. Find $T$.</p>`, r`$k'=800$ N/m; $T=2\pi\sqrt{0.5/800}=\dfrac\pi{20}\approx0.157$ s`),
  ex('Pendulum in a lift', r`<p>A lift accelerates upward at $g/3$. By what factor does a pendulum's period change?</p>`, r`$g_{eff}=\dfrac{4g}3$; $T'=T\sqrt{\dfrac34}=\dfrac{\sqrt3}2\,T$`),
  ex('Pendulum in a liquid', r`<p>A bob of density $\rho$ swings in a liquid of density $\rho/16$. The period in air is $T$. Find it in the liquid (no drag).</p>`, r`$g_{eff}=g\left(1-\dfrac1{16}\right)=\dfrac{15g}{16}$; $T'=\dfrac{4}{\sqrt{15}}T$`),
  ex('Damped oscillator', r`<p>Frequency $5$ Hz; amplitude halves every $10$ oscillations. Time to fall to $\frac1{1000}$ of the original?</p>`, r`halving time $=2$ s; $2^n=1000\Rightarrow n\approx10$, so $t\approx20$ s`),
  ex('String harmonic', r`<p>$y=0.3\sin(0.157x)\cos(200\pi t)$ ($x$ in cm), string fixed at both ends, 4th harmonic. Length?</p>`, r`$k=0.157$ cm$^{-1}$, $\lambda=40$ cm; $L=4\cdot\dfrac\lambda2=80$ cm`),
  ex('Organ pipes', r`<p>A closed pipe has fundamental $100$ Hz ($v=340$ m/s). Its length, and the fundamental of an open pipe of that length?</p>`, r`$L=\dfrac v{4f}=0.85$ m; open: $\dfrac v{2L}=200$ Hz`),
  ex('Doppler', r`<p>A $1000$ Hz source moves toward a stationary listener at $20$ m/s ($v=340$ m/s). Frequency heard?</p>`, r`$f'=\dfrac{1000\times340}{340-20}=1062.5$ Hz`))}`

// ---------------------------------------------------------------- 12
const s12 = r`${h3(12, 'Last-minute checklist')}
${grid(2,
  box('trap', 'Slips that cost marks', r`<p>Length in <b>cm</b> inside $2\pi\sqrt{l/g}$. Angles in <b>degrees</b> inside a sine. Using $\omega$ where $f$ is needed (a factor $2\pi$). Two passes through the mean position make <b>one</b> period, not two.</p>`),
  box('key', 'Before you answer', r`<p>Ask: is it SHM (is $a\propto-x$)? Which quantity oscillates at $f$, which at $2f$? Is $g$ or $k$ effective? Does the Doppler pitch rise when they approach?</p>`))}
<ul class="check">
  <li>SHM test: $a\propto-x$ (or torque $\propto-\theta$). Read $\omega^2$ from the constant.</li>
  <li>$E=\tfrac12m\omega^2A^2$; $K$ and $U$ oscillate at $2f$; $K=U$ at $x=A/\sqrt2$.</li>
  <li>Spring: $T=2\pi\sqrt{m/k}$; series adds $1/k$, parallel adds $k$; a shorter piece is stiffer.</li>
  <li>Pendulum: $T=2\pi\sqrt{l/g_{eff}}$, independent of mass; physical pendulum $2\pi\sqrt{I/mgd}$.</li>
  <li>Wave: $v=f\lambda=\omega/k$; string $\sqrt{T/\mu}$; sound $\sqrt{\gamma P/\rho}$ with $v\propto\sqrt T$.</li>
  <li>String and open pipe $f_n=nv/2L$; closed pipe odd harmonics $(2n-1)v/4L$; beats $|f_1-f_2|$.</li>
</ul>
{{CTA}}`

// ---------------------------------------------------------------- pages: measured and packed automatically (tools/notes/autopage.mjs)
export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}${s9}${s10}${s11}${s12}`, { title: 'Oscillations & Waves', meta })
