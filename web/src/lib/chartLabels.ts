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

/** Evenly spaced date ticks for a time axis from `t0` to `t1`: `n` of them (at least 2), the first at `t0` and the last at `t1`.
 * The year is added to a label when the span is longer than about ten months. */
export function timeTicks(t0: number, t1: number, n: number) {
  const count = Math.max(2, n), span = t1 - t0, long = span > 300 * 86400000
  return Array.from({ length: count }, (_, k) => {
    const t = t0 + (span * k) / (count - 1)
    return { t, label: new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(long ? { year: '2-digit' } : {}) }) }
  })
}
