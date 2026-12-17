"""Mirror only released, publicly readable Hub assets as transport JSON."""
import base64
import json
import re
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen

HUB = "https://elevate-authority-dashboard.lovable.app/api/live-editorial/"
ROOT = Path("distribution")

def fetch(channel, file):
    with urlopen(Request(HUB + channel + "/" + file, headers={"User-Agent": "ElevateEditorial/1.0"}), timeout=30) as reply:
        return reply.read()

def save(channel, file, data):
    dest = ROOT / channel / (file + ".json")
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps({"body": base64.b64encode(data).decode()}, separators=(",", ":")))

def sync(channel):
    manifest = fetch(channel, "manifest.json")
    previous = ROOT / channel / "manifest.json.json"
    if previous.is_file() and base64.b64decode(json.loads(previous.read_text())["body"]) == manifest:
        return
    for item in json.loads(manifest):
        path = item["path"]
        prefix = "/blog/" if channel == "blog" else "/"
        if not re.fullmatch(prefix + r"[a-z0-9][a-z0-9-]{0,119}/", path):
            raise ValueError("Invalid public article path")
        html = fetch(channel, path[1:] + "index.html")
        for media in set(re.findall(re.escape(path) + r"(media/(?:cover|figure-[12])\.(?:jpg|png|webp))", html.decode())):
            save(channel, path[1:] + media, fetch(channel, path[1:] + media))
        save(channel, path[1:] + "index.md", fetch(channel, path[1:] + "index.md"))
        save(channel, path[1:] + "index.html", html)
    save(channel, "manifest.json", manifest)

with ThreadPoolExecutor(3) as pool:
    list(pool.map(sync, ("adnews", "blog", "research-index")))
