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
  /** subtopic -> year -> questions (past-paper mode only) */ sy: Record<string, Record<string, number>>
  fig: number; stem: number; sol: number; solN: number; n: number; np: number; marks: number
}
export interface AnalysisDoc {
  /** pyq: counted from the past papers we hold; web: subject tables published by others for an exam whose papers we do not hold */
  mode: 'pyq' | 'web'
  /** web mode: where the numbers were published (we hold no papers of this exam) */
  web?: { source: string; url: string; retrieved: string; confidence: string; note: string; unit: string }
  exam: string; name: string; built: string; coverage: number; sample: boolean; multi: boolean
  /** older years from a published table, kept apart from the paper counts */
  earlier?: AnalysisDoc[]
  /** what named sources say about how hard each year/section was (opinions, not official ratings) */
  difficulty?: { retrieved: string; note: string; claims: DifficultyClaim[] }
  /** papers left out because most of their questions are not sorted by chapter yet */ skipped: { year: number; label: string; n: number }[]
  subjects: Record<string, string>
  tax: Record<string, { name: string; subject: string; subtopics: Record<string, string> }>
  papers: AnalysisPaper[]; chapters: Record<string, AnalysisChapter>
}
export interface AnalysisIndexExam {
  mode: 'pyq' | 'web'; skipped: number; earlier?: { from: number; to: number; years: number }
  exam: string; name: string; papers: number; from: number; to: number; questions: number; coverage: number
  sample: boolean; multi: boolean; subjects: number; chapters: number; top: { key: string; name: string; share: number }[]
}
export interface AnalysisIndex { built: string; exams: AnalysisIndexExam[]; coming: { exam: string; name: string; papers: number; skipped: number; reason: 'few' | 'untagged' | 'none' }[] }

export interface DifficultyClaim { year: number; subject: string; level: number; quote: string; source: string; url: string }
export type Trend = 'rising' | 'steady' | 'falling' | 'few'
export type Tier = 'must' | 'frequent' | 'occasional' | 'rare'
export type Depth = 'recall' | 'applied' | 'multi'

export const TIER_LABEL: Record<Tier, string> = { must: 'Must-do', frequent: 'Frequent', occasional: 'Occasional', rare: 'Rare' }
export const TREND_LABEL: Record<Trend, string> = { rising: 'Rising', steady: 'Steady', falling: 'Falling', few: 'Too few papers' }
export const DEPTH_LABEL: Record<Depth, string> = { recall: 'Recall', applied: 'Applied', multi: 'Multi-step' }
/** A trend needs at least this many distinct years; below it the label is "Too few papers" instead of a guess. */
export const MIN_TREND_YEARS = 4

/** How many of the analysed papers asked this chapter, out of the papers that contain its subject. Only past-paper pages answer; null otherwise. */
export function askedIn(d: AnalysisDoc, key: string): { asked: number; of: number } | null {
  if (d.mode !== 'pyq') return null
  const c = d.chapters[key]
  if (!c) return null
  const of = papersIn(d, key.split('/')[0]).length
  return of ? { asked: Math.min(c.np, of), of } : null
}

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

/** Rectangles filling w x h, one per item, area proportional to value (squarified treemap, Bruls et al.). Items must be sorted largest first. */
export interface Rect { x: number; y: number; w: number; h: number }
export function treemap<T extends { value: number }>(items: T[], w: number, h: number): (T & Rect)[] {
  const total = items.reduce((s, i) => s + i.value, 0)
  if (!total || !items.length) return []
  const scale = (w * h) / total
  const out: (T & Rect)[] = []
  let rest = items.map((i) => ({ it: i, a: i.value * scale })), x = 0, y = 0, W = w, H = h
  const worst = (row: number[], side: number) => { const s = row.reduce((a, b) => a + b, 0); return Math.max((side * side * Math.max(...row)) / (s * s), (s * s) / (side * side * Math.min(...row))) }
  while (rest.length) {
    const side = Math.min(W, H)
    let n = 1
    while (n < rest.length && worst(rest.slice(0, n + 1).map((r) => r.a), side) <= worst(rest.slice(0, n).map((r) => r.a), side)) n++
    const row = rest.slice(0, n), sum = row.reduce((s, r) => s + r.a, 0)
    if (W >= H) { const cw = sum / H; let cy = y; for (const r of row) { const ch = r.a / cw; out.push({ ...r.it, x, y: cy, w: cw, h: ch }); cy += ch } x += cw; W -= cw }
    else { const rh = sum / W; let cx = x; for (const r of row) { const cw = r.a / rh; out.push({ ...r.it, x: cx, y, w: cw, h: rh }); cx += cw } y += rh; H -= rh }
    rest = rest.slice(n)
  }
  return out
}

