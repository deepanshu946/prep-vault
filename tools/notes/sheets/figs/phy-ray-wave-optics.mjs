// JEE Main Physics, Ray and Wave Optics: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
// Geometry was worked out by hand (paraxial): mirror u=-90, f=-30 -> v=-45, m=-0.5; lens u=-75, f=30 -> v=50, m=-2/3; prism A=60, n=1.5 at minimum deviation (i=e=48.6, delta=37.2).
import { arrow, arrowhead, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
const D2R = Math.PI / 180

// a ray segment with a small arrowhead part-way along it; 'arr' = red (incident), 'arr2' = theme colour (reflected / refracted)
const seg = (x1, y1, x2, y2, cls = 'arr', t = 0.55) =>
  line(x1, y1, x2, y2, cls) + arrowhead(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, Math.atan2(y2 - y1, x2 - x1), cls === 'arr' ? 'ahd' : 'ahd2', 4)

// 1. Concave mirror: object beyond C, real inverted smaller image between F and C
export const mirrorRay = fig(svg(250, 130,
  line(8, 70, 244, 70, 'thin')
  + path(param((t) => { const a = (-30 + 60 * t) * D2R; return [145 + 60 * Math.cos(a), 70 + 60 * Math.sin(a)] }), 'ln')
  + arrow(115, 70, 115, 48, 'arr', 4) + text(106, 44, 'object', 'lbs', 'end')
  + seg(115, 48, 200.8, 48, 'arr', 0.5) + seg(200.8, 48, 160, 81, 'arr2', 0.6)
  + seg(115, 48, 204, 80.6, 'arr', 0.5) + seg(204, 80.6, 160, 80.6, 'arr2', 0.55)
  + arrow(160, 70, 160, 81, 'arr2', 4) + text(152, 96, 'image', 'lbs', 'end')
  + dot(205, 70, 2.4, 'pt') + dot(175, 70, 2.4, 'pt') + dot(145, 70, 2.4, 'pt')
  + text(205, 86, 'P', 'lbb', 'middle') + text(175, 92, 'F', 'lbb', 'middle') + text(142, 86, 'C', 'lbb', 'middle')
  + dim(115, 114, 205, 114) + text(160, 126, 'u', 'tx', 'middle'),
  'Concave mirror ray diagram with the object beyond the centre of curvature'),
  r`object beyond $C$: the image is real, inverted, smaller, between $F$ and $C$ (here $u=-90$, $f=-30$, $v=-45$, $m=-0.5$)`)

// 2. Convex lens: object beyond 2F, real inverted diminished image between F and 2F
export const lensRay = fig(svg(250, 130,
  line(8, 70, 244, 70, 'thin')
  + arrow(125, 70, 125, 22, 'arr2', 5) + arrow(125, 70, 125, 118, 'arr2', 5)
  + arrow(50, 70, 50, 48, 'arr', 4) + text(42, 44, 'object', 'lbs', 'end')
  + seg(50, 48, 125, 48, 'arr', 0.5) + seg(125, 48, 175, 84.7, 'arr2', 0.5)
  + seg(50, 48, 125, 70, 'arr', 0.5) + seg(125, 70, 175, 84.7, 'arr2', 0.55)
  + seg(50, 48, 125, 84.7, 'arr', 0.5) + seg(125, 84.7, 175, 84.7, 'arr2', 0.55)
  + arrow(175, 70, 175, 84.7, 'arr2', 4) + text(183, 94, 'image', 'lbs')
  + dot(95, 70, 2.4, 'pt') + dot(155, 70, 2.4, 'pt')
  + text(95, 62, 'F', 'lbb', 'middle') + text(155, 62, 'F', 'lbb', 'middle')
  + dim(50, 112, 125, 112) + text(88, 124, 'u', 'tx', 'middle') + dim(125, 112, 175, 112) + text(150, 124, 'v', 'tx', 'middle'),
  'Convex lens ray diagram with the object beyond twice the focal length'),
  r`object beyond $2F$: the image is real, inverted, smaller, between $F$ and $2F$ (here $u=-75$, $f=30$, $v=50$, $m=-\tfrac23$)`)

// 3. Critical angle and total internal reflection (all three rays strike the same point)
export const criticalAngle = (() => {
  const B = [125, 58], pt = (L, a) => [B[0] + L * Math.sin(a * D2R), B[1] + L * Math.cos(a * D2R)]
  const [i1x, i1y] = pt(44, -20), [i2x, i2y] = pt(44, -41.8), [i3x, i3y] = pt(44, -62)
  const r1 = Math.asin(1.5 * Math.sin(20 * D2R)) / D2R
  const body = rect(8, 58, 234, 66, 'fl') + line(8, 58, 242, 58, 'wall')
    + line(125, 12, 125, 124, 'dash')
    + seg(i1x, i1y, B[0], B[1], 'arr', 0.5) + seg(B[0], B[1], B[0] + 44 * Math.sin(r1 * D2R), B[1] - 44 * Math.cos(r1 * D2R), 'arr2', 0.6)
    + seg(i2x, i2y, B[0], B[1], 'arr', 0.5) + seg(B[0], B[1], B[0] + 62, B[1], 'arr2', 0.7)
    + seg(i3x, i3y, B[0], B[1], 'arr', 0.5) + seg(B[0], B[1], B[0] + 44 * Math.sin(62 * D2R), B[1] + 44 * Math.cos(62 * D2R), 'arr2', 0.6)
    + text(12, 22, 'air (rarer)', 'lbs') + text(12, 120, 'glass (denser)', 'lbs')
    + text(110, 114, 'i < C', 'lbb', 'middle') + text(88, 102, 'i = C', 'lbb', 'end') + text(80, 84, 'i > C', 'lbb', 'end')
  return fig(svg(250, 126, body, 'Rays in glass meeting the surface below, at and above the critical angle'),
    r`below $C$ the ray escapes, bending away from the normal; at $C$ it grazes the surface ($r=90^\circ$); beyond $C$ it is totally reflected`)
})()

// 4. Prism at minimum deviation, with the delta-i curve
export const prism = (() => {
  const apex = [65, 15], L = [20, 93], R = [110, 93], P1 = [42.5, 54], P2 = [87.5, 54], X = [65, 46.7]
  const body = path(`M${apex[0]} ${apex[1]}L${L[0]} ${L[1]}L${R[0]} ${R[1]}Z`, 'fl')
    + path(`M${apex[0]} ${apex[1]}L${L[0]} ${L[1]}L${R[0]} ${R[1]}Z`, 'ln')
    + seg(4, 66.6, P1[0], P1[1], 'arr', 0.55) + seg(P1[0], P1[1], P2[0], P2[1], 'arr', 0.5) + seg(P2[0], P2[1], 124, 66.6, 'arr', 0.6)
    + line(P1[0], P1[1], X[0], X[1], 'dash') + line(X[0], X[1], P2[0], P2[1], 'dash')
    + text(14, 56, 'i', 'lbb') + text(110, 56, 'e', 'lbb') + text(60, 32, 'A', 'lbb', 'middle') + text(71, 44, 'δ', 'lbb')
    + text(65, 108, 'i = e, r = A/2', 'lbs', 'middle')
    // delta against i
    + arrow(140, 108, 244, 108, 'arr2', 4) + arrow(140, 108, 140, 12, 'arr2', 4)
    + text(240, 120, 'i', 'lbb', 'end') + text(146, 16, 'δ', 'lbb')
    + path(fx((x) => 70 - 40 * ((x - 195) / 50) ** 2, 148, 242, 60), 'ln2')
    + line(140, 70, 195, 70, 'dash') + line(195, 70, 195, 108, 'dash') + dot(195, 70, 2.6, 'pt2')
    + text(190, 64, 'δm', 'lbb', 'end') + text(195, 119, 'i = e', 'lbs', 'middle')
  return fig(svg(250, 126, body, 'Ray through a prism at minimum deviation and the curve of deviation against angle of incidence'),
    r`$\delta=i+e-A$; it is least when the ray crosses symmetrically ($i=e$, $r_1=r_2=A/2$), here $A=60^\circ$, $n=1.5$, $\delta_m=37^\circ$`)
})()

// 5. Young's double slit geometry
export const ydse = fig(svg(250, 142,
  line(70, 15, 70, 59, 'wall') + line(70, 65, 70, 85, 'wall') + line(70, 91, 70, 125, 'wall')
  + line(215, 15, 215, 125, 'wall') + line(70, 75, 215, 75, 'dash')
  + dot(20, 75, 2.6, 'pt') + text(20, 90, 'S', 'lbb', 'middle')
  + line(20, 75, 70, 62, 'fline') + line(20, 75, 70, 88, 'fline')
  + line(70, 62, 215, 35, 'arr2') + line(70, 88, 215, 35, 'arr2')
  + dot(215, 35, 2.6, 'pt2') + text(208, 31, 'P', 'lbb', 'end') + dot(215, 75, 2.4, 'pt') + text(208, 88, 'O', 'lbb', 'end')
  + text(64, 60, 'S₁', 'lbb', 'end') + text(64, 94, 'S₂', 'lbb', 'end')
  + dim(52, 62, 52, 88) + text(44, 78, 'd', 'tx', 'end')
  + dim(70, 134, 215, 134) + text(142, 130, 'D', 'tx', 'middle')
  + dim(224, 75, 224, 35) + text(231, 58, 'y', 'tx')
  + text(120, 10, 'Δx = S₂P − S₁P ≈ yd/D', 'lb', 'middle'),
  'Young double-slit geometry: slits S1 and S2 a distance d apart, screen at distance D, point P at height y'),
  r`path difference $\Delta x\approx\dfrac{yd}{D}$ (for $D\gg d$): bright where $\Delta x=n\lambda$, dark where $\Delta x=(n+\tfrac12)\lambda$`)

// 6. Double-slit fringes, equal slits: I = 4 I0 cos^2(phi/2)
export const yPattern = fig(svg(250, 112,
  arrow(14, 92, 244, 92, 'arr2', 4) + arrow(14, 92, 14, 8, 'arr2', 4)
  + text(240, 106, 'y', 'lbb', 'end') + text(20, 14, 'I', 'lbb')
  + path(fx((x) => 92 - 70 * Math.cos((Math.PI * (x - 127.5)) / 40) ** 2, 20, 238, 140), 'ln')
  + line(14, 22, 127.5, 22, 'dash') + text(18, 18, '4I₀', 'lbs')
  + dim(127.5, 102, 167.5, 102) + text(147.5, 111, 'β', 'tx', 'middle')
  + text(127.5, 12, 'central maximum', 'lbs', 'middle'),
  'Intensity of double-slit fringes against position on the screen'),
  r`equal slits: $I=4I_0\cos^2\dfrac\phi2$, maxima $4I_0$ and minima $0$, all fringes of the same width $\beta=\dfrac{\lambda D}{d}$`)

// 7. Single-slit diffraction pattern: central maximum twice as wide
export const singleSlit = fig(svg(250, 124,
  arrow(14, 100, 244, 100, 'arr2', 4) + arrow(14, 100, 14, 8, 'arr2', 4)
  + text(240, 114, 'y', 'lbb', 'end') + text(20, 14, 'I', 'lbb')
  + path(fx((x) => { const u = (x - 125) / 45; return 100 - 82 * (u === 0 ? 1 : (Math.sin(Math.PI * u) / (Math.PI * u)) ** 2) }, 20, 230, 90), 'ln')
  + dim(80, 108, 170, 108) + text(125, 120, '2λD/a', 'tx', 'middle')
  + dim(170, 108, 215, 108) + text(192, 120, 'λD/a', 'tx', 'middle')
  + line(80, 96, 80, 104, 'thin') + line(170, 96, 170, 104, 'thin') + line(215, 96, 215, 104, 'thin'),
  'Single-slit diffraction intensity pattern, the central maximum twice as wide as the others'),
  r`minima at $a\sin\theta=n\lambda$; the central maximum is $\dfrac{2\lambda D}{a}$ wide, every secondary maximum $\dfrac{\lambda D}{a}$, and far weaker`)

// 8. Brewster's angle: reflected and refracted rays at 90 degrees (n = 1.5, theta_B = 56.3, r = 33.7)
export const brewster = (() => {
  const B = [125, 70], tb = 56.3 * D2R, rr = 33.7 * D2R
  const u1 = [Math.sin(tb), -Math.cos(tb)], u2 = [Math.sin(rr), Math.cos(rr)]
  const sq = `M${B[0] + 8 * u1[0]} ${B[1] + 8 * u1[1]}L${B[0] + 8 * u1[0] + 8 * u2[0]} ${B[1] + 8 * u1[1] + 8 * u2[1]}L${B[0] + 8 * u2[0]} ${B[1] + 8 * u2[1]}`
  const body = rect(8, 70, 234, 50, 'fl') + line(8, 70, 242, 70, 'wall') + line(125, 22, 125, 118, 'dash')
    + seg(B[0] - 55 * u1[0], B[1] + 55 * u1[1], B[0], B[1], 'arr', 0.5)
    + seg(B[0], B[1], B[0] + 55 * u1[0], B[1] + 55 * u1[1], 'arr2', 0.6)
    + seg(B[0], B[1], B[0] + 45 * u2[0], B[1] + 45 * u2[1], 'arr2', 0.6)
    + path(sq, 'thin') + text(148, 80, '90°', 'lbs')
    + text(14, 30, 'air', 'lbs') + text(14, 114, 'glass (n)', 'lbs')
    + text(92, 62, 'θB', 'lbb', 'end') + text(130, 100, 'r', 'lbb') + text(240, 24, 'reflected: fully polarised', 'lbs', 'end')
  return fig(svg(250, 124, body, 'Light striking glass at Brewster angle: reflected and refracted rays at 90 degrees'),
    r`at the polarising angle $\tan\theta_B=n$ the reflected and refracted rays are at $90^\circ$, so $\theta_B+r=90^\circ$ (here $n=1.5$, $\theta_B=56.3^\circ$)`)
})()

// 9. Astronomical telescope in normal adjustment (fo = 110, fe = 40, so M = 2.75 and tube length fo + fe)
export const telescope = fig(svg(250, 134,
  line(6, 70, 244, 70, 'thin')
  + arrow(40, 70, 40, 36, 'arr2', 5) + arrow(40, 70, 40, 104, 'arr2', 5)
  + arrow(190, 70, 190, 46, 'arr2', 5) + arrow(190, 70, 190, 94, 'arr2', 5)
  + seg(6, 46.6, 40, 50, 'arr', 0.5) + seg(6, 86.6, 40, 90, 'arr', 0.5)
  + line(40, 50, 150, 81, 'fline') + line(40, 90, 150, 81, 'fline')
  + line(150, 81, 190, 92.3, 'fline') + line(150, 81, 190, 77.7, 'fline')
  + seg(190, 92.3, 240, 78.5, 'arr2', 0.7) + seg(190, 77.7, 240, 64, 'arr2', 0.7)
  + arrow(150, 70, 150, 81, 'arr2', 4) + dot(150, 70, 2.2, 'pt')
  + text(40, 24, 'objective', 'lbs', 'middle') + text(190, 38, 'eyepiece', 'lbs', 'middle')
  + text(4, 12, 'from a distant object', 'lbs')
  + dim(40, 118, 150, 118) + text(95, 130, 'fo', 'tx', 'middle') + dim(150, 118, 190, 118) + text(170, 130, 'fe', 'tx', 'middle'),
  'Astronomical telescope in normal adjustment: parallel rays enter, parallel rays leave'),
  r`normal adjustment: the intermediate image sits at the common focus, the tube length is $f_o+f_e$ and $M=\dfrac{f_o}{f_e}$`)
