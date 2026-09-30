/** Small spot illustrations for empty states and errors. Drawn with the site's colour tokens, so they follow light and dark themes. */
const C = { line: 'var(--line-2)', soft: 'var(--accent-soft)', acc: 'var(--accent)', ember: 'var(--eosin, #C6502F)', paper: 'var(--surface)', ink: 'var(--faint)' }

export type SpotKind = 'bookmark' | 'revise' | 'receipt' | 'lost' | 'search' | 'trophy'

export function Spot({ kind, size = 112 }: { kind: SpotKind; size?: number }) {
  const art: Record<SpotKind, React.ReactNode> = {
    bookmark: <>
      <rect x="30" y="14" width="44" height="60" rx="6" fill={C.paper} stroke={C.line} strokeWidth="2" />
      <path d="M38 22h28M38 32h20M38 42h24" stroke={C.line} strokeWidth="3" strokeLinecap="round" />
      <path d="M62 10h22v42l-11-8-11 8z" fill={C.ember} /><path d="M62 10h11v42l-11-8z" fill="var(--eosin-soft, #F7E6EB)" opacity=".5" />
      <circle cx="26" cy="70" r="4" fill={C.soft} /><circle cx="86" cy="64" r="3" fill={C.soft} />
    </>,
    revise: <>
      <circle cx="56" cy="44" r="27" fill={C.soft} />
      <path d="M40 44a16 16 0 0 1 27-11.5M72 44a16 16 0 0 1-27 11.5" fill="none" stroke={C.acc} strokeWidth="4" strokeLinecap="round" />
      <path d="M68 24l1 10-10-1M44 64l-1-10 10 1" fill="none" stroke={C.acc} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="90" cy="22" r="3" fill={C.ember} /><circle cx="22" cy="68" r="4" fill={C.soft} />
    </>,
    receipt: <>
      <path d="M32 10h48v70l-8-5-8 5-8-5-8 5-8-5-8 5z" fill={C.paper} stroke={C.line} strokeWidth="2" strokeLinejoin="round" />
      <path d="M42 26h28M42 38h28M42 50h16" stroke={C.line} strokeWidth="3" strokeLinecap="round" />
      <circle cx="74" cy="56" r="11" fill={C.acc} /><path d="M69 56l4 4 7-8" fill="none" stroke="var(--accent-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>,
    lost: <>
      <circle cx="56" cy="46" r="30" fill={C.soft} />
      <path d="M40 40h.01M72 40h.01" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M44 62c4-6 20-6 24 0" fill="none" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M86 18l4-8M94 26l8-3M20 26l-6-6" stroke={C.ember} strokeWidth="3" strokeLinecap="round" />
    </>,
    search: <>
      <circle cx="50" cy="42" r="22" fill={C.paper} stroke={C.acc} strokeWidth="5" />
      <path d="M66 58l20 20" stroke={C.acc} strokeWidth="7" strokeLinecap="round" />
      <path d="M40 36h20M40 46h12" stroke={C.line} strokeWidth="3" strokeLinecap="round" />
    </>,
    trophy: <>
      <path d="M38 16h36v22a18 18 0 0 1-36 0z" fill={C.ember} />
      <path d="M38 22H26c0 14 6 20 14 22M74 22h12c0 14-6 20-14 22" fill="none" stroke={C.ember} strokeWidth="4" strokeLinecap="round" />
      <path d="M56 56v12M44 72h24" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M50 26l4 4 8-9" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </>,
  }
  return <svg className="spot" width={size} height={size * 0.72} viewBox="0 6 112 80" role="img" aria-hidden="true">{art[kind]}</svg>
}

/** A friendly empty state: picture, headline, one sentence, and an optional action. */
export function Empty({ kind, title, children, action }: { kind: SpotKind; title: string; children?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="empty">
      <Spot kind={kind} />
      <h3>{title}</h3>
      {children && <p>{children}</p>}
      {action}
    </div>
  )
}
