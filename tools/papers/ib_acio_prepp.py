"""IB ACIO Grade-II/Executive Tier I past papers from Prepp: shift-wise papers with text, 4 options, answer key and explanation per question.

Pattern follows tools/papers/ssc_prepp.py (same Prepp `__NEXT_DATA__` data, same rules), cut down to one exam without tiers or Haiku passes.
Data: sources/ib_acio_work/prepp/<slug>.json (git-ignored), written by tools/papers/ib_acio_recv.py from the pages fetched by tools/papers/ib_acio_runner.js
(one request at a time, backs off on every HTTP 202). The builder works without the scrape on disk: it then keeps the committed files.
    python3 ib_acio_prepp.py inventory   one line per scraped paper
    python3 ib_acio_prepp.py plan        papers kept / skipped and why
    python3 ib_acio_prepp.py audit       key checks: key position skew, same question with different keys in two papers, explanation naming another option
    python3 ib_acio_prepp.py tag         chapter tags: embedding classifier trained on the tagged SSC bank, cached in tools/papers/data/ib_acio_prepp/tags.json
    python3 ib_acio_prepp.py images      download the pictures the kept papers use (cdn.prepp.in) -> content/img/ib_acio/<paper>/
    python3 ib_acio_prepp.py shrink      bring those pictures under 200 KB (macOS sips)
    python3 ib_acio_prepp.py build       content/pyq/ib_acio/<paper>.json
    python3 ib_acio_prepp.py register    content/sources.json entry
Rules: a paper is kept whole or not at all (100 questions, 100 marks, five sections of 20, English text, 4 options, a key on 90%+ of the questions); a key is Prepp's
(the Intelligence Bureau publishes none): a question whose key differs from the same question in another paper, or whose explanation names another option, is flagged.
"""
import hashlib
import html
import json
import re
import shutil
import subprocess
import sys
import time
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path[:0] = [str(HERE), str(REPO / "tools"), str(REPO / "tools" / "ingest")]
from cuet_prepp import md  # noqa: E402  (Prepp HTML -> Markdown with $LaTeX$; importing is safe: its CLI is main-guarded)

EXAM = "ib_acio"
SRC = REPO / "sources/ib_acio_work/prepp"
DATA = HERE / "data/ib_acio_prepp"
FROM = "2012-01-01"
MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
OFFICIAL = {(100, 100)}  # (questions, total marks) of Tier I
# Prepp section title (lower) -> (section id of the exam's syllabus in content/taxonomy.json, taxonomy subject); first match wins
SECTION_OF = [(r"current affair", "ca", "ssc-gs"), (r"general studies|general awareness|general knowledge|\bgk\b|\bgs\b", "gs", "ssc-gs"), (r"numerical|quant|arithmetic|mathemat", "qa", "ssc-qa"),
              (r"reasoning|logical|intelligence", "rea", "ssc-rea"), (r"english|comprehension", "eng", "ssc-eng")]


def papers():
    for f in sorted(SRC.glob("*.json")):
        if f.stem.startswith("ib-acio-"):
            yield f.stem, dict(json.loads(f.read_text()), slug=f.stem)


def info_of(slug, d):
    """name/slug -> dict(date 'YYYY-MM-DD', shift, edition year, memory, hindi)."""
    name = re.sub(r"\s+", " ", d["name"])
    dm = re.search(r"(\d{1,2})-([A-Za-z]{3})[a-z]*-(\d{4})", name) or re.search(r"(\d{1,2})-([a-z]{3})-(20\d\d)", slug)
    if dm:
        day, mon, yr = int(dm[1]), MONTHS.index(dm[2].lower()) + 1, int(dm[3])
    else:
        dm = re.search(r"([A-Za-z]{3})[a-z]* (\d{1,2}), ?(\d{4})", name)
        if not dm:
            return None
        day, mon, yr = int(dm[2]), MONTHS.index(dm[1].lower()) + 1, int(dm[3])
    sh = re.search(r"Shift[- ]?(\d)", name, re.I) or re.search(r"shift-(\d)", slug)
    ed = re.search(r"\b(20[12]\d)\b", name.split("(")[0])
    low = name.lower()
    return dict(date=f"{yr}-{mon:02d}-{day:02d}", shift=int(sh[1]) if sh else None, edition=int(ed[1]) if ed else yr,
                memory=bool(re.search(r"memory|recalled", low)), hindi=bool(re.search(r"hindi", low)))


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def plain(h):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html.unescape(h or ""))).strip()


