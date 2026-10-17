// JEE Main Physics, Electromagnetic induction and alternating current: ready-to-embed figures for the cheat sheet.
// Each export is a finished figure card: fig(svg(W, H, ...), caption). Names ending _s are drawn 58 mm wide (viewBox 120), others 90 mm (viewBox 250).
// Physics: Lenz's law and F = qv x B for the signs; phasors and waveforms use I along the reference axis (V_R in phase, V_L leads I by 90 deg, V_C lags I by 90 deg).
import { arrow, circle, dim, dot, fig, fx, line, path, pts, svg, text } from '../../figlib.mjs'

const r = String.raw
const PI = Math.PI
const sub = (base, s) => `${base}<tspan dy="2.2" font-size="6.5">${s}</tspan><tspan dy="-2.2"></tspan>`
// Two-part "into the page" marker: a small circle with a cross (B into the page).
const into = (x, y, s = 3.2) => circle(x, y, 4.4, 'thin') + path(`M${x - s} ${y}L${x + s} ${y}M${x} ${y - s}L${x} ${y + s}`, 'thin')

// ---------------------------------------------------------------- Faraday: flux increasing into the page
export const faradayLoop_s = (() => {
  const grid = [[12, 8], [36, 8], [60, 8], [84, 8], [108, 8], [12, 34], [108, 34], [12, 60], [108, 60], [12, 86], [36, 86], [60, 86], [84, 86], [108, 86], [48, 38], [68, 38], [48, 58], [68, 58]]
  const body = grid.map(([x, y]) => into(x, y)).join('')
    + path('M28 18H88V78H28Z', 'ln')
    + arrow(65, 18, 51, 18, 'arr') + arrow(28, 41, 28, 55, 'arr') + arrow(51, 78, 65, 78, 'arr') + arrow(88, 55, 88, 41, 'arr')
    + text(60, 100, 'B increasing', 'lbb', 'middle')
  return fig(svg(120, 104, body, 'Square loop in an increasing magnetic field into the page, induced current anticlockwise'), r`$B$ rises into the page, so the induced current runs anticlockwise and its field points out of the page (Lenz)`)
})()

// ---------------------------------------------------------------- Motional emf: rod on rails
export const motionalEMF = (() => {
  const body = path('M40 30H230', 'ln') + path('M40 100H230', 'ln')
    + line(40, 30, 40, 52, 'ln') + line(40, 78, 40, 100, 'ln') + rectR(35, 52)
    + text(28, 68, 'R', 'lbb', 'end')
    + line(140, 30, 140, 100, 'ln2')
    + dim(222, 30, 222, 100) + text(229, 68, 'l', 'lb')
    + arrow(152, 66, 186, 66, 'arr2') + text(192, 70, 'v', 'lbb')
    + arrow(140, 92, 140, 76, 'arr') + text(146, 88, 'I', 'lbr')
    + arrow(136, 50, 112, 50, 'arr2') + text(124, 44, 'F', 'lbb', 'middle')
    + arrow(110, 30, 88, 30, 'arr') + arrow(88, 100, 110, 100, 'arr') + arrow(40, 36, 40, 46, 'arr')
    + into(64, 46) + into(86, 46) + into(166, 46) + into(190, 46) + into(64, 84) + into(86, 84) + into(166, 84) + into(190, 84)
    + text(75, 68, 'B', 'lbb', 'middle')
    + text(125, 124, 'ε = Blv', 'lbb', 'middle')
  return fig(svg(250, 130, body, 'Rod sliding right on rails joined by a resistor, B into the page, induced current and braking force'), r`Positive charges in the rod feel $q\vec v\times\vec B$ upward, so $I$ runs up the rod; the force $I\vec l\times\vec B$ on the rod opposes $v$`)
})()
// Resistor box on the left wire (a rect with the wire passing behind it).
function rectR(x, y) { return `<rect x="${x}" y="${y}" width="10" height="26" class="fl"/>` }

