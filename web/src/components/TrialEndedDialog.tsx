import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { useApp } from '../state'
import { shortName } from './ui'
import { examFacts } from '../lib/examFacts'
import { FREE_MOCKS_PER_EXAM, FREE_QUESTIONS_PER_CHAPTER, PACK_PRICE_INR } from '../lib/paywall'
import { latestByQ } from '../lib/stats'

/** The "your free trial has ended" popup. `locked`: shown because the student just tried to open something locked; otherwise
 * it is the once-a-day reminder. Both lead to the exam's unlock page, where everything is explained and bought. */
export function TrialEndedDialog({ exam, locked, onClose }: { exam: string; locked?: boolean; onClose(): void }) {
  const { index, data } = useApp()
  const primary = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    primary.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])
  if (!index) return null
  const name = shortName(index.taxonomy, exam), f = examFacts(index, exam)
  const solved = latestByQ((data?.attempts ?? []).filter((a) => a.exams.includes(exam))).size
  return (
    <div className="modal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal upsell" role="dialog" aria-modal="true" aria-labelledby="upsell-h">
        <button className="upsell-x" aria-label="Close" onClick={onClose}>×</button>
        <span className="eyebrow">Your free trial has ended</span>
        <h2 id="upsell-h">{locked ? `This is locked: unlock ${name} to continue` : `Keep going with ${name}`}</h2>
        <p className="muted">
          {locked
            ? `${name} is back on the free preview: ${FREE_QUESTIONS_PER_CHAPTER} questions per chapter and ${FREE_MOCKS_PER_EXAM} full mocks. Everything else needs the exam unlocked. `
            : ''}
          {solved > 0 ? `You solved ${solved.toLocaleString()} ${name} question${solved === 1 ? '' : 's'} during your trial, and that progress is safe. ` : 'Your progress is safe. '}
          Unlock {name} once to get everything back and keep building on it.
        </p>
        <ul className="upsell-list">
          {f.papers > 0 && <li><b>{f.papers}</b> past papers as timed mocks</li>}
          <li><b>{f.questions.toLocaleString()}</b> chapter-wise questions</li>
          <li>Step-by-step solutions on every question</li>
          <li>Mock analysis, weak-topic tracking and study patterns for {name}</li>
          <li>Every new feature we add for {name}, included</li>
        </ul>
        <Link ref={primary} className="btn primary lg" to={`/exams/${exam}/unlock`} onClick={onClose}>See {name} and unlock · from ₹{PACK_PRICE_INR[1]}</Link>
        <p className="fine" style={{ textAlign: 'center' }}>Preparing for more than one exam? 2 exams for ₹{PACK_PRICE_INR[2]}, 4 for ₹{PACK_PRICE_INR[4]}.</p>
        <div className="row between">
          <Link to="/exams" onClick={onClose}>Choose a different exam</Link>
          <button className="linkbtn" style={{ margin: 0 }} onClick={onClose}>{locked ? 'Not now' : 'Maybe later'}</button>
        </div>
      </div>
    </div>
  )
}
