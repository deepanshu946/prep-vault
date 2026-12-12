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
-- (Subtopic filtering reads doc->>'subtopic' through the chapter index above. A dedicated index is optional: supabase/optional_subtopic_index.sql.
-- There is deliberately no new column: adding one rewrites the whole table, which needs free space the Free plan does not have.)

-- Free preview, computed at publish time by tools/publish_supabase.py (free_flags); keep it in step with web/src/lib/paywall.ts.
--   free      : one of the first FREE_QUESTIONS_PER_CHAPTER questions of its chapter for some exam -> readable by everyone, minus its written solution
--   free_mock : belongs to one of the FREE_MOCKS_PER_EXAM oldest papers of its exam -> readable by everyone in full (a free mock shows solutions)
alter table questions add column if not exists free      boolean not null default false;
alter table questions add column if not exists free_mock boolean not null default false;
-- md5 of the published row (tools/publish_supabase.py): a publish rewrites only rows whose hash changed. Nullable, no default, so adding it does not rewrite the table.
alter table questions add column if not exists hash text;

-- papers: metadata only, public. questions: NOT readable with the public key at all; the public goes through the view below.
alter table papers enable row level security;
alter table questions enable row level security;
-- Supabase hands the public roles every privilege on every new table; row-level security is then the only thing between a visitor and the answers.
-- The public views below run with their owner's rights and the Worker uses the service role, so neither needs the public roles on the table at all:
-- take the privilege away too, so one stray policy can never open it.
revoke all on questions from anon, authenticated;
drop policy if exists "public read" on papers;
-- NOTE: there is deliberately no policy on `questions`, so a fresh install has it closed. On a project that already served the old site
-- (which read `questions` directly) the old "public read" policy is still there after running this file; supabase/lock_questions.sql
-- removes it, and must be run LAST (see "Paywall rollout" in supabase/README.md) or the old site goes blank.
create policy "public read" on papers for select using (true);

-- What a viewer who has not unlocked a question gets instead of it: just enough to draw a locked row (id, type, number, tags). No stem, options, answer or solution.
create or replace function public_doc(doc jsonb, free boolean, free_mock boolean) returns jsonb language sql immutable set search_path = public as $$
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

-- What a LIST row needs and nothing more: no written solution (fetched when the student opens the question), none of the review/scrape bookkeeping,
-- no empty image list. About 40% fewer bytes per question. Same lock rules as questions_public (it wraps public_doc).
create or replace function list_doc(doc jsonb) returns jsonb language sql immutable set search_path = public as $$
  select (case when d->'images' = '[]'::jsonb then d - 'images' else d end) || '{"slim": true}'::jsonb  -- slim: the client fetches the full question (with its solution) when it is opened
  from (select doc - 'solution' - 'source_label' - 'auto_tag' - 'tag_margin' - 'tag_signal' - 'blind_check' - 'reviewed' - 'verification' as d) s
$$;
create or replace view questions_public_list as
  select id, file, seq, subject, chapter, exams, live, doc->>'subtopic' as subtopic, list_doc(public_doc(doc, free, free_mock)) as doc from questions;
grant select on questions_public_list to anon;

