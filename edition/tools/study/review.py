"""Setup and analysis figures for the final-review models, in the book's 520×300 frame."""

from math import sqrt

from .drawing import (
    BLUE,
    GRID,
    INK,
    LINE,
    MINT,
    PALE,
    PEACH,
    RED,
    SUB,
    TEAL,
    WARM,
    WATER,
    WHITE,
    arc,
    arrow,
    axes,
    cart,
    dim,
    dot,
    floor,
    guide,
    height,
    line,
    n,
    path,
    pivot,
    rect,
    spring,
    svg,
    text,
    var,
    wall,
)


def divide():
    return line(260, 25, 260, 275, GRID, 2)


def label(x, y, s, color=INK, size=19):
    return text(x, y, s, color, size, bold=True, halo=True)


def rotate(x, y, deg, *parts):
    return f'<g transform="rotate({deg} {x} {y})">' + "".join(parts) + "</g>"


def chart(x, y, vertical, horizontal="t (s)", end=482, top=44, bottom=252, zero=True):
    return (
        axes(x, y, end, top, bottom)
        + text(x, top - 15, vertical, SUB, 19)
        + text(end - 1, y + 30, horizontal, SUB, 18, "end")
        + (text(x - 14, y + 20, "0", SUB, 17) if zero else "")
    )


def sub(x, y, base, index, color=INK):
    return var(x - 5, y, base, color) + text(x + 3, y + 5, index, color, 15, "start")


def vector_sum():
    setup = svg(
        line(40, 210, 476, 210, LINE),
        guide(260, 250, 260, 40),
        text(24, 217, "W", SUB),
        text(494, 217, "E", SUB),
        text(260, 29, "N", SUB),
        arrow(260, 210, 398.56, 130, BLUE),
        arrow(260, 210, 76.15, 55.73, TEAL),
        dot(260, 210),
        arc(260, 210, 60, 0, 30),
        arc(260, 210, 60, 140, 180, TEAL),
        label(348, 193, "30°", BLUE),
        label(178, 190, "40°", TEAL),
        label(406, 108, "A  2 m/s", BLUE),
        label(128, 35, "B  3 m/s", TEAL),
    )
    # 70 px per m/s. Only B is translated.
    analysis = svg(
        guide(190.37, 54.99, 230, 54.99),
        guide(230, 54.99, 230, 260),
        line(95, 260, 428, 260, LINE),
        arrow(230, 260, 351.24, 190, BLUE),
        arrow(351.24, 190, 190.37, 54.99, TEAL),
        arrow(230, 260, 190.37, 54.99, WARM),
        dot(230, 260),
        dot(190.37, 54.99, 4, WARM),
        var(305, 247, "A", BLUE),
        var(302, 122, "B", TEAL),
        var(182, 158, "R", WARM),
        dim(190.37, 230, 45, "0.566"),
        height(401, 54.99, 260, "2.93", SUB, False),
        guide(337, 55, 409, 55),
        text(97, 284, "m/s", SUB),
        arc(230, 260, 45, 100.94, 180, WARM),
        var(162, 226, "θ", WARM),
    )
    return setup, analysis


def round_trip():
    setup = svg(
        rotate(
            248,
            154,
            -21,
            floor(73, 423, 154),
            dot(73, 154, 6),
            dot(423, 154, 6),
            arrow(82, 80, 414, 80),
            label(248, 67, "4 m/s", BLUE),
            arrow(414, 130, 82, 130, TEAL),
            label(248, 117, "3 m/s", TEAL),
            dim(73, 423, 202, "120 m"),
        ),
        var(64, 230, "A"),
        var(435, 92, "B"),
    )
    analysis = svg(
        chart(70, 238, "x (m)"),
        guide(70, 62, 220, 62),
        guide(220, 62, 220, 238),
        line(70, 238, 220, 62, BLUE, 4),
        line(220, 62, 420, 238, TEAL, 4),
        line(70, 238, 420, 238, WARM, 3, "7 6"),
        dot(220, 62),
        dot(420, 238),
        text(41, 69, "120"),
        text(220, 265, "30"),
        text(420, 265, "70"),
        label(119, 125, "+4", BLUE),
        label(353, 143, "−3", TEAL),
    )
    return setup, analysis


def stopping():
    setup = svg(
        floor(21, 498, 192),
        cart(58, 192, 64, 37),
        arrow(41, 113, 134, 113),
        label(93, 94, "10 m/s", BLUE),
        wall(460, 66, 192, True),
        line(60, 214, 100, 214, TEAL, 6),
        line(100, 214, 420, 214, BLUE, 6),
        guide(100, 139, 100, 230),
        guide(420, 147, 420, 230),
        var(79, 237, "d", TEAL),
        var(89, 242, "r", TEAL, 15),
        var(258, 237, "d", BLUE),
        var(268, 242, "b", BLUE, 15),
        dim(60, 460, 277, "50 m"),
        dot(420, 192, 6, BLUE),
    )
    analysis = svg(
        rect(68, 68, 21, 169, MINT, "none", 0),
        path("M89 68L425 237H89Z", "none", 0, PALE),
        chart(68, 237, "v (m/s)"),
        guide(89, 68, 89, 237),
        line(68, 68, 89, 68, TEAL, 4),
        line(89, 68, 425, 237, BLUE, 4),
        text(45, 74, "10"),
        text(98, 265, "0.50"),
        text(414, 265, "8.50"),
        line(79, 121, 164, 54, TEAL, 1.6),
        label(191, 55, "5 m", TEAL),
        label(205, 196, "40 m", BLUE),
    )
    return setup, analysis


def window_drop():
    setup = svg(
        floor(58, 472, 261),
        rect(133, 38, 137, 223, PALE, LINE, 2),
        rect(164, 134, 78, 57, WHITE, BLUE, 2),
        line(203, 135, 203, 190, LINE),
        line(165, 162, 241, 162, LINE),
        height(50, 38, 261, "H"),
        height(152, 134, 191, "1.75 m"),
        guide(270, 38, 320, 38),
        dot(320, 38, 8, BLUE),
        guide(320, 46, 320, 260),
        guide(240, 134, 320, 134),
        guide(240, 191, 320, 191),
        dot(320, 134, 6, TEAL),
        dot(320, 191, 6, TEAL),
        var(299, 127, "A"),
        var(299, 186, "B"),
        height(356, 134, 191, "0.10 s", TEAL, False),
        height(356, 191, 261, "0.20 s", WARM, False),
        arrow(369, 35, 369, 96, RED),
        var(390, 73, "g", RED),
    )
    analysis = svg(
        path("M374 241V88L392 79V241Z", "none", 0, MINT),
        chart(68, 241, "v (m/s)"),
        line(68, 241, 428, 61, BLUE, 3.5),
        guide(374, 88, 374, 241, TEAL),
        guide(392, 79, 392, 241, TEAL),
        guide(428, 61, 428, 241),
        dot(374, 88, 5, TEAL),
        dot(392, 79, 5, TEAL),
        var(356, 78, "A", TEAL),
        var(386, 58, "B", TEAL),
        text(423, 269, "2"),
        label(238, 200, "1.75 m", TEAL),
        arrow(282, 194, 382, 176, TEAL, 2, 9),
        guide(68, 61, 428, 61),
        text(43, 69, "20"),
    )
    return setup, analysis


def throw_up():
    setup = svg(
        floor(58, 462, 261),
        floor(58, 214, 97),
        wall(214, 97, 261),
        height(115, 98, 260, "H"),
        guide(215, 97, 406, 97),
        dot(266, 97, 7, BLUE),
        arrow(266, 89, 266, 33, BLUE),
        label(192, 48, "15 m/s", BLUE),
        var(287, 31, "A"),
        arrow(307, 31, 307, 257, TEAL),
        dot(307, 261, 6, TEAL),
        var(329, 250, "B"),
        height(384, 31, 97, "yₘₐₓ", SUB, False),
        arrow(409, 142, 409, 210, RED),
        var(432, 184, "g", RED),
    )
    analysis = svg(
        path("M80 109V49L185 109Z", "none", 0, MINT),
        path("M185 109H430V249Z", "none", 0, PEACH),
        chart(80, 109, "v (m/s)", top=36, bottom=267),
        line(80, 49, 430, 249, BLUE, 3.5),
        guide(80, 249, 430, 249),
        guide(430, 109, 430, 249),
        text(51, 56, "15"),
        text(48, 255, "−35"),
        text(181, 137, "1.5"),
        text(430, 98, "5"),
        label(111, 97, "+", TEAL, 26),
        label(351, 163, "−", WARM, 28),
        dot(185, 109, 5),
        dot(430, 249, 5),
    )
    return setup, analysis


def horizontal():
    setup = svg(
        floor(24, 123, 77),
        wall(123, 77, 239),
        floor(24, 492, 239),
        height(80, 77, 239, "5 m"),
        path("M123 77Q285 77 447 239", BLUE, 3),
        dot(123, 77, 7, BLUE),
        dot(447, 239, 6, BLUE),
        arrow(123, 77, 245, 77, TEAL),
        label(194, 55, "10 m/s", TEAL),
        dim(123, 447, 280, "x"),
        arrow(406, 48, 406, 126, RED),
        var(429, 94, "g", RED),
    )

    def triangle(x, h, a, b, c):
        return "".join(
            [
                arrow(x, 78, x + 150, 78, c),
                arrow(x + 150, 78, x + 150, 78 + h, c),
                arrow(x, 78, x + 150, 78 + h, INK),
                label(x + 75, 57, a, c),
                text(x + 160, 85 + h / 2, b, c, 18, "start"),
                arc(x, 78, 48, -(45 if h == 150 else 26.565), 0, c),
            ]
        )

    analysis = svg(
        divide(),
        triangle(26, 150, "10 m/s", "10", BLUE),
        triangle(287, 75, "10 m", "5", TEAL),
        label(125, 262, "45°", BLUE),
        label(384, 262, "26.6°", TEAL),
        var(71, 173, "v", INK),
        var(349, 157, "Δr", INK),
    )
    return setup, analysis


def rebound():
    setup = svg(
        dot(164, 59.5, 6, BLUE),
        arrow(164, 66, 164, 99, BLUE),
        height(113, 59.5, 100, "h"),
        line(142, 78, 349, 285, INK, 3.5),
        dot(164, 100, 6),
        var(141, 129, "P"),
        arrow(164, 100, 266, 100, TEAL),
        var(230, 86, "u", TEAL),
        path("M164 100 Q245 100 326 262", BLUE, 3.2),
        dot(326, 262, 6, BLUE),
        var(349, 263, "Q"),
        guide(236, 172, 136, 172),
        arc(236, 172, 45, 135, 180, WARM),
        text(161, 156, "45°", WARM),
        arrow(403, 62, 403, 136, RED),
        var(426, 106, "g", RED),
    )
    analysis = svg(
        line(134, 50, 334, 250, INK, 3),
        path("M134 50 Q234 50 334 250", BLUE, 3),
        guide(134, 50, 334, 50),
        guide(334, 50, 334, 250),
        dim(134, 334, 37, "x"),
        height(380, 50, 250, "y", TEAL, False),
        dot(134, 50, 6),
        dot(334, 250, 6),
        var(111, 61, "P"),
        var(320, 275, "Q"),
        rotate(197, 150, 45, text(197, 150, "PQ", INK, 20)),
        label(154, 223, "x = y", TEAL),
    )
    return setup, analysis


