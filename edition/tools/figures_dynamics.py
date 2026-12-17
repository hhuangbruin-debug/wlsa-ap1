"""Standalone vector figures for Dynamics. All coordinates are in SVG user units."""

from html import escape
from math import cos, hypot, radians, sin


INK = "#171717"
GRAY = "#767676"
PALE = "#f0f0f0"


class Drawing:
    """Small collection of shared conventions for mechanical diagrams."""

    def __init__(self, width, height):
        self.w, self.h = width, height
        self.elements = []

    def svg(self):
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" '
            f'viewBox="0 0 {self.w} {self.h}">'
            '<rect width="100%" height="100%" fill="white"/>'
            f'<g fill="none" stroke="{INK}" stroke-width="1.8" '
            'stroke-linejoin="round" stroke-linecap="round" '
            'font-family="Times New Roman,Times,serif">'
            + "".join(self.elements) + "</g></svg>"
        )

    def path(self, d, width=1.8, color=INK, fill="none", dashed=False):
        dash = ' stroke-dasharray="6 5"' if dashed else ""
        self.elements.append(
            f'<path d="{d}" fill="{fill}" stroke="{color}" stroke-width="{width}"{dash}/>'
        )

    def line(self, x, y, u, v, **style):
        self.path(f"M{x:g} {y:g}L{u:g} {v:g}", **style)

    def arrow(self, x, y, u, v, head=13, width=2.4):
        # End the shaft inside the head so that even inclined tips stay sharp.
        length = hypot(u - x, v - y)
        dx, dy = head * (u - x) / length, head * (v - y) / length
        self.line(x, y, u - .8 * dx, v - .8 * dy, width=width)
        self.path(f"M{u:g} {v:g}l{-dx+.34*dy:g} {-dy-.34*dx:g}"
                  f"l{-.68*dy:g} {.68*dx:g}Z", 0, fill=INK)

    def angle(self, x, y, radius, start, end):
        """Short arc from start to end, measured counterclockwise from +x."""
        def point(deg):
            return f"{x+radius*cos(radians(deg)):g} {y-radius*sin(radians(deg)):g}"
        self.path(f"M{point(start)}A{radius} {radius} 0 0 0 {point(end)}", 1.5)

    def dot(self, x, y, r=3, fill=INK, width=0):
        self.elements.append(
            f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke-width="{width}"/>'
        )

    def wheel(self, x, y, r):
        self.dot(x, y, r, "white", 1.8)
        self.dot(x, y, min(3, r * .23))

    def text(self, x, y, label, size=20, italic=False, anchor="middle", rotation=0):
        # Labels use _ for a single subscript and ^ for a superscript.
        sub = ""
        for char, offset in (("_", .23), ("^", -.38)):
            if char in label:
                label, index = label.split(char)
                sub = f'<tspan dy="{size*offset:g}" font-size="{size*.72:g}"'
                if index.isdigit():
                    sub += ' font-style="normal"'
                sub += f">{index}</tspan>"
                break
        label = "".join(
            f'<tspan font-style="italic">{part}</tspan>' if i % 2 else part
            for i, part in enumerate(escape(label).split("$"))
        )
        style = ' font-style="italic"' if italic else ""
        if rotation:
            style += f' transform="rotate({rotation} {x} {y})"'
        self.elements.append(
            f'<text x="{x}" y="{y}" font-size="{size}" stroke="none" fill="{INK}" '
            f'text-anchor="{anchor}"{style}>{label}{sub}</text>'
        )

    def var(self, x, y, label, size=21):
        self.text(x, y, label, size, italic=True)

    def box(self, x, y, w, h, label="", *, fill="white", size=20, italic=False):
        self.elements.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>')
        if label:
            self.text(x + w/2, y + h/2 + .32*size, label, size, italic)

    def surface(self, x, y, end, *, ceiling=False):
        """Horizontal support with hatching on its solid side."""
        hatch = 9 if ceiling else -9
        for at in range(x+5, end-4, 10):
            self.line(at-hatch/2, y, at+hatch/2, y-hatch, color=GRAY, width=1.15)
        self.line(x, y, end, y, width=2.2)


def hanging_ball():
    d = Drawing(312, 148)
    d.surface(8, 18, 304, ceiling=True)
    d.path("M45 18L250 106L272 18")
    d.var(135, 84, "T_1")
    d.var(286, 78, "T_2")
    d.dot(250, 106, 11)
    d.var(274, 131, "m")
    return d.svg()


