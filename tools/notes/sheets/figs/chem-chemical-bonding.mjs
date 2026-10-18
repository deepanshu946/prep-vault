// JEE Main Chemistry, Chemical Bonding: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, circle, dot, fig, line, svg, text } from '../../figlib.mjs'

const r = String.raw
const n1 = (v) => Math.round(v * 10) / 10
const unit = (dx, dy) => { const L = Math.hypot(dx, dy); return [dx / L, dy / L] }
const deg = (rad) => (rad * 180) / Math.PI
const ell = (x, y, rx, ry, cls = 'fl') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" class="${cls}"/>`

// outer atom: small outlined circle with its symbol
const atom = (x, y, s, rad = 6) => circle(x, y, rad, 'fl') + text(x, y + 2.6, s, 'lbs', 'middle')
// wedge bond (toward the viewer): filled triangle, wide end at the outer atom
const wedge = (x1, y1, x2, y2, w = 2.4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / L) * w, ny = ((x2 - x1) / L) * w
  return `<polygon points="${n1(x1)},${n1(y1)} ${n1(x2 + nx)},${n1(y2 + ny)} ${n1(x2 - nx)},${n1(y2 - ny)}" class="ahd2"/>`
}
// lone pair: small teardrop (ellipse) on the side where it sits
const lp = (cx, cy, dx, dy, d = 10, rx = 4.2) => {
  const [ux, uy] = unit(dx, dy), x = cx + ux * d, y = cy + uy * d
  return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${n1(rx * 0.57)}" transform="rotate(${n1(deg(Math.atan2(uy, ux)))} ${n1(x)} ${n1(y)})" class="fl"/>`
}
// central atom (dot + symbol), bonds [dx, dy, 'p' plane | 'w' wedge | 'd' dash], lone pairs [dx, dy], outer atoms labelled X.
// Rq = length of bonds off the vertical axis (equatorial), R = length of the others; lpD / lpRx size the lone pairs
const mol = ({ cx, cy, bonds = [], lps = [], sym, sx, sy, anchor = 'middle', R = 15, Rq = R, ra = 6, X = 'X', lpD = 10, lpRx = 4.2 }) => {
  const end = (dx, dy) => { const [ux, uy] = unit(dx, dy), L = dx === 0 ? R : Rq; return [cx + ux * L, cy + uy * L] }
  let s = lps.map(([dx, dy]) => lp(cx, cy, dx, dy, lpD, lpRx)).join('')
  for (const [dx, dy, t] of bonds) {
    const [x2, y2] = end(dx, dy)
    s += t === 'w' ? wedge(cx, cy, x2, y2) : line(cx, cy, x2, y2, t === 'd' ? 'dash' : 'ln')
  }
  for (const [dx, dy] of bonds) { const [x2, y2] = end(dx, dy); s += atom(x2, y2, X, ra) }
  return s + dot(cx, cy, 2.6, 'pt') + text(cx + sx, cy + sy, sym, 'lbb', anchor)
}
// name (bold) and detail lines under a shape
const cell = (cx, y0, names, rest) =>
  names.map((s, i) => text(cx, y0 + i * 9, s, 'lbb', 'middle')).join('')
  + rest.map((s, i) => text(cx, y0 + (names.length + i) * 9, s, 'lb', 'middle')).join('')

// 1. VSEPR, six shapes (3 x 2 grid)
export const vseprA = fig(svg(250, 156,
  mol({ cx: 42, cy: 27, bonds: [[-1, 0, 'p'], [1, 0, 'p']], sym: 'Be', sx: 0, sy: -7, X: 'Cl' })
  + cell(42, 56, ['linear'], ['2 bp + 0 lp, sp', 'BeCl₂, 180°'])
  + mol({ cx: 125, cy: 27, bonds: [[0, -1, 'p'], [-0.866, 0.5, 'p'], [0.866, 0.5, 'p']], sym: 'B', sx: 0, sy: 12, X: 'F' })
  + cell(125, 56, ['trigonal planar'], ['3 bp + 0 lp, sp²', 'BF₃, 120°'])
  + mol({ cx: 208, cy: 27, bonds: [[-0.866, -0.5, 'p'], [0.866, -0.5, 'p']], lps: [[0, 1]], sym: 'S', sx: 0, sy: -6, X: 'O' })
  + cell(208, 56, ['bent'], ['2 bp + 1 lp, sp²', 'SO₂, ~119°'])
  + mol({ cx: 42, cy: 105, bonds: [[-0.816, 0.577, 'p'], [0.816, 0.577, 'p'], [0, -1, 'w'], [0, 1, 'd']], sym: 'C', sx: -6, sy: -5, anchor: 'end', X: 'H' })
  + cell(42, 136, ['tetrahedral'], ['4 bp + 0 lp, sp³', 'CH₄, 109.5°'])
  + mol({ cx: 125, cy: 105, bonds: [[-0.816, 0.577, 'p'], [0.816, 0.577, 'p'], [0, -1, 'w']], lps: [[0, 1]], sym: 'N', sx: -6, sy: -5, anchor: 'end', X: 'H' })
  + cell(125, 136, ['trig. pyramidal'], ['3 bp + 1 lp, sp³', 'NH₃, 107°'])
  + mol({ cx: 208, cy: 105, bonds: [[-0.79, 0.61, 'p'], [0.79, 0.61, 'p']], lps: [[-0.5, -0.87], [0.5, -0.87]], sym: 'O', sx: 0, sy: 12, X: 'H' })
  + cell(208, 136, ['bent'], ['2 bp + 2 lp, sp³', 'H₂O, 104.5°'])),
  r`bp = bonding pairs, lp = lone pairs: each lone pair squeezes the bond angle below its ideal value`)

