#!/usr/bin/env python3
"""Fetch EduRev tests (public page embeds a schema.org Quiz: questions, options, acceptedAnswer).

Usage: python3 tools/scrape_edurev.py <exam> <test-id|url> ...      (ids like 14211 or 14200-14215)
Writes sources/web/edurev/<exam>/<id>.json = {url, title, course, questions: [{n, stem, options, site_answer, images}]}.
Only tests whose title/course names the exam are kept (the site must list the question for that exam).
Raw site data only: EduRev's explanations are NOT stored; our builders re-solve every item.
"""
import html, json, re, sys, time, urllib.error, urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "sources/web/edurev"
LABEL = {"jam_bt": r"JAM\s*Biotech|IIT JAM Biotechnology", "gate_xl": r"GATE Life Science|GATE XL", "gatb": r"GAT[- ]?B\b",
         "tifr": r"TIFR|JGEEBILS", "gate_bt": r"GATE Biotechnology",
         "jam_ph": r"IIT\s*JAM\s*Physics\b", "jam_cy": r"IIT\s*JAM\s*Chemistry\b",
         "jam_ma": r"IIT\s*JAM\s*Math(?:ematics|s)\b(?!\s*al)", "jam_ms": r"IIT\s*JAM\s*Mathematical\s*Statistics|JAM\s*MS\b",
         "jam_gg": r"IIT\s*JAM\s*Geology\b", "jam_en": r"IIT\s*JAM\s*Economics\b",
         "gate_cs": r"GATE\s*(Computer Science|CS\b|CSE\b)", "gate_ec": r"Electronics\s*(and|&)\s*Communication\s*Engineering|\bECE\b|Engineering Mathematics",
         "gate_me": r"GATE\s*(Mechanical|ME\b)|Mechanical\s*Engineering", "gate_ce": r"GATE\s*(Civil|CE\b)|Civil\s*Engineering",
         "gate_ee": r"GATE\s*(Electrical|EE\b)|Electrical\s*Engineering", "gate_da": r"GATE\s*(Data Science|DA\b)",
         "gate_in": r"GATE\s*(Instrumentation|IN\b)|Instrumentation\s*Engineering",
         "jee_main": r"JEE\s*Main\b", "jee_adv": r"JEE\s*Advanced\b",
         "neet_pg": r"NEET[\s-]*PG\b", "cuet_ug": r"CUET", "cat": r"\bCAT\b", "ca_foundation": r"CA\s*Foundation",
         "rrb_ntpc": r"RRB\s*NTPC\b", "rrb_group_d": r"RRB\s*Group\s*D\b", "rrb_alp": r"RRB\s*ALP\b|Assistant\s*Loco\s*Pilot",
         "rrb_je": r"RRB\s*JE\b|RRB\s*Junior\s*Engineer\b", "rpf_constable": r"RPF\s*Constable\b",
         "rpf_si": r"RPF\s*(?:SI|Sub[\s-]*Inspector)\b", "rrb_technician": r"RRB\s*Technician\b"}


def text(h, tokens=True):
    """HTML -> plain text. <img> tags become ⟦i⟧ (i = order within this field, matching the stem_imgs/opt_imgs lists) so the builder can put each
    image back where it sat in the sentence (inline formulas are images on EduRev); without this a stem reads "an angle of with the horizontal"."""
    if tokens:
        n = iter(range(10 ** 4))
        h = re.sub(r"<img[^>]*src=[\"'][^\"']+[\"'][^>]*>", lambda m: f" ⟦{next(n)}⟧ ", h)
    # <sup>/<sub> -> inline LaTeX the site renders (NH$_3$, x$^{25}$); plain "NH_3" / "x^25" showed as typed and "[..](NO_3)" even parsed as a markdown link
    sc = lambda c: lambda m: f"${c}{{{re.sub(r'<[^>]+>|[{}$]', '', m[1]).strip()}}}$" if re.sub(r"<[^>]+>", "", m[1]).strip() else ""
    h = re.sub(r"<sup[^>]*>(.*?)</sup>", sc("^"), h, flags=re.S)
    h = re.sub(r"<sub[^>]*>(.*?)</sub>", sc("_"), h, flags=re.S)
    h = re.sub(r"<br\s*/?>|</p>|</li>", "\n", h)
    return re.sub(r"[ \t]+", " ", html.unescape(re.sub(r"<[^>]+>", "", h))).strip()


