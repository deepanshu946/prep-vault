// JEE Main Chemistry, p-block: figures for the cheat sheet (diborane, white phosphorus, C60, xenon fluorides and oxides, phosphorus oxoacids).
// Each export is a ready-to-embed figure (svg + caption). Atom, wedge, lone-pair and shape() helpers are copied from chem-bonding-extra.mjs (not exported there).
import { circle, dot, fig, line, path, svg, text } from '../../figlib.mjs'

const r = String.raw
const n1 = (v) => Math.round(v * 10) / 10
const D = (deg) => (deg * Math.PI) / 180

// ---- shared pieces
const atom = (x, y, s) => circle(x, y, 6.2, 'fl') + text(x, y + 2.8, s, 'lbs', 'middle')
const atomB = (x, y, s) => circle(x, y, 7, 'fl') + text(x, y + 3, s, 'lbb', 'middle')
/** small arc of radius rad from angle a1 to a2 (radians, increasing = clockwise on screen) */
const arcP = (cx, cy, rad, a1, a2) => {
  const p = (a) => `${n1(cx + rad * Math.cos(a))} ${n1(cy + rad * Math.sin(a))}`
  return path(`M${p(a1)}A${rad} ${rad} 0 0 1 ${p(a2)}`, 'thin')
}
const wedge = (x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  const sx = x1 + ux * 7, sy = y1 + uy * 7, ex = x2 - ux * 6.2, ey = y2 - uy * 6.2
  return `<polygon points="${n1(sx)},${n1(sy)} ${n1(ex + nx * 3.4)},${n1(ey + ny * 3.4)} ${n1(ex - nx * 3.4)},${n1(ey - ny * 3.4)}" class="ahd2"/>`
}
/** dashed bond as short cross-ticks (reads clearly at print size) */
const dashed = (x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  let s = ''
  for (let k = 0; k < 6; k++) {
    const t = 7 + ((L - 13.2) * k) / 5, w = 1.4, px = x1 + ux * t, py = y1 + uy * t
    s += line(px - nx * w, py - ny * w, px + nx * w, py + ny * w, 'fline')
  }
  return s
}
/** two parallel solid lines for a double bond */
const dbl = (x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / L) * 2.2, ny = ((x2 - x1) / L) * 2.2
  return line(x1 + nx, y1 + ny, x2 + nx, y2 + ny, 'ln') + line(x1 - nx, y1 - ny, x2 - nx, y2 - ny, 'ln')
}
/** a lone pair: soft ellipse along (dx, dy) with two electron dots */
const lp = (x, y, dx, dy) => {
  const a = (Math.atan2(dy, dx) * 180) / Math.PI, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L
  return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="8.5" ry="4.6" transform="rotate(${n1(a)} ${n1(x)} ${n1(y)})" class="fl"/>`
    + dot(x - ux * 2.6, y - uy * 2.6, 1.2) + dot(x + ux * 2.6, y + uy * 2.6, 1.2)
}
/** one VSEPR-style shape. ligs: [kind, dx, dy, label] with kind s solid, D double, w wedge, d dash, p lone pair (no label). */
function shape(cx, cy, centre, ligs) {
  let g = ''
  for (const [k, dx, dy] of ligs) if (k === 'd') g += dashed(cx, cy, cx + dx, cy + dy)
  for (const [k, dx, dy] of ligs) {
    if (k === 's') g += line(cx, cy, cx + dx, cy + dy, 'ln')
    if (k === 'D') g += dbl(cx, cy, cx + dx, cy + dy)
    if (k === 'w') g += wedge(cx, cy, cx + dx, cy + dy)
  }
  for (const [k, dx, dy] of ligs) if (k === 'p') g += lp(cx + dx * 0.78, cy + dy * 0.78, dx, dy)
  for (const [k, dx, dy, s] of ligs) if (k !== 'p') g += atom(cx + dx, cy + dy, s)
  g += circle(cx, cy, 7, 'fl') + text(cx, cy + 3, centre, 'lbb', 'middle')
  return g
}

// ---------- 1. Diborane B2H6 (250 x 115)
export const diborane = (() => {
  const B1 = [95, 58], B2 = [155, 58], TOP = [125, 31], BOT = [125, 85]
  const T = [[69, 13], [69, 103], [181, 13], [181, 103]]
  let g = ''
  // solid terminal bonds and dashed bridge bonds (drawn first, atoms on top)
  for (const [x, y] of T) {
    const [bx, by] = x < 125 ? B1 : B2
    g += line(bx, by, x, y, 'ln')
  }
  for (const b of [B1, B2]) {
    g += line(b[0], b[1], TOP[0], TOP[1], 'dash') + line(b[0], b[1], BOT[0], BOT[1], 'dash')
  }
  g += atomB(B1[0], B1[1], 'B') + atomB(B2[0], B2[1], 'B')
  for (const [x, y] of T) g += atom(x, y, 'H')
  g += atom(TOP[0], TOP[1], 'H') + atom(BOT[0], BOT[1], 'H')
  // angles: 120 (terminal H-B-H on the left boron, drawn ~70) and 97 (B-H-B at the top bridge, drawn ~80)
  g += arcP(B1[0], B1[1], 13, D(120), D(240))
  g += text(70, 61, '120°', 'lbs', 'middle')
  g += arcP(TOP[0], TOP[1], 11, D(42), D(138))
  g += text(138, 30, '97°', 'lbs')
  // labels
  g += text(125, 9, 'bridging H: 3c-2e bond', 'lb', 'middle')
  g += text(125, 112, 'terminal H: 2c-2e bond', 'lb', 'middle')
  return fig(svg(250, 115, g, 'Diborane B2H6: two B atoms, four terminal H and two bridging H'),
    r`B is $sp^3$; 4 terminal 2c-2e bonds and 2 bridging 3c-2e bonds`)
})()

// ---------- 2. White phosphorus P4 (120 x 115)
export const p4_s = (() => {
  const A = [60, 18], BL = [22, 82], BR = [98, 82], H = [66, 66]
  let g = ''
  // back edges from the hidden vertex: dashed, drawn first
  g += line(A[0], A[1], H[0], H[1], 'dash') + line(BL[0], BL[1], H[0], H[1], 'dash') + line(BR[0], BR[1], H[0], H[1], 'dash')
  g += atomB(H[0], H[1], 'P')
  // front edges
  g += line(A[0], A[1], BL[0], BL[1], 'ln') + line(A[0], A[1], BR[0], BR[1], 'ln') + line(BL[0], BL[1], BR[0], BR[1], 'ln')
  g += atomB(A[0], A[1], 'P') + atomB(BL[0], BL[1], 'P') + atomB(BR[0], BR[1], 'P')
  // 60 degree angle at the apex, arc inside the front faces
  g += arcP(A[0], A[1], 14, D(59.3), D(120.7))
  g += text(74, 24, '60°', 'lb')
  g += text(60, 108, '6 P-P bonds, 4 faces', 'lbs', 'middle')
  return fig(svg(120, 115, g, 'White phosphorus P4 tetrahedron with 6 P-P bonds and 60 degree angles'),
    r`P$_4$: 6 P-P bonds, 60° angle, each P has one lone pair`)
})()

// ---------- 3. Fullerene C60 schematic (120 x 115)
export const c60_s = (() => {
  const cx = 60, cy = 44, R = 11, RB = 36
  const s = 2 * R * Math.sin(D(36))                 // pentagon side, also the hexagon side
  const apoP = R * Math.cos(D(36)), apoH = (s * Math.sqrt(3)) / 2, dist = apoP + apoH
  const pent = Array.from({ length: 5 }, (_, k) => [cx + R * Math.cos(D(-90 + 72 * k)), cy + R * Math.sin(D(-90 + 72 * k))])
  let g = circle(cx, cy, RB, 'ln')
  for (let k = 0; k < 5; k++) {
    const phi = -90 + 72 * k + 36                    // direction of the pentagon edge facing this hexagon
    const hx = cx + dist * Math.cos(D(phi)), hy = cy + dist * Math.sin(D(phi))
    const hex = Array.from({ length: 6 }, (_, j) => {
      const a = D(phi + 180 + 30 + 60 * j)
      return [hx + s * Math.cos(a), hy + s * Math.sin(a)]
    })
    g += path(`M${hex.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}Z`, 'thin')
  }
  g += path(`M${pent.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}Z`, 'fl')
  g += text(cx, 98, '60 C, all sp²', 'lbs', 'middle') + text(cx, 109, '12 pentagons, 20 hexagons', 'lbs', 'middle')
  return fig(svg(120, 115, g, 'Fullerene C60 schematic: a central pentagon ringed by hexagons inside a sphere'),
    r`$V - E + F = 60 - 90 + 32 = 2$`)
})()

// ---------- 4. Xenon compound shapes (520 x 128), one cell per compound
export const xeShapes_w = (() => {
  const cw = 520 / 6, XC = (i) => cw * (i + 0.5), cy = 46, L = 24
  const cell = (i, formula, name, sn, ligs) =>
    shape(XC(i), cy, 'Xe', ligs)
    + text(XC(i), 100, formula, 'lbb', 'middle') + text(XC(i), 111, name, 'lb', 'middle') + text(XC(i), 121, sn, 'lbs', 'middle')
  const body =
    cell(0, 'XeF₂', 'linear', 'SN 5, 3 lp', [['s', -L, 0, 'F'], ['s', L, 0, 'F'], ['p', 0, -L], ['p', L * 0.87, L * 0.5], ['p', -L * 0.87, L * 0.5]])
    + cell(1, 'XeF₄', 'square planar', 'SN 6, 2 lp', [['s', -L, 0, 'F'], ['s', L, 0, 'F'], ['w', -L * 0.5, L * 0.62, 'F'], ['d', L * 0.5, -L * 0.62, 'F'], ['p', 0, -L * 0.9], ['p', 0, L * 0.9]])
    + cell(2, 'XeF₆', 'distorted octahedral', 'SN 7, 1 lp', [['s', 0, -L, 'F'], ['s', 0, L, 'F'], ['s', -L, 0, 'F'], ['s', L, 0, 'F'], ['w', -L * 0.5, L * 0.62, 'F'], ['d', L * 0.5, -L * 0.62, 'F'], ['p', L * 0.62, L * 0.55]])
    + cell(3, 'XeO₃', 'trigonal pyramidal', 'SN 4, 1 lp', [['D', -L * 0.9, L * 0.6, 'O'], ['D', L * 0.9, L * 0.6, 'O'], ['D', 0, L, 'O'], ['p', 0, -L]])
    + cell(4, 'XeOF₄', 'square pyramidal', 'SN 6, 1 lp', [['D', 0, -L, 'O'], ['s', -L, 0, 'F'], ['s', L, 0, 'F'], ['w', -L * 0.5, L * 0.62, 'F'], ['d', L * 0.5, -L * 0.62, 'F'], ['p', 0, L * 0.9]])
    + cell(5, 'XeO₂F₂', 'see-saw', 'SN 5, 1 lp', [['s', 0, -L, 'F'], ['s', 0, L, 'F'], ['D', L * 0.62, -L * 0.55, 'O'], ['D', L * 0.62, L * 0.55, 'O'], ['p', -L, 0]])
  return fig(svg(520, 128, body, 'Six xenon compounds: XeF2, XeF4, XeF6, XeO3, XeOF4 and XeO2F2 with their VSEPR shapes'),
    r`lone pairs sit equatorial in a trigonal bipyramid and trans in an octahedron`)
})()

// ---------- 5. Phosphorus oxoacids (520 x 126)
export const phosAcids_w = (() => {
  const cw = 520 / 3, PX = (i) => cw * (i + 0.5), cy = 42
  // bond from the P centre toward a neighbour; double bonds are two parallel lines
  const bond = (x, y, dx, dy, double) => {
    const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, a = 7, b = L - 8
    const sx = x + ux * a, sy = y + uy * a, ex = x + ux * b, ey = y + uy * b
    if (!double) return line(sx, sy, ex, ey, 'ln')
    const nx = -uy * 2.2, ny = ux * 2.2
    return line(sx + nx, sy + ny, ex + nx, ey + ny, 'ln') + line(sx - nx, sy - ny, ex - nx, ey - ny, 'ln')
  }
  const mol = (x, ligs) => {
    let g = ''
    for (const [k, dx, dy] of ligs) g += bond(x, cy, dx, dy, k === 'D')
    g += circle(x, cy, 7, 'fl') + text(x, cy + 3, 'P', 'lbb', 'middle')
    for (const [, dx, dy, s] of ligs) g += text(x + dx, cy + dy + 3, s, 'lb', 'middle')
    return g
  }
  const side = (x, ligs, formula, lines) => mol(x, ligs) + text(x, cy + 58, formula, 'lbb', 'middle')
    + lines.map((t, i) => text(x, cy + 70 + i * 10, t, 'lb', 'middle')).join('')
  const body =
    side(PX(0), [['D', 0, -34, 'O'], ['s', 42, 0, 'OH'], ['s', -38, 0, 'H'], ['s', 0, 34, 'H']], 'H₃PO₂', ['1 P-OH: monobasic', '2 P-H: reducing'])
    + side(PX(1), [['D', 0, -34, 'O'], ['s', -42, 0, 'OH'], ['s', 42, 0, 'OH'], ['s', 0, 34, 'H']], 'H₃PO₃', ['2 P-OH: dibasic', '1 P-H'])
    + side(PX(2), [['D', 0, -34, 'O'], ['s', -42, 0, 'OH'], ['s', 42, 0, 'OH'], ['s', 0, 34, 'OH']], 'H₃PO₄', ['3 P-OH: tribasic'])
  return fig(svg(520, 126, body, 'Structures of hypophosphorous, phosphorous and phosphoric acid with their basicity'),
    r`only P-OH hydrogens are acidic; P-H bonds are not`)
})()
