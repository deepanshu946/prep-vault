"""SSC past papers (CGL, CHSL, CPO, GD, MTS, JE) from Prepp: shift-wise papers with text, 4 options, answer key and explanation per question.

Data: sources/ssc_work/prepp/<slug>.json (git-ignored), written by tools/papers/ssc_recv.py from the `__NEXT_DATA__` of https://prepp.in/paper/<slug> pages
(browser runner tools/papers/ssc_runner.js: one request at a time, backs off on every HTTP 202). The builder works without the scrape on disk: it then keeps the committed files.
    python3 ssc_prepp.py inventory [exam]   one line per scraped paper
    python3 ssc_prepp.py plan [exam]        papers kept / skipped and why (memory-based, no English, partial, duplicate, unknown section)
    python3 ssc_prepp.py audit [exam]       key checks: option position skew, same question with different keys in two papers, explanation naming another option
    python3 ssc_prepp.py tag [exam]         chapter tags: embedding classifier trained on the tagged SSC bank, cached in tools/papers/data/ssc_prepp/tags.json
    python3 ssc_prepp.py images [exam]      download the pictures the kept papers use (cdn.prepp.in; slow and polite) -> content/img/<exam>/<paper>/
    python3 ssc_prepp.py build [exam]       content/pyq/<exam>/<paper>.json
    python3 ssc_prepp.py register           content/sources.json entries
Rules: a paper is kept whole or not at all (every declared question present, English text, 4 options, a key on 90%+); only batch dates >= FROM are built.
A key is the source's (SSC publishes none): a question whose key disagrees with the same question in another paper, or whose explanation names another option, is flagged for review.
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

SRC = REPO / "sources/ssc_work/prepp"
DATA = HERE / "data/ssc_prepp"
FROM = "2017-01-01"  # batches 1+2 (2022-2026 and 2017-2021); the next batch lowers this again
MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
EXAM_OF = {"cgl": "ssc_cgl", "chsl": "ssc_chsl", "cpo": "ssc_cpo", "gd": "ssc_gd", "mts": "ssc_mts", "je": "ssc_je"}
SHORT = {"ssc_cgl": "SSC CGL", "ssc_chsl": "SSC CHSL", "ssc_cpo": "SSC CPO", "ssc_gd": "SSC GD", "ssc_mts": "SSC MTS", "ssc_je": "SSC JE"}
# section title (lower) -> taxonomy subject; first match wins; {b} = JE branch subject
SECTION_SUBJECT = [(r"statistic", "ssc-stat"), (r"finance|economics", "ssc-fin"), (r"computer", "ssc-cs"), (r"engineering|civil|electrical|mechanical|structural|\bpart\b", "{b}"),
                   (r"reasoning|intelligence", "ssc-rea"), (r"awareness|general knowledge|general studies|\bgk\b", "ssc-gs"), (r"quant|math|numerical|arithmetic", "ssc-qa"), (r"english|comprehension", "ssc-eng")]
BRANCH = {"ce": "ssc-ce", "ee": "ssc-ee", "me": "ssc-me"}
# Official paper sizes {(questions, total marks)} per (exam, part code), from the SSC notices (content/exams/ssc_*.json "pattern") and checked against what the scrape shows (`counts`).
# A paper with any other size is left out and listed by `plan`: a mock must have the official question count.
OFFICIAL = {
    ("ssc_cgl", "t1"): {(100, 200)}, ("ssc_cgl", "t2p1"): {(150, 450)}, ("ssc_cgl", "t2p2"): {(100, 200)}, ("ssc_cgl", "t2p3"): {(100, 200)},
    ("ssc_chsl", "t1"): {(100, 200)}, ("ssc_chsl", "t2"): {(135, 405)},
    ("ssc_mts", "mts"): {(90, 270), (100, 100)},  # 2023+: Session I 40 (maths 20 + reasoning 20, 3 marks, no negative) + Session II 50 (GA 25 + English 25, 3 marks, -1); the 2021 cycle (held 2022) was 4 x 25 = 100 marks
    ("ssc_gd", "gd"): {(80, 160), (100, 100)},  # CBE 2022-25: GI&R 20, GK 20, Elementary Maths 20, English 20 (Hindi is the alternative to English); 2021 was 100 questions
    **{("ssc_je", f"{b}-p1"): {(200, 200)} for b in ("ce", "ee", "me")},  # Paper-I: GI&R 50, GA 50, General Engineering 100 (1 mark, -0.25)
    **{("ssc_je", f"{b}-p2"): {(100, 300)} for b in ("ce", "ee", "me")},  # Paper-II: the branch's technical paper, 100 questions (3 marks, -1)
    ("ssc_cpo", "p1"): {(200, 200)}, ("ssc_cpo", "p2"): {(200, 200)},  # CPO Paper-I: GI&R 50, GK 50, Quant 50, English 50; Paper-II: English Language & Comprehension 200
    ("ssc_cgl", "t2quant"): {(100, 200)}, ("ssc_cgl", "t2eng"): {(200, 200)},  # CGL 2019-21 Tier-II ran as separate papers (Quant 100, English 200, Statistics 100, Finance 100)
}


# ---------------------------------------------------------------- reading

def papers(exam=None):
    for f in sorted(SRC.glob("*.json")):
        slug = f.stem
        m = re.match(r"ssc-(cgl|chsl|cpo|gd|mts|je)-", slug)
        if m and (exam in (None, EXAM_OF[m[1]])):
            d = dict(json.loads(f.read_text()), slug=slug)
            if m[1] == "gd" and len(d["sections"]) == 5 and re.search(r"[\u0900-\u097F]|hindi", d["sections"][-1]["name"], re.I):
                # GD offers English OR Hindi as the 4th section; Prepp prints both (100 questions). The English paper is the official 80.
                d["sections"] = d["sections"][:-1]
                d["totalQuestions"] = sum(len(x["questions"]) for x in d["sections"])
                d["totalMarks"] = sum(q["pm"] for x in d["sections"] for q in x["questions"])
            yield slug, d


def info_of(slug, d):
    """name/slug -> dict(exam, code, part, date 'YYYY-MM-DD', shift, edition year, memory, hindi, branch)."""
    name = re.sub(r"\s+", " ", d["name"])
    exam = EXAM_OF[re.match(r"ssc-(\w+?)-", slug)[1]]
    dm = re.search(r"(\d{1,2})-([A-Za-z]{3})[a-z]*-(\d{4})", name)
    if dm:
        day, mon, yr = int(dm[1]), MONTHS.index(dm[2].lower()) + 1, int(dm[3])
    else:
        dm = re.search(r"([A-Za-z]{3})[a-z]* (\d{1,2}), ?(\d{4})", name) or re.search(r"(\d{1,2})(?:st|nd|rd|th)? ([A-Za-z]{3})[a-z]* (\d{4})", name) or re.search(r"(\d{1,2})-([a-z]{3})-(20\d\d)", slug)
        if not dm:
            return None
        dm = [dm[0], dm[1], dm[2].lower() if not dm[1].isdigit() else dm[2][:3].lower(), dm[3]] if dm[1].isdigit() else dm
        if dm[1].isdigit():
            day, mon, yr = int(dm[1]), MONTHS.index(dm[2]) + 1, int(dm[3])
        else:
            day, mon, yr = int(dm[2]), MONTHS.index(dm[1].lower()) + 1, int(dm[3])
    sh = re.search(r"Shift[- ]?(\d)", name, re.I) or re.search(r"shift-(\d)", slug)
    ed = re.search(r"\b(20[12]\d)\b", name.split("(")[0] if "(" in name else name)
    low = name.lower()
    tier = re.search(r"tier[- ]?(i{1,2}\b|1|2)", low)
    pap = re.search(r"paper[- ]?(i{1,3}\b|1|2|3)", low)
    pn = {"i": "1", "ii": "2", "iii": "3"}.get(pap[1], pap[1]) if pap else None
    tn = {"i": "1", "ii": "2"}.get(tier[1], tier[1]) if tier else None
    branch = None
    if exam == "ssc_je":
        b = re.search(r"\bje\b[^()]{0,12}?\b(ce|ee|me)\b|\b(civil|electrical|mechanical)\b", low)
        branch = (b[1] or {"civil": "ce", "electrical": "ee", "mechanical": "me"}[b[2]]) if b else None
        if not branch:  # June-2024 titles name neither branch nor paper: the engineering section's name and the size (200 = Paper-I, 100 = Paper-II) say it
            sb = re.search(r"\b(civil|electrical|mechanical)\b", " ".join(x["name"] for x in d["sections"]).lower())
            branch = {"civil": "ce", "electrical": "ee", "mechanical": "me"}[sb[1]] if sb else None
        if not pn:
            pn = "1" if d["totalQuestions"] >= 150 else "2"
    if exam == "ssc_cgl" and (tn == "2" or re.search(r"jso|finance and accounting", low)):  # Tier-II: Paper-I (maths, reasoning, English, GA, computer), II = Statistics (JSO), III = Finance (AAO); 2019-21 had them as separate papers
        k = ("p2" if re.search(r"jso|statistic|paper[- ]?(?:ii|2)\b", low) else "p3" if re.search(r"finance|aao|paper[- ]?(?:iii|3)\b", low) else "quant" if re.search(r"\bquant", low) and not pap
             else "eng" if re.search(r"\benglish\b", low) and not pap else "p1")
        code = "t2" + k
        part = {"p1": "Tier-II Paper-I", "p2": "Tier-II Paper-II (Statistics)", "p3": "Tier-II Paper-III (Finance and Economics)", "quant": "Tier-II Quantitative Abilities", "eng": "Tier-II English Language and Comprehension"}[k]
    elif exam in ("ssc_cgl", "ssc_chsl"):
        code, part = (f"t{tn}", f"Tier-{'I' * int(tn)}") if tn else (None, None)
    elif exam == "ssc_cpo":
        pn = pn or tn  # Prepp sometimes calls CPO Paper-II "Tier 2"
        code, part = (f"p{pn}", f"Paper-{'I' * int(pn)}") if pn else (None, None)
    elif exam == "ssc_je":
        code, part = (f"{branch}-p{pn}", f"{ {'ce': 'Civil', 'ee': 'Electrical', 'me': 'Mechanical'}[branch] } Paper-{'I' * int(pn)}") if branch and pn else (None, None)
    else:
        code, part = exam[4:], "Computer Based Examination" if exam == "ssc_gd" else "Session I + II"
    return dict(exam=exam, code=code, part=part, date=f"{yr}-{mon:02d}-{day:02d}", shift=int(sh[1]) if sh else None, edition=int(ed[1]) if ed else yr, branch=branch,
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


# Tier-II Paper-I modules: three printed sections hold five modules (sizes are the official ones: CGL 30+30 / 45+25 / 20, CHSL 30+30 / 40+20 / 15)
T2_MODULES = {
    ("ssc_cgl", (60, 70, 20)): [("Mathematical Abilities", "ssc-qa", 30), ("General Intelligence and Reasoning", "ssc-rea", 30), ("English Language and Comprehension", "ssc-eng", 45),
                                ("General Awareness", "ssc-gs", 25), ("Computer Knowledge", "ssc-cs", 20)],
    ("ssc_mts", (40, 50)): [("Numerical and Mathematical Ability", "ssc-qa", 20), ("Reasoning Ability and Problem Solving", "ssc-rea", 20), ("General Awareness", "ssc-gs", 25),
                            ("English Language and Comprehension", "ssc-eng", 25)],
    ("ssc_chsl", (60, 60, 15)): [("Mathematical Abilities", "ssc-qa", 30), ("General Intelligence and Reasoning", "ssc-rea", 30), ("English Language and Comprehension", "ssc-eng", 40),
                                 ("General Awareness", "ssc-gs", 20), ("Computer Knowledge", "ssc-cs", 15)],
}


# Module order inside a combined section is not the same in every paper (MTS Session II prints GA+English in either order): decide by content.
CUES = {
    "ssc-rea": re.compile(r"series|coded|coding|syllogism|venn|analogy|odd one|odd man|classification|blood|dice|cube|mirror|water image|statement|conclusion|sitting|facing|rank|clock|calendar|missing|folded|paper|direction|embedded|related to|same way|alike|letter|symbol", re.I),
    "ssc-eng": re.compile(r"synonym|antonym|idiom|phrase|error|spelling|spelt|one[- ]word|substitut|voice|speech|narrat|blank|sentence|passage|cloze|comprehension|jumbled|rearrang|grammar|improve|meaning|\bword|spell|underlined|noun|verb|adjective", re.I),
}


# Hand-verified layouts for the odd papers (every question read): the question indexes (0-based, within the combined section) of each module.
# MTS 16 Oct 2024 shift 1, Session II: English 20, General Awareness 25, then a 5-question English cloze group.
LAYOUT_OVERRIDE = {("ssc_mts", "2024-10-16", 1, 50): {"ssc-eng": list(range(0, 20)) + list(range(45, 50)), "ssc-gs": list(range(20, 45))}}


def _dens(qs, subj):
    return sum(bool(CUES[subj].search(plain(q["text"]))) for q in qs) / max(1, len(qs))


def _swapped(qs, s1, n1, s2, n2):
    """True when the data fits 'module s2 first, then s1' better than 's1 first, then s2' (cue density of the reasoning / English module)."""
    if s1 in CUES:
        return _dens(qs[n2:], s1) - _dens(qs[:n2], s1) > _dens(qs[:n1], s1) - _dens(qs[n1:], s1)
    if s2 in CUES:
        return _dens(qs[:n2], s2) - _dens(qs[n2:], s2) > _dens(qs[n1:], s2) - _dens(qs[:n1], s2)
    return False


def sections_of(info, d):
    """-> [(name, subject, [questions in order])] or an error string. The subject comes from the paper kind and the section title; a title that names two subjects
    (CGL Tier-II Paper-I prints 'Maths + Reasoning' / 'English + GA' as one section) is split by the exam's fixed module sizes (30+30, 45+25, then 20), never guessed.
    Paper-II (JSO) and Paper-III (AAO) are Statistics and Finance & Economics whatever Prepp calls their sections ('Quantitative Aptitude', 'Test')."""
    forced = {("ssc_cgl", "t2p2"): "ssc-stat", ("ssc_cgl", "t2p3"): "ssc-fin", ("ssc_cpo", "p2"): "ssc-eng"}.get((info["exam"], info["code"]))
    out = []
    for s in d["sections"]:
        t = s["name"].lower().replace("numerical awareness", "numerical ability").replace("awarness", "awareness")
        if info["exam"] != "ssc_je":
            t = re.sub(r"\bpart[- ]?[a-d]?\b[- :]*", "", t)  # "Part-A-General Intelligence ..." (only JE Paper-II uses Part as a technical heading)
        fams = {sj for rx, sj in SECTION_SUBJECT if re.search(rx, t)}
        if forced:
            fams = {forced}
        elif len(fams) > 1 and not re.search(r"engineering|civil|electrical|mechanical|structural", t):
            fams = {"mixed"}
        sub = fams.pop() if len(fams) == 1 else None
        if sub == "{b}":
            sub = BRANCH.get(info["branch"])
        out.append([s["name"], sub, sorted(s["questions"], key=lambda q: q["qIndex"])])
    mods = T2_MODULES.get((info["exam"], tuple(len(x[2]) for x in out))) if info["code"] in ("t2p1", "t2", "mts") else None
    if mods:
        printed = [len(x[2]) for x in out]
        flat = [q for x in out for q in x[2]]
        out, pos, mi = [], 0, 0
        for size in printed:  # the modules that make up each printed section, in the official order; a pair is turned round when the content says so
            group, tot = [], 0
            while tot < size:
                group.append(mods[mi])
                tot += mods[mi][2]
                mi += 1
            qs = flat[pos:pos + size]
            ov = LAYOUT_OVERRIDE.get((info["exam"], info["date"], info["shift"], size))
            if ov and len(group) == 2:
                for name, sub, n in group:
                    out.append([name, sub, [qs[i] for i in ov[sub]]])
                    assert len(out[-1][2]) == n, (info["date"], sub)
                pos += size
                d["_swapped"] = True
                continue
            if len(group) == 2 and _swapped(qs, group[0][1], group[0][2], group[1][1], group[1][2]):
                group = group[::-1]
                d["_swapped"] = True
            for name, sub, n in group:
                out.append([name, sub, flat[pos:pos + n]])
                pos += n
    bad = [x[0] for x in out if x[1] in (None, "mixed")]
    return f"section(s) not in the taxonomy or mixed: {bad}" if bad else [tuple(x) for x in out]


def plan(verbose=True, exam=None):
    """-> [(pid, info, paper, subjects)] kept (sorted by date); prints why the others are left out."""
    kept, seen, skipped, byid, swapped = [], {}, [], {}, []
    for slug, d in papers(exam):
        info = info_of(slug, d)
        qs = [q for s in d["sections"] for q in s["questions"]]
        why = None
        if not info:
            why = "no date in the name"
        elif info["date"] < FROM:
            continue
        elif info["memory"]:
            why = "memory-based"
        elif not info["code"]:
            why = "part not recognised (tier / paper / branch)"
        elif len(qs) != d["totalQuestions"] or not qs:
            why = f"{len(qs)} of {d['totalQuestions']} questions"
        elif (len(qs), d["totalMarks"]) not in OFFICIAL.get((info["exam"], info["code"]), set()):
            why = f"{len(qs)} questions / {d['totalMarks']} marks, official size {sorted(OFFICIAL.get((info['exam'], info['code']), [])) or 'not defined for this part'}"
        elif sum(1 for q in qs if len(plain(q["text"])) < 3 and "<img" not in q["text"]) > 0.05 * len(qs):
            why = "no English text" if info["hindi"] or any(q["hn"] for q in qs) else "empty stems"
        elif sum(1 for q in qs if len(q["options"]) != 4 or sum(o["ok"] for o in q["options"]) != 1) > 0.1 * len(qs):
            why = "more than 10% of the questions lack 4 options or exactly one key"
        secs = sections_of(info, d) if not why else None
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
        if d.get("_swapped"):
            swapped.append(pid)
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
        print(len(swapped), "combined-section papers whose modules are printed in the other order (detected by content):", swapped[:12])
        print("exam days with a shift number missing (not on the source or not scraped):", gaps if gaps else "none")
    return kept


def counts(exam=None):
    """Observed (questions, marks, minutes) per exam / part / date-year over every dated scrape (kept or not), with how many papers show each: the evidence for OFFICIAL."""
    seen = defaultdict(Counter)
    for slug, d in papers(EXAM_OF.get(exam, exam)):
        i = info_of(slug, d)
        if i and i["date"] >= FROM and not i["memory"] and not i["hindi"]:
            seen[(i["exam"], i["code"] or "?", i["date"][:4])][(sum(len(s["questions"]) for s in d["sections"]), d["totalQuestions"], d["totalMarks"], d["totalTime"] // 60)] += 1
    for k, c in sorted(seen.items()):
        print(k, dict(c))


def inventory(exam=None):
    for slug, d in papers(EXAM_OF.get(exam, exam)):
        qs = [q for s in d["sections"] for q in s["questions"]]
        info = info_of(slug, d)
        print(f"{d['name'][:70]:70} {d['totalMarks']:>4}m {d['totalTime'] // 60:>3}min q={len(qs)}/{d['totalQuestions']} nokey={sum(1 for q in qs if sum(o['ok'] for o in q['options']) != 1)} "
              f"img={sum(1 for q in qs if '<img' in json.dumps(q))} psg={sum(1 for q in qs if q['parent'])} {info and info['code']} {info and info['date']}")


# ---------------------------------------------------------------- audit

def _stated(sol, options):
    """Index of the option an explanation states as the answer ("The correct answer is <option text>."), None when it states none or the text matches no single option.
    (Option numbers in the explanations are not usable: "blank no. 4", "2 nd February" and the like.)"""
    m = re.search(r"(?:correct (?:answer|option)|answer) is\s*[:\-]?\s*(.{1,120}?)(?:\.\s|\.$|$|\s\(|\sas\s|\sbecause)", plain(sol), re.I)
    if not m:
        return None
    x = norm(m[1])
    hits = [i for i, o in enumerate(options) if norm(plain(o["c"])) and (x == norm(plain(o["c"])) or (len(norm(plain(o["c"]))) >= 4 and x.startswith(norm(plain(o["c"])))))]
    return hits[0] if len(hits) == 1 else None


def audit(exam=None):
    kept = plan(False, EXAM_OF.get(exam, exam))
    pos, byq = Counter(), defaultdict(list)
    for pid, info, d, _ in kept:
        qs = [q for s in d["sections"] for q in s["questions"]]
        skew = Counter(next(i for i, o in enumerate(q["options"]) if o["ok"]) for q in qs if sum(o["ok"] for o in q["options"]) == 1)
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
    for h, v in bad[:12]:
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
                if re.search(r"\b(figure|diagram|graph|pie[- ]chart|bar[- ]chart|histogram|table|image)\b", plain(q["text"]), re.I) and "<img" not in q["text"] + "".join(o["c"] for o in q["options"]) \
                        and "<table" not in q["text"] and not re.search(r"in the (?:given )?(?:figure|diagram)s? (?:above|below)? ?(?:is|are) ", plain(q["text"])):
                    nofig[pid].append(q["qIndex"] + 1)
    print(f"{stated} explanations state their answer in words;", len(conflict), "of them differ from the key:", conflict[:10])
    print("stems that talk about a figure/graph/table but carry no picture or table (read them):", {p: v[:6] for p, v in list(nofig.items())[:8]}, "in", len(nofig), "papers")


# ---------------------------------------------------------------- tags

def _tax():
    t = json.loads((REPO / "content/taxonomy.json").read_text())
    return {s["id"]: {c["id"]: c for c in s["chapters"]} for s in t["subjects"]}


def _fresh(entry, sub):
    """A cached classifier tag counts only for the subject it was made for (a section's subject can change when the section handling is fixed)."""
    return bool(entry) and entry[0].split("/")[0] == sub


def tag(exam=None, mode="classifier"):
    """Chapter/subtopic for every question of the kept papers, restricted to the chapters of the question's section subject that the exam's syllabus holds."""
    from embed_tag import classify
    tax = _tax()
    cache = json.loads((DATA / "tags.json").read_text()) if (DATA / "tags.json").exists() else {}
    for e in sorted({i["exam"] for _, i, _, _ in plan(False, EXAM_OF.get(exam, exam))}):
        todo = {}
        for pid, info, d, secs in plan(False, e):
            for _, sub, qs in secs:
                for q in qs:
                    if not _fresh(cache.get(f"{e}:{sha(q)}"), sub):
                        todo[sha(q)] = (sub, md(q["text"])[0] + "\n" + "\n".join(md(o["c"], True)[0] for o in q["options"]))
        llm, reused = _haiku(), 0
        for h, (sub, _) in list(todo.items()):  # the same question in another SSC exam's papers: take that exam's tag when the subject is the same and the chapter belongs to this exam
            for other in EXAM_OF.values():
                if other == e:
                    continue
                for src, is_llm in ((llm.get(f"{other}:{h}"), True), ((cache.get(f"{other}:{h}") or [None])[0], False)):
                    ch = src.split("/") if src else None
                    if ch and ch[0] == sub and ch[1] in tax[sub] and e in tax[sub][ch[1]]["exams"] and ch[2] in tax[sub][ch[1]]["subtopics"]:
                        if is_llm:
                            llm[f"{e}:{h}"] = src
                            cache[f"{e}:{h}"] = [src, -1]  # placeholder: build() takes the Haiku tag above it
                        else:
                            cache[f"{e}:{h}"] = [src, cache[f"{other}:{h}"][1]]
                        reused += 1
                        todo.pop(h)
                        break
                else:
                    continue
                break
        if reused:
            (DATA / "haiku.json").write_text(json.dumps(llm, indent=0, sort_keys=True))
            (DATA / "tags.json").write_text(json.dumps(cache, indent=0, sort_keys=True))
            print(e, reused, "tags reused from the other SSC exams")
        if not todo:
            continue
        if mode == "haiku":  # no classifier (needs the Metal GPU): leave a placeholder (margin -1) that `tagin` offers to the Haiku agents; `build` refuses it
            for h, (sub, _) in todo.items():
                ch, v = next(iter(tax[sub].items()))
                ch = next((c for c, v in tax[sub].items() if e in v["exams"]), ch)
                cache[f"{e}:{h}"] = [f"{sub}/{ch}/{next(iter(tax[sub][ch]['subtopics']))}", -1]
            (DATA / "tags.json").write_text(json.dumps(cache, indent=0, sort_keys=True))
            print(e, len(todo), "questions left for the Haiku agents (`tagin`)")
            continue
        gold = []
        for f in sorted((REPO / "content/bank").glob("web_*/ssc_*.json")):
            for q in json.loads(f.read_text())["questions"]:
                if e in q.get("exam_tags", []) and q.get("tag_margin", 9) >= 0.3 and len(q["stem"]) > 15 and e in tax[q["subject"]][q["chapter"]]["exams"]:
                    gold.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), q["subject"], q["chapter"], q["subtopic"]))
        r = classify(e, [(h, sub, t) for h, (sub, t) in todo.items()], extra_gold=gold, bootstrap=False)
        miss = 0
        for h, (sub, _) in todo.items():
            x = r.get(h) or {}
            if x.get("chapter") and x.get("subtopic") and e in tax[sub][x["chapter"]]["exams"]:
                cache[f"{e}:{h}"] = [f"{sub}/{x['chapter']}/{x['subtopic']}", round(x.get("margin", 0), 2)]
            else:
                miss += 1
        print(e, len(todo), "questions classified,", miss, "without a tag")
        (DATA / "tags.json").parent.mkdir(parents=True, exist_ok=True)
        (DATA / "tags.json").write_text(json.dumps(cache, indent=0, sort_keys=True))


