# Exam catalog: start here (extraction hand-off)

63 exams, one JSON per exam (`<id>.json`), fields in `SCHEMA.md`, list in `index.json`. **Information only: no questions/PYQs have been extracted for the new exams yet.**

GATE has 30 papers/subjects in total; only the 6 by far highest-registration ones (CS, EC, CE, DA, EE, ME - all
2,59,922 down to 76,823 candidates in GATE 2026) were catalogued and put on the site's nav, by user decision
2026-09-27. GATE BT was added as a later, explicit exception on 2026-11-10; its official 2021-2026 paper/key inventory is in `sources/gate_bt/README.md`.
The other 23 (XE, XH, XL, AR, GG among them - which also have a materially different pattern: multi-section,
optional-section choice, no single 65Q/100-mark template) were explicitly discarded, not just deferred. GATE XL was
already live before this (separate, pre-existing work). `gate_cs`/`gate_ec`/`gate_ce`/`gate_da`/`gate_ee`/`gate_me`
are also wired into `content/taxonomy.json`'s `exams` map so they already show in the site's nav/footer/Home picker
with an empty "no papers yet" state - PYQ extraction (Stage E onward, `ingestion/HANDOFF_NEW_EXAM.md`) is the next phase.

## How to use (for the agent who extracts questions)
1. Read `tools/CONTENT_GUIDE.md` (rules, pipeline, gotchas) and the exam's `<id>.json`.
2. Key blocks: `pattern` (papers, sections, marks, negative marking) -> how to validate a paper's question count/marks; `syllabus` (unit level) -> chapter tags; `timeline` -> which cycle/year to start from; `extraction` (paper access, URLs found, key format, gotchas, first steps).
3. Register the exam in `content/taxonomy.json` (`exams`, chapter `exams` tags, `exam_syllabus`) before building; new subjects need new chapters.
4. Answers must be verified (official key + own check; see CONTENT_GUIDE rules 1-3). Coaching-site questions are only allowed as labelled bank questions per memory feedback-bank-sources; never as PYQs.

## Data quality: read this
- The first 8 files (iiser_iat, nest, upsc_cse, ssc_cgl, ssc_chsl, ssc_mts, nift, uceed) were researched more deeply (official bulletins). The other 50 were compiled from web-search summaries (official sites + coaching sites) with `confidence` set per file. **Numbers marked null or 'verify' are not confirmed. Re-check against the official notice before showing on the site.**
- Dates are for the latest cycle as of 2026-09-25; check `timeline`.

## Paper access tiers (where to start extracting)
- **A: public official papers**: safest to extract first (JEE Advanced, GATE CS/XL, IIT JAM x7, TIFR, CLAT, AILET, WBJEE, KCET, UPSC exams, NEET UG via NTA, NEST, CA Foundation...).
- **B: login-only / response sheets**: NTA exams (JEE Main, CUET, CSIR NET, UGC NET, GAT-B, CMAT), MHT CET, RRB. Follow CONTENT_GUIDE NTA notes.
- **C: not released / sample only**: bank exams, CAT/XAT, NEET PG, INI-CET, BITSAT, NATA... only labelled original/bank questions are possible.

