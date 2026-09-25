"""Gemini (free-tier API) as the question reader. Standard library only; key from web/.env (GEMINI_API_KEY, gitignored).

    python3 -m ingestion.gemini pilot jee_main 20260402s1      # score Flash + Flash-Lite against verified text

Pilot = two independent reads of every question image; KaTeX-normalised comparison (as tools/jee_text.compare) against
the verified transcription. What matters: when the two models AGREE, how often are they right (auto-accept precision)?
"""
import base64, json, re, subprocess, sys, time, urllib.error, urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
API = "https://generativelanguage.googleapis.com/v1beta/models/{}:generateContent"
MODELS = {"flash": ["gemini-flash-latest", "gemini-3-flash-preview"], "lite": ["gemini-flash-lite-latest"], "qwen": None}  # first that answers
BATCH = 5

RULES = """You transcribe images of JEE exam questions into exact text for a question bank. One wrong sign, exponent or subscript makes a question wrong.
For each image (in order) return {"key", "stem", "options"}:
- Copy exactly what is printed. Do not solve, simplify, reword or fix anything. Keep every number, sign, unit, subscript, superscript, prime, bar, arrow and hat.
- Leave out the question number and the option labels "(1)".."(4)" / "(A)".."(D)". "options" = the printed options in order (empty list if the question has none).
- Math in LaTeX: $...$ inline, $$...$$ for displayed formulas. Every variable and expression goes inside math ($x^{3}$, never x3). Standard LaTeX only
  (\\frac, ^{}, _{}, \\sqrt{}, \\vec{}, \\hat{}, \\int_{a}^{b}, \\sum, \\lim_{x \\to 0}, \\log_{e}, \\sin^{-1}, \\left( \\right), bmatrix/vmatrix/cases).
- Chemistry formulae in math with upright letters: $\\mathrm{K_2Cr_2O_7}$, $\\mathrm{SO_4^{2-}}$; reactions $\\mathrm{A + B \\rightarrow C}$.
- Tables and "Match List-I with List-II": GitHub markdown tables. Inside a table row never use | in math (use \\lvert \\rvert).
- A drawn figure (diagram, graph, circuit, drawn structure) is written as {fig1}, {fig2}... where it appears.
- Keep blanks as ______ and instructions printed with the question."""

SCHEMA = {"type": "ARRAY", "items": {"type": "OBJECT", "properties": {
    "key": {"type": "STRING"}, "stem": {"type": "STRING"}, "options": {"type": "ARRAY", "items": {"type": "STRING"}}},
    "required": ["key", "stem", "options"]}}


def api_key():
    for line in (REPO / "web" / ".env").read_text().splitlines():
        if line.strip().startswith("GEMINI_API_KEY"):
            return line.split("=", 1)[1].strip().strip("\"'")
    raise SystemExit("GEMINI_API_KEY not found in web/.env")


def call(models, parts, key, tries=2):
    """Try each model in turn (free-tier models are often 503 'high demand')."""
    last = None
    for m in models:
        try:
            return _call(m, parts, key, tries)
        except SystemExit as e:
            last = e
            print(f"  {m} unavailable, trying next", flush=True)
    raise last


def _call(model, parts, key, tries):
    body = json.dumps({"contents": [{"parts": parts}],
                       "generationConfig": {"temperature": 0, "responseMimeType": "application/json", "responseSchema": SCHEMA}}).encode()
    for t in range(tries):
        try:
            req = urllib.request.Request(API.format(model), data=body, headers={"x-goog-api-key": key, "Content-Type": "application/json"})
            r = json.load(urllib.request.urlopen(req, timeout=90))
            text = "".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"])
            return json.loads(text), r.get("usageMetadata", {})
        except urllib.error.HTTPError as e:
            msg = e.read()[:200]
            if e.code in (429, 500, 503) and t < tries - 1:
                time.sleep(min(60, 8 * (t + 1)))  # free tier: per-minute limits
                continue
            raise SystemExit(f"{model}: HTTP {e.code} {msg}")
        except (KeyError, json.JSONDecodeError, urllib.error.URLError, TimeoutError) as e:
            if t < tries - 1:
                time.sleep(5)
                continue
            raise SystemExit(f"{model}: {type(e).__name__}")  # caller falls back to the next model


def read(model, items, key):
    """items: [(qkey, png path)] -> ({qkey: {"stem","options"}}, token usage)."""
    out, usage = {}, {"prompt": 0, "output": 0}
    for i in range(0, len(items), BATCH):
        chunk = items[i:i + BATCH]
        parts = [{"text": RULES + "\nKeys, in image order: " + ", ".join(k for k, _ in chunk)}]
        for k, p in chunk:
            parts += [{"text": f"key {k}:"}, {"inline_data": {"mime_type": "image/png", "data": base64.b64encode(Path(p).read_bytes()).decode()}}]
        res, u = call(model, parts, key)
        usage["prompt"] += u.get("promptTokenCount", 0)
        usage["output"] += u.get("candidatesTokenCount", 0) + u.get("thoughtsTokenCount", 0)
        for e in res:
            if e.get("key") in dict(chunk):
                out[e["key"]] = {"stem": e.get("stem", ""), "options": e.get("options") or []}
        print(f"  {model}: {min(i + BATCH, len(items))}/{len(items)}", flush=True)
    return out, usage


STYLE = [(r"\\math(?:rm|bf|it|sf)\{([^{}]*)\}", r"\1"), (r"\\mathbb\{([^{}]*)\}", r"\1"), (r"\\text\{\s*([A-Za-z]{1,2})\s*\}", r"\1"),
         (r"\\operatorname\{([^{}]*)\}", r"\1"), (r"\\(?:dots|ldots|cdots)\.?", "..."), (r"\\epsilon", r"\\varepsilon"),
         (r"\{\}\^\{(\d+)\}", r"{\1}"), (r"\\[,;!]|\\quad|\\ ", " ")]


