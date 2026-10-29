// JEE Main Chemistry, Haloalkanes and Haloarenes (substitution and elimination): figures for the cheat sheet. Each export is a ready-to-embed figure (svg + caption).
// Widths: names ending _s are 120 wide (drawn 58 mm), _w are 520 wide (drawn 180 mm), the rest 250 wide. Labels are plain SVG text, no $ maths.
import { arrow, arrowhead, circle, dot, fig, line, path, pts, svg, text } from '../../figlib.mjs'

const r = String.raw
const n1 = (v) => Math.round(v * 10) / 10

// ---- helpers (copied from chem-bonding-extra: wedge and dashed bonds, atom circles)
const atomC = (x, y, s) => circle(x, y, 6.2, 'fl') + text(x, y + 2.8, s, 'lbs', 'middle')
const wedge = (x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  const sx = x1 + ux * 3, sy = y1 + uy * 3, ex = x2 - ux * 6.2, ey = y2 - uy * 6.2
  return `<polygon points="${n1(sx)},${n1(sy)} ${n1(ex + nx * 3.4)},${n1(ey + ny * 3.4)} ${n1(ex - nx * 3.4)},${n1(ey - ny * 3.4)}" class="ahd2"/>`
}
const dashed = (x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux
  let s = ''
  for (let k = 0; k < 6; k++) {
    const t = 3 + ((L - 9.2) * k) / 5, w = 0.5 + k * 0.55, px = x1 + ux * t, py = y1 + uy * t
    s += line(px - nx * w, py - ny * w, px + nx * w, py + ny * w, 'fline')
  }
  return s
}
// bond from (x1,y1) to an atom at (x2,y2) with a given bond style: 's' solid, 'w' wedge, 'd' dashed
const bond = (k, x1, y1, x2, y2, label) => {
  const body = k === 'w' ? wedge(x1, y1, x2, y2) : k === 'd' ? dashed(x1, y1, x2, y2) : line(x1, y1, x2, y2, 'ln')
  return body + atomC(x2, y2, label)
}
// Catmull-Rom spline through nodes [[x,y]...], n samples per segment (cubic interpolation)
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
// cosine-eased segments between nodes: flat at every node (exact maxima and minima), smooth between
const eased = (P, n = 24) => {
  const out = []
  for (let i = 0; i < P.length - 1; i++) {
    const [x0, y0] = P[i], [x1, y1] = P[i + 1]
    for (let k = 0; k < n; k++) {
      const t = k / n, e = (1 - Math.cos(Math.PI * t)) / 2
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * e])
    }
  }
  out.push(P[P.length - 1])
  return out
}

// 1. SN2 in three stages: backside attack, transition state, inversion
export const sn2ts_w = (() => {
  // stage 1: carbon at (75,62), H umbrella up-right (solid, wedge, dashed), Br right, HO⁻ coming in from the left
  const c1x = 75, c1y = 62
  const s1 = circle(c1x, c1y, 6.2, 'fl') + text(c1x, c1y + 2.8, 'C', 'lbs', 'middle')
    + bond('s', c1x, c1y, c1x - 16, c1y - 22, 'H')
    + bond('w', c1x, c1y, c1x + 6, c1y - 28, 'H')
    + bond('d', c1x, c1y, c1x + 24, c1y - 18, 'H')
    + bond('s', c1x, c1y, c1x + 52, c1y + 2, 'Br')
    + text(8, c1y + 4, 'HO⁻', 'lbb') + arrow(32, c1y, c1x - 9, c1y, 'arr', 5)

  // stage 2: planar H's (three short lines), HO and Br on one line with dotted bonds, inside brackets
  const c2x = 260, c2y = 62
  const s2 = circle(c2x, c2y, 6.2, 'fl') + text(c2x, c2y + 2.8, 'C', 'lbs', 'middle')
    + line(c2x, c2y, c2x, c2y - 22, 'ln') + line(c2x, c2y, c2x - 18, c2y + 13, 'ln') + line(c2x, c2y, c2x + 18, c2y + 13, 'ln')
    + dashed(c2x - 8, c2y, c2x - 36, c2y) + dashed(c2x + 8, c2y, c2x + 36, c2y)
    + text(c2x - 52, c2y + 4, 'HO', 'lbb', 'middle') + text(c2x + 52, c2y + 4, 'Br', 'lbb', 'middle')
    + text(c2x - 52, c2y - 12, 'δ−', 'lbs', 'middle') + text(c2x + 52, c2y - 12, 'δ−', 'lbs', 'middle')
    + path(pts([[c2x - 66, c2y - 30], [c2x - 72, c2y - 30], [c2x - 72, c2y + 26], [c2x - 66, c2y + 26]]), 'ln')
    + path(pts([[c2x + 66, c2y - 30], [c2x + 72, c2y - 30], [c2x + 72, c2y + 26], [c2x + 66, c2y + 26]]), 'ln')
    + text(c2x + 78, c2y - 26, '‡', 'lb')
    + text(c2x, 110, '[HO···C···Br]‡ (δ− on both ends)', 'lb', 'middle')

  // stage 3: inverted carbon, HO on the left, Br⁻ leaving to the right, H umbrella now on the right
  const c3x = 438, c3y = 62
  const s3 = circle(c3x, c3y, 6.2, 'fl') + text(c3x, c3y + 2.8, 'C', 'lbs', 'middle')
    + bond('s', c3x, c3y, c3x - 40, c3y, 'HO')
    + bond('w', c3x, c3y, c3x + 6, c3y - 28, 'H')
    + bond('d', c3x, c3y, c3x + 24, c3y - 18, 'H')
    + bond('d', c3x, c3y, c3x + 52, c3y + 2, 'Br⁻')

  // stage titles and the join arrows
  const body = text(75, 12, 'backside attack', 'lbb', 'middle') + s1
    + text(260, 12, 'transition state', 'lbb', 'middle') + s2
    + text(438, 12, 'inversion of configuration', 'lbb', 'middle') + s3
    + arrow(150, c1y, 178, c1y, 'arr2', 5) + arrow(340, c1y, 368, c1y, 'arr2', 5)
  return fig(svg(520, 120, body, 'SN2 reaction in three stages: backside attack, transition state and inversion of configuration'),
    r`SN2 is one step, rate $=k[\mathrm{RX}][\mathrm{Nu}]$; the configuration is inverted (Walden inversion)`)
})()

