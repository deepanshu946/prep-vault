import { useEffect, useMemo, useState } from 'react'
import '../analysis.css'
import { Link, useParams } from 'react-router'
import { useSticky } from '../lib/tabMemory'
import { useTitle } from '../lib/useTitle'
import { useApp, useFocus } from '../state'
import { ErrorState, Loading, shortName } from '../components/ui'
import { get } from '../lib/content'
import { fetchLearn } from '../lib/learn'
import {
  TIER_LABEL, breadth, chapterRows, insights, papersIn, pareto, subjectShares, subtopicRows, subtopicYears, topSubtopics, years,
  type AnalysisDoc, type AnalysisIndex, type ChapterRow, type Tier,
} from '../lib/analysis'
import { DepthMeter, DifficultyGrid, Heatmap, HBars, ParetoCurve, Spark, StackedYears, SubHeat, TierPill, Treemap, TrendPill, YearBars, pct } from '../components/analysis/charts'

function useLoad<T>(path: string | null) {
  const [state, set] = useState<{ path: string; data?: T; err?: boolean } | null>(null), [tries, setTries] = useState(0)
  useEffect(() => {
    if (!path) return
    let live = true
    get<T>(path).then((data) => live && set({ path, data })).catch(() => live && set({ path, err: true }))
    return () => { live = false }
  }, [path, tries])
  const cur = state && state.path === path ? state : null
  return { data: cur?.data, err: !!cur?.err, retry: () => setTries((n) => n + 1) }
}

const ver = (d: { from: number; to: number }) => (d.from === d.to ? `${d.from}` : `${d.from}–${d.to}`)
const Crumbs = ({ items }: { items: { to?: string; label: string }[] }) => (
  <nav className="an-crumbs" aria-label="Breadcrumb">{items.map((c, i) => <span key={i}>{c.to ? <Link to={c.to}>{c.label}</Link> : <b aria-current="page">{c.label}</b>}{i < items.length - 1 && <i aria-hidden>›</i>}</span>)}</nav>
)
const Stat = ({ k, v, sub }: { k: string; v: string; sub?: string }) => (
  <div className="an-stat"><span>{k}</span><b>{v}</b>{sub && <small>{sub}</small>}</div>
)

/** Words that change with where the numbers come from: past papers count questions, a published table may count marks. */
function words(d: AnalysisDoc) {
  const marks = d.web?.unit === 'marks'
  return { Q: marks ? 'marks' : 'Qs', q: marks ? 'marks' : 'questions', Qs: marks ? 'Marks' : 'Questions' }
}

/** What the numbers are made from. Past papers need no warning; a published table always says where it came from. */
function ModeNote({ d }: { d: AnalysisDoc }) {
  if (d.mode === 'web' && d.web) return (
    <aside className="an-note" role="note"><b>From a published analysis.</b> We don't hold {d.name} papers, so these {d.web.unit} per subject come from <a href={d.web.url} target="_blank" rel="noopener noreferrer">{d.web.source}</a> (read {d.web.retrieved}). {d.web.note}</aside>
  )
  if (d.skipped.length) return (
    <aside className="an-note info" role="note"><b>{d.papers.length} papers analysed.</b> {d.skipped.length} older paper{d.skipped.length === 1 ? ' is' : 's are'} left out ({[...new Set(d.skipped.map((s) => s.year))].sort().join(', ')}) because their questions aren't sorted by chapter yet; they will be added when they are.</aside>
  )
  return null
}

/** The honest footnote under every analysis: what it is based on and what it is not. */
function Basis({ d }: { d: AnalysisDoc }) {
  const ys = years(d)
  if (d.mode === 'web') return <p className="an-basis">Numbers are copied as published by the source above and have not been checked against the official papers. Where its years do not add up to the full paper, treat single values as approximate.</p>
  return (
    <p className="an-basis">
      Based on {d.papers.length} previous-year paper{d.papers.length === 1 ? '' : 's'} ({ys[0]}–{ys[ys.length - 1]}), {Math.round(d.coverage * 100)}% of their questions. Only real past-paper questions are counted, never practice questions.
      {d.sample && ' The papers we hold are only a sample of the real ones, so treat the shares as rough.'} Depth is read from how questions are written, not a difficulty rating, and expected counts are estimates from past papers.
    </p>
  )
}

