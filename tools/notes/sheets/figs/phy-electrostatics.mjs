// JEE Main Physics, Electrostatics: figures for the cheat sheet. Each export is a ready-to-embed figure (fig(svg, caption)).
// Names ending _s are drawn 58 mm wide (viewBox 120); the rest 90 mm wide (viewBox 250). Labels are plain SVG text, no $ maths.
import { arrow, arrowhead, circle, dim, dot, fieldLines, fig, fx, line, path, pts, rect, ring, svg, text } from '../../figlib.mjs'

const r = String.raw
const RAD = Math.PI / 180

// ---------------------------------------------------------------- field lines
const box = { x0: 2, x1: 118, y0: 2, y1: 98 }

export const fieldPoint_s = (() => {
  const body = fieldLines([{ x: 60, y: 50, q: 1 }], ring(60, 50, 8, 7.5), box)
    + circle(60, 50, 6, 'fl') + text(60, 53, '+', 'lbb', 'middle')
  return fig(svg(120, 100, body, 'Field lines of an isolated positive charge'), r`Lines leave a $+$ charge radially and run out to infinity; arrows point along $\vec E$`)
})()

export const fieldDipole_s = (() => {
  const seeds = [...ring(40, 50, 8, 7.5), ...[120, 150, 180, 210, 240].map((d) => [80 + 7.5 * Math.cos(d * RAD), 50 + 7.5 * Math.sin(d * RAD), -1])]
  const body = fieldLines([{ x: 40, y: 50, q: 1 }, { x: 80, y: 50, q: -1 }], seeds, box)
    + circle(40, 50, 6, 'fl') + text(40, 53, '+', 'lbb', 'middle')
    + circle(80, 50, 6, 'fl') + text(80, 53, '−', 'lbb', 'middle')
  return fig(svg(120, 100, body, 'Field lines of an electric dipole'), r`Lines start on $+q$ and end on $-q$; none are closed loops`)
})()

export const fieldLike_s = (() => {
  const seeds = [...ring(40, 50, 8, 7.5, 22.5 * RAD), ...ring(80, 50, 8, 7.5, 22.5 * RAD)]
  const body = fieldLines([{ x: 40, y: 50, q: 1 }, { x: 80, y: 50, q: 1 }], seeds, box)
    + circle(40, 50, 6, 'fl') + text(40, 53, '+', 'lbb', 'middle')
    + circle(80, 50, 6, 'fl') + text(80, 53, '+', 'lbb', 'middle')
    + dot(60, 50, 2.2, 'pt2')
  return fig(svg(120, 100, body, 'Field lines of two equal like charges'), r`Like charges repel, so lines bend away from each other; the red dot is the neutral point where $E=0$`)
})()

// ---------------------------------------------------------------- dipole
export const dipoleGeometry = (() => {
  const body = line(20, 80, 230, 80, 'dash')
    + arrow(60, 62, 100, 62, 'arr') + text(80, 56, 'p', 'tx', 'middle')
    + circle(60, 80, 8, 'fl') + text(60, 84, '−', 'lbb', 'middle')
    + circle(100, 80, 8, 'fl') + text(100, 84, '+', 'lbb', 'middle')
    + dim(80, 96, 190, 96) + text(135, 91, 'r', 'tx', 'middle')
    + dot(190, 80, 2.6, 'pt2') + arrow(196, 80, 228, 80, 'arr2') + text(212, 74, 'E', 'tx', 'middle') + text(190, 110, 'axial point', 'lbs', 'end')
    + line(80, 88, 80, 135, 'dash') + text(86, 118, 'r', 'tx')
    + dot(80, 135, 2.6, 'pt2') + arrow(75, 135, 47, 135, 'arr2') + text(60, 128, 'E', 'tx', 'middle') + text(88, 138, 'equatorial point', 'lbs')
  return fig(svg(250, 150, body, 'Dipole with axial and equatorial points'), r`On the axis $E=2kp/r^3$ along $\vec p$; on the equator $E=kp/r^3$ opposite to $\vec p$`)
})()

