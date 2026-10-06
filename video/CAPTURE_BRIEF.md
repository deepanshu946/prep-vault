# Capture brief: live-site UI states for the launch video

Goal: write `video/capture.mjs` (Playwright, already installed in `video/node_modules`) that visits **https://prepvault.online** as a guest and saves, for each clip below, a sequence of **state screenshots** plus the **bounding boxes** of named elements in each state. The video animates the cursor, clicks and zooms itself, so we need crisp stills and exact element positions, not video.

## Output contract
- `video/public/rec/<clip>/<NN>-<state>.png`: viewport 1600x1000 CSS px, `deviceScaleFactor: 2`, light theme, full viewport only (not full page) unless the step says "scroll".
- `video/public/rec/<clip>/boxes.json`: `{ "<NN>-<state>": { "<name>": { "x", "y", "w", "h" } } }` in CSS px relative to the viewport at screenshot time (from `locator.boundingBox()`).
- The script must be re-runnable (`node capture.mjs [clip]`), deterministic, wait for `networkidle` plus ~800 ms after each action, and print what it saved.

## Before every screenshot, inject this CSS (guest banner and all pricing must never appear)
Find the real selectors in `web/src` (e.g. the guest-mode banner in App/layout, `.note.warn` free-preview notes, any element containing "₹", "Unlock", "Sign up free" pills on locked items, upsell modals). Hide them with `display:none !important`. Do not hide the main nav or the "Log in"/"Sign up" header buttons. Also hide scrollbars (`::-webkit-scrollbar{display:none}`) and any toast.
After writing the CSS, confirm no screenshot contains "₹" or "Guest mode" (`page.textContent('body')` check plus a visible-text check on the visible area).

## Clips (each state lists the element boxes to record)
1. **practice**: `/practice/jee_main` (JEE Main practice).
   - 01 chapter list: boxes for the first 3 chapter rows.
   - 02 open the first Physics chapter that has free questions: the question view with the option buttons (boxes `optA`..`optD`, `stem`).
   - 03 after clicking the correct option: the correct option highlighted and the solution visible (boxes `correct`, `solution`). If the solution is below the fold, scroll so it is in view and record the scroll.
2. **mock**: `/mocks` then a JEE Main paper that is free for guests.
   - 01 mocks list: box `paperRow` for the chosen paper.
   - 02 instructions screen: box `startBtn`.
   - 03 CBT screen right after start: boxes `timer`, `palette`, `markBtn`, `question`, `calcBtn`, `submitBtn`.
   - 04 after choosing an option and pressing Mark for review: box of that palette cell `markedCell`.
   - 05 calculator open: box `calculator`.
   - 06 submit summary dialog: box `summary`. Do not confirm submit.
3. **tests**: `/tests` (test series, JEE Main tab).
   - 01 top of list: boxes for the first `full`, `chapter` and `topic` labelled rows or pills (whatever the page uses).
   - 02 scrolled about 800px: same.
4. **builder**: `/tests/jee_main/new`.
   - 01 initial state: boxes `srcBank`, `srcPyq`, `srcBoth`, `topicsCard`, `summary`.
   - 02 Both selected and 4 chapters chosen across Physics/Chemistry/Maths: boxes of those 4 chips plus `summary`.
   - 03 section steppers visible (scroll so the "Sections and question counts" card is in view): boxes `stepperPlus` for the first section, `sectionsCard`, `summary`.
   - 04 after pressing + once on the first section: the same boxes.
   - 05 time and marking card in view: boxes `timeInput`, `negOn`, `startBtn`, `summary`.
   Do not press Start.
5. **examinfo**: `/exams/jee_main`.
   - 01 top: boxes `stats`, `countdown`.
   - 02 Dates tab or the Key dates section in view: boxes `keyDates`, `nextUp`.
   - 03 Latest notices block in view: box `notices`.
   Also save `/` home and record box `comingUp` (the "Coming up" live list) as `05-home-comingup`.
6. **quick**:
   - 01 a practice question with box `bookmarkBtn`.
   - 02 after clicking bookmark: the same box (filled state).
   - 03 report dialog open (the report/flag button on a question): box `reportDialog`. Then close it.
   - 04 the same page in dark mode (click the header theme toggle): full screenshot.
   - 05 mobile: viewport 390x844, DPR 3, the practice question page: full screenshot.

## Rules
- Guest only; never log in, never submit forms that write data (bookmark toggles stay in the guest's local storage, which is fine).
- If a step is impossible as written (element missing, paper locked), pick the nearest equivalent, note it in `video/public/rec/NOTES.md`, and continue.
- When done, report: the clips and states saved, any deviations, and confirmation of the ₹ and guest-banner check. Keep the report short.
