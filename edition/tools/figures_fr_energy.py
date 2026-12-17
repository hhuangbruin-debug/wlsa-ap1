"""Vector originals for energy and momentum free-response diagrams.

Coordinates use SVG units. The diagram order follows the markers in each
transcribed stem, including the small separate free-body drawing prompts.
"""
from html import escape
from math import atan2, cos, radians, sin
import re


INK = "#171717"
GRID = "#9ba0a5"
SHADE = "#e4e6e8"
HATCH = "url(#hatch)"


class Canvas:
    def __init__(self, w, h):
        self.parts = [
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">',
            '<defs><pattern id="hatch" patternUnits="userSpaceOnUse" width="6" height="6">'
            '<path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" stroke="#72777b" stroke-width="1"/></pattern></defs>',
            '<rect width="100%" height="100%" fill="white"/>',
            f'<g fill="none" stroke="{INK}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">',
        ]

    def svg(self):
        return "".join(self.parts) + "</g></svg>"

    def start(self, transform):
        self.parts.append(f'<g transform="{transform}">')

    def end(self):
        self.parts.append("</g>")

    def path(self, d, fill="none", width=1.9, dash="", color=INK):
        dashed = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<path d="{d}" fill="{fill}" stroke="{color}" stroke-width="{width}"{dashed}/>')

    def line(self, x, y, a, b, **style):
        self.path(f"M{x:g} {y:g}L{a:g} {b:g}", **style)

    def dot(self, x, y, r=3, fill=INK, dash=""):
        dashed = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{fill}"{dashed}/>')

    def box(self, x, y, w, h, fill="white", dash=""):
        self.path(f"M{x} {y}h{w}v{h}h{-w}Z", fill, dash=dash)

    def label(self, x, y, value, size=19, anchor="middle", bold=False):
        # Math letters are italic; units and subscripts remain upright.
        runs = []
        for i, part in enumerate(escape(str(value)).split("$")):
            if not part:
                continue
            if i % 2:
                runs.append(f'<tspan font-style="italic">{part}</tspan>')
            else:
                runs.append(re.sub(r"_(.)", r'<tspan font-size="72%" dy="4">\1</tspan><tspan dy="-4">&#8203;</tspan>', part))
        weight = ' font-weight="bold"' if bold else ""
        self.parts.append(
            f'<text x="{x}" y="{y}" font-family="Times New Roman, Liberation Serif, serif" '
            f'font-size="{size}" text-anchor="{anchor}" fill="{INK}" stroke="none"{weight}>'
            + "".join(runs) + "</text>"
        )

    def arrow(self, x, y, a, b, both=False, size=9, width=1.8):
        self.line(x, y, a, b, width=width)
        ends = [(x, y, a, b), (a, b, x, y)] if both else [(x, y, a, b)]
        for x0, y0, x1, y1 in ends:
            theta = atan2(y1 - y0, x1 - x0)
            dx, dy = size*cos(theta), size*sin(theta)
            self.path(f"M{x1:g} {y1:g}l{-dx-.34*dy:g} {-dy+.34*dx:g}l{.68*dy:g} {-.68*dx:g}Z", INK, .8)

    def dim(self, x, a, y, label, gap=32):
        for pos in (x, a):
            self.line(pos, y-7, pos, y+7, width=1.25)
        mid = (x+a)/2
        self.arrow(mid-gap/2, y, x, y, size=8, width=1.35)
        self.arrow(mid+gap/2, y, a, y, size=8, width=1.35)
        self.label(mid, y+6, label)

    def ground(self, x, y, w):
        self.path(f"M{x} {y}h{w}v10h{-w}Z", HATCH, 0)
        self.line(x, y, x+w, y, width=2.3)

    def spring(self, x, y, w, h, turns):
        # Half-turn zigzags stay centered on the two attachment points.
        d = f"M{x} {y}h5"
        for i in range(turns*2):
            d += f"L{x+5+(i+.5)*(w-10)/(2*turns):g} {y+(-1)**i*h}"
        self.path(d + f"L{x+w-5} {y}h5", width=2.2)


