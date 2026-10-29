// JEE Main Chemistry, Practical Chemistry (cation groups, brown ring test, permanganate titration): figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), _w are 520 wide (drawn 180 mm). Labels are plain SVG text, no $ maths.
import { arrow, arrowhead, dot, fig, line, path, pts, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
const rr = (x, y, w, h, cls = 'fl') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="${cls}"/>`

// 4. Cation group separation: chain of reagent boxes (left), precipitate boxes (right), filtrate arrows down the chain
export const cationFlow_w = (() => {
  // [chain label, precipitate text, box height]
  const rows = [
    ['salt solution', null, 11],
    ['Group 0 (NH₄⁺)', 'Group 0: NH₄⁺, add NaOH and heat → NH₃ (test with Nessler / HCl fumes)', 11],
    ['Group I (dil. HCl)', 'Group I: dil. HCl → PbCl₂ white (Pb²⁺)', 11],
    ['Group II (H₂S, dil. HCl)', 'Group II: H₂S in dil. HCl → CuS black, PbS black, CdS yellow, Bi₂S₃ brown (also As₂S₃ yellow)', 18],
    ['Group III (NH₄Cl, NH₄OH)', 'Group III: NH₄Cl + NH₄OH → Fe(OH)₃ reddish brown, Al(OH)₃ white gelatinous', 11],
    ['Group IV (H₂S, NH₄OH)', 'Group IV: H₂S in NH₄OH → ZnS white, CoS and NiS black, MnS buff/pink', 11],
    ['Group V ((NH₄)₂CO₃)', 'Group V: (NH₄)₂CO₃ + NH₄OH → BaCO₃, SrCO₃, CaCO₃ white', 11],
    ['Group VI (Mg²⁺, Na⁺, K⁺)', 'Group VI: Mg²⁺ (Na₂HPO₄ + NH₄OH → white MgNH₄PO₄) and Na⁺, K⁺ by flame test', 11],
  ]
  const CX = 4, CW = 150, SX = 186, SW = 330, GAP = 7
  let y = 2, body = ''
  rows.forEach(([chain, side, h], i) => {
    const mid = y + h / 2
    body += rr(CX, y, CW, h) + text(CX + CW / 2, mid + 2.8, chain, 'lbs', 'middle')
    if (side) {
      body += arrow(CX + CW + 1, mid, SX - 1, mid, 'arr2', 3)
      body += rr(SX, y, SW, h) + text(SX + 5, mid + 2.8, side, 'lbs')
    }
    if (i < rows.length - 1) {
      const y2 = y + h + GAP
      body += arrow(CX + CW / 2, y + h, CX + CW / 2, y2, 'arr2', 3) + text(CX + CW / 2 + 4, y + h + GAP / 2 + 2.5, 'filtrate', 'lbs')
      y = y2
    }
  })
  return fig(svg(520, 150, body, 'Cation group separation: group reagents in a chain, each with the precipitate it gives'),
    r`each group reagent precipitates a set of cations; the filtrate goes to the next group`)
})()

// 5. Brown ring test: sample under fresh FeSO₄, conc. H₂SO₄ run down the side of the tube, brown ring at the junction
export const brownRing_s = (() => {
  const X0 = 16, X1 = 38, TOP = 8, BOT = 122
  const MX = (X0 + X1) / 2, tube = `M${X0} ${TOP}L${X0} 110Q${X0} ${BOT} ${MX} ${BOT}Q${X1} ${BOT} ${X1} 110L${X1} ${TOP}`
  let body = path(tube, 'wall')
  body += rect(X0 + 1, 30, X1 - X0 - 2, 52, 'fl')                    // upper: sample + FeSO₄ solution
  body += rect(X0 + 1, 82, X1 - X0 - 2, 37, 'fl')                    // lower: dense conc. H₂SO₄
  body += rect(X0 - 1, 77, X1 - X0 + 2, 8, 'fl')                     // brown ring, a thick band at the junction
  body += line(X0 + 1, 82, X1 - 1, 82, 'thin')                        // clear boundary
  body += line(X1 + 2, 33, X1 + 6, 33, 'thin') + text(X1 + 8, 36, 'sample + freshly', 'lbs')
  body += text(X1 + 8, 44, 'prepared FeSO₄', 'lbs')
  body += line(X1 + 2, 96, X1 + 6, 96, 'thin') + text(X1 + 8, 99, 'conc. H₂SO₄', 'lbs') + text(X1 + 8, 107, '(dense, runs down', 'lbs') + text(X1 + 8, 115, 'the side)', 'lbs')
  body += line(X1 + 2, 81, X1 + 6, 74, 'thin') + text(X1 + 8, 70, 'brown ring', 'lbs') + text(X1 + 8, 78, '[Fe(H₂O)₅NO]²⁺', 'lbs')
  return fig(svg(120, 135, body, 'Brown ring test: a layer of sample and FeSO₄ above concentrated sulphuric acid, with a brown ring at the junction'),
    r`brown ring test for nitrate: NO₃⁻ is reduced to NO by Fe²⁺ in conc. H₂SO₄ and forms the brown complex`)
})()

// 6. Permanganate titration: burette above a warm conical flask on a white tile, swirled by hand
export const titration_s = (() => {
  let body = line(8, 4, 8, 146, 'wall') + line(8, 24, 40, 24, 'ln')            // stand and clamp arm
  body += rect(42, 6, 8, 60, 'fl') + line(42, 6, 42, 66, 'ln') + line(50, 6, 50, 66, 'ln')   // burette with KMnO₄
  for (let k = 0; k < 6; k++) body += line(50, 12 + k * 9, 53, 12 + k * 9, 'thin')          // graduations
  body += line(46, 66, 46, 73, 'ln') + dot(46, 78, 1.8)                       // tip and drop
  body += text(58, 26, 'KMnO₄', 'lb') + text(58, 35, '(purple)', 'lbs')
  // conical flask: neck 39-53 at the top, shoulders, body on a white tile
  body += path(pts([[39, 74], [39, 88], [21, 118], [71, 118], [53, 88], [53, 74]], true), 'ln')
  body += path(pts([[30.6, 100], [61.4, 100], [71, 118], [21, 118]], true), 'fl')           // liquid
  body += rect(14, 118, 64, 4, 'fl') + rect(10, 126, 72, 4, 'wall')                    // white tile, then hot plate
  // swirl arrow beside the flask
  body += path('M72 96Q86 104 74 112', 'arr2') + arrowhead(74, 112, Math.atan2(8, -12), 'ahd2', 4)
  body += text(60, 139, 'oxalic acid + dil. H₂SO₄', 'lbs', 'middle') + text(60, 147, 'warmed to 60-70 °C', 'lbs', 'middle')
  return fig(svg(120, 150, body, 'Titration: burette of KMnO₄ above a conical flask of warm oxalic acid on a tile, swirled by hand'),
    r`end point: the first permanent pale pink; KMnO₄ acts as its own indicator`)
})()
