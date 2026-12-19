"""Worked diagrams for the parts that explicitly ask for a drawing.

The accompanying text describes each figure. Use the same vector primitives
as the question diagrams so the figures also work in the offline reader.
"""
from tools.figures_fr_mechanics import Drawing, sprinter


def forces(*panels):
    """Each arrow is (label, dx, dy, optional horizontal offset) from its dot."""
    d = Drawing(200 * len(panels), 194 if len(panels) > 1 else 171)
    for i, (caption, vectors) in enumerate(panels):
        x, y = 100 + 200*i, 85
        if caption:
            d.text(x, 187, caption, 16)
        for label, dx, dy, *offset in vectors:
            start = x + (offset[0] if offset else 0)
            end = start + dx
            d.arrow(start, y, end, y+dy, head=8)
            if dx:
                d.text(end + (14 if dx > 0 else -14), y+dy+5, label, 17)
            else:
                d.text(end, y+dy+(18 if dy > 0 else -6), label, 16)
        if any(len(v) == 4 for v in vectors):
            d.path(f"M{x-25} {y}h50", 3)
        else:
            d.circle(x, y, 3.5)
    return d.svg()


def energy_graph(time=False):
    # 0.3 px/J, 3.5 px/m or 70 px/s. The two parabolas have zero initial slope.
    d = Drawing(390, 232)
    for i in range(6):
        y = 180-30*i
        d.path(f"M60 {y}H340", .7, "#c8c8c8")
        d.text(51, y+5, i*100, 14, "end")
    for i in range(5):
        x = 60+70*i
        d.path(f"M{x} 30V184", .7, "#c8c8c8")
        d.text(x, 199, i if time else 20*i, 14)
    d.arrow(60, 180, 370, 180)
    d.arrow(60, 180, 60, 9)
    d.text(202, 222, "Time (s)" if time else "Distance fallen (m)", 16)
    d.text(15, 104, "Energy (J)", 16, angle=-90)
    d.path("M60 84Q200 84 340 180" if time else "M60 84L340 180", 2)
    d.path("M60 126Q200 126 340 30" if time else "M60 126L340 30", 2)
    d.text(280, 130 if time else 151, "$U$", 17)
    d.text(280, 83 if time else 69, "$K$", 17)
    if not time:
        d.path("M60 30H340", 2)
        d.text(195, 23, "Total", 16)
    return d.svg()


def lever():
    d = Drawing(360, 166)
    d.block(22, 41, 316, 9)
    d.path("M180 50l-15 24h30Z")
    d.text(180, 95, "Pivot", 16)
    for x, label in [(126, "$r$"), (324, "$R$")]:
        d.arrow(180, 26, x, 26, 1.2, 6)
        d.path(f"M{x} 20V41", 1)
        d.text((180+x)/2, 20, label, 17)
    d.path("M180 20V41M126 50V68M324 50V68")
    d.block(97, 68, 58, 38, "Load", 16)
    d.arrow(126, 106, 126, 153)
    d.text(143, 146, "$W$", 17)
    d.block(314, 68, 20, 48)
    d.path("M324 68v7l-6 3 12 6 -12 6 12 6 -12 6 6 3v11", 1.4)
    d.text(304, 92, "Scale", 16, "end")
    d.arrow(324, 116, 324, 153)
    d.text(340, 146, "$F$", 17)
    return d.svg()


def build():
    weight = ("$mg$", 0, 55)
    normal = ("$N$", 0, -55)
    def single(*arrows):
        return forces(("", arrows))

    return {
        ("WFK-1", "d"): sprinter(solution=True),
        ("WFD-1", "a"): single(("$T$", 0, -60), weight, ("$f$_1", 0, 22, -25),
                                ("$f$_2", 0, 22, 25), ("$N$_1", 38, 0), ("$N$_2", -38, 0)),
        ("WFD-2", "b"): forces(
            ("10 kg", [normal, ("10g", 0, 55), ("$T$", 42, 0), ("$f$_k", -25, 0)]),
            ("5 kg", [("$T$", 0, -42), ("5g", 0, 52)])),
        ("WFD-3", "a"): forces(
            ("Hook", [("$T$_2", 0, -64), ("$T$_1", 0, 49, -22), ("$m₂g$", 0, 20, 22)]),
            ("Load", [("$T$_1", 0, -60), ("$m₁g$", 0, 50)])),
        ("WFE-11", "b"): single(weight, ("$T$", 28, -48), ("$N$", -24, -14), ("$f$_s", -9, 16)),
        ("WFD-6", "a"): single(normal, ("$M₁g$", 0, 55), ("$T$", 50, 0), ("$f$_s", -50, 0)),
        ("WFD-7", "a"): single(("$T$", 0, -60), ("$mg$", 0, 40)),
        ("WFD-11", "a"): single(weight, ("$T$", 12, -55)),
        ("WFS-4", "c"): lever(),
        ("WFE-13", "a"): single(weight, ("$T$_A", -24, -14), ("$T$_B", 24, -41)),
        ("WFC-1", "a"): single(normal, ("$Mg$", 0, 55), ("$f$_s", 52, 0)),
        ("WFC-1", "c"): single(("$Mg$", 0, 55), ("$N$", 32, -55)),
        ("WFC-3", "b"): single(("$Mg$", 0, 55), ("$T$", 58, -55)),
        ("WFC-4", "d"): single(("$mg$", 0, 22), ("$T$", -61, -22)),
        ("WFT-1", "a"): single(normal, weight, ("$F$", 44, 0), ("$f$_k", -44, 0)),
        ("WFE-1", "a"): single(weight, ("$T$", 52, -52)),
        ("WFS-1", "a"): single(("$mg$", 0, 34), ("$T$_1", -59, -34), ("$T$_2", 59, 0)),
        ("WFE-6", "a"): single(("$T$", 0, 60, -19), ("$mg$", 0, 15, 19)),
        ("WFE-7", "b"): energy_graph(),
        ("WFE-7", "c"): energy_graph(time=True),
        ("WFE-25", "b"): single(normal, weight, ("$f$_s", -25, 0)),
        ("WFP-14", "a"): forces(
            ("(i) Firing", [("Thrust", 0, -60), ("$mg$", 0, 22)]),
            ("(ii) Coasting", [("$mg$", 0, 22)]),
            ("(iii) Descending", [("Parachute pull", 0, -32), ("$mg$", 0, 22)])),
        ("WFS-8", "a"): single(normal, ("$Mg$", 0, 55), ("$F$_s", -49, 0), ("$F$_T", 49, 0)),
    }
