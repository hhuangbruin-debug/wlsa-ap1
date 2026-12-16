"""Index the local booklets by page geometry. Never publish the source PDFs."""

import json
import re
from bisect import bisect_right
from functools import lru_cache

from extract import c, cb
from rapidfuzz.fuzz import ratio


@lru_cache(None)
def meta(f):
    return json.loads((c / (f.stem + ".layout")).read_text())


def marks(m):
    return [
        (
            i,
            min(
                [s[1] - 6]
                + [box[1] - 2 for box in m[i][1] if box[1] < s[1] - 6 < box[3]]
                + [
                    y - 4
                    for x, y, r, b, t, f in a
                    if x >= 58 and s[1] - 12 < y < s[1] - 6 and b > s[1] - 5
                ]
            ),
            int(s[4][:-1]),
        )
        for i, (a, *_) in enumerate(m)
        for s in a
        if s[0] < 52 and 67 < s[1] < 749 and re.fullmatch(r"\d+\.", s[4])
    ]


def files():
    for f in sorted(cb.glob("Unit*/TB*")) + sorted(cb.glob("Progress*/SG*")):
        pc = "Progress" in f.name
        if not any(s[4] == "AP PHYSICS 1" for s in meta(f)[0][0]):
            continue
        if pc:
            base = f.stem.split("_")[1]
            t = next(
                (
                    t
                    for t in f.parent.glob("TB_" + base + "_*")
                    if any(s[4] == "AP PHYSICS 1" for s in meta(t)[0][0])
                ),
                None,
            )
            g = f
            code = "P" + base[4] + base[18:]
        else:
            t = f
            g = f.with_name(f.name.replace("TB_", "SG_"))
            code = (
                "M" + f.stem[6:8]
                if "MCQ" in f.name
                else "F" + f.parent.name[-1] + (f.stem[7] if "FRQ2" in f.name else "")
            )
        yield code, t, g


def spans(a, p1, p2):
    return [
        (i, x, y, r, b, s, bd)
        for i in range(max(0, p1[0]), min(p2[0] + 1, len(a)))
        for x, y, r, b, s, bd in a[i][0]
        if 71 < y < 751 and p1 <= (i, y) < p2
    ]


def flat(a):
    return " ".join(s[-2] for s in a)


def options(a):
    return [
        s
        for s in a
        if (65 < s[1] < 71 and re.fullmatch(r"\([ABCDE]\)", s[-2]))
        or (73 < s[1] < 79 and re.fullmatch("[ABCDE]", s[-2]))
    ]


def parts(a):
    nums = marks(a)
    return [
        (k, (p, y), end[:2], spans(a, (p, y), end[:2]))
        for (p, y, k), end in zip(nums, nums[1:] + [(len(a), 0, 0)])
    ]


def answers(a, row):
    opts = options(row)

    def correct(s):
        p, x, y, r, b, *_ = s
        return any(x0 <= x < x1 and y0 <= (y + b) / 2 < y1 for x0, y0, x1, y1 in a[p][2])

    return "".join(s[-2].strip("()") for s in opts if correct(s))


def splits(a):
    points = [(i, y) for i, (_, _, _, ls) in enumerate(a) for y in ls]
    mm = [(p, y) for p, y, k in marks(a)]
    result = []
    for m, pos in enumerate(points):
        j = bisect_right(mm, pos)
        end = min((points[m + 1 :] + [(len(a), 0)])[0], (mm[j:] + [(len(a), 0)])[0])
        h = spans(a, pos, end)
        ind = len([s for s in h if s[1] < 50])
        imgs = [
            im
            for i in range(pos[0], min(len(a), end[0] + 1))
            for im in a[i][1]
            if pos < (i, im[1]) < end and im[1] > 70
        ]
        result.append((j + 1, pos, "+" if ind or imgs or h else "-", flat(h)[:14]))
    return result


def intervals(a, start, end, top=72, bot=757.2):
    return [
        [
            p + 1,
            round(max(top, start[1]) if p == start[0] else top, 1),
            round(min(bot, end[1]) if p == end[0] else bot, 1),
        ]
        for p in range(start[0], min(end[0] + 1, len(a)))
        if (min(bot, end[1]) if p == end[0] else bot)
        - (max(top, start[1]) if p == start[0] else top)
        > 5
    ]


