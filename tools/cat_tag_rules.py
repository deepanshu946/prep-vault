#!/usr/bin/env python3
"""Rule-based tags for CAT VARC (its question types are announced in the question wording) and a compact listing of DILR sets / QA questions for hand tagging.
Tags are stored in tools/cat_tags/<paper>.json {qNN: {"chapter", "subtopic"}} and applied with `python -m ingestion review tags` once the reviewed text exists
(chapter/subtopic ids from content/taxonomy.json). Usage: .venv/bin/python tools/cat_tag_rules.py list DILR|QA|VARC-unmatched [paper ...]
"""
import hashlib, json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO))
import cat_crosscheck as X  # noqa: E402  (ours(): the review read of each paper)

RC = [  # (subtopic, regex over the question text), first hit wins
    ("vocab-context", r"\b(word|phrase|expression|term)\b.{0,40}\b(used|means|meaning|refers|in the context|closest)\b|closest in meaning|\bmeaning of\b"),
    ("tone-purpose", r"\btone\b|attitude|\bpurpose\b|why does the author|why has the author|author'?s? (?:view|stance|opinion|intention)|author (?:uses|mentions|cites|describes) .{0,30}(?:to|in order)"),
    ("application", r"strengthen|weaken|analogous|analogy|apply|applicable|would (?:most )?(?:likely )?(?:agree|support)|hypothetical|undermine|invalidate|supports? the (?:author|argument|claim)"),
    ("structure", r"structure of|organi[sz]ed|function of|role of|serves? (?:to|as)|purpose of (?:the|this) (?:paragraph|example|sentence)"),
    ("main-idea", r"main (?:idea|point|theme|argument)|central (?:idea|theme|argument|point)|\bgist\b|best (?:summari[sz]es|captures|describes|expresses|title)|\btitle\b|primarily (?:about|concerned)|essence"),
    ("inference", r"\binfer|implies|implied|suggests?|can be (?:concluded|deduced)|most likely|probably|logically|follows? from|conclude"),
    ("specific-detail", r"according to|as per|mentioned|stated|not (?:true|correct)|\bnot\b.{0,20}\b(?:the|a) (?:reason|factor|feature)|except|which of the following is"),
]


def varc_tag(q):
    """(chapter, subtopic) for a VARC question or None when the wording gives no type."""
    text = (q["stem"] + " " + " ".join(q["options"])).lower()
    if q["type"] == "nat":
        if "odd" in text and ("sentence" in text) and ("coherent" in text or "odd" in text.split("sentence")[0] + "odd"):
            pass
        if re.search(r"odd one|odd sentence|does not (?:fit|belong)|identify the odd|odd\b.{0,30}sentence", text):
            return "odd-sentence-out", "odd-one"
        if re.search(r"coherent paragraph|jumbled|logical order|sequence of the", text):
            return "para-jumbles", "ordering"
    if re.search(r"alternate summaries|best captures the essence|summary of the (?:paragraph|passage)|four summaries|choose the (?:option|summary).{0,40}(?:essence|summary)", text):
        return "para-summary", "summary"
    if re.search(r"missing in the paragraph|sentence is missing|where.{0,25}(?:best )?fit|where.{0,25}(?:option 1, 2, 3|\(1\)).{0,15}sentence|best fit", text):
        return "sentence-placement", "placement"
    if re.search(r"jumbled|coherent paragraph", text):
        return "para-jumbles", "ordering" if q["type"] == "nat" else "ordering"
    if re.search(r"odd one|odd sentence", text):
        return "odd-sentence-out", "odd-one"
    q_only = q["qtext"].lower()
    for sub, rx in RC:
        if re.search(rx, q_only):
            return "reading-comprehension", sub
    return "reading-comprehension", "inference"  # every other VARC question is a comprehension question (the other types are announced in their wording)


def set_key(q):
    """DILR questions of one set share their passage: the key of the first 160 characters (placeholders removed)."""
    t = re.sub(r"\{fig\d+\}", "", q["stem"]).strip()
    return hashlib.md5(t[:160].encode()).hexdigest()[:8]


def main():
    mode, papers = sys.argv[1], sys.argv[2:] or list(X.HB_ID)
    if mode == "list":
        sec, papers = papers[0], papers[1:] or list(X.HB_ID)
        for slug in papers:
            o = X.ours(slug)
            sets = {}
            for k, q in o.items():
                if q["section"] != sec.lower().split("-")[0]:
                    continue
                if sec.startswith("VARC"):
                    if varc_tag(q) is None:
                        print(slug, k, q["type"], "|", q["qtext"][:150].replace("\n", " "), "|", " / ".join(t[:25] for t in q["options"]))
                elif sec == "DILR":
                    sets.setdefault(set_key(q), []).append(k)
                else:
                    print(slug, k, q["type"], "|", q["qtext"][:170].replace("\n", " "), "|", " / ".join(t[:22] for t in q["options"]))
            for h, ks in sets.items():
                q0 = o[ks[0]]
                print(slug, ",".join(ks), "|", re.sub(r"\{fig\d+\}", "[FIG]", q0["stem"])[:230].replace("\n", " "))
    elif mode == "varc":
        out = {}
        for slug in papers:
            o = X.ours(slug)
            tags = {k: dict(zip(("chapter", "subtopic"), varc_tag(q))) for k, q in o.items() if q["section"] == "varc" and varc_tag(q)}
            out[slug] = tags
            print(slug, len(tags), "of", sum(q["section"] == "varc" for q in o.values()), "VARC questions tagged by rule")
        Path(REPO / "tools/cat_tags").mkdir(exist_ok=True)
        for slug, tags in out.items():
            (REPO / "tools/cat_tags" / f"{slug}.varc.json").write_text(json.dumps(tags, indent=1))


if __name__ == "__main__":
    main()
