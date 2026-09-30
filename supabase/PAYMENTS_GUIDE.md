# Payments guide: Razorpay + trial + locked content, end to end

Written for learning the whole pipeline, not just copying steps. Part 1 is the ideas, Part 2 is what runs where, Part 3 is your
setup checklist (do it in order), Part 4 is how to test, Part 5 is operating it. Code lives in `web/worker/index.ts` (server),
`web/src/lib/checkout.ts` + `web/src/pages/Exams.tsx` (browser), `supabase/schema.sql` (database), `tools/publish_supabase.py` (publishing).

## Part 1: the ideas

**A paywall is three separate jobs.**

| Job | Who does it | Why not the browser |
|---|---|---|
| Take money | Razorpay | Card data must never touch our code (PCI rules). |
| Decide who paid | Our Worker + Supabase tables | Whatever the browser decides, a user can rewrite in devtools. |
| Withhold content | Supabase (a view + a function) | If answers reach the browser, hiding them in React is cosmetic. |

**Rule of thumb: the browser may *ask*, only the server may *grant*.** The buy button asks the Worker to start a payment; only the
Worker, after proof of payment, writes "this user owns this exam".

**Razorpay vocabulary**
- **Key ID / Key Secret**: a pair. The ID is public (the browser needs it to open checkout). The secret never leaves the Worker.
- **Order**: "I intend to charge ₹499". Created by our server, so the amount can't be tampered with. Has an `order_id`.
- **Payment**: one attempt to pay an order. Has a `payment_id`. An order can have several failed attempts and one success.
- **Checkout**: Razorpay's popup (`checkout.js`). Card/UPI details are typed into *their* window.
- **Signature**: proof a payment is real. Razorpay computes `HMAC-SHA256(order_id + "|" + payment_id, key_secret)`. Nobody without the
  secret can produce a matching value, so when our Worker recomputes it and it matches, the payment is genuine.
- **Capture**: moving the money. With *Automatic* capture (set this!) a successful payment is captured immediately. With manual
  capture it stays "authorized" and can expire and be refunded, even though the user saw success.
- **Webhook**: Razorpay calling *our* server when something happens (`payment.captured`). Signed with a separate **webhook secret**.
- **Test mode vs Live mode**: two separate worlds with separate keys, orders and webhooks. Build everything in test mode; no real money moves.

**Why both `/api/verify` and the webhook?** `/api/verify` is fast: the browser reports success right away and access unlocks in
under a second. But browsers close, phones lose signal, tabs crash. The webhook is Razorpay telling us directly, independent of the
user's browser, so a paid user is never left locked out. Both call the same `grant()` function, which is safe to run twice.

**Why is entitlement data in Supabase and not Firebase?** Firebase is where *user-owned* data lives (their progress; they may write
it). Entitlements are *server-owned* (a user must never write them). The Worker needs the Supabase service-role key anyway to gate
content, so payments/trials/entitlements sit next to it in tables with RLS on and **no policies**, which means the public key can't
see them at all.

## Part 2: what runs where

```
Browser                          Worker (web/worker/index.ts)                 Razorpay        Supabase
-------                          ----------------------------                 --------        --------
Sign in (Firebase) ------------> GET /api/me  (verify Firebase token)
                                   first verified call starts the 7-day trial ------------------> trials
                                 <- { exams, trialEndsAt }
Click Buy -------------------->  POST /api/checkout {exam}
                                   price from server constant, create order ----> Order
                                   save order -------------------------------------------------> payments
                                 <- { orderId, keyId, amount }
Razorpay popup opens, user pays ------------------------------------------------> Payment
popup returns order_id, payment_id, signature
                                 POST /api/verify
                                   recompute HMAC, must match; order must be this user's
                                   grant() ----------------------------------------------------> entitlements
Razorpay servers ------------------------------------------------------------ webhook -->
                                 POST /api/razorpay-webhook
                                   check webhook signature, amount == what we asked
                                   grant() (again: harmless) ----------------------------------> entitlements
Open a chapter / mock ---------> GET /api/content?... (signed in)   or   questions_public view (guest)
                                   Supabase decides per row: full / free-preview / stub
```