def pics(h):
    return "".join(re.findall(r"src=\"[^\"]*?([^/\"]+)\"", h or ""))


def optkey(o):
    """Identity of one option across papers: its words, or its picture file when it has none."""
    return norm(plain(o["c"])) or pics(o["c"])


def sha(q):
    """Identity of a question across papers: text + options (+ picture file names when the words are missing)."""
    t = norm(plain(q["text"])) + (pics(q["text"]) if len(plain(q["text"])) < 25 else "")
    return hashlib.sha1((t + "|" + "|".join(optkey(o) for o in q["options"])).encode()).hexdigest()[:12]


SUBJECT_OF = {"ca": "ssc-gs", "gs": "ssc-gs", "ga": "ssc-gs", "qa": "ssc-qa", "rea": "ssc-rea", "eng": "ssc-eng"}
SECTION_NAME = {"ca": "Current Affairs", "gs": "General Studies", "qa": "Numerical Aptitude", "rea": "Reasoning and Logical Aptitude", "eng": "English Language", "ga": "General Awareness"}


def layout_sections(d, info):
    """Papers Prepp serves as one unsectioned block (2012-2017): the subject of every question from tools/papers/data/ib_acio_prepp/layouts.json
    (read by hand, see its _doc). -> [(name, [(section id, subject, question)])] or an error string."""
    lay = json.loads((DATA / "layouts.json").read_text()).get(info["date"])
    if not lay:
        return f"one unsectioned block and no layout for {info['date']} in layouts.json"
    qs = sorted(d["sections"][0]["questions"], key=lambda q: q["qIndex"])
    ranges = lay["ranges"]
    covered = [i for _, a, b in ranges for i in range(a, b + 1)]
    assert covered == list(range(1, len(qs) + 1)), ("layout does not cover every question exactly once", info["date"])
    items = [(sid, SUBJECT_OF[sid], qs[i - 1]) for sid, a, b in ranges for i in range(a, b + 1)]
    if lay["mode"] == "single":
        return [("Tier I (full paper)", items)]
    out, start = [], 0
    for sid, a, b in ranges:
        out.append((lay["names"][sid], items[start:start + b - a + 1]))
        start += b - a + 1
    return out


def sections_of(d, info):
    """-> [(name, [(section id, subject, question)])] or an error string. Normal papers: exactly the five Tier I sections, once each, 20 questions each."""
    if len(d["sections"]) == 1 and "full test" in d["sections"][0]["name"].lower():
        return layout_sections(d, info)
    out = []
    titles = [s["name"].lower() for s in d["sections"]]
    two_gs = any("general studies" in t for t in titles) and any("general awareness" in t for t in titles)  # 2021 papers: "General Awareness" = current affairs, "General Studies" = static GS
    for s in d["sections"]:
        t = s["name"].lower()
        hit = ("ca", "ssc-gs") if two_gs and "general awareness" in t else next(((sid, sub) for rx, sid, sub in SECTION_OF if re.search(rx, t)), None)
        if not hit:
            return f"section {s['name']!r} is not one of the five Tier I sections"
        out.append((s["name"], hit[0], hit[1], sorted(s["questions"], key=lambda q: q["qIndex"])))
    if sorted(x[1] for x in out) != sorted(["ca", "gs", "qa", "rea", "eng"]):
        return f"sections {[x[1] for x in out]} are not the five Tier I sections once each"
    if any(len(x[3]) != 20 for x in out):
        return f"section sizes {[len(x[3]) for x in out]}, official 20 each"
    return [(name, [(sid, sub, q) for q in qs]) for name, sid, sub, qs in out]


