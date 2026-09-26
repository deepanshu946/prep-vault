# IIT JAM source PDFs: PH, CY, MA, MS, GG, EN (BT is already on the site)

Collected 2026-09-26. PDFs are git-ignored; `manifest.jsonl` records the URL of every file and `python3 tools/jam_fetch_sources.py` re-downloads anything missing.
Every file below is **official** (IIT JAM organising institute of that year); Wayback copies are copies of the official URL.

```
<SUBJ>/<SUBJ><year>.pdf        official paper (jam2026.iitb.ac.in archive: oldQP.html, 2012-2025; 2026 = master paper)
<SUBJ>/<SUBJ><year>_key.pdf    official answer key (separate file, 2019-2026)
syllabus/<SUBJ>_syllabus_2026.pdf, JAM2026_Admission_Brochure.pdf   official syllabus + pattern/marking
```
Paper format (2016+): 60 questions / 100 marks. A = 30 MCQ (Q1-10 1 mark, Q11-30 2 marks, negative 1/3 and 2/3), B = 10 MSQ (2 marks, no negative), C = 20 NAT (Q41-50 1 mark, Q51-60 2 marks, no negative). EN exists 2021+.

| year | organiser | papers | key |
|---|---|---|---|
| 2026 | IIT Bombay | archive master paper (text) | official key `<S>_AK.pdf` (2 pp) |
| 2025 | IIT Delhi | archive paper is image-only (no text layer); the master paper `jam2025.iitd.ac.in/jam2025/<S>_QP.pdf` also exists | official *final* key `<S>_FinalKey.pdf` |
| 2024 | IIT Madras | archive paper | official master key (IITM `qp_download.php?name=Key<S>`, Wayback copy) |
| 2023 | IIT Guwahati | archive paper == the official Drive paper (checked, 6/6) | official key (IITG page, Google Drive) |
| 2022 | IIT Roorkee | archive paper | official `AnswerKey_<S>_JAM2022.pdf` |
| 2021 | IISc | archive paper | official key of 17 Mar (`KEY<S>2021_17M.pdf`, Wayback copy) |
| 2020 | IIT Kanpur | archive paper | official final key: **PH, CY only** (Wayback); MA, MS, GG not found yet |
| 2019 | IIT Kharagpur | archive paper | official final key: **PH, CY only** (Wayback); MA, MS, GG not found yet |
| 2018 | (not checked) | archive paper | key table **appended to the paper PDF** (last 2-3 pages): `tools/jam_key_from_paper.py` cuts it into `<S>2018_key.pdf`, read by the strict reader (MS Q58's Section cell misprints "1"; PH Q47/Q56 keys wrap over 3 lines) |
| 2017 | IIT Delhi | archive paper is a **scan**; key page has a text layer | key page inside the paper PDF |
| 2016 | (not checked) | archive paper | key table appended to the paper PDF (last page, rotated 90°, 3 blocks per row): same tool |
| 2012-2015 | | archive papers (2013/2014 scans; old MCQ-only format for 2012-2014) | **no key found**; not in scope until a key source exists |

## Checks done
- All 2021-2026 keys (36 files) parse to exactly 60 answers with `parse_jam_key`; subject shown in the key header (2023 keys carry no subject: mapped by row order on the IITG page and confirmed by paper identity).
- 2016: 60/60 for all five. 2017/2018: a few lines missed by the parser (PH 2017 Q29, PH 2018 Q47/Q56, CY 2018 Q56: wrapped "or" alternatives) -> read visually when built.
- Keys can list several accepted answers ("A or B"), ranges for NAT, and "MTA"/dropped questions: the builder must keep them (`alt_answers`).

## Status (see also PR #31)
Built as drafts (per-question PNG + verified subject + official key) for: PH 2019-2026, CY 2019-2024/2026, MA 2021-2024/2026, MS 2021-2023/2026, GG 2021-2024/2026, EN 2021-2024/2026 (2025 papers are image-only: markers by Tesseract, `tools/jam.py`).
A draft (`meta.draft`) stays off the site until every question is reviewed text + tagged. Keys: `tools/jam_key.py` (two independent extractions must agree; the repo's `parse_jam_key` is wrong for NAT "or" alternatives).

## Caveats / gaps
- **No key** for MA/MS/GG 2019 and 2020. A mirror of the 2019 MA key exists (careers360 `MA_key_ga3KwAp.pdf`, Word 2016, created 25 Feb 2019 = the *provisional* model key, 60/60 parses) but the FINAL key came later and could not be found, so it is NOT used (official hosts `jam.iitkgp.ac.in` / `jam.iitk.ac.in` are offline; Wayback holds only the PH/CY/BL/BT files). Held until a source is found.
- The official archive lists **no** answer keys; keys come from each year's own JAM site (the sites above are gone or replaced, hence Wayback).
- 2025 archive papers have no text layer (image PDFs); 2013/2014/2017 scans too. Text layers of 2022+ papers use math fonts (garbled equations).
- Question order/option order in JAM papers is that of the *master* paper; candidate response sheets may differ (the official note says so).
