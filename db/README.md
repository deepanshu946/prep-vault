# Content & Transactional Database (Turso / libSQL) + Images (AWS S3 + CloudFront)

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
   ```
   Keep existing `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, and AWS S3 variables in `.env.publish` during the migration so `tools/migrate_supabase_state.py` can sync live trials/payments/entitlements from Supabase.

## Cloudflare Worker Secrets (when deploying the Worker)

Set in Cloudflare Dashboard (Worker → Settings → Variables and Secrets) or via `wrangler secret put`:
- `TURSO_DATABASE_URL` (use `https://...`)
- `TURSO_AUTH_TOKEN`
