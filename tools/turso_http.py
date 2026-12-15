#!/usr/bin/env python3
"""Minimal zero-dependency Turso Hrana HTTP v2 client for Python publishing and migration scripts."""
import base64, json, os, subprocess, sys, time, urllib.error, urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent


def load_env():
    """Load .env.publish from worktree root, falling back to the main git worktree root."""
    candidates = [REPO / ".env.publish"]
    try:
        common = subprocess.check_output(
            ["git", "-C", str(REPO), "rev-parse", "--git-common-dir"],
            stderr=subprocess.DEVNULL, text=True,
        ).strip()
        if common:
            candidates.append(Path(common).resolve().parent / ".env.publish")
    except Exception:
        pass
    for f in candidates:
        if f.exists():
            for line in f.read_text().splitlines():
                if "=" in line and not line.lstrip().startswith("#"):
                    k, v = line.split("=", 1)
                    os.environ.setdefault(k.strip(), v.strip().strip("'\""))
            return


def need(*names):
    """Return requested env vars or exit cleanly if any are missing (never prints secret values)."""
    missing = [n for n in names if not os.environ.get(n)]
    if missing:
        sys.exit(f"missing config: {', '.join(missing)} (env or .env.publish)")
    return [os.environ[n] for n in names]


def _https_url(raw: str) -> str:
    u = raw.strip().rstrip("/")
    if u.startswith("libsql://"):
        u = "https://" + u[len("libsql://"):]
    return u


def encode_arg(v):
    """Encode a Python value into a Turso Hrana v2 argument object."""
    if v is None:
        return {"type": "null"}
    if isinstance(v, bool):
        return {"type": "integer", "value": "1" if v else "0"}
    if isinstance(v, int):
        return {"type": "integer", "value": str(v)}
    if isinstance(v, float):
        return {"type": "float", "value": v}
    if isinstance(v, (bytes, bytearray)):
        return {"type": "blob", "base64": base64.b64encode(bytes(v)).decode("ascii")}
    return {"type": "text", "value": str(v)}


def decode_cell(cell):
    """Decode a Turso Hrana v2 result cell back into a native Python value."""
    t = cell.get("type")
    if t == "null":
        return None
    if t == "integer":
        return int(cell["value"])
    if t == "float":
        return float(cell["value"])
    if t == "blob":
        b64 = cell["base64"]
        return base64.b64decode(b64 + "=" * (-len(b64) % 4))
    return cell.get("value")


def pipeline(stmts, url=None, token=None, timeout=120):
    """Execute a list of (sql, args) statements in a single Turso Hrana v2 /v2/pipeline request."""
    if url is None or token is None:
        u_env, t_env = need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
        url = url or u_env
        token = token or t_env
    endpoint = _https_url(url) + "/v2/pipeline"
    requests = [
        {"type": "execute", "stmt": {"sql": sql, "args": [encode_arg(a) for a in args]}}
        for sql, args in stmts
    ] + [{"type": "close"}]
    data = json.dumps({"requests": requests}, ensure_ascii=False).encode("utf-8")
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

    raw = None
    for attempt in range(4):
        try:
            req = urllib.request.Request(endpoint, data=data, method="POST", headers=headers)
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                raw = resp.read()
            break
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="replace")[:400]
            if (e.code == 429 or e.code >= 500) and attempt < 3:
                time.sleep(2 ** attempt)
                continue
            raise RuntimeError(f"Turso HTTP {e.code}: {body}") from None
        except (urllib.error.URLError, TimeoutError) as e:
            if attempt == 3:
                raise RuntimeError(f"Turso connection error: {e}") from None
            time.sleep(2 ** attempt)

    payload = json.loads(raw)
    out = []
    for i, res in enumerate(payload.get("results", [])[:-1]):
        if res.get("type") == "error":
            err = res.get("error", {})
            raise RuntimeError(f"Turso SQL error in stmt {i}: {err.get('message', err)}")
        r = res["response"]["result"]
        cols = [c["name"] for c in r.get("cols", [])]
        rows = [[decode_cell(cell) for cell in row] for row in r.get("rows", [])]
        out.append({"cols": cols, "rows": rows, "affected_row_count": r.get("affected_row_count", 0)})
    return out


def query(sql, args=()):
    """Execute a single SQL statement and return a list of {col: value} dicts."""
    res = pipeline([(sql, args)])[0]
    cols = res["cols"]
    return [dict(zip(cols, row)) for row in res["rows"]]


def exec_tx(stmts):
    """Execute multiple (sql, args) statements inside a single BEGIN...COMMIT pipeline."""
    if not stmts:
        return []
    res = pipeline([("BEGIN", ())] + list(stmts) + [("COMMIT", ())])
    return res[1:-1]
