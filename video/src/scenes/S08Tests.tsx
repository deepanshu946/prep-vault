import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import TB from '../../public/rec/tests/boxes.json'
import { Sfx, type SfxName } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { E, prog, rise, tw, zoomIn, zoomOut } from '../motion'
import { NUMBERS } from '../numbers'
import { SiteWindow, cameraAt, type Shot } from '../site/SiteWindow'
import { Ring, StillWindow } from '../site/StillWindow'
import { C } from '../theme'
import { useCue } from '../timeline'

// Builder (web/src/pages/TestBuilder.tsx markup) with a full JEE Main test: chapter -> [name, questions available]
const SYL: [string, [string, number][]][] = [
  ['Physics', [['Units & Measurements', 412], ['Kinematics', 638], ['Laws of Motion', 571], ['Work, Energy & Power', 489], ['Rotational Motion', 702], ['Gravitation', 344], ['Thermodynamics', 466], ['Electrostatics', 815], ['Current Electricity', 693], ['Ray Optics', 528]]],
  ['Chemistry', [['Some Basic Concepts', 301], ['Atomic Structure', 455], ['Chemical Bonding', 612], ['Thermodynamics', 398], ['Equilibrium', 507], ['Electrochemistry', 421], ['Coordination Compounds', 476], ['Hydrocarbons', 389]]],
  ['Mathematics', [['Sets & Relations', 266], ['Complex Numbers', 448], ['Matrices & Determinants', 517], ['Limits & Continuity', 402], ['Integration', 731], ['Differential Equations', 355], ['Vectors & 3D', 584], ['Probability', 463]]],
]
// chapters switched on, in order, on the word "topics"
const PICK = ['Kinematics', 'Rotational Motion', 'Electrostatics', 'Chemical Bonding', 'Equilibrium', 'Integration', 'Probability', 'Vectors & 3D']

