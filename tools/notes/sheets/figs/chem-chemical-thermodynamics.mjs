// JEE Main Chemistry, Chemical Thermodynamics: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, dim, dot, fig, line, path, pts, rect, svg, text } from '../../figlib.mjs'

const r = String.raw

// 1. p-V diagram: one start point A (V=1, p=4), four expansions that end at the common volume V2 = 2.5
export const pvProcesses = (() => {
  const X = (V) => 28 + 36 * V, Y = (p) => 128 - 19 * p
  const curve = (f) => pts(Array.from({ length: 41 }, (_, i) => { const V = 1 + (1.5 * i) / 40; return [X(V), Y(f(V))] }))
  const body = arrow(28, 128, 146, 128, 'arr2', 5) + arrow(28, 128, 28, 14, 'arr2', 5)
    + text(150, 132, 'V', 'tx') + text(20, 12, 'p', 'tx')
    + path(curve((V) => 4 / V), 'ln') + text(121, 90, 'isothermal', 'lb')
    + path(curve((V) => 4 / Math.pow(V, 1.4)), 'ln2') + text(121, 122, 'adiabatic', 'lb')
    + line(X(1), Y(4), X(2.5), Y(4), 'fline') + text(121, 46, 'isobaric', 'lb')
    + line(X(1), Y(4), X(1), Y(1.11), 'dash') + text(68, 118, 'isochoric', 'lb')
    + line(X(2.5), 128, X(2.5), Y(4), 'dash')
    + text(X(1), 140, 'V₁', 'lbs', 'middle') + text(X(2.5), 140, 'V₂', 'lbs', 'middle')
    + dot(X(1), Y(4), 2.6, 'pt') + text(56, 46, 'A', 'lbb', 'end')
    + text(178, 30, 'work = area', 'lbs') + text(178, 40, 'under the curve', 'lbs')
    + text(178, 62, 'adiabatic falls', 'lbs') + text(178, 72, 'faster than', 'lbs') + text(178, 82, 'isothermal', 'lbs')
  return fig(svg(250, 150, body, 'p-V diagram of four expansions of an ideal gas from the same start point'),
    'work done by the gas is the area under the curve; isothermal is above adiabatic on expansion')
})()

// 2. Reaction enthalpy profiles: exothermic (left) and endothermic (right), smooth bump with activation energy Ea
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
export const enthalpyProfiles = (() => {
  const side = (exo) => {
    const R = exo ? 50 : 72, Pl = exo ? 72 : 50          // reactant and product levels (screen y)
    const bump = spline(exo ? [[40, 50], [50, 36], [62, 30], [74, 42], [84, 72]] : [[40, 72], [50, 50], [62, 30], [74, 38], [84, 50]])
    let s = arrow(14, 100, 14, 20, 'arr2', 4) + arrow(14, 100, 116, 100, 'arr2', 4)
      + line(20, R, 40, R, 'ln') + line(84, Pl, 108, Pl, 'ln')
      + path(pts(bump), 'ln')
      + line(40, R, 62, R, 'dash')
      + dim(62, 30, 62, R)
      + text(62, 22, 'Ea', 'lbb', 'middle')
      + text(18, 26, 'enthalpy', 'lbs')
      + text(66, 112, 'reaction progress', 'lbs', 'middle')
    if (exo) {
      s += dim(104, 50, 104, 72) + text(108, 64, 'ΔH < 0', 'lb')
        + text(20, 62, 'reactants', 'lb') + text(84, 84, 'products', 'lb') + text(14, 9, 'exothermic', 'lbb')
    } else {
      s += dim(104, 50, 104, 72) + text(100, 64, 'ΔH > 0', 'lb', 'end')
        + text(20, 84, 'reactants', 'lb') + text(84, 40, 'products', 'lbs') + text(14, 9, 'endothermic', 'lbb')
    }
    return s
  }
  const body = side(true) + `<g transform="translate(130 0)">${side(false)}</g>`
  return fig(svg(250, 115, body, 'Reaction enthalpy profiles: exothermic with products lower, endothermic with products higher'),
    r`the activation energy $E_a$ is the bump between reactants and the top of the barrier`)
})()

// 3. Hess's law triangle
export const hessCycle_s = (() => {
  const box = (x, y, t) => rect(x, y, 30, 20, 'fl') + text(x + 15, y + 14, t, 'lbb', 'middle')
  const body = box(6, 16, 'A') + box(84, 16, 'B') + box(45, 84, 'C')
    + arrow(38, 26, 82, 26, 'arr2', 5) + text(60, 21, 'ΔH₁', 'lb', 'middle')
    + arrow(24, 38, 44, 82, 'arr2', 5) + text(20, 66, 'ΔH₂', 'lb', 'end')
    + arrow(66, 82, 96, 38, 'arr2', 5) + text(84, 66, 'ΔH₃', 'lb')
    + text(60, 118, 'ΔH₁ = ΔH₂ + ΔH₃', 'lb', 'middle')
  return fig(svg(120, 124, body, "Hess's law triangle of three species A, B and C"),
    'enthalpy change is the same by any route')
})()

