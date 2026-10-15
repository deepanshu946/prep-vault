#!/usr/bin/env python3
"""EduRev note pages (`/t/<id>/<slug>`) that carry a passage with questions as plain HTML -> sources/web/edurev/<pool>/n<id>.json
(same layout as tools/scrape_edurev.py: {url, title, course, questions: [{n, stem, options, site_answer: [0-based idx], images, explanation, passage}]}).
Two page layouts exist:
  A  static text   "<h3>53. question</h3> (A) .. (D) .. Solution: (B) explanation"  or  "Q1. question (A)..(D) Ans: (D) Sol: ..."
  B  quiz widget   "MULTIPLE CHOICE QUESTION / Try yourself: question / A opt / B opt ... / View Solution / Correct Answer: C / Hide Explanation / explanation"
The passage (text before a question group) is put in front of every question of its group as a markdown quote, so each question stands alone.
Questions with an image in the stem/options/passage are dropped (text-only bank). No OCR, no PDF.
    python3 tools/law_notes.py <pool> <note id>[:<slug>] ...
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
LETTERS = "ABCDE"
OPT_A = re.compile(r"^\(?([A-Ea-e])[.)]\s*(.*)$")
OPT_PAREN = re.compile(r"^\(([A-Ea-e])\)\s*(.*)$")
QSTART = re.compile(r"^(?:Q\.?\s*)?(\d{1,3})\s*[.):]\s+(\S.*)$")
ANS = re.compile(r"^(?:Ans(?:wer)?|Solution|Sol)\s*[:.\-]?\s*\(?([A-Ea-e])\)?(?:\s*[.:\-]?\s*(.*))?$", re.I)
SKIP = {"Type Your Answer View Answer", "View Answer", "Solution:", "Solution", "Explanation:", "Show Answer"}
NOISE = {"Report a problem", "Cancel", "Report", "Hide Explanation", "⌃", "View Solution", "Try yourself:", "Reply", "Share"}


def fetch(nid, slug="x"):
    u = f"https://edurev.in/t/{nid}/{slug}"
    for wait in (20, 60, 180, None):
        try:
            return u, urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode("utf-8", "ignore")
        except Exception as e:
            if wait is None:
                raise
            time.sleep(wait)


def lines_of(h):
    h = re.sub(r"<script.*?</script>|<style.*?</style>", "", h, flags=re.S)
    i = h.find("Join for Free")
    h = h[i:] if i > 0 else h
    h = re.sub(r"<img[^>]*>", " ⟦img⟧ ", h)
    h = re.sub(r"<sup[^>]*>(.*?)</sup>", lambda m: "^" + re.sub(r"<[^>]+>", "", m[1]), h, flags=re.S)
    h = re.sub(r"<sub[^>]*>(.*?)</sub>", lambda m: "_" + re.sub(r"<[^>]+>", "", m[1]), h, flags=re.S)
    h = re.sub(r"<(?:br|/?p|/?h\d|/?li|/?div|/?tr|/?table)\b[^>]*>", "\n", h)  # (the minified pages omit closing tags: opening ones break lines too)
    h = html.unescape(re.sub(r"<[^>]+>", " ", h)).replace("\xa0", " ")
    return [re.sub(r"\s+", " ", ln).strip() for ln in h.split("\n") if ln.strip()]


def crumb(h):
    """The page header incl. the breadcrumb ("... CLAT Exam > CLAT Notes > Legal Reasoning for CLAT ..."), which lines_of() cuts off."""
    h = re.sub(r"<script.*?</script>|<style.*?</style>", "", h, flags=re.S)
    i = h.find("Join for Free")
    t = html.unescape(re.sub(r"<[^>]+>", " ", h[:i] if i > 0 else h[:20000]))
    return re.sub(r"\s+", " ", t).strip()[:400]


def quote(passage):
    return "> " + "\n>\n> ".join(p for p in passage if p) + "\n\n" if passage else ""


SECTION = re.compile(r"^Section\s*:\s*(.+)$", re.I)


def parse_widget(L):
    qs, passage, i, buf, sec = [], [], 0, [], None
    while i < len(L):
        if SECTION.match(L[i]):
            sec = SECTION.match(L[i])[1].strip()
        if L[i] == "MULTIPLE CHOICE QUESTION":
            if buf:  # text since the last question: a new passage group
                passage = [x for x in buf if x not in NOISE and not re.match(r"^Passage \d+$", x)]
            buf = []
            i += 1
            while i < len(L) and L[i] in NOISE:
                i += 1
            stem = []
            while i < len(L) and not re.fullmatch(r"[A-E]", L[i]):
                stem.append(L[i]); i += 1
            opts, cur = [], None
            while i < len(L) and L[i] != "View Solution":
                if re.fullmatch(r"[A-E]", L[i]) and len(opts) < 5 and L[i] == LETTERS[len(opts)]:
                    opts.append([]); cur = opts[-1]
                elif cur is not None:
                    cur.append(L[i])
                i += 1
            ans = expl = None
            if i < len(L) and L[i + 1:i + 2] and (m := re.match(r"Correct Answer:\s*([A-E])", L[i + 1])):
                ans = LETTERS.index(m[1])
                j = i + 2
                ex = []
                while j < len(L) and L[j] not in ("Report a problem",) and L[j] != "MULTIPLE CHOICE QUESTION":
                    if L[j] not in NOISE:
                        ex.append(L[j])
                    j += 1
                expl, i = " ".join(ex), j
            qs.append((passage, re.sub(r"^Try yourself:\s*", "", " ".join(stem)), [" ".join(o) for o in opts], ans, expl or "", sec))
        else:
            buf.append(L[i]); i += 1
    return qs


def parse_static(L):
    qs, passage, buf, i, sec = [], [], [], 0, None

    def opt_run(j):  # options starting at line j: (options, next index)
        opts = []
        while j < len(L) and len(opts) < 5:
            m = OPT_PAREN.match(L[j]) or (OPT_A.match(L[j]) if opts else None)
            if not m or m[1].upper() != LETTERS[len(opts)]:
                break
            parts = re.split(r"\s+\(([A-Ea-e])\)\s+", m[2])  # '(A) x (B) y' on one line: text, letter, text, ...
            opts.append(parts[0].strip())
            for k in range(1, len(parts) - 1, 2):
                if parts[k].upper() == LETTERS[len(opts)]:
                    opts.append(parts[k + 1].strip())
            j += 1
        return opts, j

    while i < len(L):
        if SECTION.match(L[i]):
            sec = SECTION.match(L[i])[1].strip()
        m = QSTART.match(L[i])
        if m:
            stem, j = [m[2]], i + 1
            while j < len(L) and not OPT_PAREN.match(L[j]) and not ANS.match(L[j]) and len(stem) < 8 and not QSTART.match(L[j]):
                stem.append(L[j]); j += 1
            opts, j2 = opt_run(j)
            if len(opts) >= 2 and j < len(L):
                if buf:
                    passage = [x for x in buf if x not in NOISE and not re.match(r"^Passage \d+$", x)]
                    buf = []
                ans, ex = None, []
                while j2 < len(L) and L[j2] in SKIP:
                    j2 += 1
                if j2 < len(L) and (a := ANS.match(L[j2])):
                    ans = LETTERS.index(a[1].upper())
                    if a[2]:
                        ex.append(a[2])
                    j2 += 1
                    while j2 < len(L) and not QSTART.match(L[j2]) and not re.match(r"^(Passage \d+|Directions)", L[j2]):
                        if L[j2] not in NOISE and L[j2] not in SKIP:
                            ex.append(re.sub(r"^(?:Sol|Solution|Explanation)\s*[:.\-]\s*", "", L[j2]))
                        if len(ex) > 40:
                            break
                        j2 += 1
                qs.append((passage, " ".join(stem), opts, ans, " ".join(ex), sec))
                i = j2
                continue
        buf.append(L[i]); i += 1
    return qs


def parse(h):
    L = lines_of(h)
    qs = parse_widget(L) if "MULTIPLE CHOICE QUESTION" in L else parse_static(L)
    out = []
    for passage, stem, opts, ans, expl, sec in qs:
        if ans is None or not 2 <= len(opts) <= 5 or ans >= len(opts) or not stem:
            continue
        if "⟦img⟧" in stem + "".join(opts) + "".join(passage):
            continue
        # a passage that is just the page boilerplate (no real text) is not a passage
        pas = [p for p in passage if len(p) > 25 and "Join for Free" not in p and "doubts with EduRev" not in p and "Directions" not in p[:11] or len(p) > 120]
        out.append({"n": len(out) + 1, "stem": quote(pas) + stem, "options": opts, "site_answer": [ans], "images": [], "explanation": expl, "passage": " ".join(pas), **({"section": sec} if sec else {})})
    return out


def title_of(h):
    m = re.search(r"<title>(.*?)</title>", h, re.S)
    return html.unescape(m[1]).strip() if m else ""


if __name__ == "__main__":
    pool, ids = sys.argv[1], sys.argv[2:]
    d = REPO / "sources/web/edurev" / pool
    d.mkdir(parents=True, exist_ok=True)
    for a in ids:
        nid, _, slug = a.partition(":")
        if (d / f"n{nid}.json").exists():
            continue
        try:
            u, h = fetch(nid, slug or "x")
        except Exception as e:
            print(nid, "error", e); continue
        qs = parse(h)
        print(nid, len(qs), title_of(h)[:70], flush=True)
        if qs:
            (d / f"n{nid}.json").write_text(json.dumps({"url": u, "title": title_of(h), "course": "EduRev notes", "fetched": time.strftime("%Y-%m-%d"), "questions": qs}, indent=1, ensure_ascii=False))
        time.sleep(0.4)
