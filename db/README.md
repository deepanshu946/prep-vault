# Content & Transactional Database (Turso / libSQL) + Images (AWS S3 + CloudFront)

> Migrated from Supabase Postgres to **Turso (`aws-ap-south-1` Mumbai, 5 GB free tier)** on 2026-12-16.

Git (`content/*.json`, `tools/build_all.py`) stays the source of truth for questions, papers, and live exam timelines.
User data (auth, attempts, bookmarks, mocks, notes, reports) stays on Firebase Firestore, untouched.

## One-Time Turso Setup (Mumbai `aws-ap-south-1`)

1. **Install the Turso CLI** (macOS):
   ```bash
   brew install tursodatabase/tap/turso
   ```
2. **Sign in**:
   ```bash
   turso auth login
   ```
3. **Create a database group in Mumbai (`aws-ap-south-1`) and the database**:
   ```bash
   turso group create --location aws-ap-south-1 prepvault-in
   turso db create --group prepvault-in prepvault
   ```
4. **Apply the schema** (`db/schema.sql`):
   ```bash
   turso db shell prepvault < db/schema.sql
   ```
5. **Get the HTTPS URL and create an auth token**:
   ```bash
   turso db show prepvault --url          # copy the libsql://... host, use https://... in .env.publish / Worker secrets
   turso db tokens create prepvault
   ```
6. **Add to repo-root `.env.publish`** (git-ignored — never commit or print):
   ```dotenv
   TURSO_DATABASE_URL=https://<your-db>-<your-org>.turso.io
   TURSO_AUTH_TOKEN=<your-token>
   S3_BUCKET=<bucket>  S3_REGION=ap-south-1
   S3_ACCESS_KEY_ID=...  S3_SECRET_ACCESS_KEY=...
   ```

## Publish Content (`tools/publish_db.py`)

```bash
python3 tools/build_all.py
(cd web && npm run content)                  # static shards, used as the reference for --dry-run
python3 tools/publish_db.py --dry-run        # offline: rows must equal the static chapters (0 mismatches)
python3 tools/publish_db.py                  # db + images (idempotent; only changed rows/images written)
python3 tools/publish_db.py --verify         # every paper & question read back from Turso == local build
```

- **Hot/cold split**: `questions` stores compact `list_doc` (without `solution`), while `question_solutions` stores zlib-compressed `solution` blobs (~430 MB → ~186 MB). Chapter list queries (`slim=1`) never touch `question_solutions`.
- **Covering index table**: `question_exams` (`WITHOUT ROWID`, keyed by `(exam, subject, chapter, seq, question_id)`) gives `O(log N)` keyset pagination when filtering a chapter by exam.
- **Incremental upserts**: Every question stores an MD5 `hash` and stable `seq`. Only new/changed rows are written in batched Hrana v2 HTTP transactions (200 rows/tx). There is no Postgres MVCC/VACUUM bloat.

## Publish Live Exam Overlays (`tools/publish_exam_live_db.py`)

```bash
python3 tools/publish_exam_live_db.py --dry-run
python3 tools/publish_exam_live_db.py --db
python3 tools/publish_exam_live_db.py --verify
```

## Backup Transactional State & Benchmark Latency

- **Export live `trials`, `payments`, `entitlements`, `utm_daily` to JSON**:
  ```bash
  python3 tools/migrate_supabase_state.py --backup state_backup.json
  ```
- **Benchmark Turso query latency**:
  ```bash
  python3 tools/bench_turso.py
  ```

## Architecture & Edge Caching

- **Zero DB keys in the browser**: All database queries go through the Cloudflare Worker (`web/worker/index.ts` + `web/worker/db.ts`).
- **Edge-cached public routes**:
  - `GET /api/papers` (Edge Cache TTL: 1 hour)
  - `GET /api/exam-live` (Edge Cache TTL: 5 minutes)
  - `GET /api/public-content` (Edge Cache TTL: 5 minutes)
- **Single-round-trip signed-in route**: `GET /api/content` batches `[trials, entitlements, questions]` in **one** Turso Hrana `/v2/pipeline` HTTP call and applies `publicDoc` paywall masking in the Worker.

## Cloudflare Worker Secrets

Set in Cloudflare Dashboard (Worker → Settings → Variables and Secrets) or via `wrangler secret put`:
- `TURSO_DATABASE_URL` (use `https://...`)
- `TURSO_AUTH_TOKEN`
