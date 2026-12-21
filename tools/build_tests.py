#!/usr/bin/env python3
"""Test series generator: content/tests/<exam>.json, the ready-made tests shown on the site's "Test series" tab.

Why a lockfile: every student must always see the same "Test 7", and growing the question bank must only ADD tests. So the tests are
generated here, saved in git, and the generator is append-only: tests already in the file are never reshuffled or resized. A re-run
with the same bank changes nothing; with a bigger bank it appends new tests built from questions no test of that kind uses yet.

Only question-bank questions are used (never PYQs). How many tests an exam gets comes from how many questions it has, on a curve that
grows slower than the bank, so a small bank still gets tests and a huge one is not turned into thousands of them:
    budget U(n) = min(cap * n, k * n^0.7)  (questions the ready-made tests may use out of n)
    topic tests  (per chapter, n = the chapter's bank questions): k=1.5, cap=50%: floor(U/20) tests of 20; one test of U when 10 <= U < 20
    "mixed topics" tests: the same rule on the pooled questions of the chapters too small for their own tests, per subject
    full-length  (n = the exam's bank questions): k=3, cap=30%: floor(U / paper size) tests, each shaped like the exam's latest paper
    mini mocks   (only while there is no full test): floor(U / 30) tests of 30 questions, the paper scaled down
    caps: at most MAX_FULL (50) full / mini tests per exam and MAX_TOPIC (5) topic tests per chapter (or per subject's mixed group), whatever the bank size
Usage: python3 tools/build_tests.py [--check]   (--check only validates the saved files, writes nothing)
"""
import hashlib, json, math, re, sys
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"
OUT = CONTENT / "tests"

TOPIC_SIZE, MINI_SIZE, MIN_TEST = 20, 30, 10
TOPIC_K, TOPIC_CAP, FULL_K, FULL_CAP, EXP = 1.5, 0.5, 3.0, 0.3, 0.7
MAX_FULL, MAX_TOPIC = 50, 5  # hard caps per exam (full tests) and per chapter / mixed group (topic tests), however big the bank gets
PRACTICE_SIZE, PRACTICE_MIN = 60, 90  # exams with no past paper yet: a plain 60-question, +1/no-negative practice pattern


def budget(n, k, cap):
    return min(cap * n, k * n ** EXP)


def rank(exam, scope, qid):
    """A stable pseudo-random order: the same questions always sort the same way, whatever else is in the bank."""
    return hashlib.sha1(f"{exam}|{scope}|{qid}".encode()).hexdigest()


def sha_of(sections):
    return hashlib.sha1("\n".join(q for s in sections for q in s["qids"]).encode()).hexdigest()[:12]


def slug(s):
    return "".join(c if c.isalnum() else "-" for c in s.lower()).strip("-")


# ---------------------------------------------------------------- reading the content
def read_bank():
    """{exam: [{id, subject, chapter, type}]}: live bank questions with an answer key, per exam they are tagged for."""
    pool = defaultdict(list)
    for f in sorted((CONTENT / "bank").rglob("*.json")):
        d = json.loads(f.read_text())
        if (d.get("meta") or {}).get("draft"):
            continue
        for q in d.get("questions", []):
            if q.get("dropped") or q.get("retired") or q.get("answer") is None:
                continue
            for e in q.get("exam_tags") or []:
                pool[e].append({"id": q["id"], "subject": q["subject"], "chapter": q["chapter"], "type": q["type"]})
    return pool


def latest_papers():
    """{exam: (meta, questions)} of each exam's most recent non-draft past paper: the format its full tests copy."""
    best = {}
    for f in sorted((CONTENT / "pyq").rglob("*.json")):
        d = json.loads(f.read_text())
        m = d.get("meta") or {}
        if m.get("draft") or not m.get("exam"):
            continue
        key = m.get("date") or str(m.get("year", ""))
        if m["exam"] not in best or key >= best[m["exam"]][0]:
            best[m["exam"]] = (key, m, d.get("questions", []))
    return {e: (m, qs) for e, (_, m, qs) in best.items()}