export const dipoleTorque = (() => {
  const cx = 125, cy = 90, a = 40 * RAD, d = 25
  const qp = [cx + d * Math.cos(a), cy - d * Math.sin(a)], qm = [cx - d * Math.cos(a), cy + d * Math.sin(a)]
  const pe = [cx + 40 * Math.cos(a), cy - 40 * Math.sin(a)]
  const body = [18, 30, 42].map((y) => arrow(30, y, 210, y, 'arr2')).join('') + text(216, 34, 'E', 'tx')
    + arrow(cx, cy, pe[0], pe[1], 'arr') + text(pe[0] + 4, pe[1] - 4, 'p', 'tx')
    + circle(qp[0], qp[1], 7, 'fl') + text(qp[0], qp[1] + 3, '+', 'lbb', 'middle')
    + circle(qm[0], qm[1], 7, 'fl') + text(qm[0], qm[1] + 3, '−', 'lbb', 'middle')
    + path(`M${(cx + 16).toFixed(1)} ${cy}A16 16 0 0 0 ${(cx + 16 * Math.cos(a)).toFixed(1)} ${(cy - 16 * Math.sin(a)).toFixed(1)}`, 'ln2') + text(147, 102, 'θ', 'lbb')
    + arrow(152, 74, 168, 74, 'arr') + text(152, 88, '+qE', 'lbr')
    + arrow(98, 106, 78, 106, 'arr') + text(66, 100, '−qE', 'lbr')
    + path(`M${(cx + 52 * Math.cos(a)).toFixed(1)} ${(cy - 52 * Math.sin(a)).toFixed(1)}A52 52 0 0 1 ${cx + 52} ${cy}`, 'ln2')
    + arrowhead(cx + 52, cy, Math.PI / 2, 'ahd2') + text(181, 70, 'τ', 'lbb')
  return fig(svg(250, 150, body, 'Dipole in a uniform field'), r`Equal and opposite forces $+qE$ and $-qE$ form a couple: $\tau=pE\sin\theta$ turns $\vec p$ towards $\vec E$`)
})()

// ---------------------------------------------------------------- Gauss law
export const gaussLine_s = (() => {
  const body = rect(40, 22, 40, 68, 'fl') + line(60, 8, 60, 104, 'ln2') + text(64, 16, 'λ', 'tx')
    + arrow(38, 40, 22, 40, 'arr2') + text(12, 36, 'E', 'tx')
    + arrow(82, 40, 98, 40, 'arr2') + text(102, 36, 'E', 'tx')
    + arrow(38, 72, 22, 72, 'arr2') + arrow(82, 72, 98, 72, 'arr2')
    + dim(114, 22, 114, 90) + text(117, 60, 'l', 'tx')
    + dim(60, 100, 80, 100) + text(70, 109, 'r', 'tx', 'middle')
  return fig(svg(120, 110, body, 'Cylindrical Gaussian surface around a line charge'), r`Cylinder of length $l$ and radius $r$: $E$ is radial and equal over the curved face, flux $=E\,2\pi r l$`)
})()

export const gaussSheet_s = (() => {
  const body = rect(42, 40, 36, 30, 'fl') + line(8, 55, 112, 55, 'ln2') + text(10, 50, 'σ', 'tx')
    + arrow(60, 36, 60, 14, 'arr2') + text(66, 20, 'E', 'tx')
    + arrow(60, 74, 60, 96, 'arr2') + text(66, 94, 'E', 'tx')
    + text(82, 38, 'A', 'lbb')
  return fig(svg(120, 110, body, 'Pillbox Gaussian surface through a charged sheet'), r`Only the two end faces (area $A$ each) carry flux: $2EA=\sigma A/\varepsilon_0$`)
})()

export const gaussSphere_s = (() => {
  const cx = 60, cy = 58
  const at = (a, rr) => [cx + rr * Math.cos(a * RAD), cy - rr * Math.sin(a * RAD)]
  const arrows = [0, 60, 120, 180, 240, 300].map((a) => { const [x1, y1] = at(a, 31), [x2, y2] = at(a, 42); return arrow(x1, y1, x2, y2, 'arr2') }).join('')
  const body = circle(cx, cy, 12, 'fl') + text(cx, cy + 4, '+', 'lbr', 'middle') + circle(cx, cy, 28, 'dash')
    + arrows + dim(cx, cy, cx, 30) + text(64, 44, 'r', 'tx') + text(104, 52, 'E', 'tx')
  return fig(svg(120, 110, body, 'Spherical Gaussian surface around a charged sphere'), r`Sphere of radius $r$ concentric with the charge: $E\,4\pi r^2=q/\varepsilon_0$`)
})()

