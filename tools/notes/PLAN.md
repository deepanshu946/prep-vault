# Notes: downloadable formula & concept sheets (the "Learn" tab)

Status: design phase. `sample.mjs` renders the agreed look (cover + 2 Kinematics pages). Nothing is wired into the site yet.

## Decisions (owner, 2026-10-16)
- **Learn tab is free for everyone**: no paywall, no sign-in gate, every sheet and PDF open. (Practice questions keep their own paywall.)
- **Front page = style B (index)**; A and C are dropped.
- **Chapter sheets are 5 pages** (cover + 4 content), range 4 to 5; every sheet has worked examples and a checklist.
- Still open: tab name (Learn proposed), phone tab-bar slot.

## Product
- Per exam, per subject, per chapter: short-note sheets covering the whole syllabus, as **PDF (vector, selectable) + PNG pages**, browsable on the site and downloadable.
- Two formats from the same source: **chapter sheet** (2-4 A4 pages) and **subject book** (cover + contents + all chapters).
- Header tab **Learn** (before Practice). Follows the focus exam; chip row switches between your focus exams; `/learn/:exam`.
- A chapter id like `phy/kinematics` is shared by JEE Main, JEE Adv, NEET, KCET, WBJEE: write once, reuse. Exam-specific overlay only if needed.

## Design system (see sample.mjs)
- A4, site palette (accent #23508A, warm paper), one accent per subject (Physics blue, Chemistry green, Maths plum: to set).
- Blocks: **Formula card** (what to memorise), **Key idea** (blue), **Trap** (red), **How JEE asks it** (amber), figure with caption, last-minute checklist.
- Chapter header: number, name, chips (tagged PYQ count, NCERT/HC Verma by chapter *title*, never number: editions differ), scope line.
- Cover only on subject books. Footer: brand, exam + subject, chapter + page.
- Math is KaTeX at build time (no math inside SVG text). No variable names in uppercase card titles.

## Pipeline
`content/learn/<subject>/<chapter>.md` (authored source) -> `tools/notes/build.mjs` (md -> HTML -> headless Chrome PDF -> pdftoppm PNG) -> `web/public/learn/...` (or S3/CloudFront; decide with size). Sheets free by default (SEO + funnel into locked practice), owner to confirm.

## Data honesty
- PYQ strip uses only chapter-tagged papers (JEE Main: 2019, 2024, 2025 = 3,090 of 14,715 questions). Label it as that sample, never as overall weightage.
- Syllabus: the NTA PDF is the authority. Search only surfaced coaching-site copies (conflicting unit lists); fetch the PDF from jeemain.nta.nic.in before the cover says "aligned".
- Every formula double-checked; each sheet carries `reviewed`.

## Order of work
1. Lock design (cover, chapter page, subject accent colours) <- we are here
2. Verify JEE Main syllabus from NTA, map to taxonomy chapters (19 physics units vs 20 chapters + unsorted)
3. Build `build.mjs` + 2 reviewed chapters (Kinematics done as sample)
4. Rest of JEE Main Physics, then Chemistry, Maths
5. Learn tab: hub + viewer + download buttons
6. Next exams (NEET, then others), law/aptitude formats later
