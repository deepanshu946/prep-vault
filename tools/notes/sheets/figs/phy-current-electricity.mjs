// JEE Main Physics, Current Electricity: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, arrowhead, circle, dim, dot, fig, fx, line, path, pts, rect, svg, text } from '../../figlib.mjs'

const r = String.raw

// Arc of radius r around (cx,cy) from angle a0 to a1 (degrees, screen coordinates), with an arrowhead at the end.
const arc = (cx, cy, rad, a0, a1) => {
  const n = 24, P = []
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180
    P.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)])
  }
  const e = (a1 * Math.PI) / 180, s = a1 > a0 ? 1 : -1
  const ang = Math.atan2(s * Math.cos(e), -s * Math.sin(e))
  return path(pts(P), 'fline') + arrowhead(P[n][0], P[n][1], ang, 'ahd2', 4)
}

// 1. Drift of electrons in a conductor (120 wide)
export const drift_s = fig(svg(120, 100,
  arrow(16, 12, 104, 12, 'arr2') + text(60, 7, 'E', 'tx', 'middle')
  + rect(20, 22, 80, 50, 'fl')
  + [[44, 36], [68, 36], [92, 36], [44, 58], [68, 58], [92, 58]]
    .map(([x, y]) => dot(x, y, 2.6, 'pt2') + arrow(x - 3, y, x - 11, y, 'arr2', 3)).join('')
  + text(56, 50, 'e⁻', 'lb', 'middle')
  + arrow(20, 86, 100, 86, 'arr') + text(60, 98, 'I (conventional)', 'lbr', 'middle'),
  'Electrons drift against the field; conventional current flows with it'),
  r`free electrons drift left, against $E$; the conventional current $I$ runs right, with $E$`)

// 2. V-I graphs on one axis pair (I on x, V on y)
export const viGraphs = fig(svg(250, 150,
  arrow(30, 130, 242, 130, 'arr2') + arrow(30, 130, 30, 8, 'arr2')
  + text(236, 124, 'I', 'lbb', 'end') + text(36, 14, 'V', 'lbb')
  + line(30, 130, 220, 20, 'ln')
  + `<text x="115" y="70" class="lb" transform="rotate(-30 115 70)">slope = R</text>`
  + path(fx((x) => 130 - 110 * (0.4 * ((x - 30) / 190) + 0.6 * ((x - 30) / 190) ** 3), 30, 220), 'ln2')
  + text(128, 122, 'filament', 'lb')
  + path(fx((x) => 130 - 100 * (1 - Math.exp((-8 * (x - 30)) / 190)) / (1 - Math.exp(-8)), 30, 220), 'fline')
  + text(40, 44, 'diode', 'lb'),
  'V-I graphs: ohmic, filament and diode'),
  r`ohmic: straight line, slope $R$ · filament: curves up as $R$ rises when it heats · diode: $V$ rises steeply at small $I$, then stays almost flat`)

// 3. Resistivity against temperature
export const rhoT = fig(svg(250, 130,
  arrow(30, 115, 244, 115, 'arr2') + arrow(30, 115, 30, 8, 'arr2')
  + text(240, 128, 'T', 'lbb', 'end') + text(26, 10, 'ρ', 'lbb', 'end')
  + line(40, 100, 230, 25, 'ln') + text(150, 32, 'metal', 'lb')
  + path(fx((x) => 115 - 100 * (0.05 + 0.95 * Math.exp((-4 * (x - 40)) / 190)), 40, 230), 'ln2')
  + text(92, 20, 'semiconductor', 'lb')
  + path(fx((x) => 70 - (2 * (x - 40)) / 190, 40, 230), 'fline') + text(150, 84, 'nichrome (alloy)', 'lb'),
  'Resistivity against temperature for a metal, a semiconductor and nichrome'),
  r`metal: $\rho$ rises almost linearly with $T$ · semiconductor: $\rho$ falls steeply · nichrome: nearly constant`)