def plan(verbose=True):
    """-> [(pid, info, paper, sections)] kept (sorted by date); prints why the others are left out."""
    kept, seen, skipped, byid = [], {}, [], {}
    for slug, d in papers():
        info = info_of(slug, d)
        qs = [q for s in d["sections"] for q in s["questions"]]
        why, secs = None, None
        if not info:
            why = "no date in the name"
        elif info["date"] < FROM:
            continue
        elif info["memory"]:
            why = "memory-based"
        elif len(qs) != d["totalQuestions"] or not qs:
            why = f"{len(qs)} of {d['totalQuestions']} questions"
        elif (len(qs), d["totalMarks"]) not in OFFICIAL:
            why = f"{len(qs)} questions / {d['totalMarks']} marks, official size {sorted(OFFICIAL)}"
        elif sum(1 for q in qs if len(plain(q["text"])) < 3 and "<img" not in q["text"]) > 0.05 * len(qs):
            why = "no English text" if info["hindi"] or any(q["hn"] for q in qs) else "empty stems"
        elif sum(1 for q in qs if len(q["options"]) != 4 or sum(o["ok"] for o in q["options"]) != 1) > 0.1 * len(qs):
            why = "more than 10% of the questions lack 4 options or exactly one key"
        if not why:
            secs = sections_of(d, info)
            why = secs if isinstance(secs, str) else None
        if not why:
            hs = {sha(q) for q in qs}
            dup = next((k for k, (h0, _) in seen.items() if len(hs & h0) >= 0.9 * min(len(hs), len(h0))), None)
            if dup:
                why = f"same questions as {dup}"
        if why:
            skipped.append((d["name"], slug, why))
            continue
        pid = info["date"].replace("-", "") + "-t1" + (f"-s{info['shift']}" if info["shift"] else "")
        while pid in byid:
            pid += "b"
        byid[pid] = slug
        seen[pid] = (hs, slug)
        kept.append((pid, info, d, secs))
    kept.sort(key=lambda k: k[0])
    if verbose:
        for n, slug, why in skipped:
            print("skip", n[:78], "|", why)
        print(len(kept), "papers kept;", sum(len([q for s in d["sections"] for q in s["questions"]]) for _, _, d, _ in kept), "questions;", len(skipped), "skipped")
        print("by year:", dict(Counter(i["date"][:4] for _, i, _, _ in kept)))
    return kept


def inventory():
    for slug, d in papers():
        qs = [q for s in d["sections"] for q in s["questions"]]
        info = info_of(slug, d)
        print(f"{d['name'][:78]:78} {d['totalMarks']:>4}m {d['totalTime'] // 60:>3}min q={len(qs)}/{d['totalQuestions']} sec={[(s['name'][:12], len(s['questions'])) for s in d['sections']]} "
              f"nokey={sum(1 for q in qs if sum(o['ok'] for o in q['options']) != 1)} img={sum(1 for q in qs if '<img' in json.dumps(q))} {info and info['date']}")


# ---------------------------------------------------------------- audit

def _stated(sol, options):
    """Index of the option an explanation states as the answer ("The correct answer is <option text>."), None when it states none or the text matches no single option."""
    m = re.search(r"(?:correct (?:answer|option)|answer) is\s*[:\-]?\s*(.{1,120}?)(?:\.\s|\.$|$|\s\(|\sas\s|\sbecause)", plain(sol), re.I)
    if not m:
        return None
    x = norm(m[1])
    hits = [i for i, o in enumerate(options) if norm(plain(o["c"])) and (x == norm(plain(o["c"])) or (len(norm(plain(o["c"]))) >= 4 and x.startswith(norm(plain(o["c"])))))]
    return hits[0] if len(hits) == 1 else None


