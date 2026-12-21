#!/usr/bin/env python3
"""Publish content/ to the serving stores: questions+papers -> Supabase Postgres, content/img -> AWS S3 (served through CloudFront).

Git stays the source of truth; run after tools/build_all.py (and `npm run content` in web/ for --dry-run/--verify).
  python3 tools/publish_supabase.py --dry-run   build rows offline and check them against web/public/content/chapters (no network)
  python3 tools/publish_supabase.py --db        upsert only new/changed papers+questions (stable seq), delete removed ones
  python3 tools/publish_supabase.py --images    upload missing/changed content/img/** to S3 (needs boto3: python3 -m venv .venv && .venv/bin/pip install boto3)
  python3 tools/publish_supabase.py --verify    read every chapter/paper back from Supabase and compare with the built shards,
                                                then test with the PUBLIC key that locked questions are closed (needs SUPABASE_ANON_KEY)
No flag = --db --images. Config: env vars or repo-root .env.publish (git-ignored):
  SUPABASE_URL, SUPABASE_SERVICE_KEY (write), SUPABASE_ANON_KEY (optional, --verify uses it to test the public path)
  S3_BUCKET, S3_REGION (default ap-south-1), S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY (an IAM user limited to this bucket)
"""
import hashlib, json, os, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"
SHARDS = REPO / "web" / "public" / "content" / "chapters"
PAGE = 1000  # Supabase caps a response at 1000 rows
# Free preview. MUST equal FREE_MOCKS_PER_EXAM / FREE_QUESTIONS_PER_CHAPTER in web/src/lib/paywall.ts (no shared source; change both).
FREE_MOCKS_PER_EXAM = 2
FREE_QUESTIONS_PER_CHAPTER = 2
# Review/scrape bookkeeping the site never reads from the database (~13 MB of the 500 MB Free-plan quota). Not published.
DROP_FIELDS = {"verification", "reviewed", "auto_tag", "tag_margin", "tag_signal", "blind_check", "title_agrees", "scan", "shuffled"}  # shuffled: tools/reshuffle.py's permutation, build bookkeeping only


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


def assign_seq(questions, have):
    """Stable `seq` (global order). `have` = {id: seq} already in the database; offline it is empty.
    - For bank files (`bank/...`): row order within a file is not paper order, so every surviving row keeps its
      existing `seq` unconditionally and only new rows get fresh numbers after the current maximum. Deleting or
      auditing bank rows therefore causes 0 cascading seq rewrites on remaining rows.
    - For PYQ files (`pyq/...`): if existing rows are a leading run with increasing seq, they keep their seq and
      new rows get fresh numbers after max; otherwise only that single paper is renumbered in paper order."""
    by_file = {}
    for r in questions:
        by_file.setdefault(r["file"], []).append(r)
    nxt = max(have.values(), default=-1) + 1
    for file, rows in by_file.items():
        if file.startswith("bank/"):
            for r in rows:
                old_seq = have.get(r["id"])
                if old_seq is not None:
                    r["seq"] = old_seq
                else:
                    r["seq"], nxt = nxt, nxt + 1
            continue
        old = [have.get(r["id"]) for r in rows]
        k = next((i for i, x in enumerate(old) if x is None), len(old))
        if any(x is not None for x in old[k:]) or any(a >= b for a, b in zip(old, old[1:k])):
            k = 0
        for r, x in zip(rows[:k], old):
            r["seq"] = x
        for r in rows[k:]:
            r["seq"], nxt = nxt, nxt + 1
    questions.sort(key=lambda r: r["seq"])


def build_rows(build_id, have=None):
    """Same file walk and live rule as web/scripts/build-content.mjs, so chapter results match the static shards.
    have = {id: seq} from the database (see assign_seq); None builds the offline numbering."""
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
                questions.append({"id": q["id"], "file": file, "seq": 0, "subject": q["subject"], "chapter": q["chapter"],
                                  "exams": [meta["exam"]] if meta.get("exam") else q.get("exam_tags") or [],  # same rule as examsOf() in content.ts
                                  "live": live, "doc": slim(norm({**q, "file": file})), "build": build_id})
    assign_seq(questions, have or {})
    free_flags(papers, questions)  # needs seq order: "first 2 per chapter" are the earliest published
    for r in questions:  # what the row holds, minus the publish id: equal hash = nothing to rewrite
        r["hash"] = hashlib.md5(canon({k: v for k, v in r.items() if k != "build"}).encode()).hexdigest()
    return papers, questions


def slim(doc):
    return {k: v for k, v in doc.items() if k not in DROP_FIELDS}


def paper_day(meta):
    """paperDate() in paywall.ts: the paper's date, else 1 Jan of its year (only the order matters)."""
    return date.fromisoformat(meta.get("date") or f"{meta['year']}-01-01").toordinal()