| Cat | id | Exam | On site | Tier | Paper access | Mode | Official site |
|---|---|---|---|---|---|---|---|
| Engineering | `jee_main` | JEE Main | yes | B | login-only (response sheets) + coaching mirrors | CBT (Paper 2A drawing part on paper) | https://jeemain.nta.nic.in |
| Engineering | `jee_adv` | JEE Advanced | yes | A | public PDFs (official archive) | CBT | https://jeeadv.ac.in |
| Engineering | `bitsat` | BITSAT |  | C | not released (sample only) | CBT | https://www.bitsadmission.com |
| Engineering | `viteee` | VITEEE |  | C | sample papers only (verify) | CBT (remote/centre) | https://viteee.vit.ac.in |
| Engineering | `mht_cet` | MHT CET |  | B | login-only (candidate roll no + DOB at cetcell.mahacet.org: question paper, response sheet, key); coaching mirrors | CBT | https://cetcell.mahacet.org |
| Engineering | `wbjee` | WBJEE |  | A | public PDFs (official) + mirrors | Pen & paper (OMR) | https://wbjeeb.nic.in |
| Engineering | `kcet` | KCET |  | A | public (official) + mirrors | Pen & paper (OMR) | https://cetonline.karnataka.gov.in/kea |
| Engineering | `comedk` | COMEDK UGET |  | C | sample papers (verify) | CBT | https://www.comedk.org |
| Engineering | `gate_cs` | GATE Computer Science and IT (CS) |  | A | public PDFs (official) | CBT | https://gate2026.iitg.ac.in (organiser site changes yearly) |
| Engineering | `gate_ec` | GATE Electronics & Communication (EC) |  | A | public PDFs (official) | CBT | https://gate2026.iitg.ac.in (organiser site changes yearly) |
| Engineering | `gate_ce` | GATE Civil Engineering (CE) |  | A | public PDFs (official) | CBT | https://gate2026.iitg.ac.in (organiser site changes yearly) |
| Engineering | `gate_da` | GATE Data Science & AI (DA) |  | A | public PDFs (official) | CBT | https://gate2026.iitg.ac.in (organiser site changes yearly) |
| Engineering | `gate_ee` | GATE Electrical Engineering (EE) |  | A | public PDFs (official) | CBT | https://gate2026.iitg.ac.in (organiser site changes yearly) |
| Engineering | `gate_me` | GATE Mechanical Engineering (ME) |  | A | public PDFs (official) | CBT | https://gate2026.iitg.ac.in (organiser site changes yearly) |
| Science & Research | `gate_bt` | GATE Biotechnology (BT) |  | A | public PDFs (official, 2021-2026 directly linked from the current GATE site) | CBT | https://gate2027.iitm.ac.in |
| Medical | `neet_ug` | NEET UG |  | A | public PDFs (official) + coaching mirrors | Pen & paper (OMR) | https://neet.nta.nic.in |
| Medical | `neet_pg` | NEET PG |  | C | not released | CBT (single shift) | https://natboard.edu.in |
| Medical | `ini_cet` | INI-CET |  | C | not released | CBT | https://www.aiimsexams.ac.in |
| Science & Research | `tifr` | TIFR GS Biology (JGEEBILS) | yes | A | public PDFs (official) | CBT (+ subjective section) | https://www.tifr.res.in/academics |
| Science & Research | `gate_xl` | GATE Life Sciences (XL) | yes | A | public PDFs (official) + mirrors for older years | CBT | https://gate2026.iitg.ac.in |
| Science & Research | `jam_bt` | IIT JAM Biotechnology (BT) | yes | A | public PDFs (official, per-year JAM site) | CBT | https://jam2026.iitb.ac.in (2027: https://jam.iitkgp.ac.in) |
| Science & Research | `jam_cy` | IIT JAM Chemistry (CY) |  | A | public PDFs (official, per-year JAM site) | CBT | https://jam2026.iitb.ac.in (2027: https://jam.iitkgp.ac.in) |
| Science & Research | `jam_en` | IIT JAM Economics (EN) |  | A | public PDFs (official, per-year JAM site) | CBT | https://jam2026.iitb.ac.in (2027: https://jam.iitkgp.ac.in) |
| Science & Research | `jam_gg` | IIT JAM Geology (GG) |  | A | public PDFs (official, per-year JAM site) | CBT | https://jam2026.iitb.ac.in (2027: https://jam.iitkgp.ac.in) |
| Science & Research | `jam_ma` | IIT JAM Mathematics (MA) |  | A | public PDFs (official, per-year JAM site) | CBT | https://jam2026.iitb.ac.in (2027: https://jam.iitkgp.ac.in) |
| Science & Research | `jam_ms` | IIT JAM Mathematical Statistics (MS) |  | A | public PDFs (official, per-year JAM site) | CBT | https://jam2026.iitb.ac.in (2027: https://jam.iitkgp.ac.in) |
| Science & Research | `jam_ph` | IIT JAM Physics (PH) |  | A | public PDFs (official, per-year JAM site) | CBT | https://jam2026.iitb.ac.in (2027: https://jam.iitkgp.ac.in) |
| Science & Research | `gatb` | GAT-B / BET | yes | B | login-only / response sheets | CBT | https://exams.nta.nic.in/gat-bet/ |
| Science & Research | `iiser_iat` | IISER Aptitude Test (IAT) |  | A | public PDFs | CBT | https://www.iiseradmission.in |
| Science & Research | `nest` | NEST |  | A | public PDFs | CBT | https://www.nestexam.in |
| Science & Research | `cuet_ug` | CUET UG |  | B | login-only | CBT | https://cuet.nta.nic.in |
| Science & Research | `cuet_pg` | CUET PG |  | B | login-only | CBT | https://exams.nta.nic.in/cuet-pg/ |
| Science & Research | `csir_net` | CSIR NET |  | B | login-only after 2019; older papers public (CSIR) | CBT | https://csirnet.nta.nic.in |
| Science & Research | `ugc_net` | UGC NET |  | B | login-only | CBT | https://ugcnet.nta.nic.in |
| Science & Research | `jest` | JEST |  | A | public PDFs (verify) | CBT (TCS in dual mode) | https://www.jest.org.in |
| Science & Research | `icmr_jrf` | ICMR JRF |  | C | not released | CBT | https://www.icmr.gov.in |
| Law | `clat` | CLAT |  | A | public PDFs (official) + mirrors | Pen & paper (OMR) | https://consortiumofnlus.ac.in |
| Law | `ailet` | AILET |  | A | public PDFs (official) | Pen & paper | https://nationallawuniversitydelhi.in |
| Management | `cat` | CAT |  | C | not released | CBT | https://iimcat.ac.in |
| Management | `xat` | XAT |  | C | not released | CBT | https://xatonline.in |
| Management | `cmat` | CMAT |  | B | login-only | CBT | https://cmat.nta.nic.in |
| Management | `snap` | SNAP |  | C | sample only | CBT | https://www.snaptest.org |
| Management | `nmat` | NMAT |  | C | sample only | CBT (computer-adaptive, section order choice) | https://www.mba.com/exams/nmat |
| Management | `ipmat` | IPMAT (IIM Indore) |  | B | partial (verify) | CBT | https://www.iimidr.ac.in |
| Civil Services & Defence | `upsc_cse` | UPSC Civil Services (CSE) |  | A | public PDFs | Pen & paper (OMR) for Prelims; written descriptive for Mains; Interview | https://upsc.gov.in |
| Civil Services & Defence | `upsc_ese` | UPSC Engineering Services (ESE) |  | A | public PDFs (official) | Pen & paper (prelims OMR, mains descriptive) | https://upsc.gov.in |
| Civil Services & Defence | `nda` | UPSC NDA & NA |  | A | public PDFs (official) + mirrors | Pen & paper (OMR) | https://upsc.gov.in |
| Civil Services & Defence | `cds` | UPSC CDS |  | A | public PDFs (official) + mirrors | Pen & paper (OMR) | https://upsc.gov.in |
| Civil Services & Defence | `afcat` | AFCAT |  | C | not released | CBT | https://afcat.cdac.in |
| SSC | `ssc_cgl` | SSC CGL |  | B | login-only (response sheets). SSC uploads 'Tentative Answer Keys along with Question Paper(s)' / candidate response sheets per shift behind candidate login for a few days (CGL 2025 Tier-I: 16-19 Oct 2025, ₹50 per challenged question); final keys are also login-only and time-limited. No public official PDF archive of papers found on ssc.gov.in. | CBT | https://ssc.gov.in |
| SSC | `ssc_chsl` | SSC CHSL |  | B | login-only (response sheets). SSC releases 'Tentative Answer Keys along with Candidates' Response Sheets' per shift behind candidate login for a few days; final keys likewise login-only and time-limited. No public official paper PDFs found. | CBT | https://ssc.gov.in |
| SSC | `ssc_mts` | SSC MTS |  | B | login-only (response sheets). SSC releases tentative answer keys with candidates' response sheets per shift behind candidate login for a few days; no public official paper PDFs found. | CBT | https://ssc.gov.in |
| Banking | `ibps_po` | IBPS PO |  | C | not released | CBT | https://www.ibps.in |
| Banking | `ibps_clerk` | IBPS Clerk |  | C | not released | CBT | https://www.ibps.in |
| Banking | `sbi_po` | SBI PO |  | C | not released | CBT | https://sbi.bank.in/web/careers |
| Banking | `sbi_clerk` | SBI Clerk |  | C | not released | CBT | https://sbi.bank.in/web/careers |
| Banking | `rbi_grade_b` | RBI Grade B |  | C | not released | CBT | https://opportunities.rbi.org.in |
| Railways | `rrb_ntpc` | RRB NTPC |  | B | login-only | CBT | https://www.rrbcdg.gov.in |
| Railways | `rrb_group_d` | RRB Group D |  | B | login-only | CBT | https://www.rrbcdg.gov.in |
| Teaching | `ctet` | CTET |  | A | public (verify) | CBT (offline in some cycles; verify) | https://ctet.nic.in |
| Design | `nift` | NIFT Entrance |  | C | not released | Hybrid | https://exams.nta.nic.in/niftee/ |
| Design | `uceed` | UCEED |  | A | public PDFs | Hybrid | https://www.uceed.iitb.ac.in |
| Design | `nata` | NATA |  | C | sample papers only | Part A drawing offline, Part B online adaptive | https://www.nata.in |
| Commerce | `ca_foundation` | CA Foundation |  | A | public PDFs (official ICAI) | Offline (pen & paper) | https://www.icai.org |
