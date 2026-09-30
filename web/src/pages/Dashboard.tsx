import { Link, useSearchParams } from 'react-router'
import { useTitle } from '../lib/useTitle'
import { useActiveExam, useApp, useFocus } from '../state'
import { LineChart, SHORT } from '../components/ui'
import { MockAnalysis } from '../components/MockAnalysis'
import { StudyPatterns } from '../components/StudyPatterns'
import { RevisionCard } from '../components/StudyCards'
import { chapterOf } from '../lib/content'
import { DAY, acc, accCls, ago, dayKey, examBreakdown, fmtDur, groupBy, latestByQ, pct, streak, weakSubtopics } from '../lib/stats'

const COLORS = ['var(--accent)', 'var(--eosin)', 'var(--ok)', 'var(--warn)']

export function Dashboard() {
  useTitle('Your progress')
  const { data, index } = useApp()
  const focus = useFocus(), activeExam = useActiveExam()
  const [sp, setSp] = useSearchParams()
  if (!data || !index) return null
  const tax = index.taxonomy, now = Date.now()
  // view: 'all' or one exam id. ?exam= wins, else the focus exam, else everything.
  const param = sp.get('exam')
  const view = param === 'all' ? 'all' : param && param in tax.exams ? param : activeExam ?? 'all'
  const targets = view === 'all' ? Object.keys(tax.exams) : [view]
  const breakdown = examBreakdown(data.attempts, data.mocks)
  const others = breakdown.map((r) => r.exam).filter((e) => !focus.includes(e) && e in tax.exams)
  const ex = view === 'all' ? '' : `?exam=${view}` // practice links stay inside the exam being viewed, even if it is not one of your focus exams
  const viewName = view === 'all' ? 'All exams' : SHORT[view] ?? tax.exams[view]
  const mine = data.attempts.filter((a) => a.exams.some((e) => targets.includes(e)))
  const latest = latestByQ(mine), solved = [...latest.values()]
  const a30 = acc(mine.filter((a) => a.at > now - 30 * DAY)), aPrev = acc(mine.filter((a) => a.at <= now - 30 * DAY && a.at > now - 60 * DAY))
  const st = streak(data.attempts)
  const ms = mine.reduce((s, a) => s + a.ms, 0)
  const msMonth = mine.filter((a) => a.at > now - 30 * DAY).reduce((s, a) => s + a.ms, 0)

  const chapters = [...groupBy(mine, (a) => `${a.subject}/${a.chapter}`)].map(([k, list]) => {
    const [s, c] = k.split('/'), done = solved.filter((a) => `${a.subject}/${a.chapter}` === k).length
    return { k, s, c, name: chapterOf(tax, s, c).chapter?.name ?? c, a: acc(list)!, n: list.length, done, total: Math.max(0, ...targets.map((e) => index.counts[e]?.[k]?.n ?? 0)) }
  }).sort((x, y) => y.a - x.a)
  const weak = weakSubtopics(mine)

  // activity: 18 weeks, columns = weeks starting Sunday
  const perDay = new Map<string, number>()
  for (const a of data.attempts) perDay.set(dayKey(a.at), (perDay.get(dayKey(a.at)) ?? 0) + 1)
  const start = new Date(); start.setHours(12, 0, 0, 0); start.setDate(start.getDate() - start.getDay() - 17 * 7)
  const days = Array.from({ length: 18 * 7 }, (_, i) => start.getTime() + i * DAY)
  const lvl = (n: number) => (n === 0 ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4)

  // weekly accuracy, 12 weeks
  const weeks = Array.from({ length: 12 }, (_, i) => now - (11 - i) * 7 * DAY)
  const trend = weeks.map((w) => acc(mine.filter((a) => a.at > w - 7 * DAY && a.at <= w)))
  const wl = weeks.map((w, i) => (i % 3 === 0 || i === 11 ? new Date(w).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ''))

  // mock history as % of max marks, one series per exam
  const done = data.mocks.filter((m) => m.submittedAt && m.result && targets.includes(m.exam)).sort((a, b) => a.submittedAt! - b.submittedAt!)
  const mExams = [...new Set(done.map((m) => m.exam))]
  const series = mExams.map((e, i) => ({ c: COLORS[i % COLORS.length], v: done.map((m) => (m.exam === e ? +((100 * m.result!.score) / m.result!.total).toFixed(1) : null)) }))

  // recent activity feed
  const feed = [
    ...[...groupBy(mine.filter((a) => a.mode === 'practice'), (a) => `${dayKey(a.at)}|${a.subject}/${a.chapter}`)].map(([k, l]) => ({
      at: Math.max(...l.map((a) => a.at)), text: <>Practised <b>{chapterOf(tax, l[0].subject, l[0].chapter).chapter?.name}</b> · {l.length} Q · {l.filter((a) => a.ok).length} correct</>, k,
    })),
    ...done.map((m) => ({ at: m.submittedAt!, text: <>Mock <Link to={`/result/${m.id}`}><b>{m.title}</b></Link> · {m.result!.score.toFixed(2)} / {m.result!.total} · {fmtDur(m.submittedAt! - m.startedAt)}</>, k: m.id })),
  ].sort((a, b) => b.at - a.at).slice(0, 7)
  const when = (t: number) => (dayKey(t) === dayKey(now) ? 'Today' : dayKey(t) === dayKey(now - DAY) ? 'Yesterday' : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }))

  const tabs = (
    <div className="dash-tabs" role="tablist" aria-label="Dashboard exam">
      <button role="tab" aria-selected={view === 'all'} className={`chip ${view === 'all' ? 'on' : ''}`} onClick={() => setSp({ exam: 'all' })}>All exams</button>
      {focus.map((e) => <button key={e} role="tab" aria-selected={view === e} className={`chip ${view === e ? 'on' : ''}`} onClick={() => setSp({ exam: e })}>{SHORT[e] ?? tax.exams[e]}</button>)}
      {others.length > 0 && (
        <select className="chip" aria-label="Other exams" value={others.includes(view) ? view : ''} onChange={(ev) => ev.target.value && setSp({ exam: ev.target.value })}>
          <option value="">+ {others.length} more</option>
          {others.map((e) => <option key={e} value={e}>{SHORT[e] ?? tax.exams[e]}</option>)}
        </select>
      )}
    </div>
  )

  if (!mine.length && !data.mocks.some((m) => m.submittedAt)) return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="page-head"><span className="eyebrow">Dashboard</span><h2>Your progress</h2></div>
      {tabs}
      <div className="card pad empty-dash">
        <h3>Nothing to chart yet</h3>
        <p>Once you answer questions, this page shows your accuracy by chapter, the subtopics to revise, your daily activity and your mock scores for {viewName}.</p>
        <div className="row"><Link className="btn primary" to="/practice">Start practising</Link><Link className="btn" to="/mocks">Take a mock test</Link></div>
      </div>
    </div>
  )

  return (
    <div>
      <div className="row between" style={{ marginBottom: 14 }}>
        <div className="page-head"><span className="eyebrow">Dashboard</span><h2>Your progress</h2></div>
        <span className="fine">Showing: {viewName}</span>
      </div>
      {tabs}
      <div className="kpis">
        <div className="card kpi"><div className="eyebrow">Questions solved</div><div className="v">{solved.length.toLocaleString()}</div><div className="d"><span className="up">+{solved.filter((a) => a.at > now - 7 * DAY).length}</span> this week</div></div>
        <div className="card kpi"><div className="eyebrow">Accuracy · 30 days</div><div className="v">{pct(a30)}</div><div className="d">{a30 != null && aPrev != null ? <><span className={a30 >= aPrev ? 'up' : 'down'}>{a30 >= aPrev ? '+' : '−'}{Math.abs(a30 - aPrev).toFixed(1)} pts</span> vs previous 30 d</> : 'all attempts, practice + mocks'}</div></div>
        <div className="card kpi"><div className="eyebrow">Streak</div><div className="v">{st.current} day{st.current === 1 ? '' : 's'}</div><div className="d">best {st.best} · any attempt counts as a day</div></div>
        <div className="card kpi"><div className="eyebrow">Time spent</div><div className="v">{fmtDur(ms)}</div><div className="d">{fmtDur(msMonth)} this month · {mine.length ? fmtDur(ms / mine.length) : '—'} per question</div></div>
      </div>
      {view === 'all' && breakdown.length > 0 && (
        <div className="card pad" style={{ marginBottom: 14 }}>
          <div className="sec-title"><span>By exam</span></div>
          <div className="tscroll">
            <table className="pattern breakdown">
              <thead><tr><th>Exam</th><th>Solved</th><th>Accuracy</th><th>Time</th><th>Mocks</th><th>Last active</th></tr></thead>
              <tbody>{breakdown.map((r) => (
                <tr key={r.exam}>
                  <td><Link to={`/dashboard?exam=${r.exam}`}>{SHORT[r.exam] ?? tax.exams[r.exam] ?? r.exam}</Link></td>
                  <td>{r.solved.toLocaleString()}</td><td><b className={`acc ${accCls(r.accuracy)}`}>{pct(r.accuracy)}</b></td><td>{fmtDur(r.ms)}</td>
                  <td>{r.mocks ? `${r.mocks} · avg ${Math.round(r.mockPct!)}%` : '—'}</td><td>{ago(r.last)}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      )}
      <div className="dash">
        <div className="c7 grid" style={{ alignContent: 'start' }}>
        <div className="card pad">
          <div className="sec-title"><span>Chapter strength</span><span className="band-legend"><span><i style={{ background: 'var(--bad)' }} />&lt;55%</span><span><i style={{ background: 'var(--warn)' }} />55–70%</span><span><i style={{ background: 'var(--ok)' }} />≥70%</span></span></div>
          <div className="strength">
            {chapters.map((c) => (
              <Link className="srow" key={c.k} to={`/practice/${c.s}/${c.c}${ex}`}>
                <span className="clamp1" title={c.name}>{c.name}</span>
                <span className="track"><i style={{ width: `${c.a}%`, background: `var(--${c.a >= 70 ? 'ok' : c.a >= 55 ? 'warn' : 'bad'})`, opacity: c.n < 20 ? 0.4 : 1 }} /></span>
                <span className={`acc ${accCls(c.a)}`}>{pct(c.a)}</span>
                <span className="cov">{c.done}/{c.total}</span>
              </Link>
            ))}
            {!chapters.length && <p className="muted">Practise some questions to see chapter strength.</p>}
          </div>
          <p className="fine" style={{ marginTop: 10 }}>Bar = accuracy over all attempts; right column = solved / total. Faded bars have fewer than 20 attempts, so read them as provisional.</p>
        </div>
          <RevisionCard exam={view === 'all' ? null : view} showEmpty />
        </div>
        <div className="c5 grid" style={{ alignContent: 'start' }}>
          <div className="card pad">
            <div className="sec-title"><span>Weak subtopics to revise</span></div>
            <div className="weak">
              {weak.slice(0, 6).map((w) => {
                const ch = chapterOf(tax, w.subject, w.chapter).chapter
                return <div key={w.k}><span><div className="t">{ch?.subtopics[w.subtopic] ?? w.subtopic}</div><div className="s">{ch?.name} · {w.n} attempts</div></span><span className={`acc ${accCls(w.a)}`}>{pct(w.a)}</span><Link className="btn sm" to={`/practice/${w.subject}/${w.chapter}?sub=${w.subtopic}&status=wrong${ex.replace('?', '&')}`}>Revise</Link></div>
              })}
              {!weak.length && <p className="muted">None yet.</p>}
            </div>
            <p className="fine" style={{ marginTop: 8 }}>Rule: accuracy &lt; 55% with ≥ 3 attempts, weakest first.</p>
          </div>
          <div className="card pad">
            <div className="sec-title"><span>Activity · last 18 weeks</span><span className="fine">questions / day</span></div>
            <div className="heat">{days.map((d) => { const n = perDay.get(dayKey(d)) ?? 0; return <i key={d} className={lvl(n) ? `l${lvl(n)}` : ''} title={`${dayKey(d)}: ${n} questions`} style={d > now ? { visibility: 'hidden' } : undefined} /> })}</div>
            <div className="row" style={{ gap: 4, fontSize: 11, color: 'var(--faint)', marginTop: 6 }}>less <span className="heat" style={{ gridTemplateRows: '1fr', display: 'inline-grid' }}><i /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /></span> more</div>
          </div>
        </div>
        <div className="card pad c6 chart">
          <div className="sec-title"><span>Accuracy trend · weekly</span><span className="lg"><span><i style={{ background: 'var(--accent)' }} />weekly</span><span><i style={{ background: 'var(--faint)' }} />70% goal</span></span></div>
          {trend.some((v) => v != null) ? <LineChart series={[{ v: trend, c: 'var(--accent)', area: true }]} labels={wl} min={0} max={100} ticks={[0, 25, 50, 75, 100]} goal={70} fmt={(v) => `${Math.round(v)}%`} /> : <p className="muted">No attempts in the last 12 weeks.</p>}
        </div>
        <div className="card pad c6 chart">
          <div className="sec-title"><span>Mock score history · % of max</span><span className="lg">{mExams.map((e, i) => <span key={e}><i style={{ background: COLORS[i % COLORS.length] }} />{SHORT[e] ?? e}</span>)}</span></div>
          {done.length ? <LineChart series={series} labels={done.map((m) => new Date(m.submittedAt!).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }))} min={-20} max={100} ticks={[0, 25, 50, 75, 100]} fmt={(v) => `${v}`} /> : <p className="muted">Finish a mock to start the history. <Link to="/mocks">Pick a paper →</Link></p>}
        </div>
        <MockAnalysis mocks={done} />
        <StudyPatterns attempts={mine} tax={tax} />
        <div className="card pad c6">
          <div className="sec-title"><span>Recent activity</span></div>
          <div className="feed">{feed.map((f) => <div key={f.k}><span className="when">{when(f.at)}</span><span>{f.text}</span></div>)}{!feed.length && <p className="muted">Nothing yet.</p>}</div>
        </div>
        <div className="card pad c6">
          <div className="sec-title"><span>Bookmarks</span><span className="fine">{data.bookmarks.length}</span></div>
          <div className="feed">
            {[...data.bookmarks].reverse().map((b) => <div key={b.qid}><span className="pill">{b.tag}</span><Link to={`/practice/${b.subject}/${b.chapter}?q=${encodeURIComponent(b.qid)}`}>{b.label}</Link></div>)}
            {!data.bookmarks.length && <p className="muted">No bookmarks yet.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
