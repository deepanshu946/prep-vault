import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Method of images: point charge outside grounded conducting sphere
export const figImages = (() => {
  const cx = 84, cy = 72, R = 42
  const body = circle(cx, cy, R, 'fl') + circle(cx, cy, R, 'ln')
    + line(16, cy, 236, cy, 'ax')
    + dot(cx + 22, cy, 3.2, 'pt2') + dot(cx + 96, cy, 3.8, 'pt')
    + text(cx + 12, cy - 11, "q' = −qR/d", 'lbr', 'middle')
    + text(cx + 96, cy - 11, '+q', 'lbb', 'middle')
    + dim(cx, cy + R + 12, cx + 22, cy + R + 12, 'R²/d', 1)
    + dim(cx, cy + R + 28, cx + 96, cy + R + 28, 'd', 1)
    + text(cx - R - 4, cy - R + 6, 'V=0', 'lbs', 'end')
  return fig(svg(250, 152, body, 'Method of images for grounded conducting sphere and external point charge'), r`Image charge $q'=-qR/d$ at $r'=R^2/d$ enforces $V=0$ on the grounded sphere`)
})()

// 2. Boundary conditions at an interface
export const figBoundaryEM = (() => {
  const y0 = 64
  const body = rect(18, 16, 214, y0 - 16, 'fl')
    + line(18, y0, 232, y0, 'ln2')
    + arrow(66, y0 - 4, 118, y0 - 4, 'arr') + arrow(66, y0 + 8, 118, y0 + 8, 'arr')
    + arrow(166, y0 + 26, 166, y0 - 26, 'arr2')
    + text(28, 30, 'Medium 1 (ε₁, μ₁)', 'lbb') + text(28, 108, 'Medium 2 (ε₂, μ₂)', 'lbs')
    + text(92, y0 - 12, 'E₁∥ = E₂∥', 'lbr', 'middle')
    + text(92, y0 + 22, 'H₁∥ − H₂∥ = K_f × n', 'lbr', 'middle')
    + text(174, 34, 'D₁⊥ − D₂⊥ = σ_f', 'lbb')
    + text(174, 92, 'B₁⊥ = B₂⊥', 'lbb')
  return fig(svg(250, 122, body, 'Electromagnetic boundary conditions at a material interface'), r`Tangential $\mathbf{E}$, normal $\mathbf{B}$ are continuous; free charge $\sigma_f$ and current $\mathbf{K}_f$ jump $D_\perp$ and $\mathbf{H}_\parallel$`)
})()

// 3. Fresnel reflection, transmission & Brewster angle
export const figBrewster = (() => {
  const cx = 125, cy = 66
  const body = line(20, cy, 230, cy, 'ln') + line(cx, 12, cx, 124, 'ax')
    + arrow(cx - 64, cy - 48, cx, cy, 'arr2') + arrow(cx, cy, cx + 64, cy - 48, 'arr')
    + arrow(cx, cy, cx + 38, cy + 50, 'arr2')
    + text(cx - 58, 28, 'θᵢ', 'lbb') + text(cx + 58, 28, 'θᵣ = θᵢ', 'lbr')
    + text(cx + 38, 106, 'θₜ', 'lbb')
    + text(24, 24, 'n₁', 'lbs') + text(24, 112, 'n₂ > n₁', 'lbs')
    + text(230, cy - 8, 'θ_B + θₜ = 90°', 'lbr', 'end')
  return fig(svg(250, 128, body, 'Fresnel reflection and refraction with Brewster angle geometry'), r`At Brewster angle $\tan\theta_B=n_2/n_1$, reflected & refracted rays are $\perp$ so $R_p=0$`)
})()

// 4. Plasma dispersion omega^2 = omega_p^2 + c^2 k^2 vs skin depth
export const figSkinPlasma = (() => {
  const x0 = 28, y0 = 104
  const light = line(x0, y0, 224, 18, 'dash')
  const disp = path(fx((x) => y0 - 20 * Math.sqrt(1.8 + 0.0012 * (x - x0) * (x - x0)), x0, 224, 70), 'ln2')
  const body = line(x0, y0, 232, y0, 'ax') + line(x0, 10, x0, 114, 'ax')
    + light + disp + dot(x0, y0 - 20 * Math.sqrt(1.8), 2.5, 'pt2')
    + text(x0 - 4, y0 - 26, 'ω_p', 'lbr', 'end')
    + text(158, 30, 'ω = ck (light)', 'lbs')
    + text(144, 62, 'ω² = ω_p² + c²k²', 'lbb')
    + text(128, y0 - 8, 'evanescent (ω < ω_p)', 'lbr', 'middle')
    + text(232, y0 + 11, 'k', 'tx', 'end') + text(x0 + 5, 16, 'ω', 'tx')
  return fig(svg(250, 122, body, 'Dispersion relation in collisionless plasma above plasma frequency'), r`Cutoff at $\omega=\omega_p=\sqrt{ne^2/m\varepsilon_0}$; conductors attenuate as $e^{-z/\delta}$`)
})()

