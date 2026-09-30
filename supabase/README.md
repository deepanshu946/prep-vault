# Content database (Supabase) + images (AWS S3 + CloudFront)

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

## Paywall rollout (payments + locked content), order matters
Full walkthrough with the reasoning: `supabase/PAYMENTS_GUIDE.md`. Short version, on a project that already serves the old site:
1. Run `schema.sql` **without** the line under `-- LOCK:` (adds `free`/`free_mock`, the `questions_public` view, `questions_for`, and the
   payment tables; the old site keeps working).
2. `python3 tools/publish_supabase.py --dry-run`, then `--db` (fills the free flags; needs the new columns, so step 1 first).
3. Set the Worker variables/secrets, deploy, test payments in Razorpay test mode.
4. **Last:** run the `LOCK` line (`drop policy ... on questions`), then `python3 tools/publish_supabase.py --verify`. Doing 4 earlier blanks
   the previously deployed site, which reads `questions` directly. Rolling back = `create policy "public read" on questions for select using (true);`.

## Switch the site over
Set in the Cloudflare build environment: `VITE_CONTENT_SOURCE=supabase`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
(the anon key is public by design; after the LOCK step it can read only the `questions_public` view, where locked questions are stubs),
`VITE_IMG_BASE=https://dxxxx.cloudfront.net`. The build then ships
only `index.json`, the taxonomy and exam info (~60 files) instead of ~20k. Unset the variable to go back to static files.

## Keep-alive
Supabase free projects pause after ~7 days without traffic. `.github/workflows/supabase-keepalive.yml` pings weekly;
add repo secrets `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
