// Pure maths for the Analysis tab. Input is public/content/analysis/<exam>.json (counts written by scripts/build-analysis.mjs, never question text).
// Everything here is derived from past papers only: "depth" is a proxy from question style, not a difficulty rating, and "likely next" is an estimate.

export interface AnalysisPaper {
  id: string; year: number; label: string; subject?: string
  n: number; marks: number; real: number; partial: boolean
  duration?: number; negative: Record<string, number>
  subjects: Record<string, number>
  sections: { id: string; name: string; n: number }[]
}
export interface AnalysisChapter {
  /** year -> [questions, marks] */ y: Record<string, [number, number]>
  ty: Record<string, number>; st: Record<string, number>
  fig: number; stem: number; sol: number; solN: number; n: number; np: number; marks: number
}
export interface AnalysisDoc {
  exam: string; name: string; built: string; coverage: number; sample: boolean; multi: boolean; tagged: number
  subjects: Record<string, string>
  tax: Record<string, { name: string; subject: string; subtopics: Record<string, string> }>
  papers: AnalysisPaper[]; chapters: Record<string, AnalysisChapter>
}
export interface AnalysisIndexExam {
  exam: string; name: string; papers: number; from: number; to: number; questions: number; coverage: number
  sample: boolean; multi: boolean; subjects: number; chapters: number; top: { key: string; name: string; share: number }[]
}
export interface AnalysisIndex { built: string; exams: AnalysisIndexExam[]; coming: { exam: string; name: string; papers: number; from: number; to: number; tagged: number }[] }

export type Trend = 'rising' | 'steady' | 'falling' | 'few'
export type Tier = 'must' | 'frequent' | 'occasional' | 'rare'
export type Depth = 'recall' | 'applied' | 'multi'

export const TIER_LABEL: Record<Tier, string> = { must: 'Must-do', frequent: 'Frequent', occasional: 'Occasional', rare: 'Rare' }
export const TREND_LABEL: Record<Trend, string> = { rising: 'Rising', steady: 'Steady', falling: 'Falling', few: 'Too few papers' }
export const DEPTH_LABEL: Record<Depth, string> = { recall: 'Recall', applied: 'Applied', multi: 'Multi-step' }
/** A trend needs at least this many distinct years; below it the label is "Too few papers" instead of a guess. */
export const MIN_TREND_YEARS = 4

export const years = (d: AnalysisDoc) => [...new Set(d.papers.map((p) => p.year))].sort((a, b) => a - b)
export const subjectOf = (key: string) => key.split('/')[0]

/** Papers of one year that contain the subject (CUET has a paper per subject; NEET's single paper contains all three). */
export const papersIn = (d: AnalysisDoc, subject: string, year?: number) => d.papers.filter((p) => (p.subjects[subject] ?? 0) > 0 && (year == null || p.year === year))

/** Marks of every paper that contains the subject in that year: the denominator for a chapter's share. */
const marksIn = (d: AnalysisDoc, subject: string, year: number) => papersIn(d, subject, year).reduce((s, p) => s + p.marks, 0)

export interface ChapterRow {
  key: string; name: string; subject: string; subjectName: string
  /** papers containing the chapter / papers containing its subject */ appear: number; papers: number
  /** questions and marks per paper (average over papers of the subject) */ avgQ: number; avgMarks: number
  /** share of the exam's marks over all analysed years, 0..1 */ share: number
  /** share of marks for each year (null where no paper of the subject that year) */ series: (number | null)[]
  last: number; gap: number; trend: Trend; tier: Tier; depth: Depth; depthScore: number
  /** questions expected in the next paper if the recent pattern holds (an estimate) */ expect: number
}

/** Least-squares slope of y on x. */
export function slope(xs: number[], ys: number[]): number {
  const n = xs.length
  if (n < 2) return 0
  const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n
  let num = 0, den = 0
  for (let i = 0; i < n; i++) { num += (xs[i] - mx) * (ys[i] - my); den += (xs[i] - mx) ** 2 }
  return den === 0 ? 0 : num / den
}

