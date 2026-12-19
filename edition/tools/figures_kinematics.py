"""Kinematics diagrams for the WK practice questions.

All axes and curves live in SVG coordinates. The numeric plots below use
physical coordinates so shared points and straight segments remain exact.
"""

from html import escape
from math import atan2, cos, degrees, hypot, radians, sin, sqrt


class Drawing:
    def __init__(self, width, height):
        self.parts = [
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
            f'viewBox="0 0 {width} {height}" '
            'font-family="Times New Roman, Times, serif" fill="#141414" '
            'stroke-linecap="round" stroke-linejoin="round">',
            f'<rect width="{width}" height="{height}" fill="white"/>',
        ]

    def svg(self):
        return "".join(self.parts) + "</svg>"

    def path(self, d, w=2.6, dash="", color="#141414", fill="none"):
        style = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(
            f'<path d="{d}" stroke="{color}" stroke-width="{w}" fill="{fill}"{style}/>'
        )

    def line(self, x, y, x2, y2, w=1.55, **kw):
        self.path(f"M{x:g} {y:g}L{x2:g} {y2:g}", w, **kw)

    def circle(self, x, y, r=3.5, fill="#141414", w=1.3, dash=""):
        style = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(
            f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{fill}" '
            f'stroke="#141414" stroke-width="{w}"{style}/>'
        )

    def text(self, x, y, label, size=18, anchor="middle", angle=0):
        # Keep units upright. Mark only math symbols in $...$ as italic.
        content = "".join(
            f'<tspan font-style="italic">{s}</tspan>' if i % 2 else s
            for i, s in enumerate(escape(str(label)).split("$"))
        )
        transform = f' transform="rotate({angle:g} {x:g} {y:g})"' if angle else ""
        self.parts.append(
            f'<text x="{x:g}" y="{y:g}" text-anchor="{anchor}" '
            f'font-size="{size}"{transform}>{content}</text>'
        )

    def subscript(self, x, y, symbol, index, size=20, prefix=""):
        """Draw an italic symbol with a positioned, upright numeric subscript."""
        self.parts.append(
            f'<text x="{x:g}" y="{y:g}" text-anchor="middle" font-size="{size}">'
            f'{escape(prefix)}<tspan font-style="italic">{escape(symbol)}</tspan>'
            f'<tspan dy="{size * .24:g}" font-size="{size * .72:g}" '
            f'font-style="normal">{index}</tspan></text>'
        )

    def arrow(self, x, y, x2, y2, w=1.55, head=9):
        dx, dy = x2 - x, y2 - y
        length = hypot(dx, dy)
        u, v = head * dx / length, head * dy / length
        a, b = x2 - u, y2 - v
        self.line(x, y, a + u / 3, b + v / 3, w)
        self.path(
            f"M{x2:g} {y2:g}L{a-v*.39:g} {b+u*.39:g}L{a+v*.39:g} {b-u*.39:g}Z",
            0, fill="#141414",
        )


def objects():
    d = Drawing(526, 220)
    for x, name in ((52, "A"), (316, "B")):
        d.text(x + 66, 20, f"Object {name}", 20)
        d.text(x, 47, "$v$ (m/s)")
        d.text(x + 163, 137, "$t$ (s)", anchor="start")
        d.line(x, 55, x, 211)
        d.line(x - 4, 131, x + 155, 131)
        for v in (-2, -1, 1, 2):
            y = 131 - 32 * v
            d.line(x - 4, y, x + 3, y)
            if abs(v) == 2:
                d.text(x - 9, y + 6, "+1.0" if v > 0 else "−1.0", anchor="end")
        d.text(x - 9, 137, "$O$", anchor="end")
        for i in (1, 2):
            t = x + 64 * i
            d.line(t, 127, t, 135)
            shift = -19 if name == "A" else 0
            d.text(t + shift, 152, f"{i}.0")
    d.line(180, 131, 180, 195, 1.35, dash="5 5")
    d.path("M52 67H116V195H180")
    d.path("M316 67H444V131", 1.35, dash="5 5")
    d.path("M316 131Q395 131 444 67")
    return d.svg()


