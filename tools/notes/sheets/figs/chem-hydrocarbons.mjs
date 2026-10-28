// JEE Main Chemistry, Hydrocarbons (alkanes conformations, electrophilic aromatic substitution): figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), _w are 520 wide (drawn 180 mm), the rest 250 wide. Labels are plain SVG text, no $ maths.
import { arrow, circle, dot, fig, line, path, pts, svg, text } from '../../figlib.mjs'

const r = String.raw
const n1 = (v) => Math.round(v * 10) / 10
const rad = (deg) => (deg * Math.PI) / 180

// Catmull-Rom spline through nodes [[x,y]...], n samples per segment (cubic interpolation)
const spline = (P, n = 20) => {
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
// cosine-eased segments between nodes: flat at every node (exact maxima and minima), smooth between
const eased = (P, n = 24) => {
  const out = []
  for (let i = 0; i < P.length - 1; i++) {
    const [x0, y0] = P[i], [x1, y1] = P[i + 1]
    for (let k = 0; k < n; k++) {
      const t = k / n, e = (1 - Math.cos(Math.PI * t)) / 2
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * e])
    }
  }
  out.push(P[P.length - 1])
  return out
}

// ---- Newman projection: centre (cx,cy); front bonds from the centre, back bonds from the circle edge; [deg, label] lists
const newman = (cx, cy, front, back) => {
  let g = circle(cx, cy, 26, 'ln') + dot(cx, cy, 2.2, 'pt')
  for (const [a, s] of front) {
    const ex = cx + 22 * Math.cos(rad(a)), ey = cy - 22 * Math.sin(rad(a))
    g += line(cx, cy, ex, ey, 'ln') + text(cx + 31 * Math.cos(rad(a)), cy - 31 * Math.sin(rad(a)) + 3, s, s === 'H' ? 'lbs' : 'lb', 'middle')
  }
  for (const [a, s] of back) {
    const x1 = cx + 26 * Math.cos(rad(a)), y1 = cy - 26 * Math.sin(rad(a))
    const x2 = cx + 34 * Math.cos(rad(a)), y2 = cy - 34 * Math.sin(rad(a))
    g += line(x1, y1, x2, y2, 'ln') + text(cx + 43 * Math.cos(rad(a)), cy - 43 * Math.sin(rad(a)) + 3, s, s === 'H' ? 'lbs' : 'lb', 'middle')
  }
  return g
}

// 4. Four Newman projections: ethane staggered and eclipsed, butane anti and gauche
export const newman_w = (() => {
  const cy = 72
  const cells = [
    [65, ['ethane staggered', 'dihedral 60°'],
      newman(65, cy, [[90, 'H'], [210, 'H'], [330, 'H']], [[270, 'H'], [30, 'H'], [150, 'H']])],
    [195, ['ethane eclipsed', 'dihedral 0°'],
      newman(195, cy, [[90, 'H'], [210, 'H'], [330, 'H']], [[98, 'H'], [218, 'H'], [338, 'H']])],
    [325, ['butane anti', 'dihedral 180°'],
      newman(325, cy, [[90, 'CH₃'], [210, 'H'], [330, 'H']], [[270, 'CH₃'], [30, 'H'], [150, 'H']])],
    [455, ['butane gauche', 'dihedral 60°'],
      newman(455, cy, [[90, 'CH₃'], [210, 'H'], [330, 'H']], [[30, 'CH₃'], [150, 'H'], [270, 'H']])],
  ]
  const body = cells.map(([x, [t1, t2], g]) => text(x, 10, t1, 'lbb', 'middle') + text(x, 20, t2, 'lbs', 'middle') + g).join('')
  return fig(svg(520, 120, body, 'Newman projections along the C-C bond: ethane staggered and eclipsed, butane anti and gauche'),
    'Newman projections looking along the C–C bond; the back carbon is drawn behind the circle')
})()

// 5. Butane torsion: energy against dihedral angle about C2–C3
export const torsion = (() => {
  const X = (deg) => 30 + (210 * deg) / 360, Y = (e) => 98 - 3.8 * e
  const data = [[0, 19], [60, 3.8], [120, 16], [180, 0], [240, 16], [300, 3.8], [360, 19]]
  const curve = spline(data).map(([d, e]) => [X(d), Y(e)])
  let g = line(30, 102, 240, 102, 'thin') + line(30, 102, 30, 22, 'thin')
  for (const t of [0, 60, 120, 180, 240, 300, 360]) g += text(X(t), 112, String(t), 'lbs', 'middle')
  for (const e of [0, 5, 10, 15, 20]) g += text(26, Y(e) + 2.5, String(e), 'lbs', 'end')
  g += path(pts(curve), 'ln')
  for (const [d, e] of [[60, 3.8], [300, 3.8], [180, 0]]) g += circle(X(d), Y(e), 2, 'pt')
  for (const [d, e] of [[0, 19], [360, 19], [120, 16], [240, 16]]) g += circle(X(d), Y(e), 2, 'pt2')
  g += text(4, 12, 'energy (kJ/mol)', 'lbs')
  g += text(36, 22, 'fully eclipsed (19)', 'lb')
  g += text(X(120), 32, 'eclipsed (16)', 'lb', 'middle') + text(X(240), 32, 'eclipsed (16)', 'lb', 'middle')
  g += text(X(180), 84, 'anti', 'lbb', 'middle')
  g += text(X(60), 96, 'gauche (3.8)', 'lbb', 'middle')
  g += text(135, 122, 'dihedral angle about C2–C3 (°)', 'lbs', 'middle')
  return fig(svg(250, 125, g, 'Butane torsional energy against dihedral angle, with anti and gauche minima and eclipsed maxima'),
    'anti is the most stable conformer of butane, then gauche, then the eclipsed forms')
})()

// 6. Electrophilic aromatic substitution: energy profile with the arenium (sigma) complex
export const arenium = (() => {
  const nodes = [[20, 78], [40, 78], [70, 78], [100, 30], [130, 62], [165, 52], [195, 80], [215, 84], [235, 84]]
  let g = arrow(14, 110, 14, 16, 'arr2', 4) + arrow(14, 110, 244, 110, 'arr2', 4)
    + text(18, 14, 'energy', 'lbs') + text(125, 122, 'reaction progress', 'lbs', 'middle')
    + path(pts(eased(nodes)), 'ln')
    + text(20, 70, 'C₆H₆ + E⁺', 'lb')
    + text(100, 22, 'TS1 (rate-determining)', 'lb', 'middle')
    + text(165, 44, 'TS2', 'lb', 'middle')
    + text(125, 90, 'arenium ion (σ-complex)', 'lb', 'middle')
    + text(240, 104, 'C₆H₅E + H⁺', 'lb', 'end')
  return fig(svg(250, 125, g, 'Electrophilic aromatic substitution energy profile with two transition states and an arenium ion'),
    r`the first step loses aromaticity (slow); the second restores it (fast)`)
})()
