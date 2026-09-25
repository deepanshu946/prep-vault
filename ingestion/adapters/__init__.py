"""Adapters: source -> canonical records. Each module exposes NAME, VERSION and
extract(job, out_dir) -> {"records": [...], "raw": {...}, "scanned_pages": [...]}.
To add a source (OCR, web page, book, CSV...), write one module and register it here."""
from . import legacy, pdf

ADAPTERS = {pdf.NAME: pdf, legacy.NAME: legacy}


def pick(path):
    """Default adapter for an input path."""
    p = str(path).lower()
    if p.endswith(".pdf"):
        return pdf
    if p.endswith(".json") or p.rstrip("/").endswith("content"):
        return legacy
    raise ValueError(f"no adapter for {path}")
