// JEE Main Chemistry, Chemical Kinetics: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, dim, dot, fig, line, path, pts, svg, text } from '../../figlib.mjs'

const r = String.raw

// 1. [A] against t for zero, first and second order from the same [A]0 = 1
export const orderPlots = (() => {
  const X = (t) => 30 + 125 * t, Y = (a) => 100 - 76 * a
  const samp = (f, t1) => pts(Array.from({ length: 61 }, (_, i) => { const t = (t1 * i) / 60; return [X(t), Y(f(t))] }))
  const zero = (t) => Math.max(0, 1 - 0.9 * t)      // reaches 0 at t = 1.11
  const first = (t) => Math.exp(-1.2 * t)
  const second = (t) => 1 / (1 + 1.2 * t)
  const body = arrow(30, 100, 240, 100, 'arr2', 5) + arrow(30, 100, 30, 16, 'arr2', 5)
    + line(27, Y(1), 30, Y(1), 'ln') + text(25, Y(1) + 3, '[A]₀', 'lb', 'end')
    + line(27, Y(0.5), 30, Y(0.5), 'ln') + text(25, Y(0.5) + 3, '½', 'lb', 'end')
    + line(30, Y(0.5), 150, Y(0.5), 'dash')
    + text(34, 12, '[A]', 'tx') + text(236, 114, 't', 'tx', 'middle')
    + path(samp(zero, 10 / 9), 'ln')
    + path(samp(first, 1.2), 'ln2')
    + path(samp(second, 1.2), 'ln')
    + text(165, 114, 'zero order, stops at 0', 'lb', 'middle')
    + text(184, Y(Math.exp(-1.44)) + 3, 'first order', 'lb')
    + text(184, Y(1 / 2.44) + 3, 'second order', 'lb')
  return fig(svg(250, 125, body, 'Concentration against time for zero, first and second order reactions from the same start'),
    'only the zero-order curve reaches zero in finite time')
})()

// 2. Linearised plots: three panels, each with its own axes; the straight line identifies the order
export const linearPlots = (() => {
  const panel = (ox, t1, t2, ylab, down, slope, slopeX, slopeY) => {
    const x0 = ox + 18, y0 = 92, a = [ox + 22, down ? 40 : 84], b = [ox + 74, down ? 84 : 40]
    return text(ox + 40, 9, t1, 'lbb', 'middle') + text(ox + 40, 18, t2, 'lbb', 'middle')
      + arrow(x0, y0, x0, 32, 'arr2', 4) + arrow(x0, y0, ox + 78, y0, 'arr2', 4)
      + text(x0, 28, ylab, 'tx', 'middle') + text(ox + 78, 101, 't', 'tx', 'end')
      + line(a[0], a[1], b[0], b[1], 'ln')
      + text(slopeX, slopeY, slope, 'lb')
  }
  const body = panel(0, 'zero order', '[A] vs t', '[A]', true, 'slope = −k', 30, 36)
    + panel(85, 'first order', 'ln[A] vs t', 'ln[A]', true, 'slope = −k', 115, 36)
    + panel(170, 'second order', '1/[A] vs t', '1/[A]', false, 'slope = +k', 207, 34)
  return fig(svg(250, 105, body, 'Three straight-line plots: [A] against t, ln[A] against t and 1/[A] against t'),
    'the straight-line plot identifies the order')
})()

// 3. Arrhenius plot: ln k against 1/T, intercept ln A on the y axis
export const arrhenius_s = (() => {
  const body = arrow(24, 96, 24, 12, 'arr2', 4) + arrow(24, 96, 96, 96, 'arr2', 4)
    + text(28, 10, 'ln k', 'tx') + text(98, 100, '1/T', 'tx')
    + line(24, 26, 94, 78, 'ln') + dot(24, 26, 2.4, 'pt')
    + text(20, 29, 'ln A', 'lb', 'end')
    + text(28, 88, 'slope = −Eₐ/R', 'lb')
    + text(26, 112, 'higher T is to the left', 'lbs')
  return fig(svg(120, 115, body, 'Arrhenius plot: ln k against 1/T is a straight line with negative slope'),
    r`steeper slope means larger $E_a$`)
})()

