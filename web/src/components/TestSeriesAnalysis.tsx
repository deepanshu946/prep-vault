import { Link } from 'react-router'
import { LineChart } from './ui'
import { KIND_LABEL, GROUP_LABEL, groupOf, type TestGroup } from '../lib/customTest'
import { chapterOf } from '../lib/content'
import { activeElapsedMs } from '../lib/sectional'
import { accCls, fmtDur, pct } from '../lib/stats'
import { byGroup, scorePct, seriesStats, testAttempts, weakChapters } from '../lib/testSeries'
import type { Attempt, MockSession, Taxonomy } from '../lib/types'

const COLOR: Record<TestGroup, string> = { full: 'var(--accent)', topic: 'var(--ok)', own: 'var(--eosin)' }
const PILL: Record<TestGroup, string> = { full: 'acc', topic: 'ok', own: '' }

/**
 * Dashboard: everything about the student's Test series tests, in one clearly labelled block. The cards above it (mock history, Mock analysis) are
 * past-paper mocks only; this block holds the ready-made, topic and own tests, so the two are never mixed. `runs`: finished Test series attempts in the
 * current view; `attempts`: every answer the student has given (the ones given inside tests are picked out here).
 */
export function TestSeriesAnalysis({ runs, attempts, tax, exam }: { runs: MockSession[]; attempts: Attempt[]; tax: Taxonomy; exam: string }) {
  const sorted = [...runs].sort((a, b) => a.submittedAt! - b.submittedAt!)
  const stats = seriesStats(sorted), groups = byGroup(sorted)
  const weak = weakChapters(testAttempts(attempts, exam || undefined), 5).filter((c) => c.acc < 70).slice(0, 4)
  const series = (['full', 'topic', 'own'] as TestGroup[]).filter((g) => groups.some((x) => x.group === g)).map((g) => ({
    c: COLOR[g], v: sorted.map((m) => (groupOf(m.custom!.kind) === g ? +scorePct(m).toFixed(1) : null)),
  }))
  return (
    <section className="tseries" aria-labelledby="ts-h">
      <div className="ts-head">
        <div>
          <span className="pill acc">Test series</span>
          <h2 id="ts-h">Test series analysis</h2>
          <p>Only your Test series tests: ready-made full-length and topic tests, and the ones you built. Past-paper mocks are in the cards above and are not mixed in. The questions you answer here also count in the numbers at the top of this page.</p>
        </div>
        <Link className="btn sm" to="/tests">{runs.length ? 'Take another test →' : 'Open the test series →'}</Link>
      </div>

      {!runs.length ? (
        <div className="card pad"><p className="muted">You haven't finished a test series test{exam ? ' for this exam' : ''} yet. Your scores, accuracy and the chapters to work on appear here after your first one. <Link to="/tests">Pick a test →</Link></p></div>
      ) : (
        <>
          <div className="mock-sum">
            <div><span className="v mono">{stats.taken}</span><span className="l">test{stats.taken === 1 ? '' : 's'} taken</span></div>
            <div><span className="v mono">{pct(stats.avg)}</span><span className="l">average score</span></div>
            <div><span className="v mono">{pct(stats.best)}</span><span className="l">best score</span></div>
            <div><span className="v mono">{pct(stats.timeUsed)}</span><span className="l">of the time limit used, on average</span></div>
          </div>
          <div className="ts-two">
            <div className="card pad chart">
              <div className="sec-title"><span>Test series score history · % of max</span>
                <span className="lg">{groups.map((g) => <span key={g.group}><i style={{ background: COLOR[g.group] }} />{g.label}</span>)}</span></div>
              <LineChart series={series} labels={[]} xs={sorted.map((m) => m.submittedAt!)} min={0} max={100} ticks={[0, 25, 50, 75, 100]} fmt={(v) => `${Math.round(v)}%`} />
              <p className="fine" style={{ marginTop: 6 }}>Each point is one finished test, as a share of its maximum marks.</p>
            </div>
            <div className="card pad">
              <div className="sec-title">How each kind of test is going</div>
              <div className="tscroll"><table className="pattern breakdown">
                <thead><tr><th>Kind</th><th>Taken</th><th>Average</th><th>Best</th><th>Accuracy</th></tr></thead>
                <tbody>{groups.map((g) => (
                  <tr key={g.group}><td><span className={`pill ${PILL[g.group]}`}>{GROUP_LABEL[g.group]}</span></td><td className="mono">{g.taken}</td><td className="mono">{pct(g.avg)}</td><td className="mono">{pct(g.best)}</td><td><b className={`acc ${accCls(g.accuracy)}`}>{pct(g.accuracy)}</b></td></tr>
                ))}</tbody>
              </table></div>
              <p className="fine" style={{ marginTop: 6 }}>Full includes mini mocks, Topic includes mixed-topics tests, Own is the ones you built. Accuracy is right answers out of the questions you answered.</p>
              <div className="sec-title" style={{ margin: '16px 0 8px' }}><span>Chapters to work on<span className="h-sub">from your tests</span></span></div>
              <div className="strength">
                {weak.map((c) => (
                  <Link className="srow" key={c.key} to={`/practice/${c.subject}/${c.chapter}?status=wrong`} title="Practise the questions you got wrong in this chapter">
                    <span className="clamp1">{chapterOf(tax, c.subject, c.chapter).chapter?.name ?? c.chapter}</span>
                    <span className="track"><i style={{ width: `${c.acc}%`, background: `var(--${c.acc >= 55 ? 'warn' : 'bad'})` }} /></span>
                    <span className={`acc ${accCls(c.acc)}`}>{pct(c.acc)}</span><span className="cov">{c.n} Q</span>
                  </Link>
                ))}
                {!weak.length && <p className="muted">Nothing below 70% with at least 5 answers yet. Keep testing.</p>}
              </div>
            </div>
          </div>
          <div className="card pad">
            <div className="sec-title"><span>Recent tests</span><span className="h-sub">newest first · open one for the full review with solutions</span></div>
            <div>
              {[...sorted].reverse().slice(0, 8).map((m) => {
                const r = m.result!, g = groupOf(m.custom!.kind), prev = [...sorted].reverse().find((x) => x.file === m.file && x.submittedAt! < m.submittedAt!)
                return (
                  <Link key={m.id} className="ts-row" to={`/result/${m.id}`}>
                    <span className="ma-title clamp1"><span className={`pill ${PILL[g]}`} style={{ marginRight: 8 }}>{KIND_LABEL[m.custom!.kind]}</span>{m.title}</span>
                    <span className="mono">{r.score.toFixed(r.score % 1 ? 2 : 0)} / {r.total}</span>
                    <span className="ma-pct">{Math.round(scorePct(m))}%{prev && <small className={scorePct(m) >= scorePct(prev) ? 'up' : 'down'}> {scorePct(m) >= scorePct(prev) ? '▲' : '▼'}{Math.abs(scorePct(m) - scorePct(prev)).toFixed(0)}</small>}</span>
                    <span className="muted ma-det">{r.correct} ✓ · {r.wrong} ✗ · {r.unattempted} skipped · {r.negative ? `−${Math.abs(r.negative).toFixed(2)} · ` : ''}{fmtDur(activeElapsedMs(m))} of {fmtDur(m.endsAt - m.startedAt - (m.pausedMs ?? 0))}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
