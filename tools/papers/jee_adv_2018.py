"""JEE Advanced 2018: paper 1 only (the registered pilot; tools/jee_adv_sources.json lists both papers). resume=True keeps papers already built, so no PDFs/network are needed."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from jee_adv import build_year

build_year(2018, only={1}, resume=True)
