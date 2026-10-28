// JEE Main Chemistry, Redox and Electrochemistry: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, dot, fig, line, path, pts, rect, svg, text, circle } from '../../figlib.mjs'

const r = String.raw

// 1. Daniell cell: Zn | ZnSO4 || CuSO4 | Cu, galvanic (electrons flow anode to cathode through the wire)
export const daniell = (() => {
  const beaker = (x0) => path(`M${x0} 52V112H${x0 + 64}V52`, 'wall') + rect(x0 + 2, 70, 60, 42, 'fl')
  const body = beaker(10) + beaker(176)
    // rods
    + rect(39, 36, 6, 74, 'wall') + rect(205, 36, 6, 74, 'wall')
    + text(42, 9, 'Zn  anode (−)', 'lbb', 'middle') + text(42, 19, 'oxidation', 'lb', 'middle')
    + text(208, 9, 'Cu  cathode (+)', 'lbb', 'middle') + text(208, 19, 'reduction', 'lb', 'middle')
    // wire, voltmeter, electron arrows
    + path('M42 36V30H118', 'ln') + path('M132 30H208V36', 'ln') + circle(125, 30, 7, 'ln')
    + text(125, 33.5, 'V', 'lb', 'middle')
    + arrow(72, 30, 100, 30, 'arr', 5) + text(86, 24, 'e⁻', 'lbb', 'middle')
    + arrow(150, 30, 178, 30, 'arr', 5) + text(164, 24, 'e⁻', 'lbb', 'middle')
    // salt bridge: inverted U dipping into both beakers
    + path('M60 52V44H190V52', 'ln2') + path('M60 52V96', 'ln2') + path('M190 52V96', 'ln2')
    + text(125, 58, 'salt bridge', 'lb', 'middle') + text(125, 68, '(KCl or KNO₃)', 'lb', 'middle')
    + arrow(150, 80, 102, 80, 'arr2', 4) + text(125, 90, 'anions → anode side', 'lbs', 'middle')
    + arrow(102, 102, 150, 102, 'arr2', 4) + text(125, 112, 'cations → cathode side', 'lbs', 'middle')
    // half reactions and cell notation
    + text(42, 127, 'Zn → Zn²⁺ + 2e⁻', 'lb', 'middle')
    + text(208, 127, 'Cu²⁺ + 2e⁻ → Cu', 'lb', 'middle')
    + text(125, 151, 'Zn | Zn²⁺ ‖ Cu²⁺ | Cu   E° = +1.10 V', 'lbb', 'middle')
  return fig(svg(250, 160, body, 'Daniell cell: zinc anode in ZnSO4, copper cathode in CuSO4, salt bridge between, electrons through the wire from zinc to copper'),
    r`electrons flow from anode to cathode through the wire; conventional current flows the opposite way`)
})()

// 2. Molar conductivity against root concentration: strong electrolyte extrapolates to Λ°m, weak does not
export const lambdaRoot = (() => {
  // weak electrolyte: very steep rise as sqrt(c) -> 0; sampled on a log scale of u so the steep part stays smooth
  const weak = Array.from({ length: 121 }, (_, i) => {
    const u = Math.exp((Math.log(0.04) * i) / 120)
    return [30 + 200 * u, 98 - (3 + 4 / (u + 0.01))]
  })
  const body = arrow(30, 100, 30, 6, 'arr2', 4) + arrow(30, 100, 240, 100, 'arr2', 4)
    + text(236, 112, '√c', 'tx', 'end') + text(24, 10, 'Λm', 'tx', 'end')
    // strong electrolyte: straight line from the intercept on the y axis
    + line(26, 30, 34, 30, 'thin') + text(2, 34, 'Λ°m', 'lbb')
    + line(30, 30, 228, 58, 'ln') + text(130, 20, 'strong (KCl)', 'lb')
    + text(130, 32, 'Λm = Λ°m − A√c', 'lb')
    // weak electrolyte: never meets the axis in a readable intercept
    + path(pts(weak), 'ln2') + line(38, 17, 33, 9, 'dash') + text(46, 12, 'cannot extrapolate', 'lbs')
    + text(150, 76, 'weak (CH₃COOH)', 'lbb')
  return fig(svg(250, 120, body, 'Molar conductivity against square root of concentration: strong electrolyte line extrapolates to the intercept, weak electrolyte curve does not'),
    r`Kohlrausch: for a weak electrolyte $\Lambda^\circ_m$ comes from ionic limiting values`)
})()

