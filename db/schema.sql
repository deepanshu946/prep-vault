-- Content + transactional database (Turso / libSQL / SQLite).
-- Content tables (papers, questions, question_solutions, question_exams, exam_live) are a serving copy of git (content/*.json);
-- transactional tables (trials, payments, entitlements, utm_daily) hold live user/payment/analytics state.
-- Safe to run multiple times (IF NOT EXISTS on all objects).

-- ---------------------------------------------------------------------------------------------------------------
-- 1. Papers (metadata only, cached at Cloudflare edge via /api/papers)
-- ---------------------------------------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS papers (
  file  TEXT PRIMARY KEY,          -- 'pyq/jam_bt/2023.json', same id the frontend uses
  meta  TEXT NOT NULL,             -- compact JSON of the file's "meta" object
  build TEXT NOT NULL              -- publish run id
);

-- ---------------------------------------------------------------------------------------------------------------
-- 2. Questions (hot list rows: compact list_doc WITHOUT written solution or build bookkeeping)
-- ---------------------------------------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS questions (
  id        TEXT PRIMARY KEY,
  file      TEXT NOT NULL REFERENCES papers(file) ON DELETE CASCADE,
  seq       INTEGER NOT NULL,      -- global order; keeps chapter/paper order stable across keyset pages
  subject   TEXT NOT NULL,
  chapter   TEXT NOT NULL,
  subtopic  TEXT NOT NULL DEFAULT '',
  kind      TEXT NOT NULL,         -- 'pyq' | 'bank'
  exams     TEXT NOT NULL DEFAULT '[]', -- JSON array of exam ids, e.g. '["jee_main"]'
  live      INTEGER NOT NULL,      -- 1 = active in chapter practice, 0 = dropped/retired
  free      INTEGER NOT NULL DEFAULT 0, -- 1 = first FREE_QUESTIONS_PER_CHAPTER per chapter/exam (no solution)
  free_mock INTEGER NOT NULL DEFAULT 0, -- 1 = belongs to one of FREE_MOCKS_PER_EXAM oldest papers (with solution)
  list_doc  TEXT NOT NULL,         -- compact JSON of question without 'solution' and DROP_FIELDS
  hash      TEXT                   -- md5 of published row for incremental upserts
);

CREATE INDEX IF NOT EXISTS idx_questions_chapter
  ON questions (subject, chapter, seq) WHERE live = 1;

CREATE INDEX IF NOT EXISTS idx_questions_chapter_kind
  ON questions (subject, chapter, kind, seq) WHERE live = 1;

CREATE INDEX IF NOT EXISTS idx_questions_chapter_sub
  ON questions (subject, chapter, subtopic, seq) WHERE live = 1;

CREATE INDEX IF NOT EXISTS idx_questions_file
  ON questions (file, seq);

-- ---------------------------------------------------------------------------------------------------------------
-- 3. Question solutions (cold table: zlib-compressed UTF-8 JSON of doc.solution)
-- Splitting solutions out shrinks the hot `questions` table by ~430 MB and avoids reading/stripping solution
-- bytes on chapter list queries.
-- ---------------------------------------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS question_solutions (
  id       TEXT PRIMARY KEY REFERENCES questions(id) ON DELETE CASCADE,
  solution BLOB NOT NULL           -- zlib-compressed UTF-8 JSON string/object
);

-- ---------------------------------------------------------------------------------------------------------------
-- 4. Exam-scoped covering index table (replaces Postgres GIN array index on questions.exams)
-- Enables O(log N + K) keyset pagination when filtering a large chapter by one or more exams.
-- ---------------------------------------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS question_exams (
  exam        TEXT NOT NULL,
  subject     TEXT NOT NULL,
  chapter     TEXT NOT NULL,
  kind        TEXT NOT NULL,       -- 'pyq' | 'bank'
  seq         INTEGER NOT NULL,
  question_id TEXT NOT NULL,
  PRIMARY KEY (exam, subject, chapter, seq, question_id)
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_question_exams_kind
  ON question_exams (exam, subject, chapter, kind, seq, question_id);

CREATE INDEX IF NOT EXISTS idx_question_exams_qid
  ON question_exams (question_id);

-- ---------------------------------------------------------------------------------------------------------------
-- 5. Live exam timeline overlays (content/live/<exam>.json, edge-cached via /api/exam-live)
-- ---------------------------------------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS exam_live (
  exam       TEXT PRIMARY KEY,
  doc        TEXT NOT NULL,        -- compact JSON of content/live/<exam>.json
  updated_at TEXT NOT NULL
);

-- ---------------------------------------------------------------------------------------------------------------
-- 6. Payments, trials, entitlements (written/read only by Cloudflare Worker)
-- uid = Firebase UID.
-- ---------------------------------------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS trials (
  uid     TEXT PRIMARY KEY,
  ends_at TEXT NOT NULL            -- ISO-8601 UTC timestamp, set once on verified account's first /api/me
);

CREATE TABLE IF NOT EXISTS payments (
  order_id   TEXT PRIMARY KEY,
  uid        TEXT NOT NULL,
  exam       TEXT NOT NULL,        -- comma-joined sorted exam ids
  amount     INTEGER NOT NULL,     -- paise
  status     TEXT NOT NULL DEFAULT 'created', -- 'created' -> 'paid'
  payment_id TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_payments_uid_status
  ON payments (uid, status, created_at DESC);

CREATE TABLE IF NOT EXISTS entitlements (
  uid        TEXT NOT NULL,
  exam       TEXT NOT NULL,
  order_id   TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (uid, exam)
);

-- ---------------------------------------------------------------------------------------------------------------
-- 7. Cookieless aggregate campaign visit counts
-- ---------------------------------------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS utm_daily (
  day          TEXT NOT NULL DEFAULT (date('now')),
  utm_source   TEXT NOT NULL DEFAULT '',
  utm_medium   TEXT NOT NULL DEFAULT '',
  utm_campaign TEXT NOT NULL DEFAULT '',
  utm_content  TEXT NOT NULL DEFAULT '',
  landing_path TEXT NOT NULL DEFAULT '/',
  hits         INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (day, utm_source, utm_medium, utm_campaign, utm_content, landing_path)
);