// 4. Energy profile of a catalysed and an uncatalysed exothermic reaction
export const catalystProfile = (() => {
  const yR = 92, yP = 110, x0 = 66, x1 = 150
  const s = (x) => (x - x0) / (x1 - x0)
  const base = (x) => { const u = s(x), e = 3 * u * u - 2 * u * u * u; return yR + (yP - yR) * e }
  const bump = (H) => (x) => base(x) - H * Math.pow(Math.sin(Math.PI * s(x)), 2)
  const curve = (f) => pts(Array.from({ length: 85 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 84; return [x, f(x)] }))
  const unc = bump(70), cat = bump(40)
  const body = arrow(22, 124, 22, 10, 'arr2', 4) + arrow(22, 124, 236, 124, 'arr2', 4)
    + text(26, 16, 'potential energy', 'lbs') + text(130, 134, 'reaction progress', 'lbs', 'middle')
    + line(30, yR, x0, yR, 'ln') + line(x1, yP, 186, yP, 'ln')
    + path(curve(unc), 'ln') + path(curve(cat), 'ln2')
    + line(x0, yR, 104, yR, 'dash') + dim(92, unc(92), 92, yR)
    + text(88, 46, 'Eₐ', 'lbb', 'end')
    + dim(110, cat(110), 110, yR)
    + text(126, 50, 'Eₐ′ (with catalyst)', 'lbb')
    + text(26, 84, 'reactants', 'lb') + text(154, 104, 'products', 'lb')
    + line(150, yR, 204, yR, 'dash') + line(186, yP, 204, yP, 'dash')
    + dim(200, yR, 200, yP) + text(226, 80, 'ΔH (unchanged)', 'lb', 'end')
  return fig(svg(250, 135, body, 'Energy profile: a catalyst lowers the activation energy of an exothermic reaction, with the same ΔH'),
    r`a catalyst lowers $E_a$ for both directions; $\Delta H$ and $K$ are unchanged`)
})()

// 5. Maxwell-Boltzmann shape at T and T + 10 K, with the fraction above Eₐ shaded
export const maxwell = (() => {
  const X = (E) => 30 + 27 * E, Y = (f) => 108 - 220 * f
  const f1 = (E) => E * Math.exp(-E), f2 = (E) => (E * Math.exp(-E / 1.15)) / (1.15 * 1.15)  // unit-area densities
  const Ea = 3.2
  const samp = (f, a, b, n = 70) => Array.from({ length: n + 1 }, (_, i) => { const E = a + ((b - a) * i) / n; return [X(E), Y(f(E))] })
  const tail2 = pts([[X(Ea), Y(0)], ...samp(f2, Ea, 7), [X(7), Y(0)]], true)
  const tail1 = pts([[X(Ea), Y(0)], ...samp(f1, Ea, 7), [X(7), Y(0)]], true)
  let hatch = ''
  for (let k = -60; k < 200; k += 3) hatch += line(X(Ea) + k, 108, X(Ea) + k + 46, 62, 'fline')
  const body = `<defs><clipPath id="mxTail1"><path d="${tail1}"/></clipPath></defs>`
    + arrow(30, 108, 234, 108, 'arr2', 5) + arrow(30, 108, 30, 22, 'arr2', 5)
    + text(36, 16, 'fraction of molecules', 'lbs') + text(230, 122, 'kinetic energy', 'lbs', 'end')
    + path(tail2, 'fl')
    + `<g clip-path="url(#mxTail1)">${hatch}</g>`
    + path(pts(samp(f1, 0, 7)), 'ln') + path(pts(samp(f2, 0, 7)), 'ln2')
    + line(X(Ea), 108, X(Ea), 50, 'dash') + text(X(Ea) + 4, 48, 'Eₐ', 'lbb')
    + text(41, 33, 'T', 'tx') + text(92, 30, 'T + 10 K', 'lb')
  return fig(svg(250, 125, body, 'Maxwell-Boltzmann distributions at T and T + 10 K with the fraction above the activation energy shaded'),
    r`a 10 K rise lifts the fraction above $E_a$ by about 2 to 3 times for typical $E_a$ (the widening here is exaggerated)`)
})()
