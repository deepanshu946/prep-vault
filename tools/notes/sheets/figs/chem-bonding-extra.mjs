// JEE Main Chemistry, Chemical Bonding: hand-built figures (main session): VSEPR shape galleries with wedge / dash bonds and lone pairs, and a to-scale Born-Haber cycle.
// vseprA / vseprB are drawn in a 600-wide viewBox so they can run the full page width with small, crisp labels.
import { arrow, circle, dot, fig, line, path, svg, text } from '../../figlib.mjs'

const r = String.raw
const n1 = (v) => Math.round(v * 10) / 10

// ---- drawing pieces (all coordinates relative to the central atom at (cx, cy))
const atomC = (x, y, s) => circle(x, y, 6.2, 'fl') + text(x, y + 2.8, s, 'lbs', 'middle')
const wedge = (x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  const sx = x1 + ux * 3, sy = y1 + uy * 3, ex = x2 - ux * 6.2, ey = y2 - uy * 6.2
  return `<polygon points="${n1(sx)},${n1(sy)} ${n1(ex + nx * 3.4)},${n1(ey + ny * 3.4)} ${n1(ex - nx * 3.4)},${n1(ey - ny * 3.4)}" class="ahd2"/>`
}
const dashed = (x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  let s = ''
  for (let k = 0; k < 6; k++) {
    const t = 3 + ((L - 9.2) * k) / 5, w = 0.5 + k * 0.55, px = x1 + ux * t, py = y1 + uy * t
    s += line(px - nx * w, py - ny * w, px + nx * w, py + ny * w, 'fline')
  }
  return s
}
// a lone pair: a soft ellipse along the direction (dx, dy) with two electron dots
const lp = (x, y, dx, dy) => {
  const a = (Math.atan2(dy, dx) * 180) / Math.PI, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L
  return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="8.5" ry="4.6" transform="rotate(${n1(a)} ${n1(x)} ${n1(y)})" class="fl"/>`
    + dot(x - ux * 2.6, y - uy * 2.6, 1.2) + dot(x + ux * 2.6, y + uy * 2.6, 1.2)
}
/** One shape. ligs: [kind, dx, dy, label] with kind 's' solid, 'w' wedge, 'd' dash, 'p' lone pair (label ignored). */
function shape(cx, cy, centre, ligs) {
  let g = ''
  // back (dashed) first, then plane, then front (wedge), so overlaps read correctly
  for (const [k, dx, dy] of ligs) {
    if (k === 'd') g += dashed(cx, cy, cx + dx, cy + dy)
  }
  for (const [k, dx, dy] of ligs) {
    if (k === 's') g += line(cx, cy, cx + dx, cy + dy, 'ln')
    if (k === 'w') g += wedge(cx, cy, cx + dx, cy + dy)
  }
  for (const [k, dx, dy] of ligs) if (k === 'p') g += lp(cx + dx * 0.78, cy + dy * 0.78, dx, dy)
  for (const [k, dx, dy, s] of ligs) if (k !== 'p') g += atomC(cx + dx, cy + dy, s)
  g += circle(cx, cy, 7, 'fl') + text(cx, cy + 3, centre, 'lbb', 'middle')
  return g
}
const caption = (x, y, name, bplp, ex) => {
  const parts = name.length > 12 && name.includes(' ') ? [name.slice(0, name.indexOf(' ')), name.slice(name.indexOf(' ') + 1)] : [name]
  const a = bplp.replace(/^SN \d: /, '').replace(/,? ?sp.*$/, '')
  return parts.map((t, i) => text(x, y + i * 9, t, 'lbb', 'middle')).join('') + text(x, y + parts.length * 9, a, 'lbs', 'middle') + text(x, y + parts.length * 9 + 9, ex, 'lb', 'middle')
}
const L = 27, h = L * 0.866, c = L * 0.5

// ---------- A: SN 2, 3 and 4 (six shapes), 600 x 130
const cell = 520 / 6, X = (i) => cell * (i + 0.5)
export const vseprA = fig(svg(520, 131,
  shape(X(0), 40, 'Be', [['s', -L, 0, 'Cl'], ['s', L, 0, 'Cl']]) + caption(X(0), 85, 'linear', 'SN 2: 2 bp, sp', 'BeCl₂  180°')
  + shape(X(1), 40, 'B', [['s', 0, -L, 'F'], ['s', -h, c, 'F'], ['s', h, c, 'F']]) + caption(X(1), 85, 'trigonal planar', 'SN 3: 3 bp, sp²', 'BF₃  120°')
  + shape(X(2), 38, 'S', [['s', -h * 0.97, c * 1.1, 'O'], ['s', h * 0.97, c * 1.1, 'O'], ['p', 0, -22]]) + caption(X(2), 85, 'bent', 'SN 3: 2 bp + 1 lp, sp²', 'SO₂  ~119°')
  + shape(X(3), 40, 'C', [['s', 0, -L, 'H'], ['s', -L * 0.85, L * 0.55, 'H'], ['w', L * 0.55, L * 0.75, 'H'], ['d', L * 0.85, -L * 0.3, 'H']]) + caption(X(3), 85, 'tetrahedral', 'SN 4: 4 bp, sp³', 'CH₄  109.5°')
  + shape(X(4), 38, 'N', [['s', -L * 0.9, L * 0.6, 'H'], ['w', L * 0.15, L * 0.95, 'H'], ['d', L * 0.9, L * 0.45, 'H'], ['p', 0, -22]]) + caption(X(4), 85, 'trigonal pyramidal', 'SN 4: 3 bp + 1 lp, sp³', 'NH₃  107°')
  + shape(X(5), 38, 'O', [['s', -h * 0.85, c * 1.15, 'H'], ['s', h * 0.85, c * 1.15, 'H'], ['p', -12, -19], ['p', 12, -19]]) + caption(X(5), 85, 'bent', 'SN 4: 2 bp + 2 lp, sp³', 'H₂O  104.5°'), ''),
  r`bp = bond pairs, lp = lone pairs; wedge bond toward the viewer, dashed bond away; each lone pair squeezes the bond angle below its ideal value`)

// ---------- B: SN 5 and 6 (seven shapes), 600 x 134
const cell7 = 520 / 7, Y = (i) => cell7 * (i + 0.5), LB = 22
const ax = LB * 0.95
export const vseprB = fig(svg(520, 142,
  shape(Y(0), 42, 'P', [['s', 0, -ax, 'Cl'], ['s', 0, ax, 'Cl'], ['s', -LB * 1.0, 0, 'Cl'], ['w', LB * 0.62, LB * 0.55, 'Cl'], ['d', LB * 0.62, -LB * 0.55, 'Cl']]) + caption(Y(0), 90, 'trigonal bipyramidal', 'SN 5: 5 bp, sp³d', 'PCl₅')
  + shape(Y(1), 42, 'S', [['s', 0, -ax, 'F'], ['s', 0, ax, 'F'], ['w', LB * 0.62, LB * 0.55, 'F'], ['d', LB * 0.62, -LB * 0.55, 'F'], ['p', -LB * 1.0, 0]]) + caption(Y(1), 90, 'see-saw', 'SN 5: 4 bp + 1 lp, sp³d', 'SF₄')
  + shape(Y(2), 42, 'Cl', [['s', 0, -ax, 'F'], ['s', 0, ax, 'F'], ['s', -LB * 1.0, 0, 'F'], ['p', LB * 0.62, LB * 0.55], ['p', LB * 0.62, -LB * 0.55]]) + caption(Y(2), 90, 'T-shaped', 'SN 5: 3 bp + 2 lp, sp³d', 'ClF₃')
  + shape(Y(3), 42, 'Xe', [['s', 0, -ax, 'F'], ['s', 0, ax, 'F'], ['p', -LB * 1.0, 0], ['p', LB * 0.62, LB * 0.55], ['p', LB * 0.62, -LB * 0.55]]) + caption(Y(3), 90, 'linear', 'SN 5: 2 bp + 3 lp, sp³d', 'XeF₂')
  + shape(Y(4), 42, 'S', [['s', 0, -ax, 'F'], ['s', 0, ax, 'F'], ['s', -LB * 1.0, 0, 'F'], ['s', LB * 1.0, 0, 'F'], ['w', -LB * 0.5, LB * 0.62, 'F'], ['d', LB * 0.5, -LB * 0.62, 'F']]) + caption(Y(4), 90, 'octahedral', 'SN 6: 6 bp, sp³d²', 'SF₆  90°')
  + shape(Y(5), 42, 'Br', [['s', 0, -ax, 'F'], ['s', -LB * 1.0, 0, 'F'], ['s', LB * 1.0, 0, 'F'], ['w', -LB * 0.5, LB * 0.62, 'F'], ['d', LB * 0.5, -LB * 0.62, 'F'], ['p', 0, ax * 0.9]]) + caption(Y(5), 90, 'square pyramidal', 'SN 6: 5 bp + 1 lp, sp³d²', 'BrF₅')
  + shape(Y(6), 42, 'Xe', [['s', -LB * 1.0, 0, 'F'], ['s', LB * 1.0, 0, 'F'], ['w', -LB * 0.5, LB * 0.62, 'F'], ['d', LB * 0.5, -LB * 0.62, 'F'], ['p', 0, -ax * 0.9], ['p', 0, ax * 0.9]]) + caption(Y(6), 90, 'square planar', 'SN 6: 4 bp + 2 lp, sp³d²', 'XeF₄'), ''),
  r`in a trigonal bipyramid the lone pairs sit in the equatorial plane (more room); in a square planar molecule the two lone pairs are trans`)

// ---------- Born-Haber for NaCl, to scale: 0.2 px per kJ/mol (sub 108, 1/2 diss 121, IE 496, eg -349, U 787, formation -411)
export const bornHaber = (() => {
  const k = 0.2, yIE = 34, yDis = yIE + 496 * k, ySub = yDis + 121 * k, y1 = ySub + 108 * k, yEG = yIE + 349 * k, yNaCl = y1 + 411 * k
  const lvl = (x0, x1, y) => line(x0, y, x1, y, 'ln')
  const lab = (x, y, a, b) => text(x, y - 11, a, 'lbs', 'middle') + text(x, y - 3.5, b, 'lbs', 'middle')
  let g = ''
  g += lvl(4, 50, y1) + lab(27, y1, 'Na(s)', '+ ½Cl₂(g)')
  g += lvl(58, 104, ySub) + lab(81, ySub, 'Na(g)', '+ ½Cl₂(g)')
  g += lvl(112, 158, yDis) + lab(135, yDis, 'Na(g)', '+ Cl(g)')
  g += lvl(112, 158, yIE) + lab(135, yIE, 'Na⁺(g) + e⁻', '+ Cl(g)')
  g += lvl(184, 230, yEG) + lab(207, yEG, 'Na⁺(g)', '+ Cl⁻(g)')
  g += line(4, yNaCl, 230, yNaCl, 'ln') + text(228, yNaCl + 9, 'NaCl(s)', 'lbs', 'end')
  // connectors and arrows
  g += arrow(54, y1, 54, ySub, 'arr2', 4) + line(50, y1, 54, y1, 'thin') + line(54, ySub, 58, ySub, 'thin')
  g += arrow(108, ySub, 108, yDis, 'arr2', 4) + line(104, ySub, 108, ySub, 'thin') + line(108, yDis, 112, yDis, 'thin')
  g += arrow(164, yDis, 164, yIE, 'arr2', 5) + line(158, yDis, 164, yDis, 'thin') + line(158, yIE, 164, yIE, 'thin')
  g += line(164, yIE, 176, yIE, 'thin') + line(176, yEG, 184, yEG, 'thin') + arrow(176, yIE, 176, yEG, 'arr', 5)
  g += arrow(207, yEG, 207, yNaCl, 'arr', 5)
  g += arrow(14, y1, 14, yNaCl, 'arr', 5)
  g += text(60, (y1 + ySub) / 2 + 3, 'ΔsubH +108', 'lbs') + text(111, (ySub + yDis) / 2 + 3, '½ΔdissH +121', 'lbs')
  g += text(160, (yDis + yIE) / 2 + 3, 'IE +496', 'lbb', 'end') + text(180, (yIE + yEG) / 2 + 4, 'ΔegH −349', 'lbb')
  g += text(203, (yEG + yNaCl) / 2 + 3, 'U  −787', 'lbb', 'end') + text(19, (y1 + yNaCl) / 2 + 3, 'ΔfH −411', 'lbr')
  return fig(svg(250, n1(yNaCl + 14), g, 'Born-Haber cycle for NaCl drawn to scale'),
    r`to scale in kJ mol$^{-1}$: $+108,\ +121,\ +496,\ -349,\ -787$ give $\Delta_fH=-411$`)
})()
