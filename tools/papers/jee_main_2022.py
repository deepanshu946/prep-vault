"""JEE Main 2022: every shift in tools/jee_main_sources.json, built by tools/jee_main.py. resume=True: papers already in content/pyq/jee_main are kept,
so a plain `build_all.py` needs no source PDFs and no network (rebuild a paper: delete its JSON, or run tools/papers/jee_main_2015_2023.py --rebuild 2022)."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from jee_main import build_year

build_year(2022, resume=True)
