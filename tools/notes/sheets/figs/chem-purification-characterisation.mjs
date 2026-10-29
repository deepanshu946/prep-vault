// JEE Main Chemistry, Purification and characterisation: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), _w are 520 wide (drawn 180 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, dim, fig, line, path, pts, rect, svg, text } from '../../figlib.mjs'

const r = String.raw

// glass helpers: a round-bottom flask (body centre cx,cy, radius R, neck half-width 5, open top at yTop)
const flaskPath = (cx, cy, R, yTop) => {
  const ys = cy - Math.sqrt(R * R - 25)
  return path(`M${cx - 5} ${yTop}V${ys.toFixed(1)}A${R} ${R} 0 1 0 ${cx + 5} ${ys.toFixed(1)}V${yTop}`, 'ln')
}
// liquid surface at height y inside a circle (cx,cy,R), the bottom of the disc filled
const liq = (cx, cy, R, y) => {
  const hw = Math.sqrt(R * R - (y - cy) ** 2), large = y < cy ? 1 : 0
  return path(`M${(cx - hw).toFixed(1)} ${y}H${(cx + hw).toFixed(1)}A${R} ${R} 0 ${large} 1 ${(cx - hw).toFixed(1)} ${y}Z`, 'fl')
}
// a flame (teardrop) with base at y0 and tip above it
const flame = (cx, y0) => path(`M${cx} ${y0}C${cx - 5} ${y0 - 5} ${cx - 4} ${y0 - 8} ${cx} ${y0 - 9}C${cx + 4} ${y0 - 8} ${cx + 5} ${y0 - 5} ${cx} ${y0}Z`, 'ln2')

// 1. TLC plate after development: origin line, two developed spots, solvent front, Rf = a / b
export const tlc_s = (() => {
  const X0 = 26, X1 = 60, Y0 = 100, YF = 20, H = Y0 - YF           // base y, solvent front y, height
  const yA = Y0 - 0.4 * H, yB = Y0 - 0.75 * H                       // developed spots
  const spot = (cx, cy) => `<ellipse cx="${cx}" cy="${cy}" rx="4.2" ry="2.8" class="pt"/>`
  const body = rect(X0, 12, X1 - X0, 96, 'fl')
    + line(X0, Y0, X1, Y0, 'dash') + line(X0, YF, X1, YF, 'dash')
    + spot(34, yA) + spot(46, yB)
    + text(40, yA + 3, 'A', 'lbb') + text(52, yB + 3, 'B', 'lbb')
    + text(66, Y0 + 3, 'origin', 'lb') + text(66, YF + 3, 'solvent front', 'lbs')
    + dim(20, Y0, 20, yA) + text(17, (Y0 + yA) / 2 + 3, 'a', 'tx', 'end')
    + dim(14, Y0, 14, YF) + text(11, (Y0 + YF) / 2 + 3, 'b', 'tx', 'end')
    + text(60, 128, 'Rf = a / b, 0 < Rf < 1', 'lb', 'middle')
  return fig(svg(120, 135, body, 'TLC plate with origin line, two developed spots and the solvent front'),
    'Rf is the ratio of the distances moved by the substance and by the solvent front; the less polar compound runs further on silica')
})()

// 2. Steam distillation: steam generator, bent delivery tube, organic mixture flask, bent tube to a Liebig condenser, receiver
export const steam = (() => {
  const body = ''
    // steam generator (left): flask, stopper, safety tube, water, burner
    + flaskPath(26, 92, 15, 44) + rect(18, 48, 16, 6, 'fl') + liq(26, 92, 15, 84)
    + line(22, 20, 22, 86, 'ln') + line(26, 20, 26, 86, 'ln') + text(24, 14, 'safety tube', 'lbs', 'middle')
    + rect(20, 118, 12, 6, 'fl') + flame(26, 118)
    + text(2, 132, 'steam generator', 'lbs')
    // delivery tube: steam from the generator into the organic mixture
    + path('M29 48V36H84V97', 'ln') + text(52, 32, 'steam', 'lbs', 'middle')
    // middle flask: organic mixture, small burner
    + flaskPath(86, 92, 15, 44) + rect(78, 48, 16, 6, 'fl') + liq(86, 92, 15, 84)
    + rect(80, 118, 12, 6, 'fl') + flame(86, 118)
    + text(72, 132, 'organic mixture', 'lbs')
    // bent tube from the flask to the condenser, slanted Liebig condenser (A top, B bottom)
    + path('M89 48V28H112', 'ln')
    + line(109.7, 33.5, 157.7, 53.5, 'ln') + line(114.3, 22.5, 162.3, 42.5, 'ln')
    + line(109.7, 33.5, 114.3, 22.5, 'ln') + line(157.7, 53.5, 162.3, 42.5, 'ln')
    + line(112, 28, 167.4, 51.1, 'ln')
    + arrow(124, 22, 131, 10, 'arr2', 4) + text(136, 9, 'water out', 'lbs')
    + arrow(144, 76, 150, 56, 'arr2', 4) + text(140, 80, 'water in', 'lbs', 'end')
    // delivery from the condenser into the receiver
    + path('M167.4 51.1H180V60', 'ln')
    // receiver: conical flask holding two layers
    + path('M175 60V70L164 108H196L185 70V60', 'ln')
    + path('M170.95 84H189.05L191.95 94H168.05Z', 'fl')
    + path('M168.05 94H191.95L196 108H164Z', 'thin')
    + text(198, 88, 'organic', 'lbs') + text(198, 97, 'liquid', 'lbs') + text(200, 106, 'water', 'lbs')
  return fig(svg(250, 135, body, 'Steam distillation: steam generator, organic mixture flask, Liebig condenser and receiver with two layers'),
    'the mixture boils below 373 K because p(organic) + p(water) = atmospheric pressure')
})()

