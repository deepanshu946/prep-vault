// JEE Main Physics, Atoms and Nuclei: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, arrowhead, dim, dot, fig, fx, line, path, pts, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
const D2R = Math.PI / 180

// 1. Hydrogen energy levels, heights proportional to energy (n = 1 at the bottom, E = 0 at the top)
export const hLevels = (() => {
  const yOf = (E) => 18 + (Math.abs(E) * 132) / 13.6
  // [label, energy, label height (spread apart where the top levels crowd together)]
  const L = [['∞', 0, 12], ['5', -0.54, 21], ['4', -0.85, 30], ['3', -1.51, 39], ['2', -3.4, 51], ['1', -13.6, 150]]
  const eV = { '0': '0 eV', '-0.54': '−0.54 eV', '-0.85': '−0.85 eV', '-1.51': '−1.51 eV', '-3.4': '−3.40 eV', '-13.6': '−13.6 eV' }
  let body = ''
  for (const [n, E, ly] of L) {
    const y = yOf(E)
    body += line(58, y, 200, y, 'ln')
    body += text(4, ly + 3, `n = ${n}`, 'lb')
    if (Math.abs(ly - y) > 0.5) body += line(33, ly, 57, y, 'thin') + line(200, y, 205, ly, 'thin')
    body += text(208, ly + 3, eV[String(E)], 'lbs')
  }
  const y = Object.fromEntries(L.map(([n, E]) => [n, yOf(E)]))
  // Lyman (red): to n = 1
  body += arrow(112, y['2'], 112, y['1'] - 2, 'arr', 5) + arrow(126, y['3'], 126, y['1'] - 2, 'arr', 5) + arrow(140, y['4'], 140, y['1'] - 2, 'arr', 5)
  // Balmer (theme colour): to n = 2
  body += arrow(176, y['3'], 176, y['2'] - 2, 'arr2', 4) + arrow(186, y['4'], 186, y['2'] - 2, 'arr2', 4) + arrow(196, y['5'], 196, y['2'] - 2, 'arr2', 4)
  // Paschen (accent line): to n = 3, short transitions
  body += line(152, y['4'], 152, y['3'] - 1, 'fline') + arrowhead(152, y['3'] - 1, Math.PI / 2, 'ahd2', 3)
  body += line(162, y['5'], 162, y['3'] - 1, 'fline') + arrowhead(162, y['3'] - 1, Math.PI / 2, 'ahd2', 3)
  // series legend in the free space (swatches use the same arrow classes)
  body += arrow(6, 74, 22, 74, 'arr', 4) + text(27, 77, 'Lyman (UV)', 'lb')
  body += arrow(6, 88, 22, 88, 'arr2', 4) + text(27, 91, 'Balmer (visible)', 'lb')
  body += line(6, 102, 22, 102, 'fline') + arrowhead(22, 102, 0, 'ahd2', 3) + text(27, 105, 'Paschen (IR)', 'lb')
  return fig(svg(250, 170, body, 'Hydrogen energy levels with Lyman, Balmer and Paschen transitions'),
    r`lines of each series are the transitions to $n_1=1,\,2,\,3$: $\dfrac1\lambda=R\left(\dfrac1{n_1^2}-\dfrac1{n^2}\right)$`)
})()