# ---------------------------------------------------------------- templates (the shape of a full test)
def paper_template(meta, qs):
    """Slots of the paper: per section, how many questions of each (subject, type, marks, negative)."""
    qs = [q for q in qs if not q.get("dropped")]
    nf = meta.get("negative_fraction") or {}
    secs = {s["id"]: s for s in meta.get("sections") or []}
    order = [s["id"] for s in meta.get("sections") or []] or [""]
    out = []
    for sid in order:
        mine = [q for q in qs if (q.get("section") or "") == sid] if secs else qs
        if not mine:
            continue
        slots = Counter()
        for q in mine:
            marks = q.get("marks") or 1
            neg = q["negative"] if q.get("negative") is not None else round(marks * (nf.get(q["type"]) or 0), 4)
            slots[(q["subject"], q["type"], marks, neg, bool(q.get("partial")))] += 1
        s = secs.get(sid, {})
        out.append({"id": sid or "all", "name": s.get("name") or "All questions", "group": s.get("group"), "attempt_limit": s.get("attempt_limit"),
                    "duration_min": s.get("duration_min"),  # sectional timing (CAT): the section's own clock, copied to the test
                    "slots": [{"subject": k[0], "type": k[1], "marks": k[2], "negative": k[3], "partial": k[4], "count": n} for k, n in sorted(slots.items())]})
    return {"pattern": "paper", "duration_min": meta.get("duration_min") or 180, "interface": meta.get("interface"), "option_labels": meta.get("option_labels"), "sections": out}


def _slot(subject, count, marks, negative):
    return {"subject": subject, "type": "mcq", "marks": marks, "negative": negative, "partial": False, "count": count}


def _sec(sid, name, subject, count, marks, negative, minutes=None, group=None):
    return {"id": sid, "name": name, "group": group, "attempt_limit": None, "duration_min": minutes, "slots": [_slot(subject, count, marks, negative)]}


def _msec(sid, name, subjects, marks, negative, minutes=None, group=None):
    """A section drawing on several subjects: {subject: question count}."""
    return {"id": sid, "name": name, "group": group, "attempt_limit": None, "duration_min": minutes, "slots": [_slot(sub, n, marks, negative) for sub, n in subjects.items()]}


DEFENCE_T = {"upsc_cse", "uppsc_pcs", "upsc_ese", "cds", "nda", "capf_ac", "afcat"}  # civil-services / defence exams: official patterns below, never the (partial / sample) past papers


