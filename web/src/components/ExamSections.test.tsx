import { readFileSync } from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ApplySection, CountdownTiles, DatesSection, PrepareSection, ResultsSection, SideCard, hasApply } from './ExamSections'
import { examPhase, type ExamInfo, type ExamLive } from '../lib/exams'

const root = path.resolve(import.meta.dirname, '../../../content')
const info = (id: string) => JSON.parse(readFileSync(path.join(root, 'exams', `${id}.json`), 'utf8')) as ExamInfo
const live = (id: string) => JSON.parse(readFileSync(path.join(root, 'live', `${id}.json`), 'utf8')) as ExamLive
const NOW = Date.parse('2026-10-04T12:00:00+05:30')
const noop = () => {}

describe('exam page sections render from the real exam files', () => {
  it.each(['jee_main', 'neet_ug', 'ssc_cgl'])('%s: dates, apply, side card and countdown', (id) => {
    const i = info(id), l = live(id), p = examPhase(i, l, NOW)
    const dates = renderToStaticMarkup(<DatesSection info={i} live={l} p={p} now={NOW} onPick={noop} />)
    expect(dates).toContain('class="rail"')
    expect(dates).toContain('Source ↗')
    expect(renderToStaticMarkup(<ApplySection info={i} />)).toContain('Who can apply')
    expect(renderToStaticMarkup(<SideCard info={i} p={p} now={NOW} legacyNext={null} />)).toContain('Next up')
    expect(renderToStaticMarkup(<CountdownTiles p={p} />)).toContain('to ')
  })

  it('session cards appear for JEE Main only, with the chosen one pressed', () => {
    const cards = (id: string, s?: string) => renderToStaticMarkup(<DatesSection info={info(id)} live={live(id)} p={examPhase(info(id), live(id), NOW, s)} now={NOW} onPick={noop} />)
    expect(cards('jee_main')).toContain('Which session are you taking?')
    expect(cards('jee_main', 's2')).toMatch(/aria-pressed="true"[^>]*><span class="sc-top"><b>Session 2/)
    expect(cards('neet_ug')).not.toContain('Which session')
    expect(cards('ssc_cgl')).not.toContain('Which session')
  })

  it('an estimate says Expected and offers the reason; a published date does not', () => {
    const html = renderToStaticMarkup(<DatesSection info={info('neet_ug')} live={live('neet_ug')} p={examPhase(info('neet_ug'), live('neet_ug'), NOW)} now={NOW} onPick={noop} />)
    expect(html).toContain('Why expected?')
    const ssc = renderToStaticMarkup(<DatesSection info={info('ssc_cgl')} live={live('ssc_cgl')} p={examPhase(info('ssc_cgl'), live('ssc_cgl'), NOW)} now={NOW} onPick={noop} />)
    expect(ssc).not.toContain('Why expected?')
    expect(ssc).toContain('On now')
  })

  it('prepare and results appear only where the file has them', () => {
    expect(renderToStaticMarkup(<PrepareSection info={info('jee_main')} />)).toContain('How to prepare')
    expect(renderToStaticMarkup(<ResultsSection info={info('jee_main')} />)).toContain('<svg')
    expect(renderToStaticMarkup(<ResultsSection info={info('ssc_cgl')} />)).toBe('')
    expect(renderToStaticMarkup(<PrepareSection info={info('cat')} />)).toBe('')
  })

  it('an older exam file without any of the new fields still gets a sensible side card and apply section', () => {
    const i = info('ibps_po'), p = examPhase(i, null, NOW)
    expect(p.phase).toBeNull()
    expect(hasApply(i)).toBe(true)
    expect(renderToStaticMarkup(<ApplySection info={i} />)).toContain('Who can apply')
    const side = renderToStaticMarkup(<SideCard info={i} p={p} now={NOW} legacyNext={{ label: 'Prelims', date: '2026-08-30' }} />)
    expect(side).toContain('Prelims')
    expect(side).not.toContain('not verified')
  })
})
