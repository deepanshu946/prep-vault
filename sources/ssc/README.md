# SSC question bank (CGL, CHSL, CPO, GD, MTS, JE): sources and method

Non-PYQ practice questions only (past-year papers are a separate task). Built 2026-10-06.
Result: 10-15k keyed questions per exam, selected from ~150k scraped (see `tools/webbank.py`: `_ssc_preselect`, `_audit`, `_ssc_final`).

## Sources used (all scraped with the scripts below; raw dumps are not committed, re-run to reproduce)
| Site | Scraper | What | Raw |
|---|---|---|---|
| EduRev | `tools/edurev_labels.py` (6 CGL subject courses), `tools/ssc_edurev_courses.py` (MTS/GD, CHSL, CGL 4-month, Lucent GK, GK and current-affairs courses, JE civil/electrical/mechanical mocks), `tools/scrape_edurev.py` | topic tests + sectional / full mocks, keys + explanations | ~50k |
| Examveda | `tools/scrape_examveda.py` | topic MCQs: aptitude, reasoning, non-verbal, English, GK, computer, finance, JE civil/electrical/mechanical | ~69k |
| IndiaBIX | `tools/scrape_indiabix.py` | topic MCQs + dated daily current affairs (Apr-Oct 2026) | ~15k |
| MCQMate | `tools/scrape_mcqmate.py` | GK / English / computer / finance / statistics topics | ~20k |
Order to reproduce: scrapers -> `python3 tools/ssc_labels.py` -> `python3 tools/fetch_web_images.py k/n ssc_cgl|ssc_je` -> `python3 tools/papers/bank_web_ssc.py`.
Taxonomy: `python3 tools/add_ssc.py` (9 SSC subjects, ~115 chapters; official SSC notice headings, JE units from `content/exams/ssc_je.json`).

## Checked and not used
- Toppersexam, GKToday: robots.txt blocks AI crawlers (Toppersexam also `ai-train=no`).
- Testbook, Adda247, Cracku (topic pages): past-year questions (by exam year), JS-rendered; Oliveboard: answers only in JS; Prepp, Sanfoundry: HTTP 403; GeeksforGeeks: robots disallow.
- Examsbook (8 questions per 650 KB page), GKSeries (small, duplicates the above), SSCAdda / Careerpower blog posts (answers in prose, risky to parse).
- Hindi-language series (EduRev Hindi JE mocks) left out: English bank.

## Quality rules applied (counts for the CGL pool: 114,603 candidates -> 14,5xx published)
- Exact duplicates (also with shuffled options) removed: ~7.2k; the same question with a different answer on two sites (conflicting key) removed: ~0.4k; repeated options, links, Hindi text, scrape junk removed.
- Questions needing a passage the page does not carry, and stems marked as a past-year question (`[SSC CGL 2017]`...) removed.
- Cross-fitted label audit: a question whose source topic label disagrees with its content (subject margin >= 0.8, chapter margin >= 1.5) removed (~1.7k).
- Chapter set by the source's own topic label when it names one chapter; otherwise by the embedding classifier (MiniLM + kNN, tools/embed_tag.py) and only kept at margin >= 0.6.
- Selection: per-subject budget, balanced over chapters (water-filling) and evenly mixed over the four sites; prefers questions that have the source's explanation. Explanations are the source's own (placeholders such as "Check the correct answer above" left empty); nothing generated.
- A question is tagged for every SSC exam whose syllabus holds its chapter (`chapter.exams` in `content/taxonomy.json`): buying one SSC exam on the paywall therefore also unlocks the shared reasoning / maths / English / GA questions of the others. JE-only (engineering), CGL-only (statistics, finance) and CGL+CHSL (computer) chapters stay separate.

## Top-up of the thin groups (2026-10-06, after the first publish)
Computer (CGL, CHSL), statistics + finance & economics (CGL) and trigonometry / heights & distances were small, so they were topped up from more pages of the same sites
(Examveda computer-science + probability-and-statistics, IndiaBIX computer-science, MCQMate SSC-style computer / statistics sets): computer 721 -> 1,437, statistics 357 -> 728,
finance 565 -> 1,232, trigonometry 169 -> 260 (every usable one the sources hold), heights & distances 138 -> 146. All other subjects are frozen to their published set.
Rule for any later rebuild (`tools/webbank.py`, `_prev_ids`): a question that is already published (in git `HEAD`) is never dropped, re-tagged or replaced: question ids are permanent.
The label audit is stricter for new questions only (published ones are exempt).

## Answer-key reliability (not independently re-solved: source keys trusted, per project rule)
Questions present on two sites with different keys: EduRev-IndiaBIX 0.5%, EduRev-Examveda 1.4%, Examveda-IndiaBIX 1.5%, EduRev-MCQMate 2.8%, Examveda-MCQMate 3.2% (all such pairs removed). MCQMate is the noisiest (e.g. statistics "price relative" keyed wrong on the site itself): it is capped at ~8% of the mix. Expect ~1-2% residual wrong keys; the site's report button is the safety net.