def incline():
    d = Drawing(302, 177)
    d.path("M293 161H12L272 10.89")
    d.elements.append('<g transform="translate(152 80.17) rotate(-30)">')
    d.box(-34, -46, 68, 46)
    d.arrow(-46, -22, -110, -22)
    d.elements.append("</g>")
    d.text(140.5, 66, "2 kg", 19)
    d.angle(12, 161, 111, 0, 30)
    d.text(147, 132, "30°")
    return d.svg()


def inclined_forces(choice):
    d = Drawing(152, 172)
    d.elements.append('<g transform="translate(76 82) rotate(-30)">')
    d.box(-26, -20, 52, 40)
    d.elements.append("</g>")
    if choice in "AB":
        d.arrow(76, 82, 76, 29)
        d.var(76, 22, "N")
    else:
        d.arrow(76, 82, 46, 30)
        d.var(38, 24, "N")
    if choice == "A":
        d.arrow(76, 82, 31, 108)
        d.var(19, 118, "f")
    else:
        d.arrow(76, 82, 121, 56)
        d.var(132, 57, "f")
    if choice in "AC":
        d.arrow(76, 82, 109, 139)
        d.var(116, 160, "W")
    else:
        d.arrow(76, 82, 76, 144)
        d.var(76, 165, "W")
    d.dot(76, 82)
    return d.svg()


def connected_blocks(tension=False):
    d = Drawing(402, 99)
    if tension:
        d.line(9, 81, 393, 81)
        d.text(168, 42, "2 N")
        d.box(49, 29, 82, 52, "1 kg")
        d.box(205, 19, 108, 62, "3 kg")
        d.line(131, 55, 205, 55)
        d.arrow(313, 55, 389, 55)
        d.var(366, 40, "F")
    else:
        d.surface(9, 81, 393)
        d.box(38, 17, 88, 64, "1 kg")
        d.box(189, 17, 88, 64, "2 kg")
        d.line(126, 49, 189, 49)
        d.arrow(277, 49, 362, 49)
        d.var(378, 55, "F")
    return d.svg()


def oblique_pull(friction=False):
    d = Drawing(366, 199)
    if friction:
        d.surface(45, 176, 356)
        d.box(95, 115, 110, 61, "m", italic=True)
        d.line(205, 115, 329, 115, dashed=True, width=1.5)
        d.arrow(205, 115, 315, 25)
        d.var(329, 25, "F")
        d.angle(205, 115, 49, 0, 39)
        d.var(265, 99, "ϕ")
        d.arrow(95, 176, 24, 176)
        d.var(14, 181, "f")
    else:
        d.line(8, 157, 358, 157)
        d.box(61, 89, 140, 68, "W", italic=True)
        d.line(201, 89, 336, 89, width=1.5, dashed=True)
        d.arrow(201, 89, 334, 12)
        d.var(257, 39, "F")
        d.angle(201, 89, 48, 0, 30)
        d.var(261, 81, "θ")
        d.arrow(86, 177, 169, 177)
        d.var(182, 184, "v")
    return d.svg()


def rope():
    d = Drawing(238, 250)
    d.surface(9, 17, 229, ceiling=True)
    d.path("M116 17V31A12 12 0 1 0 131 45H125A6 6 0 1 1 119 39Q122 39 122 36V17Z",
           1.7, fill=PALE)
    d.box(114, 52, 10, 132)
    for y in range(52, 179, 7):
        d.line(114, y, 124, y+6, width=1.3)
    d.box(80, 184, 78, 56)
    return d.svg()


def symmetric_strings():
    d = Drawing(248, 306)
    d.surface(8, 18, 240, ceiling=True)
    d.line(124, 18, 124, 147, color=GRAY, width=1.3, dashed=True)
    d.path("M70 18L124 161L178 18")
    d.angle(124, 161, 99, 69.3, 110.7)
    d.var(103, 52, "θ")
    d.var(145, 52, "θ")
    d.path("M124 193V181A10 10 0 1 1 134 171", 3)
    d.box(93, 193, 62, 54)
    d.arrow(124, 247, 124, 275)
    d.var(124, 296, "W")
    return d.svg()


