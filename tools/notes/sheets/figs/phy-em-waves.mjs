// JEE Main Physics, EM waves: the three figures for the EM waves cheat sheet (ready-to-embed `fig(...)` strings).
import { arrow, fig, fx, line, path, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
const TAU = 2 * Math.PI
const sub = (base, t) => `${base}<tspan dy="2" font-size="6">${t}</tspan><tspan dy="-2"></tspan>`

// E (vertical plane) and B (depth plane, squashed) in phase along +x; wavelength 100 units.
const LAMBDA = 100
const Ey = (x) => 70 - 26 * Math.sin((TAU * (x - 30)) / LAMBDA)
const By = (x) => 118 - 9 * Math.sin((TAU * (x - 30)) / LAMBDA)

export const emWave = fig(svg(250, 150,
  path(fx(Ey, 30, 230), 'ln') + path(fx(By, 30, 230), 'ln2')
  + line(24, 118, 240, 118, 'thin')
  + arrow(24, 70, 240, 70, 'arr2', 5) + text(236, 62, 'c', 'tx', 'middle')
  + line(55, 32, 55, 42, 'thin') + line(155, 32, 155, 42, 'thin') + arrow(55, 28, 155, 28, 'arr2', 4) + arrow(155, 28, 55, 28, 'arr2', 4)
  + text(105, 22, 'λ', 'tx', 'middle')
  + text(12, 74, 'E', 'lbb') + text(12, 122, 'B', 'lbb')
  + text(125, 146, 'E × B points along the direction of travel', 'lb', 'middle'),
  'Plane electromagnetic wave: E and B in phase, perpendicular to the direction of travel'),
  r`$E$ and $B$ rise and fall together, both perpendicular to the direction of travel`)

// Radio to gamma, long wavelength on the left. Widths sum to 238 (margins 6).
const REG = [
  ['radio', ['> 0.1 m'], 30],
  ['microwave', ['1 mm–', '0.1 m'], 38],
  ['infrared', ['700 nm–', '1 mm'], 36],
  ['visible', ['400–700 nm'], 48],
  ['UV', ['10–', '400 nm'], 28],
  ['X-rays', ['0.01–', '10 nm'], 28],
  ['gamma', ['< 0.01', 'nm'], 30],
]
const spectrumBody = (() => {
  let x = 6, body = ''
  REG.forEach(([name, range, w], i) => {
    const cx = x + w / 2
    body += rect(x, 44, w, 22, i % 2 ? 'ln' : 'fl') + text(cx, 38, name, 'lbs', 'middle')
    range.forEach((s, j) => { body += text(cx, 76 + 10 * j, s, 'lbs', 'middle') })
    if (name === 'visible') {
      body += rect(x + 4, 58, w - 8, 6, 'pt')
        + text(x, 86, 'red 700 nm', 'lbs', 'start') + text(x + w, 96, 'violet 400 nm', 'lbs', 'end')
    }
    x += w
  })
  return body
})()

export const spectrum = fig(svg(250, 104,
  arrow(104, 24, 6, 24, 'arr2', 5) + text(55, 17, 'wavelength increases', 'lbs', 'middle')
  + arrow(146, 24, 244, 24, 'arr2', 5) + text(195, 17, 'frequency increases', 'lbs', 'middle')
  + spectrumBody,
  'Electromagnetic spectrum from radio (long wavelength) to gamma rays (short wavelength)'),
  r`Frequency rises and wavelength falls from left to right; visible light is a narrow band in the middle`)

// Charging parallel-plate capacitor: conduction current I in the wires, displacement current I_d in the gap.
export const displacementCurrent_s = fig(svg(120, 124,
  line(40, 16, 53, 16, 'ln') + line(59, 16, 80, 16, 'ln') + line(54, 8, 54, 24, 'wall') + line(58, 12, 58, 20, 'wall')
  + text(56, 4, 'source', 'lbs', 'middle')
  + line(40, 16, 40, 40, 'ln') + line(80, 16, 80, 40, 'ln')
  + line(40, 40, 40, 70, 'wall') + line(80, 40, 80, 70, 'wall')
  + arrow(40, 22, 40, 32, 'arr2', 4) + text(34, 30, 'I', 'tx', 'end')
  + arrow(80, 32, 80, 22, 'arr2', 4) + text(86, 30, 'I', 'tx')
  + arrow(46, 46, 74, 46, 'arr2', 4) + text(60, 41, 'E', 'tx', 'middle')
  + arrow(46, 60, 74, 60, 'arr', 4) + text(60, 73, sub('I', 'd'), 'lbr', 'middle')
  + text(60, 86, 'no conduction current', 'lbs', 'middle')
  + text(60, 97, 'in the gap, only changing E', 'lbs', 'middle')
  + text(60, 108, sub('I', 'd') + ' = ε₀ dΦ/dt', 'lbs', 'middle')
  + text(60, 118, '(' + sub('I', 'd') + ' = I)', 'lbs', 'middle'),
  'Charging capacitor: conduction current in the wires, displacement current between the plates'),
  r`Inside the gap the changing $E$ carries $I_d$, which continues the wire current $I$`)
