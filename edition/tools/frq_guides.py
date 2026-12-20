"""Compile practice rubrics against the same workbook edition as the questions."""
import json
import subprocess
from pathlib import Path

from tools import frq_figures
from tools.radicals import equations
from tools.practice_text import EQUATION, blocks, inline_text


def conditions(criterion):
    """One point may require two actions or allow alternative methods."""
    if isinstance(criterion, str):
        return [criterion]
    assert list(criterion) in (["and"], ["or"]), criterion
    items = next(iter(criterion.values()))
    assert isinstance(items, list) and len(items) >= 2 and len(set(items)) == len(items), criterion
    return items


def criterion_html(criterion, math):
    if isinstance(criterion, str):
        return inline_text(criterion, math) + "."
    joiner = next(iter(criterion)).upper()
    items = conditions(criterion)
    return f" {joiner} ".join(
        '<span class="sg-condition">' + inline_text(item, math) +
        ("." if i == len(items) - 1 else ",") + "</span>"
        for i, item in enumerate(items)
    )


def compile_guides(questions):
    guides = json.loads(Path("materials/frq-guides.json").read_text())
    bank = {q["id"]: q for q in questions if q["kind"] == "FRQ"}
    assert guides.keys() == bank.keys(), "FRQ guide coverage mismatch"
    formulas = set()
    for name, guide in guides.items():
        q = bank[name]
        assert [guide["source"]] == [s[0] for s in q["a"]], f"Check revised solution for {name}"
        parts = guide["parts"]
        assert list(parts) == list(q.get("positions") or ["single"]), name
        for key, part in parts.items():
            criteria = part["criteria"]
            assert isinstance(criteria, list) and criteria, (name, key)
            assert len({json.dumps(c) for c in criteria}) == len(criteria), (name, key)
            assert set(part) <= {"criteria", "example", "note"}, (name, key)
            fields = [item for criterion in criteria for item in conditions(criterion)]
            fields.append(part["example"])
            if "note" in part:
                fields.append(part["note"])
            for text in fields:
                assert text.strip(), (name, key)
                assert "$" not in EQUATION.sub("", text) and "[[" not in text, (name, key)
                formulas.update(EQUATION.findall(text))

    math = equations(json.loads(subprocess.run(
        ["node", "tools/practice_math.cjs"], input=json.dumps(sorted(formulas)),
        text=True, stdout=subprocess.PIPE, check=True,
    ).stdout))
    for guide in guides.values():
        for part in guide["parts"].values():
            part["criteria"] = [criterion_html(c, math) for c in part["criteria"]]
            part["example"] = "".join(blocks(part["example"].splitlines(), math, None))
            if "note" in part:
                part["note"] = inline_text(part["note"], math)
    for (name, key), svg in frq_figures.build().items():
        guides[name]["parts"][key]["example"] += f'<div class="sg-figure" aria-hidden="true">{svg}</div>'
    return {name: guide["parts"] for name, guide in guides.items()}