def table_pulley(tension=False):
    d = Drawing(306, 168)
    if tension:
        d.surface(12, 55, 242)
        d.path("M12 64H242V55M12 91H221M221 64V158M200 91V145")
        d.var(233, 23, "T")
    else:
        d.surface(12, 55, 242)
        d.line(242, 55, 242, 158, width=2.2)
        for y in range(60, 156, 10):
            d.line(233, y+8, 242, y, color=GRAY, width=1.15)
    d.box(68, 11, 73, 44, "M_1" if tension else "3$m$", italic=tension)
    d.line(242, 55, 262, 44, width=2.4)
    d.wheel(262, 44, 11)
    d.path("M141 33H262A11 11 0 0 1 273 44V101")
    d.box(252, 101, 42, 42, "M_2" if tension else "m", italic=True)
    return d.svg()


def dimensioned_incline():
    d = Drawing(320, 270)
    d.path("M62 230L270 74V230Z")
    d.elements.append('<g transform="translate(270 74) rotate(-36.869898)">')
    d.box(-34, -34, 34, 34)
    d.elements.append("</g>")
    d.angle(62, 230, 54, 0, 36.87)
    d.text(142, 211, "37°")
    # The dimension lines are parallel to the sides of the 3:4:5 triangle.
    d.path("M62 236V261M270 236V261M278 74H304M278 230H304M10 161L22 177M218 5L230 21", 1.4)
    for x, y, u, v in ((141, 249, 62, 249), (191, 249, 270, 249),
                        (291, 131, 291, 74), (291, 173, 291, 230),
                        (100, 106, 16, 169), (140, 76, 224, 13)):
        d.arrow(x, y, u, v, 11, 1.6)
    d.text(166, 255, "4 m")
    d.text(291, 159, "3 m")
    d.text(120, 97, "5 m")
    return d.svg()


def pulled_cart():
    d = Drawing(397, 242)
    d.surface(12, 222, 385)
    d.box(141, 153, 123, 52)
    d.text(202, 182, "10 kg")
    d.wheel(171, 205, 17)
    d.wheel(234, 205, 17)
    d.line(141, 179, 33, 179, width=1.4, dashed=True)
    d.arrow(141, 179, 54, 28)
    d.angle(141, 179, 54, 120, 180)
    d.text(77, 148, "60°")
    d.text(39, 22, "30 N")
    d.arrow(264, 179, 322, 179)
    d.text(355, 185, "10 N")
    return d.svg()


def time_plot(choice=""):
    if choice:
        d = Drawing(155, 155)
        d.arrow(23, 130, 134, 130, 9, 1.6)
        d.arrow(23, 130, 23, 22, 9, 1.6)
        d.var(13, 146, "O", 17)
        d.var(23, 17, "F", 17)
        d.var(142, 135, "t", 17)
        curves = {
            "A": "M23 130L124 30",
            "B": "M23 130C75 128 113 105 124 30",
            "C": "M28 30C35 93 64 120 124 125",
            "D": "M23 130Q50 30 124 30",
        }
        d.path(curves[choice], 2.4)
    else:
        d = Drawing(283, 210)
        d.arrow(27, 182, 196, 182, 11, 1.9)
        d.arrow(27, 182, 27, 25, 11, 1.9)
        d.var(15, 201, "O")
        d.var(27, 18, "v")
        d.var(207, 188, "t")
        d.path("M27 182Q105 182 183 26", 2.6)
        d.text(224, 102, "$v$ ∝ $t$^2", 22)
    return d.svg()


def struck_ball():
    d = Drawing(267, 151)
    d.path("M25 111H224V8", 1.5, color=GRAY, dashed=True)
    d.arrow(25, 111, 150, 111)
    d.arrow(224, 111, 224, 36)
    d.dot(16, 111, 9, "white", 2)
    d.dot(224, 111, 9, "white", 2)
    d.var(89, 135, "v_i")
    d.var(246, 77, "v_f")
    return d.svg()


def vector(deg):
    # All choices share a viewport and vector length; only the direction varies.
    d = Drawing(134, 126)
    dx, dy = 54*cos(radians(deg)), 54*sin(radians(deg))
    d.arrow(67-dx, 63+dy, 67+dx, 63-dy, 15, 2)
    return d.svg()


