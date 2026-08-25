#!/usr/bin/env python3

from __future__ import annotations

import concurrent.futures as futures
import io
import json
import re
import ssl
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parents[1]
ATLAS = ROOT / "src" / "data" / "companiesAtlas.js"
OUT_ROOT = ROOT / "public" / "company-logos"
UA = "Mozilla/5.0 (DragAura logo downloader)"
CTX = ssl._create_unverified_context()


def http_get_json(url: str) -> dict:
    delay = 1
    for attempt in range(6):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60, context=CTX) as res:
                return json.load(res)
        except urllib.error.HTTPError as exc:
            if exc.code == 429 and attempt < 5:
                time.sleep(delay)
                delay = min(delay * 2, 16)
                continue
            raise
        finally:
            time.sleep(0.25)


def http_get_bytes(url: str) -> bytes:
    delay = 1
    for attempt in range(6):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60, context=CTX) as res:
                return res.read()
        except urllib.error.HTTPError as exc:
            if exc.code == 429 and attempt < 5:
                time.sleep(delay)
                delay = min(delay * 2, 16)
                continue
            raise
        finally:
            time.sleep(0.25)


def slugify(value: str) -> str:
    value = unicodedata.normalize("NFKD", value)
    value = "".join(ch for ch in value if not unicodedata.combining(ch))
    value = value.replace("&", " and ")
    value = re.sub(r"[^a-zA-Z0-9]+", "-", value)
    return value.strip("-").lower()


def initials_from_name(name: str) -> str:
    cleaned = re.sub(r"\([^)]*\)", " ", name)
    parts = [p for p in re.split(r"\s+", cleaned) if p]
    letters = [part[0] for part in parts[:2] if part[0].isalnum()]
    initials = "".join(letters).upper()
    return initials or "DR"


def parse_companies():
    text = ATLAS.read_text(encoding="utf-8")
    companies = []
    current_country = {"slug": None, "name": None}
    awaiting_country_name = False
    pending_rank = None

    for raw_line in text.splitlines():
        line = raw_line.strip()
        if not line:
            continue

        if line.startswith('"cca2":'):
            current_country = {"slug": None, "name": None}
            awaiting_country_name = True
            continue

        if awaiting_country_name and line.startswith('"name":') and current_country["name"] is None:
            m = re.match(r'"name": "([^"]+)",', line)
            if m:
                current_country["name"] = m.group(1)
            continue

        if awaiting_country_name and line.startswith('"slug":') and current_country["slug"] is None:
            m = re.match(r'"slug": "([^"]+)",', line)
            if m:
                current_country["slug"] = m.group(1)
                awaiting_country_name = False
            continue

        if line.startswith('"rank":'):
            m = re.match(r'"rank": (\d+),', line)
            if m:
                pending_rank = int(m.group(1))
            continue

        if pending_rank is not None:
            m = re.match(r'"name": "([^"]+)",', line)
            if m and current_country["slug"]:
                companies.append(
                    {
                        "country_slug": current_country["slug"],
                        "country_name": current_country["name"] or current_country["slug"],
                        "rank": pending_rank,
                        "name": m.group(1),
                    }
                )
                pending_rank = None
            continue

        if line == '},' and current_country["slug"] and current_country["name"]:
            # Let the next country overwrite the context when its slug appears.
            continue

    return companies


def wiki_search_title(query: str) -> str | None:
    params = urllib.parse.urlencode(
        {
            "action": "query",
            "list": "search",
            "srsearch": query,
            "format": "json",
            "srlimit": 1,
        }
    )
    data = http_get_json(f"https://en.wikipedia.org/w/api.php?{params}")
    search = data.get("query", {}).get("search", [])
    if not search:
        return None
    return search[0].get("title")


def wiki_thumbnail_url(title: str) -> str | None:
    params = urllib.parse.urlencode(
        {
            "action": "query",
            "prop": "pageimages",
            "redirects": 1,
            "pithumbsize": 1024,
            "titles": title,
            "format": "json",
        }
    )
    data = http_get_json(f"https://en.wikipedia.org/w/api.php?{params}")
    pages = data.get("query", {}).get("pages", {})
    for page in pages.values():
        thumb = page.get("thumbnail", {})
        if thumb.get("source"):
            return thumb["source"]
    return None


