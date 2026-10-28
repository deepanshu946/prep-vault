// JEE Main Chemistry, Coordination Compounds: hand-built figures for the cheat sheet (crystal-field splitting, spin states,
// geometrical isomers, back-donation in M-CO, spectrochemical series, colour wheel). Each export is a ready-to-embed figure.
// Helpers (wedge, dashed bond) are copied from chem-bonding-extra.mjs, which does not export them.
import { arrow, arrowhead, circle, dim, dot, fig, line, path, rect, svg, text } from '../../figlib.mjs'

const r = String.raw
const n1 = (v) => Math.round(v * 10) / 10
const ell = (cx, cy, rx, ry, rot, cls = 'fl') => `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${rx}" ry="${ry}" transform="rotate(${n1(rot)} ${n1(cx)} ${n1(cy)})" class="${cls}"/>`

// wedge toward the viewer: narrow at (x1,y1) on the centre atom, wide at the far atom's edge (far radius rEnd)
const wedge = (x1, y1, x2, y2, rEnd) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  const sx = x1 + ux * 3, sy = y1 + uy * 3, ex = x2 - ux * rEnd, ey = y2 - uy * rEnd
  return `<polygon points="${n1(sx)},${n1(sy)} ${n1(ex + nx * 3.4)},${n1(ey + ny * 3.4)} ${n1(ex - nx * 3.4)},${n1(ey - ny * 3.4)}" class="ahd2"/>`
}
// dashed bond away from the viewer: short strokes that grow toward the far atom
const dashed = (x1, y1, x2, y2, rStart, rEnd) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  let s = ''
  for (let k = 0; k < 6; k++) {
    const t = rStart + ((L - rStart - rEnd) * k) / 5, w = 0.5 + k * 0.55, px = x1 + ux * t, py = y1 + uy * t
    s += line(px - nx * w, py - ny * w, px + nx * w, py + ny * w, 'fline')
  }
  return s
}

// 1. Crystal-field splitting, to scale: octahedral gap = 62 px = 1.0 Δ0; tetrahedral gap = 0.44 of that (27 px)
export const splitting = (() => {
  const G = 62, GT = 0.44 * G, B = 72
  const seg = (n) => (n === 2 ? [[56, 70], [86, 100]] : [[56, 67], [73, 84], [90, 101]])
  const levels = (ox, y, n) => seg(n).map(([a, b]) => line(ox + a, y, ox + b, y, 'ln')).join('')
  const panel = (ox, oct) => {
    let s = text(ox + 61, 12, oct ? 'octahedral' : 'tetrahedral', 'lbb', 'middle') + line(ox + 2, B, ox + 40, B, 'dash')
    if (oct) s += text(ox + 2, 52, 'free ion', 'lbs') + text(ox + 2, 61, '(spherical field)', 'lbs') + arrow(ox + 40, B, ox + 54, B, 'arr2', 4)
    const up = oct ? B - 0.6 * G : B - 0.4 * GT   // e_g (oct) or t2 (tet), upper set
    const lo = oct ? B + 0.4 * G : B + 0.6 * GT   // t2g (oct) or e (tet), lower set
    s += levels(ox, up, oct ? 2 : 3) + levels(ox, lo, oct ? 3 : 2)
    s += text(ox + 52, up + 3.5, oct ? 'e_g' : 't₂', 'lbb', 'end') + text(ox + 52, lo + 3.5, oct ? 't₂g' : 'e', 'lbb', 'end')
    s += text(ox + 78, up - 8, oct ? '+0.6Δ₀' : '+0.4Δt', 'lb', 'middle') + text(ox + 78, lo + 13, oct ? '−0.4Δ₀' : '−0.6Δt', 'lb', 'middle')
    const y1 = up + 2.5, y2 = lo - 2.5
    return s + dim(ox + 106, y1, ox + 106, y2) + text(ox + 110, (y1 + y2) / 2 + 3, oct ? 'Δ₀' : 'Δt', 'lb')
  }
  const body = panel(0, true) + panel(128, false) + text(189, 130, 'Δt = 4/9 Δ₀', 'lb', 'middle')
  return fig(svg(250, 140, body, 'Crystal-field splitting: octahedral and tetrahedral d levels drawn to scale'),
    r`d orbitals split in a ligand field; octahedral $t_{2g}$ lower, $e_g$ higher; tetrahedral is inverted and smaller`)
})()

