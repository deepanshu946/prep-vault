# Master Cheatsheet Generation Plan & Pipeline Playbook (v2)

This document is the single source of truth for generating high-precision, visually rich, exam-aligned cheatsheets across all 56+ exams in `content/taxonomy.json`. Quality and accuracy come first—every formula, diagram, and label must be verified end-to-end before publishing.

---

## 1. Exam Rollout Roadmap

1. **Phase 1 — JEE Main Maths (`jee_main` / `math`)**: 14 chapters (research briefs already exist in `content/learn/research/jee_main/math/`).
2. **Phase 2 — GATE Life Sciences & Top GATE Exams**: `gate_xl`, followed by `gate_cs`, `gate_ec`, `gate_ee`, `gate_me` (and `gate_da`).
3. **Phase 3 — All SSC Exams**: `ssc_cgl`, `ssc_chsl`, `ssc_cpo`, `ssc_gd`, `ssc_je`, `ssc_mts`.
4. **Phase 4 — All IIT JAM Exams**: `jam_ph`, `jam_ma`, `jam_cy`, `jam_bt`, `jam_ms`, `jam_gg`, `jam_en`.
5. **Phase 5 — CAT (`cat`)**: Quant, DILR, VARC.
6. **Phase 6 — UPSC**: `upsc_cse`, `upsc_ese`.
7. **Phase 7+ — Remaining Site Exams & Optional Rebuilds**:
   - Medical & Science UG: `neet_ug`, `jee_adv`, `cuet_ug`, `kcet`, `wbjee`, `iiser_iat`, `nest`, `viteee`, `comedk`, `mht_cet`
   - Banking & Regulatory: `ibps_po`, `ibps_clerk`, `ibps_rrb`, `ibps_so`, `sbi_po`, `sbi_clerk`, `rbi_grade_b`, `nabard_gr_a`
   - Railways & Defence: `rrb_ntpc`, `rrb_je`, `rrb_alp`, `rrb_group_d`, `rrb_technician`, `rpf_si`, `rpf_constable`, `nda`, `cds`, `afcat`, `capf_ac`, `ib_acio`
   - Law, Commerce, Design, PG Med & Remaining GATE: `clat`, `clat_pg`, `ailet`, `ca_foundation`, `ipmat`, `jipmat`, `nmat`, `snap`, `xat`, `cmat`, `neet_pg`, `ini_cet`, `fmge`, `neet_mds`, `gatb`, `ugc_net`, `ctet`, `uppsc_pcs`, and remaining `gate_*` / `tifr` exams.
   - *Optional v2 upgrade*: Rebuild earlier MSc Physics sheets (`csir_net`, `gate_ph`, `jest`, `tifr_ph`) to fix hand-coded diagram axes/labels and single-line formula wrapping.

---

## 2. Visual Identity, Layout & Formula Rules

### A. Per-Exam Index/Cover Page (Page 1)
- Every exam gets its own **distinct Page 1 cover layout** in `tools/notes/covers.mjs`, kept 100% consistent across all chapters and subjects of that exam, and changed when moving to the next exam.
- Page 1 always serves as the chapter's index: chapter number & title, syllabus/textbook chips, lede, numbered Table of Contents with exact page numbers, "How to use this sheet", and color legend.

### B. Fixed Per-Subject Color Palettes
- Within any multi-subject exam, **each subject has ONE fixed signature palette** in `tools/notes/themes.mjs` (`SUBJECT_PALETTE`). Switching from Physics (`ocean`) to Chemistry (`emerald`) to Maths (`plum`) to Biology (`rose`) changes the color palette cleanly while keeping the exam's Page 1 layout identical.

### C. Shaded Single-Line Formula Cards & Flexible Bento Grid
- **No mid-line formula wrapping**: Every equation inside `.f` sits inside `.fe .eq` with `white-space: nowrap` and a **very light subject-tinted highlight band + subtle soft shadow** (`color-mix(in srgb, var(--acc-soft) 55%, #fff)`).
- **Variable-width 12-column Bento Grid**: Use `bento(span(N, ...), ...)` from `tools/notes/base.mjs` instead of forcing every card into `grid3`. Wide formulas automatically get `span(6)`, `span(7)`, `span(8)`, or `span(12)` so every equation renders cleanly on **one unbroken line**.
- **Comprehensive Revision Sheet Standard (v2.1+)**: Starting from GATE XL onward, sheets are **complete last-minute revision guides** rather than minimal formula cards:
  - **Variable Page Length (Typically 8–13 pages for major Bio/Chem/STEM chapters, 6–9 pages for lighter units)**: Explain every subtopic descriptively in concise, crystal-clear prose + bullet points so a student can read the sheet right before the exam and cover 100% of the syllabus without needing a textbook open.
  - **Biology Diagram Standard (6–10 Zoom-Proof Diagrams per Chapter)**: Never compromise on Biology diagrams. Every key structure, organelle, pathway, cycle, physiological system, or experimental technique gets a crisp, zoom-proof vector diagram with **every part accurately labelled** AND a **concise explanation of its key points/mechanism** placed beside or directly beneath the figure.

