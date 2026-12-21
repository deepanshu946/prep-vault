export type QType = 'mcq' | 'msq' | 'nat'
export type NatKey = number | { min: number; max: number }
export type Key = number | number[] | NatKey | null

/** `group` puts sections under one top-level tab (JEE: the subject). `negative`/`partial` are derived from the questions by the index builder. */
/** `optional`: a choose-one-of-N section (e.g. GATE XL's XL-Q/R/S/T/U) — these sections have no single `type`. */
/** `duration_min` on every section = sectional timing (CAT): each section has its own clock and closes for good when it runs out (lib/sectional.ts). */
export interface Section { id: string; name: string; type: QType; group?: string; attempt_limit?: number; count?: number; marks?: number[]; negative?: number[]; partial?: boolean; optional?: boolean; duration_min?: number }
export type NegFrac = Partial<Record<QType, number>>

export interface Meta {
  source: string; source_url?: string; license?: string; exam?: string; year?: number
  duration_min?: number; total_marks?: number; sections?: Section[]; negative_fraction?: NegFrac; notes?: string
  /** Number of optional sections counted toward the score (e.g. GATE XL/XE: 2, GATE XH: 1). */
  optional_pick?: number
  /** Several papers per exam-year (JEE shifts): unique slug within the exam, a short label and an ISO date for ordering. */
  paper?: string; label?: string; date?: string
  /** 'jee': NTA-style test screen (subject tabs, on-screen numeric keypad, instructions page). */
  interface?: 'jee'
  /** Option letters, default "ABCDEFGH"; JEE Main prints its options 1-4. */
  option_labels?: string
  /** false: keep out of chapter practice (paper not chapter-tagged yet). */
  practice?: boolean
}

export interface Question {
  id: string; number?: number; section?: string
  subject: string; chapter: string; subtopic: string
  type: QType; marks?: number; stem: string; options?: string[]
  /** Marks lost for a wrong answer (absolute). Default: marks x meta.negative_fraction[type]. */
  negative?: number
  /** msq: +1 per correct option chosen when no wrong option is chosen (JEE Advanced partial marking). */
  partial?: boolean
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
  /** The server sent a stub instead of the question (not free, not unlocked): no stem/options/answer, only enough to draw a locked row. */
  locked?: boolean
  /** A list row from the database: no written solution yet (schema.sql list_doc). Opening the question fetches the full one. */
  slim?: boolean
}

export interface ContentFile { meta: Meta; questions: Question[] }

