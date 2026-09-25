"""Legacy adapter: the site's content JSON (content/pyq|bank/**/*.json) -> canonical records.

This is the migration path for the existing ~7k questions and the gold set for `bench`. Nothing is re-extracted:
text, answers and tags are taken as the humans/official keys left them. Markdown images inside stem/options move
to `assets` so a legacy record and a PDF-extracted record of the same question have the same shape.
"""
import json, re
from pathlib import Path

from .. import record as R

NAME, VERSION = "legacy", "legacy/0.1.0"
REPO = Path(__file__).resolve().parents[2]
CONTENT = REPO / "content"
IMG = re.compile(r"!\[([^\]]*)\]\(([^)\s]+)\)")
PERMISSION = {"pyq": "official_public", "sister_exam": "official_public", "concept_practice": "open_license",
              "original": "owned", "web_bank": "unknown"}


def _pull_images(text, part):
    assets = [{"kind": "figure", "part": part, "path": p, "page": None, "bbox": None, "sha256": None} for _, p in IMG.findall(text or "")]
    return IMG.sub("", text or "").strip(), assets


def convert(q, meta, file, src_entry):
    labels = list(meta.get("option_labels") or "ABCDEFGH")
    assets, opts = [], []
    stem, a = _pull_images(q.get("stem"), "stem")
    assets += a
    for i, o in enumerate(q.get("options") or []):
        t, a = _pull_images(o, f"option:{labels[i]}")
        assets += a
        opts.append({"label": labels[i], "text": {"en": t}, "assets": []})
    assets += [{"kind": "figure", "part": "stem", "path": p, "page": None, "bbox": None, "sha256": None} for p in q.get("images") or []]
    typ, ans = q["type"], q.get("answer")
    if typ == "mcq" and isinstance(ans, int):
        ans = labels[ans] if ans < len(labels) else None
    elif typ == "msq" and isinstance(ans, list):
        ans = [labels[i] for i in ans]
    alts = q.get("alt_answers") or []
    if typ in ("mcq", "msq"):
        alts = [labels[x] if isinstance(x, int) else [labels[i] for i in x] if isinstance(x, list) else x for x in alts]
    kind = src_entry.get("kind", "pyq")
    is_pyq = file.startswith("pyq/")
    ver = q.get("verification")
    marks = None
    if "marks" in q:
        neg = q.get("negative")
        if neg is None and meta.get("negative_fraction"):
            neg = round(meta["negative_fraction"].get(typ, 0) * q["marks"], 3)
        marks = {"correct": q["marks"], "negative": neg, "partial": q.get("partial")}
    r = R.record(
        id=q["id"], stem=stem, options=opts, type=typ, number=q.get("number"),
        exam={"id": meta["exam"], "year": meta.get("year"), "paper": meta.get("paper"), "section": q.get("section")} if is_pyq else None,
        exam_tags=None if is_pyq else q.get("exam_tags", []),
        answer={"value": ans, "source": "official_key" if ver in ("official_key", "blind_agree") else ver,
                "alternatives": alts, "dropped": bool(q.get("dropped")),
                **({"official": q["official_answer"]} if "official_answer" in q else {})},
        solution=q.get("solution") or None, assets=assets,
        taxonomy={"subject": q["subject"], "chapter": q["chapter"], "topic": q["subtopic"],
                  "method": "rule" if q.get("auto_tag") else "legacy"},
        marks=marks,
        source={"adapter": NAME, "uri": f"content/{file}", "sha256": None, "pages": None,
                "url": q.get("source_url") or meta.get("source_url") or src_entry.get("paper_url"),
                "key_url": meta.get("key_url") or src_entry.get("key_url"), "organization": None,
                "license": meta.get("license") or src_entry.get("license"), "permission": PERMISSION.get(kind, "unknown"),
                "notes": q.get("source_label")},
        adapter_version=VERSION,
        signals={"legacy_review": 0.5 if ver in ("flagged", "disputed", "unverified", None) else 1.0},
    )
    if ver in ("flagged", "disputed"):
        r["review"]["flags"].append("LEGACY_FLAGGED")
        r["review"]["note"] = q.get("flag")
    elif q.get("verified"):
        r["review"]["status"] = "human_verified"
    if q.get("retired"):
        r["retired"] = True
    return r


def extract(job, out_dir=None):
    """job['input']: a content JSON file, or the content/ dir for everything registered in sources.json."""
    sources = {k: v for k, v in json.loads((CONTENT / "sources.json").read_text()).items() if not k.startswith("_")}
    by_file = {f: s for s in sources.values() for f in s["files"]}
    target = Path(job["input"]).resolve()
    files = sorted(by_file) if target == CONTENT.resolve() else [target.relative_to(CONTENT).as_posix()]
    recs = []
    for f in files:
        doc = json.loads((CONTENT / f).read_text())
        for q in doc["questions"]:
            recs.append(convert(q, doc.get("meta", {}), f, by_file.get(f, {})))
    return {"records": recs, "raw": {"adapter": VERSION, "files": files}, "scanned_pages": []}
