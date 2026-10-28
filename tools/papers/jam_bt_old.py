"""JAM BT 2012-2019 (IIT, official papers): stems/options from the PDF text layer, official key via parse_jam_key.

Per-year tags + solutions (+ optional stem/options/images overrides for figure questions) live in
tools/papers/data/jam_bt/<year>.json: {"<n>": {"tag": "bio/chapter/subtopic", "solution": "...", "stem": "", "options": [...], "images": ["q27.png"]}}.
    python3 tools/papers/jam_bt_old.py 2016 2018 2019      (papers read from sources/papers/jam_BT<year>.pdf, git-ignored)
"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from paperlib import parse_jam_key, write_paper, jam_meta, JAM, draft_text  # noqa: E402

REPO = Path(__file__).resolve().parent.parent.parent
SRC = Path("/Users/HP/Desktop/Question_bank/sources/papers") if not (REPO / "sources/papers").exists() else REPO / "sources/papers"
DATA = Path(__file__).resolve().parent / "data/jam_bt"
O = ["(A)", "(B)", "(C)", "(D)"]
URL = "https://jam2026.iitb.ac.in/files/BT{}.pdf"  # official archive, same file as the PDF in sources/papers
# scanned papers (no text layer): every question is its crop (tools/papers/jam_bt_scan_crop.py); key entries the table parser cannot read are
# set from the official key text: 2017 Q44 "6 to 6" (the parser takes the next column), Q59 "4.10 to 4.20 or 0.00 to 0.01"
SCANS = {2017: ({44: 6.0, 59: {"min": 4.1, "max": 4.2}}, {59: [{"min": 0.0, "max": 0.01}]})}


def clean(s):
    s = re.sub(r"(?<=[A-Za-z0-9α-ωΑ-Ω])- (?=[a-z](?!nd\b|r\b))", "-", s)  # "β- galactosidase": a line-wrap split (but keep "pre- and post-")
    s = re.sub(r"\s*END OF THE QUESTION PAPER.*$", "", s)  # the last question runs into the page footer
    return re.sub(r"\s+", " ", s).strip()


def build(y):
    if y in SCANS:
        d = None
    else:
        d = draft_text(str(SRC / f"jam_BT{y}.pdf"))
        d[1]["stem"] = d[1]["stem"].rsplit("Q.1 ", 1)[-1]  # first-page instructions run into the stem
    keys, alts, missing = parse_jam_key(SRC / f"jam_BT{y}_key.pdf")
    if y in SCANS:
        fix, fix_alts = SCANS[y]
        assert set(missing) <= set(fix), (y, missing)
        keys.update(fix)
        alts.update(fix_alts)
        missing = []
    assert not missing, (y, missing)
    data = json.loads((DATA / f"{y}.json").read_text())
    rows = []
    for n in range(1, 61):
        r = data[str(n)]
        stem = clean(r["stem"]) if r.get("stem") else clean(d[n]["stem"])
        opts = r.get("options")
        if opts == "O":
            opts = O
        elif opts is None and d is not None:
            opts = [clean(o) for o in d[n]["options"]] if n <= 40 else None
        assert n > 40 or len(opts) == 4, (y, n, "needs options override")
        rows.append((n, r["tag"], stem, opts, r["solution"], r.get("images", [])) + (({"flag": r["flag"]},) if r.get("flag") else ()))
    meta = jam_meta(y, URL.format(y), URL.format(y))
    meta["notes"] = "Official JAM paper and key (IIT archive)."
    # draft=None: stems/options are already resolved above
    print(write_paper("jam_bt", y, meta, rows, keys, alts=alts, img=f"img/jam_bt/{y}/", **JAM))


if __name__ == "__main__":
    for y in sys.argv[1:] or sorted(int(f.stem) for f in DATA.glob("20*.json")):  # no args (build_all.py): every year that has a data file
        build(int(y))
