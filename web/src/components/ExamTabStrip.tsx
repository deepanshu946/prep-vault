import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

interface ExamTabStripProps {
  label?: string
  role?: 'tablist' | 'navigation'
  activeKey?: string | null
  className?: string
  children: ReactNode
}

/**
 * Sleek horizontal exam switcher strip with overflow-aware scroll arrows,
 * soft edge fades, and zero vertical scroll wobble.
 */
export function ExamTabStrip({
  label = 'Exam',
  role = 'tablist',
  activeKey,
  className = 'hide-phone',
  children,
}: ExamTabStripProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const syncOverflow = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanLeft(scrollLeft > 4)
    setCanRight(scrollLeft + clientWidth < scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    syncOverflow()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncOverflow) : null
    ro?.observe(el)
    window.addEventListener('resize', syncOverflow, { passive: true })
    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', syncOverflow)
    }
  }, [syncOverflow, children])

  // Keep the active exam chip comfortably visible horizontally without scrolling the page vertically
  useEffect(() => {
    const el = trackRef.current
    if (!el || !activeKey) return
    const active = el.querySelector<HTMLElement>('.on')
    if (active) active.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' })
  }, [activeKey])

  const nudge = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 260, behavior: 'smooth' })
  }

  return (
    <div className={`ets${canLeft ? ' can-l' : ''}${canRight ? ' can-r' : ''}${className ? ` ${className}` : ''}`}>
      {canLeft && (
        <button
          type="button"
          className="ets-arrow l"
          onClick={() => nudge(-1)}
          aria-label="Scroll exams left"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}
      <div
        ref={trackRef}
        className="ets-track"
        role={role}
        aria-label={label}
        onScroll={syncOverflow}
      >
        {children}
      </div>
      {canRight && (
        <button
          type="button"
          className="ets-arrow r"
          onClick={() => nudge(1)}
          aria-label="Scroll exams right"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      )}
    </div>
  )
}
