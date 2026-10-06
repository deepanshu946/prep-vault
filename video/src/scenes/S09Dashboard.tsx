import { useCurrentFrame, useVideoConfig } from 'remotion'
import { Sfx, type SfxName } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { E, prog, rnd, tw } from '../motion'
import { LineChart } from '../site/Charts'
import { SiteWindow, glow } from '../site/SiteWindow'
import { useCue } from '../timeline'

// Sample data for a well-used JEE Main account (the site's Dashboard markup, web/src/pages/Dashboard.tsx).
const CHAPTERS: [string, number, string][] = [
  ['Kinematics', 86, '92/140'], ['Thermodynamics', 81, '64/118'], ['Chemical Bonding', 78, '71/160'], ['Limits & Continuity', 74, '55/130'],
  ['Electrostatics', 69, '48/150'], ['Organic Chemistry Basics', 66, '40/170'], ['Rotational Motion', 58, '33/120'], ['Probability', 52, '29/110'], ['Coordination Compounds', 47, '22/96'],
]
const WEAK: [string, string, number][] = [
  ['Moment of inertia', 'Rotational Motion · 14 attempts', 43], ['Isomerism in complexes', 'Coordination Compounds · 9 attempts', 44],
  ['Conditional probability', 'Probability · 11 attempts', 45], ['Electric potential', 'Electrostatics · 12 attempts', 50],
]
const TREND = [58, 61, 60, 64, 66, 65, 69, 71, 70, 73, 74, 76]
const TREND_L = ['21 Jul', '', '', '11 Aug', '', '', '1 Sep', '', '', '22 Sep', '', '6 Oct']
const BY_EXAM = [
  ['JEE Main', '1,284', 74.6, '58h 40m', '9 · avg 59%', '11 · avg 71%', 'today'],
  ['JEE Advanced', '412', 61.2, '21h 10m', '2 · avg 49%', '3 · avg 58%', '2d ago'],
  ['BITSAT', '236', 79.8, '7h 55m', '—', '2 · avg 76%', '5d ago'],
] as const
const FEED = [
  ['Today', 'Practised Rotational Motion · 24 Q · 17 correct'],
  ['Today', 'Mock JEE Main 2024 · 27 Jan Shift 1 · 212.00 / 300 · 2h 41m'],
  ['Yesterday', 'Test series · Electrostatics · Test 3 · 52 / 80'],
  ['Yesterday', 'Practised Definite Integration · 30 Q · 21 correct'],
  ['4 Oct', 'Practised Chemical Bonding · 18 Q · 15 correct'],
]
const band = (a: number) => (a >= 70 ? 'ok' : a >= 55 ? 'warn' : 'bad')
const cls = (a: number) => (a >= 70 ? 'hi' : a >= 55 ? 'mid' : 'lo')

