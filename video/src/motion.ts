import { Easing, interpolate } from 'remotion'

// GSAP names (MOTION.md) mapped to Remotion easings: GSAP power1..4 = poly 2..5.
export const E = {
  p2out: Easing.out(Easing.poly(3)),
  p3out: Easing.out(Easing.poly(4)),
  p3in: Easing.in(Easing.poly(4)),
  p3io: Easing.inOut(Easing.poly(4)),
  p4out: Easing.out(Easing.poly(5)),
  p4in: Easing.in(Easing.poly(5)),
  expo: Easing.out(Easing.exp),
  site: Easing.bezier(0.2, 0.8, 0.2, 1),
  // the one deliberate overshoot (logo ribbon drop)
  back: Easing.out(Easing.back(1.6)),
  linear: (t: number) => t,
}

/** Tween in seconds: value at time t of a move from `from` to `to` starting at `start` lasting `dur`. Clamped both ends. */
export const tw = (t: number, start: number, dur: number, from: number, to: number, ease = E.p3out) =>
  interpolate(t, [start, start + Math.max(dur, 1e-6)], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })

/** 0→1 progress of a tween. */
export const prog = (t: number, start: number, dur: number, ease = E.p3out) => tw(t, start, dur, 0, 1, ease)

/** Standard entrance used for most reveals: rise 28px, fade in, slight blur clear. Returns a style object. */
export const rise = (t: number, start: number, dur = 0.7, dist = 28) => {
  const p = prog(t, start, dur)
  return { opacity: p, transform: `translateY(${(1 - p) * dist}px)`, filter: p < 1 ? `blur(${(1 - p) * 6}px)` : undefined }
}

/** Zoom-through entry (MOTION.md): scale 0.75→1, blur 10→0, opacity .15→1 over 0.5s expo. Before `start` it is hidden. */
export const zoomIn = (t: number, start: number, blur = 10) => {
  if (t < start) return { opacity: 0 }
  const p = prog(t, start, 0.5, E.expo)
  return { opacity: 0.15 + 0.85 * p, transform: `scale(${0.75 + 0.25 * p})`, filter: p < 1 ? `blur(${(1 - p) * blur}px)` : undefined }
}

/** Zoom-through exit: scale 1→1.2, blur 0→10, opacity →.15 over 0.2s, then gone at `start + 0.2`. */
export const zoomOut = (t: number, start: number, blur = 10) => {
  if (t < start) return {}
  if (t >= start + 0.2) return { opacity: 0 }
  const p = prog(t, start, 0.2, E.p3in)
  return { opacity: 1 - 0.85 * prog(t, start, 0.2, E.linear), transform: `scale(${1 + 0.2 * p})`, filter: `blur(${p * blur}px)` }
}

/** Deterministic pseudo-random in [0,1) from an integer seed (no Math.random in renders). */
export const rnd = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}