def audit():
    kept = plan(False)
    pos, byq = Counter(), defaultdict(list)
    for pid, info, d, _ in kept:
        qs = [q for s in d["sections"] for q in s["questions"]]
        skew = Counter(next(i for i, o in enumerate(q["options"]) if o["ok"]) for q in qs if sum(o["ok"] for o in q["options"]) == 1)
        top, n = skew.most_common(1)[0]
        if n > 0.5 * sum(skew.values()):
            print(f"SKEW {pid}: option {top + 1} is the key of {n}/{sum(skew.values())}")
        pos.update(skew)
        for q in qs:
            ok = [o for o in q["options"] if o["ok"]]
            if len(ok) == 1:
                byq[sha(q)].append((pid, optkey(ok[0]), q["qIndex"] + 1))
    print("key position over all papers:", {k + 1: v for k, v in sorted(pos.items())})
    bad = [(h, v) for h, v in byq.items() if len({x[1] for x in v}) > 1]
    print(len(byq), "distinct questions;", len(bad), "appear in 2+ papers with different keys")
    for h, v in bad[:12]:
        print("  ", v)
    conflict, stated = [], 0
    for pid, info, d, _ in kept:
        for s in d["sections"]:
            for q in s["questions"]:
                k = [i for i, o in enumerate(q["options"]) if o["ok"]]
                n = _stated(q["sol"], q["options"])
                stated += n is not None
                if len(k) == 1 and n is not None and n != k[0]:
                    conflict.append((pid, q["qIndex"] + 1, k[0] + 1, n + 1))
    print(f"{stated} explanations state their answer in words;", len(conflict), "of them differ from the key:", conflict[:10])


# ---------------------------------------------------------------- tags

def _tax():
    t = json.loads((REPO / "content/taxonomy.json").read_text())
    return {s["id"]: {c["id"]: c for c in s["chapters"]} for s in t["subjects"]}, t["exam_syllabus"][EXAM]["sections"]


def _allowed(sid):
    tax, secs = _tax()
    ids = ("ca", "gs") if sid == "ga" else (sid,)  # "ga": the 2012-2017 papers have one general-awareness block (current affairs + general studies)
    return {c.split("/")[1] for sec in secs if sec["id"] in ids for c in sec["chapters"]}


def tag():
    """Chapter/subtopic for every question of the kept papers. A question can only get a chapter of its section (Current Affairs and General Studies share the
    ssc-gs subject but not its chapters); a section is a fixed block of the paper, so the subject is never guessed."""
    from embed_tag import classify
    tax, _ = _tax()
    cache = json.loads((DATA / "tags.json").read_text()) if (DATA / "tags.json").exists() else {}
    if (DATA / "manual_tags.json").exists():  # chapters read by hand for the General Studies questions the classifier sent to Current Affairs (not a chapter of that section)
        for k, v in json.loads((DATA / "manual_tags.json").read_text()).items():
            ch = v.split("/")
            assert ch[1] in _allowed(k.split(":")[0]) and ch[2] in tax[ch[0]][ch[1]]["subtopics"], (k, v)
            cache[k] = [v, 1.0]
    todo = {}
    for pid, info, d, secs in plan(False):
        for _, items in secs:
            for sid, sub, q in items:
                k = f"{sid}:{sha(q)}"
                if k not in cache:
                    todo[k] = (sid, sub, md(q["text"])[0] + "\n" + "\n".join(md(o["c"], True)[0] for o in q["options"]))
    if not todo:
        DATA.mkdir(parents=True, exist_ok=True)
        (DATA / "tags.json").write_text(json.dumps(cache, indent=0, sort_keys=True))
        print("all questions tagged")
        return
    gold = []
    for f in sorted((REPO / "content/bank").glob("web_*/ssc_*.json")):
        for q in json.loads(f.read_text())["questions"]:
            if EXAM in q.get("exam_tags", []) and q.get("tag_margin", 9) >= 0.3 and len(q["stem"]) > 15:
                gold.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), q["subject"], q["chapter"], q["subtopic"]))
    r = classify(EXAM, [(k, sub, t) for k, (sid, sub, t) in todo.items()], extra_gold=gold, bootstrap=False)
    miss = 0
    for k, (sid, sub, _) in todo.items():
        x = r.get(k) or {}
        ok = x.get("chapter") in _allowed(sid) and x.get("subtopic") in tax[sub][x["chapter"]]["subtopics"]
        if sid == "ca":  # the Current Affairs block is one chapter; the classifier only picks its subtopic
            ch = "current-affairs"
            st = x.get("subtopic") if x.get("chapter") == ch and x.get("subtopic") in tax[sub][ch]["subtopics"] else "recent-events"
            cache[k] = [f"{sub}/{ch}/{st}", round(x.get("margin", 0), 2) if x.get("chapter") == ch else 0.0]
        elif ok:
            cache[k] = [f"{sub}/{x['chapter']}/{x['subtopic']}", round(x.get("margin", 0), 2)]
        else:
            miss += 1
            print("  no allowed chapter:", sid, x.get("chapter"), "|", _.replace("\n", " ")[:90] if isinstance(_, str) else "")
    print(len(todo), "questions classified,", miss, "without an allowed chapter (rerun `tag`; `build` refuses untagged papers)")
    DATA.mkdir(parents=True, exist_ok=True)
    (DATA / "tags.json").write_text(json.dumps(cache, indent=0, sort_keys=True))


