"""Compile a local, source-preserving bank. Run from the project root.

Each edition has its own option order and key. Only keep one member of a
duplicate family. Alternate references go in the audit, never into scoring.
"""

import csv
import json
import os
import re
import shutil
from collections import Counter, defaultdict
from pathlib import Path

if __package__:
    from .fingerprints import verify
else:
    from fingerprints import verify

HERE = Path(__file__).resolve().parent
CHECK = Path(".local-physics/check")
OUT = Path("dist/local-practice")


def publish_slices(bank):
    """Keep the staging cache private. Only expose the selected editions."""
    cache = CHECK.parent / "rendered/slices"
    dest = OUT / "slices"
    dest.mkdir(parents=True, exist_ok=True)
    names = {h + ".webp" for q in bank for h, _, _ in q["q"] + q["a"]}
    for name in sorted(names):
        src, dst = cache / name, dest / name
        if not src.is_file() or not src.stat().st_size:
            raise FileNotFoundError(f"Missing {src}. Re-render the private source PDFs.")
        if dst.exists() and src.samefile(dst):
            continue
        tmp = dst.with_suffix(".tmp")
        tmp.unlink(missing_ok=True)
        try:
            os.link(src, tmp)
        except OSError:
            shutil.copyfile(src, tmp)
        tmp.replace(dst)
    # The cache still retains all source renders, including alternate editions.
    # Only remove files in the generated namespace, never user-supplied files.
    for dst in dest.glob("*.webp"):
        if dst.name not in names and re.fullmatch(r"[a-f0-9]{18}\.webp", dst.name):
            dst.unlink()


def read_tags():
    result = {}
    for line in (HERE / "tags.txt").read_text().splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        parts = line.split()
        if not line[0].isspace():
            code = parts.pop(0)
            index = 0
        for tag in parts:
            index += 1
            key = f"{code}-{index}"
            assert key not in result and re.fullmatch(r"[1-8][1-9][1-3]|X", tag), (key, tag)
            result[key] = tag
    return result


def references():
    aliases = {}
    for line in (HERE / "equivalents.txt").read_text().splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        copy, primary = line.split()
        assert copy not in aliases
        aliases[copy] = primary
    return aliases


def read_parts():
    """Allow a student to practise a particular subpart of a longer response."""
    extra = {}
    for line in (HERE / "parts.txt").read_text().splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        key, *pairs = line.split()
        assert key not in extra and pairs
        parts = {}
        for pair in pairs:
            ref, letters = pair.split(":")
            assert ref not in parts and re.fullmatch(r"[a-iA-I1-6](?:[,–][a-iA-I1-6])*", letters), (
                pair
            )
            parts[ref] = letters
        extra[key] = parts
    return extra


def training_goals(bank):
    """Existing exam-guide links filter FRQs by the dominant task, including older problems."""
    goals = {}
    for line in (HERE / "frq_focus.txt").read_text().splitlines():
        if line.strip() and not line.startswith("#"):
            key, skill = line.split()
            assert key not in goals and skill in ("TBR", "ED", "MR", "QQT"), line
            goals[key] = skill
    assert set(goals) == {q["id"] for q in bank if q["kind"] == "FRQ"}
    for q in bank:
        if q["id"] in goals:
            q["focus"] = goals[q["id"]]
    # A variant has its own question/key, but it shares a selection penalty
    # with the other versions and their common-stimulus questions.
    by_id = {q["id"]: q for q in bank}
    families = {}
    for line in (HERE / "variants.txt").read_text().splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        members = line.split()
        assert len(members) > 1
        for key in members:
            item = by_id[key]
            group = item["group"] or key
            assert group not in families or families[group] == members[0]
            families[group] = members[0]
    for q in bank:
        group = q["group"] or q["id"]
        if group in families:
            q["group"] = families[group]
    return goals