def free_flags(papers, questions):
    """Sets row['free'] and row['free_mock'] by the same rules as freeMockFiles / freeQuestionIds in web/src/lib/paywall.ts.
    free_mock: the question is in one of the exam's oldest FREE_MOCKS_PER_EXAM papers (ties: file name, like the site's index order).
    free: among the first FREE_QUESTIONS_PER_CHAPTER live questions (seq order) of its subject/chapter that count for some exam."""
    by_exam = {}
    for p in papers:
        if p["meta"].get("exam"):
            by_exam.setdefault(p["meta"]["exam"], []).append(p)
    # never give away ALL of an exam's papers: an exam with 1-2 papers would otherwise be 100% free, nothing left to sell.
    # MUST equal freeMockFiles in web/src/lib/paywall.ts.
    free_files = {p["file"] for ps in by_exam.values()
                  for p in sorted(ps, key=lambda p: (paper_day(p["meta"]), p["file"]))[:max(0, min(FREE_MOCKS_PER_EXAM, len(ps) - 1))]}
    taken = {}
    for r in questions:
        r["free_mock"], r["free"] = r["file"] in free_files, False
        if not r["live"]:
            continue
        for e in r["exams"]:
            k = (e, r["subject"], r["chapter"])
            if taken.get(k, 0) < FREE_QUESTIONS_PER_CHAPTER:
                r["free"], taken[k] = True, taken.get(k, 0) + 1


MAX_OPEN_SHARE = 0.5  # no exam may have more than this share of its live questions open to non-payers


def policy_violations(questions, allow=frozenset()):
    """LOCKED BY DEFAULT guard. Returns human-readable problems; publishing refuses to run while any remain.
    (1) every live question must name an exam (exams = meta.exam or exam_tags): an untagged question belongs to no exam, so no purchase unlocks it;
    (2) no exam may be more than MAX_OPEN_SHARE open (free preview + free mocks): a new exam with very few papers/questions per chapter would
        otherwise be almost or entirely free. `allow` = exams the owner deliberately lets exceed it (--allow-open=exam1,exam2)."""
    out, per, untagged = [], {}, []
    for r in questions:
        if not r["live"]:
            continue
        if not r["exams"]:
            untagged.append(r["id"])
        for e in r["exams"]:
            c = per.setdefault(e, [0, 0])
            c[0] += 1
            c[1] += bool(r["free"] or r["free_mock"])
    if untagged:
        out.append(f"{len(untagged)} live question(s) have no exam tag (first: {', '.join(untagged[:3])}): set meta.exam on the paper or exam_tags on the bank item")
    for e, (total, opn) in sorted(per.items()):
        if e not in allow and opn / total > MAX_OPEN_SHARE:
            out.append(f"exam '{e}' would be {100 * opn / total:.0f}% open to non-payers ({opn} of {total} live questions; limit {MAX_OPEN_SHARE:.0%}): "
                       "add more content, or if free is intended pass --allow-open=" + e)
    return out


def enforce_policy(questions):
    allow = {x for a in sys.argv[1:] if a.startswith("--allow-open=") for x in a.split("=", 1)[1].split(",") if x}
    problems = policy_violations(questions, allow)
    if problems:
        print("\nREFUSING: new content must be locked by default.")
        for x in problems:
            print("  -", x)
        sys.exit(1)
    print("locked-by-default check: OK (every live question has an exam; no exam is over", f"{MAX_OPEN_SHARE:.0%} open)")
    multi = {}
    for r in questions:
        if r["live"] and len(r["exams"]) > 1:
            multi[tuple(sorted(r["exams"]))] = multi.get(tuple(sorted(r["exams"])), 0) + 1
    for k, n in sorted(multi.items(), key=lambda kv: -kv[1]):  # content_for unlocks a question for anyone who owns ANY of its exams
        print(f"  note: {n} question(s) are tagged for {' + '.join(k)}: buying any one of those exams unlocks them in all (intended only for exams sold as one syllabus)")


def free_report(questions):
    """Per-exam split for --dry-run: how many questions are free preview / in a free mock / locked."""
    per = {}
    for r in questions:
        for e in r["exams"] or ["(none)"]:
            c = per.setdefault(e, [0, 0, 0, 0])
            c[0] += 1
            c[1] += r["free"]
            c[2] += r["free_mock"]
            c[3] += not (r["free"] or r["free_mock"])
    print("exam: total | free preview | in free mock | fully locked")
    for e, c in sorted(per.items()):
        print(f"  {e}: {c[0]} | {c[1]} | {c[2]} | {c[3]}")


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


