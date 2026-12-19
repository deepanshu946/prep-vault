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
  const of = papersIn(d, chapterSubject(d, key)).length
  return of ? { asked: Math.min(c.np, of), of } : null
}

/** Does `text` match a search? Every word typed must appear somewhere in it, ignoring case and punctuation ("jee main", "neet ug", "gate ec" all work). An empty search matches everything. */
export function examMatches(query: string, text: string): boolean {
  const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const words = norm(query).split(' ').filter(Boolean), hay = ` ${norm(text)} `
  return words.every((w) => hay.includes(w))
}

export const years = (d: AnalysisDoc) => [...new Set(d.papers.map((p) => p.year))].sort((a, b) => a - b)
export const subjectOf = (key: string) => key.split('/')[0]
/** Resolved subject id for a chapter: uses `tax[key].subject` (syllabus section id when mapped) before falling back to the raw key prefix. */
const chapterSubject = (d: AnalysisDoc, key: string) => d.tax[key]?.subject ?? subjectOf(key)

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
    const c = d.chapters[k], subj = chapterSubject(d, k)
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
    for (const k of Object.keys(d.chapters)) { const s = chapterSubject(d, k); tot[s] = (tot[s] ?? 0) + (d.chapters[k].y[y]?.[1] ?? 0) }
    const all = Object.values(tot).reduce((a, b) => a + b, 0) || 1
    return { year: y, parts: Object.keys(d.subjects).map((s) => ({ subject: s, share: (tot[s] ?? 0) / all })) }
  })
}

/** True when every paper holds every subject and any subject's share of the marks moves by at least two points between years. A fixed split (JEE Main is 33/33/33 every year) says nothing, so its chart is left out. */
export function subjectsVary(d: AnalysisDoc, minSpread = 0.02): boolean {
  // a paper that lacks a subject (UPSC's GS and CSAT are separate papers) would read as 0% and fake a swing, so the chart needs every paper to hold every subject
  if (!d.papers.every((pp) => Object.keys(d.subjects).every((s) => (pp.subjects[s] ?? 0) > 0))) return false
  const sh = subjectShares(d)
  return Object.keys(d.subjects).some((s) => {
    const v = sh.map((y) => y.parts.find((p) => p.subject === s)?.share ?? 0)
    return Math.max(...v) - Math.min(...v) >= minSpread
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

/** Heading for a difficulty section id: a known name, else the id with spaces ("part_a" -> "Part A"). */
const SECTION_NAME: Record<string, string> = {
  overall: 'Overall', physics: 'Physics', chemistry: 'Chemistry', biology: 'Biology', botany: 'Botany', zoology: 'Zoology', maths: 'Maths',
  varc: 'VARC', dilr: 'DILR', qa: 'QA', gs: 'GS Paper 1', csat: 'CSAT', gat: 'GAT', gk: 'GK', ca: 'Current affairs / GK', legal: 'Legal reasoning', logical: 'Logical reasoning', quant: 'Quantitative',
  ds: 'Data structures', toc: 'Theory of computation', os: 'Operating systems', dbms: 'DBMS', coa: 'Computer architecture', edc: 'EDC', engg_maths: 'Engg. maths', engg_mechanics: 'Engg. mechanics',
  nat: 'NAT', msq: 'MSQ', mcq: 'MCQ',
}
export const sectionLabel = (id: string) => SECTION_NAME[id] ?? id.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()).replace(/ ([a-c])$/, (_, l) => ` ${l.toUpperCase()}`)

export interface Insight {
  kind: 'concentration' | 'mustdo' | 'rising' | 'falling' | 'hotspot' | 'latest' | 'volatile' | 'overdue' | 'difficulty' | 'balance' | 'tail'
  /** the headline number or word, shown large */ figure: string
  title: string; body: string
  tone: 'info' | 'ok' | 'bad' | 'warn'
  /** chapters the card talks about, so the page can link them */ links: { key: string; name: string }[]
}
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0)
const p1 = (x: number) => `${(x * 100).toFixed(1)}%`
const p0 = (x: number) => `${Math.round(x * 100)}%`
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)
/** First `k` names, then "and N more" when there are more. */
const names = (xs: string[], k = 3) => (xs.length > k ? `${xs.slice(0, k).join(', ')} and ${xs.length - k} more` : list(xs))
const plural = (noun: string, n: number) => (n === 1 ? noun : `${noun}s`)
/** Average of the earlier half and of the later half of a series (nulls dropped); needs at least 4 points. */
function halves(series: (number | null)[]): { early: number; late: number } | null {
  const v = series.filter((x): x is number => x != null)
  if (v.length < 4) return null
  const h = Math.floor(v.length / 2)
  return { early: mean(v.slice(0, h)), late: mean(v.slice(-h)) }
}

