"""Vector figures and unfilled response templates for the mechanics FRQs."""

from html import escape
from math import hypot

INK = "#171717"
GRAY = "#707070"
LIGHT = "#ededed"


class Drawing:
    def __init__(self, w, h):
        self.parts = [
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
            f'viewBox="0 0 {w} {h}" stroke-linejoin="round" stroke-linecap="round" '
            f'font-family="Times New Roman, Times, serif" fill="{INK}">',
            f'<rect width="{w}" height="{h}" fill="white"/>',
        ]

    def svg(self):
        return "".join(self.parts) + "</svg>"

    def path(self, d, w=1.9, color=INK, fill="none", dash=""):
        dashed = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(
            f'<path d="{d}" fill="{fill}" stroke="{color}" stroke-width="{w}"{dashed}/>'
        )

    def circle(self, x, y, r=3, fill=INK, w=0, dash=""):
        dashed = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(
            f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" '
            f'stroke="{INK}" stroke-width="{w}"{dashed}/>'
        )

    def text(self, x, y, label, size=19, anchor="middle", angle=0):
        # Separate runs also work in SVG previews without tspan support.
        label = str(label)
        if "$_" in label:
            variable, index = label.split("$_")
            half = size * (.34 if variable[1].isupper() else .23)
            self.text(x - .18 * size, y, variable + "$", size)
            self.text(x + half, y + .22 * size, index, .72 * size)
            return
        italic = ' font-style="italic"' if label.startswith("$") else ""
        rotate = f' transform="rotate({angle} {x} {y})"' if angle else ""
        self.parts.append(
            f'<text x="{x:g}" y="{y:g}" text-anchor="{anchor}" font-size="{size:g}"'
            f'{italic}{rotate}>{escape(label.strip("$"))}</text>'
        )

    def arrow(self, x, y, u, v, w=1.7, head=10):
        f = head / hypot(u - x, v - y)
        a, b = f * (u - x), f * (v - y)
        self.path(f"M{x:g} {y:g}L{u-.7*a:g} {v-.7*b:g}", w)
        self.path(
            f"M{u:g} {v:g}l{-a-.36*b:g} {-b+.36*a:g}l{.72*b:g} {-.72*a:g}Z",
            0, fill=INK,
        )

    def block(self, x, y, w, h, label="", size=19):
        self.path(f"M{x} {y}h{w}v{h}h-{w}Z", fill="white")
        if label:
            self.text(x + w / 2, y + h / 2 + .3 * size, label, size)

    def surface(self, x, y, end, above=False):
        dy = -8 if above else 8
        self.path("".join(f"M{i} {y}l-7 {dy}" for i in range(x + 7, end + 1, 8)), 1.2, GRAY)
        self.path(f"M{x} {y}H{end}", 2.2)

    def pulley(self, x, y, r, top):
        self.circle(x, y, r, "white", 1.8)
        self.path(f"M{x-4} {top}V{y}a4 4 0 0 0 8 0V{top}Z", 1.5, fill=LIGHT)
        self.circle(x, y, 1.9)

    def spring(self, start, end, y, turns=8, loop=False):
        # Keep the same number of turns before and after compression.
        pitch = (end - start - 12) / turns
        if loop:
            coil = f"c{.9*pitch:g} 0 {1.1*pitch:g} -24 {.5*pitch:g} -24"
            coil += f"c{-.6*pitch:g} 0 {-.4*pitch:g} 24 {.5*pitch:g} 24"
        else:
            coil = f"l{pitch/4:g} -10 {pitch/2:g} 20 {pitch/4:g} -10"
        self.path(f"M{start} {y}h6" + coil * turns + "h6", 2.1)