export function S09Dashboard() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const tAcc = cue('accuracy'), tStreak = cue('streak'), tWeak = cue('weak'), tRevise = cue('revise')
  const k0 = 0.15
  const count = (to: number, at = k0 + 0.3) => tw(t, at, 1.2, 0, to, E.p4out)
  const press = prog(t, tRevise + 0.05, 0.18, E.p3out) * (1 - prog(t, tRevise + 0.25, 0.3, E.p3out))
  const ripple = prog(t, tRevise + 0.1, 0.6, E.p3out)

  return (
    <Stage glow={[80, 8, 10, 95]}>
      <SiteWindow t={t} enterAt={k0} canvas={1120} shots={[
        // measured with `node contact.mjs --ruler` (canvas 1120 wide, ~1320 tall)
        { at: 0, x: 560, y: 660, s: 0.45 }, // the whole, full dashboard
        { at: tAcc - 0.5, x: 560, y: 400, s: 1.0 }, // KPIs, by-exam table, accuracy trend
        { at: tStreak - 0.35, x: 700, y: 450, s: 1.15 }, // streak KPI + activity heatmap
        { at: tWeak - 0.35, x: 875, y: 885, s: 1.55 }, // weak subtopics + Revise
      ]}>
        <div className="row between" style={{ marginBottom: 14 }}>
          <div className="page-head"><span className="eyebrow">Dashboard</span><h1>Your progress</h1></div>
          <span className="fine">Showing: All exams</span>
        </div>
        <div className="dash-tabs" role="tablist"><button className="chip on">All exams</button><button className="chip">JEE Main</button><button className="chip">JEE Advanced</button><button className="chip">+ 1 more</button></div>
        <div className="kpis">
          <div className="card kpi"><div className="eyebrow">Questions solved</div><div className="v">{Math.round(count(1932)).toLocaleString('en-IN')}</div><div className="d"><span className="up">+214</span> this week</div></div>
          <div className="card kpi" style={glow(t, tAcc, tStreak)}><div className="eyebrow">Accuracy · 30 days</div><div className="v">{count(72.8).toFixed(1)}%</div><div className="d"><span className="up">+5.9 pts</span> vs previous 30 d</div></div>
          <div className="card kpi" style={glow(t, tStreak, tWeak)}><div className="eyebrow">Streak</div><div className="v">{Math.round(count(23))} days</div><div className="d">best 31 · any attempt counts as a day</div></div>
          <div className="card kpi"><div className="eyebrow">Time spent</div><div className="v">87h 45m</div><div className="d">21h 10m this month · 2m 43s per question</div></div>
        </div>
        <div className="card pad" style={{ marginBottom: 16 }}>
          <div className="sec-title"><span>By exam</span></div>
          <table className="pattern breakdown" style={{ width: '100%' }}>
            <thead><tr><th>Exam</th><th>Solved</th><th>Accuracy</th><th>Time</th><th>Mocks</th><th>Tests</th><th>Last active</th></tr></thead>
            <tbody>{BY_EXAM.map((r, i) => (
              <tr key={r[0]} style={{ opacity: prog(t, k0 + 0.6 + i * 0.1, 0.5) }}>
                <td><a>{r[0]}</a></td><td>{r[1]}</td><td><b className={`acc ${cls(r[2])}`}>{r[2]}%</b></td><td>{r[3]}</td><td>{r[4]}</td><td>{r[5]}</td><td>{r[6]}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <div className="dash">
          <div className="card pad c7 chart" style={{ position: 'relative', ...glow(t, tAcc + 0.15, tStreak) }}>
            <div className="sec-title"><span>Accuracy trend · weekly</span><span className="lg"><span><i style={{ background: 'var(--accent)' }} />weekly</span><span><i style={{ background: 'var(--faint)' }} />70% goal</span></span></div>
            <LineChart v={TREND} labels={TREND_L} goal={70} draw={prog(t, k0 + 0.3, 1.3, E.p3io)} />
            {/* on "accuracy": the latest point pulses */}
            {(() => { const p = prog(t, tAcc, 0.8, E.p3out); return p > 0 && p < 1 ? <div style={{ position: 'absolute', right: 38, top: 92, width: 40, height: 40, borderRadius: '50%', border: '3px solid rgba(240,138,75,.9)', transform: `scale(${0.4 + 1.4 * p})`, opacity: 1 - p }} /> : null })()}
          </div>
          <div className="card pad c5" style={glow(t, tStreak + 0.15, tWeak)}>
            <div className="sec-title"><span>Activity · last 18 weeks</span><span className="fine">questions / day</span></div>
            <div className="heat">
              {Array.from({ length: 18 * 7 }, (_, i) => {
                const col = Math.floor(i / 7), r = rnd(i + 3)
                const lvl = col > 13 ? 1 + Math.floor(r * 4) : r < 0.18 ? 0 : 1 + Math.floor(r * 3.6) // recent weeks: every day active (the streak)
                const on = prog(t, k0 + 0.3 + col * 0.03, 0.25, E.p3out) // filled from the start, as a wave across the weeks
                const streak = i >= 18 * 7 - 23 ? prog(t, tStreak - 0.1 + (i - 103) * 0.03, 0.25, E.p3out) : 0 // the 23-day streak lights up on "streak"
                return <i key={i} className={on > 0.5 && lvl ? `l${Math.min(4, lvl)}` : ''} style={{ transform: `scale(${0.6 + 0.4 * Math.max(on, 0.001) + 0.12 * streak})`, ...(streak > 0 ? { background: `rgba(240,138,75,${0.35 + 0.65 * streak})` } : {}) }} />
              })}
            </div>
            <div className="row" style={{ gap: 4, fontSize: 11, color: 'var(--faint)', marginTop: 6 }}>less <span className="heat" style={{ gridTemplateRows: '1fr', display: 'inline-grid' }}><i /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /></span> more</div>
          </div>
          <div className="card pad c7">
            <div className="sec-title"><span>Chapter strength</span><span className="band-legend"><span><i style={{ background: 'var(--bad)' }} />&lt;55%</span><span><i style={{ background: 'var(--warn)' }} />55–70%</span><span><i style={{ background: 'var(--ok)' }} />≥70%</span></span></div>
            <div className="strength">
              {CHAPTERS.map(([name, a, cov], i) => (
                <div className="srow" key={name} style={{ gridTemplateColumns: '200px minmax(0,1fr) 44px 64px' }}>
                  <span className="clamp1">{name}</span>
                  <span className="track"><i style={{ width: `${a * prog(t, k0 + 0.5 + i * 0.06, 0.9, E.p3out)}%`, background: `var(--${band(a)})` }} /></span>
                  <span className={`acc ${cls(a)}`}>{a}%</span>
                  <span className="cov">{cov}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card pad c5" style={glow(t, tWeak, tRevise + 1.2)}>
            <div className="sec-title"><span>Weak subtopics to revise</span></div>
            <div className="weak">
              {WEAK.map(([name, sub, a], i) => (
                <div key={name}>
                  <span><div className="t">{name}</div><div className="s">{sub}</div></span>
                  <span className={`acc ${cls(a)}`}>{a}%</span>
                  <span style={{ position: 'relative', display: 'inline-block' }}>
                    {i === 0 && ripple > 0 && ripple < 1 && <span style={{ position: 'absolute', left: '50%', top: '50%', width: 120, height: 120, marginLeft: -60, marginTop: -60, borderRadius: '50%', border: '3px solid rgba(240,138,75,.8)', transform: `scale(${0.2 + ripple})`, opacity: 1 - ripple }} />}
                    <button className={`btn sm ${i === 0 && t >= tRevise ? 'primary' : ''}`} style={i === 0 ? { transform: `scale(${1 - 0.08 * press})` } : undefined}>Revise</button>
                  </span>
                </div>
              ))}
            </div>
            <p className="fine" style={{ marginTop: 8 }}>Rule: accuracy &lt; 55% with ≥ 3 attempts, weakest first.</p>
          </div>
          <div className="card pad c6 chart">
            <div className="sec-title"><span>Mock score history · % of max<span className="h-sub">past papers</span></span><span className="lg"><span><i style={{ background: 'var(--accent)' }} />JEE Main</span><span><i style={{ background: 'var(--eosin)' }} />JEE Adv</span></span></div>
            <LineChart v={[42, 48, 51, 55, 57, 61, 64, 68, 71]} labels={['', '', '', '', '', '', '', '', '']} min={0} max={100} fmt={(v) => `${Math.round(v)}`} draw={prog(t, k0 + 0.6, 1.6, E.p3io)} />
          </div>
          <div className="card pad c6">
            <div className="sec-title"><span>Recent activity</span></div>
            <div className="feed">
              {FEED.map(([when, what]) => <div key={what}><span className="when">{when}</span><span>{what}</span></div>)}
            </div>
          </div>
        </div>
      </SiteWindow>
      <Sfx cues={[
        ['whoosh-soft', k0], ['whoosh-soft', tAcc - 0.5, 0.7], ['whoosh-soft', tStreak - 0.35, 0.6], ['whoosh-soft', tWeak - 0.35, 0.7],
        ['tick', tAcc + 0.1], ...[0, 0.15, 0.3, 0.45].map((d) => ['tick', tStreak + d, 0.8] as [SfxName, number, number]),
        ['click', tRevise + 0.05], ['chime', tRevise + 0.15, 0.7],
      ]} />
    </Stage>
  )
}
