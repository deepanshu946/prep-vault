import type { ReactNode } from 'react'
import { getInputProps } from 'remotion'
import '../../../web/src/styles.css' // the site's real stylesheet: rebuilt screens use its classes, so they match the live UI
import { E, prog } from '../motion'

/** A camera stop: from `at` (scene seconds) the view glides to centre canvas point (x, y) at zoom s (1 = canvas width fills the window). */
export interface Shot { at: number; x: number; y: number; s: number }

const W = 1560, H = 830 // window size in the video
// `--props='{"ruler":true}'` shows the whole canvas with a 100px grid, to read off camera coordinates.
const RULER = !!(getInputProps() as { ruler?: boolean }).ruler

/**
 * A designed window (no real browser chrome) that shows site markup at a desktop width, with a virtual camera.
 * Moves between shots take 0.75s on power3.inOut, then hold still (MOTION.md rule 3: no lazy drifting).
 */
/** Camera centre/zoom at t, plus the top of the visible canvas area (used to keep a sticky element in view). */
export function cameraAt(t: number, shots: Shot[], canvas = 1440) {
  let { x, y, s } = shots[0]
  for (let i = 1; i < shots.length; i++) {
    const p = prog(t, shots[i].at, 0.75, E.p3io)
    x += (shots[i].x - x) * p; y += (shots[i].y - y) * p; s += (shots[i].s - s) * p
  }
  return { x, y, s, top: y - H / (2 * (W / canvas) * s) }
}

export function SiteWindow({ t, shots, canvas = 1440, enterAt = 0, top = 50, children }: { t: number; shots: Shot[]; canvas?: number; enterAt?: number; top?: number; children: ReactNode }) {
  let { x, y, s } = cameraAt(t, shots, canvas)
  if (RULER) { s = 0.45; x = canvas / 2; y = 900 }
  const k = RULER ? 1 : prog(t, enterAt, 0.8, E.p3out)
  const S = (W / canvas) * s
  return (
    <div style={{ position: 'absolute', left: (1920 - W) / 2, top, width: W, height: H, perspective: 1600 }}>
      <div style={{
        width: '100%', height: '100%', borderRadius: 22, overflow: 'hidden', position: 'relative', background: '#F5F3EE',
        boxShadow: '0 50px 120px -40px rgba(0,0,0,.85), 0 0 0 1px rgba(243,241,236,.10)',
        transform: `translateY(${(1 - k) * 90}px) rotateX(${(1 - k) * 10}deg)`, opacity: k, transformOrigin: '50% 100%',
      }}>
        <div className="site-root" style={{ position: 'absolute', left: 0, top: 0, width: canvas, transformOrigin: '0 0', transform: `translate(${W / 2 - x * S}px, ${H / 2 - y * S}px) scale(${S})`, padding: '28px 40px', boxSizing: 'border-box' }}>
          {children}
          {RULER && Array.from({ length: 22 }, (_, i) => (
            <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: i * 100, borderTop: '1px solid rgba(255,0,0,.5)', font: '600 22px monospace', color: 'red' }}>{i * 100}</div>
          ))}
          {RULER && Array.from({ length: Math.ceil(canvas / 100) }, (_, i) => (
            <div key={`v${i}`} style={{ position: 'absolute', top: 0, height: 2200, left: i * 100, borderLeft: '1px solid rgba(0,0,255,.35)', font: '600 22px monospace', color: 'blue' }}>{i * 100}</div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** "Keyword glow" on a UI element while its word is spoken: lift + ribbon-orange ring. Spread into the element's style. */
export const glow = (t: number, at: number, until = Infinity) => {
  const on = prog(t, at - 0.05, 0.35, E.p3out) * (Number.isFinite(until) ? 1 - prog(t, until, 0.4, E.p3out) : 1)
  return on > 0
    ? { boxShadow: `0 0 0 ${3 * on}px rgba(240,138,75,${0.9 * on}), 0 ${18 * on}px ${40 * on}px -14px rgba(240,138,75,${0.45 * on})`, transform: `translateY(${-4 * on}px)`, position: 'relative' as const, zIndex: 2 }
    : {}
}
