import { Link, useSearchParams } from 'react-router'
import { useTitle } from '../lib/useTitle'
import { useActiveExam, useApp } from '../state'
import { LineChart, examSections, shortName } from '../components/ui'
import { MockAnalysis } from '../components/MockAnalysis'
import { TestSeriesAnalysis } from '../components/TestSeriesAnalysis'
import { StudyPatterns } from '../components/StudyPatterns'
import { GoalCard, RevisionCard } from '../components/StudyCards'
import { BookmarksCard } from '../components/BookmarksCard'
import { ReadinessCard } from '../components/Readiness'
import { openPicker } from '../components/ExamPicker'
import { chapterOf } from '../lib/content'
import { isCustom } from '../lib/customTest'
import { doneRuns } from '../lib/testSeries'
import { progressStory } from '../lib/dashStory'
import { DAY, acc, accCls, ago, dayKey, examBreakdown, fmtDur, groupBy, latestByQ, pct, streak, weakSubtopics } from '../lib/stats'

const COLORS = ['var(--accent)', 'var(--eosin)', 'var(--ok)', 'var(--hl-strong)']
const TABS = [['overview', 'Overview'], ['mocks', 'Mocks'], ['tests', 'Test series'], ['habits', 'Habits']] as const
type Tab = (typeof TABS)[number][0]
/** Accuracy band of a chapter square: 0 = not started. */
const band = (a: number | null, n: number) => (!n || a == null ? 0 : a < 55 ? 1 : a < 70 ? 2 : a < 85 ? 3 : 4)