# ---------------------------------------------------------------- images / build

def imgname(url, part, n, k):
    ext = re.search(r"\.(png|jpe?g|gif|webp|svg)(?:\?|$)", url, re.I)
    return f"q{n:02d}-{part}{k}.{(ext[1].lower() if ext else 'png')}"


DECOR = re.compile(r"/content/2022_05_12/star\.png$")  # the star bullet Prepp puts in front of explanation lines (539 uses, never content): dropped
EMPTY = set()  # picture URLs the source serves as an empty body (tools/papers/data/ib_acio_prepp/empty_images.json): references to them are dropped


def render(src, pid, n, part, flat=False):
    """HTML -> (markdown, [(url, local file)]) with {{IMGk}} replaced by the local image link."""
    if not EMPTY and (DATA / "empty_images.json").exists():
        EMPTY.update(json.loads((DATA / "empty_images.json").read_text()))
    t, urls = md(src, flat)
    files = [(u, imgname(u, part, n, k)) for k, u in enumerate(urls, 1)]
    skip = lambda u: u in EMPTY or DECOR.search(u)  # noqa: E731
    for k, (u, f) in enumerate(files, 1):
        t = t.replace(f"{{{{IMG{k}}}}}", "" if skip(u) else f"![](img/{EXAM}/{pid}/{f})")
    return re.sub(r"[ \t]+\n", "\n", t), [x for x in files if not skip(x[0])]


def _fields(q):
    return [("p", q["parent"]), ("s", q["text"]), ("x", q["sol"])] + [(f"o{i}-", o["c"]) for i, o in enumerate(q["options"], 1)]


def images():
    todo = []
    for pid, info, d, secs in plan(False):
        for n, q in enumerate((q for _, items in secs for _, _, q in items), 1):  # n = the row number build() uses
            for part, src in _fields(q):
                for u, f in render(src, pid, n, part)[1]:
                    todo.append((u, REPO / "content/img" / EXAM / pid / f))
    from concurrent.futures import ThreadPoolExecutor
    jobs, dests = {}, defaultdict(list)
    for u, dest in todo:
        if not (dest.exists() and dest.stat().st_size > 0):
            dests[u].append(dest)
    for u, ds in dests.items():
        jobs[u] = ds[0]
        ds[0].parent.mkdir(parents=True, exist_ok=True)

    def fetch(item):  # cdn.prepp.in is a static CDN: 6 workers, a non-200 pauses that worker 30 s, 60 s, 2 min... then retries the same file
        u, dest = item
        for attempt in range(6):
            r = subprocess.run(["curl", "-sL", "-m", "60", "-A", "Mozilla/5.0", "-w", "%{http_code}", u, "-o", str(dest)], capture_output=True, text=True)
            if r.stdout.strip() == "200" and dest.exists() and dest.stat().st_size > 0:
                time.sleep(0.2)
                return True
            if r.stdout.strip() == "200":  # 200 with an empty body = a broken picture on the source, not a throttle
                dest.unlink(missing_ok=True)
                EMPTY.add(u)
                return False
            print(f"  {r.stdout.strip()} for {u[-50:]}: pause {30 * 2 ** attempt}s", flush=True)
            time.sleep(30 * 2 ** attempt)
        dest.unlink(missing_ok=True)
        print("  GAVE UP", u, flush=True)
        return False
    done = 0
    EMPTY.update(json.loads((DATA / "empty_images.json").read_text()) if (DATA / "empty_images.json").exists() else [])
    with ThreadPoolExecutor(6) as ex:
        for ok in ex.map(fetch, jobs.items()):
            done += ok
    DATA.mkdir(parents=True, exist_ok=True)
    (DATA / "empty_images.json").write_text(json.dumps(sorted(EMPTY), indent=0))
    for u, ds in dests.items():  # the same picture used by another question / paper: copy
        if jobs[u].exists():
            for d2 in ds[1:]:
                d2.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy(jobs[u], d2)
    print(len(todo), "image references,", len(jobs), "distinct to fetch,", done, "downloaded")