def cb_rows():
    for code, t, g in files():
        gs = meta(g)
        ts = meta(t or g)
        assert all(any(s[4] == "AP PHYSICS 1" for s in a[0][0]) for a in (gs, ts))
        tm = parts(ts)
        gm = {k: (s, e, r) for k, s, e, r in parts(gs)}
        assert list(range(1, len(tm) + 1)) == sorted(gm) == [p[0] for p in tm]
        ds = splits(ts)
        div = {k: (pos, sig) for k, pos, sig, _ in ds}
        divs = [d[1] for d in ds]
        # If a booklet page break omits a separator present in the scoring guide,
        # Do not let the next diagram become part of the previous question.
        for (book, num), page in {("M51", 20): 13, ("M73", 45): 32}.items():
            if code == book and num not in div:
                assert any(n == num and sig == "+" for n, pos, sig, _ in splits(gs))
                pos = (page - 1, 80)
                div[num] = (pos, "+")
                divs.append(pos)
        gd = [(i, j) for i, (_, _, _, ls) in enumerate(gs) for j in ls]
        ctx = []
        shared = ""
        group = ""
        for k, start, end, row in tm:
            ident = code + "-" + str(k)
            if ident in ("M43-78", "M53-49"):
                # Break above the question number, in the gap following the diagram.
                start = (start[0], {"M43-78": 224, "M53-49": 652}[ident])
            mc = "MCQ" in g.name and ident != "M41-80"
            if k in div:
                pos, sig = div[k]
                ctx = intervals(ts, (pos[0], pos[1] + 2), start) if sig == "+" else []
                shared = flat(spans(ts, pos, start)) if ctx else ""
                group = ident if ctx else ""
            # The second problem restates the entire setup with another symbol.
            if ident == "M13-6":
                ctx = []
                shared = ""
                group = ""
            if ident in ("M24-15", "M27-20"):
                # The stock printout contains markup where the coefficient table should be.
                # Retain the figure. Recover the relevant conditions from the printed text
                # between this figure and the question number, in the practice renderer.
                assert "original.png" in shared and "Kinetic" in shared
                ctx = [[start[0] + 1, 101, 250]]
                shared = ""
                group = "incline-table"
            # Omit two obsolete whole-exam headers. Keep the figure, individual
            # problem and all part labels. The booklet number stays in the UI.
            if ident in ("F2A-4", "F4-1"):
                assert "Directions:" in flat(row)
                start = (start[0], 225 if ident == "F2A-4" else 147)
            end = min([end] + [(p, y - 2) for p, y in divs if start < (p, y) < end])
            s, e, gr = gm[k]
            e = min([e] + [(p, y - 2) for p, y in gd if s < (p, y) < e])
            gr = spans(gs, s, e)
            row = spans(ts, start, end)
            if mc:
                opts = options(row)
                go = options(gr)
                if len(opts) > 5:
                    opts = opts[-4:]
                if len(go) > 5:
                    go = go[-4:]
                letters = "".join(z[-2].strip("()") for z in opts)
                key = answers(gs, gr)
                assert (
                    letters in ("ABCD", "ABCDE") and key and len(key) <= 2 and len(opts) == len(go)
                ), (ident, key, letters)
                stem = flat(row[: row.index(opts[0])])
                gst = flat(gr[: gr.index(go[0])])
                assert ratio(stem, gst) > 91 or stem == gst, (ident, stem, gst)
                hint = next(
                    (z for z in gr if z[1] < 60 and re.fullmatch("Answer [A-E]", z[-2])), None
                )
                if hint:
                    assert hint[-2][-1] in key
                    sol = (hint[0], hint[2] - 11)
                    if not t:
                        end = (hint[0], hint[2] - 17)
                else:
                    assert t
                    sol = (go[0][0], go[0][2] - 8)
            else:
                letters = key = ""
                stem = flat(row)
                hint = next(
                    (
                        z
                        for z in gr
                        if z[1] < 55
                        and z[6]
                        and z[-2]
                        .lower()
                        .startswith(("part", "point", "question", "section", "scor", "rubric"))
                    ),
                    None,
                )
                assert hint, ident
                sol = (hint[0], hint[2] - 5)
            guide = intervals(gs, sol, e, top=80 if code == "M55" else 72)
            if ident == "M41-61":
                # The second page contains only the period after the final unit.
                assert len(guide) == 2 and guide[1][0] == 55
                guide = guide[:1]
            # These scoring-guide equations overrun the usual right margin.
            for region in guide:
                if (ident, region[0]) in {
                    ("M13-71", 56),
                    ("M24-45", 34),
                    ("M27-7", 7),
                    ("M43-57", 46),
                    ("M83-33", 32),
                }:
                    region.extend([31, 612])
            yield dict(
                id=ident,
                code=code,
                n=k,
                kind="MCQ" if mc else "FRQ",
                src="pc" if code.startswith("P") else "cb",
                file=str(t or g),
                guide=str(g),
                q=ctx + intervals(ts, start, end),
                a=guide,
                context=shared,
                group=group,
                stem=stem,
                full=flat(row) if t else flat(spans(ts, start, end)),
                key=key,
                choices=letters,
                reason=bool(hint),
            )
