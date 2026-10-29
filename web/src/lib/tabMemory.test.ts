import { beforeEach, describe, expect, it } from 'vitest'
import { forgetTabs, recallTab, rememberTab, tabOf } from './tabMemory'

class Mem { m = new Map<string, string>(); get length() { return this.m.size }
  getItem(k: string) { return this.m.get(k) ?? null } setItem(k: string, v: string) { this.m.set(k, v) } removeItem(k: string) { this.m.delete(k) }
  key(i: number) { return [...this.m.keys()][i] ?? null } clear() { this.m.clear() } }
const store = () => { const s = new Mem(); (globalThis as any).sessionStorage = new Proxy(s, { ownKeys: () => [...s.m.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) }); return s }

describe('tabOf', () => {
  it('maps a path to its top-level tab, however deep', () => {
    expect(tabOf('/')).toBe('')
    expect(tabOf('/practice')).toBe('practice')
    expect(tabOf('/practice/jee_main/physics/kinematics')).toBe('practice')
    expect(tabOf('/tests/jee_main/new')).toBe('tests')
    expect(tabOf('/mocks')).toBe('mocks')
    expect(tabOf('/exams/neet/unlock')).toBe('exams')
  })
  it('is null for pages that are not tabs', () => {
    for (const p of ['/account', '/account/purchases', '/bookmarks', '/faq', '/result/abc', '/privacy']) expect(tabOf(p)).toBeNull()
  })
})

describe('tab memory', () => {
  beforeEach(() => { store() })
  it('returns what was remembered, per tab', () => {
    rememberTab('practice', { to: '/practice/jee_main/physics/kinematics?status=wrong&q=x', y: 840 })
    rememberTab('learn', { to: '/learn/neet', y: 0 })
    expect(recallTab('practice')).toEqual({ to: '/practice/jee_main/physics/kinematics?status=wrong&q=x', y: 840 })
    expect(recallTab('learn')?.to).toBe('/learn/neet')
    expect(recallTab('dashboard')).toBeNull()
  })
  it('ignores a damaged entry', () => {
    sessionStorage.setItem('qb:tab:practice', '{"to":5}')
    expect(recallTab('practice')).toBeNull()
    sessionStorage.setItem('qb:tab:practice', 'not json')
    expect(recallTab('practice')).toBeNull()
  })
  it('forgetTabs clears pages and filters but not other keys', () => {
    rememberTab('mocks', { to: '/mocks', y: 10 })
    sessionStorage.setItem('qb:s:mocks:find', '"jee"')
    sessionStorage.setItem('keep', '1')
    forgetTabs()
    expect(recallTab('mocks')).toBeNull()
    expect(sessionStorage.getItem('qb:s:mocks:find')).toBeNull()
    expect(sessionStorage.getItem('keep')).toBe('1')
  })
  it('does nothing, without throwing, when storage is unavailable', () => {
    (globalThis as any).sessionStorage = { getItem() { throw new Error('blocked') }, setItem() { throw new Error('blocked') } }
    expect(() => rememberTab('learn', { to: '/learn', y: 1 })).not.toThrow()
    expect(recallTab('learn')).toBeNull()
    expect(() => forgetTabs()).not.toThrow()
  })
})
