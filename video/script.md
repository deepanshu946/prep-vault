# Prep Vault: launch video storyboard + script (v1, for approval)

Runtime target: about 90s at 16:9 (1920x1080, 30fps). The 9:16 cut (1080x1920) reuses the same scenes, re-laid out vertically.
Voice: edge-tts `en-IN-NeerjaNeural`, rate about -5% (calm and clear). About 220 words at about 150 wpm, with pauses.
Music: upbeat modern electronic, ducked to about -18 dB under the voice and swelling in the gaps (hook → reveal, end card).
Captions: word-by-word highlight, site font Instrument Sans, current word in `--accent`.
Look: site light theme. Paper `#F5F3EE`, ink `#1D1C1A`, navy `#23508A`, rose `#A8385A`, green `#2A7A48`. Serif headings (Source Serif 4), easing `cubic-bezier(.2,.8,.2,1)`.
Source key: **REC** = Playwright recording of the live site, polished in Remotion. **RE** = rebuilt in Remotion with fake but realistic data. **MG** = pure motion graphics.

---

## 1 · Hook: problem montage (0:00 – 0:07) · MG
**VO:** "Old PDFs. Endless Telegram groups. Papers with no solutions. And no idea where you actually stand."
**Visual:** a warm paper desk. Each beat lands on one spoken phrase:
- "Old PDFs": a pile of skewed PDF thumbnails (`JEE_2019_final_FINAL(2).pdf`) slides in.
- "Telegram groups": chat bubbles pop in fast ("anyone has 2021 paper??", "answer key is wrong 😭", "pdf pls").
- "No solutions": a scanned paper with a stamped red "Answer key only".
- "Where you stand": a blank chart with a "?".

The clutter jitters slightly, building tension.
**Motion:** quick spring pops with small rotation, a slight camera push-in. Then every item is sucked to the centre point (anticipation squash), ready for the reveal.
**SFX:** paper swishes, message pops, then a low "whoomp" on the collapse.

## 2 · Reveal: logo (0:07 – 0:11) · MG + 3D
**VO:** "There's a calmer way to prepare. Meet Prep Vault."
**Visual:** the collapse point blooms into the real Prep Vault logo (the sheet with the ribbon, from `web/src/components/ui.tsx`). The sheet draws its stroke and the ribbon drops in with a spring. The serif wordmark "Prep Vault" types in letter by letter.
Behind it, 3 real site screens (home, practice, dashboard) float in tilted 3D on a soft grid, with a slow parallax orbit.
**Music:** the drop hits on "Meet Prep Vault".

## 3 · Every exam, every field (0:11 – 0:20) · MG
**VO:** "Seventy-five-plus exams, across every field: engineering, medical, management, law, banking, government and more. And new exams are added every day."
**Visual:** a big counter rolls 0 → **75+**. Twelve field chips fan out (Engineering, Medical, Management, Law, Banking, SSC, Railways, Civil Services & Defence, Design, Science & Research, Commerce, Teaching). Each chip lights up as its field is spoken.
Behind them, infinite vertical marquees of real exam names stream past in columns: JEE Main, JEE Advanced, NEET UG, NEET PG, CAT, XAT, CLAT, GATE CS, IIT JAM, CUET UG, CA Foundation, SSC CGL, IBPS PO, SBI PO, RRB NTPC, UPSC CSE, NDA, NIFT, CEED, TIFR…
On "added every day", a fresh chip slides in with a "NEW" pill and a soft glow.

## 4 · The numbers (0:20 – 0:30) · MG
**VO:** "Over two lakh questions, from previous-year papers and a deep question bank. JEE Main alone has nearly twenty-eight thousand. NEET UG, over twelve thousand."
**Visual:** a kinetic stat grid. Each card counts up with a spring overshoot:
- **2,00,000+** questions
- **600+** past papers as full mocks
- **300+** full-syllabus tests
- **1,700+** chapter & topic tests

Then the grid slides left and two exam spotlight cards rise:
- **JEE Main**: 27,800+ questions · 171 past papers · 181 tests
- **NEET UG**: 12,100+ questions · 151 tests

**Note:** all numbers live in one props file (`video/src/numbers.ts`).
- The headline numbers are the user's figures. Re-check the live database before publishing.
- The JEE Main and NEET UG numbers are verified from the content on 2026-10-07.

## 5 · Practice + detailed solutions (0:30 – 0:37) · REC
**VO:** "Practise chapter by chapter, and every question comes with a detailed, step-by-step solution."
**Visual:**
- A browser frame floats in.
- The practice page for JEE Main: subject → chapter list with progress bars.
- Click into a Physics chapter. The cursor picks option B, the correct option glows green, and the solution panel unfolds with the math rendered.
- The camera eases in on the solution lines as they highlight one by one.

**SFX:** soft click, then a gentle "correct" chime.

