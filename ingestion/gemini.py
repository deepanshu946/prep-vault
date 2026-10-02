"""Gemini (free-tier API) as the question reader. Standard library only; key from web/.env (GEMINI_API_KEY, gitignored).

    python3 -m ingestion.gemini pilot jee_main 20260402s1      # score Flash + Flash-Lite against verified text

Pilot = two independent reads of every question image; KaTeX-normalised comparison (as tools/jee_text.compare) against
the verified transcription. What matters: when the two models AGREE, how often are they right (auto-accept precision)?
"""
import base64, json, re, subprocess, sys, time, urllib.error, urllib.request
from pathlib import Path

from .paddle_clean import cut_loops, drop_tables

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


STYLE = [(r"\\math(?:rm|bf|it|sf)\{([^{}]*)\}", r"{\1}"), (r"\\mathbb\{([^{}]*)\}", r"{\1}"), (r"\\text\{\s*([A-Za-z]{1,2})\s*\}", r"{\1}"),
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


MARK = re.compile(r"(?<![A-Za-z0-9])[(〈<]\s*(\d)\s*[)〉>]")  # (1)  〈1〉  <1>  - PaddleOCR writes all three; not the bracket of f(2)


def fix_math(t):
    r"""PaddleOCR writes math as \( .. \) and \[ .. \]; the site (remark-math) only reads $..$ and $$..$$, so the formulas would show
    as raw text. Deterministic conversion; leaves everything else untouched (no \n / \t guessing: \neq, \nu, \nabla stay intact)."""
    t = re.sub(r"\\\[\s*(.+?)\s*\\\]", lambda m: "\n\n$$\n" + m[1] + "\n$$\n\n", t, flags=re.S)
    return re.sub(r"\\\(\s*(.+?)\s*\\\)", lambda m: "$" + m[1] + "$", t, flags=re.S)


MARK_DOT = re.compile(r"(?:(?<=\n)|^)[ \t]*([1-9])\.[ \t]*(?=\S)")  # CAT: "1. text" at the start of a line (labels="1234.")
MARK_ABCD = re.compile(r"(?<![A-Za-z0-9])[(〈<]\s*([A-D])\s*[)〉>]")  # JEE Advanced: (A) .. (D); its match lists use (P) (Q) / (1) (2) and stay in the stem


def split_options(raw, labels="1234", n=None, mask=True):
    """PaddleOCR gives one text: stem, then "(1) ..", "(2) .." on separate lines or side by side ("(1) a (2) b"). Takes the LAST run of markers
    1, 2, 3.. in order (stem lists like "(1) .. (2) .." stay in the stem). labels="ABCD": the same with (A) (B) (C) (D).
    n = the number of options the paper has: the last run with at least n markers wins and is cut to n (a numbered fact list before the options is no option).
    -> (stem, [options]); fewer than two markers -> (raw, [])."""
    t = raw.strip()
    masked = re.sub(r"\$\$.+?\$\$|\$[^$]+?\$", lambda m: "\0" * len(m[0]), t, flags=re.S) if mask else t  # markers inside math (f'(1), f''(2)) are not options
    mark, num = (MARK_ABCD, lambda s: ord(s) - 64) if labels == "ABCD" else (MARK_DOT, int) if labels == "1234." else (MARK, int)
    ms = [(m.start(), m.end(), num(m[1])) for m in mark.finditer(masked)]
    for need in ([n, 2] if n and n > 2 else [2]):
        for i in reversed([j for j, m in enumerate(ms) if m[2] == 1]):
            chain, want = [ms[i]], 2
            for m in ms[i + 1:]:
                if m[2] == want:
                    chain.append(m)
                    want += 1
            if len(chain) >= need:
                chain = chain[:n] if n and len(chain) > n else chain
                ends = [c[0] for c in chain[1:]] + [len(t)]
                return t[:chain[0][0]].strip(), [t[c[1]:e].strip() for c, e in zip(chain, ends)]
    return t, []


_WM = (r"(?:JAM\s*20\d\d|IIT\s*(?:BOMBAY|MADRAS|DELHI|KANPUR|KHARAGPUR|ROORKEE|GUWAHATI)|IISc|Organi[sz]ing\s+Institute|Indian\s+Institute\s+of\s+Technology(?:\s+\w+)?"
       r"|Joint\s+Admission\s+Test\s+for\s+Masters)")
_WM_TAIL = re.compile(rf"[ \t]*{_WM}(?:[ \t]+{_WM})*[ \t]*$", re.I | re.M)


_WM_WORD = r"(?:Joint|Admission|Test|test|for|Masters|Organi[sz]ing|Institute|Indian|of|Technology|Guwahati|Bombay|BOMBAY|Madras|Delhi|Kanpur|Kharagpur|Roorkee|IIT|IISc|JAM|20\d\d)"
_WM_LINE = re.compile(rf"^[ \t]*(?:{_WM_WORD}\b[ \t]*)+$", re.M)
_WM_BLANK = re.compile(r"\\underline\{\\text\{[^}]*(?:Organi[sz]ing|Institute|Admission|JAM)[^}]*\}\}")
# GATE's page footer ("Page 7 of 41 / GATE / Graduate Aptitude Test in Engineering / Organised by <institute>",
# sometimes plus the next page's own running title) sits close enough to a question's own crop boundary on
# some organizing institutes' page layouts that it gets swept into the image and read as real text. The
# institute name itself is often badly OCR-garbled ("Khaigour", "Italian Institute" for "Indian"), so this
# matches by density of footer vocabulary in the trailing paragraph rather than its exact wording.
_GATE_FOOTER_WORD = re.compile(r"\bPage\s+\d+\s+of\s+\d+\b|\bGATE\b|\bAptitude Test in Engineering\b|\bOrgani[sz]ed?\s+by\b|\bInstitute[s]?\s+of\s+Technology\b", re.I)


def _looks_like_gate_footer(para):
    words = para.split()
    return 0 < len(words) <= 16 and len(_GATE_FOOTER_WORD.findall(para)) >= max(1, len(words) // 6)


def strip_watermark(text):
    """The page watermark of IIT JAM papers ("JAM 2026", "IIT BOMBAY", "Joint Admission test for Masters", ...) is read as text: at the end of a line, on its own
    line(s), or inside an answer blank. Drop it (a blank stays a blank)."""
    text = re.split(r"^[ \t]*Joint[ \t]+Admission\b", text, maxsplit=1, flags=re.M | re.I)[0]  # "Joint Admission test for Master(s) JAM 2023" (repeated) runs to the end of the read: all watermark
    text = _WM_BLANK.sub("_____", text)
    text = _WM_TAIL.sub("", text)
    text = _WM_LINE.sub(lambda m: "" if re.search(r"Joint|Admission|Masters|Organi|Guwahati|IIT|IISc|JAM|Institute|Technology", m[0]) else m[0], text)
    # the footer can land as its own paragraph(s) (blank-line separated) or glued onto the last real line by a
    # single newline; strip trailing short, footer-word-dense lines/paragraphs either way, one at a time, and
    # never touch anything long enough to plausibly be real question content
    lines = text.split("\n")
    while lines:
        while lines and not lines[-1].strip():  # a line an earlier substitution already blanked out in place
            lines.pop()
        if len(lines) > 1 and _looks_like_gate_footer(lines[-1]):
            lines.pop()
        else:
            break
    text = "\n".join(lines)
    return re.sub(r"\n{3,}", "\n\n", text).strip()


def paddle_entry(raw, labels="1234", split=True, n=None, layer=False):
    """Raw PaddleOCR-VL text -> {"stem", "options"} in the site's format ($..$ math). Not passed through repair(): that one turns \\n into newlines."""
    raw, _ = cut_loops(raw)  # a picture the reader kept repeating (older reads may still contain it)
    raw = strip_watermark(raw)
    if re.search(r"\\hat\{[jk]\}", raw):  # the reader takes the unit vector i-hat for t-hat; a "t-hat" next to j-hat/k-hat is i-hat
        raw = re.sub(r"\\hat\{t\}", r"\\hat{i}", raw)
    raw, _ = drop_tables(raw)  # table rows are not kept as text: the reviewer draws a figure box around the table
    if labels == "1234.":  # CAT response-sheet screen text: "SubQuestion No : 3", the "Ans" label, the "Comprehension:" heading
        raw = re.sub(r"^[ \t]*SubQuestion No\s*:\s*\d+[ \t]*$\n?|^[ \t]*Comprehension\s*:[ \t]*$\n?", "", raw, flags=re.M | re.I)
        raw = re.sub(r"^[ \t]*An?s?[ \t]*\n|^[ \t]*An?s?:?[ \t\\\\()quad;,]*?(?=1\.)", "", raw, flags=re.M)  # "Ans" (sometimes clipped to "An" / "A" at the image edge)
        raw = re.sub(r"^[ \t]*Q\.\d+[ \t]*", "", raw, flags=re.M)  # "Q.6" label of a set question, after the shared passage
        raw = re.sub(r"^([1-9]\.)[ \t]*\n(?=[ \t]*\S)", r"\1 ", raw, flags=re.M)  # some sheets print the label "1." alone on a line, its text on the next
    if layer:  # exact sheet text, not OCR: no LaTeX in it, so a "$" is a currency sign (masking it as math would hide option markers; the site would render it as math)
        stem, opts = split_options(raw, labels, n, mask=False) if split else (raw.strip(), [])
        stem, opts = stem.replace("$", "\\$"), [o.replace("$", "\\$") for o in opts]
    else:
        stem, opts = split_options(fix_math(raw), labels, n) if split else (fix_math(raw).strip(), [])
    stem = re.sub(r"^\s*Q\s*\.?\s*\d+(?:\s*[.:)]|(?=\s))\s*", "", stem)  # the image's own "Q39." / "Q.7" label
    flat = lambda t: re.sub(r"\s+", " ", t)
    opts = [o[:flat(o).find(flat(stem)[:40])].strip() if len(flat(stem)) > 30 and flat(stem)[:40] in flat(o) else o for o in opts]  # an option that repeats the stem (the reader read the next line twice)
    return {"stem": stem, "options": opts}


def read_local(items, work, reader="qwen", labels="1234"):
    """Local vision reader in .venv-vlm. reader="qwen": Qwen3-VL-8B (ingestion/vlm_worker.py) -> {key: {stem, options}} in work/qwen.json.
    reader="paddle": PaddleOCR-VL (ingestion/paddle_worker.py) -> raw text in work/paddle.json, returned as {key: {stem, options}}. Resumable."""
    work.mkdir(parents=True, exist_ok=True)
    if reader == "paddle":
        (work / "in.json").write_text(json.dumps([{"key": k, "path": str(p)} for k, p in items]))
        done = json.loads((work / "paddle.json").read_text()) if (work / "paddle.json").exists() else {}
        if not all(k in done for k, _ in items):  # nothing left to read = no model load (and no GPU needed)
            subprocess.run([str(REPO / ".venv-vlm" / "bin" / "python"), str(REPO / "ingestion" / "paddle_worker.py"), str(work / "in.json"), str(work / "paddle.json")], check=True)
        return {k: paddle_entry(v["raw"], labels) for k, v in json.loads((work / "paddle.json").read_text()).items()}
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
