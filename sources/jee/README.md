# JEE Main + Advanced source PDFs, 2015–2023

Papers + answer keys collected 2026-09-25 for the text-extraction pass. **No extraction done yet.**
PDFs are git-ignored (≈700 MB); `manifest.jsonl` records the source URL of every file, and
`python3 tools/jee_fetch_sources.py` re-downloads anything missing.

```
main/<year>/<Mon>/<DD>_<Mon>_Shift_<n>.pdf   MathonGo paper, key page at the end
main/<year>/<Mon>/<DD>_<Mon>_Shift_<n>_NTA.pdf   official NTA paper (image PDF, Question/Option IDs)
main/keys/<year>_s<n>_<mon>_key.pdf          official NTA key: Question ID -> correct Option ID, all shifts of a session
adv/<year>/Paper_{1,2}[_English].pdf         official IIT paper
adv/<year>/Paper_{1,2}_key.pdf | final_keys*.pdf   key (see table)
manifest.jsonl                               file -> url / source / official / note
```

## JEE Main (Paper 1, B.E./B.Tech) — 123 shifts
| year | shifts (paper files) | key |
|---|---|---|
| 2015 | 3 (4 Apr offline; 10, 11 Apr online) | MathonGo key page in each PDF |
| 2016 | 3 (3 Apr; 9, 10 Apr) | same |
| 2017 | 3 (2 Apr; 8, 9 Apr) | same |
| 2018 | 4 (8 Apr; 15 Apr S1, S2; 16 Apr) + `15_Apr.pdf` = near-duplicate of 15 Apr S1 | same |
| 2019 | 16 (Jan 9–12, Apr 8–12 ×2) | same |
| 2020 | 16 (Jan 7–9, Sep 2–6 ×2; 75 Q each) | same |
| 2021 | 30: Feb 24–26 (6), Mar 16–18 (6), Jul 20/22(S2 only)/25/27 (7), **3 & 4 Aug ×2 (4, NTA papers)**, Aug 26/27/31 (6), Sep 1 S2 (1) | official NTA keys: `2021_s1_feb`, `s2_mar`, `s3_jul_aug` (incl. 3/4 Aug), `s4_aug` |
| 2022 | 24: Jun 24–29 ×2 + **30 Jun S1 (NTA)** = 13; Jul 25–29 ×2 + **30 Jul S2 (NTA)** = 11 | official NTA `2022_s1_jun`, `2022_s2_jul` |
| 2023 | 24: Jan 24/25/29/30/31, 1 Feb ×2 (12); Apr 6/8/10/11 ×2, 12 S1, 13 ×2, 15 S1 (12) | official NTA `2023_s1_jan`, `2023_s2_apr` |

Shift rosters were checked against the official NTA key files (each key lists every date/shift of its session).

## JEE Advanced (Paper 1 + 2, English) — 18 papers
| year | paper | key |
|---|---|---|
| 2015 | scanned official Code-1 paper *with the final answer printed under each question* | also `Paper_x_key.pdf` = Resonance key (unofficial) |
| 2016 | `Paper_x.pdf` | `Paper_x_key.pdf` = official paper-with-keys (jeeadv.ac.in, via Wayback) |
| 2017 | official Code-1 paper *with answers printed under each question* | also Resonance key (unofficial) |
| 2018 | `Paper_x.pdf` | `final_keys_P1_P2.pdf` official final |
| 2019 | `Paper_x_English.pdf` | `Paper_x_key.pdf` official final |
| 2020 | `Paper_x_English.pdf` | `Paper_x_key.pdf` = copy (Kapp host) of official IIT Delhi final key |
| 2021 | `Paper_x_English.pdf` | `final_keys.pdf` = Careers360 copy of official IIT KGP final key (3 subject PDFs merged) |
| 2022 | `Paper_x_English.pdf` | `final_keys.pdf` official paper-with-final-answers (both papers) |
| 2023 | `Paper_x_English.pdf` | `Paper_x_key.pdf` official final answer keys |

## Caveats / gaps
- **Main 2015–2020 keys are MathonGo's**, not official: CBSE/NTA served those keys behind login and they are not publicly archived. Cross-check needed if we want them verified.
- 2015–2018 offline papers have 4 sets each; only the one set MathonGo printed is here (key is for that set).
- **Not collected:** 23 Feb 2021 Shift 2 B.Tech make-up (official key exists, no public paper); Main Paper 2 (B.Arch/B.Planning) for all years; Advanced AAT.
- MathonGo's "22 Jul 2021 Shift 1" is really Shift 2 (NTA held only Shift 2 that day) — renamed.
- Study4india's labels for NTA papers are unreliable (a "22 Jul 2021" link was the 18 Mar paper); the NTA papers kept here were verified from their own headers.
- NTA papers/keys (2021 Aug 3–4, 2022 30 Jun/30 Jul, all 2021–2023 keys) are ID-based: `tools/jee_nta.py` already parses this format for 2026. 2022 key files are titled "provisional final key" by NTA (the file it published for the session).
- 2020 Sep 2 S1 key page has Q47/Q48 on one line (parser must split); 2020 Sep 4 S1 has Q25/Q26 likewise.
