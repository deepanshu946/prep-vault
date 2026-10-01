import { useEffect, useState } from 'react'
import { isTyping } from '../lib/shortcuts'

const ROWS: [string, string][] = [
  ['1 – 8  or  A – H', 'Pick that option (toggles it in multiple-answer questions)'],
  ['Enter', 'Check your answer, then go to the next question'],
  ['←  →', 'Previous / next question'],
  ['S', 'Show or hide the solution (practice)'],
  ['Shift + B', 'Bookmark the question'],
  ['M', 'Mark for review (mock tests)'],
  ['?', 'Show this list'],
]

/** Press ? anywhere (outside a text field) for the keyboard shortcuts. */
export function ShortcutsHelp() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      else if (e.key === '?' && !isTyping(e.target) && !e.ctrlKey && !e.metaKey && !e.altKey) setOpen((o) => !o)
    }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [])
  if (!open) return null
  return (
    <div className="modal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false) }}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="kb-h" style={{ maxWidth: 440 }}>
        <div className="row between"><h3 id="kb-h" style={{ font: '600 20px var(--serif)' }}>Keyboard shortcuts</h3><button className="ibtn" aria-label="Close" onClick={() => setOpen(false)}>×</button></div>
        <dl className="kb-list">{ROWS.map(([k, d]) => <div key={k}><dt><kbd>{k}</kbd></dt><dd>{d}</dd></div>)}</dl>
        <p className="fine">Shortcuts are off while you type in a box.</p>
      </div>
    </div>
  )
}
