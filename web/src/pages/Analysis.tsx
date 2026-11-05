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
  TIER_LABEL, breadth, chapterRows, insights, papersIn, subjectShares, subtopicRows, years,
  type AnalysisDoc, type AnalysisIndex, type ChapterRow, type Tier,
} from '../lib/analysis'
import { DepthMeter, Heatmap, HBars, Spark, StackedYears, TierPill, TrendPill, YearBars, pct } from '../components/analysis/charts'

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

/** The honest footnote under every analysis: what it is based on and what it is not. */
function Basis({ d }: { d: AnalysisDoc }) {
  const ys = years(d)
  return (
    <p className="an-basis">
      Based on {d.papers.length} previous-year paper{d.papers.length === 1 ? '' : 's'} ({ys[0]}–{ys[ys.length - 1]}), {Math.round(d.coverage * 100)}% of their questions. Question-bank practice questions are not counted.
      {d.sample && ' The papers we hold are only a sample of the real ones, so treat the shares as rough.'} Depth is read from how questions are written, not a difficulty rating, and expected counts are estimates from past papers.
    </p>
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
  const mine = data.exams.filter((e) => focus.includes(e.exam)), rest = data.exams.filter((e) => !focus.includes(e.exam))
  const card = (e: AnalysisIndex['exams'][number]) => (
    <Link key={e.exam} to={`/analysis/${e.exam}`} className="card pad card-link an-hubcard">
      <div className="an-hubcard-h"><b>{shortName(tax, e.exam)}</b>{e.sample && <span className="an-pill tier-rare">Sample</span>}</div>
      <small>{e.papers} paper{e.papers === 1 ? '' : 's'} · {ver(e)} · {e.questions.toLocaleString('en-IN')} questions</small>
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
        <p>Chapter weightage, trends and question style, read from every previous-year paper we hold. Free for everyone.</p>
      </header>
      {mine.length > 0 && <><h2 className="an-h2">Your exams</h2><div className="an-hubgrid">{mine.map(card)}</div></>}
      <h2 className="an-h2">{mine.length ? 'All other exams' : 'All exams'}</h2>
      <div className="an-hubgrid">{rest.map(card)}</div>
      {data.coming.length > 0 && (
        <p className="an-basis">Coming as chapter tagging finishes: {data.coming.map((c) => c.name).join(', ')}. We only publish trends for exams whose questions are nearly all sorted by chapter.</p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------ exam page */

type SortKey = 'weight' | 'often' | 'trend' | 'name'
const SORTS: Record<SortKey, string> = { weight: 'Heaviest first', often: 'Most regular', trend: 'Rising first', name: 'A to Z' }
const TIERS: Tier[] = ['must', 'frequent', 'occasional', 'rare']
const TREND_ORDER = { rising: 0, steady: 1, few: 2, falling: 3 }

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
  const [all25, setAll25] = useState(false)
  const [year, setYear] = useState<number | null>(null)
  const tax = index?.taxonomy
  const name = exam ? shortName(tax, exam) : ''
  useTitle(doc ? `${name} analysis${subject ? ` · ${doc.subjects[subject] ?? subject}` : ''}` : 'Analysis')
  if (err) return <ErrorState title="No analysis for this exam yet" message="Either it isn't ready or the connection dropped." onRetry={retry} />
  if (!doc || !tax || !exam) return <Loading what="Loading analysis" />
  if (subject && !doc.subjects[subject]) return <ErrorState title="That subject isn't in this exam" message="Pick a subject from the exam's analysis page." home />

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
  const sorted = [...shown].sort((a, b) => order.indexOf(a.subject) - order.indexOf(b.subject) || cmp[sort](a, b))
  const flat = sorted
  const list = all25 || flat.length <= 30 ? flat : flat.slice(0, 30)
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

  return (
    <div className="an">
      <Crumbs items={[{ to: '/analysis', label: 'Analysis' }, ...(subject ? [{ to: `/analysis/${exam}`, label: name }, { label: doc.subjects[subject] }] : [{ label: name }])]} />
      <header className="page-head">
        <p className="eyebrow">{subject ? `${name} · subject analysis` : 'Exam analysis'}</p>
        <h1>{subject ? `${doc.subjects[subject]} in ${name}` : `${name}: what gets asked`}</h1>
        <p>{papers.length} paper{papers.length === 1 ? '' : 's'}, {ver({ from: ys[0], to: ys[ys.length - 1] })}. {doc.sample && <b className="an-warn">Sample only: we hold part of each real paper.</b>}</p>
      </header>

      <div className="an-stats">
        <Stat k="Papers analysed" v={String(papers.length)} sub={ver({ from: ys[0], to: ys[ys.length - 1] })} />
        <Stat k="Questions counted" v={inScope.reduce((s, r) => s + doc.chapters[r.key].n, 0).toLocaleString('en-IN')} sub={`across ${inScope.length} chapters`} />
        <Stat k="Typical paper" v={latest ? `${latest.n} Qs` : '–'} sub={latest ? `${latest.marks} marks${latest.duration ? ` · ${latest.duration} min` : ''}` : undefined} />
        <Stat k="Must-do chapters" v={String(byTier('must').length)} sub="regular and heavy" />
      </div>

      {lines.length > 0 && (
        <section className="card pad an-insights" aria-label="Key findings">
          <h2 className="an-h3">What stands out</h2>
          <ul>{lines.map((l, i) => <li key={i}>{l}</li>)}</ul>
        </section>
      )}

      {!subject && order.length > 1 && !doc.multi && (
        <section className="card pad">
          <h2 className="an-h3">Where the marks come from</h2>
          <p className="an-sub">Each bar is one year's marks split by subject. Click a subject below to open its own analysis.</p>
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

      {(subject || !doc.multi) && (
        <>
          <section className="card pad">
            <div className="an-bar">
              <div><h2 className="an-h3">Chapter by year</h2><p className="an-sub">Darker = a bigger share of that year's marks. The number is how many questions.</p></div>
              <div className="an-ctl">
                {!subject && order.length > 1 && (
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
            {flat.length > 30 && <button type="button" className="btn sm an-more" onClick={() => setAll25(!all25)}>{all25 ? 'Show fewer' : `Show all ${flat.length} chapters`}</button>}
            {list.length === 0 && <p className="an-sub">No chapter matches this filter.</p>}
          </section>

          <section className="an-cols">
            {TIERS.map((t) => (
              <div key={t} className={`card pad an-tier tier-${t}`}>
                <h3 className="an-h3"><TierPill tier={t} /> <small>{byTier(t).length}</small></h3>
                <p className="an-sub">{{ must: 'Asked almost every paper, and heavy.', frequent: 'Shows up in most papers.', occasional: 'Appears now and then.', rare: 'Seldom asked.' }[t]}</p>
                <ul>{byTier(t).slice(0, 8).map((r) => <li key={r.key}><Link to={`/analysis/${exam}/${r.key}`}>{r.name}</Link><em>{pct(r.share, 1)}</em></li>)}</ul>
                {byTier(t).length > 8 && <small className="an-sub">+{byTier(t).length - 8} more in the table above</small>}
              </div>
            ))}
          </section>

          <section className="an-cols three">
            <Movers title="Gaining weight" empty="No chapter is clearly rising yet." rows={rising} exam={exam} note={(r) => <TrendPill trend={r.trend} />} />
            <Movers title="Losing weight" empty="No chapter is clearly falling." rows={falling} exam={exam} note={(r) => <TrendPill trend={r.trend} />} />
            <Movers title="Overdue" sub="Regular chapters not seen for 2 or more years" empty="Nothing is overdue." rows={overdue} exam={exam} note={(r) => <small>last {r.last}</small>} />
          </section>

          <section className="card pad">
            <div className="an-bar">
              <div><h2 className="an-h3">Inside one year</h2><p className="an-sub">The ten chapters that carried the most marks.</p></div>
              <div className="an-ctl"><select aria-label="Year" value={pickY} onChange={(e) => setYear(+e.target.value)}>{ys.map((y) => <option key={y} value={y}>{y}</option>)}</select></div>
            </div>
            {yearRows.length ? <HBars items={yearRows.map((r) => ({ label: r.name, value: doc.chapters[r.key].y[pickY][1], text: `${doc.chapters[r.key].y[pickY][0]} Q · ${doc.chapters[r.key].y[pickY][1]} marks` }))} /> : <p className="an-sub">No paper for this year.</p>}
          </section>

          <section className="card pad">
            <h2 className="an-h3">Paper pattern over the years</h2>
            <p className="an-sub">Check a change in length, time or marking before comparing years.</p>
            <PatternTable doc={doc} subject={subject} />
          </section>

          <section className="card pad">
            <h2 className="an-h3">Question types</h2>
            <p className="an-sub">Multiple-choice, multiple-select and numerical answers across all analysed papers.</p>
            <HBars items={Object.entries(types).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ label: { mcq: 'Single correct (MCQ)', msq: 'Multiple correct (MSQ)', nat: 'Numerical answer' }[k] ?? k, value: v, text: `${pct(v / typeTotal, 0)} · ${v.toLocaleString('en-IN')}` }))} />
          </section>
        </>
      )}
      <Basis d={doc} />
    </div>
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
  if (!c || !row) return <ErrorState title="That chapter isn't in this exam's papers" message="Pick a chapter from the exam's analysis page." home />
  const name = shortName(index.taxonomy, exam), ys = years(doc)
  const subs = subtopicRows(doc, key), br = breadth(doc, key)
  const nPapers = Math.round(row.appear * row.papers)
  const neighbours = rows.filter((r) => r.subject === row.subject && r.key !== key).sort((a, b) => b.share - a.share).slice(0, 6)
  const natShare = (c.ty.nat ?? 0) / c.n, msqShare = (c.ty.msq ?? 0) / c.n
  return (
    <div className="an">
      <Crumbs items={[{ to: '/analysis', label: 'Analysis' }, { to: `/analysis/${exam}`, label: name }, { to: `/analysis/${exam}/${row.subject}`, label: row.subjectName }, { label: row.name }]} />
      <header className="page-head">
        <p className="eyebrow">{name} · {row.subjectName}</p>
        <h1>{row.name}</h1>
        <p><TierPill tier={row.tier} /> <TrendPill trend={row.trend} /> <DepthMeter depth={row.depth} /></p>
      </header>
      <div className="an-stats">
        <Stat k="Asked in" v={`${nPapers} of ${row.papers}`} sub={`papers · last in ${row.last}`} />
        <Stat k="Questions per paper" v={row.avgQ.toFixed(1)} sub={`${row.avgMarks.toFixed(1)} marks on average`} />
        <Stat k="Share of marks" v={pct(row.share)} sub="of all marks in these papers" />
        <Stat k="Next paper (estimate)" v={`~${Math.round(row.expect)} Qs`} sub="if the recent pattern holds" />
      </div>

      <section className="card pad">
        <div className="an-bar"><div><h2 className="an-h3">Questions by year</h2><p className="an-sub">A gap means the chapter was skipped that year. A blank year means we hold no paper.</p></div><Spark values={row.series} label={`Share of marks by year for ${row.name}`} /></div>
        <YearBars years={ys} values={ys.map((y) => (papersIn(doc, row.subject, y).length ? c.y[y]?.[0] ?? 0 : null))} unit="questions" label={`Questions per year for ${row.name}`} />
      </section>

      <section className="an-cols two">
        <div className="card pad">
          <h2 className="an-h3">What gets asked inside it</h2>
          <p className="an-sub">Asked from {br.asked} of {br.all} subtopics{br.asked === br.all ? ': the whole chapter is fair game.' : '.'}</p>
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

      <section className="card pad an-cta">
        <div><h2 className="an-h3">Put it to work</h2><p className="an-sub">Practise this chapter's questions, or read the one-page sheet if there is one.</p></div>
        <div className="an-links">
          <Link className="btn primary" to={`/practice/${row.subject}/${key.split('/')[1]}`}>Practise this chapter</Link>
          {sheet && <Link className="btn" to={`/learn/${exam}/${key}`}>Cheat sheet</Link>}
          <Link className="btn ghost" to={`/analysis/${exam}/${row.subject}`}>All {row.subjectName} chapters</Link>
        </div>
      </section>

      {neighbours.length > 0 && (
        <section className="card pad">
          <h2 className="an-h3">Other heavy chapters in {row.subjectName}</h2>
          <ul className="an-near">{neighbours.map((r) => <li key={r.key}><Link to={`/analysis/${exam}/${r.key}`}>{r.name}</Link><Spark values={r.series} w={70} h={22} label={`Trend for ${r.name}`} /><em>{pct(r.share, 1)}</em></li>)}</ul>
        </section>
      )}
      <Basis d={doc} />
    </div>
  )
}
