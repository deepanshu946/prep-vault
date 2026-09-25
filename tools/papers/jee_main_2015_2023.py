"""JEE Main 2015-2023: every shift listed in tools/jee_main_sources.json for those years, built from the local PDFs in sources/jee/ (resumable: papers already written are kept,
unless --rebuild). Papers that fail a check are skipped and listed; see reports/jee_2015_2023_subjects.json.
Usage: python3 tools/papers/jee_main_2015_2023.py [--rebuild] [year ...]"""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from jee_main import build_year

rebuild = "--rebuild" in sys.argv
for year in [int(a) for a in sys.argv[1:] if a.isdigit()] or range(2015, 2024):
    slugs, skipped = build_year(year, resume=not rebuild)
    print(f"== {year}: {len(slugs)} papers, skipped {skipped}", flush=True)
