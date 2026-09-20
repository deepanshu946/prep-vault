"""JEE Advanced 2025: both papers listed in tools/jee_adv_sources.json, built by tools/jee_adv.py."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from jee_adv import build_year

build_year(2025)