def cliff():
    setup = svg(
        floor(26, 111, 74),
        wall(111, 74, 263),
        floor(26, 496, 263),
        height(91, 74, 263, "90 m"),
        path("M111 74Q237 -20.5 363 263", BLUE, 3),
        guide(111, 74, 292, 74),
        arrow(111, 74, 185, 18.5, TEAL),
        dot(111, 74, 6),
        dot(363, 263, 5, BLUE),
        arc(111, 74, 37, 0, 36.87, TEAL),
        label(177, 100, "37°", TEAL, 18),
        label(250, 24, "25 m/s", TEAL),
        arrow(424, 75, 424, 150, RED),
        var(449, 117, "g", RED),
    )
    analysis = svg(
        divide(),
        chart(59, 84, "y (m)", end=237, top=41, bottom=262),
        path("M59 84 Q134 4 209 244", BLUE, 3),
        guide(59, 244, 209, 244),
        guide(209, 84, 209, 244),
        dot(134, 84, 5, BLUE),
        dot(209, 244, 5, BLUE),
        text(132, 112, "3"),
        text(209, 73, "6"),
        text(30, 251, "−90"),
        arrow(300, 59, 384, 59, TEAL),
        arrow(384, 59, 384, 248, WARM),
        arrow(300, 59, 384, 248, BLUE),
        label(345, 41, "20 m/s", TEAL),
        label(439, 158, "45 m/s", WARM),
        arc(300, 59, 40, -66.04, 0, BLUE),
        var(348, 98, "θ", BLUE),
        var(317, 187, "v", BLUE),
    )
    return setup, analysis


def spring_graph():
    setup = svg(
        chart(66, 242, "F (N)", "ℓ (cm)", end=489),
        path("M122 53.36 L266 242 L410 53.36", BLUE, 3.5),
        guide(66, 111, 366, 111),
        text(42, 118, "10"),
        *(guide(x, 111, x, 242) + dot(x, 111, 6, BLUE) for x in (166, 366)),
        *(text(x, 268, t) for x, t in [(166, "5"), (266, "10"), (366, "15")]),
        dot(266, 242, 6, TEAL),
    )

    def state(y, x, color):
        return (
            spring(73, x, y, color)
            + rect(x, y - 20, 36, 40, PALE, INK)
            + arrow(x, y - 35, 283, y - 35, color)
            + var(x + (18 if x > 283 else -18), y - 29, "F", color)
        )

    analysis = svg(
        wall(73, 40, 260),
        guide(283, 44, 283, 266),
        label(283, 31, "10 cm", SUB),
        state(98, 241, TEAL),
        state(218, 325, BLUE),
        text(429, 105, "8 cm", TEAL),
        text(447, 226, "12 cm", BLUE),
    )
    return setup, analysis


def spring_pair():
    setup = svg(
        floor(43, 468, 204, True),
        rect(78, 122, 96, 82),
        rect(301, 122, 96, 82, MINT, TEAL),
        text(126, 171, "50 N"),
        text(349, 171, "60 N"),
        spring(174, 301, 164, WARM, 7, 10),
        label(236, 109, "400 N/m", WARM),
        arrow(397, 163, 485, 163),
        label(441, 143, "10 N", BLUE),
        label(237, 257, "Δℓ = 2 cm", WARM),
    )
    analysis = svg(
        divide(),
        label(128, 56, "1"),
        label(388, 56, "2"),
        dot(128, 148, 6),
        line(365, 132, 365, 164, LINE, 1.7),
        dot(365, 148, 6),
        arrow(128, 148, 68, 148, WARM),
        arrow(128, 148, 188, 148, TEAL),
        label(81, 128, "8 N", WARM),
        label(181, 128, "8 N", TEAL),
        var(184, 184, "fₛ", TEAL),
        var(80, 184, "Fₛ", WARM),
        arrow(365, 148, 275, 148, TEAL),
        arrow(365, 132, 425, 132, WARM),
        arrow(365, 164, 440, 164),
        label(316, 127, "12 N", TEAL),
        var(314, 184, "fₖ", TEAL),
        label(461, 136, "8 N", WARM),
        label(475, 172, "10 N", BLUE),
        label(128, 250, "ΣF = 0", SUB),
        label(389, 250, "ΣF = 6 N →", SUB),
    )
    return setup, analysis


def pulled_crate(mass, force, travel=False):
    return svg(
        floor(34, 486, 209, True),
        rect(125, 117, 149, 92, PALE, BLUE, 6, 2.5),
        label(199, 170, mass, BLUE, 22),
        arrow(274, 144, 426, 30, TEAL),
        label(342, 53, force, TEAL),
        guide(274, 144, 451, 144),
        arc(274, 144, 64, 0, 36.87, TEAL),
        text(369, 127, "37°", TEAL),
        dim(67, 453, 267, "40 m") if travel else label(259, 263, "μₛ = 0.50", WARM),
    )


def pull_forces(horizontal, up, friction, normal, weight):
    # Components are projections, drawn as guides rather than extra forces.
    x, y = 235, 140
    return svg(
        guide(x, y - up, x + horizontal, y - up, TEAL),
        guide(x + horizontal, y - up, x + horizontal, y, TEAL),
        guide(x, y, x + horizontal + 47, y),
        arrow(x, y, x + horizontal, y - up, TEAL),
        arc(x, y, 42, 0, 36.87, TEAL),
        var(x + 66, y - 10, "θ", TEAL),
        arrow(x, y, x - friction, y, WARM),
        arrow(x, y, x, y - normal),
        arrow(x, y, x, y + weight, RED),
        var(x - friction - 22, y + 7, "f", WARM),
        var(x - 23, y - normal + 12, "N", BLUE),
        var(x + 33, y + weight - 5, "mg", RED),
        var(x + horizontal + 19, y - up + 3, "F", TEAL),
        dot(x, y, 5),
    )


def angled_pull():
    return pulled_crate("5 kg", "F"), pull_forces(44.8, 33.6, 44.8, 106.4, 140)


def knot():
    setup = svg(
        floor(49, 218, 29),
        wall(441, 58, 211, True),
        line(138, 29, 222, 141, BLUE, 4),
        line(222, 141, 441, 141, TEAL, 4),
        line(222, 141, 222, 226, WARM, 4),
        dot(222, 141, 6),
        var(201, 171, "O"),
        rect(181, 226, 82, 48, PEACH, WARM),
        text(222, 257, "4 kg", WARM),
        var(159, 90, "A", BLUE),
        var(340, 125, "B", TEAL),
        var(244, 196, "C", WARM),
        guide(88, 141, 222, 141),
        arc(222, 141, 45, 126.87, 180, BLUE),
        text(148, 120, "53°", BLUE),
    )
    analysis = svg(
        guide(169, 42, 169, 154),
        guide(169, 42, 253, 42),
        guide(146, 154, 253, 154),
        arrow(253, 154, 169, 42),
        arrow(253, 154, 337, 154, TEAL),
        arrow(253, 154, 253, 266, WARM),
        sub(139, 41, "T", "A", BLUE),
        sub(362, 162, "T", "B", TEAL),
        sub(283, 253, "T", "C", WARM),
        label(106, 105, "40 N", SUB),
        label(219, 28, "30 N", SUB),
        dot(253, 154, 6),
        arc(253, 154, 42, 126.87, 180, BLUE),
        text(182, 137, "53°", BLUE),
    )
    return setup, analysis


def contact_pair():
    setup = svg(
        floor(26, 491, 214),
        rect(174, 138, 88, 76),
        rect(262, 99, 144, 115, MINT, TEAL),
        label(218, 182, "5 kg", BLUE),
        label(334, 164, "10 kg", TEAL),
        var(218, 123, "A", BLUE),
        var(334, 82, "B", TEAL),
        arrow(54, 176, 174, 176, WARM),
        label(102, 154, "30 N", WARM),
    )
    analysis = svg(
        rect(181, 45, 210, 66, "none", LINE, 9),
        rect(193, 55, 72, 46),
        rect(265, 55, 114, 46, MINT, TEAL),
        text(228, 85, "A", BLUE),
        text(322, 85, "B", TEAL),
        arrow(61, 78, 181, 78, WARM),
        label(118, 56, "30 N", WARM),
        line(43, 144, 477, 144, GRID),
        dot(175, 223, 6),
        dot(336, 223, 6),
        var(174, 257, "A"),
        var(337, 257, "B"),
        arrow(175, 223, 295, 223, WARM),
        arrow(175, 223, 95, 223, BLUE),
        arrow(336, 223, 416, 223, BLUE),
        label(126, 193, "20 N", BLUE),
        label(378, 193, "20 N", BLUE),
        label(239, 254, "30 N", WARM),
    )
    return setup, analysis


def table_mass():
    setup = svg(
        floor(45, 372, 140, True),
        wall(370, 140, 268),
        dot(389, 128, 22, WHITE, INK),
        pivot(389, 128),
        line(370, 140, 389, 128),
        line(202, 106, 389, 106),
        line(411, 128, 411, 205),
        rect(113, 72, 89, 68),
        label(157, 114, "1 kg", BLUE),
        var(157, 56, "A", BLUE),
        rect(377, 205, 68, 62, MINT, TEAL),
        label(411, 243, "1 kg", TEAL),
        var(464, 244, "B", TEAL),
        arrow(221, 75, 313, 75),
        var(271, 57, "a", BLUE),
        arrow(466, 100, 466, 180, TEAL),
        var(486, 150, "a", TEAL),
        label(187, 197, "μₖ = 0.20", WARM),
    )
    analysis = svg(
        divide(),
        dot(128, 150, 6),
        dot(390, 150, 6),
        arrow(128, 150, 128, 40, TEAL),
        arrow(128, 150, 128, 260, RED),
        arrow(128, 150, 194, 150),
        arrow(128, 150, 106, 150, WARM),
        arrow(390, 150, 390, 84),
        arrow(390, 150, 390, 260, RED),
        label(60, 64, "A"),
        label(321, 64, "B"),
        var(154, 50, "N", TEAL),
        var(217, 158, "T", BLUE),
        var(82, 158, "fₖ", WARM),
        var(413, 94, "T", BLUE),
        label(172, 256, "10 N", RED),
        label(434, 256, "10 N", RED),
    )
    return setup, analysis