def compile_bank():
    rows = []
    for source in ("cb", "wb"):
        current = json.loads((CHECK / (source + "-render.json")).read_text())
        verify(CHECK / (source + "-hashes.json"), current)
        rows.extend(current)
    tags = read_tags()
    raw = {r["id"]: r for r in rows}
    # WD-46 has a key but the book skips from question 45 to 47. We never try to grade that entry.
    assert len(rows) == len(raw) and set(tags) - set(raw) == {"WD-46"} and not set(raw) - set(tags)
    aliases = references()
    extra = read_parts()
    assert set(aliases).union(aliases.values()) <= set(raw)
    groups = defaultdict(list)
    for key, r in raw.items():
        if tags[key] == "X":
            continue
        original = key
        visited = set()
        while key in aliases:
            assert key not in visited, f"Reprint loop at {key}"
            visited.add(key)
            key = aliases[key]
            assert key != original and r["kind"] == raw[key]["kind"]
        assert tags[key] != "X", (key, original)
        groups[key].append(original)
    bank = []
    audit = []
    refs = {x.split("|")[0] for x in Path("materials/topics.txt").read_text().splitlines()}
    for key, members in groups.items():
        # A test booklet is preferable to a blinded guide. If the unit has no
        # explanation but a reprint does, use that entire edition including its key.
        canonical = raw[key]
        r = max(
            (raw[k] for k in members),
            key=lambda z: (z["src"] != "wb", bool(z["aimg"]), z["src"] == "cb", z is canonical),
        )
        tag = (
            tags[next((k for k in members if k.startswith("P")), key)]
            if r["kind"] == "MCQ"
            else tags[r["id"]]
        )
        ref = ".".join(tag[:2])
        assert ref in refs
        is_mc = r["kind"] == "MCQ"
        assert r["qimg"] and r["q"] and r["a"]
        if is_mc:
            if r["src"] == "wb":
                assert r["choices"] == {
                    "WK-51": "ABCDE",
                    "WK-5": "ABCE",
                    "WK-26": "BCDE",
                    "WD-8": "ABDE",
                }.get(r["id"], "ABCD")
            else:
                assert r["choices"] in ("ABCD", "ABCDE")
            assert 1 <= len(r["key"]) <= 2
            assert set(r["key"]) <= set(r["choices"]) and r["key"] == "".join(sorted(set(r["key"])))
            assert (len(r["key"]) == 2) == ("select two" in r["full"].lower()), r["id"]
        else:
            assert r["aimg"] and not r["key"] and not r["choices"]
        if r["src"] == "wb":
            assert max(z[0] for z in r["q"]) < 311
            assert not any(222 <= z[0] <= 269 for z in r["q"])
        if r["src"] == "pc" and is_mc:
            assert not re.search(r"\bAnswer [A-E]\b", r["full"])
        assert all(
            re.fullmatch("[a-f0-9]{18}", x[0]) and x[1] > 0 and x[2] > 0
            for x in r["qimg"] + r["aimg"]
        )
        # Only the chosen record's own identifying data reaches the local browser.
        rec = dict(
            id=r["id"],
            ref=ref,
            level=int(tag[-1]),
            kind=r["kind"],
            src=r["src"],
            page=r["q"][0][0],
            answerPage=r["a"][0][0],
            n=r["n"],
            group=r["group"],
            label=r.get("label", ""),
            file=Path(r["file"]).stem.split("_")[1] if r["src"] == "cb" else "",
            questionPdf=Path(r["file"]).name,
            guidePdf=Path(r["guide"]).name,
            q=r["qimg"],
            a=r["aimg"],
            key=r["key"],
            choices=r["choices"],
        )
        if r["id"] in extra:
            parts = extra.pop(r["id"])
            assert not is_mc and ref not in parts and set(parts) <= refs, r["id"]
            for label in parts.values():
                for letter in re.findall("[a-iA-I1-6]", label):
                    assert re.search(
                        rf"(?:\({letter}\)|\b{letter}\.|Part {letter}\b)", r["full"]
                    ), (r["id"], letter)
                    assert letter.lower() in r["qpos"] and letter.lower() in r["apos"], (
                        r["id"],
                        letter,
                    )
            rec["parts"] = parts
        if not is_mc and r["qpos"]:
            assert r["qpos"].keys() == r["apos"].keys(), (r["id"], r["qpos"], r["apos"])
            rec["positions"] = {
                letter: [qpos, r["apos"][letter]] for letter, qpos in r["qpos"].items()
            }
        bank.append(rec)
        audit.append(
            [
                r["id"],
                ref,
                rec["level"],
                r["kind"],
                r["file"],
                rec["page"],
                r["guide"],
                rec["answerPage"],
                r["n"],
                r["key"],
                " ".join(v for v in members if v != r["id"]),
                " ".join(f"{ref}:{part}" for ref, part in rec.get("parts", {}).items()),
            ]
        )
    goals = training_goals(bank)
    assert not extra, ("Check source editions for subparts", list(extra))
    assert refs == {r["ref"] for r in bank if r["kind"] == "MCQ"}
    assert len({tuple(i[0] for i in r["q"]) for r in bank}) == len(bank)
    with (CHECK.parent / "catalog.csv").open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(
            [
                "ID",
                "Topic",
                "Difficulty",
                "Format",
                "Question PDF",
                "Page",
                "Key PDF",
                "Key page",
                "Number",
                "Key",
                "Reprints",
                "Other topics and parts",
                "Primary FRQ focus",
            ]
        )
        writer.writerows([*row, goals.get(row[0], "")] for row in audit)
    publish_slices(bank)
    (OUT / "bank.json").write_text(json.dumps(bank, ensure_ascii=False, separators=(",", ":")))
    print(
        "Source items",
        len(raw),
        "held out",
        sum(t == "X" for k, t in tags.items() if k in raw),
        "reprints merged",
        sum(len(g) - 1 for g in groups.values()),
        "published locally",
        len(bank),
    )
    print(Counter((r["src"], r["kind"]) for r in bank))
    print(Counter(r["level"] for r in bank), "key only", sum(not r["a"] for r in bank))
    return bank


if __name__ == "__main__":
    compile_bank()
