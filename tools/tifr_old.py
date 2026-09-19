"""Text drafts for the old TIFR papers (2011-2016) in the shape write_paper() expects: {n: {stem, options}}.
Wrapped PDF lines are joined; stems/options that come out empty or garbled are overridden by hand in the builder (explicit stem/options in the row)."""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from tifr_old_text import parse


def old_draft(year):
    return {n: {"stem": re.sub(r"\s*\n\s*", " ", q["stem"]).strip(), "options": [re.sub(r"\s+", " ", o.split("Answer sheet template")[0]).strip() for o in q["options"]]}
            for n, q in parse(year).items()}
