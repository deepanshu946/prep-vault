"""Canonical question record: the one shape every adapter emits and every later stage consumes.

{
  "id":       "jam_bt-2023-q15",                 # stable; adapters derive it from exam/paper/number (or source ids)
  "schema":   1,
  "exam":     {"id": "jam_bt", "year": 2023, "paper": null, "section": "A"} | null,   # the paper it was set in (PYQ)
  "exam_tags": ["jam_bt"],                        # exams it is practice for (PYQ: its own exam; bank: any)
  "number":   15,                                # printed question number, null if the source has none
  "type":     "mcq" | "msq" | "nat" | "subjective",
  "lang":     ["en"],                            # languages present in stem/options (bilingual papers: ["en", "hi"])
  "stem":     {"en": "What is ..."},             # text per language; math kept as printed (Unicode / $LaTeX$)
  "options":  [{"label": "A", "text": {"en": "Doublet"}, "assets": []}, ...],   # [] for nat/subjective
  "answer":   {"value": "C" | ["A","C"] | {"min": 2.1, "max": 2.3} | null,
               "source": "official_key" | "marked_in_paper" | "source_site" | null,
               "alternatives": [], "dropped": false},
  "solution": {"en": "..."} | null,
  "assets":   [{"kind": "figure" | "table", "part": "stem" | "option:B", "path": "...png",
                "page": 7, "bbox": [x0, y0, x1, y1], "sha256": "..."}],
  "taxonomy": {"subject": "chem", "chapter": "photochemistry", "topic": "spectroscopy-basics", "subtopic": null,
               "method": "legacy" | "rule" | "llm" | "human" | null, "confidence": 0.93 | null},
               # topic == the site's current `subtopic`; `subtopic` is a 4th level for later
  "marks":    {"correct": 2, "negative": 0.67, "partial": null} | null,
  "source":   {"adapter": "pdf_native", "uri": "sources/papers/jam_BT2023.pdf", "sha256": "...", "pages": [9, 10],
               "url": "https://...", "key_uri": "...", "key_url": "...", "organization": "IIT", "license": "...",
               "permission": "unknown" | "official_public" | "open_license" | "permitted", "notes": null},
  "processing": {"pipeline_version": "0.1.0", "adapter_version": "...", "signals": {name: 0..1},
                 "confidence": 0.97, "route": "auto" | "llm_check" | "llm_rebuild"},
  "validation": {"status": "passed" | "failed", "issues": ["ANSWER_MISSING", ...]},
  "review":   {"status": "unverified" | "auto_accepted" | "llm_checked" | "human_verified", "flags": []},
  "fingerprint": {"stem": "<sha1 of normalised stem>", "full": "<sha1 of stem + sorted options>"},
  "raw":      {...}                              # adapter-specific raw extraction (lines, spans, bboxes) for debugging
}
Canonical JSON never contains timestamps, so re-running an unchanged source produces an identical file.
"""
import hashlib, re, unicodedata
from pathlib import Path

from . import PIPELINE_VERSION

TYPES = {"mcq", "msq", "nat", "subjective"}
# ponytail: fixed starting thresholds from the brief; `python -m ingestion bench` reports precision per band to retune them
AUTO, LLM = 0.95, 0.80


def norm_text(s):
    """Comparison key: NFKC, lowercase, alphanumerics only (math italics like 𝑁 fold to N)."""
    return re.sub(r"[\W_]+", "", unicodedata.normalize("NFKC", s or "").lower())


def sha1(s):
    return hashlib.sha1(s.encode()).hexdigest()


def text_of(d):
    """First language's text of a {lang: text} dict (or '' for None)."""
    return next(iter(d.values()), "") if d else ""


def record(*, id, stem, options=(), type="mcq", number=None, exam=None, exam_tags=None, answer=None, solution=None, assets=(),
           taxonomy=None, marks=None, source, adapter_version, signals=None, lang="en", raw=None):
    stem = stem if isinstance(stem, dict) else {lang: stem}
    opts = [o if isinstance(o, dict) and "label" in o else {"label": "ABCDEFGH"[i], "text": {lang: o}, "assets": []}
            for i, o in enumerate(options)]
    r = {
        "id": id, "schema": 1, "exam": exam,
        "exam_tags": list(exam_tags if exam_tags is not None else [exam["id"]] if exam else []), "number": number, "type": type, "lang": sorted(stem),
        "stem": stem, "options": opts,
        "answer": {"value": None, "source": None, "alternatives": [], "dropped": False, **(answer or {})},
        "solution": solution if solution is None or isinstance(solution, dict) else {lang: solution},
        "assets": list(assets),
        "taxonomy": {"subject": None, "chapter": None, "topic": None, "subtopic": None, "method": None,
                     "confidence": None, **(taxonomy or {})},
        "marks": marks, "source": source,
        "processing": {"pipeline_version": PIPELINE_VERSION, "adapter_version": adapter_version,
                       "signals": dict(signals or {}), "confidence": None, "route": None},
        "validation": {"status": None, "issues": []},
        "review": {"status": "unverified", "flags": []},
    }
    s = norm_text(text_of(stem))
    r["fingerprint"] = {"stem": sha1(s), "full": sha1(s + "|" + "|".join(sorted(norm_text(text_of(o["text"])) for o in opts)))}
    if raw is not None:
        r["raw"] = raw
    return r


