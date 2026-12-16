"""Render original exam regions for the local edition; no network calls."""

import hashlib
import json
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from functools import lru_cache
from pathlib import Path

import pymupdf as fitz
from extract import c
from fingerprints import sha, verify
from PIL import Image, ImageChops

OUT = c.parent / "rendered"


@lru_cache(6)
def document(path, blind):
    doc = fitz.open(path)
    if blind:
        # Progress Check MCQs were supplied as scoring guides only. Remove green
        # option backgrounds, edges and ticks in memory, before drawing the prompt.
        for p in doc:
            for xref in p.get_contents():
                data = doc.xref_stream(xref)
                data = re.sub(
                    rb"(?:0\.902344 1 0\.902344|0\.227539 0\.568359 0\.24707) (rg|RG)\b",
                    rb"1 1 1 \1",
                    data,
                )
                doc.update_stream(xref, data)
    return doc


def render(job):
    path, blind, book, region, dest, offset = job
    num, top, bottom, *edges = region
    file = OUT / dest
    cached = file.exists() and file.stat().st_size
    if cached and offset is not None:
        with Image.open(file) as im:
            return (dest, *im.size, offset)
    doc = document(path, blind)
    p = doc[num - 1]
    scale = 2.5 if book else 2.25
    left, right = (
        (
            66,
            max(
                [549]
                + [
                    min(587, round(im["bbox"][2]) + 4)
                    for im in p.get_image_info()
                    if im["bbox"][1] < bottom and im["bbox"][3] > top
                ]
            ),
        )
        if book
        else (31, 581)
    )
    rect = fitz.Rect(*(edges[:1] or [left]), top, *(edges[1:] or [right]), bottom)
    pix = p.get_pixmap(matrix=fitz.Matrix(scale, scale), clip=rect, alpha=False)
    im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    if edges and edges[0] >= left and edges[1] <= right:
        pad = Image.new("RGB", (int((right - left) * scale), im.height), "white")
        pad.paste(im, (int((edges[0] - left) * scale), 0))
        im = pad
    diff = ImageChops.invert(im.convert("L")).point(lambda v: 255 if v > 45 else 0)
    if not (bbox := diff.getbbox()):
        return None
    x, y, r, b = bbox
    if b - y <= 4 and r - x > 0.8 * im.width:
        return None
    if blind:
        # Reject any remaining reveal-colour cue, including a split choice on a new page.
        g = im.getchannel(1)
        red = im.getchannel(0)
        blue = im.getchannel(2)
        if ImageChops.subtract(g, ImageChops.lighter(red, blue)).getextrema()[1] > 16:
            raise ValueError((path, num, top, bottom, "non-neutral green"))
    offset = pix.y + max(0, y - 6)
    im = im.crop((0, max(0, y - 6), im.width, min(im.height, b + 6)))
    if not cached:
        tmp = file.with_suffix(".part")
        im.save(tmp, format="WEBP", lossless=True, method=2)
        tmp.replace(file)
    return (dest, *im.size, offset)


def part_positions(row, side, images, dims):
    # Store a page-region index and relative height. This stays correct when the
    # user resizes the window, changes the language, zooms, or opens the ZIP.
    from catalog import meta

    layout = meta(Path(row["file" if side == "q" else "guide"]))
    scale = 2.5 if row["src"] == "wb" else 2.25
    pos = {}
    i = 0
    for (page, top, bottom, *_), dest in zip(row[side], images):
        if dest not in dims:
            continue
        _, height, offset = dims[dest]
        for x, y, _, b, s, bold in layout[page - 1][0]:
            if not top <= (b + y) / 2 < bottom:
                continue
            if x > 112 and not (side == "a" and row["id"] in ("WFE-10", "WFE-13")):
                continue
            if side == "a" and row["src"] != "wb" and (x > 55 or not bold):
                continue
            if row["id"] == "F2A-24" and side == "q" and re.fullmatch(r"[1-6]\.", s):
                s = "Part " + chr(96 + int(s[0]))
            if row["id"] == "WFD-6" and side == "a" and s.startswith("c/d."):
                s = "Part C"
            m = re.match(r"^(?:Part\s+\(?([A-Ia-i])\)?(?:i{1,3})?\b|\(?([a-iA-I])[.)](?:\s|$))", s)
            if not m:
                continue
            label = (m[1] or m[2]).lower()
            if label != "a" and not pos:
                continue
            if label == "i" and "h" not in pos:
                continue
            pos.setdefault(label, [i, round(max(0, min(1, (y * scale - offset) / height)), 4)])
        i += 1
    if row["id"] == "WFD-6" and side == "a" and "c" in pos:
        pos["d"] = pos["c"]
    if row["id"] == "F2A-24":
        pos = {str(ord(ch) - 96): v for ch, v in pos.items()}
    return pos


def generate(rows, src):
    documents = verify(c / "layout-hashes.json", rows)
    jobs = {}
    keys = {}
    cache = c / (src + "-offsets.json")
    offsets = json.loads(cache.read_text()) if cache.exists() else {}
    for row in rows:
        for side in ("q", "a"):
            images = []
            if side == "a" and not row["reason"]:
                continue
            for region in row[side]:
                args = (
                    row["file" if side == "q" else "guide"],
                    side == "q" and row["src"] == "pc" and row["kind"] == "MCQ",
                    row["src"] == "wb",
                    region,
                )
                digest = hashlib.sha256(
                    ("page-region-v5" + sha(args[0]) + str(args[1:])).encode()
                ).hexdigest()
                dest = "slices/" + digest[:18] + ".webp"
                jobs[dest] = (*args, dest, offsets.get(dest, 0 if row["kind"] == "MCQ" else None))
                images.append(dest)
            keys[row["id"], side] = images
    (OUT / "slices").mkdir(parents=True, exist_ok=True)
    with ProcessPoolExecutor(max_workers=5) as pool:
        dims = {x[0]: x[1:] for x in pool.map(render, jobs.values(), chunksize=10) if x}
    for r in rows:
        for side in ["q", "a"]:
            images = keys.get((r["id"], side), [])
            r[side + "img"] = [[d[7:-5], *dims[d][:2]] for d in images if d in dims]
            if r["kind"] == "FRQ":
                r[side + "pos"] = part_positions(r, side, images, dims)
            if not r[side + "img"] and (side == "q" or r["reason"]):
                raise ValueError(("empty", r["id"], side))
    print(src, len(rows), len(dims))
    cache.write_text(json.dumps({d: v[2] for d, v in dims.items() if v[2]}))
    meta = c / (src + "-render.json")
    tmp = meta.with_suffix(".tmp")
    tmp.write_text(json.dumps(rows, ensure_ascii=False))
    tmp.replace(meta)
    (c / (src + "-hashes.json")).write_text(json.dumps(documents, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    for src in sys.argv[1:]:
        if src == "cb":
            from catalog import cb_rows

            rows = list(cb_rows())
        elif src == "wb":
            from workbook import wb_rows

            rows = list(wb_rows())
        else:
            raise ValueError(f"Unknown source: {src}")
        generate(rows, src)
