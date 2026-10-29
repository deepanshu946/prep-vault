// JEE Main Chemistry, Periodicity: figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), names ending _w 520 wide (drawn 180 mm), the rest 250 wide (drawn 90 mm). Labels are plain SVG text, no $ maths.
import { arrow, dot, fig, line, path, pts, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
const E = (n) => Array(n).fill('')

// 1. First ionisation enthalpy against atomic number Z (Z = 1..20)
export const ieZigzag = (() => {
  const syms = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ')
  const ie = [1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 787, 1012, 1000, 1251, 1521, 419, 590]
  const noble = [2, 10, 18]
  const X = (z) => 34 + ((z - 1) * 202) / 19, Y = (v) => 128 - (v * 110) / 2400
  let body = arrow(34, 128, 34, 14, 'arr2', 4) + arrow(34, 128, 240, 128, 'arr2', 4)
    + text(38, 10, 'IE₁ (kJ mol⁻¹)', 'lbs')
  for (const v of [0, 500, 1000, 1500, 2000]) body += line(31, Y(v), 34, Y(v), 'thin') + text(29, Y(v) + 3, String(v), 'lbs', 'end')
  body += path(pts(ie.map((v, i) => [X(i + 1), Y(v)])), 'ln')
  for (let z = 1; z <= 20; z++) {
    body += line(X(z), 128, X(z), 131, 'thin') + `<text x="${X(z).toFixed(1)}" y="140" class="lbs" style="font-size:6.6px" text-anchor="middle">${syms[z - 1]}</text>`
    body += dot(X(z), Y(ie[z - 1]), noble.includes(z) ? 3.4 : 1.8, 'pt')
  }
  // exception labels: leader from label to the dip
  body += line(X(5), 95, X(5), 109, 'thin') + text((X(4) + X(5)) / 2, 117, 'Be &gt; B', 'lbr', 'middle')
  body += line(X(8), 71, X(8), 96, 'thin') + text(X(8), 104, 'N &gt; O', 'lbr', 'middle')
  body += line(X(13), 105, X(13), 114, 'thin') + text(X(13), 122, 'Mg &gt; Al', 'lbr', 'middle')
  body += line(X(16), 86, X(16), 102, 'thin') + text(X(16) + 2, 112, 'P &gt; S', 'lbr', 'middle')
  return fig(svg(250, 150, body, 'First ionisation enthalpy against atomic number for elements 1 to 20, with the four exceptions marked'),
    r`IE rises across a period and drops at each new shell; the dips come from filled and half-filled subshells`)
})()

// 2. Outline periodic table by block (520 wide): 18 groups, 7 periods, two f-block rows below
export const ptBlocks_w = (() => {
  const P = [
    ['H', ...E(16), 'He'],
    ['Li', 'Be', ...E(10), 'B', 'C', 'N', 'O', 'F', 'Ne'],
    ['Na', 'Mg', ...E(10), 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'],
    ['K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'],
    ['Rb', 'Sr', 'Y', 'Zr', 'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn', 'Sb', 'Te', 'I', 'Xe'],
    ['Cs', 'Ba', 'La', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg', 'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn'],
    ['Fr', 'Ra', 'Ac', 'Rf', 'Db', 'Sg', 'Bh', 'Hs', 'Mt', 'Ds', 'Rg', 'Cn', 'Nh', 'Fl', 'Mc', 'Lv', 'Ts', 'Og'],
  ]
  const LAN = 'Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' ')
  const ACT = 'Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ')
  const X0 = 34, PX = 25, PY = 21, W = 24, H = 20
  const cx = (g) => X0 + (g - 1) * PX, cy = (p) => 10 + (p - 1) * PY
  // block scheme: s = soft fill, p = outline in ink, d = thin outline, f = soft fill (same as s)
  const cls = (g, sym) => (sym === 'He' || g <= 2 ? 'fl' : g >= 13 ? 'ln' : 'thin')
  let body = ''
  P.forEach((row, pi) => row.forEach((sym, gi) => {
    if (!sym) return
    const g = gi + 1, x = cx(g), y = cy(pi + 1)
    body += rect(x, y, W, H, cls(g, sym)) + text(x + W / 2, y + 13.5, sym, 'lbs', 'middle')
  }))
  P.forEach((_, pi) => { body += text(X0 - 6, cy(pi + 1) + 13.5, String(pi + 1), 'lbs', 'end') })
  // f-block rows: 14 cells each, aligned under groups 3 to 16, with a gap below the main table
  const fRow = (names, y) => names.map((s, i) => rect(cx(3 + i), y, W, H, 'fl') + text(cx(3 + i) + W / 2, y + 13.5, s, 'lbs', 'middle')).join('')
  body += fRow(LAN, 166) + fRow(ACT, 190)
  body += text(cx(17) + 6, 176, '4f lanthanoids', 'lbs') + text(cx(17) + 6, 200, '5f actinoids', 'lbs')
  // legend in the empty top-middle area (rows 1 to 3, groups 3 to 12)
  const item = (x, y, letter, c) => rect(x, y - 9, 11, 10, c) + `<text x="${x + 15}" y="${y + 1}" class="lbb" style="font-size:15px">${letter}</text>` + text(x + 30, y, 'block', 'lbs')
  body += item(186, 42, 's', 'fl') + item(256, 42, 'p', 'ln') + item(186, 64, 'd', 'thin') + item(256, 64, 'f', 'fl')
  // trend arrows: across a period (row 1 gap) and down a group (left of the legend)
  body += arrow(92, 19, 330, 19, 'arr2', 5) + text(92, 29, 'across a period: IE, EN, EGE increase; atomic radius decreases', 'lbs')
  body += arrow(92, 37, 92, 71, 'arr2', 5)
    + text(100, 45, 'down a group:', 'lbs') + text(100, 54, 'radius increases;', 'lbs') + text(100, 63, 'IE, EN decrease', 'lbs')
  return fig(svg(520, 215, body, 'Periodic table drawn by block with the s, p, d and f blocks marked and the main periodic trends'),
    'periodic table by block: IE, EN and EGE rise across a period and fall down a group, radius does the opposite')
})()

// 3. Isoelectronic ions with 10 electrons: ionic radius (120 wide)
export const isoelectronic_s = (() => {
  const ions = [['N³⁻', 171], ['O²⁻', 140], ['F⁻', 136], ['Na⁺', 95], ['Mg²⁺', 65], ['Al³⁺', 50]]
  const base = 95, k = 70 / 171
  let body = line(12, base, 116, base, 'thin') + arrow(12, base, 12, 12, 'arr2', 4)
  ions.forEach(([name, rad], i) => {
    const c = 24.5 + 17.5 * i, h = rad * k
    body += rect(c - 5.5, base - h, 11, h, 'fl') + text(c, base - h - 3, String(rad), 'lb', 'middle') + text(c, 106, name, 'lbs', 'middle')
  })
  return fig(svg(120, 115, body, 'Bar chart of ionic radii of N3-, O2-, F-, Na+, Mg2+ and Al3+, which all have 10 electrons'),
    r`same 10 electrons, more nuclear charge, smaller ion (radius in pm)`)
})()

// 4. Electron gain enthalpy magnitudes, drawn downwards from the zero line (250 wide)
export const egeBars = (() => {
  const bars = [['F', -328, 26], ['Cl', -349, 62], ['Br', -325, 98], ['I', -295, 134], ['O', -141, 186], ['S', -200, 222]]
  const zero = 24, k = 0.1375
  let body = line(10, zero, 240, zero, 'wall') + text(6, 8, 'electron gain enthalpy (kJ mol⁻¹)', 'lbs')
  for (const [sym, v, c] of bars) {
    const h = -v * k
    body += rect(c - 11, zero, 22, h, 'fl') + text(c, 17, sym, 'lb', 'middle')
      + text(c, zero + h + 10, '−' + -v, 'lb', 'middle')
  }
  body += text(150, 84, 'Cl: most negative', 'lbr')
    + text(150, 96, 'F: less negative than Cl', 'lbs') + text(150, 105, '(small size)', 'lbs')
  return fig(svg(250, 112, body, 'Electron gain enthalpy of F, Cl, Br, I, O and S as bars going down from zero'),
    'second-period elements gain electrons less readily than the third-period ones in the same group (F less than Cl, O less than S)')
})()