---

## 3. Sheet Anatomy & Content Standards

Every sheet should feel like a complete, self-contained visual & conceptual reference—not a cramped dump of isolated formulas:

1. **Header & Exam Pattern Strip (`{{HEADER}}` + `PATTERN`)**:
   - Shows chapter weightage tier, dominant subtopics, and how the exam asks it (MCQ / Numerical / Assertion-Reason / Match-the-Following).
2. **Big-Picture Concept Map (`MAP`)**:
   - At the start of the sheet, a Flowchart/Concept Map (via `flowfig.py`) showing how all subtopics connect.
3. **Subtopic Sections (`h3` → `C` → `DEF` → `F` / `bento` → `DERIVE` / `STEPS` / `VS` / `GALLERY`)**:
   - Explain the physical/mathematical/biological *intuition* first (`C`, `DEF`), then shaded single-line formula cards (`F`), derivations (`DERIVE`), method templates (`STEPS`), side-by-side comparisons (`VS`), and dedicated diagram/graph galleries (`GALLERY`).
   - Add `NCERT` / `SOURCE` callout boxes for direct textbook lines (critical for NEET Bio, GATE XL, UPSC, Chemistry) and `DIMCHK` for dimensional/limiting-case/sign-convention checks.
   - For Non-STEM exams (UPSC, SSC GS/History/Polity, Law, CAT VARC): use `TIMELINE`, `MATRIX`, `MAP`, `VS`, `STEPS`, and `SOURCE` heavily so concepts are structured visually.
4. **Worked Examples (`ex`)**:
   - Variable count by chapter weightage: **2–3** for low-weightage chapters, **4–6** for high-weightage chapters.
   - Mirror real PYQ archetypes with **Thought Process + Shortcut/Trap** rather than raw algebra.
5. **Last-Minute Checklist (`PTS` / `.check`) + `{{CTA}}`**.

---

## 4. Installed Toolset & How to Use Each Tool to Maximum Advantage

All Python tools run under **`/opt/anaconda3/bin/python3`** (which has `matplotlib`, `scipy`, `numpy`, `sympy`, `rdkit`, `schemdraw`, `graphviz`, `lxml`, `PIL` installed). System binaries: **`dot`** (Graphviz 16.1.2), **`svgo`** (4.1.0), **`node`**, **`pdftoppm`**, **`pdfinfo`**, and **Google Chrome** (headless).

### Diagram Tool Decision Matrix (NEVER hand-code raw SVG paths for plots, circuits, molecules, or flowcharts)

| Diagram Need | Tool to Use | Why & Best Practices |
| :--- | :--- | :--- |
| **2D/3D Plots, Curves, Phase/Bode/Thermo/Stats Graphs** | `tools/notes/plotfig.py` (`Matplotlib` + `SciPy`) | Guarantees mathematically exact curves, real x/y axes with arrowheads, ticks, and axis labels (`data-kind="plot"`). Pass `theme='<id>'` so curve colors match the sheet. |
| **Circuits, Op-Amps, Logic Gates, R-L-C / Bridges** | `tools/notes/circuitfig.py` (`schemdraw`) | Crisp standard IEEE/IEC circuit symbols with automatic wire routing and clean labels. |
| **Concept Maps, Pathways, Reaction Maps, Automata, Trees, Flowcharts** | `tools/notes/flowfig.py` (`Graphviz dot`) | Automatic node placement and edge routing with zero label overlap. Use `rankdir='LR'` for wide maps and `'TB'` for vertical hierarchies. |
| **Organic Molecules & Reaction Schemes** | `tools/notes/molfig.py` (`RDKit`) | Chemically accurate 2D skeletal structures, stereochemistry wedges, and balanced reaction arrows. |
| **Biology / Anatomy / Cell / Botany Diagrams** | `tools/notes/biofig.py` (Option 1 Hybrid) | **Zoom-proof**: Load a verified open-license scientific SVG (BioIcons, Servier Medical Art, OpenStax, Wikimedia CC0/CC-BY), normalize viewBox & palette, and overlay crisp vector leader-lines + pure SVG `<text>` callouts. |
| **Simple Geometric Schematics / FBDs / Optics Rays** | `tools/notes/figlib.mjs` | Use `arrow`, `dim`, `ground`, `spring`, `fieldLines`, `fx` helpers. Keep all `<text>` plain Unicode (no `$` math), inside `viewBox`, and non-overlapping. |

