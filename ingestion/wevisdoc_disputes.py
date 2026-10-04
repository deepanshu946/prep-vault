"""Questions where Paddle, WeVisDoc and the reviewed text (gold) are not all equal -> data/bakeoff/disputes.json for adjudication against the image.

    .venv/bin/python -m ingestion.wevisdoc_disputes out_8bit.json
"""
import json, sys
from pathlib import Path

from ingestion import gemini
from ingestion.wevisdoc_bakeoff import WORK, REPO, entry_of, gold_of, image_of


def main(wfile):
    wread = json.loads((WORK / wfile).read_text())
    keys = [i["key"] for i in json.loads((WORK / "in.json").read_text())]
    rows, strings = [], []
    for k in keys:
        name, q = k.split("/")
        g = gold_of(name)[q]
        pr = json.loads((REPO / "data/review" / name / "read/paddle.json").read_text())[q]
        ge = {"stem": g["stem"], "options": g.get("options") or []}
        pe, we = entry_of(name, pr["raw"], g), entry_of(name, wread[k]["raw"], g)
        rows.append((k, ge, pe, we))
        for e in (ge, pe, we):
            strings += [e["stem"]] + list(e["options"])
    normed = gemini.norm(strings)
    i, out = 0, []
    for k, ge, pe, we in rows:
        flats = []
        for e in (ge, pe, we):
            n = 1 + len(e["options"])
            flats.append(normed[i:i + n])
            i += n
        if flats[0] == flats[1] == flats[2]:
            continue
        name, q = k.split("/")
        out.append({"key": k, "image": str(image_of(name, q)), "gold": ge, "paddle": pe, "wevis": we,
                    "eq": {"p=g": flats[1] == flats[0], "w=g": flats[2] == flats[0], "p=w": flats[1] == flats[2]}})
    (WORK / "disputes.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
    print(len(out), "disputed of", len(keys))
    for r in out:
        print(r["key"], r["eq"])


if __name__ == "__main__":
    main(sys.argv[1])
