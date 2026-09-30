import { useState } from 'react'
import { calc, fmt, type AngleMode } from '../lib/calculator'

const KEYS: [string, string][][] = [
  [['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['π', 'π'], ['e', 'e']],
  [['asin', 'asin('], ['acos', 'acos('], ['atan', 'atan('], ['log', 'log('], ['ln', 'ln(']],
  [['(', '('], [')', ')'], ['x²', '^2'], ['xʸ', '^'], ['√', 'sqrt(']],
  [['7', '7'], ['8', '8'], ['9', '9'], ['÷', '÷'], ['n!', '!']],
  [['4', '4'], ['5', '5'], ['6', '6'], ['×', '×'], ['%', '%']],
  [['1', '1'], ['2', '2'], ['3', '3'], ['−', '−'], ['1/x', '1/(']],
  [['0', '0'], ['.', '.'], ['EXP', 'e'], ['+', '+'], ['=', '=']],
]

/** A virtual scientific calculator, like the one GATE and IIT JAM put on screen. Opens as a small floating panel. */
export function Calculator({ onClose }: { onClose: () => void }) {
  const [expr, setExpr] = useState('')
  const [out, setOut] = useState('')
  const [angle, setAngle] = useState<AngleMode>('deg')
  const [ans, setAns] = useState(0)

  const evaluate = () => {
    try {
      const r = calc(expr, angle)
      setOut(fmt(r))
      if (Number.isFinite(r)) { setAns(r); setExpr(fmt(r)) }
    } catch { setOut('Error') }
  }
  const add = (t: string) => { setOut(''); setExpr((x) => x + t) }
  const press = (t: string) => (t === '=' ? evaluate() : add(t))
  return (
    <div className="calc" role="dialog" aria-label="Calculator">
      <div className="calc-head"><b>Calculator</b><button className="ibtn" aria-label="Close calculator" onClick={onClose}>×</button></div>
      <div className="calc-screen">
        <input value={expr} onChange={(e) => { setExpr(e.target.value); setOut('') }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); evaluate() } }} inputMode="none" aria-label="Expression" spellCheck={false} autoComplete="off" />
        <output aria-live="polite">{out}</output>
      </div>
      <div className="calc-grid">
        <button className="calc-k fn" onClick={() => setAngle(angle === 'deg' ? 'rad' : 'deg')} aria-pressed={angle === 'rad'}>{angle === 'deg' ? 'DEG' : 'RAD'}</button>
        <button className="calc-k fn" onClick={() => add(fmt(ans))}>Ans</button>
        <button className="calc-k fn" onClick={() => { setExpr(''); setOut('') }}>C</button>
        <button className="calc-k fn" onClick={() => setExpr((x) => x.replace(/(sin|cos|tan|asin|acos|atan|log|ln|sqrt)\($|.$/, ''))}>⌫</button>
        <button className="calc-k fn" onClick={() => setExpr((x) => (x ? `−(${x})` : '−'))}>±</button>
        {KEYS.map((row) => row.map(([label, tok]) => (
          <button key={label} className={`calc-k${tok === '=' ? ' eq' : /^[\d.]$/.test(label) ? ' num' : ' fn'}`} onClick={() => press(tok)}>{label}</button>
        )))}
      </div>
    </div>
  )
}
