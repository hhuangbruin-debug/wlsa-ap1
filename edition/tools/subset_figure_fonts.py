"""Refresh the small fonts embedded in standalone SVGs after a typeface change.

Optional maintenance only: python3 -m pip install 'fonttools[woff]'
Run this file from any directory. The normal site build uses the checked-in
subsets and does not require fontTools, a font server, or a system font.
"""
from pathlib import Path
from string import ascii_letters, digits
from fontTools import subset
from fontTools.ttLib import TTFont

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parents[1] / "dist" / "fonts"
DEST = HERE / "figure_fonts"
TEXT = ascii_letters + digits + " .,;:/#()-+"
MATH = ascii_letters + digits + " .,;:/#()-+=°−∝′ℓθμϕ"
# MathML selects mathematical italic characters for single variables. Map the
# same glyphs to ordinary letters so SVG text, titles and copy retain 'v', 't', etc.
ITALIC = {c: 0x1D434 + i for i, c in enumerate(ascii_letters[26:] + ascii_letters[:26])}
ITALIC.update(h=0x210E, θ=0x1D703, μ=0x1D707, ϕ=0x1D719, ℓ=0x2113)


# Keep additional glyphs separate so existing figure hashes remain stable.
GREEK_ITALIC = {"ω": 0x1D714}


def save(source, name, characters, italic=False):
    font = TTFont(SOURCE / source, recalcTimestamp=False)
    cmap = font.getBestCmap()
    if italic:
        mapping = {ord(ch): cmap[code] for ch, code in {**ITALIC, **GREEK_ITALIC}.items()}
        for table in font["cmap"].tables:
            if table.isUnicode():
                table.cmap.update(mapping)
    opts = subset.Options()
    opts.drop_tables += ["MATH"]
    opts.name_IDs += [13, 14]
    opts.hinting = False
    opts.layout_features = ["kern"]
    sub = subset.Subsetter(options=opts)
    sub.populate(text=characters)
    sub.subset(font)
    # Distinguish these derived subsets from their complete, licensed sources.
    family = "WLSA Figure " + name
    psname = family.replace(" ", "")
    for record in font["name"].names:
        label = {1: family, 3: psname, 4: family, 6: psname, 16: family}.get(record.nameID)
        if label:
            record.string = label.encode(record.getEncoding())
    if "CFF " in font:
        cff = font["CFF "].cff
        cff.fontNames[0] = psname
        cff.topDictIndex[0].FullName = cff.topDictIndex[0].FamilyName = family
    font.flavor = "woff2"
    path = DEST / (name + ".woff2")
    font.save(path)
    missing = set(map(ord, characters)).difference(TTFont(path).getBestCmap())
    assert not missing, (name, missing)


if __name__ == "__main__":
    DEST.mkdir(exist_ok=True)
    save("NotoSerif-Regular.woff2", "Serif", TEXT)
    save("latinmodern-math.otf", "Roman", MATH)
    save("latinmodern-math.otf", "Italic", "".join(ITALIC), italic=True)
    save("latinmodern-math.otf", "GreekItalic", "".join(GREEK_ITALIC), italic=True)