// 3. Standard electrode potential scale: couples at their exact E° height; crowded labels go to a second column with a leader line
export const eSeries = (() => {
  const Y = (E) => 14 + (3 - E) * 22.6
  // [couple, E°, column (A near the scale, B further right), label height if nudged, bold]
  const rows = [
    ['Li⁺/Li', -3.05, 'B', 168.3], ['K⁺/K', -2.93, 'B', 158.7], ['Ca²⁺/Ca', -2.87, 'B', 149.1], ['Na⁺/Na', -2.71, 'B', 139.5],
    ['Mg²⁺/Mg', -2.37, 'A'], ['Al³⁺/Al', -1.66, 'A'], ['Zn²⁺/Zn', -0.76, 'B'], ['Fe²⁺/Fe', -0.44, 'A'],
    ['H⁺/H₂', 0.0, 'B', undefined, true], ['Cu²⁺/Cu', 0.34, 'A'], ['Ag⁺/Ag', 0.8, 'B'], ['Br₂/Br⁻', 1.09, 'A'],
    ['Cl₂/Cl⁻', 1.36, 'B'], ['MnO₄⁻/Mn²⁺', 1.51, 'A', 40], ['F₂/F⁻', 2.87, 'A'],
  ]
  let body = line(40, Y(3), 40, Y(-3.2), 'ln')
  for (let v = -3; v <= 3; v++) {
    body += line(34, Y(v), 40, Y(v), 'ln') + text(31, Y(v) + 3, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v), 'lbs', 'end')
  }
  for (const [s, E, col, nudge, bold] of rows) {
    const y = Y(E), XA = 50, XB = 130
    const ly = nudge === undefined ? y : nudge
    const x = col === 'A' ? XA : XB
    body += line(40, y, 46, y, 'ln')
    if (col === 'B') body += line(46, y, x - 3, ly, 'thin')
    else if (Math.abs(ly - y) > 0.5) body += line(46, y, x - 3, ly, 'thin')
    const v = E === 0 ? '0.00' : (E > 0 ? '+' : '−') + Math.abs(E).toFixed(2)
    body += text(x, ly + 3.2, `${s}  ${v}`, bold ? 'lbb' : 'lb')
  }
  body += arrow(12, 92, 12, 26, 'arr2', 4) + text(4, 8, 'stronger oxidising agent (ion)', 'lbs')
  body += arrow(12, 120, 12, 158, 'arr2', 4) + text(4, 172, 'stronger reducing agent (metal)', 'lbs')
  return fig(svg(250, 175, body, 'Standard electrode potential scale from Li+/Li at minus 3.05 V up to F2/F- at plus 2.87 V, with couples labelled at their E values'),
    r`a species reduces the oxidised form of any couple above it`)
})()

// 4. Electrolytic cell: battery drives current, cathode negative, anode positive
export const electrolysis = (() => {
  const body = line(118, 16, 118, 28, 'ln2') + line(124, 10, 124, 34, 'ln2')
    + text(112, 14, '−', 'lbb', 'end') + text(130, 14, '+', 'lbb')
    + path('M118 22H80V46', 'ln') + path('M124 22H170V46', 'ln')
    + path('M40 56V130H210V56', 'wall') + rect(42, 72, 166, 58, 'fl')
    + rect(77, 46, 6, 72, 'wall') + rect(167, 46, 6, 72, 'wall')
    + text(72, 40, 'cathode (−)', 'lb', 'end') + text(72, 50, 'reduction', 'lb', 'end')
    + text(176, 40, 'anode (+)', 'lb') + text(176, 50, 'oxidation', 'lb')
    + arrow(106, 22, 90, 22, 'arr', 4) + text(98, 16, 'e⁻', 'lbb', 'middle')
    + arrow(138, 22, 162, 22, 'arr', 4) + text(150, 16, 'e⁻', 'lbb', 'middle')
    + arrow(134, 100, 96, 100, 'arr2', 4) + text(115, 92, 'cations', 'lbs', 'middle')
    + arrow(96, 112, 154, 112, 'arr2', 4) + text(125, 122, 'anions', 'lbs', 'middle')
  return fig(svg(250, 150, body, 'Electrolytic cell: battery drives electrons from the anode through the battery to the cathode; cations move to the cathode and anions to the anode'),
    r`in an electrolytic cell the cathode is negative and the anode positive: opposite to a galvanic cell`)
})()

// 5. H2-O2 fuel cell in KOH: anode left (H2 in), cathode right (O2 in), external load on top
export const fuelCell_s = (() => {
  const body = rect(4, 60, 112, 40, 'fl')
    + rect(30, 44, 8, 66, 'fl') + rect(82, 44, 8, 66, 'fl')
    + path('M34 44V26H54', 'ln') + path('M66 26H86V44', 'ln') + circle(60, 26, 6, 'ln')
    + arrow(38, 26, 52, 26, 'arr', 4) + text(45, 36, 'e⁻', 'lbb', 'middle')
    + text(34, 16, 'anode (−)', 'lb', 'middle') + text(86, 16, 'cathode (+)', 'lb', 'middle')
    + arrow(8, 84, 26, 84, 'arr2', 4) + text(9, 77, 'H₂ in', 'lbs')
    + arrow(112, 84, 94, 84, 'arr2', 4) + text(111, 77, 'O₂ in', 'lbs', 'end')
    + text(60, 88, 'KOH(aq)', 'lb', 'middle')
    + text(60, 124, 'anode:', 'lbs', 'middle') + text(60, 132, '2H₂ + 4OH⁻ → 4H₂O + 4e⁻', 'lbs', 'middle')
    + text(60, 141, 'cathode:', 'lbs', 'middle') + text(60, 149, 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'lbs', 'middle')
  return fig(svg(120, 150, body, 'Hydrogen oxygen fuel cell: H2 is oxidised at the anode, O2 reduced at the cathode, electrons pass through a load'),
    r`overall $2H_2 + O_2 \rightarrow 2H_2O$; $E^\circ = 1.23$ V`)
})()
