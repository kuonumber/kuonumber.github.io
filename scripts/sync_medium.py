"""Refresh the Medium snapshot used by the home page and blog."""
import json
import re
import subprocess
import xml.etree.ElementTree as ET
from datetime import timedelta, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
FEED = "https://medium.com/feed/@kuonumber"
OUTPUT = ROOT / "assets/js/medium.js"


class Body(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cover = ""
        self.parts = []
        self.paragraph = False

    def handle_starttag(self, tag, attrs):
        if tag == "p":
            self.paragraph = True
            self.parts.append(" ")
        if tag == "img" and not self.cover:
            src = dict(attrs).get("src") or ""
            if src.startswith(("https://cdn-images-1.medium.com/", "https://miro.medium.com/")):
                self.cover = src

    def handle_endtag(self, tag):
        if tag == "p":
            self.paragraph = False

    def handle_data(self, data):
        if self.paragraph:
            self.parts.append(data)


def parse(item):
    guid = item.findtext("guid", "").split("/")[-1]
    title = item.findtext("title", "").strip()
    if not re.fullmatch("[a-f0-9]{8,16}", guid) or not title:
        raise ValueError("Invalid Medium item")
    link = urlsplit(item.findtext("link", ""))
    url = "https://medium.com/p/" + guid
    if link.netloc in ("medium.com", "kuonumber.medium.com") and link.path.endswith(guid):
        url = "https://" + link.netloc + link.path
    date = parsedate_to_datetime(item.findtext("pubDate")).astimezone(timezone(timedelta(hours=8)))
    body = Body()
    body.feed(item.findtext("{http://purl.org/rss/1.0/modules/content/}encoded")
              or item.findtext("description") or "")
    excerpt = " ".join("".join(body.parts).split())
    tags = [t.text.strip() for t in item.iterfind("category") if t.text and t.text.strip()]
    return dict(id=guid, title=title, url=url, date=date.date().isoformat(),
                published=int(date.timestamp()), displayDate=date.strftime("%b %Y"),
                category=tags[0] if tags else "Medium", tags=tags[:3],
                lang="繁中" if re.search("[一-鿿]", title + excerpt) else "EN",
                excerpt=excerpt[:150] + ("…" if len(excerpt) > 150 else ""), cover=body.cover)


def sync(xml, output=OUTPUT):
    items = ET.fromstring(xml).findall("./channel/item")
    if not items:
        raise ValueError("Empty Medium feed")
    prefix = "window.MEDIUM_ARTICLES = "
    old = output.read_text(encoding="utf8") if output.exists() else ""
    archive = json.loads(old.removeprefix(prefix).strip().removesuffix(";")) if old else []
    posts = {p["id"]: p for p in archive}
    for item in items:
        post = parse(item)
        posts[post["id"]] = post
    ordered = sorted(posts.values(), key=lambda p: p["published"], reverse=True)
    updated = prefix + json.dumps(ordered, ensure_ascii=False, indent=2) + ";\n"
    if updated != old:
        output.write_text(updated, encoding="utf8")
    return updated != old


if __name__ == "__main__":
    feed = subprocess.check_output(["curl", "-fsSL", "--retry", "3", "--max-time", "30", FEED])
    print("Medium snapshot updated" if sync(feed) else "Already up to date")
