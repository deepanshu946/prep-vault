import { describe, expect, it } from 'vitest'
import { installKind } from './install'

const base = { standalone: false, hasPrompt: false, ios: false, touch: true }

describe('installKind', () => {
  it('uses the browser prompt when Chrome offered one', () => expect(installKind({ ...base, hasPrompt: true })).toBe('prompt'))
  it('shows the manual steps on iPhone, which has no prompt', () => expect(installKind({ ...base, ios: true })).toBe('ios'))
  it('offers nothing once installed', () => expect(installKind({ ...base, hasPrompt: true, standalone: true })).toBeNull())
  it('offers nothing on desktop', () => expect(installKind({ ...base, hasPrompt: true, touch: false })).toBeNull())
  it('offers nothing on a phone browser that cannot install', () => expect(installKind(base)).toBeNull())
})
