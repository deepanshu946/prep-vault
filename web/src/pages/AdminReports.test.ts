import { describe, expect, it } from 'vitest'
import { reportText } from './AdminReports'
import type { Question } from '../lib/types'

const q = { id: 'jam_bt-2024-q1', file: 'pyq/jam_bt/2024.json', subject: 'bio', chapter: 'cell', subtopic: 'x', type: 'mcq', stem: 'Pick one', options: ['a', 'b'], answer: 1, meta: { source: 'JAM 2024' } } as Question

describe('reportText', () => {
  it('has the question, source, answer and every report', () => {
    const t = reportText(q.id, q, [{ id: '1', qid: q.id, reason: 'Wrong answer', text: 'should be A', uid: 'u', at: 0 }])
    for (const s of ['QUESTION jam_bt-2024-q1', 'pyq/jam_bt/2024.json', 'JAM 2024', 'B) b', 'Stored answer: B', 'REPORTS (1)', '[Wrong answer] should be A']) expect(t).toContain(s)
  })
  it('still works when the question could not be loaded', () => {
    expect(reportText('x', null, [])).toContain('(question text not loaded)')
  })
})
