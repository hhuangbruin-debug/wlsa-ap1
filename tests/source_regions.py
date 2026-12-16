"""Check all active question/guide images and their links to the private source index."""

import collections
import csv
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools/practice"))
from assemble import CHECK, OUT, read_tags  # noqa: E402
from catalog import meta  # noqa: E402
from extract import wb  # noqa: E402


def inspect(entry):
    key, (w, h, side, src, who) = entry
    with Image.open(OUT / "slices" / (key + ".webp")) as im:
        im.load()
        assert im.format == "WEBP" and im.size == (w, h), (key, who)
        gray = im.convert("L")
        lo, hi = gray.getextrema()
        assert lo < 204 and hi > 241, (key, who, lo, hi)
        if src == "pc" and side == "q":
            r, g, b = im.convert("RGB").split()
            assert ImageChops.subtract(g, ImageChops.lighter(r, b)).getextrema()[1] <= 16, who
        edges = [
            gray.crop(box).getextrema()[0]
            for box in ((0, 0, w, 1), (0, h - 1, w, h), (0, 0, 1, h), (w - 1, 0, w, h))
        ]
        return (who, key, side, edges, h)


def check():
    catalog = {
        r["id"]: r
        for src in ("cb", "wb")
        for r in json.loads((CHECK / (src + "-render.json")).read_text())
    }
    bank = json.loads((OUT / "bank.json").read_text())
    tags = read_tags()
    index = {q["id"]: q for q in bank}
    assert len(index) == len(bank)
    with (CHECK.parent / "catalog.csv").open(encoding="utf-8-sig") as handle:
        sources = list(csv.DictReader(handle))
    keys = [x for row in sources for x in [row["ID"], *row["Reprints"].split()]]
    assert collections.Counter(keys) == collections.Counter([i for i in catalog if tags[i] != "X"])
    assert set(index) == {row["ID"] for row in sources}
    assert not set(index).intersection(k for k, v in tags.items() if v == "X")
    active = {}
    for q in bank:
        ident = q["id"]
        r = catalog[ident]
        assert (q["kind"], q["choices"], q["key"]) == (r["kind"], r["choices"], r["key"])
        assert q["q"] == r["qimg"] and q["a"] == r["aimg"] and q["q"]
        assert q["page"] == r["q"][0][0] and q["answerPage"] == r["a"][0][0]
        assert q["questionPdf"] == Path(r["file"]).name
        assert q["guidePdf"] == Path(r["guide"]).name
        assert q["a"] or q["kind"] == "MCQ" and q["src"] == "cb"
        if q["src"] == "wb":
            assert Path(r["file"]) == wb and Path(r["guide"]) == wb
            assert all(8 <= a[0] <= 304 and not 222 <= a[0] < 270 for a in r["q"])
            assert all(
                (a[0] <= 310 and not 222 <= a[0] < 270) or (ident == "WFS-8" and a[0] == 315)
                for a in r["a"]
            )
            if q["kind"] == "FRQ":
                if q["label"] == "Supplemental":
                    assert (q["page"], q["answerPage"]) == {
                        "WFT-2": (109, 114),
                        "WFS-8": (304, 315),
                    }[ident]
                else:
                    assert re.fullmatch(r"B?\d{4}[Bb]b?\d[Bb]?", q["label"]), ident
            else:
                page, top, bottom, *_ = r["a"][0]
                printed = [
                    s
                    for x, y, _, b, s, _ in meta(wb)[page - 1][0]
                    if x > 501 and top < (b + y) / 2 < bottom and re.fullmatch(r"[A-E][, /A-E]*", s)
                ]
                assert printed == [",".join(q["key"])], (ident, printed, q["key"])
        else:
            for source in [r["file"], r["guide"]]:
                header = meta(Path(source))[0][0]
                assert any(z[4] == "AP PHYSICS 1" for z in header), source
            assert not re.search(r"(?:Scoring Guide|Answer [A-E]\b)", r["full"]), ident
            if q["kind"] == "MCQ":
                assert len(q["key"]) == 1 + ("select two" in r["full"].lower())
                assert q["key"] and set(q["key"]) <= set(q["choices"])
        for side in ["q", "a"]:
            for h, w, y in q[side]:
                assert re.fullmatch("[a-f0-9]{18}", h)
                prev = active.setdefault(h, (w, y, side, q["src"], ident))
                assert prev[:3] == (w, y, side), (ident, prev)
    assert {p.stem for p in (OUT / "slices").glob("*.webp")} == set(active)
    assert all(k in index for k in ["WFT-2", "WFS-8", "WFP-14"])
    assert "WFK-8" not in index and "WFE-28" not in index
    assert index["WK-58"]["q"][0] == index["WK-56"]["q"][0]
    assert index["WK-58"]["group"] == index["WK-57"]["group"]
    assert len(index["WK-58"]["q"]) == 2
    for first, second in [("M51-19", "M51-20"), ("M73-44", "M73-45")]:
        assert index[first]["group"] != index[second]["group"]
        assert len(index[second]["q"]) > 1 and index[second]["q"][0] not in index[first]["q"]
    assert index["M73-45"]["q"][0] == index["M73-46"]["q"][0]
    assert index["M24-15"]["group"] == index["M27-20"]["group"] == "incline-table"
    for r in index.values():
        assert "original.png" not in catalog[r["id"]]["full"]
    with ThreadPoolExecutor(max_workers=4) as pool:
        stats = list(pool.map(inspect, active.items()))
    edges = [e for e in stats if min(e[3]) < 174 or e[4] < 26]
    # The coloured answer-box bar starts on its first row. Three split workbook
    # figures are joined with zero gap. Inspect any NEW text near a cut.
    checked_bottom = {"F1-9", "F2A-8", "F3-25", "F4-5", "F4-36", "F6-6", "F7-10"}
    for who, key, side, (top, bottom, left, right), height in edges:
        if side == "q":
            assert who in {"WT-7", "WT-8", "WD-32"}, (who, key)
        else:
            assert top >= 174 or (index[who]["kind"] == "MCQ" and top == 75), (who, top)
            assert bottom >= 174 or who in checked_bottom, (who, bottom)
            assert right >= 174 or who in {"M13-71", "M24-45", "M43-57"}, (who, right)
        assert left >= 174 and height >= 26, (who, height)
    (CHECK / "edge-check.json").write_text(json.dumps(edges))
    print(
        "PASS",
        len(bank),
        "active questions and",
        len(stats),
        "decoded source regions.",
        "No unreviewed edge flags.",
    )


if __name__ == "__main__":
    check()