export const gaussGraphs = (() => {
  // Left panel: E against r. Right panel: V against r. Both use r/R from 0 to 2, R marked on the axis.
  const eAt = (x0) => (x) => 130 - 100 * (45 / (x - x0)) ** 2
  const vAt = (x0) => (x) => 130 - 64 * (45 / (x - x0))
  const E = 28, V = 158
  const axes = (x0) => line(x0, 20, x0, 130, 'wall') + line(x0, 130, x0 + 90, 130, 'wall') + text(x0 + 45, 142, 'R', 'tx', 'middle') + text(x0 + 88, 142, 'r', 'tx', 'end')
  const left = axes(E) + text(4, 12, 'E against r', 'lbb')
    + line(E, 130, E + 45, 130, 'ln2') + line(E + 45, 130, E + 45, 30, 'ln2') + line(E, 130, E + 45, 30, 'ln')
    + path(fx(eAt(E), E + 45, E + 90, 80), 'ln')
    + text(82, 40, 'shell', 'lbb') + text(40, 124, 'solid sphere', 'lb')
  const right = axes(V) + text(134, 12, 'V against r', 'lbb')
    + line(V, 66, V + 45, 66, 'ln2') + path(fx((x) => 130 - 64 * (3 - ((x - V) / 45) ** 2) / 2, V, V + 45, 60), 'ln')
    + path(fx(vAt(V), V + 45, V + 90, 60), 'ln')
    + text(V + 4, 24, 'solid sphere', 'lb') + text(V + 4, 80, 'shell', 'lbb')
  const body = left + right
  return fig(svg(250, 150, body, 'E and V against r for a thin shell and a solid sphere'), r`Both give $E_R$ at $R$ and fall as $1/r^2$ outside; inside, the shell has $E=0$, $V$ constant, and the solid sphere has $E\propto r$, $V=\tfrac{1}{2}(3-r^2/R^2)V_R$`)
})()

// ---------------------------------------------------------------- capacitor with dielectric
export const slabCapacitor = (() => {
  const body = rect(60, 78, 130, 32, 'fl')
    + line(60, 36, 190, 36, 'wall') + line(60, 110, 190, 110, 'wall')
    + text(56, 62, 'air', 'lbs')
    + arrow(80, 46, 80, 68, 'arr2') + arrow(120, 46, 120, 68, 'arr2')
    + arrow(80, 88, 80, 100, 'arr2') + arrow(120, 88, 120, 100, 'arr2')
    + text(140, 100, 'K', 'lbb')
    + dim(46, 36, 46, 110) + text(40, 76, 'd', 'tx', 'end')
    + dim(200, 78, 200, 110) + text(206, 98, 't', 'tx')
    + text(196, 30, '+Q', 'lbr') + text(196, 122, '−Q', 'lbr')
  return fig(svg(250, 150, body, 'Parallel plate capacitor with a dielectric slab'), r`Slab of thickness $t$ and constant $K$ in gap $d$: $C=\varepsilon_0A/[(d-t)+t/K]$`)
})()

// ---------------------------------------------------------------- conductor shell
export const shellInduced = (() => {
  const cx = 100, cy = 80
  const annulus = (R1, R2) => `<path d="M${cx - R2} ${cy}A${R2} ${R2} 0 1 0 ${cx + R2} ${cy}A${R2} ${R2} 0 1 0 ${cx - R2} ${cy}Z M${cx - R1} ${cy}A${R1} ${R1} 0 1 0 ${cx + R1} ${cy}A${R1} ${R1} 0 1 0 ${cx - R1} ${cy}Z" fill-rule="evenodd" class="fl"/>`
  const at = (a, rr) => [cx + rr * Math.cos(a * RAD), cy - rr * Math.sin(a * RAD)]
  const minus = [0, 45, 135, 180, 225, 270, 315].map((a) => { const [x, y] = at(a, 30); return text(x, y + 3, '−', 'lbb', 'middle') }).join('')
  const plus = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const [x, y] = at(a, 64); return text(x, y + 3, '+', 'lbr', 'middle') }).join('')
  const fieldOut = [22.5, 112.5, 202.5, 292.5].map((a) => { const [x1, y1] = at(a, 70), [x2, y2] = at(a, 82); return arrow(x1, y1, x2, y2, 'arr2') }).join('')
  const body = annulus(44, 56) + circle(cx, cy, 14, 'fl') + text(cx, cy + 3, '+q', 'lbr', 'middle')
    + minus + plus + fieldOut
    + text(cx, 50, 'cavity', 'lbb', 'middle') + text(172, 84, 'conductor', 'lb')
  return fig(svg(250, 160, body, 'Charged sphere inside a conducting spherical shell'), r`Inner $+q$ induces $-q$ on the inner surface and $+q$ on the outer; $E=0$ in the metal, and outside the field is that of charge $+q$ at the centre`)
})()
