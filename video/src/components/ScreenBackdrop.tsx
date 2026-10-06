import { AbsoluteFill, Img, staticFile } from 'remotion'
import { E, prog } from '../motion'

// Real site screens tilted in 3D behind a lockup (depth layer): left, right, and one far back.
const SCREENS = [
  { src: 'shots/home.png', x: -640, y: 40, ry: 26, z: -260, delay: 0 },
  { src: 'shots/exams_jee_main.png', x: 640, y: 40, ry: -26, z: -260, delay: 0.08 },
  { src: 'shots/tests.png', x: 0, y: -230, ry: 0, z: -900, delay: 0.16 },
]

/** Screens rise in from `at` (scene seconds); `top` is where the cards sit. Used by the reveal and mirrored by the end card. */
export function ScreenBackdrop({ t, at, top = 250, strength = 0.34 }: { t: number; at: number; top?: number; strength?: number }) {
  return (
    <AbsoluteFill style={{ perspective: 1800, perspectiveOrigin: '50% 45%' }}>
      {SCREENS.map((s) => {
        const k = prog(t, at + s.delay, 1.1, E.p3out)
        return (
          <div key={s.src} style={{ position: 'absolute', left: 960 - 520 + s.x, top: top + s.y, width: 1040, height: 650, transformStyle: 'preserve-3d', transform: `translateY(${(1 - k) * 160}px) translateZ(${s.z}px) rotateY(${s.ry}deg) rotateX(6deg)`, opacity: strength * k, filter: 'blur(2.5px) saturate(.85)' }}>
            <Img src={staticFile(s.src)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', borderRadius: 18, boxShadow: '0 40px 90px -30px rgba(0,0,0,.8)' }} />
            <AbsoluteFill style={{ borderRadius: 18, background: 'linear-gradient(180deg, rgba(11,22,48,.05), rgba(11,22,48,.55))' }} />
          </div>
        )
      })}
    </AbsoluteFill>
  )
}
