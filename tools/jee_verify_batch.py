"""Batch verification of built JEE Main papers: python3 tools/jee_verify_batch.py <out_dir> [paper ...]   (default: every content/pyq/jee_main paper of 2015-2023)
Automated checks per paper (structure by year, answer types, degenerate answer distribution, images, review.todo == questions, registration, subject evidence)
and contact sheets for the eye check: first and last question of every subject block, two papers per sheet -> <out_dir>/sheet_NN.png and sheets.txt."""
import collections, json, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO)); sys.path.insert(0, str(REPO / "tools"))
from ingestion import review  # noqa: E402
import jee_montage as M  # noqa: E402

out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
args = sys.argv[2:]
years = [a for a in args if len(a) == 4 and a.isdigit()]  # a 4-digit argument selects a year; otherwise arguments are paper ids
papers = [a for a in args if a not in years] or sorted(p.stem for p in (REPO / "content/pyq/jee_main").glob("*.json") if 2015 <= int(p.stem[:4]) <= 2023 and (not years or p.stem[:4] in years))
sources = json.loads((REPO / "content/sources.json").read_text())
registered = {f for s in sources.values() if isinstance(s, dict) for f in s.get("files", [])}
evidence = json.loads((REPO / "reports/jee_2015_2023_subjects.json").read_text())
SPEC = lambda y: (90, 30, 0, 360) if y <= 2019 else (75, 20, 5, 300) if y == 2020 else (90, 20, 10, 300)  # questions, MCQ, NAT per subject, total marks
problems, sheet_items = [], []
for slug in papers:
    y = int(slug[:4]); d = json.loads((REPO / f"content/pyq/jee_main/{slug}.json").read_text()); qs, m = d["questions"], d["meta"]
    nq, nm, nn, total = SPEC(y)
    bad = []
    if len(qs) != nq: bad.append(f"{len(qs)} questions, expected {nq}")
    if m["total_marks"] != total: bad.append(f"total_marks {m['total_marks']} != {total}")
    per = nq // 3
    blocks = [qs[i * per:(i + 1) * per] for i in range(3)]
    if len({b[0]["subject"] for b in blocks}) != 3 or any(len({q["subject"] for q in b}) != 1 for b in blocks): bad.append("subject blocks not 3 clean ranges of %d" % per)
    for b in blocks:
        if [q["type"] for q in b] != ["mcq"] * nm + ["nat"] * nn: bad.append("type pattern differs from the year's structure"); break
    if [q["number"] for q in qs] != list(range(1, nq + 1)): bad.append("numbers not 1..n")
    for q in qs:
        if q["type"] == "mcq" and not q.get("dropped") and q["answer"] not in (0, 1, 2, 3): bad.append(f"q{q['number']} mcq answer {q['answer']!r}")
        if q["type"] == "nat" and not q.get("dropped") and not isinstance(q["answer"], (int, float, dict)): bad.append(f"q{q['number']} nat answer {q['answer']!r}")
        if q["negative"] != (1 if q["type"] == "mcq" else (1 if y >= 2022 else 0)) and not (y >= 2025): bad.append(f"q{q['number']} negative {q['negative']}")
        p = REPO / "content" / q["stem"][q["stem"].index("(") + 1:-1]
        if not p.exists() or p.stat().st_size > 200_000: bad.append(f"image {p.name} missing/too big")
    mc = collections.Counter(q["answer"] for q in qs if q["type"] == "mcq" and not q.get("dropped"))
    if mc and max(mc.values()) > 0.6 * sum(mc.values()): bad.append(f"degenerate answer distribution {dict(mc)}")
    if len(review.todo(d)) != len(qs): bad.append("review.todo != questions")
    if f"pyq/jee_main/{slug}.json" not in registered: bad.append("not registered in sources.json")
    if evidence.get(slug, {}).get("status") != "ok": bad.append(f"subject evidence {evidence.get(slug, {}).get('status')}")
    dropped = [q["number"] for q in qs if q.get("dropped")]
    print(f"{slug}: {'OK' if not bad else 'PROBLEM ' + '; '.join(bad)}{'  dropped ' + str(dropped) if dropped else ''}")
    if bad: problems.append(slug)
    pick = [b[i] for b in blocks for i in (0, -1)]
    sheet_items.append((slug, [str(REPO / "content" / q["stem"][q["stem"].index("(") + 1:-1]) for q in pick], [q["number"] for q in pick]))
lines = []
for k in range(0, len(sheet_items), 2):
    grp = sheet_items[k:k + 2]
    M.montage(str(out / f"sheet_{k // 2:02d}.png"), [p for _, ps, _ in grp for p in ps], cols=3, half=True)
    lines.append(f"sheet_{k // 2:02d}.png: " + " | ".join(f"{s} q{nums}" for s, _, nums in grp))
(out / "sheets.txt").write_text("\n".join(lines) + "\n")
print(f"\n{len(papers)} papers, {len(problems)} with problems: {problems}\n{len(lines)} sheets in {out}")