def sprinter(solution=False):
    d = Drawing(538, 434)
    # One square per second horizontally and per ten meters vertically.
    for second in range(13):
        x = 75 + 35 * second
        if second:
            d.path(f"M{x} 19V382", 1, "#a2a2a2")
        if second % 2 == 0:
            d.text(x, 401, second, 17)
    for row in range(11):
        y = 382 - 35 * row
        if row:
            d.path(f"M75 {y}H514", 1, "#a2a2a2")
        if row % 2 == 0:
            d.text(65, y + 5, 10 * row, 17, "end")
    d.arrow(75, 382, 528, 382, 2.1, 12)
    d.arrow(75, 382, 75, 5, 2.1, 12)
    d.text(285, 424, "Time (seconds)")
    d.text(20, 207, "Displacement (meters)", angle=-90)
    if solution:
        d.path("M75 382Q110 382 145 347L460 32", 3)
        d.circle(145, 347, 4)
        d.circle(460, 32, 4)
    return d.svg()


def elevator():
    d = Drawing(359, 304)
    d.surface(14, 15, 282, above=True)
    d.pulley(141, 79, 46, 15)
    d.path("M95 79V190M187 79V171")
    d.path("M42 146V295M48 146V295M142 146V295M148 146V295", 1.6)
    d.block(48, 190, 94, 86)
    d.text(95, 216, "400 kg")
    d.text(95, 239, "Elevator")
    d.text(95, 261, "Car")
    d.block(171, 171, 32, 108, "$M$", 21)
    d.text(221, 57, "Pulley", anchor="start")
    d.arrow(211, 52, 185, 64, 1.25, 8)
    d.text(227, 201, "Counterweight", anchor="start")
    d.arrow(222, 195, 204, 205, 1.25, 8)
    return d.svg()


def table(d, x, y, r, bottom, end):
    """The rope touches the top of the pulley then descends on its right."""
    leg = x - 2 * r
    d.path(f"M{end} {y+2*r}H{leg}V{bottom}")
    d.path(f"M{leg-5} {y+2*r}L{x} {y+r-4}v8L{leg} {y+2*r+5}", 1.6)
    d.circle(x, y + r, r, "white", 1.9)
    d.circle(x, y + r, 2.2)


def two_cases():
    d = Drawing(564, 195)
    for x, label in ((0, "Case I"), (286, "Case II")):
        table(d, x + 199, 40, 15, 157, x + 10)
        d.block(x + 27, 10, 90, 60, "10 kg")
        d.path(f"M{x+117} 40h82")
        d.text(x + 51, 95, "$μ$")
        d.text(x + 60, 95, "= 0.2", anchor="start")
        d.text(x + 129, 185, label)
    d.arrow(214, 55, 214, 110, 2.2, 12)
    d.text(190, 135, "$F$")
    d.text(200, 135, "= 50 N", anchor="start")
    d.path("M500 55V99")
    d.block(469, 99, 62, 44, "5 kg")
    return d.svg()


def hook(d, x, y):
    d.path(f"M{x-5} {y}h10v22c26 16 13 50 -8 47c-12 -2 -17 -12 -15 -24"
           "c8 15 24 12 22 -2q-1 -8 -9 -12Z", fill="white")


def crane():
    d = Drawing(405, 323)
    d.path("M114 6V110M114 179V273")
    hook(d, 114, 110)
    d.block(80, 273, 68, 41, "Load")
    for y, num, name in ((52, 2, "Upper"), (218, 1, "Lower")):
        d.text(49, y, name)
        d.text(49, y + 22, "Cable")
        d.arrow(80, y + 1, 112, y - 9, 1.3, 8)
        d.text(163, y, "Tension")
        d.text(163, y + 22, f"$T$_{num}")
    d.text(161, 155, "$m$_2")
    d.text(177, 155, "= 50 kg", anchor="start")
    d.text(173, 300, "$m$_1")
    d.text(189, 300, "= 500 kg", anchor="start")
    d.arrow(287, 196, 287, 95, 2.3, 12)
    d.text(305, 153, "$a$")
    d.text(315, 153, "= 2 m/s²", anchor="start")
    return d.svg()


