# GATE CS (Computer Science and Information Technology) source PDFs, 2020–2026

Papers + answer keys collected 2026-09-27 for the source inventory pass (Stage A). **No extraction done yet.**
PDFs are git-ignored; `manifest.jsonl` records the source URL, official/mirror status and a verification note for
every file.

```
<year>/cs_<year>.pdf                 2020-2023 only: a central-GATE-archive re-host, image or text based,
                                      sometimes with the answer key appended (2020, 2022, 2023) - kept for
                                      cross-check, NOT the file to build from where an *_official.pdf exists
<year>/CS_GATE<year>_official.pdf    2022-2023: canonical official paper (paper only), via Wayback Machine
<year>/CS_ANS_GATE<year>_official.pdf 2022-2023: canonical official key (key only), via Wayback Machine
<year>/CS1.pdf, CS2.pdf              2024-2026: official paper, Set 1 / Set 2 (two exam sessions)
<year>/CS1_Final_Key.pdf, CS2_Final_Key.pdf (2024-2025) | CS1_Keys.pdf, CS2_Keys.pdf (2026)
                                      official final key per session
<year>/CS1_Final_Key.pdf / CS2_Final_Key.pdf (2021)  official IIT Bombay key per session (paper is in cs_2021.pdf)
manifest.jsonl                       file -> url / official / note (verification evidence per file)
```

## Coverage
| year | organizing institute | sessions | paper file(s) | key file(s) | official? |
|---|---|---|---|---|---|
| 2020 | IIT Delhi | 1 | `2020/cs_2020.pdf` (images, pp.1-14) | same file, pp.15-18 (real-text Key/Range table) | official (re-hosted; gate.iitd.ac.in is offline) |
| 2021 | IIT Bombay | 2 (CS-1, CS-2) | `2021/cs_2021.pdf` (both sessions merged, images, 91pp) | `2021/CS1_Final_Key.pdf`, `2021/CS2_Final_Key.pdf` | official (key from gate.iitb.ac.in, hosted on Google Drive) |
| 2022 | IIT Kharagpur | 1 | `2022/CS_GATE2022_official.pdf` | `2022/CS_ANS_GATE2022_official.pdf` | official (gate.iitkgp.ac.in offline; via Wayback) |
| 2023 | IIT Kanpur | 1 | `2023/CS_GATE2023_official.pdf` | `2023/CS_ANS_GATE2023_official.pdf` | official (gate.iitk.ac.in offline; via Wayback) |
| 2024 | IISc Bengaluru | 2 (CS1, CS2) | `2024/CS1.pdf`, `2024/CS2.pdf` | `2024/CS1_Final_Key.pdf`, `2024/CS2_Final_Key.pdf` | official, live site |
| 2025 | IIT Roorkee | 2 (CS1, CS2) | `2025/CS1.pdf`, `2025/CS2.pdf` | `2025/CS1_Final_Key.pdf`, `2025/CS2_Final_Key.pdf` | official, live site |
| 2026 | IIT Guwahati | 2 (CS1, CS2) | `2026/CS1.pdf`, `2026/CS2.pdf` | `2026/CS1_Keys.pdf`, `2026/CS2_Keys.pdf` | official, live site (this cycle) |

7/7 years in the requested 2020-2026 range collected, all traced to an official body (organizing IIT/IISc), all
verified from the PDF's own header text (subject name, "CSn" set label, or the printed answer-key title), not
just the link label. Both sets/sessions captured for every year that had two (2021, 2024, 2025, 2026); 2022 and
2023 genuinely had a single session (confirmed independently: GATE 2023 ran every paper in one slot).

## Key format per year
- **2020**: real-text table, columns `Q.No / Type(MCQ,NAT) / Subject / Key or Range / Marks`, appended to the
  question-paper PDF itself (no separate key file exists for 2020 anywhere found).
