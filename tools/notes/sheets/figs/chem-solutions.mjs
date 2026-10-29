// JEE Main Chemistry, Solutions: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, dim, dot, fig, line, path, pts, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
const sub = (base, s) => `${base}<tspan baseline-shift="sub" font-size="7">${s}</tspan>`

// 1. Raoult's law: three vapour-pressure-against-composition panels (ideal, positive, negative deviation)
const rpanel = (ox, total, dashedIdeal, title, sub1, bottom) => {
  const ax = ox + 16, X = (x) => ax + 56 * x, Y = (p) => 100 - 66 * p
  const ideal = (x) => 0.3 + 0.62 * x
  const curve = pts(Array.from({ length: 61 }, (_, i) => { const x = i / 60; return [X(x), Y(total(x))] }))
  let body = text(ox + 40, 10, title, 'lbb', 'middle') + (sub1 ? text(ox + 40, 20, sub1, 'lbs', 'middle') : '')
    + arrow(ax, 100, ax, 28, 'arr2', 4) + arrow(ax, 100, ax + 62, 100, 'arr2', 4)
    + text(ax - 3, 31, 'p', 'tx', 'end')
    + text(ax, 111, '0', 'lbs', 'middle') + text(ax + 56, 111, '1', 'lbs', 'middle')
    + text(ax + 28, 111, sub('x', 'B'), 'lb', 'middle')
    + path(curve, 'ln')
    + (dashedIdeal ? line(X(0), Y(0.3), X(1), Y(0.92), 'dash') : '')
    + text(ox + 40, 122, bottom, 'lbs', 'middle')
  return body
}
export const raoultPlots = (() => {
  const A = 0.3, B = 0.92
  // ideal panel: total line plus the two partial pressures (dashed), p_A° and p_B° marked on the axis
  const ax = 18, Y = (p) => 100 - 66 * p
  const ideal = rpanel(2, (x) => A + (B - A) * x, false, 'ideal', '', sub('Δ', 'mix') + 'H = 0, ΔV = 0')
    + line(ax, Y(A), ax + 56, Y(0), 'dash') + line(ax, Y(0), ax + 56, Y(B), 'dash')
    + dot(ax, Y(A), 2.4, 'pt') + dot(ax, Y(B), 2.4, 'pt')
    + line(ax - 2, Y(A), ax + 2, Y(A), 'thin') + line(ax - 2, Y(B), ax + 2, Y(B), 'thin')
    + text(ax - 4, Y(A) + 3, sub('p', 'A') + '°', 'lbs', 'end') + text(ax - 4, Y(B) + 3, sub('p', 'B') + '°', 'lbs', 'end')
  const pos = rpanel(85, (x) => A + (B - A) * x + 0.16 * Math.sin(Math.PI * x), true, 'positive', 'deviation', sub('Δ', 'mix') + 'H &gt; 0, ΔV &gt; 0')
  const neg = rpanel(168, (x) => A + (B - A) * x - 0.14 * Math.sin(Math.PI * x), true, 'negative', 'deviation', sub('Δ', 'mix') + 'H &lt; 0, ΔV &lt; 0')
  return fig(svg(250, 126, ideal + pos + neg, 'Vapour pressure against mole fraction: ideal line with partial pressures, positive and negative deviations'),
    r`Raoult: $p_A = x_A\,p_A^\circ$; deviations show up as curves above or below the straight ideal line`)
})()

