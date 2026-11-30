"""Tell search engines (Bing, Yandex, Seznam, Naver and others via IndexNow) which pages changed.

Runs after every push that touches published content (.github/workflows/indexnow.yml):
it lists the stories added, changed or removed between two commits, waits until the new
ones are live on the site, then sends one IndexNow request. Google does not use IndexNow;
it reads the sitemap, whose <lastmod> dates come from src/utils/lastmod.mjs.

The key is public by design: search engines check it at https://datagovernancesignal.com/<key>.txt.

Usage: python pipeline/indexnow.py <before-sha> <after-sha>
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from datetime import date
from pathlib import Path

import requests

sys.path.insert(0, str(Path(__file__).resolve().parent))
from social import USER_AGENT, as_date, front_matter, wait_until_live  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
HOST = "datagovernancesignal.com"
SITE_URL = f"https://{HOST}"
KEY = "29730fab06a23b0f6a127fe672f78a91"
ENDPOINT = "https://api.indexnow.org/indexnow"
ROUTES = {"src/content/articles/": "/news/", "src/content/columns/": "/monday-signal/", "src/content/opinion/": "/opinion/"}
# Pages that list stories, sent along whenever a story changes.
LISTINGS = ["/", "/news/"]
WAIT_FOR_LIVE_SECONDS = int(os.environ.get("INDEXNOW_WAIT_SECONDS", "900"))
# A changed page answers 200 before and after the deploy; give the deploy this long.
CHANGED_ONLY_DELAY_SECONDS = int(os.environ.get("INDEXNOW_DELAY_SECONDS", "240"))


def changed_files(before: str, after: str) -> list[tuple[str, str]]:
    """(status, path) for files changed between two commits; status A, M or D."""
    out = subprocess.run(["git", "diff", "--name-status", "--no-renames", before, after],
                         cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return [(line.split("\t")[0][0], line.split("\t")[-1]) for line in out.splitlines() if "\t" in line]


def plan(changes: list[tuple[str, str]], today: date) -> dict:
    """Which URLs to announce: new ones (wait until live), changed and removed ones."""
    new, changed, removed = [], [], []
    for status, path in changes:
        prefix = next((p for p in ROUTES if path.startswith(p) and path.endswith(".md")), None)
        if prefix is None:
            if path == "data/legislation.yaml":
                changed.append(f"{SITE_URL}/legislation/")
            continue
        url = f"{SITE_URL}{ROUTES[prefix]}{Path(path).stem}/"
        if status == "D":
            removed.append(url)
            continue
        d = front_matter(ROOT / path)
        if not d or d.get("draft") or d.get("sample") or as_date(d["date"]) > today:
            continue
        (new if status == "A" else changed).append(url)
    if new or changed or removed:
        changed += [f"{SITE_URL}{p}" for p in LISTINGS]
    return {"new": new, "changed": list(dict.fromkeys(changed)), "removed": removed}


def submit(urls: list[str]) -> int:
    body = {"host": HOST, "key": KEY, "keyLocation": f"{SITE_URL}/{KEY}.txt", "urlList": urls}
    r = requests.post(ENDPOINT, data=json.dumps(body), timeout=30,
                      headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": USER_AGENT})
    return r.status_code


def run(before: str, after: str, today: date | None = None) -> dict:
    today = today or date.today()
    if not before or set(before) == {"0"}:
        return {"sent": 0, "note": "no previous commit"}
    p = plan(changed_files(before, after), today)
    live = [u for u in p["new"] if wait_until_live(u, WAIT_FOR_LIVE_SECONDS)]
    if p["changed"] and not p["new"]:
        time.sleep(CHANGED_ONLY_DELAY_SECONDS)
    urls = list(dict.fromkeys(live + p["changed"] + p["removed"]))
    if not urls:
        return {"sent": 0}
    status = submit(urls)
    return {"sent": len(urls), "status": status, "not_live": [u for u in p["new"] if u not in live],
            "failed": status not in (200, 202)}


if __name__ == "__main__":
    print(json.dumps(run(sys.argv[1] if len(sys.argv) > 1 else "", sys.argv[2] if len(sys.argv) > 2 else "HEAD")))
