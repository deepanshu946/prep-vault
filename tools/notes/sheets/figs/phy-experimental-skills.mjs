// JEE Main Physics, Experimental Skills: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
// Geometry: vernier x = 14 + (mm - 21) x 22; vernier zero 23.6 mm, division k at 23.6 + 0.9k mm (division 6 = 29.0 mm, the coincidence).
// Screw gauge: pitch 0.5 mm, 50 divisions; thimble edge at the 2.5 mm mark, circular division 27 on the reference line.
// Resonance tube: lambda = 120 px drawn, e = 6 px, L1 = lambda/4 - e = 24 px, L2 = 3 lambda/4 - e = 84 px.
import { arrow, dim, dot, fig, line, param, path, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
const D2R = Math.PI / 180

// 1. Vernier caliper close-up: main scale 21 to 31 mm, vernier zero at 23.6 mm, coincidence at division 6 (29.0 mm)
export const vernier = fig(svg(250, 120,
  // main scale: a tick every 1 mm, number at 30 mm (only numbered mark in the window)
  line(14, 36, 236, 36, 'ln')
  + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => line(14 + k * 22, 36, 14 + k * 22, 28, 'ln')).join('')
  + text(14 + 9 * 22, 24, '30', 'lb', 'middle')
  // vernier scale: division k at 23.6 + 0.9 k mm; only the divisions inside the window (x <= 236)
  + line(60, 56, 236, 56, 'ln2')
  + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => {
    const x = 14 + (23.6 + 0.9 * k - 21) * 22
    return line(x, 56, x, 64, 'ln2') + text(x, 74, String(k), 'lb', 'middle')
  }).join('')
  // coincidence: vernier division 6 lines up with the 29 mm main-scale tick
  + line(190, 14, 190, 66, 'dash')
  + text(6, 10, 'MSR = 23 mm', 'lbb') + arrow(58, 15, 58, 27, 'arr2', 4)
  + text(196, 10, 'VSR = 6', 'lbb')
  + text(6, 74, 'vernier', 'lbs')
  + text(6, 104, 'reading = 23 + 6 × 0.1 = 23.6 mm', 'lbb'),
  'Vernier caliper scale: main scale 23 mm, vernier division 6 coincides with a main-scale division'),
  r`least count $=1\,\mathrm{MSD}-1\,\mathrm{VSD}=0.1$ mm, since 10 VSD $=9$ MSD`)

// 2. Screw gauge: sleeve with linear scale, thimble with its bevelled circular scale
export const screwGauge = fig(svg(250, 130,
  // sleeve (barrel) with the linear scale: mm ticks above the reference line, half-mm ticks below it
  rect(6, 52, 144, 36, 'fl')
  + [0, 1, 2, 3, 4, 5].map((m) => line(14 + m * 26, 70, 14 + m * 26, 60, 'ln')).join('')
  + [0, 1, 2].map((m) => text(14 + m * 26, 48, String(m), 'lb', 'middle')).join('')
  + [0.5, 1.5, 2.5, 3.5, 4.5].map((h) => line(14 + h * 26, 70, 14 + h * 26, 78, 'thin')).join('')
  // thimble: its left (bevelled) edge sits on the 2.5 mm mark and overlaps the sleeve
  + rect(79, 42, 153, 56, 'fl')
  + path('M79 42L88 46L88 94L79 98', 'ln')
  // circular scale: 12 divisions on the bevel, the one on the reference line is circular division 27
  + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
    const y = 70 + (i - 6) * 4.5
    return i === 6 ? line(79, y, 88, y, 'ln2') : line(80, y, 86, y, 'ln')
  }).join('')
  + line(6, 70, 236, 70, 'thin')
  + text(92, 64, 'CSR = 27', 'lbb')
  // reading: the thimble edge marks 2.5 mm on the sleeve
  + arrow(79, 114, 79, 100, 'arr2', 4) + text(72, 122, 'MSR = 2.5 mm', 'lbb', 'end')
  + text(14, 106, 'sleeve', 'lbs') + text(150, 114, 'thimble', 'lbs')
  + text(6, 16, 'reading = 2.5 + 27 × 0.01 = 2.77 mm', 'lbb'),
  'Screw gauge: sleeve with the linear scale, thimble with the circular scale, reading 2.77 mm'),
  r`pitch $0.5$ mm, 50 divisions: least count $=0.5/50=0.01$ mm`)

// 3. Resonance tube: two states side by side (first and second resonance)
const tube = (cx, surface) => {
  const L = 24 // half of the tube width
  return line(cx - L, 30, cx - L, 134, 'wall') + line(cx + L, 30, cx + L, 134, 'wall') + line(cx - L, 134, cx + L, 134, 'wall')
    + rect(cx - L, surface, 2 * L, 134 - surface, 'fl') + line(cx - L, surface, cx + L, surface, 'ln')
}
export const resonanceTube = fig(svg(250, 150,
  // tube 1: first resonance, quarter wave (node at the water, antinode at the open top)
  tube(60, 54)
  + path(param((t) => [60 + 7 * Math.sin((Math.PI / 2) * t), 54 - 24 * t], 60), 'ln2')
  // tube 2: second resonance, three quarter waves (node at the water, antinode at the top)
  + tube(150, 114)
  + path(param((t) => [150 + 7 * Math.sin((3 * Math.PI / 2) * t), 114 - 84 * t], 120), 'ln2')
  // the two air columns: double arrows from the water surface up to the open top
  + dim(40, 30, 40, 54) + text(34, 46, 'L₁', 'tx', 'end')
  + dim(128, 30, 128, 114) + text(122, 74, 'L₂', 'tx', 'end')
  // tuning fork over the mouth of tube 1, with sound arrows
  + path('M55 6L55 18Q60 24 65 18L65 6', 'ln') + line(60, 22, 60, 30, 'ln')
  + arrow(49, 12, 42, 8, 'arr2', 3) + arrow(71, 12, 78, 8, 'arr2', 3)
  + text(60, 146, 'first', 'lb', 'middle') + text(150, 146, 'second', 'lb', 'middle')
  // formulas
  + text(176, 60, 'L₁ + e = λ/4', 'lbb') + text(176, 84, 'L₂ + e = 3λ/4', 'lbb')
  + text(176, 108, 'λ = 2(L₂ − L₁)', 'lbb') + text(176, 124, 'v = fλ', 'lbb'),
  'Resonance tube: first resonance (quarter wave) and second resonance (three quarter waves) with the tuning fork'),
  r`two resonance lengths cancel the end correction $e$: $\lambda=2(L_2-L_1)$`)