// 2. VSEPR, trigonal bipyramidal family (4 + 3 grid); equatorial trio at 180, 60, 300 degrees, axial bonds vertical
// equatorial plane drawn as a compressed ellipse: the two off-plane bonds sit ~30 degrees above and below horizontal
const TBP = { R: 13, Rq: 15, ra: 5, lpD: 17, lpRx: 3.4, sx: -7, sy: -9, anchor: 'end' }
export const vseprB = fig(svg(250, 162,
  mol({ cx: 31, cy: 26, ...TBP, bonds: [[0, -1, 'p'], [0, 1, 'p'], [-1, 0, 'p'], [0.5, -0.3, 'w'], [0.5, 0.3, 'd']], sym: 'P', X: 'Cl' })
  + cell(31, 56, ['trigonal', 'bipyramidal'], ['5 bp + 0 lp', 'PCl₅'])
  + mol({ cx: 94, cy: 26, ...TBP, bonds: [[0, -1, 'p'], [0, 1, 'p'], [-1, 0, 'p'], [0.5, -0.3, 'w']], lps: [[0.5, 0.3]], sym: 'S', X: 'F' })
  + cell(94, 56, ['see-saw'], ['4 bp + 1 lp', 'SF₄'])
  + mol({ cx: 156, cy: 26, ...TBP, bonds: [[0, -1, 'p'], [0, 1, 'p'], [-1, 0, 'p']], lps: [[0.5, -0.3], [0.5, 0.3]], sym: 'Cl', X: 'F' })
  + cell(156, 56, ['T-shaped'], ['3 bp + 2 lp', 'ClF₃'])
  + mol({ cx: 219, cy: 26, ...TBP, bonds: [[0, -1, 'p'], [0, 1, 'p']], lps: [[-1, 0], [0.5, -0.3], [0.5, 0.3]], sym: 'Xe', X: 'F' })
  + cell(219, 56, ['linear'], ['2 bp + 3 lp', 'XeF₂'])
  + mol({ cx: 42, cy: 110, bonds: [[0, -1, 'p'], [0, 1, 'p'], [-1, 0, 'p'], [1, 0, 'p'], [0.707, 0.707, 'w'], [-0.707, -0.707, 'd']], sym: 'S', sx: 5, sy: -9, anchor: 'start', X: 'F', ra: 4.5 })
  + cell(42, 140, ['octahedral'], ['6 bp + 0 lp', 'SF₆'])
  + mol({ cx: 125, cy: 110, bonds: [[0, -1, 'p'], [-1, 0, 'p'], [1, 0, 'p'], [0.707, 0.707, 'w'], [-0.707, 0.707, 'd']], lps: [[0, 1]], sym: 'Br', sx: 5, sy: -8, anchor: 'start', X: 'F', ra: 4.5 })
  + cell(125, 140, ['square pyramidal'], ['5 bp + 1 lp', 'BrF₅'])
  + mol({ cx: 208, cy: 110, bonds: [[0, -1, 'p'], [0, 1, 'p'], [-1, 0, 'p'], [1, 0, 'p']], lps: [[0.707, -0.707], [-0.707, 0.707]], sym: 'Xe', sx: 5, sy: 12, anchor: 'start', X: 'F', ra: 4.5 })
  + cell(208, 140, ['square planar'], ['4 bp + 2 lp', 'XeF₄'])),
  r`lone pairs take the equatorial spots first: they need more room than bonding pairs`)

