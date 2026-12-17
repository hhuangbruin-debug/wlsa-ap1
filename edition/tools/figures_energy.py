"""Energy and momentum figures for the multiple-choice practice bank.

Coordinates are in SVG user units. Within a set of answer choices, the same
axes and scaling are used for all graphs. No browser or font files required.
"""

from math import asin, cos, degrees, radians, sin, sqrt
from xml.sax.saxutils import escape


INK = '#171717'
GUIDE = '#636363'
PAPER = '#fff'
LIGHT = '#eee'
DASH = '6 5'


def polar(x, y, radius, angle):
    angle = radians(angle)
    return round(x + radius * cos(angle), 3), round(y + radius * sin(angle), 3)


class Drawing:
    def __init__(self, width, height):
        self.elements = [
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}">',
            f'<rect width="{width}" height="{height}" fill="{PAPER}"/>',
            f'<g stroke="{INK}" stroke-width="1.7" fill="none" '
            'stroke-linejoin="round" stroke-linecap="round">'
        ]

    def svg(self):
        return ''.join(self.elements) + '</g></svg>'

    def path(self, d, width=1.7, color=INK, dash=None, fill='none'):
        pattern = f' stroke-dasharray="{dash}"' if dash else ''
        self.elements.append(
            f'<path d="{d}" stroke-width="{width}" stroke="{color}" fill="{fill}"{pattern}/>'
        )

    def line(self, x, y, u, v, *args, **kwargs):
        self.path(f'M{x} {y}L{u} {v}', *args, **kwargs)

    def guide(self, x, y, u, v):
        self.line(x, y, u, v, 1.25, GUIDE, DASH)

    def arc(self, x, y, r, start, end, **kwargs):
        a, b = polar(x, y, r, start)
        c, d = polar(x, y, r, end)
        self.path(f'M{a} {b}A{r} {r} 0 0 {int(end > start)} {c} {d}', **kwargs)

    def angle(self, x, y, radius, start, end):
        self.arc(x, y, radius, start, end, width=1.25)
        for a, b in ((start + 6, start), (end - 6, end)):
            self.tip(*polar(x, y, radius, a), *polar(x, y, radius, b), size=5)

    def circle(self, x, y, r, fill=PAPER, dash=None):
        pattern = f' stroke-dasharray="{dash}"' if dash else ''
        self.elements.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"{pattern}/>')

    def rect(self, x, y, w, h, fill=LIGHT, hatch=False):
        self.elements.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>')
        if hatch:
            for i in range(8, w + h, 8):
                self.line(x + max(i-h, 0), y + min(i, h),
                          x + min(i, w), y + max(i-w, 0), 1, GUIDE)

    def text(self, x, y, label, font=18, *, italic=False, anchor='middle',
             bold=False, rotate=0):
        style = 'italic' if italic else 'normal'
        weight = 'bold' if bold else 'normal'
        transform = f' transform="rotate({rotate} {x} {y})"' if rotate else ''
        value = escape(str(label))
        self.elements.append(
            f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{font}" '
            f'font-family="Times New Roman,Times,serif" font-style="{style}" '
            f'font-weight="{weight}" stroke="none" fill="{INK}"{transform}>{value}</text>'
        )

    def var(self, x, y, name, font=20, sub=None):
        if sub is None:
            self.text(x, y, name, font, italic=True)
            return
        # Position the two runs independently. Some offline SVG readers ignore
        # baseline shifts and re-center the runs in a nested tspan.
        size = round(font * .74)
        shift = {'min': .66, 'max': .85}.get(sub, .25) * size
        join = round(x - shift + font * (.37 if name == 'm' else .26), 2)
        self.text(join, y, name, font, italic=True, anchor='end')
        self.text(join + 1, y + round(font * .23), sub, size, anchor='start')

    def tip(self, x, y, u, v, size=10, color=INK):
        length = ((u-x)**2 + (v-y)**2)**.5
        dx, dy = (u-x)*size/length, (v-y)*size/length
        self.path(f'M{u} {v}l{-dx + dy*.34:.2f} {-dy - dx*.34:.2f}'
                  f'l{-dy*.68:.2f} {dx*.68:.2f}Z', .5, color, fill=color)

    def arrow(self, x, y, u, v, *, both=False, size=10, width=1.7, color=INK):
        self.line(x, y, u, v, width, color)
        self.tip(x, y, u, v, size, color)
        if both:
            self.tip(u, v, x, y, size, color)

    def floor(self, x, y, end, side=1):
        for pos in range(x+8, end+1, 9):
            self.line(pos, y, pos-7*side, y+7*side, 1.15, GUIDE)
        self.line(x, y, end, y, 2)

    def wall(self, x, y, bottom):
        for pos in range(y, bottom-5, 9):
            self.line(x, pos, x-7, pos+7, 1.15, GUIDE)
        self.line(x, y, x, bottom, 2)

    def spring(self, x, end, y, turns=9, radius=11):
        # Foreshortened return arcs make adjacent turns overlap.
        pitch = (end-x)/(turns+3.7)
        a = round(radius*4/3, 2)
        back = round(.7*pitch, 2)
        front = round(1.7*pitch, 2)
        rise = f'c0 {-a} {front} {-a} {front} 0'
        fall = f'c0 {a} {-back} {a} {-back} 0'
        coil = f'M{x} {y}h{pitch:.2f}' + (rise + fall)*turns + rise
        self.path(coil + f'H{end}', 1.5)


