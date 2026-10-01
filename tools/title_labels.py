#!/usr/bin/env python3
"""Chapter labels from page titles (no LLM): tag each scraped page's TITLE ("CUET Chemistry MCQs Unit I Solid State") with the zero-shot
Tagger inside the page's subject and keep it when the Tagger is confident. The result is sources/web/<site>/<exam>.labels.json
{page id: "subject/chapter"}, which tools/webbank.py uses exactly like EduRev topic labels (a source's own chapter filing beats a per-question guess).
Needs sources/web/<site>/<exam>.subjects.json. Prints every title with its label for review.
    python3 tools/title_labels.py studiestoday cuet_ug
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ingest"))
from tag import Tagger  # noqa: E402

# General Test: five broad NTA topics; a page title names the sub-skill (blood relations, HCF and LCM ...) - map it by keyword
GT = [("cu-gt/logical-and-analytical-reasoning", r"analogy|classification|series|coding|alphabet|direction|blood|ranking|sitting|puzzle|logical|syllogism|jumbling|small and capital|arithmatical|arithmetical|problem solving|relationship|analysis|word building"),
      ("cu-gt/quantitative-reasoning", r"number system|hcf|average|ratio|percent|interest|profit|mixture|time|speed|area|algebra|quantitative|mathematical operations"),
      ("cu-gt/general-science-and-environment-literacy", r"science|technology|computer|environment"),
      ("cu-gt/general-knowledge-and-current-affairs", r"affairs|news|awards|sports|economy|banking|general knowledge")]
STOP = {"and", "the", "of", "for", "in", "to", "its", "with", "by", "on", "a", "an"}
TAX = json.loads((REPO / "content/taxonomy.json").read_text())
NAME = {f"{s['id']}/{c['id']}": [c["name"]] + list(c["subtopics"].values()) for s in TAX["subjects"] for c in s["chapters"]}
toks = lambda x: {w for w in re.findall(r"[a-z]+", x.lower()) if w not in STOP}  # single letters count: p-block != d and f block


def matches(title, ch):
    """The title's content words are (nearly) all inside the chapter's name or one of its subtopic names. A page about a unit NTA dropped
    from the 2026 syllabus (Solid State, p-Block) fails this and is excluded instead of being filed under the closest chapter."""
    tt = toks(title)
    names = NAME.get(ch, [])
    cn = toks(names[0]) if names else set()
    return bool(tt) and (any(len(tt & toks(n)) / len(tt) >= 0.75 for n in names) or bool(cn) and len(tt & cn) / len(cn) >= 0.6)


site, exam = sys.argv[1:3]
d = REPO / "sources/web" / site
subj = json.loads((d / f"{exam}.subjects.json").read_text())
t = Tagger(exam)
labels, miss = {}, 0
for f in sorted((d / exam).glob("*.json")):
    pid = f.stem
    if pid not in subj:
        continue
    title = json.loads(f.read_text())["title"]
    if re.search(r"\bPG\b", title):  # CUET PG pages sit under the same index: not this exam
        subj.pop(pid)
        continue
    if re.search(r"sample paper", title, re.I):  # a mock set spans the whole subject: the classifier files each question
        miss += 1
        continue
    if subj[pid] == "cu-gt":
        hit = next((c for c, rx in GT if re.search(rx, title, re.I)), None)
        if hit:
            labels[pid] = hit
            print(f"{title[:70]:70} -> {hit}")
            continue
    sname = next(x["name"] for x in TAX["subjects"] if x["id"] == subj[pid])
    clean = re.sub(r"\b(CUET|MCQs?|Unit|Chapter|Class|Practice|Questions?|Set)\b|\b[IVX]+\b|\d+", " ", title, flags=re.I)
    clean = re.sub(r"\b(" + "|".join(sname.split()) + r")\b", " ", clean, flags=re.I)  # the subject's own name says nothing about the chapter
    r = t.tag(clean, (), subject=subj[pid])
    ch = r.tag.rsplit("/", 1)[0] if r.tag else None
    if ch and r.confident and matches(clean, ch):
        labels[pid] = ch
        print(f"{title[:70]:70} -> {ch}")
    elif subj[pid] in ("cu-gt", "cu-eng"):  # broad skill pages: the classifier files each question
        miss += 1
        print(f"{title[:70]:70} -> (classifier decides per question)")
    else:
        labels[pid] = ""  # not a chapter of this exam's syllabus: page excluded
        print(f"{title[:70]:70} -> EXCLUDED (no matching chapter in the {exam} syllabus)")
(d / f"{exam}.labels.json").write_text(json.dumps(labels))
(d / f"{exam}.subjects.json").write_text(json.dumps(subj))  # PG pages removed
print(sum(1 for v in labels.values() if v), "labelled,", sum(1 for v in labels.values() if not v), "excluded,", miss, "left to the classifier")