// 4. Resistors in series and in parallel (120 wide)
export const seriesParallel_s = fig(svg(120, 150,
  text(4, 10, 'series: same I', 'lbs')
  + arrow(16, 28, 44, 28, 'arr') + text(30, 22, 'I', 'lbr', 'middle')
  + line(10, 40, 30, 40, 'ln') + rect(30, 34, 22, 12, 'fl') + line(52, 40, 68, 40, 'ln')
  + rect(68, 34, 22, 12, 'fl') + line(90, 40, 110, 40, 'ln')
  + text(41, 58, 'R₁', 'lbb', 'middle') + text(79, 58, 'R₂', 'lbb', 'middle')
  + text(4, 76, 'parallel: same V', 'lbs')
  + line(24, 92, 40, 92, 'ln') + rect(40, 86, 22, 12, 'fl') + line(62, 92, 96, 92, 'ln')
  + line(24, 122, 40, 122, 'ln') + rect(40, 116, 22, 12, 'fl') + line(62, 122, 96, 122, 'ln')
  + line(24, 92, 24, 122, 'ln') + line(96, 92, 96, 122, 'ln')
  + dot(24, 107, 2.4, 'pt') + dot(96, 107, 2.4, 'pt')
  + text(16, 110, 'A', 'lbb', 'end') + text(104, 110, 'B', 'lbb')
  + text(51, 111, 'R₁', 'lbb', 'middle') + text(51, 142, 'R₂', 'lbb', 'middle'),
  'Series and parallel resistors'),
  r`series: $R=R_1+R_2$ · parallel: $\dfrac{1}{R}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$`)

// 5. Wheatstone bridge
export const wheatstone = fig(svg(250, 150,
  line(90, 80, 140, 45, 'ln') + line(140, 45, 190, 80, 'ln')
  + line(90, 80, 140, 115, 'ln') + line(140, 115, 190, 80, 'ln')
  + line(140, 45, 140, 71, 'ln') + circle(140, 80, 9, 'ln') + text(140, 83, 'G', 'lbb', 'middle')
  + line(140, 89, 140, 115, 'ln')
  + line(90, 80, 60, 80, 'ln') + line(60, 80, 60, 95, 'ln')
  + line(54, 95, 66, 95, 'wall') + line(58, 101, 62, 101, 'wall')
  + line(60, 101, 60, 130, 'ln') + line(60, 130, 190, 130, 'ln') + line(190, 130, 190, 80, 'ln')
  + text(48, 98, '+', 'lbb', 'end') + text(48, 108, '−', 'lbb', 'end')
  + dot(90, 80, 2.4, 'pt') + dot(190, 80, 2.4, 'pt') + dot(140, 45, 2.4, 'pt') + dot(140, 115, 2.4, 'pt')
  + text(104, 58, 'P', 'lbb', 'end') + text(176, 58, 'Q', 'lbb') + text(104, 104, 'R', 'lbb', 'end') + text(176, 104, 'S', 'lbb')
  + text(125, 144, 'balance: P/Q = R/S (no current in G)', 'lb', 'middle'),
  'Wheatstone bridge with galvanometer G across the middle'),
  r`the bridge is balanced when $G$ shows no deflection; the cell feeds the bridge across its two outer corners`)

// 6. Terminal voltage of a cell
export const cellTerminal = fig(svg(250, 150,
  arrow(40, 125, 242, 125, 'arr2') + arrow(40, 125, 40, 8, 'arr2')
  + text(46, 14, 'V', 'lbb') + text(236, 118, 'I', 'lbb', 'end')
  + line(40, 25, 200, 125, 'ln')
  + dot(40, 25, 2.6, 'pt') + text(34, 22, 'ε', 'tx', 'end')
  + dot(200, 125, 2.6, 'pt') + text(200, 141, 'ε/r', 'lbb', 'middle')
  + text(70, 100, 'slope = −r', 'lb') + text(120, 40, 'V = ε − Ir', 'lb'),
  'Terminal voltage against current for a cell'),
  r`$V=\varepsilon-Ir$: intercept $\varepsilon$ on the $V$ axis, slope $-r$, short-circuit current $\varepsilon/r$ on the $I$ axis`)

