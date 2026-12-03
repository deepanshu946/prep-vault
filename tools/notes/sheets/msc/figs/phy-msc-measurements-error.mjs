import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Gaussian error bands 1-2-3 sigma
export const figGaussianErrors = (() => {
  const cx = 125, y0 = 102
  const g = path(fx((x) => { const z = (x - cx) / 30; return y0 - 70 * Math.exp(-0.5 * z * z) }, 24, 226, 90), 'ln2')
  const body = line(18, y0, 232, y0, 'ax') + line(cx, 16, cx, 108, 'ax') + g
    + line(cx - 30, y0, cx - 30, 60, 'dash') + line(cx + 30, y0, cx + 30, 60, 'dash')
    + line(cx - 60, y0, cx - 60, 92, 'thin') + line(cx + 60, y0, cx + 60, 92, 'thin')
    + dim(cx - 30, 52, cx + 30, 52, '±1σ (68.3%)', -1)
    + dim(cx - 60, 86, cx + 60, 86, '±2σ (95.4%)', 1)
    + text(228, y0 + 11, 'x−μ', 'tx', 'end') + text(cx + 5, 22, 'P(x)', 'tx')
  return fig(svg(250, 118, body, 'Gaussian error distribution showing one and two sigma confidence intervals'), r`Mean error scales as $\sigma_{\bar{x}}=\sigma/\sqrt{N}$ ($\pm 1\sigma: 68.3\%$, $\pm 2\sigma: 95.4\%$, $\pm 3\sigma: 99.7\%$)`)
})()

// 2. Four-probe collinear resistivity vs 2-probe contact resistance elimination
export const figFourProbe = (() => {
  const s = 44, x1 = 44
  let body = rect(24, 54, 202, 26, 'fl') + rect(24, 54, 202, 26, 'ln')
  for (let i = 0; i < 4; i++) {
    const px = x1 + i * s
    body += line(px, 26, px, 54, i === 0 || i === 3 ? 'arr2' : 'arr') + dot(px, 54, 2.5, 'pt2')
  }
  body += line(x1, 26, x1 + 3 * s, 26, 'ln')
    + text(x1, 18, 'I+', 'lbb', 'middle') + text(x1 + s, 18, 'V+', 'lbr', 'middle')
    + text(x1 + 2 * s, 18, 'V−', 'lbr', 'middle') + text(x1 + 3 * s, 18, 'I−', 'lbb', 'middle')
    + text(125, 96, 'Sample: R_voltmeter ≈ ∞ → zero contact drop in V!', 'lbs', 'middle')
  return fig(svg(250, 108, body, 'Collinear four-probe method eliminating lead and contact resistance'), r`Outer probes force current $I$; inner high-$Z$ voltmeter measures true sample $\Delta V$ ($\rho=\frac{V}{I}\cdot 2\pi s$ bulk)`)
})()

// 3. Lock-in amplifier PSD block diagram
export const figLockIn = (() => {
  const boxB = (x, y, w, h, t1, t2) => rect(x, y, w, h, 'fl') + rect(x, y, w, h, 'ln')
    + text(x + w / 2, y + h / 2 - (t2 ? 2 : 0) + 3, t1, 'lbb', 'middle')
    + (t2 ? text(x + w / 2, y + h / 2 + 10, t2, 'lbs', 'middle') : '')
  const body = boxB(12, 34, 54, 34, 'Sig + Noise', 'ω₀')
    + arrow(66, 51, 90, 51, 'arr2')
    + boxB(90, 34, 44, 34, 'PSD', '× sin ω₀t')
    + arrow(134, 51, 158, 51, 'arr2')
    + boxB(158, 34, 44, 34, 'LPF', 'Δf ≪ 1/τ')
    + arrow(202, 51, 240, 51, 'arr2')
    + boxB(90, 82, 44, 22, 'Ref ω₀', '')
    + arrow(112, 82, 112, 68, 'arr')
    + text(224, 66, 'DC ∝ V₀cosθ', 'lbr', 'middle')
  return fig(svg(250, 114, body, 'Lock-in amplifier phase-sensitive detection block chain'), r`Multiplier outputs $\frac{1}{2}V_0[\cos\theta-\cos(2\omega_0 t+\theta)]$; narrow LPF passes ONLY $\omega\approx\omega_0$, rejecting $1/f$ & broadband noise`)
})()

// 4. Regulated DC power supply chain
export const figPowerSupply = (() => {
  const blk = (x, t1, t2) => rect(x, 30, 48, 34, 'fl') + rect(x, 30, 48, 34, 'ln')
    + text(x + 24, 44, t1, 'lbb', 'middle') + text(x + 24, 56, t2, 'lbs', 'middle')
  const body = blk(8, 'Xfmr', 'AC') + arrow(56, 47, 68, 47, 'arr')
    + blk(68, 'Bridge', 'FWR') + arrow(116, 47, 128, 47, 'arr')
    + blk(128, 'Filter', 'C / LC') + arrow(176, 47, 188, 47, 'arr')
    + blk(188, 'Reg.', 'Zener/IC')
    + text(125, 84, 'Ripple ↓  ·  Load & Line regulation: ΔV_out/ΔI_L , ΔV_out/ΔV_in', 'lbs', 'middle')
  return fig(svg(250, 98, body, 'Regulated DC power supply stage diagram'), r`Capacitor reduces ripple to $V_{\text{pp}}\approx I_{\text{dc}}/(2fC)$; active regulator suppresses line &amp; load variations`)
})()

// 5. Weighted linear regression / chi-squared fit
export const figChiSq = (() => {
  const x0 = 26, y0 = 96
  const pts = [[52, 78], [86, 66], [120, 50], [154, 46], [188, 28], [214, 22]]
  let body = line(x0, y0, 230, y0, 'ax') + line(x0, 14, x0, 102, 'ax') + line(36, 86, 222, 18, 'ln2')
  pts.forEach(([px, py]) => { body += line(px, py - 9, px, py + 9, 'thin') + dot(px, py, 2.5, 'pt2') })
  body += text(44, 28, 'χ² = Σ(yᵢ − ŷᵢ)² / σᵢ²', 'lbb')
    + text(44, 42, 'Good fit: χ²/dof ≈ 1', 'lbr')
    + text(228, y0 + 11, 'x', 'tx', 'end') + text(x0 + 5, 20, 'y', 'tx')
  return fig(svg(250, 114, body, 'Linear least-squares fit with vertical error bars and chi-squared statistic'), r`Degrees of freedom $\nu = N-p$ ($p=2$ for line); reduced $\chi_\nu^2=\chi^2/\nu\approx 1$ validates model &amp; $\sigma_i$`)
})()
