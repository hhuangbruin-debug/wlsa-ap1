"""Keep the original accessible MathML, and draw radicals with KaTeX's SVG.

Native MathML can leave a gap where the radical glyph meets its separately
painted rule. Typeset the whole expression so fractions and scripts scale
together. Existing annotations count only the original MathML text.
"""
import json
from pathlib import Path
import subprocess


def equations(fragments, typeset=lambda tex: tex):
    roots = {tex: typeset(tex) for tex, body in fragments.items()
             if '<msqrt' in body or '<mroot' in body}
    rendered = json.loads(subprocess.run(
        ['node', str(Path(__file__).with_name('radicals.cjs'))],
        input=json.dumps(roots), text=True, stdout=subprocess.PIPE, check=True,
    ).stdout) if roots else {}
    result = {}
    for tex, body in fragments.items():
        math = '<math xmlns="http://www.w3.org/1998/Math/MathML">' + body + '</math>'
        if tex in rendered:
            math = ('<span class="katex math-root"><span class="katex-mathml">' + math
                    + '</span>' + rendered[tex] + '</span>')
        result[tex] = math
    return result