### Biology Option 1 Workflow (Step-by-Step)
1. Source a clean CC0/CC-BY vector SVG from **BioIcons**, **Servier Medical Art**, **OpenStax**, or **Wikimedia Commons** (save under `tools/notes/sheets/figs/raw/`).
2. Write a small JSON callout spec (`viewBox`, `aria_label`, optional `color_map`, and `labels: [{ text, target: [x, y], pos: [x, y], align }]`).
3. Run:
   ```bash
   /opt/anaconda3/bin/python3 tools/notes/biofig.py \
     --svg tools/notes/sheets/figs/raw/<name>.svg \
     --spec tools/notes/sheets/figs/raw/<name>.json \
     --out tools/notes/sheets/figs/<name>.clean.svg \
     --theme rose
   ```
4. Embed the resulting SVG into the chapter's `figs/*.mjs` module. Every label is pure SVG vector text—100% sharp at 500% zoom.

---

## 5. Deep Research Dossier Protocol

Before writing *any* sheet, create a **Chapter Research Dossier** under `content/learn/research/<exam>/<subject>/<chapter>.md`:
1. **Local Syllabus & PYQ Mining**:
   - Read `content/taxonomy.json` (`exam_syllabus.<exam>`) for exact chapter & subtopic slugs.
   - Query `content/pyq/<exam>/*.json` for tagged PYQ counts, subtopic distribution, difficulty, and representative stems.
2. **Web Search Fallback Rule (Mandatory for Sparse/0-PYQ Exams)**:
   - Whenever `content/pyq/<exam>/` has **0 files or sparse/untagged coverage** (e.g., `upsc_ese`, `gate_da`, `cat`, `ssc_*`, `jam_*`), perform structured **web search** on:
     - Official exam conducting body syllabus PDF / notification
     - Topic-wise weightage & previous 5–10 year trend analyses
     - Standard reference textbooks (e.g., NCERT, Griffiths, Lehninger, Laxmikanth, Arun Sharma)
     - High-yield traps, recent pattern shifts, and common numerical/conceptual archetypes
3. **Dossier Contents**: Verified syllabus scope, subtopic revision order, complete formula/concept list (checked two ways), diagram blueprint (which tool draws each figure), traps, and PYQ archetypes.

---

## 6. Token-Optimized 3-Layer Verification Pipeline

1. **Layer 1 — Automated Chrome DOM + SVG Linter (0 LLM Tokens)**
   - Runs automatically inside `node tools/notes/build_sheet.mjs <subject>/<chapter> --exam <exam>`.
   - Catches: formula line-wrapping, formula horizontal overflow, page footer overflow, horizontal page overflow, SVG `<text>` clipping outside `viewBox`, pairwise `<text>` overlaps, raw ASCII math (`^`, `_`, `$`) in SVGs, missing plot axes, and unrendered LaTeX.
   - **Rule**: Fix all Layer-1 WARNs before invoking any verifier agent.

2. **Layer 2 — Automated Dossier, Structure & Python Math Checker (0 LLM Tokens)**
   - Runs automatically inside `build_sheet.mjs` via `tools/notes/layer2_check.mjs` (skip only with `--no-layer2`).
   - Checks:
     1. **Dossier-to-sheet coverage**: verifies headings from `content/learn/research/<exam>/...` are matched in the rendered sheet text.
     2. **Revision depth & structure**: counts non-logo SVG diagrams, worked examples (`.ex`), `PATTERN`, `MAP`, checklist, page depth, empty SVGs, and duplicate SVG element IDs.
     3. **HTML/text sanity**: catches accidental `undefined`, `NaN`, `{{TOKEN}}`, or `TODO`/`TBD`/`FIXME`.
     4. **Companion Python assertion check**: automatically executes `tools/notes/checks/<exam>-<subject>-<chapter>.py` if present (recompute worked examples, units, limiting cases, and balanced equations with `sympy`/`numpy`/`chemcheck.py`).
   - **Rule**: Fix all Layer-2 WARNs before invoking Layer 3.