// ---------------------------------------------------------------- LCR phasor diagram
export const lcrPhasor = (() => {
  const O = [40, 80], A = [160, 80], B = [160, 30], D = [160, 100], E = [160, 50]
  const R0 = 22, a0 = 0, aP = -Math.atan2(30, 120)
  const arcX = O[0] + R0 * Math.cos(a0), arcY = O[1] + R0 * Math.sin(a0)
  const arcE = [O[0] + R0 * Math.cos(aP), O[1] + R0 * Math.sin(aP)]
  // Impedance triangle: R along the bottom, X_L - X_C upward, Z the hypotenuse.
  const P0 = [30, 140], P1 = [100, 140], P2 = [100, 122]
  const body = line(30, 80, 184, 80, 'dash') + dot(O[0], O[1], 2.4, 'pt')
    + arrow(O[0], O[1], A[0], A[1], 'arr2') + text(100, 94, sub('V', 'R') + ' = IR', 'lb', 'middle')
    + arrow(A[0], A[1], B[0], B[1], 'ln2') + text(168, 34, sub('V', 'L') + ' = IX', 'lb')
    + arrow(A[0], A[1], D[0], D[1], 'ln2') + text(168, 106, sub('V', 'C') + ' = IX', 'lb')
    + line(A[0], A[1], E[0], E[1], 'dash') + text(168, 60, sub('V', 'L') + ' − ' + sub('V', 'C'), 'lb')
    + arrow(O[0], O[1], E[0], E[1], 'arr') + dot(E[0], E[1], 2.4, 'pt2') + text(96, 58, 'V', 'lbb', 'middle')
    + path(`M${arcX.toFixed(1)} ${arcY.toFixed(1)}A${R0} ${R0} 0 0 0 ${arcE[0].toFixed(1)} ${arcE[1].toFixed(1)}`, 'thin') + text(68, 68, 'φ', 'lbb')
    + text(184, 84, 'I', 'lbb')
    + path(pts([P0, P1, P2, P0]), 'ln') + text(56, 130, 'Z', 'lbb', 'end')
    + text(70, 153, 'R', 'lb', 'middle') + text(106, 133, sub('X', 'L') + ' − ' + sub('X', 'C'), 'lb')
    + text(124, 150, 'Z² = R² + (X' + '<tspan dy="2.2" font-size="6.5">L</tspan><tspan dy="-2.2"></tspan>' + ' − X<tspan dy="2.2" font-size="6.5">C</tspan><tspan dy="-2.2"></tspan>)²', 'lbs')
  return fig(svg(250, 158, body, 'Phasor diagram of a series LCR circuit with its impedance triangle'), r`$V_L$ leads $I$ by $90^\circ$ and $V_C$ lags it; the net reactive $V_L-V_C$ sets $\tan\varphi=(X_L-X_C)/R$`)
})()

// ---------------------------------------------------------------- AC waveforms, one cycle pattern, three elements
export const acWaves = (() => {
  const th = (x) => (4 * PI * (x - 24)) / 156
  const panel = (c, name, phase, fI, lab) => {
    const V = path(fx((x) => c - 13 * Math.sin(th(x)), 24, 180, 120), 'ln')
    const I = path(fx((x) => c - 9 * fI(th(x)), 24, 180, 120), 'ln2')
    return line(24, c, 180, c, 'thin') + V + I + text(24, c - 20, name, 'lb')
      + text(19, c - 6, 'V', 'lbb', 'end') + text(19, c + 8, 'I', 'lbr', 'end') + text(188, c + 3, phase, 'lbs')
  }
  const body = panel(30, 'resistor', 'in phase', (t) => Math.sin(t))
    + panel(80, 'inductor', 'I lags 90°', (t) => Math.sin(t - PI / 2))
    + panel(130, 'capacitor', 'I leads 90°', (t) => Math.sin(t + PI / 2))
    + line(24, 150, 180, 150, 'thin') + text(184, 154, 'ωt', 'lbb')
  return fig(svg(250, 158, body, 'Voltage and current waveforms for a resistor, an inductor and a capacitor'), r`Same time axis: $I$ in phase with $V$ for $R$, lagging by $90^\circ$ for $L$ and leading by $90^\circ$ for $C$`)
})()