def pendulum():
    c = Canvas(340, 232)
    c.line(45, 28, 305, 28)
    c.dot(305, 28)
    c.dot(45, 28, 9)
    c.label(20, 34, "$m$")
    c.label(176, 21, "$L$")
    c.path("M305 28L79.83 158M45 28A260 260 0 0 0 125 215.62", dash="7 6")
    c.arrow(118, 209, 130, 220)
    c.dot(79.83, 158, 9, "white")
    c.label(64, 180, "$P$")
    c.path("M222 28A83 83 0 0 0 233.12 69.5", width=1.4)
    c.label(209, 60, "$θ$")
    return c.svg()


def ski_lift():
    c = Canvas(610, 384)
    c.path("M10 372H142L570 124.89H600")
    c.line(142, 372, 585, 372, width=1.3, dash="6 5")
    c.path("M315.2 372A173.2 173.2 0 0 0 292 285.4", width=1.4)
    c.label(335, 329, "30°")
    c.start("translate(142 372) rotate(-30)")
    c.path("M-45 -43H488a7 7 0 0 0 0 -14H-45a7 7 0 0 0 0 14Z", width=1.6)
    c.line(-51, -64, -51, -102, width=1.25)
    c.line(496, -64, 496, -102, width=1.25)
    c.dim(-51, 496, -94, "600 m", 61)
    c.end()
    for x in range(155, 551, 39):
        y = 372 - (x-142)*sin(radians(30))/cos(radians(30))
        c.start(f"translate({x} {y:g})")
        c.path("M-12 -43V-16H3M-4 -47V-29H-9", width=1.5)
        c.dot(0, -33, 3.7, "white")
        c.path("M-1 -29L-4 -18L8 -21L11 -10M-2 -26L3 -23L10 -29M1 -3L20 -14Q25 -17 23 -20")
        c.end()
    for x, y in ((20, 372), (50, 372), (112, 372), (581, 125)):
        c.start(f"translate({x} {y})")
        c.dot(1, -33, 3.7, "white")
        c.path("M1 -29L-4 -18L5 -12L-1 -3M-2 -24L6 -19L11 -22M-12 -3H12Q16 -3 16 -7")
        c.end()
    return c.svg()


def incline():
    c = Canvas(610, 204)
    c.path("M15 14A130 130 0 0 0 145 144")
    c.box(15, 14, 14, 14, SHADE)
    c.ground(145, 144, 454)
    c.line(145, 14, 108, 51, width=1.4)
    c.label(97, 68, "$R$")
    c.arrow(87, 72, 53.08, 105.92, width=1.4)
    c.dim(145, 482, 182, "8 m", 44)
    return c.svg()


def vertical_circle(free_body=False):
    if free_body:
        c = Canvas(86, 82)
        c.box(16, 14, 54, 54, HATCH)
    else:
        c = Canvas(318, 362)
        c.dot(147, 192, 130, "white", "8 6")
        c.line(147, 62, 147, 192)
        c.dot(147, 192)
        c.box(134, 49, 26, 26)
        c.box(134, 49, 26, 26, HATCH)
        c.arrow(120, 13, 176, 13, width=2.4)
        c.label(147, 41, "$P$")
        c.label(171, 62, "0.5 kg", anchor="start")
        c.label(171, 137, "2 m")
        c.dot(147, 322)
        c.label(147, 348, "$Q$")
    return c.svg()


def cliff():
    c = Canvas(332, 155)
    c.path("M14 48H125V143")
    c.dot(116, 37, 11, "white")
    c.arrow(139, 37, 229, 37, width=2.4)
    c.label(278, 43, "30 m/s")
    c.arrow(76, 79, 76, 48, width=1.3)
    c.arrow(76, 110, 76, 143, width=1.3)
    c.label(76, 102, "80 m")
    return c.svg()


def energy_axes(time=False):
    c = Canvas(710, 328)
    c.arrow(121, 251, 121, 9, width=1.6)
    c.arrow(121, 251, 695, 251, width=1.6)
    c.label(41, 101, "Energy", 17)
    c.label(41, 121, "(joules)", 17)
    for i in range(31):
        y = 251 - i*7.5
        tick = 5 if i % 5 == 0 else 3
        c.line(121-tick, y, 121+tick, y, width=1.2)
        if i % 5 == 0:
            c.label(108, y+5, 20*i, 16, "end")
    for i in range(9):
        x = 121 + i*66
        c.line(x, 247, x, 256, width=1.2)
        c.label(x, 275, i if time else 10*i, 16)
    if not time:
        for x, desc in ((121, "Top of"), (649, "Bottom of")):
            c.label(x, 297, desc, 15)
            c.label(x, 315, "cliff", 15)
    c.label(385, 305, "Time (seconds)" if time else "Distance Fallen (m)", 18)
    return c.svg()