// 2. d6 in an octahedral field: weak field (high spin, left) and strong field (low spin, right); 520 wide
export const spin_w = (() => {
  const spins = (cx, top, s) => {
    if (s === 'ud') return arrow(cx - 4, top + 17, cx - 4, top + 3, 'arr2', 3) + arrow(cx + 4, top + 3, cx + 4, top + 17, 'arr2', 3)
    if (s === 'u') return arrow(cx, top + 17, cx, top + 3, 'arr2', 3)
    return ''
  }
  const side = (ox, title, t2g, eg, l1, l2) => {
    const C = ox + 130
    let s = text(C, 12, title, 'lbb', 'middle')
    for (let i = 0; i < 3; i++) { const cx = C + [-22, 0, 22][i]; s += rect(cx - 10, 62, 20, 20, 'fl') + spins(cx, 62, t2g[i]) }
    for (let i = 0; i < 2; i++) { const cx = C + [-11, 11][i]; s += rect(cx - 10, 28, 20, 20, 'fl') + spins(cx, 28, eg[i]) }
    return s + text(C - 36, 41, 'e_g', 'lbb', 'end') + text(C - 36, 75, 't₂g', 'lbb', 'end') + text(C, 101, l1, 'lb', 'middle') + text(C, 114, l2, 'lb', 'middle')
  }
  const body = side(0, 'weak field ligand (H₂O), Δ₀ < P: high spin', ['ud', 'u', 'u'], ['u', 'u'], '[Fe(H₂O)₆]²⁺', '4 unpaired, paramagnetic, μ = 4.9 BM')
    + side(260, 'strong field ligand (CN⁻), Δ₀ > P: low spin', ['ud', 'ud', 'ud'], ['', ''], '[Fe(CN)₆]⁴⁻', '0 unpaired, diamagnetic')
    + line(260, 6, 260, 122, 'thin')
  return fig(svg(520, 130, body, 'Octahedral d6 spin states: high spin with a weak-field ligand, low spin with a strong-field ligand'),
    r`pairing energy $P$ against $\Delta_0$ decides high or low spin ($d^4$ to $d^7$)`)
})()

// 3. Geometrical isomers in perspective (520 wide): metal at the centre, six sites; front site wedge, back site dashed
export const isomers_w = (() => {
  const site = { t: [0, -32], b: [0, 32], l: [-32, 0], r: [32, 0], f: [-18, 20], k: [18, -20] }
  const CY = 60
  const cell = (cx, lig, name) => {
    let bonds = '', atoms = ''
    for (const [key, [dx, dy]] of Object.entries(site)) {
      const x = cx + dx, y = CY + dy
      if (key === 'k') bonds += dashed(cx, CY, x, y, 9, 7)
      else if (key === 'f') bonds += wedge(cx, CY, x, y, 7)
      else bonds += line(cx, CY, x, y, 'ln')
      atoms += circle(x, y, 7, 'fl') + text(x, y + 2.6, lig[key], 'lbs', 'middle')
    }
    return bonds + atoms + circle(cx, CY, 9, 'fl') + text(cx, CY + 3.5, 'Co', 'lbb', 'middle') + text(cx, 130, name, 'lb', 'middle')
  }
  const body = cell(65, { l: 'Cl', f: 'Cl', t: 'N', b: 'N', r: 'N', k: 'N' }, 'cis-[Co(NH₃)₄Cl₂]⁺')
    + cell(195, { t: 'Cl', b: 'Cl', l: 'N', r: 'N', f: 'N', k: 'N' }, 'trans-[Co(NH₃)₄Cl₂]⁺')
    + cell(325, { l: 'Cl', t: 'Cl', f: 'Cl', b: 'N', r: 'N', k: 'N' }, 'fac-[Co(NH₃)₃Cl₃]')
    + cell(455, { l: 'Cl', r: 'Cl', t: 'Cl', b: 'N', f: 'N', k: 'N' }, 'mer-[Co(NH₃)₃Cl₃]')
  return fig(svg(520, 150, body, 'Geometrical isomers of octahedral complexes: cis and trans, fac and mer'),
    r`geometrical isomerism in octahedral $MA_4B_2$ (cis, trans) and $MA_3B_3$ (fac, mer)`)
})()

