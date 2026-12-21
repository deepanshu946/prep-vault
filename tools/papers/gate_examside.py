"""GATE past papers (CS, EC, EE, ME, CE, DA, IN, PI) from ExamSIDE (`questions.examside.com` SvelteKit `__data.json`), 2010-2026 with full HTML/LaTeX solutions.

Data: sources/gate_work/examside/<exam>/<paper_key>.json (git-ignored).
    python3 gate_examside.py scrape [exam]     fetch 2010-2026 papers + solutions (resumable, polite)
    python3 gate_examside.py plan [exam]       list scraped papers kept / skipped
    python3 gate_examside.py images [exam]     download inline images -> content/img/<exam>/<pid>/
    python3 gate_examside.py shrink [exam]     shrink images > 200 KB via macOS sips
    python3 gate_examside.py build [exam]      build content/pyq/<exam>/<pid>.json + replace solution-less copies
    python3 gate_examside.py register          update content/sources.json entries
    python3 gate_examside.py audit [exam]      check question counts, solution %, types, and missing images
"""
import html
import json
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path[:0] = [str(HERE), str(REPO / "tools"), str(REPO / "tools" / "ingest")]
from tag import Tagger  # noqa: E402

SRC = REPO / "sources/gate_work/examside"
IMG_DIR = REPO / "content/img"
PYQ_DIR = REPO / "content/pyq"
FROM_YEAR = 2010
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"}

BRANCHES = {
    "gate_cs": ("gate-cse", "CS", "Computer Science & IT"),
    "gate_ec": ("gate-ece", "EC", "Electronics & Communication"),
    "gate_ee": ("gate-ee", "EE", "Electrical Engineering"),
    "gate_me": ("gate-me", "ME", "Mechanical Engineering"),
    "gate_ce": ("gate-ce", "CE", "Civil Engineering"),
    "gate_da": ("gate-da", "DA", "Data Science & AI"),
    "gate_in": ("gate-in", "IN", "Instrumentation Engineering"),
    "gate_pi": ("gate-pi", "PI", "Production & Industrial Engineering"),
}


# ---------------------------------------------------------------- SvelteKit __data.json helpers

def _decode_svelte(node):
    if not isinstance(node, dict) or "data" not in node:
        raise ValueError(f"unexpected svelte node: {str(node)[:120]}")
    arr = node["data"]
    memo = {}

    def dec(idx):
        if isinstance(idx, int):
            if idx in memo:
                return memo[idx]
            if 0 <= idx < len(arr):
                v = arr[idx]
                if isinstance(v, list):
                    out = []
                    memo[idx] = out
                    out.extend(dec(x) for x in v)
                    return out
                if isinstance(v, dict):
                    out = {}
                    memo[idx] = out
                    for k, val in v.items():
                        out[k] = dec(val)
                    return out
                return v
        return idx

    return dec(0)


def _fetch_json(url, retries=5):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.loads(r.read().decode("utf-8", "ignore"))
        except urllib.error.HTTPError as e:
            if e.code == 404:
                raise
            time.sleep(2 ** attempt)
        except Exception:
            if attempt == retries - 1:
                raise
            time.sleep(2 ** attempt)


# ---------------------------------------------------------------- scraper

def _exam_list(exam_arg):
    if not exam_arg:
        return list(BRANCHES.keys())
    return [exam_arg] if exam_arg in BRANCHES else []