def official_templates(exam):
    """SSC (no past papers in the bank yet): full tests shaped like the exam's first paper, from the official pattern (content/exams/ssc_*.json).
    Returns a list of variants (SSC JE: one per engineering branch, tests cycle through them) or None for other exams."""
    R, G, Q, E = "ssc-rea", "ssc-gs", "ssc-qa", "ssc-eng"
    paper = lambda mins, secs, label=None: {"pattern": "paper", "duration_min": mins, "interface": None, "option_labels": None, "sections": secs, "label": label}
    if exam == "ssc_cgl":  # Tier-I: 100 Q, 60 min, +2 / -0.5, 15-minute sectional timers
        return [paper(60, [_sec("rea", "General Intelligence and Reasoning", R, 25, 2, 0.5, 15), _sec("gs", "General Awareness", G, 25, 2, 0.5, 15),
                           _sec("qa", "Quantitative Aptitude", Q, 25, 2, 0.5, 15), _sec("eng", "English Comprehension", E, 25, 2, 0.5, 15)])]
    if exam == "ssc_chsl":  # Tier-I
        return [paper(60, [_sec("eng", "English Language", E, 25, 2, 0.5, 15), _sec("rea", "General Intelligence", R, 25, 2, 0.5, 15),
                           _sec("qa", "Quantitative Aptitude", Q, 25, 2, 0.5, 15), _sec("gs", "General Awareness", G, 25, 2, 0.5, 15)])]
    if exam == "ssc_cpo":  # Paper-I: +1 / -0.25
        return [paper(60, [_sec("rea", "General Intelligence and Reasoning", R, 25, 1, 0.25, 15), _sec("gs", "General Knowledge and General Awareness", G, 25, 1, 0.25, 15),
                           _sec("qa", "Quantitative Aptitude", Q, 25, 1, 0.25, 15), _sec("eng", "English Comprehension", E, 25, 1, 0.25, 15)])]
    if exam == "ssc_gd":  # computer-based exam: 80 Q, 60 min, +2 / -0.25
        return [paper(60, [_sec("rea", "General Intelligence and Reasoning", R, 20, 2, 0.25), _sec("gs", "General Knowledge and General Awareness", G, 20, 2, 0.25),
                           _sec("qa", "Elementary Mathematics", Q, 20, 2, 0.25), _sec("eng", "English", E, 20, 2, 0.25)])]
    if exam == "ssc_mts":  # Session-I (no negative marking) + Session-II (-1), 45 min each
        return [paper(90, [_sec("qa", "Numerical and Mathematical Ability", Q, 20, 3, 0, group="Session I"), _sec("rea", "Reasoning Ability and Problem Solving", R, 20, 3, 0, group="Session I"),
                           _sec("gs", "General Awareness", G, 25, 3, 1, group="Session II"), _sec("eng", "English Language and Comprehension", E, 25, 3, 1, group="Session II")])]
    if exam == "ssc_je":  # Paper-I: reasoning 50 + GA 50 + 100 engineering of the opted branch, 120 min, +1 / -0.25
        return [paper(120, [_sec("rea", "General Intelligence and Reasoning", R, 50, 1, 0.25), _sec("gs", "General Awareness", G, 50, 1, 0.25),
                            _sec("eng", f"General Engineering: {name}", sub, 100, 1, 0.25)], name)
                for sub, name in (("ssc-ce", "Civil"), ("ssc-ee", "Electrical"), ("ssc-me", "Mechanical"))]
    # ---- civil services / defence (tools/add_defence.py; patterns from the official notices, question counts of the recent papers)
    third = lambda m: round(m / 3, 4)
    if exam == "upsc_cse":  # shaped like the real 2025 papers: GS Paper I (100 Q, +2 / -0.667) and CSAT (80 Q, +2.5 / -0.833), 120 min each
        out = []
        for stem, label in (("2025p1", "Prelims Paper I · General Studies"), ("2025p2", "Prelims Paper II · CSAT")):
            f = CONTENT / "pyq" / "upsc_cse" / f"{stem}.json"
            if f.exists():
                d = json.loads(f.read_text())
                out.append({**paper_template(d["meta"], d["questions"]), "label": label})
        return out or None
    if exam == "nda":
        return [paper(150, [_sec("maths", "Mathematics", "nda-math", 120, 2.5, third(2.5))], "Paper I · Mathematics"),
                paper(150, [_sec("english", "Part A: English", "def-eng", 50, 4, third(4)), _msec("gk", "Part B: General Knowledge", {"gs-sci": 50, "gs-his": 20, "gs-geo": 20, "gs-cur": 10}, 4, third(4))], "Paper II · General Ability Test")]
    if exam == "cds":
        return [paper(120, [_sec("english", "English", "def-eng", 120, round(100 / 120, 4), third(100 / 120))], "English"),
                paper(120, [_msec("gk", "General Knowledge", {"gs-his": 25, "gs-geo": 20, "gs-pol": 12, "gs-eco": 13, "gs-sci": 30, "gs-cur": 20}, round(100 / 120, 4), third(100 / 120))], "General Knowledge"),
                paper(120, [_sec("maths", "Elementary Mathematics", "cds-math", 100, 1, third(1))], "Elementary Mathematics")]
    if exam == "afcat":
        main = paper(120, [_sec("verbal", "Verbal Ability in English", "def-eng", 25, 3, 1), _sec("numerical", "Numerical Ability", "cds-math", 18, 3, 1), _sec("reasoning", "Reasoning and Military Aptitude", "def-rea", 32, 3, 1),
                           _msec("awareness", "General Awareness", {"gs-his": 5, "gs-geo": 5, "gs-pol": 3, "gs-sci": 6, "gs-cur": 6}, 3, 1)], "AFCAT")
        ekt = [paper(45, [_sec("ekt", f"EKT: {name}", sub, 50, 3, 1)], f"EKT · {name}") for sub, name in (("afcat-me", "Mechanical"), ("afcat-cs", "Computer Science"), ("afcat-ee", "Electrical and Electronics"))]
        return [main, main] + ekt  # the main paper twice: two of every five tests are the 100-question paper, the rest the technical-branch EKT
    if exam == "capf_ac":
        return [paper(120, [_msec("paper1", "Paper I: General Ability and Intelligence", {"csat": 30, "gs-sci": 20, "gs-cur": 20, "gs-pol": 13, "gs-eco": 12, "gs-his": 15, "gs-geo": 15}, 2, third(2))], "Paper I")]
    if exam == "upsc_ese":
        return [paper(120, [_sec("gs", "General Studies and Engineering Aptitude", "ese-gs", 100, 2, third(2))], "Stage-I Paper I")] + [
            paper(180, [_sec("disc", f"{name} Engineering", sub, 150, 2, third(2))], f"Stage-I Paper II · {name}") for sub, name in (("ese-ce", "Civil"), ("ese-me", "Mechanical"), ("ese-ee", "Electrical"), ("ese-et", "Electronics and Telecommunication"))]
    if exam == "uppsc_pcs":
        return [paper(120, [_msec("gs", "General Studies", {"gs-his": 30, "gs-geo": 22, "gs-pol": 24, "gs-eco": 22, "gs-env": 14, "gs-sci": 22, "gs-cur": 16}, round(200 / 150, 4), third(200 / 150))], "Prelims Paper I"),
                paper(120, [_sec("csat", "CSAT (qualifying)", "csat", 100, 2, third(2))], "Prelims Paper II · CSAT")]
    return None