def push():
    c = Canvas(534, 122)
    c.ground(9, 101, 516)
    c.box(210, 39, 103, 62)
    c.label(262, 76, "10 kg")
    c.arrow(84, 70, 209, 70, width=2.4)
    c.label(127, 60, "$F$")
    c.arrow(285, 26, 380, 26, width=2.4)
    c.label(334, 19, "$v$")
    return c.svg()


def rope_swing():
    c = Canvas(498, 349)
    c.path("M123 12H281L202 95ZM123 12L241.5 53.5M281 12L162.5 53.5")
    c.path("M202 95V335M24 243A231.5 231.5 0 0 0 412 192.4", width=1.5, dash="7 6")
    c.path("M202 95L412 192.4")
    c.dot(202, 95)
    c.path("M202 155A60 60 0 0 0 256.4 120.2", width=1.4)
    c.label(246, 167, "$θ$_0")
    c.label(327, 140, "$R$")
    c.path("M434 207L416 335L476 272H425L485 335L467 207ZM434 212L476 272M467 212L425 272")
    c.box(434, 205, 33, 5)
    c.dot(411, 170, 7, "white")
    c.path("M409 178L414 199L400 214L395 231L389 231M412 198L406 214L406 226L401 226M411 184L406 192L393 184M411 185L399 190L389 181", width=3)
    c.label(434, 176, "$M$")
    return c.svg()


def pulley(free_body=False):
    if free_body:
        c = Canvas(162, 191)
        c.start("translate(71 108) rotate(-60)")
        c.box(-27, -41, 54, 41)
        c.line(-86, 0, 105, 0, width=2.4)
        c.end()
    else:
        c = Canvas(466, 355)
        c.ground(12, 330, 442)
        c.path("M118 330L291.2 30V330")
        c.dot(291.2, 30, 13, "white")
        c.dot(291.2, 30, 2)
        c.line(304.2, 30, 304.2, 143)
        c.box(288.2, 143, 32, 44)
        c.label(363, 141, "10 kg")
        c.path("M343 146Q339 154 329 156", width=1.3)
        c.arrow(329, 156, 320, 158, size=7, width=1.3)
        c.start("translate(118 330) rotate(-60)")
        c.box(185, -30, 44, 30)
        c.line(229, -13, 346.4, -13)
        c.line(0, -1, 0, -96, dash="5 5", width=1.3)
        c.line(185, -30, 185, -96, dash="5 5", width=1.3)
        c.dim(0, 185, -68, "2.0 m", 57)
        c.end()
        c.label(145, 94, "10 kg")
        c.path("M170 96Q182 98 191 124", width=1.3)
        c.arrow(191, 124, 195.5, 135.7, size=8, width=1.3)
        c.label(227, 61, "$T$")
        c.path("M188 330A70 70 0 0 0 153 269.38", width=1.4)
        c.label(199, 289, "60°")
    return c.svg()


def spring_table():
    c = Canvas(584, 277)
    c.path("M12 261H566V39")
    c.box(337, 102, 9, 159)
    c.box(535, 102, 9, 159)
    c.box(321, 93, 245, 9)
    c.box(380, 63, 30, 30)
    c.label(395, 84, "$M$")
    c.spring(410, 78, 156, 9, 12)
    c.box(28, 231, 30, 30, dash="5 5")
    c.path("M380 78H321Q189.5 78 58 231", width=1.7, dash="7 6")
    for x, y in ((58, 222), (321, 66), (410, 56)):
        c.line(x, 13, x, y, width=1.15)
    c.dim(58, 321, 23, "$D$")
    c.dim(321, 410, 23, "$X$")
    c.path("M280 93H318", width=1.15)
    c.arrow(292, 163, 292, 93, width=1.3)
    c.arrow(292, 191, 292, 261, width=1.3)
    c.label(292, 183, "$h$")
    return c.svg()