def compare_shards(got, label, metas, ordered=True):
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
        want = [slim(q) for q in shard["questions"]]
        have = got.get(key, [])
        for f, m in shard["metas"].items():
            if canon(metas.get(f)) != canon(m):
                print(f"[{label}] META MISMATCH {f}")
                bad += 1
        key_of = (lambda q: q) if ordered else sorted  # published chapters list files in publish order, the static build in path order
        if key_of([canon(q) for q in want]) != key_of([canon(q) for q in have]):
            print(f"[{label}] MISMATCH {key}: static {len(want)} vs {len(have)}")
            bad += 1
    print(f"[{label}] {len(files)} chapters compared, {bad} mismatches")
    return bad


# ---- Supabase (PostgREST over plain HTTP) ----
def _no_nul(o):
    """Postgres text / jsonb cannot hold U+0000 ("\\u0000 cannot be converted to text", HTTP 400 for the whole batch): a stray NUL (e.g. a C-string question that spells "\\0")
    is published as the two characters backslash-zero instead of aborting the upload."""
    if isinstance(o, str):
        return o.replace("\x00", "\\0")
    if isinstance(o, list):
        return [_no_nul(v) for v in o]
    if isinstance(o, dict):
        return {k: _no_nul(v) for k, v in o.items()}
    return o


def rest(method, path, key, body=None, prefer=None, extra=None):
    url = need("SUPABASE_URL")[0].rstrip("/") + "/rest/v1/" + path
    h = {"apikey": key, "Content-Type": "application/json", **(extra or {})}
    if key.startswith("eyJ"):  # legacy JWT keys also go in Authorization; new sb_publishable_/sb_secret_ keys are apikey-only
        h["Authorization"] = f"Bearer {key}"
    if prefer:
        h["Prefer"] = prefer
    data = json.dumps(_no_nul(body), ensure_ascii=False).encode() if body is not None else None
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


def db_state(key):
    """{id: (hash, seq)} of every row in the database. Keyset pages (id > last id seen): offset paging walks every earlier row again
    and the late pages hit the statement timeout."""
    have, last = {}, None
    while True:
        after = f"&id=gt.{urllib.parse.quote(last)}" if last is not None else ""
        page = json.loads(rest("GET", f"questions?select=id,hash,seq&order=id&limit={PAGE}{after}", key)[0])
        have.update((r["id"], (r["hash"], r["seq"])) for r in page)
        print(f"\rreading hashes {len(have)}", end="", flush=True)
        if len(page) < PAGE:
            break
        last = page[-1]["id"]
    print()
    return have


MAX_UPDATES = 20000  # rewritten rows leave dead copies until VACUUM; far more than this in one go can fill the Free-plan quota


def publish_db():
    key = need("SUPABASE_SERVICE_KEY")[0]
    build_id = time.strftime("%Y%m%dT%H%M%S")
    have = db_state(key)
    papers, questions = build_rows(build_id, {i: v[1] for i, v in have.items()})
    enforce_policy(questions)  # before any write: new exams are locked by default, or nothing is published
    # Write only new/changed rows. Postgres never rewrites a row in place: every upsert leaves the old copy behind as space the table keeps,
    # so re-sending all ~280k rows each publish doubled the table (463 MB for ~240 MB of questions) and blew the Free-plan 500 MB quota.
    changed = [r for r in questions if (have.get(r["id"]) or (None,))[0] != r["hash"]]
    updates = sum(r["id"] in have for r in changed)
    print(f"{len(changed)} to write: {len(changed) - updates} new, {updates} changed")
    if updates > MAX_UPDATES and "--allow-big-update" not in sys.argv:
        sys.exit(f"REFUSING: {updates} existing rows would be rewritten (each leaves a dead copy until VACUUM; limit {MAX_UPDATES}). "
                 "If that is intended, check the database has room, then rerun with --allow-big-update.")
    up = "resolution=merge-duplicates,return=minimal"
    # papers: same rule, only new/changed ones (a paper's `build` stays at the run that last changed it)
    have_p = {r["file"]: canon(r["meta"]) for r in fetch_all("papers?select=file,meta&order=file", key)}
    new_p = [p for p in papers if have_p.get(p["file"]) != canon(p["meta"])]
    if new_p:
        rest("POST", "papers?on_conflict=file", key, new_p, up)
    for i in range(0, len(changed), 400):
        rest("POST", "questions?on_conflict=id", key, changed[i:i + 400], up)
        print(f"\rquestions {min(i + 400, len(changed))}/{len(changed)} changed", end="", flush=True)
    print()
    # only after every upsert succeeded: drop questions this build no longer produces, by id (unchanged rows keep an older build id)
    stale = sorted(set(have) - {r["id"] for r in questions})
    for i in range(0, len(stale), 100):
        ids = ",".join('"' + x.replace('"', '\\"') + '"' for x in stale[i:i + 100])
        rest("DELETE", f"questions?id=in.({urllib.parse.quote(ids, safe=',')})", key)
    stale_p = sorted(set(have_p) - {p["file"] for p in papers})  # cascades to any questions still in those files
    for i in range(0, len(stale_p), 50):
        rest("DELETE", "papers?file=in.(" + urllib.parse.quote(",".join('"' + f + '"' for f in stale_p[i:i + 50]), safe=",") + ")", key)
    print(f"published {len(papers)} papers, {len(questions)} questions: {len(changed)} written, {len(questions) - len(changed)} unchanged, "
          f"{len(stale)} removed (build {build_id})")
    if changed:
        print("now run in the Supabase SQL editor so dead row copies are reused:  VACUUM (ANALYZE) questions;")


