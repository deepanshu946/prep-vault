# Civil services / defence bank (UPSC CSE, UPPSC PCS, UPSC ESE, CDS, NDA, CAPF AC, AFCAT): sources, method, what is left

Built 2026-10-08 on branch `worktree-upsc-defence-bank`. Non-PYQ practice questions; past-year papers are separate (`content/pyq/`). Raw scrape dumps (`sources/web/**`) are not committed: re-run the scrapers.

## Pipeline (order)
1. Taxonomy + exam pages: `python3 tools/add_defence.py` (official UPSC notices in `sources/syllabus/defence/`).
2. Discover EduRev tests: `python3 tools/defence_edurev.py [pool]` -> `sources/syllabus/defence/edurev_tests.json`; scrape: `python3 tools/defence_scrape.py <pool> <shard> <n>` (**at most 2 streams**, see below); figures: `python3 tools/fetch_web_images.py 0/1 <pool> edurev`.
3. Other sites: `tools/scrape_examveda.py`, `tools/scrape_indiabix.py`, `tools/scrape_anantam.py` (`--pyq`, `--other`).
4. Labels: `python3 tools/defence_labels.py <pool>` (EduRev), `... --examveda <pool>`, `... --indiabix <pool>`.
5. Bank: `python3 tools/papers/bank_web_defence.py [pool ...]` (embedding classifier + cross-fitted label audit; Hindi items dropped; the source's explanation is kept).
6. Past papers: `python3 tools/papers/pyq_web_anantam.py` (UPSC GS-I 2013-2026, full), `python3 tools/papers/pyq_web_edurev.py` (30-question samples). Then `python3 tools/build_all.py`.

## EduRev: blocked on 2026-10-08, resume tomorrow (EduRev lifts the block after about a day)
We were IP-blocked (HTTP 403 on every request) after running 5-6 EduRev streams at once. **Run at most 2 streams, and probe first** (`curl -s -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" -L https://edurev.in/test/12353` must print 200). Left to do:

| Pool | Left | Command |
|---|---|---|
| upsc_cse | **1,449 tests** (1,651 discovered excluding the book-summary course, 202 done) | `python3 tools/defence_scrape.py upsc_cse 0 2` and `... 1 2` |
| uppsc_pcs | **278 tests** (discovery finished after the first scrape started) | `python3 tools/defence_scrape.py uppsc_pcs 0 1` |
| afcat | 1 test | `python3 tools/defence_scrape.py afcat 0 1` |
| figures | upsc_cse (all) and the new uppsc_pcs tests | `python3 tools/fetch_web_images.py 0/1 upsc_cse edurev`, same for uppsc_pcs |
| rebuild | upsc_cse, uppsc_pcs (and afcat) | `python3 tools/defence_labels.py upsc_cse uppsc_pcs afcat && python3 tools/papers/bank_web_defence.py upsc_cse uppsc_pcs afcat` |

**Resume from the worktree `.claude/worktrees/upsc-defence-bank`** (the raw dumps `sources/web/**` live there, not in git; `defence_scrape.py` skips tests already on disk, so a fresh checkout would re-fetch everything). The discovery lists (`sources/syllabus/defence/edurev_tests.json`) are committed.

NDA, CDS, CAPF AC and ESE are fully scraped (nothing left). `python3 tools/defence_edurev_left.py` prints the exact numbers.
Skipped on purpose: EduRev course 20144 "Famous Books Summary Tests" (1,942 tests on books, not the syllabus); Hindi-medium series.

## Past-year papers: what exists and what does not
- UPSC CSE Prelims GS Paper I 2013-2026: full papers (Anantam IAS, static HTML, `ai-train=yes`); 2026 has 96 of 100 questions.
- NDA, CDS, UPSC CSAT: only **30-question samples** per paper (EduRev publishes 30 questions per quiz). Full papers exist only as the official UPSC PDFs, which are **scanned images** (no text layer): OCR needed.
- CAPF, ESE, UPPSC: no HTML source found (Testbook / Prepp / Careers360 / Adda247 are download pages, JavaScript pages or block AI crawlers).

## Copyright
No option shuffling (no real protection, breaks "both A and B" / "1 only" options). Source explanations are kept as the owner decided; remove a question on request (contact form).