GARBLE = re.compile(r"[�-]|\(cid:\d+\)")  # replacement char, private-use glyphs, unmapped CIDs
FIGURE_WORDS = re.compile(r"\b(figure|fig\.|shown (below|above|here)|given (below|above)|diagram|graph|plot|structure below|image"
                          r"|(the )?following ([\w-]+ ){0,3}(reactions?|equations?|schemes?|compounds?|structures?|graphs?|plots?|circuits?|pedigrees?"
                          r"|maps?|mechanisms?|figures?|diagrams?|images?|spectr(um|a)|molecules?|reaction sequence)\s*[:.,]?)", re.I)


def validate(r, root=None):
    """Structural checks -> r['validation']; returns the issue list. root: dir that asset paths are relative to."""
    iss = []
    stem = text_of(r["stem"]).strip()
    opts = r["options"]
    typ, ans = r["type"], r["answer"]["value"]
    if typ not in TYPES:
        iss.append("BAD_TYPE")
    if not stem and not any(a["part"] == "stem" for a in r["assets"]):
        iss.append("STEM_MISSING")
    elif len(norm_text(stem)) < 12 and not r["assets"]:
        iss.append("STEM_SHORT")
    if GARBLE.search(stem + "".join(text_of(o["text"]) for o in opts)):
        iss.append("GARBLED_TEXT")
    labels = [o["label"] for o in opts]
    if len(set(labels)) != len(labels):
        iss.append("OPTION_LABEL_DUP")
    if typ in ("mcq", "msq"):
        if len(opts) < 2:
            iss.append("OPTIONS_MISSING")
        if any(not text_of(o["text"]).strip() and not o["assets"] and not any(a["part"] == f"option:{o['label']}" for a in r["assets"]) for o in opts):
            iss.append("OPTION_EMPTY")
    if r["answer"]["dropped"]:
        pass
    elif ans is None:
        iss.append("ANSWER_MISSING")
    elif typ == "mcq" and ans not in labels:
        iss.append("ANSWER_NOT_AN_OPTION")
    elif typ == "msq" and not (isinstance(ans, list) and ans and set(ans) <= set(labels)):
        iss.append("ANSWER_NOT_AN_OPTION")
    elif typ == "nat" and not (isinstance(ans, (int, float)) or isinstance(ans, dict) and ans.get("min", 1) <= ans.get("max", 0)):
        iss.append("ANSWER_BAD_NAT")
    outside = lambda t: re.sub(r"\$\$.+?\$\$|\$[^$]+\$", "", t, flags=re.S)
    if any(re.search(r"\\[A-Za-z]+", outside(t)) for t in [stem] + [text_of(o["text"]) for o in opts]):
        iss.append("RAW_LATEX_OUTSIDE_MATH")  # would show as code on the site (e.g. "\\vec{v}" without $...$)
    if FIGURE_WORDS.search(stem) and not r["assets"]:
        iss.append("FIGURE_REFERENCED_NOT_FOUND")
    for a in r["assets"]:
        if root is not None and not (Path(root) / a["path"]).is_file():
            iss.append("ASSET_MISSING")
        if a.get("bbox") and (a["bbox"][2] - a["bbox"][0] < 8 or a["bbox"][3] - a["bbox"][1] < 8):
            iss.append("ASSET_TINY")
    if not (r.get("source") or {}).get("uri") and not (r.get("source") or {}).get("url"):
        iss.append("NO_PROVENANCE")
    iss += [f for f in r["review"]["flags"] if f.isupper()]  # adapter-raised issue codes (e.g. ANSWER_CONFLICT)
    r["validation"] = {"status": "failed" if iss else "passed", "issues": sorted(set(iss))}
    return r["validation"]["issues"]


# issue -> confidence cap. Anything that can put a wrong question in front of a user caps below the LLM band.
CAPS = {"STEM_MISSING": 0.0, "OPTIONS_MISSING": 0.3, "ANSWER_MISSING": 0.5, "ANSWER_NOT_AN_OPTION": 0.3, "ANSWER_BAD_NAT": 0.3,
        "ANSWER_CONFLICT": 0.3, "GARBLED_TEXT": 0.5, "OPTION_EMPTY": 0.6, "OPTION_LABEL_DUP": 0.3, "BAD_TYPE": 0.0,
        "ASSET_MISSING": 0.3, "KEY_TYPE_MISMATCH": 0.3, "KEY_ALIGNMENT_SUSPECT": 0.3, "LATEX_RENDER_FAIL": 0.3, "FIGURE_UNCERTAIN": 0.85, "RAW_LATEX_OUTSIDE_MATH": 0.3, "NO_PROVENANCE": 0.5, "STEM_SHORT": 0.85, "FIGURE_REFERENCED_NOT_FOUND": 0.85, "ASSET_TINY": 0.85}


def score(r):
    """Confidence = min(product of adapter signals, caps of validation issues); sets route auto/llm/human."""
    c = 1.0
    for v in r["processing"]["signals"].values():
        c *= v
    for i in r["validation"]["issues"]:
        c = min(c, CAPS.get(i, 0.79))
    c = round(c, 3)
    r["processing"]["confidence"] = c
    # route: auto-publish, or the LLM verifier. 'llm_check' = light check (answer/text agree with the crop),
    # 'llm_rebuild' = the record is structurally broken and must be rebuilt from the crop. No human queue:
    # people only see questions through the site's Report button.
    r["processing"]["route"] = "auto" if c >= AUTO else "llm_check" if c >= LLM else "llm_rebuild"
    if r["review"]["status"] == "unverified" and r["processing"]["route"] == "auto":
        r["review"]["status"] = "auto_accepted"
    return c