def changing_velocity():
    d = Drawing(446, 194)
    d.arrow(97, 184, 97, 6)
    d.arrow(97, 95, 363, 95)
    d.text(371, 101, "Time (s)", anchor="start")
    d.text(40, 51, "Velocity")
    d.text(40, 72, "(m/s)")
    for i in range(-2, 3):
        y = 95 - 31 * i
        d.line(93, y, 101, y)
        d.text(88, y + 6, str(i).replace("-", "−"), anchor="end")
    for i in range(1, 5):
        x = 97 + 60 * i
        d.line(x, 91, x, 99)
        d.text(x, 118, i)
    d.path("M97 95L127 126L217 33H277L337 95")
    return d.svg()


def cars():
    """Both lines cross at (20, v₀). Drop the guides from the exact endpoints."""
    d = Drawing(394, 300)
    d.arrow(38, 265, 38, 27)
    d.arrow(38, 265, 348, 265)
    d.text(38, 19, "$v$", 21)
    d.text(356, 271, "$t$ (s)", 19, "start")
    d.text(34, 285, "$O$", 20, "end")
    # Keep the left inset independent of the font's subscript glyph and width.
    d.parts.append(
        '<text x="11" y="161" font-size="21" aria-label="v₀">'
        '<tspan font-style="italic">v</tspan>'
        '<tspan x="22" dy="5" font-size="15" font-style="normal">0</tspan></text>'
    )
    for t in (10, 20, 30, 40):
        x = 38 + 7 * t
        d.line(x, 261, x, 269)
        d.text(x, 290, t, 19)
    for x, y in ((178, 157), (318, 49)):
        d.line(x, y, x, 265, 1.5, dash="6 5")
    d.line(38, 157, 345, 157, 2.65)
    d.line(38, 265, 318, 49, 2.65)
    d.text(104, 148, "Car $X$", 21)
    d.text(87, 211, "Car $Y$", 21, angle=degrees(atan2(-216, 280)))
    return d.svg()


def trajectory():
    def height(u):
        return 41 + 120 * ((u - 228) / 188) ** 2

    d = Drawing(456, 172)
    d.line(8, 161, 448, 161)
    d.path("M40 161Q228 -79 416 161", 1.9, dash="6 6")
    for x in (145, 331):
        d.arrow(x - 14, height(x - 14), x, height(x), 2, 13)
    for x, dx, dy, point in ((90, -14, -5, "P"), (228, 0, -13, "Q"), (366, 14, -5, "R")):
        y = height(x)
        d.circle(x, y, 4.2)
        d.text(x + dx, y + dy, f"${point}$", 20)
    return d.svg()


def directions():
    d = Drawing(404, 206)
    for x, num in ((98, 1), (306, 2)):
        for dx, dy, label in ((-1, 0, "W"), (1, 0, "E"), (0, -1, "N"), (0, 1, "S")):
            d.arrow(x, 87, x + dx * 69, 87 + dy * 62)
            d.text(x + dx * 84, 93 + dy * 77, label)
        d.subscript(x, 199, "t", num, 18, "Time ")
    d.arrow(98, 87, 98 + 44 * cos(radians(30)), 65, 3.4, 12)
    d.subscript(151, 65, "V", 1, 19)
    d.arrow(306, 87, 306, 43, 3.4, 12)
    d.subscript(328, 53, "V", 2, 19)
    return d.svg()