def slope_system():
    setup = svg(
        path("M141 64L397 256H141Z", INK, 2.5, "#f0f4fa"),
        dot(121, 49, 19, WHITE, INK),
        pivot(121, 49),
        line(102, 49, 102, 179),
        line(132.4, 33.8, 239.6, 114.2),
        rect(73, 179, 58, 57, MINT, TEAL),
        var(102, 215, "m", TEAL),
        rotate(253, 148, 36.87, rect(211, 110, 84, 38), text(253, 135, "1 kg", BLUE)),
        arc(397, 256, 66, 143.13, 180, BLUE),
        label(306, 235, "37°", BLUE),
        label(215, 202, "μₛ = 0.25", WARM),
    )

    def balance(y, t, f):
        return (
            dot(274, y, 5)
            + arrow(274, y, 274 - 20 * t, y, BLUE)
            + arrow(274, y, 394, y, RED)
            + arrow(274, y + 19, 274 - 20 * f, y + 19, TEAL)
            + label(274 - 10 * t, y - 19, f"{t} N", BLUE)
            + label(334, y - 19, "6 N", RED)
            + label(274 - 10 * f, y + 51, "2 N", TEAL)
        )

    analysis = svg(
        balance(71, 4, 2),
        balance(213, 8, -2),
        line(39, 151, 482, 151, GRID),
        var(63, 78, "Tₘᵢₙ", BLUE),
        var(63, 220, "Tₘₐₓ", BLUE),
        var(336, 117, "fₛ", TEAL),
        var(229, 266, "fₛ", TEAL),
    )
    return setup, analysis


def carriage():
    setup = svg(
        floor(30, 489, 251),
        cart(218, 251, 296, 186, "", INK, WHITE),
        guide(218, 53, 218, 210),
        line(218, 53, 153, 183, BLUE, 3),
        dot(218, 53, 5),
        dot(153, 183, 12, BLUE),
        var(130, 210, "m"),
        arc(218, 53, 59, -116.565, -90, TEAL),
        var(198, 138, "θ", TEAL),
        arrow(390, 127, 482, 127, TEAL),
        var(438, 108, "a", TEAL),
    )
    analysis = svg(
        guide(225, 154, 225, 39),
        guide(225, 42, 281, 42),
        guide(281, 42, 281, 154),
        arrow(225, 154, 281, 42),
        arrow(225, 154, 225, 266, RED),
        dot(225, 154, 7),
        arc(225, 154, 47, 63.435, 90, BLUE),
        var(240, 90, "θ", BLUE),
        var(303, 47, "T", BLUE),
        var(255, 260, "mg", RED),
        var(168, 107, "T cos θ", TEAL),
        var(255, 28, "T sin θ", TEAL),
        arrow(333, 154, 422, 154, TEAL),
        var(375, 136, "a", TEAL),
    )
    return setup, analysis


def stacked():
    setup = svg(
        floor(33, 489, 222, True),
        rect(100, 152, 248, 69, MINT, TEAL),
        rect(168, 84, 112, 67),
        label(224, 126, "A", BLUE, 22),
        label(224, 195, "B", TEAL, 22),
        arrow(348, 186, 467, 186),
        var(417, 166, "F", BLUE),
        line(124, 152, 326, 152, WARM, 3, "5 4"),
        var(338, 139, "μₛ", WARM),
        var(222, 262, "μₖ", WARM),
    )
    analysis = svg(
        rect(199, 38, 108, 56),
        label(253, 74, "A", BLUE),
        arrow(307, 66, 391, 66, TEAL),
        var(349, 49, "fₛ", TEAL),
        line(35, 130, 485, 130, GRID),
        rect(163, 182, 180, 70, PALE, INK),
        label(253, 224, "A + B"),
        arrow(343, 217, 477, 217),
        arrow(163, 217, 75, 217, WARM),
        var(411, 195, "F", BLUE),
        var(118, 194, "fₖ", WARM),
    )
    return setup, analysis


def inward_components(symbol, direction):
    x, y = 254, 155
    end = x + direction * 78
    return svg(
        guide(x, 51, end, 51),
        guide(end, 51, end, y),
        guide(x, y, x, 43),
        arrow(x, y, end, 51, BLUE),
        arrow(x, y, x, 259, RED),
        dot(x, y, 6),
        arc(x, y, 49, 90 - 36.87 * direction, 90, TEAL),
        var(x + direction * 23, 83, "θ", TEAL),
        var(end + direction * 18, 48, symbol, BLUE),
        var(x + 32, 254, "mg", RED),
        var(x - direction * 64, 97, symbol + " cos θ", TEAL),
        var((x + end) / 2, 30, symbol + " sin θ", TEAL),
        arrow(x + direction * 64, 180, x + direction * 142, 180, TEAL),
        sub(x + direction * 104, 210, "a", "r", TEAL),
    )


def banked():
    setup = svg(
        path("M56 97L456 247H56Z", INK, 2.5, "#edf3fb"),
        rotate(
            216,
            157,
            20.556,
            rect(155, 100, 122, 45),
            rect(174, 69, 84, 31, WATER, BLUE, 9),
            rect(159, 139, 23, 18, INK, INK),
            rect(251, 139, 23, 18, INK, INK),
            dot(174, 120, 6, WHITE, BLUE),
            dot(258, 120, 6, WHITE, BLUE),
        ),
        arc(456, 247, 90, 159.444, 180, BLUE),
        var(342, 237, "θ", BLUE),
        arrow(320, 122, 464, 122, TEAL),
        sub(394, 105, "a", "r", TEAL),
        label(159, 222, "tan θ = 0.375", SUB),
    )
    # Use the stated bank, including its shallower slope, in both drawings.
    analysis = svg(
        guide(239, 44, 278, 44),
        guide(278, 44, 278, 148),
        guide(239, 148, 239, 44),
        arrow(239, 148, 278, 44, BLUE),
        arrow(239, 148, 239, 252, RED),
        dot(239, 148, 6),
        arc(239, 148, 57, 69.444, 90, TEAL),
        var(251, 71, "θ", TEAL, 19),
        var(300, 46, "N", BLUE),
        var(268, 253, "mg", RED),
        var(177, 89, "N cos θ", TEAL),
        var(255, 28, "N sin θ", TEAL),
        arrow(306, 164, 384, 164, TEAL),
        sub(345, 194, "a", "r", TEAL),
    )
    return setup, analysis


def cone():
    setup = svg(
        '<ellipse cx="254" cy="204" rx="126" ry="45" fill="#f2f6ff" stroke="#245be0" stroke-width="2.6"/>',
        guide(254, 36, 254, 204),
        line(254, 36, 380, 204, INK, 3),
        line(254, 204, 380, 204, TEAL, 2.5),
        dot(254, 204, 4),
        pivot(254, 36),
        dot(380, 204, 10, BLUE),
        var(317, 193, "r", TEAL),
        var(332, 104, "ℓ"),
        arc(254, 36, 63, -90, -53.13, BLUE),
        var(279, 120, "θ", BLUE),
        height(202, 36, 204, "h"),
        arrow(380, 204, 380, 131, TEAL),
        var(401, 145, "v", TEAL),
        var(235, 228, "O"),
    )
    return setup, inward_components("T", -1)


def crest():
    setup = svg(
        path("M24 167 A123 123 0 0 1 260 167 A123 123 0 0 0 496 167", INK, 3.5),
        guide(142, 79, 142, 202),
        guide(378, 132, 378, 255),
        dot(142, 202, 5),
        dot(378, 132, 5),
        var(120, 148, "r"),
        var(398, 201, "r"),
        cart(142, 79, 66, 28),
        cart(378, 255, 66, 28),
        var(92, 50, "A"),
        var(327, 229, "B"),
        arrow(191, 44, 277, 44),
        arrow(199, 228, 285, 228),
        var(245, 28, "v", BLUE),
        var(244, 213, "v", BLUE),
    )

    def pair(x, y, n_top, letter):
        return (
            arrow(x, y, x, y - n_top)
            + arrow(x, y, x, y + 92, RED)
            + dot(x, y, 5)
            + sub(x + 26, y - n_top + 12, "N", letter, BLUE)
            + var(x + 32, y + 84, "mg", RED)
        )

    analysis = svg(
        divide(),
        pair(131, 135, 55.2, "A"),
        pair(387, 165, 128.8, "B"),
        arrow(64, 135, 64, 188, TEAL),
        arrow(316, 165, 316, 112, TEAL),
        sub(42, 164, "a", "r", TEAL),
        sub(294, 140, "a", "r", TEAL),
        label(125, 273, "A"),
        label(386, 287, "B"),
    )
    return setup, analysis


def altitude():
    setup = svg(
        dot(162, 153, 114, WATER, BLUE, 2.5),
        line(162, 153, 390, 153, SUB, 2),
        dot(162, 153),
        dot(276, 153, 5, BLUE),
        dot(390, 153, 8, TEAL),
        var(160, 184, "O"),
        var(292, 182, "A"),
        var(410, 181, "B", TEAL),
        dim(162, 276, 125, "R"),
        dim(276, 390, 125, "h = R"),
        var(128, 94, "M", BLUE),
        arrow(390, 205, 312, 205, RED),
        sub(356, 232, "F", "g", RED),
    )
    d = "M" + " L".join(f"{95 + 4 * i} {n(242 - 180 / (1 + i / 40) ** 2)}" for i in range(81))
    analysis = svg(
        chart(95, 242, "g", "r", end=478, zero=False),
        path(d, BLUE, 3.5),
        dot(95, 62, 5, BLUE),
        dot(255, 197, 5, TEAL),
        guide(95, 197, 255, 197, TEAL),
        guide(255, 197, 255, 242, TEAL),
        var(64, 68, "g₀"),
        text(48, 204, "g₀ / 4", TEAL),
        var(96, 275, "R"),
        var(255, 274, "2R", TEAL),
        var(415, 274, "3R"),
        label(340, 91, "g ∝ 1/r²", BLUE),
    )
    return setup, analysis