/** A short plain-language guide to every number on the page, open by default the first time. */
function HowToRead({ d }: { d: AnalysisDoc }) {
  const web = d.mode === 'web'
  return (
    <details className="card pad an-how">
      <summary><b>How to read this page</b> <small>(30 seconds)</small></summary>
      <dl>
        <dt>Share of {web ? 'marks' : 'marks'}</dt><dd>How much of the whole paper a {web ? 'subject' : 'chapter'} was worth, added over every year shown. A chapter with 8% is worth about 8 marks in a 100-mark paper.</dd>
        <dt>Tier</dt><dd><b>Must-do</b> chapters are both heavy and asked almost every year. <b>Frequent</b> ones appear in most papers. <b>Occasional</b> and <b>Rare</b> ones can wait until the rest is solid. Tiers are set against this exam's own chapters, so they work for a 6-paper and a 30-paper exam alike.</dd>
        <dt>Trend</dt><dd>Rising or falling means the chapter's share moved by more than a third of its own average over the years. With fewer than 4 years we say "too few papers" instead of guessing.</dd>
        {!web && <><dt>Depth</dt><dd>How demanding a chapter's questions are compared with the other chapters, read from numerical answers, marks per question, length and diagrams. It is a guide to <i>style</i>, not a difficulty rating.</dd></>}
        <dt>Next paper (estimate)</dt><dd>A weighted average of recent years. It shows what has been normal lately, not a prediction of the next paper.</dd>
        <dt>Difficulty by year</dt><dd>What coaching institutes said about each paper. They are opinions and often disagree, so every source is listed and conflicts are marked.</dd>
      </dl>
    </details>
  )
}

/* ------------------------------------------------------------------ hub */

export function AnalysisHub() {
  useTitle('Analysis')
  const { index } = useApp()
  const focus = useFocus()
  const { data, err, retry } = useLoad<AnalysisIndex>('analysis/index.json')
  if (err) return <ErrorState title="The analysis didn't load" message="Check your connection and try again." onRetry={retry} />
  if (!data || !index) return <Loading what="Loading analysis" />
  const tax = index.taxonomy
  const order = (a: AnalysisIndex['exams'][number], b: AnalysisIndex['exams'][number]) => (a.mode === 'pyq' ? 0 : 1) - (b.mode === 'pyq' ? 0 : 1) || b.papers - a.papers
  const mine = data.exams.filter((e) => focus.includes(e.exam)).sort(order), rest = data.exams.filter((e) => !focus.includes(e.exam)).sort(order)
  const card = (e: AnalysisIndex['exams'][number]) => (
    <Link key={e.exam} to={`/analysis/${e.exam}`} className="card pad card-link an-hubcard">
      <div className="an-hubcard-h"><b>{shortName(tax, e.exam)}</b>
        {e.mode === 'web' ? <span className="an-pill src">Published data</span> : e.sample ? <span className="an-pill tier-occasional">Sample</span> : <span className="an-pill tier-must">Past papers</span>}
      </div>
      <small>{e.papers} {e.mode === 'web' ? 'years' : e.papers === 1 ? 'paper' : 'papers'} · {ver(e)}{e.mode === 'pyq' ? ` · ${e.questions.toLocaleString('en-IN')} questions` : ''}{e.earlier ? ` · plus ${e.earlier.from}–${e.earlier.to} published` : ''}</small>
      {e.multi
        ? <p className="an-hubcard-m">A paper for every subject: pick the subject inside.</p>
        : <ol className="an-hubcard-top">{e.top.map((t) => <li key={t.key}><span>{t.name}</span><em>{pct(t.share, 0)}</em></li>)}</ol>}
      <span className="go">See the analysis →</span>
    </Link>
  )
  return (
    <div className="an">
      <header className="page-head">
        <p className="eyebrow">Analysis</p>
        <h1>What each exam really asks</h1>
        <p>Chapter weightage, trends, subtopics and difficulty, counted from real previous-year papers: what was actually asked, year by year. Practice questions are never mixed in. Free for everyone.</p>
      </header>
      {mine.length > 0 && <><h2 className="an-h2">Your exams</h2><div className="an-hubgrid">{mine.map(card)}</div></>}
      <h2 className="an-h2">{mine.length ? 'All other exams' : 'All exams'}</h2>
      <div className="an-hubgrid">{rest.map(card)}</div>
      {data.coming.length > 0 && (
        <details className="card pad an-how">
          <summary><b>Coming next</b> <small>({data.coming.length} exams)</small></summary>
          <p className="an-sub">These have no usable past-paper data yet, and we won't show an estimate in its place: {data.coming.map((c) => c.name).join(', ')}. Each appears as soon as its papers are added.</p>
        </details>
      )}
    </div>
  )
}

/* ------------------------------------------------------------ exam page */

type SortKey = 'weight' | 'often' | 'trend' | 'name'
const SORTS: Record<SortKey, string> = { weight: 'Heaviest first', often: 'Most regular', trend: 'Rising first', name: 'A to Z' }
const TIERS: Tier[] = ['must', 'frequent', 'occasional', 'rare']
const TREND_ORDER = { rising: 0, steady: 1, few: 2, falling: 3 }
const TIER_NOTE: Record<Tier, string> = { must: 'Asked almost every paper, and heavy.', frequent: 'Shows up in most papers.', occasional: 'Appears now and then.', rare: 'Seldom asked.' }

function useAnalysisDoc(exam?: string) {
  const { data, err, retry } = useLoad<AnalysisDoc>(exam ? `analysis/${exam}.json` : null)
  const rows = useMemo(() => (data ? chapterRows(data) : []), [data])
  return { doc: data, rows, err, retry }
}

/** /analysis/:exam and /analysis/:exam/:subject: the whole exam, or one subject of it. */
export function AnalysisExam() {
  const { exam, subject } = useParams()
  const { index } = useApp()
  const { doc, rows: all, err, retry } = useAnalysisDoc(exam)
  const [tier, setTier] = useSticky<Tier | ''>(`an:${exam}:tier`, '')
  const [sort, setSort] = useSticky<SortKey>(`an:${exam}:sort`, 'weight')
  const [subj, setSubj] = useSticky<string>(`an:${exam}:subj`, '')
  const [showAll, setShowAll] = useState(false)
  const [year, setYear] = useState<number | null>(null)
  const tax = index?.taxonomy
  const name = exam ? shortName(tax, exam) : ''
  useTitle(doc ? `${name} analysis${subject ? ` · ${doc.subjects[subject] ?? subject}` : ''}` : 'Analysis')
  if (err) return <ErrorState title="No analysis for this exam yet" message="Either it isn't ready or the connection dropped." onRetry={retry} />
  if (!doc || !tax || !exam) return <Loading what="Loading analysis" />
  if (subject && !doc.subjects[subject]) return <ErrorState title="That subject isn't in this exam" message="Pick a subject from the exam's analysis page." home />

  const web = doc.mode === 'web'
  const W = words(doc)
  const order = Object.keys(doc.subjects)
  const scope = subject ?? (subj || '')
  const inScope = all.filter((r) => !scope || r.subject === scope)
  const ys = years(doc)
  const counts: Record<string, Record<number, number>> = {}
  for (const r of all) counts[r.key] = Object.fromEntries(ys.map((y) => [y, doc.chapters[r.key].y[y]?.[0] ?? 0]))
  const shown = inScope.filter((r) => !tier || r.tier === tier)
  const cmp: Record<SortKey, (a: ChapterRow, b: ChapterRow) => number> = {
    weight: (a, b) => b.share - a.share, often: (a, b) => b.appear - a.appear || b.share - a.share,
    trend: (a, b) => TREND_ORDER[a.trend] - TREND_ORDER[b.trend] || b.share - a.share, name: (a, b) => a.name.localeCompare(b.name),
  }
  // keep a subject's chapters together so the heatmap can head each group; sort inside the group
  const flat = [...shown].sort((a, b) => order.indexOf(a.subject) - order.indexOf(b.subject) || cmp[sort](a, b))
  const list = showAll || flat.length <= 30 ? flat : flat.slice(0, 30)
  const max = Math.max(...inScope.flatMap((r) => r.series.filter((s): s is number => s != null)), 0.001)
  const lines = insights(doc, inScope)
  const papers = subject ? papersIn(doc, subject) : doc.papers
  const latest = papers[papers.length - 1]
  const byTier = (t: Tier) => inScope.filter((r) => r.tier === t).sort((a, b) => b.share - a.share)
  const rising = inScope.filter((r) => r.trend === 'rising').sort((a, b) => b.share - a.share).slice(0, 6)
  const falling = inScope.filter((r) => r.trend === 'falling').sort((a, b) => b.share - a.share).slice(0, 6)
  const overdue = inScope.filter((r) => r.gap >= 2 && r.appear >= 0.4).sort((a, b) => b.share - a.share).slice(0, 6)
  const pickY = year ?? ys[ys.length - 1]
  const yearRows = inScope.filter((r) => doc.chapters[r.key].y[pickY]).sort((a, b) => doc.chapters[b.key].y[pickY][1] - doc.chapters[a.key].y[pickY][1]).slice(0, 10)
  const types = Object.values(doc.chapters).reduce<Record<string, number>>((s, c) => { for (const [k, v] of Object.entries(c.ty)) s[k] = (s[k] ?? 0) + v; return s }, {})
  const typeTotal = Object.values(types).reduce((a, b) => a + b, 0) || 1
  const par = pareto(inScope)
  const nQ = inScope.reduce((s, r) => s + doc.chapters[r.key].n, 0)
  const tops = web || scope ? [] : topSubtopics(doc, 12)
  const body = subject || !doc.multi // a one-paper-per-subject exam (CUET) shows weightage only inside a subject
  const unit = web ? 'subjects' : 'chapters'
  const start = par.sorted.slice(0, par.at(0.5))

  return (
    <div className="an">
      <Crumbs items={[{ to: '/analysis', label: 'Analysis' }, ...(subject ? [{ to: `/analysis/${exam}`, label: name }, { label: doc.subjects[subject] }] : [{ label: name }])]} />
      <header className="page-head">
        <p className="eyebrow">{subject ? `${name} · subject analysis` : web ? 'Published analysis' : 'Exam analysis'}</p>
        <h1>{subject ? `${doc.subjects[subject]} in ${name}` : `${name}: what gets asked`}</h1>
        <p>{papers.length} {web ? 'year' : 'paper'}{papers.length === 1 ? '' : 's'}, {ver({ from: ys[0], to: ys[ys.length - 1] })}: every question counted comes from a real past paper. {doc.sample && <b className="an-warn">Sample only: we hold part of each real paper.</b>}</p>
      </header>

      <ModeNote d={doc} />
      <HowToRead d={doc} />

      <div className="an-stats">
        <Stat k={web ? 'Years covered' : 'Papers analysed'} v={String(papers.length)} sub={ver({ from: ys[0], to: ys[ys.length - 1] })} />
        <Stat k={`${W.Qs} counted`} v={nQ.toLocaleString('en-IN')} sub={`across ${inScope.length} ${unit}`} />
        <Stat k="Typical paper" v={latest ? `${latest.n} ${W.Q}` : '–'} sub={latest && !web ? `${latest.marks} marks${latest.duration ? ` · ${latest.duration} min` : ''}` : undefined} />
        <Stat k="Cover 80%" v={`${par.at(0.8)} of ${inScope.length}`} sub={`${unit} carry 80% of ${W.q}`} />
      </div>

      {lines.length > 0 && (
        <section className="card pad an-insights" aria-label="Key findings">
          <h2 className="an-h3">What stands out</h2>
          <ul>{lines.map((l, i) => <li key={i}>{l}</li>)}</ul>
        </section>
      )}

      {body && inScope.length > 1 && (
        <>
          <section className="card pad an-start">
            <h2 className="an-h3">If time is short, start here</h2>
            <p className="an-sub">These {start.length} {unit} carry half of all {W.q}. Study them first, in this order, then work down the tiers below.</p>
            <ol>{start.slice(0, 10).map((r, i) => (
              <li key={r.key}><i>{i + 1}</i><div><Link to={`/analysis/${exam}/${r.key}`}>{r.name}</Link><small>{web || r.papers === 0 ? '' : `asked in ${Math.round(r.appear * r.papers)} of ${r.papers} papers · about ${r.avgQ.toFixed(1)} ${W.Q} each paper`}</small></div><em>{pct(r.share, 1)}</em>{!web && <TrendPill trend={r.trend} />}</li>
            ))}</ol>
            {start.length > 10 && <small className="an-sub">+{start.length - 10} more in the importance map below</small>}
          </section>

          <section className="an-two">
            <div className="card pad">
              <h2 className="an-h3">Importance map</h2>
              <p className="an-sub">Every {web ? 'subject' : 'chapter'} is a tile; the bigger the tile, the bigger its share of {W.q}. Colour shows the subject. Click a tile to open it.</p>
              <Treemap items={inScope.map((r) => ({ key: r.key, name: r.name, subject: r.subject, value: Math.max(r.share, 1e-6) }))} exam={exam} order={order} />
            </div>
            <div className="card pad">
              <h2 className="an-h3">How few {unit} matter most</h2>
              <p className="an-sub">Add {unit} heaviest first: the {par.at(0.5)} biggest carry half, and {par.at(0.8)} of {inScope.length} carry 80%. The steeper the curve, the more a short list pays off.</p>
              <ParetoCurve curve={par.curve} at={par.at} />
            </div>
          </section>
        </>
      )}

      {!subject && order.length > 1 && !doc.multi && (
        <section className="card pad">
          <h2 className="an-h3">Where the marks come from</h2>
          <p className="an-sub">Each bar is one year's marks split by subject, so you can see whether the balance between subjects has moved. Click a subject to open its own analysis.</p>
          <StackedYears rows={subjectShares(doc)} order={order} names={doc.subjects} />
          <p className="an-links">{order.map((s) => <Link key={s} className="chip" to={`/analysis/${exam}/${s}`}>{doc.subjects[s]} →</Link>)}</p>
        </section>
      )}
      {!subject && doc.multi && (
        <section className="card pad">
          <h2 className="an-h3">Pick a subject</h2>
          <p className="an-sub">This exam has a separate paper for each subject, so weightage only makes sense inside one.</p>
          <p className="an-links">{order.map((s) => <Link key={s} className="chip" to={`/analysis/${exam}/${s}`}>{doc.subjects[s]} <small>{papersIn(doc, s).length} papers</small></Link>)}</p>
        </section>
      )}

      {doc.earlier && !subject && <EarlierYears d={doc.earlier} exam={exam} />}

      {doc.difficulty && !subject && (
        <section className="card pad">
          <h2 className="an-h3">How hard each paper was</h2>
          <p className="an-sub">What coaching institutes and education sites said about each year and section. These are opinions, not official ratings, and they often disagree: a cell marked "sources differ" means two sources were at least two steps apart. Open the list underneath to read each source's own words.</p>
          <DifficultyGrid claims={doc.difficulty.claims} />
          <p className="an-basis">{doc.difficulty.note}</p>
        </section>
      )}

      {body && (
        <>
          <section className="card pad">
            <div className="an-bar">
              <div><h2 className="an-h3">{web ? 'Subject' : 'Chapter'} by year</h2><p className="an-sub">Darker = a bigger share of that year's {W.q}. The number is how many {W.q}; a dot means no paper that year. Click a name to open it.</p></div>
              <div className="an-ctl">
                {!subject && order.length > 1 && !doc.multi && (
                  <select aria-label="Subject" value={subj} onChange={(e) => setSubj(e.target.value)}><option value="">All subjects</option>{order.map((s) => <option key={s} value={s}>{doc.subjects[s]}</option>)}</select>
                )}
                <select aria-label="Sort chapters" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>{Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              </div>
            </div>
            <div className="an-tiers" role="group" aria-label="Filter by tier">
              <button type="button" className={`chip${tier === '' ? ' on' : ''}`} onClick={() => setTier('')}>All <small>{inScope.length}</small></button>
              {TIERS.map((t) => <button type="button" key={t} className={`chip${tier === t ? ' on' : ''}`} aria-pressed={tier === t} onClick={() => setTier(tier === t ? '' : t)}>{TIER_LABEL[t]} <small>{byTier(t).length}</small></button>)}
            </div>
            <Heatmap rows={list} years={ys} counts={counts} exam={exam} order={order} names={doc.subjects} max={max} />
            {flat.length > 30 && <button type="button" className="btn sm an-more" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show fewer' : `Show all ${flat.length} ${unit}`}</button>}
            {shown.length === 0 && <p className="an-sub">No {web ? 'subject' : 'chapter'} matches this filter.</p>}
          </section>

          <section className="an-cols">
            {TIERS.map((t) => (
              <div key={t} className={`card pad an-tier tier-${t}`}>
                <h3 className="an-h3"><TierPill tier={t} /> <small>{byTier(t).length}</small></h3>
                <p className="an-sub">{TIER_NOTE[t]}</p>
                <ul>{byTier(t).slice(0, 8).map((r) => <li key={r.key}><Link to={`/analysis/${exam}/${r.key}`}>{r.name}</Link><em>{pct(r.share, 1)}</em></li>)}</ul>
                {byTier(t).length > 8 && <small className="an-sub">+{byTier(t).length - 8} more in the table above</small>}
              </div>
            ))}
          </section>

          {tops.length > 0 && (
            <section className="card pad">
              <h2 className="an-h3">The most important topics</h2>
              <p className="an-sub">Single subtopics ranked by how many questions they produced across all years, with the chapter each sits in. Handy for deciding which corner of a big chapter to do first.</p>
              <HBars items={tops.map((t) => ({ label: `${t.name} · ${t.chapterName}`, value: t.n, text: `${pct(t.share, 1)} · ${t.n}` }))} />
            </section>
          )}

          <section className="an-cols three">
            <Movers title="Gaining weight" sub="Share of marks is climbing." empty="No chapter is clearly rising yet." rows={rising} exam={exam} note={(r) => <TrendPill trend={r.trend} />} />
            <Movers title="Losing weight" sub="Share of marks is shrinking." empty="No chapter is clearly falling." rows={falling} exam={exam} note={(r) => <TrendPill trend={r.trend} />} />
            <Movers title="Overdue" sub="Regular, but not seen for 2 or more years." empty="Nothing is overdue." rows={overdue} exam={exam} note={(r) => <small>last {r.last}</small>} />
          </section>

          <section className="card pad">
            <div className="an-bar">
              <div><h2 className="an-h3">Inside one year</h2><p className="an-sub">The ten {unit} that carried the most {W.q} in the year you pick.</p></div>
              <div className="an-ctl"><select aria-label="Year" value={pickY} onChange={(e) => setYear(+e.target.value)}>{ys.map((y) => <option key={y} value={y}>{y}</option>)}</select></div>
            </div>
            {yearRows.length ? <HBars items={yearRows.map((r) => ({ label: r.name, value: doc.chapters[r.key].y[pickY][1], text: web ? `${doc.chapters[r.key].y[pickY][0]} ${W.q}` : `${doc.chapters[r.key].y[pickY][0]} Q · ${doc.chapters[r.key].y[pickY][1]} marks` }))} /> : <p className="an-sub">No paper for this year.</p>}
          </section>

          {!web && (
            <>
              <section className="card pad">
                <h2 className="an-h3">Paper pattern over the years</h2>
                <p className="an-sub">Length, time and negative marking by year. A "changed" tag marks the year the format moved, so check it before comparing two years.</p>
                <PatternTable doc={doc} subject={subject} />
              </section>
              <section className="card pad">
                <h2 className="an-h3">Question types</h2>
                <p className="an-sub">How many answers were single-choice, multiple-select or numerical across all analysed papers.</p>
                <HBars items={Object.entries(types).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ label: { mcq: 'Single correct (MCQ)', msq: 'Multiple correct (MSQ)', nat: 'Numerical answer' }[k] ?? k, value: v, text: `${pct(v / typeTotal, 0)} · ${v.toLocaleString('en-IN')}` }))} />
              </section>
            </>
          )}
        </>
      )}
      <Basis d={doc} />
    </div>
  )
}

