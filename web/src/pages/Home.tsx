import { Link } from 'react-router'
import { useApp, useTargets } from '../state'
import { Bar, shortName } from '../components/ui'
import { chapterOf } from '../lib/content'
import { DAY, acc, accCls, ago, clock, latestByQ, pct, streak, weakSubtopics } from '../lib/stats'

const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening' }

export function Home() {
  const { data, index, setTargets } = useApp()
  const targets = useTargets()
  if (!data || !index) return null
  const tax = index.taxonomy, picked = data.profile.targets
  const mine = data.attempts.filter((a) => a.exams.some((e) => targets.includes(e)))
  const latest = latestByQ(mine)
  const week = [...latest.values()].filter((a) => a.at > Date.now() - 7 * DAY).length
  const a30 = acc(mine.filter((a) => a.at > Date.now() - 30 * DAY))
  const st = streak(data.attempts)
  const done = data.mocks.filter((m) => m.submittedAt && m.result).sort((a, b) => b.submittedAt! - a.submittedAt!)
  const lastPr = [...data.attempts].reverse().find((a) => a.mode === 'practice')
  const active = data.mocks.filter((m) => !m.submittedAt).sort((a, b) => b.startedAt - a.startedAt)[0]
  const toggle = (e: string) => setTargets(picked.includes(e) ? picked.filter((x) => x !== e) : [...picked, e])

  let cont = null
  if (lastPr) {
    const { chapter } = chapterOf(tax, lastPr.subject, lastPr.chapter)
    const key = `${lastPr.subject}/${lastPr.chapter}`
    const ch = [...latest.values()].filter((a) => `${a.subject}/${a.chapter}` === key)
    const total = Math.max(0, ...targets.map((e) => index.counts[e]?.[key]?.n ?? 0))
    const a = acc(ch)
    cont = (
      <div className="card">
        <span className="eyebrow">Practice · {tax.subjects.find((s) => s.id === lastPr.subject)?.name}</span>
        <h3>{chapter?.name ?? lastPr.chapter}</h3>
        <div className="row between muted" style={{ fontSize: 13 }}><span className="mono">{ch.length} / {total} solved</span><span>accuracy <b className={`acc ${accCls(a)}`}>{pct(a)}</b></span></div>
        <Bar v={total ? (100 * ch.length) / total : 0} />
        <div className="row"><Link className="btn primary sm" to={`/practice/${lastPr.subject}/${lastPr.chapter}?status=unsolved`}>Resume</Link><span className="fine">{ago(lastPr.at)}</span></div>
      </div>
    )
  }

  return (
    <div className="home">
      <div className="grid" style={{ gap: 22 }}>
        <div className="hello grid" style={{ gap: 10 }}>
          <h2 className="h-page">{greet()}, {data.profile.name.split(' ')[0]}</h2>
          <span className="eyebrow">Preparing for</span>
          <div className="target">
            {Object.entries(tax.exams).map(([id, name]) => (
              <button key={id} className={`chip ${picked.includes(id) ? 'on' : ''}`} aria-pressed={picked.includes(id)} onClick={() => toggle(id)}>{name}</button>
            ))}
          </div>
          {!picked.length && <p className="fine">Pick one or more exams to filter practice, syllabus and stats. Showing all for now.</p>}
        </div>
        {(cont || active) && (
          <div>
            <div className="sec-title">Continue where you left off</div>
            <div className="cont">
              {cont}
              {active && (
                <div className="card">
                  <span className="eyebrow">Mock in progress</span>
                  <h3>{active.title}</h3>
                  <div className="row between muted" style={{ fontSize: 13 }}>
                    <span className="mono">{Object.keys(active.answers).length} answered</span>
                    <span className="mono">{active.endsAt > Date.now() ? `${clock(active.endsAt - Date.now())} left` : 'time up'}</span>
                  </div>
                  <div className="row"><Link className="btn sm" to={`/mock/${active.exam}/${active.year}`}>Resume mock</Link><span className="fine">The timer keeps running while you're away</span></div>
                </div>
              )}
            </div>
          </div>
        )}
        <div className="stats4">
          <div><div className="stat-v">{latest.size.toLocaleString()}</div><div className="stat-l">questions solved</div><div className="stat-d">+{week} this week</div></div>
          <div><div className="stat-v">{pct(a30)}</div><div className="stat-l">accuracy, last 30 d</div></div>
          <div><div className="stat-v">{st.current} d</div><div className="stat-l">current streak</div><div className="fine">best {st.best} d</div></div>
          <div><div className="stat-v">{done[0]?.result ? done[0].result.score.toFixed(1) : '—'}</div><div className="stat-l">{done[0] ? `last mock /${done[0].result!.total} · ${shortName(tax, done[0].exam)} ${done[0].year}` : 'no mock yet'}</div></div>
        </div>
        <div className="entry">
          <Link to="/practice"><span className="eyebrow">Practice</span><h3>Question bank by exam</h3><span className="muted" style={{ fontSize: 14 }}>Each exam's syllabus, section by section: {targets.map((e) => shortName(tax, e)).join(', ')}. Filter by subtopic, source and what you got wrong.</span><span className="go">Choose an exam →</span></Link>
          <Link to="/mocks"><span className="eyebrow">PYQ mock tests</span><h3>Full papers, real timer</h3><span className="muted" style={{ fontSize: 14 }}>{index.papers.length} past papers with section tabs, palette and each exam's negative marking.</span><span className="go">Pick a paper →</span></Link>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <span className="eyebrow">Exam pages</span>
          {Object.keys(tax.exams).map((e) => <Link key={e} className="chip" to={`/exam/${e}`}>{shortName(tax, e)}</Link>)}
        </div>
      </div>
      <aside className="grid" style={{ alignContent: 'start' }}>
        <div className="card pad">
          <div className="sec-title">Revise today <Link to="/dashboard">All weak topics</Link></div>
          <div className="side-list">
            {weakSubtopics(mine).slice(0, 4).map((w) => (
              <div key={w.k}><Link to={`/practice/${w.subject}/${w.chapter}?sub=${w.subtopic}`}>{chapterOf(tax, w.subject, w.chapter).chapter?.subtopics[w.subtopic] ?? w.subtopic}</Link><span className={`acc ${accCls(w.a)}`}>{pct(w.a)}</span></div>
            ))}
            {!weakSubtopics(mine).length && <div className="muted">Nothing weak yet — practise a few chapters and weak subtopics show up here.</div>}
          </div>
        </div>
        <div className="card pad">
          <div className="sec-title">Bookmarked <Link to="/dashboard">{data.bookmarks.length}</Link></div>
          <div className="side-list" style={{ fontSize: 13.5 }}>
            {data.bookmarks.slice(-4).reverse().map((b) => (
              <div key={b.qid}><Link to={`/practice/${b.subject}/${b.chapter}?q=${encodeURIComponent(b.qid)}`} className="clamp1">{b.label}</Link><span className="pill">{b.tag}</span></div>
            ))}
            {!data.bookmarks.length && <div className="muted">Bookmark questions with the ribbon icon.</div>}
          </div>
        </div>
      </aside>
    </div>
  )
}
