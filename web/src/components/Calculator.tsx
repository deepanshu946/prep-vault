import { useEffect, useState, type PointerEvent as PE } from 'react'
import { I } from './ui'
import { calc, fmt, type AngleMode, type CalcKind } from '../lib/calculator'

const KEYS: [string, string][][] = [
  [['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['π', 'π'], ['e', 'e']],
  [['asin', 'asin('], ['acos', 'acos('], ['atan', 'atan('], ['log', 'log('], ['ln', 'ln(']],
  [['(', '('], [')', ')'], ['x²', '^2'], ['xʸ', '^'], ['√', 'sqrt(']],
  [['7', '7'], ['8', '8'], ['9', '9'], ['÷', '÷'], ['n!', '!']],
  [['4', '4'], ['5', '5'], ['6', '6'], ['×', '×'], ['%', '%']],
  [['1', '1'], ['2', '2'], ['3', '3'], ['−', '−'], ['1/x', '1/(']],
  [['0', '0'], ['.', '.'], ['EXP', 'e'], ['+', '+'], ['=', '=']],
]
const BASIC: [string, string][][] = [
  [['7', '7'], ['8', '8'], ['9', '9'], ['×', '×']],
  [['4', '4'], ['5', '5'], ['6', '6'], ['−', '−']],
  [['1', '1'], ['2', '2'], ['3', '3'], ['+', '+']],
  [['0', '0'], ['.', '.'], ['%', '%'], ['=', '=']],
]

const SIZE = { sci: { w: 292, h: 430, minW: 240, minH: 340 }, basic: { w: 244, h: 340, minW: 200, minH: 270 } }
const phone = () => matchMedia('(max-width:700px)').matches
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

/** Floating panel box: starts bottom-left (above the phone's bottom bars), moves by its header, resizes by its corner; always kept on screen. */
function useBox(kind: CalcKind) {
  const sz = SIZE[kind]
  const [box, setBox] = useState(() => {
    const w = Math.min(sz.w, innerWidth - 16), h = Math.min(sz.h, innerHeight - 16)
    return { w, h, x: phone() ? (innerWidth - w) / 2 : 24, y: innerHeight - h - (phone() ? 140 : 24) }
  })
  const fit = (b: typeof box) => {
    const w = clamp(b.w, Math.min(sz.minW, innerWidth - 8), innerWidth - 8), h = clamp(b.h, Math.min(sz.minH, innerHeight - 8), innerHeight - 8)
    return { w, h, x: clamp(b.x, 4, innerWidth - w - 4), y: clamp(b.y, 4, innerHeight - h - 4) }
  }
  useEffect(() => {
    const on = () => setBox(fit)
    addEventListener('resize', on)
    return () => removeEventListener('resize', on)
  }, [kind]) // eslint-disable-line react-hooks/exhaustive-deps
  /** Pointer-captured drag: `apply` gets the pointer's move since the press. Works for mouse, pen and touch. */
  const drag = (apply: (b: typeof box, dx: number, dy: number) => typeof box) => (e: PE<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    e.preventDefault()
    const el = e.currentTarget, x0 = e.clientX, y0 = e.clientY, b0 = box
    el.setPointerCapture(e.pointerId)
    const move = (m: PointerEvent) => setBox(fit(apply(b0, m.clientX - x0, m.clientY - y0)))
    const end = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', end); el.removeEventListener('pointercancel', end) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end)
  }
  return {
    box,
    onMove: drag((b, dx, dy) => ({ ...b, x: b.x + dx, y: b.y + dy })),
    onSize: drag((b, dx, dy) => ({ ...b, w: b.w + dx, h: b.h + dy })),
  }
}

/** A virtual calculator: scientific (like the one GATE and IIT JAM put on screen) or basic. A floating panel the student can drag and resize. */
export function Calculator({ onClose, kind = 'sci' }: { onClose: () => void; kind?: CalcKind }) {
  const [expr, setExpr] = useState('')
  const [out, setOut] = useState('')
  const [angle, setAngle] = useState<AngleMode>('deg')
  const [ans, setAns] = useState(0)
  const { box, onMove, onSize } = useBox(kind)
  const sci = kind === 'sci'

  const evaluate = () => {
    try {
      const r = calc(expr, angle)
      setOut(fmt(r))
      if (Number.isFinite(r)) { setAns(r); setExpr(fmt(r)) }
    } catch { setOut('Error') }
  }
  const add = (t: string) => { setOut(''); setExpr((x) => x + t) }
  const press = (t: string) => (t === '=' ? evaluate() : add(t))
  const clear = () => { setExpr(''); setOut('') }
  const back = () => setExpr((x) => x.replace(/(sin|cos|tan|asin|acos|atan|log|ln|sqrt)\($|.$/, ''))
  const neg = () => setExpr((x) => (x ? `−(${x})` : '−'))
  const key = (label: string, tok: string) => (
    <button key={label} className={`calc-k ${tok === '=' ? 'eq' : /^[\d.]$/.test(label) ? 'num' : /^[÷×−+]$/.test(label) ? 'op' : 'fn'}`} onClick={() => press(tok)}>{label}</button>
  )
  return (
    <div className={`calc ${kind}`} role="dialog" aria-label={sci ? 'Scientific calculator' : 'Calculator'} style={{ left: box.x, top: box.y, width: box.w, height: box.h, fontSize: `${clamp(box.w / SIZE[kind].w, 0.8, 1.5) * 13}px` }}>
      <div className="calc-head" onPointerDown={onMove} title="Drag to move">{I.calc}<b>{sci ? 'Scientific calculator' : 'Calculator'}</b><span className="calc-grip" aria-hidden="true" /><button className="ibtn" aria-label="Close calculator" onClick={onClose}>×</button></div>
      <div className="calc-screen">
        {sci && <span className="calc-mode" aria-hidden="true">{angle.toUpperCase()}</span>}
        <input value={expr} onChange={(e) => { setExpr(e.target.value); setOut('') }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); evaluate() } }} inputMode="none" aria-label="Expression" spellCheck={false} autoComplete="off" />
        <output aria-live="polite">{out}</output>
      </div>
      <div className={`calc-grid ${kind}`}>
        {sci ? (
          <>
            <button className="calc-k fn" onClick={() => setAngle(angle === 'deg' ? 'rad' : 'deg')} aria-pressed={angle === 'rad'}>{angle === 'deg' ? 'DEG' : 'RAD'}</button>
            <button className="calc-k fn" onClick={() => add(fmt(ans))}>Ans</button>
            <button className="calc-k clr" onClick={clear}>C</button>
            <button className="calc-k fn" onClick={back}>⌫</button>
            <button className="calc-k fn" onClick={neg}>±</button>
            {KEYS.map((row) => row.map(([l, t]) => key(l, t)))}
          </>
        ) : (
          <>
            <button className="calc-k clr" onClick={clear}>C</button>
            <button className="calc-k fn" onClick={back}>⌫</button>
            <button className="calc-k fn" onClick={neg}>±</button>
            <button className="calc-k op" onClick={() => add('÷')}>÷</button>
            {BASIC.map((row) => row.map(([l, t]) => key(l, t)))}
          </>
        )}
      </div>
      <div className="calc-rz" onPointerDown={onSize} role="separator" aria-label="Drag to resize" title="Drag to resize" />
    </div>
  )
}