/** Older years from a published table, shown apart from the paper counts above because the source, subject names and units differ. */
function EarlierYears({ d, exam }: { d: AnalysisDoc; exam: string }) {
  const rows = useMemo(() => chapterRows(d), [d])
  const ys = years(d)
  const counts: Record<string, Record<number, number>> = {}
  for (const r of rows) counts[r.key] = Object.fromEntries(ys.map((y) => [y, d.chapters[r.key].y[y]?.[0] ?? 0]))
  const max = Math.max(...rows.flatMap((r) => r.series.filter((s): s is number => s != null)), 0.001)
  const sorted = [...rows].sort((a, b) => b.share - a.share)
  return (
    <section className="card pad">
      <h2 className="an-h3">Earlier years ({ver({ from: ys[0], to: ys[ys.length - 1] })}) <span className="an-pill src">Published data</span></h2>
      <p className="an-sub">Before the papers above, this is how marks were spread across subjects. It comes from <a href={d.web?.url} target="_blank" rel="noopener noreferrer">{d.web?.source}</a> (read {d.web?.retrieved}), not from papers we hold. {d.web?.note}</p>
      <Heatmap rows={sorted} years={ys} counts={counts} exam={exam} order={['web']} names={d.subjects} max={max} noLink />
    </section>
  )
}