def subjcheck(exam=None, thr="1.0"):
    """Report-only: questions whose content fits another SSC subject much better (margin >= thr) than their section's, by a classifier trained over all SSC subjects on the tagged bank.
    Catches questions Prepp filed in the wrong section, but ~2% of questions come out (cloze blanks, comprehension, GA numbers... are legitimate), so the list is read by hand and NOT used to flag rows. -> data/ssc_prepp/subject_suspects.json {exam:sha: [section subject, predicted subject, margin]}."""
    from embed_tag import classify
    gold = []
    for f in sorted((REPO / "content/bank").glob("web_*/ssc_*.json")):
        for q in json.loads(f.read_text())["questions"]:
            if q.get("tag_margin", 9) >= 0.3 and len(q["stem"]) > 15:
                gold.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), "all", q["subject"], "x"))
    items, where = [], {}
    for pid, info, d, secs in plan(False, EXAM_OF.get(exam, exam)):
        for _, sub, qs in secs:
            for q in qs:
                k = f"{info['exam']}:{sha(q)}"
                if k not in where:
                    where[k] = sub
                    items.append((k, "all", md(q["text"])[0] + "\n" + "\n".join(md(o["c"], True)[0] for o in q["options"])))
    r = classify("ssc_cgl", items, extra_gold=gold, bootstrap=False)
    eng = {"ssc-ce", "ssc-ee", "ssc-me"}
    out = {}
    for k, sub in where.items():
        x = r.get(k) or {}
        pred = x.get("chapter")
        if pred and pred != sub and not ({pred, sub} <= eng) and x.get("margin", 0) >= float(thr):
            out[k] = [sub, pred, round(x["margin"], 2)]
    f = DATA / "subject_suspects.json"
    old = json.loads(f.read_text()) if f.exists() else {}
    old.update(out)
    for k in [k for k in old if k in where and k not in out]:  # re-checked and no longer suspect
        del old[k]
    f.write_text(json.dumps(old, indent=0, sort_keys=True))
    from collections import Counter
    print(len(items), "questions checked,", len(out), "suspects:", Counter((v[0], v[1]) for v in out.values()).most_common(8))


