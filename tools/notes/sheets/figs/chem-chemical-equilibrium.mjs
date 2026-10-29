// JEE Main Chemistry, Chemical Equilibrium and ionic equilibrium: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, dot, fig, line, path, pts, rect, svg, text } from '../../figlib.mjs'

const r = String.raw

// Sample f over t in [a, b] as a polyline: x = X(t), y = Y(f(t))
const sample = (f, a, b, X, Y, n = 160) => pts(Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return [X(t), Y(f(t))] }))
// Relaxation from 1 at t=0 to exactly 0 at t=teq (flat after teq), decay constant tau
const relax = (t, tau, teq) => (Math.exp(-Math.min(t, teq) / tau) - Math.exp(-teq / tau)) / (1 - Math.exp(-teq / tau))

// 1. Approach to equilibrium from pure A: [A] falls to 0.4, [B] rises to 0.6, both flat after the dashed line
export const approach = (() => {
  const X = (t) => 30 + 20 * t, Y = (c) => 100 - 75 * c
  const f = (t) => relax(t, 1.2, 6)
  const A = (t) => 0.4 + 0.6 * f(t), B = (t) => 0.6 - 0.6 * f(t)
  const body = arrow(30, 100, 242, 100, 'arr2', 4) + arrow(30, 100, 30, 12, 'arr2', 4)
    + text(240, 112, 'time', 'lb', 'end')
    + '<text transform="translate(10 62) rotate(-90)" class="lb" text-anchor="middle">concentration</text>'
    + line(X(6), 100, X(6), 28, 'dash')
    + path(sample(A, 0, 10, X, Y), 'ln') + path(sample(B, 0, 10, X, Y), 'ln2')
    + text(X(6) + 4, 24, 'equilibrium reached', 'lb')
    + text(X(6) + 6, 48, 'B (product)', 'lb')
    + text(X(6) + 6, 84, 'A (reactant)', 'lb')
  return fig(svg(250, 115, body, 'Concentration against time for A and B starting from pure A: A falls and B rises, both flat after equilibrium'),
    r`forward and reverse rates become equal, so the concentrations stop changing`)
})()

// 2. Rate against time: forward falls, reverse rises, both meet at the same level and then stay equal
export const rates_s = (() => {
  const X = (t) => 14 + 10 * t, Y = (v) => 88 - 70 * v
  const f = (t) => relax(t, 0.7, 4)
  const fwd = (t) => 0.45 + 0.5 * f(t), rev = (t) => 0.45 * (1 - f(t))
  const body = arrow(14, 88, 116, 88, 'arr2', 4) + arrow(14, 88, 14, 10, 'arr2', 4)
    + text(114, 100, 'time', 'lb', 'end')
    + '<text transform="translate(7 50) rotate(-90)" class="lb" text-anchor="middle">rate</text>'
    + line(14, Y(0.45), 114, Y(0.45), 'dash')
    + path(sample(fwd, 0, 10, X, Y), 'ln') + path(sample(rev, 0, 10, X, Y), 'ln2')
    + text(36, 22, 'forward', 'lb')
    + text(34, 78, 'reverse', 'lb')
    + text(114, 46, 'rate fwd = rate rev', 'lbs', 'end')
  return fig(svg(120, 105, body, 'Forward rate falls and reverse rate rises until both meet at one level'),
    r`the two rates meet, then stay equal`)
})()

// Shared pH-against-volume frame for titration curves: x = volume of NaOH (V, 0 to 2, equivalence at 1), y = pH 0 to 14
const PH = (p) => 114 - 7 * p, VX = (v) => 36 + 100 * v
const titrationFrame = () => arrow(36, 114, 244, 114, 'arr2', 4) + arrow(36, 114, 36, 10, 'arr2', 4)
  + [0, 2, 4, 6, 8, 10, 12, 14].map((p) => line(34, PH(p), 36, PH(p), 'thin') + text(31, PH(p) + 2.5, String(p), 'lbs', 'end')).join('')
  + [[0.5, '0.5'], [1, '1.0'], [1.5, '1.5'], [2, '2.0']].map(([v, s]) => line(VX(v), 114, VX(v), 117, 'thin') + text(VX(v), 125, s, 'lbs', 'middle')).join('')
  + text(30, 9, 'pH', 'tx', 'end')
  + text(240, 134, 'volume of NaOH added (relative to equivalence)', 'lb', 'end')

