"""Benchmark the PDF adapter against the hand-verified legacy content of the same papers.

For every gold question: is it found (stem similarity >= 0.8), is the stem right (>= 0.9), are all options right
(same count, each >= 0.85), is the answer right (same option index / number)? Reported per paper and per confidence
route - the number that matters is how often an AUTO-accepted question is fully correct (auto precision).

    python -m ingestion bench [--only jam_bt]      -> reports/ingest_bench.md + data/ingest/bench.json
"""
import json, re, time
from collections import Counter
from difflib import SequenceMatcher
from pathlib import Path

from . import pipeline as P, record as R
from .adapters import legacy

SRC = P.REPO / "sources" / "papers"


def gold_papers():
    out = [dict(exam="jam_bt", year=y, input=SRC / f"jam_BT{y}.pdf", key=SRC / f"jam_BT{y}_key.pdf", gold=f"pyq/jam_bt/{y}.json")
           for y in range(2020, 2027)]
    out += [dict(exam="gate_xl", year=y, input=SRC / (f"gate_XL{y}_qp.pdf" if y == 2023 else f"gate_XL{y}.pdf"),
                 key=SRC / (f"gate_XL{y}.pdf" if y in (2022, 2023) else f"gate_XL{y}_key.pdf"), gold=f"pyq/gate_xl/{y}.json")
            for y in range(2022, 2027)]
    out += [dict(exam="tifr", year=y, input=SRC / f"tifr_GS{y}_bio.pdf", key=None, gold=f"pyq/tifr/{y}.json")
            for y in (2012, 2013, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2024, 2025, 2026)]
    return [p for p in out if p["input"].exists() and (legacy.CONTENT / p["gold"]).exists()]


def sim(a, b):
    a, b = R.norm_text(a), R.norm_text(b)
    if not a and not b:
        return 1.0
    sm = SequenceMatcher(None, a, b, autojunk=False)
    return sm.ratio() if sm.real_quick_ratio() > 0.5 else 0.0


def _labels(g, v):
    labels = [o["label"] for o in g["options"]]
    return labels[v] if isinstance(v, int) and v < len(labels) else [labels[i] for i in v] if isinstance(v, list) else v


def ans_index(r):
    """Answer as option indices / number, so 'B' (A-D labels) and 'b' (a-d labels) compare equal."""
    v, labels = r["answer"]["value"], [o["label"] for o in r["options"]]
    if isinstance(v, str) and v in labels:
        return labels.index(v)
    if isinstance(v, list):
        return sorted(labels.index(x) for x in v if x in labels)
    return v


def r_stem(r):
    return r["stem"]


def compare(gold, got):
    rows = []
    used = set()
    for g in gold:
        if g["answer"]["dropped"] or g.get("retired"):
            continue
        gs = R.text_of(g["stem"])
        best, bs = None, 0.0
        # PYQs: pair by printed number (n-th occurrence, numbering can restart per section); else best text match
        same = [i for i, r in enumerate(got) if i not in used and r["number"] == g["number"]]
        for i in same or range(len(got)):
            if i in used:
                continue
            s = sim(gs, R.text_of(r_stem(got[i])))
            if s > bs or (same and best is None):
                best, bs = i, s
            if same:
                break
        found = best is not None and (bs >= 0.8 or bool(same))
        row = {"gold": g["id"], "found": found, "stem_sim": round(bs, 3), "gold_assets": len(g["assets"]),
               "gold_chapter": f"{g['taxonomy']['subject']}/{g['taxonomy']['chapter']}"}
        if row["found"]:
            used.add(best)
            r = got[best]
            go, ro = g["options"], r["options"]
            img_opt = lambda rec, o: any(x["part"] == f"option:{o['label']}" for x in rec["assets"])
            opt_ok = len(go) == len(ro) and all(sim(R.text_of(a["text"]), R.text_of(b["text"])) >= 0.85
                                               or img_opt(g, a) or (img_opt(r, b) and len(R.norm_text(R.text_of(a["text"]))) <= 2)
                                               for a, b in zip(go, ro))
            ga, ra = ans_index(g), ans_index(r)
            if isinstance(ga, dict) and isinstance(ra, dict):
                a_ok = abs(ga["min"] - ra["min"]) < 1e-6 and abs(ga["max"] - ra["max"]) < 1e-6
            elif isinstance(ga, (int, float)) and isinstance(ra, (int, float)) and not isinstance(ga, bool):
                a_ok = abs(ga - ra) < 1e-6 if g["type"] == "nat" else ga == ra
            elif "official" in g["answer"] and ra == ans_index({**g, "answer": {"value": _labels(g, g["answer"]["official"])}}):
                a_ok = True  # we corrected the official key (rule b); matching the official key is right for the extractor
            else:
                a_ok = ga == ra or (g["answer"]["alternatives"] and ra in [ans_index({**g, "answer": {"value": x}}) for x in g["answer"]["alternatives"]])
            if bs < 0.9 and any(a["kind"] == "table" for a in r["assets"]):
                # table cropped as an image: the gold typed it out (markdown or plain). Compare the text around it.
                ex = R.text_of(r["stem"])
                bs = max(bs, sim(re.sub(r"(?m)^\s*\|.*$", "", gs), ex), sim(R.norm_text(gs)[:len(R.norm_text(ex))], ex))
            row.update(id=r["id"], stem_ok=bs >= 0.9, options_ok=opt_ok, answer_ok=bool(a_ok), route=r["processing"]["route"],
                       confidence=r["processing"]["confidence"], issues=r["validation"]["issues"], assets=len(r["assets"]),
                       chapter_ok=f"{r['taxonomy']['subject']}/{r['taxonomy']['chapter']}" == row["gold_chapter"],
                       classify_llm=bool(r["taxonomy"].get("needs_llm")))
            row["correct"] = row["stem_ok"] and opt_ok and row["answer_ok"]
        rows.append(row)
    return rows