def _haiku():
    f = DATA / "haiku.json"
    return json.loads(f.read_text()) if f.exists() else {}


def tagin(exam=None, thr="0.4", size="70"):
    """Questions whose classifier tag is unsure (margin < thr) and that no LLM pass has tagged yet -> sources/ssc_work/tag_in/<exam>-<subject>-<n>.json, `size` per batch.
    Each batch carries the allowed chapter/subtopic ids of that exam and subject; a Haiku agent writes sources/ssc_work/tag_out/<same name> = {id: "chapter/subtopic"}. Then run `tagcheck`."""
    tax, cache, done = _tax(), json.loads((DATA / "tags.json").read_text()), _haiku()
    out = REPO / "sources/ssc_work/tag_in"
    out.mkdir(parents=True, exist_ok=True)
    for f in out.glob("*.json"):
        f.unlink()
    todo = defaultdict(dict)
    for pid, info, d, secs in plan(False, EXAM_OF.get(exam, exam)):
        e = info["exam"]
        for _, sub, qs in secs:
            for q in qs:
                k = f"{e}:{sha(q)}"
                if _fresh(cache.get(k), sub) and cache[k][1] < float(thr) and not (k in done and done[k].split("/")[0] == sub):
                    todo[(e, sub)][sha(q)] = {"id": sha(q), "q": md(q["text"])[0][:600], "o": [md(o["c"], True)[0][:90] for o in q["options"]]}
    n = 0
    for (e, sub), qs in sorted(todo.items()):
        allowed = {c: list(v["subtopics"]) for c, v in tax[sub].items() if e in v["exams"]}
        rows = list(qs.values())
        for i in range(0, len(rows), int(size)):
            (out / f"{e}__{sub}__{i // int(size)}.json").write_text(json.dumps({"chapters": allowed, "questions": rows[i:i + int(size)]}, ensure_ascii=False))
            n += 1
    print(sum(len(v) for v in todo.values()), "questions in", n, "batches ->", out)


