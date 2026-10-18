// JEE Main Physics, Dual Nature of Radiation and Matter: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
// Photoelectric law: K_max = hf - phi, stopping potential V0 = (hf - phi)/e, so the V0-f lines are parallel with slope h/e.
import { arrow, circle, dot, fig, fx, line, path, svg, text } from '../../figlib.mjs'

const r = String.raw

// Photocurrent against anode potential: origin at x=84 (a third of the way across), negative V to the left.
// Each curve starts on the V axis at -V0 (xs), rises smoothly and levels off at its saturation height H.
const photoCurve = (xs, H, cls) => path(fx((x) => 120 - H * (1 - Math.exp(-(x - xs) / 10)), xs, 242, 120), cls)
const vAxes = arrow(10, 120, 244, 120, 'arr2') + arrow(84, 120, 84, 8, 'arr2', 5)
  + text(240, 114, 'V', 'lbb', 'end') + text(88, 14, 'I', 'lbb')

// 1. Same frequency, two intensities: same stopping potential, the upper plateau is twice as high
export const photocurrentI = fig(svg(250, 150,
  vAxes
  + line(44, 116, 44, 124, 'thin') + text(44, 136, '−V₀', 'lb', 'middle')
  + photoCurve(44, 40, 'ln') + photoCurve(44, 80, 'ln2')
  + text(150, 74, 'I₁', 'lb') + text(150, 30, 'I₂ = 2I₁', 'lbb'),
  'Photocurrent against anode potential for two intensities at the same frequency'),
  r`same frequency, double intensity: saturation current doubles, $V_0$ same`)

// 2. Same intensity, two frequencies: same saturation plateau, the higher frequency needs a larger stopping potential
export const photocurrentF = fig(svg(250, 150,
  vAxes
  + line(24, 116, 24, 124, 'thin') + text(24, 136, '−V₀₂', 'lb', 'middle')
  + line(54, 116, 54, 124, 'thin') + text(54, 136, '−V₀₁', 'lb', 'middle')
  + photoCurve(54, 40, 'ln') + photoCurve(24, 40, 'ln2')
  + text(24, 66, 'f₂ > f₁', 'lbb'),
  'Photocurrent against anode potential for two frequencies at the same intensity'),
  r`same intensity, higher frequency: larger $V_0$, same saturation current`)

// 3. Stopping potential against frequency: parallel lines, x-intercepts at the threshold frequencies
export const stoppingLines = fig(svg(250, 150,
  arrow(50, 90, 244, 90, 'arr2') + arrow(50, 146, 50, 8, 'arr2', 5)
  + text(56, 14, 'V₀', 'lbb') + text(240, 84, 'f', 'tx', 'end')
  // metal A (threshold f0A), metal B (higher threshold f0B), both slope 0.5 in pixels (h/e)
  + line(110, 90, 236, 27, 'ln') + line(110, 90, 50, 120, 'dash')
  + line(150, 90, 236, 47, 'ln2') + line(150, 90, 50, 140, 'dash')
  + dot(110, 90, 2.6, 'pt') + dot(150, 90, 2.6, 'pt2')
  + dot(50, 120, 2.2, 'pt') + dot(50, 140, 2.2, 'pt2')
  + text(110, 104, 'f₀A', 'lbb', 'middle') + text(150, 104, 'f₀B', 'lbb', 'middle')
  + text(44, 123, '−φA/e', 'lb', 'end') + text(44, 143, '−φB/e', 'lb', 'end')
  + text(120, 50, 'slope = h/e', 'lb'),
  'Stopping potential against frequency for two metals: parallel lines with intercepts at the threshold frequencies'),
  r`parallel lines for every metal; the $f$-axis intercept is the threshold $f_0$`)

// 4. Maximum kinetic energy against frequency for one metal (slope h, threshold on the f axis)
export const kmaxLine_s = fig(svg(120, 112,
  arrow(24, 104, 24, 6, 'arr2', 4) + arrow(24, 80, 114, 80, 'arr2', 4)
  + line(60, 80, 108, 51, 'ln') + line(60, 80, 24, 101.6, 'dash')
  + dot(60, 80, 2.4, 'pt') + dot(24, 101.6, 2.2, 'pt2')
  + text(20, 106, '−φ', 'lbb', 'end') + text(60, 92, 'f₀', 'lbb', 'middle')
  + text(70, 36, 'slope = h', 'lb') + text(30, 10, 'K<tspan dy="2" font-size="6">max</tspan>', 'lbb')
  + text(110, 94, 'f', 'tx', 'end'),
  'Maximum kinetic energy against frequency: line from the threshold on the f axis, extended below to minus phi'),
  r`$K_{\max}=hf-\phi$: slope $h$, intercept $-\phi$`)

// 5. Photoelectric apparatus: evacuated tube with emitter C and collector A, microammeter and variable source
export const photocell = fig(svg(250, 160,
  // light (three red rays) hitting the emitter from the upper left
  text(8, 10, 'light (frequency f)', 'lb')
  + arrow(26, 20.3, 102, 72, 'arr') + arrow(26, 34.3, 102, 86, 'arr') + arrow(26, 48.3, 102, 100, 'arr')
  // evacuated glass tube
  + '<rect x="90" y="36" width="140" height="76" rx="12" class="fl"/>'
  + text(160, 30, 'evacuated tube', 'lbs', 'middle')
  // emitter C and collector A
  + line(110, 52, 110, 100, 'wall') + text(110, 48, 'C', 'lbb', 'middle')
  + line(210, 52, 210, 100, 'wall') + text(210, 48, 'A', 'lbb', 'middle')
  // electrons: dots with arrows from C towards A
  + dot(134, 66, 2.4) + arrow(142, 66, 158, 66, 'arr2', 3) + text(134, 58, 'e⁻', 'lbs', 'middle')
  + dot(158, 84, 2.4) + arrow(166, 84, 182, 84, 'arr2', 3)
  + dot(182, 62, 2.4) + arrow(190, 62, 204, 62, 'arr2', 3)
  // circuit: C down through the tube wall, source on the left, rail below, microammeter back up to A
  + line(110, 100, 110, 124, 'ln') + line(110, 124, 80, 124, 'ln') + line(80, 124, 80, 130, 'ln')
  + line(74, 132, 86, 132, 'wall') + line(70, 136, 90, 136, 'wall')
  + line(74, 140, 86, 140, 'wall') + line(70, 144, 90, 144, 'wall')
  + line(80, 144, 80, 150, 'ln') + line(80, 150, 210, 150, 'ln')
  + arrow(66, 150, 88, 132, 'arr2', 4) + text(58, 140, 'variable V', 'lb', 'end')
  + line(210, 100, 210, 118, 'ln') + circle(210, 127, 9, 'ln') + text(210, 130, 'μA', 'lb', 'middle')
  + line(210, 136, 210, 150, 'ln'),
  'Photoelectric circuit: light on the emitter C, electrons collected at A, microammeter and variable source'),
  r`electrons freed from $C$ reach $A$; the meter reads the photocurrent`)
