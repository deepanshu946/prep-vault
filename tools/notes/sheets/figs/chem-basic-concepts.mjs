// JEE Main Chemistry, Basic Concepts: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, arrowhead, fig, line, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
// subscript inside an SVG text run (baseline-shift keeps the rest of the line in place)
const S = (d) => `<tspan baseline-shift="sub" font-size="6.5">${d}</tspan>`

// 1. Classification of matter (tree)
export const matterTree = (() => {
  const box = (x, y, w, h, title, lines = []) =>
    rect(x, y, w, h, 'fl') + text(x + w / 2, y + 13, title, 'lbb', 'middle')
    + lines.map((s, i) => text(x + w / 2, y + 24 + i * 8, s, 'lb', 'middle')).join('')
  let body = box(85, 4, 80, 18, 'Matter')
    + line(125, 22, 125, 32, 'ln') + line(61, 32, 189, 32, 'ln') + line(61, 32, 61, 40, 'ln') + line(189, 32, 189, 40, 'ln')
    + box(6, 40, 110, 18, 'Pure substances') + box(134, 40, 110, 18, 'Mixtures')
    // left branch: Pure substances -> Elements, Compounds
    + line(14, 58, 14, 128, 'ln') + line(14, 86, 24, 86, 'ln') + line(14, 128, 24, 128, 'ln')
    + box(24, 68, 90, 36, 'Elements', [`Na, Fe, O${S('2')}`])
    + box(24, 110, 90, 36, 'Compounds', [`H${S('2')}O, NaCl, CO${S('2')}`])
    // right branch: Mixtures -> Homogeneous, Heterogeneous
    + line(144, 58, 144, 128, 'ln') + line(144, 86, 154, 86, 'ln') + line(144, 128, 154, 128, 'ln')
    + box(154, 68, 90, 36, 'Homogeneous', ['air, brine, alloys'])
    + box(154, 110, 90, 36, 'Heterogeneous', ['sand + water,', 'oil + water'])
  return fig(svg(250, 150, body, 'Matter divided into pure substances (elements, compounds) and mixtures (homogeneous, heterogeneous)'),
    r`Only a compound can be split into elements by chemical means; a mixture is separated physically`)
})()

// 2. The mole map: n in the centre, outward arrow (centre to outer box) in theme colour, return arrow in red
export const moleMap = (() => {
  let body = rect(60, 4, 130, 20, 'fl') + text(125, 17, 'Gas volume V (L, STP)', 'lbb', 'middle')
    + rect(4, 64, 60, 22, 'fl') + text(34, 78, 'Mass m (g)', 'lbb', 'middle')
    + rect(186, 64, 60, 22, 'fl') + text(216, 78, 'Particles N', 'lbb', 'middle')
    + rect(45, 126, 160, 20, 'fl') + text(125, 140, 'Solution: molarity C (mol/L)', 'lbb', 'middle')
    + rect(97, 64, 56, 22, 'fl') + text(125, 78, 'n (mol)', 'lbb', 'middle')
    // left pair: n to m is x M (upper, outward), m to n is / M (lower, back)
    + arrow(96, 70, 66, 70, 'arr2', 4) + text(80, 64, '× M', 'lb', 'middle')
    + arrow(66, 80, 96, 80, 'arr', 4) + text(80, 92, '÷ M', 'lb', 'middle')
    // right pair: n to N is x NA, N to n is / NA
    + arrow(154, 70, 184, 70, 'arr2', 4) + text(169, 64, `× N${S('A')}`, 'lb', 'middle')
    + arrow(184, 80, 154, 80, 'arr', 4) + text(169, 92, `÷ N${S('A')}`, 'lb', 'middle')
    // top pair: n to V is x 22.4 (left, outward), V to n is / 22.4 (right)
    + arrow(120, 62, 120, 28, 'arr2', 4) + text(116, 48, '× 22.4', 'lb', 'end')
    + arrow(130, 28, 130, 62, 'arr', 4) + text(134, 48, '÷ 22.4', 'lb', 'start')
    // bottom pair: n to C is / V(L) (left, outward), C to n is x V(L)
    + arrow(120, 88, 120, 122, 'arr2', 4) + text(116, 106, '÷ V(L)', 'lb', 'end')
    + arrow(130, 122, 130, 88, 'arr', 4) + text(134, 106, '× V(L)', 'lb', 'start')
  return fig(svg(250, 150, body, 'Mole map: n in the centre linked to mass, particle number, gas volume and molarity'),
    r`$M$ = molar mass in g/mol; 22.4 L/mol at 1 atm and 273 K (22.7 L/mol at 1 bar)`)
})()

// 3. Limiting reagent: n / coefficient table (120 wide), the smallest ratio is the limiting reagent
export const limitingLadder_s = (() => {
  const T = 2// vertical offset that centres the table in the 120-high card
  const rules = [16, 32, 54, 76].map((y) => line(2, y + 0, 104, y, 'thin')).join('')
  // highlight the 0.5 cell (H2, n / coefficient)
  const hl = rect(74, 32, 30, 22, 'fl') + rect(74, 32, 30, 22, 'ln2')
  const cells = [
    text(19, 27, 'reactant', 'lbs', 'middle') + text(44, 27, 'n', 'lbs', 'middle') + text(63, 27, 'coeff', 'lbs', 'middle') + text(89, 27, 'n/coeff', 'lbs', 'middle'),
    text(19, 47, `H${S('2')}`, 'lb', 'middle') + text(44, 47, '1', 'lb', 'middle') + text(63, 47, '2', 'lb', 'middle') + text(89, 47, '0.5', 'lbb', 'middle'),
    text(19, 69, `O${S('2')}`, 'lb', 'middle') + text(44, 69, '1', 'lb', 'middle') + text(63, 69, '1', 'lb', 'middle') + text(89, 69, '1', 'lb', 'middle'),
  ].join('')
  const note = text(52, 102, 'smallest = limiting', 'lbr', 'middle')
    + line(111, 96, 111, 43, 'arr') + arrow(111, 43, 105, 43, 'arr', 5)
  const body = `<g transform="translate(0,${T})">${rules}${hl}${cells}${note}</g>`
  return fig(svg(120, 120, body, 'Limiting reagent table: moles divided by coefficient for H2 and O2'),
    r`divide moles by the coefficient; the smallest ratio runs out first`)
})()