def three_blocks():
    d = Drawing(239, 305)
    d.surface(9, 15, 232, above=True)
    d.pulley(119, 85, 48, 15)
    d.path("M71 85V267M167 85V200")
    d.block(31, 148, 80, 42, "2.0 kg")
    d.block(37, 259, 68, 37, "1.0 kg")
    d.block(118, 200, 98, 54, "4.0 kg")
    return d.svg()


def rough_table():
    d = Drawing(340, 187)
    table(d, 278, 40, 15, 178, 9)
    d.block(120, 10, 62, 60, "$M$_1", 22)
    d.path("M182 40H278M293 55V103")
    d.block(262, 103, 62, 60, "$M$_2", 22)
    return d.svg()


def ring(template=False):
    d = Drawing(163, 238)
    if template:
        d.path("M40 202L143 38", 1.6, dash="6 5")
    else:
        d.path("M143 7V231", 1.4, GRAY, dash="6 5")
        d.path("M40 202L143 38")
        d.path("M111.1 88.8A60 60 0 0 0 143 98", 1.35)
        d.text(122, 117, "$θ$", 20)
        d.text(14, 208, "$m$", 20)
    d.circle(40, 202, 12, "white", 1.8)
    d.circle(40, 202, 6, "white", 1.7)
    return d.svg()


def pendulum():
    d = Drawing(446, 327)
    d.surface(12, 20, 125, above=True)
    d.path("M414 51V292", 2.2)
    d.path("".join(f"M414 {y}l8 -8" for y in range(59, 293, 8)), 1.2, GRAY)
    d.path("M66 20V320", 1.4, GRAY, dash="7 6")
    # Length 276 at 60 degrees to the vertical.
    d.path("M66 20L305.023 158H414")
    d.circle(66, 20)
    d.circle(305.023, 158, 15)
    d.path("M66 83A63 63 0 0 0 120.56 51.5", 1.4)
    d.text(111, 97, "60°", 20)
    d.text(190, 81, "$L$", 21)
    d.text(309, 133, "$m$", 21)
    d.text(300, 61, "Cord")
    d.path("M273 57Q242 61 224 97", 1.3)
    d.arrow(224, 97, 218, 107, 1.3, 8)
    d.text(288, 236, "String")
    d.path("M318 231Q345 209 348 172", 1.3)
    d.arrow(348, 172, 349, 159, 1.3, 8)
    # Candle directly below the taut horizontal string.
    d.block(366, 181, 10, 57)
    d.path("M371 181C360 176 372 169 371 161Q383 177 371 181Z", 1.5, fill=LIGHT)
    d.path("M353 238H389")
    return d.svg()


def collision():
    d = Drawing(542, 283)
    for y, x, label in ((65, 343, "Before Collision"), (221, 411, "After Collision")):
        d.surface(11, y, 527)
        d.path(f"M527 {y}v-58", 2.3)
        d.spring(x, 527, y - 24)
        d.block(x - 48, y - 48, 48, 48, "$M$", 21)
        left = 24 if y == 65 else x - 144
        d.block(left, y - 48, 96, 48)
        d.text(left + 38, y - 18, "2", 21)
        d.text(left + 53, y - 18, "$M$", 21)
        d.path(f"M343 {y}v16", 1.3)
        d.text(343, y + 34, "$x$_0")
        d.text(12, y + 48, label, anchor="start")
    d.arrow(136, 41, 199, 41, 2.2, 12)
    d.text(217, 46, "$v$_0", 21)
    d.path("M343 111V172M411 79V172", 1.3, GRAY, dash="5 6")
    d.arrow(363, 154, 343, 154, 1.45, 8)
    d.arrow(391, 154, 411, 154, 1.45, 8)
    d.text(377, 160, "$x$", 20)
    return d.svg()


def stand():
    d = Drawing(259, 216)
    d.path("M7 207H252", 1.3)
    d.path("M53 204H166M109 204V11H192M109 55L153 11M179 11V34", 4.5)
    d.path("M94 204L109 186L124 204Z", fill=INK)
    d.path("M179 34V41Q165 44 165 48" +
           "c0 5 28 5 28 0s-28 3 -28 7" * 7 +
           "Q165 102 179 102V108a3 3 0 0 1 -6 0", 1.6)
    return d.svg()