function Movers({ title, sub, empty, rows, exam, note }: { title: string; sub?: string; empty: string; rows: ChapterRow[]; exam: string; note: (r: ChapterRow) => React.ReactNode }) {
  return (
    <div className="card pad an-mov">
      <h3 className="an-h3">{title}</h3>
      {sub && <p className="an-sub">{sub}</p>}
      {rows.length ? <ul>{rows.map((r) => <li key={r.key}><Link to={`/analysis/${exam}/${r.key}`}>{r.name}</Link>{note(r)}</li>)}</ul> : <p className="an-sub">{empty}</p>}
    </div>
  )
}

/** One row per year (several papers in a year are averaged), with a marker where the length or time changed from the year before. */
function PatternTable({ doc, subject }: { doc: AnalysisDoc; subject?: string }) {
  const rows = years(doc).map((y) => {
    const ps = subject ? papersIn(doc, subject, y) : doc.papers.filter((p) => p.year === y)
    const avg = (f: (p: AnalysisDoc['papers'][number]) => number) => ps.reduce((s, p) => s + f(p), 0) / (ps.length || 1)
    const neg = [...new Set(ps.flatMap((p) => Object.entries(p.negative).filter(([, v]) => v).map(([k, v]) => `${k.toUpperCase()} −${+(v as number).toFixed(2)}`)))]
    return { y, papers: ps.length, n: Math.round(avg((p) => (subject ? p.subjects[subject] ?? 0 : p.n))), marks: Math.round(avg((p) => p.marks)), dur: Math.round(avg((p) => p.duration ?? 0)), neg }
  }).filter((r) => r.papers)
  return (
    <div className="an-heat-wrap" tabIndex={0} role="region" aria-label="Paper pattern by year, scrolls sideways">
      <table className="an-table">
        <thead><tr><th scope="col">Year</th><th scope="col">Papers</th><th scope="col">Questions</th><th scope="col">Marks</th><th scope="col">Time</th><th scope="col">Negative marking</th></tr></thead>
        <tbody>
          {rows.map((r, i) => {
            const p = rows[i - 1], changed = p && (p.n !== r.n || p.dur !== r.dur)
            return <tr key={r.y}><th scope="row">{r.y}</th><td>{r.papers}</td><td>{r.n}{changed && p.n !== r.n && <span className="an-chg" title={`was ${p.n}`}> changed</span>}</td><td>{r.marks}</td><td>{r.dur ? `${r.dur} min` : '–'}{changed && p.dur !== r.dur && <span className="an-chg" title={`was ${p.dur} min`}> changed</span>}</td><td>{r.neg.length ? r.neg.join(' · ') : 'none'}</td></tr>
          })}
        </tbody>
      </table>
    </div>
  )
}

