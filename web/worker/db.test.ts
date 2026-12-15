/// <reference types="node" />
import { deflateSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'
import {
  buildContentStmt, decodeCell, encodeArg, formatContentRows, inflateSolution, publicDoc, toListDoc,
} from './db'

describe('Turso Hrana encode/decode', () => {
  it('round-trips primitives and unpadded base64 blobs', () => {
    const cases: [unknown, unknown][] = [
      [null, null],
      [true, 1],
      [false, 0],
      [42, 42],
      [3.5, 3.5],
      ['hello', 'hello'],
    ]
    for (const [input, expected] of cases) {
      const encoded = encodeArg(input as any) as { type: string; value?: unknown; base64?: string }
      expect(decodeCell(encoded)).toEqual(expected)
    }
    const bytes = new Uint8Array([97, 98, 99, 0])
    const encBlob = encodeArg(bytes) as { type: string; base64: string }
    expect(encBlob.type).toBe('blob')
    // Unpadded base64 (as returned by Turso Hrana v2)
    expect(decodeCell({ type: 'blob', base64: encBlob.base64.replace(/=+$/, '') })).toEqual(bytes)
  })

  it('inflates RFC 1950 zlib-compressed solution JSON', async () => {
    const original = { text: 'Use $F=ma$.', steps: [1, 2] }
    const compressed = new Uint8Array(deflateSync(Buffer.from(JSON.stringify(original), 'utf8')))
    expect(await inflateSolution(compressed)).toEqual(original)
  })
})

describe('publicDoc / formatContentRows locking', () => {
  const baseDoc = {
    id: 'q1', number: 1, subject: 'phy', chapter: 'mech', subtopic: 'kinematics',
    type: 'mcq', exam_tags: ['jee_main'], file: 'pyq/jee_main/2024.json',
    stem: 'Real stem', options: ['A', 'B', 'C', 'D'], answer: 0,
    images: [], solution: 'Secret solution',
  }

  it('locked row returns stub without stem, options, answer, or solution', () => {
    const stub = publicDoc(baseDoc, false, false, false)
    expect(stub.locked).toBe(true)
    expect(stub.stem).toBe('Locked. Unlock this exam to see the question.')
    expect(stub.options).toBeUndefined()
    expect(stub.answer).toBeUndefined()
    expect(stub.solution).toBeUndefined()
  })

  it('free preview strips solution; free mock and unlocked keep solution', () => {
    const freePrev = publicDoc(baseDoc, true, false, false)
    expect(freePrev.stem).toBe('Real stem')
    expect(freePrev.solution).toBeUndefined()

    const freeMock = publicDoc(baseDoc, false, true, false)
    expect(freeMock.solution).toBe('Secret solution')

    const unlocked = publicDoc(baseDoc, false, false, true)
    expect(unlocked.solution).toBe('Secret solution')
  })

  it('formatContentRows only inflates solutions when needed and strips slim fields', async () => {
    const solBlob = new Uint8Array(deflateSync(Buffer.from(JSON.stringify('Full explanation'), 'utf8')))
    const { solution: _, ...listDoc } = baseDoc
    const raw = [
      { seq: 5, list_doc: JSON.stringify(listDoc), solution: solBlob, exams: '["jee_main"]', free: 0, free_mock: 0 },
    ]
    const lockedSlim = await formatContentRows(raw, { owned: [], everything: false }, true)
    expect(lockedSlim[0].doc.locked).toBe(true)
    expect(lockedSlim[0].doc.slim).toBe(true)
    expect(lockedSlim[0].doc.images).toBeUndefined()

    const unlockedFull = await formatContentRows(raw, { owned: ['jee_main'], everything: false }, false)
    expect(unlockedFull[0].doc.solution).toBe('Full explanation')
    expect(unlockedFull[0].doc.slim).toBeUndefined()
  })

  it('buildContentStmt uses question_exams when p_exams is provided', () => {
    const stmt = buildContentStmt({ p_subject: 'phy', p_chapter: 'mech', p_exams: ['jee_main'], p_slim: true, p_limit: 50, p_after: 10 }, 0)
    expect(stmt.sql).toContain('FROM question_exams qe JOIN questions q')
    expect(stmt.sql).not.toContain('question_solutions')
    expect(stmt.args).toEqual(['jee_main', 'phy', 'mech', 10, 50, 0])
  })
})
