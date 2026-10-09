#!/usr/bin/env python3
"""Times how a chapter loads: the OLD way (1000-row offset pages of full questions) against the NEW way (50-row keyset pages of list rows).

Read-only, public anon key only (the same key every visitor's browser already has; no secrets). Run it twice and compare:
  1. BEFORE running the new supabase/schema.sql: the OLD rows work, the NEW rows say "n/a" (that is expected).
  2. AFTER schema.sql + the deploy: both work.

    SUPABASE_URL=https://xxxx.supabase.co SUPABASE_ANON_KEY=sb_publishable_... SITE=https://prepvault.online \\
      python3 tools/bench_content.py gs-cur/national-affairs csat/numeracy

Each number is the median of 5 requests, in milliseconds (wall clock from this machine, so network distance is included, like a real visitor).
Signed-in loads (the Worker, /api/content) cannot be timed here without a login; they pay the same database cost plus one Worker hop.
"""
import gzip, json, os, statistics, sys, time, urllib.parse, urllib.request

URL = os.environ.get('SUPABASE_URL', '').rstrip('/')
KEY = os.environ.get('SUPABASE_ANON_KEY', '')
SITE = os.environ.get('SITE', '').rstrip('/')
RUNS = 5


def get(url, headers=None):
    t = time.perf_counter()
    req = urllib.request.Request(url, headers={'Accept-Encoding': 'gzip', **(headers or {})})
    with urllib.request.urlopen(req, timeout=120) as r:
        raw = r.read()
        body = gzip.decompress(raw) if r.headers.get('Content-Encoding') == 'gzip' else raw
    return json.loads(body), len(raw), (time.perf_counter() - t) * 1000


def rest(path):
    return get(f'{URL}/rest/v1/{path}', {'apikey': KEY, 'Authorization': f'Bearer {KEY}'} if KEY.startswith('eyJ') else {'apikey': KEY})


def median(fn):
    """(rows, KB on the wire, median ms) of `fn()` over RUNS runs; None when the request fails (e.g. schema.sql not applied yet)."""
    try:
        runs = [fn() for _ in range(RUNS)]
    except Exception as e:  # noqa: BLE001
        return f'n/a ({str(e)[:60]})'
    return f'{len(runs[0][0]):>6} rows {runs[0][1] / 1024:>9.1f} KB {statistics.median(r[2] for r in runs):>8.0f} ms'


def bench(chapter):
    subject, ch = chapter.split('/')
    q = f'live=eq.true&subject=eq.{urllib.parse.quote(subject)}&chapter=eq.{urllib.parse.quote(ch)}'
    last = rest(f'questions_public?select=seq&{q}&order=seq.desc&limit=1')[0]
    n_seq = last[0]['seq'] if last else 0
    print(f'\n== {chapter} ==')
    print('OLD  page 1    (1000 rows, offset 0, full docs)      ', median(lambda: rest(f'questions_public?select=doc&{q}&order=seq&limit=1000&offset=0')))
    deep = int(os.environ.get('DEEP_OFFSET', 16000))
    print(f'OLD  page {deep // 1000 + 1:<2}   (1000 rows, offset {deep}, full docs)  ', median(lambda: rest(f'questions_public?select=doc&{q}&order=seq&limit=1000&offset={deep}')))
    t = time.perf_counter()
    try:
        total, off = 0, 0
        while True:
            rows = rest(f'questions_public?select=doc&{q}&order=seq&limit=1000&offset={off}')[0]
            total += len(rows); off += 1000
            if len(rows) < 1000:
                break
        print(f'OLD  whole chapter, one page after another         {total:>6} rows {"":>13} {(time.perf_counter() - t) * 1000:>8.0f} ms')
    except Exception as e:  # noqa: BLE001
        print('OLD  whole chapter n/a', e)
    new = f'questions_public_list?select=doc,seq&{q}&order=seq'
    print('NEW  first screen (50 rows, after 0, list rows)       ', median(lambda: rest(f'{new}&seq=gt.0&limit=50')))
    print('NEW  deep page   (50 rows, after the 95% mark)        ', median(lambda: rest(f'{new}&seq=gt.{int(n_seq * 0.95)}&limit=50')))
    try:
        sub = rest(f'questions_public_list?select=subtopic&{q}&limit=1')[0]
    except Exception:  # noqa: BLE001 - schema.sql not applied yet
        sub = []
    if sub and sub[0].get('subtopic'):
        s = urllib.parse.quote(f'"{sub[0]["subtopic"]}"')
        print(f'NEW  one subtopic (50 rows, subtopic={sub[0]["subtopic"][:24]})'.ljust(55), median(lambda: rest(f'{new}&subtopic=in.({s})&seq=gt.0&limit=50')))
    if SITE:
        w = f'{SITE}/api/public-content?subject={urllib.parse.quote(subject)}&chapter={urllib.parse.quote(ch)}&after=0&limit=50&slim=1'
        print('NEW  via the Worker, first request (edge cache cold)  ', median(lambda: get(w + f'&_={time.time_ns()}')))
        get(w)  # fill the edge cache
        print('NEW  via the Worker, repeat request (edge cache warm) ', median(lambda: get(w)))


if __name__ == '__main__':
    if not URL or not KEY or len(sys.argv) < 2:
        sys.exit(__doc__)
    for c in sys.argv[1:]:
        bench(c)
