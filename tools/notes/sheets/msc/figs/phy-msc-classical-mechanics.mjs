import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Rotating frame: Coriolis & centrifugal forces
export const figRotating = (() => {
  const cx = 92, cy = 88, R = 48
  const body = circle(cx, cy, R, 'ln') + arrow(cx, cy - R - 14, cx, 12, 'arr2')
    + path(`M${cx - 18} ${24}A18 6 0 1 0 ${cx + 18} ${24}`, 'ln2') + text(cx + 12, 18, 'ω', 'lbb')
    + dot(cx + 34, cy - 28, 3, 'pt2')
    + arrow(cx + 34, cy - 28, cx + 66, cy - 42, 'arr') + text(cx + 68, cy - 40, 'F_cf = −mω×(ω×r)', 'lbr')
    + arrow(cx + 34, cy - 28, cx + 48, cy + 4, 'arr2') + text(cx + 52, cy + 8, 'F_cor = −2m(ω×v′)', 'lbb')
    + arrow(cx, cy, cx + 34, cy - 28, 'thin') + text(cx + 12, cy - 18, 'r′', 'tx')
    + text(cx, cy + R + 13, 'Northern Hemisphere: deflects right', 'lbs', 'middle')
  return fig(svg(250, 152, body, 'Centrifugal and Coriolis inertial forces in a rotating frame'), r`Centrifugal points radially outward from the axis; Coriolis deflects moving bodies $\perp \mathbf{v}'$`)
})()

// 2. Phase space portrait of simple pendulum (libration vs rotation & separatrix)
export const figPhaseSpace = (() => {
  const cx = 125, cy = 62
  const sepTop = path(fx((x) => cy - 34 * Math.cos((x - cx) * PI / 100), cx - 100, cx + 100, 90), 'ln2')
  const sepBot = path(fx((x) => cy + 34 * Math.cos((x - cx) * PI / 100), cx - 100, cx + 100, 90), 'ln2')
  const ell1 = path(param((t) => [cx + 42 * Math.cos(2 * PI * t), cy - 18 * Math.sin(2 * PI * t)]), 'ln')
  const ell2 = path(param((t) => [cx + 22 * Math.cos(2 * PI * t), cy - 9 * Math.sin(2 * PI * t)]), 'ln')
  const rot = path(fx((x) => cy - 42 - 6 * Math.cos((x - cx) * PI / 50), 20, 230, 80), 'dash')
  const body = line(14, cy, 236, cy, 'ax') + line(cx, 10, cx, 114, 'ax') + sepTop + sepBot + ell1 + ell2 + rot
    + dot(cx, cy, 2.5, 'pt') + dot(cx - 50, cy, 2.5, 'pt2') + dot(cx + 50, cy, 2.5, 'pt2')
    + text(232, cy - 5, 'q', 'tx', 'end') + text(cx + 6, 16, 'p', 'tx')
    + text(cx + 52, cy + 15, '+π (saddle)', 'lbs', 'middle') + text(cx - 50, cy + 15, '−π', 'lbs', 'middle')
    + text(202, 24, 'separatrix', 'lbr')
  return fig(svg(250, 122, body, 'Phase-space portrait with elliptic center, saddle points and separatrix'), r`Closed loops oscillate (libration); open curves rotate; separatrix joins unstable saddles`)
})()

// 3. Central force effective potential V_eff(r)
export const figKepler = (() => {
  const x0 = 24, x1 = 234, y0 = 76
  // V_eff(u) = 1/u^2 - 2.4/u in scaled units; zero near u = 1/2.4 ~ 0.42
  const V = (x) => { const u = (x - x0) / 48; return u < 0.23 ? 12 : y0 - 24 * (-2.4 / u + 0.9 / (u * u)) }
  const body = line(x0, y0, x1, y0, 'ax') + line(x0, 12, x0, 124, 'ax')
    + path(fx(V, x0 + 13, x1 - 4, 110), 'ln')
    + line(x0, 96, 198, 96, 'dash') + line(x0, 58, 224, 58, 'thin')
    + dot(51, 96, 2.5, 'pt2') + dot(135, 96, 2.5, 'pt2') + dot(72, 114, 2.5, 'pt')
    + text(60, y0 - 5, 'r_min', 'lbs', 'middle') + text(135, y0 - 5, 'r_max', 'lbs', 'middle')
    + text(198, 90, 'E < 0 (ellipse)', 'lbr', 'end') + text(224, 53, 'E > 0 (hyperbola)', 'lbs', 'end')
    + text(72, 125, 'E_min (circle)', 'lbb', 'middle') + text(x1, y0 + 11, 'r', 'tx', 'end')
  return fig(svg(250, 134, body, 'Effective potential in Kepler central force problem'), r`$E=V_{\min}$ circular ($e=0$); $E\lt 0$ bound ellipse ($0\lt e\lt 1$); $E=0$ parabola; $E>0$ hyperbola`)
})()