def monkey(c, x, y, scale):
    c.start(f"translate({x} {y}) scale({scale})")
    c.path("M-4 10C-33 26 -31 -4 -21 4Q-18 8 -23 10", width=3.4)
    c.path("M-5 1Q-2 6 -6 13L-1 20L4 18L2 11L6 2", SHADE)
    c.path("M-3 3Q-12 -1 -17 -10M4 2Q12 -1 10 -17M3 12L9 18H12", width=3.8)
    for dx in (-7, 7):
        c.dot(dx, -7, 2.7, "white")
    c.dot(0, -8, 6.7, SHADE)
    c.dot(0, -6, 4.9, "white")
    for dx in (-2, 2):
        c.dot(dx, -8, .45)
    c.end()


def vines(free_body=False):
    if free_body:
        c = Canvas(123, 101)
        monkey(c, 77, 48, 2.1)
    else:
        c = Canvas(553, 325)
        c.line(8, 262, 545, 262, dash="8 6", width=1.3)
        # Both vines have length 280; the reference line goes through the grip.
        c.start("translate(275 262)")
        for angle in (-150, -60):
            c.start(f"rotate({angle})")
            c.path("M0 0H280M280 -6V6")
            c.end()
        c.path("M-85 0A85 85 0 0 1 -73.61 -42.5M85 0A85 85 0 0 0 42.5 -73.61", width=1.4)
        c.end()
        c.label(72, 170, "10 m")
        c.label(143, 171, "$A$")
        c.label(167, 245, "30°")
        c.label(424, 98, "10 m")
        c.label(330, 130, "$B$")
        c.label(367, 212, "60°")
        monkey(c, 275, 263, .8)
        c.label(275, 305, "5.0 kg")
    return c.svg()


def rubber_ball():
    c = Canvas(581, 262)
    c.ground(10, 239, 560)
    c.dot(281, 127, 88, "white", "5 5")
    c.dot(281, 127, 2.5)
    c.line(281, 39, 281, 127)
    c.dot(281, 39, 5)
    c.arrow(269, 39, 193, 39, width=2.4)
    c.label(232, 29, "6.0 m/s")
    c.label(321, 29, "0.10 kg")
    c.label(321, 97, "0.80 m")
    c.dot(281, 215, 2.5)
    c.label(281, 202, "$P$")
    c.line(299, 215, 353, 215, width=1.2)
    c.arrow(327, 215, 327, 239, both=True, size=6, width=1.25)
    c.label(370, 233, "0.20 m")
    c.label(95, 186, "Horizontal", 17)
    c.label(95, 206, "Floor", 17)
    c.path("M143 185Q173 189 151 210Q141 221 154 230", width=1.25)
    c.arrow(154, 230, 163, 239, size=7, width=1.25)
    return c.svg()


def potential_plot():
    c = Canvas(680, 336)
    # Axes use 20 px/cm and 400 px/J. U(10 cm) = 0.4 J, U(0) = 0.
    for i in range(-14, 15, 2):
        x = 300 + 20*i
        c.line(x, 42, x, 306, width=1, color=GRID)
        c.label(x, 324, str(i).replace("-", "−"), 16)
    for j in range(1, 7):
        y = 300 - 40*j
        c.line(9, y, 594, y, width=1, color=GRID)
        c.label(294, y-4, f"0.{j}", 16, "end")
    c.arrow(300, 300, 300, 29)
    c.arrow(9, 300, 611, 300)
    c.label(300, 20, "$U$ (J)")
    c.label(643, 306, "$x$ (cm)")
    # Exact quadratic Bézier for U = 0.004 x² over [-12.65, 12.65] cm.
    c.path("M47 43.964Q300 556.036 553 43.964", width=2.4)
    return c.svg()


def pendulum_ground():
    c = Canvas(518, 250)
    c.line(12, 188, 433, 188, width=2.5)
    c.label(475, 194, "Ground")
    c.line(218, 12, 218, 144)
    c.dot(218, 12)
    c.line(218, 12, 179.4, 138.2, dash="6 5")
    c.dot(179.4, 138.2, 10, HATCH)
    c.dot(218, 144, 10)
    c.arrow(234, 144, 304, 144, width=2.4)
    c.label(270, 133, "$v$")
    c.line(112, 154, 218, 154, dash="5 5", width=1.35)
    c.arrow(118, 154, 118, 188, both=True, size=7, width=1.3)
    c.label(84, 177, "0.5 m")
    c.dot(402, 188)
    c.label(402, 174, "$P$")
    c.line(218, 181, 218, 196, width=1.3)
    c.dim(218, 402, 224, "$d$")
    return c.svg()


