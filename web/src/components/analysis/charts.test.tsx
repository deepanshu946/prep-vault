import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { DepthMeter, Heatmap, HBars, Spark, StackedYears, YearBars } from './charts'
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
})