// 3. MO energy diagrams, N2 (s-p mixing) and O2 (sigma 2pz below the pi pair)
const elec = (x, y, up) => (up ? arrow(x, y + 6, x, y, 'arr2', 2.5) : arrow(x, y, x, y + 6, 'arr2', 2.5))
// one orbital line from x1 to x2 (ox = diagram offset); 'ud' pair, 'u' single, '' empty; arrows sit below the line
const orb = (ox, x1, x2, y, s) => {
  const m = (x1 + x2) / 2, L = line(ox + x1, y, ox + x2, y, 'ln')
  if (s === 'ud') return L + elec(ox + m - 3, y, true) + elec(ox + m + 3, y, false)
  if (s === 'u') return L + elec(ox + m, y, true)
  return L
}
const mlab = (ox, y, s) => text(ox + 60, y - 3, s, 'lb', 'middle')
// valence atomic levels (2s, 2p) of each atom, joined to the MO levels by dashed lines
const frame = (ox, pys) => {
  let s = line(ox + 2, 132, ox + 12, 132, 'ln') + text(ox + 2, 128, '2s', 'lbs')
    + line(ox + 2, 90, ox + 12, 90, 'ln') + text(ox + 2, 86, '2p', 'lbs')
    + line(ox + 113, 132, ox + 123, 132, 'ln') + text(ox + 113, 128, '2s', 'lbs')
    + line(ox + 113, 90, ox + 123, 90, 'ln') + text(ox + 113, 86, '2p', 'lbs')
    + line(ox + 12, 132, ox + 40, 146, 'dash') + line(ox + 12, 132, ox + 40, 124, 'dash')
    + line(ox + 80, 146, ox + 113, 132, 'dash') + line(ox + 80, 124, ox + 113, 132, 'dash')
  for (const y of pys) s += line(ox + 12, 90, ox + 40, y, 'dash') + line(ox + 80, y, ox + 113, 90, 'dash')
  return s
}
const sig = (ox, y, lab, s) => orb(ox, 40, 80, y, s) + mlab(ox, y, lab)
const pi = (ox, y, lab, sl, sr) => orb(ox, 40, 58, y, sl) + orb(ox, 62, 80, y, sr) + mlab(ox, y, lab)
const N2 = (ox) => frame(ox, [102, 84, 62, 40]) + text(ox + 62, 12, 'N₂ (and ≤ 14 e⁻)', 'lbb', 'middle')
  + text(ox + 62, 22, 'σ1s, σ*1s not shown', 'lbs', 'middle')
  + sig(ox, 146, 'σ2s', 'ud') + sig(ox, 124, 'σ*2s', 'ud') + pi(ox, 102, 'π2p', 'ud', 'ud')
  + sig(ox, 84, 'σ2pz', 'ud') + pi(ox, 62, 'π*2p', '', '') + sig(ox, 40, 'σ*2pz', '')
  + text(ox + 62, 164, 'BO = 3, diamagnetic', 'lbb', 'middle')
const O2 = (ox) => frame(ox, [108, 88, 66, 40]) + text(ox + 62, 12, 'O₂ (more than 14 e⁻)', 'lbb', 'middle')
  + text(ox + 62, 22, 'σ1s, σ*1s not shown', 'lbs', 'middle')
  + sig(ox, 146, 'σ2s', 'ud') + sig(ox, 124, 'σ*2s', 'ud') + sig(ox, 108, 'σ2pz', 'ud')
  + pi(ox, 88, 'π2p', 'ud', 'ud') + pi(ox, 66, 'π*2p', 'u', 'u') + sig(ox, 40, 'σ*2pz', '')
  + text(ox + 62, 164, 'BO = 2, paramagnetic', 'lbb', 'middle') + text(ox + 62, 173, '(2 unpaired)', 'lb', 'middle')
export const moDiagrams = fig(svg(250, 178, N2(0) + O2(125) + line(125, 4, 125, 174, 'thin'),
  'Molecular orbital energy diagrams of N2 (sigma 2pz above the pi pair) and O2 (sigma 2pz below the pi pair)'),
  r`at $\mathrm{O_2}$ the order of $\sigma_{2p_z}$ and $\pi_{2p}$ changes; bond order $=\tfrac12(N_b-N_a)$`)