def binary():
    setup = svg(
        dot(260, 145, 116, "none", LINE, 2),
        dot(260, 145, 58, "none", LINE, 2),
        line(144, 145, 318, 145, SUB, 2),
        dot(144, 145, 11, PALE, BLUE),
        dot(318, 145, 16, MINT, TEAL),
        pivot(260, 145),
        var(260, 177, "O"),
        label(96, 151, "A  M", BLUE),
        label(386, 151, "B  2M", TEAL),
        arrow(144, 133, 144, 45),
        arrow(318, 161, 318, 205, TEAL),
        sub(119, 77, "v", "A", BLUE),
        sub(344, 197, "v", "B", TEAL),
    )
    analysis = svg(
        guide(93, 88, 93, 242),
        guide(429, 88, 429, 242),
        guide(317, 150, 317, 254),
        dim(93, 429, 77, "d"),
        dim(93, 317, 236, "2d / 3"),
        dim(317, 429, 236, "d / 3"),
        line(93, 150, 429, 150, GRID),
        arrow(93, 150, 181, 150, BLUE),
        arrow(429, 150, 341, 150, TEAL),
        dot(93, 150, 10, PALE, BLUE),
        dot(429, 150, 14, MINT, TEAL),
        pivot(317, 150),
        var(315, 130, "O"),
        label(147, 130, "F", BLUE),
        label(376, 130, "F", TEAL),
        var(64, 157, "A"),
        var(462, 157, "B"),
    )
    return setup, analysis


def kepler():
    from math import cos, sin

    a, b, e = 135, 135 * sqrt(3) / 2, 0.5
    outline = f'<ellipse cx="260" cy="150" rx="{a}" ry="{n(b)}" stroke="{BLUE}" stroke-width="2.8" fill="none"/>'
    star = dot(192.5, 150, 9, PEACH, WARM) + var(191, 181, "S", WARM)
    setup = svg(
        outline,
        guide(125, 150, 395, 150),
        star,
        dot(125, 150, 5),
        dot(395, 150, 5),
        var(102, 157, "P"),
        var(418, 157, "A"),
        arrow(125, 150, 125, 45, TEAL),
        arrow(395, 150, 395, 185, TEAL),
        sub(102, 84, "v", "P", TEAL),
        sub(423, 194, "v", "A", TEAL),
        var(155, 139, "r"),
        var(297, 139, "3r"),
        dim(125, 395, 289, "2a"),
    )
    # Equal swept area from each apsis, using the eccentric anomaly.
    near = 1.04
    area = near - e * sin(near)
    far = area
    for _ in range(6):
        far -= (far + e * sin(far) - area) / (1 + e * cos(far))

    def sector(u, sign, fill, color):
        x, y = n(260 + sign * a * cos(u)), n(150 + sign * b * sin(u))
        return path(f"M192.5 150 H{260 + sign * a} A{a} {n(b)} 0 0 1 {x} {y} Z", color, 2, fill)

    analysis = svg(
        sector(near, -1, MINT, TEAL),
        sector(far, 1, PEACH, WARM),
        outline,
        star,
        var(103, 159, "P"),
        var(419, 160, "A"),
        label(89, 56, "Δt", TEAL),
        label(428, 227, "Δt", WARM),
        line(107, 66, 147, 84, TEAL, 1.6),
        line(411, 211, 388, 179, WARM, 1.6),
    )
    return setup, analysis


def work_crate():
    return pulled_crate("50 kg", "400 N", True), pull_forces(89.6, 67.2, 14, 72.8, 140)


def spring_work():
    setup = svg(
        wall(65, 37, 263),
        guide(159, 30, 159, 263),
        label(159, 22, "ℓ₀", SUB),
        spring(65, 253, 86),
        spring(65, 441, 203, TEAL),
        rect(253, 60, 42, 52),
        rect(441, 177, 42, 52, MINT, TEAL),
        dim(65, 253, 144, "2 m", BLUE),
        dim(65, 441, 261, "4 m", TEAL),
    )
    analysis = svg(
        path("M171 76H371V247L171 133Z", "none", 0, PEACH),
        chart(71, 76, "F (N)", "x (m)", bottom=278),
        guide(171, 76, 171, 133),
        guide(371, 76, 371, 247),
        guide(71, 133, 171, 133),
        guide(71, 247, 371, 247),
        line(71, 76, 401, 264.1, BLUE, 3.5),
        text(171, 61, "1"),
        text(371, 61, "3"),
        text(44, 139, "−2"),
        text(44, 253, "−6"),
        label(278, 127, "−8 J", WARM),
        dot(171, 133, 5, BLUE),
        dot(371, 247, 5, BLUE),
    )
    return setup, analysis


def coil(x, top, bottom):
    return rotate(x, top, 90, spring(x, x + bottom - top, top, BLUE, 6, 16))


def vertical_spring():
    setup = svg(
        floor(54, 463, 268),
        guide(58, 146, 460, 146),
        guide(76, 183, 456, 183),
        coil(107, 146, 268),
        coil(257, 146, 268),
        coil(407, 183, 268),
        dot(107, 28, 15, PEACH, WARM),
        dot(257, 131, 15, PEACH, WARM),
        dot(407, 168, 15, PEACH, WARM),
        arrow(107, 59, 107, 118, TEAL),
        height(193, 28, 131, "h"),
        height(350, 146, 183, "x"),
        label(342, 57, "m = 2.6 kg", WARM),
    )
    analysis = svg(
        guide(106, 44, 415, 44),
        guide(106, 209, 415, 209),
        guide(106, 254, 415, 254),
        height(153, 44, 209, "h", TEAL),
        height(153, 209, 254, "x", WARM),
        height(394, 44, 254, "h + x", SUB, False),
        dot(251, 44, 9, BLUE),
        dot(251, 209, 9, TEAL),
        dot(251, 254, 9, WARM),
        arrow(251, 59, 251, 194, TEAL),
        arrow(251, 220, 251, 244, WARM),
        label(298, 137, "0.55 m", TEAL),
        label(310, 239, "0.15 m", WARM),
    )
    return setup, analysis


def coaster():
    setup = svg(
        line(42, 262, 481, 262, LINE),
        path("M65 62 C152 62 174 244 268 244 S369 137 450 137", BLUE, 4),
        height(62, 62, 262, "40 m"),
        height(449, 137, 262, "25 m", SUB, False),
        dot(65, 62, 6, BLUE),
        dot(450, 137, 6, BLUE),
        var(65, 43, "A"),
        var(450, 117, "B"),
        text(241, 173, "400 m", BLUE, 21),
        line(221, 185, 197, 205, BLUE, 1.8),
        text(129, 38, "0 m/s", SUB),
        text(390, 117, "0 m/s", SUB),
    )
    analysis = svg(
        label(67, 88, "A"),
        label(67, 209, "B"),
        rect(103, 52, 352, 60, PALE, BLUE, 3),
        rect(103, 173, 220, 60, PALE, BLUE, 3),
        rect(323, 173, 132, 60, PEACH, WARM, 3),
        label(279, 89, "392 kJ", BLUE),
        label(213, 211, "245 kJ", BLUE),
        label(389, 211, "147 kJ", WARM),
        guide(323, 113, 323, 172),
        guide(455, 113, 455, 172),
        sub(210, 264, "U", "g", BLUE),
        sub(386, 264, "E", "th", WARM),
    )
    return setup, analysis


def bounce():
    setup = svg(
        floor(48, 473, 259),
        dot(185, 39, 10, PALE, BLUE),
        arrow(185, 59, 185, 235, BLUE),
        dot(185, 249, 10, BLUE),
        dot(341, 249, 10, TEAL),
        dot(341, 196.5, 10, MINT, TEAL),
        arrow(341, 234, 341, 211, TEAL),
        height(122, 39, 249, "20 m", BLUE),
        height(403, 196.5, 249, "5 m", TEAL, False),
        label(260, 289, "Δt = 0.050 s", SUB),
        label(324, 89, "1 kg", INK),
    )
    analysis = svg(
        guide(172, 113, 374, 113),
        guide(172, 44, 374, 44),
        guide(172, 251, 374, 251),
        arrow(180, 113, 180, 251, BLUE),
        arrow(180, 113, 180, 44, TEAL),
        dot(180, 113, 6),
        arrow(356, 251, 356, 44, WARM),
        label(104, 195, "−20", BLUE),
        label(105, 79, "+10", TEAL),
        label(416, 153, "+30", WARM),
        var(151, 199, "pᵢ", BLUE),
        sub(152, 78, "p", "f", TEAL),
        var(319, 155, "Δp", WARM),
        text(260, 283, "kg·m/s", SUB),
    )
    return setup, analysis


def jet():
    setup = svg(
        wall(405, 26, 274, True),
        rect(28, 123, 95, 54, PALE, INK),
        path(
            "M122 140H341Q392 140 392 81V39H404V261H392V219Q392 160 341 160H122Z", BLUE, 1.7, WATER
        ),
        arrow(157, 150, 326, 150),
        label(243, 119, "20 m/s", BLUE),
        label(229, 204, "1.5 kg/s", TEAL),
        arrow(370, 116, 370, 53, TEAL),
        arrow(370, 184, 370, 247, TEAL),
    )
    analysis = svg(
        divide(),
        rect(60, 122, 154, 56, WATER, BLUE),
        arrow(202, 150, 67, 150, WARM),
        wall(313, 56, 244, True),
        arrow(313, 150, 448, 150, TEAL),
        label(138, 101, "−30 N", WARM),
        label(384, 101, "+30 N", TEAL),
        sub(82, 225, "F", "plate → water", WARM),
        sub(354, 225, "F", "water → plate", TEAL),
    )
    return setup, analysis


def recoil():
    setup = svg(
        floor(33, 486, 208),
        cart(155, 208, 133, 82, "6000 kg", TEAL, MINT),
        cart(366, 208, 119, 66, "4000 kg"),
        spring(221.5, 306.5, 166, WARM, 6),
        var(155, 89, "B", TEAL),
        var(365, 112, "A", BLUE),
        label(260, 50, "v = 0", SUB),
    )
    analysis = svg(
        line(41, 150, 478, 150, GRID),
        text(258, 46, "p  (kg·m/s)", SUB),
        text(258, 184, "v  (m/s)", SUB),
        dot(257, 92, 6),
        arrow(254, 92, 91, 92, TEAL),
        arrow(260, 92, 423, 92),
        label(153, 78, "−24 000", TEAL),
        label(368, 78, "+24 000", BLUE),
        dot(257, 234, 6),
        arrow(254, 234, 146, 234, TEAL),
        arrow(260, 234, 422, 234),
        label(194, 220, "−4", TEAL),
        label(345, 220, "+6", BLUE),
        var(63, 99, "B", TEAL),
        var(450, 99, "A", BLUE),
    )
    return setup, analysis


def elastic():
    setup = svg(
        floor(30, 484, 221),
        cart(127, 221, 95, 58, "m"),
        cart(378, 221, 140, 80, "2m", TEAL, MINT),
        arrow(127, 115, 272, 115),
        var(200, 95, "u", BLUE),
        label(380, 95, "v = 0", TEAL),
        var(127, 265, "A", BLUE),
        var(378, 265, "B", TEAL),
    )
    analysis = svg(
        floor(38, 481, 109),
        floor(38, 481, 269),
        cart(99, 109, 73, 38, "m"),
        cart(395, 109, 99, 50, "2m", TEAL, MINT),
        arrow(139, 89, 307, 89),
        var(220, 67, "u", BLUE),
        text(397, 40, "0", TEAL),
        cart(198, 269, 73, 38, "m"),
        cart(303, 269, 99, 50, "2m", TEAL, MINT),
        arrow(160, 243, 104, 243),
        arrow(354, 243, 466, 243, TEAL),
        var(126, 216, "u / 3", BLUE),
        var(412, 216, "2u / 3", TEAL),
    )
    return setup, analysis


