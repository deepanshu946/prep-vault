import { useCurrentFrame, useVideoConfig } from 'remotion'
import { Sfx, type SfxName } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { E, prog, rnd, tw } from '../motion'
import { SiteWindow, glow } from '../site/SiteWindow'
import { useCue } from '../timeline'

// Sample result for a JEE Main mock, in the site's Results markup (web/src/pages/Results.tsx). 75 Q: 55 correct, 8 wrong, 12 left.
const SECS = [
  ['Physics', '22 / 25', '19', '3', '+76.00', '−3.00', '73.00 / 100', '1m 52s'],
  ['Chemistry', '21 / 25', '19', '2', '+76.00', '−2.00', '74.00 / 100', '1m 21s'],
  ['Mathematics', '20 / 25', '17', '3', '+68.00', '−3.00', '65.00 / 100', '2m 47s'],
]
const TOPICS: [string, number, string][] = [
  ['Rotational Motion', 40, '2✓ 3✗ 0–'], ['Definite Integration', 50, '2✓ 2✗ 1–'], ['Electrochemistry', 67, '2✓ 1✗ 1–'], ['Matrices & Determinants', 75, '3✓ 1✗ 0–'],
  ['Ray Optics', 80, '4✓ 1✗ 0–'], ['Organic Reactions', 86, '6✓ 1✗ 1–'], ['Kinematics', 100, '4✓ 0✗ 0–'],
]
// per question: [minutes, status] for 75 questions, deterministic
const PER = Array.from({ length: 75 }, (_, i) => {
  const r = rnd(i + 11)
  const status = [7, 18, 33, 41, 50, 58, 63, 71].includes(i) ? 'wrong' : [12, 24, 29, 38, 46, 52, 55, 60, 66, 68, 72, 74].includes(i) ? 'unattempted' : 'correct'
  const sec = Math.floor(i / 25)
  const m = status === 'unattempted' ? 0.25 + r * 0.4 : (sec === 2 ? 1.6 : sec === 0 ? 1.3 : 0.9) + r * (status === 'wrong' ? 2.4 : 1.6)
  return { m, status }
})
const COLOR: Record<string, string> = { correct: 'var(--ok)', wrong: 'var(--bad)', unattempted: 'var(--nv)' }
const acls = (a: number) => (a >= 70 ? 'hi' : a >= 50 ? 'mid' : 'lo')