3. **Layer 3 — Contact-Sheet Visual + Domain Verifier Agent (70–85% Fewer Vision Tokens)**
   - `build_sheet.mjs` automatically runs `tools/notes/make_contact_sheet.py`, which performs a **0-token pixel pre-filter** (near-blank pages, large empty bottom bands, edge-ink clipping) and stitches all rendered pages into 2–3 labeled JPEG contact sheets (`tools/notes/out/<name>-grid-K.jpg`, 2×2 or 3×2 tiles).
   - Invoke one **lean** verifier/builder subagent (prefer a stripped-down `define_subagent` type with an inline 15-line template over `TypeName: "self"`, so builders do not re-read `MASTER_PLAN.md` or old sheets on every run):
     - The Research Dossier path + the generated sheet `.mjs` path
     - The **compact contact-sheet grids** (`-grid-K.jpg`) read explicitly with `MediaResolution: "medium"` (never `"high"` on the grid pass)
   - Verifier checks:
     1. **Completeness**: Every dossier concept/formula/diagram is present.
     2. **Scientific & Diagram Accuracy**: Axes, arrows, FBD directions, chemical valencies, biological structures, and callout labels are 100% accurate.
     3. **Visual Polish**: Balanced pages, legible formulas, zero cramped text, clean shaded equations.
   - *Exception-only zoom*: Only open individual full-page PNGs (`-p-N.png`) at `MediaResolution: "high"` (or re-render a `--dpi 150` crop) for specific diagrams/pages that look ambiguous on the contact sheet. Loop fixes → rebuild → re-verify until **0 issues** remain.
   - *Zero-token reuse & batching*: Map exact/near-exact overlapping chapters (GATE GA, EC→EE, Eng Math, and **all canonical `sheets/shared/` SSC/Banking/Railways/Defence topics**) directly in `SHARED_SHEET_MAP` inside `tools/notes/sheetlib.mjs` instead of spawning builder subagents. Skip full Layer-3 visual QA on `reused=yes` sheets (only check Page 1 cover once per exam).
   - *Model tiering*: Reused chapters = **0 LLM tokens** (Node/Chrome only via `batch_build.mjs`); lighter factual/GA/English chapters = faster/cheaper model tier; heavy STEM/diagram-rich chapters = `Gemini Helium (Low)`. For 0-PYQ exams, run **1 batched web search per exam**, not inside every chapter subagent.
   - *Shared presets & quiet wave builds*: Import `tools/notes/fig_presets.py` in `gen_*_figs.py` (removes boilerplate & auto-namespaces SVG IDs). Prefer write-only builders → orchestrator runs `node tools/notes/batch_build.mjs --exam <exam> <ch1> <ch2> ...` (`--quiet`, 0 LLM tokens, `<65%` non-last-page fill threshold) → wake a builder **only** if a chapter emits a WARN. Batch orchestrator status updates per completed wave.

---

## 7. End-to-End Chapter SOP

```bash
# 1. Research: Mine content/pyq/<exam>/ + web search (if sparse) -> save dossier
#    content/learn/research/<exam>/<subject>/<chapter>.md

# 2. Diagrams: Generate SVGs using plotfig.py / circuitfig.py / flowfig.py / molfig.py / biofig.py
#    -> export in tools/notes/sheets/figs/<exam>-<subject>-<chapter>.mjs

# 3. Author sheet: tools/notes/sheets/<exam>/<subject>-<chapter>.mjs (or sheets/<subject>-<chapter>.mjs)
#    Use bento(), span(), F(), MAP(), PATTERN(), GALLERY(), TIMELINE(), MATRIX(), NCERT(), ex()

# 4. Build + Layer 1 Lint (0 tokens):
node tools/notes/build_sheet.mjs <subject>/<chapter> --exam <exam> --dpi 75

# 5. Layer 2 (Python math check) + Layer 3 (Visual + Domain Verifier Agent on PNGs)
#    Fix any issues -> re-run build_sheet.mjs until 0 WARNs & 0 verifier issues

# 6. Publish (only after user approves the PDF — always pass --only):
node tools/notes/publish_web.mjs --exam <exam> --only <subject>/<chapter>
```

---

## 8. Post-Approval Publishing & GitHub Deployment

Right after the user approves a generated PDF, publish and deploy it end-to-end:

1. **Export only the approved chapter(s) to the web Learn tab** (always pass `--only` so older published sheets are not unnecessarily rewritten):
   ```bash
   node tools/notes/publish_web.mjs --exam <exam> --only <subject>/<chapter>
   ```
   This writes `Prep-Vault-<Exam>-<Subject>-<NN>-<Chapter>.pdf`, `...-pages.zip`, `<subject>-<chapter>/p-N.jpg`, and `thumb.jpg` under `web/public/learn/<exam>/`, and updates `web/public/learn/index.json`.

2. **Check `git status`** (never commit `tools/notes/out/` build artifacts).

3. **Stage, commit, and push to `origin main`** (triggers live Cloudflare Pages/Worker deployment):
   ```bash
   git add tools/notes/ web/public/learn/
   git commit -m "learn(<exam>): publish <subject>/<chapter> cheat sheet"
   git push origin main
   ```

4. **Optional post-deploy SEO ping**:
   ```bash
   cd web && npm run indexnow
   ```
