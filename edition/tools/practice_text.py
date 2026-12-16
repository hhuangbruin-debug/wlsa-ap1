"""Validate workbook transcriptions and compile them into offline reading blocks.

Paragraph breaks are newlines, pipe-delimited rows form a table, and a line
[[slice,x,y,width,height|alternative text]] refers to a diagram in a source
scan. Never use a scan as fallback text or infer a key from the transcription.
"""
import json
import re
from html import escape
from itertools import groupby
from pathlib import Path

FIGURE = re.compile(r"\[\[(\d+),(\d+),(\d+),(\d+),(\d+)\|([^|\[\]]+)\]\]")
EQUATION = re.compile(r"\$([^$\n]+)\$")
PART = re.compile(r"^\s*(?:\*\*)?\(([a-zA-Z])\)")
EMPHASIS = re.compile(r"(\*\*|\*)(.+?)\1")


def read_transcripts(questions, equations):
    rows = json.loads(Path("materials/practice-text.json").read_text())
    assert set(rows) == {q["id"] for q in questions}, "Workbook/transcript ID mismatch"
    for q in questions:
        name = q["id"]
        row = rows[name]
        assert row["source"] == [s[0] for s in q["q"]], f"Check revised source for {name}"
        assert list(row.get("choices", {})) == list(q["choices"]), f"Choice order for {name}"
        assert set(row) <= {"source", "context", "stem", "choices", "labelMasks"}, name
        if q["kind"] == "FRQ":
            assert "choices" not in row and "context" not in row, name
        if q.get("positions"):
            anchors = {m[1].lower() for line in row["stem"].splitlines() if (m := PART.match(line))}
            assert q["positions"].keys() <= anchors, f"Missing FRQ part in {name}"
        fields = {"stem": row["stem"], **row.get("choices", {})}
        if "context" in row:
            fields["context"] = row["context"]
        for field, value in fields.items():
            assert value.strip() and not re.search(r"[\x00-\x09\x0b-\x1f]", value), name
            if field == "stem":
                assert FIGURE.sub("", value).strip(), f"Empty stem {name}"
            for line in value.splitlines():
                match = FIGURE.fullmatch(line)
                if match:
                    i, x, y, w, h = map(int, match.groups()[:5])
                    assert i < len(q["q"]), name
                    _, width, height = q["q"][i]
                    assert x < x + w <= width and y < y + h <= height, name
                    assert match[6].strip(), name
                    continue
                assert "[[" not in line and "]]" not in line, (name, line)
                assert "$" not in EQUATION.sub("", line), (name, line)
                for tex in EQUATION.findall(line):
                    assert tex.strip() == tex and tex, (name, tex)
                    assert not re.search(r"\\(?:href|url|html|include|input|style|class|id)", tex), name
                    equations[tex] = None
    return rows


def inline_text(s, equations):
    def text(chunk):
        def emphasis(m):
            tag = "strong" if m[1] == "**" else "em"
            return f"<{tag}>{m[2]}</{tag}>"
        return EMPHASIS.sub(emphasis, escape(chunk))

    parts = EQUATION.split(s)
    return "".join(
        '<math xmlns="http://www.w3.org/1998/Math/MathML">' + equations[item] + "</math>"
        if i % 2 else text(item)
        for i, item in enumerate(parts)
    )


def table(rows, equations):
    cells = [[cell.strip() for cell in line[1:-1].split("|")] for line in rows]
    assert len({len(row) for row in cells}) == 1, rows

    def tr(row, tag):
        scope = ' scope="col"' if tag == "th" else ""
        return "<tr>" + "".join(
            f"<{tag}{scope}>{inline_text(cell, equations)}</{tag}>" for cell in row
        ) + "</tr>"

    return ('<div class="pt-data-table" tabindex="0"><table><thead>'
            + tr(cells[0], "th") + "</thead><tbody>"
            + "".join(tr(row, "td") for row in cells[1:])
            + "</tbody></table></div>")


def blocks(body, equations):
    result = []
    lines = (line.strip() for line in body.splitlines() if line.strip())
    for is_table, group in groupby(lines, lambda s: s.startswith("|") and s.endswith("|")):
        if is_table:
            result.append(table(list(group), equations))
            continue
        for line in group:
            match = FIGURE.fullmatch(line)
            if match:
                i, x, y, w, h = map(int, match.groups()[:5])
                result.append({"slice": i, "bounds": [x, y, w, h], "alt": match[6]})
                continue
            part = PART.match(line)
            anchor = f' data-question-part="{part[1].lower()}"' if part else ""
            result.append(f'<span class="pt-line"{anchor}>{inline_text(line, equations)}</span>')
    return result


def compile_transcripts(rows, equations):
    result = {}
    for name, row in rows.items():
        choices = {k: blocks(v, equations) for k, v in row.get("choices", {}).items()}
        # A few printed choice letters overlap the bounding box of a graph.
        for letter, mask in row.get("labelMasks", {}).items():
            diagram, = choices[letter]
            x, y, w, h = diagram["bounds"]
            a, b, mw, mh = mask
            assert a < x + w and a + mw > x and b < y + h and b + mh > y, name
            assert all(isinstance(n, int) and n >= 0 for n in mask), name
            diagram["mask"] = mask
        result[name] = {
            "context": blocks(row.get("context", ""), equations),
            "stem": blocks(row["stem"], equations),
            "choices": choices,
        }
    return result
