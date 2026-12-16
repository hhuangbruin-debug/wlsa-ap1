"""Book 1. Page indices below are physical PDF page numbers, not printed folios."""

import re
from functools import lru_cache

import numpy as np
import pymupdf as fitz
from catalog import meta
from extract import wb

W = meta(wb)
doc = fitz.open(wb)


@lru_cache(None)
def whites(p):
    pix = doc[p - 1].get_pixmap(matrix=fitz.Matrix(2, 2), colorspace=fitz.csGRAY)
    y = np.any(
        np.frombuffer(pix.samples, dtype=np.uint8).reshape(-1, pix.width)[:, 132:1100] < 207, axis=1
    )
    x = np.diff(np.r_[True, y, True].astype(int))
    return [(s / 2, e / 2) for s, e in zip(np.where(x < 0)[0], np.where(x > 0)[0]) if e - s >= 3]


def gap(p, target):
    a, b = min(whites(p), key=lambda v: max(v[0] - target, target - v[1], 0))
    return float(max(a + 0.6, min(b - 0.6, target)))


def before(p, y, prev):
    # Figures are often printed immediately above an item number.
    imgs = [
        (x, z, r, b)
        for x, z, r, b in W[p - 1][1]
        if z >= prev + 10 and z < y - 4 and b >= y - 38 and b <= y + 8 and r - x > 39 and b - z > 14
    ]
    if imgs:
        y = min(x[1] for x in imgs)
    return gap(p, y - 4)


def bounds(p, y, prev, override=None):
    if override is not None:
        return gap(p, override)
    if prev is None:
        return 63
    return before(p, y, prev)


def clip(p, y, e=745, *edges):
    return [p, round(y, 2), round(e, 2), *edges]


def text(rects):
    return " ".join(
        s
        for p, top, bt, *edge in rects
        for x, y, r, b, s, _ in W[p - 1][0]
        if top < (b + y) / 2 < bt and (not edge or edge[0] <= x < edge[1])
    )


mc = [
    ("K", 8, 22, 30, 33),
    ("D", 41, 51, 82, 84),
    ("C", 52, 57, 85, 86),
    ("T", 101, 105, 110, 112),
    ("E", 117, 122, 152, 154),
    ("P", 178, 184, 205, 207),
    ("G", 270, 275, 282, 284),
    ("S", 290, 294, 305, 306),
]
fix = {
    (101, 312): 309,
    (65, 424): 402,
    (14, 351): 345,
    (14, 504): 497,
    (20, 289): 205,
    (270, 491): 444,
    (272, 327): 326,
    (16, 286): 281,
    (119, 602): 594,
    (23, 453): 443,
    (183, 602): 594,
    (9, 264): 252,
    (12, 626): 619,
    (13, 323): 317,
    (15, 331): 322,
    (16, 395): 390,
    (19, 539): 530,
    (22, 270): 263,
    (22, 385): 379,
    (41, 407): 400,
    (47, 586): 512,
    (48, 567): 560,
    (54, 239): 233,
    (55, 471): 466,
    (101, 414): 409,
    (102, 315): 302,
    (103, 446): 326,
    (104, 458): 453,
    (105, 82): 68,
    (105, 198): 197,
    (117, 543): 537,
    (118, 230): 224,
    (118, 544): 534,
    (119, 381): 370,
    (121, 170): 164,
    (121, 381): 365,
    (178, 564): 558,
    (183, 271): 253,
    (224, 455): 449,
    (273, 266): 260,
    (293, 494): 484,
    (293, 599): 594,
}


