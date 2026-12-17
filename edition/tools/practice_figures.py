"""Build the offline figure catalog. Transcript locations are stable source references."""
from hashlib import sha256
from pathlib import Path
from xml.etree import ElementTree as ET

from . import (figures_kinematics, figures_dynamics, figures_energy, figures_orbits,
               figures_rotation, figures_fr_energy, figures_fr_mechanics)

# Only these illustrations are non-quantitative. Keep measurement diagrams in SVG.
ILLUSTRATIONS = {
    "WD-30:context:0": ("truck.jpg", 540, 180),
    "WFP-17:stem:0": ("skaters.jpg", 224, 336),
}


def build_figures(destination):
    destination.mkdir(parents=True)
    catalog = {}
    for module in (figures_kinematics, figures_dynamics, figures_energy, figures_orbits,
                   figures_rotation, figures_fr_energy, figures_fr_mechanics):
        drawings = module.build()
        assert catalog.keys().isdisjoint(drawings), module.__name__
        for key, drawing in drawings.items():
            if key in ILLUSTRATIONS:
                filename, width, height = ILLUSTRATIONS[key]
                payload = (Path("materials/illustrations") / filename).read_bytes()
                assert payload.startswith(b"\xff\xd8\xff"), key
                extension = ".jpg"
            elif not drawing:
                assert key in {"WT-7:context:1", "WD-32:context:1"}, key
                catalog[key] = None
                continue
            else:
                root = ET.fromstring(drawing)
                assert root.tag == "{http://www.w3.org/2000/svg}svg", key
                x, y, width, height = map(float, root.attrib["viewBox"].split())
                assert x == y == 0 and 0 < width < 5000 and 0 < height < 5000, key
                for node in root.iter():
                    assert node.tag.split("}")[-1] not in {"script", "image", "foreignObject"}, key
                    assert not any(a.startswith("on") or a.endswith("href") and not v.startswith("#")
                                   for a, v in node.attrib.items()), key
                payload = drawing.encode("utf8")
                extension = ".svg"
            filename = sha256(payload).hexdigest()[:20] + extension
            (destination / filename).write_bytes(payload)
            catalog[key] = dict(file=filename, width=width, height=height)
    return catalog