// 4. Bond dipoles (+ to -, toward the more electronegative atom) and the net molecular dipole (red, head at the negative end)
const dip = (a, b, c, off = 3.5) => {
  const [ux, uy] = unit(b[0] - a[0], b[1] - a[1]); let [nx, ny] = [-uy, ux]
  const mx = (a[0] + b[0]) / 2 - c[0], my = (a[1] + b[1]) / 2 - c[1]
  if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny }
  const P = (t) => [a[0] + (b[0] - a[0]) * t + nx * off, a[1] + (b[1] - a[1]) * t + ny * off]
  const p = P(0.25), q = P(0.75)
  return arrow(p[0], p[1], q[0], q[1], 'arr2', 3)
}
const plus = (x, y) => text(x, y, '+', 'lbb', 'start')
const atomAt = (x, y, s, rad = 5) => circle(x, y, rad, 'fl') + text(x, y + 2.6, s, 'lbs', 'middle')
export const dipoleVectors = fig(svg(250, 114,
  // CO2: linear, two equal bond dipoles pointing to the O atoms, net zero
  line(27, 38.5, 15, 38.5) + line(27, 41.5, 15, 41.5) + line(35, 38.5, 47, 38.5) + line(35, 41.5, 47, 41.5)
  + atomAt(11, 40, 'O') + atomAt(51, 40, 'O') + dot(31, 40, 2.4, 'pt') + text(31, 34, 'C', 'lbb', 'middle')
  + arrow(27, 24, 15, 24, 'arr2', 3) + arrow(35, 24, 47, 24, 'arr2', 3)
  + text(31, 86, 'μ = 0', 'lb', 'middle')
  + text(31, 100, 'CO₂, linear', 'lbs', 'middle') + text(31, 108, 'dipoles cancel', 'lbs', 'middle')
  // H2O: bent, net along the bisector toward O
  + line(94, 60, 74, 44, 'ln') + line(94, 60, 114, 44, 'ln')
  + dip([74, 44], [94, 60], [94, 50]) + dip([114, 44], [94, 60], [94, 50])
  + atomAt(94, 60, 'O', 5.5) + atomAt(74, 44, 'H') + atomAt(114, 44, 'H')
  + arrow(94, 14, 94, 52, 'arr', 5) + plus(98, 18)
  + text(94, 86, 'μ = 1.85 D', 'lb', 'middle')
  + text(94, 100, 'H₂O, bent', 'lbs', 'middle') + text(94, 108, 'along bisector', 'lbs', 'middle')
  // NH3: pyramid, net along the axis toward N
  + line(156, 28, 138, 60, 'ln') + line(156, 28, 174, 60, 'ln') + line(156, 28, 148, 52, 'ln')
  + dip([138, 60], [156, 28], [156, 44]) + dip([174, 60], [156, 28], [156, 44])
  + atomAt(156, 28, 'N', 5.5) + atomAt(138, 60, 'H') + atomAt(174, 60, 'H') + atomAt(148, 52, 'H')
  + arrow(156, 74, 156, 38, 'arr', 5) + plus(160, 78)
  + text(156, 86, 'μ = 1.47 D', 'lb', 'middle')
  + text(156, 100, 'NH₃, pyramid', 'lbs', 'middle') + text(156, 108, 'along axis to N', 'lbs', 'middle')
  // NF3: same pyramid, bond dipoles point to F and oppose the lone-pair moment, so the net is small
  + line(219, 28, 201, 60, 'ln') + line(219, 28, 237, 60, 'ln') + line(219, 28, 211, 52, 'ln')
  + dip([219, 28], [201, 60], [219, 44]) + dip([219, 28], [237, 60], [219, 44])
  + atomAt(219, 28, 'N', 5.5) + atomAt(201, 60, 'F') + atomAt(237, 60, 'F') + atomAt(211, 52, 'F')
  + arrow(219, 19, 219, 8, 'arr2', 3) + text(225, 15, 'lp', 'lbs')
  + text(219, 86, 'μ = 0.23 D', 'lb', 'middle')
  + text(219, 100, 'NF₃, bonds oppose', 'lbs', 'middle') + text(219, 108, 'the lone-pair moment', 'lbs', 'middle')),
  r`net dipole $\vec\mu$ points from $+$ to $-$; bond dipoles add or cancel according to the geometry`)