def wb_mc():
    for chapter, lo, hi, alo, ahi in mc:
        answers = {}
        sec = 0
        for p in range(alo, ahi + 1):
            spans = W[p - 1][0]
            lines = sorted(
                (y, s)
                for x, y, r, b, s, _ in spans
                if x < 95 and (re.fullmatch(r"\d+\.", s) or s.startswith("SECTION"))
            )
            keys = sorted(
                (y, s)
                for x, y, r, b, s, _ in spans
                if x > 501 and re.fullmatch(r"[A-E][, /A-E]*", s)
            )
            for ix, (y, s) in enumerate(lines):
                if "SECTION" in s:
                    sec += 1
                    continue
                ky, k = keys.pop(0)
                assert abs(ky - y) < 15
                end = gap(p, lines[ix + 1][0] - 3) if ix + 1 < len(lines) else 744
                begin = gap(p, y - 3)
                if p == 306 and s == "20.":
                    begin = 312.5
                if p == 306 and s == "19.":
                    end = 312.5
                answers[sec, int(s[:-1])] = (k, clip(p, begin, end))
            assert not keys
        sec = 0
        ctx = []
        last = -1
        for p in range(lo, hi + 1):
            spans = W[p - 1][0]
            items = []
            for x, y, r, b, s, _ in spans:
                if (
                    x > 85
                    and not s.startswith("Questions")
                    and not (p == 47 and s.startswith("32."))
                ):
                    continue
                if s.startswith("SECTION"):
                    items.append((y, "sec", 0))
                    continue
                grp = re.match(r"Questions\s*(\d+)\s*[–-]\s*(\d+)", s)
                if grp:
                    # The next page asks one more question about the marble in the same graph.
                    last_question = 58 if p == 18 and grp[1] == "56" else int(grp[2])
                    items.append((y, "group", last_question))
                    continue
                if m := re.match(r"^(\d{1,2})\.", s):
                    n = int(m[1])
                    items.append((y, "q", n))
            items.sort()
            cuts = [
                bounds(p, y, items[i - 1][0] if i else None, fix.get((p, round(y))))
                for i, (y, ty, n) in enumerate(items)
            ] + [745]
            for i, (y, ty, n) in enumerate(items):
                if i and items[i - 1][1] == "group":
                    cuts[i] = gap(p, y - 3)
                    ctx[0][2] = cuts[i]
                if p == 119 and n == 18 and ty == "q":
                    cuts[i] = 181
                    ctx[0][2] = 181
                if ty == "sec":
                    sec += 1
                    ctx = []
                    last = -1
                    continue
                region = clip(p, cuts[i], cuts[i + 1])
                if ty == "group":
                    ctx = [region]
                    last = n
                    continue
                if n > last:
                    ctx = []
                key, a = answers.pop((sec, n))
                assert "/" not in key, (chapter, n, key)
                sub = chapter
                ident = "W" + sub + "-" + str(n)
                q = ctx + [region]
                if ident == "WT-7":
                    q = [clip(102, region[1], 306), clip(102, 306, 337, 348, 549)]
                if ident == "WT-8":
                    q = [clip(102, 308, 342, 66, 348), clip(102, 342, region[2])]
                if ident == "WK-33":
                    q = q + [clip(15, 63, 134)]
                if ident == "WK-34":
                    q = [clip(15, 134, region[2])]
                if ident == "WK-40":
                    q = [clip(15, region[1], 621)]
                if ident == "WK-41":
                    q = [clip(15, 621)] + q
                if ident == "WD-32":
                    q = [clip(47, region[1], 511), clip(47, 511, 540, 66, 326)]
                if ident == "WD-33":
                    q = [clip(47, 512, 582, 242, 549), clip(47, 582, region[2])]
                if ident == "WE-18":
                    q = [clip(119, 111, 239)]
                if ident == "WE-19":
                    q = [
                        clip(119, 111, 181, 66, 360),
                        clip(119, 125, 219, 383, 549),
                        clip(119, 239, 274),
                    ]
                if ident == "WD-38":
                    q = [clip(48, 560, region[2])]

                body = text(q[1:] if ctx else q)
                full = text(q)
                # These three prompts retain four distinct labels with a gap. The key
                # in the original guide still refers to the actual printed letter.
                letters = {"WK-51": "ABCDE", "WK-5": "ABCE", "WK-26": "BCDE", "WD-8": "ABDE"}.get(
                    ident, "ABCD"
                )
                # Three pages repeat an option letter. Keep the prompt and context image,
                # then typeset all four choices, in order, with A-D labels on the site.
                cuts_for_choices = {"WK-45": 651.6, "WE-3": 261.4, "WG-18": 281.2}
                if ident in cuts_for_choices:
                    old_labels = "".join(re.findall(r"\(([A-D])\)", full))
                    assert old_labels == ("ABDD" if ident == "WE-3" else "ABCC")
                    page, top, *_ = q[-1]
                    q[-1] = clip(page, top, gap(page, cuts_for_choices[ident]))
                yield dict(
                    id=ident,
                    code="W" + sub,
                    n=n,
                    kind="MCQ",
                    src="wb",
                    file=str(wb),
                    guide=str(wb),
                    q=q,
                    a=[a],
                    context=text(ctx),
                    group=sub + str(last) if ctx else "",
                    stem=body.split("(A)")[0],
                    full=full,
                    key=key.replace(",", ""),
                    choices=letters,
                    reason=True,
                )
        assert not set(answers) - {(1, 46)}, (chapter, answers)