def check_public(local):
    """The security boundary, tested for real with the public (anon) key. Returns the number of failures."""
    anon = os.environ.get("SUPABASE_ANON_KEY")
    if not anon:
        print("[public] SKIPPED: set SUPABASE_ANON_KEY to test what the public key can read")
        return 1
    bad = 0
    try:
        rows = json.loads(rest("GET", "questions?select=id&limit=1", anon)[0])
    except SystemExit as e:  # rest() exits on an HTTP error: "permission denied for table questions" (42501) is the best outcome, the privilege itself is revoked
        if "42501" not in str(e) and "permission denied" not in str(e):
            raise
        rows = []
    if rows:
        print("[public] FAIL: the anon key can still read the questions table (run supabase/lock_questions.sql)")
        bad += 1
    locked = [r for r in local if not (r["free"] or r["free_mock"])]
    _, hdr = rest("GET", "questions_public?select=id&doc->>locked=eq.true&limit=1", anon, prefer="count=exact")
    n = int(hdr["Content-Range"].split("/")[1])
    if n != len(locked):
        print(f"[public] FAIL: {n} locked stubs in questions_public, expected {len(locked)}")
        bad += 1
    for r in locked[:3]:  # a locked question must reveal nothing but the stub
        doc = json.loads(rest("GET", f"questions_public?select=doc&id=eq.{urllib.parse.quote(r['id'])}", anon)[0])[0]["doc"]
        if set(doc) - {"id", "number", "section", "subject", "chapter", "subtopic", "type", "exam_tags", "file", "verified", "source_label", "stem", "locked"} or doc.get("stem") == r["doc"].get("stem"):
            print(f"[public] FAIL: locked question {r['id']} leaks fields: {sorted(doc)}")
            bad += 1
    for r in [r for r in local if r["free"] and not r["free_mock"]][:3]:  # free preview: no written solution
        doc = json.loads(rest("GET", f"questions_public?select=doc&id=eq.{urllib.parse.quote(r['id'])}", anon)[0])[0]["doc"]
        if "solution" in doc:
            print(f"[public] FAIL: free-preview question {r['id']} still carries its solution")
            bad += 1
    print(f"[public] {len(locked)} locked stubs checked, {bad} failures")
    return bad


def verify_db():
    key = need("SUPABASE_SERVICE_KEY")[0]  # full docs: the questions table is closed to the public key
    q = "select=doc&order=seq"
    _, hdr = rest("GET", f"questions?select=id&live=eq.true&limit=1", key, prefer="count=exact")
    db_live = int(hdr["Content-Range"].split("/")[1])
    got = {}
    keys = [p.relative_to(SHARDS).with_suffix("").as_posix() for p in sorted(SHARDS.rglob("*.json"))]
    for k in keys:
        s, c = k.split("/", 1)
        got[k] = [r["doc"] for r in fetch_all(f"questions?{q}&live=eq.true&subject=eq.{urllib.parse.quote(s)}&chapter=eq.{urllib.parse.quote(c)}", key)]
    bad = compare_shards(got, "db chapters", {r["file"]: r["meta"] for r in fetch_all("papers?select=file,meta&order=file", key)}, ordered=False)
    if db_live != sum(len(v) for v in got.values()):
        print(f"[db] live rows {db_live} != rows in built chapters {sum(len(v) for v in got.values())}")
        bad += 1
    # every paper file (mock path): all questions incl. dropped, in order
    _, local = build_rows("verify", {i: v[1] for i, v in db_state(key).items()})
    by_file = {}
    for r in local:
        by_file.setdefault(r["file"], []).append(r["doc"])
    for file, want in by_file.items():
        have = [r["doc"] for r in fetch_all(f"questions?{q}&file=eq.{urllib.parse.quote(file)}", key)]
        if [canon(x) for x in want] != [canon(x) for x in have]:
            print(f"[db files] MISMATCH {file}: local {len(want)} vs {len(have)}")
            bad += 1
    print(f"[db files] {len(by_file)} files compared")
    bad += check_public(local)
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
        free_report(questions)
        enforce_policy(questions)
        publish_images(dry=True)
        sys.exit(1 if bad else 0)
    if "--verify" in a:
        verify_db()
    if not a or "--db" in a:
        publish_db()
    if not a or "--images" in a:
        publish_images()
