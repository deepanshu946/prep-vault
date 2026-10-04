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

## Schema v2: live timeline + candidate facts (added with the live-update work)
Everything below is optional per file, so exams are upgraded one at a time; `python3 tools/exams_validate.py` (run by `build_all.py`) checks only what a file declares.
Unknown is `null`, never the words "not verified". A claim without a source does not go in.

**Keyed events** (what lets the site compute "which phase is this exam in?"). Rows of `timeline.events` may add:
`key` (one of `apply_open, apply_close, correction, admit_card, exam_start, exam_end, answer_key, result, counselling`), `date` as `YYYY-MM-DD` (first day),
`end` (last day of a range, else omit), `status` (`confirmed | tentative | expected | postponed | done`), `session` (only for exams with several sessions; every session key must be
declared in the live file's `sessions`), `source_url` (required when `date` is set). One cycle per file: the next cycle replaces the events, it is not appended.
`exam_start` is what unlocks phases; without it the site shows the plain next-event line as before.

**Candidate facts**
```jsonc
"fees": [{"category": "General (male)", "amount": 1000, "note": "B.E./B.Tech, one paper"}],     // INR, amount null if not published
"past_stats": [{"year": 2025, "registered": 1475000, "appeared": 1380000, "qualified": 250000,
                "cutoffs": {"general": 93.1, "obc": 79.4}, "notes": null, "source": "https://..."}],   // source mandatory
"prep": {"strategy": ["..."], "plan_by_months": [{"months": 6, "focus": ["..."]}],
         "resources": [{"name": "NCERT Class 11-12", "type": "book", "note": null}],
         "section_targets": [{"section": "Physics", "target": "...", "note": null}], "common_mistakes": ["..."]},
"apply": {"steps": ["..."], "documents": ["..."], "correction": "...", "url": "https://..."},
"exam_day": {"reporting": "...", "allowed": ["..."], "prohibited": ["..."], "notes": null},
"counselling": {"body": "JoSAA", "process": "...", "url": "https://..."},
"related": ["jee_adv"]                                                                           // other catalogued exam ids
```

## Live overlay: `content/live/<exam>.json`
The fast-changing facts for the **current cycle**. Source of truth is git; `tools/publish_exam_live.py` copies it to Supabase `exam_live`, which the site reads at
runtime (no deploy), merging it over the exam file's keyed events (same `key` + `session` wins). The same file also ships as a static snapshot.
```jsonc
{
  "exam": "jee_main",                    // = file name, a catalogued exam
  "cycle": "JEE Main 2027",
  "verified_at": "2026-10-04",           // when someone last checked ALL of this against the official site; > 45 days old with a date near = site warns
  "sessions": [{"key": "s1", "label": "Session 1 (January)"}],   // omit when the exam has one sitting
  "events": [{
    "key": "exam_start", "label": "Session 1 exam", "session": "s1",
    "start": "2027-01-21", "end": "2027-01-30",   // start null = not announced yet (also retracts a date from the exam file)
    "status": "tentative",                          // confirmed | tentative | expected | postponed | done
    "source_url": "https://...", "verified_at": "2026-10-04",   // both required once a date is set
    "previous": null                                // set to the old date when it moves: the site shows "moved from X"
  }],
  "notices": [{"title": "Information bulletin released", "date": "2026-11-02", "url": "https://..."}]   // newest first, official links only
}
```
Rules: a date is `confirmed` only when an official notice states it (cite that notice); a calendar/"tentative schedule" is `tentative`; coaching-site dates are never used.
When an official date changes, put the old date in `previous` and add a notice. Publish with `python3 tools/publish_exam_live.py` (see `supabase/README.md`).

**Expected dates (not yet published by the organiser).** If the exam falls in the same week/month every year, show that window until the official date is out:
`status: "expected"`, `start`/`end` = the window, `basis` = the rule and the years it rests on ("First Sunday of May in 2023-2026"), `source_url` = official
evidence of the past dates. Window = the span the same event covered in the last comparable years, moved into the target year (a week for weekday-fixed exams,
the month if wider). The site always shows it as "Expected", never as a date, and it never triggers the stale warning. If timing is irregular, add **no** event
(or `start: null`): it reads "not announced yet". `tentative` is different: the organiser published it but said it may change (e.g. NTA's calendar).
When the official date arrives, replace the event (status `confirmed`/`tentative`, new source). Validator: `expected` needs a window and a `basis`.

**Keeping it fresh.** `python3 tools/exam_freshness.py` lists the overlays that need re-checking (verified more than 45 days ago with a date within 60 days, a tentative/expected date within 30 days, or a date that has passed but is not `done`). For each one, open the event's `source_url` and the exam's official notice page, update `content/live/<id>.json` (new status, `previous`, a notice, `verified_at`), run `python3 tools/exams_validate.py`, and open a PR. Whoever merges runs `tools/publish_exam_live.py`; the checker never publishes.
