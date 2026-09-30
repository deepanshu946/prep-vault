import { describe, expect, it } from 'vitest'
import { examFaq } from './examFaq'
import type { ExamInfo } from './exams'

const info = {
  id: 'x', name: 'Test Exam', full_name: 'The Test Exam', category: 'Engineering', purpose: 'Admission to colleges', conducting_body: 'NTA', level: 'UG',
  eligibility: { education: 'Class 12', age: 'Not verified for 2026' }, application_fee: 'Not verified for 2026', frequency: 'Twice a year',
  pattern: { papers: [{ name: 'Paper 1', duration_min: 180, total_questions: 75, total_marks: 300 }] },
  timeline: { cycle: '2026', events: [{ event: 'Exam', date: '2026-01-21' }, { event: 'Result', date: null }] },
} as ExamInfo

describe('examFaq', () => {
  it('answers from the info file', () => {
    const f = examFaq(info)
    expect(f.find((x) => x.q === 'What is Test Exam?')!.a).toContain('conducted by NTA')
    expect(f.find((x) => x.q.startsWith('What is the exam pattern'))!.a).toContain('180 minutes, 75 questions, 300 marks')
    expect(f.find((x) => x.q.startsWith('When is'))!.a).toBe('2026 cycle: Exam 2026-01-21.')
  })
  it('leaves out anything the file itself flags as unverified, and questions with no answer', () => {
    const f = examFaq(info)
    expect(f.some((x) => /fee/.test(x.q))).toBe(false)
    expect(f.find((x) => x.q.startsWith('Who is eligible'))!.a).toBe('Education: Class 12.')
    expect(f.some((x) => /selected/.test(x.q))).toBe(false)
  })
})
