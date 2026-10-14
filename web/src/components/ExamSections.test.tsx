import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { ApplySection, BuyBox, CounsellingSection, CountdownTiles, DatesSection, ExamHero, competition, PatternSection, PrepareSection, ResultsSection, SideCard, SyllabusSection, hasApply } from './ExamSections'
import { nextEvent } from '../lib/exams'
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
    expect(renderToStaticMarkup(<SideCard info={i} p={p} now={NOW} legacyNext={null} />)).toMatch(/Next up|On now/)
    expect(renderToStaticMarkup(<CountdownTiles p={p} />)).toContain('to ')
  })

  it('the side card leads with an exam that is on now, else with the next date', () => {
    const side = (id: string) => renderToStaticMarkup(<SideCard info={info(id)} p={examPhase(info(id), live(id), NOW)} now={NOW} legacyNext={null} />)
    expect(side('ssc_cgl')).toContain('On now')
    expect(side('ssc_cgl')).toContain('Tier-I')
    expect(side('jee_main')).toContain('Next up')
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
    expect(renderToStaticMarkup(<ResultsSection info={{ ...info('ssc_cgl'), past_stats: undefined }} />)).toBe('')
    expect(renderToStaticMarkup(<PrepareSection info={{ ...info('cat'), prep: undefined }} />)).toBe('')
  })

  it('an older exam file without any of the new fields still gets a sensible side card and apply section', () => {
    const i = info('ibps_po'), p = examPhase(i, null, NOW)
    expect(p.phase).toBeNull()
    expect(hasApply(i)).toBe(true)
    expect(renderToStaticMarkup(<ApplySection info={i} />)).toContain('Who can apply')
    const side = renderToStaticMarkup(<SideCard info={i} p={p} now={NOW} legacyNext={{ label: 'Prelims', date: '2026-08-30', ts: Date.parse('2026-08-30T00:00:00+05:30'), upcoming: false }} />)
    expect(side).toContain('Prelims')
    expect(side).not.toContain('not verified')
  })

  it('pattern: one tab per paper with its marking, and the notes under the tabs', () => {
    const html = renderToStaticMarkup(<PatternSection info={info('jee_main')} />)
    expect(html).toContain('role="tablist"')
    expect(html.match(/role="tab"/g)).toHaveLength(3)
    expect(html).toContain('Paper 1 B.E./B.Tech')
    expect(html).toContain('Wrong −1')
    expect(html).toContain('75 questions')
    expect(html).toContain('older &#x27;10 numericals') // pattern.notes is shown, not dropped
  })
  it("pattern: this site's own paper table is folded under the tabs when the exam has practice", () => {
    const bare = { id: 'x', name: 'x', category: 'x' } as ExamInfo
    const html = renderToStaticMarkup(<PatternSection info={info('jee_main')} site={{ title: 'Jan Shift 1', node: <table data-site /> }} />)
    expect(html).toContain('paper is set up')
    expect(renderToStaticMarkup(<PatternSection info={bare} site={{ title: 'T', node: <table data-site /> }} />)).toContain('data-site')
    expect(renderToStaticMarkup(<PatternSection info={bare} />)).toBe('')
  })
  it('prepare: pre-selects the plan that fits the days left', () => {
    const on = (days: number | null) => renderToStaticMarkup(<PrepareSection info={info('jee_main')} daysToExam={days} />).match(/aria-selected="true"[^>]*>(\d+) months left/)?.[1]
    expect(on(110)).toBe('6')
    expect(on(40)).toBe('3')
    expect(on(400)).toBe('12')
    expect(on(null)).toBe('12')
  })
  it('counselling: shown when the file has it', () => {
    expect(renderToStaticMarkup(<CounsellingSection info={info('jee_main')} />)).toContain('JoSAA')
    expect(renderToStaticMarkup(<CounsellingSection info={info('ssc_cgl')} />)).toBe('')
  })
  it('syllabus: units with topics open to them', () => {
    const html = renderToStaticMarkup(<SyllabusSection info={info('ssc_cgl')} />)
    expect(html).toContain('class="unit"')
    expect(html).toContain('units</span>')
  })
  it('side card: long values are shown in full and long language lists expand', () => {
    const i = info('jee_main')
    const html = renderToStaticMarkup(<SideCard info={i} p={examPhase(i, live('jee_main'), NOW)} now={NOW} legacyNext={null} />)
    expect(html).toContain(i.eligibility!.attempts!)
    expect(html).not.toContain('…')
    expect(html).toContain('class="langs"')
  })

  it('every exam gets the same timeline, also those whose dates come from the exam file', () => {
    const i = info('jam_ms'), p = examPhase(i, null, NOW)
    const html = renderToStaticMarkup(<DatesSection info={i} live={null} p={p} now={NOW} onPick={noop} />)
    expect(html).toContain('class="rail"')
    expect(html).toContain('15 Feb')
    expect(html).not.toContain('2026-02-15') // no raw ISO dates on the page
    expect(html).toContain('Confirm on the organiser')
  })

  describe('hero', () => {
    const facts = { papers: 8, questions: 1234, chapters: 12, freeMocks: 2, freeQuestions: 24 }
    const hero = (id: string, buy?: Parameters<typeof ExamHero>[0]['buy'], withLive = true) => {
      const i = info(id), l = withLive ? live(id) : null
      return renderToStaticMarkup(<MemoryRouter><ExamHero info={i} p={examPhase(i, l, NOW)} now={NOW} hasLive={!!l} legacyNext={null} buy={buy} /></MemoryRouter>)
    }
    const box = (buy: Parameters<typeof BuyBox>[0]['buy']) => renderToStaticMarkup(<MemoryRouter><BuyBox buy={buy} /></MemoryRouter>)
    it('leads with what is happening now and the countdown, then the cycle and a pass-rate fact from real results', () => {
      const html = hero('jee_main', undefined)
      expect(html).toContain('Right now:')
      expect(html).toContain('class="ctrack"')
      const c = competition(info('jee_main'))!
      expect(c.year).toBe(2026)
      expect(c.text).toBe('about 1 in 6.1') // 15,38,468 appeared, 2,50,182 qualified
      expect(html).toContain('Qualified in 2026')
      expect(competition({ id: 'x', name: 'x', category: 'x' } as ExamInfo)).toBeNull()
    })
    it('shows what you get with real counts and the plain sign-up offer to a visitor', () => {
      const html = box({ id: 'jee_main', owned: false, signedIn: false, trialLeft: null, facts })
      expect(html).toContain('1,234')
      expect(html).toContain('Free preview: 2 full mocks and 24 questions')
      expect(html).toContain('Sign up free: 7-day trial of every exam')
      expect(html).toContain('We never ask for a card')
      expect(html).toContain('Unlock full exam')
    })
    it('a trial user sees the days left, an owner sees neither offer', () => {
      const trial = box({ id: 'jee_main', owned: false, signedIn: true, trialLeft: 5, facts })
      expect(trial).toContain('Your free trial is on: 5 days left')
      expect(trial).not.toContain('Sign up free')
      const own = box({ id: 'jee_main', owned: true, signedIn: true, trialLeft: null, facts })
      expect(own).toContain('You own this exam')
      expect(own).not.toContain('Unlock full exam')
      expect(own).not.toContain('free trial')
    })
    it('an exam without practice has no purchase box and says so, and its address field becomes short links', () => {
      const html = hero('jam_ms', undefined, false)
      expect(html).not.toContain('buybox')
      expect(html).toContain('Info only: practice coming soon')
      expect(html).toContain('jam2026.iitb.ac.in ↗')
      expect(html).toContain('jam.iitkgp.ac.in ↗')
      expect(html).not.toContain('(2027: https')
    })
    it('long facts are kept whole: a headline and the rest underneath', () => {
      const html = hero('jee_main', undefined)
      expect(html).toContain('class="s"')
      expect(html).toContain('Jan + Apr sessions')
    })
  })

  it('one group of facts shows without a tab bar', () => {
    const one = { id: 'x', name: 'x', category: 'x', pattern: { papers: [{ name: 'Only paper', duration_min: 60, total_questions: 10, total_marks: 20, sections: [{ name: 'A', questions: 10, marks: 20 }] }] } } as ExamInfo
    expect(renderToStaticMarkup(<PatternSection info={one} />)).not.toContain('role="tablist"')
    expect(renderToStaticMarkup(<PatternSection info={one} />)).toContain('Only paper')
  })

  describe('all 63 exams', () => {
    const ids = (JSON.parse(readFileSync(path.join(root, 'exams/index.json'), 'utf8')).exams as { id: string }[]).map((e) => e.id)
    const iso = /\b\d{4}-\d{2}-\d{2}\b/
    it.each(ids)('%s renders every section without error and without raw ISO dates in the key dates', (id) => {
      const i = info(id), l = existsSync(path.join(root, 'live', `${id}.json`)) ? live(id) : null, p = examPhase(i, l, NOW)
      const ln = nextEvent(i, NOW)
      const legacyNext = ln ? { label: ln.label, date: ln.date, ts: ln.ts, upcoming: ln.upcoming } : null
      const dates = renderToStaticMarkup(<DatesSection info={i} live={l} p={p} now={NOW} onPick={noop} />)
      expect(dates.replace(/href="[^"]*"/g, '').replace(/<details class="why">.*?<\/details>/g, '')).not.toMatch(iso)
      const html = renderToStaticMarkup(<MemoryRouter>
        <ExamHero info={i} p={p} now={NOW} hasLive={!!l} legacyNext={legacyNext} />
        <SideCard info={i} p={p} now={NOW} legacyNext={legacyNext} />
        {hasApply(i) && <ApplySection info={i} />}<PatternSection info={i} /><SyllabusSection info={i} /><PrepareSection info={i} daysToExam={p.daysToExam} /><ResultsSection info={i} /><CounsellingSection info={i} />
      </MemoryRouter>)
      expect(html).toContain(`<h1>${i.name.replace(/&/g, '&amp;')}</h1>`)
      expect(html).not.toContain('undefined')
      expect(html).not.toContain('NaN')
      expect(html).not.toContain('[object')
    })
  })
})