// 7. Meter bridge
export const meterBridge = fig(svg(250, 160,
  // top bar with R and S, middle node and galvanometer to the jockey
  line(30, 28, 60, 28, 'ln') + rect(60, 22, 40, 12, 'fl') + text(80, 18, 'R', 'lbb', 'middle')
  + line(100, 28, 130, 28, 'ln') + dot(130, 28, 2.4, 'pt') + line(130, 28, 160, 28, 'ln')
  + rect(160, 22, 40, 12, 'fl') + text(180, 18, 'S', 'lbb', 'middle') + line(200, 28, 220, 28, 'ln')
  + line(30, 28, 30, 80, 'ln') + line(220, 28, 220, 80, 'ln')
  + line(130, 28, 130, 44, 'ln') + circle(130, 52, 8, 'ln') + text(130, 55, 'G', 'lbb', 'middle')
  + line(130, 60, 130, 80, 'ln') + dot(130, 80, 2.4, 'pt2') + text(138, 74, 'jockey', 'lbs')
  // the 100 cm wire
  + line(30, 80, 220, 80, 'ln') + text(38, 76, 'A', 'lbb') + text(208, 76, 'B', 'lbb')
  + dim(30, 96, 130, 96) + text(80, 108, 'l', 'tx', 'middle')
  + dim(130, 96, 220, 96) + text(175, 108, '100 − l', 'tx', 'middle')
  // cell with key across AB
  + line(30, 80, 12, 80, 'ln') + line(12, 80, 12, 140, 'ln') + line(12, 140, 118, 140, 'ln')
  + line(118, 134, 118, 146, 'wall') + line(124, 137, 124, 143, 'wall') + line(124, 140, 238, 140, 'ln')
  + line(238, 140, 238, 116, 'ln') + line(238, 116, 231, 100, 'ln') + line(238, 96, 238, 80, 'ln')
  + line(238, 80, 220, 80, 'ln') + text(226, 112, 'K', 'lbb', 'end') + text(110, 128, 'cell', 'lbs', 'end'),
  'Meter bridge: 100 cm wire, gaps R and S, jockey, galvanometer and cell'),
  r`balance: $\dfrac{R}{S}=\dfrac{l}{100-l}$, with $l$ the jockey length from $A$ and $100-l$ the length from $B$`)

// 8. Potentiometer
export const potentiometer = fig(svg(250, 150,
  // wire AB with the driver loop (cell and key) below
  line(30, 70, 220, 70, 'ln') + text(38, 64, 'A', 'lbb') + text(212, 64, 'B', 'lbb')
  + line(30, 70, 12, 70, 'ln') + line(12, 70, 12, 120, 'ln') + line(12, 120, 118, 120, 'ln')
  + line(118, 114, 118, 126, 'wall') + line(124, 117, 124, 123, 'wall') + line(124, 120, 238, 120, 'ln')
  + line(238, 120, 238, 104, 'ln') + line(238, 104, 231, 88, 'ln') + line(238, 84, 238, 70, 'ln')
  + line(238, 70, 220, 70, 'ln') + text(226, 100, 'K', 'lbb', 'end') + text(124, 136, 'driver cell', 'lbs', 'middle')
  // test cell and galvanometer to the jockey
  + line(30, 70, 30, 30, 'ln') + line(30, 30, 69, 30, 'ln')
  + line(72, 22, 72, 38, 'wall') + line(78, 26, 78, 34, 'wall') + line(78, 30, 136, 30, 'ln')
  + circle(144, 30, 8, 'ln') + text(144, 33, 'G', 'lbb', 'middle')
  + line(144, 38, 144, 70, 'ln') + dot(144, 70, 2.4, 'pt2') + text(150, 58, 'jockey', 'lbs')
  + text(75, 16, 'ε', 'tx', 'middle')
  // balance length
  + dim(30, 92, 144, 92) + text(87, 104, 'l', 'tx', 'middle'),
  'Potentiometer with driver cell, test cell, galvanometer and jockey at balance'),
  r`at balance no current flows in $G$, so $\varepsilon = k\,l$: the emf is proportional to the balance length $l$`)

// 9. Kirchhoff's laws: two loops and a junction
const kirchhoffBody = line(40, 30, 125, 30, 'ln') + line(125, 30, 210, 30, 'ln')
  + line(40, 120, 125, 120, 'ln') + line(125, 120, 210, 120, 'ln')
  // left branch: E1 and R1
  + line(40, 30, 40, 50, 'ln') + line(32, 50, 48, 50, 'wall') + line(36, 56, 44, 56, 'wall')
  + line(40, 56, 40, 78, 'ln') + rect(34, 78, 12, 20, 'fl') + line(40, 98, 40, 120, 'ln')
  // right branch: E2 and R3
  + line(210, 30, 210, 50, 'ln') + line(202, 50, 218, 50, 'wall') + line(206, 56, 214, 56, 'wall')
  + line(210, 56, 210, 78, 'ln') + rect(204, 78, 12, 20, 'fl') + line(210, 98, 210, 120, 'ln')
  // middle branch: R2
  + line(125, 30, 125, 62, 'ln') + rect(119, 62, 12, 24, 'fl') + line(125, 86, 125, 120, 'ln')
  + dot(125, 30, 2.6, 'pt') + dot(125, 120, 2.4, 'pt')
  + text(30, 56, 'E₁', 'lbb', 'end') + text(28, 92, 'R₁', 'lbb', 'end')
  + text(222, 56, 'E₂', 'lbb') + text(222, 92, 'R₃', 'lbb') + text(135, 78, 'R₂', 'lbb')
  + text(125, 12, 'J', 'lbb', 'middle')
  // currents
  + arrow(70, 22, 114, 22, 'arr') + text(92, 16, 'I₁', 'lbr', 'middle')
  + arrow(136, 22, 180, 22, 'arr') + text(158, 16, 'I₂', 'lbr', 'middle')
  + arrow(131, 40, 131, 56, 'arr') + text(138, 50, 'I₃', 'lbr')
  // loop arrows
  + arc(82, 75, 24, -110, 110) + text(82, 112, 'loop 1', 'lbs', 'middle')
  + arc(168, 75, 24, -110, 110) + text(176, 112, 'loop 2', 'lbs', 'middle')
  + text(125, 140, 'at J: I₁ = I₂ + I₃', 'lb', 'middle')