## 6 · CBT mock, JEE Main (0:37 – 0:47) · REC
**VO:** "Attempt six-hundred-plus past papers as full mocks, in a real computer-based test interface: timer, question palette, mark for review, just like exam day."
**Visual:**
- The Mocks list shows a JEE Main paper.
- The instructions screen ("Before you begin"), then Start mock.
- The CBT screen. The camera does three quick punch-ins, each synced to a spoken word:
  - "timer": the countdown clock
  - "palette": the colour-coded question palette (answered / not answered / marked / not visited)
  - "mark for review": the button is pressed and the palette cell turns purple
- A quick flash of the on-screen calculator, then Submit → the summary table → Submit test.

## 7 · Mock analysis (0:47 – 0:56) · RE
**VO:** "Then see exactly where your marks went: section by section, topic by topic, and the time you spent on every single question."
**Visual:** the rebuilt Results page with fake but realistic data for a JEE Main paper:
- The big score rolls up to **212 / 300**.
- The ledger cards: +232 earned, −20 negative, 82.1% accuracy, 8 unattempted.
- "section by section": the Section-wise table (Physics / Chemistry / Maths) builds row by row.
- "topic by topic": the By-topic bars grow from weakest to strongest.
- "every single question": the Time-per-question bar chart grows bar by bar (green, red, grey) with the dashed average line drawn across.
- One tall red bar gets a callout: "2m 41s · −1".

The "Compared with your last attempt" card slides in last, with **▲ +18.0** score.

## 8 · Test series + build your own test (0:56 – 1:10) · REC + RE
**VO:** "Choose from thousands of ready-made tests: full syllabus, chapter-wise and topic-wise. Or build your own. Pick topics, choose past papers or the bank, set sections, timer and marking, and start."
**Visual:**
- The Tests tab: subject chips and chapter test rows scroll past, with **Full syllabus** / **Chapter** / **Topic** labels popping on the words.
- Then "Build your own test", in four steps, each synced to the VO:
  1. Source chips: Question bank → Past papers → **Both**.
  2. Topics: "My weak topics" quick pick, and chapter chips light up with their counts.
  3. Sections: "One section per subject", then the steppers tick 20 → 25.
  4. Time and marking: 60 minutes, negative marking On.
- Throughout, the **"Your test" summary card** on the right updates live (questions, marks and minutes count up). The camera keeps it in frame.
- On "start", the Start test button is pressed with a ripple.

## 9 · Dashboard (1:10 – 1:18) · RE
**VO:** "Your dashboard tracks accuracy, streaks and weak subtopics, so you always know what to revise next."
**Visual:** the rebuilt Dashboard with a well-used account:
- KPIs count up: **1,284** questions solved (+146 this week), **74.6%** accuracy (+6.2 pts), **23-day** streak, **58h** time spent.
- The Chapter strength bars fill (red, amber, green).
- The 18-week activity heatmap fills cell by cell, like a wave.
- The Accuracy trend line draws itself to the 70% goal.
- On "what to revise next", the Weak subtopics card is highlighted and the "Revise" button pulses.

## 10 · Live exam information (1:18 – 1:25) · REC
**VO:** "Exam dates and official notices stay updated live, so you never miss a deadline."
**Visual:**
- A ticker strip of real live data: "CAT 2026 · Application edit window · 5–6 Oct", "JEE Main 2027 · Registration…", with green "Live" pills and "Moved" tags where a date changed.
- Then it zooms into the JEE Main exam page: Key dates timeline, Latest notices, Pattern & marking, Syllabus. It scrolls with a soft parallax.

## 11 · Quick hits (1:25 – 1:30) · REC + MG
**VO:** "Bookmark questions, report errors, study in dark mode, on any device."
**Visual:** four fast cards, about 1.2s each:
- A bookmark star fills.
- The report dialog.
- The theme toggle: the whole frame wipes from light to dark with a circular reveal.
- The site in a phone frame next to a laptop frame.

## 12 · Outro: end card (1:30 – 1:38) · MG
**VO:** "Prep Vault. Every exam, one place. Sign up and start your preparation today, at prepvault dot online."
**Visual:** every screen from the video flies back and stacks into a neat card deck, then folds into the logo (mirroring the intro).
- The wordmark settles, with the tagline beneath: **Every exam. One place.**
- Then a pill button "Sign up and start your preparation →" springs in.
- Below it, **prepvault.online** types in, mono font, navy underline drawn left to right.
- Hold for 2.5s on the final frame (good for a thumbnail and the last impression).

**Music:** resolves on the final chord. A tiny shimmer on the URL.

---

## 9:16 version notes
- The same VO and timings.
- Screens stack vertically: the browser frame is cropped to the active region with an auto-pan, and the stats grid goes to 2×2.
- Captions sit in the lower third, inside safe areas (top 220px and bottom 380px clear for the Reels UI).

## Thumbnail
The end-card frame with "75+ exams · 2,00,000+ questions" over the tilted 3D screens from scene 2.
