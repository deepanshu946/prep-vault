import type { ReactNode } from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { C } from '../theme'

/**
 * The Midnight Vault stage: deep navy, two soft light pools (sky top-right, ribbon bottom-left),
 * then film grain and a vignette over everything. `glow` shifts the pools per scene so cuts feel like new shots.
 */
export function Stage({ children, glow = [78, 18, 12, 96], grain = true }: { children?: ReactNode; glow?: [number, number, number, number]; grain?: boolean }) {
  const [sx, sy, rx, ry] = glow
  return (
    <AbsoluteFill style={{ background: C.mid, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(52% 64% at ${sx}% ${sy}%, rgba(141,179,227,.22), transparent 70%),
            radial-gradient(44% 58% at ${rx}% ${ry}%, rgba(240,138,75,.13), transparent 70%),
            linear-gradient(180deg, ${C.mid} 0%, #0A1428 100%)`,
        }}
      />
      {children}
      {grain && <Grain />}
      <Vignette />
    </AbsoluteFill>
  )
}

/** Film grain: SVG noise whose seed steps every 2 frames (deterministic, looks like real grain, not static). */
export function Grain({ opacity = 0.075 }: { opacity?: number }) {
  const f = useCurrentFrame()
  const seed = Math.floor(f / 2) % 97
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity }}>
      <svg width="100%" height="100%">
        <filter id={`g${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${seed})`} />
      </svg>
    </AbsoluteFill>
  )
}

export function Vignette() {
  return <AbsoluteFill style={{ pointerEvents: 'none', background: 'radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(4,8,18,.55) 100%)' }} />
}
