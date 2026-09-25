# content/exams/<id>.json — one file per exam (feeds the future /exam/:id page)

`index.json` lists all 50 exams (id, name, category, on_site = already has questions).

Rules: facts from the official site / information bulletin wherever possible, every URL used
goes in `sources`. Unknown → null (never guess). Dates are ISO `YYYY-MM-DD`, or `YYYY-MM`
when only the month is known. `last_verified` = date the facts were checked.

```jsonc
{
  "id": "neet_ug",                       // same id as index.json
  "name": "NEET UG",
  "full_name": "National Eligibility cum Entrance Test (Undergraduate)",
  "category": "Medical",
  "purpose": "Admission to MBBS/BDS/AYUSH/BSc Nursing ...",
  "conducting_body": "National Testing Agency (NTA)",
  "official_website": "https://neet.nta.nic.in",
  "level": "UG entrance | PG entrance | PhD/Research | Recruitment | Professional",
  "frequency": "Once a year",
  "mode": "Pen & paper (OMR) | CBT | Hybrid",
  "languages": ["English", "Hindi"],
  "approx_applicants": "22.7 lakh (2025)",
  "seats_or_vacancies": "~1.1 lakh MBBS seats (2025)",
  "eligibility": {"education": "...", "age": "...", "attempts": "...", "nationality": "..."},
  "application_fee": "General ₹1700, ... (latest cycle)",
  "pattern": {
    "stages": ["Prelims", "Mains", "Interview"],
    "papers": [{
      "name": "NEET UG",
      "duration_min": 180,
      "total_questions": 180,
      "total_marks": 720,
      "question_types": ["MCQ (4 options, single correct)"],
      "marking": {"correct": 4, "wrong": -1, "unattempted": 0, "notes": null},
      "sections": [{"name": "Physics", "questions": 45, "marks": 180, "notes": null}]
    }],
    "notes": null
  },
  "syllabus": [
    {"section": "Physics", "units": [{"name": "Kinematics", "topics": ["...", "..."]}]}
  ],
  "syllabus_source": "https://... (official PDF)",
  "timeline": {
    "cycle": "2026",
    "events": [
      {"event": "Application opens", "date": "2026-02-07"},
      {"event": "Exam", "date": "2026-05-03"},
      {"event": "Result", "date": "2026-06"}
    ],
    "typical_months": "Application Feb–Mar, exam early May, result June"
  },
  "selection_process": "...",
  "cutoff_notes": "...",
  "pyq_availability": "Where official past papers + keys live (public / login-only / none)",
  "question_bank_fit": "How our site could cover it (subjects, overlap with existing exams)",
  "extraction": {                        // hand-off for the question-extraction agent
    "paper_access": "public PDFs | login-only (response sheets) | not released | sample papers only",
    "pyq_papers": [                      // one row per year/shift/paper found; newest first
      {"year": 2026, "session": "Shift 1 / Paper code / null",
       "paper_url": "https://...", "key_url": "https://... or null",
       "official": true,                 // false = mirror of an official paper (record who hosts it)
       "format": "text PDF | scanned PDF | image per question | HTML | response sheet",
       "notes": null}
    ],
    "question_formats": ["MCQ", "MSQ", "NAT", "Match", "Assertion-Reason", "Descriptive"],
    "key_format": "How the official key looks (Q no → option, question IDs only, ranges for NAT, 'or' alternatives, dropped questions)",
    "sample_or_mock_papers": ["official sample / mock test URLs, if any"],
    "chapter_tagging": "Which existing content/taxonomy.json subjects/chapters fit, and which new subject/chapter lists are needed (use the syllabus above)",
    "overlap_with": ["jee_main"],        // exams whose questions/chapters can be shared
    "legal_notes": "Licence/copyright of papers; coaching-site questions never copied (tools/CONTENT_GUIDE.md rule 5)",
    "gotchas": ["math fonts need LaTeX", "multiple shifts per year", "..."],
    "suggested_first_steps": ["download 2025 + 2026 papers and keys to sources/papers/<id>/", "..."]
  },
  "sources": ["https://..."],
  "last_verified": "2026-09-25"
}
```

## Picking up an exam for question extraction
1. Read `tools/CONTENT_GUIDE.md` (rules, pipeline, gotchas) and this exam's `<id>.json`.
2. Take the papers from `extraction.pyq_papers` and follow the CONTENT_GUIDE pipeline, which writes to `content/pyq/<id>/<year>.json`.
3. Before tagging, add the exam and any new chapters to `content/taxonomy.json` (`exams`, chapter `exams` tags, `exam_syllabus`), mapped from `syllabus` + `extraction.chapter_tagging`.
4. Answers must be right: use the official key plus our own check, following CONTENT_GUIDE rules 1–3. For JEE-style NTA exams, also see the JEE notes in CONTENT_GUIDE / memory.
5. When an exam's content goes live, set `on_site: true` in `index.json`.