def practice_template(exam, pool, tax):
    """No past paper yet: one section per syllabus section (or one for all), questions split by how big each subject is, +1 / no negative."""
    syl = (tax.get("exam_syllabus") or {}).get(exam, {}).get("sections") or []
    size_by_subject = Counter(q["subject"] for q in pool)
    groups = []
    for s in syl:
        subs = sorted({c.split("/")[0] for c in s["chapters"]} & set(size_by_subject))
        if subs:
            groups.append((s["id"], s["name"], subs))
    if not groups:
        groups = [("all", "All questions", sorted(size_by_subject))]
    weight = {g[0]: sum(size_by_subject[x] for x in g[2]) for g in groups}
    shares = apportion({g[0]: weight[g[0]] for g in groups}, PRACTICE_SIZE)
    out = []
    for gid, name, subs in groups:
        per = apportion({x: size_by_subject[x] for x in subs}, shares[gid])
        out.append({"id": gid, "name": name, "group": None, "attempt_limit": None,
                    "slots": [{"subject": x, "type": "mcq", "marks": 1, "negative": 0, "partial": False, "count": n} for x, n in per.items() if n]})
    return {"pattern": "practice", "duration_min": PRACTICE_MIN, "interface": None, "option_labels": None, "sections": [s for s in out if s["slots"]]}


def apportion(weights, total):
    """Largest-remainder split of `total` over `weights` (the pieces always add up to exactly `total`)."""
    s = sum(weights.values()) or 1
    raw = {k: total * v / s for k, v in weights.items()}
    got = {k: int(math.floor(v)) for k, v in raw.items()}
    for k in sorted(raw, key=lambda k: (raw[k] - got[k], k), reverse=True)[: total - sum(got.values())]:
        got[k] += 1
    return got


