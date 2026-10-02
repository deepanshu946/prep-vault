"""Review site for question images: skim extracted text, draw figure boxes, Approve / Reject. Stdlib only.

    python tools/figmark.py --root data/review                     one entry per paper prepared by `python -m ingestion review prep EXAM/PAPER`
    python tools/figmark.py DIR [--out marks.json] [--results results.json]   a single folder of qNN.png images (no papers)
    common: [--port 8765] [--options 4] [--katex web/node_modules/katex/dist]

Root mode: data/review/<exam>-<paper>/{images/, results.json, paper.json, marks.json}. Saves on every change.
marks.json: {"marks": {"q02": [{"box": [x0, y0, x1, y1], "part": "stem" | "option:3"}]}, "status": {"q02": "approved" | "rejected"}}
Boxes are in the question image's own pixels. "Finalize" runs `python -m ingestion review finalize` for the paper.
"""
import argparse, json, os, re, subprocess, sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

HERE = Path(__file__).resolve().parent
REPO = HERE.parent
MIME = {".css": "text/css", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".js": "text/javascript"}


def num(n):
    return int(re.sub(r"\D", "", n) or 0)


def read_json(p, default):
    return json.loads(p.read_text()) if p.exists() else default


def load_marks(p):
    d = read_json(p, {})
    if "marks" not in d and "status" not in d:  # older format: {q: [boxes]}
        d = {"marks": d, "status": {}}
    return {"marks": d.get("marks", {}), "status": d.get("status", {}), "edits": d.get("edits", {})}


def texts_of(paper):
    """{qNN: {stem, options}}: the extracted text as it would be stored (root mode: from the reader's raw output)."""
    raw = read_json(paper["marks"].parent / "read" / "paddle.json", {})
    if not raw:
        return {}
    sys.path.insert(0, str(REPO))
    from ingestion.gemini import paddle_entry
    kinds = read_json(paper["meta"], {}).get("kinds", {}) if paper["meta"] else {}  # per question: {"split": bool, "n": options} (CAT: numerical questions have no options)
    return {k: paddle_entry(v["raw"], labels_of(paper), layer=v.get("layer", False), **kinds.get(k, {})) for k, v in raw.items()}


def labels_of(paper):
    """Option labels of the paper's images ("1234" JEE Main, "ABCD" JEE Advanced), written by `ingestion review prep` into paper.json."""
    return read_json(paper["meta"], {}).get("labels", "1234") if paper["meta"] else "1234"


def render(entry):
    """Markdown + LaTeX -> html with the site's own renderer (tools/render_md.mjs)."""
    r = subprocess.run(["node", str(HERE / "render_md.mjs")], input=json.dumps({"q": entry}), capture_output=True, text=True, check=True)
    return json.loads(r.stdout)["q"]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("dir", nargs="?")
    ap.add_argument("--root")
    ap.add_argument("--out")
    ap.add_argument("--results")
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--options", type=int, default=4, help="options per MCQ (buttons in the part chooser)")
    ap.add_argument("--katex", default=str(REPO / "web/node_modules/katex/dist"), help="served at /katex/ so html panels can show math")
    a = ap.parse_args()
    katex = Path(a.katex).resolve()
    papers = {}  # id -> {"images": Path, "marks": Path, "results": Path, "meta": Path|None}

    def scan_root():
        for d in sorted(Path(a.root).resolve().glob("*/results.json")):
            p = d.parent
            papers[p.name] = {"images": p / "images", "marks": p / "marks.json", "results": d, "meta": p / "paper.json"}

    if a.root:
        scan_root()
    elif a.dir:
        d = Path(a.dir).resolve()
        papers["single"] = {"images": d, "marks": Path(a.out).resolve() if a.out else d / "figures.json",
                            "results": Path(a.results).resolve() if a.results else Path("/nonexistent"), "meta": None}
    else:
        raise SystemExit(__doc__)

    def names(p):
        return sorted((f.name for f in p["images"].glob("q*.png")), key=num)

    class H(BaseHTTPRequestHandler):
        def _send(self, code, body, ctype="application/json"):
            body = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode()
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)

        def _paper(self):
            q = parse_qs(urlparse(self.path).query)
            return papers.get((q.get("paper") or ["single"])[0])

        def do_GET(self):
            path = urlparse(self.path).path
            if a.root:
                scan_root()  # pick up papers prepared while the site is running
            if path in ("/", "/index.html"):
                self._send(200, (HERE / "figmark.html").read_bytes(), "text/html; charset=utf-8")
            elif path == "/api/papers":
                out = []
                for pid, p in papers.items():
                    st = load_marks(p["marks"])["status"]
                    meta = read_json(p["meta"], {}) if p["meta"] else {}
                    n = len(names(p))
                    out.append({"id": pid, "label": meta.get("label", pid), "count": n, "approved": sum(v == "approved" for v in st.values()),
                                "rejected": sum(v == "rejected" for v in st.values()), "options": meta.get("options", a.options)})
                self._send(200, out)
            elif path == "/api/state":
                p = self._paper()
                if not p:
                    return self._send(404, b"no such paper", "text/plain")
                self._send(200, {"images": names(p), **load_marks(p["marks"]), "results": read_json(p["results"], {}), "texts": texts_of(p), "options": a.options, "labels": labels_of(p)})
            elif path.startswith("/img/"):
                p = papers.get(path.split("/")[2]) if path.count("/") == 3 else None
                n = path.split("/")[3] if p else ""
                if p and n in names(p):
                    self._send(200, (p["images"] / n).read_bytes(), "image/png")
                else:
                    self._send(404, b"not found", "text/plain")
            elif path.startswith("/katex/") and (katex / path[7:]).resolve().is_relative_to(katex) and (katex / path[7:]).is_file():
                f = katex / path[7:]
                self._send(200, f.read_bytes(), MIME.get(f.suffix, "application/octet-stream"))
            else:
                self._send(404, b"not found", "text/plain")

        def do_POST(self):
            path, p = urlparse(self.path).path, self._paper()
            if not p:
                return self._send(404, b"no such paper", "text/plain")
            if path == "/save":
                try:
                    d = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))))
                    assert isinstance(d.get("marks"), dict) and isinstance(d.get("status"), dict) and isinstance(d.get("edits", {}), dict)
                except Exception:
                    return self._send(400, b"bad json", "text/plain")
                tmp = p["marks"].with_suffix(".tmp")
                tmp.write_text(json.dumps(d, indent=1))
                os.replace(tmp, p["marks"])  # never leave a half-written file
                self._send(200, b"ok", "text/plain")
            elif path == "/render":
                try:
                    e = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))))
                    self._send(200, render({"stem": str(e.get("stem", "")), "options": [str(o) for o in e.get("options", [])]}))
                except Exception as err:
                    self._send(500, {"error": str(err)[:300]})
            elif path == "/finalize" and a.root:
                pid = (parse_qs(urlparse(self.path).query).get("paper") or [""])[0]
                exam, _, paper = pid.partition("-")
                r = subprocess.run([sys.executable, "-m", "ingestion", "review", "finalize", f"{exam}/{paper}"], capture_output=True, text=True, cwd=REPO)
                last = (r.stdout.strip().splitlines() or [""])[-1]
                try:
                    self._send(200, json.loads(last))
                except json.JSONDecodeError:
                    self._send(500, {"error": (r.stderr or r.stdout)[-800:]})
            else:
                self._send(404, b"not found", "text/plain")

        def log_message(self, *_):
            pass

    print(f"{len(papers)} paper(s); open http://127.0.0.1:{a.port}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", a.port), H).serve_forever()


if __name__ == "__main__":
    main()