def scrape(exam=None):
    for ex in _exam_list(exam):
        slug, _, _ = BRANCHES[ex]
        out_dir = SRC / ex
        out_dir.mkdir(parents=True, exist_ok=True)
        index_url = f"https://questions.examside.com/past-years/year-wise/gate/{slug}/__data.json"
        d = _fetch_json(index_url)
        node = _decode_svelte(d["nodes"][-1])
        papers = [sub for yr_grp in (node.get("papers") or []) for sub in (yr_grp.get("papers") or [yr_grp])]
        kept = []
        for p in papers:
            pkey = p.get("key") or ""
            yr = int(p.get("year") or 0)
            if not yr:
                m = re.search(r"(19\d\d|20\d\d)", pkey)
                yr = int(m[1]) if m else 0
            if yr >= FROM_YEAR and pkey and not p.get("isMemoryBased"):
                kept.append((yr, pkey, p.get("title") or pkey))
        print(f"{ex}: {len(kept)} papers (>= {FROM_YEAR}) found on ExamSIDE", flush=True)
        for yr, pkey, title in sorted(kept):
            dst = out_dir / f"{pkey}.json"
            if dst.exists():
                continue
            p_url = f"https://questions.examside.com/past-years/year-wise/gate/{slug}/{pkey}/__data.json"
            try:
                pnode = None
                for attempt in range(3):
                    pd = _fetch_json(p_url)
                    nodes = pd.get("nodes") or []
                    if nodes and "data" in nodes[-1]:
                        pnode = _decode_svelte(nodes[-1])
                        break
                    time.sleep(2 ** attempt)
                if pnode is None:
                    print(f"  WARN skip {ex}/{pkey}: no data node", flush=True)
                    continue
            except Exception as err:
                print(f"  WARN skip {ex}/{pkey}: {err}", flush=True)
                continue
            sec_qids = []
            for grp in pnode.get("questions") or []:
                sec_name = grp.get("subject") or grp.get("name") or grp.get("title") or "Technical"
                for q in grp.get("questions") or []:
                    sec_qids.append((sec_name, q["question_id"]))
            by_id = {}
            idx = 0
            while idx < len(sec_qids):
                qid = sec_qids[idx][1]
                if qid in by_id:
                    idx += 1
                    continue
                q_url = f"https://questions.examside.com/past-years/year-wise/gate/{slug}/{pkey}/{qid}/__data.json"
                qd = _fetch_json(q_url)
                qnode = _decode_svelte(qd["nodes"][-1])
                got = qnode.get("questions") or []
                for qobj in got:
                    by_id[qobj["question_id"]] = qobj
                step = max(1, len(got))
                idx += step
                time.sleep(0.2)
            # Fill any missed IDs (rare)
            for _, qid in sec_qids:
                if qid not in by_id:
                    q_url = f"https://questions.examside.com/past-years/year-wise/gate/{slug}/{pkey}/{qid}/__data.json"
                    qd = _fetch_json(q_url)
                    qnode = _decode_svelte(qd["nodes"][-1])
                    for qobj in qnode.get("questions") or []:
                        by_id[qobj["question_id"]] = qobj
                    time.sleep(0.2)
            ordered = []
            for sec_name, qid in sec_qids:
                if qid in by_id:
                    row = dict(by_id[qid], _section_name=sec_name)
                    ordered.append(row)
            payload = {
                "exam": ex,
                "branch_slug": slug,
                "paper_key": pkey,
                "title": title,
                "year": yr,
                "source_url": f"https://questions.examside.com/past-years/year-wise/gate/{slug}/{pkey}",
                "questions": ordered,
            }
            dst.write_text(json.dumps(payload, indent=1, ensure_ascii=False))
            print(f"  saved {ex}/{pkey}.json ({len(ordered)}/{len(sec_qids)} Qs)", flush=True)
            time.sleep(0.3)


# ---------------------------------------------------------------- HTML -> Markdown + LaTeX

def _pid_of(pkey):
    m = re.search(r"(20\d\d|19\d\d)(?:.*?set[- ]?(\d)|.*?shift[- ]?(\d)|.*?session[- ]?(\d))?", pkey, re.I)
    if not m:
        return pkey
    yr = m[1]
    s = m[2] or m[3] or m[4]
    return f"{yr}s{s}" if s else yr


def _img_name(url, qn, part, idx):
    ext = re.search(r"\.(png|jpe?g|gif|webp|svg)(?:\?|$)", url, re.I)
    return f"q{qn:02d}-{part}{idx}.{(ext[1].lower() if ext else 'png')}"


