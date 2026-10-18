// JEE Main Physics, Electronic devices: ready-to-embed figures for the cheat sheet.
// Each export is a finished figure card: fig(svg(W, H, ...), caption). Names ending _s are drawn 58 mm wide (viewBox 120), others 90 mm (viewBox 250).
// Physics: a diode conducts well only past its knee (about 0.7 V in Si); a Zener holds V_Z in reverse breakdown; NAND and NOR are universal gates.
import { arrow, circle, dim, dot, fig, fx, line, path, pts, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
const PI = Math.PI
const sub = (base, s) => `${base}<tspan dy="2.2" font-size="6.5">${s}</tspan><tspan dy="-2.2"></tspan>`

// ---------------------------------------------------------------- 1. p-n diode I-V curve
export const diodeIV = fig(svg(250, 150,
  arrow(24, 80, 244, 80, 'arr2') + arrow(110, 150, 110, 8, 'arr2')
  + text(236, 74, 'V', 'lbb', 'end') + text(116, 16, 'I (mA)', 'lb') + text(116, 146, 'I (μA)', 'lb')
  // forward: flat to the knee, then steep
  + path(pts([[110, 80], [150, 80]]), 'ln2') + path(fx((x) => 80 - 65 * ((x - 150) / 60) ** 2, 150, 212), 'ln2')
  + dot(150, 80, 2.4, 'pt') + line(146, 54, 149, 76, 'thin')
  + text(116, 40, 'knee ≈ 0.7 V', 'lb') + text(116, 50, '(Si)', 'lb') + text(150, 94, '0.7 V', 'lbs', 'middle')
  // reverse: tiny flat current, then a sudden steep drop at breakdown
  + path(pts([[110, 80], [84, 83], [74, 88], [66, 100], [58, 146]]), 'ln2')
  + text(104, 54, 'reverse saturation', 'lb', 'end') + text(104, 64, 'current', 'lb', 'end')
  + text(48, 100, 'Zener', 'lb', 'end') + text(48, 110, 'breakdown', 'lb', 'end') + text(48, 120, sub('V', 'Z'), 'lb', 'end'),
  'I-V curve of a p-n junction diode: forward knee near 0.7 V, tiny reverse current, sharp breakdown'),
  r`forward conduction above the knee ($\approx 0.7$ V), tiny reverse current, sharp breakdown at $V_Z$`)

// ---------------------------------------------------------------- 2. Half-wave rectifier
export const halfWave = fig(svg(250, 150,
  // circuit: source, diode in series, load R_L, wires closing the loop
  path(pts([[40, 62], [40, 25], [64, 25]]), 'ln') + path(pts([[78, 25], [120, 25], [120, 42]]), 'ln')
  + line(120, 78, 120, 105, 'ln') + path(pts([[120, 105], [40, 105], [40, 88]]), 'ln')
  + circle(40, 75, 13, 'ln') + text(40, 79, '~', 'lbb', 'middle')
  + path(pts([[64, 19], [64, 31], [76, 25], [64, 19]]), 'fl') + line(78, 19, 78, 31, 'ln') + text(70, 14, 'D', 'lbb', 'middle')
  + rect(113, 42, 14, 36, 'fl') + text(104, 62, sub('R', 'L'), 'lb', 'end')
  // input and output waveforms
  + line(140, 40, 246, 40, 'thin') + path(fx((x) => 40 - 18 * Math.sin((2 * PI * (x - 140)) / 48), 140, 246), 'ln') + text(140, 14, 'input', 'lb')
  + line(140, 120, 246, 120, 'thin') + path(fx((x) => 120 - 26 * Math.max(0, Math.sin((2 * PI * (x - 140)) / 48)), 140, 246), 'ln2')
  + text(140, 84, 'output across R' + '<tspan dy="2.2" font-size="6.5">L</tspan><tspan dy="-2.2"></tspan>', 'lb'),
  'Half-wave rectifier: AC source, diode, load resistor, input sine and output with only positive half-cycles'),
  r`one diode passes only one half-cycle, so the output frequency equals the input frequency`)

// ---------------------------------------------------------------- 3. Centre-tap full-wave rectifier
export const fullWave = fig(svg(250, 150,
  // secondary coil with a centre tap at its middle (y 75)
  path('M40 30A11.25 11.25 0 0 0 40 52.5A11.25 11.25 0 0 0 40 75A11.25 11.25 0 0 0 40 97.5A11.25 11.25 0 0 0 40 120', 'ln')
  + dot(40, 75, 2.4, 'pt') + line(40, 75, 86, 75, 'ln') + text(46, 92, 'centre tap', 'lb')
  // diode D1 (top) and D2 (bottom), both pointing at the load bus
  + line(40, 30, 64, 30, 'ln') + path(pts([[64, 24], [64, 36], [76, 30], [64, 24]]), 'fl') + line(78, 24, 78, 36, 'ln')
  + line(78, 30, 130, 30, 'ln') + text(70, 18, 'D' + '<tspan dy="2.2" font-size="6.5">1</tspan><tspan dy="-2.2"></tspan>', 'lbb', 'middle')
  + line(40, 120, 64, 120, 'ln') + path(pts([[64, 114], [64, 126], [76, 120], [64, 114]]), 'fl') + line(78, 114, 78, 126, 'ln')
  + line(78, 120, 130, 120, 'ln') + text(70, 140, 'D' + '<tspan dy="2.2" font-size="6.5">2</tspan><tspan dy="-2.2"></tspan>', 'lbb', 'middle')
  // output bus and load R_L from the bus back to the centre tap
  + line(130, 30, 130, 120, 'ln') + dot(130, 75, 2.4, 'pt')
  + line(108, 75, 130, 75, 'ln') + rect(86, 68, 22, 14, 'fl') + line(40, 75, 86, 75, 'ln')
  + text(97, 64, sub('R', 'L'), 'lb', 'middle')
  // input sine and output |sin|
  + line(150, 40, 246, 40, 'thin') + path(fx((x) => 40 - 18 * Math.sin((2 * PI * (x - 150)) / 48), 150, 246), 'ln') + text(150, 14, 'input', 'lb')
  + line(150, 120, 246, 120, 'thin') + path(fx((x) => 120 - 26 * Math.abs(Math.sin((2 * PI * (x - 150)) / 48)), 150, 246), 'ln2')
  + text(150, 84, 'output across R' + '<tspan dy="2.2" font-size="6.5">L</tspan><tspan dy="-2.2"></tspan>', 'lb'),
  'Centre-tap full-wave rectifier: two diodes, load between the bus and the centre tap; input sine and output |sin|'),
  r`each diode conducts on alternate half-cycles, so the output frequency is $2\times$ the input frequency`)

// ---------------------------------------------------------------- 4. Zener voltage regulator
export const zenerReg = fig(svg(250, 140,
  // source on the left wire (battery symbol), series R_s in the top wire
  path(pts([[30, 30], [30, 66]]), 'ln') + line(20, 66, 40, 66, 'wall') + line(26, 73, 34, 73, 'wall') + path(pts([[30, 73], [30, 110]]), 'ln')
  + text(4, 50, sub('V', 'in'), 'lb')
  + path(pts([[30, 30], [70, 30]]), 'ln') + rect(70, 24, 30, 12, 'fl') + text(85, 18, sub('R', 's'), 'lb', 'middle')
  + path(pts([[100, 30], [214, 30]]), 'ln') + arrow(40, 30, 60, 30, 'arr') + text(44, 22, 'I', 'lbr')
  // Zener branch under the node at x 130: cathode bar at the top, reverse biased
  + dot(130, 30, 2.4, 'pt') + line(130, 30, 130, 62, 'ln') + line(122, 66, 138, 66, 'wall')
  + line(122, 66, 122, 61, 'ln') + line(138, 66, 138, 71, 'ln') + line(130, 70, 130, 110, 'ln')
  + text(114, 70, 'Zener', 'lb', 'end') + arrow(130, 82, 130, 96, 'arr') + text(136, 94, sub('I', 'Z'), 'lbr')
  // load branch at x 190
  + dot(190, 30, 2.4, 'pt') + line(190, 30, 190, 56, 'ln') + rect(184, 56, 12, 28, 'fl') + line(190, 84, 190, 110, 'ln')
  + text(178, 74, sub('R', 'L'), 'lb', 'end') + arrow(190, 36, 190, 48, 'arr') + text(196, 46, sub('I', 'L'), 'lbr')
  + line(30, 110, 214, 110, 'ln')
  // output voltage across the load
  + line(214, 30, 230, 30, 'thin') + line(214, 110, 230, 110, 'thin') + dim(230, 30, 230, 110)
  + text(198, 72, sub('V', 'out'), 'lbb'),
  'Zener regulator: source, series resistor, Zener in parallel with the load, currents and output voltage'),
  r`$I=I_Z+I_L$; the Zener keeps $V_{out}=V_Z$ while $I_Z$ stays positive`)

// ---------------------------------------------------------------- 5. Logic gate symbols
// Each gate: left edge L, body at B = L + 8, output lead to L + 44; centre line y 60.
const gate = (L, kind) => {
  const B = L + 8, inputs = kind === 'NOT' ? line(L, 60, B, 60, 'ln') : line(L, 52, B, 52, 'ln') + line(L, 68, B, 68, 'ln')
  let body, tip
  if (kind === 'AND' || kind === 'NAND') { body = `M${B} 50H${B + 12}A10 10 0 0 1 ${B + 12} 70H${B}Z`; tip = B + 22 }
  else if (kind === 'OR' || kind === 'NOR') { body = `M${B} 50Q${B + 12} 50 ${B + 24} 60Q${B + 12} 70 ${B} 70Q${B + 7} 60 ${B} 50Z`; tip = B + 24 }
  else { body = `M${B} 52L${B + 18} 60L${B} 68Z`; tip = B + 18 }
  const bubble = kind === 'NAND' || kind === 'NOR' || kind === 'NOT'
  const outStart = bubble ? tip + 6 : tip
  return inputs + path(body, 'fl') + (bubble ? circle(tip + 3, 60, 3, 'ln') : '')
    + line(outStart, 60, L + 44, 60, 'ln') + text(L + 21, 100, kind, 'lbb', 'middle')
}
export const gates = fig(svg(250, 120,
  ['AND', 'OR', 'NOT', 'NAND', 'NOR'].map((k, i) => gate(4 + 50 * i, k)).join(''),
  'Logic gate symbols: AND, OR, NOT, NAND and NOR'),
  r`bubble = inversion; $\overline{\text{NAND}}$ and NOR are universal gates, since any logic function can be built from either alone`)

// ---------------------------------------------------------------- 6. Energy bands of three solids
const column = (x0, cb, vb) => rect(x0, cb[0], 66, cb[1] - cb[0], 'fl') + rect(x0, vb[0], 66, vb[1] - vb[0], 'fl')
export const bands = fig(svg(250, 150,
  arrow(10, 120, 10, 14, 'arr2') + text(4, 9, 'E', 'lbb')
  // conductor: CB and VB overlap
  + column(18, [40, 84], [76, 118]) + text(51, 62, 'CB', 'lbb', 'middle') + text(51, 110, 'VB', 'lbb', 'middle')
  // semiconductor: narrow gap
  + column(92, [52, 76], [88, 118]) + text(125, 68, 'CB', 'lbb', 'middle') + text(125, 108, 'VB', 'lbb', 'middle')
  + text(125, 85, 'E' + '<tspan dy="2.2" font-size="6.5">g</tspan><tspan dy="-2.2"></tspan>' + ' ≈ 1 eV', 'lb', 'middle')
  // insulator: wide gap
  + column(166, [22, 58], [100, 118]) + text(199, 44, 'CB', 'lbb', 'middle') + text(199, 112, 'VB', 'lbb', 'middle')
  + text(199, 74, 'E' + '<tspan dy="2.2" font-size="6.5">g</tspan><tspan dy="-2.2"></tspan>' + ' > 3 eV', 'lb', 'middle')
  + text(199, 88, '(e.g. 6 eV)', 'lb', 'middle')
  + text(51, 138, 'conductor', 'lb', 'middle') + text(125, 138, 'semiconductor', 'lb', 'middle') + text(199, 138, 'insulator', 'lb', 'middle'),
  'Energy bands: conductor with overlapping bands, semiconductor with a narrow gap, insulator with a wide gap'),
  r`the size of the forbidden gap $E_g$ separates conductors, semiconductors and insulators`)

// ---------------------------------------------------------------- 7. Photodiode and solar cell I-V curves
// Dark curve: reverse current tiny, forward rise. Light shifts the curve down by d (more light, larger d).
const base = (V) => 79 - 60 * (Math.max(V, 0) / 0.7) ** 3
const light = (d) => fx((x) => base((x - 110) / 80) + d, 22, 170)
export const photoIV = fig(svg(250, 150,
  arrow(14, 75, 240, 75, 'arr2') + arrow(110, 146, 110, 8, 'arr2')
  + text(236, 70, 'V', 'lbb', 'end') + text(116, 14, 'I', 'lbb')
  + path(fx((x) => base((x - 110) / 80), 22, 170), 'ln') + text(26, 68, 'dark', 'lbs')
  + path(light(14), 'ln2') + text(24, 90, 'I' + '<tspan dy="2.2" font-size="6.5">1</tspan><tspan dy="-2.2"></tspan>', 'lbb')
  + path(light(28), 'ln2') + text(24, 104, 'I' + '<tspan dy="2.2" font-size="6.5">2</tspan><tspan dy="-2.2"></tspan>', 'lbb')
  + path(light(42), 'ln2') + text(24, 118, 'I' + '<tspan dy="2.2" font-size="6.5">3</tspan><tspan dy="-2.2"></tspan>', 'lbb')
  + text(24, 136, 'photodiode', 'lb') + text(24, 146, '(reverse bias)', 'lb')
  + text(122, 134, 'solar cell', 'lb'),
  'I-V curves of a photodiode and a solar cell for three light intensities, shifted down as light increases'),
  r`reverse photocurrent grows with light intensity; in the fourth quadrant the device delivers power`)

// ---------------------------------------------------------------- 8. p-n junction at rest
export const pnJunction = fig(svg(250, 130,
  rect(20, 30, 84, 70, 'fl') + rect(146, 30, 84, 70, 'fl') + rect(104, 30, 42, 70, 'thin')
  + text(30, 46, 'p', 'lbb') + text(206, 46, 'n', 'lbb')
  + [32, 52, 72, 92].flatMap((x) => [56, 74, 92].map((y) => text(x, y, '+', 'lb', 'middle'))).join('')
  + [160, 180, 200, 220].flatMap((x) => [56, 74, 92].map((y) => text(x, y, '−', 'lb', 'middle'))).join('')
  + text(116, 60, '−', 'lbb', 'middle') + text(116, 78, '−', 'lbb', 'middle') + text(116, 96, '−', 'lbb', 'middle')
  + text(136, 60, '+', 'lbb', 'middle') + text(136, 78, '+', 'lbb', 'middle') + text(136, 96, '+', 'lbb', 'middle')
  + arrow(140, 42, 108, 42, 'arr2') + text(125, 22, 'built-in field E', 'lb', 'middle')
  + dim(104, 112, 146, 112) + text(125, 124, 'depletion width', 'lb', 'middle'),
  'p-n junction at rest: p side with holes, n side with electrons, depletion layer of fixed ions and built-in field'),
  r`the depletion layer of fixed ions sets up the barrier potential (about $0.7$ V in Si)`)