/** Rising / falling when the fitted line moves the share by more than `cut` of its own average across the span; needs MIN_TREND_YEARS years. */
export function trendOf(yrs: number[], series: (number | null)[], cut = 0.35): Trend {
  const pts = yrs.map((y, i) => [y, series[i]] as const).filter((p): p is readonly [number, number] => p[1] != null)
  if (pts.length < MIN_TREND_YEARS) return 'few'
  const mean = pts.reduce((s, p) => s + p[1], 0) / pts.length
  if (mean === 0) return 'steady'
  const move = slope(pts.map((p) => p[0]), pts.map((p) => p[1])) * (pts[pts.length - 1][0] - pts[0][0])
  const rel = move / mean
  return rel > cut ? 'rising' : rel < -cut ? 'falling' : 'steady'
}

/** Tier by how steadily a chapter appears and how heavy it is compared with the other chapters of the same exam (so it works for 6 or 30 papers). */
export function tierOf(appear: number, weightRank: number): Tier {
  if (appear >= 0.8 && weightRank <= 0.25) return 'must'
  if (appear >= 0.5) return 'frequent'
  if (appear >= 0.25) return 'occasional'
  return 'rare'
}

/** Percentile rank 0..1 of each value among all values; ties share the average rank; all-equal input gives 0.5 (no signal). */
export function percentiles(vals: number[]): number[] {
  const n = vals.length
  if (n < 2) return vals.map(() => 0.5)
  const sorted = [...vals].sort((a, b) => a - b)
  if (sorted[0] === sorted[n - 1]) return vals.map(() => 0.5)
  return vals.map((v) => {
    const lo = sorted.findIndex((x) => x === v), hi = n - 1 - [...sorted].reverse().findIndex((x) => x === v)
    return (lo + hi) / 2 / (n - 1)
  })
}

export function chapterRows(d: AnalysisDoc): ChapterRow[] {
  const yrs = years(d)
  const keys = Object.keys(d.chapters)
  const latest = Math.max(...yrs)
  // depth proxy inputs, one value per chapter, ranked against the exam's other chapters
  const style = keys.map((k) => {
    const c = d.chapters[k]
    return { nat: (c.ty.nat ?? 0) / c.n, marksPerQ: c.marks / c.n, stem: c.stem / c.n, fig: c.fig / c.n }
  })
  const pn = percentiles(style.map((s) => s.nat)), pm = percentiles(style.map((s) => s.marksPerQ)), ps = percentiles(style.map((s) => s.stem)), pf = percentiles(style.map((s) => s.fig))
  const raw = keys.map((k) => {
    const c = d.chapters[k], subj = subjectOf(k)
    const sp = papersIn(d, subj)
    const totalMarks = sp.reduce((s, p) => s + p.marks, 0) || 1
    const series = yrs.map((y) => { const den = marksIn(d, subj, y); return den ? (c.y[y]?.[1] ?? 0) / den : null })
    const asked = yrs.filter((y) => c.y[y])
    const last = asked.length ? Math.max(...asked) : 0
    return { k, c, subj, papers: sp.length, series, last, share: c.marks / totalMarks, appear: sp.length ? c.np / sp.length : 0, avgQ: sp.length ? c.n / sp.length : 0, avgMarks: sp.length ? c.marks / sp.length : 0 }
  })
  const rankW = percentiles(raw.map((r) => -r.share)) // 0 = heaviest
  const dscore = keys.map((_, i) => (pn[i] + pm[i] + ps[i] + pf[i]) / 4)
  const dp = percentiles(dscore)
  return raw.map((r, i) => {
    const gap = latest - r.last
    // expected questions next time: questions per paper in each year, recent years weighing more (0.85 per year back)
    let wsum = 0, wtot = 0
    for (const y of yrs) { const np = papersIn(d, r.subj, y).length; if (!np) continue; const w = 0.85 ** (latest - y); wtot += w; wsum += w * ((r.c.y[y]?.[0] ?? 0) / np) }
    const expect = wtot ? wsum / wtot : 0
    return {
      key: r.k, name: d.tax[r.k]?.name ?? r.k, subject: r.subj, subjectName: d.subjects[r.subj] ?? r.subj,
      appear: r.appear, papers: r.papers, avgQ: r.avgQ, avgMarks: r.avgMarks, share: r.share, series: r.series,
      last: r.last, gap, trend: trendOf(yrs, r.series), tier: tierOf(r.appear, rankW[i]),
      depth: dp[i] >= 2 / 3 ? 'multi' : dp[i] >= 1 / 3 ? 'applied' : 'recall', depthScore: dp[i], expect,
    }
  })
}

