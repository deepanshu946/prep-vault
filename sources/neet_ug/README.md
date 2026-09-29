# NEET UG source inventory (started 2026-09-29) — INCOMPLETE, keys not yet collected

`python3 tools/neet_ug_fetch_sources.py` re-downloads `raw/*.pdf` (git-ignored) and rewrites `manifest.jsonl`.

## What `raw/` holds: Target Publications re-typeset copies, NOT NTA originals
Watermarked two-column reprints of the NTA papers, **no answer keys**, one code per year.
Good enough to crop questions from; verify the paper date from the printed header before use.

| file | pages | text layer | note |
|---|---|---|---|
| 2014, 2015, 2015_retest (AIPMT) | 13 | no (image) | pre-NEET; AIPMT 2014/2015 not requested unless user wants them |
| 2016_p1, 2016_p2 | 14/13 | no | NEET Phase I (May) + Phase II (Jul) |
| 2017, 2018, 2019, 2019_odisha | 13-15 | no | 2019 Odisha re-exam (post-Fani) |
| 2020, 2021, 2022 | 15-20 | **yes** | text layer parses directly (PyMuPDF), cheaper than OCR |
| 2025 | 21 | no | |
| 2026, 2026_retest | 21/18 | 2026 yes / retest no | 2026 (3 May, cancelled) + Re-NEET |
| 2023, 2023_manipur, 2024 | — | — | **landing page has no embedded PDF; need another source** |

Paper roster still to confirm against official key files: 2013 (NEET-UG single, later cancelled: not in scope unless user says), 2016 I+II, 2019 Odisha, 2023 Manipur (6 Jun),
2024 re-exam for 1563 candidates (23 Jun, separate key), 2026 original + Re-NEET.

## UPDATE 2026-09-29 (user: "trust Aakash keys"): plan per year, one code per year
Scripts: `tools/neet_ug_aakash_fetch.py` (-> `aakash/`, links in `aakash_links.lst`), `tools/neet_ug_c360_fetch.py` (-> `c360/`). Both git-ignored PDFs.
Aakash "Ques & Ans" / "Answers & Solutions" PDFs have a text layer, each question followed by `Answer (k)`; parse questions+keys from text (no OCR needed for stems if figures are cropped).

| year | paper source (one code) | key source | status |
|---|---|---|---|
| 2016 Ph I/II | Target reprint (raw/) | none found yet | **key missing** |
| 2017 | Target reprint (raw/) | Careers360 "official paper with solutions" (not downloaded) | key to fetch |
| 2018 | Target reprint (raw/) | Careers360 code AA-DD paper+key (login-walled page, 476 kB HTML) | key to fetch |
| 2019 | Careers360 `c360/2019_P1_paper` (code P1) | **official NTA final key, all codes** `c360/2019_key_nta_all_codes` (Q6 = `F`, treat as dropped/bonus) | ready |
| 2019 Odisha | Resonance code G1 `c360/2019_G1_paper_odisha` (20 May) | none (Resonance paper); Aakash has none | key missing |
| 2020 | Aakash E1 `aakash/2020_E1_ans` (Q+A+solutions, text) | same file (Aakash) | ready |
| 2021 | Careers360 `c360/2021_M4N4O4P4_paper` (112 pp, 4 codes merged) | Aakash key not on their page; **key missing** | key missing |
| 2022 | Aakash Q1 `aakash/2022_Q1_qa` (text) | same (Aakash) | ready |
| 2023 | Aakash E1 `aakash/2023_E1_qa` (text) | same (Aakash) | ready |
| 2023 Manipur | none | none | missing |
| 2024 | Aakash T1 paper (image) + `aakash/2024_T1_ans` (text) | **official NTA final revised key (26.07.2024)** `c360/2024_final_key_nta` + Aakash | ready; re-exam (23 Jun) key URL 404 |
| 2025 | Aakash code 45 paper (image) + `aakash/2025_45_ans` | Aakash (official final key via aakash blog, codes 45-48) | ready |
| 2026 | Target text PDF (3 May, cancelled) | none | cancelled exam: skip unless user wants |
| 2026 Re-NEET (21 Jun) | Target `raw/2026_retest` (image) | **official NTA final key** `c360/2026_retest_key_nta` (codes 50/60/70/80) | ready |

## Keys (older notes; official NTA final keys only)
Found so far (links, not downloaded yet):
- 2026 Re-NEET final (codes 50/60/70/80): https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/07/20260716131467523.pdf  (13 kB, verified PDF)
- 2024 final revised 26.07.2024 (code Q1): https://nta.ac.in/Download/Notice/Notice_20240726171027.pdf ; re-exam key: https://exams.nta.ac.in/NEET/images/NEET_2024_RE_EXAM_KEY_30.06.2024.pdf
- 2024 official papers (Q/R/S/T) and paper+solution PDFs: cache.careers360.mobi/media/uploads/froala_editor/files/{q1,R,S,T1}-question-paper.pdf, {Q1..T6}-paper-solution.pdf
- 2018 paper+key per code group: medicine.careers360.com/download/sample-papers/neet-2018-question-paper-answer-key-code-{aa-bb-cc-dd,ee-ff-gg-hh,kk-ll-mm-nn,pp-qq-rr-ss,ww-xx-yy-zz} (Careers360 host; official NTA/CBSE origin unconfirmed)
- 2015, 2017 official paper with detailed solutions: medicine.careers360.com/download/sample-papers/neet-201{5,7}-official-question-paper-detailed-solutions
- 2025 final key (codes 45-48) via Aakash: aakash.ac.in/blog/nta-neet-2025-final-answer-key-released-official-pdf-download-for-all-codes/
Missing: 2016, 2019, 2020, 2021, 2022, 2023 keys; original NTA papers for 2016-2023. Try Wayback of neet.nta.nic.in / nta.ac.in, and Careers360 per-year pages.

## Structure
180 Q (45 Physics, 45 Chemistry, 45 Botany, 45 Zoology), +4/-1, 3 h. Pre-2019 NEET: 180 Q (45+45+90 Bio). 2021-2025: 200 Q with 5 optional in each Sec B (only 180 counted; choice-section handling needed). 2026: 180 compulsory.