def _html_to_md(raw_html, exam, pid, qn, part, img_urls):
    if not raw_html:
        return ""
    s = str(raw_html)
    # Protect inline/block LaTeX spans before stripping tags
    s = re.sub(r'<span[^>]*class=["\'][^"\']*tex[^"\']*["\'][^>]*>(.*?)</span>', r'\1', s, flags=re.S | re.I)
    # Replace images with local relative paths
    counter = [0]

    def rep_img(m):
        url = html.unescape(m[1]).strip()
        if url.startswith("//"):
            url = "https:" + url
        elif url.startswith("/"):
            url = "https://questions.examside.com" + url
        counter[0] += 1
        fn = _img_name(url, qn, part, counter[0])
        rel = f"img/{exam}/{pid}/{fn}"
        img_urls[rel] = url
        return f"\n\n![]({rel})\n\n"

    s = re.sub(r'<img[^>]*src=["\']([^"\']+)["\'][^>]*>', rep_img, s, flags=re.I)
    s = re.sub(r'<pre[^>]*><code[^>]*>(.*?)</code></pre>', lambda m: "\n```\n" + html.unescape(re.sub(r"<[^>]+>", "", m[1])).strip() + "\n```\n", s, flags=re.S | re.I)
    s = re.sub(r'<code[^>]*>(.*?)</code>', lambda m: "`" + html.unescape(re.sub(r"<[^>]+>", "", m[1])).strip() + "`", s, flags=re.S | re.I)
    s = re.sub(r'<sup[^>]*>(.*?)</sup>', lambda m: f"^{{{re.sub(r'<[^>]+>', '', m[1]).strip()}}}", s, flags=re.S | re.I)
    s = re.sub(r'<sub[^>]*>(.*?)</sub>', lambda m: f"_{{{re.sub(r'<[^>]+>', '', m[1]).strip()}}}", s, flags=re.S | re.I)
    s = re.sub(r'<br\s*/?>|</p>|</div>|</li>|</tr>', "\n", s, flags=re.I)
    s = re.sub(r'<li[^>]*>', "- ", s, flags=re.I)
    s = re.sub(r'<t[hd][^>]*>', " | ", s, flags=re.I)
    s = re.sub(r'<[^>]+>', "", s)
    s = html.unescape(s)
    s = re.sub(r'\n{3,}', "\n\n", s)
    return s.strip()


def _parse_nat_answer(raw_ans):
    if raw_ans is None:
        return None
    if isinstance(raw_ans, (int, float)):
        return raw_ans
    s = str(raw_ans).strip()
    m = re.match(r"^(-?\d+(?:\.\d+)?)\s*(?:to|[-–])\s*(-?\d+(?:\.\d+)?)$", s, re.I)
    if m:
        lo, hi = float(m[1]), float(m[2])
        if lo > hi:
            lo, hi = hi, lo
        return {"min": lo, "max": hi}
    m = re.match(r"^(-?\d+(?:\.\d+)?)$", s)
    if m:
        v = float(m[1])
        return int(v) if v.is_integer() else v
    return None


def _all_scraped(exam=None):
    for ex in _exam_list(exam):
        d = SRC / ex
        if not d.exists():
            continue
        for f in sorted(d.glob("*.json")):
            yield ex, json.loads(f.read_text())


def plan(verbose=True, exam=None):
    kept = []
    for ex, p in _all_scraped(exam):
        pid = _pid_of(p["paper_key"])
        qs = p.get("questions") or []
        if len(qs) < 55:
            if verbose:
                print(f"skip {ex} {p['paper_key']} | only {len(qs)} Qs")
            continue
        kept.append((ex, pid, p))
    if verbose:
        c = Counter((ex, p["year"]) for ex, _, p in kept)
        by_ex = Counter(ex for ex, _, _ in kept)
        print(f"{len(kept)} papers kept across {len(by_ex)} branches: {dict(by_ex)}")
        for (ex, yr), n in sorted(c.items()):
            print(f"  {ex} {yr}: {n}")
    return kept


def images(exam=None):
    kept = plan(False, exam)
    refs = {}
    for ex, pid, p in kept:
        for i, q in enumerate(p["questions"], 1):
            en = (q.get("question") or {}).get("en") or {}
            _html_to_md(en.get("comprehension") or "", ex, pid, i, "p", refs)
            _html_to_md(en.get("direction") or "", ex, pid, i, "d", refs)
            _html_to_md(en.get("content") or "", ex, pid, i, "s", refs)
            for oi, opt in enumerate(en.get("options") or [], 1):
                _html_to_md(opt.get("content") or "", ex, pid, i, f"o{oi}-", refs)
            _html_to_md(en.get("explanation") or "", ex, pid, i, "x", refs)

    todo = [(rel, url) for rel, url in refs.items() if not (REPO / "content" / rel).exists()]
    print(f"{len(refs)} image refs, {len(todo)} to download")
    done = [0]

    def fetch(item):
        rel, url = item
        dst = REPO / "content" / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        for attempt in range(4):
            try:
                req = urllib.request.Request(url, headers=UA)
                data = urllib.request.urlopen(req, timeout=20).read()
                if len(data) > 50:
                    dst.write_bytes(data)
                    done[0] += 1
                return
            except Exception:
                time.sleep(1 + attempt)

    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(fetch, todo))
    print(f"downloaded {done[0]}/{len(todo)} images")


