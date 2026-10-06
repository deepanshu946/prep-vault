// SVG charts drawn with the site's LineChart markup (web/src/components/ui.tsx) and classes (gl, ax), plus a draw-on progress.
export function LineChart({ v, labels, min = 0, max = 100, ticks = [0, 25, 50, 75, 100], goal, draw = 1, color = 'var(--accent)', fmt = (x: number) => `${Math.round(x)}%` }: {
  v: number[]; labels: string[]; min?: number; max?: number; ticks?: number[]; goal?: number; draw?: number; color?: string; fmt?: (x: number) => string
}) {
  const W = 560, H = 210, L = 36, R = 12, T = 12, B = 28, n = v.length
  const x = (i: number) => L + (i * (W - L - R)) / (n - 1)
  const y = (d: number) => H - B - ((d - min) / (max - min)) * (H - B - T)
  const shown = Math.max(1, Math.ceil(draw * n)) // points revealed so far
  const p = v.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(d).toFixed(1)}`).join('')
  const last = v[shown - 1]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img">
      {ticks.map((tk) => <g key={tk}><line className="gl" x1={L} x2={W - R} y1={y(tk)} y2={y(tk)} /><text className="ax" x={L - 6} y={y(tk) + 4} textAnchor="end">{fmt(tk)}</text></g>)}
      {labels.map((l, i) => l && <text key={i} className="ax" x={x(i)} y={H - 8} textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>{l}</text>)}
      {goal != null && <line x1={L} x2={W - R} y1={y(goal)} y2={y(goal)} stroke="var(--faint)" strokeDasharray="4 4" />}
      <clipPath id="draw"><rect x="0" y="0" width={L + draw * (W - L - R) + 6} height={H} /></clipPath>
      <g clipPath="url(#draw)">
        <path d={`${p}L${x(n - 1)} ${y(min)}L${x(0)} ${y(min)}Z`} fill={color} opacity=".12" />
        <path d={p} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
        {v.map((d, i) => <circle key={i} cx={x(i)} cy={y(d)} r={i === shown - 1 ? 4.5 : 2.6} fill={i === shown - 1 ? color : 'var(--surface)'} stroke={color} strokeWidth="1.8" />)}
      </g>
      {draw > 0 && <text className="ax" x={x(shown - 1) - 8} y={y(last) - 10} textAnchor="end" style={{ fill: color, fontWeight: 600 }}>{fmt(last)}</text>}
    </svg>
  )
}