export const kirchhoff = fig(svg(250, 150, kirchhoffBody, 'Two-loop circuit with two cells, three resistors and a junction J'),
  r`each loop: $\sum E = \sum IR$ · at the junction $J$: $I_1 = I_2 + I_3$`)

// 10. Galvanometer turned into an ammeter (shunt S in parallel) and a voltmeter (R in series)
export const conversion = fig(svg(250, 112,
  text(62, 12, 'ammeter', 'lbs', 'middle')
  + line(8, 54, 22, 54, 'ln') + dot(22, 54, 2.4, 'pt') + dot(100, 54, 2.4, 'pt') + line(100, 54, 116, 54, 'ln')
  + line(22, 54, 22, 34, 'ln') + line(22, 34, 42, 34, 'ln') + circle(52, 34, 9, 'ln') + text(52, 37, 'G', 'lbb', 'middle')
  + line(61, 34, 100, 34, 'ln') + line(100, 34, 100, 54, 'ln')
  + line(22, 54, 22, 80, 'ln') + line(22, 80, 40, 80, 'ln') + rect(40, 74, 36, 12, 'fl') + line(76, 80, 100, 80, 'ln') + line(100, 80, 100, 54, 'ln')
  + text(58, 100, 'shunt S', 'lbb', 'middle') + text(52, 22, 'Ig', 'lbr', 'middle') + text(10, 46, 'I', 'lbr')
  + text(188, 12, 'voltmeter', 'lbs', 'middle')
  + line(134, 54, 156, 54, 'ln') + circle(166, 54, 9, 'ln') + text(166, 57, 'G', 'lbb', 'middle')
  + line(175, 54, 192, 54, 'ln') + rect(192, 48, 30, 12, 'fl') + line(222, 54, 244, 54, 'ln')
  + text(207, 42, 'R', 'lbb', 'middle')
  + dim(134, 82, 244, 82) + text(189, 98, 'V to be measured', 'tx', 'middle'),
  'Galvanometer G with a shunt S (ammeter) and with a series resistance R (voltmeter)'),
  r`ammeter: small $S$ in parallel, most of $I$ bypasses $G$ · voltmeter: large $R$ in series, $I_g$ flows when $V$ is full scale`)

// 11. Charging and discharging of a capacitor through a resistor
export const rcCurves = fig(svg(250, 135,
  arrow(34, 115, 244, 115, 'arr2') + arrow(34, 115, 34, 8, 'arr2')
  + text(240, 128, 't', 'lbb', 'end') + text(30, 14, 'q', 'lbb', 'end')
  + line(34, 22, 234, 22, 'dash') + text(38, 18, 'Q₀ = Cε', 'lb')
  + path(fx((x) => 115 - 93 * (1 - Math.exp((-4 * (x - 34)) / 200)), 34, 234), 'ln')
  + path(fx((x) => 115 - 93 * Math.exp((-4 * (x - 34)) / 200), 34, 234), 'ln2')
  + dot(84, 115 - 93 * 0.632, 2.6, 'pt') + text(92, 62, '63 %', 'lb')
  + dot(84, 115 - 93 * 0.368, 2.6, 'pt2') + text(92, 88, '37 %', 'lb')
  + line(84, 115, 84, 121, 'ln') + text(84, 131, 'τ = RC', 'lbs', 'middle')
  + text(176, 44, 'charging', 'lb') + text(176, 78, 'discharging', 'lb'),
  'Charge on a capacitor against time: charging and discharging'),
  r`both curves are exponentials with the same time constant $\tau=RC$: after $\tau$ the charge is $63\%$ of its final value when charging and $37\%$ of its start value when discharging`)
