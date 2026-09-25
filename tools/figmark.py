"""Mark figures on question images by hand; boxes are saved as JSON for `ingest --adapter vlm --figures`.

    python tools/figmark.py DIR [--out figures.json] [--port 8765] [--options 4]

DIR = folder of qNN.png question images. Opens http://127.0.0.1:PORT (drag a box, pick stem / option k). Saves on every change.
figures.json: {"q02": [{"box": [x0, y0, x1, y1], "part": "stem"}, {"box": [...], "part": "option:3"}], "q04": []}
Boxes are in the image's own pixels. [] = checked, no figure; a missing key = not checked yet.
"""
import argparse, json, os, re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("dir")
    ap.add_argument("--out")
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--options", type=int, default=4, help="options per MCQ (buttons in the part chooser)")
    a = ap.parse_args()
    d = Path(a.dir).resolve()
    out = Path(a.out).resolve() if a.out else d / "figures.json"
    names = sorted((p.name for p in d.glob("q*.png")), key=lambda n: int(re.sub(r"\D", "", n) or 0))
    if not names:
        raise SystemExit(f"no qNN.png images in {d}")

    class H(BaseHTTPRequestHandler):
        def _send(self, code, body, ctype):
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            self.path = self.path.split("?")[0]
            if self.path in ("/", "/index.html"):
                self._send(200, (HERE / "figmark.html").read_bytes(), "text/html; charset=utf-8")
            elif self.path == "/api/state":
                marks = json.loads(out.read_text()) if out.exists() else {}
                self._send(200, json.dumps({"images": names, "marks": marks, "options": a.options, "out": str(out)}).encode(), "application/json")
            elif self.path.startswith("/img/") and self.path[5:] in names:
                self._send(200, (d / self.path[5:]).read_bytes(), "image/png")
            else:
                self._send(404, b"not found", "text/plain")

        def do_POST(self):
            if self.path != "/save":
                return self._send(404, b"not found", "text/plain")
            try:
                marks = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))))
                assert isinstance(marks, dict) and all(isinstance(v, list) for v in marks.values())
            except Exception:
                return self._send(400, b"bad json", "text/plain")
            tmp = out.with_suffix(".tmp")
            tmp.write_text(json.dumps(marks, indent=1))
            os.replace(tmp, out)  # never leave a half-written file
            self._send(200, b"ok", "text/plain")

        def log_message(self, *_):
            pass

    print(f"{len(names)} images from {d}\nmarks -> {out}\nopen http://127.0.0.1:{a.port}")
    ThreadingHTTPServer(("127.0.0.1", a.port), H).serve_forever()


if __name__ == "__main__":
    main()