export type Kind = 'pyq' | 'bank'
export type Counts = Record<string, Record<string, { n: number; sub: Record<string, number> }>>
export interface FileEntry { file: string; group: string; name: string; license?: string; count: number; chapters?: string[] }
export interface PaperEntry extends FileEntry {
  exam: string; year: number; duration_min?: number; total_marks: number; negative_fraction: NegFrac; sections: Section[]
  optional_pick?: number
  paper?: string; label?: string; date?: string; interface?: 'jee'
  /** Multi-subject exams (CUET UG): the paper's subject, shown as a heading and filter on the mock list. */
  subject?: string
  /** Live questions per "subject/chapter" in this paper (topic weightage). */
  chapter_n?: Record<string, number>
  /** Compact [chKeyIdx, count, ...] encoding of `chapter_n` in `index.json`. */
  cn?: number[]
}
export interface Taxonomy {
  exams: Record<string, string>
  subjects: { id: string; name: string; chapters: { id: string; name: string; exams: string[]; subtopics: Record<string, string> }[] }[]
  /** Each exam's own practice sections, as in its official syllabus. Chapters are "subject/chapter" ids. */
  exam_syllabus?: Record<string, { short: string; source?: string; sections: { id: string; name: string; chapters: string[] }[] }>
}
export interface ContentIndex {
  taxonomy: Taxonomy; ch_keys?: string[]; papers: PaperEntry[]; bank: FileEntry[]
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
/** A private note and/or self-tags on one question. */
export type QTag = 'confused' | 'revisit'
export interface Note { qid: string; subject: string; chapter: string; note: string; tags: QTag[]; at: number }
export interface MockResult { score: number; total: number; earned: number; negative: number; correct: number; wrong: number; unattempted: number }
/** One section of a Test series test: its question ids in order, and the marking (one value for the section, or one per question). */
export interface TestSection { id: string; name: string; type: QType; group?: string; attempt_limit?: number; duration_min?: number; qids: string[]; marks: number | number[]; negative: number | number[] }
/** full / mini = full-length (or scaled-down) mock; topic = one chapter; mix = small chapters of a subject together; own = built by the student. */
export type TestKind = 'full' | 'mini' | 'topic' | 'mix' | 'own'
/** A ready-made test from content/tests/<exam>.json (written by tools/build_tests.py, append-only). */
export interface TestDef {
  id: string; kind: TestKind; title: string; added: string; duration_min: number; n: number; sections: TestSection[]
  /** "subject/chapter" ids the questions come from (lets a build without a database load just those chapter files). */
  chapters: string[]; subject?: string; chapter?: string
  pattern?: 'paper' | 'practice' | 'mini'; interface?: 'jee'; option_labels?: string
}
export interface TestFile { exam: string; pattern: 'paper' | 'practice'; tests: TestDef[] }
/** What a Test series attempt is made of. Stored on the session, so Resume, Results and Retake always show the same questions. */
export interface CustomRun {
  kind: TestKind; /** id in the exam's test list; absent for a student's own test. */ testId?: string
  sections: TestSection[]; duration_min: number; /** the exam-style test screen */ interface?: 'jee'; option_labels?: string; chapters: string[]
  /** how the marking was decided, shown on the intro: 'paper' = copied from the exam, 'practice' = +1 / no negative */ marking?: 'paper' | 'practice'
}
/** Per exam, per chapter: the bank / past-paper questions the builder can pick from (pool/<exam>.json). [id, type 0-2 (mcq, msq, nat), kind 0-1 (bank, pyq), year]. */
export type PoolRow = [string, 0 | 1 | 2, 0 | 1, number]
export type PoolFile = Record<string, PoolRow[]>
export interface MockSession {
  id: string; file: string; exam: string; year: number; title: string
  /** Test series attempts only: the exact test taken (a PYQ mock leaves this out). */
  custom?: CustomRun
  /** slug of the paper within the exam (JEE shifts); absent for one-paper-per-year exams */
  paper?: string
  startedAt: number; endsAt: number
  /** Epoch ms when the student paused the clock; absent while running. */
  pausedAt?: number
  /** Total accumulated paused ms (keeps sectional timers aligned when resumed). */
  pausedMs?: number
  /** IDs of optional sections selected for evaluation (e.g. GATE XL/XE pick 2). */
  chosenSections?: string[]
  answers: Record<string, Response>; marked: string[]; visited: string[]; timeMs: Record<string, number>; cur: number
  submittedAt?: number; result?: MockResult
}
export interface Profile {
  name: string; targets: string[]
  /** Daily question goal; absent until the student sets one. */ goal?: number
  /** The session of a multi-session exam the student sits (exam id -> session key from content/live/<exam>.json). Absent = the next upcoming one. */ sessions?: Record<string, string>
}
/** What the viewer may open, as decided by the server (GET /api/me): exams they bought, and when their free trial ends (ms, 0 = none). */
export interface Access { exams: string[]; trialEndsAt: number }
/** Running totals kept on users/{uid}: per "subject/chapter/subtopic" counts, plus every day (YYYY-MM-DD) with an attempt. */
export interface Stats { sub: Record<string, { n: number; correct: number; ms: number }>; days: string[] }
export interface UserData { profile: Profile; stats: Stats; attempts: Attempt[]; bookmarks: Bookmark[]; mocks: MockSession[]; notes: Note[] }
export interface User { uid: string; name: string; email?: string; local?: boolean; verified?: boolean; /** Signs in with an email + password (so a reset link makes sense); false for Google-only accounts. */ password?: boolean }