/**
 * Plain-language findings read off the numbers, each with a headline figure and the chapters it is about. Nothing here predicts: it says what happened.
 * A card appears only when its data is solid enough (enough papers, a real gap), so a short list is normal. `noun` is "chapter" or "subject"; `unit` is "questions" or "marks".
 */
export function insightCards(d: AnalysisDoc, rows: ChapterRow[], o: { noun: string; unit: string; count?: string; scoped?: boolean }): Insight[] {
  const out: Insight[] = []
  const n = rows.length
  if (!n) return out
  const { noun, unit } = o
  const count = o.count ?? 'questions'
  const nouns = `${noun}s`
  const yrs = years(d), L = yrs[yrs.length - 1]
  const link = (rs: ChapterRow[]) => rs.map((r) => ({ key: r.key, name: r.name }))
  const byShare = [...rows].sort((a, b) => b.share - a.share)
  const sameSubject = new Set(rows.map((r) => r.subject)).size === 1
  const scope = sameSubject && d.mode === 'pyq' ? `${rows[0].subjectName}${rows[0].subjectName.endsWith('s') ? "'" : "'s"}` : "the paper's"
  const norm = rows.reduce((s, r) => s + r.share, 0) || 1 // a chapter's share is within its own paper; with several papers (UPSC GS + CSAT) the shares add to more than 1
  const past = d.mode === 'pyq'

  // 1. how concentrated the marks are
  if (n >= 6) {
    const p = pareto(rows), k50 = p.at(0.5), k80 = p.at(0.8), tight = k80 / n <= 0.45
    out.push({
      kind: 'concentration', tone: 'info', figure: `${k80} of ${n}`, title: tight ? `A short list carries 80% of the ${unit}` : `The ${unit} are spread wide`,
      body: `The ${k50} heaviest ${nouns} carry half of all ${unit}, and ${k80} of the ${n} carry 80%. ${tight ? 'Starting there pays off fastest.' : 'No small group dominates, so broad coverage matters more than a short list.'}`,
      links: link(p.sorted.slice(0, 3)),
    })
  }

  // 2. chapters that are both heavy and regular
  const must = byShare.filter((r) => r.tier === 'must')
  if (must.length) {
    out.push({
      kind: 'mustdo', tone: 'ok', figure: String(must.length), title: `${must.length} ${plural(noun, must.length)} you cannot skip`,
      body: `${names(must.map((r) => r.name))} ${must.length === 1 ? 'is' : 'are'} asked in almost every paper and carry real weight: together ${p1(must.reduce((s, r) => s + r.share, 0) / norm)} of all ${unit}.`,
      links: link(must.slice(0, 3)),
    })
  }

  // 3. who gained and who lost: early half of the years against the later half
  const moved = rows.map((r) => ({ r, h: halves(r.series) })).filter((x): x is { r: ChapterRow; h: { early: number; late: number } } => !!x.h && x.r.share >= (byShare[Math.floor(n / 2)]?.share ?? 0))
  const up = moved.filter((x) => x.r.trend === 'rising').sort((a, b) => b.h.late - b.h.early - (a.h.late - a.h.early))[0]
  const down = moved.filter((x) => x.r.trend === 'falling').sort((a, b) => a.h.late - a.h.early - (b.h.late - b.h.early))[0]
  if (up) out.push({ kind: 'rising', tone: 'ok', figure: `+${((up.h.late - up.h.early) * 100).toFixed(1)} pts`, title: `${up.r.name} is gaining ground`, body: `It made up ${p1(up.h.early)} of ${scope} ${unit} in the earlier papers and ${p1(up.h.late)} in the recent ones.`, links: link([up.r]) })
  if (down) out.push({ kind: 'falling', tone: 'bad', figure: `${((down.h.late - down.h.early) * 100).toFixed(1)} pts`, title: `${down.r.name} is losing ground`, body: `It made up ${p1(down.h.early)} of ${scope} ${unit} in the earlier papers and ${p1(down.h.late)} in the recent ones.`, links: link([down.r]) })

  // 4. the single biggest topic (needs subtopic tags)
  if (past) {
    const tops = topSubtopics(d, 5), t = tops[0]
    if (t && t.n >= 5) {
      const row = rows.find((r) => r.key === t.chapter)
      out.push({
        kind: 'hotspot', tone: 'info', figure: p1(t.share), title: `The biggest single topic: ${t.name}`,
        body: `${t.name}, inside ${t.chapterName}, produced ${t.n} questions: more than any other subtopic. The five biggest subtopics together make up ${p1(tops.reduce((s, x) => s + x.share, 0))} of everything asked.`,
        links: row ? link([row]) : [],
      })
    }
  }

  // 5. what the latest year leaned on, or dropped, compared with the usual
  if (past && yrs.length >= 4) {
    const diffs = rows.map((r) => {
      const np = papersIn(d, r.subject, L).length
      if (!np) return null
      const now = (d.chapters[r.key].y[L]?.[0] ?? 0) / np
      return { r, now, usual: r.avgQ, diff: now - r.avgQ }
    }).filter((x): x is { r: ChapterRow; now: number; usual: number; diff: number } => !!x)
    const surge = diffs.filter((x) => x.diff >= 2 && x.now >= x.usual * 1.5).sort((a, b) => b.diff - a.diff)[0]
    const drop = diffs.filter((x) => x.usual >= 3 && x.now <= x.usual * 0.35).sort((a, b) => a.diff - b.diff)[0]
    const pick = surge && drop ? (surge.diff >= -drop.diff ? surge : drop) : surge ?? drop
    if (pick) {
      const hi = pick === surge, f = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(1))
      out.push({
        kind: 'latest', tone: hi ? 'warn' : 'info', figure: String(L), title: hi ? `${L} leaned on ${pick.r.name}` : `${pick.r.name} almost vanished in ${L}`,
        body: `${pick.r.name} had ${f(pick.now)} ${count === 'marks' ? 'marks' : plural('question', pick.now)} in ${L}, against about ${f(Math.round(pick.usual * 10) / 10)} in a usual paper.`, links: link([pick.r]),
      })
    }
  }

  // 6. the least predictable heavy chapter
  if (past && yrs.length >= 4) {
    const cand = rows.filter((r) => r.avgQ >= 1.5 && r.papers >= 4).map((r) => {
      const c = d.chapters[r.key]
      const per = yrs.map((y) => { const np = papersIn(d, r.subject, y).length; return np ? (c.y[y]?.[0] ?? 0) / np : null }).filter((x): x is number => x != null)
      const m = mean(per), sd = Math.sqrt(mean(per.map((x) => (x - m) ** 2)))
      return { r, cv: m ? sd / m : 0, min: Math.min(...per), max: Math.max(...per) }
    }).sort((a, b) => b.cv - a.cv)[0]
    if (cand && cand.cv >= 0.5 && cand.max - cand.min >= 3) {
      const f = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(1))
      out.push({ kind: 'volatile', tone: 'warn', figure: `${f(cand.min)} to ${f(cand.max)}`, title: `${cand.r.name} swings a lot`, body: `Its ${count} per paper ranged from ${f(cand.min)} to ${f(cand.max)} between years, so its average of ${cand.r.avgQ.toFixed(1)} hides big swings. Prepare it fully rather than for the average.`, links: link([cand.r]) })
    }
  }

  // 7. regular chapters that have gone quiet
  const overdue = rows.filter((r) => r.gap >= 2 && r.appear >= 0.5 && r.papers >= 4).sort((a, b) => b.avgQ - a.avgQ)
  if (overdue.length) {
    const r = overdue[0]
    out.push({
      kind: 'overdue', tone: 'warn', figure: `${r.gap} yrs`, title: `${r.name} has gone quiet`,
      body: `It was asked in ${Math.round(r.appear * r.papers)} of ${r.papers} papers but not since ${r.last}${overdue.length > 1 ? `, and ${overdue.length - 1} other regular ${plural(noun, overdue.length - 1)} ${overdue.length - 1 === 1 ? 'has' : 'have'} missed ${overdue.length === 2 ? 'the last two years or more' : 'recent years too'}` : ''}. A long gap is not a reason to skip a regular ${noun}.`,
      links: link(overdue.slice(0, 3)),
    })
  }

  // 8. how hard reviewers found each section, and whether papers are getting harder
  if (d.difficulty) {
    const g = difficultyGrid(d.difficulty.claims)
    const secs = g.cols.filter((c) => c !== 'overall').map((c) => {
      const lv = g.years.map((y) => g.cells[`${y}/${c}`]?.level).filter((x): x is number => x != null)
      return { c, n: lv.length, avg: mean(lv) }
    }).filter((x) => x.n >= 3).sort((a, b) => b.avg - a.avg)
    const ov = g.years.map((y) => g.cells[`${y}/overall`]?.level).filter((x): x is number => x != null)
    const trend = ov.length >= 4 ? (() => { const h = Math.floor(ov.length / 2), e = mean(ov.slice(0, h)), l = mean(ov.slice(-h)); return { e, l, phrase: l - e >= 0.5 ? 'harder overall than' : e - l >= 0.5 ? 'easier overall than' : 'about as hard overall as' } })() : null
    const gap = secs.length >= 2 ? secs[0].avg - secs[secs.length - 1].avg : 0
    const showSecs = gap >= 0.3 && secs[0].avg >= 2.5 // calling a section "toughest" when every section was rated easy would mislead
    const showTrend = !!trend && trend.phrase !== 'about as hard overall as'
    if (showSecs || showTrend) {
      const parts: string[] = []
      if (showSecs) parts.push(`Reviewers rated ${sectionLabel(secs[0].c)} the hardest section on average (${secs[0].avg.toFixed(1)} out of 5, across ${secs[0].n} papers) and ${sectionLabel(secs[secs.length - 1].c)} the easiest (${secs[secs.length - 1].avg.toFixed(1)}).`)
      if (showTrend) parts.push(`Recent papers were rated ${trend!.phrase} the earlier ones (${trend!.e.toFixed(1)} then, ${trend!.l.toFixed(1)} now).`)
      out.push({ kind: 'difficulty', tone: 'info', figure: showSecs ? `${secs[0].avg.toFixed(1)}/5` : `${trend!.l.toFixed(1)}/5`, title: showSecs ? `${sectionLabel(secs[0].c)} is the toughest section` : 'How hard the papers have been', body: parts.join(' '), links: [] })
    }
  }

  // 9. which subject is gaining or losing share (whole-exam pages with more than one subject)
  if (!o.scoped && Object.keys(d.subjects).length > 1 && yrs.length >= 4 && !d.multi && d.papers.every((pp) => Object.keys(d.subjects).every((sb) => (pp.subjects[sb] ?? 0) > 0))) {
    const sh = subjectShares(d)
    const mv = Object.keys(d.subjects).map((s) => {
      const h = halves(sh.map((y) => y.parts.find((p) => p.subject === s)?.share ?? null))
      return h ? { s, ...h, d: h.late - h.early } : null
    }).filter((x): x is { s: string; early: number; late: number; d: number } => !!x).sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0]
    if (mv && Math.abs(mv.d) >= 0.02) out.push({ kind: 'balance', tone: mv.d > 0 ? 'ok' : 'bad', figure: `${mv.d > 0 ? '+' : ''}${(mv.d * 100).toFixed(1)} pts`, title: `${d.subjects[mv.s]} is ${mv.d > 0 ? 'gaining' : 'losing'} share`, body: `${d.subjects[mv.s]} supplied ${p0(mv.early)} of the marks in the earlier papers and ${p0(mv.late)} in the recent ones.`, links: [] })
  }

  // 11. the long tail you can leave for last
  const rare = rows.filter((r) => r.tier === 'rare')
  if (rare.length >= 2) {
    out.push({
      kind: 'tail', tone: 'info', figure: String(rare.length), title: `${rare.length} ${nouns} hardly ever appear`,
      body: `${rare.length} of the ${n} ${nouns} were asked in fewer than a quarter of the papers, and together carry only ${p1(rare.reduce((s, r) => s + r.share, 0) / norm)} of all ${unit}. They can wait until the rest is solid.`,
      links: link([...rare].sort((a, b) => b.share - a.share).slice(0, 2)),
    })
  }
  return out.slice(0, 10)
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