def unstyle(s):
    """Typeface/spacing variants that render the same meaning: \mathrm{e} = e, \mathbf{Z} = \mathbb{Z}, \ldots = ..."""
    for a, b in STYLE:
        s = re.sub(a, b, s)
    return s


CTRL = {"\t": "\\t", "\r": "\\r", "\b": "\\b", "\f": "\\f", "\v": "\\v"}


def repair(s):
    """Deterministic fixes for model output: JSON-decoded control chars that were LaTeX (\t in \text, \r in \rightarrow),
    blanks written inside math (KaTeX can't render \text{____}), \textbf -> markdown bold, literal \n."""
    s = "".join(CTRL.get(c, c) for c in s).replace("\\n", "\n")
    s = re.sub(r"\\text\{\s*(_{2,})\s*\}", r"$\1$", s)          # \text{____} -> close math, blank, reopen
    s = re.sub(r"\$\s*\$", "", s)                                       # empty math left behind
    s = re.sub(r"\\textbf\{([^{}]*)\}", r"**\1**", s)
    s = re.sub(r"\\\\(?=\s*\*\*)", "\n", s)                           # "\\\\**Statement" line breaks
    return s


def repair_entry(e):
    return {"stem": repair(e.get("stem", "")), "options": [repair(o) for o in e.get("options") or []]}


def norm(strings):
    strings = [unstyle(x) for x in strings]
    r = subprocess.run(["node", str(REPO / "tools" / "katex_norm.mjs")], input=json.dumps(strings), capture_output=True, text=True, cwd=REPO)
    # style only, never content: spacing, blank length, "is :" vs "is:", trailing full stop
    return [None if x.get("error") else re.sub(r"_{3,}", "___", re.sub(r"[\s⟨⟩]+|[:.]+$|(?<=\w):(?=$)", "", x["norm"])).rstrip(":.")
            for x in json.loads(r.stdout)]


def flat_entry(e):
    """Entry -> list of normalised strings (stem + options); None where LaTeX fails to render."""
    return norm([e.get("stem", "")] + list(e.get("options") or []))


def read_local(items, work):
    """Local Qwen3-VL (ingestion/vlm_worker.py in .venv-vlm). Resumable: answers are kept in work/qwen.json."""
    work.mkdir(parents=True, exist_ok=True)
    (work / "in.json").write_text(json.dumps([{"key": k, "path": str(p)} for k, p in items]))
    (work / "rules.json").write_text(json.dumps(RULES))
    subprocess.run([str(REPO / ".venv-vlm" / "bin" / "python"), str(REPO / "ingestion" / "vlm_worker.py"), str(work / "in.json"),
                    str(work / "qwen.json"), "mlx-community/Qwen3-VL-8B-Instruct-4bit", str(work / "rules.json")], check=True)
    return {k: v for k, v in json.loads((work / "qwen.json").read_text()).items() if "error" not in v}


def pilot(exam, paper, readers=("lite", "qwen")):
    key = api_key()
    gold = json.loads((REPO / "tools" / "jee_text" / exam / f"{paper}.json").read_text())
    items = [(k, REPO / "content" / "img" / exam / paper / f"{k}.png") for k, g in gold.items() if not g.get("figs")]
    items = [(k, p) for k, p in items if p.exists()]
    work = REPO / "data" / "pilot" / paper
    print(f"{paper}: {len(items)} questions without figures", flush=True)
    reads, stats = {}, {}
    for name in readers:
        t0 = time.time()
        cache = work / f"{name}.json"
        if name == "qwen":
            reads[name], u = read_local(items, work), {}
        elif cache.exists():
            reads[name], u = json.loads(cache.read_text()), {"cached": True}
        else:
            reads[name], u = read(MODELS[name], items, key)
            work.mkdir(parents=True, exist_ok=True)
            cache.write_text(json.dumps(reads[name], ensure_ascii=False, indent=1))
        stats[name] = {**u, "seconds": round(time.time() - t0)}
        print(f"{name}: read {len(reads[name])}/{len(items)} in {stats[name]['seconds']} s", flush=True)
    rows = []
    for k, _ in items:
        g = flat_entry(gold[k])
        got = {n: flat_entry(repair_entry(reads[n].get(k, {"stem": ""}))) for n in readers}
        ok = {n: got[n] == g and None not in got[n] for n in readers}
        rows.append({"q": k, **{f"{n}_ok": ok[n] for n in readers}, "agree": len({json.dumps(v) for v in got.values()}) == 1 and None not in got[readers[0]],
                     **{n: reads[n].get(k) for n in readers}, "gold": gold[k]})
    n = len(rows)
    for r_ in readers:
        print(f"{r_:5} exact: {sum(r[f'{r_}_ok'] for r in rows)}/{n}")
    agree = [r for r in rows if r["agree"]]
    print(f"agree: {len(agree)}/{n} -> correct when agreeing: {sum(r[f'{readers[0]}_ok'] for r in agree)}/{len(agree)} (auto-accept precision)")
    print(f"disagree (-> tie-breaker): {n - len(agree)}")
    print(f"stats: {json.dumps(stats)}")
    (work / "rows.json").write_text(json.dumps(rows, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    if sys.argv[1] == "pilot":
        pilot(sys.argv[2], sys.argv[3], tuple(sys.argv[4].split(",")) if len(sys.argv) > 4 else ("lite", "qwen"))
