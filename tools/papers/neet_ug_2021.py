"""NEET UG 2021: one image per question + key (tools/papers/neet_ug_aakash.py); text from tools/jee_text/neet_ug/2021.json via tools/jee_text.py apply."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent))
from neet_ug_aakash import build
build("2021")
