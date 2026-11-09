import { useEffect, useRef, useState } from 'react'
import { reducedMotion, useInView } from '../lib/useInView'

/** A number that eases up to its value once (about half a second) the first time it is on screen. With reduced motion, or where animation is unavailable, it just shows the value.
 * Later changes of `value` show at once, so a refresh never replays the count. `format` receives the in-between number. */
export function CountUp({ value, decimals = 0, format }: { value: number; decimals?: number; format?: (n: number) => string }) {
  const animate = typeof IntersectionObserver !== 'undefined' && !reducedMotion()
  const [ref, seen] = useInView<HTMLSpanElement>('0px')
  const [n, setN] = useState(animate ? 0 : value)
  const done = useRef(!animate)
  useEffect(() => {
    if (done.current) { setN(value); return }
    if (!seen) return
    let raf = 0
    const t0 = performance.now(), D = 550
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / D)
      setN(value * (1 - (1 - k) ** 3))
      if (k < 1) raf = requestAnimationFrame(tick); else done.current = true
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, value])
  return <span ref={ref} className="countup">{format ? format(n) : n.toFixed(decimals)}</span>
}
