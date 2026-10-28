// JEE Main Chemistry, Structure of Atom: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, circle, dot, fig, fx, line, param, path, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
// subscript inside an SVG text run (baseline-shift keeps the rest of the line in place)
const S = (d) => `<tspan baseline-shift="sub" font-size="6.5">${d}</tspan>`
const n1 = (v) => Math.round(v * 10) / 10
const ell = (x, y, rx, ry, rot = 0, cls = 'fl') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" class="${cls}"${rot ? ` transform="rotate(${rot} ${n1(x)} ${n1(y)})"` : ''}/>`
const PLUS = '+', MINUS = '−'
const sign = (x, y, s) => text(x, y + 3, s, 'lb', 'middle')

// 1. Angular shapes: s, p (three axes), d (clover, the z2 doughnut)
export const orbitalShapes = (() => {
  // axes only carry the x letter: vertical letters collided with the lobes and the names
  const cross = (cx, cy) => line(cx - 17, cy, cx + 17, cy, 'thin') + line(cx, cy - 17, cx, cy + 17, 'thin')
    + text(cx + 19, cy + 3, 'x', 'lbs')
  const clover = (cx, cy, angles) => angles.map((a, i) => {
    const t = (a * Math.PI) / 180, x = cx + 9 * Math.cos(t), y = cy + 9 * Math.sin(t)
    return ell(x, y, 8, 5, a) + sign(x, y, i % 2 ? MINUS : PLUS)
  }).join('')
  const name = (cx, y, s) => text(cx, y, s, 'lb', 'middle')
  const row1 = 26, row2 = 82, row3 = 138
  const c = [31.25, 93.75, 156.25, 218.75]
  let body = ''
  // row 1: s, p_x, p_y, p_z
  body += cross(c[0], row1) + circle(c[0], row1, 14, 'fl') + sign(c[0], row1, PLUS)
  body += cross(c[1], row1) + ell(c[1] - 8.5, row1, 8.5, 6.5) + ell(c[1] + 8.5, row1, 8.5, 6.5)
    + sign(c[1] + 8.5, row1, PLUS) + sign(c[1] - 8.5, row1, MINUS) + dot(c[1], row1, 1.5, 'pt')
  body += cross(c[2], row1) + ell(c[2], row1 - 8.5, 6.5, 8.5) + ell(c[2], row1 + 8.5, 6.5, 8.5)
    + sign(c[2], row1 - 8.5, PLUS) + sign(c[2], row1 + 8.5, MINUS) + dot(c[2], row1, 1.5, 'pt')
  body += cross(c[3], row1, 'z') + ell(c[3], row1 - 8.5, 6.5, 8.5) + ell(c[3], row1 + 8.5, 6.5, 8.5)
    + sign(c[3], row1 - 8.5, PLUS) + sign(c[3], row1 + 8.5, MINUS) + dot(c[3], row1, 1.5, 'pt')
  body += name(c[0], row1 + 30, 's') + name(c[1], row1 + 30, 'p' + S('x'))
    + name(c[2], row1 + 30, 'p' + S('y')) + name(c[3], row1 + 30, 'p' + S('z'))
  // row 2: d_xy, d_xz, d_yz (same clover, labelled with the axis pair), d_x2-y2 (lobes on the axes)
  body += cross(c[0], row2) + clover(c[0], row2, [45, 135, 225, 315])
  body += cross(c[1], row2) + clover(c[1], row2, [45, 135, 225, 315])
  body += cross(c[2], row2) + clover(c[2], row2, [45, 135, 225, 315])
  body += cross(c[3], row2) + clover(c[3], row2, [0, 90, 180, 270])
  body += name(c[0], row2 + 30, 'd' + S('xy')) + name(c[1], row2 + 30, 'd' + S('xz'))
    + name(c[2], row2 + 30, 'd' + S('yz')) + name(c[3], row2 + 30, 'd' + S('x²−y²'))
  // row 3: d_z2 (two lobes on z, flat ring in the middle) and the nodal-plane text beside it
  body += cross(c[0], row3, 'z') + ell(c[0], row3 - 13, 5.5, 7) + ell(c[0], row3 + 13, 5.5, 7)
    + sign(c[0], row3 - 13, PLUS) + sign(c[0], row3 + 13, MINUS) + ell(c[0], row3, 17, 4, 0, 'ln')
  body += name(c[0], row3 + 30, 'd' + S('z²'))
    + text(72, row3 - 6, 'p: 1 nodal plane,', 'lbs') + text(72, row3 + 5, 'd: 2 nodal planes,', 'lbs')
    + text(72, row3 + 16, 's: none', 'lbs')
  return fig(svg(250, 170, body, 'Angular shapes of s, p and d orbitals with lobe signs and nodes'),
    'angular shapes; lobes carry the sign of the wave function, nodes separate them')
})()

