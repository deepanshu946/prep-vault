"""Question bank (web): MedMCQA intact records (tools/medmcqa_to_sources.py) for NEET PG. Bulk build: tools/webbank.py.
bge-base embeddings (chapter accuracy on hand-checked questions: 59.5% vs 56.0% with the MiniLM default); delete reports/embed_tag_work/neet_pg when switching model."""
import os, sys
os.environ.setdefault("TAG_MODEL", "BAAI/bge-base-en-v1.5")
sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from webbank import write

write("medmcqa", "neet_pg")
