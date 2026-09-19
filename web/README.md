# Question Bank — web app

Vite + React + TypeScript SPA for the free biology entrance-exam question bank (TIFR GS Biology, GATE XL, IIT JAM BT, GAT-B).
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
New papers or bank files are picked up automatically. While `npm run dev` is running, run `npm run content` to refresh content.

Without Firebase settings the app runs in **local mode**: you are signed in as a local user and progress is saved in this browser only.

## Enable accounts (Firebase, free Spark plan)

1. Go to <https://console.firebase.google.com>, click **Add project**, and give it a name (Analytics can stay off).
2. **Build → Authentication → Get started.** Under *Sign-in method*, enable **Google** and **Email/Password**.
   Under *Settings → Authorized domains*, add your Cloudflare Pages domain (e.g. `your-project.pages.dev`) and any custom domain.
3. **Build → Firestore Database → Create database** (production mode, a region near your users, e.g. `asia-south1`).
   Open the **Rules** tab, paste the contents of `web/firestore.rules`, and click **Publish**.
4. **Project settings → General → Your apps → Web (</>)** to register a web app. Copy the config values.
5. Copy `.env.example` to `.env` and fill in the `VITE_FIREBASE_*` values. Restart `npm run dev`.

Firestore layout: `users/{uid}` (profile: name, target exams), `users/{uid}/attempts/*`, `users/{uid}/bookmarks/{qid}`,
`users/{uid}/mocks/{sessionId}`, plus `reports/*` (error reports, write-only from the client).
All storage code is in `src/lib/data.ts`. To use another backend, write a new object with the same `Backend` interface there.

## Deploy on Cloudflare Pages (free)

1. Push the repository to GitHub or GitLab.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repository.
3. Build settings: framework preset **None**, **root directory** `web`, **build command** `npm run build`, **build output directory** `dist`.
4. Under **Environment variables**, add the six `VITE_FIREBASE_*` values (and `NODE_VERSION` = `22` or newer).
5. Deploy. `public/_redirects` (`/* /index.html 200`) makes deep links like `/practice/bio/genetics` work.

The build reads `../content`, so the whole repository (not just `web/`) must be in the connected repo.