def roof():
    d = Drawing(198, 214)
    d.path("M6 35H108V166H190", 1.8)
    d.line(6, 166, 108, 166, 1.8)
    d.circle(33, 28, 6, "white", 1.8)
    d.arrow(46, 28, 82, 28, 2)
    d.arrow(34, 83, 34, 35)
    d.arrow(34, 117, 34, 166)
    d.text(34, 106, "10 m")
    d.line(140, 163.5, 154, 163.5, 4.5)
    d.text(166, 161, "$T$", 20)
    for x in (108, 147):
        d.line(x, 171, x, 193, 1.1)
    d.arrow(127, 184, 108, 184, 1.3, 7)
    d.arrow(127, 184, 147, 184, 1.3, 7)
    d.text(127, 209, "3 m")
    return d.svg()


def cliff():
    d = Drawing(328, 166)
    d.path("M7 57H72V157H321", 1.9)
    d.line(72, 57, 155, 57, 1.3, dash="5 4")
    d.arrow(72, 57, 147, 12, 2.35, 12)
    d.path("M111 57A39 39 0 0 0 105.44 36.94", 1.3)
    d.text(124, 52, "$θ$", 20)
    d.text(157, 19, "$v$", 21)
    return d.svg()


def tower():
    d = Drawing(162, 266)
    d.path("M14 243V13H34V243", 1.7)
    for i in range(10):
        y = 13 + 23 * i
        d.path(f"M14 {y}l20 23m0 -23l-20 23", 1.2, color="#757575")
    for x in range(21, 86, 9):
        d.line(x, 243, x - 8, 251, 1.1, color="#757575")
    d.line(14, 243, 86, 243)
    d.text(94, 249, "Ground", anchor="start")
    d.text(83, 19, "Top")
    for name, y in (("B", 50), ("A", 143)):
        d.circle(60, y, 6)
        d.text(76, y + 6, "Ball " + name, anchor="start")
    return d.svg()


def components():
    """Compare the four velocity triangles at a common component scale."""
    d = Drawing(816, 244)
    cases = (
        ("A", 1, 30, "28.9", "57.7"),
        ("B", 1, 45, "50", "70.7"),
        ("C", 2, 45, "50", "70.7"),
        ("D", 2, 60, "86.6", "100"),
    )
    for i, (label, mass, angle, vy, speed) in enumerate(cases):
        x, y = 76 + i * 204, 168
        top = y - float(vy) * 1.6
        d.arrow(x, y, x + 80, y, 1.35, 8)
        d.arrow(x, y, x, top, 1.35, 8)
        d.arrow(x, y, x + 80, top, 2, 10)
        d.text(x + 43, y + 22, "50 m/s")
        d.text(x - 9, min(y - 37, (y + top) / 2), f"{vy} m/s", 16, angle=-90)
        d.text(x + 80, top - 9, f"{speed} m/s")
        theta = radians(angle)
        d.path(f"M{x+36} {y}A36 36 0 0 0 {x+36*cos(theta):g} {y-36*sin(theta):g}", 1.15)
        d.text(x + 51, y - 6, f"{angle}°", 16)
        d.circle(x, y, 3.2)
        d.line(x - 5, y + 4, x - 25, y + 13, 1.2)
        d.text(x - 30, y + 19, f"{mass} kg", 17, "end")
        d.text(x + 20, 227, f"Cannon {label}", 20)
    return d.svg()


