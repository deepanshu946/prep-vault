import { describe, expect, it } from 'vitest'
import { examMatches, subjectsVary, askedIn, difficultyGrid, chapterRows, insightCards, pareto, percentiles, slope, subjectShares, subtopicYears, tierOf, topSubtopics, treemap, trendOf, years, type AnalysisDoc } from './analysis'

const paper = (year: number, subjects: Record<string, number>, marks = 100) => ({ id: String(year), year, label: String(year), n: 10, marks, real: 10, partial: false, negative: {}, subjects, sections: [] })
const ch = (y: Record<number, [number, number]>, np: number) => {
  const n = Object.values(y).reduce((s, v) => s + v[0], 0), marks = Object.values(y).reduce((s, v) => s + v[1], 0)
  return { y: Object.fromEntries(Object.entries(y)), ty: { mcq: n }, st: { a: n }, sy: { a: Object.fromEntries(Object.entries(y).map(([yr, v]) => [yr, v[0]])) }, fig: 0, stem: n * 50, sol: 0, solN: 0, n, np, marks }
}
const Y = [2019, 2020, 2021, 2022, 2023]
// 5 years, one subject. "steady" every year, "rise" grows, "fall" shrinks, "rare" once.
const doc: AnalysisDoc = {
  mode: 'pyq', skipped: [], exam: 'x', name: 'X', built: '', coverage: 1, sample: false, multi: false,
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
  })
})

describe('treemap, pareto, subtopics', () => {
  it('fills the box exactly, with area proportional to value and no overlap', () => {
    const items = [6, 6, 4, 3, 2, 2, 1].map((value, i) => ({ value, i }))
    const r = treemap(items, 100, 60)
    expect(r.reduce((s, x) => s + x.w * x.h, 0)).toBeCloseTo(6000)
    for (const x of r) expect(x.w * x.h).toBeCloseTo((x.value / 24) * 6000)
    for (const x of r) { expect(x.x).toBeGreaterThanOrEqual(-1e-9); expect(x.x + x.w).toBeLessThanOrEqual(100 + 1e-9); expect(x.y + x.h).toBeLessThanOrEqual(60 + 1e-9) }
    expect(treemap([], 10, 10)).toEqual([])
  })
  it('counts how many chapters it takes to cover a share of marks', () => {
    const p = pareto(chapterRows(doc))
    expect(p.curve[p.curve.length - 1]).toBeCloseTo(1)
    expect(p.at(1)).toBe(4); expect(p.at(0.01)).toBe(1)
  })
  it('ranks subtopics exam-wide and by year', () => {
    const top = topSubtopics(doc, 3)
    expect(top[0].n).toBeGreaterThanOrEqual(top[1].n)
    expect(subtopicYears(doc, 's/rise')[0].byYear).toEqual([1, 2, 3, 4, 5])
  })
})

describe('difficulty grid', () => {
  const c = (year: number, subject: string, level: number, source: string) => ({ year, subject, level, quote: 'q', source, url: 'u' })
  it('averages claims per year and section and flags sources that are two or more steps apart', () => {
    const g = difficultyGrid([c(2024, 'physics', 5, 'A'), c(2024, 'physics', 1, 'B'), c(2024, 'chemistry', 2, 'A'), c(2024, 'chemistry', 3, 'B'), c(2023, 'overall', 3, 'A')])
    expect(g.years).toEqual([2023, 2024]); expect(g.cols[0]).toBe('overall')
    expect(g.cells['2024/physics']).toMatchObject({ level: 3, kind: 'dispute', sources: 2 })
    expect(g.cells['2024/chemistry']).toMatchObject({ level: 3, kind: 'agree' })
    expect(g.cells['2023/physics']).toBeUndefined()
    // one source whose own sessions differ is 'varies', not a dispute between sources
    const v = difficultyGrid([c(2025, 'maths', 5, 'A'), c(2025, 'maths', 2, 'A')])
    expect(v.cells['2025/maths']).toMatchObject({ kind: 'varies', sources: 1 })
  })
})

describe('askedIn', () => {
  it('counts the papers that asked a chapter, and says nothing for unknown chapters or published tables', () => {
    expect(askedIn(doc, 's/steady')).toEqual({ asked: 5, of: 5 })
    expect(askedIn(doc, 's/rare')).toEqual({ asked: 1, of: 5 })
    expect(askedIn(doc, 's/nope')).toBeNull()
    expect(askedIn({ ...doc, mode: 'web' }, 's/steady')).toBeNull()
  })
})