def wall_bounce():
    setup = svg(
        wall(395, 26, 273, True),
        guide(96, 150, 395, 150),
        dot(386, 150, 9, PALE, BLUE),
        arrow(153, 263, 380, 153),
        arrow(380, 147, 153, 37, TEAL),
        arc(386, 150, 81, 180, 205.9, BLUE),
        arc(386, 150, 81, 154.1, 180, TEAL),
        var(273, 182, "θ", BLUE),
        var(273, 132, "θ", TEAL),
        sub(120, 263, "v", "i", BLUE),
        sub(120, 43, "v", "f", TEAL),
    )
    analysis = svg(
        guide(72, 237, 450, 237),
        guide(80, 150, 80, 237),
        guide(440, 150, 440, 237),
        guide(80, 150, 440, 150),
        arrow(260, 237, 440, 150),
        arrow(260, 237, 80, 150, TEAL),
        dot(260, 237, 5),
        guide(80, 149, 80, 84),
        guide(440, 149, 440, 84),
        arrow(440, 84, 80, 84, WARM),
        label(260, 63, "J = 2mv cos θ", WARM),
        sub(150, 219, "p", "f", TEAL),
        sub(367, 219, "p", "i", BLUE),
        dim(260, 440, 279, "mv cos θ"),
    )
    return setup, analysis


def glancing():
    setup = svg(
        guide(44, 159, 466, 159),
        arrow(39, 159, 239, 159),
        dot(248, 159, 9),
        arrow(248, 159, 308, 55.08, TEAL),
        arrow(248, 159, 388, 262.92, WARM),
        arc(248, 159, 59, 0, 60, TEAL),
        arc(248, 159, 59, -36.59, 0, WARM),
        label(134, 138, "20", BLUE),
        label(266, 61, "12", TEAL),
        label(321, 119, "60°", TEAL),
        var(335, 193, "φ", WARM),
        label(409, 240, "?", WARM),
        text(109, 265, "kg·m/s", SUB),
    )
    analysis = svg(
        arrow(88, 227, 428, 227),
        arrow(88, 227, 190, 50.33, TEAL),
        arrow(190, 50.33, 428, 227, WARM),
        guide(190, 50, 190, 227),
        guide(190, 50, 450, 50),
        arc(190, 50.33, 60, -36.59, 0, WARM),
        label(107, 122, "12", TEAL),
        var(285, 84, "φ", WARM),
        label(341, 135, "17.4", WARM),
        label(259, 216, "20", BLUE),
        dim(190, 428, 273, "14"),
        height(190, 50, 227, "6√3", SUB, False),
    )
    return setup, analysis


def right_angle():
    setup = svg(
        # 8.5 px per m/s for the two incoming velocities and the common velocity.
        arrow(164, 207, 249, 207),
        arrow(266, 20, 266, 190, TEAL),
        dot(266, 207, 8),
        arrow(266, 207, 334, 241, WARM),
        label(184, 187, "A  10 m/s", BLUE),
        label(350, 97, "B  20 m/s", TEAL),
        label(376, 227, "A + B", WARM),
        arrow(76, 248, 76, 201, SUB, 2, 9),
        arrow(76, 248, 123, 248, SUB, 2, 9),
        text(55, 210, "N"),
        text(139, 255, "E"),
    )
    analysis = svg(
        arrow(96, 72, 416, 72),
        arrow(416, 72, 416, 232, TEAL),
        arrow(96, 72, 416, 232, WARM),
        label(256, 54, "200", BLUE),
        label(450, 156, "100", TEAL),
        arc(96, 72, 85, -26.565, 0, WARM),
        var(212, 107, "θ", WARM),
        var(245, 188, "p", WARM),
        text(254, 273, "kg·m/s", SUB),
    )
    return setup, analysis


def fragments():
    setup = svg(
        arrow(264, 164, 66, 164),
        arrow(264, 164, 264, 65, TEAL),
        arrow(264, 164, 343.2, 223.4, WARM, 3, 12, False, "5 5"),
        dot(264, 164, 8),
        label(137, 142, "A  200 m/s", BLUE),
        label(347, 74, "B  100 m/s", TEAL),
        label(370, 248, "C  ?", WARM),
        text(40, 171, "W"),
        text(264, 49, "N"),
    )
    analysis = svg(
        arrow(383, 240, 143, 240),
        arrow(143, 240, 143, 60, TEAL),
        arrow(143, 60, 383, 240, WARM),
        label(256, 268, "400", BLUE),
        label(103, 156, "300", TEAL),
        label(296, 140, "500", WARM),
        guide(143, 60, 403, 60),
        arc(143, 60, 62, -36.87, 0, WARM),
        var(235, 101, "θ", WARM),
        text(414, 29, "kg·m/s", SUB),
    )
    return setup, analysis


def ballistic():
    setup = svg(
        floor(132, 290, 25),
        pivot(218, 25),
        line(218, 34, 218, 233, INK, 3),
        line(218, 25, 384.4, 149.8, TEAL, 3),
        arc(218, 25, 208, -90, -36.87, BLUE, False, 2.2),
        arc(218, 25, 72, -90, -36.87, TEAL),
        var(261, 122, "θ", TEAL),
        var(322, 78, "ℓ"),
        dot(218, 233, 28, PALE, BLUE),
        var(219, 241, "M", BLUE),
        dot(384.4, 149.8, 28, MINT, TEAL),
        dot(374, 160, 6, WARM),
        arrow(74, 233, 165, 233, WARM),
        dot(74, 233, 7, WARM),
        var(75, 212, "m", WARM),
        var(127, 216, "u", WARM),
        guide(244, 233, 451, 233),
        guide(413, 149.8, 451, 149.8),
        height(445, 149.8, 233, "h", SUB, False),
    )
    analysis = svg(
        divide(),
        dot(47, 76, 7, WARM),
        arrow(56, 76, 147, 76, WARM),
        var(100, 57, "u", WARM),
        dot(188, 76, 27, PALE, BLUE),
        var(188, 84, "M", BLUE),
        dot(95, 210, 27, MINT, TEAL),
        dot(85, 210, 7, WARM),
        arrow(128, 210, 184, 210, TEAL),
        var(155, 192, "V", TEAL),
        label(121, 267, "M + m", TEAL),
        line(306, 59, 306, 236),
        line(306, 59, 447.6, 165.2, TEAL),
        pivot(306, 59),
        guide(306, 165.2, 447.6, 165.2),
        guide(306, 236, 474, 236),
        arc(306, 59, 177, -90, -36.87, BLUE),
        arc(306, 59, 37, -90, -36.87, TEAL),
        var(337, 116, "θ", TEAL),
        dot(306, 236, 6),
        dot(447.6, 165.2, 6),
        height(478, 165.2, 236, "h", SUB, False),
        height(284, 59, 165.2, "", SUB),
        line(284, 51, 284, 39, SUB, 1.4),
        label(324, 30, "ℓ cos θ", SUB),
    )
    return setup, analysis


def wire():
    def shape():
        return (
            axes(132, 245, 429, 28, 262)
            + line(132, 45, 132, 245, BLUE, 6)
            + line(132, 245, 332, 245, TEAL, 6)
            + line(332, 245, 332, 145, WARM, 6)
            + text(110, 52, "2")
            + text(110, 152, "1")
            + text(113, 270, "0")
            + text(232, 271, "1")
            + text(332, 271, "2")
            + text(455, 251, "x (m)", SUB, 18)
            + text(90, 28, "y (m)", SUB, 18)
        )

    setup = svg(
        guide(132, 145, 332, 145),
        shape(),
        dot(132, 45, 6, BLUE),
        dot(332, 145, 6, WARM),
        label(251, 80, "λ = const.", SUB),
    )
    analysis = svg(
        shape(),
        dot(132, 145, 9, BLUE),
        dot(232, 245, 9, TEAL),
        dot(332, 195, 6.36, WARM),
        guide(132, 195, 212, 195),
        guide(212, 195, 212, 245),
        dot(212, 195, 6, INK),
        line(212, 195, 243, 146, INK, 1.6),
        label(266, 133, "CM"),
        label(165, 151, "2m", BLUE),
        label(259, 229, "2m", TEAL),
        label(356, 202, "m", WARM),
    )
    return setup, analysis


def wheel(x, y, r):
    return (
        dot(x, y, r, WHITE, INK, 4)
        + dot(x, y, r - 7, PALE, LINE, 1.5)
        + "".join(
            rotate(x, y, t, line(x - r + 7, y, x + r - 7, y, LINE, 1.6)) for t in range(0, 180, 30)
        )
        + pivot(x, y)
    )


def spinup():
    setup = svg(
        wheel(243, 156, 111),
        line(243, 156, 354, 156, BLUE, 3),
        pivot(243, 156),
        var(223, 179, "O"),
        dot(354, 156, 7, BLUE),
        var(375, 162, "P", BLUE),
        label(302, 143, "0.30 m", BLUE),
        arc(243, 156, 128, 20, 143, TEAL, True, 3.5),
        label(119, 45, "α", TEAL, 24),
    )
    analysis = svg(
        path("M91 239L408 66V239Z", "none", 0, PALE),
        chart(91, 239, "ω (rad/s)"),
        guide(91, 66, 408, 66),
        guide(408, 66, 408, 239),
        line(91, 239, 408, 66, BLUE, 3.5),
        dot(408, 66, 6, BLUE),
        text(59, 72, "49.5"),
        text(408, 264, "11"),
        label(310, 201, "Δθ", BLUE, 22),
        label(215, 89, "α = 4.5 rad/s²", TEAL),
    )
    return setup, analysis


def acceleration():
    setup = svg(
        dot(221, 156, 109, PALE, INK, 3),
        line(221, 156, 330, 156, BLUE, 3),
        pivot(221, 156),
        dot(330, 156, 7, BLUE),
        var(351, 176, "P", BLUE),
        var(201, 179, "O"),
        arrow(330, 156, 330, 40, TEAL),
        var(351, 59, "v", TEAL),
        label(280, 143, "2.5 m", BLUE),
        arc(221, 156, 129, 90, 204, TEAL, True, 3.5),
        var(66, 115, "α", TEAL),
    )
    analysis = svg(
        divide(),
        dot(139, 153, 88, "none", LINE),
        dot(139, 153, 5),
        dot(227, 153, 5),
        arrow(227, 153, 227, 147, TEAL, 2.4, 3),
        arrow(227, 153, 83, 153, BLUE),
        arrow(227, 153, 83, 147, WARM, 2.7),
        var(233, 182, "P"),
        label(147, 211, "2.4°", WARM),
        arrow(467, 219, 298, 219, BLUE),
        # The true-scale view is on the left. Magnify the vertical scale here.
        arrow(467, 219, 467, 78.17, TEAL),
        arrow(467, 219, 298, 78.17, WARM),
        guide(298, 219, 298, 78.17),
        guide(298, 78.17, 467, 78.17),
        label(428, 53, "↕ ×20", TEAL, 18),
        sub(387, 250, "a", "r", BLUE),
        sub(489, 155, "a", "t", TEAL),
        var(344, 167, "a", WARM, 24),
    )
    return setup, analysis