export function S07Analysis() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const tSec = cue('section'), tTopic = cue('topic'), tTime = cue('time')
  const k0 = 0.12
  const score = tw(t, k0 + 0.45, 1.3, 0, 212, E.p4out)

  // time-per-question chart geometry (Results.tsx)
  const W = 720, H = 190, L = 34, B = 24, T = 14, maxMin = 5
  const bw = (W - L - 6) / PER.length, y = (m: number) => H - B - (m / maxMin) * (H - B - T)
  const avg = PER.reduce((s, p) => s + p.m, 0) / PER.length

  return (
    <Stage glow={[15, 10, 88, 92]}>
      <SiteWindow t={t} enterAt={k0} canvas={1120} shots={[
        // measured with `node contact.mjs --ruler` (canvas 1120 wide)
        { at: 0, x: 560, y: 250, s: 1.0 }, // score hero + section table
        { at: tSec - 0.3, x: 560, y: 330, s: 1.07 }, // section-wise table
        { at: tTopic - 0.3, x: 775, y: 585, s: 1.6 }, // by topic
        { at: tTime - 0.3, x: 560, y: 870, s: 1.07 }, // time per question
      ]}>
        <div className="grid" style={{ gap: 22 }}>
          <div className="res-hero">
            <div>
              <div className="eyebrow">JEE Main 2024 · 27 Jan Shift 1 · submitted 6 Oct, 7:42 pm</div>
              <div className="bigscore" style={{ marginTop: 8 }}>{score.toFixed(2)}<small> / 300</small></div>
              <div className="fine" style={{ marginTop: 6 }}>2h 41m of 3h used · attempt #2</div>
              <div className="row" style={{ marginTop: 10 }}><span className="btn sm">Retake</span><span className="btn ghost sm">Exam page</span></div>
            </div>
            <div className="ledger">
              <div><div className="v pos">+220.00</div><div className="l">marks earned (55 correct)</div></div>
              <div><div className="v neg">−8.00</div><div className="l">negative (8 wrong)</div></div>
              <div><div className="v">87.3%</div><div className="l">accuracy (55 / 63 attempted)</div></div>
              <div><div className="v">12</div><div className="l">left unattempted</div></div>
            </div>
          </div>

          <div className="card pad" style={glow(t, tSec, tTopic - 0.3)}>
            <div className="sec-title">Section-wise</div>
            <table className="sect">
              <thead><tr><th>Section</th><th>Attempted</th><th>Correct</th><th>Wrong</th><th>Earned</th><th>Negative</th><th>Score</th><th>Avg time/Q</th></tr></thead>
              <tbody>{SECS.map((r, i) => {
                const k = prog(t, tSec + 0.05 + i * 0.16, 0.45, E.p3out)
                return <tr key={r[0]} style={{ opacity: k, transform: `translateX(${(1 - k) * -24}px)` }}>{r.map((c, j) => <td key={j} className={j === 5 ? 'n' : undefined}>{j === 0 ? `${c} (−1 / −1)` : c}</td>)}</tr>
              })}</tbody>
              <tfoot style={{ opacity: prog(t, tSec + 0.55, 0.45) }}><tr><td>Total</td><td>63 / 75</td><td>55</td><td>8</td><td>+220.00</td><td className="n">−8.00</td><td>212.00 / 300</td><td>1m 58s</td></tr></tfoot>
            </table>
          </div>

          <div className="res-two">
            <div className="card pad">
              <div className="sec-title"><span>Compared with your last attempt</span></div>
              <div className="cmp">
                {[['Score', '212.0', '▲ +18.0'], ['Accuracy', '87%', '▲ +6 pts'], ['Time used', '2h 41m', '▲ 9m faster']].map(([l, v, d]) => (
                  <div key={l}><span className="fine">{l}</span><b className="mono">{v}</b><span className="delta up">{d}</span></div>
                ))}
              </div>
              <p className="fine" style={{ marginTop: 8 }}>Last attempt: 194.0 / 300 on 28 Sep. Open it</p>
            </div>
            <div className="card pad" style={glow(t, tTopic, tTime - 0.3)}>
              <div className="sec-title"><span>By topic</span><span className="fine">weakest first</span></div>
              <div className="strength">
                {TOPICS.map(([name, a, cov], i) => (
                  <div key={name} className="srow wide">
                    <span className="clamp1">{name}</span>
                    <span className="track"><i style={{ width: `${a * prog(t, tTopic + i * 0.07, 0.7, E.p3out)}%`, background: `var(--${a >= 70 ? 'ok' : a >= 50 ? 'warn' : 'bad'})` }} /></span>
                    <span className={`acc ${acls(a)}`}>{a}%</span>
                    <span className="cov">{cov}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card pad chart" style={glow(t, tTime, Infinity)}>
            <div className="sec-title"><span>Time per question</span>
              <span className="lg"><span><i style={{ background: 'var(--ok)', height: 10, width: 10 }} />correct</span><span><i style={{ background: 'var(--bad)', height: 10, width: 10 }} />wrong</span><span><i style={{ background: 'var(--nv)', height: 10, width: 10 }} />unattempted</span><span><i style={{ background: 'var(--ink)', height: 2 }} />avg 1m 58s</span></span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} role="img">
              {[0, 2, 4].map((v) => <g key={v}><line className="gl" x1={L} x2={W} y1={y(v)} y2={y(v)} /><text className="ax" x={L - 6} y={y(v) + 4} textAnchor="end">{v}m</text></g>)}
              {PER.map((p, i) => {
                const k = prog(t, tTime - 0.1 + i * 0.022, 0.35, E.p3out) // bars rise one by one, left to right
                const h = y(0) - y(p.m)
                return <rect key={i} x={L + i * bw + 1} y={y(0) - h * k} width={Math.max(1, bw - 2)} height={h * k} rx="1.5" fill={COLOR[p.status]} />
              })}
              {[25, 50].map((i) => <line key={i} x1={L + i * bw} x2={L + i * bw} y1={T} y2={y(0)} stroke="var(--line-2)" strokeDasharray="3 3" />)}
              {['Physics', 'Chemistry', 'Maths'].map((s, i) => <text key={s} className="ax" x={L + i * 25 * bw + 4} y={T} style={{ fontWeight: 600 }}>{s}</text>)}
              <line x1={L} x2={L + (W - L) * prog(t, tTime + 1.4, 0.6, E.p3io)} y1={y(avg)} y2={y(avg)} stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="5 4" />
            </svg>
          </div>
        </div>
      </SiteWindow>
      <Sfx cues={[
        ['whoosh-soft', k0], ...[0, 0.16, 0.32].map((d) => ['tick', tSec + 0.1 + d] as [SfxName, number]),
        ['whoosh-soft', tTopic - 0.3, 0.7], ['whoosh-soft', tTime - 0.3, 0.7],
        ...[0, 0.3, 0.6, 0.9, 1.2, 1.5].map((d) => ['tick', tTime + d, 0.7] as [SfxName, number, number]),
      ]} />
    </Stage>
  )
}