// 2. Radial probability P(r) = 4 pi r^2 R^2 for 1s, 2s, 2p, 3s (each scaled to its own maximum, r in a0)
export const radialPlots = (() => {
  const F = {
    '1s': (x) => x * x * Math.exp(-2 * x),
    '2s': (x) => x * x * (2 - x) ** 2 * Math.exp(-x),
    '2p': (x) => x ** 4 * Math.exp(-x),
    '3s': (x) => x * x * (27 - 18 * x + 2 * x * x) ** 2 * Math.exp((-2 * x) / 3),
  }
  const RMAX = 14, SX = 46 / RMAX, H = 58, BASE = 92
  const NODES = { '1s': [], '2s': [2], '2p': [], '3s': [1.9, 7.1] }
  let body = ''
  Object.keys(F).forEach((k, i) => {
    const f = F[k], ox = 8 + i * 62.5
    let gmax = 0
    for (let j = 0; j <= 1000; j++) gmax = Math.max(gmax, f((RMAX * j) / 1000))
    body += arrow(ox, BASE, ox, BASE - 68, 'arr2', 4) + arrow(ox, BASE, ox + 48, BASE, 'arr2', 4)
    body += path(fx((x) => BASE - (H * f((x - ox) / SX)) / gmax, ox, ox + RMAX * SX, 140), 'ln')
    NODES[k].forEach((x) => { body += dot(ox + x * SX, BASE, 2.4, 'pt2') })
    body += text(ox - 3, BASE - 68, 'P', 'tx', 'end') + text(ox + 50, BASE + 4, 'r', 'tx')
    ;[0, 7, 14].forEach((x) => { body += text(ox + x * SX, BASE + 9, String(x), 'lbs', 'middle') })
    body += text(ox + 23, 112, k, 'lbb', 'middle')
  })
  body += text(125, 124, 'radial nodes = n − l − 1', 'lbs', 'middle')
  return fig(svg(250, 128, body, 'Radial probability curves of hydrogen 1s, 2s, 2p and 3s with their radial nodes'),
    'number of radial nodes n − l − 1; angular nodes l; total n − 1')
})()

// 3. Aufbau diagonal rule: rows of orbitals, red arrows through the diagonals
export const aufbau_s = (() => {
  const rows = [['1s'], ['2s', '2p'], ['3s', '3p', '3d'], ['4s', '4p', '4d', '4f'], ['5s', '5p', '5d', '5f'], ['6s', '6p', '6d'], ['7s', '7p']]
  const order = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p']
  const COL = { s: 0, p: 1, d: 2, f: 3 }, X0 = 7, STEP = 29, W = 26, HB = 14
  const pos = {}
  rows.forEach((row, i) => row.forEach((o) => { pos[o] = { x: X0 + COL[o[1]] * STEP, y: 24 + i * 22 } }))
  // the diagonals (same n + l): arrow drawn behind the boxes, from the top-right box to a little past the bottom-left box
  const diag = [['1s'], ['2s'], ['2p', '3s'], ['3p', '4s'], ['3d', '4p', '5s'], ['4d', '5p', '6s'], ['4f', '5d', '6p', '7s'], ['5f', '6d', '7p']]
  const ctr = (o) => [pos[o].x - 3 + W / 2, pos[o].y - 10 + HB / 2]
  let body = ''
  for (const g of diag) {
    if (g.length < 2) continue
    const [ax, ay] = ctr(g[0]), [bx, by] = ctr(g[g.length - 1])
    const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L
    body += arrow(ax - ux * 4, ay - uy * 4, bx + ux * 12, by + uy * 12, 'arr', 5)
  }
  for (const o of Object.keys(pos)) body += rect(pos[o].x - 3, pos[o].y - 10, W, HB, 'fl')
  for (const o of Object.keys(pos)) body += text(pos[o].x, pos[o].y, o, 'lb')
  order.forEach((o, k) => { body += text(pos[o].x - 3 + W - 2, pos[o].y, String(k + 1), 'lbs', 'end') })
  return fig(svg(120, 166, body, 'Aufbau diagonal rule: orbitals in rows, red diagonal arrows, and a number giving the filling order'),
    'numbers give the order of filling; each diagonal has one value of n + l')
})()


