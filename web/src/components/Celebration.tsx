import { useEffect } from 'react'
import { useApp } from '../state'
import { Spot } from './Illustrations'

const COLORS = ['var(--accent)', 'var(--eosin, #C6502F)', 'var(--ok)', 'var(--warn)', 'var(--review)']
const PIECES = Array.from({ length: 28 }, (_, i) => ({ left: (i * 37) % 100, delay: (i % 7) * 0.08, dur: 1.6 + (i % 5) * 0.25, color: COLORS[i % COLORS.length], rot: (i * 53) % 360 }))

/** "Daily goal reached": a short burst of confetti and a small card, shown once when today's answers pass the goal. Dismisses itself. */
export function Celebration() {
  const { celebrate, clearCelebrate } = useApp()
  useEffect(() => {
    if (!celebrate) return
    const t = setTimeout(clearCelebrate, 4200)
    return () => clearTimeout(t)
  }, [celebrate])
  if (!celebrate) return null
  return (
    <div className="celebrate" role="status" aria-live="polite">
      <div className="confetti" aria-hidden="true">{PIECES.map((p, i) => <i key={i} style={{ left: `${p.left}%`, background: p.color, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`, transform: `rotate(${p.rot}deg)` }} />)}</div>
      <button className="celebrate-card" onClick={clearCelebrate}>
        <Spot kind="trophy" size={64} />
        <span><b>Daily goal reached!</b><small>Nice work. See you tomorrow?</small></span>
      </button>
    </div>
  )
}
