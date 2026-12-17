# Content database (Legacy Supabase — Migrated to Turso on 2026-12-16)

> [!NOTE]
> **Prep Vault migrated off Supabase Postgres to Turso (libSQL) on 2026-12-16.**
> For current setup, publishing, and verification, use **`db/README.md`**, **`db/schema.sql`**, **`tools/publish_db.py`**, and **`tools/publish_exam_live_db.py`**.
> This folder is kept for historical reference and payment architecture docs (`supabase/PAYMENTS_GUIDE.md`).

Git (`content/*.json`, `tools/build_all.py`) stays the source of truth. `tools/publish_supabase.py` copies it to the serving stores;
the site reads them when built with `VITE_CONTENT_SOURCE=supabase`. User data stays on Firebase, untouched.

## One-time setup
1. **Supabase**: new project, region `ap-south-1` (Mumbai). SQL editor: run `supabase/schema.sql`.
2. **AWS**: private S3 bucket in `ap-south-1`, a CloudFront distribution in front of it (Origin Access Control; gives a free
   `https://dxxxx.cloudfront.net` address, no domain needed), and an IAM user allowed only to list/put in that bucket.
3. Repo-root `.env.publish` (git-ignored):
   ```
   SUPABASE_URL=https://<ref>.supabase.co
   SUPABASE_SERVICE_KEY=<service_role key>      # never in the frontend
   SUPABASE_ANON_KEY=<anon key>                 # lets --verify test the public read path
   S3_BUCKET=<bucket>  S3_REGION=ap-south-1
   S3_ACCESS_KEY_ID=...  S3_SECRET_ACCESS_KEY=...
   ```
   `python3 -m venv .venv && .venv/bin/pip install boto3` (only the image upload needs it; then run `.venv/bin/python tools/publish_supabase.py --images`).

## Publish
```
python3 tools/build_all.py
(cd web && npm run content)                        # static shards, used as the reference for --verify
python3 tools/publish_supabase.py --dry-run        # offline: rows must equal the static chapters (0 mismatches)
python3 tools/publish_supabase.py                  # db + images (idempotent; images upload only if new/changed size)
python3 tools/publish_supabase.py --verify         # every chapter/paper read back from Supabase == static build
```
Draft papers (`meta.draft`) are not published, same as the static build.
A publish writes only new/changed questions (`questions.hash`) and deletes removed ones by id. Re-sending every row each time is what doubled the
table: Postgres keeps the old copy of every rewritten row as space the table never gives back (463 MB for ~240 MB of questions).
`seq` (the order) is **stable**: a published row keeps its `seq`, new rows get numbers after the current maximum, and a file edited mid-way is
renumbered on its own. (It used to be the row's position in the whole walk, so one new file early in the sort order changed the hash of every row
after it: 230k of 292k rewritten.) Consequences: a chapter lists files in publish order, not path order; "first 2 free per chapter" stays on the
questions that were published first; `--verify` compares chapters ignoring file order (each paper is still compared in order). Only papers whose
meta changed are re-sent. The publisher refuses to rewrite more than 20,000 *existing* rows (`--allow-big-update` to override) and, after any
write, prints `VACUUM (ANALYZE) questions;` for the SQL editor: plain VACUUM makes dead copies reusable, so repeated publishes do not grow the table.

## Getting back under the Free plan's 500 MB (one-time)
1. SQL editor: `alter table questions add column if not exists hash text;` (nullable, so no table rewrite).
2. `python3 tools/publish_supabase.py --db`: one last full rewrite (every hash is still empty). It also drops review bookkeeping the site never reads.
3. SQL editor: `vacuum full questions;` rewrites the table compactly and rebuilds its indexes (about a minute; chapter loads wait meanwhile).
   If it fails for lack of disk, run `truncate questions;` and then step 2 again instead: the site shows no questions until that publish ends (a few minutes).
4. Check: `select pg_size_pretty(pg_database_size(current_database()));` should be around 300 MB. Later publishes keep it there.

