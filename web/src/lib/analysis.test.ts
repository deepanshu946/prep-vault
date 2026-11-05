import { describe, expect, it } from 'vitest'
import { chapterRows, insights, percentiles, slope, subjectShares, tierOf, trendOf, years, type AnalysisDoc } from './analysis'

const paper = (year: number, subjects: Record<string, number>, marks = 100) => ({ id: String(year), year, label: String(year), n: 10, marks, real: 10, partial: false, negative: {}, subjects, sections: [] })
const ch = (y: Record<number, [number, number]>, np: number) => {
  const n = Object.values(y).reduce((s, v) => s + v[0], 0), marks = Object.values(y).reduce((s, v) => s + v[1], 0)
  return { y: Object.fromEntries(Object.entries(y)), ty: { mcq: n }, st: { a: n }, fig: 0, stem: n * 50, sol: 0, solN: 0, n, np, marks }
}
const Y = [2019, 2020, 2021, 2022, 2023]
// 5 years, one subject. "steady" every year, "rise" grows, "fall" shrinks, "rare" once.
const doc: AnalysisDoc = {
  exam: 'x', name: 'X', built: '', coverage: 1, sample: false, multi: false, tagged: 1,
  subjects: { s: 'S' },
  tax: { 's/steady': { name: 'Steady', subject: 's', subtopics: { a: 'A', b: 'B' } }, 's/rise': { name: 'Rise', subject: 's', subtopics: {} }, 's/fall': { name: 'Fall', subject: 's', subtopics: {} }, 's/rare': { name: 'Rare', subject: 's', subtopics: {} } },
  papers: Y.map((y) => paper(y, { s: 10 })),
  chapters: {
    's/steady': ch({ 2019: [4, 16], 2020: [4, 16], 2021: [4, 16], 2022: [4, 16], 2023: [4, 16] }, 5),
    's/rise': ch({ 2019: [1, 4], 2020: [2, 8], 2021: [3, 12], 2022: [4, 16], 2023: [5, 20] }, 5),
    's/fall': ch({ 2019: [5, 20], 2020: [4, 16], 2021: [3, 12], 2022: [2, 8], 2023: [1, 4] }, 5),
    's/rare': ch({ 2020: [1, 4] }, 1),
  },
}

describe('analysis maths', () => {
  it('fits a line through the points', () => { expect(slope([1, 2, 3], [2, 4, 6])).toBeCloseTo(2); expect(slope([1], [5])).toBe(0) })
  it('labels trends and refuses to guess with fewer than 4 years', () => {
    expect(trendOf(Y, [0.05, 0.1, 0.15, 0.2, 0.25])).toBe('rising')
    expect(trendOf(Y, [0.25, 0.2, 0.15, 0.1, 0.05])).toBe('falling')
    expect(trendOf(Y, [0.1, 0.1, 0.1, 0.1, 0.1])).toBe('steady')
    expect(trendOf([2021, 2022, 2023], [0.1, 0.2, 0.3])).toBe('few')
    expect(trendOf(Y, [null, null, 0.1, 0.1, 0.1])).toBe('few') // only 3 real points
  })
  it('ranks by percentile, ties share a rank, all-equal gives no signal', () => {
    expect(percentiles([1, 2, 3])).toEqual([0, 0.5, 1])
    expect(percentiles([1, 1, 3])).toEqual([0.25, 0.25, 1])
    expect(percentiles([2, 2, 2])).toEqual([0.5, 0.5, 0.5])
  })
  it('tiers: heavy and constant is must-do, one-off is rare', () => {
    expect(tierOf(1, 0.1)).toBe('must'); expect(tierOf(1, 0.6)).toBe('frequent'); expect(tierOf(0.3, 0.9)).toBe('occasional'); expect(tierOf(0.1, 0.9)).toBe('rare')
  })
  it('builds a row per chapter with share, appearance, trend and tier', () => {
    const rows = Object.fromEntries(chapterRows(doc).map((r) => [r.name, r]))
    expect(rows.Steady.appear).toBe(1)
    expect(rows.Steady.share).toBeCloseTo(80 / 500)
    expect(rows.Rise.trend).toBe('rising'); expect(rows.Fall.trend).toBe('falling'); expect(rows.Steady.trend).toBe('steady')
    expect(rows.Rare.tier).toBe('rare'); expect(rows.Rare.last).toBe(2020); expect(rows.Rare.gap).toBe(3)
    expect(rows.Steady.avgQ).toBe(4)
  })
  it('divides by the papers that contain the subject, so a CUET-style paper set is not diluted', () => {
    const multi: AnalysisDoc = { ...doc, subjects: { s: 'S', t: 'T' }, papers: [...doc.papers, ...Y.map((y) => paper(y, { t: 10 }))], chapters: { ...doc.chapters, 't/c': ch({ 2019: [5, 50], 2020: [5, 50], 2021: [5, 50], 2022: [5, 50], 2023: [5, 50] }, 5) }, tax: { ...doc.tax, 't/c': { name: 'C', subject: 't', subtopics: {} } } }
    const c = chapterRows(multi).find((r) => r.key === 't/c')!
    expect(c.papers).toBe(5); expect(c.share).toBeCloseTo(0.5); expect(c.appear).toBe(1)
  })
  it('sums subject shares to 1 per year and writes at most three facts', () => {
    for (const y of subjectShares(doc)) expect(y.parts.reduce((s, p) => s + p.share, 0)).toBeCloseTo(1)
    expect(years(doc)).toEqual(Y)
    const lines = insights(doc)
    expect(lines.length).toBeGreaterThan(0); expect(lines.length).toBeLessThanOrEqual(3)
  })
})