def truck(spring=False):
    c = Canvas(562, 198)
    c.line(8, 183, 554, 183, width=2.3)
    c.box(103, 24, 84, 77, "#d5d8da")
    c.box(247, 22, 5, 80, SHADE)
    if spring:
        c.spring(187, 66, 60, 12, 6)
    c.path("M22 101H259V47L283 35H332Q347 35 352 49L365 82Q375 86 375 95V127H363L349 139H44V115H26Z", "white")
    c.path("M259 103V47M279 39V103H334L352 118V127H375M22 108H259M314 42V103M320 89H327")
    c.path("M266 53L278 47V72H266ZM286 46H307V74H286ZM321 46H342L353 76L321 72Z", SHADE)
    c.box(171, 126, 53, 23, "white")
    for x in (91, 314):
        c.dot(x, 154, 29, "white")
        c.dot(x, 154, 11, SHADE)
    c.arrow(409, 113, 544, 113, width=2.4)
    return c.svg()


def crate():
    c = Canvas(109, 99)
    c.box(13, 11, 84, 77, "#d5d8da")
    return c.svg()


def incoming_mass():
    c = Canvas(565, 119)
    c.ground(10, 97, 546)
    c.box(279, 32, 88, 65)
    c.label(323, 71, "4$m$")
    c.dot(137, 64, 5)
    c.label(137, 44, "$m$")
    c.arrow(153, 64, 231, 64, width=2.4)
    c.label(194, 47, "$v$_0")
    return c.svg()


def toboggan():
    c = Canvas(501, 313)
    c.path("M12 261H340V72H479")
    c.line(340, 261, 479, 261, width=1.3, dash="8 6")
    c.box(360, 47, 25, 25)
    c.label(372, 31, "$M$_1")
    c.arrow(351, 60, 279, 60, width=2.4)
    c.label(254, 65, "$v$_0")
    c.arrow(431, 149, 431, 72, width=1.3)
    c.arrow(431, 187, 431, 261, width=1.3)
    c.label(431, 175, "$H$")
    c.path("M52 246Q54 258 65 258H149", width=4)
    c.label(54, 225, "$M$_2")
    c.dim(101, 340, 292, "$D$")
    return c.svg()


def compressed_spring():
    c = Canvas(487, 97)
    c.ground(12, 76, 463)
    c.box(117, 34, 61, 42)
    c.label(148, 61, "1 kg")
    c.spring(178, 55, 98, 14, 6)
    c.box(276, 34, 112, 42)
    c.label(332, 61, "3 kg")
    return c.svg()


def collision():
    c = Canvas(742, 392)
    for x, phase in ((166, "Before Collision"), (550, "After Collision")):
        c.arrow(x-148, 169, x+148, 169, width=1.5)
        c.arrow(x, 302, x, 32, width=1.5)
        c.label(x+162, 175, "$x$")
        c.label(x, 19, "$y$")
        c.label(x, 333, phase, 18, bold=True)
    c.label(371, 374, "View From Above", 18)
    c.dot(71, 169, 12, "white")
    c.dot(71, 169, 12, HATCH)
    c.label(71, 144, "1 kg", 17)
    c.label(71, 206, "$M$_1")
    c.arrow(84, 169, 153, 169, width=2.6)
    c.label(125, 158, "16 m/s", 17)
    c.dot(190, 145, 24, HATCH)
    c.dot(190, 145, 17, "white")
    c.label(190, 149, "$M$_2")
    c.label(190, 107, "4 kg", 17)
    c.label(252, 145, "$v$ = 0", 17)
    c.dot(550, 221, 12, "white")
    c.dot(550, 221, 12, HATCH)
    c.label(519, 226, "$M$_1")
    c.label(589, 226, "1 kg", 17)
    c.arrow(550, 234, 550, 285, width=2.6)
    c.label(587, 265, "12 m/s", 17)
    # The outgoing mass and velocity arrow lie on the same 37-degree ray.
    c.start("translate(550 169) rotate(-37)")
    c.line(0, 0, 42, 0, dash="5 4", width=1.3)
    c.dot(66, 0, 24, HATCH)
    c.dot(66, 0, 17, "white")
    c.arrow(91, 0, 124, 0, width=2.5)
    c.end()
    c.label(603, 134, "$M$_2")
    c.label(596, 92, "4 kg", 17)
    c.label(680, 91, "5 m/s", 17)
    c.path("M654 169A104 104 0 0 0 633.06 106.41", width=1.35)
    c.label(673, 141, "37°", 17)
    return c.svg()