def springs():
    d = Drawing(253, 227)
    d.surface(10, 18, 243, ceiling=True)
    for x in (91, 162):
        # Each turn of the coil runs down on the front and up on the back.
        d.line(x, 18, x, 37)
        for i in range(8):
            y = 37 + 9*i
            d.path(f"M{x} {y}c-30 6 12 14 12 5c0-5-16 2-12 4")
        d.line(x, 109, x, 129)
    d.box(58, 129, 137, 87, "1.2 kg")
    return d.svg()


def projectile():
    d = Drawing(470, 183)
    d.line(8, 169, 462, 169)
    # x = 235 + 192u, y = 43 + 126u² for -1 <= u <= 1.
    d.path("M43 169Q235 -83 427 169", 1.85, dashed=True)
    for u in (-.46, .46):
        x, y = 235 + 192*u, 43 + 126*u*u
        d.arrow(x-8, y-10.5*u, x+8, y+10.5*u, 13, 1.85)
    d.dot(91, 113.875, 4.8)
    d.dot(235, 43, 4.8)
    d.var(75, 114, "P")
    d.var(235, 26, "Q")
    return d.svg()


def three_strings():
    d = Drawing(429, 89)
    d.surface(9, 70, 407)
    d.box(22, 26, 108, 44, "3$m$")
    d.box(180, 26, 72, 44, "2$m$")
    d.box(302, 26, 36, 44, "m", italic=True)
    d.line(130, 48, 180, 48)
    d.line(252, 48, 302, 48)
    d.arrow(338, 48, 399, 48, 12, 2)
    for x, label in ((155, "A"), (277, "B"), (367, "C")):
        d.var(x, 36, label)
    d.var(413, 54, "F")
    return d.svg()


def applied_force_plot():
    d = Drawing(405, 302)
    for n in range(1, 7):
        y = 272-35*n
        d.line(43, y, 304, y, width=1.15, color=GRAY, dashed=True)
        d.text(29, y+6, str(n), 18)
        d.line(38, y, 43, y, width=1.4)
    for n in range(1, 4):
        x = 43+70*n
        d.line(x, 272, x, 40, width=1.15, color=GRAY, dashed=True)
        d.text(x, 294, str(n), 18)
        d.line(x, 272, x, 277, width=1.4)
    d.path("M43 33V272H306")
    d.line(43, 272, 266, 49, width=2.5)
    d.text(29, 277, "0", 18)
    d.text(43, 294, "0", 18)
    d.text(46, 22, "Force (N)", 18)
    d.text(354, 278, "Time $t$ (s)", 18)
    return d.svg()


def wooden_box():
    d = Drawing(303, 205)
    d.line(9, 126, 270, 126)
    d.line(186, 94, 293, 94, width=1.3)
    d.box(89, 62, 97, 64)
    d.arrow(89, 94, 11, 94)
    d.arrow(137.5, 62, 137.5, 11)
    d.arrow(137.5, 126, 137.5, 190)
    d.arrow(186, 94, 271, 34)
    d.angle(186, 94, 37, 0, 35.22)
    d.var(22, 79, "f")
    d.var(158, 28, "N")
    d.var(160, 186, "W")
    d.var(229, 43, "P")
    d.var(239, 85, "θ")
    return d.svg()


def sliding_box():
    d = Drawing(351, 142)
    d.line(10, 129, 279, 129)
    d.box(81, 45, 109, 84, "10.0 kg")
    d.arrow(137, 23, 225, 23)
    d.var(118, 29, "v")
    d.arrow(190, 87, 340, 87)
    d.text(265, 72, "10.0 N")
    return d.svg()


def suspended_weight(choice):
    d = Drawing(156, 178)
    y = 76
    if choice == "A":
        d.line(78, 10, 78, y)
    else:
        height = 8 if choice == "B" else 45
        d.path(f"M12 {y-height}L78 {y}L144 {y-height}")
    d.path("M69 90C69 71 87 71 87 90Q87 106 78 106V124", 2.2)
    d.box(48, 124, 60, 42, "W", italic=True)
    return d.svg()


