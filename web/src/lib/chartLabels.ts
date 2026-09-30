/** Which x-axis labels to draw so they never collide. `labels` has one entry per point ('' = none); at most `max` are kept, spread
 * evenly and always including the first and the last, and a label equal to the one just before it is dropped ("1 Oct", "1 Oct"). */
export function pickLabels(labels: string[], max: number): Set<number> {
  const idx = labels.map((l, i) => (l ? i : -1)).filter((i) => i >= 0)
  let keep = idx
  if (idx.length > max && max >= 2) keep = Array.from({ length: max }, (_, k) => idx[Math.round((k * (idx.length - 1)) / (max - 1))])
  else if (idx.length > max) keep = [idx[idx.length - 1]]
  const out = new Set<number>()
  let prev = ''
  for (const i of [...new Set(keep)]) { if (labels[i] !== prev) { out.add(i); prev = labels[i] } }
  return out
}
