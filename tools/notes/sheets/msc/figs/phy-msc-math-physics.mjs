import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Spherical curvilinear volume element (r, theta, phi)
export const figCurvilinear = (() => {
  const ox = 66, oy = 114
  const body = arrow(ox, oy, ox, 18, 'ax') + arrow(ox, oy, 182, oy, 'ax') + arrow(ox, oy, 24, 140, 'ax')
    + text(ox + 6, 22, 'z', 'tx') + text(186, oy + 4, 'y', 'tx') + text(16, 144, 'x', 'tx')
    + line(ox, oy, 134, 46, 'ln') + dot(134, 46, 2.8, 'pt2')
    + line(ox, oy, 134, 122, 'dash') + line(134, 46, 134, 122, 'dash')
    + path(`M${ox} ${oy - 26}A26 26 0 0 1 ${ox + 18.4} ${oy - 18.4}`, 'ln2')
    + path(`M${ox - 16} ${oy + 10}A22 10 0 0 0 ${ox + 22} ${oy + 3}`, 'ln2')
    + text(ox + 18, oy - 28, 'θ', 'lbr') + text(ox + 6, oy + 18, 'φ', 'lbr') + text(104, 72, 'r', 'lbb')
    + text(144, 44, '(r, θ, φ)', 'lbb')
    + text(156, 76, 'hᵣ=1', 'lbs') + text(156, 88, 'h_θ=r', 'lbs') + text(156, 100, 'h_φ=r sinθ', 'lbs')
  return fig(svg(250, 148, body, 'Spherical polar coordinates and scale factors'), r`Orthogonal scale factors give $dV=h_1h_2h_3\,dq_1dq_2dq_3=r^2\sin\theta\,dr\,d\theta\,d\phi$`)
})()

// 2. Complex upper-half-plane semicircle & indented real-axis contour
export const figContour = (() => {
  const cx = 125, y0 = 96, R = 70
  const semi = path(`M${cx - R} ${y0}A${R} ${R} 0 0 1 ${cx + R} ${y0}`, 'ln')
  const base = line(cx - R, y0, cx - 15, y0, 'ln') + path(`M${cx - 15} ${y0}A15 15 0 0 1 ${cx + 15} ${y0}`, 'ln2') + line(cx + 15, y0, cx + R, y0, 'ln')
  const axes = line(16, y0, 234, y0, 'ax') + line(cx, y0 + 14, cx, 10, 'ax')
  const poles = dot(cx - 32, 52, 2.8, 'pt2') + dot(cx + 32, 52, 2.8, 'pt2') + dot(cx, y0, 2.8, 'pt2')
  const body = axes + semi + base + poles + arrow(cx + 50, y0 - 50, cx + 44, y0 - 55, 'arr2', 4.5)
    + text(228, y0 - 5, 'Re z', 'lbs', 'end') + text(cx + 5, 16, 'Im z', 'lbs')
    + text(cx - 36, 44, 'z₁', 'lbr', 'end') + text(cx + 36, 44, 'z₂', 'lbr')
    + text(cx + 56, 26, 'C_R (Jordan)', 'lbb') + text(cx + 18, y0 + 12, 'indent: −iπ Res', 'lbr')
  return fig(svg(250, 114, body, 'Upper-half-plane semicircular and indented contour'), r`Upper semicircle encloses poles with $\mathrm{Im}\,z>0$; small indent adds $\pm i\pi\,\mathrm{Res}$`)
})()