def fit_template(tpl, subjects):
    """Drop slots for subjects the bank has nothing for (the full test then covers the subjects we do have)."""
    secs = []
    for s in tpl["sections"]:
        slots = [x for x in s["slots"] if x["subject"] in subjects]
        if slots:
            secs.append({**s, "slots": slots})
    return {**tpl, "sections": secs}


def size_of(tpl):
    return sum(x["count"] for s in tpl["sections"] for x in s["slots"])


def scale(tpl, size):
    """The same template at `size` questions (mini mocks): counts split by largest remainder, empty slots dropped."""
    keys = [(i, j) for i, s in enumerate(tpl["sections"]) for j, _ in enumerate(s["slots"])]
    got = apportion({k: tpl["sections"][k[0]]["slots"][k[1]]["count"] for k in keys}, size)
    secs = []
    for i, s in enumerate(tpl["sections"]):
        slots = [{**x, "count": got[(i, j)]} for j, x in enumerate(s["slots"]) if got[(i, j)]]
        if slots:
            d = s.get("duration_min")  # a sectional paper keeps its sections' clocks, each scaled by the section's share of the questions
            secs.append({**s, "slots": slots, "attempt_limit": None, "duration_min": max(5, round(d * sum(x["count"] for x in slots) / max(1, sum(x["count"] for x in s["slots"])))) if d else None})
    total = sum(s["duration_min"] for s in secs) if secs and all(s.get("duration_min") for s in secs) else max(10, round(tpl["duration_min"] * size / max(1, size_of(tpl)) / 5) * 5)
    return {**tpl, "sections": secs, "duration_min": total}


def modal_marking(tpl):
    """(marks, negative) per question type that a topic test of this exam uses: the template's most common values."""
    c = defaultdict(Counter)
    for s in tpl["sections"]:
        for x in s["slots"]:
            c[x["type"]][(x["marks"], x["negative"])] += x["count"]
    return {t: v.most_common(1)[0][0] for t, v in c.items()}


# ---------------------------------------------------------------- generation
def make_test(kind, tid, title, tpl_sections, picks, added, duration, extra=None):
    secs = []
    for s, qs in zip(tpl_sections, picks):
        marks = [m for _, m, _, _ in qs]
        negs = [n for _, _, n, _ in qs]
        main = Counter(x[3] for x in qs).most_common(1)[0][0]
        name = s["name"]
        label = re.search(r"\s*[·:(-]\s*(mcq|msq|nat)\b.*$", name, re.I)
        if label and label.group(1).lower() != main:  # the bank had too few questions of the paper's type here: don't name the section after it
            name = name[: label.start()]
        secs.append({"id": s["id"], "name": name, **({"group": s["group"]} if s.get("group") else {}),
                     **({"attempt_limit": s["attempt_limit"]} if s.get("attempt_limit") else {}),
                     **({"duration_min": s["duration_min"]} if s.get("duration_min") else {}),
                     "type": main,
                     "qids": [x[0] for x in qs], "marks": marks[0] if len(set(marks)) == 1 else marks, "negative": negs[0] if len(set(negs)) == 1 else negs})
    if secs and all(x.get("duration_min") for x in secs):  # sectional timing: the test lasts as long as its sections (a section the bank could not fill is gone with its time)
        duration = sum(x["duration_min"] for x in secs)
    t = {"id": tid, "kind": kind, "title": title, "added": added, "duration_min": duration,
         "n": sum(len(s["qids"]) for s in secs), "sections": secs, **(extra or {})}
    t["sha"] = sha_of(secs)
    return t


