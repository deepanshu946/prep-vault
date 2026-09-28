#!/usr/bin/env python3
"""Discover EduRev /test/<id> links for a course's topic pages (pure HTTP+regex, no LLM).

Usage: python3 tools/edurev_discover.py <course-url> > ids.txt
Prints one test id per line, found by following every /topic/ link off the course page.
"""
import re
import sys
import time
import urllib.request

UA = {"User-Agent": "Mozilla/5.0"}


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read().decode("utf-8", "ignore")


def main(course_url):
    html = get(course_url)
    topics = sorted(set(re.findall(r'(/[a-z0-9-]+-exam/[a-z0-9-]+/topic/[a-z0-9-]+)', html))
                     | set(re.findall(r'(/chapter/\d+_[A-Za-z0-9-]+)', html, re.I)))
    ids = set(re.findall(r'/test/(\d+)', html))
    print(f"# {len(topics)} topic pages", file=sys.stderr)
    for i, t in enumerate(topics):
        try:
            th = get("https://edurev.in" + t)
        except Exception as e:
            print(f"# {t} error {e}", file=sys.stderr)
            continue
        found = re.findall(r'/test/(\d+)', th)
        ids |= set(found)
        print(f"# [{i+1}/{len(topics)}] {t} -> {len(found)}", file=sys.stderr)
        time.sleep(0.3)
    for i in sorted(int(x) for x in ids):
        print(i)


if __name__ == "__main__":
    main(sys.argv[1])