def motion_choices(n, choice=None):
    """Use identical axes and time scales for every alternative in a set."""
    if n == 7:
        d = Drawing(314, 160)
        for x, title in ((24, "$v$"), (182, "$a$")):
            d.arrow(x, 154, x, 25)
            d.arrow(x, 89, x + 105, 89)
            d.text(x, 17, title, 20)
            d.text(x + 115, 95, "$t$", 20)
            d.text(x - 5, 96, "$O$", 18, "end")
        up, down = (130, 48), (48, 130)
        v, a = ((down, down), (down, up), (up, (89, 89)), (down, (133, 133)))[choice]
        for x, (start, end) in ((24, v), (182, a)):
            d.line(x, start, x + 88, end, 3.3 if start == end else 2.6)
    elif n == 13:
        d = Drawing(324, 157)
        for x, title in ((36, "Distance"), (198, "Speed")):
            d.arrow(x, 150, x, 28)
            d.arrow(x - 23, 127, x + 105, 127)
            d.text(x + 6, 18, title, 19)
            d.text(x + 116, 133, "$t$", 20)
            d.text(x - 6, 146, "$O$", 17, "end")
        concave = "q6 -72 79 -74"
        convex = "q73 -2 79 -74"
        straight = "l79 -74"
        dist, speed = ((concave, straight), (concave, convex),
                       (straight, convex), (convex, straight))[choice]
        d.path("M36 127" + dist + "M198 127" + speed)
    elif n == 16:
        d = Drawing(277, 139)
        d.arrow(23, 132, 23, 27)
        d.arrow(7, 109, 250, 109)
        d.text(23, 18, "$v$" if choice is None else "$x$", 20)
        d.text(263, 115, "$t$", 20)
        d.text(18, 129, "$O$", 18, "end")
        for x in (69, 115, 161, 207):
            d.line(x, 106, x, 112, 1.2)
        # The dashed guides mark t = 1 and t = 3, in diagram units.
        curve, left, right = {
            None: ("L69 53H161L207 109", 53, 53),
            0: ("Q39 53 69 53H161Q191 53 207 109", 53, 53),
            1: ("Q63 109 69 53H161Q167 109 207 109", 53, 53),
            2: ("Q35 91 69 85L161 65Q195 59 207 41", 85, 65),
            3: ("Q46 109 69 97L161 49Q184 37 207 37", 97, 49),
        }[choice]
        for x, y in ((69, left), (161, right)):
            d.line(x, y, x, 109, 1.25, dash="4 4")
        d.path("M23 109" + curve)
    elif n == 18:
        d = Drawing(237, 168)
        d.arrow(25, 160, 25, 26)
        d.arrow(25, 92, 211, 92)
        d.text(25, 18, "$v$" if choice is None else "$x$", 20)
        d.text(223, 98, "$t$", 20)
        d.text(18, 98, "$O$", 17, "end")
        for x in (65, 105, 145, 185):
            d.line(x, 89, x, 95, 1.2)
        d.path({
            None: "M25 53H65C115 53 95 131 145 131H185",
            0: "M25 92L81 53Q105 37 129 53L185 92",
            1: "M25 92H76L80 144H130L134 92H185",
            2: "M25 52Q96 58 105 92Q114 58 185 52",
            3: "M25 92L76 47Q83 41 88 54L122 130Q127 143 134 137L185 92",
        }[choice], 2.9)
    elif n == 22:
        d = Drawing(185, 173)
        d.arrow(22, 144, 22, 10)
        d.arrow(22, 144, 178, 144)
        d.text(11, 37, "$s$", 20)
        d.text(151, 166, "$t$", 20)
        d.path("M22 144" + (
            "L49 104H79L99 144H117L133 85Q139 71 146 85L160 144",
            "L67 98H88L102 90L116 48Q122 36 133 46L152 144",
            "L45 108H65L80 144H98L112 85H120L132 51Q137 43 144 51L162 144",
            "L68 98H83L94 144H103L120 49Q128 32 141 49L160 144",
        )[choice])
    elif n == 25:
        d = Drawing(184, 153)
        d.line(26, 8, 26, 126)
        d.line(26, 126, 174, 126)
        d.text(12, 19, "$v$", 20)
        d.text(171, 146, "$t$", 20)
        d.text(13, 131, "0")
        d.text(26, 146, "0")
        d.path("M26 126" + (
            "C88 125 145 77 146 15",
            "Q65 126 96 95L159 32",
            "Q64 51 161 18",
            "L90 18H151",
        )[choice])
    elif n == 28:
        d = Drawing(155, 356)
        for i, title in enumerate(("Position", "Velocity", "Acceleration")):
            y = 60 + 118 * i
            d.text(19, y, title, 17, angle=-90)
            d.text(35, y + 5, "0", 16)
            d.line(45, y - 51, 45, y + 51, 1.85)
            d.line(45, y, 147, y, 1.85)
        d.path((
            "M45 60L147 14M45 150H147M45 251L147 296",
            "M45 14L147 60M45 206H147M45 296L147 329",
            "M45 60Q48 15 147 15M45 135L147 168M45 324H147",
            "M45 60Q48 15 147 15M45 178Q144 178 147 132M45 268H147",
        )[choice], 2.15)
    elif n in (42, 43):
        d = Drawing(207, 190)
        d.line(36, 8, 36, 94, 1.95)
        d.line(36, 94, 200, 94, 1.95)
        d.text(19, 50, "distance" if n == 42 else "acceleration", 16, angle=-90)
        d.text(35, 110, "(0, 0)", 13, "end")
        d.text(199, 112, "time", 16, "end")
        if n == 42:
            d.path((
                "M36 94Q71 -56 106 94Q141 -56 176 94",
                "M36 19C88 19 54 169 106 169S124 19 176 19",
                "M36 19Q100 25 106 94Q112 25 176 19",
                "M36 19L106 94L176 19",
            )[choice], 2.2)
        else:
            d.path((
                "M36 94L71 19L106 94L141 19L176 94",
                "M36 123H91L106 10L121 123H176",
                "M36 19L106 94L176 19",
                "M36 94L103 169L109 19L176 94",
            )[choice], 2.2)
    else:
        raise ValueError(n)
    return d.svg()


