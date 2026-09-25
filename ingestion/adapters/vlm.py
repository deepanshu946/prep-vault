"""Image adapter: question images (one PNG per question) -> canonical records, read by vision models, no Claude.

    python -m ingestion ingest DIR --adapter vlm --exam jee_main --paper 20250122s1 [--year 2025] [--key key.json]
           [--readers qwen,gemini] [--option-labels 1234]

Per question image (file name gives the number: q07.png -> 7):
1. Readers transcribe to text + LaTeX with {figN} placeholders: "qwen" = local Qwen3-VL (ingestion/vlm_worker.py in
   .venv-vlm, free, ~14 s/question), "gemini" = Gemini Flash-Lite API (ingestion/gemini.py, key in web/.env, free tier).
   Output is repaired deterministically (JSON-escaped \\t/\\r, blanks inside math, \\textbf).
2. Two readers: KaTeX-normalised agreement is the main signal. One reader: never auto-accepted (signal single_read).
3. Figures: ingestion/figfind.py (ink blobs that are not text, option bands from the left-edge labels), crops saved as
   assets. If the reader's {figN} count and the finder's count differ, or a crop swallows prose, the whole question image
   is attached instead and the question is flagged (never a cut or wrong figure).
4. Answers: --key JSON {"7": "2", "23": "15"} (raw key values, parsed like answer-key tables) - optional.
"""
import json, re
from pathlib import Path

import pymupdf

from .. import figfind
from .. import gemini as G
from .. import record as R
from . import answer_key

NAME, VERSION = "vlm", "vlm/0.1.0"
FIG = re.compile(r"\{fig(\d+)\}")


def _read(readers, items, out_dir):
    reads = {}
    for name in readers:
        cache = out_dir / f"read.{name}.json"
        if cache.exists():  # resumable: a finished read is never paid for twice
            reads[name] = json.loads(cache.read_text())
            continue
        if name in ("qwen", "paddle"):
            got = G.read_local(items, out_dir, name)
        elif name == "gemini":
            got, _ = G.read(G.MODELS["lite"], items, G.api_key())
        else:
            raise ValueError(f"unknown reader {name}")
        # paddle entries are already cleaned (gemini.paddle_entry); repair() would turn a literal \n (\neq, \nu) into a newline
        reads[name] = got if name == "paddle" else {k: G.repair_entry(v) for k, v in got.items()}
        cache.write_text(json.dumps(reads[name], ensure_ascii=False, indent=1))
    return reads


def _prose_inside(png, box):
    return [w[4] for w in figfind.words(png) if len(w[4]) >= 5 and box[0] <= (w[0] + w[2]) / 2 <= box[2] and box[1] <= (w[1] + w[3]) / 2 <= box[3]]


def extract(job, out_dir):
    out_dir = Path(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    pngs = sorted(Path(job["input"]).glob("*.png"), key=lambda p: int(re.sub(r"\D", "", p.stem) or 0))
    items = [(p.stem, p) for p in pngs if re.search(r"\d", p.stem)]
    readers = job.get("readers") or ["qwen"]
    reads = _read(readers, items, out_dir)
    labels = list(job.get("option_labels") or "ABCD")
    key = {}
    if job.get("key"):
        for k, v in json.loads(Path(job["key"]).read_text()).items():
            e = answer_key.parse_value(str(v))
            if e:
                key[int(k)] = {**e, "method": "table", "type": None}
    base = f"{job['exam']}-{job.get('paper') or job.get('year')}"
    recs = []
    for qkey, png in items:
        n = int(re.sub(r"\D", "", qkey))
        first = reads[readers[0]].get(qkey) or {"stem": "", "options": []}
        sig, flags, assets = {}, [], []
        # agreement between independent readers (KaTeX-normalised, style ignored)
        if len(readers) > 1:
            normed = [G.flat_entry(reads[r].get(qkey) or {"stem": ""}) for r in readers]
            sig["reader_agreement"] = 1.0 if all(x == normed[0] for x in normed) and None not in normed[0] else 0.85
        else:
            sig["single_read"] = 0.9  # one reader is ~96% on content: never publish unchecked
        if None in G.flat_entry(first):
            flags.append("LATEX_RENDER_FAIL")
        opts = [o for o in first.get("options") or []]
        # figures: finder crops, cross-checked with the reader's placeholders
        texts = [first.get("stem", "")] + opts
        wanted = [(int(m), "stem" if i == 0 else f"option {i}") for i, t in enumerate(texts) for m in FIG.findall(t)]
        found = figfind.find(png, len(opts))
        ok = len(found) == len(wanted) and all(f["part"] == p for f, (_, p) in zip(found, sorted(wanted)))
        if wanted or found:
            page = figfind_page(png)
            if ok and not any(_prose_inside(png, f["box"]) for f in found):
                for (fid, part), f in zip(sorted(wanted), found):
                    rel = Path("assets") / f"{base}-q{n:02d}-fig{fid}.png"
                    (out_dir / rel).parent.mkdir(parents=True, exist_ok=True)
                    page.get_pixmap(clip=pymupdf.Rect(*f["box"]) & page.rect).save(out_dir / rel)
                    assets.append({"kind": "figure", "part": "stem" if part == "stem" else f"option:{labels[int(part.split()[1]) - 1]}",
                                   "path": rel.as_posix(), "page": None, "bbox": f["box"], "sha256": None, "placeholder": f"{{fig{fid}}}"})
            else:  # counts/parts disagree or a crop holds question text: keep the original question image, flag it
                assets.append({"kind": "question_image", "part": "stem", "path": str(png), "page": None, "bbox": None, "sha256": None})
                flags.append("FIGURE_UNCERTAIN")
        typ = "mcq" if opts else "nat"
        ans = {"value": None, "source": None, "alternatives": [], "dropped": False}
        if n in key:
            v, conf = answer_key.to_labels(key[n], labels[:len(opts)], typ)
            if v == "DROPPED":
                ans["dropped"] = True
            elif v is not None:
                ans.update(value=v, source="official_key")
            sig["answer"] = conf
        rec = R.record(id=f"{base}-q{n:02d}", stem=first.get("stem", ""), type=typ, number=n,
                       options=[{"label": labels[i], "text": {"en": o}, "assets": []} for i, o in enumerate(opts)],
                       exam={"id": job["exam"], "year": job.get("year"), "paper": job.get("paper"), "section": None},
                       answer=ans, assets=assets, adapter_version=VERSION, signals=sig,
                       source={"adapter": NAME, "uri": str(png), "sha256": None, "pages": None, "url": job.get("url"),
                               "key_uri": job.get("key"), "key_url": job.get("key_url"), "organization": job.get("organization"),
                               "license": job.get("license"), "permission": job.get("permission", "unknown"), "notes": None},
                       raw={r: reads[r].get(qkey) for r in readers})
        rec["review"]["flags"] = flags
        recs.append(rec)
    return {"records": recs, "raw": {"adapter": VERSION, "readers": readers, "images": len(items)}, "scanned_pages": []}


def figfind_page(png):
    src = pymupdf.Pixmap(str(png))
    d = pymupdf.open()
    pg = d.new_page(width=src.width, height=src.height)
    pg.insert_image(pg.rect, filename=str(png))
    pg._doc_ref = d  # keep the document alive with the page
    return pg
