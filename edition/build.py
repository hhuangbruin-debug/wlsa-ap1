import base64
import os
import hashlib
import json
import re
import subprocess
import zipfile
from pathlib import Path

import shutil
from tools.practice_figures import build_figures
from tools.final_paper import compile_paper
from tools.radicals import equations
from tools.frq_guides import compile_guides
from tools.practice_extra import add_questions, compile_extras
from tools.practice_text import read_transcripts, compile_transcripts
from tools.study.book import (
    compile_lessons,
    compile_trials,
    directory,
    prepare,
    raw_lessons,
    read_trials,
    typeset,
)

P = Path("../dist")
# Student builds never include the regular mock bank or the private scoring endpoint.
student_site = os.environ.get("AP1_STUDENT_SITE") == "1"
student_final = student_site and os.environ.get("AP1_STUDENT_FINAL") == "1"
include_final = not student_site or student_final
teacher_api = os.environ.get("AP1_TEACHER_API_URL", "").rstrip("/")
if teacher_api and not re.fullmatch(r"https://[a-zA-Z0-9.-]+", teacher_api):
    raise ValueError("AP1_TEACHER_API_URL must be an HTTPS origin")
visits = Path("materials/site-visits.js").read_text() if student_site else ""
if student_site:
    for name in ("local-exam-library/questions.js", "vercel.json", "final-paper.js"):
        (P / name).unlink(missing_ok=True)
else:
    bank_script = Path("materials/v3/unit-bank.js").read_text()
    assert bank_script.startswith("window.AP1_UNIT_BANK=")
    unit_bank = json.loads(bank_script.removeprefix("window.AP1_UNIT_BANK=").removesuffix(";\n"))
    assert len(unit_bank["items"]) == 1286 and len(unit_bank["forms"]) == 6
    (P / "local-exam-library").mkdir(parents=True, exist_ok=True)
    (P / "local-exam-library/questions.js").write_text(bank_script)
    (P / "vercel.json").write_text(json.dumps({"rewrites":[{"source":"/local-exam-library/cards/:path*","destination":"https://wlsa-ap1.vercel.app/local-exam-library/cards/:path*"}]}))
shutil.copyfile("src/styles.css", P / "edition.css")
shutil.copyfile("node_modules/katex/dist/katex.min.js", P / "equations.js")
shutil.copyfile("node_modules/katex/LICENSE", P / "equations-LICENSE.txt")
# Use the stylesheet and fonts from the same KaTeX package as equations.js.
# The archived reader's older CSS misses the SVG accent rules used by \vec.
katex_assets = P / "revision-notes/assets"
shutil.copyfile("node_modules/katex/dist/katex.min.css", katex_assets / "katex.min.css")
katex_fonts = katex_assets / "fonts"
if katex_fonts.exists():
    shutil.rmtree(katex_fonts)
shutil.copytree("node_modules/katex/dist/fonts", katex_fonts)
shutil.copyfile("node_modules/mathlive/mathlive.min.js", P / "mathlive.js")
shutil.copyfile("node_modules/mathlive/LICENSE.txt", P / "mathlive-LICENSE.txt")
mathlive_fonts = P / "mathlive-fonts"
if mathlive_fonts.exists():
    shutil.rmtree(mathlive_fonts)
shutil.copytree("node_modules/mathlive/fonts", mathlive_fonts)


def read(k, fields, n):
    rows = []
    for i, line in enumerate(Path("materials/" + k + ".txt").read_text().splitlines()):
        row = line.split("|")
        assert len(row) == len(fields.split()), (k, i)
        rows.append(dict(zip(fields.split(), row), id=("t" if k == "topics" else "m") + str(i + 1)))
    assert len(rows) == n
    return rows