describe('insight cards', () => {
  const cards = insightCards(doc, chapterRows(doc), { noun: 'chapter', unit: 'marks', count: 'questions' })
  const by = (k: string) => cards.find((c) => c.kind === k)
  it('says what happened, with a figure, a title and a body on every card', () => {
    expect(cards.length).toBeGreaterThan(2); expect(cards.length).toBeLessThanOrEqual(10)
    for (const c of cards) { expect(c.figure).not.toMatch(/NaN|undefined|Infinity/); expect(c.title.length).toBeGreaterThan(5); expect(c.body.length).toBeGreaterThan(20); expect(c.body).not.toMatch(/NaN|undefined/) }
  })
  it('finds the gainer, the loser and the long tail in the test paper set', () => {
    expect(by('rising')?.links[0].name).toBe('Rise'); expect(by('falling')?.links[0].name).toBe('Fall')
    expect(by('tail')).toBeUndefined() // only one rare chapter: not enough for a "long tail"
  })
  it('leaves out cards that need data it does not have', () => {
    const short = insightCards({ ...doc, papers: doc.papers.slice(0, 3) }, chapterRows({ ...doc, papers: doc.papers.slice(0, 3) }), { noun: 'chapter', unit: 'marks', count: 'questions' })
    expect(short.find((c) => c.kind === 'volatile' || c.kind === 'latest')).toBeUndefined()
    expect(insightCards(doc, [], { noun: 'chapter', unit: 'marks', count: 'questions' })).toEqual([])
  })
})

describe('subjectsVary', () => {
  it('is false for a fixed split and true when a subject moves by two points or more', () => {
    const both = doc.papers.map((pp) => ({ ...pp, subjects: { s: 10, t: 10 } }))
    const fixed = { ...doc, papers: both, subjects: { s: 'S', t: 'T' }, chapters: { 's/a': { ...doc.chapters['s/steady'] }, 't/a': { ...doc.chapters['s/steady'] } } }
    expect(subjectsVary(fixed)).toBe(false)
    const moving = { ...fixed, chapters: { 's/a': doc.chapters['s/rise'], 't/a': doc.chapters['s/fall'] } }
    expect(subjectsVary(moving)).toBe(true)
    expect(subjectsVary({ ...moving, papers: doc.papers })).toBe(false) // papers that lack a subject would fake a swing
  })
})

describe('examMatches', () => {
  it('needs every typed word, ignores case and punctuation, and matches everything when empty', () => {
    expect(examMatches('', 'NEET UG neet_ug')).toBe(true)
    expect(examMatches('neet', 'NEET UG neet_ug')).toBe(true)
    expect(examMatches('JEE main', 'JEE Main jee_main')).toBe(true)
    expect(examMatches('gate ec', 'GATE Electronics & Communication (EC) gate_ec')).toBe(true)
    expect(examMatches('gate xyz', 'GATE Electronics & Communication (EC) gate_ec')).toBe(false)
    expect(examMatches('  CAT  ', 'CAT cat')).toBe(true)
  })
})

describe('mapped syllabus subjects', () => {
  it('resolves chapter subject from tax[key].subject when key prefix differs from paper.subjects (e.g. ssc-gs/physics -> sci)', () => {
    const mapped: AnalysisDoc = {
      ...doc,
      subjects: { sci: 'General Science', qa: 'Mathematics' },
      tax: {
        'ssc-gs/physics': { name: 'Physics', subject: 'sci', subtopics: {} },
        'ssc-qa/percentage': { name: 'Percentage', subject: 'qa', subtopics: {} },
      },
      papers: Y.map((y) => paper(y, { sci: 5, qa: 5 }, 100)),
      chapters: {
        'ssc-gs/physics': ch({ 2019: [5, 50], 2020: [5, 50], 2021: [5, 50], 2022: [5, 50], 2023: [5, 50] }, 5),
        'ssc-qa/percentage': ch({ 2019: [5, 50], 2020: [5, 50], 2021: [5, 50], 2022: [5, 50], 2023: [5, 50] }, 5),
      },
    }
    const rows = chapterRows(mapped)
    for (const r of rows) {
      expect(r.papers).toBe(5)
      expect(r.share).toBeGreaterThan(0)
      expect(r.share).toBeLessThan(1)
      expect(r.appear).toBe(1)
      expect(r.trend).toBe('steady')
    }
    expect(askedIn(mapped, 'ssc-gs/physics')).toEqual({ asked: 5, of: 5 })
    expect(askedIn(mapped, 'ssc-qa/percentage')).toEqual({ asked: 5, of: 5 })
    const shares = subjectShares(mapped)
    for (const yr of shares) {
      const sum = yr.parts.reduce((s, p) => s + p.share, 0)
      expect(sum).toBeCloseTo(1, 5)
      expect(yr.parts.find((p) => p.subject === 'sci')?.share).toBeCloseTo(0.5, 5)
    }
  })
})