def generate(exam, pool, tpl_full, tax, existing, added, variants=None):
    """Returns (tests, report): `existing` first and untouched (apart from swapping out questions that left the bank), then new tests."""
    tests = [json.loads(json.dumps(t)) for t in existing]
    by_id = {q["id"]: q for q in pool}
    report = []
    names = {s["id"]: {"name": s["name"], "chapters": {c["id"]: c["name"] for c in s["chapters"]}} for s in tax["subjects"]}
    sname = lambda s: names.get(s, {}).get("name", s)
    cname = lambda s, c: names.get(s, {}).get("chapters", {}).get(c, c)

    # 1. swap out questions that are no longer in the bank (removed, retired, dropped, retagged), by an unused one of the same chapter and type
    used = {"topic": set(), "full": set()}
    group = lambda t: "full" if t["kind"] in ("full", "mini") else "topic"
    for t in tests:
        used[group(t)].update(q for s in t["sections"] for q in s["qids"])
    for t in tests:
        for s in t["sections"]:
            kept_qids = []
            for qid in s["qids"]:
                if qid in by_id:
                    kept_qids.append(qid)
                    continue
                cand = sorted((q for q in pool if q["id"] not in used[group(t)] and q["type"] == s["type"]
                               and (not t.get("chapter") or (q["subject"], q["chapter"]) == tuple(t["chapter"].split("/")))
                               and (not t.get("subject") or q["subject"] == t["subject"])), key=lambda q: rank(exam, t["id"], q["id"]))
                if cand:
                    kept_qids.append(cand[0]["id"])
                    used[group(t)].add(cand[0]["id"])
                    t.setdefault("replaced", []).append({"from": qid, "to": cand[0]["id"], "on": added})
                    report.append(f"{t['id']}: {qid} left the bank, replaced by {cand[0]['id']}")
                else:
                    report.append(f"{t['id']}: {qid} left the bank and was pruned (no unused replacement)")
            s["qids"] = kept_qids
        t["sections"] = [s for s in t["sections"] if s["qids"]]
        t["n"] = sum(len(s["qids"]) for s in t["sections"])
        t["chapters"] = sorted({f"{by_id[qid]['subject']}/{by_id[qid]['chapter']}" for s in t["sections"] for qid in s["qids"] if qid in by_id})
        t["sha"] = sha_of(t["sections"])
    tests = [t for t in tests if t["n"] > 0]

    # 2. topic tests: per chapter, then "mixed topics" per subject for the chapters too small to have their own
    by_ch = defaultdict(list)
    for q in pool:
        if not q["chapter"].endswith("-unsorted"):
            by_ch[(q["subject"], q["chapter"])].append(q)
    marking = modal_marking(tpl_full) if tpl_full["sections"] else {}
    mk = lambda ty: marking.get(ty) or (1, 0)
    pace = tpl_full["duration_min"] / max(1, size_of(tpl_full)) if tpl_full["sections"] else 1.5
    topic_extra = lambda **kw: {"pattern": tpl_full["pattern"], "interface": tpl_full.get("interface"), "option_labels": tpl_full.get("option_labels"), **kw}

    def add_topic(kind, prefix, title, scope, cands, size, subject, chapter, count_now, target):
        n = count_now
        while n < target:
            free = sorted((q for q in cands if q["id"] not in used["topic"]), key=lambda q: rank(exam, prefix, q["id"]))[:size]
            if len(free) < min(size, MIN_TEST):
                break
            n += 1
            qs = [(q["id"], mk(q["type"])[0], mk(q["type"])[1], q["type"]) for q in free]
            used["topic"].update(q["id"] for q in free)
            sec = {"id": "a", "name": scope, "group": None, "attempt_limit": None}
            tests.append(make_test(kind, f"{prefix}-{n}", title(n), [sec], [qs], added, max(10, math.ceil(len(qs) * pace / 5) * 5),
                                   topic_extra(subject=subject, **({"chapter": chapter} if chapter else {}))))
            report.append(f"new {tests[-1]['id']} ({len(qs)} questions)")

    def target_for(n, size=TOPIC_SIZE):
        u = budget(n, TOPIC_K, TOPIC_CAP)
        return (0, 0) if u < MIN_TEST else ((1, int(u)) if u < size else (min(MAX_TOPIC, int(u // size)), size))

    thin = defaultdict(list)
    for (s, c), qs in sorted(by_ch.items()):
        target, size = target_for(len(qs))
        have = sum(1 for t in tests if t["kind"] == "topic" and t.get("chapter") == f"{s}/{c}")
        if target or have:
            add_topic("topic", f"topic-{s}-{c}", lambda n, s=s, c=c: f"{cname(s, c)} · Test {n}", cname(s, c), qs, size, s, f"{s}/{c}", have, target)
        else:
            thin[s].extend(qs)
    for s, qs in sorted(thin.items()):
        target, size = target_for(len(qs))
        have = sum(1 for t in tests if t["kind"] == "mix" and t.get("subject") == s)
        if target or have:
            add_topic("mix", f"mix-{s}", lambda n, s=s: f"{sname(s)} · Mixed topics · Test {n}", f"{sname(s)}: mixed topics", qs, size, s, None, have, target)

    # 3. full-length tests (or mini mocks while the bank is too small for one)
    N = len(pool)
    S = size_of(tpl_full)
    full_have = sum(1 for t in tests if t["kind"] == "full")
    mini_have = sum(1 for t in tests if t["kind"] == "mini")
    u = budget(N, FULL_K, FULL_CAP)

    def fill(tpl, key):
        """One test's questions per slot (id, marks, negative, type), or None if a slot cannot be filled from questions no full test uses yet."""
        taken, picks = set(), []
        for s in tpl["sections"]:
            row = []
            for x in s["slots"]:
                free = [q for q in pool if q["subject"] == x["subject"] and q["id"] not in used["full"] and q["id"] not in taken]
                by_rank = lambda qs: sorted(qs, key=lambda q: rank(exam, key, q["id"]))
                got = by_rank(q for q in free if q["type"] == x["type"])[: x["count"]]
                if len(got) < x["count"]:  # too few of that type in the bank: top up with other types of the same subject
                    got += by_rank(q for q in free if q["type"] != x["type"])[: x["count"] - len(got)]
                if len(got) < x["count"]:
                    return None
                taken.update(q["id"] for q in got)
                row += [(q["id"], x["marks"], x["negative"], q["type"]) for q in got]
            picks.append(row)
        return picks

    if S >= 2 * MIN_TEST:
        k_target = min(MAX_FULL, int(u // S))
        n = full_have
        while n < k_target:
            v = variants[n % len(variants)] if variants else tpl_full  # SSC JE: tests cycle through the engineering branches
            picks = fill(v, f"full-{n + 1}")
            if picks is None:
                report.append(f"full test {n + 1}: not enough unused questions for every slot, stopping at {n}")
                break
            n += 1
            used["full"].update(q[0] for row in picks for q in row)
            tests.append(make_test("full", f"full-{n}", f"Test {n}" + (f" · {v['label']}" if v.get("label") else ""), v["sections"], picks, added, v["duration_min"],
                                   {"pattern": v["pattern"], "interface": v.get("interface"), "option_labels": v.get("option_labels")}))
            report.append(f"new full-{n} ({tests[-1]['n']} questions)")
        full_have = n
    if full_have == 0 and S > MINI_SIZE:
        m_target = min(MAX_FULL, int(u // MINI_SIZE))
        mini = scale(tpl_full, MINI_SIZE)
        n = mini_have
        while n < m_target:
            picks = fill(mini, f"mini-{n + 1}")
            if picks is None:
                break
            n += 1
            used["full"].update(q[0] for row in picks for q in row)
            tests.append(make_test("mini", f"mini-{n}", f"Mini mock {n}", mini["sections"], picks, added, mini["duration_min"],
                                   {"pattern": "mini", "interface": tpl_full.get("interface"), "option_labels": tpl_full.get("option_labels")}))
            report.append(f"new mini-{n} ({tests[-1]['n']} questions)")
    for t in tests:  # which chapters a test draws on (lets a build without a database load just those chapter files)
        if "chapters" not in t:
            t["chapters"] = sorted({f"{by_id[q]['subject']}/{by_id[q]['chapter']}" for s in t["sections"] for q in s["qids"] if q in by_id})
    return tests, report


# ---------------------------------------------------------------- checks
def check(exam, tests, pool_ids=None):
    """Problems with a saved test list (empty = fine): ids, hashes, a question used twice within a group, sizes."""
    bad, seen_ids = [], set()
    used = {"topic": {}, "full": {}}
    for t in tests:
        if t["id"] in seen_ids:
            bad.append(f"{exam}: duplicate test id {t['id']}")
        seen_ids.add(t["id"])
        if t["sha"] != sha_of(t["sections"]):
            bad.append(f"{exam}: {t['id']} was changed after it was generated (hash mismatch)")
        if t["n"] != sum(len(s["qids"]) for s in t["sections"]):
            bad.append(f"{exam}: {t['id']} says n={t['n']} but has {sum(len(s['qids']) for s in t['sections'])} questions")
        g = "full" if t["kind"] in ("full", "mini") else "topic"
        for s in t["sections"]:
            for q in s["qids"]:
                if q in used[g]:
                    bad.append(f"{exam}: {q} is in both {used[g][q]} and {t['id']}")
                used[g][q] = t["id"]
                if pool_ids is not None and q not in pool_ids:
                    bad.append(f"{exam}: {t['id']} uses {q}, which is not a live bank question for this exam")
    return bad


def main():
    only_check = "--check" in sys.argv
    tax = json.loads((CONTENT / "taxonomy.json").read_text())
    pool_all, papers = read_bank(), latest_papers()
    for e in DEFENCE_T:
        papers.pop(e, None)  # official templates instead (past papers of these exams are partial samples or a mix of papers)
    today = date.today().isoformat()
    OUT.mkdir(exist_ok=True)
    problems, summary = [], []
    for exam in sorted(set(pool_all) | {f.stem for f in OUT.glob("*.json")}):
        path = OUT / f"{exam}.json"
        old = json.loads(path.read_text()) if path.exists() else {"exam": exam, "tests": []}
        pool = pool_all.get(exam, [])
        problems += check(exam, old["tests"], {q["id"] for q in pool} if only_check else None)
        if only_check:
            continue
        if len(pool) < MIN_TEST:
            continue
        subjects = {q["subject"] for q in pool}
        official = None if exam in papers else official_templates(exam)
        variants = [t for t in (fit_template(v, subjects) for v in official) if t["sections"]] if official else None
        tpl = variants[0] if variants else fit_template(paper_template(*papers[exam]) if exam in papers else practice_template(exam, pool, tax), subjects)
        if variants and len(variants) == 1:
            variants = None
        tests, rep = generate(exam, pool, tpl, tax, old["tests"], today, variants)
        problems += check(exam, tests, {q["id"] for q in pool})
        problems += [r for r in rep if r.startswith("WARNING")]
        if len(tests) < len(old["tests"]):
            problems.append(f"{exam}: the number of tests went down")
        body = "{" + f'"exam": {json.dumps(exam)}, "pattern": {json.dumps(tpl["pattern"])}, "tests": [\n' + ",\n".join(json.dumps(t, ensure_ascii=False, separators=(",", ":")) for t in tests) + "\n]}\n"
        if not path.exists() or path.read_text() != body:
            path.write_text(body)
        kinds = Counter(t["kind"] for t in tests)
        summary.append(f"{exam}: {len(pool)} bank questions -> {dict(kinds)}" + (f", {sum(r.startswith('new') for r in rep)} new" if rep else ""))
    for s in summary:
        print(s)
    if problems:
        sys.exit("test series problems:\n  " + "\n  ".join(problems))
    print("test series: OK")


if __name__ == "__main__":
    main()