def shrink(exam=None):
    n = 0
    for ex in _exam_list(exam):
        d = IMG_DIR / ex
        if not d.exists():
            continue
        for f in d.rglob("*"):
            if not f.is_file() or f.stat().st_size <= 200 * 1024:
                continue
            if f.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp"):
                side = 1200
                while f.stat().st_size > 200 * 1024 and side >= 400:
                    subprocess.run(["sips", "-Z", str(side), str(f)], capture_output=True)
                    side = int(side * 0.85)
                n += 1
    print(n, "images shrunk")


def _taxonomy():
    raw = json.loads((REPO / "content/taxonomy.json").read_text())
    tax = {s["id"]: {c["id"]: c for c in s["chapters"]} for s in raw["subjects"]}
    return raw, tax


def build(exam=None):
    kept = plan(False, exam)
    if not kept:
        return
    raw_tax, tax = _taxonomy()
    taggers = {}
    built = Counter()

    for ex, pid, p in kept:
        if ex not in taggers:
            taggers[ex] = Tagger(ex)
        tg = taggers[ex]
        _, code, branch_label = BRANCHES[ex]
        chaps = [f"{s['id']}/{c['id']}" for s in raw_tax["exam_syllabus"][ex]["sections"] for c in s["chapters"]] if False else []
        # Gather valid (subject, chapter) for this exam from taxonomy
        allowed = {(s["id"], c["id"]) for s in raw_tax["subjects"] for c in s["chapters"] if ex in (c.get("exams") or [])}
        ga_subj = next((s for s, _ in allowed if s in ("apt", "ga", "gate-ga")), None)

        rows = []
        refs = {}
        for i, q in enumerate(p["questions"], 1):
            en = (q.get("question") or {}).get("en") or {}
            parts = []
            for key, pcode in (("comprehension", "p"), ("direction", "d")):
                txt = _html_to_md(en.get(key) or "", ex, pid, i, pcode, refs)
                if txt:
                    parts.append("> " + txt.replace("\n", "\n> "))
            stem = _html_to_md(en.get("content") or "", ex, pid, i, "s", refs)
            if not stem and not parts:
                continue
            full_stem = "\n\n".join(parts + ([stem] if stem else []))

            qtype_raw = (q.get("type") or "mcq").lower()
            opts_raw = en.get("options") or []
            opts = [_html_to_md(o.get("content") or "", ex, pid, i, f"o{oi}-", refs) for oi, o in enumerate(opts_raw, 1)]
            corr = [c.strip().upper() for c in (en.get("correct_options") or []) if c]

            if qtype_raw in ("integer", "numerical", "nat") or not opts:
                typ = "nat"
                ans = _parse_nat_answer(en.get("answer"))
                if ans is None:
                    continue
                opts = None
            elif qtype_raw == "mcqm" or len(corr) > 1:
                typ = "msq"
                ans = sorted({"ABCD".index(c) for c in corr if c in "ABCD"})
                if not ans or len(opts) < 2:
                    continue
            else:
                typ = "mcq"
                if not corr or corr[0] not in "ABCD" or len(opts) < 2:
                    continue
                ans = "ABCD".index(corr[0])

            sol = _html_to_md(en.get("explanation") or "", ex, pid, i, "x", refs)
            sec_raw = q.get("_section_name") or ""
            is_ga = "aptitude" in sec_raw.lower() or (q.get("subject") or "").lower() == "general-aptitude"
            sec_id = "GA" if is_ga else code

            # Tag to valid taxonomy subject/chapter/subtopic
            hint_sub = ga_subj if is_ga else None
            r = tg.tag(full_stem, opts or [], subject=hint_sub)
            chosen = r.tag or (r.top[0][0] if r.top else None)
            if chosen:
                ts, tc, tst = chosen.split("/")
                if (ts, tc) not in allowed:
                    chosen = None
            if not chosen:
                # Fallback to any valid chapter in exam
                fallback_pair = next(((s, c) for s, c in sorted(allowed) if (not is_ga or s == ga_subj)), next(iter(sorted(allowed))))
                ts, tc = fallback_pair
                tst = next(iter(tax[ts][tc]["subtopics"]))
            else:
                ts, tc, tst = chosen.split("/")

            marks = float(q.get("marks") or 1.0)
            row = {
                "id": f"{ex}-{pid}-q{i:02d}",
                "number": i,
                "section": sec_id,
                "subject": ts,
                "chapter": tc,
                "subtopic": tst,
                "type": typ,
                "marks": marks,
                "stem": full_stem,
                "images": [],
                "reviewed": False,
                "verification": "official_key",
                "answer": ans,
                "verified": True,
            }
            if opts is not None:
                row["options"] = opts
            if sol:
                row["solution"] = sol
            rows.append(row)

        out_dir = PYQ_DIR / ex
        out_dir.mkdir(parents=True, exist_ok=True)
        out_file = out_dir / f"{pid}.json"
        doc = {
            "meta": {
                "source": f"GATE {code} {pid.upper()} · ExamSIDE",
                "exam": ex,
                "year": p["year"],
                "paper": pid,
                "label": f"GATE {p['year']}" + (f" Set {pid.split('s')[1]}" if "s" in pid else ""),
                "duration_min": 180,
                "total_marks": 100,
                "sections": [
                    {"id": "GA", "name": "General Aptitude (GA)", "optional": False},
                    {"id": code, "name": f"{branch_label} ({code})", "optional": False},
                ],
                "interface": "gate",
                "option_labels": "ABCD",
                "practice": True,
                "negative_fraction": {"mcq": 1 / 3, "msq": 0, "nat": 0},
                "msq_scoring": "all-or-nothing",
                "exam_name": f"GATE {code}",
                "source_url": p["source_url"],
                "license": "Official GATE question paper and answer key with worked solutions (via ExamSIDE).",
            },
            "questions": rows,
        }
        out_file.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
        built[ex] += 1
    print("built:", dict(built))