// 3. Fractional distillation: flask, fractionating column with plates, thermometer, side arm, condenser, receiver
export const fractional_s = (() => {
  const cx = 60, cy = 122, R = 12
  const yn = cy - Math.sqrt(R * R - 64)                              // flask neck (x 52..68) meets the column walls
  const plates = [60, 72, 84, 96].map((y) => line(52, y, 55, y, 'thin') + line(65, y, 68, y, 'thin')).join('')
  const body = line(52, 40, 52, yn, 'ln') + line(68, 40, 68, yn, 'ln')
    + path(`M52 ${yn.toFixed(1)}A${R} ${R} 0 1 0 68 ${yn.toFixed(1)}`, 'ln')
    + plates
    + rect(50, 37, 20, 4, 'fl') + rect(58, 10, 4, 27, 'fl') + text(66, 16, 'thermometer', 'lbs')
    + path('M68 48H76', 'ln')
    + line(76, 48, 100, 74, 'ln') + line(72.7, 51, 96.7, 77, 'ln') + line(79.3, 45, 103.3, 71, 'ln')
    + line(72.7, 51, 79.3, 45, 'ln') + line(96.7, 77, 103.3, 71, 'ln')
    + line(100, 74, 104.7, 79, 'ln')
    + path('M104.7 79V92', 'ln')
    + path('M99.7 92V100L92.5 124H116.9L109.7 100V92', 'ln')
    + flame(60, 146) + rect(54, 146, 12, 3, 'fl')
    + arrow(57, 100, 57, 64, 'arr2', 4) + arrow(63, 64, 63, 100, 'arr2', 4)
    + text(49, 80, 'vapour', 'lbs', 'end') + text(49, 88, 'rises', 'lbs', 'end')
    + text(70, 90, 'liquid', 'lbs') + text(70, 98, 'falls', 'lbs') + text(70, 106, 'back', 'lbs')
    + text(2, 20, 'lower b.p.', 'lbs') + text(2, 29, 'vapour reaches', 'lbs') + text(2, 38, 'the top', 'lbs')
    + text(0, 102, 'higher b.p.', 'lbs') + text(0, 111, 'condenses first', 'lbs')
  return fig(svg(120, 150, body, 'Fractional distillation column with plates, thermometer, condenser and receiver'),
    'repeated vaporisation-condensation steps enrich the top in the lower-boiling liquid')
})()

// 4. Lassaigne's test flowchart
export const lassaigne_w = (() => {
  const reagent = (y, l1, l2) => rect(300, y, 216, 30, 'fl') + text(308, y + 12, l1, 'lb') + text(308, y + 24, l2, 'lbs')
  const body = rect(6, 60, 90, 30, 'fl') + text(51, 72, 'organic compound', 'lb', 'middle') + text(51, 84, '+ Na metal', 'lbs', 'middle')
    + arrow(96, 75, 136, 75, 'arr2', 5)
    + text(116, 40, 'fuse (red hot),', 'lbs', 'middle') + text(116, 49, 'plunge in water,', 'lbs', 'middle') + text(116, 58, 'boil, filter', 'lbs', 'middle')
    + rect(136, 60, 130, 30, 'fl') + text(201, 72, 'sodium fusion extract', 'lb', 'middle') + text(201, 84, '(NaCN, Na₂S, NaX, NaSCN)', 'lbs', 'middle')
    + arrow(266, 75, 300, 20, 'arr2', 5) + arrow(266, 75, 300, 55, 'arr2', 5)
    + arrow(266, 75, 300, 90, 'arr2', 5) + arrow(266, 75, 300, 125, 'arr2', 5)
    + reagent(5, 'N: FeSO₄ + NaOH, boil, cool, conc. H₂SO₄', '→ Prussian blue Fe₄[Fe(CN)₆]₃')
    + reagent(40, 'S: lead acetate (acetic acid)', '→ black PbS; or sodium nitroprusside → violet')
    + reagent(75, 'N and S together: FeCl₃', '→ blood red [Fe(SCN)]²⁺')
    + reagent(110, 'X: boil with conc. HNO₃, then AgNO₃', '→ AgCl white, AgBr pale yellow, AgI yellow')
  return fig(svg(520, 145, body, "Lassaigne's test: sodium fusion extract tested for N, S and halogen X"),
    'fusion with sodium turns covalent N, S, X into ionic NaCN, Na₂S, NaX')
})()