def displaced_spring():
    fig = Drawing(290, 252)
    for y, center in ((73, 193), (187, 111)):
        fig.spring(center + 24, 276, y, 6, 10)
        fig.line(276, y-34, 276, y+34, 2.3)
        fig.rect(center-24, y-26, 48, 52)
        fig.var(center, y+6, 'm')
        fig.guide(111, y-46, 111, y-27 if center == 111 else y+46)
    fig.guide(111, 213, 111, 234)
    fig.guide(193, 27, 193, 46)
    fig.guide(193, 100, 193, 119)
    fig.arrow(111, 34, 193, 34, both=True, color=GUIDE)
    fig.var(152, 24, 'A')
    fig.arrow(80, 187, 13, 187, width=2.4)
    fig.var(44, 177, 'v')
    return fig.svg()


def pulled_pendulum():
    fig = Drawing(248, 202)
    fig.floor(14, 17, 231, side=-1)
    x, y = polar(145, 17, 128, 132)
    fig.line(145, 17, x, y)
    fig.guide(145, 17, 145, 145)
    fig.arc(145, 17, 37, 90, 132, width=1.2)
    fig.var(124, 78, 'θ')
    fig.circle(x, y, 10, GUIDE)
    fig.circle(145, 145, 10)
    fig.arc(145, 17, 164, 90, 132)
    fig.tip(*polar(145, 17, 164, 129), *polar(145, 17, 164, 132))
    return fig.svg()


def energy_time(letter):
    fig = Drawing(236, 190)
    fig.path('M34 10V156H182', 2)
    fig.text(20, 90, 'Energy', 17, rotate=-90)
    fig.text(105, 180, 'Time', 17)
    fig.text(34, 172, '(0, 0)', 13, anchor='end')
    # Solid lines represent kinetic energy, dashed lines potential energy.
    level = 90 if letter == 'D' else 36
    fig.line(34, level, 174, level, 2.5)
    fig.var(157, level-11, 'E', 17, sub='T')
    fig.arrow(145, level-11, 132, level-1, size=6, width=1)
    kinetic, potential = {
        'A': ('M34 36L174 156', 'M34 156L174 36'),
        'B': ('M34 36A70 120 0 0 0 174 36', 'M34 156A70 120 0 0 1 174 156'),
        'C': ('M34 156A70 120 0 0 1 174 156', 'M34 36A70 120 0 0 0 174 36'),
        'D': ('M34 156L104 90L174 156', 'M34 24L104 90L174 24')
    }[letter]
    fig.path(kinetic, 2)
    fig.path(potential, 1.7, GUIDE, '3 3')
    for top, sub in ((True, 'k' if letter == 'B' else 'p'),
                     (False, 'p' if letter == 'B' else 'k')):
        edge = (24 if letter == 'D' else 36) if top else 156
        y = edge + (17 if top else -13)
        fig.var(209, y+4, 'E', 17, sub=sub)
        x = 173 if letter in 'BC' else 165
        fig.arrow(195, y, x, edge+(9 if top else -9), size=6, width=1)
    return fig.svg()


