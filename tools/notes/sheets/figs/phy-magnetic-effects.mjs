// JEE Main Physics, magnetic effects of current: ready-to-embed figures (exported, not a sheet).
// Names ending _s are drawn 58 mm wide (viewBox 120), the rest 90 mm wide (viewBox 250).
import { arrow, circle, dim, dot, fieldLines, fig, fx, line, param, path, pts, rect, ring, spring, svg, text } from '../../figlib.mjs'

const r = String.raw
const TAU = 2 * Math.PI

// small cross (into page) and dot (out of page) symbols
const cross = (x, y, s = 2.8) => circle(x, y, s, 'thin') + line(x - 2, y - 2, x + 2, y + 2, 'thin') + line(x - 2, y + 2, x + 2, y - 2, 'thin')
const dotc = (x, y, s = 2.8) => circle(x, y, s, 'thin') + dot(x, y, 1, 'pt')

export const wireField_s = (() => {
  const cx = 60, cy = 60, radii = [12, 22, 34, 48]
  const rings = radii.map((rr) => circle(cx, cy, rr, 'thin')).join('')
  const dirs = radii.map((rr) => arrow(cx + 5, cy - rr, cx - 5, cy - rr, 'arr', 4)).join('')
  const body = rings + dirs + circle(cx, cy, 3, 'ln') + dot(cx, cy, 1.5, 'pt')
    + text(65, 22, 'B', 'lbb') + text(4, 116, 'I out of page', 'lbs')
  return fig(svg(120, 120, body, 'Field of a straight wire carrying current out of the page'), r`$B=\dfrac{\mu_0 I}{2\pi r}$: circles around the wire, anticlockwise for current out of the page`)
})()

export const loopField_s = (() => {
  const cx = 60, cy = 60, R = 24, top = cy - R, bot = cy + R
  // field lines: straight through the loop (dense), each one returns outside in a hump over the top or under the bottom wire
  const L = [[-6, 22, 30], [-14, 20, 44], [6, 22, 30], [14, 20, 44]].map(([k, h, X]) => {
    const y = cy + k, s = k < 0 ? -1 : 1, yc = y + s * 1.33 * h
    return path(`M${cx - X} ${y}L${cx + X} ${y}C${cx + X + 10} ${yc} ${cx - X - 10} ${yc} ${cx - X} ${y}`, 'ln2')
  }).join('')
  const arrs = [-14, -6, 6, 14].map((k) => arrow(cx + 10, cy + k, cx + 22, cy + k, 'arr2', 4)).join('')
  const body = L + arrs + line(cx, top, cx, bot, 'ln') + dotc(cx, top, 3.2) + cross(cx, bot, 3.2) + text(4, 63, 'B', 'lbb')
  return fig(svg(120, 120, body, 'Circular current loop seen edge-on with field lines'), r`$B$ is along the axis inside the loop, dense there and weak outside`)
})()

export const solenoid = (() => {
  const xL = 70, xR = 180, cy = 66, N = 8, hw = 20, a = xL - 8, b = xR + 8
  const coil = Array.from({ length: N }, (_, i) => {
    const x = xL + ((xR - xL) * i) / (N - 1)
    return path(`M${x} ${cy - hw}a4 ${hw} 0 1 0 0 ${2 * hw}a4 ${hw} 0 1 0 0 ${-2 * hw}`, 'ln')
  }).join('')
  // each field line: straight through the coil (uniform), then a hump outside back to the other end (weak, spreading)
  const lines = [[-12, 16], [-4, 30], [4, 30], [12, 16]].map(([k, h]) => {
    const y = cy + k, yc = y + (k < 0 ? -1 : 1) * 1.33 * h
    return path(`M${a} ${y}L${b} ${y}C${b + 10} ${yc} ${a - 10} ${yc} ${a} ${y}`, 'ln2')
  }).join('')
  const arrs = [-12, -4, 4, 12].map((k) => arrow(98, cy + k, 116, cy + k, 'arr2', 4)).join('')
    + arrow(134, cy - 34, 116, cy - 34, 'arr2', 4) + arrow(134, cy + 34, 116, cy + 34, 'arr2', 4)
  const body = coil + lines + arrs + text(125, 16, 'N turns', 'lbb', 'middle') + dim(xL, 116, xR, 116) + text(125, 128, 'l', 'tx', 'middle')
  return fig(svg(250, 134, body, 'Solenoid with uniform field inside and weak field outside'), r`inside: uniform and dense, $B=\mu_0 nI$; outside: spreading and weak`)
})()