data = dict(
    topics=read("topics", "ref name en idea math use note", 43),
)
refs = [f"{i}.{j + 1}" for i, n in enumerate([5, 9, 5, 4, 6, 6, 4, 4], 1) for j in range(n)]
assert refs == [t["ref"] for t in data["topics"]]
practice = json.loads(Path("workbook.json").read_text())
assert len(practice)==len({q["id"] for q in practice})==326
assert all(q["src"]=="wb" and q["questionPdf"]==q["guidePdf"]=="workbook1.pdf" and q["id"].startswith("W") and q["a"] for q in practice)
# Keep the source scans intact. Corrections are typeset with the lesson formulas.
notes = {
    "WK-5": {
        "en": r"In the first second the body travels $24$ m. Over the next $10$ s its displacement is $24(10)-\frac12(6)(10)^2=-60$ m. Its final position is $24-60=-36$ m.",
        "zh": r"第一秒内物体前进 $24$ 米，随后 $10$ 秒内的位移为 $24(10)-\frac12(6)(10)^2=-60$ 米，最终位置为 $24-60=-36$ 米。",
    },
    "WK-26": {
        "en": r"The velocity increases while the acceleration is positive and decreases when it becomes negative. The acceleration changes sign at $t=4$ s, so the velocity is greatest then.",
        "zh": r"加速度为正时速度增大，为负时速度减小。加速度在 $t=4$ 秒时由正变负，此时速度最大。",
    },
    "WD-8": {
        "en": r"Each half of the string provides an upward force of $T\cos\theta$. Vertical equilibrium gives $2T\cos\theta=W$, so $T=\frac{W}{2\cos\theta}$.",
        "zh": r"两段绳子的拉力各有竖直向上的分量 $T\cos\theta$。由竖直方向受力平衡得 $2T\cos\theta=W$，因此 $T=\frac{W}{2\cos\theta}$。",
    },
    "WP-15": {
        "en": (
            r"B is false. The cars start at rest, so their final momenta are equal in magnitude and opposite in direction. "
            r"At the same momentum magnitude $p$, the more massive car has both a lower speed $v=p/m$ and less kinetic energy $K=p^2/(2m)$."
            "\n"
            r"The spring exerts equally strong forces on the cars. Since $a=F/m$, the less massive car has the greater acceleration magnitude while the spring pushes."
        ),
        "zh": (
            r"B 错误。两车初始总动量为零，分离后动量大小相等、方向相反。由 $v=p/m$ 和 $K=p^2/(2m)$ 可知，重车的速度和动能都较小。"
            r"弹簧推力大小相等，由 $a=F/m$ 可知轻车的加速度大小更大。"
        ),
    },
    "WE-35": {
        "en": (
            r"C is correct. At a turning point, all the mechanical energy is stored in the spring. At equilibrium, the block has its maximum speed."
            "\n"
            r"Conservation of energy gives $\frac12 kA^2=\frac12 Mv_m^2$. The factors of $\frac12$ cancel, so $k=\frac{Mv_m^2}{A^2}$."
        ),
        "zh": r"选 C。端点的弹性势能等于平衡位置的动能，$\frac12 kA^2=\frac12 Mv_m^2$。约去两边的 $\frac12$，得 $k=\frac{Mv_m^2}{A^2}$。",
    },
    "WS-19": {
        "en": (
            r"A is correct. At static equilibrium, the spring force balances the weight, so $kd=mg$ and $k=mg/d$."
            "\n"
            r"Substitution gives $T=2\pi\sqrt{m/k}=2\pi\sqrt{d/g}$. The period is independent of the amplitude."
        ),
        "zh": r"选 A。静止平衡时 $kd=mg$，所以 $k=mg/d$。代入周期公式得 $T=2\pi\sqrt{m/k}=2\pi\sqrt{d/g}$，与振幅无关。",
    },
}
# Use the reviewed solutions instead of scans with incorrect reasoning or keys.
reviewed = json.loads(Path("materials/workbook-solutions.json").read_text())
assert reviewed.keys() <= {q["id"] for q in practice if q["kind"] == "MCQ"}
assert reviewed.keys().isdisjoint(notes)
notes.update(reviewed)
for item in practice:
    if item["id"] in reviewed:
        item["reviewedGuide"] = True
    if "legacyChoices" in item:
        assert item["id"] in notes, "Relabeled choices need a matching scoring guide"
    if item["id"] in notes:
        notes[item["id"]]["ref"] = item["ref"]