// 4. Gibbs energy against T for the four sign combinations: ΔG = ΔH − TΔS, zero line dashed
export const gibbsVsT = (() => {
  const slot = (ox, title, g, Tc, cap1, cap2, shade) => {
    const X = (T) => ox + 10 + 46 * T, Y = (v) => 66 - 34 * v
    let s = text(ox + 32, 14, title, 'lbb', 'middle')
      + line(ox + 10, 30, ox + 10, 102, 'thin') + line(ox + 10, 102, ox + 56, 102, 'thin')
      + text(ox + 13, 36, 'ΔG', 'lbs') + text(ox + 58, 106, 'T', 'lbs')
      + line(ox + 10, 66, ox + 56, 66, 'dash')
    const samp = Array.from({ length: 41 }, (_, i) => [X(i / 40), Y(g(i / 40))])
    if (shade) s += path(pts([[X(0), 66], ...samp.slice(0, Math.round(Tc * 40) + 1), [X(Tc), 66]], true), 'fl')
    s += path(pts(samp), 'ln')
    if (Tc !== null) s += dot(X(Tc), 66, 2.2, 'pt')
    return s + text(ox + 32, 116, cap1, 'lbs', 'middle') + text(ox + 32, 125, cap2, 'lbs', 'middle')
  }
  const body = slot(2, 'ΔH −, ΔS +', (T) => -0.2 - 0.7 * T, null, 'spontaneous', 'at all T', false)
    + slot(64, 'ΔH +, ΔS −', (T) => 0.2 + 0.7 * T, null, 'never', 'spontaneous', false)
    + slot(126, 'ΔH −, ΔS −', (T) => -0.5 + 0.8 * T, 0.625, 'spontaneous', 'at low T', true)
    + slot(188, 'ΔH +, ΔS +', (T) => 0.5 - 0.8 * T, 0.625, 'spontaneous', 'at high T', false)
  return fig(svg(250, 135, body, 'Gibbs energy against temperature for four sign combinations of enthalpy and entropy change'),
    r`$\Delta G=\Delta H-T\Delta S$; $\Delta G<0$ means spontaneous, and each line crosses zero at $T=\Delta H/\Delta S$`)
})()

// 5. Entropy staircase: S rises at each phase change
export const entropyStair_s = (() => {
  const body = arrow(14, 110, 14, 12, 'arr2', 4) + arrow(14, 110, 114, 110, 'arr2', 4)
    + text(9, 16, 'S', 'tx') + text(110, 122, 'T', 'tx')
    + line(18, 92, 46, 88, 'ln') + text(22, 102, 'solid', 'lb')
    + line(49, 88, 49, 72, 'dash')
    + line(52, 72, 80, 68, 'ln') + text(56, 62, 'liquid', 'lb')
    + line(84, 68, 84, 36, 'dash')
    + line(88, 36, 110, 30, 'ln') + text(92, 26, 'gas', 'lb')
    + text(45, 80, 'melting', 'lbs', 'end') + text(82, 50, 'boiling', 'lbs', 'end')
  return fig(svg(120, 120, body, 'Entropy against temperature as a staircase with jumps at melting and boiling'),
    r`$S$ jumps at each phase change; $\Delta S=\Delta H/T$ at the transition`)
})()

// 6. Bomb calorimeter schematic
export const calorimeter_s = (() => {
  const body = `<rect x="6" y="30" width="108" height="98" rx="8" class="wall"/>`
    + rect(10, 44, 100, 80, 'fl')
    + line(54, 100, 54, 14, 'ln') + line(66, 100, 66, 14, 'ln')
    + rect(46, 100, 28, 24, 'wall') + rect(51, 118, 18, 4, 'fl')
    + text(50, 10, 'ignition', 'lb', 'end')
    + `<rect x="92" y="14" width="4" height="80" class="ln"/><circle cx="94" cy="98" r="4" class="ln"/>`
    + text(110, 10, 'thermometer', 'lb', 'end')
    + line(22, 14, 22, 84, 'ln') + line(14, 88, 30, 92, 'ln') + line(14, 94, 30, 90, 'ln')
    + text(12, 110, 'stirrer', 'lb')
    + text(28, 62, 'water', 'lb')
    + text(78, 121, 'sample', 'lb')
    + text(60, 144, 'bomb (constant V)', 'lb', 'middle')
  return fig(svg(120, 150, body, 'Bomb calorimeter in an insulated water bath with ignition wires, thermometer and stirrer'),
    r`constant volume gives $q_V=\Delta U$`)
})()
