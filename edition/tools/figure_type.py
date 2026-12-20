"""Typeset the new practice sets’ self-contained SVG labels.

An SVG loaded as an image cannot inherit the page's @font-face declarations.
Embed only the faces used by this drawing. Text stays text at every zoom level.
"""
import base64
import re
from functools import lru_cache
from pathlib import Path
from xml.etree import ElementTree as ET

SVG = "{http://www.w3.org/2000/svg}"
ET.register_namespace("", SVG[1:-1])
SUBS = "₀₁₂₃₄₅₆₇₈₉"
SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹"
SCRIPTS = re.compile(f"([{SUBS}]+|[{SUPS}]+)")
UNITS = re.compile(r"(\((?:kg|cm|km|m|m/s²?|min|s|N|J)\))")
# Account for the larger x-height of Noto Serif relative to Latin Modern.
SIZE = {"Serif": .90, "Roman": 1, "Italic": 1, "GreekItalic": 1}


@lru_cache(maxsize=None)
def face(name):
    path = Path(__file__).with_name("figure_fonts") / (name + ".woff2")
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return (f"@font-face{{font-family:Figure{name};"
            f"src:url(data:font/woff2;base64,{data}) format('woff2')}}")


def fragments(label):
    """Read existing generator markup without losing text after a tspan."""
    italic = label.get("font-style", "normal")
    if label.text:
        yield label.text, italic, 0
    for part in label:
        assert part.tag == SVG + "tspan" and not len(part)
        if part.text and part.text != "\u200b":
            style = part.get("font-style", italic)
            yield part.text, style, float(part.get("dy", 0))
        if part.tail:
            yield part.tail, italic, 0


def runs(label):
    """Keep letters italic only where the source marks a physical variable."""
    for text, style, shift in fragments(label):
        for token in UNITS.split(text):
            if not token:
                continue
            words = (style != "italic" and re.match(r"[A-Za-z]{2}", token)
                     and token not in ("min", "max") and not shift)
            for part in SCRIPTS.split(token):
                if not part:
                    continue
                if part[0] in SUBS or part[0] in SUPS:
                    table = SUBS if part[0] in SUBS else SUPS
                    yield "".join(str(table.index(c)) for c in part), "Roman", 1 if table == SUBS else -1
                elif style == "italic":
                    # Operators and coefficients stay upright even in x = −A.
                    for segment in re.findall(r"ω|[A-Za-zθμϕℓ]+|[^A-Za-zθμϕℓω]+", part):
                        family = "Italic" if segment[0].isalpha() else "Roman"
                        yield segment, "GreekItalic" if segment=="ω" else family, shift
                else:
                    yield part, "Serif" if words else "Roman", shift


def typeset(root):
    faces = set()
    for node in root.iter():
        node.attrib.pop("font-family", None)
    for label in root.iter(SVG + "text"):
        size = float(label.get("font-size"))
        spans = list(runs(label))
        label.text = None
        del label[:]
        for attr in ("font-style", "font-weight", "font-size"):
            label.attrib.pop(attr, None)
        previous = 0
        for text, family, script in spans:
            faces.add(family)
            attrs = {"font-family": "Figure" + family,
                     "font-size": f"{size * SIZE[family] * (.72 if script else 1):g}"}
            # dy is cumulative in SVG. Bring the next run back to the baseline.
            offset = size * (.22 if script > 0 else -.39 if script < 0 else 0)
            if offset != previous:
                attrs["dy"] = f"{offset-previous:g}"
            previous = offset
            ET.SubElement(label, SVG + "tspan", attrs).text = text
    if faces:
        style = ET.Element(SVG + "style")
        style.text = "".join(face(name) for name in sorted(faces))
        root.insert(0, style)
    return ET.tostring(root, encoding="utf-8")
