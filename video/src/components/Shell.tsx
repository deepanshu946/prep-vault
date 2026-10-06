import type { ReactNode } from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { E, prog } from '../motion'

/**
 * How a scene enters and leaves (MOTION.md "Cuts").
 * left/up: cut-the-curve, travelling 230px on that axis with power4, velocity-matched with the neighbour.
 * zoom: full-frame zoom-through (18px blur). none: the scene choreographs its own handoff.
 */
export type Cut = 'left' | 'up' | 'zoom' | 'none'

const DIST = 230
const IN = 0.42
const OUT = 0.3

export function Shell({ children, enter, exit, length }: { children: ReactNode; enter: Cut; exit: Cut; length: number }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  let x = 0, y = 0, scale = 1, blur = 0, opacity = 1

  if (enter !== 'none' && t < IN) {
    const p = prog(t, 0, IN, E.p4out)
    if (enter === 'zoom') {
      const z = prog(t, 0, 0.5, E.expo)
      scale = 0.75 + 0.25 * z; blur = (1 - z) * 18; opacity = 0.15 + 0.85 * z
    } else {
      const d = (1 - p) * DIST
      if (enter === 'left') x = d; else y = d
      opacity = 0.35 + 0.65 * prog(t, 0, IN * 0.6, E.p2out)
    }
  }
  const outAt = length - OUT
  if (exit !== 'none' && t >= outAt) {
    const p = prog(t, outAt, OUT, E.p4in)
    if (exit === 'zoom') {
      const z = prog(t, length - 0.2, 0.2, E.p3in)
      scale = 1 + 0.2 * z; blur = z * 18; opacity = t >= length - 0.2 ? 1 - 0.85 * prog(t, length - 0.2, 0.2, E.linear) : 1
    } else {
      const d = -p * DIST
      if (exit === 'left') x = d; else y = d
      opacity = 1 - prog(t, outAt + 0.06, OUT - 0.06, E.linear) // fade ends right at the cut: no dead air
    }
  }
  return (
    <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${scale})`, filter: blur ? `blur(${blur}px)` : undefined, opacity }}>
      {children}
    </AbsoluteFill>
  )
}