def suspended_block():
    c = Canvas(730, 237)
    for x, phase in ((170, "Before Collision"), (563, "Immediately After Collision")):
        c.path(f"M{x-100} 13h200v13h-200Z", HATCH, 0)
        c.line(x-100, 26, x+100, 26, width=2.3)
        for offset in (-41, 41):
            c.line(x+offset, 26, x+offset, 129, width=1.6)
        c.box(x-60, 129, 120, 35)
        c.label(x, 209, phase, 18, bold=True)
    c.label(170, 153, "2 kg")
    c.arrow(254, 62, 254, 26, width=1.3)
    c.arrow(254, 94, 254, 129, width=1.3)
    c.line(243, 129, 265, 129, width=1.3)
    c.label(254, 84, "1 m", 17)
    c.dot(24, 146.5, 5)
    c.arrow(36, 146.5, 91, 146.5, width=2.4)
    c.label(55, 131, "1000 m/s", 17)
    c.label(55, 179, "0.003 kg", 17)
    c.dot(506, 146.5, 5)
    c.arrow(635, 146.5, 706, 146.5, width=2.4)
    c.label(671, 134, "$v$")
    return c.svg()


def ballistic_path():
    c = Canvas(631, 288)
    c.ground(10, 228, 611)
    c.path("M64 228V61H355V228H340V76H79V228Z", HATCH)
    c.box(102, 27, 58, 34)
    c.label(131, 50, "100$m$", 17)
    c.dot(20, 44, 4.5)
    c.label(20, 28, "$m$")
    c.arrow(32, 44, 88, 44, width=2.3)
    c.label(60, 25, "$v$_0")
    c.path("M170 44H355Q463 44 571 211", width=1.7, dash="6 5")
    c.box(542, 194, 58, 34, "none", dash="5 5")
    c.dot(571, 211, 3)
    c.line(361, 61, 390, 61, width=1.3)
    c.arrow(376, 124, 376, 61, width=1.3)
    c.arrow(376, 162, 376, 228, width=1.3)
    c.label(376, 150, "$h$")
    c.dim(355, 571, 263, "$x$")
    return c.svg()


def track():
    c = Canvas(588, 316)
    c.path("M36 49A158 158 0 0 0 194 207H564", width=2.2)
    c.box(36, 35, 14, 14, INK)
    c.label(18, 53, "$X$")
    c.label(43, 25, "$M$")
    c.label(126, 29, "Block $A$")
    c.path("M86 23Q70 19 60 28", width=1.3)
    c.arrow(60, 28, 50, 36, size=7, width=1.3)
    c.dot(194, 49, 2)
    c.line(194, 49, 153, 90, width=1.35)
    c.label(141, 108, "$R$")
    c.arrow(129, 114, 82.28, 160.72, width=1.35)
    c.label(55, 183, "$μ$_k = 0")
    c.box(187, 193, 14, 14, INK)
    c.label(176, 187, "$M$")
    c.label(249, 147, "Block $B$")
    c.path("M246 157Q236 185 224 181Q215 178 208 186", width=1.3)
    c.arrow(208, 186, 201, 193, size=7, width=1.3)
    c.label(303, 229, "$μ$_k = $μ$")
    c.label(194, 229, "$Y$")
    for x, point in ((411, "$P$"), (564, "$Z$")):
        c.dot(x, 207)
        c.label(x, 229, point)
    c.dim(194, 411, 259, "$L$")
    c.label(294, 304, "Side View", 18)
    return c.svg()


