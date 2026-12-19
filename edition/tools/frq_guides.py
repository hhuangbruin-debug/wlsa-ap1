"""Compile practice rubrics against the same workbook edition as the questions."""
import json
import subprocess
from pathlib import Path

from tools import frq_figures
from tools.practice_text import EQUATION, blocks, inline_text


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
            assert isinstance(criteria, list) and criteria and len(set(criteria)) == len(criteria), (name, key)
            assert set(part) <= {"criteria", "example", "note"}, (name, key)
            fields = [*criteria, part["example"]]
            if "note" in part:
                fields.append(part["note"])
            for text in fields:
                assert text.strip(), (name, key)
                assert "$" not in EQUATION.sub("", text) and "[[" not in text, (name, key)
                formulas.update(EQUATION.findall(text))

    math = json.loads(subprocess.run(
        ["node", "tools/practice_math.cjs"], input=json.dumps(sorted(formulas)),
        text=True, stdout=subprocess.PIPE, check=True,
    ).stdout)
    for guide in guides.values():
        for part in guide["parts"].values():
            part["criteria"] = [inline_text(text, math) for text in part["criteria"]]
            part["example"] = "".join(blocks(part["example"].splitlines(), math, None))
            if "note" in part:
                part["note"] = inline_text(part["note"], math)
    for (name, key), svg in frq_figures.build().items():
        guides[name]["parts"][key]["example"] += f'<div class="sg-figure" aria-hidden="true">{svg}</div>'
    return {name: guide["parts"] for name, guide in guides.items()}
