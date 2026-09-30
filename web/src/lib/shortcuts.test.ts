import { describe, expect, it } from 'vitest'
import { keyAction } from './shortcuts'

describe('keyAction', () => {
  it('numbers and letters pick options by position', () => {
    expect(keyAction({ key: '1' })).toEqual({ type: 'opt', i: 0 })
    expect(keyAction({ key: '4' })).toEqual({ type: 'opt', i: 3 })
    expect(keyAction({ key: 'c' })).toEqual({ type: 'opt', i: 2 })
    expect(keyAction({ key: 'D' })).toEqual({ type: 'opt', i: 3 })
  })
  it('plain B is an option, Shift+B bookmarks', () => {
    expect(keyAction({ key: 'b' })).toEqual({ type: 'opt', i: 1 })
    expect(keyAction({ key: 'B', shiftKey: true })).toEqual({ type: 'bookmark' })
  })
  it('navigation and actions', () => {
    expect(keyAction({ key: 'Enter' })).toEqual({ type: 'enter' })
    expect(keyAction({ key: 'ArrowRight' })).toEqual({ type: 'next' })
    expect(keyAction({ key: 'ArrowLeft' })).toEqual({ type: 'prev' })
    expect(keyAction({ key: 's' })).toEqual({ type: 'solution' })
    expect(keyAction({ key: 'm' })).toEqual({ type: 'mark' })
    expect(keyAction({ key: '?', shiftKey: true })).toEqual({ type: 'help' })
  })
  it('leaves browser shortcuts and unrelated keys alone', () => {
    expect(keyAction({ key: 'a', metaKey: true })).toBeNull()
    expect(keyAction({ key: 'r', ctrlKey: true })).toBeNull()
    expect(keyAction({ key: 'z' })).toBeNull()
    expect(keyAction({ key: '9' })).toBeNull()
  })
})
