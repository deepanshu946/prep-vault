import { PACK_PRICE_INR, PACK_SIZES, UNLOCK_PRICE_INR } from '../lib/paywall'

interface Props {
  /** The exam this page is about: always part of the pack. */
  exam: string
  /** Exams that can fill the rest of a pack (practice available, not owned yet), id -> display name. */
  choices: Record<string, string>
  size: number; extra: string[]
  onChange(size: number, extra: string[]): void
}

/** Pricing as three cards (1 / 2 / 4 exams) and, for a bigger pack, a chip list to fill the other slots. */
export function PackPicker({ exam, choices, size, extra, onChange }: Props) {
  const toggle = (id: string) => onChange(size, extra.includes(id) ? extra.filter((x) => x !== id) : extra.length < size - 1 ? [...extra, id] : extra)
  return (
    <div>
      <div className="packs" role="radiogroup" aria-label="Choose how many exams">
        {PACK_SIZES.map((n) => {
          const price = PACK_PRICE_INR[n], save = n * UNLOCK_PRICE_INR - price
          return (
            <button key={n} role="radio" aria-checked={size === n} className={`pack${size === n ? ' on' : ''}`} onClick={() => onChange(n, extra.slice(0, n - 1))}>
              {n === 4 && <span className="pack-tag">Best value</span>}
              <span className="pack-n">{n} exam{n === 1 ? '' : 's'}</span>
              <span className="pack-price">₹{price}</span>
              <span className="pack-each">₹{Math.round(price / n)} per exam</span>
              <span className="pack-save">{save > 0 ? `Save ₹${save}` : 'Just this exam'}</span>
            </button>
          )
        })}
      </div>
      {size > 1 && (
        <div className="pack-pick">
          <p>Pick {size - 1} more exam{size === 2 ? '' : 's'} to go with this one <b>({extra.length}/{size - 1})</b></p>
          <div className="target">
            {Object.entries(choices).filter(([id]) => id !== exam).map(([id, name]) => (
              <button key={id} className={`chip ${extra.includes(id) ? 'on' : ''}`} aria-pressed={extra.includes(id)} disabled={!extra.includes(id) && extra.length >= size - 1} onClick={() => toggle(id)}>{name}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