// Catmull-Rom spline through data points (x, y); returns the sampled points
const spline = (P, n = 14) => {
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

// 2. Binding energy per nucleon against mass number (x: A 0..240, y: 0..9 MeV)
export const bindingCurve = (() => {
  const X = (A) => 34 + A * 0.8417, Y = (be) => 118 - be * 11.56
  const data = [[2, 1.1], [4, 7.1], [6, 5.3], [7, 5.6], [9, 6.5], [12, 7.7], [16, 8.0], [30, 8.5], [56, 8.8], [120, 8.5], [200, 7.9], [238, 7.6]]
  const curve = pts(spline(data.map(([A, be]) => [X(A), Y(be)])))
  let body = arrow(34, 118, 34, 12, 'arr2', 4) + arrow(34, 118, 240, 118, 'arr2', 4)
    + path(curve, 'ln')
    + line(X(56), 118, X(56), Y(8.8), 'dash') + text(X(56) + 4, 30, 'Fe-56', 'lbb')
    + text(36, 9, 'BE / A (MeV)', 'lb')
    + text(29, 121, '0', 'lbs', 'end') + text(29, Y(2) + 3, '2', 'lbs', 'end') + text(29, Y(4) + 3, '4', 'lbs', 'end')
    + text(29, Y(6) + 3, '6', 'lbs', 'end') + text(29, Y(8) + 3, '8', 'lbs', 'end')
    + [40, 80, 120, 160, 200].map((A) => text(X(A), 129, String(A), 'lbs', 'middle')).join('')
    + text(236, 134, 'A', 'lbb', 'end')
    // He-4 small bump
    + dot(X(4), Y(7.1), 2.4, 'pt2') + text(X(4) + 7, Y(7.1) + 9, 'He-4', 'lbs')
    // fusion (left slope, red, pointing right) and fission (right slope, red, pointing left)
    + arrow(48, 72, 76, 59, 'arr', 5) + text(48, 83, 'fusion', 'lbr')
    + arrow(226, 60, 176, 46, 'arr', 5) + text(201, 73, 'fission', 'lbr', 'middle')
  return fig(svg(250, 140, body, 'Binding energy per nucleon against mass number, peaking near iron'),
    'the peak near iron explains why both fusion of light nuclei and fission of heavy nuclei release energy')
})()

// 3. Rutherford scattering of an alpha particle (b = 40, theta = 45 degrees, nucleus at (150, 80))
export const alphaScatter = (() => {
  const F = [150, 80], b = 40, th = 45 * D2R
  const e = 1 / Math.sin(th / 2), p = b * Math.sqrt(e * e - 1)   // hyperbola with the nucleus at its focus
  const w = ((180 + 45) / 2) * D2R                                // direction of closest approach (bisector)
  const r0 = 2 * b * Math.tan(th / 2)                              // head-on closest approach
  // the deflected path, sampled from the left edge until it leaves the top
  const P = []
  for (let psi = 50.5; psi >= -60; psi -= 0.25) {
    const den = e * Math.cos(psi * D2R) - 1
    if (den <= 0) break
    const rr = p / den, a = w + psi * D2R
    const sx = F[0] + rr * Math.cos(a), sy = F[1] - rr * Math.sin(a)
    if (sy < 1 || sx > 249) break
    P.push([sx, sy])
  }
  // outgoing asymptote: at distance b from the nucleus, direction theta above the incoming one
  const foot = [F[0] - b * Math.sin(th), F[1] - b * Math.cos(th)], d = [Math.cos(th), -Math.sin(th)]
  const tI = (40 - foot[1]) / d[1], I = [foot[0] + tI * d[0], 40]
  const tE = (0 - foot[1]) / d[1], E = [foot[0] + tE * d[0], 0]
  const arc = []
  for (let i = 0; i <= 12; i++) { const a = (-th * i) / 12; arc.push([I[0] + 18 * Math.cos(a), I[1] + 18 * Math.sin(a)]) }
  const mid = Math.floor(P.length * 0.35), ang = Math.atan2(P[mid + 1][1] - P[mid][1], P[mid + 1][0] - P[mid][0])
  const r0x = F[0] - r0
  let body = line(60, 40, I[0], 40, 'dash') + line(I[0], I[1], E[0], E[1], 'dash')
    + path(pts(P), 'ln') + arrowhead(P[mid][0], P[mid][1], ang, 'ahd2', 4)
    + path(pts(arc), 'thin') + text(I[0] + 25, I[1] - 9, 'θ', 'lbb')
    + line(10, 80, r0x, 80, 'dash')
    + dim(40, 40, 40, 80) + text(46, 62, 'b', 'tx')
    + dim(r0x, 92, F[0], 92) + text((r0x + F[0]) / 2, 103, 'r₀', 'tx', 'middle')
    + dot(F[0], F[1], 3, 'pt2') + text(F[0] + 7, F[1] + 4, 'nucleus', 'lbb')
    + text(16, 30, 'α', 'lbb')
  return fig(svg(250, 140, body, 'Rutherford scattering: deflected alpha path, impact parameter, scattering angle and head-on closest approach'),
    r`impact parameter $b$, scattering angle $\theta$ and distance of closest approach $r_0$ (head-on, $b=0$)`)
})()

// 4. Radioactive decay N = N0 exp(-lambda t), with half-life guides (x in half-lives)
export const decayCurve_s = (() => {
  const x0 = 28, y0 = 92, per = 32, N0 = 74
  const f = (x) => y0 - N0 * 2 ** (-(x - x0) / per)
  const body = arrow(x0, y0, x0, 8, 'arr2', 4) + arrow(x0, y0, 116, y0, 'arr2', 4)
    + path(fx(f, x0, 114, 80), 'ln')
    + line(x0, y0 - N0 / 2, x0 + per, y0 - N0 / 2, 'dash') + line(x0 + per, y0 - N0 / 2, x0 + per, y0, 'dash')
    + line(x0, y0 - N0 / 4, x0 + 2 * per, y0 - N0 / 4, 'dash') + line(x0 + 2 * per, y0 - N0 / 4, x0 + 2 * per, y0, 'dash')
    + dot(x0 + per, y0 - N0 / 2, 2.4, 'pt') + dot(x0 + 2 * per, y0 - N0 / 4, 2.4, 'pt') + dot(x0, y0 - N0, 2.4, 'pt')
    + text(23, y0 - N0 + 3, 'N₀', 'lb', 'end') + text(23, y0 - N0 / 2 + 3, 'N₀/2', 'lbs', 'end') + text(23, y0 - N0 / 4 + 3, 'N₀/4', 'lbs', 'end')
    + text(x0 + per, 103, 'T½', 'lbs', 'middle') + text(x0 + 2 * per, 103, '2T½', 'lbs', 'middle')
    + text(112, 103, 't', 'tx', 'middle') + text(32, 12, 'N', 'tx')
  return fig(svg(120, 110, body, 'Exponential decay of N against time with half-life guide lines'),
    r`$N=N_0e^{-\lambda t}$, every $T_{1/2}$ halves $N$`)
})()
