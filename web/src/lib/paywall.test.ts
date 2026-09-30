import { describe, expect, it } from 'vitest'
import { NO_ACCESS, freeMockFiles, hasFullAccess, isMockUnlocked, onTrial, trialDaysLeft } from './paywall'
import type { PaperEntry } from './types'

const DAY = 86400000
const papers = [2019, 2020, 2021].map((year) => ({ exam: 'x', year, file: `pyq/x/${year}.json` }) as PaperEntry)

describe('access', () => {
  it('guest and expired trial only get the free preview', () => {
    expect(hasFullAccess(NO_ACCESS, 'x')).toBe(false)
    expect(hasFullAccess({ exams: [], trialEndsAt: Date.now() - 1 }, 'x')).toBe(false)
  })
  it('trial covers every exam, a purchase covers only its exam', () => {
    const t = { exams: [], trialEndsAt: Date.now() + 3 * DAY }
    expect(onTrial(t) && hasFullAccess(t, 'anything')).toBe(true)
    expect(trialDaysLeft(t)).toBe(3)
    expect(hasFullAccess({ exams: ['x'], trialEndsAt: 0 }, 'x')).toBe(true)
    expect(hasFullAccess({ exams: ['x'], trialEndsAt: 0 }, 'y')).toBe(false)
  })
  it('an exam never gives away ALL its papers: 1 paper -> none free, 2 -> the older one, 3+ -> the two oldest', () => {
    const exam = (n: number) => Array.from({ length: n }, (_, i) => ({ exam: 'y', year: 2020 + i, file: `pyq/y/${2020 + i}.json` }) as PaperEntry)
    expect(freeMockFiles(exam(1), 'y').size).toBe(0)
    expect([...freeMockFiles(exam(2), 'y')]).toEqual(['pyq/y/2020.json'])
    expect(freeMockFiles(exam(3), 'y').size).toBe(2)
    expect(freeMockFiles(exam(9), 'y').size).toBe(2)
  })
  it('mocks: two oldest are free, the rest need access', () => {
    expect(isMockUnlocked(papers, 'x', papers[1].file, NO_ACCESS)).toBe(true)
    expect(isMockUnlocked(papers, 'x', papers[2].file, NO_ACCESS)).toBe(false)
    expect(isMockUnlocked(papers, 'x', papers[2].file, { exams: ['x'], trialEndsAt: 0 })).toBe(true)
  })
})
