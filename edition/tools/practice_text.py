"""Validate workbook transcriptions and compile them into offline reading blocks.

Paragraph breaks are newlines, pipe-delimited rows form a table, and a line
[[slice,x,y,width,height|alternative text]] identifies the source for a redrawn
figure. Never use a scan as fallback text or infer a key from the transcription.
"""
import json
import re
from html import escape
from itertools import groupby
from pathlib import Path

FIGURE = re.compile(r"\[\[(\d+),(\d+),(\d+),(\d+),(\d+)\|([^|\[\]]+)\]\]")
EQUATION = re.compile(r"\$([^$\n]+)\$")
PART = re.compile(r"^\s*(?:\*\*)?\(([a-hA-H])\)")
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
        if q["kind"] == "MCQ":
            assert q["choices"] in ("ABCD", "ABCDE"), f"Nonconsecutive choices for {name}"
            assert q["key"] and set(q["key"]) <= set(q["choices"]), f"Invalid key for {name}"
        if q["kind"] == "FRQ":
            assert "choices" not in row and "context" not in row, name
        elif re.search(r"\b(?:which|select|choose)\s+two\b", row["stem"].replace("*", ""), re.I):
            assert len(set(q["key"])) == len(q["key"]) == 2, f"Expected two answers for {name}"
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



# Lines that introduce the *next* task, including diagrams above a new part.
# Move these with that task instead of nesting them under the last Roman numeral.
LEAD_INS = {
    "WFE-11": ("d", 1), "WFD-6": ("c", 1), "WFD-11": ("b", 1),
    "WFE-13": ("c", 1), "WFC-1": ("c", 2), "WFC-2": ("c", 1),
    "WFC-4": ("d", 1), "WFT-1": ("c", 1), "WFE-5": ("b", 1),
    "WFE-8": ("b", 1), "WFP-3": ("b", 1), "WFE-14": ("d", 1),
    "WFE-18": ("e", 2), "WFE-25": ("d", 2), "WFP-7": ("d", 1),
    "WFP-8": ("c", 1), "WFP-11": ("c", 1), "WFS-8": ("c", 1),
}
ROMAN = re.compile(r"^\((i{1,3}|iv|v)\)\s*")
COMMAND = re.compile(
    r"\b(?:Determine|Calculate|Derive|Draw|Label|Indicate|Sketch|Justify|Explain|"
    r"State|Show|Identify|Write|Describe|Compare|Express|Find|Plot|List|Rank|"
    r"draw|label|indicate|sketch|identify|calculate|write|(?<!can )(?<!to )determine)\b"
)


def instruction(line):
    # Use the existing emphasis and math parser. Only mark commands in prose.
    chunks = EQUATION.split(line)
    for i in range(0, len(chunks), 2):
        chunks[i] = COMMAND.sub(r"**\g<0>**", chunks[i])
    return "$".join(chunks)


def frq_parts(name, lines):
    if name == "WFE-2":  # one unlettered task
        setup, question = lines[0].split(" If 60 percent")
        return [setup, lines[1]], [("", ["If 60 percent" + question])]
    intro, tasks = [], []
    for line in lines:
        part = PART.match(line)
        if part:
            letter = part[1].lower()
            assert letter == chr(97 + len(tasks)), (name, letter)
            preface = []
            target, count = LEAD_INS.get(name, (None, 0))
            if target == letter:
                previous = tasks[-1][1]
                preface = previous[-count:]
                del previous[-count:]
            tasks.append((letter, preface))
            line = line[part.end():].strip()
        if line:
            (tasks[-1][1] if tasks else intro).append(line)
    assert intro and tasks, name
    return intro, tasks


def blocks(lines, equations, diagram, task=False):
    result = []
    for is_table, group in groupby(lines, lambda s: s.startswith("|") and s.endswith("|")):
        if is_table:
            result.append(table(list(group), equations))
            continue
        for line in group:
            match = FIGURE.fullmatch(line)
            if match:
                diagram(result, match[6])
            else:
                if task:
                    line = re.sub(r"(?:parts? )?\(([a-f])\)", lambda m: "Part " + m[1].upper(), line)
                    line = instruction(line)
                result.append(f'<span class="pt-line">{inline_text(line, equations)}</span>')
    return result


def task_blocks(tasks, equations, diagram):
    result = []
    for letter, lines in tasks:
        if letter:
            result.append(f'<h2 class="pt-part" data-question-part="{letter}">Part {letter.upper()}</h2>')
        nested = 0
        pending = []
        for line in lines:
            numeral = ROMAN.match(line)
            if numeral:
                nested += 1
                assert numeral[1] == ("i", "ii", "iii", "iv", "v")[nested-1]
                result.extend(blocks(pending, equations, diagram, task=True))
                result.append('<ol class="pt-subparts" type="i"><li>' if nested == 1 else '</li><li>')
                pending = []
                line = line[numeral.end():]
            if line:
                pending.append(line)
        result.extend(blocks(pending, equations, diagram, task=True))
        if nested:
            result.append("</li></ol>")
    return result


def compile_transcripts(rows, equations, artwork):
    remaining = artwork.copy()
    result = {}
    for name, row in rows.items():
        def reader(field):
            index = 0

            def add(result, alt):
                nonlocal index
                key = f"{name}:{field}:{index}"
                image = remaining.pop(key)
                index += 1
                if image is None:
                    result[-1]["alt"] += " " + alt
                    return
                # Keep annotations on scans and each modern figure independent.
                slot = ("context", "stem", *"ABCDE").index(field)
                result.append({**image, "alt": alt, "slice": 1000 + slot * 100 + index})
            return add

        def read(field, value):
            return blocks(value.splitlines(), equations, reader(field))

        choices = {k: read(k, v) for k, v in row.get("choices", {}).items()}
        if choices:
            context = read("context", row.get("context", ""))
            stem = read("stem", row["stem"])
        else:
            intro, tasks = frq_parts(name, row["stem"].splitlines())
            diagram = reader("stem")
            context = blocks(intro, equations, diagram, task=True)
            stem = task_blocks(tasks, equations, diagram)
            number = 0
            for block in context + stem:
                if isinstance(block, dict):
                    number += 1
                    block["caption"] = f"Figure {number}"
        result[name] = {"context": context, "stem": stem, "choices": choices}
    assert not remaining, f"Unexpected figures: {list(remaining)}"
    return result
