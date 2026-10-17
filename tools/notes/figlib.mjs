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