- **2021–2026**: real-text table, columns `Q.No / Session / Question Type (MCQ/MSQ/NAT) / Section(Subject) /
  Key or Range / Marks`, one PDF per session, all final (post-objection) keys. This is the standard GATE key
  format across all subjects, not CS-specific.
- No question in this set of years is presented as an image-only response-sheet/option-ID table (unlike some
  NTA-style exams) — every key already gives the actual option letter or NAT numeric range directly.

## Question-paper text quality (relevant for the Stage B builder)
- **2024, 2025, 2026, 2023, 2022 (`*_official.pdf`)**: real text layer (Word/LaTeX-produced PDFs) — straightforward
  to parse for question boundaries.
- **2020, 2021**: the underlying official papers were only ever published as a live per-question-image web page
  (gate.iitd.ac.in/gate2020, gate.iitb.ac.in `G21`), now offline; what's archived here is a page-print of that
  interactive page, so questions are embedded as small per-line JPEGs inside the PDF, not selectable text. A
  builder for these two years will need image-cropping (similar to a scanned paper), not text-column parsing.

## Official archive status (why some files are fetched via Wayback Machine)
- **gate.iitk.ac.in** (2023 organizer, IIT Kanpur) and **gate.iitkgp.ac.in** (2022 organizer, IIT Kharagpur) do
  not resolve at all any more (DNS failure) — both papers/keys were pulled from Wayback Machine snapshots instead
  (`official: true` in the manifest; the content is the institute's own file, just fetched from an archive
  rather than the live site).
- **gate.iitd.ac.in** (2020 organizer, IIT Delhi) is also offline, and its interactive per-question-image page
  could not be reconstructed into a clean single PDF from Wayback in the time available; the working substitute
  is the central-archive re-host on the GATE 2025 (IIT Roorkee) site (see below).
- **gate.iitb.ac.in** (2021 organizer, IIT Bombay) is still live; its paper/key pages link out to Google Drive
  file IDs (IITB's own hosting choice) rather than PDFs on its own domain — still official, just Drive-hosted.
- Discovered along the way: the current and recent organizing institutes' sites (`gate2025.iitr.ac.in/download.html`,
  and similarly the `gate2026.iitg.ac.in` "old question papers" pattern) re-host **every prior year's single-file
  question paper** at a predictable `doc/download/<year>/<subject>_<year>.pdf` path — this is how 2020's,
  2021's, 2022's and 2023's `cs_<year>.pdf` mirror copies were found; each cycle's committee appears to inherit
  and re-publish the previous cycles' archive. Useful if a future exam's own-year site goes offline before its
  files are collected.

## Caveats / gaps
- **2019 attempted, dropped**: `gate2025.iitr.ac.in/doc/download/2019/cs_2019.pdf` exists and downloads, but it
  has zero extractable text (fully scanned images, can't verify the header without a full visual read) and no
  answer key could be found anywhere for it. Left out rather than including an unverified, keyless paper.
- **2020, 2021 papers are image-only** (see above) — fine for this inventory step, but flag before Stage B.
- 2022 and 2023 each have a **redundant duplicate** (`cs_2022.pdf`, `cs_2023.pdf`) alongside the canonical
  `*_official.pdf`/`*_ANS_*.pdf` pair; kept only as a cross-check that the Wayback copies are genuine, not needed
  by a builder.
- No unofficial mirrors (GATE Overflow, Testbook, Careers360) were needed for 2020-2026 — every year traced to
  an official organizing-institute source, live or archived. GATE Overflow/Testbook/Careers360 would be the
  fallback if a future gap (e.g. a missing key) turns up.
- Marking scheme for CS across these years: GA 10 Q (5×1 mark + 5×2 marks) + CS 55 Q (25×1 mark + 30×2 marks) =
  65 Q / 100 marks, negative marking −1/3 on 1-mark MCQ, −2/3 on 2-mark MCQ, 0 on MSQ/NAT — standard since 2018;
  not re-verified per year here, verify against each year's official brochure before writing `scheme()`.
