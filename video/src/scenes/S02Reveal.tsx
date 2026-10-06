import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { LogoMark } from '../components/Logo'
import { ScreenBackdrop } from '../components/ScreenBackdrop'
import { Sfx } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { E, prog } from '../motion'
import { C } from '../theme'
import { useCue } from '../timeline'
import { FOCUS } from './S01Hook'

export function S02Reveal() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const tCalm = cue('calmer')
  const tMeet = cue('meet')
  const tHit = cue('prep') // the slam lands on "Prep"

  const bloom = prog(t, tCalm - 0.1, 1.4, E.p3out)
  const stage = prog(t, tCalm - 0.2, 1.6, E.p2out)
  const point = 1 - prog(t, tMeet - 0.1, 0.3, E.p3out)
  const draw = prog(t, tMeet - 0.25, 0.75, E.p3io)
  const drop = prog(t, tHit - 0.05, 0.5, E.back)
  const slam = prog(t, tHit - 0.05, 0.55, E.expo)
  const ring = prog(t, tHit + 0.5, 0.45, E.p3out)
  const sweep = prog(t, tHit + 0.6, 1.0, E.p3io)
  const flash =frame === Math.round((tHit + 0.5) * fps) ? 0.32 : 0 // exactly one frame, at impact

  return (
    <AbsoluteFill style={{ background: '#050B18' }}>
      <AbsoluteFill style={{ opacity: stage }}><Stage /></AbsoluteFill>

      {/* the light pool that blooms from the handoff point */}
      <div style={{ position: 'absolute', left: FOCUS.x - 700, top: FOCUS.y - 700, width: 1400, height: 1400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(157,187,230,.30) 0%, rgba(157,187,230,.08) 35%, transparent 62%)', transform: `scale(${0.05 + 0.95 * bloom})`, opacity: 0.4 + 0.6 * bloom }} />

      {/* site screens rise behind, slightly out of focus */}
      <ScreenBackdrop t={t} at={tHit + 0.35} />

      {/* glow seat for the lockup */}
      <div style={{ position: 'absolute', left: 960 - 820, top: FOCUS.y - 300, width: 1640, height: 600, background: 'radial-gradient(closest-side, rgba(11,22,48,.96) 40%, rgba(11,22,48,0))', opacity: prog(t, tHit, 0.6) }} />

      {/* handoff point from S01 */}
      <div style={{ position: 'absolute', left: FOCUS.x - 9, top: FOCUS.y - 9, width: 18, height: 18, borderRadius: '50%', background: C.moon, opacity: point, boxShadow: '0 0 30px 8px rgba(243,241,236,.55), 0 0 120px 40px rgba(157,187,230,.25)', transform: `scale(${1 + bloom * 0.6})` }} />

      {/* the lockup */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: FOCUS.y - 110, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34 }}>
        <div style={{ opacity: Math.min(1, draw * 4) }}><LogoMark size={190} draw={draw} drop={drop} /></div>
        <div style={{
          fontFamily: FONT.display, fontSize: 176, lineHeight: 1, letterSpacing: '-0.015em', transform: `scale(${1.15 - 0.15 * slam})`, opacity: Math.min(1, slam * 3), transformOrigin: '30% 50%', whiteSpace: 'nowrap',
          // one light pass across the wordmark, in step with the shimmer sound
          backgroundImage: `linear-gradient(105deg, ${C.moon} 0%, ${C.moon} ${sweep * 140 - 30}%, #FFFFFF ${sweep * 140 - 20}%, ${C.moon} ${sweep * 140 - 10}%, ${C.moon} 100%)`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
        }}>
          Prep Vault
        </div>
      </div>

      {/* impact ring */}
      <div style={{ position: 'absolute', left: FOCUS.x - 380, top: FOCUS.y - 380, width: 760, height: 760, borderRadius: '50%', border: `3px solid ${C.ribbon}`, transform: `scale(${0.34 + 2.06 * ring})`, opacity: ring > 0 && ring < 1 ? 0.9 * (1 - ring) : 0 }} />
      <AbsoluteFill style={{ background: C.moon, opacity: flash }} />
      <Sfx cues={[['rise', tCalm - 0.1], ['impact', tHit + 0.45], ['shimmer', tHit + 0.6, 0.8]]} />
    </AbsoluteFill>
  )
}
