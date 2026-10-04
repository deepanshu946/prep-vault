-- Content database (questions + papers). Serving copy only: the source of truth is content/*.json in git;
-- tools/publish_supabase.py fills these tables. Run once in the Supabase SQL editor.

create table if not exists papers (
  file  text primary key,          -- 'pyq/jam_bt/2023.json', same id the frontend uses
  meta  jsonb not null,            -- the file's "meta" object, verbatim
  build text not null              -- publish run id; rows from older runs are deleted after a full publish
);

create table if not exists questions (
  id      text primary key,
  file    text not null references papers(file) on delete cascade,
  seq     int  not null,           -- global order, keeps chapter/paper order stable across pages
  subject text not null,
  chapter text not null,
  exams   text[] not null default '{}', -- exams this question counts for (paper's exam, or a bank item's exam_tags): what a per-exam paywall policy keys on
  live    boolean not null,        -- not dropped/retired and paper is chapter-practice (mirrors build-content.mjs)
  doc     jsonb not null,          -- the whole question, verbatim: the frontend reads this and nothing else
  build   text not null
);
create index if not exists questions_chapter on questions (subject, chapter, seq) where live;
create index if not exists questions_exams on questions using gin (exams);
create index if not exists questions_file on questions (file, seq);

-- Free preview, computed at publish time by tools/publish_supabase.py (free_flags); keep it in step with web/src/lib/paywall.ts.
--   free      : one of the first FREE_QUESTIONS_PER_CHAPTER questions of its chapter for some exam -> readable by everyone, minus its written solution
--   free_mock : belongs to one of the FREE_MOCKS_PER_EXAM oldest papers of its exam -> readable by everyone in full (a free mock shows solutions)
alter table questions add column if not exists free      boolean not null default false;
alter table questions add column if not exists free_mock boolean not null default false;

-- papers: metadata only, public. questions: NOT readable with the public key at all; the public goes through the view below.
alter table papers enable row level security;
alter table questions enable row level security;
drop policy if exists "public read" on papers;
-- NOTE: there is deliberately no policy on `questions`, so a fresh install has it closed. On a project that already served the old site
-- (which read `questions` directly) the old "public read" policy is still there after running this file; supabase/lock_questions.sql
-- removes it, and must be run LAST (see "Paywall rollout" in supabase/README.md) or the old site goes blank.
create policy "public read" on papers for select using (true);

-- What a viewer who has not unlocked a question gets instead of it: just enough to draw a locked row (id, type, number, tags). No stem, options, answer or solution.
create or replace function public_doc(doc jsonb, free boolean, free_mock boolean) returns jsonb language sql immutable as $$
  select case
    when free_mock then doc
    when free      then doc - 'solution'
    else jsonb_strip_nulls(jsonb_build_object(
      'id', doc->'id', 'number', doc->'number', 'section', doc->'section', 'subject', doc->'subject', 'chapter', doc->'chapter',
      'subtopic', doc->'subtopic', 'type', doc->'type', 'exam_tags', doc->'exam_tags', 'file', doc->'file', 'verified', doc->'verified',
      'source_label', doc->'source_label', 'stem', 'Locked. Unlock this exam to see the question.', 'locked', true))
  end
$$;

-- Guests (anon key): every question row, but locked ones come back as stubs. The view runs with its owner's rights, so it can read the closed table.
create or replace view questions_public as
  select id, file, seq, subject, chapter, exams, live, public_doc(doc, free, free_mock) as doc from questions;
grant select on questions_public to anon;

-- Signed-in viewers: the Worker calls this with the service-role key (web/worker/index.ts, /api/content). `everything` = trial or admin;
-- otherwise the exams they bought (`owned`) come back in full and the rest as stubs. One page (<=1000 rows, from p_offset) of ONE of four
-- shapes: a paper file, one question id, a list of question ids (Test series: the exact questions of one test), or one live chapter
-- (subject + chapter). Returns a single jsonb array [{"doc": ...}, ...] in seq order.
-- It returns jsonb, not a table, on purpose: PostgREST cannot filter/sort the output of a table-returning function here
-- ("column record.seq does not exist", which made every signed-in content request a 500), and there is nothing left to filter.
drop function if exists questions_for(text[], boolean);  -- the first, broken version
drop function if exists content_for(text[], boolean, text, text, text, text, int);  -- before p_ids (a second overload would make every call ambiguous)
create or replace function content_for(
  owned text[], everything boolean,
  p_file text default null, p_subject text default null, p_chapter text default null, p_id text default null,
  p_offset int default 0, p_ids text[] default null)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('doc', page.doc) order by page.seq), '[]'::jsonb)
  from (
    select q.seq,
           case when everything or q.exams && owned then q.doc else public_doc(q.doc, q.free, q.free_mock) end as doc
    from questions q
    where (p_file is not null and q.file = p_file)
       or (p_id is not null and q.id = p_id)
       or (p_ids is not null and q.id = any(p_ids))
       or (p_subject is not null and p_chapter is not null and q.live and q.subject = p_subject and q.chapter = p_chapter)
    order by q.seq
    limit 1000 offset p_offset
  ) page
$$;
revoke execute on function content_for(text[], boolean, text, text, text, text, int, text[]) from public, anon, authenticated;
grant execute on function content_for(text[], boolean, text, text, text, text, int, text[]) to service_role;

-- ---------------------------------------------------------------------------------------------------------------
-- Payments + access (written and read only by the Worker, web/worker/index.ts, with the service-role key).
-- RLS is on with no policies, so the public anon key cannot see or change any of these. uid = Firebase uid.
create table if not exists trials (
  uid     text primary key,
  ends_at timestamptz not null        -- set once, on a verified account's first /api/me call
);
create table if not exists payments (  -- one row per Razorpay order we created; the ledger
  order_id   text primary key,
  uid        text not null,
  exam       text not null,
  amount     int  not null,           -- paise, exactly what we asked Razorpay to charge
  status     text not null default 'created',  -- created -> paid
  payment_id text,
  created_at timestamptz not null default now()
);
create table if not exists entitlements (  -- exams a user bought: full access forever
  uid        text not null,
  exam       text not null,
  order_id   text not null,
  created_at timestamptz not null default now(),
  primary key (uid, exam)
);
alter table trials enable row level security;
alter table payments enable row level security;
alter table entitlements enable row level security;

-- Live exam timeline (dates, status, notices): one row per exam, the whole content/live/<exam>.json as `doc`. Reference data like `papers`, so public
-- read and nothing to unlock. Filled by tools/publish_exam_live.py; the site falls back to the copy shipped with the last deploy if this is unreachable.
create table if not exists exam_live (
  exam       text primary key,                 -- same id as content/exams/<id>.json
  doc        jsonb not null,
  updated_at timestamptz not null default now()
);
alter table exam_live enable row level security;
drop policy if exists "public read" on exam_live;
create policy "public read" on exam_live for select using (true);