// 4. Coupled oscillators: symmetric vs antisymmetric normal modes
export const figNormalModes = (() => {
  const one = (y, arr1, arr2, label, w) =>
    line(14, y - 16, 14, y + 16, 'wall') + line(236, y - 16, 236, y + 16, 'wall')
    + line(14, y, 66, y, 'ln') + line(94, y, 156, y, 'ln2') + line(184, y, 236, y, 'ln')
    + rect(66, y - 11, 28, 22, 'fl') + rect(156, y - 11, 28, 22, 'fl')
    + text(80, y + 3, 'm', 'lbb', 'middle') + text(170, y + 3, 'm', 'lbb', 'middle')
    + text(40, y - 6, 'k', 'lbs', 'middle') + text(125, y - 6, 'κ', 'lbr', 'middle') + text(210, y - 6, 'k', 'lbs', 'middle')
    + arrow(80, y - 18, 80 + arr1 * 18, y - 18, 'arr') + arrow(170, y - 18, 170 + arr2 * 18, y - 18, 'arr')
    + text(18, y + 24, `${label}   ${w}`, 'lbb')
  const body = one(34, 1, 1, 'In-phase:', 'ω₁ = √(k/m)') + one(98, 1, -1, 'Out-of-phase:', 'ω₂ = √((k+2κ)/m)')
  return fig(svg(250, 134, body, 'Symmetric and antisymmetric normal modes of coupled oscillators'), r`Center spring $\kappa$ stays unstretched in mode $\omega_1$, and compresses twice in $\omega_2$`)
})()

// 5. Torque-free symmetric top: space and body cones
export const figTopCones = (() => {
  const cx = 125, oy = 124
  const body = arrow(cx, oy, cx, 14, 'arr2') + text(cx + 6, 18, 'L (fixed in space)', 'lbb')
    + line(cx, oy, cx + 38, 24, 'arr') + text(cx + 42, 26, 'ω', 'lbr')
    + line(cx, oy, cx + 62, 42, 'ln') + text(cx + 64, 44, 'e₃ (sym. axis)', 'lbb')
    + path(`M${cx - 32} ${42}A32 8 0 1 0 ${cx + 32} ${42}A32 8 0 1 0 ${cx - 32} ${42}`, 'thin')
    + path(`M${cx + 46} ${36}A22 10 -25 1 0 ${cx + 68} ${52}A22 10 -25 1 0 ${cx + 46} ${36}`, 'ln2')
    + text(cx - 82, 40, 'space cone', 'lbs') + text(cx + 68, 70, 'body cone', 'lbr')
  return fig(svg(250, 134, body, 'Torque-free symmetric top body and space cones'), r`$\mathbf{L}$, $\boldsymbol{\omega}$ and symmetry axis $\hat{e}_3$ remain coplanar as body cone rolls on space cone`)
})()

// 6. Minkowski spacetime diagram & light cone
export const figMinkowski = (() => {
  const cx = 125, cy = 88
  const body = line(18, cy, 232, cy, 'ax') + line(cx, 128, cx, 12, 'ax')
    + line(cx - 68, cy + 36, cx + 68, cy - 68, 'arr') + line(cx + 68, cy + 36, cx - 68, cy - 68, 'arr')
    + arrow(cx, cy, cx + 44, 22, 'arr2') + arrow(cx, cy, 212, cy - 26, 'arr2')
    + text(232, cy + 12, 'x', 'tx', 'end') + text(cx + 6, 18, 'ct', 'tx')
    + text(cx + 48, 28, "ct'", 'lbb') + text(214, cy - 24, "x'", 'lbb')
    + text(244, 15, 'light cone (ds²=0)', 'lbr', 'end')
    + text(cx, 44, 'timelike (ds²>0)', 'lbs', 'middle') + text(190, cy + 16, 'spacelike', 'lbs', 'middle')
  return fig(svg(250, 136, body, 'Minkowski spacetime diagram with light cone and boosted axes'), r`Lorentz boost rotates $ct', x'$ symmetrically toward the light cone by $\tan\theta=\beta=v/c$`)
})()