export function Dashboard() {
  useTitle('Your progress')
  const { data, index } = useApp()
  const activeExam = useActiveExam()
  const [sp, setSp] = useSearchParams()
  if (!data || !index) return null
  const tax = index.taxonomy, now = Date.now()
  // The exam is the one picked in the header switcher; ?exam= (a link from elsewhere) or ?exam=all overrides it.
  const param = sp.get('exam')
  const view = param === 'all' ? 'all' : param && param in tax.exams ? param : activeExam ?? 'all'
  const tab: Tab = (TABS.find(([k]) => k === sp.get('tab'))?.[0]) ?? 'overview'
  const go = (k: Tab) => { const n = new URLSearchParams(sp); if (k === 'overview') n.delete('tab'); else n.set('tab', k); setSp(n, { replace: true }) }
  const targets = view === 'all' ? Object.keys(tax.exams) : [view]
  const ex = view === 'all' ? '' : `?exam=${view}`
  const viewName = view === 'all' ? 'all your exams' : shortName(tax, view)
  const mine = data.attempts.filter((a) => a.exams.some((e) => targets.includes(e)))
  const latest = latestByQ(mine), solved = [...latest.values()]
  const a30 = acc(mine.filter((a) => a.at > now - 30 * DAY)), aPrev = acc(mine.filter((a) => a.at <= now - 30 * DAY && a.at > now - 60 * DAY))
  const st = streak(data.attempts)
  const ms = mine.reduce((s, a) => s + a.ms, 0), msMonth = mine.filter((a) => a.at > now - 30 * DAY).reduce((s, a) => s + a.ms, 0)
  const done = data.mocks.filter((m) => m.submittedAt && m.result && !isCustom(m) && targets.includes(m.exam)).sort((a, b) => a.submittedAt! - b.submittedAt!)
  const testRuns = doneRuns(data.mocks).filter((m) => targets.includes(m.exam))
  const story = progressStory(mine, (s) => tax.subjects.find((x) => x.id === s)?.name ?? s, (s, c) => chapterOf(tax, s, c).chapter?.name ?? c, now)

  const head = (
    <div className="dhead">
      <div className="page-head">
        <span className="eyebrow">Dashboard</span>
        <h1>Your progress{view === 'all' ? '' : ` in ${shortName(tax, view)}`}</h1>
      </div>
      <div className="row">
        {view === 'all'
          ? activeExam && <button className="btn sm" onClick={() => setSp({}, { replace: true })}>Back to {shortName(tax, activeExam)}</button>
          : <button className="btn sm ghost" onClick={() => setSp({ exam: 'all' }, { replace: true })}>All exams together</button>}
        {!activeExam && <button className="btn sm primary" onClick={openPicker}>Pick your exams</button>}
      </div>
    </div>
  )

  if (!mine.length && !data.mocks.some((m) => m.submittedAt && targets.includes(m.exam))) return (
    <div className="grid" style={{ gap: 16 }}>
      {head}
      <div className="card pad empty-dash">
        <h3>Nothing to show for {viewName} yet</h3>
        <p>Answer a few questions and this page explains your progress: a summary of the week, a map of your syllabus by accuracy, the topics to revise, your activity and your mock scores.</p>
        <div className="row"><Link className="btn primary" to={view === 'all' ? '/practice' : `/practice/${view}`}>Start practising</Link><Link className="btn" to="/mocks">Take a mock test</Link></div>
      </div>
    </div>
  )

  const weekSolved = solved.filter((a) => a.at > now - 7 * DAY).length
  return (
    <div className="dash2">
      {head}
      <section className="card story">
        <p className="story-t">{story.map((p, i) => p.tone ? <strong key={i} className={`t-${p.tone}`}>{p.t}</strong> : <span key={i}>{p.t}</span>)}</p>
        <dl className="kfig">
          <div><dt>Solved</dt><dd className="num">{solved.length.toLocaleString('en-IN')}</dd><span className={weekSolved ? 'up' : ''}>{weekSolved ? `+${weekSolved.toLocaleString('en-IN')} this week` : 'none this week'}</span></div>
          <div><dt>Accuracy, 30 days</dt><dd className="num">{pct(a30)}</dd><span className={a30 != null && aPrev != null ? (a30 >= aPrev ? 'up' : 'down') : ''}>{a30 != null && aPrev != null ? `${a30 >= aPrev ? '+' : '−'}${Math.abs(a30 - aPrev).toFixed(1)} pts vs the 30 before` : 'practice and mocks'}</span></div>
          <div><dt>Time spent</dt><dd className="num">{fmtDur(ms)}</dd><span>{fmtDur(msMonth)} this month{mine.length ? ` · ${fmtDur(ms / mine.length)} a question` : ''}</span></div>
          <div><dt>Streak</dt><dd className="num">{st.current} day{st.current === 1 ? '' : 's'}</dd><span>best {st.best} · any question counts</span></div>
        </dl>
      </section>

      <nav className="dtabs" role="tablist" aria-label="Dashboard sections">
        {TABS.map(([k, label]) => {
          const n = k === 'mocks' ? done.length : k === 'tests' ? testRuns.length : null
          return <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => go(k)}>{label}{n ? <small className="num">{n}</small> : null}</button>
        })}
      </nav>

      {tab === 'overview' && <Overview view={view} targets={targets} ex={ex} mine={mine} solvedIds={latest} />}
      {tab === 'mocks' && <MocksTab done={done} />}
      {tab === 'tests' && (
        <div className="dgrid">{testRuns.length ? <TestSeriesAnalysis runs={testRuns} attempts={mine} tax={tax} exam={view === 'all' ? '' : view} /> : <DEmpty title="No test series runs yet" to={view === 'all' ? '/tests' : '/tests'} cta="Open Test series">Ready-made and custom tests you finish show up here, with how each went and which topics cost marks.</DEmpty>}</div>
      )}
      {tab === 'habits' && (
        <div className="dgrid">
          {mine.length >= 10 ? <StudyPatterns attempts={mine} tax={tax} /> : <DEmpty title="Not enough to call it a pattern yet" to={ex ? `/practice/${view}` : '/practice'} cta="Practise">After 10 questions this shows when you study, on which days, and where your time goes.</DEmpty>}
          <div className="c6"><GoalCard /></div>
          <div className="c6"><ReadinessCard exams={view === 'all' ? Object.keys(tax.exams).filter((e) => data.profile.targets.includes(e)).slice(0, 3) : [view]} /></div>
        </div>
      )}
      {view === 'all' && <Breakdown />}
    </div>
  )
}

