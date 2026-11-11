# GATE Biotechnology (BT) — official PYQ source inventory

Researched 2026-11-10. No question extraction has started. The priority source is the official GATE archive, not a coaching mirror.

## Recommended acquisition set: 2021–2026

The current [GATE 2027 Download page](https://gate2027.iitm.ac.in/download) links a BT paper and final answer key for each year from 2021 to 2026. These are the first six complete year-wise mocks to ingest: one 65-question, 180-minute paper per year.

| Year | Paper | Final key | Extraction status / format |
|---|---|---|---|
| 2026 | `https://gate2027.iitm.ac.in/static/doc/download/2026/QPs/BT.pdf` | `https://gate2027.iitm.ac.in/static/doc/download/2026/Keys/BT_Keys.pdf` | Official PDF + 2-page final key; text layer in the key; pilot candidate. |
| 2025 | `https://gate2027.iitm.ac.in/static/doc/download/2025/BT2025.pdf` | `https://gate2027.iitm.ac.in/static/doc/download/2025_Key/BT_Keys.pdf` | Official PDF + final key; paper has an extractable text layer. |
| 2024 | Download-page BT link | `https://gate2026.iitg.ac.in/doc/download/2024/BTFinalAnswerKey.pdf` | Official archive. Obtain the paper through the current Download page and record its resolved direct URL in `manifest.jsonl`. |
| 2023 | `https://gate2026.iitg.ac.in/doc/download/2023/bt_2023.pdf` | `https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/BT_ANS_GATE2023.pdf` | Official archive PDF + final key. |
| 2022 | `https://gate2026.iitg.ac.in/doc/download/2022/bt_2022.pdf` | `https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/bt_2022.pdf` | Official archive PDF + final key. |
| 2021 | `https://gate2026.iitg.ac.in/doc/download/2021/bt_2021.pdf` | `https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/bt_2021.pdf` | Official archive PDFs, but the paper is image-only; use the PDF/image pipeline. |

The official site also provides a **bulk archive for 2007–2026**. Use it to extend the run after the six-year pilot, but verify every file against the PDF header and pair it with a final key before it is eligible for ingestion. The current site is the authoritative index; organising-institute domains change each year.

## What makes these sources extractable

- Each modern final key is a table containing question number, session, question type (MCQ/MSQ/NAT), GA/BT section, answer letter(s) or NAT range, and marks. It supports deterministic answer parsing rather than solution-derived keys.
- A standard BT paper is 65 questions / 100 marks / 180 minutes: GA Q1–10 (15 marks) plus BT Q11–65 (85 marks, including Engineering Mathematics). The final key confirms the section and type per question.
- 2022–2025 papers have usable text layers; still render/crop diagrams and equations for review. The 2021 archive copy is image-only and should be run through the image/PDF extraction path.

## Source policy and fallbacks

Only official documents should form GATE BT mocks. The current official archive is sufficient for 2021–2026. If an older official item is missing, retrieve an archived copy of the organising institute’s own file (Wayback/current GATE bulk archive), record that provenance in `manifest.jsonl`, and do not substitute a coaching solution or answer key.

[GateBiotech's paper index](https://gatebiotech.com/papers/) lists BT papers and keys from 2010 onwards and can help locate a missing historical official document, but it is a discovery fallback only—not a source for mock content or answer verification.

## Handoff to the extraction pipeline

1. Start with the 2026 paper/key. Download to git-ignored `sources/gate_bt/2026/`, create `manifest.jsonl`, and confirm the paper header, 65-question count, and key rows.
2. Build a BT-specific taxonomy from `content/exams/gate_bt.json`’s six official subject sections; do not silently reuse JAM BT tags.
3. Split every question, preserve GA vs BT as the fixed subject/section evidence, and use only the final key for answers.
4. Review the pilot before processing 2025 back to 2021. Add a source registration and a complete paper only after its question text and tags are reviewed.
