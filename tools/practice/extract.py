"""Read only the Physics 1 booklets and applicable workbook page ranges."""

import json
from pathlib import Path

import pymupdf as fitz
from fingerprints import sha

cb = Path("AP physics 1 CB官方题目")
wb = Path(".local-physics/source/workbook1.pdf")
c = Path(".local-physics/check")


def analyze(f):
    d = fitz.open(f)
    # Booklet names alone are ambiguous. A few Progress Checks are Mechanics C.
    if f != wb and "AP PHYSICS 1" not in d[0].get_text().splitlines():
        return [[[], [], [], []]]
    out = []
    for p in d:
        if f == wb and (222 <= p.number + 1 <= 269 or p.number + 1 >= 311 and p.number + 1 != 315):
            # Preserve the original page indices without extracting these chapters.
            out.append(([], [], [], []))
            continue
        words = [
            (
                round(s["bbox"][0], 1),
                round(s["bbox"][1], 1),
                round(s["bbox"][2], 1),
                round(s["bbox"][3], 1),
                s["text"].strip(),
                int("Bold" in s["font"]),
            )
            for b in p.get_text("dict", flags=0)["blocks"]
            for line in b.get("lines", [])
            for s in line["spans"]
            if s["text"].strip()
        ]
        images = [list(map(int, z["bbox"])) for z in p.get_image_info()]
        green = (
            [
                list(a["rect"])
                for a in p.get_drawings()
                if a["fill"]
                and len(a["fill"]) == 3
                and a["fill"][1] == 1
                and 0.89 < a["fill"][0] < 0.91
                and a["rect"][0] < 82
            ]
            if "SG_" in f.name and "MCQ" in f.name
            else []
        )
        rules = (
            [
                round(a["rect"].y0, 1)
                for a in p.get_drawings()
                if a["rect"].width > 529 and a["rect"].height < 3 and 71 < a["rect"].y0 < 757.7
            ]
            if f != wb
            else []
        )
        out.append((words, images, green, rules))
    return out


if __name__ == "__main__":
    c.mkdir(parents=True, exist_ok=True)
    import concurrent.futures

    files = [wb, *sorted(cb.glob("*/*.pdf"))]
    assert len({f.stem for f in files}) == len(files)
    hashes = {}
    with concurrent.futures.ProcessPoolExecutor(5) as pool:
        for f, meta in zip(files, pool.map(analyze, files)):
            target = c / (f.stem + ".layout")
            tmp = target.with_suffix(".tmp")
            tmp.write_text(json.dumps(meta, ensure_ascii=False))
            tmp.replace(target)
            if meta[0][0]:
                hashes[str(f)] = sha(str(f))
    (c / "layout-hashes.json").write_text(json.dumps(hashes, ensure_ascii=False, indent=2))
    print(
        len(hashes) - 1,
        "Physics 1 booklets and one workbook indexed.",
        len(files) - len(hashes),
        "other course booklets excluded.",
    )
