"""RRB & RPF past papers (NTPC, Group D, ALP, JE, Technician, RPF Constable, RPF SI) from Prepp: shift-wise papers with text, 4 options, answer key and explanation per question.

Data: sources/rrb_work/prepp/<slug>.json (git-ignored), from the `__NEXT_DATA__` of https://prepp.in/paper/<slug> pages.
The builder works without the scrape on disk: it then keeps the committed files.
    python3 rrb_prepp.py inventory [exam]   one line per scraped paper
    python3 rrb_prepp.py counts [exam]      observed (questions, marks, minutes) per exam / part / year
    python3 rrb_prepp.py plan [exam]        papers kept / skipped and why (memory-based, no English, partial, duplicate, unknown section)
    python3 rrb_prepp.py audit [exam]       key checks: option position skew, same question with different keys in two papers, explanation naming another option
    python3 rrb_prepp.py tag [exam]         chapter tags via tools/ingest/tag.py (Tagger) into ssc-qa/ssc-rea/ssc-gs/ssc-cs/ssc-ce/ssc-ee/ssc-me, cached in tools/papers/data/rrb_prepp/tags.json
    python3 rrb_prepp.py images [exam]      download the pictures the kept papers use (cdn.prepp.in; 4 workers with backoff) -> content/img/<exam>/<paper>/
    python3 rrb_prepp.py shrink [exam]      bring those pictures under 200 KB (macOS sips)
    python3 rrb_prepp.py build [exam]       content/pyq/<exam>/<paper>.json (safe no-op when sources/rrb_work/prepp is empty)
    python3 rrb_prepp.py register           content/sources.json entries
Rules: a paper is kept whole or not at all (every declared question present, English text, 4 options, a key on 90%+); only batch dates >= FROM are built.
A key is the source's (RRB publishes no public archive of keys): a question whose key disagrees with the same question in another paper, or whose explanation names another option, is flagged for review.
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
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path[:0] = [str(HERE), str(REPO / "tools"), str(REPO / "tools" / "ingest")]
from cuet_prepp import md  # noqa: E402  (Prepp HTML -> Markdown with $LaTeX$; importing is safe: its CLI is main-guarded)
from tag import Tagger  # noqa: E402

SRC = REPO / "sources/rrb_work/prepp"
DATA = HERE / "data/rrb_prepp"
FROM = "2016-01-01"
MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
MON_RX = "|".join(MONTHS)
SLUG_RX = re.compile(r"(?:rrb-(ntpc|group-d|alp|je|technician)|rpf-(constable|si))-")
EXAM_OF = {
    "ntpc": "rrb_ntpc",
    "group-d": "rrb_group_d",
    "alp": "rrb_alp",
    "je": "rrb_je",
    "technician": "rrb_technician",
    "constable": "rpf_constable",
    "si": "rpf_si",
}
SHORT = {
    "rrb_ntpc": "RRB NTPC",
    "rrb_group_d": "RRB Group D",
    "rrb_alp": "RRB ALP",
    "rrb_je": "RRB JE",
    "rrb_technician": "RRB Technician",
    "rpf_constable": "RPF Constable",
    "rpf_si": "RPF SI",
}
TAG_SUBS = ("ssc-qa", "ssc-rea", "ssc-gs", "ssc-cs", "ssc-ce", "ssc-ee", "ssc-me")
# section title (lower) -> taxonomy subject
SECTION_SUBJECT = [
    (r"computer|information technology|\bit\b", "ssc-cs"),
    (r"civil", "ssc-ce"),
    (r"electrical|electronic", "ssc-ee"),
    (r"mechanical", "ssc-me"),
    (r"(?<!computer )science|physics|chemistry|biology|\benvironment\b|pollution", "ssc-gs"),
    (r"reasoning|intelligence|mental", "ssc-rea"),
    (r"awareness|general knowledge|\bgk\b|current affairs", "ssc-gs"),
    (r"math|quant|numerical|arithmetic", "ssc-qa"),
]
# Official paper sizes {(questions, total marks)} per (exam, part code).
OFFICIAL = {
    ("rrb_ntpc", "cbt1"): {(100, 100)},
    ("rrb_ntpc", "cbt2"): {(120, 120)},
    ("rrb_group_d", "cbt"): {(100, 100)},
    ("rrb_alp", "cbt1"): {(75, 75)},
    ("rrb_alp", "cbt2a"): {(100, 100)},
    ("rrb_je", "cbt1"): {(100, 100)},
    ("rrb_je", "cbt2"): {(150, 150)},
    ("rpf_constable", "cbt"): {(120, 120)},
    ("rpf_si", "cbt"): {(120, 120)},
    ("rrb_technician", "gr3"): {(100, 100)},
    ("rrb_technician", "gr1"): {(100, 100)},
}


# ---------------------------------------------------------------- reading

def _exam_arg(a):
    if a is None:
        return None
    return EXAM_OF.get(a.removeprefix("rrb-").removeprefix("rpf-"), a)


def papers(exam=None):
    if not SRC.exists():
        return
    exam = _exam_arg(exam)
    for f in sorted(SRC.glob("*.json")):
        slug = f.stem
        m = SLUG_RX.match(slug)
        if m and (exam in (None, EXAM_OF[m[1] or m[2]])):
            yield slug, dict(json.loads(f.read_text()), slug=slug)


def _parse_date(name, slug):
    dm = re.search(rf"(\d{{1,2}})-({MON_RX})[a-z]*-(\d{{4}})", name, re.I)
    if dm:
        return int(dm[3]), MONTHS.index(dm[2][:3].lower()) + 1, int(dm[1])
    dm = re.search(rf"\b({MON_RX})[a-z]* (\d{{1,2}}), ?(\d{{4}})", name, re.I)
    if dm:
        return int(dm[3]), MONTHS.index(dm[1][:3].lower()) + 1, int(dm[2])
    dm = re.search(rf"(\d{{1,2}})(?:st|nd|rd|th)? ({MON_RX})[a-z]* (\d{{4}})", name, re.I)
    if dm:
        return int(dm[3]), MONTHS.index(dm[2][:3].lower()) + 1, int(dm[1])
    dm = re.search(rf"(\d{{1,2}})-({MON_RX})-(20\d\d)", slug, re.I)
    if dm:
        return int(dm[3]), MONTHS.index(dm[2][:3].lower()) + 1, int(dm[1])
    return None


def part_of(exam, low, slug, total_questions=None):
    """Detect (code, label) such as ('cbt1', 'CBT 1'), ('gr3', 'Grade 3'), ('cbt', 'CBT')."""
    st_m = (
        re.search(r"(?:cbt|stage|tier)[- ]?(ii|i|1|2)\b", low)
        or re.search(r"\b(1st|2nd)[- ]+stage\b", low)
        or re.search(r"(?:cbt|stage|tier)-?(ii|i|1|2)(?=-|$)", slug)
        or re.search(r"(?:cbt|stage|tier)-?(1|2)", slug)
    )
    st = {"i": "1", "ii": "2", "1st": "1", "2nd": "2"}.get(st_m[1], st_m[1]) if st_m else None
    if exam in ("rrb_group_d", "rpf_constable", "rpf_si"):
        return "cbt", "CBT"
    if exam == "rrb_ntpc":
        if st == "1":
            return "cbt1", "CBT 1"
        if st == "2":
            return "cbt2", "CBT 2"
        if total_questions == 100:
            return "cbt1", "CBT 1"
        if total_questions == 120:
            return "cbt2", "CBT 2"
    elif exam == "rrb_alp":
        if re.search(r"\bpart[- ]?b\b|trade", low) or re.search(r"part-b", slug):
            return "cbt2b", "CBT 2 Part B"
        if st == "2" or re.search(r"\bpart[- ]?a\b", low):
            return "cbt2a", "CBT 2 Part A"
        if st == "1":
            return "cbt1", "CBT 1"
    elif exam == "rrb_je":
        if st == "1":
            return "cbt1", "CBT 1"
        if st == "2":
            return "cbt2", "CBT 2"
        if total_questions == 100:
            return "cbt1", "CBT 1"
        if total_questions == 150:
            return "cbt2", "CBT 2"
    elif exam == "rrb_technician":
        gr_m = (
            re.search(r"\b(?:grade|gr\.?)[- ]?(iii|i|3|1)\b", low)
            or re.search(r"(?:grade|gr)-?(iii|i|3|1)(?=-|$)", slug)
        )
        gr = {"i": "1", "1": "1", "iii": "3", "3": "3"}.get(gr_m[1]) if gr_m else None
        if gr == "1":
            return "gr1", "Grade 1"
        if gr == "3":
            return "gr3", "Grade 3"
    return None, None


def info_of(slug, d):
    """name/slug -> dict(exam, code, part, date 'YYYY-MM-DD', shift, edition year, memory, hindi)."""
    name = re.sub(r"\s+", " ", d["name"])
    m = SLUG_RX.match(slug)
    if not m:
        return None
    exam = EXAM_OF[m[1] or m[2]]
    dt = _parse_date(name, slug)
    if not dt:
        return None
    yr, mon, day = dt
    sh = re.search(r"Shift[- ]?(\d)", name, re.I) or re.search(r"shift-(\d)", slug)
    ed = re.search(r"\b(20[12]\d)\b", name.split("(")[0] if "(" in name else name)
    low = name.lower()
    code, part = part_of(exam, low, slug, d.get("totalQuestions"))
    return dict(
        exam=exam,
        code=code,
        part=part,
        date=f"{yr}-{mon:02d}-{day:02d}",
        shift=int(sh[1]) if sh else None,
        edition=int(ed[1]) if ed else yr,
        memory=bool(re.search(r"memory|recalled", low)),
        hindi=bool(re.search(r"hindi", low)),
    )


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


COMBINED_SECTION_RX = re.compile(r"^(?:test|full test|mock test|paper|section|ntpc|rrb\b|rpf\b|general abilit(?:y|ies)|cbt)")


def sections_of(d):
    """-> [(name, subject, [questions in order])] or an error string."""
    out = []
    ctx = f"{d.get('name', '')} {d.get('slug', '')}".lower()
    for s in d["sections"]:
        t = s["name"].lower().replace("numerical awareness", "numerical ability").replace("awarness", "awareness")
        t = re.sub(r"\bpart[- ]?[a-d]?\b[- :]*", "", t)
        fams = {sj for rx, sj in SECTION_SUBJECT if re.search(rx, t)}
        if not fams and re.search(r"technical|engineering", t):
            fams = {sj for rx, sj in SECTION_SUBJECT[0:4] if re.search(rx, ctx)}
        sub = fams.pop() if len(fams) == 1 else None
        if sub == "ssc-cs" and not d.get("slug", "").startswith("rrb-je-"):
            sub = "ssc-gs"
        if sub is None and (
            len(d["sections"]) == 1
            or COMBINED_SECTION_RX.match(t.strip())
            or COMBINED_SECTION_RX.match(s["name"].strip().lower())
        ):
            sub = "__auto__"
        out.append((s["name"], sub, sorted(s["questions"], key=lambda q: q["qIndex"])))
    bad = [x[0] for x in out if x[1] is None]
    return f"section(s) not in the taxonomy or mixed: {bad}" if bad else out


def plan(verbose=True, exam=None):
    """-> [(pid, info, paper, sections)] kept (sorted by exam, id); prints why the others are left out."""
    kept, seen, skipped, byid = [], {}, [], {}
    for slug, d in papers(exam):
        info = info_of(slug, d)
        if info and info["exam"] == "rrb_alp" and info["code"] == "cbt2a" and len(d["sections"]) == 2:
            pa = next((s for s in d["sections"] if re.fullmatch(r"part[- ]?a", s["name"].strip(), re.I) and len(s["questions"]) == 100), None)
            pb = next((s for s in d["sections"] if re.fullmatch(r"part[- ]?b", s["name"].strip(), re.I) and len(s["questions"]) == 75), None)
            if pa and pb:
                d = dict(d, sections=[pa], totalQuestions=100, totalMarks=100, totalTime=5400)
        qs = [q for s in d["sections"] for q in s["questions"]]
        why = None
        if not info:
            why = "no date in the name"
        elif info["date"] < FROM:
            continue
        elif info["memory"]:
            why = "memory-based"
        elif not info["code"]:
            why = "part not recognised (stage / part)"
        elif len(qs) != d["totalQuestions"] or not qs:
            why = f"{len(qs)} of {d['totalQuestions']} questions"
        elif (len(qs), d["totalMarks"]) not in OFFICIAL.get((info["exam"], info["code"]), set()):
            why = f"{len(qs)} questions / {d['totalMarks']} marks, official size {sorted(OFFICIAL.get((info['exam'], info['code']), [])) or 'not defined for this part'}"
        elif sum(1 for q in qs if len(plain(q["text"])) < 3 and "<img" not in q["text"]) > 0.05 * len(qs):
            why = "no English text" if info["hindi"] or any(q.get("hn") for q in qs) else "empty stems"
        elif sum(1 for q in qs if len(q["options"]) != 4 or sum(o["ok"] for o in q["options"]) != 1) > 0.1 * len(qs):
            why = "more than 10% of the questions lack 4 options or exactly one key"
        secs = sections_of(d) if not why else None
        if isinstance(secs, str):
            why = secs
        if not why:
            hs = {sha(q) for q in qs}
            dup = next((k for k, (e0, h0, _) in seen.items() if e0 == info["exam"] and len(hs & h0) >= 0.9 * min(len(hs), len(h0))), None)
            if dup:
                why = f"same questions as {dup}"
        if why:
            skipped.append((d["name"], slug, why))
            continue
        pid = info["date"].replace("-", "") + f"-{info['code']}" + (f"-s{info['shift']}" if info["shift"] else "")
        while (info["exam"], pid) in byid:
            pid += "b"
        byid[(info["exam"], pid)] = slug
        seen[pid] = (info["exam"], hs, slug)
        kept.append((pid, info, d, secs))
    kept.sort(key=lambda k: (k[1]["exam"], k[0]))
    if verbose:
        for n, slug, why in skipped:
            print("skip", n[:78], "|", why)
        c = Counter((i["exam"], i["date"][:4]) for _, i, _, _ in kept)
        print(len(kept), "papers kept;", sum(len([q for s in d["sections"] for q in s["questions"]]) for _, _, d, _ in kept), "questions;", len(skipped), "skipped")
        for (e, y), n in sorted(c.items()):
            print(f"  {e} {y} {n}")
        days = defaultdict(set)
        for pid, i, _, _ in kept:
            days[(i["exam"], i["code"], i["date"])].add(i["shift"])
        gaps = [(k, sorted(s - {None})) for k, s in days.items() if s - {None} and sorted(s - {None}) != list(range(1, max(s - {None}) + 1))]
        print("exam days with a shift number missing (not on the source or not scraped):", gaps if gaps else "none")
    return kept


def counts(exam=None):
    """Observed (questions, marks, minutes) per exam / part / date-year over every dated scrape (kept or not)."""
    seen = defaultdict(Counter)
    for slug, d in papers(exam):
        i = info_of(slug, d)
        if i and i["date"] >= FROM and not i["memory"] and not i["hindi"]:
            seen[(i["exam"], i["code"] or "?", i["date"][:4])][(sum(len(s["questions"]) for s in d["sections"]), d["totalQuestions"], d["totalMarks"], d["totalTime"] // 60)] += 1
    for k, c in sorted(seen.items()):
        print(k, dict(c))


def inventory(exam=None):
    for slug, d in papers(exam):
        qs = [q for s in d["sections"] for q in s["questions"]]
        info = info_of(slug, d)
        print(
            f"{d['name'][:70]:70} {d['totalMarks']:>4}m {d['totalTime'] // 60:>3}min q={len(qs)}/{d['totalQuestions']} "
            f"nokey={sum(1 for q in qs if sum(o['ok'] for o in q['options']) != 1)} "
            f"img={sum(1 for q in qs if '<img' in json.dumps(q))} psg={sum(1 for q in qs if q['parent'])} "
            f"{info and info['code']} {info and info['date']}"
        )


# ---------------------------------------------------------------- audit

def _stated(sol, options):
    """Index of the option an explanation states as the answer ("The correct answer is <option text>."), None when it states none or matches no single option."""
    m = re.search(r"(?:correct (?:answer|option)|answer) is\s*[:\-]?\s*(.{1,120}?)(?:\.\s|\.$|$|\s\(|\sas\s|\sbecause)", plain(sol), re.I)
    if not m:
        return None
    x = norm(m[1])
    hits = [i for i, o in enumerate(options) if norm(plain(o["c"])) and (x == norm(plain(o["c"])) or (len(norm(plain(o["c"]))) >= 4 and x.startswith(norm(plain(o["c"])))))]
    return hits[0] if len(hits) == 1 else None


def audit(exam=None):
    kept = plan(False, _exam_arg(exam))
    pos, byq = Counter(), defaultdict(list)
    for pid, info, d, _ in kept:
        qs = [q for s in d["sections"] for q in s["questions"]]
        skew = Counter(next(i for i, o in enumerate(q["options"]) if o["ok"]) for q in qs if sum(o["ok"] for o in q["options"]) == 1)
        if skew:
            top, n = skew.most_common(1)[0]
            if n > 0.5 * sum(skew.values()):
                print(f"SKEW {info['exam']} {pid}: option {top + 1} is the key of {n}/{sum(skew.values())}")
            pos.update(skew)
        for q in qs:
            ok = [o for o in q["options"] if o["ok"]]
            if len(ok) == 1:
                byq[sha(q)].append((pid, optkey(ok[0]), q["qIndex"] + 1))
    print("key position over all papers:", {k + 1: v for k, v in sorted(pos.items())})
    bad = [(h, v) for h, v in byq.items() if len({x[1] for x in v}) > 1]
    print(len(byq), "distinct questions;", len(bad), "appear in 2+ papers with different keys")
    for _, v in bad[:12]:
        print("  ", v)
    conflict, nofig, stated = [], defaultdict(list), 0
    for pid, info, d, _ in kept:
        for s in d["sections"]:
            for q in s["questions"]:
                k = [i for i, o in enumerate(q["options"]) if o["ok"]]
                n = _stated(q["sol"], q["options"])
                stated += n is not None
                if len(k) == 1 and n is not None and n != k[0]:
                    conflict.append((pid, q["qIndex"] + 1, k[0] + 1, n + 1))
                if (
                    re.search(r"\b(figure|diagram|graph|pie[- ]chart|bar[- ]chart|histogram|table|image)\b", plain(q["text"]), re.I)
                    and "<img" not in q["text"] + "".join(o["c"] for o in q["options"])
                    and "<table" not in q["text"]
                    and not re.search(r"in the (?:given )?(?:figure|diagram)s? (?:above|below)? ?(?:is|are) ", plain(q["text"]))
                ):
                    nofig[pid].append(q["qIndex"] + 1)
    print(f"{stated} explanations state their answer in words;", len(conflict), "of them differ from the key:", conflict[:10])
    print("stems that talk about a figure/graph/table but carry no picture or table (read them):", {p: v[:6] for p, v in list(nofig.items())[:8]}, "in", len(nofig), "papers")


# ---------------------------------------------------------------- tags

def _taxonomy():
    raw = json.loads((REPO / "content/taxonomy.json").read_text())
    tax = {s["id"]: {c["id"]: c for c in s["chapters"]} for s in raw["subjects"]}
    return raw, tax


def _fresh(entry, sub, allowed=None):
    """A cached tag counts only for the subject it was made for (or any allowed chapter when '__auto__')."""
    if not entry:
        return False
    parts = entry[0].split("/")
    if len(parts) != 3:
        return False
    if sub == "__auto__":
        return f"{parts[0]}/{parts[1]}" in allowed if allowed is not None else parts[0] in TAG_SUBS
    return parts[0] == sub


def _chapters_for(exam, raw_tax, tax):
    """Syllabus chapters for `exam` when in taxonomy.json, else all chapters of TAG_SUBS."""
    syl = raw_tax.get("exam_syllabus", {}).get(exam)
    if syl:
        chaps = [c for sec in syl["sections"] for c in sec["chapters"] if c.split("/")[0] in TAG_SUBS]
        if chaps:
            return chaps
    return [f"{sub}/{ch}" for sub in TAG_SUBS for ch in tax[sub]]


def _ssc_reuse():
    """Load confirmed ssc_prepp tags (haiku > classifier) so identical questions across SSC and RRB reuse their exact tag."""
    d = HERE / "data/ssc_prepp"
    haiku = json.loads((d / "haiku.json").read_text()) if (d / "haiku.json").exists() else {}
    tags = json.loads((d / "tags.json").read_text()) if (d / "tags.json").exists() else {}
    by_h = {}
    for src, is_llm in ((tags, False), (haiku, True)):
        for k, v in src.items():
            h = k.split(":", 1)[-1]
            t = v if isinstance(v, str) else v[0]
            m = 9.0 if is_llm else (v[1] if isinstance(v, list) and len(v) > 1 else 0.0)
            if h not in by_h or is_llm:
                by_h[h] = [t, m]
    return by_h


def tag(exam=None):
    """Chapter/subtopic for every question of the kept papers:
    1) exact-hash reuse from ssc_prepp (haiku > tags) and sibling RRB exams;
    2) Tagger(exam, chapters) subject inference for combined ('__auto__') sections;
    3) neural embedding classifier (tools/embed_tag.py: MiniLM + kNN + softmax + TF-IDF) seeded with SSC bank gold."""
    from embed_tag import classify

    raw_tax, tax = _taxonomy()
    cache = json.loads((DATA / "tags.json").read_text()) if (DATA / "tags.json").exists() else {}
    kept = plan(False, _exam_arg(exam))
    if not kept:
        print("no kept papers to tag")
        return
    ssc_by_h = _ssc_reuse()
    examples, by_chap = [], defaultdict(list)
    for f in sorted((REPO / "content/bank").glob("web_*/ssc_*.json")):
        for q in json.loads(f.read_text())["questions"]:
            if q.get("subject") in TAG_SUBS and q.get("tag_margin", 9) >= 0.3 and len(q["stem"]) > 15:
                txt = q["stem"] + "\n" + "\n".join(map(str, q.get("options") or []))
                examples.append((txt, f"{q['subject']}/{q['chapter']}/{q['subtopic']}"))
                by_chap[(q["subject"], q["chapter"])].append((q.get("tag_margin", 9), txt, q["subject"], q["chapter"], q["subtopic"]))
    gold = [
        (txt, s, c, st)
        for rows in by_chap.values()
        for _, txt, s, c, st in sorted(rows, key=lambda x: -x[0])[:40]
    ]

    for e in sorted({i["exam"] for _, i, _, _ in kept}):
        chaps = _chapters_for(e, raw_tax, tax)
        allowed = set(chaps)
        todo = {}
        for _, info, _, secs in plan(False, e):
            for _, sub, qs in secs:
                for q in qs:
                    h = sha(q)
                    if not _fresh(cache.get(f"{e}:{h}"), sub, allowed):
                        if h not in todo or todo[h][0] == "__auto__":
                            todo[h] = (sub, md(q["text"])[0], [md(o["c"], True)[0] for o in q["options"]])
        reused = 0
        for h, (sub, _, _) in list(todo.items()):
            cand = [ssc_by_h.get(h)] + [cache.get(f"{other}:{h}") for other in EXAM_OF.values() if other != e]
            for ent in cand:
                if ent and _fresh(ent, sub, allowed):
                    s, ch, st = ent[0].split("/")
                    if f"{s}/{ch}" in allowed and st in tax[s][ch]["subtopics"]:
                        cache[f"{e}:{h}"] = [ent[0], ent[1]]
                        reused += 1
                        todo.pop(h)
                        break
        if reused:
            print(e, reused, "tags reused from SSC/RRB cache")
        if todo:
            tagger = Tagger(e, chapters=chaps)
            tagger.add_examples(examples)
            resolved = {}
            fallback_tags = {}
            for h, (sub, stem, opts) in todo.items():
                r = tagger.tag(stem, opts, subject=None if sub == "__auto__" else sub)
                chosen = r.tag or (r.top[0][0] if r.top else None)
                if chosen:
                    qsub = chosen.split("/")[0]
                    fallback_tags[h] = [chosen, round(r.margin, 2)]
                else:
                    qsub = chaps[0].split("/")[0] if sub == "__auto__" else sub
                    ch = next(c.split("/")[1] for c in chaps if c.startswith(qsub + "/"))
                    st = next(iter(tax[qsub][ch]["subtopics"]))
                    fallback_tags[h] = [f"{qsub}/{ch}/{st}", 0.0]
                resolved[h] = (qsub if sub == "__auto__" else sub, stem + "\n" + "\n".join(opts))
            emb = classify(e, [(h, s, txt) for h, (s, txt) in resolved.items()], extra_gold=gold, bootstrap=False)
            n_emb, n_fb = 0, 0
            for h, (qsub, _) in resolved.items():
                x = emb.get(h) or {}
                if x.get("chapter") and x.get("subtopic") and f"{qsub}/{x['chapter']}" in allowed and x["subtopic"] in tax[qsub][x["chapter"]]["subtopics"]:
                    cache[f"{e}:{h}"] = [f"{qsub}/{x['chapter']}/{x['subtopic']}", round(x.get("margin", 0), 2)]
                    n_emb += 1
                else:
                    cache[f"{e}:{h}"] = fallback_tags[h]
                    n_fb += 1
            print(e, len(todo), f"questions tagged ({n_emb} embedding, {n_fb} tagger fallback)")
        DATA.mkdir(parents=True, exist_ok=True)
        (DATA / "tags.json").write_text(json.dumps(cache, indent=0, sort_keys=True))


# ---------------------------------------------------------------- images / build

def imgname(url, part, n, k):
    ext = re.search(r"\.(png|jpe?g|gif|webp|svg)(?:\?|$)", url, re.I)
    return f"q{n:02d}-{part}{k}.{(ext[1].lower() if ext else 'png')}"


EMPTY = set()  # picture URLs the source serves as an empty body (tools/papers/data/rrb_prepp/empty_images.json): references to them are dropped


def render(src, exam, pid, n, part, flat=False):
    """HTML -> (markdown, [(url, local file)]) with {{IMGk}} replaced by the local image link."""
    if not EMPTY and (DATA / "empty_images.json").exists():
        EMPTY.update(json.loads((DATA / "empty_images.json").read_text()))
    t, urls = md(src, flat)
    files = [(u, imgname(u, part, n, k)) for k, u in enumerate(urls, 1)]
    for k, (u, f) in enumerate(files, 1):
        t = t.replace(f"{{{{IMG{k}}}}}", "" if u in EMPTY else f"![](img/{exam}/{pid}/{f})")
    return t, [x for x in files if x[0] not in EMPTY]


def _fields(q):
    return [("p", q["parent"]), ("s", q["text"]), ("x", q["sol"])] + [(f"o{i}-", o["c"]) for i, o in enumerate(q["options"], 1)]


def images(exam=None):
    todo = []
    for pid, info, _, secs in plan(False, _exam_arg(exam)):
        for n, q in enumerate((q for _, _, sqs in secs for q in sqs), 1):
            for part, src in _fields(q):
                for u, f in render(src, info["exam"], pid, n, part)[1]:
                    todo.append((u, REPO / "content/img" / info["exam"] / pid / f))
    # cdn.prepp.in is a static CDN: 4 polite workers, 0.2s pause between files, exponential backoff on non-200 responses
    jobs, dests = {}, defaultdict(list)
    for u, dest in todo:
        if not (dest.exists() and dest.stat().st_size > 0):
            dests[u].append(dest)
    for u, ds in dests.items():
        jobs[u] = ds[0]
        ds[0].parent.mkdir(parents=True, exist_ok=True)

    def fetch(item):
        u, dest = item
        for attempt in range(6):
            r = subprocess.run(["curl", "-sL", "-m", "60", "-A", "Mozilla/5.0", "-w", "%{http_code}", u, "-o", str(dest)], capture_output=True, text=True)
            if r.stdout.strip() == "200" and dest.exists() and dest.stat().st_size > 0:
                time.sleep(0.2)
                return True
            if r.stdout.strip() == "200":  # 200 with empty body = broken image on source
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
    with ThreadPoolExecutor(2) as ex:
        for ok in ex.map(fetch, jobs.items()):
            done += ok
            if done % 250 == 0 and ok:
                print(f"  {done} downloaded", flush=True)
    DATA.mkdir(parents=True, exist_ok=True)
    (DATA / "empty_images.json").write_text(json.dumps(sorted(EMPTY), indent=0))
    for u, ds in dests.items():
        if jobs[u].exists():
            for d2 in ds[1:]:
                d2.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy(jobs[u], d2)
    print(len(todo), "image references,", len(jobs), "distinct to fetch,", done, "downloaded")


def shrink(exam=None):
    """Bring every content/img/(rrb|rpf)_* picture under 200 KB (validate.py's limit): shrink the long side step by step with macOS sips."""
    n = 0
    targets = [_exam_arg(exam)] if exam else list(SHORT)
    for e in targets:
        for f in sorted((REPO / "content/img" / e).glob("*/*")):
            if not f.is_file() or f.stat().st_size <= 195_000:
                continue
            out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(f)], capture_output=True, text=True).stdout
            dims = [int(line.split(":")[1]) for line in out.splitlines() if ":" in line and line.split(":")[1].strip().isdigit()]
            if len(dims) < 2:
                continue
            side = max(dims[-2:])
            while f.stat().st_size > 195_000 and side > 300:
                side = int(side * 0.85)
                subprocess.run(["sips", "-Z", str(side), str(f)], capture_output=True)
            n += 1
    print(n, "pictures shrunk")


