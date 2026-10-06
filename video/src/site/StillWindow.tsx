import type { ReactNode } from 'react'
import { Img, staticFile } from 'remotion'
import { E, prog } from '../motion'
import type { Shot } from './SiteWindow'

// Live-site captures (public/rec, 1600x1000 CSS px at 2x) in the same designed window as the rebuilt screens.
const W = 1560, H = 830
const IW = 1600, IH = 1000
const BASE = W / IW

export interface Layer { src: string; at: number }
export interface CursorKey { at: number; x: number; y: number }

/** Value of a keyframed camera at t (moves 0.75s power3.inOut, then holds), clamped so the view never leaves the image. */
function camera(t: number, shots: Shot[]) {
  let { x, y, s } = shots[0]
  for (let i = 1; i < shots.length; i++) {
    const p = prog(t, shots[i].at, 0.75, E.p3io)
    x += (shots[i].x - x) * p; y += (shots[i].y - y) * p; s += (shots[i].s - s) * p
  }
  const S = BASE * s, vw = W / S, vh = H / S
  x = Math.min(Math.max(x, Math.min(vw / 2, IW / 2)), Math.max(IW - vw / 2, IW / 2))
  y = Math.min(Math.max(y, Math.min(vh / 2, IH / 2)), Math.max(IH - vh / 2, IH / 2))
  return { x, y, S }
}

/**
 * State stills that swap (0.14s crossfade) at their `at`, a camera, an oversized cursor that glides between keys and
 * presses on `clicks` (press-ripple), and `overlay` children drawn in image coordinates on top (rebuilt panels, rings).
 */
export function StillWindow({ t, layers, shots, cursor = [], clicks = [], enterAt = 0, top = 50, overlay, frame }: {
  t: number; layers: Layer[]; shots: Shot[]; cursor?: CursorKey[]; clicks?: number[]; enterAt?: number; top?: number; overlay?: ReactNode; frame?: { left: number; width: number; height: number }
}) {
  const { x, y, S } = camera(t, shots)
  const k = prog(t, enterAt, 0.8, E.p3out)
  const box = frame ?? { left: (1920 - W) / 2, width: W, height: H }
  const sc = box.width / W
  return (
    <div style={{ position: 'absolute', left: box.left, top, width: box.width, height: box.height, perspective: 1600 }}>
      <div style={{
        width: '100%', height: '100%', borderRadius: 22 * sc, overflow: 'hidden', position: 'relative', background: '#F5F3EE',
        boxShadow: '0 50px 120px -40px rgba(0,0,0,.85), 0 0 0 1px rgba(243,241,236,.10)',
        transform: `translateY(${(1 - k) * 90}px) rotateX(${(1 - k) * 10}deg)`, opacity: k, transformOrigin: '50% 100%',
      }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: IW, height: IH, transformOrigin: '0 0', transform: `scale(${sc}) translate(${W / 2 - x * S}px, ${H / 2 - y * S}px) scale(${S})` }}>
          {layers.map((l, i) => {
            const next = layers[i + 1]
            const o = Math.min(prog(t, l.at, 0.14, E.linear) || (i === 0 ? 1 : 0), next ? 1 - prog(t, next.at + 0.14, 0.01, E.linear) : 1)
            return o > 0 ? <Img key={l.src} src={staticFile(l.src)} style={{ position: 'absolute', inset: 0, width: IW, height: IH, opacity: i === 0 ? 1 : o }} /> : null
          })}
          {overlay}
          <Cursor t={t} keys={cursor} clicks={clicks} />
        </div>
      </div>
    </div>
  )
}

/** Oversized cursor (oversized-cursor + press-ripple): glides 0.5s power3.inOut between keys, dips on each click with a ring. */
function Cursor({ t, keys, clicks }: { t: number; keys: CursorKey[]; clicks: number[] }) {
  if (!keys.length || t < keys[0].at - 0.3) return null
  let { x, y } = keys[0]
  for (let i = 1; i < keys.length; i++) {
    const p = prog(t, keys[i].at - 0.5, 0.5, E.p3io)
    x += (keys[i].x - x) * p; y += (keys[i].y - y) * p
  }
  const c = clicks.filter((a) => t >= a - 0.08).pop()
  const press = c != null ? prog(t, c - 0.08, 0.08, E.p3out) * (1 - prog(t, c + 0.06, 0.18, E.p3out)) : 0
  const ring = c != null ? prog(t, c, 0.55, E.p3out) : 1
  const appear = prog(t, keys[0].at - 0.3, 0.3, E.p3out)
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, zIndex: 20, opacity: appear }}>
      {ring < 1 && <div style={{ position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: '50%', border: '3px solid rgba(240,138,75,.9)', background: 'rgba(240,138,75,.12)', transform: `scale(${0.2 + ring})`, opacity: 1 - ring }} />}
      <svg width="34" height="40" viewBox="0 0 24 28" style={{ position: 'absolute', left: -4, top: -3, transform: `scale(${1 - 0.14 * press})`, transformOrigin: '4px 3px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,.35))' }}>
        <path d="M4 3 L4 22 L9 17.5 L12.5 25 L15.6 23.6 L12.2 16.2 L19 16 Z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

/** Pulsing ribbon ring around an image-space box (highlight a real UI element on its word). */
export function Ring({ t, at, box, until = Infinity, pad = 6, r = 10 }: { t: number; at: number; box: { x: number; y: number; w: number; h: number }; until?: number; pad?: number; r?: number }) {
  const on = prog(t, at - 0.05, 0.3, E.p3out) * (Number.isFinite(until) ? 1 - prog(t, until, 0.3, E.p3out) : 1)
  if (on <= 0) return null
  return <div style={{ position: 'absolute', left: box.x - pad, top: box.y - pad, width: box.w + 2 * pad, height: box.h + 2 * pad, borderRadius: r, border: `3px solid rgba(240,138,75,${on})`, boxShadow: `0 0 0 ${6 * on}px rgba(240,138,75,${0.16 * on}), 0 0 ${30 * on}px rgba(240,138,75,${0.35 * on})`, pointerEvents: 'none', zIndex: 10 }} />
}