def plot(n):
    """Draw from physical units rather than fitting paths to display pixels."""
    # End time, lower/upper bound, display grid size, units between labels.
    xmax, ymin, ymax, dx, dy, tx, ty, quantity = {
        21: (6, 0, 6, 1, 1, 1, 1, "$a$ (m/s²)"),
        24: (60, 0, 4, 10, 1, 20, 2, "Distance (km)"),
        26: (8, -4, 4, 1, 2, 2, 2, "Acceleration (m/s²)"),
        30: (3, -2, 4, 1, 2, 1, 2, "Position (m)"),
        31: (3, -2, 4, .5, 1, 1, 2, "Velocity (m/s)"),
        47: (8, 0, 6, .5, .5, 1, 1, "Distance (m)"),
        52: (12, 0, 12, 2, 2, 2, 2, "Velocity (m/s)"),
        56: (10, -1.4, 3.4, .2, .2, 2, 1, "Position (m)"),
        59: (10, -1.4, 2.4, .2, .2, 2, 1, "Velocity (m/s)"),
        74: (10, -10, 10, 1, 2, 1, 5, "Velocity (m/s)"),
        76: (10, -10, 10, 1, 2, 1, 10, "Position (m)"),
    }[n]
    w, h = {
        21: (221, 221), 24: (300, 200), 26: (400, 194),
        30: (320, 160), 31: (276, 138), 47: (352, 264), 52: (218, 218),
        56: (500, 240), 59: (500, 190), 74: (360, 180), 76: (420, 210),
    }[n]
    left, top = 68, 26
    right, bottom = left + w, top + h
    plain_axes = n in (26, 30, 31)
    d = Drawing(right + 25, bottom + (44 if plain_axes else 55))

    def x(t):
        return left + w * t / xmax

    def y(value):
        return top + h * (ymax - value) / (ymax - ymin)

    def p(t, value):
        return f"{x(t):g} {y(value):g}"

    if n in (56, 59):
        # Dotted fifth-unit subdivisions, plus marks on the one-unit grid.
        for i in range(round((ymax - ymin) / dy) + 1):
            level = y(ymin + dy * i)
            d.line(left, level, right + .1, level, 1.45, dash=".05 9.95", color="#b5b5b5")
        for t in range(1, 11):
            for v in range(-1, int(ymax) + 1):
                d.line(x(t) - 2, y(v), x(t) + 2, y(v), 1.3, color="#676767")
                d.line(x(t), y(v) - 2, x(t), y(v) + 2, 1.3, color="#676767")
    elif not plain_axes:
        for i in range(1, round(xmax / dx) + 1):
            u = x(i * dx)
            d.line(u, top, u, bottom, 1.1, color="#aaa")
        for i in range(round((ymax - ymin) / dy) + 1):
            v = y(ymin + i * dy)
            d.line(left, v, right, v, 1.1, color="#aaa")
    if n == 21:
        d.arrow(left, bottom, left, top - 20)
        d.arrow(left, bottom, right + 20, bottom)
    else:
        overflow = 12 if plain_axes else 0
        d.line(left, top - overflow, left, bottom + overflow)
        d.line(left, y(0), right + overflow, y(0))
    for t in range(tx if plain_axes else 0, xmax + 1, tx):
        baseline = y(0) if plain_axes else bottom
        if not plain_axes:
            d.line(x(t), baseline, x(t), baseline + 4, 1.1)
        d.text(x(t), baseline + 23, t, 18)
    for i in range(int(ymin / ty), int(ymax / ty) + 1):
        v = i * ty
        if not plain_axes:
            d.line(left - 4, y(v), left, y(v), 1.1)
        d.text(left - 10, y(v) + 6, str(v).replace("-", "−"), 18, "end")
    if plain_axes:
        for i in range(1, round(xmax / dx) + 1):
            t = x(i * dx)
            d.line(t, y(0), t, y(0) + 6, 1.35)
        for i in range(round((ymax - ymin) / dy) + 1):
            v = y(ymin + dy * i)
            d.line(left - 5, v, left, v, 1.35)
    time = {21: "$t$ (s)", 24: "Time (min)"}.get(n, "Time (s)")
    d.text(left + w / 2, bottom + (36 if plain_axes else 47), time, 19)
    d.text(21, top + h / 2, quantity, 19, angle=-90)
    straight = {
        21: [(0, 5), (5, 0), (6, 0)],
        26: [(0, 0), (2, 4), (6, -4), (8, 0)],
        30: [(0, 4), (3, -2)],
        31: [(0, 2), (1, 4), (1.5, 4), (3, -2)],
        52: [(0, 0), (2, 6), (4, 6), (6, 10), (8, 10), (12, 0)],
        59: [(0, 0), (2, -1), (3, -1), (6, 2), (9, 2), (10, 0)],
        74: [(0, 8), (3, 8), (6, -4), (10, -4)],
    }
    if n in straight:
        path = "M" + "L".join(p(*point) for point in straight[n])
    elif n == 24:
        path = (
            f"M{p(0, 0)}C{p(12, 0)} {p(4, 2)} {p(17, 2)}L{p(25, 2)}"
            f"C{p(35, 2)} {p(30, 3.75)} {p(38, 3.75)}"
            f"C{p(46, 3.75)} {p(51, 0)} {p(60, 0)}"
        )
    elif n == 47:
        path = f"M{p(0, 0)}L{p(5, 4)}Q{p(6.5, 5.2)} {p(8, 5.4)}"
    elif n == 56:
        # Preserve the plateau endpoints and the changes in curvature.
        path = (
            f"M{p(0, 1)}L{p(2, 1.2)}Q{p(2.3, 1.23)} {p(2.5, 1.48)}"
            f"L{p(3.25, 2.35)}Q{p(3.4, 2.5)} {p(3.6, 2.5)}L{p(4.8, 2.5)}"
            f"Q{p(4.94, 2.5)} {p(5.05, 2.38)}L{p(5.8, 1.59)}"
            f"Q{p(5.98, 1.4)} {p(6.2, 1.4)}L{p(6.9, 1.4)}"
            f"Q{p(7.1, 1.4)} {p(7.27, 1.1356)}L{p(8.4, -.6222)}"
            f"Q{p(8.5, -.778)} {p(8.8, -.83)}L{p(10, -1)}"
        )
    elif n == 76:
        path = (
            f"M{p(0, 4)}L{p(2, 4)}L{p(3.6, -2.4)}"
            f"C{p(4.3, -5.2)} {p(3.55, -8)} {p(5, -8)}L{p(7, -8)}L{p(10, -4)}"
        )
    d.path(path, 3.1)
    return d.svg()


