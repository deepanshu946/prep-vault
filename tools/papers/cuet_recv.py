"""Local receiver for the Prepp scrape: the browser page POSTs {"slug": ..., "data": ...} (text/plain, no-cors) and each paper is saved to
sources/cuet_work/prepp/<slug>.json.   python3 cuet_recv.py [port]   (stop with Ctrl-C / kill)"""
import json
import re
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent.parent / "sources/cuet_work/prepp"
OUT.mkdir(parents=True, exist_ok=True)


class H(BaseHTTPRequestHandler):
    def do_POST(self):
        body = self.rfile.read(int(self.headers.get("content-length", 0)))
        try:
            d = json.loads(body)
            slug = re.sub(r"[^a-z0-9_-]", "", d["slug"].lower())[:120]
            (OUT / f"{slug}.json").write_text(json.dumps(d["data"], ensure_ascii=False))
            print("saved", slug, len(body), flush=True)
        except Exception as e:
            print("bad post", e, flush=True)
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        for k, v in (("Access-Control-Allow-Origin", "*"), ("Access-Control-Allow-Headers", "*"), ("Access-Control-Allow-Private-Network", "true")):
            self.send_header(k, v)
        self.end_headers()

    def log_message(self, *a):
        pass


HTTPServer(("127.0.0.1", int(sys.argv[1]) if len(sys.argv) > 1 else 8777), H).serve_forever()
