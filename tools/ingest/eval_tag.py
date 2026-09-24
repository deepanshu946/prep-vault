"""Measure the syllabus tagger against questions whose tags were written by hand (auto_tag and jee-unsorted excluded).

    python3 tools/ingest/eval_tag.py            # zero-shot, subject unknown and subject from section header
    python3 tools/ingest/eval_tag.py --examples # + same-exam confirmed questions from OTHER files (leave-one-file-out)

Prints chapter / subtopic accuracy, the share tagged confidently (no LLM needed) and the accuracy of that share,
and whether the right chapter is in the top 5 handed to the LLM.
"""
import json, re, sys
from collections import defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from tag import REPO, Tagger  # noqa: E402

EXAMPLES = "--examples" in sys.argv


def plain(s):
    return re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", s or "")


def load():
    """exam -> [(file, stem, options, 'subject/chapter/subtopic')]"""
    by = defaultdict(list)
    for kind in ("pyq", "bank"):
        for f in sorted((REPO / "content" / kind).rglob("*.json")):
            doc = json.loads(f.read_text())
            for q in doc["questions"]:
                if q.get("auto_tag") or q["chapter"] == "jee-unsorted" or q.get("dropped"):
                    continue
                exams = [doc["meta"]["exam"]] if kind == "pyq" else q.get("exam_tags", [])[:1]
                for ex in exams:
                    by[ex].append((f.name, plain(q["stem"]), [plain(o) for o in q.get("options") or []], f"{q['subject']}/{q['chapter']}/{q['subtopic']}"))
    return by


def run(by, with_subject):
    tot = defaultdict(int)
    for exam, qs in sorted(by.items()):
        t = Tagger(exam)
        qs = [q for q in qs if q[3].rsplit("/", 1)[0] in t.chapters]
        n = conf = ch_ok = sub_ok = conf_ok = top5 = 0
        per_file = defaultdict(list)
        for q in qs:
            per_file[q[0]].append(q)
        for fname, fqs in per_file.items():
            if EXAMPLES:
                t = Tagger(exam)
                t.add_examples([(s + " " + " ".join(o), g) for f2, s, o, g in qs if f2 != fname])
            for _, stem, opts, gold in fqs:
                r = t.tag(stem, opts, gold.split("/")[0] if with_subject else None)
                n += 1
                gch = gold.rsplit("/", 1)[0]
                ok = bool(r.tag) and r.tag.rsplit("/", 1)[0] == gch
                ch_ok += ok
                sub_ok += r.tag == gold
                top5 += any(x[0].rsplit("/", 1)[0] == gch for x in r.top)
                if r.confident:
                    conf += 1
                    conf_ok += ok
        if n:
            print(f"  {exam:8} n={n:4}  chapter {ch_ok/n:5.1%}  subtopic {sub_ok/n:5.1%}  confident {conf/n:5.1%} (acc {conf_ok/max(conf,1):5.1%})  gold-in-top5 {top5/n:5.1%}")
        for k, v in (("n", n), ("ch", ch_ok), ("sub", sub_ok), ("conf", conf), ("conf_ok", conf_ok), ("top5", top5)):
            tot[k] += v
    n = tot["n"]
    print(f"  {'ALL':8} n={n:4}  chapter {tot['ch']/n:5.1%}  subtopic {tot['sub']/n:5.1%}  confident {tot['conf']/n:5.1%} (acc {tot['conf_ok']/max(tot['conf'],1):5.1%})  gold-in-top5 {tot['top5']/n:5.1%}")


by = load()
print("mode:", "zero-shot + same-exam examples (leave-one-file-out)" if EXAMPLES else "zero-shot (syllabus only)")
print("subject unknown:")
run(by, False)
print("subject known (from section header):")
run(by, True)