// 3. Strong acid with strong base: pH from the dilution-corrected excess of H+ or OH- (equivalence at V=1, pH 7)
const pHSA = (V) => {
  if (V < 1) return -Math.log10((0.1 * (1 - V)) / (1 + 0.25 * V) + 1e-7)
  return 14 + Math.log10((0.1 * (V - 1)) / (1 + 0.25 * V) + 1e-7)
}
export const titrationSA = (() => {
  const body = titrationFrame()
    + rect(36, PH(4.4), 200, PH(3.1) - PH(4.4), 'fl') + text(232, PH(3.1) - 2.5, 'methyl orange 3.1 to 4.4', 'lbs', 'end')
    + rect(36, PH(10), 200, PH(8.3) - PH(10), 'fl') + text(232, PH(10) + 7.5, 'phenolphthalein 8.3 to 10', 'lbs', 'end')
    + path(sample(pHSA, 0, 2, VX, PH, 800), 'ln')
    + dot(VX(1), PH(7), 2.6, 'pt')
    + line(VX(1) - 2, PH(7) + 2, VX(1) - 5, PH(7) + 8, 'thin')
    + text(VX(1) - 7, PH(7) + 11, 'equivalence, pH 7', 'lb', 'end')
  return fig(svg(250, 135, body, 'Titration of a strong acid with a strong base: pH against volume of NaOH with a steep jump at equivalence'),
    r`steep jump through pH 4 to 10, so both indicators work`)
})()

// 4. Weak acid CH3COOH with strong base: Henderson-Hasselbalch buffer, hydrolysed salt at equivalence (8.7), then strong base
const HH = (v) => 4.76 + Math.log10(v / (1 - v))
const pHWA = (V) => {
  if (V < 0.05) { const s = V / 0.05; return 2.9 + (HH(0.05) - 2.9) * s * s * (3 - 2 * s) }
  if (V <= 0.95) return HH(V)
  if (V < 1) { const s = (V - 0.95) / 0.05, w = s * s * (3 - 2 * s); return HH(0.95) + (8.7 - HH(0.95)) * w }
  return 14 + Math.log10((0.1 * (V - 1)) / (1 + 0.25 * V) + Math.pow(10, -5.3))
}
export const titrationWA = (() => {
  const body = rect(46, 16, 80, 98, 'fl') + text(86, 26, 'buffer region', 'lb', 'middle')
    + titrationFrame()
    + rect(36, PH(10), 200, PH(8.3) - PH(10), 'fl') + text(232, PH(10) + 7.5, 'phenolphthalein 8.3 to 10', 'lbs', 'end')
    + text(146, 100, 'methyl orange unsuitable', 'lbs')
    + path(sample(pHWA, 0, 2, VX, PH, 800), 'ln')
    + dot(VX(0.5), PH(4.76), 2.6, 'pt') + text(VX(0.5), 70, 'pH = pKa', 'lb', 'middle')
    + dot(VX(1), PH(8.7), 2.6, 'pt') + line(VX(1) + 2, PH(8.7) + 3, VX(1) + 6, PH(8.7) + 8, 'thin')
    + text(142, 70, 'equivalence, pH above 7', 'lb') + text(142, 81, '(8.7)', 'lb')
  return fig(svg(250, 135, body, 'Titration of acetic acid with a strong base: buffer region, half-equivalence at pKa, end point above pH 7'),
    r`half-equivalence gives $\mathrm{pH}=\mathrm{p}K_a$; salt hydrolysis puts the end point above 7`)
})()

// 5. pH scale strip: markers above in three staggered heights (the stems of higher names must not cross lower names)
export const phScale = (() => {
  const X = (p) => 6 + 17 * p
  const tier = { H: [12, 15], M: [26, 29], L: [40, 43] }   // label baseline, stem top
  const marks = [
    ['gastric juice', 1.5, 'H', 'middle'], ['lemon juice', 2.2, 'M', 'start'], ['vinegar', 2.9, 'L', 'start'],
    ['coffee', 5, 'M', 'start'], ['pure water', 7, 'H', 'end'], ['blood', 7.4, 'H', 'start'],
    ['baking soda', 8.3, 'M', 'start'], ['milk of magnesia', 10.5, 'L', 'middle'], ['bleach', 12.5, 'H', 'start'],
  ]
  let body = rect(6, 50, 238, 8, 'fl')
  for (let p = 0; p <= 14; p++) body += line(X(p), 58, X(p), 62, 'thin') + text(X(p), 72, String(p), 'lbs', 'middle')
  for (const [name, p, t, an] of marks) {
    const [base, top] = tier[t]
    body += line(X(p), 50, X(p), top, 'thin') + text(X(p), base, name, 'lbs', an)
  }
  body += text(6, 84, 'acidic', 'lb') + text(X(7), 84, 'neutral', 'lb', 'middle') + text(244, 84, 'basic', 'lb', 'end')
  return fig(svg(250, 88, body, 'pH scale from 0 to 14 with common substances marked: acidic on the left, basic on the right'),
    r`$\mathrm{pH}=-\log[\mathrm{H}^{+}]$; each unit is a factor of 10`)
})()