export function S08Tests() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const tK = cue('thousands'), tFull = cue('full'), tChap = cue('chapter-wise'), tTopicW = cue('topic-wise')
  const tBuild = cue('build') - 0.15
  const tTopics = cue('topics'), tSource = cue('source'), tSections = cue('sections'), tTimer = cue('timer'), tStart = cue('start')
  const B = (t2: number) => t2 - tBuild // builder-window time

  // builder state, driven by the words
  const picked = PICK.filter((_, i) => t >= tTopics - 0.25 + i * 0.07).length
  const both = t >= tSource + 0.05
  const per = t < tSections ? 20 : Math.round(tw(t, tSections + 0.05, 0.5, 20, 25, E.p3out))
  const sections = picked ? 3 : 0
  const totalQ = sections * per
  const mins = t < tTimer ? 60 : Math.round(tw(t, tTimer, 0.6, 60, 180, E.p3out) / 5) * 5
  const press = prog(t, tStart, 0.1, E.p3out) * (1 - prog(t, tStart + 0.12, 0.25, E.p3out))
  const ripple = prog(t, tStart + 0.05, 0.6, E.p3out)

  // measured with `node contact.mjs --ruler` (canvas 1120): steps x 41-719 (1: y210-290, 2: 300-938, 3: 960-1260, 4: 1290-1420), summary x 740-1080
  const shots: Shot[] = [
    { at: 0, x: 560, y: 330, s: 1.0 },
    { at: B(tTopics) - 0.35, x: 560, y: 620, s: 0.95 },
    { at: B(tSource) - 0.35, x: 560, y: 300, s: 1.05 },
    { at: B(tSections) - 0.35, x: 560, y: 1110, s: 1.05 },
    { at: B(tTimer) - 0.35, x: 560, y: 1290, s: 1.05 },
  ]
  const cam = cameraAt(t - tBuild, shots, 1120)
  const asideTop = 150 // where the summary sits in the page; it sticks to the top of the view like the real page
  const stick = Math.max(0, cam.top + 24 - asideTop)

  return (
    <Stage glow={[60, 6, 20, 96]}>
      {/* A: the ready-made test series (live captures) */}
      <AbsoluteFill style={zoomOut(t, tBuild - 0.2, 18)}>
        <StillWindow t={t} enterAt={0.05}
          layers={[{ src: 'rec/tests/01-top.png', at: 0 }, { src: 'rec/tests/02-scrolled.png', at: tChap - 0.2 }]}
          shots={[{ at: 0, x: 690, y: 645, s: 1.2 } /* framed below the guest's empty stats row (ends ~y 275) */, { at: tFull - 0.35, x: 600, y: 760, s: 1.35 }, { at: tChap - 0.2, x: 800, y: 520, s: 1.05 }]}
          overlay={<>
            <Ring t={t} at={tFull} until={tChap - 0.25} box={TB['01-top'].full} r={12} />
            <Ring t={t} at={tChap} until={tBuild} box={TB['02-scrolled'].chapter} r={10} />
            <Ring t={t} at={tTopicW} until={tBuild} box={TB['02-scrolled'].topic} r={8} pad={4} />
          </>} />
        <div style={{ position: 'absolute', right: 120, top: 90, display: 'grid', gap: 14, justifyItems: 'end' }}>
          <Badge t={t} at={tK} big="2,000+" small="ready-made tests" />
          <Badge t={t} at={tFull} big={NUMBERS.fullTests} small="full-syllabus" />
          <Badge t={t} at={tChap} big={NUMBERS.topicTests} small="chapter & topic-wise" />
        </div>
      </AbsoluteFill>

      {/* B: build your own (rebuilt in the site's own CSS, a full 75-question JEE Main test) */}
      <AbsoluteFill style={zoomIn(t, tBuild)}>
        {t >= tBuild && (
          <SiteWindow t={t - tBuild} canvas={1120} shots={shots}>
            <div className="page-head"><span className="back">← Test series</span><span className="eyebrow">Test series · JEE Main</span><h1>Build your own test</h1>
              <p>Choose what to practise. The summary on the right updates as you go, and nothing starts until you press Start.</p></div>
            <div className="bld" style={{ marginTop: 16 }}>
              <div className="grid" style={{ gap: 14 }}>
                <section className="card step" style={hl(t, tSource, tSections - 0.3)}>
                  <h3><span className="n">1</span>Where should the questions come from?</h3>
                  <div className="presets" style={{ alignSelf: 'flex-start' }}>
                    {[['Question bank', !both], ['Past papers', false], ['Both', both]].map(([l, on]) => <button key={l as string} className={`chip ${on ? 'on' : ''}`}>{l}</button>)}
                  </div>
                  <p className="fine">Ready-made tests always use the question bank. Past-paper questions only appear here, when you choose them.</p>
                </section>
                <section className="card step" style={hl(t, tTopics - 0.3, tSource - 0.3)}>
                  <h3><span className="n">2</span>Which topics?</h3>
                  <div className="chips"><span className="fine" style={{ alignSelf: 'center' }}>Quick picks:</span><button className="chip">Whole syllabus</button><button className="chip">My weak topics</button><button className="chip">Never tried</button><button className="chip">Got wrong before</button><button className="chip">Clear</button></div>
                  {SYL.map(([subj, chs]) => (
                    <div className="subj-block" key={subj}>
                      <div className="hd"><b>{subj}</b><span className="fine">{chs.reduce((a, c) => a + (both ? Math.round(c[1] * 1.6) : c[1]), 0).toLocaleString('en-IN')} questions</span></div>
                      <div className="chips">{chs.map(([c, n]) => { const on = PICK.indexOf(c) > -1 && PICK.indexOf(c) < picked && !(subj === 'Chemistry' && c === 'Thermodynamics'); return <button key={c} className={`chip ${on ? 'on' : ''}`}>{c}<small>{both ? Math.round(n * 1.6) : n}</small></button> })}</div>
                    </div>
                  ))}
                </section>
                <section className="card step" style={hl(t, tSections, tTimer - 0.3)}>
                  <h3><span className="n">3</span>Sections and question counts</h3>
                  <div className="presets"><button className="chip on">One section per subject</button><button className="chip">One mixed section</button></div>
                  <table className="pattern breakdown" style={{ width: '100%' }}>
                    <thead><tr><th>Section</th><th>Topics</th><th>Question types</th><th>Available</th><th>Questions</th></tr></thead>
                    <tbody>{SYL.map(([s], i) => (
                      <tr key={s} style={{ opacity: picked ? 1 : 0.3 }}><td><b>{s}</b></td><td className="muted">{[3, 2, 3][i]} chapters</td><td><span className="muted">MCQ · NUM</span></td><td className="mono">{[2155, 1119, 1778][i] * (both ? 1 : 0.62) | 0}</td>
                        <td><div className="stepper"><button>−</button><input className="stepin" readOnly value={picked ? per : 0} /><button style={i === 0 ? { transform: `scale(${1 - 0.12 * prog(t, tSections + 0.05, 0.1) * (1 - prog(t, tSections + 0.2, 0.2))})` } : undefined}>+</button></div></td></tr>
                    ))}</tbody>
                  </table>
                </section>
                <section className="card step" style={hl(t, tTimer, tStart + 0.6)}>
                  <h3><span className="n">4</span>Time and marking</h3>
                  <div className="row" style={{ gap: 22 }}>
                    <label className="row" style={{ gap: 8 }}>Time limit <input className="input numin" readOnly value={mins} /> <span className="muted">minutes</span></label>
                    <div className="row" style={{ gap: 8 }}><span>Negative marking</span><div className="presets"><button className="chip on">On</button><button className="chip">Off</button></div></div>
                  </div>
                  <p className="fine">The suggested time follows JEE Main's own pace: 75 questions in 3 h. A correct answer scores +4, a wrong one −1.</p>
                </section>
              </div>
              <aside className="card sumcard" style={{ transform: `translateY(${stick}px)`, alignSelf: 'start' }}>
                <span className="eyebrow">Your test</span>
                <div className="big"><div><b>{totalQ}</b><span>questions</span></div><div><b>{totalQ * 4}</b><span>marks</span></div><div><b>{mins}</b><span>minutes</span></div></div>
                {picked ? SYL.map(([s]) => <div className="srow-s" key={s}><span>{s}</span><b className="mono">{per} Q</b></div>) : <p className="muted fine">Nothing chosen yet.</p>}
                <div className="srow-s"><span>Source</span><b>{both ? 'Bank + past papers' : 'Question bank'}</b></div>
                <div className="srow-s"><span>Marking</span><b className="mono">+4 / −1</b></div>
                <div style={{ position: 'relative' }}>
                  {ripple > 0 && ripple < 1 && <div style={{ position: 'absolute', left: '50%', top: '50%', width: 160, height: 160, marginLeft: -80, marginTop: -80, borderRadius: '50%', border: '3px solid rgba(240,138,75,.85)', transform: `scale(${0.2 + ripple})`, opacity: 1 - ripple }} />}
                  <button className="btn primary lg" style={{ width: '100%', transform: `scale(${1 - 0.05 * press})` }}>Start test</button>
                </div>
                <p className="fine">The questions are picked when you press Start and then locked in, so Resume and Retake show the same test.</p>
              </aside>
            </div>
          </SiteWindow>
        )}
      </AbsoluteFill>

      <Sfx cues={[
        ['pop', tK], ['whoosh-soft', tFull - 0.35, 0.6], ['pop', tFull], ['whoosh-soft', tChap - 0.2, 0.6], ['pop', tChap], ['tick', tTopicW],
        ['whoosh', tBuild - 0.2, 0.8],
        ...PICK.map((_, i) => ['click', tTopics - 0.25 + i * 0.07, 0.55] as [SfxName, number, number]),
        ['click', tSource + 0.05], ['tick', tSections + 0.05], ['tick', tSections + 0.3], ['tick', tTimer + 0.2], ['tick', tTimer + 0.4],
        ['click', tStart], ['press', tStart + 0.04], ['chime', tStart + 0.15, 0.8],
      ]} />
    </Stage>
  )
}

/** Highlight for the builder step being spoken about (inline 'keyword glow'). */
const hl = (t: number, a: number, b: number) => {
  const on = prog(t, a - 0.05, 0.3, E.p3out) * (1 - prog(t, b, 0.3, E.p3out))
  return on > 0 ? { boxShadow: `0 0 0 ${3 * on}px rgba(240,138,75,${0.85 * on}), 0 ${16 * on}px ${40 * on}px -16px rgba(240,138,75,${0.4 * on})` } : {}
}

function Badge({ t, at, big, small }: { t: number; at: number; big: string; small: string }) {
  return (
    <div style={{ ...rise(t, at - 0.1, 0.55, 18), display: 'flex', alignItems: 'baseline', gap: 14, padding: '14px 24px', borderRadius: 20, background: C.mid, border: `1.5px solid ${C.ribbon}`, boxShadow: '0 24px 60px -20px rgba(0,0,0,.7)' }}>
      <span style={{ fontFamily: FONT.display, fontSize: 56, color: C.moon, lineHeight: 1 }}>{big}</span>
      <span style={{ fontFamily: FONT.text, fontWeight: 600, fontSize: 24, color: C.dim }}>{small}</span>
    </div>
  )
}