**What "locked" means in the database** (`supabase/schema.sql`)
- `questions` table: closed to the public key completely.
- `questions_public` view (guests): free questions in full (minus the written solution), free-mock questions in full, everything else
  a **stub**: id, type, number, tags, and `locked: true`. No stem, options, answer or solution ever leaves the server.
- `content_for(owned, everything, ...)` function (signed-in users, called only by the Worker, returns one page of rows as a single JSON value): trial/admin get everything, buyers get
  their exams in full, the rest are stubs.
- Free preview = first 2 questions of each chapter + the 2 oldest mocks per exam. The rule exists twice (`free_flags` in
  `tools/publish_supabase.py` for the server, `paywall.ts` for instant UI). They were checked identical on the real content. If you
  change a number, change both.

**The trial**: 7 days, every exam, starts on a **verified-email** account's first `/api/me` call (Google accounts are always verified;
email/password users get a verification mail and a banner). Stored in `trials` with `ends_at`; a second call can't restart it.

## Part 3: your setup checklist (in this order)

The order matters: the `LOCK` step closes the questions table to the public key, and the *old* site (still deployed) reads that
table directly, so it would go blank if you did it early.

### 3.1 Razorpay (test mode)
1. Create/login at dashboard.razorpay.com. Make sure the **Test Mode** toggle (top of the dashboard) is ON.
2. **Account & Settings → API Keys → Generate Test Key.** Copy the **Key ID** (`rzp_test_...`) and **Key Secret**. The secret is shown
   once; store it in a password manager. Never paste it into chat, git, or a `VITE_` variable.
3. **Capture setting (optional check):** **Account & Settings → Capture and refund settings** (Payments and refunds section). "Automatic
   capture" is Razorpay's default, so you normally change nothing; only the account owner can edit it. You don't *need* to find it:
   `/api/verify` asks Razorpay whether the payment is captured and captures it itself if it is only authorized (Part 1, "Capture").
4. Leave webhooks for step 3.5 (we need the deployed URL first).

You can work in test mode with no KYC. Live mode needs account activation (business details, bank account); start that early, it takes days.

### 3.2 Supabase
1. **SQL editor**: paste the whole of `supabase/schema.sql` and run it. This is safe on the live project: it adds columns, the view, the
   function and the payment tables, and the old site keeps working. (The dangerous "close the table" statement is in a separate file,
   `supabase/lock_questions.sql`, which you run last, in 3.7.)
2. **Project Settings → API**: copy the **service-role / secret key**. This bypasses all protection; treat it like a password.
3. Publish so every question gets its `free` flags:
   ```
   python3 tools/build_all.py
   (cd web && npm run content)
   python3 tools/publish_supabase.py --dry-run     # read the table: exam | total | free preview | in free mock | locked
   python3 tools/publish_supabase.py --db
   ```
   Publishing is deliberately your step (CLAUDE.md). The dry-run needs no network and no secrets.

### 3.3 Cloudflare settings: TWO different places (mixing them up causes 401s)
Cloudflare has two "Variables and secrets" boxes on the Worker's **Settings** page, and they are not interchangeable:

| Box | Who reads it | When | What goes here |
|---|---|---|---|
| **Variables and secrets** (the top-level section of the Settings page, above *Bindings*; NOT inside the "Runtime" section, which only holds Placement/Compatibility date/Cache) | the Worker (`web/worker/index.ts`) | while it is serving requests | the six names in the table below |
| **Builds → Variables and secrets** (inside the *Builds* section, near the bottom) | `npm run build` | only while the site is being built | the ten `VITE_*` names (Firebase web config, `VITE_CONTENT_SOURCE`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_IMG_BASE`), all as plain **Text** (they end up in the public JS). **Never put a service key here**: anything `VITE_*` is published to every visitor. |

A Worker setting placed only under Builds is invisible to the running Worker (e.g. no `FIREBASE_PROJECT_ID` at runtime = every signed-in request is a 401).
**Disconnecting and reconnecting the Git repo wipes the Builds box**, so keep a copy of it (web/.env for Firebase, `.env.publish` for the Supabase URL/anon key).
Order after a reconnect: Builds variables first (a build only sees what existed when it started), then Runtime ones, then trigger the build.

Worker settings: Workers & Pages → `prep-vault` → **Settings** → the **Variables and secrets** section above *Bindings* → **Add** (or `npx wrangler secret put NAME` from `web/`):

| Name | Type | Value |
|---|---|---|
| `FIREBASE_PROJECT_ID` | variable | your Firebase project id (same as `VITE_FIREBASE_PROJECT_ID`) |
| `SUPABASE_URL` | variable | `https://<ref>.supabase.co` |
| `RAZORPAY_KEY_ID` | variable | `rzp_test_...` |
| `SUPABASE_SERVICE_ROLE_KEY` | **secret** | from 3.2 |
| `RAZORPAY_KEY_SECRET` | **secret** | from 3.1 |
| `RAZORPAY_WEBHOOK_SECRET` | **secret** | any long random string you make up now; you'll paste the same one into Razorpay in 3.5 |

A variable is visible in the dashboard; a secret is write-only after you save it.

### 3.4 Deploy
Merge the PR; Cloudflare's build runs `npm run build` + `npx wrangler deploy` as before. The Worker now also serves `/api/*`.
Smoke check: open `https://<your-domain>/api/me` in a browser. You should see `{"error":"Sign in first."}` (status 401). That proves the
Worker is live and refusing anonymous callers.

### 3.5 Razorpay webhook
**Account & Settings → Webhooks → Add New Webhook** (test mode):
- URL: `https://<your-domain>/api/razorpay-webhook`
- Secret: exactly the `RAZORPAY_WEBHOOK_SECRET` from 3.3
- Events: `payment.captured` and `order.paid`
Save. Razorpay's webhook page has a delivery log: it shows each attempt's status code; use it when debugging.

### 3.6 Firebase
Nothing to install. Check **Authentication → Settings → Authorized domains** includes your domain (already needed for sign-in). Email
verification uses Firebase's default email template; you can restyle it under Authentication → Templates.

### 3.7 Test (Part 4), then LOCK
After every Part 4 test passes, paste and run `supabase/lock_questions.sql` in the SQL editor (it is one statement:
`drop policy if exists "public read" on questions;`). Then run `python3 tools/publish_supabase.py --verify` (with `SUPABASE_ANON_KEY` in `.env.publish`). It fails loudly if the public
key can still read locked questions; that check **is** the security boundary.

### 3.8 Go live
Only after KYC is approved: Live Mode → generate live keys → replace `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in the Worker → add the
webhook again **in live mode** (live and test webhooks are separate) → make one real ₹499 payment yourself and confirm access, then refund it from the dashboard.

## Part 4: testing (Razorpay test mode)

Razorpay documents current test credentials on its "Test Cards" / "Test UPI" pages (they change occasionally); typical ones: card
`4111 1111 1111 1111`, any future expiry, any CVV; UPI `success@razorpay` (succeeds) and `failure@razorpay` (fails).

| Test | Expect |
|---|---|
| Open the site signed out, click a locked question | goes to the unlock page showing "7 days free / Sign in to unlock" |
| Sign up with Google | trial banner "N days left", every exam open |
| Sign up with email/password | banner "Verify your email…"; click the mail's link, then "I've verified"; trial starts |
| Devtools → Network on a chapter page, guest | locked rows have no `stem`/`options`/`answer`, only `locked:true` |
| Pay with a test card (use an account whose trial you ended, see 5.1) | popup succeeds → redirect to practice → "Payment successful" → exam fully open |
| Pay, then close the tab the instant the popup says success | after a few seconds, reload: exam is still unlocked (webhook did it) |
| Replay the same `/api/verify` request | still one row in `entitlements` (no duplicate) |
| POST garbage to `/api/razorpay-webhook` | `401 Bad signature` |
| `failure@razorpay` UPI | error shown, nothing granted |

Local development: copy `web/.dev.vars.example` to `web/.dev.vars` (git-ignored), fill in **test** values, then run
`npx wrangler dev` (port 8787) in `web/` alongside `npm run dev`; Vite proxies `/api` to it. The Razorpay webhook can't reach
`localhost`, so webhook tests need the deployed site (or a tunnel).

## Part 5: operating it

**5.1 Useful SQL (Supabase SQL editor)**
```sql
select * from payments order by created_at desc limit 20;                      -- every order; status 'paid' once granted
select * from entitlements where uid = '<firebase uid>';                        -- what they own
insert into entitlements (uid, exam, order_id) values ('<uid>', 'jee_main', 'manual');   -- grant by hand (support case)
delete from entitlements where uid = '<uid>' and exam = 'jee_main';             -- revoke after a refund
update trials set ends_at = now() - interval '1 minute' where uid = '<uid>';    -- end a trial now (to test paying)
update trials set ends_at = now() + interval '7 days'   where uid = '<uid>';    -- give a fresh week
```
Find a uid in Firebase Console → Authentication → Users.

**5.2 Refunds**: issue in the Razorpay dashboard, then delete the `entitlements` row (above). Not automated.

**5.3 Debugging a "I paid but it's locked" report**: (1) Razorpay dashboard → the payment: is it *Captured*? (2) Webhooks → delivery log
for that time: status 200? (3) `select * from payments where order_id='...'`: `paid` or `created`? (4) If captured but not granted, grant by
hand (5.1) and read Worker logs (Cloudflare → Workers → Logs) for the error.

**5.4 Secrets hygiene**: the service-role key and Razorpay secret live only in the Worker's secrets (and your password manager /
`.env.publish` for the service key). If one leaks: rotate it at the provider, update the Worker secret, redeploy.

**5.6 Cloudflare builds: reading the dashboard** (learned the hard way on the first rollout)
- **Merging a PR is what deploys.** Cloudflare builds every push to a branch (preview version) and every push to `main` (production). Commits pushed
  to a branch *after* its PR was merged never reach `main`: open a new PR for them. `git diff origin/main HEAD` empty = main has everything.
- **Where to look:** Workers & Pages → `prep-vault` → **Deployments**. *Version History* lists only **finished** versions; in-progress, queued and
  failed builds are under **Build history** (link on that tab). A merge that "doesn't show up" is usually Queued/Initializing there.
- **Statuses:** *Queued* (waiting for a build slot), *Initializing* (starting the build container), *Running*, green check = deployed,
  red = failed (click **View build** for the error), skip icon = superseded by a newer commit (normal; the newest commit has everything).
- **Builds can start minutes late** (we saw 7 min, and 10+ min during Cloudflare degradation). Don't cancel and restart: a restart goes to the back of the
  queue. Check cloudflarestatus.com; wait ~10 minutes before acting.
- **Site broken and the fix can't deploy yet?** Deployments → Version History → pick the last good version → `…` → **Rollback**. Instant, no build needed;
  the next successful build deploys over it. (Anything signed-in/payment related disappears while rolled back; the database changes are harmless to the old site.)
- **Worker variables:** plain-text variables (`FIREBASE_PROJECT_ID`, `SUPABASE_URL`, `RAZORPAY_KEY_ID`) are kept across deploys by `"keep_vars": true` in
  `web/wrangler.jsonc`. Without it a deploy wipes them and every signed-in request returns 401. Secrets are never wiped.
- **A blank site stuck on "Loading"** (seen once, a bug in our sign-in handler) cannot be debugged from the server logs: open the browser console (F12) first.

**5.5 Known limits**: no GST/invoice generation; flat ₹499 for every exam (`PRICE_INR` in the Worker, `UNLOCK_PRICE_INR` in
`paywall.ts`: change both); images are still public (protecting them is a separate follow-up); a user who bought with the old dummy
button no longer owns anything; the Worker reads Supabase twice per content request (fine at this scale, add a short cache if it isn't).