def frq_marks(start, end):
    result = []
    for p in range(start, end + 1):
        marks = sorted(
            (y, s[:16])
            for x, y, r, b, s, _ in W[p - 1][0]
            if x < 93 and re.match(r"^[*B (]*(?:19|20)\d\d\s*[Bb]", s)
        )
        for j, (y, label) in enumerate(marks):
            result.append(
                (p, y, label, bounds(p, y, marks[j - 1][0] if j else None, fix.get((p, round(y)))))
            )
    return result


def frq_regions(parts, end, answer=False, last=744):
    out = []
    for j, (p, y, label, top) in enumerate(parts):
        if answer and j and p == parts[j - 1][0]:
            top = gap(p, y - 3)
        p2, y2, _, bottom = (parts + [(end, last, "", last)])[j + 1]
        if answer and j < len(parts) - 1 and p == p2:
            bottom = gap(p, y2 - 3)
        out.append(
            [clip(p, top, bottom if p == p2 else 744)]
            + [clip(i, 63) for i in range(p + 1, p2)]
            + ([clip(p2, 63, bottom)] if p2 != p and bottom > 64 else [])
        )
    return out


def wb_fr():
    for code, start, end, ans, stop, last in [
        ("K", 23, 29, 34, 38, 744),
        ("D", 58, 65, 87, 90, 744),
        ("L", 71, 73, 93, 94, 744),
        ("C", 75, 79, 95, 97, 744),
        ("H", 81, 81, 98, 98, 744),
        ("T", 106, 106, 113, 113, 255),
        ("E", 123, 140, 155, 168, 744),
        ("P", 185, 196, 208, 213, 744),
        ("S", 295, 299, 307, 310, 744),
    ]:
        ps = frq_marks(start, end)
        gs = frq_marks(ans, stop)
        if code == "K":
            ps = [r for r in ps if r[0] != 27]
            gs = [r for r in gs if not r[2].startswith("2002")]
        if code == "H":
            gs = [r for r in gs if "1998B6" in r[2]]
        if code == "L":
            # first response starts after a section from Mechanics C
            gs[0] = (*gs[0][:3], gap(gs[0][0], gs[0][1] - 4))
        assert len(ps) == len(gs), (code, len(ps), len(gs))
        for j, (q, a) in enumerate(zip(frq_regions(ps, end), frq_regions(gs, stop, True, last))):
            label = ps[j][2].split(".")[0].split(" (")[0].strip("* ").replace(" ", "")
            if code == "L" and j == len(ps) - 1:
                q.append(clip(74, 63))
            if code == "H":
                a = [clip(98, 420)]
            if code == "P" and j == 17:
                q = [clip(196, 63, 345)]
            if code == "K" and j == 4:
                q = [clip(26, 63)]
                a = [clip(36, a[0][1]), clip(37, 63, 326)]
            if code == "S" and j == 3:
                q[0].extend([66, 560])
            if code == "S" and j == 6:
                q = [clip(299, 63, 488)]
                a = [clip(310, 63, 425)]
            label = re.match(r"B?\d{4}[Bb]b?\d[Bb]?", label)[0]
            yield response(code, j + 1, label, q, a)

    # Preserve existing IDs for all dated entries. The simplified rocket
    # on p. 27 and shorter spring exercise on p. 151 are audit-only aliases.
    for code, n, label, q, a in [
        ("K", 8, "2002B1 (modified)", clip(27, 63, 382), clip(37, 331, 431)),
        ("T", 2, "Supplemental", clip(109, 63), clip(114, 267)),
        ("E", 28, "Supplemental", clip(151, 63), clip(175, 63)),
        ("S", 8, "Supplemental", clip(304, 63), clip(315, 63)),
    ]:
        assert label in text([q]) and label.split()[0] in text([a])
        yield response(code, n, label, [q], [a])


def response(code, number, label, q, a):
    raw = text(q)
    return dict(
        id="WF" + code + "-" + str(number),
        code="WF" + code,
        n=number,
        kind="FRQ",
        src="wb",
        file=str(wb),
        guide=str(wb),
        q=q,
        a=a,
        context="",
        group="",
        stem=raw,
        full=raw,
        key="",
        choices="",
        reason=True,
        label=label,
    )


def wb_rows():
    yield from wb_mc()
    yield from wb_fr()
