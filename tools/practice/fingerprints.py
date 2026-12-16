"""Safeguard question and key pairing when local source documents change."""

import hashlib
import json
from functools import lru_cache
from pathlib import Path


@lru_cache(None)
def sha(filename):
    with open(filename, "rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def verify(expected_path, rows):
    expected = json.loads(Path(expected_path).read_text())
    sources = sorted({r[field] for r in rows for field in ("file", "guide")})
    actual = {path: sha(path) for path in sources}
    changed = [p for p, s in actual.items() if expected.get(p) != s]
    if changed:
        raise ValueError(
            "The PDF sources changed. Re-index and check the question numbers and keys. See LOCAL_PRACTICE.md. "
            + ", ".join(changed[:5])
        )
    return actual
