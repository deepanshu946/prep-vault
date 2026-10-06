import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { LogoMark } from '../components/Logo'
import { ScreenBackdrop } from '../components/ScreenBackdrop'
import { Sfx, type SfxName } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { E, prog, rise } from '../motion'
import { C } from '../theme'
import { useCue } from '../timeline'

const CY = 400 // lockup centre line (content stays in the top 83%)

// Screens from the video fly in from the edges and fold into the logo (mirror of the intro).
const DECK = [
  { src: 'shots/home.png', fx: -1100, fy: -380, r: -14 },
  { src: 'shots/exams_jee_main.png', fx: 1150, fy: -300, r: 12 },
  { src: 'shots/tests.png', fx: -1000, fy: 420, r: 10 },
  { src: 'shots/mocks.png', fx: 1050, fy: 460, r: -9 },
  { src: 'shots/practice.png', fx: 0, fy: 700, r: 4 },
]
const URL_TEXT = 'prepvault.online'

export function S12End() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue, cueEnd } = useCue()
  const tLogo = cue('prep')
  const tTag = cue('every')
  const tPlace = cue('one place')
  const tSign = cue('sign up')
  const tUrl = cue('prepvault')
  const tUrlEnd = cueEnd('online')

  const lock = prog(t, tLogo + 0.25, 0.55, E.expo)
  const draw = prog(t, tLogo - 0.05, 0.6, E.p3io)
  const drop = prog(t, tLogo + 0.2, 0.5, E.back)
  const sweep = prog(t, tPlace + 0.15, 1.1, E.p3io) // one light pass over the wordmark
  const btn = prog(t, tSign - 0.05, 0.6, E.p3out)
  const typed = Math.round(URL_TEXT.length * prog(t, tUrl, Math.max(0.4, tUrlEnd - tUrl), E.linear))
  const line = prog(t, tUrlEnd + 0.05, 0.6, E.p3out)
  const pulse = prog(t, tUrlEnd + 0.75, 0.9, E.p3out) // one glow pulse on the CTA once the URL is complete, then a still hold
  const caret =typed > 0 && t < tUrlEnd + 0.5

  return (
    <Stage glow={[50, 4, 50, 104]}>
      {/* mirror of the reveal: the dim tilted screens settle in behind once the logo has landed */}
      <ScreenBackdrop t={t} at={tLogo + 0.6} top={210} strength={0.22} />
      <div style={{ position: 'absolute', left: 960 - 900, top: CY - 260, width: 1800, height: 820, background: 'radial-gradient(closest-side, rgba(11,22,48,.95) 45%, rgba(11,22,48,0))' }} />

      {/* the deck folding into the logo */}
      {DECK.map((d, i) => {
        const k = prog(t, 0.05 + i * 0.06, 0.75, E.p3in)
        if (k >= 1) return null
        return (
          <div key={d.src} style={{ position: 'absolute', left: 960 - 420, top: CY - 260, width: 840, height: 525, transform: `translate(${d.fx * (1 - k)}px, ${d.fy * (1 - k)}px) rotate(${d.r * (1 - k)}deg) scale(${1 - 0.92 * k})`, opacity: 1 - prog(t, 0.05 + i * 0.06 + 0.55, 0.2, E.linear), filter: `blur(${k * 8}px)` }}>
            <Img src={staticFile(d.src)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', borderRadius: 16, boxShadow: '0 40px 90px -30px rgba(0,0,0,.8)' }} />
          </div>
        )
      })}

      {/* lockup */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: CY - 100, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30 }}>
        <div style={{ opacity: Math.min(1, draw * 4) }}><LogoMark size={168} draw={draw} drop={drop} /></div>
        <div
          style={{
            fontFamily: FONT.display, fontSize: 156, lineHeight: 1, letterSpacing: '-0.015em', whiteSpace: 'nowrap',
            transform: `scale(${1.12 - 0.12 * lock})`, opacity: Math.min(1, lock * 3), transformOrigin: '30% 50%',
            backgroundImage: `linear-gradient(105deg, ${C.moon} 0%, ${C.moon} ${sweep * 140 - 30}%, #FFFFFF ${sweep * 140 - 20}%, ${C.moon} ${sweep * 140 - 10}%, ${C.moon} 100%)`,
            WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
          }}
        >
          Prep Vault
        </div>
      </div>

      {/* tagline, word by word as it is spoken */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: CY + 130, display: 'flex', justifyContent: 'center', gap: 18, fontFamily: FONT.display, fontSize: 66, color: C.moon }}>
        <span style={rise(t, tTag - 0.05, 0.6, 22)}>Every exam.</span>
        <span style={{ ...rise(t, tPlace - 0.05, 0.6, 22), fontStyle: 'italic', color: C.ribbon }}>One place.</span>
      </div>

      {/* call to action */}
      <AbsoluteFill style={{ alignItems: 'center', top: CY + 270 }}>
        <div style={{ opacity: btn, transform: `translateY(${(1 - btn) * 24}px) scale(${0.94 + 0.06 * btn})`, display: 'inline-flex', alignItems: 'center', gap: 16, padding: '22px 44px', borderRadius: 999, background: C.ribbon, color: C.mid, fontFamily: FONT.text, fontWeight: 700, fontSize: 38, boxShadow: `0 18px 50px -16px rgba(240,138,75,.65), 0 0 0 ${pulse * 22}px rgba(240,138,75,${pulse > 0 ? 0.32 * (1 - pulse) : 0})` }}>
          Sign up and start your preparation
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke={C.mid} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <Sfx cues={[
          ['whoosh', 0.05], ['impact', tLogo + 0.75, 0.8], ['shimmer', tPlace + 0.15], ['pop', tSign],
          ...Array.from(URL_TEXT, (_, i) => ['key', tUrl + (i / URL_TEXT.length) * Math.max(0.4, tUrlEnd - tUrl), 0.9] as [SfxName, number, number]),
          ['rise', tUrlEnd + 0.05, 0.8],
        ]} />
        <div style={{ marginTop: 40, position: 'relative', fontFamily: FONT.mono, fontWeight: 500, fontSize: 62, color: C.moon, letterSpacing: '0.01em', height: 80 }}>
          <span style={{ visibility: 'hidden' }}>{URL_TEXT}</span>
          <span style={{ position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap' }}>
            {URL_TEXT.slice(0, typed)}
            {caret && <span style={{ display: 'inline-block', width: 4, height: 60, marginLeft: 4, verticalAlign: '-6px', background: C.ribbon }} />}
          </span>
          <div style={{ position: 'absolute', left: 0, bottom: -10, height: 5, borderRadius: 3, width: `${line * 100}%`, background: C.ribbon }} />
        </div>
      </AbsoluteFill>
    </Stage>
  )
}