def kinetic_time(letter):
    fig = Drawing(202, 158)
    fig.arrow(26, 132, 26, 28)
    fig.arrow(26, 132, 178, 132)
    fig.var(26, 21, 'K')
    fig.var(188, 138, 't')
    fig.var(15, 148, 'O', 17)
    start = 132 if letter in 'AB' else 102
    end = 78 if letter == 'A' else 37
    curve = f'Q96 {start} 166 {end}' if letter in 'BD' else f'L166 {end}'
    fig.path(f'M26 {start}' + curve, 2.6)
    return fig.svg()


def spring_range():
    fig = Drawing(338, 147)
    fig.path('M16 12V100H324', 2)
    fig.spring(16, 186, 75, 10)
    fig.rect(186, 50, 50, 50, PAPER, hatch=True)
    for x, label in ((131, 'min'), (291, 'max')):
        fig.line(x, 95, x, 106)
        fig.var(x, 127, 'x', sub=label)
    return fig.svg()


def spring_graphs():
    # A-D here identify the graphs referenced *inside* the shared stimulus.
    fig = Drawing(760, 188)
    for i, letter in enumerate('ABCD'):
        x = 190*i + 12
        fig.arrow(x, 124, x, 10)
        fig.arrow(x, 124, x+154, 124)
        fig.var(x+166, 130, 'x', 21)
        for dx, label in ((36, 'min'), (126, 'max')):
            fig.var(x+dx, 145, 'x', 20, sub=label)
        for dx in (36, 81, 126):
            fig.line(x+dx, 121, x+dx, 128)
        for dx in ((36, 126), (81,), (81,), (36, 126))[i]:
            fig.guide(x+dx, 124, x+dx, 38)
        curve = ('38q45 172 90 0', '124l45 -86 45 86',
                 '124q45 -172 90 0', '38h90')[i]
        fig.path(f'M{x+36} {curve}', 2.2)
        fig.text(x+81, 178, letter, 21, bold=True)
    return fig.svg()


def swing_heights():
    fig = Drawing(448, 254)
    # A common radius and two equal half-meter rises locate the four points.
    x, y, radius = 167, 18, 198
    low, middle, high = 216, 181, 146
    edge = round(sqrt(radius**2 - (high-y)**2), 3)
    third = round(x + sqrt(radius**2 - (middle-y)**2), 3)
    fig.floor(108, y, 226, side=-1)
    for start, end, h in ((x-edge, 393, high), (third, 377, middle), (x, 393, low)):
        fig.guide(start, h, end, h)
    angle = degrees(asin((high-y)/radius))
    fig.arc(x, y, radius, angle, 180-angle)
    bob = polar(x, y, radius, 106)
    fig.line(x, y, *bob)
    fig.circle(*bob, 16, INK)
    for px, py, label, shift in ((x-edge, high, 'I', -11), (x, low, 'II', 24),
                                 (third, middle, 'III', 25), (x+edge, high, 'IV', -11)):
        fig.circle(px, py, 2.7, INK)
        fig.text(px, py+shift, label)
    fig.arrow(325, middle, 325, low, both=True, size=7, width=1.3)
    fig.text(355, 205, '0.5 m', 17)
    fig.arrow(391, high, 391, low, both=True, size=7, width=1.3)
    fig.text(415, 187, '1 m', 17)
    return fig.svg()


