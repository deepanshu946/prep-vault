import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useActiveExam, useApp } from '../state'
import { shortName } from './ui'
import { examFacts } from '../lib/examFacts'
import { PACK_PRICE_INR, UPSELL_KEY, shouldShowUpsell } from '../lib/paywall'
import { latestByQ } from '../lib/stats'

const readShown = () => { try { return Number(localStorage.getItem(UPSELL_KEY)) || 0 } catch { return 0 } }

/** Friendly, once-a-day reminder after the free trial ends: what the student did, what unlocking gives, and the way to keep going. */
export function UpsellModal() {
  const { access, index, data } = useApp()
  const exam = useActiveExam()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(() => !!access && shouldShowUpsell(access, exam, readShown()))
  const primary = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (!open) return
    try { localStorage.setItem(UPSELL_KEY, String(Date.now())) } catch { /* private mode: it may show again next visit */ }
    primary.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  if (!open || !exam || !index || pathname.endsWith('/unlock')) return null

  const name = shortName(index.taxonomy, exam), f = examFacts(index, exam)
  const solved = latestByQ((data?.attempts ?? []).filter((a) => a.exams.includes(exam))).size
  const close = () => setOpen(false)
  return (
    <div className="modal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className="modal upsell" role="dialog" aria-modal="true" aria-labelledby="upsell-h">
        <button className="upsell-x" aria-label="Close" onClick={close}>×</button>
        <span className="eyebrow">Your free trial has ended</span>
        <h2 id="upsell-h">Keep going with {name}</h2>
        <p className="muted">{solved > 0 ? `You solved ${solved.toLocaleString()} ${name} question${solved === 1 ? '' : 's'} during your trial. ` : ''}Your progress is safe. Unlock {name} once to get everything back and keep building on it.</p>
        <ul className="upsell-list">
          {f.papers > 0 && <li><b>{f.papers}</b> past papers as timed mocks</li>}
          <li><b>{f.questions.toLocaleString()}</b> chapter-wise questions</li>
          <li>Step-by-step solutions on every question</li>
          <li>Mock analysis, weak-topic tracking and study patterns for {name}</li>
          <li>Every new feature we add for {name}, included</li>
        </ul>
        <Link ref={primary} className="btn primary lg" to={`/exams/${exam}/unlock`} onClick={close}>Keep {name} · ₹{PACK_PRICE_INR[1]} one-time</Link>
        <p className="fine" style={{ textAlign: 'center' }}>Preparing for more than one exam? <Link to={`/exams/${exam}/unlock`} onClick={close}>2 exams for ₹{PACK_PRICE_INR[2]}, 4 for ₹{PACK_PRICE_INR[4]}</Link></p>
        <div className="row between">
          <Link to="/exams" onClick={close}>Choose a different exam</Link>
          <button className="linkbtn" style={{ margin: 0 }} onClick={close}>Maybe later</button>
        </div>
      </div>
    </div>
  )
}
