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

-- Public read-only; writes need the service-role key (bypasses RLS).
alter table papers enable row level security;
alter table questions enable row level security;
drop policy if exists "public read" on papers;
drop policy if exists "public read" on questions;
create policy "public read" on papers for select using (true);
create policy "public read" on questions for select using (true);
