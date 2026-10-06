# Re-capture: the mock clip with the latest JEE Main 2026 paper

Replace `video/public/rec/mock/*` (same file names, same `boxes.json` keys and format as now) using **JEE Main 2026, 8 Apr Shift 2** (`content/pyq/jee_main/20260408s2.json`) instead of the 2015 paper.

The live site only opens the two oldest papers for guests, so capture from the **local dev server**:
1. `cd web && npm install` if `web/node_modules` is missing, then start `npm run dev` in the background (it builds content first). Note the port, usually http://localhost:5173. Stop the server when done.
2. Local mode signs in a fake local user with no access. **Do not edit any file under web/.** Instead, in Playwright, use `page.route` on the Vite-served module `**/src/state.tsx*` to fetch the original response and string-replace `u?.local ? NO_ACCESS` with `u?.local ? { exams: [], trialEndsAt: 9e12 }`, so the browser session counts as on trial. Assert the replacement happened (count > 0) before continuing.
3. Reuse the existing cleanup init-script from `video/capture.mjs` (hide pricing, Unlock, trial and 7-day boxes, guest bar, toasts). Also hide any "trial" countdown text. The final shots must show no ₹ and no trial or guest banners.
4. States, as before:
   - `01-list`: `/mocks` with JEE Main selected, scrolled so the 2026 papers are visible and this paper's card is in view. Box `paperRow` = this paper's card.
   - `02-instructions`: box `startBtn`.
   - `03-cbt`: boxes `timer`, `palette`, `markBtn`, `question`, `submitBtn`.
   - `04-marked`: choose an option, then Mark for review. Box `markedCell`.
   - `06-submit`: open the summary, do not confirm. Box `summary`.
   - Drop `05-calculator` (JEE Main has none) and delete the old file.
5. Images: if the visible question in 03/04 has a broken image (check `naturalWidth === 0`), move to the first question whose images all load (or a text-only one), and use that for 03 and 04.
6. Put the new capture code in `video/capture.mjs` as a `mock2026` clip (keep the other clips intact), run it, and look at 03-cbt and 04-marked once to confirm they are clean.

Report briefly: the states saved, the question number used, and any deviations. Do not commit.
