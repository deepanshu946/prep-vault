import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Carnot cycle in T-S plane & P-V comparison
export const figCarnotTS = (() => {
  const x0 = 32, y0 = 104
  const rx = 68, ry = 26, rw = 112, rh = 52
  const body = line(x0, y0, 224, y0, 'ax') + line(x0, 12, x0, 114, 'ax')
    + rect(rx, ry, rw, rh, 'fl') + rect(rx, ry, rw, rh, 'ln2')
    + arrow(rx + 28, ry, rx + 76, ry, 'arr')
    + arrow(rx + rw, ry + 14, rx + rw, ry + 38, 'arr2')
    + arrow(rx + 84, ry + rh, rx + 36, ry + rh, 'arr')
    + arrow(rx, ry + 38, rx, ry + 14, 'arr2')
    + text(x0 - 4, ry + 4, 'T_H', 'lbr', 'end') + text(x0 - 4, ry + rh + 4, 'T_C', 'lbr', 'end')
    + text(rx + rw / 2, ry + rh / 2 + 4, 'W_net = ΔT·ΔS', 'lbb', 'middle')
    + text(rx, y0 + 11, 'S₁', 'lbs', 'middle') + text(rx + rw, y0 + 11, 'S₂', 'lbs', 'middle')
    + text(222, y0 + 11, 'S', 'tx', 'end') + text(x0 + 6, 18, 'T', 'tx')
  return fig(svg(250, 124, body, 'Carnot engine cycle plotted as a rectangle in temperature-entropy coordinates'), r`In the $T$-$S$ diagram a Carnot cycle is a rectangle: $W=\Delta T\,\Delta S$ and $\eta=1-T_C/T_H$`)
})()

// 2. Born thermodynamic square mnemonic
export const figThermoSquare = (() => {
  const x0 = 68, y0 = 24, w = 114, h = 72
  const body = rect(x0, y0, w, h, 'ln')
    + arrow(x0 + 22, y0 + 14, x0 + w - 22, y0 + h - 14, 'arr2')
    + arrow(x0 + 22, y0 + h - 14, x0 + w - 22, y0 + 14, 'arr')
    + text(x0 + w / 2, y0 - 7, 'V (diag → P)', 'lbb', 'middle')
    + text(x0 + w / 2, y0 + h + 13, 'T (diag ← S)', 'lbb', 'middle')
    + text(x0 - 8, y0 + h / 2 + 3, 'S', 'lbr', 'end') + text(x0 + w + 8, y0 + h / 2 + 3, 'P', 'lbr')
    + text(x0 - 6, y0 - 4, 'U', 'tx', 'end') + text(x0 + w + 6, y0 - 4, 'H', 'tx')
    + text(x0 - 6, y0 + h + 10, 'F', 'tx', 'end') + text(x0 + w + 6, y0 + h + 10, 'G', 'tx')
  return fig(svg(250, 118, body, 'Thermodynamic square for potentials and Maxwell relations'), r`Each potential sits between its natural variables: e.g. $dG=-S\,dT+V\,dP$ (arrows point away from $-$)`)
})()

// 3. Maxwell-Boltzmann speed distribution (T1 < T2)
export const figMaxwellDist = (() => {
  const x0 = 26, y0 = 104
  const mb = (s) => fx((x) => { const u = (x - x0) / s; return u <= 0 ? y0 : y0 - 155 * u * u * Math.exp(-u * u) }, x0, 228, 90)
  const body = line(x0, y0, 232, y0, 'ax') + line(x0, 12, x0, 114, 'ax')
    + path(mb(38), 'ln2') + path(mb(56), 'dash')
    + line(64, y0, 64, 48, 'thin')
    + text(64, 44, 'v_p < v̄ < v_rms', 'lbb')
    + text(164, 72, 'higher T₂', 'lbs')
    + text(230, y0 + 11, 'v', 'tx', 'end') + text(x0 + 5, 18, 'f(v)', 'tx')
  return fig(svg(250, 122, body, 'Maxwell-Boltzmann speed distributions at two temperatures'), r`Peak shifts as $v_p=\sqrt{2k_BT/m}$, with $v_p:\bar{v}:v_{\text{rms}}=1:1.128:1.225$`)
})()