def air_track():
    c = Canvas(577, 146)
    c.line(10, 106, 567, 106, width=2.3)
    for x, length, speed, name in ((99, 165, "3$v$_0", "$A$"), (411, 55, "$v$_0", "$B$")):
        c.box(x-27, 52, 54, 54)
        c.label(x, 85, "$M$")
        c.label(x, 133, name)
        c.arrow(x-27, 38, x-27+length, 38, width=2.3)
        c.label(x-14+length, 43, speed, anchor="start")
    return c.svg()


def force_plot():
    c = Canvas(696, 312)
    # 27 px/m, 52 px/N. Mark the change of slope at exactly 12 m.
    c.line(83, 16, 83, 246, width=1.6)
    c.line(83, 246, 684, 246, width=1.6)
    c.label(34, 109, "Force", 17)
    c.label(34, 130, "(N)", 17)
    c.label(380, 301, "Displacement (m)", 18)
    for j in range(5):
        y = 246-52*j
        c.label(71, y+5, j, 16, "end")
        c.line(78, y, 88, y, width=1.3)
        if j < 4:
            c.line(80, y-26, 86, y-26, width=1.1)
    for i in range(23):
        x = 83+i*27
        tick = 5 if i % 2 == 0 else 3
        c.line(x, 246-tick, x, 246+tick, width=1.25)
        if i % 2 == 0:
            c.label(x, 269, i, 16)
    c.line(407, 17, 407, 246, width=1.3, dash="6 6")
    c.path("M83 38H407L623 246", width=2.4)
    return c.svg()


def model(c, x, y, scale=1):
    c.start(f"translate({x} {y}) scale({scale})")
    c.path("M-6 -18L-13 -11V0L-6 -5M6 -18L13 -11V0L6 -5", SHADE)
    c.path("M-6 -5V-50L0 -61L6 -50V-5Z", "white")
    c.path("M-6 -50H6")
    c.box(-2, -14, 4, 14, SHADE)
    c.end()


def flight(free_body=False):
    if free_body:
        c = Canvas(216, 136)
        model(c, 108, 115, 1.55)
    else:
        c = Canvas(776, 364)
        for x, y, top, bottom in (
            (90, 278, "$t$ = 0", "Engine ignites."),
            (274, 194, "$t$ = 2 s", "Engine shuts down."),
            (462, 118, "Maximum height,", "parachute deploys."),
            (642, 196, "Rocket", "descends."),
        ):
            c.line(x-73, 289, x+73, 289, width=2.2)
            c.label(x, 317, top, 17)
            c.label(x, 340, bottom, 17)
            if x == 90:
                c.path("M69 288Q60 274 77 274Q80 265 90 278Q101 266 105 274Q120 275 112 288Z", SHADE, 1.4)
            if x in (274, 462):
                c.line(x, y, x, 289, width=1.5, dash="6 5")
            if x in (462, 642):
                c.start(f"translate({x} {y-61})")
                c.path("M-30 -26C-28 -60 28 -60 30 -26Z", SHADE)
                for offset in (-30, -19, -9, 0, 9, 19, 30):
                    c.line(offset, -26, 0, 0, width=1.2)
                c.end()
            model(c, x, y)
        c.label(743, 276, "Ground", 17)
    return c.svg()