// 3. Branch cut for sqrt(z) / ln(z) and keyhole contour
export const figBranchCut = (() => {
  const cx = 96, cy = 60, R = 42
  const body = line(14, cy, 236, cy, 'ax') + line(cx, 10, cx, 108, 'ax')
    + line(cx, cy, 224, cy, 'arr') + dot(cx, cy, 3, 'pt2')
    + path(`M${cx + 12} ${cy - 4}L${cx + R} ${cy - 4}A${R} ${R} 0 1 0 ${cx + R} ${cy + 4}L${cx + 12} ${cy + 4}A12 12 0 1 1 ${cx + 12} ${cy - 4}`, 'ln')
    + text(cx - 18, cy - 6, 'z=0', 'lbr', 'end') + text(156, cy - 10, 'arg=0', 'lbb') + text(156, cy + 16, 'arg=2π', 'lbb')
    + text(194, 22, 'branch cut', 'lbr') + text(cx + R + 6, 30, 'keyhole', 'lbs')
  return fig(svg(250, 114, body, 'Keyhole contour around a branch cut along positive real axis'), r`Crossing a branch cut shifts $\ln z$ by $2\pi i$ and flips the sign of $z^{1/2}$`)
})()

// 4. Special functions: Legendre P_0, P_1, P_2, P_3 on [-1, 1]
export const figSpecialFn = (() => {
  const x0 = 26, x1 = 224, cx = 125, cy = 68, sx = 94, sy = 44
  const X = (u) => cx + u * sx, Y = (v) => cy - v * sy
  const body = line(x0, cy, x1, cy, 'ax') + line(cx, 14, cx, 122, 'ax')
    + line(X(-1), Y(1), X(1), Y(1), 'thin')
    + path(fx((x) => { const u = (x - cx) / sx; return Y(u) }, X(-1), X(1), 60), 'dash')
    + path(fx((x) => { const u = (x - cx) / sx; return Y(0.5 * (3 * u * u - 1)) }, X(-1), X(1), 90), 'ln')
    + path(fx((x) => { const u = (x - cx) / sx; return Y(0.5 * (5 * u ** 3 - 3 * u)) }, X(-1), X(1), 90), 'ln2')
    + text(X(-1), cy + 12, '−1', 'lbs', 'middle') + text(X(1), cy + 12, '+1', 'lbs', 'middle')
    + text(X(0.65), Y(1.06), 'P₀=1', 'lbs') + text(X(-0.62), Y(-0.42), 'P₁', 'lbs')
    + text(X(0.86), Y(0.68), 'P₂', 'lbb') + text(X(0.32), Y(-0.56), 'P₃', 'lbr')
  return fig(svg(250, 130, body, 'Legendre polynomials P0, P1, P2, P3 on [-1, 1]'), r`$P_l(1)=1$, $P_l(-1)=(-1)^l$; $P_l$ has $l$ distinct zeros in $(-1,1)$`)
})()

// 5. Green's function slope discontinuity at x = xi
export const figSturmGreen = (() => {
  const x0 = 24, x1 = 226, y0 = 28, yb = 104, xi = 112
  const body = line(x0, y0, x1, y0, 'ax') + line(x0, y0, x0, yb, 'ax') + line(x1, y0, x1, yb, 'ax')
    + line(x0, y0, xi, 92, 'ln') + line(xi, 92, x1, y0, 'ln') + line(xi, y0, xi, 92, 'dash')
    + dot(xi, 92, 2.8, 'pt2')
    + text(x0, y0 - 6, '0', 'lbs', 'middle') + text(x1, y0 - 6, 'L', 'lbs', 'middle') + text(xi, y0 - 6, 'ξ', 'lbr', 'middle')
    + text(xi + 8, 96, "ΔG'(ξ) = 1/p(ξ)", 'lbr')
    + text(62, 80, 'G₁(x,ξ)', 'lbb', 'end') + text(172, 80, 'G₂(x,ξ)', 'lbb', 'start')
  return fig(svg(250, 114, body, 'Dirichlet Green function cusp at x equals xi'), r`$G(x,\xi)$ is continuous at $x=\xi$ with a slope jump of $1/p(\xi)$`)
})()