def scrape(tid):
    url = f"https://edurev.in/test/{tid}"
    for wait in (20, 40, 80, 160, 320, 600, None):  # EduRev answers 403/429 when hit too fast: back off instead of dropping the test
        try:
            s = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode()
            break
        except urllib.error.HTTPError as e:
            if e.code not in (403, 429, 500, 502, 503) or wait is None:
                raise
            time.sleep(wait)
    quiz, course = None, ""
    for b in re.findall(r'<script type="?application/ld\+json"?>(.*?)</script>', s, re.S):
        for x in (lambda d: d if isinstance(d, list) else [d])(json.loads(b)):
            if x.get("@type") == "Quiz":
                quiz = x
            if x.get("@type") == "BreadcrumbList":
                course = " › ".join(i["name"] for i in x["itemListElement"])
    if not quiz:
        return None
    qs = []
    for i, q in enumerate(quiz.get("hasPart", []), 1):
        opts = [a["text"] for a in sorted(q.get("suggestedAnswer", []), key=lambda a: a["position"])]
        acc = q.get("acceptedAnswer") or {}
        acc = acc if isinstance(acc, list) else [acc]
        im = lambda h: re.findall(r"<img[^>]*src=[\"']([^\"']+)", h)
        imgs = im(q["text"] + "".join(opts))
        stem_imgs, opt_imgs = im(q["text"]), [im(o) for o in opts]
        expl = (q.get("answerExplanation") or {}).get("text", "")
        row = {"n": i, "stem": text(q["text"]), "options": [text(o) for o in opts],
               "site_answer": [a.get("position") for a in acc], "images": imgs, "stem_imgs": stem_imgs, "opt_imgs": opt_imgs, "explanation": text(expl, tokens=False)}
        if "<img" in expl:  # equations in explanations are images: keep them in place (⟦i⟧ tokens, `expl_imgs`); the plain `explanation` stays as it was
            row["explanation_tok"], row["expl_imgs"] = text(expl), im(expl)
        if not opts:  # NAT (Numerical Answer Type): no options, the number is stated in the explanation
            m = re.search(r"correct answer is:?\s*(-?\d+\.?\d*)\s*(?:to\s*(-?\d+\.?\d*))?", expl, re.I)
            if m:
                row["nat_answer"] = float(m[2]) if m[2] else float(m[1]) if "." in m[1] else int(m[1])
                if m[2]:
                    row["nat_range"] = [float(m[1]), float(m[2])]
        qs.append(row)
    return {"url": url, "title": quiz.get("name"), "course": course, "fetched": time.strftime("%Y-%m-%d"), "questions": qs}


if __name__ == "__main__":
    exam, ids, trust = sys.argv[1], [], "--trust" in sys.argv
    for a in sys.argv[2:]:
        if a == "--trust":
            continue
        a = re.search(r"test/(\d+)", a)[1] if "/" in a else a
        lo, _, hi = a.partition("-")
        ids += range(int(lo), int(hi or lo) + 1)
    for tid in ids:
        try:
            d = scrape(tid)
        except Exception as e:
            print(tid, "error", e); continue
        if not d:
            print(tid, "no quiz"); continue
        # --trust: id list came from tools/edurev_discover.py run against this exam's own course page,
        # so the course page itself is the exam label even when the test's own breadcrumb omits it
        ok = trust or re.search(LABEL[exam], d["title"] + " " + d["course"], re.I)
        print(tid, "KEEP" if ok else "skip", len(d["questions"]), "|", d["title"], "|", d["course"][-90:])
        if ok:
            p = OUT / exam / f"{tid}.json"
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(json.dumps(d, indent=1, ensure_ascii=False))
        time.sleep(0.5)