// ---------------------------------------------------------------- Resonance curves
export const resonanceCurve = (() => {
  // Units L = 1, ω0 = 1, V = 1: I(u) = (1/R) / sqrt(1 + ((u - 1/u)/R)^2), u = ω/ω0; y = 125 - 20 I.
  const u = (x) => 0.5 + (x - 30) / 200
  const I = (x, R) => { const uu = u(x); return (1 / R) / Math.sqrt(1 + ((uu - 1 / uu) / R) ** 2) }
  const Y = (x, R) => 125 - 20 * I(x, R)
  const half = 5 / Math.SQRT2, yh = 125 - 20 * half, uLo = 0.9045, uHi = 1.1055
  const xLo = 30 + (uLo - 0.5) * 200, xHi = 30 + (uHi - 0.5) * 200
  const body = line(24, 10, 24, 125, 'wall') + line(24, 125, 240, 125, 'wall')
    + line(130, 10, 130, 125, 'dash')
    + path(fx((x) => Y(x, 0.2), 30, 230, 160), 'ln2') + path(fx((x) => Y(x, 0.6), 30, 230, 160), 'ln')
    + line(30, yh, xLo, yh, 'dash') + dot(xLo, yh) + dot(xHi, yh) + dim(xLo, yh, xHi, yh)
    + text(131, 48, 'Δω', 'lbb', 'middle') + text(34, 50, 'I' + '<tspan dy="2.2" font-size="6.5">max</tspan><tspan dy="-2.2"></tspan>' + '/√2', 'lbs')
    + text(146, 18, 'small R', 'lbb') + text(176, 114, 'large R', 'lb')
    + text(130, 136, 'ω₀', 'lbb', 'middle') + text(236, 136, 'ω', 'lbb', 'end') + text(18, 14, 'I', 'lbb', 'middle')
  return fig(svg(250, 140, body, 'Current against angular frequency for two values of R'), r`A small $R$ gives a tall, sharp peak at $\omega_0$; the half-power width is $\Delta\omega=R/L$`)
})()

// ---------------------------------------------------------------- Transformer (narrow, _s)
export const transformer_s = (() => {
  const coil = (x0, x1, y0, y1, n) => Array.from({ length: n }, (_, i) => { const y = y0 + ((y1 - y0) * (i + 0.5)) / n; return line(x0, y, x1, y, 'ln2') }).join('')
  const body = path('M34 22H86V94H34Z', 'wall') + path('M46 34H74V82H46Z', 'wall')
    + coil(28, 52, 38, 78, 9) + coil(68, 92, 38, 78, 9)
    + line(40, 28, 40, 88, 'thin') + line(80, 28, 80, 88, 'thin')
    + arrow(50, 28, 70, 28, 'arr2') + text(60, 18, 'Φ', 'lbb', 'middle')
    + text(24, 58, sub('N', 'p'), 'lb', 'end') + text(24, 70, sub('V', 'p'), 'lbb', 'end')
    + text(96, 58, sub('N', 's'), 'lb') + text(96, 70, sub('V', 's'), 'lbb')
    + text(60, 108, sub('V', 's') + '/' + sub('V', 'p') + ' = ' + sub('N', 's') + '/' + sub('N', 'p'), 'lb', 'middle')
    + text(60, 120, 'step-up if N' + '<tspan dy="2.2" font-size="6.5">s</tspan><tspan dy="-2.2"></tspan>' + ' > N' + '<tspan dy="2.2" font-size="6.5">p</tspan><tspan dy="-2.2"></tspan>', 'lbs', 'middle')
  return fig(svg(120, 124, body, 'Iron-core transformer with primary and secondary coils'), r`An alternating flux $\Phi$ in the core links both coils, so each turn gives the same emf: $V_s/V_p=N_s/N_p$ (ideal)`)
})()

// ---------------------------------------------------------------- LR growth and decay
export const lrGrowth = (() => {
  // t in units of tau = L/R; 40 px per tau; I0 at y = 30, zero at y = 120.
  const X = (t) => 30 + 40 * t, Y = (f) => 120 - 90 * f
  const growth = fx((x) => Y(1 - Math.exp(-(x - 30) / 40)), 30, 230, 120)
  const decay = fx((x) => Y(Math.exp(-(x - 30) / 40)), 30, 230, 120)
  const body = line(30, 12, 30, 120, 'wall') + line(30, 120, 236, 120, 'wall')
    + line(X(1), 30, X(1), 120, 'dash')
    + line(30, Y(0.632), X(1), Y(0.632), 'dash') + dot(X(1), Y(0.632))
    + line(30, Y(0.368), X(1), Y(0.368), 'dash') + dot(X(1), Y(0.368))
    + path(growth, 'ln2') + path(decay, 'ln')
    + text(76, 74, '63%', 'lbb') + text(66, 100, '37%', 'lbb', 'end')
    + text(150, 60, 'growth', 'lb') + text(176, 106, 'decay', 'lb')
    + text(24, 33, 'I₀', 'lbb', 'end') + text(30, 10, 'I', 'lbb', 'middle')
    + text(236, 136, 't', 'lbb', 'end') + text(X(1), 140, 'τ = L/R', 'lbb', 'middle')
  return fig(svg(250, 150, body, 'Growth and decay of current in an LR circuit'), r`After one time constant $\tau=L/R$ the current has grown to $0.63\,I_0$ or decayed to $0.37\,I_0$`)
})()