def taut_cord():
    d = Drawing(430, 173)
    d.path("M10 36H37V143H393V36H420V163H10Z", 0, fill=LIGHT)
    d.path("M37 36V143H393V36", 2.2)
    d.spring(37, 164, 115, loop=True)
    d.text(100, 73, "$k$", 22)
    d.block(164, 63, 95, 80, "$M$", 23)
    d.path("M259 103H393", 2.2)
    d.text(353, 24, "Taut cord", 21)
    d.path("M344 34Q324 48 324 87", 1.4)
    d.arrow(324, 87, 324, 102, 1.4, 9)
    return d.svg()


def tipping_box(dimensions=False):
    d = Drawing(460, 214 if dimensions else 190)
    floor = 197 if dimensions else 174
    d.surface(11, floor, 448)
    d.block(102, floor - 156, 78, 156)
    if dimensions:
        # Box width 78 px/m. The line of action is at 5/3 m = 130 px.
        d.arrow(180, 67, 361, 67, 2.3, 13)
        d.text(379, 73, "$F′$", 22)
        d.circle(180, 197, 4)
        d.text(165, 185, "$P$", 20)
        d.path("M102 35V7M180 35V7M94 41H55", 1.3)
        d.arrow(121, 20, 102, 20, 1.3, 7)
        d.arrow(161, 20, 180, 20, 1.3, 7)
        d.text(141, 25, "1 m", 17)
        d.arrow(69, 101, 69, 41, 1.4, 9)
        d.arrow(69, 137, 69, 197, 1.4, 9)
        d.text(69, 125, "2 m")
        d.arrow(220, 106, 220, 67, 1.4, 9)
        d.arrow(220, 158, 220, 197, 1.4, 9)
        d.text(211, 126, "5", 17)
        d.path("M202 132H220", 1.2)
        d.text(211, 149, "3", 17)
        d.text(234, 138, "m")
    else:
        d.arrow(180, 96, 361, 96, 2.3, 13)
        d.text(378, 102, "$F$", 22)
        d.text(270, 83, "Rope")
    return d.svg()


def beam():
    d = Drawing(545, 193)
    d.block(15, 119, 480, 16)
    for x, y, number in ((135, 53, 1), (375, 11, 2)):
        d.path(f"M{x} 135l-12 29h24Z", 1.6)
        d.arrow(x, 119, x, y, 2.1, 12)
        d.text(x + 23, y + 12, f"$N$_{number}", 21)
    d.text(521, 135, "$X$", 22)
    d.circle(317, 42, 9, "white", 1.8)
    d.path("M317 51V89L302 119M317 89L331 119M286 64L317 60L348 64", 2)
    for left, right, y, label in ((15, 135, 97, "5.0 m"), (375, 495, 97, "5.0 m"),
                                   (15, 495, 178, "20.0 m")):
        d.path(f"M{left} {y}H{right}m-10 -6l10 6 -10 6M{left} {y}l10 -6m-10 6l10 6", 1.5)
        d.text((left + right) / 2, y - 11, label, 20)
    return d.svg()


