import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Diatomic 1D chain dispersion: acoustic & optical branches
export const figPhonons = (() => {
  const x0 = 125, y0 = 104
  const ac = path(fx((x) => y0 - 28 * Math.abs(Math.sin((x - x0) * PI / 160)), 45, 205, 80), 'ln2')
  const op = path(fx((x) => y0 - 76 + 18 * Math.cos((x - x0) * PI / 160), 45, 205, 80), 'ln')
  const body = line(30, y0, 220, y0, 'ax') + line(x0, 12, x0, 110, 'ax')
    + ac + op
    + line(45, 22, 45, y0, 'dash') + line(205, 22, 205, y0, 'dash')
    + text(45, y0 + 11, '−π/a', 'lbs', 'middle') + text(205, y0 + 11, '+π/a', 'lbs', 'middle')
    + text(x0 + 8, 28, 'Optical ω₊', 'lbr') + text(x0 + 8, 70, 'Acoustic ω₋', 'lbb')
    + text(x0 + 6, 18, 'ω(k)', 'tx') + text(220, y0 + 11, 'k', 'tx', 'end')
  return fig(svg(250, 120, body, 'Diatomic chain dispersion showing acoustic and optical branches'), r`Gap opens at zone boundary $k=\pm\pi/a$ between $\omega_-=\sqrt{2\beta/M_1}$ and $\omega_+=\sqrt{2\beta/M_2}$ ($M_1\gt M_2$)`)
})()

// 2. Bloch / Nearly-free electron E(k) bands in 1st Brillouin Zone
export const figBands = (() => {
  const cx = 125, y0 = 102
  const b1 = path(fx((x) => y0 - 12 - 22 * (1 - Math.cos((x - cx) * PI / 70)), 55, 195, 70), 'ln2')
  const b2 = path(fx((x) => 22 + 12 * (1 - Math.cos((x - cx) * PI / 70)), 55, 195, 70), 'ln')
  const body = line(34, y0, 216, y0, 'ax') + line(cx, 12, cx, 108, 'ax')
    + b1 + b2
    + line(55, 16, 55, y0, 'dash') + line(195, 16, 195, y0, 'dash')
    + dim(195, 34, 195, 58, 'E_g', 1)
    + text(55, y0 + 11, '−π/a', 'lbs', 'middle') + text(195, y0 + 11, 'π/a', 'lbs', 'middle')
    + text(cx - 8, 22, 'm* < 0 (e-top)', 'lbs', 'end') + text(cx + 12, 80, 'm* > 0', 'lbb')
    + text(cx + 5, 15, 'E(k)', 'tx')
  return fig(svg(250, 118, body, 'Electronic energy bands and gap at Brillouin zone boundary'), r`Bragg reflection at $k=\pm\pi/a$ opens band gap $E_g=2|V_G|$; $m^*=\hbar^2/(d^2E/dk^2)$`)
})()

// 3. Semiconductor carrier density vs 1/T & Schottky barrier
export const figSemiT = (() => {
  const x0 = 26, y0 = 104
  const curve = `M${38} ${22}L${76} ${44}L${148} ${46}Q${182} ${52} ${216} ${96}`
  const body = line(x0, y0, 230, y0, 'ax') + line(x0, 12, x0, 112, 'ax')
    + path(curve, 'ln2')
    + line(76, 18, 76, y0, 'dash') + line(148, 18, 148, y0, 'dash')
    + text(56, 72, 'Intrinsic', 'lbb', 'middle') + text(112, 36, 'Exhaustion', 'lbb', 'middle')
    + text(200, 56, 'Freeze-out', 'lbr', 'middle')
    + text(228, y0 + 11, '1/T', 'tx', 'end') + text(x0 + 6, 18, 'ln n', 'tx')
  return fig(svg(250, 118, body, 'Extrinsic semiconductor carrier concentration versus inverse temperature'), r`Intrinsic slope $-E_g/(2k_B)$, intermediate flat saturation $n\approx N_d$, low-$T$ donor freeze-out`)
})()

