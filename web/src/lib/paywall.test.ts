import { describe, expect, it } from 'vitest'
import { NO_ACCESS, PACK_PRICE_INR, PACK_SIZES, freeMockFiles, shouldShowUpsell, trialEndedFor, hasFullAccess, isMockUnlocked, onTrial, trialDaysLeft } from './paywall'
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

describe('packs', () => {
  it('3 sizes, each cheaper per exam than the one before', () => {
    expect(PACK_SIZES.map((n) => PACK_PRICE_INR[n])).toEqual([99, 149, 199])
    const each = PACK_SIZES.map((n) => PACK_PRICE_INR[n] / n)
    expect(each).toEqual([...each].sort((a, b) => b - a))
  })
})

describe('trial-ended popup', () => {
  const over = { exams: [], trialEndsAt: Date.now() - DAY }
  it('shows once the trial is over and the exam is not bought', () => {
    expect(shouldShowUpsell(over, 'x', 0)).toBe(true)
  })
  it('never for: no exam picked, a bought exam, a running trial, or a trial that never started', () => {
    expect(shouldShowUpsell(over, null, 0)).toBe(false)
    expect(shouldShowUpsell({ ...over, exams: ['x'] }, 'x', 0)).toBe(false)
    expect(shouldShowUpsell({ exams: [], trialEndsAt: Date.now() + DAY }, 'x', 0)).toBe(false)
    expect(shouldShowUpsell(NO_ACCESS, 'x', 0)).toBe(false)
  })
  it('at most once every 24 hours', () => {
    const now = Date.now()
    expect(shouldShowUpsell(over, 'x', now - 3600000, now)).toBe(false)
    expect(shouldShowUpsell(over, 'x', now - DAY, now)).toBe(true)
  })
})

describe('trialEndedFor', () => {
  it('only after a trial that ran, for an exam not bought', () => {
    const over = { exams: ['b'], trialEndsAt: Date.now() - 1000 }
    expect(trialEndedFor(over, 'a')).toBe(true)
    expect(trialEndedFor(over, 'b')).toBe(false)
    expect(trialEndedFor(NO_ACCESS, 'a')).toBe(false) // guest / never had a trial: straight to the unlock page
    expect(trialEndedFor({ exams: [], trialEndsAt: Date.now() + DAY }, 'a')).toBe(false)
  })
})
