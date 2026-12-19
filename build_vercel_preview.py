"""Build a preview from the frozen wlsa-ap1.vercel.app edition and local notes."""

from pathlib import Path
import hashlib
import json
import shutil
import subprocess
import sys
import zipfile


ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"
BASE = ROOT / "vercel-baseline"
NOTES = ROOT / "revision-notes"
OVERLAY = ROOT / "vercel-overlay"

# The frozen Vercel edition predates the positioned subscripts in these
# kinematics drawings. Keep its question data and replace only the three SVGs.
KINEMATICS_FIGURES = {
    "2d3a83c58bfbf7a888aa.svg": "b4d1300cfc4fe430555f.svg",  # v₀
    "f117997f90e921a32dac.svg": "15c67399254d982cdac0.svg",  # Time t₁/t₂, V₁/V₂
    "faedd91f9f48f482f734.svg": "78a6b522030b2eccc682.svg",  # three cars
}


def patch_runtime(source: str) -> str:
    changes = (
        ("const nav={home:'Overview',concepts:'Concepts',models:",
         "const nav={home:'Overview',concepts:'Concepts',revision:'Full textbook notes',models:", 1),
        ("const nav={home:'复习总览',concepts:'核心概念',models:",
         "const nav={home:'复习总览',concepts:'核心概念',revision:'教材原文笔记',models:", 1),
        ("concepts:list,formulas:list", "concepts:list,revision:revisionUI.view,formulas:list", 2),
        ("concepts:ic('BookOpen',19),saved:", "concepts:ic('BookOpen',19),revision:ic('BookOpen',19),saved:", 2),
        ("['home','concepts','models','formulas']", "['home','concepts','revision','models','formulas']", 2),
    )
    for before, after, count in changes:
        assert source.count(before) == count, (before, source.count(before))
        source = source.replace(before, after)
    marker = "window.addEventListener('hashchange',()=>render());\nrender();"
    assert source.count(marker) == 2, source.count(marker)
    reader = (OVERLAY / "revision.js").read_text()
    return source.replace(marker, reader + "\n" + marker)


def patch_head(source: str) -> str:
    assert source.count("</head>") == 1
    css = (OVERLAY / "revision.css").read_text()
    extra = '<link rel="stylesheet" href="revision-notes/assets/katex.min.css"><style>' + css + '</style>'
    return source.replace("</head>", extra + "</head>", 1)


# Build the repository's ordinary artifacts first. They supply its unchanged
# branding, fonts and diagrams and remain available to the existing test suite.
subprocess.run([sys.executable, "build.py"], cwd=ROOT, check=True)
updated_figures = {}
for old, new in KINEMATICS_FIGURES.items():
    payload = (DIST / "local-practice/figures" / new).read_bytes()
    assert hashlib.sha256(payload).hexdigest()[:20] + ".svg" == new, new
    updated_figures[new] = payload

# Replace the site entry points with the live Vercel edition (release 3a66c1).
for name in ("index.html", "edition.css", "icons.js", "data.js", "runtime.js", "refresh.js", "release.json"):
    shutil.copyfile(BASE / name, DIST / name)
library = DIST / "local-exam-library"
library.mkdir(exist_ok=True)
shutil.copyfile(BASE / "local-exam-library/questions.js", library / "questions.js")
data_file = DIST / "data.js"
data_source = data_file.read_text()
for old, new in KINEMATICS_FIGURES.items():
    assert old in data_source, old
    data_source = data_source.replace(old, new)
data_file.write_text(data_source)

# The live download contains the matching practice figures and classic guide.
with zipfile.ZipFile(BASE / "AP_Physics_1_2027.zip") as archive:
    for name in ("local-practice", "classic", "licenses"):
        folder = DIST / name
        if folder.exists():
            shutil.rmtree(folder)
    for member in archive.infolist():
        name = member.filename
        if not (name.startswith(("local-practice/", "classic/", "licenses/")) or name == "AP_Physics_1_Bilingual_Reference.pdf"):
            continue
        target = DIST / name
        if member.is_dir():
            target.mkdir(parents=True, exist_ok=True)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(archive.read(member))
figure_dir = DIST / "local-practice/figures"
for old, new in KINEMATICS_FIGURES.items():
    (figure_dir / old).unlink()
    (figure_dir / new).write_bytes(updated_figures[new])

source = (NOTES / "book-data.js").read_text()
assert source.startswith("export const chapters = ")
chapters = source.split(";\nexport const pages = ", 1)[0].replace("export const chapters = ", "window.REVISION_CHAPTERS = ", 1)
chapters = chapters.replace("revision-figures/", "revision-notes/revision-figures/").replace("assets/", "revision-notes/assets/")
reader = DIST / "revision-notes"
if reader.exists():
    shutil.rmtree(reader)
shutil.copytree(NOTES, reader, ignore=lambda folder, names: {"book-data.js"} if Path(folder) == NOTES else set())
(reader / "data.js").write_text(chapters + ";\n")

(DIST / "index.html").write_text(patch_head((DIST / "index.html").read_text()))
(DIST / "runtime.js").write_text(patch_runtime((DIST / "runtime.js").read_text()))
(DIST / "vercel.json").write_text((OVERLAY / "vercel.json").read_text())

# The page and practice data changed, so give the overlay its own release ID.
# This also makes the browser reload data.js and the revised figure references.
release_file = DIST / "release.json"
release = json.loads(release_file.read_text())
base_release = release["release"]
digest = hashlib.sha256(
    (DIST / "index.html").read_bytes()
    + (DIST / "data.js").read_bytes()
    + (DIST / "runtime.js").read_bytes()
    + b"".join(updated_figures[name] for name in sorted(updated_figures))
).hexdigest()[:16]
index = (DIST / "index.html").read_text()
assert index.count(base_release) >= 2
(DIST / "index.html").write_text(index.replace(base_release, digest))
release["release"] = digest
release_file.write_text(json.dumps(release))

# Patch the live edition's offline HTML, then include the locally hosted notes.
offline = DIST / "AP_Physics_1_2027.zip"
with zipfile.ZipFile(BASE / "AP_Physics_1_2027.zip") as original, zipfile.ZipFile(offline, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=8) as output:
    for member in original.infolist():
        if member.filename in {"local-practice/figures/" + old for old in KINEMATICS_FIGURES}:
            continue
        data = original.read(member)
        if member.filename == "AP_Physics_1_Henry_Huang.html":
            html = patch_runtime(patch_head(data.decode()))
            for old, new in KINEMATICS_FIGURES.items():
                assert old in html, old
                html = html.replace(old, new)
            html = html.replace(base_release, digest)
            data = html.encode()
        output.writestr(member, data)
    for new, payload in updated_figures.items():
        output.writestr("local-practice/figures/" + new, payload)
    for asset in sorted(reader.rglob("*")):
        if asset.is_file():
            output.write(asset, asset.relative_to(DIST))

print("Vercel edition preview ready:", len(list(reader.rglob("*"))), "note assets")