/* --------------------------------------------------------- chapter page */

export function AnalysisChapter() {
  const { exam, subject, chapter } = useParams()
  const { index } = useApp()
  const { doc, rows, err, retry } = useAnalysisDoc(exam)
  const key = `${subject}/${chapter}`
  const [sheet, setSheet] = useState(false)
  useEffect(() => { if (exam) fetchLearn().then((m) => setSheet(!!m.exams[exam]?.sheets[key])).catch(() => setSheet(false)) }, [exam, key])
  const row = rows.find((r) => r.key === key)
  useTitle(row ? `${row.name} · ${shortName(index?.taxonomy, exam ?? '')} analysis` : 'Analysis')
  if (err) return <ErrorState title="No analysis for this exam yet" message="Either it isn't ready or the connection dropped." onRetry={retry} />
  if (!doc || !index || !exam) return <Loading what="Loading analysis" />
  const c = doc.chapters[key]
  if (!c || !row) return <ErrorState title="That chapter isn't in this exam's analysis" message="Pick a chapter from the exam's analysis page." home />
  const web = doc.mode === 'web'
  const W = words(doc)
  const name = shortName(index.taxonomy, exam), ys = years(doc)
  const subs = subtopicRows(doc, key), br = breadth(doc, key)
  const nPapers = Math.round(row.appear * row.papers)
  const neighbours = rows.filter((r) => r.subject === row.subject && r.key !== key).sort((a, b) => b.share - a.share).slice(0, 6)
  const natShare = (c.ty.nat ?? 0) / c.n, msqShare = (c.ty.msq ?? 0) / c.n
  const practice = web ? `/practice/${exam}` : `/practice/${row.subject}/${key.split('/')[1]}`
  const crumbs = [{ to: '/analysis', label: 'Analysis' }, { to: `/analysis/${exam}`, label: name }, ...(web ? [] : [{ to: `/analysis/${exam}/${row.subject}`, label: row.subjectName }]), { label: row.name }]
  const lastSeen = row.last ? `last asked in ${row.last}` : ''
  return (
    <div className="an">
      <Crumbs items={crumbs} />
      <header className="page-head">
        <p className="eyebrow">{name}{web ? '' : ` · ${row.subjectName}`}</p>
        <h1>{row.name}</h1>
        <p><TierPill tier={row.tier} /> <TrendPill trend={row.trend} /> {!web && <DepthMeter depth={row.depth} />}</p>
        <p>{web
          ? `${row.name} appeared in ${nPapers} of ${row.papers} years of ${name}, worth about ${row.avgQ.toFixed(1)} ${W.Q} a year (${pct(row.share)} of the total).`
          : `${row.name} was asked in ${nPapers} of ${row.papers} ${name} papers (${lastSeen}), about ${row.avgQ.toFixed(1)} questions and ${row.avgMarks.toFixed(1)} marks a paper, ${pct(row.share)} of ${row.subjectName}'s marks. ${row.tier === 'must' ? 'It is one of the chapters to settle first.' : row.tier === 'frequent' ? 'It comes up in most papers, so it deserves steady time.' : row.tier === 'occasional' ? 'It comes and goes, so cover it after the heavier chapters.' : 'It is seldom asked, so leave it until the rest is solid.'}`}</p>
      </header>
      <ModeNote d={doc} />
      <div className="an-stats">
        <Stat k="Appeared in" v={`${nPapers} of ${row.papers}`} sub={`${web ? 'years' : 'papers'} · ${lastSeen || 'no recent paper'}`} />
        <Stat k={`${W.Qs} per ${web ? 'year' : 'paper'}`} v={row.avgQ.toFixed(1)} sub={web ? undefined : `${row.avgMarks.toFixed(1)} marks on average`} />
        <Stat k={`Share of ${W.q}`} v={pct(row.share)} sub="across the years analysed" />
        <Stat k="Next paper (estimate)" v={`~${Math.round(row.expect)} ${W.Q}`} sub="recent average, not a forecast" />
      </div>

      <section className="card pad">
        <div className="an-bar"><div><h2 className="an-h3">{W.Qs} by year</h2><p className="an-sub">One bar per year. An empty bar means the {web ? 'subject' : 'chapter'} was skipped; a missing bar means we hold no paper that year. The line shows its share of marks.</p></div><Spark values={row.series} label={`Share by year for ${row.name}`} /></div>
        <YearBars years={ys} values={ys.map((y) => (web || papersIn(doc, row.subject, y).length ? c.y[y]?.[0] ?? 0 : null))} unit={W.q} label={`${W.Qs} per year for ${row.name}`} />
      </section>

      {!web && (
        <section className="an-cols two">
          <div className="card pad">
            <h2 className="an-h3">What gets asked inside it</h2>
            <p className="an-sub">Asked from {br.asked} of {br.all} subtopics{br.asked === br.all ? ': the whole chapter is fair game.' : '. The rest have not appeared in these papers.'}</p>
            <HBars items={subs.slice(0, 10).map((s) => ({ label: s.name, value: s.n, text: `${pct(s.share, 0)} · ${s.n}` }))} />
            {subs.length > 10 && <small className="an-sub">+{subs.length - 10} subtopics asked less often</small>}
          </div>
          <div className="card pad">
            <h2 className="an-h3">How deep the questions go</h2>
            <p className="an-sub">Read from question style compared with this exam's other chapters, so it means "deeper than most", not "hard".</p>
            <dl className="an-dl">
              <dt>Level</dt><dd><DepthMeter depth={row.depth} /></dd>
              <dt>Numerical answers</dt><dd>{pct(natShare, 0)}{msqShare > 0 && ` · ${pct(msqShare, 0)} multi-select`}</dd>
              <dt>Marks per question</dt><dd>{(c.marks / c.n).toFixed(2)}</dd>
              <dt>Has a figure or diagram</dt><dd>{pct(c.fig / c.n, 0)}</dd>
              <dt>Average question length</dt><dd>{Math.round(c.stem / c.n)} characters</dd>
            </dl>
          </div>
        </section>
      )}

      {!web && subs.length > 1 && (
        <section className="card pad">
          <h2 className="an-h3">Subtopic by year</h2>
          <p className="an-sub">Which parts of the chapter were asked in which year. Rows that fill in recently are the ones to watch; rows that went quiet years ago can wait.</p>
          <SubHeat rows={subtopicYears(doc, key)} years={ys} />
        </section>
      )}

      <section className="card pad an-cta">
        <div><h2 className="an-h3">Put it to work</h2><p className="an-sub">{web ? `Practise ${name} questions, or read the cheat sheets.` : "Practise this chapter's questions, or read the one-page sheet if there is one."}</p></div>
        <div className="an-links">
          <Link className="btn primary" to={practice}>{web ? `Practise ${name}` : 'Practise this chapter'}</Link>
          {sheet && <Link className="btn" to={`/learn/${exam}/${key}`}>Cheat sheet</Link>}
          {!web && <Link className="btn ghost" to={`/analysis/${exam}/${row.subject}`}>All {row.subjectName} chapters</Link>}
        </div>
      </section>

      {neighbours.length > 0 && (
        <section className="card pad">
          <h2 className="an-h3">Other heavy {web ? 'subjects' : `chapters in ${row.subjectName}`}</h2>
          <ul className="an-near">{neighbours.map((r) => <li key={r.key}><Link to={`/analysis/${exam}/${r.key}`}>{r.name}</Link><Spark values={r.series} w={70} h={22} label={`Trend for ${r.name}`} /><em>{pct(r.share, 1)}</em></li>)}</ul>
        </section>
      )}
      <Basis d={doc} />
    </div>
  )
}
