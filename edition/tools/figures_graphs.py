"""Original graph practice. Numerical axes use SI units unless otherwise labeled."""
from math import cos, pi
from xml.etree import ElementTree as ET

from .figures_kinematics import Drawing
from .figure_type import typeset


def trace(d, points):
    d.path('M' + ' L'.join(f'{x:.3f} {y:.3f}' for x, y in points), 2.8)


def plot(ylabel, xlabel, xmax, ymax, ticks, points, guides=()):
    """Plot a nonnegative quantity and projection lines at the specified readings."""
    d = Drawing(468, 298)

    def xy(x, y):
        return 76 + 312*x/xmax, 240 - 180*y/ymax

    d.arrow(76, 251, 76, 35)
    d.arrow(64, 240, 413, 240)
    if len(ylabel) > 15:
        d.text(12, 23, ylabel, 19, anchor='start')
    else:
        d.text(76, 23, ylabel, 19)
    d.text(451, 284, xlabel, 19, anchor='end')
    d.text(64, 260, 0, anchor='end')
    for x in range(1, xmax + 1):
        u, v = xy(x, 0)
        d.line(u, v-4, u, v+4)
        d.text(u, 262, x)
    for y in ticks:
        u, v = xy(0, y)
        d.line(u-4, v, u+4, v)
        d.text(u-11, v+6, y, anchor='end')
    for x, y in guides:
        u, v = xy(x, y)
        d.line(76, v, u, v, 1.1, dash='5 5')
        d.line(u, v, u, 240, 1.1, dash='5 5')
    trace(d, [xy(x, y) for x, y in points])
    return d


def velocity_choices():
    paths = [
        'M36 31 L132 80 L228 31',
        'M36 129 L228 31',
        'M36 31 L228 129',
        'M36 80 Q132 -18 228 80',
    ]
    for path in paths:
        d = Drawing(282, 156)
        d.arrow(36, 140, 36, 15)
        d.arrow(27, 80, 251, 80)
        d.text(19, 23, '$v$', 21)
        d.text(272, 102, '$t$ (s)', 18, anchor='end')
        d.text(23, 99, 0, 17)
        for x, t in ((132, 2), (228, 4)):
            d.line(x, 76, x, 84)
            d.text(x, 104, t, 18)
        d.path(path, 2.8)
        yield d


def torque_choices():
    for first, last in [(2, 1), (1, -2), (-2, 1), (2, -1)]:
        d = Drawing(302, 178)
        d.arrow(48, 162, 48, 29)
        d.arrow(39, 94, 264, 94)
        d.text(9, 19, 'Torque (N m)', 18, anchor='start')
        d.text(296, 117, '$t$ (s)', 18, anchor='end')
        d.text(31, 101, 0, 17)
        for val in (-2, -1, 1, 2):
            y = 94 - val*25
            d.line(44, y, 52, y)
            d.text(37, y+6, str(val).replace('-', '−'), 17, anchor='end')
        for x, t in ((112, 2), (240, 6)):
            d.line(x, 90, x, 98)
            d.text(x+11, 111, t, 17)
        a, b = 94-first*25, 94-last*25
        d.line(48, a, 112, a, 3)
        d.line(112, b, 240, b, 3)
        d.line(112, min(a,b,94), 112, max(a,b,94), 1, dash='4 4')
        d.line(240, 94, 240, b, 1, dash='4 4')
        yield d


def oscillator():
    d = Drawing(444, 266)
    d.arrow(67, 240, 67, 22)
    d.arrow(52, 132, 413, 132)
    d.text(45, 27, '$x$', 21)
    d.text(425, 140, '$t$', 21)
    d.text(51, 152, 0, 18)
    for y, label in [(48, '$A$'), (216, '−$A$')]:
        d.line(63, y, 71, y)
        d.text(52, y+6, label, 19, anchor='end')
    for x, label, y in [(227, '$T$/2', 216), (387, '$T$', 48)]:
        d.line(x, y, x, 132, 1.1, dash='5 5')
        d.line(67, y, x, y, 1.1, dash='5 5')
        d.text(x, 120 if y>132 else 155, label, 19)
    trace(d, [(67+320*i/128, 132-84*cos(2*pi*i/128)) for i in range(129)])
    return d


def energy_choices():
    for cycles, sign in [(2, 1), (2, -1), (1, -1), (1, 1)]:
        d = Drawing(280, 154)
        d.arrow(35, 128, 35, 12)
        d.arrow(26, 119, 250, 119)
        d.text(18, 24, '$K$', 20)
        d.text(264, 124, '$t$', 20)
        d.text(21, 137, 0, 17)
        for x, label in [(133, '$T$/2'), (231, '$T$')]:
            d.line(x, 119, x, 26, 1, dash='4 4')
            d.text(x, 142, label, 18)
        trace(d, [(35+196*i/128, 119-45*(1+sign*cos(2*pi*cycles*i/128)))
                  for i in range(129)])
        yield d


def build():
    motion = plot('$x$ (m)', '$t$ (s)', 4, 4, [2, 4],
                  [(i/16, i/16*(4-i/16)) for i in range(65)], [(2, 4)])
    rotation = plot('Angular velocity (rad/s)', '$t$ (s)', 6, 12, range(2, 13, 2),
                    [(0, 0), (6, 12)], [(4, 8)])
    rotation.line(76, 180, 388, 90, 2.8)
    rotation.text(402, 63, '$P$', 20)
    rotation.text(403, 99, '$Q$', 20)
    drawings = {
        'GR-01': motion,
        'GR-02': plot('$F$ (N)', '$a$ (m/s²)', 4, 10, range(2, 11, 2),
                      [(0, 2), (4, 10)], [(2, 6), (4, 10)]),
        'GR-03': plot('$U$ (J)', '$x$ (m)', 6, 10, range(2, 11, 2),
                      [(0, 2), (2, 6), (4, 2), (6, 10)], [(2, 6), (4, 2), (6, 10)]),
        'GR-04': plot('$F$ (N)', '$t$ (s)', 2, 6, (2, 4, 6),
                      [(0, 0), (1, 6), (2, 0)], [(1, 6)]),
        'GR-05': rotation,
        'GR-06': plot('$L$ (kg m²/s)', '$t$ (s)', 6, 6, (2, 4, 6),
                      [(0, 2), (2, 6), (6, 2)], [(2, 6), (6, 2)]),
        'GR-07': oscillator(),
        'GR-08': plot('$P$ (kPa)', '$h$ (m)', 4, 36, (8, 16, 26, 36),
                      [(0, 0), (2, 16), (4, 36)], [(2, 16), (4, 36)]),
    }
    catalog = {key+':context:0': d for key, d in drawings.items()}
    for key, choices in [('GR-01', velocity_choices), ('GR-06', torque_choices),
                         ('GR-07', energy_choices)]:
        for letter, drawing in zip('ABCD', choices(), strict=True):
            catalog[f'{key}:{letter}:0'] = drawing
    return {key: typeset(ET.fromstring(d.svg())).decode() for key, d in catalog.items()}
