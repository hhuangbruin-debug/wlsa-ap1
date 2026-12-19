"""Compile the bilingual lesson manuscript and local diagrams for HTML and ZIP."""

import base64
import json
import re
from html import escape
from pathlib import Path
from xml.etree import ElementTree

from .models import model_drawings


ROOT = Path("materials/v3")
MATH = re.compile(r"\$([^$]+)\$")


def validate_lesson(card, model):
    fields = {"hook", "example", "alt", "steps"}
    if model:
        fields.update(("name", "caption", "analysis", "system", "ask", "predict"))
    else:
        fields.update(("idea", "when", "trap", "check"))
        if "note" in card:
            fields.add("note")
            note = card["note"]
            assert set(note) == {"title", "intro", "alt", "equation", "why", "ask", "answer"}
            assert all(isinstance(s, str) and s.strip() for s in note.values())
            assert MATH.fullmatch(note["equation"])
    assert set(card) == fields, set(card) ^ fields
    for k in fields - {"steps", "system", "check", "note"}:
        assert isinstance(card[k], str) and card[k].strip(), k
    assert 3 <= len(card["steps"]) <= 6
    for item in card["steps"]:
        assert set(item) == {"title", "why", "math", "result"}
        assert item["title"] and item["why"] and isinstance(item["math"], list)
        assert all("$" not in math and math.strip() for math in item["math"])
    if model:
        assert 2 <= len(card["system"]) <= 5
        for eq in card["system"]:
            assert eq["label"] and eq["math"] and "$" not in eq["math"]
    else:
        quiz = card["check"]
        assert set(quiz) == {"ask", "options", "correct", "feedback"}
        assert (
            quiz["ask"]
            and len(quiz["options"]) == len(set(quiz["options"])) == len(quiz["feedback"]) == 3
        )
        assert all(x.strip() for x in quiz["options"] + quiz["feedback"])
        assert type(quiz["correct"]) is int and 0 <= quiz["correct"] < 3


def svg_uri(svg):
    root = ElementTree.fromstring(svg)
    assert root.tag == "{http://www.w3.org/2000/svg}svg"
    for node in root.iter():
        assert node.tag.split("}")[-1] not in ("script", "foreignObject", "image")
        for k, v in node.attrib.items():
            assert not k.lower().startswith("on") and (not k.endswith("href") or v.startswith("#"))
    return "data:image/svg+xml;base64," + base64.b64encode(svg.encode()).decode("ascii")


def raw_lessons(topics):
    definitions = {}
    for group in ("12", "345", "678"):
        src = json.loads((ROOT / f"concepts{group}.json").read_text())
        assert not definitions.keys() & src.keys()
        definitions.update(src)
    assert definitions.keys() == {t["ref"] for t in topics}
    models = json.loads((ROOT / "models.json").read_text())
    assert list(models) == [f"m{i}" for i in range(1, 29)]
    extensions = {"m25": "5.5", "m26": "2.4", "m27": "3.5", "m28": "6.2"}
    figures = model_drawings()
    assert figures.keys() == models.keys()
    res = {}
    for t in topics:
        k = t["id"]
        res[k] = definitions[t["ref"]]
        figures[k] = [(ROOT / "figures" / f"{k}.svg").read_text()]
        if "note" in res[k]["en"]:
            figures[k].append((ROOT / "figures" / f"{k}-note.svg").read_text())
    for k, model in models.items():
        assert model["ref"] in definitions
        if k in extensions:
            assert model["ref"] == extensions[k]
        else:
            assert int(model["ref"][0]) == (int(k[1:]) - 1) // 3 + 1
        res[k] = model
    return res, figures


