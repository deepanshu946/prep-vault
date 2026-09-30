import { describe, expect, it } from 'vitest'
import { NO_ACCESS, PACK_PRICE_INR, PACK_SIZES, hasFullAccess, isMockUnlocked, onTrial, trialDaysLeft } from './paywall'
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
  it('mocks: two oldest are free, the rest need access', () => {
    expect(isMockUnlocked(papers, 'x', papers[1].file, NO_ACCESS)).toBe(true)
    expect(isMockUnlocked(papers, 'x', papers[2].file, NO_ACCESS)).toBe(false)
    expect(isMockUnlocked(papers, 'x', papers[2].file, { exams: ['x'], trialEndsAt: 0 })).toBe(true)
  })
})

describe('packs', () => {
  it('3 sizes, each cheaper per exam than the one before', () => {
    expect(PACK_SIZES.map((n) => PACK_PRICE_INR[n])).toEqual([99, 149, 199])
    const each = PACK_SIZES.map((n) => PACK_PRICE_INR[n] / n)
    expect(each).toEqual([...each].sort((a, b) => b - a))
  })
})
