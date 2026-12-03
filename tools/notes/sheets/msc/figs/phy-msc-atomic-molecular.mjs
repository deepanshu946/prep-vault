import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Hydrogen n=2 fine structure + Lamb shift
export const figFineStructure = (() => {
  const body = line(18, 54, 78, 54, 'ln') + text(48, 46, 'n=2 (Bohr)', 'lbb', 'middle')
    + line(78, 54, 114, 24, 'dash') + line(78, 54, 114, 84, 'dash')
    + line(114, 24, 156, 24, 'ln2') + text(160, 27, '2P₃/₂ (j=3/2)', 'lbb')
    + line(114, 78, 156, 78, 'arr') + text(160, 76, '2S₁/₂ (+1057 MHz)', 'lbr')
    + line(114, 92, 156, 92, 'ln') + text(160, 96, '2P₁/₂ (j=1/2)', 'lbs')
    + dim(126, 24, 126, 86, '10.95 GHz', 1)
  return fig(svg(250, 110, body, 'Hydrogen n=2 Dirac fine structure and Lamb shift'), r`Dirac theory leaves $2S_{1/2}$ & $2P_{1/2}$ degenerate; QED Lamb shift raises $2S_{1/2}$ by $1057\text{ MHz}$`)
})()

// 2. Zeeman vs Paschen-Back magnetic splitting
export const figZeeman = (() => {
  const body = line(22, 34, 82, 34, 'ln') + text(22, 26, '²P₃/₂ (B=0)', 'lbb')
    + line(22, 74, 82, 74, 'ln') + text(22, 66, '²P₁/₂', 'lbb')
    + line(82, 34, 148, 16, 'dash') + line(82, 34, 148, 28, 'dash') + line(82, 34, 148, 40, 'dash') + line(82, 34, 148, 52, 'dash')
    + line(82, 74, 148, 66, 'dash') + line(82, 74, 148, 86, 'dash')
    + line(148, 16, 198, 16, 'ln2') + line(148, 28, 198, 28, 'ln2') + line(148, 40, 198, 40, 'ln2') + line(148, 52, 198, 52, 'ln2')
    + line(148, 66, 198, 66, 'arr') + line(148, 86, 198, 86, 'arr')
    + text(204, 34, 'g_J=4/3', 'lbb') + text(204, 78, 'g_J=2/3', 'lbr')
    + text(125, 102, 'Weak B (g_J·m_J)  →  Strong B (m_l + 2m_s)', 'lbs', 'middle')
  return fig(svg(250, 112, body, 'Anomalous Zeeman splitting of 2P3/2 and 2P1/2 levels'), r`Weak field ($B\ll B_{\text{int}}$) splits into $(2J+1)$ levels with $\Delta E=g_J m_J\mu_B B$`)
})()

// 3. Harmonic vs Morse anharmonic vibrational levels
export const figMorse = (() => {
  const cx = 112, y0 = 98
  const morse = path(fx((x) => { const d = (x - cx) / 36; const y = 78 * (1 - Math.exp(-d)) ** 2; return Math.min(98, 96 - y) }, 42, 226, 90), 'ln2')
  const body = morse
    + line(68, 86, 148, 86, 'ln') + text(152, 88, 'v=0 (½ω_e−¼ω_e x_e)', 'lbs')
    + line(58, 64, 166, 64, 'ln') + text(170, 67, 'v=1 (converging)', 'lbs')
    + line(50, 44, 186, 44, 'ln') + line(46, 20, 224, 20, 'dash')
    + dim(cx, 20, cx, 86, 'D₀', 1)
    + text(224, 16, 'Dissociation D_e', 'lbr', 'end')
    + text(cx, 108, 'Internuclear distance R', 'tx', 'middle')
  return fig(svg(250, 116, body, 'Morse potential curve with converging vibrational energy levels'), r`Anharmonic spacing decreases linearly: $\Delta G_{v+1/2}=\tilde{\nu}_e[1-2x_e(v+1)]$; Birge-Sponer sum gives $D_0$`)
})()

// 4. Franck-Condon vertical transition
export const figFranckCondon = (() => {
  const cx1 = 92, cx2 = 148
  const pot = (cx, yMin) => path(fx((x) => yMin - 0.024 * (x - cx) * (x - cx), cx - 44, cx + 44, 60), 'ln2')
  const body = pot(cx1, 102) + pot(cx2, 54)
    + line(cx1 - 24, 92, cx1 + 24, 92, 'ln') + text(cx1 - 30, 95, 'v"=0', 'lbb', 'end')
    + line(cx2 - 34, 30, cx2 + 34, 30, 'ln') + line(cx2 - 22, 46, cx2 + 22, 46, 'dash')
    + text(cx2 + 38, 33, "v'≫0 max", 'lbr')
    + arrow(cx1, 92, cx1, 30, 'arr')
    + text(cx1 - 4, 60, 'vertical', 'lbr', 'end')
    + text(125, 114, 'R_e" < R_e\' (excited state wider)', 'lbs', 'middle')
  return fig(svg(250, 122, body, 'Franck-Condon vertical electronic absorption from v=0'), r`Electronic jump is fast ($\sim 10^{-16}\text{ s}$) so $R$ stays fixed: peak intensity favors $\psi_{v'}$ overlap at turning point`)
})()

// 5. Raman Stokes & Anti-Stokes transitions
export const figRaman = (() => {
  const body = line(18, 92, 232, 92, 'ln') + text(20, 102, 'v=0', 'lbs')
    + line(18, 66, 232, 66, 'ln') + text(20, 76, 'v=1', 'lbs')
    + line(18, 22, 232, 22, 'dash') + text(125, 15, 'Virtual state (hν₀)', 'lbb', 'middle')
    + arrow(58, 92, 58, 22, 'arr2') + arrow(74, 22, 74, 92, 'ln') + text(66, 105, 'Rayleigh', 'lbs', 'middle')
    + arrow(118, 92, 118, 22, 'arr2') + arrow(134, 22, 134, 66, 'arr') + text(126, 105, 'Stokes (ν₀−ν_v)', 'lbb', 'middle')
    + arrow(180, 66, 180, 22, 'arr2') + arrow(196, 22, 196, 92, 'arr2') + text(192, 105, 'Anti-Stokes', 'lbr', 'middle')
  return fig(svg(250, 114, body, 'Rayleigh, Stokes, and Anti-Stokes Raman scattering transitions'), r`Intensity ratio $I_{\text{AS}}/I_{\text{S}}\propto e^{-h\nu_v/(k_BT)}$ measures vibrational temperature directly`)
})()

// 6. ESR / NMR magnetic resonance energy levels
export const figNMR = (() => {
  const x0 = 28, y0 = 60
  const body = line(x0, 16, x0, 106, 'ax') + line(x0, y0, 214, y0, 'thin')
    + line(x0, y0, 202, 24, 'ln2') + line(x0, y0, 202, 96, 'arr')
    + arrow(154, 86, 154, 34, 'arr2')
    + text(146, 56, 'hν₀ = γħB₀', 'lbb', 'end')
    + text(206, 26, 'm=+½ (↑)', 'lbr') + text(206, 98, 'm=−½ (↓)', 'lbs')
    + text(214, y0 - 6, 'B₀', 'tx', 'end') + text(x0 + 5, 18, 'E', 'tx')
  return fig(svg(250, 114, body, 'Spin-1/2 Zeeman splitting for NMR and ESR spectroscopy'), r`Resonance occurs when RF/microwave frequency matches Larmor $\omega_0=\gamma B_0$ ($g_e\mu_B$ ESR, $g_N\mu_N$ NMR)`)
})()