def shrink():
    """Bring every content/img/ib_acio picture under 200 KB (validate.py's limit): shrink the long side step by step with macOS sips."""
    n = 0
    for f in sorted((REPO / "content/img" / EXAM).glob("*/*")):
        if f.stat().st_size <= 195_000:
            continue
        out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(f)], capture_output=True, text=True).stdout
        w, h = [int(line.split(":")[1]) for line in out.splitlines()[-2:]]
        side = max(w, h)
        while f.stat().st_size > 195_000 and side > 300:
            side = int(side * 0.85)
            subprocess.run(["sips", "-Z", str(side), str(f)], capture_output=True)
        n += 1
    print(n, "pictures shrunk")


def build():
    if not SRC.exists():
        return  # the scrape (git-ignored) is not on this machine: keep the committed content/pyq/ib_acio files
    tags = json.loads((DATA / "tags.json").read_text())
    manual = json.loads((DATA / "manual.json").read_text()) if (DATA / "manual.json").exists() else {}
    by_hand = json.loads((DATA / "manual_tags.json").read_text()) if (DATA / "manual_tags.json").exists() else {}
    tax, _ = _tax()
    kept = plan(False)
    untagged = [k[0] for k in kept if not all(f"{sid}:{sha(q)}" in tags for _, items in k[3] for sid, _, q in items)]
    if untagged:
        print(len(untagged), "papers not built: run `tag` first:", untagged[:5])
    kept = [k for k in kept if k[0] not in untagged]
    keys = defaultdict(set)  # the same question with different keys in different papers: flag every copy
    for pid, info, d, _ in kept:
        for s in d["sections"]:
            for q in s["questions"]:
                ok = [o for o in q["options"] if o["ok"]]
                if len(ok) == 1:
                    keys[sha(q)].add(optkey(ok[0]))
    disputed = {h for h, v in keys.items() if len(v) > 1}
    total = 0
    live = set()
    for pid, info, d, secs in kept:
        rows, sections = [], []
        for sname, items in secs:
            letter = chr(65 + len(sections))
            sections.append({"id": letter, "name": sname, "group": sname, "type": "mcq"})
            for sid, sub, q in items:
                n = len(rows) + 1
                stem, _ = render(q["text"], pid, n, "s")
                if q["parent"]:
                    psg, _ = render(q["parent"], pid, n, "p")
                    stem = "> " + psg.replace("\n", "\n> ") + "\n\n" + stem
                opts = [render(o["c"], pid, n, f"o{i}-", True)[0] for i, o in enumerate(q["options"], 1)]
                sol = re.sub(r"^he ", "The ", render(q["sol"], pid, n, "x")[0].lstrip())  # two explanations arrive without their first letter ("he figure ...")
                tg = tags[f"{sid}:{sha(q)}"]
                ch = tg[0].split("/")
                assert ch[0] == sub and ch[1] in tax[sub] and ch[2] in tax[sub][ch[1]]["subtopics"], (pid, n, tg)
                ok = [i for i, o in enumerate(q["options"]) if o["ok"]]
                flags = []
                checked = f"{sid}:{sha(q)}" in by_hand  # chapter read by hand (manual_tags.json), not predicted
                row = {"id": f"{EXAM}-{pid}-q{n:02d}", "number": n, "section": letter, "subject": sub, "chapter": ch[1], "subtopic": ch[2], "type": "mcq", "marks": q["pm"], "negative": q["nm"],
                       "stem": stem, "options": opts, "answer": ok[0] if ok else None, "solution": sol, "images": [], "reviewed": False, "verification": "source_key", "tag_margin": tg[1]}
                if checked:
                    row["tag_checked"] = True
                if len(ok) != 1:
                    row["answer"], row["dropped"] = None, True
                    flags.append("Left out of scoring: the source gives " + ("no key" if not ok else "several keys") + " for this question.")
                if len(plain(sol)) < 15 and ok:
                    row["solution"] = f"**Answer: ({ok[0] + 1})** {opts[ok[0]]}"
                    flags.append("No worked explanation in the source.")
                nm = _stated(q["sol"], q["options"])
                if len(ok) == 1 and nm is not None and nm != ok[0]:
                    flags.append(f"Key not confirmed: the source's explanation names option {nm + 1}, its key is option {ok[0] + 1}. Needs review.")
                if sha(q) in disputed:
                    flags.append("Key not confirmed: this question appears in another IB ACIO paper with a different key. Needs review.")
                if sha(q) in manual:  # read by hand: the question itself is defective in the source (data/ib_acio_prepp/manual.json {sha: note})
                    flags.append(manual[sha(q)])
                    row["verification"] = "flagged"
                if flags:
                    row["flag"] = " ".join(flags)
                    if any(f.startswith("Key not confirmed") for f in flags):
                        row["verification"] = "flagged"
                rows.append(row)
        dt = info["date"]
        label = f"Tier I · {int(dt[8:])} {MONTHS[int(dt[5:7]) - 1].title()} {dt[:4]}" + (f" · Shift {info['shift']}" if info["shift"] else "")
        neg = sorted({r["negative"] for r in rows})
        meta = {"source": f"IB ACIO {info['edition']} · {label}", "exam": EXAM, "year": int(dt[:4]), "paper": pid, "label": label, "date": dt, "shift": info["shift"], "part": "Tier I", "edition": info["edition"],
                "duration_min": d["totalTime"] // 60, "total_marks": d["totalMarks"], "interface": "jee", "option_labels": "1234", "practice": True,
                "source_url": f"https://prepp.in/paper/{d['slug']}",
                "license": "Question paper: Intelligence Bureau (Ministry of Home Affairs) ACIO Grade-II/Executive Tier I. Text, answer key and explanations as published by Prepp (prepp.in); reproduced for education.",
                "sections": sections, "negative_fraction": {},
                "notes": f"{len(rows)} questions, {d['totalMarks']} marks, {d['totalTime'] // 60} min; negative marking {'/'.join(str(x) for x in neg)} per wrong answer. Key as published by Prepp (the Intelligence Bureau publishes no keys)."}
        out = REPO / "content/pyq" / EXAM / f"{pid}.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps({"meta": meta, "questions": rows}, indent=1, ensure_ascii=False))
        live.add(out.name)
        total += len(rows)
    for old in (REPO / "content/pyq" / EXAM).glob("*.json"):  # a paper that is no longer kept must not stay behind
        if old.name not in live and SRC.exists():
            old.unlink()
    print(len(live), "papers built;", total, "questions;", len(disputed), "questions with disputed keys")


