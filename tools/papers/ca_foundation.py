"""CA Foundation Papers 3 and 4 (ICAI MCQ booklets): content/pyq/ca_foundation/*.json assembled from the tracked per-paper data in tools/ca_foundation_data/
(reader output, verified key, subject, tags). No GPU or model here; the extraction stages are in tools/ca_foundation*.py (see the docstring of tools/ca_foundation_build.py)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import ca_foundation_build

if __name__ == "__main__":
    ca_foundation_build.assemble()
