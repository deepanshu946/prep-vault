# GATE Electronics & Communication Engineering (EC) source PDFs, 2020–2026

Papers + answer keys collected 2026-09-27 for a future extraction pass. **No extraction done yet.**
PDFs are git-ignored; `manifest.jsonl` records the source URL, official/mirror status and a verification
note for every file.

```
<year>_EC.pdf         question paper (all sections: GA + EC core)
<year>_EC_Keys.pdf    official answer key: Q.No -> option letter (MCQ), letters (MSQ), or numeric range (NAT)
manifest.jsonl         file -> url / official / note
```

## GATE EC is a single session every year (verified)
Every key file lists one constant "Session" number for all 65 questions (2020: 4, 2021: 4, 2022: 3,
2023: 4, 2024: 7, 2025/2026: not spot-checked but only one QP/Key file exists on the official site).
Unlike CS, DA, ME or CE — which run two sessions/sets some years (e.g. `CS1`/`CS2`, `ME1`/`ME2` in the
2022/2023/2025 archives) — EC has never had more than one question-paper file per year in this range.
No sets/codes to disambiguate either (GATE is a single CBT delivery per candidate, not a multi-set
offline paper like JEE).

## Coverage: 7/7 years (2020–2026)
| year | organizer | paper | key | status |
|---|---|---|---|---|
| 2020 | IIT Delhi | 2 Feb 2020, afternoon session | Session 4, official IIT Delhi table format | **mirror** (Testbook) — see caveats |
| 2021 | IIT Bombay | 36 pp, footer "EC – Copyright © GATE 2021" | Session 4 | paper **official** (via Wayback); key **mirror-ish**, see caveats |
| 2022 | IIT Kharagpur | 52 pp, created 11 Feb 2022 | Session 3, official final key | **official** (via Wayback) |
| 2023 | IIT Kanpur | 44 pp, "Organizing Institute: IIT Kanpur" on page 1 | Session 4, official final key | **official** (via Wayback) |
| 2024 | IISc Bengaluru | 46 pp | Session 7, official final key | **official**, live site |
| 2025 | IIT Roorkee | 52 pp | official final key | **official**, live site |
| 2026 | IIT Guwahati | 58 pp, created 18 Feb 2026 | official final key (challenge window 25–28 Feb 2026) | **official**, live site (the URL given in this task) |

## Caveats / gaps
- **2020, 2021, 2022, 2023 organizer sites are all offline now** (`gate.iitd.ac.in/gate2020`,
  `gate.iitb.ac.in`'s old paper page, `gate.iitkgp.ac.in`, `gate.iitk.ac.in`'s yearly subsites all fail to
  resolve or connect from here). IIT Kanpur separately keeps a **persistent** cross-year archive at
  `gate.iitk.ac.in/doc/papers/<year>/<subj>_<year>.pdf` covering 2007–2023 (and even 2025) — also
  currently unreachable live, but well preserved in the Wayback Machine, and that's where the 2021–2023
  question papers here came from.
- **2020 EC question paper**: IIT Delhi's official 2020 site rendered every paper as a grid of small
  per-question JPEG image tiles (`paperImages/EC_0_NN_k.jpg`) rather than a single PDF — reconstructing
  that would mean re-stitching dozens of tiny images per question from Wayback, several of which may not
  be crawled. Used a Testbook-hosted PDF instead, verified byte-identical in size (2,438,546 bytes) to
  the size the crawler recorded for the real IIT Delhi original before truncating it, and verified the
  header text (paper title, date 2 Feb 2020, afternoon session). **Testbook's page also mislabeled a
  different subject's paper (MT, Metallurgical) as the EC download link on first read** — the numeric
  link IDs don't correlate with subject; had to read the surrounding table row text to find the right
  one. Flag if this bytewise-match reasoning isn't convincing enough.
- **2021 EC answer key**: no working official IIT Bombay copy found (the live archive requires GOAPS
  login for the response sheet, and Wayback has no full snapshot of `gate.iitb.ac.in`'s answer-key PDF
  path). Used a copy hosted at the *current* organizer's domain (`gate2026.iitg.ac.in/.../Answer_keys2021/`)
  — official-looking in that it lives on the official GATE domain, but the PDF's own metadata
  (`Producer: PDFium`, 2025 creation date, watermarked layout) suggests it's a reformatted/third-party
  table someone uploaded there, not IIT Bombay's original release. The numbers look right (includes an
  `MTA` "marks to all" bonus-question code on Q9, which is a real GATE convention, not something a
  coaching site would fabricate), but marked `official: false` — **please confirm before treating this
  key as authoritative**.
- Two Wayback captures of the 2022 question paper and the single captures of the 2020/2021 question
  papers at `gate.iitk.ac.in` are **truncated at ~1 MB** by the CommonCrawl WARC that produced them
  (`warning: 299 wayback content truncated by "length"`, and/or the file lands on an exact 1,048,576-byte
  boundary). Always checked for an earlier/larger capture or an alternate host before accepting a file;
  every file actually saved here passed `pdfinfo` (valid xref, plausible page count) and a page-1 visual
  check for date/organizer/subject.
- 2025/2026 question-paper and key session numbers weren't individually re-verified against a second
  source (no need: both came straight from the live official site named in the task, single EC file each).
- Not collected: XE/XL-with-EC-as-elective combination papers (two-paper combinations use the base XE/XL
  paper, not a separate EC file) — out of scope, EC's own core paper is what's collected here.