// 6. Fourier transform pair: rectangular box <-> sinc
export const figFourier = (() => {
  const c1 = 62, c2 = 186, yb = 92
  const box = line(14, yb, 110, yb, 'ax') + path(`M34 ${yb}L34 40L90 40L90 ${yb}`, 'ln')
    + text(c1, yb + 12, 'x ∈ [−a, a]', 'lbs', 'middle') + text(c1, 24, 'box f(x)', 'lbb', 'middle')
  const sinc = line(124, yb, 242, yb, 'ax')
    + path(fx((x) => { const u = (x - c2) / 11; return yb - 54 * (Math.abs(u) < 0.05 ? 1 : Math.sin(u) / u) }, 128, 240, 120), 'ln2')
    + text(c2, yb + 12, 'k', 'tx', 'middle') + text(c2, 24, 'FT ~ sinc(ka)', 'lbr', 'middle')
  return fig(svg(250, 114, box + sinc, 'Fourier transform of rectangular pulse is a sinc function'), r`Width $\Delta x\sim a$ in real space transforms to width $\Delta k\sim 1/a$ in $k$-space`)
})()

// 7. Probability distributions: Binomial/Poisson vs Gaussian CLT
export const figDistributions = (() => {
  const x0 = 20, x1 = 232, yb = 104, cx = 126
  const gauss = path(fx((x) => yb - 72 * Math.exp(-((x - cx) ** 2) / (2 * 28 * 28)), x0, x1, 100), 'ln')
  const bars = [-45, -30, -15, 0, 15, 30, 45].map((dx) => {
    const h = 68 * Math.exp(-(dx * dx) / (2 * 28 * 28))
    return rect(cx + dx - 5, yb - h, 10, h, 'fl')
  }).join('')
  const body = line(x0, yb, x1, yb, 'ax') + bars + gauss
    + dim(cx - 28, 80, cx + 28, 80) + text(cx, 74, '2σ', 'lbr', 'middle')
    + text(cx, 18, 'Gaussian / CLT limit', 'lbb', 'middle') + text(cx, yb + 12, 'μ', 'lbs', 'middle')
  return fig(svg(250, 122, body, 'Discrete distribution converging to Gaussian bell curve'), r`Gaussian encloses $68.3\%$ within $\pm\sigma$, $95.4\%$ within $\pm 2\sigma$, $99.7\%$ within $\pm 3\sigma$`)
})()

// 8. Newton-Raphson tangent step & Simpson parabolic rule
export const figNewtonTrap = (() => {
  const x0 = 16, x1 = 122, yb = 96
  // Curve crosses y=yb near x=82; tangent at x=106 hits yb well to the left at x=60
  const f = (x) => yb + 10 - 0.014 * (x - 56) ** 2
  const xN = 106, yN = f(xN), slope = -0.028 * (xN - 56), xNext = xN + (yb - yN) / slope
  const nr = line(x0, yb, x1, yb, 'ax') + path(fx(f, 52, 116, 60), 'ln')
    + dot(xN, yN, 2.5, 'pt2') + line(xN, yb, xN, yN, 'dash')
    + line(xN, yN, xNext, yb, 'arr') + dot(xNext, yb, 2.5, 'pt')
    + text(xN, yb + 11, 'xₙ', 'lbs', 'middle') + text(xNext - 2, yb + 11, 'xₙ₊₁', 'lbr', 'middle')
    + text(68, 18, 'Newton-Raphson', 'lbb', 'middle')
  const sx0 = 136, sx1 = 236
  const g = (x) => 84 - 38 * Math.sin((x - 130) / 38)
  const sim = line(sx0, yb, sx1, yb, 'ax')
    + [150, 186, 222].map((x) => line(x, yb, x, g(x), 'dash')).join('')
    + path(fx(g, 146, 226, 60), 'ln2')
    + text(150, yb + 11, 'x₀', 'lbs', 'middle') + text(186, yb + 11, 'x₁', 'lbs', 'middle') + text(222, yb + 11, 'x₂', 'lbs', 'middle')
    + text(186, 18, 'Simpson 1/3', 'lbr', 'middle')
  return fig(svg(250, 114, nr + sim, 'Newton-Raphson tangent iteration and Simpson 1/3 integration'), r`Newton-Raphson converges quadratically; Simpson $1/3$ fits parabolas ($O(h^4)$ error)`)
})()