def skaters():
    """A profile view at the instant of contact, before either skater moves."""
    c = Canvas(304, 328)
    c.line(14, 305, 290, 305, width=1.45)

    def contour(path, fill="white", width=1.55):
        c.path(path, fill=fill, width=width)

    def detail(path, width=1.05):
        c.path(path, width=width)

    def skate(x, direction, scale=1):
        c.start(f"translate({x} 305) scale({direction*scale} {scale})")
        contour("M-8 -24L8 -24L10 -17Q13 -12 23 -11Q28 -10 28 -6H-9Z", width=1.45)
        detail("M-6 -6V-1M20 -6V-1M-11 -1H24Q30 -1 31 -4", 1.4)
        detail("M6 -17L11 -18M9 -14L14 -15", 1)
        c.end()

    # Legs in side view. Each blade rests on the same horizontal ice surface.
    rear = "#e9e9e9"
    contour("M75 162L101 164Q103 184 110 205Q115 216 111 232L105 282H88"
            "L89 224L66 185Z", rear)
    skate(97, 1)
    contour("M57 159L88 160Q86 190 79 217L78 230L66 283H48"
            "Q47 275 51 254L57 221L53 194Q50 176 57 159Z")
    skate(57, 1)
    contour("M206 193H232L214 236L211 286H196L195 237Q195 232 199 220Z", rear)
    skate(203, -1, .84)
    contour("M218 194H249Q252 207 247 232L251 268L254 286H238"
            "Q228 253 227 239L225 229Z")
    skate(246, -1, .84)
    detail("M56 218L65 220M242 231L248 230")

    # The taller skater leans forward slightly to meet the child's hands.
    c.start("rotate(15 88 58)")
    contour("M76 75L80 54Q69 36 80 26Q93 15 107 27L111 39L110 43L115 50"
            "L111 51L110 56Q109 63 105 62L98 61L95 76Z")
    contour("M72 38Q56 29 54 49Q52 66 43 70Q61 71 65 53Q66 46 75 45Z", rear)
    contour("M79 60Q65 54 69 35Q71 19 88 18Q108 16 111 35"
            "Q102 34 98 28Q95 37 88 42Q83 39 83 45Q83 51 88 51L85 57Z", rear)
    detail("M105 41l3 .5M106 55h4M97 61l-5-3")
    c.dot(107, 44, .9)
    c.end()
    contour("M73 67L99 74L97 82Q108 91 111 111L104 133L106 169"
            "L52 166L59 128Q57 95 71 78Z")
    detail("M71 78L97 82M54 160L105 163M65 128L60 143")
    # The shorter skater faces left with bent arms.
    c.start("rotate(14 219 125)")
    contour("M215 144L215 128L207 129Q202 129 201 116L197 115"
            "L201 108Q199 88 218 87Q239 88 235 110L231 123L233 141Z")
    contour("M200 105L197 101Q200 89 210 86Q225 80 234 90Q242 97 239 111"
            "L233 125L225 122L224 115Q230 111 226 106Q223 105 221 110"
            "L217 108L214 98L208 104L207 100Z", rear)
    detail("M202 107L206 106M202 121h4M215 128l5-3")
    c.dot(204, 110, .85)
    c.end()
    contour("M211 137L234 132L237 139Q249 151 248 169L253 199L203 202"
            "L204 175Q202 155 213 144Z")
    detail("M212 144L237 139M204 196L252 193M243 174L248 183")

    # The gloved palms meet on a short vertical segment at x=152.
    contour("M68 95Q65 112 80 148Q84 158 97 157L136 154L133 139"
            "L101 137L87 93")
    detail("M127 139L130 154")
    contour("M133 139L140 135L144 120Q145 117 148 118Q152 119 152 124"
            "V141L144 150L136 154Z", rear)
    contour("M230 155L215 179Q209 187 198 181L168 154L176 142L201 160L216 146")
    detail("M173 158L182 146")
    contour("M176 142L165 136L160 120Q159 117 156 118Q152 119 152 124"
            "V141L160 150L168 154Z", rear)
    detail("M141 143L146 136Q149 132 151 135M163 143L158 136Q155 132 153 135")
    return c.svg()


def build():
    """Return one complete SVG per diagram marker, in the original order."""
    groups = {
        "WFE-1": [pendulum()],
        "WFE-2": [ski_lift()],
        "WFE-3": [incline()],
        "WFE-6": [vertical_circle(), vertical_circle(True)],
        "WFE-7": [cliff(), energy_axes(), energy_axes(True)],
        "WFE-8": [push()],
        "WFE-10": [rope_swing()],
        "WFE-11": [pulley(), pulley(True)],
        "WFE-12": [spring_table()],
        "WFE-13": [vines(), vines(True)],
        "WFE-14": [rubber_ball()],
        "WFE-18": [potential_plot(), pendulum_ground()],
        "WFE-25": [truck(), crate(), truck(True)],
        "WFP-1": [incoming_mass()],
        "WFP-2": [toboggan()],
        "WFP-3": [compressed_spring()],
        "WFP-5": [collision()],
        "WFP-6": [suspended_block()],
        "WFP-7": [ballistic_path()],
        "WFP-9": [track()],
        "WFP-11": [air_track()],
        "WFP-12": [force_plot()],
        "WFP-14": [flight(), flight(True), flight(True), flight(True)],
        "WFP-17": [skaters()],
    }
    return {f"{key}:stem:{n}": svg for key, svgs in groups.items() for n, svg in enumerate(svgs)}