OPTION_LABELS = "1234"
SUB_ORDER = ["ssc-qa", "ssc-rea", "ssc-gs", "ssc-cs", "ssc-ce", "ssc-ee", "ssc-me"]
SUB_LABEL = {
    "ssc-qa": "Mathematics",
    "ssc-rea": "General Intelligence & Reasoning",
    "ssc-gs": "General Awareness",
    "ssc-cs": "Computer Basics",
    "ssc-ce": "Civil Engineering",
    "ssc-ee": "Electrical Engineering",
    "ssc-me": "Mechanical Engineering",
}


def build(exam=None):
    if not SRC.exists() or not any(SRC.glob("*.json")):
        return  # the scrape (git-ignored) is not on this machine: keep the committed content/pyq/rrb_* files
    tags = json.loads((DATA / "tags.json").read_text()) if (DATA / "tags.json").exists() else {}
    manual = json.loads((DATA / "manual.json").read_text()) if (DATA / "manual.json").exists() else {}
    overrides = json.loads((DATA / "tag_override.json").read_text()) if (DATA / "tag_override.json").exists() else {}
    raw_tax, tax = _taxonomy()
    kept = plan(False, _exam_arg(exam))
    planned = {(k[1]["exam"], k[0]) for k in kept}
    for e in {k[1]["exam"] for k in kept}:
        if (REPO / "content/pyq" / e).exists():
            for f in (REPO / "content/pyq" / e).glob("*.json"):
                if (e, f.stem) not in planned:
                    print("removing stale", f.relative_to(REPO))
                    f.unlink()
        if (REPO / "content/img" / e).exists():
            for dd in (REPO / "content/img" / e).glob("*"):
                if dd.is_dir() and (e, dd.name) not in planned:
                    print("removing stale pictures", dd.relative_to(REPO))
                    shutil.rmtree(dd)
    untagged = [k[0] for k in kept if not all(f"{k[1]['exam']}:{sha(q)}" in tags for s in k[2]["sections"] for q in s["questions"])]
    if untagged:
        print(len(untagged), "papers not built: run `tag` first:", untagged[:5])
    kept = [k for k in kept if k[0] not in untagged]
    keys = defaultdict(set)
    for pid, info, d, _ in kept:
        for s in d["sections"]:
            for q in s["questions"]:
                ok = [o for o in q["options"] if o["ok"]]
                if len(ok) == 1:
                    keys[sha(q)].add(optkey(ok[0]))
    disputed = {h for h, v in keys.items() if len(v) > 1}
    expected = {}
    built = Counter()
    for pid, info, d, secs in kept:
        e = info["exam"]
        allowed = set(_chapters_for(e, raw_tax, tax))
        rows, sections = [], []
        auto_mode = len(secs) == 1 and secs[0][1] == "__auto__"
        auto_subs = []
        if auto_mode:
            present = {tags[f"{e}:{sha(q)}"][0].split("/")[0] for _, _, sqs in secs for q in sqs}
            auto_subs = [s for s in SUB_ORDER if s in present] + sorted(present - set(SUB_ORDER))
            for idx, s in enumerate(auto_subs):
                sections.append({"id": chr(65 + idx), "name": SUB_LABEL.get(s, s), "group": SUB_LABEL.get(s, s), "type": "mcq"})
        for si, (sname, sub, sqs) in enumerate(secs):
            sid = chr(65 + si)
            if not auto_mode:
                sections.append({"id": sid, "name": sname, "group": sname, "type": "mcq"})
            for q in sqs:
                n = len(rows) + 1
                stem, _ = render(q["text"], e, pid, n, "s")
                if q["parent"]:
                    psg, _ = render(q["parent"], e, pid, n, "p")
                    stem = "> " + psg.replace("\n", "\n> ") + "\n\n" + stem
                opts = [render(o["c"], e, pid, n, f"o{i}-", True)[0] for i, o in enumerate(q["options"], 1)]
                sol = render(q["sol"], e, pid, n, "x")[0]
                tg = tags[f"{e}:{sha(q)}"]
                ov = overrides.get(f"{e}:{pid}:{n}")
                if ov:
                    ch = ov.split("/")
                    tg_margin = None
                else:
                    assert _fresh(tg, sub, allowed), ("untagged or stale tag: run tag", pid, n, tg, sub)
                    ch = tg[0].split("/")
                    tg_margin = tg[1]
                qsub = ch[0]
                assert (sub == "__auto__" or qsub == sub) and qsub in tax and ch[1] in tax[qsub] and ch[2] in tax[qsub][ch[1]]["subtopics"], (pid, n, tg)
                q_sid = chr(65 + auto_subs.index(qsub)) if auto_mode else sid
                ok = [i for i, o in enumerate(q["options"]) if o["ok"]]
                flags = []
                row = {
                    "id": f"{e}-{pid}-q{n:02d}",
                    "number": n,
                    "section": q_sid,
                    "subject": qsub,
                    "chapter": ch[1],
                    "subtopic": ch[2],
                    "type": "mcq",
                    "marks": q["pm"],
                    "negative": q["nm"],
                    "stem": stem,
                    "options": opts,
                    "answer": ok[0] if ok else None,
                    "solution": sol,
                    "images": [],
                    "reviewed": False,
                    "verification": "source_key",
                    **({"tag_margin": tg_margin} if tg_margin is not None else {}),
                }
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
                    flags.append("Key not confirmed: this question appears in another RRB paper with a different key. Needs review.")
                if sha(q) in manual:
                    flags.append(manual[sha(q)])
                    row["verification"] = "flagged"
                if flags:
                    row["flag"] = " ".join(flags)
                    if any(f.startswith("Key not confirmed") for f in flags):
                        row["verification"] = "flagged"
                rows.append(row)
        dt = info["date"]
        label = f"{info['part']} · {int(dt[8:])} {MONTHS[int(dt[5:7]) - 1].title()} {dt[:4]}" + (f" · Shift {info['shift']}" if info["shift"] else "")
        neg = sorted({r["negative"] for r in rows})
        meta = {
            "source": f"{SHORT[e]} {info['edition']} · {label}",
            "exam": e,
            "year": int(dt[:4]),
            "paper": pid,
            "label": label,
            "date": dt,
            "shift": info["shift"],
            "part": info["part"],
            "edition": info["edition"],
            "duration_min": d["totalTime"] // 60,
            "total_marks": d["totalMarks"],
            "interface": "jee",
            "option_labels": OPTION_LABELS,
            "practice": True,
            "source_url": f"https://prepp.in/paper/{d['slug'] if 'slug' in d else ''}",
            "license": f"Question paper: Railway Recruitment Boards ({SHORT[e]}). Text, answer key and explanations as published by Prepp (prepp.in); reproduced for education.",
            "sections": sections,
            "negative_fraction": {},
            "notes": f"{len(rows)} questions, {d['totalMarks']} marks, {d['totalTime'] // 60} min; negative marking {'/'.join(str(x) for x in neg)} per wrong answer. Key as published by Prepp (RRB publishes no public archive of keys).",
        }
        out = REPO / "content/pyq" / e / f"{pid}.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps({"meta": meta, "questions": rows}, indent=1, ensure_ascii=False))
        built[e] += 1
        expected[(e, pid)] = len(rows)
    print(dict(built), "papers built;", sum(expected.values()), "questions;", len(disputed), "questions with disputed keys")