## Live exam dates (no deploy)
`content/live/<exam>.json` (current cycle's dates, status, notices; format in `content/exams/SCHEMA.md`) goes to the `exam_live` table, which the site reads
at runtime and merges over the exam file's own timeline. One-time: re-run `schema.sql` (adds the table, safe to paste whole). Then, after any change:
```
python3 tools/exams_validate.py                    # also part of build_all.py
python3 tools/publish_exam_live.py --dry-run
python3 tools/publish_exam_live.py                 # upsert one row per file, delete rows whose file is gone
python3 tools/publish_exam_live.py --verify        # rows == files (uses SUPABASE_ANON_KEY if set, i.e. what visitors get)
```
Agents prepare the change and open the PR; you merge and run the publisher. If Supabase is down the site shows the copy shipped with the last deploy.

## Paywall rollout (payments + locked content), order matters
Full walkthrough with the reasoning: `supabase/PAYMENTS_GUIDE.md`. Short version, on a project that already serves the old site:
1. Run `schema.sql` (adds `free`/`free_mock`, the `questions_public` view, `content_for`, and the payment tables; the old site keeps
   working, it is safe to paste whole).
2. `python3 tools/publish_supabase.py --dry-run`, then `--db` (fills the free flags; needs the new columns, so step 1 first).
3. Set the Worker variables/secrets, deploy, test payments in Razorpay test mode.
4. **Last:** run `supabase/lock_questions.sql`, then `python3 tools/publish_supabase.py --verify`. Doing 4 earlier blanks
   the previously deployed site, which reads `questions` directly. Rolling back = `create policy "public read" on questions for select using (true);`.

## Test series: fetch questions by id (one-time migration)
The Test series tab loads a test's exact questions with `/api/content?ids=a,b,c` (up to 200). Re-run `schema.sql` in the SQL editor first (it drops the old
`content_for` and creates one with a `p_ids` argument; safe to paste whole), **then** deploy the Worker. Order matters only in that direction: the old Worker
keeps working against the new function, but the new Worker needs the new function for `?ids=`.

## Fast chapter loading (one-time migration, 273k+ questions)
A chapter used to download whole (`limit 1000 offset N`, full questions, 17 round trips for the biggest one). Now a list opens with its first 50 questions
and reads the rest a page at a time:
- **keyset paging**: `where seq > :last_seq order by seq limit 50` (the cost stays flat on page 400; `offset` made the database walk every earlier row);
- **server-side filters**: subtopic (read from the doc through the chapter index; `optional_subtopic_index.sql` adds a dedicated index when there is room), the exams being practised, pyq/bank;
- **list rows**: `questions_public_list` / `p_slim` drop the written solution and scrape bookkeeping (the page fetches the full question when it opens it);
- **edge cache**: `/api/public-content` serves guests' pages (identical for everyone) from Cloudflare's cache for 5 minutes.

Order: (1) run `schema.sql` in the SQL editor. It rewrites no table and adds no data (safe near the Free plan's 0.5 GB). It drops the old `content_for` and creates one with extra arguments; the old Worker and site keep working against it. (2) Merge, so the Worker and site
deploy. (3) Time it with `tools/bench_content.py` (public key only; run it once *before* step 1 for the "old" numbers).

If the database still feels slow after this, check **Reports -> CPU** in Supabase: on a micro/nano instance holding 273k rows of large JSON, a pinned CPU
makes every query slow whatever the indexes. Upgrading the compute size (Small or Medium) is the fastest fix and needs no code.

## Switch the site over
Set in the Cloudflare build environment: `VITE_CONTENT_SOURCE=supabase`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
(the anon key is public by design; after the LOCK step it can read only the `questions_public` view, where locked questions are stubs),
`VITE_IMG_BASE=https://dxxxx.cloudfront.net`. The build then ships
only `index.json`, the taxonomy and exam info (~60 files) instead of ~20k. Unset the variable to go back to static files.

## Keep-alive
Supabase free projects pause after ~7 days without traffic. `.github/workflows/supabase-keepalive.yml` pings weekly;
add repo secrets `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
