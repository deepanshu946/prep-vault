# Content database (Supabase) + images (Cloudflare R2)

Git (`content/*.json`, `tools/build_all.py`) stays the source of truth. `tools/publish_supabase.py` copies it to the serving stores;
the site reads them when built with `VITE_CONTENT_SOURCE=supabase`. User data stays on Firebase, untouched.

## One-time setup
1. **Supabase**: new project, region `ap-south-1` (Mumbai). SQL editor: run `supabase/schema.sql`.
2. **Cloudflare R2**: create bucket `qb-img`, add your domain to Cloudflare, connect `img.<domain>` as the bucket's custom domain
   (the free `r2.dev` URL is throttled: fine for a test, not for production). Create an R2 API token (Object Read & Write).
3. Repo-root `.env.publish` (git-ignored):
   ```
   SUPABASE_URL=https://<ref>.supabase.co
   SUPABASE_SERVICE_KEY=<service_role key>      # never in the frontend
   SUPABASE_ANON_KEY=<anon key>                 # lets --verify test the public read path
   R2_ENDPOINT=https://<account>.r2.cloudflarestorage.com
   R2_ACCESS_KEY_ID=...  R2_SECRET_ACCESS_KEY=...  R2_BUCKET=qb-img
   ```
   `pip install boto3` (only the image upload needs it).

## Publish
```
python3 tools/build_all.py
(cd web && npm run content)                        # static shards, used as the reference for --verify
python3 tools/publish_supabase.py --dry-run        # offline: rows must equal the static chapters (0 mismatches)
python3 tools/publish_supabase.py                  # db + images (idempotent; images upload only if new/changed size)
python3 tools/publish_supabase.py --verify         # every chapter/paper read back from Supabase == static build
```
Draft papers (`meta.draft`) are not published, same as the static build.

## Switch the site over
Set in the Cloudflare build environment: `VITE_CONTENT_SOURCE=supabase`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
(the anon key is public by design; RLS is read-only), `VITE_IMG_BASE=https://img.<domain>`. The build then ships
only `index.json`, the taxonomy and exam info (~60 files) instead of ~20k. Unset the variable to go back to static files.

## Keep-alive
Supabase free projects pause after ~7 days without traffic. `.github/workflows/supabase-keepalive.yml` pings weekly;
add repo secrets `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
