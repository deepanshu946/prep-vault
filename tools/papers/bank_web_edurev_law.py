"""Question bank (web): EduRev law tests and note pages for CLAT UG / AILET (`clat` pool) and CLAT PG / LL.M. (`clat_pg` pool). Bulk build: tools/webbank.py.
Sources: tools/law_edurev.py (catalogue) -> tools/law_scrape.py + tools/law_notes.py -> sources/web/edurev/{clat,clat_pg}/; chapter labels from the courses' topic names
(tools/law_labels.py), the rest by the embedding classifier; EduRev's explanation is kept. No LLM, no hand-written solutions. Registers its files in content/sources.json.
    python3 tools/papers/bank_web_edurev_law.py clat|clat_pg
"""
import json, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools"))
from webbank import write  # noqa: E402

exam = sys.argv[1]
qs = write("edurev", exam)
pat = "clat_lw-*.json" if exam == "clat" else "clat_pg_lp-*.json"
files = sorted(f"bank/web_edurev/{f.name}" for f in (REPO / "content/bank/web_edurev").glob(pat))
reg_path = REPO / "content/sources.json"
reg = json.loads(reg_path.read_text())
reg[f"bank_edurev_{exam}"] = {
    "kind": "bank", "name": {"clat": "EduRev CLAT UG / AILET practice questions (English, GK, Legal, Logical, Quant)", "clat_pg": "EduRev CLAT PG / LL.M. law practice questions"}[exam],
    "paper_url": "https://edurev.in/clat-ug-exam" if exam == "clat" else "https://edurev.in/clat-pg-exam",
    "license": "Questions from EduRev tests and note pages listed for these exams (per-question source_url); answer key and explanation as published there, checked for consistency; excludes PYQs",
    "builder": "tools/papers/bank_web_edurev_" + exam + ".py", "files": files, "status": "live"}
reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")
print(exam, len(qs), "questions in", len(files), "files")
