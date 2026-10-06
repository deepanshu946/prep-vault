import { C } from '../theme'

/**
 * The Prep Vault mark (web/src/components/ui.tsx): a question sheet tilted -6deg with a two-tone ribbon over it.
 * draw: 0..1 strokes the sheet outline then its two text lines. drop: 0..1 brings the ribbon down from above.
 */
export function LogoMark({ size, draw = 1, drop = 1, color = C.moon }: { size: number; draw?: number; drop?: number; color?: string }) {
  const sheet = Math.min(1, draw / 0.7) // outline first,
  const lines = Math.max(0, (draw - 0.55) / 0.45) // then the two text lines
  const perim = 2 * (12.8 + 17.2) // rect perimeter in viewBox units (pathLength keeps it exact)
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ overflow: 'visible' }}>
      <g transform="rotate(-6 11 12)">
        <rect x="3.6" y="3.4" width="12.8" height="17.2" rx="1.6" stroke={color} strokeWidth="1.6" pathLength={perim} strokeDasharray={perim} strokeDashoffset={perim * (1 - sheet)} />
        <path d="M6.4 9h7" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity=".4" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, lines * 1.6)} />
        <path d="M6.4 12.6h5" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity=".4" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, lines * 1.6 - 0.6))} />
      </g>
      <g transform={`translate(0 ${(1 - drop) * -14})`} opacity={Math.min(1, drop * 3)}>
        <path d="M14.4 1.8h6.4v13.4l-3.2-2.7-3.2 2.7z" fill={C.ribbonDeep} />
        <path d="M14.4 1.8h3.2v14.1l-3.2-.7z" fill={C.ribbonLogo} />
      </g>
    </svg>
  )
}
