# Paywall Phase 2: backend enforcement — handoff

> **Status (2026-09-30): built on branch `worktree-paywall-trial-signin`; how it works and how to roll it out is in `supabase/PAYMENTS_GUIDE.md`.**
> This file is the original design and is kept for the reasoning. Where it differs from what shipped, the guide wins:
> the proxy is a **Cloudflare Workers** entry (`web/worker/index.ts`, production is Workers not Pages, so no `functions/` dir);
> entitlements/trials/payments live in **Supabase** tables (not Firestore; no service account needed, the Worker only verifies Firebase tokens);
> locked rows reach the browser as **stubs** (a public view + `questions_for`), so the practice list can still draw locked rows;
> the `free` rule has two flags (`free`, `free_mock`) and matches `paywall.ts` exactly per exam (not "first exam wins").
> The payment gateway (Razorpay) and a 7-day trial for verified new accounts are included.

Phase 1 (UI/UX redesign + a client-side paywall skin, PR #42, merged into `main`) is done. This
covers Phase 2: making the gating real, so unowned content actually stops reaching the browser
instead of just being hidden by React.

## Where things stand today (read this before changing anything)

**Phase 1 built a complete, working paywall *experience* with no real enforcement behind it.**
Every piece a real backend needs to plug into already exists and already works — entitlements
persist, the free-preview rule is implemented, the buy flow writes real state, every locked-content
surface in the UI already knows how to redirect to an unlock page. The only thing missing is that
today it's all client-side JavaScript deciding what to *show*, while the actual data for gated
content is still fetched in full from Supabase with the public anon key — so a determined user
opening devtools can already see everything, paid or not. That's the entire Phase 2 job: move the
decision from "hide it in the browser" to "never send it to the browser."

### What's already built and should NOT be redesigned

- **Entitlements** — `Profile.entitlements: string[]` (`web/src/lib/types.ts:84`), a list of exam
  ids the user owns. Persists through the *exact same path* `targets` already used
  (`state.tsx`'s `buyExam()`, `web/src/state.tsx:71-76`, calls `be.saveProfile`) — for a real
  Firebase account that's the `users/{uid}` Firestore doc, for a guest it's `localStorage`. A real
  payment webhook just needs to call this same write (or `saveProfile` directly) once it exists.
  Read via `useOwnedExams()` (`web/src/state.tsx:105-108`).
- **Dummy buy flow** — `ExamUnlock` page (`web/src/pages/Exams.tsx`, route `/exams/:id/unlock`)
  calls `buyExam(id)` (line 293) then redirects to `/practice/:id` with a success banner. Swapping
  in a real payment gateway means putting a real checkout step in front of that `buyExam(id)` call
  (or, better, only granting the entitlement after the webhook confirms payment — see "Where the
  real gateway plugs in" below).
- **Free-preview rule** — `web/src/lib/paywall.ts`, computed entirely client-side right now:
  - `FREE_MOCKS_PER_EXAM = 2` — oldest 2 past-paper mocks per exam (by `paper.date`, falling back
    to `year`) are fully playable free. `freeMockFiles()` / `isMockUnlocked()`.
  - `FREE_QUESTIONS_PER_CHAPTER = 2` — first 2 questions per chapter per exam (in existing `seq`
    load order, pyq or bank alike) are free. `freeQuestionIds()` / `isQuestionUnlocked()`.
  - `UNLOCK_PRICE_INR = 499` — placeholder, same for every exam. No real pricing decision has been
    made; this needs a real value (possibly per-exam) before launch.
  - **This exact rule must be re-implemented server-side, and it must agree with the client.** See
    "The one real design decision left" below.
- **Every locked-content surface already exists and already points at the right place:**
  - `Practice.tsx` (`web/src/pages/Practice.tsx`) — a locked question row in the list routes to
    `/exams/:id/unlock` on click (line 365); the currently-open question, if locked, renders
    `<LockedTeaser>` (`web/src/components/ui.tsx`) instead of the real `<Question>`; a
    free-but-not-owned question renders `<Question solutionLocked={...}>` (line 395), which hides
    the written explanation only (not the correctness feedback) — see `Question.tsx`'s
    `solutionLocked` prop.
  - `Mocks.tsx` (`MockCard`, `web/src/pages/Mocks.tsx:104`) shows a locked badge + "Unlock to
    start" instead of "Start mock" for a paper that's neither owned nor a free mock.
  - `Mock.tsx` (the actual timed-test runner) has a defensive redirect
    (`web/src/pages/Mock.tsx:86`): if a paper isn't unlocked, `<Navigate to="/exams/:id/unlock">` —
    this is what a real backend's 403 needs to trigger too.
  - None of this UI needs to change for Phase 2. It already renders correctly whether
    `isQuestionUnlocked`/`isMockUnlocked` come back true or false — Phase 2 only needs to make sure
    those answers (or their server-side equivalents) are trustworthy.

### The one real design decision left

The client's free-preview functions answer "is this free *for exam X*" per question, and a bank
question can be tagged to more than one exam (`exams text[]` in the `questions` table — a PYQ
question always has exactly one exam from its paper, but a shared bank question can have several).
That means "is this row free" isn't strictly a single yes/no per row — it can depend on which exam
you're asking about.

**Recommendation:** don't try to represent this precisely in Postgres. Use two tiers of
enforcement:
1. **RLS (for the public anon key, unauthenticated fast path):** add a `free boolean` column,
   computed simply — "free if free for the *first* exam in its `exams` array." This is a
   deliberate simplification (a multi-tagged bank question might be visible slightly more
   generously than the exact per-exam rule would allow) — acceptable, since it only affects
   anonymous/no-context requests, never an actual entitlement check.
2. **The proxy function (for anything gated, see below):** re-run the *exact* logic from
   `web/src/lib/paywall.ts` (`freeMockFiles`/`freeQuestionIds`), ported to the function's runtime,
   against the real requesting exam context. This is exactly correct, no simplification, because
   the function has full data access (service-role key) and per-request context.

## Architecture (already agreed, don't relitigate)

The frontend (`web/src/lib/content.ts`) talks to Supabase's PostgREST API directly from the
browser with a public anon key (`rows()`, `loadFile()`, `loadChapter()`). Supabase has no concept
of the logged-in user — auth is entirely Firebase, a separate system. So per-user gating can't be
plain Postgres RLS keyed on `auth.uid()`.

**Decision:** a proxy function, not custom Supabase JWTs (this was discussed and chosen
deliberately for lower complexity — see the conversation this plan came out of if you want the
full reasoning). Free rows stay directly fetchable with the anon key; RLS blocks the anon key from
non-free rows entirely; a new Cloudflare Pages Function is the *only* thing that can read gated
rows, using the Supabase **service-role key** (secret, server-side only, never `VITE_`-prefixed).
The frontend calls it for gated content, presenting the user's Firebase ID token; it verifies the
token, checks Firestore for entitlement (`users/{uid}.profile.entitlements`, already there), and
only then fetches and returns the content.

## Build order

1. **Schema + publish-time `free` flag**
   - `supabase/schema.sql`: add `free boolean not null default false` to `questions`. Split the
     `"public read"` policy so anon only matches `free = true`. `papers` (metadata only, no
     answers) probably stays fully public — no change needed there.
   - `tools/publish_supabase.py`: compute `free` at publish time using the simplified
     first-exam-wins rule above, mirroring `FREE_MOCKS_PER_EXAM`/`FREE_QUESTIONS_PER_CHAPTER` from
     `web/src/lib/paywall.ts` exactly (same numbers, same "oldest by date" / "first K by seq"
     logic) — **keep these two implementations in sync by hand**, there's no shared source between
     the Python publish script and the TypeScript frontend today.
   - Verify: `tools/publish_supabase.py --dry-run` shows the expected split for one exam; after a
     real `--db` publish, `curl` the Supabase REST endpoint with the anon key for a known non-free
     question id and confirm it returns nothing. That `curl` check is the actual security boundary
     — test it for real.

2. **The proxy function** (new: `functions/api/content.ts` or similar, Cloudflare Pages Function)
   - Verify the caller's Firebase ID token (RS256 against Google's public JWKS — use the `jose`
     library, don't hand-roll JWT/RSA verification; it's Workers-compatible).
   - Read `users/{uid}.profile.entitlements` from Firestore via its REST API, authenticated as a
     service account (also via `jose` for the service-account JWT assertion / OAuth token
     exchange).
   - Recompute free-preview eligibility for the specific request (port `freeMockFiles`/
     `freeQuestionIds`/`isMockUnlocked`/`isQuestionUnlocked` from `web/src/lib/paywall.ts` — same
     logic, same constants).
   - If entitled (owned or free-preview) fetch from Supabase with the service-role key and return
     it; otherwise return a locked marker, no question content.
   - New secrets (Cloudflare Pages env vars, never `VITE_`-prefixed): `SUPABASE_SERVICE_ROLE_KEY`,
     a Firebase service-account key.
   - Verify: call the function directly (`wrangler pages dev` locally) for a known gated question
     with (a) no token → locked, (b) a token with no entitlement and outside free-preview → locked,
     (c) a token with an entitlement (write one by hand via `buyExam` in a test session, or
     directly in Firestore) → full content returned, (d) no token but a free-preview question →
     content returned (this path can also just hit Supabase directly via the anon key + RLS, no
     need to go through the proxy — see next step).

3. **Frontend wiring** (`web/src/lib/content.ts`)
   - `loadFile`/`loadChapter` keep fetching directly from Supabase for rows the anon key can see
     (`free = true` rows already work today, no change). For anything the current viewer doesn't
     already know is free/owned, route through the proxy instead, merging results.
   - The existing `web/src/lib/paywall.ts` client-side functions **stay** — they're now the
     "optimistic" prediction for instant UI (avoids a locked→unlocked flash while a network request
     is in flight), while the proxy/RLS is the actual ground truth. No UI component needs to change
     for this; they already just check `isUnlocked`-style booleans.
   - Regression check: with real enforcement live, confirm nothing in the currently-open PR's UI
     assumed it could always see full data locally (it shouldn't — everything already branches on
     `isQuestionUnlocked`/`isMockUnlocked`/`isMockUnlocked` results, not on raw fetched data).

## Where the real payment gateway plugs in

Not part of this handoff's scope, but so it's not a surprise: the cleanest integration point is a
webhook from the payment provider that, on confirmed payment, calls the same write `buyExam()`
already does (`saveProfile` with the exam added to `entitlements`) — server-side, using the
Supabase/Firebase admin credentials, not the client-side `buyExam()` function (which is a dummy
specifically because there's no payment confirmation behind it yet). `ExamUnlock`'s "Buy now"
button then becomes "start checkout with the provider" instead of "grant immediately."

## Not in scope even for Phase 2

- The actual payment gateway integration (Razorpay/Stripe/etc.) — separate task, see above.
- An admin UI for managing entitlements — manual Firestore edits are enough for now.
- Protected images (S3/CloudFront signed URLs) — CLAUDE.md flags this as part of "paywall-safe"
  too; same proxy pattern would extend to image URLs, worth a follow-up pass once question-content
  gating is solid.
- Real pricing — `UNLOCK_PRICE_INR` is a flat placeholder; needs an actual decision, possibly
  per-exam.