def register():
    f = REPO / "content/sources.json"
    t = f.read_text()
    d = json.loads(t)
    for e in EXAM_OF.values():
        files = sorted(p.relative_to(REPO / "content").as_posix() for p in (REPO / "content/pyq" / e).glob("*.json")) if (REPO / "content/pyq" / e).exists() else []
        key = f"{e}_prepp"
        d.pop(key, None)
        if files:
            d[key] = {
                "kind": "pyq",
                "exam": e,
                "name": f"{SHORT[e]} shift-wise papers ({len(files)} papers, text + key + explanation)",
                "paper_url": f"https://prepp.in/{e.replace('_', '-')}-exam/practice-papers",
                "key_url": f"https://prepp.in/{e.replace('_', '-')}-exam/practice-papers",
                "license": f"Question paper: Railway Recruitment Boards ({SHORT[e]}). Text, answer keys and explanations as published by Prepp (prepp.in); reproduced for education.",
                "builder": "tools/papers/rrb_prepp.py",
                "files": files,
                "status": "live",
            }
    f.write_text(json.dumps(d, indent=1) + ("\n" if t.endswith("\n") else ""))
    print("registered", [k for k in d if k in {f"{e}_prepp" for e in SHORT}])


COMMANDS = ("inventory", "counts", "plan", "audit", "tag", "images", "shrink", "build", "register")

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "build"  # tools/build_all.py runs every builder without arguments
    if cmd not in COMMANDS:
        sys.exit(__doc__)
    args = [_exam_arg(a) for a in sys.argv[2:]]
    if cmd == "plan":
        plan(True, *args)  # (plan's first parameter is `verbose`)
    else:
        globals()[cmd](*args)
