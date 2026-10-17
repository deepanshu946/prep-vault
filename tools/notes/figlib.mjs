// Small SVG toolkit for the cheat-sheet figures. Every helper returns an SVG fragment (a string); wrap fragments with svg() and fig().
// Classes (styled in blocks.mjs EXTRA_CSS): ln main line, ln2 second colour, thin, dash, arr/ahd red arrow, arr2/ahd2 theme arrow, pt filled dot, fl soft fill,
// wall solid ink, lb plain label, lbs small grey label, lbb bold label, tx italic (variable-like) label. Labels are plain text: never put $..$ maths in SVG <text>.
const n1 = (v) => Math.round(v * 10) / 10

/** Polyline path from points. */
export const pts = (p, close = false) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join('') + (close ? 'Z' : '')
/** Path of y=f(x) sampled over x0..x1. */
export const fx = (f, x0, x1, n = 90) => pts(Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return [x, f(x)] }))
/** Parametric path (x(t), y(t)) for t in 0..1. */
export const param = (f, n = 120) => pts(Array.from({ length: n + 1 }, (_, i) => f(i / n)))

export const path = (d, cls = 'ln') => `<path d="${d}" class="${cls}"/>`
export const line = (x1, y1, x2, y2, cls = 'ln') => path(`M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}`, cls)
/** Line with an arrowhead at (x2,y2). kind 'arr' (red) or 'arr2' (theme colour). */
export const arrow = (x1, y1, x2, y2, kind = 'arr', head = 5) => {
  const a = Math.atan2(y2 - y1, x2 - x1), b = 0.42
  const p = [[x2, y2], [x2 - head * Math.cos(a - b), y2 - head * Math.sin(a - b)], [x2 - head * Math.cos(a + b), y2 - head * Math.sin(a + b)]]
  const bx = (p[1][0] + p[2][0]) / 2, by = (p[1][1] + p[2][1]) / 2
  return `${line(x1, y1, bx, by, kind)}<polygon points="${p.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' ')}" class="a${kind === 'arr' ? 'hd' : 'hd2'}"/>`
}
/** Double-headed dimension arrow. */
export const dim = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, 'arr2', 4) + arrow(x2, y2, x1, y1, 'arr2', 4)
export const text = (x, y, s, cls = 'lb', anchor = 'start') => `<text x="${n1(x)}" y="${n1(y)}" class="${cls}" text-anchor="${anchor}">${s}</text>`
export const dot = (x, y, r = 2.4, cls = 'pt') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" class="${cls}"/>`
export const circle = (cx, cy, r, cls = 'ln') => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${r}" class="${cls}"/>`
export const rect = (x, y, w, h, cls = 'fl') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" class="${cls}"/>`
/** Hatched ground or wall: a solid line with short slanted ticks on the far side. dir 'down' | 'left' | 'up'. */
export const ground = (x1, y1, x2, y2, dir = 'down', tick = 4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.floor(L / 4)), ux = (x2 - x1) / L, uy = (y2 - y1) / L
  const nx = dir === 'down' ? -uy : dir === 'up' ? uy : -ux * 0, ny = dir === 'down' ? ux : dir === 'up' ? -ux : 0
  const sx = dir === 'left' ? -tick : tick * (nx ? nx : 0), sy = dir === 'left' ? tick : tick * (ny ? ny : 0)
  let t = ''
  for (let i = 0; i <= n; i++) { const x = x1 + ux * (L * i) / n, y = y1 + uy * (L * i) / n; t += `M${n1(x)} ${n1(y)}l${n1(sx || 0)} ${n1(sy || 0)}` }
  return line(x1, y1, x2, y2, 'wall') + path(t, 'thin')
}
/** Horizontal spring from (x1,y) to (x2,y): lead wires, then a zig-zag of `coils` turns. */
export const spring = (x1, y, x2, coils = 7, amp = 5) => {
  const lead = 4, a = x1 + lead, b = x2 - lead, p = [[x1, y], [a, y]]
  for (let i = 0; i < coils * 2; i++) p.push([a + ((b - a) * (i + 0.5)) / (coils * 2), y + (i % 2 ? amp : -amp)])
  p.push([b, y], [x2, y])
  return path(pts(p), 'ln')
}
/** Vertical spring from (x,y1) down to (x,y2). */
export const vspring = (x, y1, y2, coils = 7, amp = 5) => {
  const lead = 4, a = y1 + lead, b = y2 - lead, p = [[x, y1], [x, a]]
  for (let i = 0; i < coils * 2; i++) p.push([x + (i % 2 ? amp : -amp), a + ((b - a) * (i + 0.5)) / (coils * 2)])
  p.push([x, b], [x, y2])
  return path(pts(p), 'ln')
}
export const svg = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`
/** A figure card: the svg and a caption (the caption may hold $..$ maths). */
export const fig = (s, cap = '') => `<div class="fig">${s}${cap ? `<div class="cap">${cap}</div>` : ''}</div>`

/** A filled arrowhead at (x,y) pointing along angle `ang` (radians, screen coordinates). */
export const arrowhead = (x, y, ang, kind = 'ahd2', size = 4.2) => {
  const b = 0.45, p = [[x, y], [x - size * Math.cos(ang - b), y - size * Math.sin(ang - b)], [x - size * Math.cos(ang + b), y - size * Math.sin(ang + b)]]
  return `<polygon points="${p.map(([a, c]) => `${n1(a)},${n1(c)}`).join(' ')}" class="${kind}"/>`
}
/** Electric field lines of point charges [{x,y,q}], traced numerically from `seeds` ([x,y] or [x,y,-1] to trace backwards from a negative charge).
 *  Lines stop at the box edge or on a charge of the opposite sign; each gets an arrowhead along E near its middle. */
export function fieldLines(charges, seeds, box, { step = 1.5, max = 1400, stop = 3.4 } = {}) {
  const E = (x, y) => { let ex = 0, ey = 0; for (const c of charges) { const dx = x - c.x, dy = y - c.y, r3 = Math.pow(dx * dx + dy * dy, 1.5) + 1e-9; ex += (c.q * dx) / r3; ey += (c.q * dy) / r3 } return [ex, ey] }
  let out = ''
  for (const [sx, sy, dir = 1] of seeds) {
    let x = sx, y = sy
    const p = [[x, y]]
    for (let i = 0; i < max; i++) {
      const [ex, ey] = E(x, y), m = Math.hypot(ex, ey) || 1
      x += (dir * step * ex) / m; y += (dir * step * ey) / m
      p.push([x, y])
      if (x < box.x0 || x > box.x1 || y < box.y0 || y > box.y1) break
      if (charges.some((c) => c.q * dir < 0 && Math.hypot(x - c.x, y - c.y) < stop)) break
    }
    out += path(pts(p), 'fline')
    if (p.length > 8) {
      const k = Math.floor(p.length / 2), [a, b] = [p[k - 1], p[k]], ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + (dir < 0 ? Math.PI : 0)
      out += arrowhead(p[k][0], p[k][1], ang)
    }
  }
  return out
}
/** n seeds on a small circle around (cx,cy), starting at angle a0. */
export const ring = (cx, cy, n, r = 3.6, a0 = 0) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(a0 + (2 * Math.PI * i) / n), cy + r * Math.sin(a0 + (2 * Math.PI * i) / n)])
