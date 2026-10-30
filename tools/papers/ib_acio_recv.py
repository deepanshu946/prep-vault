"""Local receiver for the IB ACIO Prepp scrape (browser runner: tools/papers/ib_acio_runner.js, builder: tools/papers/ib_acio_prepp.py). Copy of ssc_recv.py.
Papers are saved to sources/ib_acio_work/prepp/<slug>.json (git-ignored); the receiver also keeps the queue, so a stopped or throttled run resumes where it left off.
    POST /paper  {"slug", "data"}       save one paper
    POST /queue  {"slugs": [...]}       add slugs to the queue (order kept, no duplicates)
    POST /fail   {"slug", "why", "permanent": bool}   permanent failures (404, no test data) are not offered again; others are retried after 3 offers
    GET  /todo?filter=<regex>&limit=N   queue minus saved/failed, filtered by regex on the slug
    GET  /status                        counts
    python3 ib_acio_recv.py [port]   (default 8779, so it can run next to ssc_recv.py; stop with Ctrl-C / kill)"""
import json
import re
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

WORK = Path(__file__).resolve().parent.parent.parent / "sources/ib_acio_work"
OUT = WORK / "prepp"
OUT.mkdir(parents=True, exist_ok=True)
QUEUE, FAILS = WORK / "queue.json", WORK / "fails.json"
load = lambda f, dflt: json.loads(f.read_text()) if f.exists() else dflt  # noqa: E731
slug_of = lambda s: re.sub(r"[^A-Za-z0-9_-]", "", s)[:160]  # noqa: E731


class H(BaseHTTPRequestHandler):
    def send(self, obj, code=200):
        body = json.dumps(obj).encode()
        self.send_response(code)
        for k, v in (("Access-Control-Allow-Origin", "*"), ("Access-Control-Allow-Private-Network", "true"), ("Content-Type", "application/json"), ("Content-Length", str(len(body)))):
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        body = self.rfile.read(int(self.headers.get("content-length", 0)))
        try:
            d, path = json.loads(body), urlparse(self.path).path
            if path == "/paper":
                slug = slug_of(d["slug"])
                (OUT / f"{slug}.json").write_text(json.dumps(d["data"], ensure_ascii=False))
                print("saved", slug, len(body), flush=True)
            elif path == "/queue":
                q = load(QUEUE, [])
                seen = set(q)
                q += [s for s in map(slug_of, d["slugs"]) if s and s not in seen and not seen.add(s)]
                QUEUE.write_text(json.dumps(q))
                print("queue", len(q), flush=True)
            elif path == "/fail":
                f = load(FAILS, {})
                e = f.setdefault(slug_of(d["slug"]), {"n": 0})
                e["n"] += 1
                e["why"], e["permanent"] = d.get("why", ""), bool(d.get("permanent"))
                FAILS.write_text(json.dumps(f, indent=0))
                print("fail", d["slug"][:60], e, flush=True)
        except Exception as e:
            print("bad post", e, flush=True)
            return self.send({"ok": False}, 400)
        self.send({"ok": True})

    def do_GET(self):
        u = urlparse(self.path)
        q, fails = load(QUEUE, []), load(FAILS, {})
        saved = {p.stem for p in OUT.glob("*.json")}
        todo = [s for s in q if s not in saved and not (s in fails and (fails[s]["permanent"] or fails[s]["n"] >= 3))]
        if u.path == "/todo":
            a = parse_qs(u.query)
            rx = re.compile(a.get("filter", [""])[0] or ".")
            return self.send([s for s in todo if rx.search(s)][: int(a.get("limit", ["50"])[0])])
        self.send({"queue": len(q), "saved": len(saved), "todo": len(todo), "failed": len([s for s in fails if fails[s]["permanent"] or fails[s]["n"] >= 3])})

    def do_OPTIONS(self):
        self.send_response(204)
        for k, v in (("Access-Control-Allow-Origin", "*"), ("Access-Control-Allow-Headers", "*"), ("Access-Control-Allow-Private-Network", "true")):
            self.send_header(k, v)
        self.end_headers()

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    HTTPServer(("127.0.0.1", int(sys.argv[1]) if len(sys.argv) > 1 else 8779), H).serve_forever()