slices = sorted(
    {"local-practice/slices/" + z[0] + ".webp" for q in practice for z in q["q"] + q["a"]}
)
dest = P / "local-practice"
if dest.exists():
    shutil.rmtree(dest)
(dest / "slices").mkdir(parents=True)
manifest=json.loads(Path("workbook-images.json").read_text())
assert len(manifest)==len(slices)==686
for target in slices:
    name = Path(target).name
    assert re.fullmatch(r"[0-9a-f]{18}\.webp",name)
    src = Path("slices") / name
    with src.open("rb") as fh:
        assert fh.read(12)[8:]==b"WEBP"
    body=src.read_bytes()
    assert hashlib.sha1(b"blob %d\0" % len(body)+body).hexdigest()==manifest[src.stem],name
    shutil.copyfile(src,P / target)
assert all((P / s).stat().st_size > 0 for s in slices)
topics_index = {t["ref"]: t["name"] + " " + t["en"] for t in data["topics"]}
ui = json.loads(Path("materials/ui.en.json").read_text())
translations = json.loads(Path("materials/en.json").read_text())
english = {}
for group, rows in data.items():
    english[group] = []
    for original in rows:
        x = original.copy()
        if "en" in x:
            x["name"] = x["en"]
            x["en"] = ""
        override = translations.get(x["id"], {})
        assert set(override) <= set(
            "name idea use note ask a b c hint explain pitfall sa sb sc rubric".split()
        )
        assert not any(re.search("[<>]", s) for s in override.values())
        x.update(override)
        assert not re.search("[一-龥]", "".join(x.values())), (
            "Add English fields to materials/en.json",
            x["id"],
        )
        english[group].append(x)

eq = {}
transcripts = read_transcripts(practice, eq)
extra = add_questions(practice, refs, transcripts, eq)
mcq = sum(q["kind"] == "MCQ" for q in practice)
# The equation compiler returns MathML fragments, just like the Pandoc pass.
# Keep these overrides local to the workbook, even for shared lesson formulas.
unit_keys = [key for key in eq if re.search(r"\\(?:mathrm|ce|pu)\{", key)]
unit_math = json.loads(subprocess.run(
    ["node", "tools/practice_math.cjs"], input=json.dumps(unit_keys),
    text=True, check=True, stdout=subprocess.PIPE,
).stdout)
for key in unit_keys:
    del eq[key]
manuscript, drawings = raw_lessons(data["topics"])
diagrams = prepare(manuscript, drawings, eq)
trials = read_trials(refs, manuscript, eq)
for a in [*data.values(), *english.values(), list(notes.values())]:
    for x in a:
        assert "key" in x or x["ref"] in refs
        for v in x.values():
            assert v.count("$") % 2 == 0
            for k in re.findall(r"\$(.*?)\$", v):
                eq[k] = None
r = subprocess.run(
    ["pandoc", "-f", "markdown", "-t", "html", "--mathml", "--wrap=none"],
    capture_output=True,
    text=True,
    check=True,
    input="\n\n".join("$" + typeset(k) + "$" for k in eq),
)
assert not r.stderr, r.stderr
m = re.findall(r"<semantics>(.*?)<annotation", r.stdout)
assert len(m) == len(eq)


# A combining right arrow has zero advance when typeset as an isolated mo.
# Give the accent a spacing glyph. The base stays inside mover and any
# subscript stays outside. Reserve some depth below the arrowhead so that
# it clears the top of the base even in a small numerator.
def center_vector_accents(markup):
    return re.sub(
        r'<mo(?:\s[^>]*)?>(?:\u20d7|&#8407;|&#x20[dD]7;)</mo>',
        '<mpadded depth="0.15em"><mo class="pt-vector" stretchy="false" lspace="0em" rspace="0em">→</mo></mpadded>',
        markup,
    )


eq = equations({key: center_vector_accents(value) for key, value in zip(eq, m)}, typeset)
for group in [*data.values(), *english.values(), list(notes.values())]:
    for x in group:
        for k, v in x.items():
            x[k] = re.sub(
                r"\$(.*?)\$",
                lambda z: eq[z[1]],
                v,
            )


