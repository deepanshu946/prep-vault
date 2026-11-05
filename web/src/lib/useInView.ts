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
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: margin, threshold: 0.12 })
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
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { (e.target as HTMLElement).classList.add('in'); io.unobserve(e.target) } }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 })
    for (const k of kids) { k.classList.add('an-rv'); io.observe(k) }
    return () => { io.disconnect(); for (const k of kids) k.classList.remove('an-rv', 'in') }
  }, [])
}
