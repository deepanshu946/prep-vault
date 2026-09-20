"""JEE Main 2026: every shift listed in tools/jee_main_sources.json, built by tools/jee_main.py / tools/jee_nta.py."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from jee_main import build_year

build_year(2026)