def tagcheck(exam=None):
    """Merge the agents' answers (sources/ssc_work/tag_out) into tools/papers/data/ssc_prepp/haiku.json; an id or tag that is not valid for the exam is dropped and reported."""
    tax, done = _tax(), _haiku()
    ok = bad = 0
    for f in sorted((REPO / "sources/ssc_work/tag_out").glob("*.json")):
        e, sub, _ = f.stem.split("__")
        want = {q["id"] for q in json.loads((REPO / "sources/ssc_work/tag_in" / f.name).read_text())["questions"]}
        try:
            got = json.loads(f.read_text())
        except ValueError:
            print("not JSON:", f.name)
            continue
        for h in want:
            c, _, s = str(got.get(h, "")).partition("/")
            if c in tax[sub] and e in tax[sub][c]["exams"] and s in tax[sub][c]["subtopics"]:
                done[f"{e}:{h}"] = f"{sub}/{c}/{s}"
                ok += 1
            else:
                bad += 1
    (DATA / "haiku.json").write_text(json.dumps(done, indent=0, sort_keys=True))
    print(ok, "tags taken,", bad, "missing or invalid (they keep the classifier's tag; `tagin` offers them again)")


def _solve():
    f = DATA / "solve.json"
    return json.loads(f.read_text()) if f.exists() else {"1": {}, "2": {}}