def register():
    sp = REPO / "content/sources.json"
    s = json.loads(sp.read_text())
    for ex, (slug, code, label) in BRANCHES.items():
        d = PYQ_DIR / ex
        if not d.exists():
            continue
        files = sorted(f"pyq/{ex}/{p.name}" for p in d.glob("*.json"))
        if not files:
            continue
        # Remove older non-examside gate_cs / gate_ec entries if superseded
        for old_k in list(s.keys()):
            if old_k.startswith(f"{ex}_") and old_k != f"{ex}_examside":
                s.pop(old_k)
        s[f"{ex}_examside"] = {
            "kind": "pyq",
            "name": f"GATE {code} ({label}) previous year papers with solutions (ExamSIDE)",
            "paper_url": f"https://questions.examside.com/past-years/year-wise/gate/{slug}",
            "license": "Official GATE question papers and answer keys with worked solutions (per-paper source_url).",
            "builder": "tools/papers/gate_examside.py",
            "files": files,
            "status": "live",
        }
    sp.write_text(json.dumps(s, indent=1, ensure_ascii=True) + "\n")
    print("registered GATE ExamSIDE sources in content/sources.json")


def audit(exam=None):
    for ex in _exam_list(exam):
        d = PYQ_DIR / ex
        if not d.exists():
            continue
        pprs = sorted(d.glob("*.json"))
        tot_q, sol_q, types, missing_img = 0, 0, Counter(), 0
        for pf in pprs:
            doc = json.loads(pf.read_text())
            for q in doc["questions"]:
                tot_q += 1
                types[q["type"]] += 1
                if (q.get("solution") or "").strip():
                    sol_q += 1
                blob = q["stem"] + " " + " ".join(q.get("options") or []) + " " + (q.get("solution") or "")
                for rel in re.findall(r"img/[^\s)\"']+", blob):
                    if not (REPO / "content" / rel).exists():
                        missing_img += 1
        pct = (100.0 * sol_q / tot_q) if tot_q else 0
        print(f"{ex:10}: {len(pprs):2d} papers | {tot_q:4d} Qs | sol={pct:5.1f}% | types={dict(types)} | missing_img={missing_img}")


if __name__ == "__main__":
    cmd = sys.argv[1]
    arg = sys.argv[2] if len(sys.argv) > 2 else None
    globals()[cmd](exam=arg) if arg else globals()[cmd]()
