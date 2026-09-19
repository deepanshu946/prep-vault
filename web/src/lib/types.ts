export type QType = 'mcq' | 'msq' | 'nat'
export type NatKey = number | { min: number; max: number }
export type Key = number | number[] | NatKey | null

export interface Section { id: string; name: string; type: QType; attempt_limit?: number; count?: number; marks?: number[] }
export type NegFrac = Partial<Record<QType, number>>

export interface Meta {
  source: string; source_url?: string; license?: string; exam?: string; year?: number
  duration_min?: number; total_marks?: number; sections?: Section[]; negative_fraction?: NegFrac; notes?: string
}

export interface Question {
  id: string; number?: number; section?: string
  subject: string; chapter: string; subtopic: string
  type: QType; marks?: number; stem: string; options?: string[]
  answer: Key; alt_answers?: Key[]; dropped?: boolean; flag?: string
  solution?: string; images?: string[]; reviewed?: boolean; exam_tags?: string[]
  /** Answer key checked by a human. Missing = unverified (still shown). */
  verified?: boolean
  /** The official key was wrong: `answer` is the corrected key, `official_answer` what the exam body published. */
  corrected?: boolean; official_answer?: Key
  // attached at load time
  /** Web question-bank items: the page they came from, and whether chapter/subtopic were assigned by keyword rules. */
  source_url?: string; source_label?: string; auto_tag?: boolean
  file?: string; meta?: Meta
}

export interface ContentFile { meta: Meta; questions: Question[] }

export type Kind = 'pyq' | 'bank'
export type Counts = Record<string, Record<string, { n: number; sub: Record<string, number> }>>
export interface FileEntry { file: string; group: string; name: string; license?: string; count: number; chapters: string[] }
export interface PaperEntry extends FileEntry {
  exam: string; year: number; duration_min?: number; total_marks: number; negative_fraction: NegFrac; sections: Section[]
}
export interface Taxonomy {
  exams: Record<string, string>
  subjects: { id: string; name: string; chapters: { id: string; name: string; exams: string[]; subtopics: Record<string, string> }[] }[]
  /** Each exam's own practice sections, as in its official syllabus. Chapters are "subject/chapter" ids. */
  exam_syllabus?: Record<string, { short: string; source?: string; sections: { id: string; name: string; chapters: string[] }[] }>
}
export interface ContentIndex {
  taxonomy: Taxonomy; papers: PaperEntry[]; bank: FileEntry[]
  counts: Counts
  /** counts split by kind: previous-year papers vs question bank */
  counts_by?: Record<Kind, Counts>
}

/** User response: mcq option index, msq index list, nat raw text. */
export type Response = number | number[] | string | null | undefined

// ---- per-user data ----
export interface Attempt {
  qid: string; file: string; subject: string; chapter: string; subtopic: string
  exams: string[]; ok: boolean; at: number; ms: number; mode: 'practice' | 'mock'
}
export interface Bookmark { qid: string; file: string; subject: string; chapter: string; label: string; tag: string; at: number }
export interface MockResult { score: number; total: number; earned: number; negative: number; correct: number; wrong: number; unattempted: number }
export interface MockSession {
  id: string; file: string; exam: string; year: number; title: string
  startedAt: number; endsAt: number
  answers: Record<string, Response>; marked: string[]; visited: string[]; timeMs: Record<string, number>; cur: number
  submittedAt?: number; result?: MockResult
}
export interface Profile { name: string; targets: string[] }
/** Running totals kept on users/{uid}: per "subject/chapter/subtopic" counts, plus every day (YYYY-MM-DD) with an attempt. */
export interface Stats { sub: Record<string, { n: number; correct: number; ms: number }>; days: string[] }
export interface UserData { profile: Profile; stats: Stats; attempts: Attempt[]; bookmarks: Bookmark[]; mocks: MockSession[] }
export interface User { uid: string; name: string; email?: string; local?: boolean }
