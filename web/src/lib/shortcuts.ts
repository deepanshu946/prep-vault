import { useEffect, useRef } from 'react'

export type KeyAction =
  | { type: 'opt'; i: number } | { type: 'enter' } | { type: 'next' } | { type: 'prev' }
  | { type: 'solution' } | { type: 'bookmark' } | { type: 'mark' } | { type: 'help' }

type Key = { key: string; shiftKey?: boolean; ctrlKey?: boolean; metaKey?: boolean; altKey?: boolean }

/** What a key press means. 1-8 and A-H pick an option, so bookmark is Shift+B (plain B is option B). Anything with Ctrl/Cmd/Alt is left to the browser. */
export function keyAction(e: Key): KeyAction | null {
  if (e.ctrlKey || e.metaKey || e.altKey) return null
  const k = e.key
  if (/^[1-8]$/.test(k)) return { type: 'opt', i: Number(k) - 1 }
  if (e.shiftKey && k.toLowerCase() === 'b') return { type: 'bookmark' }
  if (/^[a-h]$/i.test(k) && !e.shiftKey) return { type: 'opt', i: k.toLowerCase().charCodeAt(0) - 97 }
  if (k === 'Enter') return { type: 'enter' }
  if (k === 'ArrowRight') return { type: 'next' }
  if (k === 'ArrowLeft') return { type: 'prev' }
  if (k === '?') return { type: 'help' }
  if (!e.shiftKey && k === 's') return { type: 'solution' } // not in A-H, so no clash with the options
  if (!e.shiftKey && k === 'm') return { type: 'mark' }
  return null
}

/** True while the student is typing in a field (a numeric answer, a report box): shortcuts must stay out of the way. */
export const isTyping = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))

/** Calls `on` for shortcut keys while `active`. Return true from `on` to say "handled" (the browser default is then cancelled).
 * Ignored while typing, while a dialog is open, and for Enter on a focused button or link (it already clicks itself). */
export function useShortcuts(on: (a: KeyAction) => boolean | void, active = true) {
  const ref = useRef(on)
  ref.current = on
  useEffect(() => {
    if (!active) return
    const h = (e: KeyboardEvent) => {
      if (isTyping(e.target) || document.querySelector('[role="dialog"]')) return
      const a = keyAction(e)
      if (!a) return
      if (a.type === 'enter' && e.target instanceof HTMLElement && e.target.closest('button, a, summary')) return
      if (ref.current(a)) e.preventDefault()
    }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [active])
}
