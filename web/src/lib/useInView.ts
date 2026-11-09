import { useCallback, useEffect, useRef, useState } from 'react'

export const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** `seen` turns true the first time the element scrolls into view (and stays true), so a chart can play its entrance once. With reduced motion, or no IntersectionObserver, it is true at once. */
export function useInView<T extends Element>(margin = '0px 0px -8% 0px') {
  const ref = useRef<T | null>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (typeof IntersectionObserver === 'undefined' || reducedMotion()) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: margin, threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [seen, margin])
  return [ref, seen] as const
}

/** A ref callback for a page root: each direct child (except the header bits) fades and slides up the first time it scrolls into view. Skipped with reduced motion. */
export function useReveal() {
  return useCallback((root: HTMLElement | null) => {
    if (!root || typeof IntersectionObserver === 'undefined' || reducedMotion()) return
    const kids = [...root.children].filter((el) => !el.matches('.an-crumbs,.page-head,.tests-switch')) as HTMLElement[]
    // threshold 0: one pixel on screen is enough. A fraction of the area would never be met by a very tall block (the all-exams grid) and it would stay invisible.
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { (e.target as HTMLElement).classList.add('in'); io.unobserve(e.target) } }, { rootMargin: '0px 0px -5% 0px', threshold: 0 })
    for (const k of kids) { k.classList.add('an-rv'); io.observe(k) }
    // failsafe: whatever is on screen after a moment is shown, whatever the observer did
    const t = window.setTimeout(() => { for (const k of kids) { const r = k.getBoundingClientRect(); if (!k.classList.contains('in') && r.top < innerHeight && r.bottom > 0) { k.classList.add('in'); io.unobserve(k) } } }, 1200)
    return () => { clearTimeout(t); io.disconnect(); for (const k of kids) k.classList.remove('an-rv', 'in') }
  }, [])
}