-- Signed-in viewers: the Worker calls this with the service-role key (web/worker/index.ts, /api/content and /api/public-content). `everything` = trial
-- or admin; otherwise the exams they bought (`owned`) come back in full and the rest as stubs. One page of ONE of four shapes: a paper file, one
-- question id, a list of question ids (Test series), or one live chapter (subject + chapter). A chapter is read by keyset, not offset: `p_after` is the
-- last seq already received, so page 400 costs the same as page 1 (offset makes the database walk and throw away every earlier row). It can be narrowed
-- by subtopics, by exams (the exams the student is practising) and by kind ('pyq' | 'bank'), and `p_slim` drops what a list row does not show (list_doc).
-- Returns a single jsonb array [{"doc": ..., "seq": n}, ...] in seq order (seq is the cursor for the next page).
-- It returns jsonb, not a table, on purpose: PostgREST cannot filter/sort the output of a table-returning function here
-- ("column record.seq does not exist", which made every signed-in content request a 500), and there is nothing left to filter.
drop function if exists questions_for(text[], boolean);  -- the first, broken version
drop function if exists content_for(text[], boolean, text, text, text, text, int);  -- before p_ids
drop function if exists content_for(text[], boolean, text, text, text, text, int, text[]);  -- before keyset paging (a second overload would make every call ambiguous)
-- One arm per request shape, each with its OWN order/limit and a leading `p_x is not null` that makes an unused arm a no-op. (A single WHERE with the four
-- shapes OR-ed together cannot use an index in seq order and stop early, so every page would scan the whole chapter.) In the chapter arm the cursor is
-- `seq > coalesce(p_after, -1)`, a plain range on the third column of questions_chapter, so the database jumps straight to it and reads `p_limit` rows.
create or replace function content_for(
  owned text[], everything boolean,
  p_file text default null, p_subject text default null, p_chapter text default null, p_id text default null,
  p_offset int default 0, p_ids text[] default null,
  p_after int default null, p_limit int default 1000, p_subtopics text[] default null, p_exams text[] default null, p_kind text default null, p_slim boolean default false)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('doc', case when p_slim then list_doc(x.d) else x.d end, 'seq', x.seq) order by x.seq), '[]'::jsonb)
  from (
    select q.seq, case when everything or q.exams && owned then q.doc else public_doc(q.doc, q.free, q.free_mock) end as d
    from (
      (select seq, doc, exams, free, free_mock from questions where p_file is not null and file = p_file
        order by seq limit least(greatest(p_limit, 1), 1000) offset p_offset)
      union all
      (select seq, doc, exams, free, free_mock from questions where p_id is not null and id = p_id
        order by seq limit least(greatest(p_limit, 1), 1000) offset p_offset)
      union all
      (select seq, doc, exams, free, free_mock from questions where p_ids is not null and id = any(p_ids)
        order by seq limit least(greatest(p_limit, 1), 1000) offset p_offset)
      union all
      (select seq, doc, exams, free, free_mock from questions
        where p_subject is not null and p_chapter is not null and live and subject = p_subject and chapter = p_chapter
          and seq > coalesce(p_after, -1)
          and (p_subtopics is null or doc->>'subtopic' = any(p_subtopics))
          and (p_exams is null or exams && p_exams)
          and (p_kind is null or (file like 'pyq/%') = (p_kind = 'pyq'))
        order by seq limit least(greatest(p_limit, 1), 1000) offset p_offset)
    ) q
  ) x
$$;
revoke execute on function content_for(text[], boolean, text, text, text, text, int, text[], int, int, text[], text[], text, boolean) from public, anon, authenticated;
grant execute on function content_for(text[], boolean, text, text, text, text, int, text[], int, int, text[], text[], text, boolean) to service_role;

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
revoke all on trials, payments, entitlements from anon, authenticated; -- only the Worker (service role) touches these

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

-- ---------------------------------------------------------------------------------------------------------------
-- Cookieless aggregate campaign visit counts (written and read only by the Worker, web/worker/index.ts).
-- Zero PII, zero cookies, zero user IDs: only daily aggregate counts by UTM tag and landing path.
create table if not exists utm_daily (
  day          date   not null default current_date,
  utm_source   text   not null default '',
  utm_medium   text   not null default '',
  utm_campaign text   not null default '',
  utm_content  text   not null default '',
  landing_path text   not null default '/',
  hits         bigint not null default 1,
  primary key (day, utm_source, utm_medium, utm_campaign, utm_content, landing_path)
);
alter table utm_daily enable row level security;
revoke all on utm_daily from anon, authenticated;

create or replace function record_utm_hit(
  p_source text,
  p_medium text default '',
  p_campaign text default '',
  p_content text default '',
  p_path text default '/'
) returns void language sql security definer set search_path = public as $$
  insert into utm_daily (day, utm_source, utm_medium, utm_campaign, utm_content, landing_path, hits)
  values (current_date, coalesce(p_source, ''), coalesce(p_medium, ''), coalesce(p_campaign, ''), coalesce(p_content, ''), coalesce(p_path, '/'), 1)
  on conflict (day, utm_source, utm_medium, utm_campaign, utm_content, landing_path)
  do update set hits = utm_daily.hits + 1;
$$;
revoke execute on function record_utm_hit(text, text, text, text, text) from public, anon, authenticated;
grant execute on function record_utm_hit(text, text, text, text, text) to service_role;
