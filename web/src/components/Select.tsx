import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { usePhone } from '../lib/viewport'

export interface Option { value: string; label: string; hint?: string }

interface Props {
  value: string
  options: Option[]
  onChange(v: string): void
  label: string                // accessible name, e.g. "Sort questions"
  /** Shown on the button while `value` matches no option (e.g. "+ 10 more"). */
  placeholder?: string
  /** Small text before the value on the button, e.g. "Sort". */
  prefix?: string
  /** `ctl`: toolbar control. `chip`: a tab-like button that sits among chips. */
  variant?: 'ctl' | 'chip'
  /** Highlight the button like an active chip (used by `chip` when the current value is one of the options). */
  active?: boolean
}

/** A dropdown built to match the site: a button that opens a listbox popover with the current choice ticked. Keyboard: arrows, Home/End,
 * Enter or Space to choose, Esc to close, typing jumps to a match. The popover is rendered on the page body so toolbars and cards
 * with overflow:hidden never clip it, and it flips above the button when there is no room below. */
export function Select({ value, options, onChange, label, placeholder, prefix, variant = 'ctl', active }: Props) {
  const id = useId()
  const phone = usePhone() // phones get a bottom sheet with a backdrop instead of a popover under the button
  const btn = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [cur, setCur] = useState(0)                 // highlighted option while open
  const [pos, setPos] = useState<CSSProperties | null>(null)
  const typed = useRef({ s: '', t: 0 })
  const reposition = () => { const p = place(); if (p) setPos(p) }
  const selected = options.findIndex((o) => o.value === value)

  /** Where the popover goes, worked out before it is drawn, so it never appears in the wrong place first. */
  const place = (): CSSProperties | null => {
    const b = btn.current?.getBoundingClientRect()
    if (!b) return null
    const room = window.innerHeight - b.bottom, need = Math.min(320, options.length * 38 + 12)
    const up = room < need + 12 && b.top > room
    const right = b.left + Math.max(b.width, 200) > window.innerWidth - 8 // keep it on screen near the right edge
    return { position: 'fixed', minWidth: Math.max(b.width, 180), ...(right ? { right: window.innerWidth - b.right } : { left: b.left }), ...(up ? { bottom: window.innerHeight - b.top + 6 } : { top: b.bottom + 6 }), maxHeight: Math.min(320, (up ? b.top : room) - 16) }
  }
  useEffect(() => {
    if (!open) return
    const close = (e: Event) => { if (!(e.target instanceof Node) || (!list.current?.contains(e.target) && !btn.current?.contains(e.target))) setOpen(false) }
    const onScroll = (e: Event) => { if (!(e.target instanceof Node) || !list.current?.contains(e.target)) setOpen(false) } // page scrolled: the anchor moved
    document.addEventListener('pointerdown', close)
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', reposition)
    return () => { document.removeEventListener('pointerdown', close); window.removeEventListener('scroll', onScroll, true); window.removeEventListener('resize', reposition) }
  }, [open])
  useEffect(() => { // keep the highlighted option in view by scrolling the list itself; scrollIntoView could also scroll the page
    const box = list.current, o = box?.querySelector<HTMLElement>(`[data-i="${cur}"]`)
    if (!box || !o) return
    if (o.offsetTop < box.scrollTop) box.scrollTop = o.offsetTop - 4
    else if (o.offsetTop + o.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = o.offsetTop + o.offsetHeight - box.clientHeight + 4
  }, [cur, open])

  const show = () => { const p = place(); if (!p) return; setPos(p); setCur(selected >= 0 ? selected : 0); setOpen(true) }
  const choose = (i: number) => { const o = options[i]; if (o) onChange(o.value); setOpen(false); btn.current?.focus() }
  const onKey = (e: React.KeyboardEvent) => {
    if (!open) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show() } return }
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false) }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setCur((c) => Math.min(options.length - 1, c + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setCur((c) => Math.max(0, c - 1)) }
    else if (e.key === 'Home') { e.preventDefault(); setCur(0) }
    else if (e.key === 'End') { e.preventDefault(); setCur(options.length - 1) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(cur) }
    else if (e.key === 'Tab') setOpen(false)
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) { // type to jump
      const now = Date.now(), t = typed.current
      t.s = now - t.t > 700 ? e.key.toLowerCase() : t.s + e.key.toLowerCase(); t.t = now
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(t.s))
      if (i >= 0) setCur(i)
    }
  }
  const current = selected >= 0 ? options[selected].label : placeholder ?? ''

  return (
    <>
      <button ref={btn} type="button" className={`sel sel-${variant}${open ? ' open' : ''}${active ? ' on' : ''}`} aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? id : undefined} aria-activedescendant={open ? `${id}-${cur}` : undefined}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}>
        {prefix && <span className="sel-prefix">{prefix}</span>}
        <span className="sel-value">{current}</span>
        <svg className="sel-caret" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.5 1.5 6 6l4.5-4.5" /></svg>
      </button>
      {open && pos && createPortal(<>
        {phone && <div className="sheet-back" onClick={() => setOpen(false)} />}
        <div ref={list} id={id} className={`sel-pop${phone ? ' as-sheet' : ''}`} role="listbox" aria-label={label} style={phone ? undefined : pos} tabIndex={-1} onKeyDown={onKey}>
          {options.map((o, i) => (
            <div key={o.value} id={`${id}-${i}`} data-i={i} role="option" aria-selected={i === selected} className={`sel-opt${i === cur ? ' cur' : ''}${i === selected ? ' on' : ''}`}
              onMouseEnter={() => setCur(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(i)}>
              <span className="sel-opt-label">{o.label}{o.hint && <small>{o.hint}</small>}</span>
              {i === selected && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
            </div>
          ))}
        </div></>, document.body)}
    </>
  )
}
