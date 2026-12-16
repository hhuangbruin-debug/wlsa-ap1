"""Small orthographic drawing vocabulary. All distances are SVG viewBox units."""

from html import escape
from math import cos, hypot, pi, sin

INK = "#142a48"
SUB = "#506783"
LINE = "#96acc6"
GRID = "#dbe5f1"
BLUE = "#245be0"
TEAL = "#087b70"
WARM = "#b74a15"
RED = "#bd334a"
PALE = "#e7efff"
MINT = "#d7f3eb"
PEACH = "#ffeadc"
WATER = "#dcf1ff"
WHITE = "#fff"


def n(value):
    return str(round(value, 2)).removesuffix(".0")


def svg(*parts):
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 300" '
        'stroke-linejoin="round" stroke-linecap="round" font-family="Arial,sans-serif">'
        + "".join(parts)
        + "</svg>"
    )


def line(x, y, u, v, color=INK, width=2.5, dash=""):
    style = f' stroke-dasharray="{dash}"' if dash else ""
    return (
        f'<line x1="{n(x)}" y1="{n(y)}" x2="{n(u)}" y2="{n(v)}" '
        f'stroke="{color}" stroke-width="{n(width)}"{style}/>'
    )


def path(d, color=INK, width=2.5, fill="none", dash=""):
    style = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<path d="{d}" stroke="{color}" fill="{fill}" stroke-width="{width}"{style}/>'


def dot(x, y, r=4, fill=INK, stroke="none", width=2):
    return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{fill}" stroke="{stroke}" stroke-width="{width}"/>'


def rect(x, y, w, h, fill=PALE, stroke=BLUE, r=4, width=2):
    return (
        f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" '
        f'rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{width}"/>'
    )


def text(x, y, label, color=INK, size=20, align="middle", italic=False, bold=False, halo=False):
    # y is the alphabetic baseline, which is more consistent across browsers.
    font = ' font-style="italic" font-family="Times New Roman,serif"' if italic else ""
    outline = ' stroke="white" stroke-width="5" paint-order="stroke"' if halo else ""
    weight = ' font-weight="bold"' if bold else ""
    return (
        f'<text x="{n(x)}" y="{n(y)}" fill="{color}" font-size="{size}" '
        f'text-anchor="{align}"{weight}{font}{outline}>{escape(str(label))}</text>'
    )


def fraction(x, y, top, bottom, color, size=17):
    """Center a single-symbol quotient on its horizontal rule in an SVG."""
    return (
        text(x, y - 4, top, color, size, italic=top.isalpha())
        + line(x - size * 0.48, y, x + size * 0.48, y, color, 1.5)
        + text(x, y + size, bottom, color, size)
    )


def var(x, y, s, c=INK, size=23, align="middle", halo=False):
    return text(x, y, s, c, size, align, True, False, halo)


def arrow(x, y, u, v, c=BLUE, w=3.5, head=12, both=False, dash=""):
    length = hypot(v - y, u - x)
    if length < 0.5:
        return ""
    dx, dy = (u - x) / length, (v - y) / length
    head = min(head, length * (0.36 if both else 0.6))

    def tip(a, b, k):
        i, j = head * dx * k, head * dy * k
        return path(
            f"M{n(a)} {n(b)} l{n(-i + 0.42 * j)} {n(-j - 0.42 * i)} l{n(-0.84 * j)} {n(0.84 * i)} Z",
            c,
            1,
            c,
        )

    start = 0.7 * head if both else 0
    return (
        line(x + start * dx, y + start * dy, u - 0.7 * head * dx, v - 0.7 * head * dy, c, w, dash)
        + tip(u, v, 1)
        + (tip(x, y, -1) if both else "")
    )


def arc(x, y, r, a, b, c=BLUE, tip=False, width=2.5):
    """Angles in mathematical degrees. Positive angles are counterclockwise."""
    a, b = a * pi / 180, b * pi / 180
    p, q = x + r * cos(a), y - r * sin(a)
    u, v = x + r * cos(b), y - r * sin(b)
    sign = 1 if b > a else -1
    out = path(
        f"M{n(p)} {n(q)} A{n(r)} {n(r)} 0 {int(abs(b - a) > pi)} {int(b < a)} {n(u)} {n(v)}",
        c,
        width,
    )
    if tip:
        out += arrow(
            u + sign * sin(b) * 10,
            v + sign * cos(b) * 10,
            u - sign * sin(b) * 2,
            v - sign * cos(b) * 2,
            c,
            width,
            10,
        )
    return out


def guide(x, y, u, v, c=LINE):
    return line(x, y, u, v, c, 1.7, "5 5")


def dim(x, u, y, label, c=SUB):
    return (
        line(x, y - 7, x, y + 7, c, 1.7)
        + line(u, y - 7, u, y + 7, c, 1.7)
        + arrow(x, y, u, y, c, 1.5, 8, True)
        + text((x + u) / 2, y - 8, label, c, 19, halo=True)
    )


def height(x, y, v, label, c=SUB, left=True):
    return (
        line(x - 7, y, x + 7, y, c, 1.7)
        + line(x - 7, v, x + 7, v, c, 1.7)
        + arrow(x, y, x, v, c, 1.5, 8, True)
        + text(
            x - 11 if left else x + 11,
            (y + v) / 2 + 7,
            label,
            c,
            20,
            "end" if left else "start",
            halo=True,
        )
    )


def wall(x, y, v, right=False):
    sign = 1 if right else -1
    return (
        rect(x if right else x - 17, y, 17, v - y, "#e7edf5", "none", 0)
        + "".join(line(x, i, x + sign * 16, i + 10, LINE, 1.4) for i in range(y, v - 8, 12))
        + line(x, y, x, v, INK, 3.5)
    )


def floor(x, u, y, rough=False):
    k = 9 if rough else 17
    return (
        rect(x, y, u - x, 12, "#ffeadc" if rough else "#ecf1f8", "none", 0)
        + "".join(
            line(i, y, i - 7, y + 10, WARM if rough else LINE, 1.4) for i in range(x + 8, u, k)
        )
        + line(x, y, u, y, WARM if rough else INK, 3)
    )


def pivot(x, y):
    return dot(x, y, 8, WHITE, INK, 2.6) + dot(x, y, 3, INK)


def spring(x, u, y, c=BLUE, count=9, amp=12):
    step = (u - x - 24) / (2 * count)
    d = f"M{x} {y} h12"
    d += "".join(
        f"L{n(x + 12 + (j + 0.5) * step)} {n(y + amp * (-1 if j % 2 == 0 else 1))}"
        for j in range(2 * count)
    )
    return path(d + f"L{u - 12} {y} h12", c, 2.7)


def cart(x, y, w=84, h=48, label="", c=BLUE, fill=PALE):
    # x is the center, y the surface
    return (
        rect(x - w / 2, y - h - 12, w, h, fill, c, 6, 2.5)
        + "".join(
            dot(x + a * w * 0.29, y - 7, 7, WHITE, INK, 2.5) + dot(x + a * w * 0.29, y - 7, 2)
            for a in (-1, 1)
        )
        + (text(x, y - h / 2 - 5, label, c, 20, bold=True) if label else "")
    )


def axes(x, y, xmax, top, bottom):
    return arrow(x - 8, y, xmax, y, SUB, 2, 10) + arrow(x, bottom, x, top, SUB, 2, 10)