// 5. Liebig combustion train: O2 inlet, furnace with boat and CuO, CaCl2 U-tube, KOH absorber; formulas below
export const liebig_w = (() => {
  const body = arrow(6, 40, 68, 40, 'arr2', 5) + text(6, 30, 'dry O₂ or air', 'lbs')
    + `<rect x="66" y="12" width="164" height="46" rx="6" class="wall"/>`
    + text(224, 26, 'furnace', 'lbs', 'end')
    + text(111, 26, 'organic compound', 'lbs', 'middle') + text(155, 26, 'CuO', 'lbs', 'middle')
    + rect(70, 32, 192, 16, 'wall')
    + path('M96 35H126L122 45H100Z', 'fl') + rect(140, 35, 30, 10, 'fl')
    + path('M262 32V66Q262 74 270 74H290Q298 74 298 66V32', 'wall') + rect(265, 58, 30, 14, 'fl')
    + rect(298, 32, 28, 16, 'wall')
    + path('M326 32V66Q326 74 334 74H354Q362 74 362 66V32', 'wall') + rect(329, 58, 30, 14, 'fl')
    + text(280, 14, 'anhydrous CaCl₂', 'lbs', 'middle') + text(280, 23, '(absorbs H₂O)', 'lbs', 'middle')
    + text(344, 14, 'KOH solution', 'lbs', 'middle') + text(344, 23, '(absorbs CO₂)', 'lbs', 'middle')
    + text(312, 90, '%H = 2/18 × (mass of H₂O) / (mass of compound) × 100', 'lb', 'middle')
    + text(312, 101, '%C = 12/44 × (mass of CO₂) / (mass of compound) × 100', 'lb', 'middle')
  return fig(svg(520, 105, body, 'Liebig combustion train: furnace with CuO and sample boat, CaCl2 absorber, KOH absorber'),
    'the increase in mass of each absorber gives the mass of water and carbon dioxide')
})()

// 6. Kjeldahl method: digest, liberate NH3, distil into standard acid, with a distillation sketch
export const kjeldahl = (() => {
  const box = (y, h, lines) => rect(4, y, 146, h, 'fl') + lines.map((s, i) => text(10, y + 13 + i * 10, s, 'lbs')).join('')
  const sketch = path('M168 60V78.8A10 10 0 1 0 176 78.8V60', 'ln') + liq(172, 88, 10, 94)
    + path('M172 60V50H188', 'ln')
    + line(188, 50, 220, 70, 'ln') + line(185.6, 53.8, 217.6, 73.8, 'ln') + line(190.4, 46.2, 222.4, 66.2, 'ln')
    + line(185.6, 53.8, 190.4, 46.2, 'ln') + line(217.6, 73.8, 222.4, 66.2, 'ln')
    + path('M220 70H225V84', 'ln')
    + path('M223 84V92L216 108H240L233 92V84', 'ln') + path('M219.5 100H236.5L240 108H216Z', 'fl')
    + text(212, 106, 'standard acid', 'lbs', 'end')
  const body = box(4, 24, ['digest: compound + conc. H₂SO₄', '(+ K₂SO₄, CuSO₄) → (NH₄)₂SO₄'])
    + arrow(77, 28, 77, 38, 'arr2', 4)
    + box(38, 24, ['add excess NaOH, heat:', 'NH₃ released'])
    + arrow(77, 62, 77, 72, 'arr2', 4)
    + box(72, 36, ['NH₃ distilled into known excess', 'of standard H₂SO₄; back-titrate', 'unused acid with NaOH'])
    + sketch
    + text(125, 121, '%N = 1.4 × N × V / m  (V in mL of acid used)', 'lb', 'middle')
  return fig(svg(250, 125, body, 'Kjeldahl method: digestion, ammonia release, distillation into standard acid and back-titration'),
    'not for nitro, azo and ring-nitrogen compounds')
})()