// 4. Fermi-Dirac vs Bose-Einstein vs Maxwell-Boltzmann occupancy
export const figQuantumStats = (() => {
  const x0 = 28, y0 = 104, mu = 112
  const fd0 = `M${x0} ${34}L${mu} ${34}L${mu} ${y0}L${224} ${y0}`
  const fdT = path(fx((x) => y0 - 70 / (1 + Math.exp((x - mu) / 10)), x0, 224, 80), 'ln')
  const be = path(fx((x) => { const u = (x - 42) / 28; return u < 0.2 ? 14 : Math.max(14, y0 - 42 / (Math.exp(u) - 1)) }, 47, 224, 80), 'dash')
  const body = line(x0, y0, 232, y0, 'ax') + line(x0, 12, x0, 114, 'ax')
    + path(fd0, 'ln2') + fdT + be
    + line(mu, y0, mu, 34, 'thin')
    + text(mu, y0 + 11, 'ε_F', 'lbb', 'middle')
    + text(114, 26, 'FD T=0', 'lbb')
    + text(158, 72, 'FD T>0', 'lbs')
    + text(50, 20, 'BE (μ≤0)', 'lbr')
    + text(230, y0 + 11, 'ε', 'tx', 'end') + text(x0 - 4, 18, 'n̄(ε)', 'tx', 'end')
  return fig(svg(250, 122, body, 'Fermi-Dirac and Bose-Einstein mean occupation numbers'), r`Pauli exclusion caps FD at $n\le 1$ near $\varepsilon_F$; BE piles into $\varepsilon\to 0$ below $T_c$`)
})()

// 5. van der Waals isotherms & Maxwell equal-area tie line
export const figVanDerWaals = (() => {
  const x0 = 28, y0 = 104
  const sub = path(`M${44} ${18}C${54} ${68} ${66} ${96} ${84} ${94}C${104} ${92} ${122} ${56} ${146} ${60}C${174} ${64} ${194} ${82} ${226} ${92}`, 'ln2')
  const crit = path(`M${58} ${16}C${74} ${46} ${92} ${52} ${112} ${50}C${138} ${48} ${176} ${64} ${226} ${82}`, 'dash')
  const body = line(x0, y0, 232, y0, 'ax') + line(x0, 12, x0, 114, 'ax')
    + sub + crit + dot(110, 50, 2.8, 'pt2')
    + line(59, 74, 179, 74, 'arr')
    + text(110, 42, 'Critical pt (P_c, V_c, T_c)', 'lbb')
    + text(180, 68, 'Equal area', 'lbr')
    + text(228, y0 + 11, 'V', 'tx', 'end') + text(x0 + 5, 18, 'P', 'tx')
  return fig(svg(250, 122, body, 'van der Waals pressure-volume isotherms and Maxwell construction'), r`Below $T_c$ Maxwell's tie line replaces unphysical $(\partial P/\partial V)_T\gt 0$ loop with liquid-vapor coexistence`)
})()

// 6. Landau continuous phase transition free energy
export const figLandauPhase = (() => {
  const cx = 125, y0 = 96
  const gt = path(fx((x) => { const m = (x - cx) / 56; return y0 - 14 - 24 * m * m - 8 * m * m * m * m }, 55, 195, 70), 'dash')
  const lt = path(fx((x) => { const m = (x - cx) / 52; return y0 - 24 + 28 * m * m - 22 * m * m * m * m }, 44, 206, 80), 'ln2')
  const body = line(22, y0, 228, y0, 'ax') + line(cx, 12, cx, 110, 'ax')
    + gt + lt + dot(cx - 42, y0 - 15, 2.5, 'pt2') + dot(cx + 42, y0 - 15, 2.5, 'pt2')
    + text(cx + 10, 50, 'T > T_c', 'lbs')
    + text(cx + 68, 82, 'T < T_c (±m₀)', 'lbb')
    + text(228, y0 + 11, 'm', 'tx', 'end') + text(cx + 5, 18, 'f(m)', 'tx')
  return fig(svg(250, 118, body, 'Landau free energy above and below critical temperature'), r`Symmetry breaks spontaneously below $T_c$: $m_0=\sqrt{-a/2b}\propto(T_c-T)^{1/2}$ ($\beta=1/2$)`)
})()

// 7. 1D Random Walk Gaussian limit & variance
export const figRandomWalk = (() => {
  const cx = 125, y0 = 100
  const gauss = path(fx((x) => { const z = (x - cx) / 38; return y0 - 66 * Math.exp(-0.5 * z * z) }, 22, 228, 90), 'ln2')
  const body = line(18, y0, 232, y0, 'ax') + line(cx, 12, cx, 110, 'ax')
    + gauss
    + line(cx - 38, y0, cx - 38, y0 - 40, 'dash') + line(cx + 38, y0, cx + 38, y0 - 40, 'dash')
    + dim(cx - 38, y0 - 48, cx + 38, y0 - 48, '2σ = 2√N·ℓ', -1)
    + text(cx + 46, 48, 'P_N(x) ~ e^{−x²/2Nℓ²}', 'lbb')
    + text(230, y0 + 11, 'x', 'tx', 'end') + text(cx + 5, 18, 'P(x)', 'tx')
  return fig(svg(250, 118, body, 'Gaussian limit of 1D random walk after N steps'), r`Symmetric walk ($p=q=1/2$): $\langle x\rangle=0$, $\sigma_x=\sqrt{N}\ell$; biased ($p\neq q$): $\sigma_x=2\sqrt{Npq}\,\ell$`)
})()