// 5. Electric dipole radiation pattern sin^2(theta)
export const figDipoleRad = (() => {
  const cx = 125, cy = 64, A = 84
  const lobeR = path(param((t) => {
    const th = PI * t, rad = A * Math.sin(th) * Math.sin(th)
    return [cx + rad * Math.sin(th), cy - rad * Math.cos(th)]
  }, 80), 'ln2')
  const lobeL = path(param((t) => {
    const th = PI * t, rad = A * Math.sin(th) * Math.sin(th)
    return [cx - rad * Math.sin(th), cy - rad * Math.cos(th)]
  }, 80), 'ln2')
  const body = line(18, cy, 232, cy, 'ax') + line(cx, 12, cx, 116, 'ax')
    + lobeR + lobeL + arrow(cx, cy + 16, cx, cy - 16, 'arr')
    + text(cx + 6, 18, 'z (p dipole)', 'lbr')
    + text(218, cy - 8, 'θ=90° max', 'lbb', 'end')
    + text(cx + 62, 26, 'dP/dΩ ∝ sin²θ', 'lbb')
  return fig(svg(250, 126, body, 'Dipole radiation pattern proportional to sin squared theta'), r`Peak radiation perpendicular to $\mathbf{p}$ ($\theta=90^\circ$); zero radiation along dipole axis`)
})()

// 6. Rectangular waveguide TE10 mode
export const figWaveguide = (() => {
  const x0 = 32, y0 = 24, w = 136, h = 76
  const body = rect(x0, y0, w, h, 'ln')
    + arrow(x0 + 34, y0 + h, x0 + 34, y0 + 26, 'arr')
    + arrow(x0 + 68, y0 + h, x0 + 68, y0 + 6, 'arr2')
    + arrow(x0 + 102, y0 + h, x0 + 102, y0 + 26, 'arr')
    + dim(x0, y0 - 8, x0 + w, y0 - 8, 'a', -1)
    + dim(x0 - 10, y0, x0 - 10, y0 + h, 'b (b < a)', -1)
    + text(x0 + w + 10, 44, 'TE₁₀ dominant', 'lbb')
    + text(x0 + w + 10, 62, 'E_y ∝ sin(πx/a)', 'lbr')
    + text(x0 + w + 10, 80, 'f_c = c/(2a)', 'lbs')
  return fig(svg(250, 114, body, 'Rectangular waveguide cross-section showing TE10 E-field profile'), r`For $a>b$, dominant $\text{TE}_{10}$ has cutoff $f_{10}=c/(2a)$ ($v_g v_p = c^2$)`)
})()

// 7. Transmission line lumped model & standing wave
export const figTxLine = (() => {
  const y0 = 76
  const swr = path(fx((x) => y0 - 22 - 14 * Math.abs(Math.sin((x - 24) * PI / 68)), 24, 224, 90), 'ln2')
  const body = line(24, y0, 224, y0, 'ax') + swr
    + line(24, y0 - 36, 224, y0 - 36, 'dash')
    + line(24, y0 - 22, 224, y0 - 22, 'dash')
    + dim(24 + 34, y0 + 12, 24 + 102, y0 + 12, 'λ/2', 1)
    + text(230, y0 - 40, 'V_max', 'lbb', 'end')
    + text(230, y0 - 10, 'V_min', 'lbr', 'end')
    + text(125, 22, 'VSWR = (1+|Γ|)/(1−|Γ|)', 'lbb', 'middle')
  return fig(svg(250, 108, body, 'Voltage standing wave envelope along mismatched transmission line'), r`Successive voltage minima are separated by $\lambda/2$; pure match has $\Gamma=0,\,\text{VSWR}=1$`)
})()