/** Cumulative share of marks as chapters are added heaviest first, and how many chapters it takes to reach a given share. */
export function pareto(rows: ChapterRow[]) {
  const sorted = [...rows].sort((a, b) => b.share - a.share)
  const total = sorted.reduce((s, r) => s + r.share, 0) || 1
  let acc = 0
  const curve = sorted.map((r) => (acc += r.share / total))
  const at = (p: number) => { const i = curve.findIndex((c) => c >= p - 1e-9); return i < 0 ? sorted.length : i + 1 }
  return { curve, sorted, at }
}

/** The most important subtopics of the whole exam: share of every counted question, with the chapter each belongs to. */
export function topSubtopics(d: AnalysisDoc, limit = 15) {
  const total = Object.values(d.chapters).reduce((s, c) => s + c.n, 0) || 1
  const rows: { chapter: string; chapterName: string; id: string; name: string; n: number; share: number }[] = []
  for (const [k, c] of Object.entries(d.chapters)) {
    const names = d.tax[k]?.subtopics ?? {}
    for (const [id, n] of Object.entries(c.st)) rows.push({ chapter: k, chapterName: d.tax[k]?.name ?? k, id, name: names[id] ?? id.replace(/-/g, ' '), n, share: n / total })
  }
  return rows.sort((a, b) => b.n - a.n).slice(0, limit)
}

/** Subtopic x year question counts for one chapter, most asked subtopics first. */
export function subtopicYears(d: AnalysisDoc, key: string, limit = 12) {
  const c = d.chapters[key], yrs = years(d)
  return subtopicRows(d, key).slice(0, limit).map((s) => ({ ...s, byYear: yrs.map((y) => c.sy?.[s.id]?.[y] ?? 0) }))
}

export const LEVEL_LABEL = ['', 'Easy', 'Easy to moderate', 'Moderate', 'Moderate to difficult', 'Difficult']
export interface DifficultyCell {
  level: number; min: number; max: number; n: number; sources: number
  /** 'agree': one reading or sources within one step. 'dispute': separate sources two or more steps apart. 'varies': one source whose own sessions/papers/slots differ by two or more steps. */
  kind: 'agree' | 'dispute' | 'varies'; claims: DifficultyClaim[]
}
/** Year x section grid of what sources say. The level is the average of the source averages, rounded. Separate sources two or more steps apart are a "dispute"; a single source whose sessions or papers differ is "varies", never a dispute. */
export function difficultyGrid(claims: DifficultyClaim[]) {
  const ys = [...new Set(claims.map((c) => c.year))].sort((a, b) => a - b)
  const cols: string[] = ['overall']
  for (const c of claims) if (!cols.includes(c.subject)) cols.push(c.subject)
  const cells: Record<string, DifficultyCell> = {}
  for (const y of ys) for (const s of cols) {
    const cs = claims.filter((c) => c.year === y && c.subject === s)
    if (!cs.length) continue
    const bySource = new Map<string, number[]>()
    for (const c of cs) bySource.set(c.source, [...(bySource.get(c.source) ?? []), c.level])
    const means = [...bySource.values()].map((l) => l.reduce((a, b) => a + b, 0) / l.length)
    const mean = means.reduce((a, b) => a + b, 0) / means.length
    const lv = cs.map((c) => c.level)
    const kind = bySource.size > 1 && Math.max(...means) - Math.min(...means) >= 2 ? 'dispute' : bySource.size === 1 && Math.max(...lv) - Math.min(...lv) >= 2 ? 'varies' : 'agree'
    cells[`${y}/${s}`] = { level: Math.round(mean), min: Math.min(...lv), max: Math.max(...lv), n: cs.length, sources: bySource.size, kind, claims: cs }
  }
  return { years: ys, cols, cells }
}
