# Prep Vault — web app

Vite + React + TypeScript SPA for the free competitive-exam question bank (see `content/taxonomy.json` for the current exams).
Content comes from `../content` (read-only); per-user progress goes to Firebase, or to `localStorage` in local mode.

## Run locally

```bash
cd web
npm install
npm run dev      # copies ../content to public/content, builds the index, starts Vite
npm test         # scoring tests (vitest)
npm run build    # typecheck + production build into dist/
```

`predev`/`prebuild` run `scripts/build-content.mjs`. It copies `../content` into `public/content` and writes
`public/content/index.json`: the taxonomy, every paper under `pyq/`, every file under `bank/`, and question counts per exam/chapter/subtopic.
It also writes `public/content/chapters/<subject>/<chapter>.json` (one file per chapter, loaded by the Practice page).
New papers or bank files are picked up automatically.

Content is built from `tools/`: run `python3 tools/build_all.py` from the repository root after any change. It runs every builder
listed in `content/sources.json`, applies `content/corrections.json` and `content/reviews.json`, validates, and writes the review queue.
Never edit `content/pyq|bank/*.json` by hand; the next build overwrites it.

**Review queue (dev only):** with `npm run dev` running, open <http://localhost:5173/admin/review> to approve, correct, drop or
fix the text of flagged/unverified questions. Decisions go to `content/reviews.json` / `corrections.json`, and the content is rebuilt.
The page and its endpoint don't exist in `npm run build`. While `npm run dev` is running, run `npm run content` to refresh content.

Without Firebase settings the app runs in **local mode**: you are signed in as a local user and progress is saved in this browser only.

## Enable accounts (Firebase, free Spark plan)

1. Go to <https://console.firebase.google.com>, click **Add project**, and give it a name (Analytics can stay off).
2. **Build → Authentication → Get started.** Under *Sign-in method*, enable **Google** and **Email/Password**.
   Under *Settings → Authorized domains*, add your deployed domain (e.g. `prep-vault.<subdomain>.workers.dev`) and any custom domain.
3. **Build → Firestore Database → Create database** (production mode, a region near your users, e.g. `asia-south1`).
   Open the **Rules** tab, paste the contents of `web/firestore.rules`, and click **Publish**.
4. **Project settings → General → Your apps → Web (</>)** to register a web app. Copy the config values.
5. Copy `.env.example` to `.env` and fill in the `VITE_FIREBASE_*` values. Restart `npm run dev`.

Firestore layout: `users/{uid}` (profile + `stats` totals per subtopic and active days), `users/{uid}/months/{YYYY-MM}`
(that month's attempts as compact strings), `users/{uid}/bookmarks/{qid}`, `users/{uid}/mocks/{sessionId}`, plus `reports/*`
(error reports, write-only from the client). Answers are buffered and written in one batch every 10 answers, 30 s, when the tab
is hidden, and on sign-out; running mocks save at most every 20 s plus on start, section change and submit.
A login costs about 1 + (months with activity) + bookmarks + mocks reads.
All storage code is in `src/lib/data.ts`. To use another backend, write a new object with the same `Backend` interface there.

## Deploy on Cloudflare (free)

Deployed as a **Workers** static site (`web/wrangler.jsonc`). Cloudflare Pages also works — see the note at the end.

1. Push the repository to GitHub or GitLab.
2. Cloudflare dashboard → **Workers & Pages → Create → Workers → Import a repository**, pick the repo.
3. Build settings: **Path** `/web`, **build command** `npm run build`, **deploy command** `npx wrangler deploy`.
   Leave *Protect with Cloudflare Access* off, or visitors hit a login wall.
4. Under **Variables**, add `FIREBASE_PROJECT_ID`, `RAZORPAY_KEY_ID`, and the six `VITE_FIREBASE_*` values (Vite inlines `VITE_*` at build time, so a change needs a new build, not just a restart). Under **Secrets**, add `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` (see `../db/README.md`; for local `npx wrangler dev`, copy `web/.dev.vars.example` to `web/.dev.vars`).
5. Deploy, then add the deployed host (`<name>.<subdomain>.workers.dev` and any custom domain) to
   Firebase → Authentication → Settings → **Authorized domains**, or Google sign-in fails there.

Routing and caching come from two files: `wrangler.jsonc` sets `not_found_handling: single-page-application`
so deep links like `/practice/bio/genetics` survive a reload, and `public/_headers` caches hashed `/assets/*`
for a year while keeping `/content/*` and `index.html` revalidating.

**Using Pages instead?** Root directory `web`, build command `npm run build`, output `dist`, same variables —
and re-add `web/public/_redirects` containing `/* /index.html 200`, which Pages needs for deep links.
(That file is absent here because Workers rejects the rule as an infinite loop.)

The build reads `../content`, so the whole repository (not just `web/`) must be in the connected repo.
