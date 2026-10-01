import { useEffect } from 'react'
import { useApp } from '../state'

/** One short confirmation at a time, bottom centre. It dismisses itself (a little later when it carries an Undo). */
export function Toast() {
  const { toast, dismissToast } = useApp()
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(dismissToast, toast.undo ? 5000 : 2400)
    return () => clearTimeout(t)
  }, [toast?.id])
  if (!toast) return null
  return (
    <div className="toasty" role="status" aria-live="polite" key={toast.id}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      <span>{toast.msg}</span>
      {toast.undo && <button onClick={() => { toast.undo?.(); dismissToast() }}>Undo</button>}
    </div>
  )
}
