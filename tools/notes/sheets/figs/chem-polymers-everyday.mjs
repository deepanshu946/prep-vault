// JEE Main Chemistry, Metallurgy (ore to metal, blast furnace, Ellingham diagram): figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), _w are 520 wide (drawn 180 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, dot, fig, line, path, pts, svg, text } from '../../figlib.mjs'

const r = String.raw
// rounded box: bold title lines, then small detail lines
const rbox = (x, y, w, h, title, detail = []) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="fl"/>`
  title.forEach((t, i) => { s += text(x + w / 2, y + 11 + i * 9, t, 'lbb', 'middle') })
  const top = y + 11 + (title.length - 1) * 9 + 11
  detail.forEach((d, i) => { s += text(x + w / 2, top + i * 8.5, d, 'lbs', 'middle') })
  return s
}

// 1. Ore to metal: five steps left to right, with one example under the 2nd, 3rd and 4th boxes
export const metallurgyFlow_w = (() => {
  const W = 96, G = 9, Y = 6, H = 72
  const X = (i) => 2 + i * (W + G)
  const boxes = [
    [['ore'], []],
    [['concentration'], ['(gravity separation,', 'magnetic separation,', 'froth flotation,', 'leaching)']],
    [['calcination or', 'roasting'], []],
    [['reduction'], ['(smelting, with C, CO,', 'Al or electrolysis)']],
    [['refining'], ['(electrolytic, zone,', 'vapour phase,', 'liquation, distillation,', 'chromatography)']],
  ]
  let body = ''
  boxes.forEach(([t, d], i) => { body += rbox(X(i), Y, W, H, t, d) })
  for (let i = 0; i < 4; i++) body += arrow(X(i) + W + 1, Y + H / 2, X(i + 1) - 1, Y + H / 2, 'arr2', 4)
  // examples under boxes 2, 3 and 4, set in short lines centred under each box
  const ex = [
    [1, ['froth flotation:', 'sulphide ores,', 'pine oil + collectors']],
    [2, ['calcination:', 'ZnCO₃ → ZnO + CO₂', 'roasting:', '2ZnS + 3O₂ → 2ZnO + 2SO₂']],
    [3, ['ZnO + C → Zn + CO']],
  ]
  for (const [i, lines] of ex) lines.forEach((s, k) => { body += text(X(i) + W / 2, 92 + k * 8.5, s, 'lbs', 'middle') })
  return fig(svg(520, 128, body, 'Flowchart from ore through concentration, roasting or calcination, reduction and refining to pure metal'),
    r`the steps from ore to pure metal: each step removes a different kind of impurity`)
})()

// 2. Iron blast furnace cross-section: narrow throat and hearth, zones labelled with their reactions and temperatures
export const blastFurnace = (() => {
  const outline = pts([[42, 30], [78, 30], [88, 52], [92, 92], [84, 120], [74, 138], [46, 138], [36, 120], [28, 92], [32, 52]], true)
  let body = path(outline, 'wall')
  // feed at the top, waste gas out at the top right
  body += text(2, 8, 'ore + coke + limestone', 'lbs')
  for (const x of [48, 60, 72]) body += arrow(x, 14, x, 28, 'arr2', 4)
  body += arrow(88, 44, 116, 22, 'arr2', 4) + text(120, 16, 'waste gases', 'lbs') + text(120, 24, '(CO, CO₂, N₂)', 'lbs')
  // zone boundaries and zone labels on the right
  body += line(30, 72, 118, 72, 'dash') + line(30, 104, 118, 104, 'dash')
  body += text(128, 40, 'zone of reduction', 'lbb') + text(128, 49, '(about 500-800 K):', 'lbs')
  body += text(128, 58, '3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂', 'lbs') + text(128, 66, 'Fe₃O₄ + CO → 3FeO + CO₂', 'lbs') + text(128, 74, 'FeO + CO → Fe + CO₂', 'lbs')
  body += text(128, 88, 'slag formation', 'lbb') + text(128, 97, '(about 1200 K):', 'lbs') + text(128, 106, 'CaO + SiO₂ → CaSiO₃', 'lbs')
  body += text(128, 124, 'combustion and fusion', 'lbb') + text(128, 133, '(about 1900 K at the tuyères):', 'lbs')
  body += text(128, 142, 'C + O₂ → CO₂', 'lbs') + text(128, 151, 'CO₂ + C → 2CO', 'lbs')
  // hot air blast through two side nozzles (tuyères) at the bottom
  body += arrow(4, 124, 29, 124, 'arr2', 4) + line(29, 124, 36, 124, 'ln')
  body += arrow(116, 124, 84, 124, 'arr2', 4)
  body += text(2, 104, 'hot', 'lbs') + text(2, 112, 'air', 'lbs') + text(2, 120, 'blast', 'lbs')
  body += text(2, 134, 'tuyères', 'lbs') + text(92, 134, 'tuyères', 'lbs')
  // outlets at the bottom: molten iron, and slag (lighter, floats on top of the iron)
  body += arrow(52, 138, 52, 158, 'arr2', 4) + text(49, 165, 'molten iron', 'lbs', 'end')
  body += arrow(68, 138, 68, 158, 'arr2', 4) + text(71, 165, 'slag (floats on top)', 'lbs')
  return fig(svg(250, 170, body, 'Cross-section of an iron blast furnace with feed, hot blast, zones and outlets'),
    r`temperatures are approximate and rise down the furnace`)
})()

// 3. Simplified Ellingham diagram: ΔG° per mole of O₂ against T; carbon lines dark (ln), metal lines light (ln2)
export const ellingham = (() => {
  const TX = (T) => 36 + (T - 300) * 0.1, GY = (g) => 14 - g * 0.085
  const lin = (a, b) => (T) => a + b * T
  const curve = (f) => pts(Array.from({ length: 21 }, (_, i) => { const T = 300 + 100 * i; return [TX(T), GY(f(T))] }))
  const C_CO = lin(-221, -0.179), C_CO2 = lin(-394, -0.003), CO_CO2 = lin(-566, 0.173)
  const Zn = lin(-696, 0.201), Fe = lin(-544, 0.141), Al = lin(-1116, 0.209)
  let body = line(36, 14, 36, 116, 'thin') + line(36, 116, 240, 116, 'thin')
  for (const [v, y] of [[0, 14], [-400, 48], [-800, 82], [-1200, 116]]) body += text(33, y + 3, String(v).replace('-', '−'), 'lbs', 'end')
  for (const T of [500, 1000, 1500, 2000]) body += text(TX(T), 126, String(T), 'lbs', 'middle')
  body += text(238, 126, 'T / K', 'lbs', 'end') + text(38, 8, 'ΔG° (kJ per mol O₂)', 'lbs')
  body += path(curve(C_CO), 'ln') + path(curve(C_CO2), 'ln') + path(curve(CO_CO2), 'ln')
  body += path(curve(Zn), 'ln2') + path(curve(Fe), 'ln2') + path(curve(Al), 'ln2')
  // labels: direct where a line is clear, the rest sit in free space
  body += text(40, 27, '2C + O₂ → 2CO', 'lbs')
  body += text(236, 20, '2CO + O₂ → 2CO₂', 'lbs', 'end')
  body += text(236, 56, 'C + O₂ → CO₂', 'lbs', 'end')
  body += text(120, 22, 'Fe → FeO', 'lbs')
  body += text(40, 80, 'Zn → ZnO', 'lbs')
  body += text(40, 111, 'Al → Al₂O₃', 'lbs')
  body += text(146, 96, 'Al₂O₃ line stays below', 'lbs') + text(146, 104, 'the carbon lines:', 'lbs') + text(146, 112, 'reduce by electrolysis', 'lbs')
  // crossings of C → CO with the ZnO line (T = 1250 K) and the FeO line (T = 1009 K)
  body += dot(TX(1250), GY(C_CO(1250)), 2.4) + dot(TX(1009), GY(C_CO(1009)), 2.4)
  body += text(110, 74, 'above this T carbon', 'lbs') + text(110, 82, 'reduces the oxide', 'lbs')
  return fig(svg(250, 135, body, 'Simplified Ellingham diagram: free energy of formation of oxides against temperature for carbon, CO and several metals'),
    r`a metal oxide is reduced by carbon above the temperature where the C → CO line falls below the oxide line`)
})()