def tractor_trailer():
    """Show two connected bodies with a common road and separate labels."""
    d = Drawing(436, 160)
    d.line(12, 136, 424, 136, width=1.55)
    for x in range(18, 424, 8):
        d.line(x, 137, x-5, 143, color="#555", width=.8)

    # The hitch belongs between the rear of the tractor and the trailer.
    d.path("M101 108H179V117H101Z", 1.25, fill="#ededed")
    d.path("M132 108V104H160V108Z", 1.15, fill=INK)
    d.path("M24 117V92Q24 88 28 87L53 84L68 60Q70 57 74 57H104V117Z", 1.55, fill="white")
    d.path("M61 84L73 63H94V84Z", 1.25, fill="#e8e8e8")
    d.path("M24 94h9v5h-9M94 91H87M55 85v15", 1.05)
    d.path("M21 112H34V117H21Z", 1.2, fill="white")
    d.path("M117 47H404V109H188V104H117Z", 1.55, fill="white")
    d.line(188, 104, 404, 104, width=1)
    for x in (48, 127, 160, 352, 385):
        d.dot(x, 122, 14, "#e5e5e5", 1.5)
        d.dot(x, 122, 6, "white", 1.2)

    # The thin leaders identify the bodies without implying a direction of force.
    d.text(64, 26, "Tractor", 17)
    d.line(65, 31, 83, 57, width=1.05)
    d.text(265, 26, "Trailer", 17)
    d.line(264, 31, 252, 47, width=1.05)
    return d.svg()


