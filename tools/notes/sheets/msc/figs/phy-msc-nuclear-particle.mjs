import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Binding energy per nucleon vs mass number A
export const figBinding = (() => {
  const x0 = 26, y0 = 104
  const curve = `M${34} ${94}Q${44} ${40} ${54} ${32}Q${74} ${20} ${92} ${22}Q${148} ${26} ${218} ${42}`
  const body = line(x0, y0, 230, y0, 'ax') + line(x0, 14, x0, 112, 'ax')
    + path(curve, 'ln2') + dot(82, 22, 3, 'pt2')
    + arrow(38, 84, 54, 42, 'arr') + arrow(198, 42, 134, 29, 'arr2')
    + text(96, 15, '⁵⁶Fe (8.8 MeV/A)', 'lbb', 'middle')
    + text(62, 68, 'Fusion →', 'lbr') + text(168, 56, '← Fission', 'lbb', 'middle')
    + text(228, y0 + 11, 'A', 'tx', 'end') + text(x0 + 4, 18, 'B/A', 'tx')
  return fig(svg(250, 120, body, 'Nuclear binding energy per nucleon curve peaking at iron-56'), r`Peak stability near $^{56}\text{Fe}$ ($8.8\text{ MeV/A}$); $A\lt 56$ releases energy via fusion, $A\gt 56$ via fission`)
})()

// 2. Nuclear shell model spin-orbit magic gaps
export const figShellModel = (() => {
  const l = (y, w, lbl, c = 'ln') => line(24, y, 24 + w, y, c) + text(24 + w + 5, y + 3, lbl, 'lbs')
  const gap = (y, num) => line(18, y, 164, y, 'dash') + text(170, y + 3, `Magic: ${num}`, 'lbr')
  const body = l(98, 66, '1s₁/₂') + gap(90, '2')
    + l(82, 66, '1p₃/₂') + l(72, 66, '1p₁/₂') + gap(64, '8')
    + l(56, 66, '1d₅/₂, 2s₁/₂, 1d₃/₂') + gap(47, '20')
    + l(39, 66, '1f₇/₂', 'ln2') + gap(31, '28')
    + l(23, 66, '2p, 1f₅/₂, 1g₉/₂', 'ln2') + gap(15, '50')
  return fig(svg(250, 112, body, 'Nuclear shell model spin-orbit levels and magic numbers'), r`Strong $\mathbf{L}\cdot\mathbf{S}$ attraction lowers $j=\ell+\frac{1}{2}$ orbits ($1f_{7/2}, 1g_{9/2}, 1h_{11/2}, 1i_{13/2}$), creating magic gaps $2,8,20,28,50,82,126$`)
})()

// 3. Gas-filled ionization / proportional / GM detector regions
export const figDetectors = (() => {
  const x0 = 26, y0 = 102
  const curve = `M${34} ${94}L${68} ${78}L${104} ${78}L${158} ${38}L${206} ${36}L${222} ${18}`
  const body = line(x0, y0, 232, y0, 'ax') + line(x0, 14, x0, 110, 'ax')
    + path(curve, 'ln2')
    + line(68, 22, 68, y0, 'thin') + line(104, 22, 104, y0, 'thin') + line(158, 22, 158, y0, 'thin') + line(206, 22, 206, y0, 'thin')
    + text(86, 68, 'Ion ch.', 'lbb', 'middle') + text(132, 46, 'Prop.', 'lbb', 'middle')
    + text(182, 54, 'Geiger-', 'lbr', 'middle') + text(182, 65, 'Müller', 'lbr', 'middle')
    + text(228, y0 + 11, 'V_bias', 'tx', 'end') + text(x0 + 5, 20, 'log Q', 'tx')
  return fig(svg(250, 118, body, 'Gas-filled radiation detector pulse height versus bias voltage'), r`Ionization ($Q\propto$ energy), Proportional (gas gain, E-proportional), GM plateau (saturated avalanche pulse)`)
})()

// 4. SU(3) Spin-1/2 Baryon Octet (I3 vs S)
export const figQuarkOctet = (() => {
  const cx = 125, cy = 62, R = 42, dx = R * 0.52, dy = R * 0.9
  const pts = [
    [cx - dx, cy - dy, 'n'], [cx + dx, cy - dy, 'p'],
    [cx - 2 * dx, cy, 'Σ⁻'], [cx, cy, 'Λ, Σ⁰'], [cx + 2 * dx, cy, 'Σ⁺'],
    [cx - dx, cy + dy, 'Ξ⁻'], [cx + dx, cy + dy, 'Ξ⁰']
  ]
  const hex = `M${cx - dx} ${cy - dy}L${cx + dx} ${cy - dy}L${cx + 2 * dx} ${cy}L${cx + dx} ${cy + dy}L${cx - dx} ${cy + dy}L${cx - 2 * dx} ${cy}Z`
  let body = line(28, cy, 222, cy, 'ax') + line(cx, 12, cx, 112, 'ax') + path(hex, 'fl') + path(hex, 'ln')
  pts.forEach(([px, py, lbl]) => {
    const anch = lbl === 'n' ? 'end' : (lbl === 'p' || lbl === 'Λ, Σ⁰' ? 'start' : 'middle')
    const dxLbl = lbl === 'n' ? -6 : (lbl === 'p' ? 6 : (lbl === 'Λ, Σ⁰' ? 6 : 0))
    body += dot(px, py, 3, 'pt2') + text(px + dxLbl, py - 5, lbl, 'lbb', anch)
  })
  body += text(222, cy + 12, 'I₃', 'tx', 'end') + text(cx, 12, 'S (Y=B+S)', 'tx', 'middle')
  return fig(svg(250, 118, body, 'SU(3) spin-1/2 baryon octet in I3 and strangeness coordinates'), r`Ground $J^P=\frac{1}{2}^+$ baryon octet obeys $Q=I_3+\frac{B+S}{2}$ ($n=udd, p=uud, \Lambda/\Sigma^0=uds$)`)
})()

// 5. Beta decay & Weak Feynman diagram (n -> p e nu_bar)
export const figFeynman = (() => {
  const body = arrow(28, 76, 94, 76, 'ln2') + arrow(94, 76, 206, 86, 'ln2')
    + path(`M${94} ${76}L${144} ${42}`, 'arr')
    + arrow(144, 42, 212, 22, 'arr2') + arrow(212, 54, 144, 42, 'arr2')
    + text(32, 90, 'd (in n)', 'lbb') + text(186, 98, 'u (in p)', 'lbb')
    + text(108, 52, 'W⁻', 'lbr')
    + text(216, 24, 'e⁻', 'lbb') + text(216, 56, 'ν̄_e', 'lbb')
  return fig(svg(250, 108, body, 'Feynman diagram for beta-minus decay via W boson'), r`Weak charged-current $d\to u+W^-\to u+e^-+\bar{\nu}_e$ changes quark flavor ($I_3, S, C$ violate; $B,L,Q$ conserve)`)
})()