def run(only=None, ocr=False, log=print):
    papers = [p for p in gold_papers() if not only or p["exam"] == only or f"{p['exam']}-{p['year']}" == only]
    all_rows, per = [], []
    for p in papers:
        gold = [q for q in legacy.extract({"input": legacy.CONTENT / p["gold"]})["records"]]
        job = {k: (str(v) if isinstance(v, Path) else v) for k, v in p.items() if k != "gold" and v is not None}
        if ocr:
            job.update(force_ocr=True, id=f"{p['exam']}-{p['year']}-ocr")
        t0 = time.time()
        state = P.load_state()
        jid, st, _ = P.run_job(job, state, force=True)
        if st["status"] == "FAILED":
            log(f"{jid}: FAILED {st['error']}")
            per.append({"paper": jid, "error": st["error"]})
            continue
        got = json.loads((P.DATA / jid / "questions.json").read_text())
        rows = compare(gold, got)
        for r in rows:
            r["paper"] = jid
        all_rows += rows
        s = summarize(rows)
        s.update(paper=jid, extracted=len(got), seconds=round(time.time() - t0, 1))
        per.append(s)
        log(f"{jid:16} gold={s['gold']:3} extracted={len(got):3} found={s['found']:.0%} correct={s['correct']:.0%} "
            f"auto={s['auto']:3} auto_precision={s['auto_precision']} {s['seconds']}s")
    tot = summarize(all_rows)
    log("\nTOTAL " + json.dumps(tot))
    _write_report(per, tot, all_rows)
    return tot


def summarize(rows):
    n = len(rows)
    f = [r for r in rows if r["found"]]
    pct = lambda k, xs: sum(bool(x.get(k)) for x in xs) / len(xs) if xs else 0
    auto = [r for r in f if r["route"] == "auto"]
    routes = Counter(r["route"] for r in f)
    return {"gold": n, "found": pct("found", rows), "stem": pct("stem_ok", f), "options": pct("options_ok", f),
            "answer": pct("answer_ok", f), "correct": sum(r["correct"] for r in f) / n if n else 0,
            "auto": routes["auto"], "llm_check": routes["llm_check"], "llm_rebuild": routes["llm_rebuild"] + (n - len(f)),
            "auto_precision": round(pct("correct", auto), 3) if auto else None,
            "auto_wrong": [r["gold"] for r in auto if not r["correct"]],
            "chapter": pct("chapter_ok", f), "classify_llm": sum(r.get("classify_llm", False) for r in f),
            "figures_missed": sum(1 for r in f if r["gold_assets"] and not r["assets"])}


def _write_report(per, tot, rows):
    P._write(P.DATA / "bench.json", {"total": tot, "papers": per, "rows": rows})
    f = lambda x: f"{x:.1%}" if isinstance(x, float) else str(x)
    md = ["# Ingestion benchmark (PDF adapter vs hand-verified content)", "",
          "Generated by `python -m ingestion bench`. Correct = stem, every option and answer match the verified question.", "",
          "| paper | gold | extracted | found | stem | options | answer | fully correct | auto | llm check | llm rebuild | auto precision | chapter | figures missed |",
          "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
    for p in per + [{**tot, "paper": "**TOTAL**", "extracted": sum(x.get("extracted", 0) for x in per)}]:
        if "error" in p:
            md.append(f"| {p['paper']} | FAILED: {p['error']} |")
            continue
        md.append("| " + " | ".join(f(p[k]) for k in ("paper", "gold", "extracted", "found", "stem", "options", "answer", "correct",
                                                        "auto", "llm_check", "llm_rebuild", "auto_precision", "chapter", "figures_missed")) + " |")
    wrong = [r for r in rows if r.get("route") == "auto" and not r["correct"]]
    md += ["", f"## Auto-accepted but wrong ({len(wrong)})", ""]
    md += [f"- {r['gold']}: stem {r['stem_sim']}, options {'ok' if r['options_ok'] else 'WRONG'}, answer {'ok' if r['answer_ok'] else 'WRONG'}" for r in wrong[:200]]
    out = P.REPO / "reports" / "ingest_bench.md"
    out.parent.mkdir(exist_ok=True)
    out.write_text("\n".join(md) + "\n")