function DEmpty({ title, children, to, cta }: { title: string; children: React.ReactNode; to: string; cta: string }) {
  return <div className="card pad c12 dempty"><h3>{title}</h3><p>{children}</p><Link className="btn sm" to={to}>{cta}</Link></div>
}

function Overview({ view, targets, ex, mine, solvedIds }: { view: string; targets: string[]; ex: string; mine: import('../lib/types').Attempt[]; solvedIds: Map<string, import('../lib/types').Attempt> }) {
  const { data, index } = useApp()
  const tax = index!.taxonomy, now = Date.now()
  const byChap = groupBy(mine, (a) => `${a.subject}/${a.chapter}`)
  const solvedBy = groupBy([...solvedIds.values()], (a) => `${a.subject}/${a.chapter}`)
  const total = (k: string) => Math.max(0, ...targets.map((e) => index!.counts[e]?.[k]?.n ?? 0))
  // syllabus map: the exam's own sections, or subjects when looking at every exam together
  const rows = view === 'all'
    ? tax.subjects.map((s) => ({ id: s.id, name: s.name, keys: s.chapters.map((c) => `${s.id}/${c.id}`).filter((k) => byChap.has(k)) })).filter((r) => r.keys.length)
    : examSections(tax, view).map((s) => ({ id: s.id, name: s.name, keys: s.chapters.map(({ subject, ch }) => `${subject}/${ch.id}`).filter((k) => total(k) > 0) })).filter((r) => r.keys.length)
  const secAcc = rows.map((r) => { const l = r.keys.flatMap((k) => byChap.get(k) ?? []); return { ...r, n: l.length, a: acc(l) } }).filter((r) => r.n)
  const weak = weakSubtopics(mine)

  const perDay = new Map<string, number>()
  for (const a of mine) perDay.set(dayKey(a.at), (perDay.get(dayKey(a.at)) ?? 0) + 1)
  const start = new Date(); start.setHours(12, 0, 0, 0); start.setDate(start.getDate() - start.getDay() - 17 * 7)
  const days = Array.from({ length: 18 * 7 }, (_, i) => start.getTime() + i * DAY)
  const lvl = (n: number) => (n === 0 ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4)
  const active = days.filter((d) => d <= now && (perDay.get(dayKey(d)) ?? 0) > 0).length
  const weeks = Array.from({ length: 12 }, (_, i) => now - (11 - i) * 7 * DAY)
  const trend = weeks.map((w) => acc(mine.filter((a) => a.at > w - 7 * DAY && a.at <= w)))
  const wl = weeks.map((w, i) => (i % 3 === 0 || i === 11 ? new Date(w).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ''))

  const mocks = data!.mocks.filter((m) => m.submittedAt && m.result && targets.includes(m.exam))
  const feed = [
    ...[...groupBy(mine.filter((a) => a.mode === 'practice'), (a) => `${dayKey(a.at)}|${a.subject}/${a.chapter}`)].map(([k, l]) => ({
      at: Math.max(...l.map((a) => a.at)), k, text: <>Practised <b>{chapterOf(tax, l[0].subject, l[0].chapter).chapter?.name}</b>: {l.length} question{l.length === 1 ? "" : "s"}, {l.filter((a) => a.ok).length} right</>,
    })),
    ...mocks.map((m) => ({ at: m.submittedAt!, k: m.id, text: <>{isCustom(m) ? 'Test' : 'Mock'} <Link to={`/result/${m.id}`}><b>{m.title}</b></Link>: {m.result!.score.toFixed(2)} of {m.result!.total} in {fmtDur(m.submittedAt! - m.startedAt)}</> })),
  ].sort((a, b) => b.at - a.at).slice(0, 7)
  const when = (t: number) => (dayKey(t) === dayKey(now) ? 'Today' : dayKey(t) === dayKey(now - DAY) ? 'Yesterday' : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }))

  return (
    <div className="dgrid">
      <section className="card pad c8">
        <div className="sec-title"><span>Syllabus map</span><span className="fine">one square per chapter · tap one to practise it</span></div>
        <div className="smap">
          {rows.map((r) => (
            <div key={r.id} className="smap-r">
              <span className="smap-n clamp1" title={r.name}>{r.name}</span>
              <span className="smap-c">
                {r.keys.map((k) => {
                  const l = byChap.get(k) ?? [], a = acc(l), b = band(a, l.length), [s, c] = k.split('/')
                  const name = chapterOf(tax, s, c).chapter?.name ?? c
                  return <Link key={k} to={`/practice/${k}${ex}`} className={`sq b${b}${l.length && l.length < 10 ? ' few' : ''}`} title={`${name}: ${l.length ? `${pct(a)} right over ${l.length} attempts, ${solvedBy.get(k)?.length ?? 0} of ${total(k)} solved` : 'not started'}`} aria-label={`${name}, ${l.length ? pct(a) : 'not started'}`} />
                })}
              </span>
            </div>
          ))}
        </div>
        <div className="sq-key"><span><i className="sq b0" />not started</span><span><i className="sq b1" />under 55%</span><span><i className="sq b2" />55–70%</span><span><i className="sq b3" />70–85%</span><span><i className="sq b4" />85% and up</span><span><i className="sq b3 few" />under 10 attempts</span></div>
      </section>
      <section className="card pad c4">
        <div className="sec-title"><span>Accuracy by {view === 'all' ? 'subject' : 'section'}</span></div>
        <div className="sacc">
          {secAcc.map((r) => (
            <div key={r.id}>
              <span className="sacc-t"><b className="clamp1">{r.name}</b><span className={`acc ${accCls(r.a)}`}>{pct(r.a)}</span></span>
              <span className="sacc-bar"><i style={{ width: `${r.a ?? 0}%` }} className={`b${band(r.a, r.n)}`} /><em style={{ left: '70%' }} title="70% goal" /></span>
              <small className="num">{r.n.toLocaleString('en-IN')} attempts</small>
            </div>
          ))}
          {!secAcc.length && <p className="muted">Practise a section to see it here.</p>}
        </div>
      </section>
      <section className="card pad c7 chart">
        <div className="sec-title"><span>Accuracy, week by week</span><span className="lg"><span><i style={{ background: 'var(--accent)' }} />weekly</span><span><i style={{ background: 'var(--faint)' }} />70% goal</span></span></div>
        {trend.some((v) => v != null) ? <LineChart series={[{ v: trend, c: 'var(--accent)', area: true }]} labels={wl} min={0} max={100} ticks={[0, 25, 50, 75, 100]} goal={70} fmt={(v) => `${Math.round(v)}%`} /> : <p className="muted">No attempts in the last 12 weeks.</p>}
      </section>
      <section className="card pad c5">
        <div className="sec-title"><span>Last 18 weeks</span><span className="fine">{active} active day{active === 1 ? '' : 's'}</span></div>
        <div className="heat">{days.map((d) => { const n = perDay.get(dayKey(d)) ?? 0; return <i key={d} className={lvl(n) ? `l${lvl(n)}` : ''} title={`${dayKey(d)}: ${n} questions`} style={d > now ? { visibility: 'hidden' } : undefined} /> })}</div>
        <div className="heat-key">less <span className="heat"><i /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /></span> more</div>
      </section>
      <section className="card pad c6">
        <div className="sec-title"><span>Topics to revise</span><span className="fine">under 55% after 3 tries</span></div>
        <div className="weak">
          {weak.slice(0, 6).map((w) => {
            const ch = chapterOf(tax, w.subject, w.chapter).chapter
            return <div key={w.k}><span><div className="t">{ch?.subtopics[w.subtopic] ?? w.subtopic}</div><div className="s">{ch?.name} · {w.n} attempts</div></span><span className={`acc ${accCls(w.a)}`}>{pct(w.a)}</span><Link className="btn sm" to={`/practice/${w.subject}/${w.chapter}?sub=${w.subtopic}&status=wrong${ex.replace('?', '&')}`}>Revise</Link></div>
          })}
          {!weak.length && <p className="muted">Nothing weak right now. Topics show up here once you get under 55% of them right.</p>}
        </div>
      </section>
      <div className="c6"><RevisionCard exam={view === 'all' ? null : view} showEmpty /></div>
      <section className="card pad c6">
        <div className="sec-title"><span>Recent activity</span></div>
        <div className="feed">{feed.map((f) => <div key={f.k}><span className="when">{when(f.at)}</span><span>{f.text}</span></div>)}{!feed.length && <p className="muted">Nothing yet.</p>}</div>
      </section>
      <div className="c6"><BookmarksCard limit={5} /></div>
    </div>
  )
}