def rough_track():
    fig = Drawing(406, 182)
    fig.floor(14, 159, 392)
    fig.path('M98 159V33H106A126 126 0 0 0 358 33H366V159Z', fill=LIGHT)
    fig.circle(106, 33, 2.8, INK)
    fig.var(109, 23, 'P')
    fig.line(24, 33, 62, 33, 1.3)
    fig.arrow(43, 85, 43, 33, width=1.4)
    fig.arrow(43, 107, 43, 159, width=1.4)
    fig.var(43, 103, 'h')
    return fig.svg()


def pulley():
    fig = Drawing(171, 244)
    fig.circle(85, 38, 27)
    fig.circle(85, 38, 2.4, INK)
    for x, y, h, sub in ((58, 178, 51, '1'), (112, 119, 74, '2')):
        fig.path(f'M{x-11} {y}v{h}c0 6 22 6 22 0v-{h}Z', fill=LIGHT)
        fig.elements.append(f'<ellipse cx="{x}" cy="{y}" rx="11" ry="4" fill="white"/>')
        fig.line(x, 38, x, y)
        fig.var(27 if sub == '1' else 142, y + h//2 + 5, 'm', sub=sub)
    return fig.svg()


def force_displacement(letter):
    fig = Drawing(183, 180)
    fig.arrow(26, 147, 26, 28)
    fig.arrow(26, 147, 158, 147)
    fig.var(26, 22, 'F')
    fig.var(169, 153, 'x')
    fig.var(14, 163, 'O', 17)
    fig.var(130, 168, 'x', 18, sub='1')
    for x in (78, 130):
        fig.guide(x, 151, x, 43)
    for y in (43, 95):
        fig.guide(22, y, 130, y)
    fig.path({'A': 'M26 95H130', 'B': 'M26 147L130 43',
              'C': 'M26 147H78V43H130', 'D': 'M26 147Q36 58 130 43'}[letter], 3.6)
    return fig.svg()


def sixty_degree_swing():
    fig = Drawing(268, 234)
    x, y, radius = 67, 18, 182
    end = polar(x, y, radius, 30)
    fig.line(x, y, x, y+radius)
    fig.guide(x, y, *end)
    fig.guide(55, end[1], 250, end[1])
    fig.arc(x, y, radius, 30, 90, dash=DASH, color=GUIDE)
    fig.angle(x, y, 39, 30, 90)
    fig.text(98, 78, '60°', 19)
    fig.circle(x, y+radius, 16, INK)
    fig.circle(*end, 16, dash=DASH)
    for level in (y, y+radius):
        fig.line(14, level, 40, level, 1.25)
    fig.arrow(27, 96, 27, y, width=1.3)
    fig.arrow(27, 122, 27, y+radius, width=1.3)
    fig.var(27, 116, 'L', 22)
    return fig.svg()


def oscillation():
    fig = Drawing(452, 140)
    fig.path('M13 12V88H439', 2)
    fig.spring(13, 222, 63, 17)
    fig.rect(222, 38, 50, 50)
    for x, value in ((157, '−A'), (247, '0'), (337, 'A')):
        fig.line(x, 88, x, 101)
        fig.var(x-18, 123, 'x', 18)
        fig.text(x, 123, '=', 18)
        fig.text(x+13, 123, value, 18, italic=value != '0', anchor='start')
    return fig.svg()


def mass_spring(displaced=False):
    fig = Drawing(308, 176 if displaced else 121)
    fig.wall(20, 11, 98)
    fig.floor(20, 98, 294)
    left = 214 if displaced else 200
    if displaced:
        fig.path('M20 67H50l8 13 16 -26 16 26 16 -26 16 26 16 -26 16 26 8 -13H214')
        fig.var(106, 36, 'k')
        fig.guide(162, 27, 162, 145)
        fig.line(246, 104, 246, 137, 1.2, GUIDE)
        fig.arrow(162, 126, 246, 126, both=True, width=1.35)
        fig.var(204, 154, 'x')
    else:
        fig.spring(20, left, 67, 10)
    fig.rect(left, 36, 64, 62)
    fig.var(left+32, 74, 'M', 22)
    return fig.svg()


def energy_height(letter):
    fig = Drawing(194, 171)
    fig.arrow(31, 140, 31, 12, size=12)
    fig.arrow(31, 140, 179, 140, size=12)
    fig.var(15, 32, 'E')
    fig.var(164, 161, 'h')
    fig.path({'A': 'M31 74H161', 'B': 'M31 140L105 74L179 140',
              'C': 'M31 140C59 140 80 110 80 74C80 110 101 140 129 140',
              'D': 'M31 140L161 58'}[letter], 2.2)
    return fig.svg()


def racquet():
    fig = Drawing(240, 235)
    # A 10-degree tilt puts the two trajectories 30 degrees from the normal.
    x, y = 181, 86
    fig.elements.append(f'<g transform="rotate(10 {x} {y})">')
    fig.path('M184 123L190 157H196L202 123Z', fill=PAPER)
    fig.rect(190, 157, 6, 27, PAPER)
    fig.rect(188, 184, 10, 40, INK)
    fig.elements.append('<ellipse cx="193" cy="86" rx="12" ry="51" fill="white"/>')
    for i in range(-8, 9, 4):
        delta = round(51*sqrt(1-(i/12)**2), 2)
        fig.line(193+i, 86-delta, 193+i, 86+delta, .85, GUIDE)
    for i in range(-48, 49, 6):
        delta = round(12*sqrt(1-(i/51)**2), 2)
        fig.line(193-delta, 86+i, 193+delta, 86+i, .85, GUIDE)
    fig.elements.append('</g>')
    fig.guide(x, y, *polar(x, y, 112, 190))
    fig.text(37, 69, 'Normal', 17)
    fig.arrow(x, y, *polar(x, y, 112, 220))
    fig.var(135, 32, 'v')
    fig.line(*polar(x, y, 131, 160), x, y)
    fig.tip(*polar(x, y, 47, 160), *polar(x, y, 28, 160))
    fig.var(106, 134, 'v')
    fig.angle(x, y, 53, 160, 190)
    fig.angle(x, y, 53, 190, 220)
    for angle in (175, 205):
        a, b = polar(x, y, 73, angle)
        fig.var(a, b+6, 'θ')
    return fig.svg()


def pucks():
    fig = Drawing(358, 90)
    fig.floor(12, 69, 346)
    fig.rect(39, 25, 88, 44)
    fig.text(83, 54, 'I', 20)
    fig.spring(127, 270, 47, 9, 10)
    fig.rect(270, 25, 44, 44)
    fig.text(292, 54, 'II', 20)
    return fig.svg()


def collision_paths():
    fig = Drawing(218, 286)
    x, y = 136, 141
    fig.guide(12, y, 205, y)
    fig.guide(x, 259, x, 28)
    fig.tip(x, 43, x, 28)
    fig.var(x, 20, 'y')
    fig.angle(x, y, 26, 120, 180)
    fig.angle(x, y, 26, 180, 240)
    for angle, direction in ((240, -1), (120, 1)):
        fig.guide(*polar(x, y, 55, angle), x, y)
        fig.arrow(*polar(x, y, 133, angle), *polar(x, y, 56, angle), size=13, width=2.7)
        fig.circle(*polar(x, y, 117, angle), 3.5, INK)
        fig.text(79, y+direction*18+6, '60°')
        fig.var(51, y+direction*103+6, 'm', sub=0)
        fig.var(115, y+direction*71+6, 'v', sub=0)
    return fig.svg()


def collision_sequence():
    fig = Drawing(606, 202)
    fig.guide(12, 125, 303, 125)
    fig.arrow(77, 125, 162, 125, width=2)
    fig.circle(77, 125, 12)
    fig.circle(242, 125, 12)
    fig.var(58, 111, 'X')
    fig.var(242, 160, 'Y')
    fig.text(129, 112, '10 m/s', 19)
    fig.text(158, 187, 'Figure I', 19, bold=True)
    x, y = 413, 125
    fig.guide(330, y, 594, y)
    fig.arrow(x, y, *polar(x, y, 136, -53), width=2)
    fig.circle(*polar(x, y, 85, -53), 12)
    fig.angle(x, y, 48, -53, 0)
    fig.text(480, 106, '53°', 19)
    fig.var(438, 52, 'X')
    fig.text(520, 49, '6 m/s', 19)
    fig.text(462, 187, 'Figure II', 19, bold=True)
    return fig.svg()


def second_ball(letter):
    fig = Drawing(209, 144)
    if letter == 'A':
        fig.guide(12, 74, 194, 74)
        fig.circle(61, 74, 11)
        fig.var(43, 50, 'v')
        fig.text(71, 50, '= 0')
    else:
        angle = 53 if letter == 'D' else 37
        x, y = 31, 16
        fig.guide(12, y, 190, y)
        fig.arrow(x, y, *polar(x, y, 120 if letter == 'B' else 147, angle), width=2)
        fig.angle(x, y, 46, 0, angle)
        fig.text(100, 39 if angle == 37 else 47, f'{angle}°')
        cx, cy = polar(x, y, 93, angle)
        fig.circle(cx, cy, 11)
        fig.text(cx+52, cy+1, '4 m/s' if letter == 'B' else '8 m/s', 19)
    return fig.svg()


def impulse_steps():
    fig = Drawing(404, 216)
    fig.arrow(59, 204, 59, 30)
    fig.arrow(59, 117, 316, 117)
    fig.text(50, 21, 'Force (N)')
    fig.text(360, 123, 'Time (s)')
    for value in (-10, 0, 10):
        y = 117 - 6*value
        fig.line(55, y, 63, y, 1.2)
        fig.text(50, y+6, str(value).replace('-', '−'), anchor='end')
    for t in range(1, 5):
        x = 59 + t*56
        fig.line(x, 113, x, 121, 1.25)
        fig.text(x + (10 if t%2 == 0 else 0), 140, t)
    fig.path('M59 57H171V177H283V117', 2.5)
    return fig.svg()


def discs():
    fig = Drawing(262, 211)
    fig.circle(59, 112, 30)
    fig.circle(185, 112, 52)
    fig.var(59, 119, 'm', 24)
    fig.text(175, 119, '2', 23)
    fig.var(192, 119, 'm', 24)
    fig.arrow(12, 58, 106, 58, size=13, width=2.4)
    fig.var(59, 46, 'v', 23)
    fig.arrow(161.5, 41, 208.5, 41, size=13, width=2.4)
    fig.var(174, 30, 'v', 23)
    fig.text(190, 30, '/2', 21)
    fig.text(131, 195, 'Top View', 19)
    return fig.svg()


def circular_table():
    fig = Drawing(267, 267)
    fig.rect(45, 128, 174, 31, '#cecece')
    for x in (36, 211):
        fig.path(f'M{x} 124h20l-5 130h-10Z', fill='#b7b7b7')
    fig.path('M12 109V120Q12 131 24 131H243Q255 131 255 120V109Z', fill='#dedede')
    fig.arrow(133, 118, 133, 211, width=2)
    fig.path('M12 105L37 23Q40 13 51 13H216Q227 13 230 23L255 105'
             'Q257 119 242 119H25Q10 119 12 105Z', fill='#fafafa')
    fig.elements.append('<ellipse cx="133" cy="65" rx="94" ry="43" stroke="#636363" '
                        'stroke-width="1.5" stroke-dasharray="6 5"/>')
    for angle in (119, 299):
        t = radians(angle)
        x, y = round(133+94*cos(t), 2), round(65-43*sin(t), 2)
        fig.tip(x+94*sin(t), y+43*cos(t), x, y, size=12)
    fig.elements.append('<ellipse cx="133" cy="65" rx="8" ry="3" fill="#171717"/>')
    fig.guide(133, 65, 133, 119)
    fig.line(133, 65, 63, 94)
    fig.circle(63, 94, 10, '#aeaeae')
    fig.var(37, 107, 'm')
    fig.var(92, 73, 'r')
    return fig.svg()


def impulse_trapezoid():
    fig = Drawing(456, 207)
    fig.arrow(39, 164, 39, 33)
    fig.arrow(39, 164, 396, 164)
    fig.var(34, 22, 'F')
    fig.text(62, 22, '(N)')
    fig.var(411, 170, 't')
    fig.text(432, 170, '(s)')
    fig.guide(39, 52, 326, 52)
    for t in range(1, 6):
        x = 39 + t*63
        if t in (2, 4):
            fig.guide(x, 52, x, 164)
        fig.line(x, 160, x, 168, 1.2)
        fig.text(x, 189, t)
    for force in (1, 2):
        y = 164 - 56*force
        fig.line(35, y, 43, y, 1.2)
        fig.text(23, y+6, force)
    fig.var(24, 178, 'O', 18)
    fig.path('M102 164L165 52H291L354 164', 2.5)
    return fig.svg()


def wall_bounce():
    fig = Drawing(218, 290)
    x, y = 189, 144
    fig.rect(x, 12, 13, 263, LIGHT, hatch=True)
    fig.guide(13, y, x, y)
    fig.guide(x, y, 60, 15)
    fig.tip(80, 35, 60, 15)
    fig.circle(106, 61, 9, dash='4 3')
    fig.guide(x, y, 60, 273)
    fig.arrow(60, 273, 109, 224, width=2)
    fig.circle(60, 273, 9, INK)
    fig.var(36, 279, 'm')
    fig.var(109, 253, 'v')
    fig.angle(x, y, 73, 135, 180)
    fig.angle(x, y, 73, 180, 225)
    for angle in (157.5, 202.5):
        a, b = polar(x, y, 90, angle)
        fig.var(a, b+6, 'θ')
    return fig.svg()


def build():
    """Map field-relative diagram references to self-contained SVG images."""
    output = {}
    contexts = {
        'WE-1': displaced_spring, 'WE-4': pulled_pendulum,
        'WE-18': swing_heights, 'WE-19': swing_heights,
        'WE-20': rough_track, 'WE-29': pulley, 'WE-31': sixty_degree_swing,
        'WE-33': oscillation, 'WE-35': mass_spring, 'WE-37': lambda: mass_spring(True),
        'WP-16': racquet, 'WP-19': pucks, 'WP-33': collision_paths,
        'WP-34': collision_sequence, 'WP-35': impulse_steps, 'WP-36': discs,
        'WP-38': circular_table, 'WP-41': impulse_trapezoid, 'WP-42': wall_bounce,
    }
    for question, draw in contexts.items():
        output[f'{question}:context:0'] = draw()
    for question in ('WE-16', 'WE-17'):
        output[f'{question}:context:0'] = spring_range()
        output[f'{question}:context:1'] = spring_graphs()
    options = {
        'WE-6': energy_time, 'WE-15': kinetic_time, 'WE-30': force_displacement,
        'WP-7': energy_height, 'WP-34': second_ball,
    }
    for question, draw in options.items():
        for letter in 'ABCD':
            output[f'{question}:{letter}:0'] = draw(letter)
    return output