def wrench():
    setup = svg(
        rect(80, 173, 261, 30, PALE, INK, 12, 2.8),
        dot(80, 188, 32, PALE, INK, 2.8),
        pivot(80, 188),
        guide(329, 188, 489, 188),
        arrow(329, 188, 467, 50, TEAL, 4),
        arc(329, 188, 74, 0, 45, TEAL),
        label(433, 151, "45°", TEAL),
        label(358, 72, "300 N", TEAL),
        dot(329, 188, 6),
        var(80, 139, "O"),
        var(329, 222, "P"),
        guide(80, 224, 80, 260),
        guide(329, 227, 329, 260),
        dim(80, 329, 262, "20 cm"),
    )
    analysis = svg(
        line(102, 125, 350, 125, BLUE, 3.5),
        guide(350, 125, 199, 276, TEAL),
        arrow(350, 125, 441, 34, TEAL),
        line(102, 125, 226, 249, WARM, 3),
        path("M212 235l14 -14l14 14", WARM, 2),
        pivot(102, 125),
        dot(350, 125, 5),
        var(75, 134, "O"),
        var(367, 148, "P"),
        var(451, 53, "F", TEAL),
        var(139, 201, "d", WARM),
        var(227, 110, "r", BLUE),
        arc(350, 125, 54, 180, 225, BLUE),
        label(267, 157, "45°", BLUE),
        arc(102, 125, 58, 16, 120, WARM, True),
    )
    return setup, analysis


def twin_mass():
    def rod(y):
        return (
            line(96, y, 424, y, INK, 7)
            + dot(96, y, 17, PALE, BLUE, 3)
            + dot(424, y, 17, PALE, BLUE, 3)
        )

    setup = svg(
        rod(148),
        dot(260, 148, 6),
        var(260, 123, "C"),
        var(96, 109, "m", BLUE),
        var(424, 109, "m", BLUE),
        var(96, 195, "A"),
        var(424, 195, "B"),
        dim(96, 424, 245, "L"),
    )
    analysis = svg(
        rod(98),
        rod(246),
        pivot(260, 98),
        pivot(96, 246),
        guide(260, 28, 260, 142),
        guide(96, 163, 96, 282),
        dim(96, 260, 59, "L / 2"),
        dim(260, 424, 59, "L / 2"),
        dim(96, 424, 203, "L"),
        var(279, 130, "C"),
        var(69, 277, "A"),
        line(43, 151, 478, 151, GRID),
    )
    return setup, analysis


def heavy_atwood():
    setup = svg(
        line(260, 18, 260, 87, INK, 6),
        dot(260, 87, 58, PALE, INK, 3),
        pivot(260, 87),
        line(202, 87, 202, 185),
        line(318, 87, 318, 200),
        line(260, 87, 318, 87, BLUE),
        var(284, 77, "R", BLUE),
        var(254, 126, "M"),
        rect(168, 185, 68, 56),
        rect(274, 200, 88, 71, MINT, TEAL),
        label(202, 221, "M", BLUE),
        label(318, 242, "2M", TEAL),
        var(192, 272, "A"),
        var(386, 261, "B"),
        arrow(135, 228, 135, 140),
        arrow(390, 140, 390, 228, TEAL),
        var(111, 185, "a", BLUE),
        var(416, 185, "a", TEAL),
    )
    analysis = svg(
        dot(260, 99, 67, PALE, INK, 2.5),
        line(193, 99, 327, 99, LINE),
        pivot(260, 99),
        arrow(193, 99, 193, 207),
        arrow(327, 99, 327, 219, TEAL),
        sub(164, 175, "T", "A", BLUE),
        sub(353, 175, "T", "B", TEAL),
        arc(260, 99, 42, 140, -27, WARM, True),
        var(265, 135, "α", WARM),
        dot(74, 130, 6),
        dot(444, 130, 6),
        arrow(74, 130, 74, 58),
        arrow(74, 130, 74, 186, RED),
        arrow(444, 130, 444, 50, TEAL),
        arrow(444, 130, 444, 242, RED),
        sub(103, 70, "T", "A", BLUE),
        sub(472, 62, "T", "B", TEAL),
        var(104, 201, "Mg", RED),
        var(444, 269, "2Mg", RED),
        var(51, 135, "A"),
        var(420, 135, "B"),
    )
    return setup, analysis


def unwinding():
    setup = svg(
        floor(84, 409, 27),
        line(164, 27, 164, 201, INK, 3),
        dot(164, 27, 5),
        dot(239, 201, 75, PALE, BLUE, 3),
        line(164, 201, 239, 201, INK, 2),
        pivot(239, 201),
        var(201, 191, "R"),
        var(263, 234, "M", BLUE),
        arc(239, 201, 98, 100, -9, TEAL, True, 3),
        var(334, 122, "ω", TEAL),
        arrow(398, 110, 398, 234, WARM),
        sub(427, 179, "a", "cm", WARM),
    )
    analysis = svg(
        dot(263, 147, 92, PALE, INK, 2),
        line(171, 147, 263, 147, LINE),
        var(211, 132, "R"),
        arrow(171, 147, 171, 105, TEAL),
        dot(171, 147, 4, TEAL),
        var(145, 115, "T", TEAL),
        arrow(263, 147, 263, 273, RED),
        dot(263, 147, 6),
        var(301, 267, "Mg", RED),
        arc(263, 147, 119, 116, 4, BLUE, True, 3),
        var(392, 84, "α", BLUE),
    )
    return setup, analysis


def rolling_points():
    setup = svg(
        floor(31, 482, 261),
        wheel(245, 158, 103),
        arc(245, 158, 131, 140, 17, TEAL, True, 3),
        arrow(245, 158, 324, 158),
        var(285, 144, "v", BLUE),
        var(225, 184, "O"),
        dot(245, 55, 6, TEAL),
        dot(245, 261, 6, TEAL),
        dot(348, 158, 6, TEAL),
        var(248, 45, "A", TEAL),
        var(246, 289, "B", TEAL),
        var(370, 163, "C", TEAL),
        var(383, 103, "ω", TEAL),
    )
    analysis = svg(
        *(line(41, y, 478, y, GRID, 2) for y in (102, 190)),
        *(var(50, y + 7, t) for y, t in ((55, "A"), (145, "B"), (215, "C"))),
        arrow(89, 55, 147, 55),
        text(166, 61, "+"),
        arrow(186, 55, 244, 55, TEAL),
        text(305, 61, "="),
        arrow(344, 55, 460, 55, WARM),
        label(400, 38, "2v", WARM),
        arrow(89, 145, 147, 145),
        text(166, 151, "+"),
        arrow(244, 145, 186, 145, TEAL),
        text(305, 151, "="),
        label(399, 152, "0", WARM),
        arrow(89, 215, 147, 215),
        text(166, 221, "+"),
        arrow(215, 215, 215, 273, TEAL),
        text(305, 221, "="),
        arrow(364, 215, 422, 273, WARM),
        label(454, 242, "√2 v", WARM),
        label(115, 38, "v", BLUE),
        label(213, 38, "v", TEAL),
    )
    return setup, analysis


def rolling_slope():
    def drum(x, y, sense):
        return (
            dot(x, y, 48, PALE, BLUE)
            + dot(x, y, 4)
            + arrow(x, y, x + sense * 74, y, TEAL)
            + arc(x, y, 58, 90 + 65 * sense, 90 - 65 * sense, BLUE, True, 3)
        )

    setup = svg(
        path("M55 103 L455 263 H55 Z", INK, 2.7, "#edf3fb"),
        rotate(55, 103, 21.8014, drum(144, 55, -1), drum(310, 55, 1)),
        arc(455, 263, 76, 158.199, 180, BLUE),
        var(349, 253, "θ", BLUE),
    )
    # For tan θ = 0.4, f = Mg sin θ / 3.
    analysis = svg(
        line(82, 167, 382, 287, INK, 3),
        dot(258, 141, 89.13, PALE, LINE),
        arrow(258, 141, 258, 273, RED),
        var(288, 270, "Mg", RED),
        arrow(224.9, 223.76, 270.4, 109.97, BLUE),
        var(296, 110, "N", BLUE),
        arrow(224.9, 223.76, 209.73, 217.69, WARM, 3.8, 8),
        var(176, 174, "f", WARM),
        dot(258, 141, 5),
        dot(224.9, 223.76, 4),
        arrow(348, 84, 448, 124, TEAL),
        var(413, 89, "a", TEAL),
        arc(258, 141, 107, 132, 46, BLUE, True, 3),
        var(242, 81, "α", BLUE),
    )
    return setup, analysis


def sphere_field():
    setup = svg(
        dot(248, 151, 126, WATER, BLUE, 3),
        dot(248, 151, 63, MINT, TEAL, 2.5),
        dot(248, 151, 4),
        line(248, 151, 311, 151, TEAL),
        line(248, 151, 158.9, 61.9, BLUE),
        dot(311, 151, 6, TEAL),
        var(280, 140, "r", TEAL),
        var(176, 112, "R", BLUE),
        var(326, 141, "P", TEAL),
        var(233, 178, "O"),
        arrow(311, 151, 261, 151, WARM, 3),
        label(417, 67, "M", BLUE),
        line(397, 70, 360, 96, BLUE, 1.5),
    )
    d = "M" + " L".join(f"{221 + 3 * i} {n(244 - 182 / (1 + i / 46) ** 2)}" for i in range(80))
    analysis = svg(
        chart(83, 244, "g", "r"),
        guide(83, 62, 221, 62),
        guide(221, 62, 221, 244),
        guide(83, 153, 152, 153),
        guide(152, 153, 152, 244),
        guide(83, 198.5, 359, 198.5),
        guide(359, 198.5, 359, 244),
        line(83, 244, 221, 62, TEAL, 3.5),
        path(d, BLUE, 3.5),
        dot(152, 153, 5, TEAL),
        dot(221, 62, 5),
        dot(359, 198.5, 5, BLUE),
        text(43, 69, "g(R)", SUB, 18),
        text(40, 159, "g(R)/2", SUB, 18),
        text(40, 205, "g(R)/4", SUB, 18),
        text(152, 273, "R/2"),
        text(221, 273, "R"),
        text(359, 273, "2R"),
        label(347, 103, "g ∝ 1/r²", BLUE),
    )
    return setup, analysis