// 2. Azeotropes: liquid (lower) and vapour (upper) boiling-point curves that touch at the azeotrope
const azeo = (x0, xs, e, d) => {
  const X = (x) => x0 + 92 * x, Y = (T) => 100 - 60 * T
  const L = (x) => e(x) - d(x), V = (x) => e(x) + d(x)
  const curve = (f) => pts(Array.from({ length: 61 }, (_, i) => { const x = i / 60; return [X(x), Y(f(x))] }))
  return { X, Y, body: path(curve(L), 'ln') + path(curve(V), 'ln2') + xs }
}
export const azeotropes = (() => {
  // minimum (x* = 0.55): e has its minimum there; d = 0 at the azeotrope and at the pure ends
  const xl = 0.55, el = (x) => 0.25 + (x - xl) ** 2 * (2.929 + 1.721 * (x - xl))
  const dl = (x) => 1.5 * Math.sin(Math.PI * x) * (x - xl) ** 2
  // maximum (x* = 0.45)
  const xr = 0.45, er = (x) => 0.85 - (x - xr) ** 2 * (1.83 - 0.322 * (x - xr))
  const dr = (x) => 1.5 * Math.sin(Math.PI * x) * (x - xr) ** 2
  const frame = (x0) => arrow(x0, 100, x0, 34, 'arr2', 4) + arrow(x0, 100, x0 + 100, 100, 'arr2', 4)
    + text(x0 - 3, 30, 'T', 'tx', 'end') + text(x0, 111, '0', 'lbs', 'middle') + text(x0 + 92, 111, '1', 'lbs', 'middle')
    + text(x0 + 46, 111, sub('x', 'B'), 'lb', 'middle')
  const Lft = azeo(22, frame(22), el, dl), Rgt = azeo(150, frame(150), er, dr)
  const yMin = Lft.Y(0.25), xMin = Lft.X(xl), yMax = Rgt.Y(0.85), xMax = Rgt.X(xr)
  const body = text(68, 10, 'minimum-boiling', 'lbb', 'middle') + text(68, 20, 'positive deviation', 'lbs', 'middle')
    + Lft.body + dot(xMin, yMin, 2.4, 'pt')
    + text(xMin, 96, 'azeotrope, lowest T', 'lbb', 'middle')
    + text(196, 10, 'maximum-boiling', 'lbb', 'middle') + text(196, 20, 'negative deviation', 'lbs', 'middle')
    + Rgt.body + dot(xMax, yMax, 2.4, 'pt')
    + text(xMax, 33, 'azeotrope,', 'lbb', 'middle') + text(xMax, 42, 'highest T', 'lbb', 'middle')
    + text(68, 122, 'ethanol + water (95.6%)', 'lbs', 'middle')
    + text(196, 122, sub('HNO', '3') + ' + water (68%)', 'lbs', 'middle')
  return fig(svg(250, 126, body, 'Boiling point against composition for a minimum-boiling and a maximum-boiling azeotrope'),
    'an azeotrope boils at constant composition and cannot be separated by distillation')
})()

// 3. Vapour pressure against temperature: boiling point rise and freezing point fall
export const colligativeDiagram = (() => {
  const X = (u) => 40 + 190 * u, Y = (P) => 124 - 68 * P
  const S = (u) => Math.exp(1.6 * (u - 0.7))           // pure solvent liquid, p = 1 atm at u = 0.7
  const k = 0.7                                         // mole fraction of solvent in the solution
  const ut = 0.25, Pt = S(ut)                           // triple point of the solvent
  const solid = (u) => Pt + 2 * (u - ut)                // steep solid-liquid line
  // freezing point of the solution: where k S(u) meets the solid line (bisection)
  let lo = 0.05, hi = ut
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (k * S(m) - solid(m) > 0) lo = m; else hi = m }
  const uf = (lo + hi) / 2, ub = 0.7 + Math.log(1 / k) / 1.6
  const curve = (f, a, b) => pts(Array.from({ length: 61 }, (_, i) => { const u = a + ((b - a) * i) / 60; return [X(u), Y(f(u))] }))
  const body = arrow(30, 124, 30, 14, 'arr2', 4) + arrow(30, 124, 244, 124, 'arr2', 4)
    + text(22, 18, 'p', 'tx', 'end') + text(236, 138, 'T', 'tx', 'end')
    + path(curve(solid, 0.1, 0.3), 'thin')
    + path(curve(S, ut, 1), 'ln')
    + path(curve((u) => k * S(u), uf, 1), 'ln2')
    + line(40, Y(1), 232, Y(1), 'dash') + text(36, Y(1) - 6, '1 atm', 'lbs')
    + line(X(0.7), Y(1), X(0.7), 124, 'dash') + line(X(ub), Y(1), X(ub), 124, 'dash')
    + line(X(uf), Y(k * S(uf)), X(uf), 124, 'dash') + line(X(ut), Y(Pt), X(ut), 124, 'dash')
    + dot(X(0.7), Y(1), 2.4, 'pt') + dot(X(ub), Y(1), 2.4, 'pt')
    + dot(X(uf), Y(k * S(uf)), 2.4, 'pt2') + dot(X(ut), Y(Pt), 2.4, 'pt')
    + dim(X(0.7), 134, X(ub), 134) + dim(X(uf), 134, X(ut), 134)
    + text(X(0.7), 146, sub('T', 'b') + '°', 'lb', 'middle') + text(X(ub), 146, sub('T', 'b'), 'lb', 'middle')
    + text(X(uf), 146, sub('T', 'f'), 'lb', 'middle') + text(X(ut), 146, sub('T', 'f') + '°', 'lb', 'middle')
    + text((X(0.7) + X(ub)) / 2, 158, sub('ΔT', 'b'), 'lbb', 'middle')
    + text((X(uf) + X(ut)) / 2, 158, sub('ΔT', 'f'), 'lbb', 'middle')
    + text(120, 70, 'solvent', 'lb', 'middle') + text(135, 108, 'solution', 'lb', 'middle')
    + text(36, 100, 'solid', 'lb')
  return fig(svg(250, 164, body, 'Vapour pressure against temperature for pure solvent and solution, with boiling point rise and freezing point fall'),
    r`solute lowers vapour pressure: boiling point rises by $\Delta T_b$, freezing point falls by $\Delta T_f$`)
})()