def prepare(book, figures, eq):
    """Collect math before the single Pandoc conversion shared with the rest of the site."""
    diagrams = {}
    for key, entry in book.items():
        is_model = key.startswith("m")
        zh, en = entry["zh"], entry["en"]
        has_note = "note" in en
        assert has_note == ("note" in zh), key
        if has_note:
            assert zh["note"]["equation"] == en["note"]["equation"], key
        assert len(figures[key]) == 1 + int(is_model or has_note)
        diagrams[key] = list(map(svg_uri, figures[key]))
        assert not re.search("[一-龥]", json.dumps(en, ensure_ascii=False)), key
        assert len(zh["steps"]) == len(en["steps"]), key
        # Translations share all worked equations, including the sign convention.
        assert [s["math"] for s in zh["steps"]] == [s["math"] for s in en["steps"]], key
        if is_model:
            assert [r["math"] for r in zh["system"]] == [r["math"] for r in en["system"]], key
        else:
            assert zh["check"]["correct"] == en["check"]["correct"], key
        for card in (zh, en):
            validate_lesson(card, is_model)
            for step in card["steps"]:
                step["math"] = ["$" + s + "$" for s in step["math"]]
            for row in card.get("system", []):
                row["math"] = "$" + row["math"] + "$"

            def register(s):
                assert not re.search(r"[\x00-\x1f]", s), (key, s)
                assert "$" not in MATH.sub("", s), (key, s)
                for token in MATH.findall(s):
                    assert token == token.strip() and not re.search("[一-龥]", token), (key, token)
                    eq[token] = None
                return s

            visit(card, register)
    return diagrams


def visit(x, fn):
    if isinstance(x, dict):
        return {k: visit(v, fn) for k, v in x.items()}
    if isinstance(x, list):
        return [visit(v, fn) for v in x]
    return fn(x) if isinstance(x, str) else x


# A value and its unit should stay on one line, including in plain prose.
UNIT = re.compile(r"(?<=\d) (?=(?:[kcm]?m|ms|s|kg|g|N|J|Hz|rad|[kM]?Pa|W|L)(?![a-zA-Z]))")


def typeset(tex):
    # Explicit spacing prevents quantities from running into trigonometric names.
    return re.sub(r"(?<=[0-9A-Za-z)])(?=\\(?:sin|cos|tan)\b)", r"\\,", tex)


def rich(text, eq):
    parts = MATH.split(text)
    out = []
    for i, token in enumerate(parts):
        if not i % 2:
            out.append(escape(UNIT.sub("\u00a0", token), quote=True))
            continue
        body = eq[token]
        value = '<math xmlns="http://www.w3.org/1998/Math/MathML">' + body + "</math>"
        if parts[i + 1].startswith(tuple("，。？！、）")):
            # Native MathML can otherwise put the comma at the start of a line.
            value = '<span class="book-term">' + value + parts[i + 1][0] + "</span>"
            parts[i + 1] = parts[i + 1][1:]
        out.append(value)
    return "".join(out)


def compile_lessons(book, eq, lang):
    return {k: visit(card[lang], lambda s: rich(s, eq)) for k, card in book.items()}


def read_trials(refs, book, eq):
    trials = json.loads(Path("materials/relationships.json").read_text())
    assert trials.keys() == set(refs)
    for ref, trial in trials.items():
        assert trial["models"] and all(k in book and k.startswith("m") for k in trial["models"])
        low, high, step = trial["range"]
        assert 0 <= low <= 1 <= high and step > 0 and trial["x0"] > 0
        for v in (1, high):
            d = (v - low) / step
            assert abs(d - round(d)) < 1e-7, (ref, v)
        for lang in ("zh", "en"):
            fields = trial[lang]
            assert set(fields) == {"input", "output", "given"} and all(fields.values())
            if lang == "en":
                assert not re.search("[一-龥]", "".join(fields.values()))
        assert "$" not in trial["law"]
        eq[trial["law"]] = None
    for key, model in book.items():
        if key.startswith("m"):
            assert key in trials[model["ref"]]["models"], (key, "missing from primary topic")
    return trials


def compile_trials(trials, eq):
    return {
        ref: {
            **trial,
            "law": rich("$" + trial["law"] + "$", eq),
            "zh": visit(trial["zh"], lambda s: rich(s, eq)),
            "en": visit(trial["en"], lambda s: rich(s, eq)),
        }
        for ref, trial in trials.items()
    }


def directory(book, lessons, lang):
    return [
        dict(
            id=k,
            ref=value["ref"],
            name=lessons[k]["name"],
            en=escape(value["en"]["name"]) if lang == "zh" else "",
            idea=lessons[k]["hook"],
            ask=lessons[k]["example"],
            note=lessons[k]["ask"],
        )
        for k, value in book.items()
        if k.startswith("m")
    ]