def pull_graph():
    setup = svg(
        chart(72, 237, "v (m/s)"),
        line(72, 193, 282, 61, BLUE, 3.4),
        line(282, 61, 422, 237, TEAL, 3.4),
        guide(72, 61, 282, 61),
        guide(282, 61, 282, 237),
        dot(72, 193, 5, BLUE),
        dot(282, 61, 5),
        dot(422, 237, 5, TEAL),
        text(48, 200, "2"),
        text(48, 69, "8"),
        text(282, 266, "6"),
        text(422, 266, "10"),
    )
    analysis = svg(
        line(35, 150, 485, 150, GRID),
        label(98, 48, "0 – 6 s", SUB),
        label(102, 195, "6 – 10 s", SUB),
        *(
            rect(213, y - 24, 84, 48)
            + text(255, y + 7, "3 kg")
            + arrow(213, y, 113, y, WARM)
            + label(162, y - 18, "6 N", WARM)
            for y in (92, 235)
        ),
        arrow(297, 92, 447, 92),
        label(369, 73, "9 N", BLUE),
    )
    return setup, analysis


def delayed():
    setup = svg(
        floor(47, 218, 49),
        wall(217, 49, 270),
        dot(312, 49, 10, MINT, TEAL),
        dot(312, 170, 10, PALE, BLUE),
        guide(312, 62, 312, 156),
        height(263, 49, 170, "5 m"),
        label(344, 56, "B", TEAL),
        label(344, 176, "A", BLUE),
        arrow(312, 185, 312, 264),
        label(381, 230, "10 m/s", BLUE),
        label(383, 104, "t = 0", SUB),
    )
    analysis = svg(
        divide(),
        chart(57, 240, "v (m/s)", end=232),
        path("M57 240V180L193 60V120Z", "none", 0, PALE),
        line(57, 180, 193, 60, BLUE, 3),
        line(57, 240, 193, 120, TEAL, 3),
        text(31, 186, "10"),
        text(190, 266, "2"),
        guide(193, 120, 193, 240),
        var(153, 69, "A", BLUE),
        var(213, 119, "B", TEAL),
        chart(324, 240, "s (m)", end=496),
        line(324, 203, 454, 55, WARM, 3),
        guide(324, 55, 454, 55),
        guide(454, 55, 454, 240),
        text(300, 209, "5"),
        text(299, 61, "25"),
        text(453, 266, "2"),
        dot(324, 203, 5, WARM),
        dot(454, 55, 5, WARM),
    )
    return setup, analysis


def car_power():
    setup = svg(
        floor(36, 480, 213),
        cart(224, 213, 151, 67, "1400 kg"),
        arrow(150, 166, 94, 166, WARM),
        arrow(300, 166, 460, 166),
        label(94, 141, "700 N", WARM),
        var(384, 147, "F", BLUE),
        label(126, 57, "90 km/h", TEAL),
        arrow(201, 50, 304, 50, TEAL),
        label(384, 57, "110 km/h", TEAL),
        label(252, 84, "6.0 s", SUB),
    )
    analysis = svg(
        chart(91, 244, "P (kW)"),
        guide(91, 61, 415, 61),
        guide(415, 61, 415, 244),
        line(91, 94.28, 415, 61, BLUE, 3.5),
        dot(91, 94.28, 5, BLUE),
        dot(415, 61, 5, BLUE),
        line(91, 77.64, 415, 77.64, TEAL, 2, "6 5"),
        text(51, 68, "61.0"),
        text(51, 105, "49.9"),
        text(415, 272, "6"),
        line(292, 78, 347, 150, TEAL, 1.5),
        label(349, 178, "55.5 kW", TEAL),
    )
    return setup, analysis


def spring_scales():
    def scale():
        return rect(202, 61, 116, 42, WHITE, BLUE) + spring(202, 318, 82, BLUE, 7, 9)

    def load(x):
        return (
            dot(x, 103, 21, WHITE, INK)
            + pivot(x, 103)
            + line(x, 82, 260, 82)
            + line(x + (21 if x > 260 else -21), 103, x + (21 if x > 260 else -21), 167)
            + rect(x + (21 if x > 260 else -21) - 32, 167, 64, 50, MINT, TEAL)
            + text(x + (21 if x > 260 else -21), 199, "10 N", TEAL, 19)
        )

    setup = svg(
        wall(106, 42, 133),
        line(106, 82, 260, 82),
        load(413),
        scale(),
        var(65, 85, "A"),
        line(33, 142, 350, 142, GRID),
        '<g transform="translate(29 134) scale(.75)">',
        load(107),
        load(413),
        scale(),
        "</g>",
        var(65, 202, "B"),
    )
    analysis = svg(
        scale(),
        arrow(201, 82, 102, 82, TEAL),
        arrow(319, 82, 418, 82, TEAL),
        label(150, 63, "10 N", TEAL),
        label(370, 63, "10 N", TEAL),
        line(40, 145, 480, 145, GRID),
        guide(260, 37, 260, 122, WARM),
        rect(151, 207, 62, 41),
        rect(307, 207, 62, 41),
        arrow(151, 227, 70, 227, TEAL),
        arrow(369, 227, 450, 227, TEAL),
        arrow(213, 216, 294, 216, WARM),
        arrow(307, 242, 226, 242, WARM),
        label(261, 190, "10 N", WARM),
        label(261, 274, "10 N", WARM),
    )
    return setup, analysis


def matching_graphs():
    def trace(x, velocity, explain):
        # 44 px per second, 16 px per vertical unit on both graphs.
        y = 149
        shaded = velocity and explain
        return (
            (
                path(f"M{x} 149 l44 -80 44 80 Z", "none", 0, MINT)
                + path(f"M{x + 88} 149 l44 80 44 -80 Z", "none", 0, PEACH)
                if shaded
                else ""
            )
            + chart(x, y, "v (m/s)" if velocity else "x (m)", "t (s)", x + 201, 46, 255)
            + guide(x, 69, x + 44, 69)
            + guide(x + 44, 69, x + 44, y)
            + guide(x, 229, x + 132, 229)
            + guide(x + 132, 229, x + 132, y)
            + text(x - 16, 75, "5", SUB, 17)
            + text(x - 21, 235, "−5", SUB, 17)
            + text(x + 44, 171, "1", SUB, 17)
            + text(x + 76, 173, "2", SUB, 17)
            + text(x + 132, 137, "3", SUB, 17)
            + text(x + 176, 137, "4", SUB, 17)
            + line(x, y, x + 44, 69, BLUE, 3.5)
            + line(x + 44, 69, x + 132, 229, BLUE, 3.5)
            + line(x + 132, 229, x + 176, y, BLUE, 3.5)
            + (
                dot(x + 88, y, 5, WARM)
                + label(x + 44, 138, "+5", TEAL, 17)
                + label(x + 132, 173, "−5", WARM, 17)
                + text(x + 89, 278, "Δx = 0 m   ·   d = 10 m", SUB, 17)
                if shaded
                else ""
            )
            + (
                dot(x + 44, 69, 5, WARM)
                + dot(x + 132, 229, 5, WARM)
                + label(x + 10, 99, "+", TEAL)
                + label(x + 103, 132, "−", WARM)
                + label(x + 178, 196, "+", TEAL)
                + text(x + 89, 278, "Δx = 0 m   ·   d = 20 m", SUB, 17)
                if explain and not velocity
                else ""
            )
        )

    return tuple(svg(divide(), trace(45, False, b), trace(305, True, b)) for b in (False, True))


def wall_friction():
    setup = svg(
        wall(352, 34, 264, True),
        rect(246, 98, 106, 106, PALE, BLUE),
        label(299, 158, "2 kg", BLUE),
        arrow(65, 151, 241, 151, TEAL),
        label(146, 133, "50 N", TEAL),
        arrow(413, 119, 413, 183, RED),
        var(438, 158, "g", RED),
    )
    analysis = svg(
        arrow(260, 150, 445, 150, TEAL),
        var(360, 130, "F", TEAL),
        arrow(260, 150, 75, 150, BLUE),
        var(160, 130, "N", BLUE),
        arrow(260, 150, 260, 76, WARM),
        sub(280, 83, "f", "s", WARM),
        arrow(260, 150, 260, 224, RED),
        var(293, 227, "mg", RED),
        dot(260, 150, 6),
        label(260, 46, "20 N", WARM),
        label(260, 264, "20 N", RED),
        text(132, 183, "50 N", BLUE),
        text(388, 183, "50 N", TEAL),
    )
    return setup, analysis


def spheres_in_channel():
    setup = svg(
        wall(161, 19, 251),
        wall(353, 19, 251, True),
        floor(144, 370, 251),
        dot(221, 95, 60, PALE, BLUE),
        dot(293, 191, 60, MINT, TEAL),
        guide(161, 191, 293, 191),
        line(221, 95, 293, 191),
        dot(221, 95),
        dot(293, 191),
        var(202, 80, "A", BLUE),
        var(313, 219, "B", TEAL),
        arc(293, 191, 34, 126.87, 180, WARM),
        var(248, 175, "θ", WARM),
        guide(221, 95, 221, 191),
        path("M221 178 h13 v13", LINE, 1.5),
    )
    # The oblique pair uses one scale, 1.4 px per newton, for both free-body diagrams.
    analysis = svg(
        divide(),
        label(128, 45, "A", BLUE),
        label(391, 45, "B", TEAL),
        arrow(115, 159, 157, 159, BLUE),
        sub(179, 165, "N", "L", BLUE),
        arrow(115, 159, 73, 103, WARM),
        var(56, 102, "N", WARM),
        arrow(115, 159, 115, 215, RED),
        var(115, 244, "mg", RED),
        dot(115, 159, 6),
        arrow(402, 181, 360, 181, BLUE),
        sub(333, 186, "N", "R", BLUE),
        arrow(402, 181, 402, 69, TEAL),
        sub(428, 92, "N", "F", TEAL),
        arrow(402, 181, 444, 237, WARM),
        var(465, 249, "N", WARM),
        arrow(402, 181, 402, 237, RED),
        var(388, 264, "mg", RED),
        dot(402, 181, 6),
    )
    return setup, analysis