// 4. U-tube osmosis (120 wide)
export const osmosisTube_s = (() => {
  const body = path('M20 14V116H100V14', 'wall') + path('M34 14V102H86V14', 'wall')
    + rect(86, 40, 14, 62, 'fl') + rect(60, 102, 26, 14, 'fl')
    + line(34, 60, 108, 60, 'dash') + line(20, 60, 34, 60, 'thin')
    + `<path d="M60 99V119" class="wall" style="stroke-dasharray:3 2"/>`
    + arrow(46, 106, 72, 106, 'arr2', 3) + arrow(46, 112, 72, 112, 'arr2', 3)
    + text(60, 96, 'solvent flow', 'lbs', 'middle')
    + dim(108, 40, 108, 60) + text(112, 53, 'h', 'tx')
    + text(27, 8, 'pure solvent', 'lbs', 'middle') + text(93, 8, 'solution', 'lbs', 'middle')
    + text(60, 130, 'membrane', 'lbs', 'middle')
  return fig(svg(120, 140, body, 'U-tube osmosis: solvent flows through a semipermeable membrane into the solution arm, which rises by h'),
    r`osmotic pressure $\pi = h\rho g$ balances the flow; $\pi = CRT$`)
})()

// 5. Reverse osmosis (120 wide)
export const reverseOsmosis_s = (() => {
  const body = path('M14 20V110H106V20', 'wall')
    + rect(16, 40, 42, 70, 'fl') + line(16, 40, 58, 40, 'wall')
    + `<path d="M60 26V110" class="wall" style="stroke-dasharray:3 2"/>`
    + arrow(37, 6, 37, 36, 'arr', 6) + text(44, 14, 'p &gt; π', 'lbb')
    + text(37, 82, 'salt water', 'lbs', 'middle') + text(85, 62, 'pure water', 'lbs', 'middle')
    + arrow(48, 96, 72, 96, 'arr2', 3) + arrow(48, 104, 72, 104, 'arr2', 3)
    + text(76, 88, 'water', 'lbs')
    + text(60, 118, 'membrane', 'lbs', 'middle')
  return fig(svg(120, 120, body, 'Reverse osmosis: pressure above the osmotic pressure pushes pure water through the membrane'),
    r`pressure above $\pi$ reverses the flow: desalination`)
})()

// 6. Henry's law: solubility against partial pressure (120 wide)
export const henryPlot_s = (() => {
  const body = arrow(14, 100, 14, 8, 'arr2', 4) + arrow(14, 100, 116, 100, 'arr2', 4)
    + text(9, 8, 'x', 'tx', 'end') + text(114, 108, 'p', 'tx', 'end')
    + `<text x="0" y="0" transform="translate(9 64) rotate(-90)" class="lbs" text-anchor="middle">solubility</text>`
    + line(14, 100, 100, 14, 'ln') + text(20, 28, 'lower K' + sub('', 'H'), 'lbs') + text(20, 37, 'more soluble', 'lbs')
    + line(14, 100, 116, 84, 'ln2')
    + text(116, 66, 'higher K' + sub('', 'H'), 'lbs', 'end')
    + text(116, 75, 'less soluble', 'lbs', 'end')
  return fig(svg(120, 110, body, "Henry's law: solubility of a gas against its partial pressure, the steeper line is the more soluble gas"),
    r`slope of each line $=1/K_H$: a larger $K_H$, a less soluble gas`)
})()
