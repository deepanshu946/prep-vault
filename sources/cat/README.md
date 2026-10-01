# CAT source inventory (Stage A, started 2026-10-01) — INCOMPLETE, waiting for user decisions

**There is no public official CAT paper or key.** iimcat.ac.in (and Wayback copies, checked) hold only brochures/bulletins. IIMs give the paper, response sheet
and a provisional key to each candidate behind login only. Everything below is a third-party copy; nothing here is an official PDF.

Format from memory, NOT yet verified against the papers (check the sheet header/section counts before building): 2017-2019 = 2 slots, 100 Q; 2020 = 3 slots, 76 Q; 2021-2022 = 3 slots, 66 Q (the 2022 sheet has 66);
2023-2025 = 3 slots, 68 Q. Marking per `content/exams/cat.json`: +3/-1, TITA no negative, 40 min per section.

## Source types found
| id | what | where | verdict |
|---|---|---|---|
| A. response sheets | candidate response sheet in the real CAT interface (passage repeated per question, real figures, Question ID, TITA shows `Possible Answer` = official TITA key; MCQ shows only the candidate's `Chosen Option`, NOT the key) | Collegedekho `static.collegedekho.com/media/uploads/2023/09/26/cat-2018-question-paper.pdf` (25 Nov 2018 slot 1, 92 pp, text layer), `.../cat-2019-question-paper.pdf` (24 Nov 2019 slot 2, 128 pp, text layer), `.../2023/09/25/cat-2022-question-paper_ruiEIWV.pdf` (27 Nov 2022 slot 1, 110 pp, 66 Q) | best question source, ONE slot per year found so far. Header holds a real candidate's name/reg. no: never read, crop or publish it, and never use the chosen option (same rule as JEE Jan 2026 sheets) |
| B. Careers360 compilations | re-typeset all-slot papers, text layer, `cache.careers360.mobi/media/uploads/froala_editor/files/CAT-{2017,2018,2019}-Question-Paper-(Slot-1-and-2).pdf`, `CAT-2020-Question-Paper-(Slot-1-2-and-3).pdf` ("With Answer Key"), `CAT-2021-Question-Paper-With-Solution-(Slot-1-2-and-3).pdf`, `CAT-2022-Question-Paper-(Slot%201-2-and-3).pdf` (no answers), 2023 = memory-based 3-page excerpts only | **lossy**: math flattened ("b2<4ac", "BC=3~cm", "∠BAD=90◦", `∑Nn=1[15+n25]=25`), TITA items have no options, Careers360 watermark inside the text. Not safe as the question text; useful only as an independent key cross-check for 2020/2021 |
| C. Hitbullseye "Actual CAT" | per-question `Correct Answer` + explanation, all slots: `mba.hitbullseye.com/pdf/Actual-CAT-{2017..2023}-(Answer-Keys).pdf` (2022 = 3-page key table only; 2023 104 pp) | third-party key, widely used; questions are NOT in these files (explanations only). Page `mba.hitbullseye.com/cat/cat-2023-answer-key.php` | candidate key source for MCQ (needs a parser per year; cross-check vs B/A TITA) |
| D. Collegedekho others | 2015 paper, 2016 "with solution" (scan), 2017 slot-1 "edited", 2020/2021 uploads (typed/ticked user sheets, partial or marked), 2017 recollected (no passages) | same host | unreliable, not used |
| E. Cracku | `cracku.in/cat-2023-slot-1-varc-question-paper-solved` etc. | questions are JS-rendered (not in static HTML), commercial video-solution product | not scraped |
| F. Gaps | 2023, 2024, 2025 (all slots), and slots 2/3 of 2020-2022, slot 1/2 of 2018 other than the above | no public paper found | need a source decision |

## Decisions needed from the user (see chat)
1. Use candidate response sheets (A) as the question source despite the candidate header (we crop only question bodies, as for JEE 2026)?
2. Trust Hitbullseye (C) as the MCQ key where it agrees with the TITA official keys in the sheets (agreement check = our reliability test)? Official keys do not exist publicly.
3. Coverage: build only the slots we have real papers for (2018 s1, 2019 s2, 2022 s1 + whatever more sheets we find), or also use memory-based/typeset sets for 2023-2025 (lossy, no official layout)?