def find_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Supplemental/Helvetica Neue Bold.ttf",
        "/System/Library/Fonts/Supplemental/Helvetica.ttc",
    ]
    for path in candidates:
        if Path(path).exists():
            try:
                return ImageFont.truetype(path, size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def build_fallback_logo(name: str, destination: Path):
    initials = initials_from_name(name)
    hue = sum(ord(ch) for ch in name) % 360
    img = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    color = tuple(int(c * 255) for c in ImageColor_from_hsl(hue, 0.66, 0.34))
    draw.rounded_rectangle((48, 48, 464, 464), radius=104, fill=color + (52,))
    font = find_font(164)
    bbox = draw.textbbox((0, 0), initials, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
    draw.text(
        ((512 - text_w) / 2, (512 - text_h) / 2 - 18),
        initials,
        fill=(245, 245, 245, 255),
        font=font,
    )
    destination.parent.mkdir(parents=True, exist_ok=True)
    img.save(destination, format="WEBP", lossless=True, quality=95, method=6)


def ImageColor_from_hsl(h: float, s: float, l: float) -> tuple[float, float, float]:
    # tiny inline HSL conversion keeps the script dependency-free.
    c = (1 - abs(2 * l - 1)) * s
    x = c * (1 - abs((h / 60) % 2 - 1))
    m = l - c / 2
    if h < 60:
        r1, g1, b1 = c, x, 0
    elif h < 120:
        r1, g1, b1 = x, c, 0
    elif h < 180:
        r1, g1, b1 = 0, c, x
    elif h < 240:
        r1, g1, b1 = 0, x, c
    elif h < 300:
        r1, g1, b1 = x, 0, c
    else:
        r1, g1, b1 = c, 0, x
    return (r1 + m, g1 + m, b1 + m)


def save_logo_from_url(url: str, destination: Path, title: str):
    raw = http_get_bytes(url)
    source = Image.open(io.BytesIO(raw)).convert("RGBA")
    canvas = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    fitted = ImageOps.contain(source, (400, 400), method=Image.Resampling.LANCZOS)
    x = (512 - fitted.width) // 2
    y = (512 - fitted.height) // 2
    canvas.alpha_composite(fitted, (x, y))
    destination.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(destination, format="WEBP", lossless=True, quality=95, method=6)


def pick_logo(company: dict) -> tuple[bool, str | None]:
    queries = [
        f'"{company["name"]}" {company["country_name"]}',
        f'{company["name"]} {company["country_name"]} logo',
        company["name"],
    ]
    for query in queries:
        title = wiki_search_title(query)
        if not title:
            continue
        thumb = wiki_thumbnail_url(title)
        if thumb:
            return True, thumb
    return False, None


def process_company(company: dict):
    destination = OUT_ROOT / company["country_slug"] / f'{company["rank"]:02d}-{slugify(company["name"])}.webp'
    if destination.exists():
        return ("exists", company, str(destination))

    ok, url = pick_logo(company)
    try:
        if ok and url:
            save_logo_from_url(url, destination, company["name"])
            return ("downloaded", company, str(destination))
    except Exception:
        pass

    build_fallback_logo(company["name"], destination)
    return ("fallback", company, str(destination))


def main():
    companies = parse_companies()
    OUT_ROOT.mkdir(parents=True, exist_ok=True)

    counts = {"downloaded": 0, "fallback": 0, "exists": 0}
    with futures.ThreadPoolExecutor(max_workers=1) as pool:
        jobs = [pool.submit(process_company, company) for company in companies]
        for idx, job in enumerate(futures.as_completed(jobs), start=1):
            status, company, path = job.result()
            counts[status] += 1
            print(f"[{idx:03d}/{len(companies)}] {status:10s} {company['country_slug']:<12s} {company['rank']:>2d} {company['name']} -> {path}")

    print(json.dumps(counts, indent=2))


if __name__ == "__main__":
    main()