/** Share of the exam's marks per subject per year (stacked bars). */
export function subjectShares(d: AnalysisDoc): { year: number; parts: { subject: string; share: number }[] }[] {
  return years(d).map((y) => {
    const tot: Record<string, number> = {}
    for (const k of Object.keys(d.chapters)) { const s = subjectOf(k); tot[s] = (tot[s] ?? 0) + (d.chapters[k].y[y]?.[1] ?? 0) }
    const all = Object.values(tot).reduce((a, b) => a + b, 0) || 1
    return { year: y, parts: Object.keys(d.subjects).map((s) => ({ subject: s, share: (tot[s] ?? 0) / all })) }
  })
}

/** Subtopics of one chapter, most asked first, each with its share and whether the taxonomy knows its name. */
export function subtopicRows(d: AnalysisDoc, key: string) {
  const c = d.chapters[key], names = d.tax[key]?.subtopics ?? {}
  const total = Object.values(c.st).reduce((a, b) => a + b, 0) || 1
  return Object.entries(c.st).sort((a, b) => b[1] - a[1]).map(([id, n]) => ({ id, name: names[id] ?? id.replace(/-/g, ' '), n, share: n / total }))
}

/** Breadth: subtopics actually asked / subtopics the taxonomy lists for the chapter. */
export function breadth(d: AnalysisDoc, key: string) {
  const asked = Object.keys(d.chapters[key].st).length, all = Math.max(Object.keys(d.tax[key]?.subtopics ?? {}).length, asked)
  return { asked, all }
}

/** A few plain sentences about the exam; each one is a fact read off the rows, so they never overclaim. */
export function insights(d: AnalysisDoc, rows = chapterRows(d)): string[] {
  const out: string[] = []
  const yrs = years(d)
  const byShare = [...rows].sort((a, b) => b.share - a.share)
  const top = byShare[0]
  if (top) out.push(`${top.name} carries the most marks (${(top.share * 100).toFixed(1)}%) and appears in ${Math.round(top.appear * top.papers)} of ${top.papers} papers.`)
  const must = rows.filter((r) => r.tier === 'must')
  if (must.length) out.push(`${must.length} chapter${must.length > 1 ? 's' : ''} appear${must.length > 1 ? '' : 's'} almost every year and carry real weight: ${must.slice(0, 3).map((r) => r.name).join(', ')}${must.length > 3 ? ` and ${must.length - 3} more` : ''}.`)
  const rising = rows.filter((r) => r.trend === 'rising').sort((a, b) => b.share - a.share)[0]
  const falling = rows.filter((r) => r.trend === 'falling').sort((a, b) => b.share - a.share)[0]
  if (rising) out.push(`${rising.name} is gaining weight over ${yrs[0]}-${yrs[yrs.length - 1]}.`)
  else if (falling) out.push(`${falling.name} is losing weight over ${yrs[0]}-${yrs[yrs.length - 1]}.`)
  return out.slice(0, 3)
}