def solvein(exam=None, rnd="1", n="0", size="50"):
    """Blind re-solve of the source's keys by Haiku agents. Round 1: text-only Quantitative / Reasoning / English questions (n of them at random, 0 = all) -> sources/ssc_work/solve_in/*.json
    (no key in the file); round 2: the questions whose round-1 answer differs from the key, to be worked out step by step. Agents write sources/ssc_work/solve_out/<same name> = {id: 1-4}.
    A key is flagged in `build` only when both rounds agree with each other and differ from it."""
    import random
    sv, out = _solve(), REPO / "sources/ssc_work/solve_in"
    out.mkdir(parents=True, exist_ok=True)
    for f in out.glob("*.json"):
        f.unlink()
    pool = {}
    for pid, info, d, secs in plan(False, EXAM_OF.get(exam, exam)):
        for _, sub, qs in secs:
            for q in qs:
                ok = [i for i, o in enumerate(q["options"]) if o["ok"]]
                if sub in ("ssc-qa", "ssc-rea", "ssc-eng", "ssc-stat") and len(ok) == 1 and "<img" not in json.dumps(q["text"] + str(q["options"]) + q["parent"]):
                    pool[sha(q)] = (ok[0] + 1, {"id": sha(q), "q": (md(q["parent"])[0] + "\n\n" if q["parent"] else "") + md(q["text"])[0], "o": [md(o["c"], True)[0] for o in q["options"]]})
    if rnd == "1":
        ids = sorted(h for h in pool if h not in sv["1"])
        random.Random(7).shuffle(ids)
        ids = ids[: int(n)] if int(n) else ids
    else:
        ids = sorted(h for h in pool if h in sv["1"] and sv["1"][h] != pool[h][0] and h not in sv["2"])
    rows = [pool[h][1] for h in ids]
    for i in range(0, len(rows), int(size)):
        (out / f"r{rnd}__{i // int(size)}.json").write_text(json.dumps(rows[i:i + int(size)], ensure_ascii=False))
    print(len(rows), f"questions for round {rnd} in", -(-len(rows) // int(size)), "batches ->", out, f"(pool {len(pool)})")


def solvecheck(exam=None):
    """Merge sources/ssc_work/solve_out into data/ssc_prepp/solve.json and report how often the agents' answer differs from the source's key."""
    sv = _solve()
    keyof = {}
    for pid, info, d, secs in plan(False, EXAM_OF.get(exam, exam)):
        for _, sub, qs in secs:
            for q in qs:
                ok = [i for i, o in enumerate(q["options"]) if o["ok"]]
                if len(ok) == 1:
                    keyof[sha(q)] = ok[0] + 1
    for f in sorted((REPO / "sources/ssc_work/solve_out").glob("*.json")):
        rnd = f.stem.split("__")[0][1:]
        try:
            for h, a in json.loads(f.read_text()).items():
                if h in keyof and str(a) in "1234" and a:
                    sv[rnd][h] = int(a)
        except ValueError:
            print("not JSON:", f.name)
    (DATA / "solve.json").write_text(json.dumps(sv, indent=0, sort_keys=True))
    r1 = {h: a for h, a in sv["1"].items() if h in keyof}
    dis = [h for h, a in r1.items() if a != keyof[h]]
    both = [h for h in dis if h in sv["2"] and sv["2"][h] == r1[h]]
    print(f"round 1: {len(r1)} answered, {len(dis)} differ from the key ({100 * len(dis) / max(1, len(r1)):.1f}%); round 2: {sum(1 for h in dis if h in sv['2'])} re-solved, {len(both)} confirm the disagreement (flagged in build)")


# ---------------------------------------------------------------- images / build

def imgname(url, part, n, k):
    ext = re.search(r"\.(png|jpe?g|gif|webp|svg)(?:\?|$)", url, re.I)
    return f"q{n:02d}-{part}{k}.{(ext[1].lower() if ext else 'png')}"


EMPTY = set()  # picture URLs the source serves as an empty body (tools/papers/data/ssc_prepp/empty_images.json): references to them are dropped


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
    for pid, info, d, secs in plan(False, EXAM_OF.get(exam, exam)):
        for n, q in enumerate((q for _, _, sqs in secs for q in sqs), 1):  # n = the row number build() uses
            for part, src in _fields(q):
                for u, f in render(src, info["exam"], pid, n, part)[1]:
                    todo.append((u, REPO / "content/img" / info["exam"] / pid / f))
    # cdn.prepp.in is a static CDN (not the throttled app server): 6 workers, each pauses 0.2 s between files; a non-200 (throttle / 202 / 429 / 5xx) pauses THAT worker 30 s, 60 s, 2 min... then retries the same file
    from concurrent.futures import ThreadPoolExecutor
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
            if r.stdout.strip() == "200" and dest.exists() and dest.stat().st_size > 0:  # (a few pictures really are tiny)
                time.sleep(0.2)
                return True
            if r.stdout.strip() == "200":  # 200 with an empty body = a broken picture on the source, not a throttle: remember it, no pause (render() then drops the reference)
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
            if done % 250 == 0 and ok:
                print(f"  {done} downloaded", flush=True)
    (DATA / "empty_images.json").parent.mkdir(parents=True, exist_ok=True)
    (DATA / "empty_images.json").write_text(json.dumps(sorted(EMPTY), indent=0))
    for u, ds in dests.items():  # the same picture used by another question / paper: copy
        if jobs[u].exists():
            for d2 in ds[1:]:
                d2.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy(jobs[u], d2)
    print(len(todo), "image references,", len(jobs), "distinct to fetch,", done, "downloaded")


def shrink(exam=None):
    """Bring every content/img/<exam> picture under 200 KB (validate.py's limit): shrink the long side step by step with macOS sips."""
    n = 0
    for f in sorted((REPO / "content/img").glob(f"{EXAM_OF.get(exam, exam) or 'ssc_*'}/*/*")):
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


OPTION_LABELS = "1234"


def build(exam=None):
    if not SRC.exists():
        return  # the scrape (git-ignored) is not on this machine: keep the committed content/pyq/ssc_* files
    tags, llm, solve = json.loads((DATA / "tags.json").read_text()), _haiku(), _solve()
    manual = json.loads((DATA / "manual.json").read_text()) if (DATA / "manual.json").exists() else {}
    overrides = json.loads((DATA / "tag_override.json").read_text()) if (DATA / "tag_override.json").exists() else {}
    tax = _tax()
    kept = plan(False, EXAM_OF.get(exam, exam))
    planned = {(k[1]["exam"], k[0]) for k in kept}
    for e in {k[1]["exam"] for k in kept}:  # a file this plan no longer makes (an old part code, a paper dropped as a copy) must not stay behind
        for f in (REPO / "content/pyq" / e).glob("*.json"):
            if (e, f.stem) not in planned:
                print("removing stale", f.relative_to(REPO))
                f.unlink()
        for dd in ((REPO / "content/img" / e).glob("*") if (REPO / "content/img" / e).exists() else []):
            if dd.is_dir() and (e, dd.name) not in planned:
                print("removing stale pictures", dd.relative_to(REPO))
                shutil.rmtree(dd)
    untagged = [k[0] for k in kept if not all(f"{k[1]['exam']}:{sha(q)}" in tags for s in k[2]["sections"] for q in s["questions"])]  # (the tag step covers every question of a kept paper)
    if untagged:
        print(len(untagged), "papers not built: run `tag` first:", untagged[:5])
    kept = [k for k in kept if k[0] not in untagged]
    # the same question with different keys in different papers: flag every copy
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
        rows, sections = [], []
        for si, (sname, sub, sqs) in enumerate(secs):
            sid = chr(65 + si)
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
                lt = llm.get(f"{e}:{sha(q)}")  # a Haiku-checked tag replaces the classifier's unsure one (tag_margin then absent)
                lt = lt if lt and lt.split("/")[0] == sub else None
                ov = overrides.get(f"{e}:{pid}:{n}")  # one row whose twin in the same paper sits in another subject (same text, two sections): tagged by hand
                if ov:
                    lt = ov
                else:
                    assert _fresh(tg, sub) and (lt or tg[1] >= 0), ("untagged or stale tag: run tag / tagin / tagcheck", pid, n, tg, sub)
                ch = (lt or tg[0]).split("/")
                assert ch[0] == sub and ch[1] in tax[sub] and ch[2] in tax[sub][ch[1]]["subtopics"], (pid, n, tg)
                ok = [i for i, o in enumerate(q["options"]) if o["ok"]]
                flags = []
                row = {"id": f"{e}-{pid}-q{n:02d}", "number": n, "section": sid, "subject": sub, "chapter": ch[1], "subtopic": ch[2], "type": "mcq", "marks": q["pm"], "negative": q["nm"],
                       "stem": stem, "options": opts, "answer": ok[0] if ok else None, "solution": sol, "images": [], "reviewed": False, "verification": "source_key", **({} if lt else {"tag_margin": tg[1]})}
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
                    flags.append("Key not confirmed: this question appears in another SSC paper with a different key. Needs review.")
                if sha(q) in manual:  # read by hand: the question itself is defective in the source (data/ssc_prepp/manual.json {sha: note})
                    flags.append(manual[sha(q)])
                    row["verification"] = "flagged"
                a1, a2 = solve["1"].get(sha(q)), solve["2"].get(sha(q))
                if len(ok) == 1 and a1 and a1 == a2 and a1 != ok[0] + 1:
                    flags.append(f"Key not confirmed: two independent re-solves chose option {a1}, the source's key is option {ok[0] + 1}. Needs review.")
                if flags:
                    row["flag"] = " ".join(flags)
                    if any(f.startswith("Key not confirmed") for f in flags):
                        row["verification"] = "flagged"
                rows.append(row)
        dt = info["date"]
        label = f"{info['part']} · {int(dt[8:])} {MONTHS[int(dt[5:7]) - 1].title()} {dt[:4]}" + (f" · Shift {info['shift']}" if info["shift"] else "")
        neg = sorted({r["negative"] for r in rows})
        meta = {"source": f"{SHORT[e]} {info['edition']} · {label}", "exam": e, "year": int(dt[:4]), "paper": pid, "label": label, "date": dt, "shift": info["shift"], "part": info["part"], "edition": info["edition"],
                "duration_min": d["totalTime"] // 60,
                "total_marks": d["totalMarks"], "interface": "jee", "option_labels": OPTION_LABELS, "practice": True, "source_url": f"https://prepp.in/paper/{d['slug'] if 'slug' in d else ''}",
                "license": f"Question paper: Staff Selection Commission ({SHORT[e]}). Text, answer key and explanations as published by Prepp (prepp.in); reproduced for education.",
                "sections": sections, "negative_fraction": {},
                "notes": f"{len(rows)} questions, {d['totalMarks']} marks, {d['totalTime'] // 60} min; negative marking {'/'.join(str(x) for x in neg)} per wrong answer. Key as published by Prepp (SSC publishes no public archive of keys)."}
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
    assert json.dumps(d, indent=1, ensure_ascii=False) + "\n" == t or json.dumps(d, indent=1, ensure_ascii=False) == t, "sources.json formatting changed: edit by hand"
    for e in EXAM_OF.values():
        files = sorted(p.relative_to(REPO / "content").as_posix() for p in (REPO / "content/pyq" / e).glob("*.json")) if (REPO / "content/pyq" / e).exists() else []
        key = f"{e}_prepp"
        d.pop(key, None)
        if files:
            d[key] = {"kind": "pyq", "exam": e, "name": f"{SHORT[e]} shift-wise papers ({len(files)} papers, text + key + explanation)",
                      "paper_url": f"https://prepp.in/{e.replace('_', '-')}-exam/practice-papers", "key_url": f"https://prepp.in/{e.replace('_', '-')}-exam/practice-papers",
                      "license": f"Question paper: Staff Selection Commission ({SHORT[e]}). Text, answer keys and explanations as published by Prepp (prepp.in); reproduced for education.",
                      "builder": "tools/papers/ssc_prepp.py", "files": files, "status": "live"}
    f.write_text(json.dumps(d, indent=1, ensure_ascii=False) + ("\n" if t.endswith("\n") else ""))
    print("registered", [k for k in d if k.endswith("_prepp") and k.startswith("ssc")])


COMMANDS = ("inventory", "counts", "plan", "audit", "tag", "tagin", "tagcheck", "subjcheck", "solvein", "solvecheck", "images", "shrink", "build", "register")

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "build"  # tools/build_all.py runs every builder without arguments
    if cmd not in COMMANDS:
        sys.exit(__doc__)
    args = [EXAM_OF.get(a, a) for a in sys.argv[2:]]
    if cmd == "plan":
        plan(True, *args)  # (plan's first parameter is `verbose`)
    else:
        globals()[cmd](*args)