// 4. Photoelectric graph: maximum kinetic energy against frequency, two metals with equal slope h
export const photoKE_s = (() => {
  const O = 22, Y0 = 84, m = 0.9
  const yA = (x) => Y0 - m * (x - 36), yB = (x) => Y0 - m * (x - 62)
  const body = arrow(O, 102, O, 8, 'arr2', 4) + arrow(O, Y0, 116, Y0, 'arr2', 4)
    + line(36, Y0, 112, yA(112), 'ln') + line(62, Y0, 112, yB(112), 'ln2')
    + line(36, Y0, O, yA(O), 'dash')
    + text(38, 96, 'ν₀', 'lb') + text(18, 100, '−φ', 'lb', 'end')
    + text(26, 10, 'KE max', 'lb') + text(116, 97, 'frequency ν', 'lb', 'end')
    + text(76, 36, '(metal A)', 'lb', 'end') + text(28, 38, 'slope = h', 'lbs')
    + text(116, 80, '(metal B)', 'lb', 'end')
  return fig(svg(120, 110, body, 'Photoelectric kinetic energy against frequency for two metals, parallel lines with different thresholds'),
    r`slope is $h$ for every metal; intercept on the energy axis is $-\phi$`)
})()

// 5. Standing de Broglie wave on a Bohr orbit: r = R + 5 sin(4 theta), four full waves
export const standingWave_s = (() => {
  const CX = 60, CY = 58, R = 38
  const wave = param((t) => {
    const th = 2 * Math.PI * t, rr = R + 5 * Math.sin(4 * th)
    return [CX + rr * Math.cos(th), CY + rr * Math.sin(th)]
  }, 240)
  const body = circle(CX, CY, R, 'ln') + path(wave, 'ln2')
    + text(CX, CY + 4, 'n = 4', 'lbb', 'middle') + text(CX, 112, 'nλ = 2πr', 'lb', 'middle')
  return fig(svg(120, 120, body, 'Bohr orbit with a standing wave of four whole wavelengths'),
    r`a Bohr orbit holds a whole number of wavelengths: $mvr = \dfrac{nh}{2\pi}$`)
})()

// 6. de Broglie: lambda against p (hyperbola) and lambda against 1/p (straight line through the origin)
export const dBroglie_s = (() => {
  // left: lambda = 1/p, p from 0.25 to 1 (screen x 16..52, y = 80 - 15/p)
  const hyper = param((t) => { const p = 0.25 + 0.75 * t; return [16 + 36 * t, 80 - 15 / p] }, 120)
  // right: origin (68, 80), lambda proportional to u = 1/p (line from origin)
  const body = arrow(12, 80, 12, 10, 'arr2', 4) + arrow(12, 80, 56, 80, 'arr2', 4) + path(hyper, 'ln')
    + text(8, 13, 'λ', 'tx', 'end') + text(52, 76, 'p', 'tx')
    + text(34, 96, 'λ against p', 'lbs', 'middle')
    + arrow(68, 80, 68, 10, 'arr2', 4) + arrow(68, 80, 114, 80, 'arr2', 4)
    + line(68, 80, 108, 20, 'ln')
    + text(64, 13, 'λ', 'tx', 'end') + text(116, 76, '1/p', 'tx', 'end')
    + text(90, 96, 'λ against 1/p', 'lbs', 'middle')
  return fig(svg(120, 100, body, 'Left: wavelength against momentum, a hyperbola. Right: wavelength against 1/momentum, a straight line'),
    r`$\lambda = h/p$`)
})()
