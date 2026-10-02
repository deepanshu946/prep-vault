"""CAT PYQs of one year (every slot in sources/cat/manifest.jsonl that is not held), built by tools/cat.py from the candidate response sheets.
A paper whose content/pyq/cat/<paper>.json already exists is left as it is (it may already hold reviewed text): rebuild with CAT_REBUILD=1.
PyMuPDF and sources/cat/raw/*.pdf (tools/cat_fetch_sources.py) are needed only for a paper that has to be built."""
import json, os, sys
from pathlib import Path

TOOLS = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(TOOLS))

REPO = TOOLS.parent


def main(year):
    rows = [json.loads(l) for l in (REPO / "sources/cat/manifest.jsonl").read_text().splitlines()]
    for r in rows:
        if not r["date"].startswith(str(year)) or r.get("hold"):
            continue
        slug = f"{r['date'].replace('-', '')}s{r['slot']}"
        if (REPO / "content/pyq/cat" / f"{slug}.json").exists() and not os.environ.get("CAT_REBUILD"):
            print(f"cat {slug}: exists, kept")
            continue
        import cat  # needs PyMuPDF
        cat.build_paper(r["id"], r)
        print(f"cat {slug}: built")
    import cat_solutions  # stored Hitbullseye explanations + review flags -> content (plain JSON work, no PyMuPDF)
    cat_solutions.apply()
