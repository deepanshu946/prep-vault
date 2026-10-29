// JEE Main Chemistry, d- and f-block: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), _w are 520 wide (drawn 180 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, circle, dot, fig, line, path, pts, svg, text } from '../../figlib.mjs'

const r = String.raw
const n1 = (v) => Math.round(v * 10) / 10

// ---------- 1. 3d series: metallic radius (top) and first ionisation enthalpy (bottom), 250 x 135
const SYM3D = ['Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn']
const X3D = (i) => 36 + 22.3 * i
// one panel: plot top yTop (value vmax), baseline yBot (value vmin), y ticks, data
const panel3d = (title, titleY, yTop, yBot, vmin, vmax, ticks, vals) => {
  const Y = (v) => yBot - ((v - vmin) / (vmax - vmin)) * (yBot - yTop)
  let g = text(30, titleY, title, 'lbb')
    + line(30, yTop - 3, 30, yBot, 'thin') + line(30, yBot, 240, yBot, 'thin')
  for (const t of ticks) g += text(26, Y(t) + 2.5, String(t), 'lbs', 'end')
  g += path(pts(vals.map((v, i) => [X3D(i), Y(v)])), 'ln')
  vals.forEach((v, i) => { g += dot(X3D(i), Y(v), 2.2) + text(X3D(i), yBot + 10, SYM3D[i], 'lbs', 'middle') })
  return { g, Y }
}
export const trendsSeries = (() => {
  const top = panel3d('metallic radius (pm)', 9, 16, 48, 120, 170, [120, 140, 160],
    [162, 147, 134, 128, 127, 126, 125, 124, 128, 134])
  const bot = panel3d('first ionisation enthalpy (kJ/mol)', 72, 84, 111, 600, 1000, [600, 800, 1000],
    [631, 656, 650, 653, 717, 762, 758, 736, 745, 906])
  const body = top.g
    + text(150, 28, 'nearly constant in the middle', 'lbs', 'middle') + line(103, 32, 192, 32, 'thin')
    + bot.g
    + text(236, 84, 'Zn: filled 3d¹⁰4s²', 'lbr', 'end')
  return fig(svg(250, 135, body, 'Metallic radius falls then levels out across 3d series; first ionisation enthalpy rises irregularly with a jump at Zn'),
    'radius falls, levels, then rises slightly; IE rises irregularly as 3d electrons shield poorly')
})()

// ---------- 2. Tetrahedral oxoanions in 2D projection (chromate, dichromate, permanganate, manganate), 520 x 130
const BL = 24 // bond length
// base tetrahedron: one bond straight up, one down-left solid, one down-right wedge, one up-right dashed (back)
const BASE = [['s', 0, -BL], ['s', -0.85 * BL, 0.55 * BL], ['w', 0.55 * BL, 0.75 * BL], ['d', 0.85 * BL, -0.3 * BL]]
const ROT = ([dx, dy]) => [-dy, dx]          // first bond turned to point right (bridge direction)
const ROTM = ([dx, dy]) => [dy, dx]          // rotated and mirrored: first bond points left
const atomO = (x, y) => circle(x, y, 6.2, 'fl') + text(x, y + 2.8, 'O', 'lbs', 'middle')
const wedgeB = (x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  const sx = x1 + ux * 3, sy = y1 + uy * 3, ex = x2 - ux * 6.2, ey = y2 - uy * 6.2
  return `<polygon points="${n1(sx)},${n1(sy)} ${n1(ex + nx * 3.4)},${n1(ey + ny * 3.4)} ${n1(ex - nx * 3.4)},${n1(ey - ny * 3.4)}" class="ahd2"/>`
}
const dashB = (x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  let s = ''
  for (let k = 0; k < 6; k++) {
    const t = 3 + ((L - 9.2) * k) / 5, w = 0.5 + k * 0.55, px = x1 + ux * t, py = y1 + uy * t
    s += line(px - nx * w, py - ny * w, px + nx * w, py + ny * w, 'fline')
  }
  return s
}
// one tetrahedral centre with its terminal O atoms; T maps base directions; skipFirst drops the bond shared with a neighbour
const tet = (cx, cy, c, T, skipFirst = false) => {
  const b = BASE.map(([k, dx, dy], i) => [k, ...T([dx, dy]), i]).filter(([, , , i]) => !(skipFirst && i === 0))
  let g = b.filter(([k]) => k === 'd').map(([, x, y]) => dashB(cx, cy, cx + x, cy + y)).join('')
  g += b.map(([k, x, y]) => (k === 's' ? line(cx, cy, cx + x, cy + y, 'ln') : wedgeB(cx, cy, cx + x, cy + y))).join('')
  g += b.map(([, x, y]) => atomO(cx + x, cy + y)).join('')
  const rc = c === 'Mn' ? 8.6 : 7 // Mn needs a wider disc than Cr
  return g + circle(cx, cy, rc, 'fl') + text(cx, cy + 3, c, 'lbb', 'middle')
}
const oxoLabel = (x, formula, name, sub) => text(x, 16, formula, 'lbb', 'middle') + text(x, 106, name, 'lbb', 'middle') + text(x, 118, sub, 'lbs', 'middle')
export const chromateMn_w = (() => {
  const cy = 62
  // dichromate: two Cr centres joined through one bridging O (Cr-O-Cr), each Cr with three more O
  const x1 = 175, bx = x1 + BL, x2 = x1 + 2 * BL
  const dichro = line(x1, cy, bx, cy, 'ln') + line(x2, cy, bx, cy, 'ln')
    + tet(x1, cy, 'Cr', ROT, true) + tet(x2, cy, 'Cr', ROTM, true) + atomO(bx, cy)
  const body = tet(60, cy, 'Cr', (v) => v)
    + oxoLabel(60, 'CrO₄²⁻', 'chromate', 'Cr +6, yellow')
    + dichro + oxoLabel(bx, 'Cr₂O₇²⁻', 'dichromate', 'Cr +6, orange')
    + tet(330, cy, 'Mn', (v) => v) + oxoLabel(330, 'MnO₄⁻', 'permanganate', 'Mn +7, purple')
    + tet(455, cy, 'Mn', (v) => v) + oxoLabel(455, 'MnO₄²⁻', 'manganate', 'Mn +6, green')
  return fig(svg(520, 130, body, 'Four tetrahedral oxoanions: chromate, dichromate, permanganate and manganate'),
    r`chromate and dichromate interconvert with pH: $2\mathrm{CrO_4^{2-}}+2\mathrm{H^+}\rightleftharpoons \mathrm{Cr_2O_7^{2-}}+\mathrm{H_2O}$`)
})()

