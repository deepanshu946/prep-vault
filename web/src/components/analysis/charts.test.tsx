import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { DepthMeter, Heatmap, HBars, ParetoCurve, Spark, StackedYears, SubHeat, Treemap, YearBars } from './charts'
import type { ChapterRow } from '../../lib/analysis'

const row = (key: string, subject: string, series: (number | null)[]): ChapterRow => ({
  key, name: key, subject, subjectName: subject, appear: 1, papers: 3, avgQ: 2.5, avgMarks: 10, share: 0.1, series,
  last: 2023, gap: 0, trend: 'steady', tier: 'must', depth: 'applied', depthScore: 0.5, expect: 2,
})

describe('analysis charts', () => {
  it('renders the heatmap with a link per chapter, a subject heading, and a dash where a year has no paper', () => {
    const rows = [row('p/a', 'p', [0.1, null, 0.2]), row('c/b', 'c', [0, 0.05, 0.1])]
    const html = renderToStaticMarkup(
      <MemoryRouter><Heatmap rows={rows} years={[2021, 2022, 2023]} counts={{ 'p/a': { 2021: 2, 2022: 0, 2023: 4 }, 'c/b': { 2021: 0, 2022: 1, 2023: 3 } }} exam="x" order={['p', 'c']} names={{ p: 'Physics', c: 'Chem' }} max={0.2} /></MemoryRouter>,
    )
    expect(html).toContain('href="/analysis/x/p/a"')
    expect(html).toContain('Physics'); expect(html).toContain('Chem')
    expect(html).toContain('no paper')
  })
  it('renders the small charts without throwing, even for empty or single-point data', () => {
    expect(renderToStaticMarkup(<Spark values={[null, 0.1]} label="t" />)).toContain('–')
    expect(renderToStaticMarkup(<YearBars years={[2020, 2021]} values={[3, null]} unit="q" label="l" />)).toContain('no paper')
    expect(renderToStaticMarkup(<HBars items={[{ label: 'a', value: 0, text: '0' }]} />)).toContain('an-hb')
    expect(renderToStaticMarkup(<DepthMeter depth="multi" />)).toContain('Multi-step')
    expect(renderToStaticMarkup(<StackedYears rows={[{ year: 2020, parts: [{ subject: 'p', share: 0.7 }, { subject: 'c', share: 0.3 }] }]} order={['p', 'c']} names={{ p: 'P', c: 'C' }} />)).toContain('70')
  })
  it('renders the importance map with one link per chapter, the coverage curve and the subtopic table', () => {
    const items = [{ key: 'p/a', name: 'Alpha', subject: 'p', value: 0.5 }, { key: 'p/b', name: 'Beta', subject: 'p', value: 0.3 }, { key: 'c/c', name: 'Gamma', subject: 'c', value: 0.2 }]
    const html = renderToStaticMarkup(<MemoryRouter><Treemap items={items} exam="x" order={['p', 'c']} /></MemoryRouter>)
    for (const k of ['/analysis/x/p/a', '/analysis/x/p/b', '/analysis/x/c/c']) expect(html).toContain(k)
    const rows = [{ name: 'A', share: 0.5 }, { name: 'B', share: 0.3 }, { name: 'C', share: 0.2 }]
    const pareto = renderToStaticMarkup(<ParetoCurve rows={rows} at={(p) => (p <= 0.5 ? 1 : p <= 0.8 ? 2 : 3)} />)
    expect(pareto).toContain('carry half'); expect(pareto).toContain('from the top 2'); expect(pareto).toContain('A: 50.0%')
    expect(renderToStaticMarkup(<ParetoCurve rows={[{ name: 'A', share: 1 }]} at={() => 1} />)).toBe('')
    expect(renderToStaticMarkup(<SubHeat years={[2022, 2023]} rows={[{ id: 'a', name: 'a-b', n: 3, byYear: [1, 2] }]} />)).toContain('a-b')
  })
  it('always carries the final bar sizes in the markup, so print and reduced motion never see an empty chart', () => {
    const hb = renderToStaticMarkup(<HBars items={[{ label: 'a', value: 4, text: '4' }, { label: 'b', value: 2, text: '2' }]} />)
    expect(hb).toContain('--w:100%'); expect(hb).toContain('--w:50%')
    const yb = renderToStaticMarkup(<YearBars years={[2020, 2021]} values={[3, 6]} unit="q" label="l" />)
    expect(yb).toContain('--h:100%'); expect(yb).toContain('--h:50%')
  })
})
