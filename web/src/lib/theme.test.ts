import { afterEach, describe, expect, it, vi } from 'vitest'
import { THEMES } from './theme-data'

/** Loads lib/theme.ts fresh against fake browser globals (the test environment is plain node). */
async function load(saved: Record<string, string>, deviceDark = false) {
  const store = { ...saved }, dataset: Record<string, string> = {}, meta = { content: '', media: 'x' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v } })
  vi.stubGlobal('matchMedia', () => ({ matches: deviceDark, addEventListener() {} }))
  vi.stubGlobal('document', { documentElement: { dataset }, querySelectorAll: () => [meta] })
  vi.stubGlobal('window', { addEventListener() {}, removeEventListener() {}, dispatchEvent() {} })
  vi.resetModules()
  return { mod: await import('./theme'), store, dataset, meta }
}
afterEach(() => vi.unstubAllGlobals())

describe('theme + mode', () => {
  it('a new visitor gets Indigo in the device mode', async () => {
    expect((await load({})).dataset).toMatchObject({ theme: 'indigo', mode: 'light' })
    expect((await load({}, true)).dataset).toMatchObject({ theme: 'indigo', mode: 'dark' })
  })
  it('keeps what a visitor of the old single-key version was looking at', async () => {
    expect((await load({ 'qb-theme': 'dark' })).dataset).toMatchObject({ theme: 'ink', mode: 'dark' })
    expect((await load({ 'qb-theme': 'light' }, true)).dataset).toMatchObject({ theme: 'ink', mode: 'light' })
    expect((await load({ 'qb-theme': 'graphite' })).dataset).toMatchObject({ theme: 'graphite', mode: 'dark' })
    expect((await load({ 'qb-theme': 'sepia' }, true)).dataset).toMatchObject({ theme: 'sepia', mode: 'light' })
  })
  it('auto follows the device, light / dark do not', async () => {
    expect((await load({ 'qb-theme': 'plum', 'qb-mode': 'auto' }, true)).dataset).toMatchObject({ theme: 'plum', mode: 'dark' })
    const { mod, dataset } = await load({ 'qb-theme': 'plum', 'qb-mode': 'auto' }, true)
    mod.setMode('light')
    expect(dataset.mode).toBe('light')
  })
  it('an unknown saved theme falls back to the default', async () => {
    expect((await load({ 'qb-theme': 'gone', 'qb-mode': 'light' })).dataset.theme).toBe('indigo')
  })
  it('tints the phone bar with the shown palette', async () => {
    const { mod, meta } = await load({ 'qb-mode': 'dark' })
    mod.setTheme('emerald')
    expect(meta).toMatchObject({ content: THEMES.find((t) => t.id === 'emerald')!.dark.bg, media: '' })
  })
})
