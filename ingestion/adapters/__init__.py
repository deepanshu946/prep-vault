"""Adapters: source -> canonical records. Each module exposes NAME, VERSION and
extract(job, out_dir) -> {"records": [...], "raw": {...}, "scanned_pages": [...]}.
To add a source (OCR, web page, book, CSV...), write one module and register it here."""
from . import legacy, pdf, vlm

ADAPTERS = {pdf.NAME: pdf, legacy.NAME: legacy, vlm.NAME: vlm}


def pick(path, name=None):
    """Adapter by name (--adapter) or by input path."""
    if name:
        return ADAPTERS[name]
    p = str(path).lower()
    if p.endswith(".pdf"):
        return pdf
    if p.endswith(".json") or p.rstrip("/").endswith("content"):
        return legacy
    raise ValueError(f"no adapter for {path}")
