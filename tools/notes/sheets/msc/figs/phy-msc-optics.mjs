import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Combined interference + diffraction pattern (double slit)
export const figTwoSlit = (() => {
  const cx = 125, y0 = 104
  const env = path(fx((x) => { const u = (x - cx) / 28; const s = Math.abs(u) < 1e-4 ? 1 : Math.sin(u) / u; return y0 - 72 * s * s }, 22, 228, 90), 'dash')
  const fringes = path(fx((x) => { const u = (x - cx) / 28, v = (x - cx) / 7; const s = Math.abs(u) < 1e-4 ? 1 : Math.sin(u) / u; return y0 - 72 * s * s * Math.cos(v) * Math.cos(v) }, 22, 228, 160), 'ln2')
  const body = line(18, y0, 232, y0, 'ax') + line(cx, 16, cx, 112, 'ax')
    + env + fringes
    + text(168, 36, 'diffraction env.', 'lbs')
    + text(cx + 8, 22, 'I/I₀', 'tx') + text(230, y0 + 11, 'sinθ', 'tx', 'end')
  return fig(svg(250, 122, body, 'Double-slit intensity modulated by single-slit diffraction envelope'), r`Interference fringes ($\cos^2\frac{\delta}{2}$) lie under the single-slit envelope ($\mathrm{sinc}^2\frac{\beta}{2}$)`)
})()

// 2. Fabry-Perot Airy transmission peaks (finesse & FSR)
export const figFabryPerot = (() => {
  const x0 = 26, y0 = 102
  const airy = (F) => path(fx((x) => { const ph = (x - 86) * PI / 62; return y0 - 70 / (1 + F * Math.sin(ph) ** 2) }, x0, 226, 130), F > 10 ? 'ln2' : 'dash')
  const body = line(x0, y0, 232, y0, 'ax') + line(x0, 16, x0, 110, 'ax')
    + airy(4) + airy(35)
    + dim(86, 26, 148, 26, 'FSR = c/(2nd)', -1)
    + text(179, 54, 'high R', 'lbb', 'middle')
    + text(179, 65, '(F ≫ 1)', 'lbb', 'middle')
    + text(179, 80, 'low R', 'lbs', 'middle')
    + text(230, y0 + 11, 'δ', 'tx', 'end') + text(x0 + 5, 22, 'T(δ)', 'tx')
  return fig(svg(250, 120, body, 'Fabry-Perot Airy transmission fringes showing FSR and high finesse peaks'), r`Finesse $\mathcal{F}=\pi\sqrt{R}/(1-R)=\text{FSR}/\delta\nu$ sharpens fringes as mirror reflectance $R\to 1$`)
})()

// 3. Single-slit & circular aperture (Rayleigh resolution criterion)
export const figRayleigh = (() => {
  const cx = 125, y0 = 102
  const s1 = path(fx((x) => { const u = (x - 98) / 14; const s = Math.abs(u) < 1e-4 ? 1 : Math.sin(u) / u; return y0 - 68 * s * s }, 22, 228, 90), 'ln2')
  const s2 = path(fx((x) => { const u = (x - 142) / 14; const s = Math.abs(u) < 1e-4 ? 1 : Math.sin(u) / u; return y0 - 68 * s * s }, 22, 228, 90), 'dash')
  const body = line(18, y0, 232, y0, 'ax') + s1 + s2
    + dim(98, 24, 142, 24, 'Δθ_min = 1.22 λ/D', -1)
    + dot(98, 34, 2.5, 'pt2') + dot(142, 34, 2.5, 'pt')
    + text(cx, 114, 'max₁ aligns with 1st min₂', 'lbs', 'middle')
  return fig(svg(250, 122, body, 'Rayleigh resolution criterion for two overlapping diffraction patterns'), r`Barely resolved when principal maximum of source 2 lands on first minimum of source 1`)
})()

// 4. Quarter-wave plate converting linear to circular polarization
export const figWaveplate = (() => {
  const y0 = 64
  const body = line(14, y0, 236, y0, 'ax')
    + rect(108, 26, 22, 76, 'fl') + rect(108, 26, 22, 76, 'ln')
    + arrow(48, y0 + 20, 48, y0 - 20, 'arr') + arrow(48, y0 - 20, 48, y0 + 20, 'arr')
    + circle(192, y0, 22, 'ln2') + arrow(212, y0 - 6, 206, y0 - 16, 'arr2')
    + text(48, 26, 'Linear (45° to fast)', 'lbb', 'middle')
    + text(119, 18, 'QWP (λ/4)', 'lbr', 'middle')
    + text(192, 26, 'Circular pol.', 'lbb', 'middle')
    + text(119, 114, 'Δφ = π/2', 'lbs', 'middle')
  return fig(svg(250, 122, body, 'Quarter-wave plate transforming 45-degree linear polarization to circular'), r`Phase retardation $\Delta\phi=\frac{2\pi}{\lambda}|n_e-n_o|d=\frac{\pi}{2}$ yields circular polarization when $\theta=45^\circ$`)
})()

// 5. ABCD paraxial ray optics & Gaussian beam waist
export const figABCD = (() => {
  const cx = 125, y0 = 64
  const top = path(`M${32} ${28}Q${125} ${56} ${218} ${28}`, 'ln2')
  const bot = path(`M${32} ${100}Q${125} ${72} ${218} ${100}`, 'ln2')
  const body = line(18, y0, 232, y0, 'ax') + line(cx, 20, cx, 108, 'dash')
    + top + bot + line(cx + 42, 18, cx + 42, 110, 'thin')
    + dim(cx, 16, cx + 42, 16, 'z_R = πw₀²/λ', -1)
    + text(cx - 8, y0 - 10, 'w₀', 'lbr', 'end')
    + text(cx + 46, 36, '√2 w₀', 'lbb')
    + text(228, y0 + 11, 'z', 'tx', 'end')
  return fig(svg(250, 118, body, 'Gaussian laser beam waist and Rayleigh range profile'), r`Beam radius expands as $w(z)=w_0\sqrt{1+(z/z_R)^2}$; wavefront radius $R(z)=z+z_R^2/z$`)
})()

// 6. 3-level vs 4-level laser schemes
export const figLaserLevels = (() => {
  const one = (x, levels, labels, title) => {
    let s = text(x + 42, 16, title, 'lbb', 'middle')
    levels.forEach((y, i) => { s += line(x, y, x + 76, y, 'ln') + text(x + 80, y + 3, labels[i], 'lbs') })
    return s
  }
  const b3 = one(18, [28, 52, 98], ['E₃', 'E₂', 'E₁'], '3-level (harder)')
    + arrow(30, 98, 30, 28, 'arr') + arrow(52, 28, 52, 52, 'thin') + arrow(66, 52, 66, 98, 'arr2')
  const b4 = one(142, [26, 46, 76, 98], ['E₃', 'E₂', 'E₁', 'E₀'], '4-level (lower N_th)')
    + arrow(154, 98, 154, 26, 'arr') + arrow(172, 26, 172, 46, 'thin') + arrow(186, 46, 186, 76, 'arr2') + arrow(200, 76, 200, 98, 'thin')
  return fig(svg(250, 114, b3 + b4, 'Three-level and four-level laser energy diagrams'), r`In a 4-level laser, lower laser state $E_1$ empties rapidly so $N_2>N_1$ occurs at low pump power`)
})()