def truck(bank=False):
    if bank:
        d = Drawing(436, 143)
        d.path("M13 49L189 131H425", 2.2)
        d.parts.append('<g transform="translate(90 84.875) rotate(25)">')
        d.block(-30, -19, 13, 19)
        d.block(17, -19, 13, 19)
        d.path("M-37 -19V-32H37V-19Z", fill=LIGHT)
        d.block(-14, -60, 28, 28)
        d.parts.append("</g>")
        return d.svg()

    d = Drawing(483, 257)
    d.parts.append(
        '<ellipse cx="254" cy="133" rx="219" ry="106" transform="rotate(10 254 133)" '
        f'fill="none" stroke="{INK}" stroke-width="2" stroke-dasharray="12 8"/>'
    )
    # Three-quarter view from behind the truck, with the radius through the box.
    for x, y in ((31, 89), (74, 104), (115, 68)):
        d.parts.append(
            f'<ellipse cx="{x}" cy="{y}" rx="7" ry="13" fill="white" '
            f'stroke="{INK}" stroke-width="1.8"/>'
        )
    d.path("M13 80L82 20L134 37L65 97Z", fill="white")
    d.path("M13 80L65 97V103L13 86ZM65 97L134 37V43L65 103Z", fill=LIGHT)
    d.path("M63 37V13L78 5L116 17V49L103 61L63 49Z", fill="white")
    d.path("M63 13L103 25L116 17M103 25V61M68 22L97 31V42L68 33Z", 1.35, fill=LIGHT)
    d.path("M55 66L254 133", 1.8, dash="9 6")
    d.text(165, 86, "$R$", 22)
    d.path("M34 72V51L52 36L78 44V65L60 80Z", 2.3, fill="white")
    d.path("M34 51L60 59L78 44M60 59V80", 2)
    return d.svg()


def vertical_circle():
    d = Drawing(395, 267)
    d.surface(34, 249, 384)
    d.text(46, 207, "Ground")
    d.path("M83 201Q101 206 113 237", 1.35)
    d.arrow(113, 237, 117, 248, 1.35, 8)
    d.circle(216, 126, 110, "none", 1.6, "8 6")
    d.circle(216, 126, 4)
    d.path("M216 126L304 60", 2.1)
    d.text(268, 113, "$L$", 21)
    d.circle(304, 60, 11, LIGHT, 2)
    d.path("M294 61l9 -11M296 66l12 -15M300 69l12 -15M305 70l9 -11", 1.15)
    d.text(331, 62, "$M$", 21)
    d.path("M297 51Q289 43 279 36", 2)
    d.arrow(279, 36, 267, 28.5, 1.9, 10)
    return d.svg()


def whirl():
    d = Drawing(387, 353)
    d.path("M12 342H376")
    d.circle(219, 118, 17, "white", 2)
    d.path("M195 37L193 93L208 139L232 146L260 185L249 232"
           "M219 143V215M208 342L205 275L208 218L231 212L235 275V342", 2.2)
    d.parts.append(
        '<ellipse cx="195" cy="96" rx="122" ry="32" fill="none" '
        f'stroke="{INK}" stroke-width="1.35" stroke-dasharray="4 5"/>'
    )
    d.path("M73 96H154", 1.3, GRAY, dash="3 3")
    d.path("M73 96L195 37")
    d.circle(73, 96, 5)
    d.text(65, 118, "$M$", 19)
    d.path("M124.3 71.2A57 57 0 0 1 130 96", 1.3)
    d.text(142, 87, "$θ$")
    d.path("M73 7V81M195 7V32M12 96H55", 1.2)
    d.arrow(119, 18, 73, 18, 1.3, 8)
    d.arrow(150, 18, 195, 18, 1.3, 8)
    d.text(134, 24, "$R$")
    d.arrow(34, 203, 34, 96, 1.3, 8)
    d.arrow(34, 235, 34, 342, 1.3, 8)
    d.text(34, 225, "$h$")
    return d.svg()