def packed(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


zh_book = compile_lessons(manuscript, eq, "zh")
en_book = compile_lessons(manuscript, eq, "en")
data["models"] = directory(manuscript, zh_book, "zh")
english["models"] = directory(manuscript, en_book, "en")
relationships = compile_trials(trials, eq)
artwork = build_figures(dest / "figures")
reference = subprocess.run(
    ["node", "tools/practice_reference.cjs"],
    check=True, text=True, stdout=subprocess.PIPE,
).stdout

reference = center_vector_accents(reference)
workbook_math = eq | equations({key: center_vector_accents(value) for key, value in unit_math.items()})
extra_ids = {row['id'] for row in extra}
extra_art = {key: artwork.pop(key) for key in list(artwork) if key.split(':')[0] in extra_ids}
compiled = compile_transcripts(transcripts, workbook_math, artwork)
guides = compile_guides(practice)
compile_extras(extra, compiled, workbook_math, extra_art, notes)
shared_data = (
    "const DIAGRAMS="
    + packed(diagrams)
    + ";\n"
    + "const PRACTICE="
    + packed(practice)
    + ", PRACTICE_TEXT="
    + packed(compiled)
    + ", FRQ_GUIDES="
    + packed(guides)
    + ", PRACTICE_REFERENCE="
    + packed(reference)
    + ", TOPIC_NAMES="
    + packed(topics_index)
    + ";\n"
    + "const LOCAL_EXPLANATIONS="
    + packed(notes)
    + ";\n"
    + "const relationships="
    + packed(relationships)
    + ";\n"
    + Path("materials/relationships.js").read_text()
)
(P / "data.js").write_text(
    Path("materials/language.js").read_text()
    + "\nconst BANK=isEnglish?"
    + packed(english)
    + ":"
    + packed(data)
    + ";\n"
    + "const LESSONS=isEnglish?"
    + packed(en_book)
    + ":"
    + packed(zh_book)
    + ";\n"
    + shared_data
)
print(len(refs), "topics", len(eq), "expressions", sum(len(x) for x in data.values()), "records")
if not (P / "app.js").exists() or not (P / "lab.js").exists():
    raise FileNotFoundError("Missing app.js or lab.js in dist.")


def uri(p):
    t = {
        ".webp": "image/webp",
        ".svg": "image/svg+xml",
        ".otf": "font/otf",
        ".woff2": "font/woff2",
    }[p.suffix]
    return "data:" + t + ";base64," + base64.b64encode(p.read_bytes()).decode()


# The course illustrations are local, versioned assets. Keep them out of the
# existing classic edition and include the exact same images in the offline HTML.
instruments = Path("materials/v3/instruments")
instrument_files = sorted(instruments.glob("*.webp"))
expected = {name + "-small" for name in ["home", "ap2", "mechanics", "em", "g10"]}
expected.update(["ap2", "mechanics", "em", "g10"])
assert {p.stem for p in instrument_files} == expected
(P / "instruments").mkdir(exist_ok=True)
for image in instrument_files:
    shutil.copyfile(image, P / "instruments" / image.name)

assets = {
    str(p.relative_to(P)): uri(p)
    for s in ["art", "fonts", "instruments"]
    for p in (P / s).glob("*")
    if p.suffix in [".svg", ".webp", ".otf", ".woff2"]
}
html = (
    Path("materials/index.html").read_text()
    .replace("{{COUNT}}", str(len(practice)))
    .replace("{{MODEL_COUNT}}", str(len(data["models"])))
)
html = html.replace(
    "</head>",
    '<link rel="preload" as="font" type="font/woff2" href="fonts/NotoSerif-Regular.woff2" crossorigin>'
    '<link rel="preload" as="font" type="font/otf" href="fonts/latinmodern-math.otf" crossorigin>'
    "<style>"
    + Path("materials/practice.css").read_text()
    + "\n"
    + Path("materials/practice-annotations.css").read_text()
    + Path("materials/practice-tools.css").read_text()
    + Path("materials/practice-navigation.css").read_text()
    + Path("materials/frq-editor.css").read_text()
    + Path("materials/frq-guides.css").read_text()
    + "\n"
    + Path("materials/v3/lessons.css").read_text()
    + Path("materials/v3/original-parity.css").read_text()
    + Path("materials/v3/pin-guide.css").read_text()
    + Path("materials/v3/courses.css").read_text()
    + (Path("materials/v3/mock-closed.css").read_text() if student_site else "")
    + (Path("materials/v3/final-exam.css").read_text() if include_final else "")
    + Path("materials/v3/revision.css").read_text()
    + "</style></head>",
)
# Stamp all linked code, question data, and the ZIP together. Use one digest per release.
# Localize static labels before execution, including SVG text and accessible names.
pattern = re.compile("|".join(map(re.escape, sorted(ui, key=len, reverse=True))))


localized = {"zh": {}, "en": {}}

def bilingual(target, names):
    zh = "\n".join(((Path("src") if name in ("lab","app") else P) / (name + ".js")).read_text() for name in names)
    en = pattern.sub(lambda match: ui[match[0]], zh)
    assert not re.search("[一-龥]", en), "Missing English UI label"
    if target == "runtime.js":
        shared = ("dashboard", "selection", "frq-equation-bank", "frq-editor", "frq-guides",
                  "practice-annotations", "practice", "v3/trials", "v3/lessons",
                  "v3/revision-questions", "v3/revision", "ai-study", "v3/pin-guide")
        modules = [Path("materials/" + s + ".js").read_text() for s in shared]
        modules.append(Path("materials/g10.js").read_text() if os.getenv("AP1_G10") != "0" else "const g10=null;")
        modules.append(Path("materials/demo.js").read_text() if os.getenv("AP1_DEMO") == "1" else "const demo=null;")
        modules += [Path("materials/v3/" + name + ".js").read_text() for name in ("course-units", "courses")]
        parity = Path("materials/v3/original-parity.js").read_text()
        if student_site:
            # Practice review also uses the annotation tools in this file.
            forms = parity.index("// Practice forms assembled")
            tools = parity.index("const examTools=", forms)
            timed = parity.index("// Timed, hybrid", tools)
            modules += [parity[:forms], parity[tools:timed]]
            if student_final:
                modules += [
                    "const STUDENT_FINAL_ONLY=true;",
                    Path("materials/v3/final-exam.js").read_text(),
                    "const mockExam=finalExam.only;",
                ]
            else:
                modules.append("const mockExam=null,finalExam=null;")
        else:
            modules += [Path("materials/v3/" + s + ".js").read_text() for s in ("mock-guides", "final-exam")]
            modules.append(parity)
        dashboard = "const TEACHER_API_URL=" + json.dumps(teacher_api) + ";\n" + "\n".join(modules)
        assert zh.count("/*STUDY*/") == 1
        zh = zh.replace("/*STUDY*/", dashboard)
        en = en.replace("/*STUDY*/", dashboard)
    for lang, code in (("zh", zh), ("en", en)):
        localized[lang][target] = "(()=>{\n" + code + "\n})();"
    (P / target).write_text(
        "if(isEnglish){(()=>{\n" + en + "\n})();}else{(()=>{\n" + zh + "\n})();}"
    )


bilingual("runtime.js", ["lab", "app"])
bilingual("refresh.js", ["updates"])
files = ["edition.css", "icons.js", "data.js", "equations.js", "mathlive.js", "runtime.js", "refresh.js"]
teacher_dir = P / "teacher"
if teacher_dir.exists():
    shutil.rmtree(teacher_dir)
if teacher_api:
    shutil.copytree(Path("../teacher-dashboard/public"), teacher_dir)
    (teacher_dir / "config.js").write_text("window.TEACHER_API_URL=" + json.dumps(teacher_api) + ";\n")
if student_site:
    html = html.replace('<script src="local-exam-library/questions.js"></script>', '')
if include_final:
    (P / "final-paper.js").write_text("window.WLSA_FINAL="+packed(compile_paper(dest / "figures"))+";\n")
    if not student_site:
        files = [*files[:3], "local-exam-library/questions.js", *files[3:], "vercel.json"]
    files = ["final-paper.js", *files]
# Keep the offline template intact. On the web, avoid a queue of blocking
# requests for scripts, styles, fonts and the unused classic hero image.
startup = Path("materials/startup.html").read_text()
version = hashlib.sha256(
    Path(__file__).read_bytes() + startup.encode() + visits.encode() + html.encode() + b"".join((P / name).read_bytes() for name in files)
    + b"".join(str(p.relative_to(P)).encode() + p.read_bytes() for p in sorted((P / "revision-notes").rglob("*")) if p.is_file())
    + b"".join(p.name.encode() + p.read_bytes() for p in instrument_files)
    + b"".join(p.name.encode() + p.read_bytes() for p in sorted(mathlive_fonts.iterdir()) if p.is_file())
    + (b"".join(p.name.encode() + p.read_bytes() for p in sorted(teacher_dir.iterdir()) if p.is_file()) if teacher_api else b"")
).hexdigest()[:16]
online = html.replace('<html lang="zh-CN">', '<html lang="zh-CN" data-release="' + version + '">')
if student_site:
    assert "</script>" not in visits
    tracker = "<script>" + visits + "</script></body>"
    online = online.replace("</body>", tracker)
    classic = P / "classic/index.html"
    classic.write_text(classic.read_text().replace("</body>", tracker))
if include_final:
    online = online.replace('<script src="runtime.js">', '<script src="final-paper.js"></script><script src="runtime.js">')
online = online.replace("</body>", '<script src="refresh.js"></script></body>')
# Preserve the order and exact selection of scripts for each build variant.
scripts = re.findall(r'<script src="([^"]+\.js)"></script>', online)
assert scripts[0] == "icons.js" and scripts[-2:] == ["runtime.js", "refresh.js"]
# Offline keeps both languages. Online only needs the selected lessons and UI.
language = Path("materials/language.js").read_text()
for lang, bank, lessons, filename in (
    ("zh", data, zh_book, "startup.js"),
    ("en", english, en_book, "startup-en.js"),
):
    parts = localized[lang]
    # Keep the UI and data in sync even if another tab changes preferences mid-load.
    selected = language[:language.index("const isEnglish =")] + "const isEnglish = " + json.dumps(lang == "en") + ";\n" + language[language.index("if (isEnglish) {"):]
    parts["data.js"] = (
        selected + "\nconst BANK=" + packed(bank) + ";\nconst LESSONS=" + packed(lessons) + ";\n" + shared_data
    )
    (P / filename).write_text("\n;\n".join(
        parts[name] if name in parts else (P / name).read_text()
        for name in scripts if name != "mathlive.js"
    ))
startup = startup.replace("{{VERSION}}", version)
for name in scripts:
    online = online.replace(f'<script src="{name}"></script>', '')
online = re.sub(r'<link rel="preload"[^>]+>', '', online)
online = online.replace(
    '<link rel="stylesheet" href="edition.css">',
    '<style>' + (P / "edition.css").read_text() + '</style>',
)
online = online.replace(
    '<link rel="stylesheet" href="revision-notes/assets/katex.min.css">',
    f"""<link rel="stylesheet" media="print" onload="this.media='all'" href="revision-notes/assets/katex.min.css?v={version}">""",
)
online = online.replace('tabindex="-1"></main>', 'tabindex="-1">' + startup + '</main>')
(P / "index.html").write_text(online)
(P / "release.json").write_text(
    json.dumps(
        {
            "release": version,
            "version": "V3.0",
            "topics": len(refs),
            "models": len(data["models"]),
            "mcq": mcq,
            "frq": len(practice) - mcq,
            **({"mockForms": 0, **({"finalPractice": True} if student_final else {})} if student_site else {
                "unitBank": {"questions": len(unit_bank["items"]), "cards": bank_script.count('"cards/')},
                "mockForms": len(unit_bank["forms"]) + 2,
            }),
        }
    )
)
print("Release", version)
html = re.sub(r'<link rel="preload".*?>', "", html)
css = (P / "edition.css").read_text()
for k, v in assets.items():
    css = css.replace("url(" + k + ")", "url(" + v + ")")
    html = html.replace('href="' + k + '"', 'href="' + v + '"')
html = html.replace('<link rel="stylesheet" href="edition.css">', "<style>" + css + "</style>")
katex_css = (P / "revision-notes/assets/katex.min.css").read_text()
katex_css = re.sub(
    r"url\(fonts/([^)]*\.woff2)\)",
    lambda match: "url(" + uri(P / "revision-notes/assets/fonts" / match[1]) + ")",
    katex_css,
)
html = html.replace(
    '<link rel="stylesheet" href="revision-notes/assets/katex.min.css">',
    "<style>" + katex_css + "</style>",
)
mathlive_css = Path("node_modules/mathlive/mathlive-fonts.css").read_text()
mathlive_css = re.sub(
    r"url\(fonts/([^)]+)\)",
    lambda match: "url(" + uri(mathlive_fonts / match[1]) + ")",
    mathlive_css,
)
html = html.replace("</head>", "<style>" + mathlive_css + "</style></head>")
html = html.replace('<script src="local-exam-library/questions.js"></script>', '')
html = html.replace(
    "<body>",
    "<body><script>const embedded="
    + json.dumps({k: v for k, v in assets.items() if k.startswith(("art/", "instruments/"))})
    + ";</script>",
)
for script in ["icons", "data", "equations", "runtime"]:
    html = html.replace(
        f'<script src="{script}.js"></script>',
        "<script>" + (P / (script + ".js")).read_text() + "</script>",
    )
assert html.count('<script src="mathlive.js"></script>') == 1
assert html.count("<script src=") == 1
with zipfile.ZipFile(
    P / "AP_Physics_1_2027.zip.tmp", "w", compression=zipfile.ZIP_DEFLATED, compresslevel=8
) as z:
    z.write(P / "AP_Physics_1_Bilingual_Reference.pdf", "AP_Physics_1_Bilingual_Reference.pdf")
    z.writestr("AP_Physics_1_Henry_Huang.html", html)
    z.write(P / "mathlive.js", "mathlive.js")
    for p in (P / "fonts").glob("*.txt"):
        z.write(p, "licenses/" + p.name)
    z.write(P / "equations-LICENSE.txt", "licenses/katex.txt")
    z.write(P / "mathlive-LICENSE.txt", "licenses/mathlive.txt")
    for font in sorted(mathlive_fonts.iterdir()):
        z.write(font, "mathlive-fonts/" + font.name)
    with zipfile.ZipFile(P / "classic/AP_Physics_1_2027.zip") as original:
        for name in original.namelist():
            z.writestr("classic/"+name,original.read(name))
    for figure in sorted((dest / "figures").iterdir()):
        z.write(figure, figure.relative_to(P))
    for asset in sorted((P / "revision-notes").rglob("*")):
        if asset.is_file():
            z.write(asset, asset.relative_to(P))
    for src in slices:
        z.write(P / src, src, compress_type=zipfile.ZIP_STORED)
(P / "AP_Physics_1_2027.zip.tmp").replace(P / "AP_Physics_1_2027.zip")
archive = P / "AP_Physics_1_2027.zip"
for old in P.glob("offline-part-*.bin"):
    old.unlink()
parts = []
with archive.open("rb") as source:
    while chunk := source.read(8 * 1024 * 1024):
        name = f"offline-part-{len(parts):02d}.bin"
        (P / name).write_bytes(chunk)
        parts.append(name)
assert sum((P / part).stat().st_size for part in parts) == archive.stat().st_size
(P / "offline-parts.json").write_text(json.dumps({"release": version, "parts": parts, "bytes": archive.stat().st_size}))
(P / ".vercelignore").write_text("AP_Physics_1_2027.zip\n")
print("Offline practice ready.", len(slices), "page regions.")
