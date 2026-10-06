import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { Sfx, type SfxName } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { E, prog, rise, tw, zoomIn, zoomOut } from '../motion'
import { NUMBERS } from '../numbers'
import { C } from '../theme'
import { useCue } from '../timeline'

const inr = (n: number) => Math.round(n).toLocaleString('en-IN')

export function S04Numbers() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const tLakh = cue('two lakh')
  const tPyq = cue('previous-year')
  const tBank = cue('bank')
  const tJee = cue('jee')
  const tNeet = cue('neet')
  const total = tw(t, tLakh - 0.1, 1.4, 0, 200000, E.p4out)

  return (
    <Stage glow={[70, 10, 15, 90]}>
      {/* phase A: two lakh questions, from two sources */}
      <AbsoluteFill style={{ alignItems: 'center', top: 150, ...zoomOut(t, tJee - 0.22) }}>
        <div style={{ ...rise(t, tLakh - 0.15, 0.5, 20), fontFamily: FONT.display, fontSize: 300, lineHeight: 0.95, color: C.moon, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>
          {inr(total)}<span style={{ color: C.ribbon }}>+</span>
        </div>
        <div style={{ ...rise(t, tLakh + 0.3, 0.6, 16), fontFamily: FONT.text, fontWeight: 600, fontSize: 32, letterSpacing: '.18em', textTransform: 'uppercase', color: C.sky, marginTop: 10 }}>questions</div>
        <div style={{ display: 'flex', gap: 26, marginTop: 56 }}>
          <Source label="Past papers" sub="previous-year, exam by exam" at={tPyq - 0.1} t={t} />
          <div style={{ alignSelf: 'center', fontFamily: FONT.display, fontSize: 60, color: C.ribbon, opacity: prog(t, tBank - 0.35, 0.4) }}>+</div>
          <Source label="Question bank" sub="chapter-wise practice" at={tBank - 0.15} t={t} />
        </div>
      </AbsoluteFill>

      <Sfx cues={[
        ...[0, 0.1, 0.2, 0.32, 0.46, 0.64, 0.86].map((d) => ['tick', tLakh - 0.1 + d] as [SfxName, number]),
        ['pop', tPyq], ['pop', tBank], ['whoosh-soft', tJee - 0.2], ['pop', tNeet],
      ]} />
      {/* phase B: spotlight on two exams (zoom-through from phase A) */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 140 }}>
        <div style={{ display: 'flex', gap: 40 }}>
          <div style={zoomIn(t, tJee - 0.02)}>
            <ExamCard t={t} at={tJee} name="JEE Main" field="Engineering" n={27800} rows={[[NUMBERS.jeeMain.papers, 'past papers'], [NUMBERS.jeeMain.tests, 'ready-made tests']]} />
          </div>
          <div style={zoomIn(t, tNeet - 0.05)}>
            <ExamCard t={t} at={tNeet} name="NEET UG" field="Medical" n={12100} rows={[[NUMBERS.neetUg.tests, 'ready-made tests']]} />
          </div>
        </div>
      </AbsoluteFill>
    </Stage>
  )
}

function Source({ label, sub, at, t }: { label: string; sub: string; at: number; t: number }) {
  return (
    <div style={{ ...rise(t, at, 0.6, 26), padding: '22px 34px', borderRadius: 22, background: 'rgba(243,241,236,.05)', border: `1.5px solid ${C.hair}`, minWidth: 380 }}>
      <div style={{ fontFamily: FONT.display, fontSize: 48, color: C.moon }}>{label}</div>
      <div style={{ fontFamily: FONT.text, fontSize: 24, color: C.dim, marginTop: 6 }}>{sub}</div>
    </div>
  )
}

function ExamCard({ t, at, name, field, n, rows }: { t: number; at: number; name: string; field: string; n: number; rows: [string, string][] }) {
  const v = tw(t, at + 0.05, 1.1, 0, n, E.p4out)
  return (
    <div style={{ width: 620, padding: '40px 46px 42px', borderRadius: 30, background: 'linear-gradient(160deg, rgba(243,241,236,.09), rgba(243,241,236,.03))', border: `1.5px solid ${C.hair}`, boxShadow: '0 40px 90px -40px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.08)' }}>
      <div style={{ fontFamily: FONT.text, fontWeight: 600, fontSize: 22, letterSpacing: '.16em', textTransform: 'uppercase', color: C.sky }}>{field}</div>
      <div style={{ fontFamily: FONT.display, fontSize: 76, color: C.moon, marginTop: 6 }}>{name}</div>
      <div style={{ fontFamily: FONT.display, fontSize: 132, lineHeight: 1, color: C.moon, marginTop: 22, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>
        {inr(v)}<span style={{ color: C.ribbon }}>+</span>
      </div>
      <div style={{ fontFamily: FONT.text, fontSize: 26, color: C.dim, marginTop: 6 }}>questions</div>
      <div style={{ height: 1, background: C.hair, margin: '26px 0 20px' }} />
      <div style={{ display: 'flex', gap: 34 }}>
        {rows.map(([v2, l], i) => (
          <div key={l} style={rise(t, at + 0.45 + i * 0.12, 0.5, 12)}>
            <span style={{ fontFamily: FONT.mono, fontWeight: 600, fontSize: 34, color: C.moon }}>{v2}</span>
            <span style={{ fontFamily: FONT.text, fontSize: 24, color: C.dim, marginLeft: 10 }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