// 4. Synergic bonding in M-CO (120 wide): sigma donation from the C lone pair (theme arrow), pi back-donation (red arrow)
export const synergic_s = (() => {
  const body = line(26, 50, 49, 50, 'ln')
    + line(63, 47.5, 91, 47.5, 'ln') + line(63, 50, 91, 50, 'ln') + line(63, 52.5, 91, 52.5, 'ln')
    + ell(55, 36, 4.6, 2.4, 0) + dot(53.4, 36, 1.1, 'pt') + dot(56.6, 36, 1.1, 'pt')
    + circle(16, 50, 10, 'fl') + text(16, 53.5, 'M', 'lbb', 'middle')
    + circle(56, 50, 7, 'fl') + text(56, 53.2, 'C', 'lbb', 'middle')
    + circle(98, 50, 7, 'fl') + text(98, 53.2, 'O', 'lbb', 'middle')
    + `<path d="M51 35.5Q34 14 20 39.5" fill="none" class="arr2"/>` + arrowhead(20, 39.5, Math.atan2(39.5 - 14, 20 - 34), 'ahd2')
    + ell(20, 71, 5, 2.6, -40) + ell(78, 67, 10, 3.2, 0)
    + `<path d="M27 74Q46 86 67 68.5" fill="none" class="arr"/>` + arrowhead(67, 68.5, Math.atan2(68.5 - 86, 67 - 46), 'ahd', 4.2)
    + text(60, 10, 'σ: C → M donation', 'lb', 'middle')
    + text(60, 93, 'π back-donation:', 'lb', 'middle') + text(60, 102, 'M(d) → CO(π*)', 'lb', 'middle')
  return fig(svg(120, 105, body, 'Synergic bonding in a metal carbonyl: sigma donation from C and pi back-donation into CO'),
    r`back-donation strengthens $M$–$C$ and weakens $C$–$O$`)
})()

// 5. Spectrochemical series (250 wide): arrow from weak to strong field, ligands in two staggered rows with ticks
export const spectro = (() => {
  const L = ['I⁻', 'Br⁻', 'SCN⁻', 'Cl⁻', 'F⁻', 'OH⁻', 'C₂O₄²⁻', 'H₂O', 'NH₃', 'en', 'NO₂⁻', 'CN⁻', 'CO']
  const AY = 42
  let body = arrow(8, AY, 242, AY, 'arr2', 6)
  L.forEach((s, i) => {
    const x = 14 + i * 18.5, up = i % 2 === 0
    body += line(x, AY - 5, x, AY + 5, 'thin') + text(x, up ? 32 : 60, s, 'lb', 'middle')
  })
  body += text(2, 75, 'weak field, small Δ₀', 'lbb') + text(248, 75, 'strong field, large Δ₀', 'lbb', 'end')
  return fig(svg(250, 80, body, 'Spectrochemical series: ligands ordered from weak field (I⁻) to strong field (CO)'),
    r`the order of $\Delta_0$ for common ligands, an experimental series`)
})()

// 6. Colour wheel (120 wide): six sectors, opposite pairs joined through the centre; the hub holds the label
export const colourWheel_s = (() => {
  const C = 60, RI = 21, RO = 31, RL = 37
  const names = ['violet', 'blue', 'green', 'yellow', 'orange', 'red']
  const mids = [-90, -30, 30, 90, 150, 210]   // sector mid-angles (screen degrees, clockwise); opposite sectors are k and k+3
  const P = (rad, deg) => [C + rad * Math.cos((deg * Math.PI) / 180), C + rad * Math.sin((deg * Math.PI) / 180)]
  let body = ''
  mids.forEach((m, k) => {
    const [x0, y0] = P(RO, m - 30), [x1, y1] = P(RO, m + 30), [x2, y2] = P(RI, m + 30), [x3, y3] = P(RI, m - 30)
    body += path(`M${n1(x0)} ${n1(y0)}A${RO} ${RO} 0 0 1 ${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}A${RI} ${RI} 0 0 0 ${n1(x3)} ${n1(y3)}Z`, k % 2 === 0 ? 'fl' : 'thin')
  })
  for (const m of [-90, -30, 30]) {
    for (const a of [m, m + 180]) {
      const [x1, y1] = P(RI + 1, a), [x2, y2] = P(RO + 2, a)
      body += dim(x1, y1, x2, y2)
    }
  }
  body += circle(C, C, RI, 'fl') + text(C, C - 7, 'absorbed', 'lbs', 'middle') + text(C, C + 3, '↔', 'lbs', 'middle') + text(C, C + 12, 'observed', 'lbs', 'middle')
  names.forEach((nm, k) => {
    const m = mids[k], cos = Math.cos((m * Math.PI) / 180), sin = Math.sin((m * Math.PI) / 180)
    const x = C + RL * cos, y = C + RL * sin
    const anc = cos > 0.3 ? 'start' : cos < -0.3 ? 'end' : 'middle'
    const yb = sin < -0.9 ? y - 3 : sin > 0.9 ? y + 6 : y + 2.5
    body += text(x, yb, nm, 'lbs', anc)
  })
  return fig(svg(120, 120, body, 'Colour wheel: six colours around a ring with opposite pairs joined through the centre'),
    r`a complex appears as the complement of the colour it absorbs`)
})()