def tug_of_war():
    def player(x, color, fill, name, mass):
        return (
            rect(x - 40, 122, 80, 65, fill, color)
            + label(x, 161, name, color, 22)
            + text(x, 91, mass, color)
            + line(x - 35, 189, x + 35, 189, WARM, 4)
        )

    setup = svg(
        floor(30, 490, 192, True),
        line(154, 155, 366, 155, INK, 4),
        player(114, BLUE, PALE, "A", "50 kg"),
        player(406, TEAL, MINT, "B", "70 kg"),
        arrow(125, 227, 45, 227, WARM),
        arrow(380, 227, 480, 227, WARM),
        label(86, 263, "240 N", WARM),
        label(430, 263, "300 N", WARM),
        arrow(200, 67, 320, 67),
        var(260, 49, "a", BLUE),
    )
    analysis = svg(
        rect(175, 56, 170, 54, PALE, BLUE),
        label(260, 90, "A + B", BLUE),
        arrow(175, 83, 79, 83, WARM),
        arrow(345, 83, 465, 83, WARM),
        label(120, 62, "240 N", WARM),
        label(405, 62, "300 N", WARM),
        line(26, 148, 494, 148, GRID),
        arrow(133, 216, 34, 216, WARM),
        arrow(133, 216, 242, 216, TEAL),
        arrow(374, 216, 265, 216, TEAL),
        arrow(374, 216, 498, 216, WARM),
        dot(133, 216, 6),
        dot(374, 216, 6),
        var(133, 254, "A", BLUE),
        var(374, 254, "B", TEAL),
        var(193, 201, "T", TEAL),
        var(315, 201, "T", TEAL),
        sub(65, 199, "f", "A", WARM),
        sub(456, 199, "f", "B", WARM),
    )
    return setup, analysis


def measure_inertia():
    setup = svg(
        dot(267, 138, 93, PALE, BLUE, 3),
        dot(267, 138, 73, WHITE, LINE, 2),
        line(174, 138, 267, 138, SUB, 2),
        var(222, 125, "R", SUB),
        pivot(267, 138),
        arrow(174, 138, 174, 267, WARM),
        dot(174, 138, 5, WARM),
        label(115, 220, "15.0 N", WARM),
        arc(267, 138, 43, 100, -108, RED, True, 3),
        sub(287, 144, "τ", "f", RED),
        arc(267, 138, 119, 33, 133, TEAL, True, 3),
        var(405, 86, "α", TEAL),
        text(328, 265, "R = 0.330 m", SUB, 18),
    )
    analysis = svg(
        chart(89, 235, "ω (rad/s)"),
        guide(89, 63, 392, 63),
        guide(392, 63, 392, 235),
        line(89, 235, 392, 63, BLUE, 4),
        dot(392, 63, 5, BLUE),
        text(63, 69, "30", SUB),
        text(402, 258, "3", SUB),
        height(418, 63, 235, "Δω", TEAL, False),
        dim(89, 392, 276, "Δt", TEAL),
        label(219, 118, "α = 10 rad/s²", BLUE),
    )
    return setup, analysis


def particle_centroid():
    def plot(group):
        # 39 px per meter, with the same scale on both axes.
        return (
            "".join(line(225 + i * 39, 32, 225 + i * 39, 259, GRID, 1.3) for i in range(-3, 6))
            + "".join(line(94, 163 + i * 39, 435, 163 + i * 39, GRID, 1.3) for i in range(-3, 3))
            + arrow(75, 163, 459, 163, SUB, 2)
            + arrow(225, 267, 225, 17, SUB, 2)
            + text(465, 189, "x (m)", SUB, 18)
            + text(204, 25, "y (m)", SUB, 18, "end")
            + text(210, 185, "0", SUB, 16)
            + text(147, 184, "−2", SUB, 16)
            + text(342, 184, "3", SUB, 16)
            + text(208, 52, "3", SUB, 16)
            + text(205, 247, "−2", SUB, 16)
            + (
                line(264, 46, 147, 124, TEAL, 2.5)
                + line(186, 98, 342, 241, WARM, 2.5)
                + dot(186, 98, 7, TEAL)
                + label(165, 82, "D", TEAL)
                + dot(264, 169.5, 7, WARM)
                + label(281, 208, "CM", WARM)
                if group
                else ""
            )
            + dot(264, 46, 7, BLUE)
            + dot(147, 124, 10, BLUE)
            + dot(342, 241, 12, BLUE)
            + label(332 if not group else 290, 52, "A   2 kg" if not group else "A", BLUE)
            + label(80 if not group else 125, 127, "B   4 kg" if not group else "B", BLUE)
            + label(414 if not group else 372, 247, "C   6 kg" if not group else "C", BLUE)
        )

    return svg(plot(False)), svg(plot(True))


def angular_reversal():
    def curve(x, y, f):
        return path(
            "M" + " L".join(f"{n(x + 104 * i / 40)} {n(y - f(i / 40))}" for i in range(121)),
            BLUE,
            3.5,
        )

    setup = svg(
        chart(92, 74, "θ (rad)", end=474, top=45, bottom=267),
        guide(92, 238, 300, 238),
        guide(300, 238, 300, 74),
        curve(92, 74, lambda t: 41 * (t**3 - 3 * t**2)),
        dot(300, 238, 5, WARM),
        dot(404, 74, 5, TEAL),
        text(62, 245, "−4", SUB),
        text(300, 62, "2", SUB),
        text(404, 62, "3", SUB),
        label(224, 125, "ω < 0", WARM),
        label(430, 182, "ω > 0", TEAL),
    )
    analysis = svg(
        chart(92, 168, "ω (rad/s)", bottom=254),
        guide(92, 51, 404, 51),
        guide(92, 207, 300, 207),
        guide(300, 168, 300, 207),
        guide(404, 51, 404, 168),
        curve(92, 168, lambda t: 13 * (3 * t * t - 6 * t)),
        line(268.8, 253.8, 418.56, 29.16, WARM, 3),
        dot(300, 168, 5, BLUE),
        dot(300, 207, 5, WARM),
        dot(404, 51, 5, WARM),
        text(68, 58, "9", SUB),
        text(64, 214, "−3", SUB),
        text(289, 147, "2", SUB),
        text(404, 193, "3", SUB),
        label(397, 230, "α = 12 rad/s²", WARM),
    )
    return setup, analysis


def distance_midpoint():
    setup = svg(
        line(66, 155, 450, 155, INK, 3),
        arrow(436, 155, 484, 155, INK, 3),
        dot(66, 155, 5),
        dot(162, 155, 6, BLUE),
        dot(258, 155, 6, WARM),
        dot(450, 155, 5),
        guide(66, 155, 66, 222),
        guide(162, 155, 162, 222),
        guide(258, 155, 258, 222),
        guide(450, 155, 450, 222),
        text(66, 138, "0 s"),
        label(162, 111, "2 s", BLUE),
        label(258, 138, "32 m", WARM),
        text(450, 138, "4 s"),
        dim(66, 162, 214, "x(2)", BLUE),
        dim(66, 450, 257, "64 m"),
        arrow(174, 61, 355, 61, TEAL),
        var(266, 44, "a", TEAL),
    )
    analysis = svg(
        path("M75 236 H411 V52 Z", "none", 0, PALE),
        path("M75 236 H243 V144 Z", "none", 0, MINT),
        chart(75, 236, "v (m/s)"),
        line(75, 236, 411, 52, BLUE, 3.5),
        guide(75, 52, 411, 52),
        guide(411, 52, 411, 236),
        guide(75, 144, 243, 144),
        line(243, 144, 243, 236, TEAL, 2.5),
        dot(243, 144, 5, TEAL),
        dot(411, 52, 5, BLUE),
        text(243, 261, "2", TEAL),
        text(411, 261, "4", BLUE),
        text(49, 59, "32", SUB),
        text(49, 151, "16", SUB),
        label(189, 215, "16 m", TEAL),
        label(337, 174, "48 m", BLUE),
    )
    return setup, analysis


def lap_period():
    setup = svg(
        dot(251, 152, 118, WHITE, LINE, 2.5),
        dot(251, 152, 59, WHITE, LINE, 2.5),
        line(251, 152, 369, 152, SUB),
        guide(251, 152, 251, 34),
        arc(251, 152, 118, 0, 70, BLUE, True, 4),
        arc(251, 152, 59, 0, 64, TEAL, True, 4),
        dot(251, 152, 4),
        dot(310, 152, 7, TEAL),
        dot(369, 152, 7, BLUE),
        dot(251, 93, 7, TEAL),
        dot(251, 34, 7, BLUE),
        var(232, 173, "O"),
        var(281, 177, "r", TEAL),
        var(341, 177, "r", BLUE),
        line(174, 44, 209, 64, SUB, 1.5),
        text(103, 46, "T = 4.00 s", SUB),
        label(400, 193, "2r", BLUE),
    )

    def car(x, r, name):
        return (
            dot(x, 165, r, WHITE, LINE)
            + dot(x, 165, 4)
            + arrow(x + r, 165, x + r, 165 - 1.25 * r, BLUE)
            + arrow(x + r, 165, x + 0.26 * r, 165, WARM)
            + dot(x + r, 165, 5, INK)
            + var(x + r + 19, 137, "v", BLUE)
            + sub(x + 0.55 * r, 192, "a", "r", WARM)
            + label(x, 278, name)
        )

    analysis = svg(divide(), car(130, 45, "r"), car(378, 90, "2r"))
    return setup, analysis


def work_on_curve():
    setup = svg(
        guide(150, 49, 350, 49),
        guide(350, 49, 350, 249),
        guide(150, 49, 350, 249, TEAL),
        arc(350, 49, 200, 180, 270, BLUE, 5),
        dot(350, 49, 4),
        var(359, 36, "O"),
        dot(150, 49, 8, BLUE),
        dot(350, 249, 8, BLUE),
        var(125, 49, "A", BLUE),
        var(355, 278, "B", BLUE),
        guide(361, 49, 410, 49),
        guide(361, 249, 410, 249),
        height(404, 49, 249, "5 m", SUB, False),
        arrow(64, 86, 64, 177, RED),
        var(90, 129, "g", RED),
        label(198, 278, "6 m/s", BLUE),
        arrow(236, 269, 300, 269, BLUE),
    )
    analysis = svg(
        chart(62, 241, "E (J)", "", end=463, top=45, bottom=247),
        guide(62, 61, 398, 61),
        guide(62, 176.2, 304, 176.2),
        rect(132, 61, 94, 180, PALE, BLUE, 0),
        sub(178, 140, "U", "g", BLUE),
        label(179, 176, "50 J", BLUE),
        rect(304, 61, 94, 115.2, PEACH, WARM, 0),
        sub(348, 109, "E", "th", WARM),
        label(351, 142, "32 J", WARM),
        rect(304, 176.2, 94, 64.8, MINT, TEAL, 0),
        var(351, 201, "K", TEAL),
        label(351, 226, "18 J", TEAL),
        text(38, 68, "50", SUB),
        text(38, 183, "18", SUB),
        label(179, 272, "A"),
        label(351, 272, "B"),
    )
    return setup, analysis
