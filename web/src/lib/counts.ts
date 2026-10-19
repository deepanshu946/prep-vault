/** index.json ships only the counts split by kind (previous-year papers / question bank); the combined counts are their sum, so the app and the
 * prerender script rebuild them instead of downloading the same numbers twice (about 40 KB less on every first visit). Erasable types only:
 * scripts/prerender-lib.mjs imports this file directly with Node. */
type Cell = { n: number; sub: Record<string, number> }
type ByExam = Record<string, Record<string, Cell>>

export function sumCounts(by: Record<string, ByExam> | undefined): ByExam {
  const out: ByExam = {}
  for (const kind of Object.values(by ?? {})) {
    for (const [exam, chapters] of Object.entries(kind)) {
      const into = (out[exam] ??= {})
      for (const [key, c] of Object.entries(chapters)) {
        const cell = (into[key] ??= { n: 0, sub: {} })
        cell.n += c.n
        for (const [s, n] of Object.entries(c.sub)) cell.sub[s] = (cell.sub[s] ?? 0) + n
      }
    }
  }
  return out
}
