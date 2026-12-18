/** Scientific calculator maths: a small expression parser (no eval). Supports + - * / ^, parentheses, unary minus, %, factorial !,
 * constants pi and e, and sin cos tan asin acos atan log ln sqrt abs exp fact. Angles are in degrees or radians. */
export type AngleMode = 'deg' | 'rad'

/** Exams whose real computer-based test puts an on-screen calculator on screen (GATE, JAM, TIFR, JEST = scientific; CAT, CA Foundation = basic). */
export const hasCalculator = (exam: string) => /^(gate_|jam_|tifr)|^(jest|cat|ca_foundation)$/.test(exam)

/** Practice & Mock: scientific calculator for quantitative science/engineering exams & subjects; basic for the rest. */
export type CalcKind = 'sci' | 'basic'
export const mockCalcKind = (exam: string): CalcKind => (/^(cat|ca_foundation)$/.test(exam) ? 'basic' : 'sci')
export const calcKindFor = (subject: string | undefined): CalcKind =>
  (/^(cu-)?(phy|chem|math|cs|ec|ee|me|ce|da|in|pi|bt|xl|stat|ph|cy|ma|ms|gg)$/.test(subject ?? '') ? 'sci' : 'basic')

const FUNCS: Record<string, (x: number, a: AngleMode) => number> = {
  sin: (x, a) => Math.sin(a === 'deg' ? (x * Math.PI) / 180 : x), cos: (x, a) => Math.cos(a === 'deg' ? (x * Math.PI) / 180 : x), tan: (x, a) => Math.tan(a === 'deg' ? (x * Math.PI) / 180 : x),
  asin: (x, a) => (a === 'deg' ? (Math.asin(x) * 180) / Math.PI : Math.asin(x)), acos: (x, a) => (a === 'deg' ? (Math.acos(x) * 180) / Math.PI : Math.acos(x)), atan: (x, a) => (a === 'deg' ? (Math.atan(x) * 180) / Math.PI : Math.atan(x)),
  log: (x) => Math.log10(x), ln: (x) => Math.log(x), sqrt: (x) => Math.sqrt(x), abs: Math.abs, exp: Math.exp, fact: (x) => factorial(x),
}
function factorial(n: number) {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}

/** Evaluates an expression. Throws on anything it cannot read; returns NaN/Infinity for maths errors (caller shows "Error"). */
export function calc(src: string, angle: AngleMode = 'deg'): number {
  const s = src.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/\s+/g, '')
  let i = 0
  const peek = () => s[i]
  const num = (): number => {
    const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i))
    if (!m) throw new Error('number expected')
    // "2e" followed by a letter would be the constant e, not an exponent: only take the exponent when digits follow
    i += m[0].length
    return parseFloat(m[0])
  }
  const primary = (): number => {
    let v: number
    const c = peek()
    if (c === '(') { i++; v = expr(); if (peek() !== ')') throw new Error('missing )'); i++ }
    else if (c === '-') { i++; return -power() }
    else if (c === '+') { i++; return power() }
    else if (c && /[a-z]/i.test(c)) {
      const m = /^[a-z]+/i.exec(s.slice(i))![0].toLowerCase(); i += m.length
      if (m === 'pi') v = Math.PI
      else if (m === 'e') v = Math.E
      else if (FUNCS[m]) { if (peek() !== '(') throw new Error('( expected'); i++; const x = expr(); if (peek() !== ')') throw new Error('missing )'); i++; v = FUNCS[m](x, angle) }
      else throw new Error(`unknown ${m}`)
    } else v = num()
    for (;;) { // postfix: factorial and percent
      if (peek() === '!') { i++; v = factorial(v) } else if (peek() === '%') { i++; v = v / 100 } else break
    }
    return v
  }
  const power = (): number => { const b = primary(); if (peek() === '^') { i++; return Math.pow(b, power()) } return b } // right-associative
  const term = (): number => {
    let v = power()
    for (;;) {
      const c = peek()
      if (c === '*') { i++; v *= power() } else if (c === '/') { i++; v /= power() }
      else if (c === '(' || (c && /[a-z]/i.test(c))) v *= power() // implicit multiplication: 2(3), 2pi
      else return v
    }
  }
  const expr = (): number => {
    let v = term()
    for (;;) { const c = peek(); if (c === '+') { i++; v += term() } else if (c === '-') { i++; v -= term() } else return v }
  }
  if (!s) return 0
  const r = expr()
  if (i < s.length) throw new Error(`unexpected ${s[i]}`)
  return r
}

/** Number as shown on the display: up to 10 significant digits, exponent form for very large or small values. */
export function fmt(n: number): string {
  if (!Number.isFinite(n)) return 'Error'
  if (n !== 0 && (Math.abs(n) >= 1e12 || Math.abs(n) < 1e-9)) return n.toExponential(6).replace(/\.?0+e/, 'e')
  return String(parseFloat(n.toPrecision(10)))
}