// 2. Energy profiles: SN1 (two steps, intermediate) against SN2 (one transition state)
export const profiles_w = (() => {
  // one panel: axes at (ox+14, 110) and a curve through nodes (absolute x inside the panel), cosine segments
  const panel = (ox, title, nodes, labels) => {
    const P = nodes.map(([x, y]) => [x + ox, y])
    let s = arrow(ox + 14, 110, ox + 14, 20, 'arr2', 4) + arrow(ox + 14, 110, ox + 244, 110, 'arr2', 4)
      + path(pts(eased(P)), 'ln')
      + text(ox + 125, 9, title, 'lbb', 'middle') + text(ox + 18, 18, 'energy', 'lbs')
      + text(ox + 130, 122, 'reaction progress', 'lbs', 'middle')
    for (const [x, y, t, anchor, cls] of labels) s += text(ox + x, y, t, cls || 'lb', anchor || 'middle')
    return s
  }
  const sn1 = panel(0, 'SN1 (two steps)', [[20, 78], [50, 78], [85, 34], [125, 64], [160, 50], [200, 86], [230, 92], [240, 92]], [
    [85, 26, 'TS1 (rate-determining)', 'lb'],
    [125, 92, 'carbocation R⁺', 'lb'], [125, 101, 'intermediate', 'lb'],
    [160, 42, 'TS2', 'lb'],
    [36, 92, 'reactants', 'start', 'lbs'], [226, 106, 'products', 'middle', 'lbs'],
  ])
  const sn2 = panel(270, 'SN2 (one step)', [[20, 78], [40, 78], [75, 60], [110, 32], [145, 60], [180, 88], [200, 92], [230, 92]], [
    [110, 24, 'transition state', 'lb'],
    [36, 92, 'reactants', 'start', 'lbs'], [210, 106, 'products', 'middle', 'lbs'],
  ])
  return fig(svg(520, 125, sn1 + sn2, 'Energy profiles: SN1 with two transition states and a carbocation intermediate; SN2 with one transition state'),
    'SN1 has an intermediate and two transition states; SN2 has a single transition state')
})()

// 3. E2 Newman projection along the C–C bond: front Br anti-periplanar to back H
export const e2newman_s = (() => {
  const cx = 60, cy = 58, R = 28
  const front = (a, label) => { const x = cx + 16 * Math.cos(a), y = cy - 16 * Math.sin(a); return line(cx, cy, x, y, 'ln') + atomC(x, y, label) }
  const back = (a, label) => {
    const rad = (a * Math.PI) / 180, x1 = cx + R * Math.cos(rad), y1 = cy - R * Math.sin(rad)
    const x2 = cx + 42 * Math.cos(rad), y2 = cy - 42 * Math.sin(rad)
    return line(x1, y1, x2, y2, 'ln') + atomC(x2, y2, label)
  }
  const d = (deg) => (deg * Math.PI) / 180
  const body = circle(cx, cy, R, 'ln') + dot(cx, cy, 2.4, 'pt')
    + front(d(90), 'Br') + front(d(210), 'H') + front(d(330), 'H')
    + back(270, 'H') + back(30, 'R') + back(150, 'R')
    + `<path d="M${cx} 50V92" class="ln" style="stroke-dasharray:2 2"/>` + arrowhead(cx, 49, -Math.PI / 2, 'ahd2', 4) + arrowhead(cx, 93, Math.PI / 2, 'ahd2', 4)
    + text(cx, 9, '180°: H and Br', 'lbb', 'middle') + text(cx, 19, 'anti-periplanar', 'lbb', 'middle')
    + arrow(84, 114, 67, 102, 'arr', 5) + text(90, 118, 'B:⁻', 'lb')
  return fig(svg(120, 125, body, 'Newman projection for E2: front Br and back H anti-periplanar, base removing the H'),
    'E2 needs the leaving group and the β-hydrogen anti-periplanar')
})()
