import { describe, expect, it } from 'vitest'
import { isStaleChunk } from '../lib/staleChunk'

describe('isStaleChunk', () => {
  it('recognises the "page file is gone after a deploy" errors of Chrome, Safari and Firefox', () => {
    expect(isStaleChunk(new TypeError('Failed to fetch dynamically imported module: https://x/assets/Practice-abc.js'))).toBe(true)
    expect(isStaleChunk(new Error('Importing a module script failed.'))).toBe(true)
    expect(isStaleChunk(new Error('error loading dynamically imported module'))).toBe(true)
  })
  it('leaves real bugs alone', () => {
    expect(isStaleChunk(new TypeError("Cannot read properties of undefined (reading 'map')"))).toBe(false)
  })
})
