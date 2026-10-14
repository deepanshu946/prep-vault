import type { CycleStep } from '../lib/examView'

/** The exam cycle as a row of bubbles: filled = over, ringed marigold = happening now or next. "~" dates are our estimate from past years. */
export function CycleTrack({ steps }: { steps: CycleStep[] }) {
  if (steps.length < 2) return null
  return (
    <ol className="ctrack" style={{ '--n': steps.length } as React.CSSProperties} aria-label="Exam cycle">
      {steps.map((s) => (
        <li key={s.key} className={`ct-${s.state}`}>
          <span className={`bub${s.state === 'done' ? ' on' : s.state === 'now' || s.state === 'next' ? ' now' : ''}`} aria-hidden="true" />
          <b>{s.label}</b>
          <span title={s.expected ? 'Expected from past years, not announced yet' : undefined}>{s.state === 'now' ? `On now · ${s.when}` : s.when}</span>
        </li>
      ))}
    </ol>
  )
}
