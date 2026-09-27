#!/usr/bin/env python3
"""Publish content/ to the serving stores: questions+papers -> Supabase Postgres, content/img -> AWS S3 (served through CloudFront).

Git stays the source of truth; run after tools/build_all.py (and `npm run content` in web/ for --dry-run/--verify).
  python3 tools/publish_supabase.py --dry-run   build rows offline and check them against web/public/content/chapters (no network)
  python3 tools/publish_supabase.py --db        upsert papers+questions, then delete rows from older publishes
  python3 tools/publish_supabase.py --images    upload missing/changed content/img/** to S3 (needs boto3: python3 -m venv .venv && .venv/bin/pip install boto3)
  python3 tools/publish_supabase.py --verify    read every chapter/paper back from Supabase and compare with the built shards
No flag = --db --images. Config: env vars or repo-root .env.publish (git-ignored):
  SUPABASE_URL, SUPABASE_SERVICE_KEY (write), SUPABASE_ANON_KEY (optional, --verify uses it to test the public path)
  S3_BUCKET, S3_REGION (default ap-south-1), S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY (an IAM user limited to this bucket)
"""
import json, os, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"
SHARDS = REPO / "web" / "public" / "content" / "chapters"
PAGE = 1000  # Supabase caps a response at 1000 rows


def load_env():
    f = REPO / ".env.publish"
    if f.exists():
        for line in f.read_text().splitlines():
            if "=" in line and not line.lstrip().startswith("#"):
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip().strip("'\""))


def need(*names):
    missing = [n for n in names if not os.environ.get(n)]
    if missing:
        sys.exit(f"missing config: {', '.join(missing)} (env or .env.publish)")
    return [os.environ[n] for n in names]


def build_rows(build_id):
    """Same file walk and live rule as web/scripts/build-content.mjs, so chapter results match the static shards."""
    papers, questions, seen = [], [], set()
    for kind in ("pyq", "bank"):
        for p in sorted((CONTENT / kind).rglob("*.json"), key=str):
            file = p.relative_to(CONTENT).as_posix()
            try:
                doc = json.loads(p.read_text())
            except ValueError as e:
                print(f"skip {file}: {e}")
                continue
            meta = doc.get("meta") or {}
            if meta.get("draft"):  # JAM papers stay off the site until fully reviewed (build-content.mjs holds them back too)
                continue
            papers.append({"file": file, "meta": norm(meta), "build": build_id})
            for q in doc.get("questions") or []:
                assert q["id"] not in seen, f"duplicate question id {q['id']} ({file})"
                seen.add(q["id"])
                live = not q.get("dropped") and not q.get("retired")  # every live question gets a chapter shard, tagged or not (matches build-content.mjs)
                questions.append({"id": q["id"], "file": file, "seq": len(questions), "subject": q["subject"], "chapter": q["chapter"],
                                  "exams": [meta["exam"]] if meta.get("exam") else q.get("exam_tags") or [],  # same rule as examsOf() in content.ts
                                  "live": live, "doc": norm({**q, "file": file}), "build": build_id})
    return papers, questions


def norm(x):
    """JS writes 90 where Python reads 90.0; store/compare the integer form so answer keys match the static build exactly."""
    if isinstance(x, float) and x.is_integer():
        return int(x)
    if isinstance(x, list):
        return [norm(v) for v in x]
    if isinstance(x, dict):
        return {k: norm(v) for k, v in x.items()}
    return x


def canon(x):
    return json.dumps(norm(x), sort_keys=True, ensure_ascii=False)


def shard_docs(rows):
    """{'phy/mechanics': [doc, ...]} of the live rows, in seq order."""
    out = {}
    for r in rows:
        if r["live"]:
            out.setdefault(f"{r['subject']}/{r['chapter']}", []).append(r["doc"])
    return out


def compare_shards(got, label, metas):
    """got: {'subj/chap': [doc]} vs the built static shards. Returns the number of mismatches."""
    files = sorted(SHARDS.rglob("*.json"))
    if not files:
        sys.exit("no web/public/content/chapters: run `npm run content` in web/ first")
    bad = 0
    want_keys = {p.relative_to(SHARDS).with_suffix("").as_posix() for p in files}
    for extra in sorted(set(got) - want_keys):
        print(f"[{label}] chapter not in static build: {extra} ({len(got[extra])} questions)")
        bad += 1
    for p in files:
        key = p.relative_to(SHARDS).with_suffix("").as_posix()
        shard = json.loads(p.read_text())
        want = shard["questions"]
        have = got.get(key, [])
        for f, m in shard["metas"].items():
            if canon(metas.get(f)) != canon(m):
                print(f"[{label}] META MISMATCH {f}")
                bad += 1
        if [canon(q) for q in want] != [canon(q) for q in have]:
            print(f"[{label}] MISMATCH {key}: static {len(want)} vs {len(have)}")
            bad += 1
    print(f"[{label}] {len(files)} chapters compared, {bad} mismatches")
    return bad


# ---- Supabase (PostgREST over plain HTTP) ----
def rest(method, path, key, body=None, prefer=None, extra=None):
    url = need("SUPABASE_URL")[0].rstrip("/") + "/rest/v1/" + path
    h = {"apikey": key, "Content-Type": "application/json", **(extra or {})}
    if key.startswith("eyJ"):  # legacy JWT keys also go in Authorization; new sb_publishable_/sb_secret_ keys are apikey-only
        h["Authorization"] = f"Bearer {key}"
    if prefer:
        h["Prefer"] = prefer
    data = json.dumps(body, ensure_ascii=False).encode() if body is not None else None
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data=data, method=method, headers=h), timeout=120) as r:
                return r.read(), r.headers
        except urllib.error.HTTPError as e:
            if e.code < 500 or attempt == 3:
                sys.exit(f"{method} {path[:80]} -> {e.code}: {e.read().decode()[:600]}")
        except urllib.error.URLError:
            if attempt == 3:
                raise
        time.sleep(2 ** attempt)