export const chargeCircle = (() => {
  const cx = 62, cy = 84, rr = 34
  // left panel: uniform field into the page, positive charge moving right bends up (F = qv x B)
  const grid = []
  for (const x of [12, 36, 60, 84, 108]) for (const y of [36, 60, 84, 108, 132]) if (Math.hypot(x - cx, y - cy) > 44) grid.push(cross(x, y))
  const left = grid.join('') + text(4, 14, 'B into page (⊗)', 'lbs') + circle(cx, cy, rr, 'ln')
    + dot(cx, cy + rr, 3, 'pt') + text(40, 124, '+q', 'lbb')
    + arrow(66, 124, 90, 124, 'arr2', 4) + text(94, 127, 'v', 'lbb')
    + arrow(cx, cy + rr - 2, cx, cy + 22, 'arr', 4) + text(68, 102, 'F', 'lbr')
    + dim(cx, cy, cx - rr, cy) + text(40, 78, 'r', 'tx') + dot(cx, cy, 1.8, 'pt')
  // right panel: v has a component along B (the axis): helix
  const helix = path(param((s) => [150 + 80 * s, cy - 16 * Math.sin(TAU * 3 * s)], 160), 'ln2')
  const right = line(125, 8, 125, 144, 'dash') + text(134, 14, 'v∥ ≠ 0: helix', 'lbs') + arrow(146, cy, 244, cy, 'arr2', 5) + text(230, 76, 'B', 'lbb')
    + helix + arrow(150, cy, 150, cy + 16, 'arr', 4) + text(132, 98, 'v⊥', 'lb')
    + arrow(150, 124, 190, 124, 'arr', 4) + text(194, 127, 'v∥', 'lb')
  return fig(svg(250, 150, left + right, 'Charge in a magnetic field: circular path and helical path'), r`$r=\dfrac{mv_\perp}{qB}$, pitch $\dfrac{2\pi mv_\parallel}{qB}$; $B$ changes only $v_\perp$`)
})()

export const forceWire = (() => {
  const P = [130, 108]
  // I along the depth axis (down-left), B along the x axis (right), F = I L x B points up
  const body = arrow(P[0], P[1], P[0] - 40, P[1] + 30, 'arr', 6) + text(98, 118, 'I', 'lbb', 'end')
    + arrow(P[0], P[1], 210, P[1], 'arr2', 6) + text(216, 112, 'B', 'lbb')
    + arrow(P[0], P[1], P[0], 38, 'arr', 6) + text(136, 44, 'F', 'lbr')
    + dot(P[0], P[1], 2.2, 'pt')
  return fig(svg(250, 150, body, 'Current, field and force, mutually perpendicular'), r`$\vec F=I\,\vec L\times\vec B$: $\vec F$ is perpendicular to both the wire and $\vec B$`)
})()

export const barMagnet_s = (() => {
  const N = [34, 60], S = [86, 60]
  const charges = [{ x: N[0], y: N[1], q: 1 }, { x: S[0], y: S[1], q: -1 }]
  const seeds = ring(N[0], N[1], 14, 3, 0.3)
  const lines = fieldLines(charges, seeds, { x0: 1, x1: 119, y0: 1, y1: 119 })
  const body = lines + rect(20, 49, 80, 22, 'fl') + text(34, 64, 'N', 'lbb', 'middle') + text(86, 64, 'S', 'lbb', 'middle')
  return fig(svg(120, 120, body, 'Field lines of a bar magnet'), r`lines leave N and enter S; inside the magnet they run from S to N`)
})()

