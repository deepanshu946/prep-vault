import { describe, expect, it } from 'vitest'
import { calc, calcKindFor, fmt, hasCalculator, mockCalcKind } from './calculator'

describe('calc', () => {
  it('order of operations, powers, unary minus, implicit multiplication', () => {
    expect(calc('2+3*4')).toBe(14)
    expect(calc('(2+3)*4')).toBe(20)
    expect(calc('2^3^2')).toBe(512) // right-associative
    expect(calc('-2^2')).toBe(-4)
    expect(calc('2(3+1)')).toBe(8)
    expect(calc('10/4')).toBe(2.5)
  })
  it('functions in degrees and radians, constants, factorial, percent', () => {
    expect(calc('sin(30)', 'deg')).toBeCloseTo(0.5)
    expect(calc('sin(pi/2)', 'rad')).toBeCloseTo(1)
    expect(calc('asin(1)', 'deg')).toBeCloseTo(90)
    expect(calc('log(1000)')).toBeCloseTo(3)
    expect(calc('ln(e)')).toBeCloseTo(1)
    expect(calc('sqrt(16)+5!')).toBe(124)
    expect(calc('50%')).toBe(0.5)
    expect(calc('1.5e3')).toBe(1500)
  })
  it('maths errors come back as non-finite; unreadable input throws', () => {
    expect(Number.isFinite(calc('1/0'))).toBe(false)
    expect(Number.isNaN(calc('sqrt(-1)'))).toBe(true)
    expect(() => calc('2+*')).toThrow()
    expect(() => calc('(2+3')).toThrow()
    expect(() => calc('foo(2)')).toThrow()
  })
  it('formats, and calculator-enabled exams (GATE, JAM, TIFR, JEST, CAT, CA Foundation) get a calculator', () => {
    expect(fmt(0.1 + 0.2)).toBe('0.3')
    expect(fmt(1 / 0)).toBe('Error')
    expect(fmt(1e15)).toBe('1e+15')
    for (const ex of ['gate_cs', 'gate_ph', 'jam_ph', 'tifr', 'tifr_ph', 'jest']) {
      expect(hasCalculator(ex)).toBe(true)
      expect(mockCalcKind(ex)).toBe('sci')
    }
    for (const ex of ['cat', 'ca_foundation']) {
      expect(hasCalculator(ex)).toBe(true)
      expect(mockCalcKind(ex)).toBe('basic')
    }
    for (const ex of ['jee_main', 'neet_ug', 'csir_net', 'rrb_ntpc']) expect(hasCalculator(ex)).toBe(false)
  })
  it('practice: quantitative sciences and engineering subjects get the scientific one, the rest the basic one', () => {
    for (const s of ['phy', 'cu-phy', 'chem', 'cu-chem', 'math', 'cu-math', 'cs', 'ec', 'ee', 'me', 'ce', 'in', 'pi']) expect(calcKindFor(s)).toBe('sci')
    for (const s of ['bio', 'econ', 'apt', 'qa', 'pg-anatomy', 'lw-eng', undefined]) expect(calcKindFor(s)).toBe('basic')
  })
})