// 4. 1/chi vs T for Para, Ferro & Antiferromagnet
export const figMagSuscept = (() => {
  const x0 = 28, y0 = 102
  const para = line(x0, y0, 184, 24, 'ln')
  const ferro = line(82, y0, 214, 34, 'ln2')
  const afm = `M${x0 + 12} ${58}Q${48} ${78} ${68} ${72}L${224} ${28}`
  const body = line(x0, y0, 232, y0, 'ax') + line(x0, 12, x0, 110, 'ax')
    + para + ferro + path(afm, 'dash') + dot(82, y0, 2.5, 'pt2') + dot(68, 72, 2.5, 'pt')
    + text(86, y0 + 11, 'T_c', 'lbb', 'start') + text(64, y0 + 11, 'T_N', 'lbr', 'end')
    + text(164, 22, 'Para (1/χ=T/C)', 'lbs')
    + text(196, 66, 'Ferro', 'lbb', 'start') + text(38, 52, 'AFM', 'lbr')
    + text(230, y0 + 11, 'T', 'tx', 'end') + text(x0 + 5, 18, '1/χ', 'tx')
  return fig(svg(250, 118, body, 'Inverse magnetic susceptibility versus temperature for para, ferro and antiferromagnets'), r`Curie ($\Theta=0$), Curie-Weiss ferromagnet ($+\Theta=T_c$), and Néel antiferromagnet ($-\Theta_N$)`)
})()

// 5. Type I vs Type II Superconductor H-T phase diagram
export const figSupercond = (() => {
  const x0 = 28, y0 = 102
  const hc1 = path(fx((x) => y0 - 38 * (1 - ((x - x0) / 140) ** 2), x0, x0 + 140, 60), 'ln')
  const hc2 = path(fx((x) => y0 - 82 * (1 - ((x - x0) / 140) ** 2), x0, x0 + 140, 60), 'ln2')
  const body = line(x0, y0, 224, y0, 'ax') + line(x0, 12, x0, 110, 'ax')
    + hc1 + hc2
    + text(x0 + 140, y0 + 11, 'T_c', 'lbb', 'middle')
    + text(56, 86, 'Meissner', 'lbb')
    + text(84, 51, 'Vortex', 'lbr', 'middle')
    + text(84, 62, 'Mixed', 'lbr', 'middle')
    + text(168, 28, 'Normal state', 'lbs')
    + text(222, y0 + 11, 'T', 'tx', 'end') + text(x0 + 5, 18, 'H', 'tx')
  return fig(svg(250, 118, body, 'Type-II superconductor critical fields Hc1 and Hc2 phase diagram'), r`Type-I ($\kappa\lt 1/\sqrt{2}$) switches sharply at $H_c$; Type-II ($\kappa\gt 1/\sqrt{2}$) admits Abrikosov vortices between $H_{c1}$ and $H_{c2}$`)
})()

// 6. Miller indices (111) plane & reciprocal lattice spacing
export const figMiller = (() => {
  const ox = 86, oy = 84
  const x1 = ox - 44, y1 = oy + 26
  const x2 = ox + 58, y2 = oy
  const x3 = ox, y3 = oy - 58
  const body = arrow(ox, oy, ox - 52, oy + 31, 'ax') + arrow(ox, oy, ox + 78, oy, 'ax') + arrow(ox, oy, ox, 14, 'ax')
    + path(`M${x1} ${y1}L${x2} ${y2}L${x3} ${y3}Z`, 'fl') + path(`M${x1} ${y1}L${x2} ${y2}L${x3} ${y3}Z`, 'ln2')
    + dot(x1, y1, 2.5, 'pt2') + dot(x2, y2, 2.5, 'pt2') + dot(x3, y3, 2.5, 'pt2')
    + text(ox - 52, oy + 40, 'x (a)', 'tx', 'middle') + text(ox + 82, oy + 4, 'y (a)', 'tx') + text(ox + 6, 18, 'z (a)', 'tx')
    + text(166, 48, '(111) plane', 'lbb')
    + text(166, 66, 'd₁₁₁ = a/√3', 'lbr')
  return fig(svg(250, 126, body, 'Cubic (111) crystal plane intercepting axes at a'), r`Cubic interplanar spacing $d_{hkl}=a/\sqrt{h^2+k^2+l^2}$; $\mathbf{G}_{hkl}\perp(hkl)$`)
})()
