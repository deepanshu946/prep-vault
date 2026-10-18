import { describe, expect, it } from 'vitest'
import { canonicalOf, robotsOf } from './useSeo'

describe('useSeo', () => {
  it('canonical is the production address of the path, without a trailing slash', () => {
    expect(canonicalOf('/')).toBe('https://prepvault.online')
    expect(canonicalOf('/exams/jee_main/')).toBe('https://prepvault.online/exams/jee_main')
  })
  it('private and exam-taking pages are noindex, public ones are not', () => {
    for (const p of ['/account', '/account/purchases/x', '/dashboard', '/bookmarks', '/login', '/mock/jee_main/2024', '/test/abc', '/result/abc', '/tests/jee_main/new', '/exams/jee_main/unlock'])
      expect(robotsOf(p)).toContain('noindex')
    for (const p of ['/', '/exams/jee_main', '/practice/jee_main/pyq', '/practice/phy/kinematics', '/learn/jee_main/phy/kinematics', '/faq', '/tests', '/mocks'])
      expect(robotsOf(p)).not.toContain('noindex')
  })
})