export const galvConvert = (() => {
  // ammeter (left): G with a small shunt S in parallel
  const amm = line(10, 60, 40, 60, 'ln') + dot(10, 60, 2, 'pt') + text(4, 52, 'a', 'lbb')
    + line(40, 36, 40, 88, 'ln') + line(110, 36, 110, 88, 'ln')
    + line(40, 36, 67, 36, 'ln') + circle(75, 36, 8, 'ln') + text(75, 40, 'G', 'lbb', 'middle') + line(83, 36, 110, 36, 'ln')
    + spring(40, 88, 110, 6, 3) + text(75, 102, 'S', 'lbb', 'middle')
    + line(110, 60, 120, 60, 'ln') + dot(120, 60, 2, 'pt') + text(116, 52, 'b', 'lbb')
    + text(65, 16, 'ammeter', 'lb', 'middle')
  // voltmeter (right): G with a large series resistance R
  const volt = line(130, 60, 150, 60, 'ln') + dot(130, 60, 2, 'pt') + text(126, 52, 'c', 'lbb')
    + spring(150, 60, 190, 4, 3) + text(170, 50, 'R', 'lbb', 'middle')
    + line(190, 60, 197, 60, 'ln') + circle(205, 60, 8, 'ln') + text(205, 63, 'G', 'lbb', 'middle')
    + line(213, 60, 240, 60, 'ln') + dot(240, 60, 2, 'pt') + text(236, 52, 'd', 'lbb')
    + text(185, 16, 'voltmeter', 'lb', 'middle')
  return fig(svg(250, 110, amm + volt, 'Galvanometer converted to an ammeter (shunt) and a voltmeter (series resistance)'), r`ammeter: $S\ll G$ in parallel · voltmeter: $R\gg G$ in series`)
})()

export const hysteresis = (() => {
  const ox = 125, oy = 75, sh = 63, sb = 52, Hm = 1.5, n = 80
  // B = Bs tanh((H - Hc)/w) on the rising branch, tanh((H + Hc)/w) on the falling one; Hc sets the width, w the squareness
  const loop = (Hc, w) => {
    const up = Array.from({ length: n + 1 }, (_, i) => { const h = -Hm + (2 * Hm * i) / n; return [h, Math.tanh((h - Hc) / w)] })
    const dn = up.slice().reverse().map(([h]) => [h, Math.tanh((h + Hc) / w)])
    return pts(up.concat(dn).map(([h, b]) => [ox + sh * h, oy - sb * b]), true)
  }
  const Hc = 0.55, w = 0.35, Br = Math.tanh(Hc / w)
  const body = line(14, oy, 240, oy, 'thin') + line(ox, 10, ox, 140, 'thin')
    + path(loop(0.12, 0.12), 'dash') + path(loop(Hc, w), 'ln')
    + circle(ox, oy - sb * Br, 2.6, 'pt2') + circle(ox + sh * Hc, oy, 2.6, 'pt2')
    + text(118, 17, 'retentivity Br', 'lbb', 'end') + text(162, 90, 'coercivity Hc', 'lbb')
    + text(236, 68, 'H', 'lbb') + text(128, 12, 'B', 'lbb')
    + text(246, 143, 'steel: wide loop, solid', 'lbs', 'end') + text(246, 153, 'soft iron: narrow loop, dashed', 'lbs', 'end')
  return fig(svg(250, 156, body, 'B-H hysteresis loops for steel and soft iron'), r`loop area = energy lost per cycle; steel keeps more $B_r$ and needs a larger $H_c$`)
})()

export const cyclotron_s = (() => {
  const dees = path('M56 30A30 30 0 0 0 56 90Z', 'fl') + path('M64 30A30 30 0 0 1 64 90Z', 'fl')
  // outward spiral: crosses the gap twice per turn, each time gaining energy (radius grows with speed)
  const spiral = path(param((s) => { const rr = 2 + 24 * s, th = 6 * Math.PI * s; return [60 + rr * Math.cos(th), 60 + rr * Math.sin(th)] }, 200), 'ln2')
  // alternating source across the gap
  const src = circle(60, 14, 6, 'ln') + path(fx((x) => 14 - 2.5 * Math.sin(((x - 56) / 8) * TAU), 56, 64, 16), 'thin')
    + line(56, 30, 56, 18.5, 'ln') + line(64, 30, 64, 18.5, 'ln') + text(72, 12, 'AC source', 'lbs')
  const field = cross(12, 40) + cross(108, 40) + cross(12, 80) + cross(108, 80) + text(60, 118, 'B ⊗ (into page)', 'lbb', 'middle')
  const labels = text(33, 104, 'D₁', 'lbb', 'middle') + text(79, 104, 'D₂', 'lbb', 'middle')
  return fig(svg(120, 120, dees + spiral + src + field + labels, 'Cyclotron: two dees, outward spiral path, alternating voltage across the gap'), r`$f=\dfrac{qB}{2\pi m}$ does not depend on the radius, so the ion spirals outward`)
})()