def duck():
    d = Drawing(318, 187)
    d.line(35, 8, 35, 151)
    d.line(35, 151, 310, 151)
    d.text(16, 74, "Velocity", angle=-90)
    d.text(153, 176, "Time")
    d.text(22, 157, "0")
    d.text(35, 174, "0")
    d.path("M35 126L130 63Q141 56 149 62C167 75 180 38 195 38"
           "C209 38 216 108 226 108H266Q274 108 287 151")
    for x, y, name in ((81, 95.5, "A"), (195, 38, "B"), (249, 108, "C"), (287, 151, "D")):
        d.circle(x, y, 3)
        d.text(x + (9 if name == "D" else 0), y - 9, name)
    return d.svg()


def five_graphs():
    d = Drawing(772, 168)
    for i, (name, title) in enumerate(zip(
        ("I", "II", "III", "IV", "V"),
        ("distance", "speed", "acceleration", "speed", "acceleration"),
    )):
        x = i * 154 + 30
        d.text(x + 45, 19, "Graph " + name, 19)
        d.text(x - 13, 81, title, 17, angle=-90)
        d.text(x + 58, 160, "time", 17)
        d.path(f"M{x} 30V137h115", 1.7)
        d.line(x, 137 if i < 3 else 59, x + 99, 45 if i < 3 else 59, 2.4)
    return d.svg()


