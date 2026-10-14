import { describe, expect, it } from 'vitest'
import { seoFor } from './seo'

const known = (e: string) => ['jee_main', 'clat'].includes(e)
describe('seoFor', () => {
  it('indexes the public pages with a clean canonical', () => {
    for (const p of ['/', '/exams', '/exams/jee_main', '/exams/clat', '/practice/jee_main', '/practice/jee_main/pyq', '/mocks', '/tests', '/faq', '/terms'])
      expect(seoFor(p, known).index).toBe(true)
    expect(seoFor('/exams/jee_main/', known).canonical).toBe('https://prepvault.online/exams/jee_main')
    expect(seoFor('/', known).canonical).toBe('https://prepvault.online/')
  })
  it('keeps personal, app-only and unknown pages out of the index', () => {
    for (const p of ['/dashboard', '/account', '/account/purchases', '/bookmarks', '/result/abc', '/mock/jee_main/2025', '/test/x', '/tests/jee_main/new',
      '/practice/math/coordinate-geometry', '/practice/jee_main/s/phy', '/exams/jee_main/unlock', '/exams/nope', '/practice/nope', '/random'])
      expect(seoFor(p, known).index).toBe(false)
  })
})