function MocksTab({ done }: { done: import('../lib/types').MockSession[] }) {
  const { index } = useApp()
  const tax = index!.taxonomy
  if (!done.length) return <div className="dgrid"><DEmpty title="No mocks finished yet" to="/mocks" cta="Pick a past paper">Full past papers you finish show up here with the score trend, section-wise marks and where time went.</DEmpty></div>
  const exams = [...new Set(done.map((m) => m.exam))]
  const series = exams.map((e, i) => ({ c: COLORS[i % COLORS.length], v: done.map((m) => (m.exam === e ? +((100 * m.result!.score) / m.result!.total).toFixed(1) : null)) }))
  return (
    <div className="dgrid">
      <section className="card pad c12 chart">
        <div className="sec-title"><span>Mock scores<span className="h-sub">percent of the maximum marks, past papers</span></span><span className="lg">{exams.map((e, i) => <span key={e}><i style={{ background: COLORS[i % COLORS.length] }} />{shortName(tax, e)}</span>)}</span></div>
        <LineChart series={series} labels={[]} xs={done.map((m) => m.submittedAt!)} min={-20} max={100} ticks={[0, 25, 50, 75, 100]} fmt={(v) => `${v}`} />
      </section>
      <MockAnalysis mocks={done} />
    </div>
  )
}

function Breakdown() {
  const { data, index } = useApp()
  const tax = index!.taxonomy
  const rows = examBreakdown(data!.attempts, data!.mocks)
  if (!rows.length) return null
  return (
    <section className="card pad">
      <div className="sec-title"><span>By exam</span></div>
      <div className="tscroll">
        <table className="pattern breakdown">
          <thead><tr><th>Exam</th><th>Solved</th><th>Accuracy</th><th>Time</th><th title="Full past-paper mocks">Mocks</th><th title="Test series: ready-made and your own tests">Tests</th><th>Last active</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.exam}>
              <td><Link to={`/dashboard?exam=${r.exam}`}>{tax.exams[r.exam] ? shortName(tax, r.exam) : r.exam}</Link></td>
              <td>{r.solved.toLocaleString('en-IN')}</td><td><b className={`acc ${accCls(r.accuracy)}`}>{pct(r.accuracy)}</b></td><td>{fmtDur(r.ms)}</td>
              <td>{r.mocks ? `${r.mocks} · avg ${Math.round(r.mockPct!)}%` : '—'}</td><td>{r.tests ? `${r.tests} · avg ${Math.round(r.testPct!)}%` : '—'}</td><td>{ago(r.last)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  )
}