def car(d, x, y, ghost=False):
    """The front of each car aligns to the recorded position."""
    dash = "2 3" if ghost else ""
    d.path(f"M{x-33} {y-4}v-6l6 -8h13l6 6h5l3 3v5Z", 1.55, dash=dash, fill="white")
    for dx in (-25, -7):
        d.circle(x + dx, y - 4, 3.5, "white", 1.45, dash)


def three_cars():
    d = Drawing(816, 289)
    locations = (
        (0, 14, 26, 34, 38, 40),
        (0, 10, 20, 30, 40, 50),
        (0, 2, 8, 18, 32, 50),
    )
    for i, row in enumerate(locations):
        y = 46 + 102 * i
        d.text(42, y - 19, "Moving" if i < 2 else "Stopped", 18)
        d.text(42, y + 2, f"car #{i + 1}", 18)
        d.line(90, y, 794, y)
        car(d, 130, y)
        for pos in range(0, 51, 10):
            x = 130 + 13 * pos
            d.line(x, y, x, y + 6, 1.3)
            d.text(x, y + 24, f"{pos} m")
        for sub, pos in enumerate(row):
            x = 130 + 13 * pos
            d.subscript(x, y - 30, "t", sub)
            if pos:
                d.arrow(x, y - 19, x, y, 1.2, 7)
    return d.svg()


def cart():
    d = Drawing(792, 96)
    d.line(8, 32, 779, 32)
    for i, pos in enumerate((0, 6, 24, 54, 96)):
        x = 49 + 7.4 * pos
        car(d, x, 32, i != 4)
        d.line(x, 32, x, 39, 1.4)
        d.text(x, 59, f"{pos} cm" if i else "Start", 18)
        d.text(x, 85, f"0.{i} s" if i else "0 s", 18)
    return d.svg()