// ---------- 3. Preparation flowcharts of Cr and Mn oxidants, 520 x 140
const flowBox = (x, y, w, f, d) => `<rect x="${n1(x)}" y="${n1(y)}" width="${w}" height="42" rx="5" class="fl"/>`
  + text(x + w / 2, y + 18, f, 'lbb', 'middle') + text(x + w / 2, y + 31, d, 'lbs', 'middle')
// reagent label above an arrow: one or two lines, last line sits just above the arrow at height mid
const reagent = (cx, mid, lines) => lines.map((t, i) => text(cx, mid - 5 - 8 * (lines.length - 1 - i), t, 'lbs', 'middle')).join('')
export const preparations_w = (() => {
  const top = 12, mid1 = top + 21
  const W1 = 84, G1 = 60, xs1 = [0, 1, 2, 3].map((i) => 2 + i * (W1 + G1))
  const row1 = [['FeCr₂O₄', 'chromite'], ['Na₂CrO₄', 'yellow'], ['Na₂Cr₂O₇', 'orange'], ['K₂Cr₂O₇', 'orange']]
  const lab1 = [['fuse with', 'Na₂CO₃ + air'], ['H⁺ (acidify)'], ['KCl']]
  let g = ''
  row1.forEach(([f, d], i) => { g += flowBox(xs1[i], top, W1, f, d) })
  for (let i = 0; i < 3; i++) {
    const a = xs1[i] + W1 + 3, b = xs1[i + 1] - 3
    g += arrow(a, mid1, b, mid1, 'arr2', 5) + reagent((a + b) / 2, mid1, lab1[i])
  }
  const top2 = 92, mid2 = top2 + 21
  const W2 = 100, G2 = 108, xs2 = [0, 1, 2].map((i) => 2 + i * (W2 + G2))
  const row2 = [['MnO₂', 'pyrolusite'], ['K₂MnO₄', 'green'], ['KMnO₄', 'purple']]
  const lab2 = [['fuse with KOH', '+ O₂ (or KNO₃)'], ['electrolytic oxidation,', 'or Cl₂ / O₃ in acid']]
  row2.forEach(([f, d], i) => { g += flowBox(xs2[i], top2, W2, f, d) })
  for (let i = 0; i < 2; i++) {
    const a = xs2[i] + W2 + 3, b = xs2[i + 1] - 3
    g += arrow(a, mid2, b, mid2, 'arr2', 5) + reagent((a + b) / 2, mid2, lab2[i])
  }
  return fig(svg(520, 140, g, 'Flowcharts: chromite to potassium dichromate, and pyrolusite to potassium permanganate'),
    r`the two oxidants are made by fusion with alkali and air, then oxidation or acidification`)
})()

// ---------- 4. Lanthanoid(III) ion radius against element, 120 x 115
const LN = ['La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu']
const LNR = [103, 101, 99, 98, 97, 96, 95, 94, 92, 91, 90, 89, 88, 87, 86]
const LX = (i) => 30 + 6.2 * i
const LY = (v) => 12 + (105 - v) * 4
// Catmull-Rom spline through the data (smooth, same method as the thermodynamics figures)
const smooth = (P, n = 8) => {
  const out = []
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, P.length - 1)]
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t
      out.push([0, 1].map((c) => 0.5 * ((2 * p1[c]) + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)))
    }
  }
  out.push(P[P.length - 1])
  return out
}
export const lanthanoid_s = (() => {
  const data = LNR.map((v, i) => [LX(i), LY(v)])
  let g = arrow(30, 92, 30, 6, 'arr2', 4) + arrow(30, 92, 118, 92, 'arr2', 4)
  for (const v of [85, 90, 95, 100, 105]) g += line(27, LY(v), 30, LY(v), 'thin') + text(25, LY(v) + 2.5, String(v), 'lbs', 'end')
  g += `<text transform="translate(6 52) rotate(-90)" text-anchor="middle" class="lbs">Ln³⁺ radius (pm)</text>`
  g += path(pts(smooth(data)), 'ln')
  data.forEach(([x, y], i) => {
    g += dot(x, y, 2.1)
    g += `<text transform="translate(${n1(x)} 96) rotate(-90)" x="0" y="2.3" text-anchor="end" class="lbs" style="font-size:6.4px">${LN[i]}</text>`
  })
  return fig(svg(120, 115, g, 'Ln3+ ionic radius falls steadily from lanthanum to lutetium'),
    r`the lanthanoid contraction: poor $4f$ shielding, so radius falls steadily from La to Lu`)
})()