def stopper_plot():
    """Reunite the two original slices, retaining all seven observations."""
    d = Drawing(405, 314)
    for i in range(15):
        x = 65 + 23*i
        d.line(x, 16, x, 246, width=1.1, color=GRAY)
        d.line(x, 246, x, 251, width=1.3)
        if i % 2 == 0:
            d.text(x, 270, str(i//2), 17)
    for i in range(11):
        y = 246 - 23*i
        d.line(65, y, 387, y, width=1.1, color=GRAY)
        d.line(60, y, 65, y, width=1.3)
        if i % 2 == 0:
            d.text(53, y+6, str(i*5), 17, anchor="end")
    d.path("M65 16V246H387")
    for mass in range(7):
        d.dot(65 + 46*mass, 246 - 4.6*7.5*mass, 5)
    d.text(226, 300, "Mass of Stoppers (kg)", 19)
    d.text(21, 131, "Weight (N)", 19, rotation=-90)
    return d.svg()


def stacked_blocks():
    d = Drawing(255, 139)
    d.line(8, 128, 247, 128)
    d.box(52, 10, 75, 48, "m", italic=True)
    d.box(34, 58, 111, 70, "2$m$")
    d.arrow(145, 93, 243, 93)
    d.var(185, 80, "F")
    return d.svg()


def block_on_wall():
    d = Drawing(224, 228)
    d.line(192, 8, 192, 217, width=2.5)
    for y in range(18, 218, 10):
        d.line(192, y, 202, y-9, color=GRAY, width=1.2)
    d.box(134, 40, 58, 69, fill=PALE)
    d.line(134, 109, 13, 109, width=1.4, dashed=True)
    d.arrow(83, 197.335, 134, 109)
    d.angle(134, 109, 41, 180, 240)
    d.text(72, 146, "60°")
    d.text(54, 214, "100 N")
    return d.svg()


def lawn_mower():
    d = Drawing(326, 300)
    d.line(10, 225, 316, 225, color=GRAY, width=1.2)
    # Homeowner walking left. The push is collinear with the handle.
    d.path("M233 124L216 171L224 214H211L196 170L206 121Z", fill="#dedede")
    d.path("M211 213L224 211L227 224H188Q185 220 194 218Z", fill=PALE)
    d.path("M207 120L244 123L258 163L299 206L286 215L238 177L216 145", fill=PALE)
    d.path("M285 215L299 205L310 216L296 224H267Q267 220 285 215Z", fill="white")
    d.path("M213 57L208 41L197 47L204 65Z", fill="white")
    d.path("M209 47Q221 61 228 77L245 124L204 130L188 81Q185 63 198 55Z", fill=PALE)
    d.path("M177 29L175 40H179Q181 57 192 53L206 46L209 24Z", fill="white")
    d.path("M165 34L177 27Q177 9 194 9Q208 9 211 26Z", fill="#dedede")
    d.dot(184, 36, 1.5)
    d.path("M204 36Q198 31 198 40", 1.4)
    d.path("M205 70L201 101L160 114L153 102L187 90L188 70", fill="white")
    d.path("M188 76L205 80L211 70Q212 58 200 58Q190 58 188 76Z", fill="#dedede")
    # Reel, carriage, handle and grip.
    d.line(69, 208, 153, 108, width=4.5, color=GRAY)
    d.line(149, 113, 162, 98, width=7)
    d.path("M150 105L155 101L163 111L154 116L149 114Z", fill="white")
    d.path("M21 207L26 192H73L82 216H24Z", fill=PALE)
    d.wheel(36, 211, 14)
    d.wheel(68, 207, 18)
    for deg in range(0, 360, 45):
        x, y = cos(radians(deg)), sin(radians(deg))
        d.line(68+5*x, 207+5*y, 68+14*x, 207+14*y, width=1.1, color=GRAY)
    d.arrow(148, 114, 108, 162, 16, 3)
    d.var(99, 128, "P", 23)
    d.arrow(47, 216, 47, 291, 16, 3)
    d.var(25, 262, "W", 23)
    d.arrow(68, 291, 68, 225, 16, 3)
    d.var(87, 267, "N", 23)
    d.arrow(68, 225, 138, 225, 16, 3)
    d.var(133, 249, "f", 23)
    return d.svg()


def tied_stack():
    d = Drawing(310, 138)
    d.path("M12 8V126H238")
    d.box(86, 28, 130, 49, "W", italic=True)
    d.box(86, 77, 130, 49, "W", italic=True)
    d.line(12, 52.5, 86, 52.5, width=2.5)
    d.arrow(216, 101.5, 300, 101.5)
    d.var(263, 86, "F")
    return d.svg()


def normal_push():
    d = Drawing(256, 223)
    d.line(11, 210, 245, 210, width=1.5, dashed=True)
    d.angle(11, 210, 50, 0, 36.87)
    d.var(84, 191, "θ")
    # Lay out all geometry in the plane's frame to enforce perpendicularity.
    d.elements.append('<g transform="translate(11 210) rotate(-36.869898)">')
    d.line(0, 0, 287, 0, width=2.1)
    d.box(121, -45, 100, 45)
    d.arrow(171, -119, 171, -45)
    d.elements.append("</g>")
    d.var(65, 52, "F")
    return d.svg()


def double_pulley():
    d = Drawing(406, 221)
    d.box(48, 65, 310, 10)
    d.box(70, 75, 266, 14)
    d.box(74, 89, 19, 121)
    d.box(313, 89, 19, 121)
    d.box(155, 9, 96, 56, "m_2", italic=True)
    for sign in (-1, 1):
        x = 203 + sign*162
        end = x + sign*10
        d.line(203+sign*155, 65, x, 47, width=3)
        d.wheel(x, 47, 10)
        sweep = int(sign == 1)
        d.path(f"M{203+sign*48} 37H{x}A10 10 0 0 {sweep} {end} 47V128")
        if sign == 1:
            d.box(end-21, 128, 42, 42, "m_3", italic=True)
        else:
            d.box(end-21, 128, 42, 54, "m_1", italic=True)
    return d.svg()


def cart_positions():
    d = Drawing(818, 226)
    # Original marks follow (2u - u²), u and u²; u is elapsed time / 8 s.
    # Keep the pictured carts between the third and fourth marks in each row.
    for row, label in enumerate("ABC"):
        y = 34 + row*75
        d.text(12, y+5, label, size=19)
        d.line(38, y, 801, y)
        for t in range(9):
            u = t / 8
            fraction = (2*u-u*u, u, u*u)[row]
            x = 46 + 736*fraction
            d.line(x, y-10, x, y+4, width=1.7)
            if t == 0:
                d.text(x+1, y+23, "$t$ = 0", 17, anchor="end")
            else:
                # Separate labels at the two compressed ends without moving marks.
                if row == 0 and t in (7, 8):
                    x += 3 if t == 8 else -3
                if row == 2 and t == 1:
                    x += 3
                d.text(x, y+23, str(t), 17)
        x = (562, 381, 197)[row]
        d.box(x-23, y-19, 46, 8, fill=PALE)
        for wheel in (x-14, x+14):
            d.dot(wheel, y-6, 6)
    return d.svg()


def atwood_choice(left, right):
    d = Drawing(170, 273)
    d.surface(21, 15, 149, ceiling=True)
    d.wheel(85, 52, 31)
    d.line(85, 15, 85, 52)
    d.path("M54 188V52A31 31 0 0 1 116 52V134")
    d.box(36, 188, 36, 51, fill="#ddd")
    d.box(98, 134, 36, 34, fill=PALE)
    d.text(54, 261, f"{left} kg")
    d.text(116, 190, f"{right} kg")
    return d.svg()


def atwood_tensions():
    d = Drawing(176, 280)
    d.wheel(88, 53, 44)
    d.path("M44 156V53A44 44 0 0 1 132 53V210")
    d.var(66, 132, "T_A")
    d.var(110, 174, "T_B")
    d.box(25, 156, 38, 38, "A")
    d.box(113, 210, 38, 38, "B")
    d.text(44, 216, "4 kg", 19)
    d.text(132, 270, "6 kg", 19)
    return d.svg()


def atwood_extra_mass():
    d = Drawing(198, 262)
    d.wheel(64, 37, 29)
    d.path("M35 155V37A29 29 0 0 1 93 37V189")
    d.box(14, 155, 42, 42, "M", italic=True)
    d.box(72, 189, 42, 42, "M", italic=True)
    d.line(93, 231, 93, 242)
    d.box(72, 242, 42, 10, fill=PALE)
    d.arrow(135, 70, 135, 156)
    d.var(156, 117, "a")
    d.arrow(159, 247, 122, 247, 10, 1.6)
    d.var(177, 253, "m")
    return d.svg()


def stacked_and_towed():
    d = Drawing(340, 227)
    d.surface(10, 113, 288)
    d.path("M10 123H288V113M10 156H258M258 123V216M235 156V206")
    d.box(27, 13, 80, 50, "1")
    d.box(27, 63, 80, 50, "2")
    d.box(159, 63, 80, 50, "3")
    d.line(107, 88, 159, 88)
    d.arrow(239, 88, 312, 88)
    d.var(322, 77, "F")
    return d.svg()


def touching_blocks():
    d = Drawing(404, 107)
    d.surface(8, 89, 396)
    d.box(60, 49, 58, 40, "m_3", italic=True)
    d.box(118, 34, 72, 55, "m_2", italic=True)
    d.box(190, 16, 87, 73, "m_1", italic=True)
    d.arrow(365, 52, 277, 52)
    d.var(333, 36, "F")
    return d.svg()


def build():
    """Key each drawing to its diagram ordinal, including answer choices."""
    slope, carts = incline(), cart_positions()
    contexts = {
        1: hanging_ball(), 2: slope, 3: slope, 4: connected_blocks(),
        6: oblique_pull(), 7: rope(), 8: symmetric_strings(), 9: table_pulley(),
        10: dimensioned_incline(), 16: pulled_cart(), 18: time_plot(),
        19: struck_ball(), 20: springs(), 21: projectile(), 22: oblique_pull(True),
        23: three_strings(), 24: applied_force_plot(), 25: wooden_box(),
        26: sliding_box(), 28: connected_blocks(True), 30: tractor_trailer(),
        32: stopper_plot(), 33: table_pulley(True), 35: stacked_blocks(),
        36: block_on_wall(), 37: lawn_mower(), 42: tied_stack(), 43: normal_push(),
        45: double_pulley(), 47: carts, 48: carts, 51: atwood_tensions(),
        52: atwood_extra_mass(), 53: stacked_and_towed(), 54: touching_blocks(),
    }
    figures = {f"WD-{n}:context:0": drawing for n, drawing in contexts.items()}
    figures["WD-32:context:1"] = ""  # The entire horizontal axis is already included.
    for letter, angle19, angle21, masses in zip(
        "ABCD", (180, 150, 90, 120), (30, 0, -30, -90),
        ((2, 1), (4, 3), (8, 5), (10, 6)),
    ):
        figures[f"WD-2:{letter}:0"] = inclined_forces(letter)
        figures[f"WD-18:{letter}:0"] = time_plot(letter)
        figures[f"WD-19:{letter}:0"] = vector(angle19)
        figures[f"WD-21:{letter}:0"] = vector(angle21)
        figures[f"WD-50:{letter}:0"] = atwood_choice(*masses)
    for letter in "ABC":
        figures[f"WD-27:{letter}:0"] = suspended_weight(letter)
    return figures

