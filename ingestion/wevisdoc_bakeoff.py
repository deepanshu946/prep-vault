"""WeVisDoc-2B vs PaddleOCR-VL-1.6 on questions whose text the user already reviewed (tools/jee_text = ground truth).

    .venv/bin/python -m ingestion.wevisdoc_bakeoff prep NAME [NAME ..]       # NAME = review dir name, e.g. jam_ms-2023 -> data/bakeoff/in.json
    .venv-vlm/bin/python ingestion/wevisdoc_worker.py data/bakeoff/in.json data/bakeoff/out_8bit.json data/models/wevisdoc-2b-8bit
    .venv/bin/python -m ingestion.wevisdoc_bakeoff score out_8bit.json [paddle]  # metrics per paper; "paddle" scores the old Paddle reads instead
Keys are "<name>/qNN". Questions with figures in the gold are scored separately (the gold stem holds {figN} placeholders; Paddle reads garbage
inside a figure, WeVisDoc skips it). A question "matches" when stem and options are equal after the KaTeX-normalised comparison of ingestion/gemini.py.
"""
import json, re, sys
from difflib import SequenceMatcher
from pathlib import Path

from ingestion import gemini
from ingestion.review import labels_of

REPO = Path(__file__).resolve().parent.parent
WORK = REPO / "data" / "bakeoff"


def split(name):
    exam, paper = name.split("-", 1)
    return exam, paper


def gold_of(name):
    exam, paper = split(name)
    return json.loads((REPO / "tools" / "jee_text" / exam / f"{paper}.json").read_text())


def image_of(name, q):
    exam, paper = split(name)
    return REPO / "content" / "img" / exam / paper / f"{q}.png"


def prep(names):
    WORK.mkdir(parents=True, exist_ok=True)
    items = []
    for name in names:
        for q in gold_of(name):
            p = image_of(name, q)
            assert p.exists(), p
            items.append({"key": f"{name}/{q}", "path": str(p)})
    (WORK / "in.json").write_text(json.dumps(items))
    print(len(items), "questions ->", WORK / "in.json")


def entry_of(name, raw, gold):
    exam, _ = split(name)
    n = len(gold.get("options") or []) or None
    return gemini.paddle_entry(raw, labels_of(exam), n=n)


def score(reads, tag):
    keys = [k for k in reads if "/" in k]
    flat, meta = {}, {}
    strings, spans = [], {}
    for k in keys:
        name, q = k.split("/")
        g = gold_of(name)[q]
        gstem = re.sub(r"\{fig\d+\}", "", g["stem"])
        gopts = [re.sub(r"\{fig\d+\}", "", o) for o in g.get("options") or []]
        p = entry_of(name, reads[k]["raw"], g)
        meta[k] = dict(fig=bool(g.get("figs")), n_gold=len(gopts), n_pred=len(p["options"]), sec=reads[k].get("sec", 0), looped=bool(reads[k].get("looped")))
        a = [gstem] + gopts
        b = [p["stem"]] + p["options"]
        spans[k] = (len(strings), len(a), len(b))
        strings += a + b
    normed = gemini.norm(strings)
    for k in keys:
        s, la, lb = spans[k]
        a, b = normed[s:s + la], normed[s + la:s + la + lb]
        m = meta[k]
        m["katex_fail"] = any(x is None for x in b)
        m["exact"] = a == b and None not in a
        m["stem_ok"] = bool(a) and bool(b) and a[0] == b[0]
        m["opts_ok"] = a[1:] == b[1:]
        m["sim"] = SequenceMatcher(None, "".join(x or "" for x in a), "".join(x or "" for x in b)).ratio()
        m["pred_stem"] = b[0] if b else ""
        m["gold_stem"] = a[0] if a else ""
    return meta


def summarise(meta, tag):
    def agg(sel):
        n = len(sel)
        if not n:
            return None
        f = lambda c: round(100 * sum(1 for m in sel if m[c]) / n, 1)
        return dict(n=n, exact=f("exact"), stem_ok=f("stem_ok"), opts_ok=f("opts_ok"), n_opts_right=round(100 * sum(1 for m in sel if m["n_gold"] == m["n_pred"]) / n, 1),
                    katex_fail=f("katex_fail"), looped=f("looped"), sim=round(sum(m["sim"] for m in sel) / n, 4), sec=round(sum(m["sec"] for m in sel) / n, 2))
    out = {"all": agg(list(meta.values())), "text_only": agg([m for m in meta.values() if not m["fig"]]), "figure_q": agg([m for m in meta.values() if m["fig"]])}
    print(tag, json.dumps(out, indent=1))
    return out


def main(argv):
    if argv[0] == "prep":
        prep(argv[1:])
    elif argv[0] == "score":
        items = json.loads((WORK / "in.json").read_text())
        wanted = {i["key"] for i in items}
        if len(argv) > 2 and argv[2] == "paddle":
            reads = {}
            for name in {k.split("/")[0] for k in wanted}:
                for q, v in json.loads((REPO / "data" / "review" / name / "read" / "paddle.json").read_text()).items():
                    if f"{name}/{q}" in wanted:
                        reads[f"{name}/{q}"] = v
            tag = "paddle"
        else:
            reads = {k: v for k, v in json.loads((WORK / argv[1]).read_text()).items() if k in wanted}
            tag = argv[1]
        meta = score(reads, tag)
        (WORK / f"score_{tag.replace('.json', '')}.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
        summarise(meta, tag)


if __name__ == "__main__":
    main(sys.argv[1:])