def spring_scale():
    d = Drawing(365, 329)
    d.parts.append(
        '<ellipse cx="141" cy="46" rx="132" ry="35" fill="none" '
        f'stroke="{INK}" stroke-width="1.3" stroke-dasharray="6 5"/>'
    )
    d.path("M131 40V318", 10)
    d.block(136, 25, 10, 104)
    d.path("M141 142V25L273 46", 1.6)
    d.path("M126 50H148V55H126ZM126 69H148V74H126Z", 1.4, fill=LIGHT)
    d.circle(273, 46, 8, LIGHT, 1.9)
    d.text(320, 51, "0.200 kg", 18)
    d.text(208, 63, "0.500 m", 17)
    d.arrow(168, 58, 149, 58, 1.2, 7)
    d.arrow(247, 58, 264, 54, 1.2, 7)
    d.text(67, 45, "Glass", 18)
    d.text(67, 65, "Tube", 18)
    d.path("M92 47C113 52 104 23 121 27", 1.2)
    d.arrow(121, 27, 135, 31, 1.2, 7)
    # Upper hand grips the rod below the tube. The scale hangs from the cord.
    d.path("M214 193L146 134V92Q167 92 165 120L215 157", 1.7, fill="white")
    for y in (121, 111, 101, 91):
        d.path(f"M121 {y}l14 5c8 3 5 13 -2 11l-16 -5c-8 -3 -4 -14 4 -11Z",
               1.45, fill="white")
    d.path("M141 143a8 8 0 1 1 0 16v8")
    d.block(135, 167, 16, 63)
    d.path("M143 167V230M133 167H153M133 230H153", 1.7)
    for y in range(172, 229, 5):
        d.path(f"M147 {y}h4", 1)
    d.block(137, 201, 12, 4)
    d.text(256, 238, "Spring Scale")
    d.path("M199 232C173 232 191 204 170 204", 1.3)
    d.arrow(170, 204, 155, 204, 1.3, 8)
    d.path("M214 287L172 301L122 305Q110 305 112 294Q105 290 109 283"
           "Q104 278 109 272Q104 264 111 259L126 254V264L144 265"
           "Q130 251 140 243Q144 240 153 252L176 266L214 255", 1.7, fill="white")
    d.path("M109 272L116 270M109 283L116 281M112 294L119 292", 1.2)
    return d.svg()


def templates():
    """Preserve the outline/dot only, without supplying the force vectors."""
    result = {}
    d = Drawing(254, 147)
    d.block(80, 26, 94, 94)
    result["WFD-1:stem:1"] = d.svg()
    d = Drawing(312, 164)
    d.block(33, 14, 90, 60, "10 kg")
    d.block(213, 106, 62, 44, "5 kg")
    result["WFD-2:stem:1"] = d.svg()
    d = Drawing(340, 126)
    hook(d, 49, 28)
    d.block(232, 41, 68, 41, "Load")
    result["WFD-3:stem:1"] = d.svg()
    d = Drawing(250, 130)
    d.block(94, 35, 62, 60, "$M$_1", 22)
    result["WFD-6:stem:1"] = d.svg()
    d = Drawing(246, 142)
    d.block(80, 52, 65, 65)
    d.path("M80 52L107 25H172V90L145 117M145 52L172 25")
    result["WFD-7:stem:0"] = d.svg()
    result["WFD-11:stem:1"] = ring(template=True)
    d = Drawing(272, 204)
    d.block(97, 24, 78, 156)
    result["WFT-1:stem:1"] = d.svg()
    for name, r in (("WFC-3", 12), ("WFC-4", 15), ("WFS-1", 15), ("WFS-8", 7)):
        d = Drawing(264, 126)
        d.circle(132, 63, r)
        result[f"{name}:stem:1"] = d.svg()
    return result


def build():
    return {
        "WFK-1:stem:0": sprinter(),
        "WFD-1:stem:0": elevator(),
        "WFD-2:stem:0": two_cases(),
        "WFD-3:stem:0": crane(),
        "WFD-5:stem:0": three_blocks(),
        "WFD-6:stem:0": rough_table(),
        "WFD-11:stem:0": ring(),
        "WFS-1:stem:0": pendulum(),
        "WFS-2:stem:0": collision(),
        "WFS-4:stem:0": stand(),
        "WFS-8:stem:0": taut_cord(),
        "WFT-1:stem:0": tipping_box(),
        "WFT-1:stem:2": tipping_box(dimensions=True),
        "WFT-2:stem:0": beam(),
        "WFC-1:stem:0": truck(),
        "WFC-1:stem:1": truck(bank=True),
        "WFC-2:stem:0": vertical_circle(),
        "WFC-3:stem:0": whirl(),
        "WFC-4:stem:0": spring_scale(),
        **templates(),
    }
