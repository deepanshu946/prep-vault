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
      {/* phase B: JEE Main lands full-frame, then the frame splits and NEET UG wipes in on its word */}
      {t >= tJee - 0.05 && (() => {
        const split = prog(t, tNeet - 0.35, 0.7, E.p3io)
        return (
          <AbsoluteFill style={zoomIn(t, tJee - 0.02, 18)}>
            <Panel t={t} at={tJee} spot={JEE} left={330 - 270 * split} width={1260 - 380 * split} tint="rgba(157,187,230,.16)" />
            <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${100 - 52 * prog(t, tNeet - 0.3, 0.65, E.p3io)}%)` }}>
              <Panel t={t} at={tNeet} spot={NEET} left={980} width={880} tint="rgba(240,138,75,.14)" />
            </div>
            {/* the seam */}
            <div style={{ position: 'absolute', top: 70, bottom: 190, left: 960, width: 2, background: `linear-gradient(180deg, transparent, ${C.ribbon}, transparent)`, opacity: split, transform: `scaleY(${split})` }} />
          </AbsoluteFill>
        )
      })()}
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

// From content/ on main (2026-10-07): questions by subject (PYQ + bank) and past papers by year.
interface Spot { field: string; name: string; total: number; subjects: [string, number][]; years: [string, number][]; foot: string; snippets: string[] }
const JEE: Spot = {
  field: 'Engineering', name: 'JEE Main', total: 27800,
  subjects: [['Physics', 8090], ['Chemistry', 10199], ['Maths', 9528]],
  years: [['15', 2], ['16', 3], ['17', 3], ['18', 4], ['19', 16], ['20', 16], ['21', 30], ['22', 24], ['23', 24], ['24', 20], ['25', 10], ['26', 19]],
  foot: `${NUMBERS.jeeMain.papers} past papers · 2015–2026 · ${NUMBERS.jeeMain.tests} tests`,
  snippets: ['The unit of impulse is the same as that of', 'If ω is a cube root of unity, (1 + ω)⁷ = A + Bω', 'There is no S–S bond in', 'Electron volt is a unit of', 'Compound with maximum ionic character', 'Which is not a unit of time?'],
}
const NEET: Spot = {
  field: 'Medical', name: 'NEET UG', total: 12100,
  subjects: [['Physics', 2363], ['Chemistry', 3737], ['Biology', 6056]],
  years: [['17', 1], ['18', 1], ['19', 1], ['20', 1], ['21', 1], ['22', 1], ['23', 1], ['24', 1], ['25', 1]],
  foot: `9 past papers · 2017–2025 · ${NUMBERS.neetUg.tests} tests`,
  snippets: ['The dimensional formula of coefficient of viscosity', "Planck's constant has the dimensions of", 'The dimensions of the shear modulus', 'Angular frequency is measured in rad s⁻¹'],
}

/** One exam's spotlight: drifting real question snippets behind, a huge rolling count with a light sweep, subject bars, a lit year timeline. */
function Panel({ t, at, spot, left, width, tint }: { t: number; at: number; spot: Spot; left: number; width: number; tint: string }) {
  const n = tw(t, at + 0.05, 1.1, 0, spot.total, E.p4out)
  const sweep = prog(t, at + 0.9, 0.9, E.p3io)
  const max = Math.max(...spot.subjects.map((s) => s[1]))
  const ymax = Math.max(...spot.years.map((y) => y[1]))
  return (
    <div style={{ position: 'absolute', left, top: 66, width, height: 820, borderRadius: 34, overflow: 'hidden', background: `radial-gradient(90% 80% at 20% 0%, ${tint}, transparent 70%), linear-gradient(160deg, #15254A, #0E1A36)`, border: `1.5px solid ${C.hair}`, boxShadow: '0 50px 110px -40px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.07)' }}>
      {/* depth: real question snippets drifting up behind */}
      {spot.snippets.map((s, i) => {
        const y = 760 - ((t - at) * (36 + i * 7) + i * 130) % 900
        return <div key={i} style={{ position: 'absolute', left: 40 + ((i * 197) % Math.max(200, width - 520)), top: y, fontFamily: FONT.siteSerif, fontSize: 22, color: C.moon, opacity: 0.07 + 0.04 * (i % 2), whiteSpace: 'nowrap', filter: 'blur(1.2px)', padding: '10px 16px', borderRadius: 12, border: `1px solid ${C.hair}` }}>{s}</div>
      })}
      <div style={{ position: 'absolute', inset: '42px 56px' }}>
        <div style={{ ...rise(t, at - 0.05, 0.5, 16), display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontFamily: FONT.text, fontWeight: 700, fontSize: 22, letterSpacing: '.16em', textTransform: 'uppercase', color: C.mid, background: C.sky, borderRadius: 8, padding: '7px 14px' }}>{spot.field}</span>
          <span style={{ fontFamily: FONT.display, fontSize: 74, color: C.moon }}>{spot.name}</span>
        </div>
        <div style={{ ...rise(t, at, 0.5, 20), marginTop: 18, display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
          <span style={{
            fontFamily: FONT.display, fontSize: 190, lineHeight: 0.95, letterSpacing: '-0.025em', fontVariantNumeric: 'tabular-nums',
            backgroundImage: `linear-gradient(105deg, ${C.moon} 0%, ${C.moon} ${sweep * 140 - 30}%, #FFFFFF ${sweep * 140 - 18}%, ${C.moon} ${sweep * 140 - 6}%, ${C.moon} 100%)`,
            WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
          }}>{inr(n)}</span>
          <span style={{ fontFamily: FONT.display, fontSize: 140, color: C.ribbon, lineHeight: 1 }}>+</span>
        </div>
        <div style={{ ...rise(t, at + 0.2, 0.5, 10), fontFamily: FONT.text, fontWeight: 600, fontSize: 24, letterSpacing: '.16em', textTransform: 'uppercase', color: C.sky, marginTop: 4 }}>questions</div>
        {/* subjects */}
        <div style={{ display: 'grid', gap: 18, marginTop: 34 }}>
          {spot.subjects.map(([name, v], i) => {
            const k = prog(t, at + 0.45 + i * 0.12, 0.8, E.p3out)
            return (
              <div key={name} style={{ display: 'grid', gridTemplateColumns: '190px 1fr 140px', alignItems: 'center', gap: 20, opacity: Math.min(1, k * 3) }}>
                <span style={{ fontFamily: FONT.text, fontWeight: 600, fontSize: 30, color: C.moon }}>{name}</span>
                <span style={{ height: 22, borderRadius: 11, background: 'rgba(243,241,236,.08)', overflow: 'hidden' }}>
                  <i style={{ display: 'block', height: '100%', width: `${(100 * v * k) / max}%`, borderRadius: 8, background: `linear-gradient(90deg, ${C.sky}, ${C.ribbon})` }} />
                </span>
                <span style={{ fontFamily: FONT.mono, fontWeight: 600, fontSize: 30, color: C.moon, textAlign: 'right' }}>{inr(v * k)}</span>
              </div>
            )
          })}
        </div>
        {/* past papers by year: dots light left to right, sized by papers that year */}
        <div style={{ marginTop: 36, display: 'flex', alignItems: 'flex-end', gap: 10, height: 120 }}>
          {spot.years.map(([y, c], i) => {
            const k = prog(t, at + 0.75 + i * 0.06, 0.35, E.p3out)
            const h = 18 + (70 * c) / ymax
            return (
              <div key={y} style={{ flex: 1, display: 'grid', justifyItems: 'center', gap: 8 }}>
                <div style={{ width: '62%', height: h * k, borderRadius: 6, background: k > 0.5 ? C.sky : 'rgba(243,241,236,.15)', boxShadow: k > 0.9 ? '0 0 18px rgba(157,187,230,.35)' : undefined }} />
                <span style={{ fontFamily: FONT.mono, fontSize: 20, color: C.dim }}>'{y}</span>
              </div>
            )
          })}
        </div>
        <div style={{ ...rise(t, at + 1.4, 0.5, 10), marginTop: 22, fontFamily: FONT.text, fontWeight: 500, fontSize: 28, color: C.dim }}>{spot.foot}</div>
      </div>
    </div>
  )
}
