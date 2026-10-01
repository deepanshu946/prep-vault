"""Question bank (web): MedMCQA intact records (tools/medmcqa_to_sources.py) for NEET PG. Bulk build: tools/webbank.py."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from webbank import write

write("medmcqa", "neet_pg")