// 5. Orbital overlap sketches: sigma (end-on, along the axis) and pi (sideways)
export const overlapTypes = fig(svg(250, 108,
  // (a) s-s sigma: two circles overlapping head-on
  text(31, 12, 's–s σ', 'lbb', 'middle') + line(4, 46, 58, 46, 'dash')
  + circle(23, 46, 11, 'fl') + circle(39, 46, 11, 'fl') + text(17, 49, '+', 'lbb', 'middle') + text(45, 49, '+', 'lbb', 'middle')
  + text(31, 84, 'end-on', 'lbs', 'middle')
  // (b) s-p sigma: circle and one lobe of a p dumbbell
  + text(94, 12, 's–p σ', 'lbb', 'middle') + line(67, 46, 121, 46, 'dash')
  + circle(88, 46, 10, 'fl') + text(88, 49, '+', 'lbb', 'middle')
  + ell(103, 46, 8, 5.5) + text(103, 49, '−', 'lbb', 'middle')
  + text(94, 84, 'end-on', 'lbs', 'middle')
  // (c) p-p sigma: two dumbbells end to end, lobes overlapping on the axis
  + text(156, 12, 'p–p σ', 'lbb', 'middle') + line(129, 46, 183, 46, 'dash')
  + ell(140, 46, 6, 5) + ell(154, 46, 6, 5) + ell(158, 46, 6, 5) + ell(172, 46, 6, 5)
  + dot(147, 46, 2, 'pt') + dot(165, 46, 2, 'pt')
  + text(140, 49, '+', 'lbb', 'middle') + text(172, 49, '−', 'lbb', 'middle')
  + text(156, 84, 'end-on', 'lbs', 'middle')
  // (d) p-p pi: parallel dumbbells side by side, overlap above and below the axis
  + text(219, 12, 'p–p π', 'lbb', 'middle') + line(192, 46, 246, 46, 'dash')
  + dot(213, 46, 2, 'pt') + dot(225, 46, 2, 'pt')
  + circle(213, 36, 7, 'fl') + circle(225, 36, 7, 'fl') + circle(213, 56, 7, 'fl') + circle(225, 56, 7, 'fl')
  + text(213, 39, '+', 'lbb', 'middle') + text(225, 39, '+', 'lbb', 'middle')
  + text(213, 59, '−', 'lbb', 'middle') + text(225, 59, '−', 'lbb', 'middle')
  + text(219, 83, 'sideways,', 'lbs', 'middle') + text(219, 91, 'above and below', 'lbs', 'middle') + text(219, 99, 'the axis', 'lbs', 'middle'),
  'Sigma overlaps (s-s, s-p, p-p end-on) along the axis, and a pi overlap of two parallel p orbitals sideways'),
  r`sigma: end-on, along the axis; pi: sideways, a nodal plane contains the axis`)

// 6. Born-Haber cycle for NaCl: levels short lines, up arrows left of centre, lattice and electron-gain arrows right of centre
export const bornHaber_s = fig(svg(120, 152,
  line(3, 110, 58, 110, 'ln') + line(46, 88, 58, 88, 'ln') + line(46, 66, 58, 66, 'ln')
  + line(46, 14, 70, 14, 'ln') + line(56, 44, 70, 44, 'ln') + line(3, 140, 70, 140, 'ln')
  + arrow(52, 110, 52, 88, 'arr2', 3) + arrow(52, 88, 52, 66, 'arr2', 3) + arrow(52, 66, 52, 14, 'arr2', 3)
  + arrow(64, 14, 64, 44, 'arr2', 3) + arrow(64, 44, 64, 140, 'arr2', 3)
  + arrow(3, 110, 3, 140, 'arr', 3)
  + text(44, 101, 'ΔsubH (Na)', 'lbs', 'end')
  + text(44, 74, 'ΔdissH/2', 'lbs', 'end') + text(44, 82, '(Cl)', 'lbs', 'end')
  + text(44, 43, 'IE (Na)', 'lbs', 'end')
  + text(44, 56, 'lattice', 'lbs', 'end') + text(44, 64, 'enthalpy', 'lbs', 'end')
  + text(68, 31, 'ΔegH (Cl)', 'lbs')
  + text(8, 127, 'ΔfH', 'lbb')
  + text(74, 13, 'Na⁺(g)+e⁻', 'lbs') + text(74, 21.5, '+ Cl(g)', 'lbs')
  + text(74, 43, 'Na⁺(g)+', 'lbs') + text(74, 51.5, 'Cl⁻(g)', 'lbs')
  + text(74, 65, 'Na(g)', 'lbs') + text(74, 73.5, '+ Cl(g)', 'lbs')
  + text(74, 87, 'Na(g)', 'lbs') + text(74, 95.5, '+ ½Cl₂(g)', 'lbs')
  + text(74, 109, 'Na(s)', 'lbs') + text(74, 117.5, '+ ½Cl₂(g)', 'lbs')
  + text(74, 141, 'NaCl(s)', 'lbs'),
  'Born-Haber cycle for NaCl: sublimation, dissociation, ionisation, electron gain, lattice enthalpy and the enthalpy of formation'),
  r`$\Delta_fH=\Delta_{sub}H+IE+\tfrac12\Delta_{diss}H+\Delta_{eg}H-U$ ($U$ positive)`)