def register():
    f = REPO / "content/sources.json"
    t = f.read_text()
    d = json.loads(t)
    assert json.dumps(d, indent=1, ensure_ascii=False) + "\n" == t or json.dumps(d, indent=1, ensure_ascii=False) == t, "sources.json formatting changed: edit by hand"
    files = sorted(p.relative_to(REPO / "content").as_posix() for p in (REPO / "content/pyq" / EXAM).glob("*.json"))
    d.pop("ib_acio_prepp", None)
    if files:
        d["ib_acio_prepp"] = {"kind": "pyq", "exam": EXAM, "name": f"IB ACIO Tier I shift-wise papers ({len(files)} papers, text + key + explanation)",
                              "paper_url": "https://prepp.in/ib-acio-exam/practice-papers", "key_url": "https://prepp.in/ib-acio-exam/practice-papers",
                              "license": "Question paper: Intelligence Bureau (Ministry of Home Affairs). Text, answer keys and explanations as published by Prepp (prepp.in); reproduced for education.",
                              "builder": "tools/papers/ib_acio_prepp.py", "files": files, "status": "live"}
    f.write_text(json.dumps(d, indent=1, ensure_ascii=False) + ("\n" if t.endswith("\n") else ""))
    print("registered", "ib_acio_prepp" in d)


COMMANDS = ("inventory", "plan", "audit", "tag", "images", "shrink", "build", "register")

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "build"  # tools/build_all.py runs every builder without arguments
    if cmd not in COMMANDS:
        sys.exit(__doc__)
    plan(True) if cmd == "plan" else globals()[cmd]()
