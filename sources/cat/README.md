# CAT source inventory (status 2026-10-02)

**There is no public official CAT paper or key.** iimcat.ac.in (and Wayback copies, checked) hold only brochures and bulletins. The IIMs give each candidate their question paper,
response sheet and key behind login. What is public: **candidate response sheets** that candidates shared (the user accepted them as the question source: they are the IIM-issued
documents), mirrored by Careers360 / Collegedekho. Every sheet's first page names a real candidate: that header, the "Chosen Option" / "Given Answer" lines and the sheet URL are never
read, cropped or published (`tools/cat.py` stops each crop above the info box; a leak check found and fixed 7 questions where a box ran over a page break).

`python3 tools/cat_fetch_sources.py` re-downloads the sheets (`raw/*.pdf`, git-ignored) and writes `manifest.jsonl`; `--hb` downloads Hitbullseye's papers and keys (`hb/`).

## Where the OFFICIAL answer comes from
Each sheet prints it: a **green tick on the correct option** of every MCQ (also when the candidate left it unanswered: "Not Answered" questions still carry the tick) and
**"Possible Answer: x"** for every TITA question. The candidate's chosen option / given answer are never used. Caveat: a sheet shows the key as it stood when the sheet was
issued (possibly the provisional key); the final key can differ for a few challenged questions.

## Papers (real CAT slots 2017-2025 = 24; built = 9)
| paper | slot | questions | status |
|---|---|---|---|
| 2024 | 1, 2, 3 | 68 each | **built** (3/3) |
| 2022 | 1 | 66 | **built**; slot 3 = HELD (page images with an OCR layer, ticks only as pixels: needs its own reader); slot 2: no sheet found |
| 2021 | 1 | 66 | **built**; "slot 3" file = DUPLICATE of slot 1 (all 66 official question ids shared); slot 2 = HELD (a locally saved HTML page: its images did not load); no other copy found |
| 2020 | 2, 3 | 76 each | **built**; slot 1: only an unofficial typed paper |
| 2019 | 1, 2 | 100 each | **built** (both slots are in one file: `time` in the manifest picks the sheet) |
| 2018 | 1, 2 | 100 / incomplete | HELD: the sheets print neither ticks nor possible answers, so there is **no official key** to build from (Hitbullseye's cannot be checked against anything official); slot 2 is also incomplete |
| 2025, 2023 | all | - | no public response sheet found (Careers360/Cracku/Hitbullseye hold only memory-based or re-typeset copies, which the user ruled out) |
| 2017 and older | - | - | none found |
| 2026 | - | - | CAT 2026 is on 29 Nov 2026 |

Not usable and not used: Careers360 "Question Paper (Slot 1, 2, 3)" compilations (re-typeset, math flattened, TITA without options), Hitbullseye / studyriserr "Actual CAT" papers
(their own copies: options reordered in ~87 % of questions), memory-based sets.

## Hitbullseye = cross-check and explanations only (sources/cat/hb/, NOT official)
- Key cross-check (`tools/cat_crosscheck.py`, report `reports/cat_crosscheck.json`): of 581 questions matched clearly by text, **531 agree** with the sheet's official key,
  **2 disagree** (2024 s1 q46: sheet "29%", Hitbullseye "26%"; 2022 s1 q13) and are flagged (`tools/cat_flags.json` -> `flag`, `verified: false`), ~48 could not be compared.
  So Hitbullseye matches the official key in 99.6 % of comparable questions, **not 100 %**; it is never used as a key.
- Explanations (`tools/cat_solutions.py`): attached to 494 of 688 questions, only where the match is clear and Hitbullseye's key equals the official one; tables as markdown
  (or an exact image when the cells do not extract), figures/formula images cropped; "Option B" rewritten to OUR option numbers. 194 questions have no explanation.
