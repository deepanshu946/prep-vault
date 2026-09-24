"""Zero-shot syllabus tagger: question text -> 'subject/chapter/subtopic', restricted to ONE exam's syllabus.

No labelled questions are needed. Each subtopic of the exam's syllabus is scored by
  * keyword rules  (tools/webtag.py RULES, plus tools/ingest/keywords.json for chapters added for new exams)
  * lexical similarity (TF-IDF cosine) between the question and the subtopic's text: its names + keywords
  * optionally, nearest confirmed questions of the SAME exam (Tagger.add_examples) - accuracy grows as an exam gets tagged.
The result carries a confidence (margin between the best and the runner-up chapter); low-confidence items are meant for the
cheap LLM pass, which gets only `top` (the 5 best candidates) to choose from.

    t = Tagger("jam_bt")                     # all chapters in taxonomy.json exam_syllabus["jam_bt"]
    r = t.tag(stem, options, subject="bio")  # subject from the paper's section header, if known
    r.tag, r.confident, r.top

Standard library only.
"""
import json, math, re, sys
from collections import Counter, defaultdict
from dataclasses import dataclass, field
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools"))
from webtag import RULES, _rx  # noqa: E402

TAX = json.loads((REPO / "content/taxonomy.json").read_text())
EXTRA = REPO / "tools/ingest/keywords.json"  # {"subject/chapter/subtopic": [regex, ...]} for chapters webtag.py doesn't cover
MARGIN = 0.25  # min relative lead of the best chapter over the runner-up to skip the LLM (tuned by eval_tag.py)

STOP = set("""the and for are but not you all any can had her was one our out has have from that this with which what when where who will
would there their them then than these those into been being were does did such only also more most other some very each about above below
between after before under over given following correct statement statements true false option options answer none both following respectively
value values find shown figure question choose select among based using used use show number""".split())


def words(text):
    """Lowercased word stems (crude: strip plural/verb endings) without stopwords or pure numbers."""
    out = []
    for w in re.findall(r"[a-zα-ω][a-z0-9α-ω'-]{2,}", text.lower()):
        w = w.strip("'-")
        if w in STOP or len(w) < 3:
            continue
        for suf in ("ies", "es", "s", "ing", "ed"):
            if w.endswith(suf) and len(w) - len(suf) >= 4:
                w = w[: -len(suf)] + ("y" if suf == "ies" else "")
                break
        out.append(w)
    return out


def _names():
    """'subject/chapter/subtopic' -> display text (subject, chapter and subtopic names)."""
    n = {}
    for s in TAX["subjects"]:
        for c in s["chapters"]:
            for t, tn in c["subtopics"].items():
                n[f"{s['id']}/{c['id']}/{t}"] = f"{c['name']} {tn}"
    return n


NAMES = _names()


def _rules():
    rules = defaultdict(list)
    for t, rx in RULES:
        rules[t].append(rx)
    if EXTRA.exists():
        for t, pats in json.loads(EXTRA.read_text()).items():
            rules[t].append(_rx(pats))
    return rules


def _kw_text(rx):
    """Plain words inside a keyword regex, for the lexical profile ('alpha.helix' -> 'alpha helix')."""
    return re.sub(r"\\b|\(\?:|[()?|+*\\^$\[\]{}]|\.", " ", rx.pattern)


def syllabus(exam):
    """Chapters ('subject/chapter') of one exam, from taxonomy.json exam_syllabus."""
    return {c for sec in TAX["exam_syllabus"][exam]["sections"] for c in sec["chapters"]}


@dataclass
class Result:
    tag: str | None
    confident: bool
    margin: float
    top: list = field(default_factory=list)  # [(tag, score)] best first, at most 5, distinct chapters first


class Tagger:
    def __init__(self, exam, chapters=None):
        self.exam = exam
        self.chapters = set(chapters or syllabus(exam))
        rules = _rules()
        self.subs = [t for t in NAMES if t.rsplit("/", 1)[0] in self.chapters and not t.endswith("/all")]
        self.rules = {t: rules.get(t, []) for t in self.subs}
        profile = {t: Counter(words(NAMES[t] + " " + " ".join(_kw_text(r) for r in self.rules[t]))) for t in self.subs}
        # idf over the subtopic profiles: words that name many subtopics carry little signal
        df = Counter(w for p in profile.values() for w in p)
        self.idf = {w: math.log(1 + len(self.subs) / d) for w, d in df.items()}
        self.prof = {t: self._unit({w: (1 + math.log(c)) * self.idf[w] for w, c in p.items()}) for t, p in profile.items()}
        self.examples = []  # [(unit vector, tag)] confirmed questions of this exam
        self.index = defaultdict(list)  # word -> [(example no, weight)]

    @staticmethod
    def _unit(v):
        n = math.sqrt(sum(x * x for x in v.values())) or 1.0
        return {w: x / n for w, x in v.items()}

    def _vec(self, text):
        c = Counter(words(text))
        return self._unit({w: (1 + math.log(n)) * self.idf.get(w, 2.0) for w, n in c.items()})

    def add_examples(self, items):
        """items: [(text, tag)] questions of this exam whose tags a human wrote or confirmed."""
        for text, t in items:
            if t not in self.prof:
                continue
            v = self._vec(text)
            i = len(self.examples)
            self.examples.append((v, t))
            for w, x in v.items():
                self.index[w].append((i, x))

    def scores(self, stem, options=(), subject=None):
        opts = " ".join(o for o in options if o)
        q = self._vec(stem + " " + opts)
        out = {}
        for t in self.subs:
            if subject and not t.startswith(subject + "/"):
                continue
            kw = sum(2 * len(rx.findall(stem)) + len(rx.findall(opts)) for rx in self.rules[t])
            lex = sum(x * self.prof[t].get(w, 0.0) for w, x in q.items())
            out[t] = min(kw, 6) / 6 + 1.5 * lex
        if self.examples:  # k nearest confirmed questions vote with their similarity
            sim = defaultdict(float)
            for w, x in q.items():
                for i, y in self.index.get(w, ()):
                    sim[i] += x * y
            for i, s in sorted(sim.items(), key=lambda kv: -kv[1])[:7]:
                t = self.examples[i][1]
                if t in out:
                    out[t] += 1.5 * s
        return out

    def tag(self, stem, options=(), subject=None):
        sc = self.scores(stem, options, subject)
        ranked = sorted(sc.items(), key=lambda kv: -kv[1])
        if not ranked or ranked[0][1] <= 0:
            return Result(None, False, 0.0, ranked[:5])
        best_ch = {}
        for t, s in ranked:
            best_ch.setdefault(t.rsplit("/", 1)[0], (t, s))
        chs = list(best_ch.values())
        first = chs[0][1]
        second = chs[1][1] if len(chs) > 1 else 0.0
        margin = (first - second) / first
        top = chs[:5] if len(chs) >= 5 else chs + [r for r in ranked if r not in chs][: 5 - len(chs)]
        return Result(ranked[0][0], margin >= MARGIN and first >= 0.3, round(margin, 3), top)