def rolling_ball():
    d = Drawing(793, 97)
    d.text(8, 22, "Time", 19, "start")
    d.text(8, 81, "Position", 19, "start")
    d.line(108, 48, 766, 48)
    for i in range(6):
        pos = i * i
        x = 108 + 25.5 * pos
        d.circle(x, 40, 6.5, "white" if i else "#141414", 1.5, "2 3" if i else "")
        d.line(x, 48, x, 57, 1.2)
        # Stagger the two first labels away from the closely spaced marks.
        offset = -10 if i == 0 else 10 if i == 1 else 0
        d.text(x + offset, 22, f"{i} s", 18)
        d.text(x + offset, 81, f"{pos} cm", 18)
    return d.svg()


def stones():
    d = Drawing(212, 199)
    for i, name in enumerate(("I", "II", "III"), 1):
        x = i * 72 - 38
        d.circle(x, 128, 8.5 * sqrt(i))
        d.arrow(x, 109, x, 109 - 33 * i, 1.8)
        d.text(x - 7, 133 - 33 * i, f"{i}$v$", 19, "end")
        d.text(x, 166, f"{i}$m$", 20)
        d.text(x, 190, name, 19)
    return d.svg()


def bounce():
    d = Drawing(310, 189)
    d.path("M82 9Q92 66 97 156Q152 -64 207 156Q246 46 285 156", 2.1)
    d.text(8, 178, "Bounce", anchor="start")
    for i, x in enumerate((97, 207, 285), 1):
        d.text(x, 178, i)
    return d.svg()


def circle_track():
    d = Drawing(264, 218)
    d.circle(132, 109, 101, "white", 1.7)
    d.line(31, 109, 233, 109, 1.25, dash="4 4", color="#565656")
    for x, name, dx in ((31, "Q", -19), (233, "P", 18)):
        d.circle(x, 109, 3)
        d.text(x + dx, 115, name, 19)
    for i in range(4):
        theta = radians(90 * i + 17)
        x, y = 132 + 83 * cos(theta), 109 - 83 * sin(theta)
        start = radians(90 * i - 19)
        d.path(f"M{132+83*cos(start):g} {109-83*sin(start):g}A83 83 0 0 0 {x:g} {y:g}", 1.4)
        d.arrow(x, y, x - 8 * sin(theta), y - 8 * cos(theta), 1.4, 8)
    return d.svg()


def free_fall():
    d = Drawing(212, 164)
    d.path("M8 9Q105 9 202 155", 1.9, dash="8 6")
    d.circle(105, 45.5, 3.2)
    d.text(92, 65, "$P$", 20)
    return d.svg()


def build():
    """Return one SVG per diagram slot, reusing shared stimulus graphics."""
    figures = {}
    for numbers, svg in [
        ((1, 2, 3), objects()),
        ((4,), changing_velocity()),
        ((8, 9), trajectory()),
        ((11, 12), cars()),
        ((14,), directions()),
        ((16,), motion_choices(16)),
        ((17,), roof()),
        ((18,), motion_choices(18)),
        ((20,), cliff()),
        ((21,), plot(21)),
        ((24,), plot(24)),
        ((26, 27), plot(26)),
        ((30,), plot(30)),
        ((31,), plot(31)),
        ((33,), tower()),
        ((34,), components()),
        ((41,), duck()),
        ((44, 45, 46), three_cars()),
        ((47, 48), plot(47)),
        ((50, 51), cart()),
        ((52, 53), plot(52)),
        ((56, 57, 58), plot(56)),
        ((59, 60), plot(59)),
        ((62,), five_graphs()),
        ((63, 64), rolling_ball()),
        ((65,), stones()),
        ((66,), bounce()),
        ((72, 73), circle_track()),
        ((74, 75), plot(74)),
        ((76,), plot(76)),
        ((77,), free_fall()),
    ]:
        for n in numbers:
            figures[f"WK-{n}:context:0"] = svg
    for n in (7, 13, 16, 18, 22, 25, 28, 42, 43):
        for i, letter in enumerate("ABCD"):
            figures[f"WK-{n}:{letter}:0"] = motion_choices(n, i)
    return figures