def fetch_all(path, key):
    """Every row of a GET, paged past the 1000-row cap. `path` must include an `order`."""
    rows = []
    while True:
        body, _ = rest("GET", path, key, extra={"Range-Unit": "items", "Range": f"{len(rows)}-{len(rows) + PAGE - 1}"})
        page = json.loads(body)
        rows += page
        if len(page) < PAGE:
            return rows


def publish_db():
    key = need("SUPABASE_SERVICE_KEY")[0]
    build_id = time.strftime("%Y%m%dT%H%M%S")
    papers, questions = build_rows(build_id)
    up = "resolution=merge-duplicates,return=minimal"
    rest("POST", "papers?on_conflict=file", key, papers, up)
    for i in range(0, len(questions), 400):
        rest("POST", "questions?on_conflict=id", key, questions[i:i + 400], up)
        print(f"\rquestions {min(i + 400, len(questions))}/{len(questions)}", end="", flush=True)
    print()
    # only after every upsert succeeded: drop rows this build no longer produces (removed questions/papers)
    rest("DELETE", f"questions?build=neq.{build_id}", key)
    rest("DELETE", f"papers?build=neq.{build_id}", key)
    print(f"published {len(papers)} papers, {len(questions)} questions (build {build_id})")


def verify_db():
    key = os.environ.get("SUPABASE_ANON_KEY") or need("SUPABASE_SERVICE_KEY")[0]
    q = "select=doc&order=seq"
    _, hdr = rest("GET", f"questions?select=id&live=eq.true&limit=1", key, prefer="count=exact")
    db_live = int(hdr["Content-Range"].split("/")[1])
    got = {}
    keys = [p.relative_to(SHARDS).with_suffix("").as_posix() for p in sorted(SHARDS.rglob("*.json"))]
    for k in keys:
        s, c = k.split("/", 1)
        got[k] = [r["doc"] for r in fetch_all(f"questions?{q}&live=eq.true&subject=eq.{urllib.parse.quote(s)}&chapter=eq.{urllib.parse.quote(c)}", key)]
    bad = compare_shards(got, "db chapters", {r["file"]: r["meta"] for r in fetch_all("papers?select=file,meta&order=file", key)})
    if db_live != sum(len(v) for v in got.values()):
        print(f"[db] live rows {db_live} != rows in built chapters {sum(len(v) for v in got.values())}")
        bad += 1
    # every paper file (mock path): all questions incl. dropped, in order
    _, local = build_rows("verify")
    by_file = {}
    for r in local:
        by_file.setdefault(r["file"], []).append(r["doc"])
    for file, want in by_file.items():
        have = [r["doc"] for r in fetch_all(f"questions?{q}&file=eq.{urllib.parse.quote(file)}", key)]
        if [canon(x) for x in want] != [canon(x) for x in have]:
            print(f"[db files] MISMATCH {file}: local {len(want)} vs {len(have)}")
            bad += 1
    print(f"[db files] {len(by_file)} files compared")
    sys.exit(1 if bad else 0)


# ---- S3 ----
TYPES = {".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".gif": "image/gif"}


def publish_images(dry=False):
    imgs = [p for p in sorted((CONTENT / "img").rglob("*")) if p.is_file() and p.suffix.lower() in TYPES]
    print(f"{len(imgs)} images, {sum(p.stat().st_size for p in imgs) / 1e6:.0f} MB")
    if dry:
        return
    import boto3  # ponytail: only needed here; pip install boto3
    bucket, kid, secret = need("S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY")
    # keys passed explicitly so an ambient ~/.aws profile can never be used by accident
    s3 = boto3.client("s3", region_name=os.environ.get("S3_REGION") or "ap-south-1", aws_access_key_id=kid, aws_secret_access_key=secret)
    have = {o["Key"]: o["Size"] for pg in s3.get_paginator("list_objects_v2").paginate(Bucket=bucket, Prefix="img/") for o in pg.get("Contents", [])}

    def put(p):
        key = "img/" + p.relative_to(CONTENT / "img").as_posix()
        if have.get(key) == p.stat().st_size:  # ponytail: size compare, a same-size re-crop is missed; delete the key to force
            return 0
        s3.upload_file(str(p), bucket, key, ExtraArgs={"ContentType": TYPES[p.suffix.lower()], "CacheControl": "public, max-age=86400"})
        return 1
    with ThreadPoolExecutor(16) as ex:
        n = sum(ex.map(put, imgs))
    print(f"uploaded {n}, unchanged {len(imgs) - n}")


if __name__ == "__main__":
    load_env()
    a = set(sys.argv[1:])
    if "--dry-run" in a:
        papers, questions = build_rows("dry")
        print(f"{len(papers)} papers, {len(questions)} questions, {sum(r['live'] for r in questions)} live")
        bad = compare_shards(shard_docs(questions), "dry-run", {p["file"]: p["meta"] for p in papers})
        publish_images(dry=True)
        sys.exit(1 if bad else 0)
    if "--verify" in a:
        verify_db()
    if not a or "--db" in a:
        publish_db()
    if not a or "--images" in a:
        publish_images()
