import { describe, expect, it, vi } from 'vitest'
import { decodeAttempt, encodeAttempt, makeBuffer } from './data'
import { foldStats } from './stats'
import type { Attempt } from './types'

const at = new Date(2026, 8, 19, 10).getTime()
const a = (i: number, ok = true): Attempt => ({ qid: `jam_bt-2025-q${i}`, file: 'pyq/jam_bt/2025.json', subject: 'bio', chapter: 'biomolecules', subtopic: 'lipids', exams: ['jam_bt'], ok, at: at + i, ms: 1000, mode: 'practice' })

describe('attempt buffer + stats', () => {
  it('flushes every 10 items or after 30 s, and re-queues on failure', async () => {
    vi.useFakeTimers()
    const sent: Attempt[][] = []
    let fail = false
    let unsaved: Attempt[] = []
    const buf = makeBuffer<Attempt>(async (xs) => { if (fail) throw new Error('offline'); sent.push(xs) }, 10, 30000, (u) => { unsaved = u })
    for (let i = 0; i < 9; i++) await buf.add([a(i)])
    expect(sent).toEqual([])
    expect(unsaved.length).toBe(9)
    await buf.add([a(9)])
    expect(sent.map((x) => x.length)).toEqual([10])
    await buf.add([a(10)])
    await vi.advanceTimersByTimeAsync(30000)
    expect(sent.map((x) => x.length)).toEqual([10, 1])
    fail = true
    await buf.add([a(11)])
    await expect(buf.flush()).rejects.toThrow('offline')
    expect(buf.size).toBe(1)
    expect(unsaved.map((x) => x.qid)).toEqual(['jam_bt-2025-q11'])
    fail = false
    await buf.flush()
    expect(sent[2].map((x) => x.qid)).toEqual(['jam_bt-2025-q11'])
    expect(unsaved).toEqual([])
    vi.useRealTimers()
  })

  it('round-trips compact attempts and folds stats', () => {
    const x = { ...a(1, false), mode: 'mock' as const, exams: ['jam_bt', 'tifr'] }
    expect(decodeAttempt(encodeAttempt(x))).toEqual(x)
    const s = foldStats(foldStats({ sub: {}, days: [] }, [a(1), a(2, false)]), [a(3)])
    expect(s).toEqual({ sub: { 'bio/biomolecules/lipids': { n: 3, correct: 2, ms: 3000 } }, days: ['2026-09-19'] })
  })
})
