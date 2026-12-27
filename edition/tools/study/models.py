"""Paired setup and analysis drawings for the AP Physics 1 model lessons."""

from math import cos, sin, pi, sqrt

from . import review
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
    fraction,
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


def beam():
    # AOB is a 3–4–5 triangle. Centers C and D lie at 1/2 and 3/4 of OB.
    setup = svg(
        wall(100, 12, 244),
        line(100, 208, 112, 208, INK, 7),
        line(100, 16, 112, 16, INK, 5),
        height(76, 16, 208, "3 m"),
        guide(112, 222, 112, 288),
        guide(368, 215, 368, 288),
        dim(112, 368, 286, "4 m"),
        line(304, 208, 304, 234),
        rect(265, 230, 78, 35, PEACH, WARM, 4),
        text(304, 254, "80 N", WARM, 20, bold=True),
        rect(109, 199, 264, 18, PALE, INK, 3, 2.7),
        line(115, 208, 366, 208, LINE, 1.2, "6 5"),
        line(112, 16, 368, 208, BLUE, 3.8),
        arc(368, 208, 32, 143.130102, 180, BLUE),
        var(318, 197, "θ", BLUE, 21),
        pivot(112, 208),
        pivot(112, 16),
        dot(368, 208, 5, BLUE),
        var(154, 28, "A"),
        var(130, 240, "O"),
        var(389, 215, "B"),
        dot(240, 208, 4),
        line(240, 202, 240, 176, SUB, 1.5),
        text(237, 167, "120 N", INK, 20, bold=True, halo=True),
        var(235, 242, "C"),
        var(287, 194, "D", WARM),
        dot(304, 208, 4, WARM),
    )
    # Newton scale 0.65 px/N. Dashed lines are projections only.
    analysis = svg(
        guide(76, 155, 76, 277),
        guide(252, 217, 252, 277),
        guide(340, 196, 340, 277),
        guide(428, 151, 428, 278),
        dim(76, 252, 268, "2 m"),
        dim(252, 340, 268, "1 m"),
        dim(340, 428, 268, "1 m"),
        rect(72, 132, 361, 14, "#edf2f8", SUB, 2),
        arrow(76, 139, 76, 87, TEAL),
        arrow(76, 139, 180, 139, TEAL),
        var(77, 72, "Rᵧ", TEAL),
        var(148, 121, "Rₓ", TEAL),
        arrow(252, 139, 252, 217, RED),
        arrow(340, 139, 340, 191, WARM),
        var(230, 200, "W", RED),
        var(359, 190, "P", WARM),
        guide(324, 61, 428, 61, BLUE),
        guide(428, 61, 428, 139, BLUE),
        path("M415 61v13h13", BLUE, 1.5),
        arrow(428, 139, 324, 61, BLUE, 4),
        var(376, 45, "T cos θ", BLUE, 22),
        var(468, 108, "T sin θ", BLUE, 21),
        var(318, 93, "T", BLUE, 25),
        arc(428, 139, 47, 143.130102, 180, BLUE),
        var(365, 124, "θ", BLUE, 21),
        dot(76, 139, 4),
        var(54, 151, "O"),
        dot(252, 139, 4, RED),
        dot(340, 139, 4, WARM),
        dot(428, 139, 4, BLUE),
        var(252, 122, "C"),
        var(340, 122, "D"),
        var(447, 151, "B"),
    )
    return setup, analysis


def model_drawings():
    return {
        "m1": projectile(),
        "m2": reversal(),
        "m3": crossing(),
        "m4": incline(),
        "m5": atwood(),
        "m6": turn(),
        "m7": loop(),
        "m8": variable_force(),
        "m9": rough_spring(),
        "m10": collision(),
        "m11": impulse(),
        "m12": climb(),
        "m13": lever(),
        "m14": massive_pulley(),
        "m15": rod(),
        "m16": orbit(),
        "m17": race(),
        "m18": clay(),
        "m19": oscillator(),
        "m20": pendulum(),
        "m21": partition(),
        "m22": venturi(),
        "m23": floating(),
        "m24": reservoir(),
        "m25": beam(),
        "m26": elevator(),
        "m27": winch(),
        "m28": brake(),
        "m29": review.vector_sum(),
        "m30": review.round_trip(),
        "m31": review.stopping(),
        "m32": review.window_drop(),
        "m33": review.throw_up(),
        "m34": review.horizontal(),
        "m35": review.rebound(),
        "m36": review.cliff(),
        "m37": review.spring_graph(),
        "m38": review.spring_pair(),
        "m39": review.angled_pull(),
        "m40": review.knot(),
        "m41": review.contact_pair(),
        "m42": review.table_mass(),
        "m43": review.slope_system(),
        "m44": review.carriage(),
        "m45": review.stacked(),
        "m46": review.banked(),
        "m47": review.cone(),
        "m48": review.crest(),
        "m49": review.altitude(),
        "m50": review.binary(),
        "m51": review.kepler(),
        "m52": review.work_crate(),
        "m53": review.spring_work(),
        "m54": review.vertical_spring(),
        "m55": review.coaster(),
        "m56": review.bounce(),
        "m57": review.jet(),
        "m58": review.recoil(),
        "m59": review.elastic(),
        "m60": review.wall_bounce(),
        "m61": review.glancing(),
        "m62": review.right_angle(),
        "m63": review.fragments(),
        "m64": review.ballistic(),
        "m65": review.wire(),
        "m66": review.spinup(),
        "m67": review.acceleration(),
        "m68": review.wrench(),
        "m69": review.twin_mass(),
        "m70": review.heavy_atwood(),
        "m71": review.unwinding(),
        "m72": review.rolling_points(),
        "m73": review.rolling_slope(),
        "m74": review.sphere_field(),
        "m75": review.pull_graph(),
        "m76": review.delayed(),
        "m77": review.car_power(),
        "m78": review.spring_scales(),
        "m79": review.matching_graphs(),
        "m80": review.wall_friction(),
        "m81": review.spheres_in_channel(),
        "m82": review.tug_of_war(),
        "m83": review.measure_inertia(),
        "m84": review.particle_centroid(),
        "m85": review.angular_reversal(),
        "m86": review.distance_midpoint(),
        "m87": review.lap_period(),
        "m88": review.work_on_curve(),
    }


def projectile():
    # True 30° launch slope: the quadratic control point is twice the apex height.
    sx, sy = 56, 206
    h = 58
    r = 4 * sqrt(3) * h
    end = sx + r
    mid = sx + r / 2
    setup = svg(
        floor(26, 493, sy),
        path(f"M{sx} {sy} Q{n(mid)} {sy - 2 * h} {n(end)} {sy}", BLUE, 3),
        guide(mid, sy - h, mid, sy),
        dot(mid, sy - h, 4, BLUE),
        height(mid + 20, sy - h, sy, "H", TEAL, False),
        guide(sx, sy + 16, sx, 266),
        guide(end, sy + 16, end, 266),
        dim(sx, end, 261, "R"),
        arrow(sx, sy, sx + 88 * sqrt(3), sy - 88, TEAL),
        arc(sx, sy, 69, 0, 30, TEAL),
        text(149, 197, "30°", TEAL, 18),
        dot(sx, sy, 7, BLUE),
        dot(end, sy, 5, BLUE),
        text(164, 102, "20 m/s", TEAL, 21, bold=True),
        var(36, 194, "O"),
        arrow(407, 42, 407, 113, RED),
        var(426, 86, "g", RED),
    )
    vx = 98 * sqrt(3)
    analysis = svg(
        line(273, 38, 273, 263, GRID, 1.6),
        arrow(42, 209, 42 + vx, 209, BLUE),
        arrow(42 + vx, 209, 42 + vx, 111, TEAL),
        arrow(42, 209, 42 + vx, 111, INK),
        path(f"M{n(42 + vx - 14)} 209 v-14 h14", SUB, 1.8),
        arc(42, 209, 66, 0, 30, WARM),
        text(139, 201, "30°", WARM, 19),
        dot(42, 209, 4),
        var(111, 145, "v₀"),
        var(124, 236, "v₀ₓ", BLUE, 24),
        var(235, 168, "v₀ᵧ", TEAL, 24),
        text(132, 57, "t = 0", SUB),
        path("M285 114.18 Q395.5 94.65 506 195", LINE, 1.8, "none", "5 5"),
        arrow(321, 111, 321 + vx, 111, BLUE),
        arrow(321, 111, 321, 209, RED),
        dot(321, 111, 7, INK),
        var(400, 98, "v₀ₓ", BLUE, 24),
        text(389, 57, "vᵧ = 0", TEAL),
        var(343, 188, "g", RED, 23),
    )
    return setup, analysis


def reversal():
    def graph(area):
        return svg(
            (
                path("M68 204L236 60V204Z", "none", 0, PALE)
                + path("M236 204V60L404 204Z", "none", 0, MINT)
                + path("M404 204L460 252V204Z", "none", 0, PEACH)
            )
            if area
            else "",
            guide(68, 60, 236, 60),
            guide(236, 60, 236, 204),
            guide(68, 252, 460, 252),
            guide(460, 204, 460, 252),
            axes(68, 204, 501, 22, 276),
            text(83, 32, "v (m/s)", SUB, 20, "start"),
            text(487, 157, "t (s)", SUB, 19),
            text(47, 67, "6"),
            text(42, 259, "−2"),
            text(48, 226, "0"),
            text(236, 229, "3"),
            text(393, 230, "6"),
            text(460, 195 if not area else 280, "7"),
            path("M68 204L236 60L460 252", BLUE, 3.5),
            dot(68, 204, 4, BLUE),
            dot(236, 60, 5, BLUE),
            dot(404, 204, 5, WARM),
            dot(460, 252, 5, BLUE),
            (
                text(186, 181, "+9 m", BLUE, 19, bold=True)
                + text(286, 181, "+9 m", TEAL, 19, bold=True)
                + line(441, 218, 391, 266, WARM, 1.6)
                + text(356, 280, "−1 m", WARM, 19, bold=True)
            )
            if area
            else (text(258, 47, "(3, 6)", BLUE) + text(407, 284, "(7, −2)", BLUE)),
        )

    return graph(False), graph(True)


def crossing():
    setup = svg(
        rect(14, 44, 492, 204, WATER, "none", 0),
        line(14, 44, 506, 44, TEAL, 4),
        line(14, 248, 506, 248, TEAL, 4),
        height(93, 44, 248, "120 m"),
        guide(186, 247, 186, 44, TEAL),
        guide(186, 247, 308.4, 44, BLUE),
        dot(186, 44, 5, TEAL),
        dot(308.4, 44, 5, BLUE),
        var(186, 31, "B", TEAL),
        var(309, 31, "C", BLUE),
        var(186, 282, "A"),
        arrow(186, 240, 186, 137, TEAL),
        text(175, 116, "5 m/s", TEAL, 19, "middle", halo=True),
        path("M186 203 Q170 215 174 247 H198 Q202 215 186 203 Z", INK, 2.5, WHITE),
        line(179, 233, 193, 233, INK),
        dot(186, 248, 4),
        arrow(330, 137, 392, 137, BLUE),
        text(360, 121, "3 m/s", BLUE),
        arrow(439, 206, 439, 156, INK, 2.4),
        arrow(439, 206, 482, 206, INK, 2.4),
        text(439, 142, "N", INK, 18, bold=True),
        text(497, 213, "E", INK, 18, bold=True),
    )
    analysis = svg(
        line(260, 32, 260, 270, GRID, 2),
        text(126, 31, "A → C", INK, 20, bold=True),
        arrow(76, 237, 76, 82, TEAL),
        arrow(76, 82, 169, 82, BLUE),
        arrow(76, 237, 169, 82, INK),
        path("M76 96h14V82", SUB, 1.6),
        dot(76, 237, 4),
        text(54, 165, "5", TEAL, 21, bold=True),
        text(124, 70, "3", BLUE, 21, bold=True),
        var(157, 176, "v"),
        text(122, 275, "m/s", SUB, 18),
        text(391, 31, "A → B", INK, 20, bold=True),
        arrow(435, 237, 342, 113, TEAL),
        arrow(342, 113, 435, 113, BLUE),
        arrow(435, 237, 435, 113, INK),
        path("M435 127h-14v-14", SUB, 1.6),
        dot(435, 237, 4),
        text(366, 193, "5", TEAL, 21, bold=True),
        text(389, 98, "3", BLUE, 21, bold=True),
        text(458, 183, "4", INK, 21, bold=True),
        text(389, 275, "m/s", SUB, 18),
    )
    return setup, analysis


def incline():
    # Block, incline and directions use exactly 30 degrees.
    a = pi / 6
    u, v = 34 + 235 * sqrt(3), 20
    cx = 260
    cy = 255 - (cx - 34) / sqrt(3)
    setup = svg(
        path(f"M34 255 L{n(u)} 20 V255Z", INK, 2.5, "#eef3fb"),
        "".join(
            line(
                50 + i * 16,
                255 - (16 + i * 16) / sqrt(3),
                49 + i * 16,
                262 - (16 + i * 16) / sqrt(3),
                LINE,
                1.5,
            )
            for i in range(24)
        ),
        line(34, 255, u, v, INK, 3),
        arc(34, 255, 82, 0, 30, BLUE),
        text(149, 233, "30°", BLUE, 22),
        f'<g transform="translate({cx} {n(cy)}) rotate(-30)">'
        + rect(-49, -62, 98, 61, PALE, BLUE, 6, 2.5)
        + text(0, -23, "2 kg", BLUE, 22, bold=True)
        + "</g>",
        arrow(179, 123, 179 - 59 * sqrt(3), 182, TEAL),
        var(113, 138, "v", TEAL),
        text(348, 205, "μₖ = 0.20", WARM, 22),
    )
    x, y = 240, 131
    g = 126
    dx, dy = g * sin(a) * cos(a), g * sin(a) ** 2
    analysis = svg(
        guide(x - 170 * cos(a), y + 85, x + 174 * cos(a), y - 87),
        guide(x, y, x + dx, y + g - dy),
        guide(x, y, x - dx, y + dy),
        guide(x - dx, y + dy, x, y + g, WARM),
        guide(x + dx, y + g - dy, x, y + g, WARM),
        arrow(x, y, x - dx, y - g + dy, TEAL),
        arrow(x, y, x, y + g, RED),
        arrow(x, y, x + 0.2 * g * cos(a) ** 2, y - 0.2 * dx, WARM, 3.5, 9),
        dot(x, y, 5, INK),
        var(168, 37, "N", TEAL, 24),
        var(240, 282, "mg", RED),
        var(289, 124, "fₖ", WARM),
        text(87, 239, "+x", SUB, 20),
        arc(x, y, 54, -90, -60, RED),
        var(x + 19, y + 76, "θ", RED, 21),
        line(x - dx / 2 - 6, y + dy / 2 - 8, 164, 122, SUB, 1.5),
        var(107, 123, "mg sin θ", SUB, 21),
        line(x + dx / 2 + 5, y + (g - dy) / 2, 325, 171, SUB, 1.5),
        var(381, 177, "mg cos θ", SUB, 21),
    )
    return setup, analysis


def atwood():
    setup = svg(
        floor(187, 333, 15),
        line(260, 25, 260, 85, SUB, 5),
        dot(260, 85, 54, "#f0f4fb", LINE, 3),
        dot(260, 85, 43, WHITE, GRID, 2),
        pivot(260, 85),
        path("M205 214V85 A55 55 0 0 1 315 85 V163", INK, 3),
        rect(162, 214, 86, 62, PALE, BLUE, 5, 2.5),
        text(205, 253, "3 kg", BLUE, 21, bold=True),
        rect(272, 163, 86, 52, MINT, TEAL, 5, 2.5),
        text(315, 196, "2 kg", TEAL, 21, bold=True),
        var(182, 200, "A", BLUE, 22, "middle", True),
        var(340, 149, "B", TEAL, 22, "middle", True),
        arrow(121, 188, 121, 263, WARM),
        var(103, 232, "a", WARM),
        arrow(400, 216, 400, 141, WARM),
        var(418, 181, "a", WARM),
    )

    def body(x, label, m, c):
        return (
            arrow(x, 133, x, 133 - 24 * 3.8, c)
            + arrow(x, 133, x, 133 + m * 38, RED)
            + dot(x, 133, 6, INK)
            + var(x + 24, 45, "T", c, 24)
            + var(x + 24, 173 + m * 11, "m", RED, 22)
            + text(x + 36, 180 + m * 11, label, RED, 14)
            + var(x + 47, 173 + m * 11, "g", RED)
            + text(x - 60, 140, label, c, 20, bold=True)
            + text(x, 281, str(m) + " kg", c, 20)
        )

    analysis = svg(
        body(124, "A", 3, BLUE),
        body(376, "B", 2, TEAL),
        line(250, 35, 250, 255, GRID, 1.7),
        arrow(211, 103, 211, 160, WARM),
        var(226, 137, "a", WARM, 21),
        arrow(461, 160, 461, 103, WARM),
        var(477, 137, "a", WARM, 21),
    )
    return setup, analysis


def turn():
    setup = svg(
        dot(213, 150, 119, "none", "#dde5ef", 42),
        dot(213, 150, 119, "none", WHITE, 2.5).replace(
            'stroke-width="2.5"', 'stroke-width="2.5" stroke-dasharray="12 9"'
        ),
        dot(213, 150, 97, "none", LINE, 1.7),
        dot(213, 150, 141, "none", LINE, 1.7),
        dot(213, 150, 5),
        var(195, 157, "O"),
        line(213, 150, 332, 150, BLUE, 2.5),
        text(263, 136, "50 m", BLUE, 20),
        rect(316, 120, 32, 60, BLUE, INK, 9, 1.7),
        rect(319, 132, 26, 28, PALE, INK, 5, 1.3),
        line(319, 142, 345, 142, INK, 1.4),
        arrow(375, 177, 375, 66, TEAL),
        var(397, 110, "v", TEAL),
        text(429, 218, "μₛ = 0.50", WARM, 19),
    )
    analysis = svg(
        # Side view in the radial–vertical plane.
        guide(73, 147, 300, 147),
        dot(84, 147, 4, SUB),
        var(85, 177, "O", SUB),
        arrow(282, 147, 282, 39, TEAL),
        arrow(282, 147, 282, 255, RED),
        arrow(282, 147, 228, 147, BLUE),
        dot(282, 147, 6, INK),
        var(303, 50, "N", TEAL),
        var(313, 250, "mg", RED),
        var(239, 127, "fₛ", BLUE),
        arrow(190, 76, 114, 76, WARM),
        var(152, 59, "aᵣ", WARM),
        text(392, 196, "fₛ,ₘₐₓ = μₛN", BLUE, 20),
    )
    return setup, analysis


def loop():
    # Critical release height and diameter in the same scale (R = 86).
    setup = svg(
        line(66, 253, 492, 253, LINE, 1.8),
        path("M88 38 C144 76 169 253 287 253 H371", INK, 4),
        dot(371, 167, 86, "none", INK, 4),
        guide(55, 38, 88, 38),
        height(55, 38, 253, "h"),
        dot(88, 38, 7, BLUE),
        text(124, 29, "v = 0", BLUE),
        dot(371, 167, 4),
        var(353, 176, "O"),
        line(371, 167, 457, 167, SUB, 1.8, "5 5"),
        var(412, 157, "R", SUB),
        height(469, 81, 253, "2R", BLUE, False),
        guide(469, 81, 371, 81),
        dot(371, 81, 6, BLUE),
        var(375, 65, "A", BLUE),
        var(370, 282, "B", BLUE),
    )

    def top(x, contact):
        return (
            arc(x, 214, 126, 34, 146, LINE, False, 3)
            + guide(x, 88, x, 214)
            + dot(x, 214, 3, SUB)
            + var(x + 18, 221, "O", SUB, 21)
            + arrow(x, 88, x - (98 if contact else 80), 88, BLUE)
            + var(x - 56, 73, "vₜ", BLUE)
            + arrow(x - 5 if contact else x, 88, x - 5 if contact else x, 184, RED)
            + var(x - 35, 158, "mg", RED)
            + (arrow(x + 5, 88, x + 5, 136, TEAL) + var(x + 26, 135, "N", TEAL) if contact else "")
            + dot(x, 88, 7, INK)
            + var(x, 67, "A")
            + text(x, 267, "N > 0" if contact else "N = 0", TEAL, 22, bold=True)
        )

    analysis = svg(top(128, True), line(260, 34, 260, 269, GRID, 2), top(392, False))
    return setup, analysis


def variable_force():
    def graph(shade):
        return svg(
            (path("M64 190H304V54Z", "none", 0, MINT) + rect(304, 190, 160, 51, PEACH, "none", 0))
            if shade
            else "",
            guide(64, 54, 304, 54),
            guide(64, 241, 304, 241),
            guide(464, 190, 464, 241),
            guide(304, 54, 304, 241),
            axes(64, 190, 503, 16, 274),
            text(80, 29, "Fₓ (N)", SUB, 20, "start"),
            text(471, 168, "x (m)", SUB),
            text(43, 61, "8"),
            text(37, 247, "−3"),
            text(44, 215, "0"),
            text(288, 215, "3"),
            text(464, 266, "5"),
            line(64, 190, 304, 54, BLUE, 3.5),
            line(304, 241, 464, 241, WARM, 3.5),
            dot(304, 54, 4.5, WHITE, BLUE),
            dot(304, 241, 4, WARM),
            dot(464, 241, 4, WARM),
            (
                text(242, 163, "+12 J", TEAL, 22, bold=True)
                + text(384, 224, "−6 J", WARM, 22, bold=True)
            )
            if shade
            else (
                arrow(373, 64, 464, 64, TEAL)
                + text(418, 48, "2 m/s", TEAL)
                + cart(417, 133, 95, 42, "2 kg")
            ),
        )

    return graph(False), graph(True)


def rough_spring():
    # The same ruler in both panels: 100 px per metre. The block clears the
    # rough strip before meeting the relaxed spring; compression is 20 px.
    setup = svg(
        floor(16, 96, 184),
        floor(96, 296, 184, True),
        floor(296, 493, 184),
        wall(493, 93, 202, True),
        rect(26, 132, 70, 52, PALE, BLUE, 4, 2.5),
        text(61, 164, "1 kg", BLUE, 21, bold=True),
        arrow(61, 110, 161, 110, BLUE),
        text(111, 94, "4 m/s", BLUE, 21),
        spring(375, 493, 158, TEAL, 7),
        line(375, 135, 375, 179, TEAL, 4),
        text(418, 109, "200 N/m", TEAL, 20),
        text(196, 167, "μₖ = 0.20", WARM, 20),
        guide(96, 197, 96, 238),
        guide(296, 197, 296, 238),
        dim(96, 296, 235, "2 m"),
    )
    analysis = svg(
        floor(26, 96, 120),
        floor(96, 296, 120, True),
        floor(296, 493, 120),
        wall(493, 40, 133, True),
        rect(325, 68, 70, 52, PALE, BLUE, 4, 2.5),
        text(360, 101, "v = 0", BLUE, 19, bold=True),
        spring(395, 493, 94, TEAL, 7),
        line(395, 71, 395, 115, TEAL, 4),
        guide(375, 36, 375, 68),
        guide(395, 36, 395, 68),
        dim(375, 395, 41, "x", TEAL),
        arrow(325, 94, 215, 94, TEAL),
        var(253, 80, "Fₛ", TEAL),
        # Equal bar lengths make conservation visible.
        text(120, 192, "Kᵢ", INK, 21, "end", True),
        text(120, 256, "K = 0", INK, 19, "end"),
        rect(135, 160, 336, 48, PALE, BLUE),
        text(303, 191, "8 J", BLUE, 21, bold=True),
        rect(135, 224, 168, 48, PEACH, WARM),
        rect(303, 224, 168, 48, MINT, TEAL),
        text(219, 255, "ΔEᵢₙₜ = 4 J", WARM, 20),
        text(387, 255, "Uₛ = 4 J", TEAL, 20),
    )
    return setup, analysis


def collision():
    setup = svg(
        floor(26, 494, 204),
        cart(105, 204, 122, 65, "2 kg"),
        cart(411, 204, 90, 47, "1 kg", TEAL, MINT),
        arrow(105, 98, 215, 98, BLUE),
        arrow(411, 98, 301, 98, TEAL),
        text(160, 79, "+3 m/s", BLUE, 21, bold=True),
        text(356, 79, "−3 m/s", TEAL, 21, bold=True),
        var(105, 252, "A", BLUE, 25),
        var(411, 252, "B", TEAL, 25),
        arrow(220, 248, 298, 248, SUB, 2.5),
        text(323, 255, "+x", SUB, 19),
    )
    analysis = svg(
        floor(41, 478, 114),
        cart(185, 114, 102, 52, "2 kg"),
        cart(277, 114, 82, 42, "1 kg", TEAL, MINT),
        arrow(319, 66, 406, 66, INK),
        text(363, 46, "+1 m/s", INK, 20),
        text(110, 170, "pᵢ (kg·m/s)", SUB, 18),
        guide(211, 150, 211, 277),
        arrow(211, 165, 421, 165, BLUE),
        text(452, 172, "+6", BLUE, 20, bold=True),
        arrow(211, 211, 106, 211, TEAL),
        text(78, 217, "−3", TEAL, 20, bold=True),
        arrow(211, 257, 316, 257, INK),
        text(346, 264, "+3", INK, 20, bold=True),
        var(189, 173, "A", BLUE, 20),
        var(232, 218, "B", TEAL, 20),
        text(149, 263, "A + B", INK, 18),
    )
    return setup, analysis


def impulse():
    setup = svg(
        guide(76, 244, 255, 244),
        guide(255, 77, 255, 244),
        axes(76, 77, 493, 18, 274),
        path("M76 77 L255 244 L434 77", WARM, 3.5),
        text(91, 33, "F (N)", SUB, 20, "start"),
        text(470, 58, "t (s)", SUB, 19),
        text(54, 73, "0"),
        text(42, 251, "−50"),
        text(453, 111, "0.10"),
        text(255, 65, "0.05"),
        dot(76, 77, 4, WARM),
        dot(255, 244, 5, WARM),
        dot(434, 77, 4, WARM),
    )
    analysis = svg(
        text(188, 45, "p, J  (kg·m/s)", SUB, 19),
        guide(96, 67, 96, 265),
        guide(396, 68, 396, 169),
        guide(146, 159, 146, 267),
        arrow(96, 87, 396, 87, BLUE, 4),
        arrow(396, 166, 146, 166, WARM, 4),
        arrow(96, 245, 146, 245, TEAL, 4),
        var(60, 95, "pᵢ", BLUE, 24),
        var(60, 174, "J", WARM, 24),
        var(56, 252, "p", TEAL, 23) + var(67, 259, "f", TEAL, 17),
        text(433, 94, "+3", BLUE, 22, bold=True),
        text(433, 173, "−2.5", WARM, 22, bold=True),
        text(185, 252, "+0.5", TEAL, 22, bold=True),
        text(96, 283, "0", SUB, 18),
    )
    return setup, analysis


def climb():
    setup = svg(
        path("M22 225H262 C336 225 372 105 483 70", INK, 3.5),
        cart(68, 225, 73, 45, "m"),
        cart(211, 225, 94, 56, "2m", TEAL, MINT),
        arrow(68, 142, 148, 142, BLUE),
        var(106, 128, "v", BLUE),
        text(211, 133, "v = 0", TEAL, 19),
        guide(285, 225, 489, 225),
        height(479, 74, 225, "h", WARM, False),
    )
    analysis = svg(
        line(24, 97, 495, 97, GRID, 2),
        line(24, 196, 495, 196, GRID, 2),
        text(31, 55, "1", SUB, 20, bold=True),
        text(31, 152, "2", SUB, 20, bold=True),
        text(31, 254, "3", SUB, 20, bold=True),
        cart(114, 85, 66, 34, "m"),
        cart(324, 85, 80, 40, "2m", TEAL, MINT),
        arrow(153, 57, 242, 57, BLUE),
        var(199, 43, "v", BLUE),
        text(406, 64, "v = 0", TEAL, 19),
        cart(209, 183, 66, 34, "m"),
        cart(282, 183, 80, 40, "2m", TEAL, MINT),
        arrow(326, 147, 355.67, 147, INK),
        var(342, 131, "u"),
        text(416, 156, "3m", INK),
        rect(81, 231, 112, 43, PALE, BLUE),
        fraction(102, 253, "1", "2", BLUE, 16),
        text(150, 259, "(3m)u²", BLUE, 20),
        arrow(213, 253, 295, 253, SUB, 2.5),
        rect(317, 231, 125, 43, MINT, TEAL),
        text(379, 259, "3mgh", TEAL, 20),
    )
    return setup, analysis


def lever():
    x = 236
    setup = svg(
        floor(177, 294, 227),
        path("M236 125L196 227H276Z", INK, 2.5, "#e1e9f5"),
        rect(66, 116, 390, 18, PALE, INK, 3, 2.5),
        pivot(x, 125),
        var(234, 176, "O"),
        line(86, 125, 86, 178),
        line(436, 125, 436, 178),
        dot(86, 125, 4),
        dot(436, 125, 4),
        rect(39, 178, 94, 67, PALE, BLUE, 4, 2.5),
        rect(394, 178, 84, 57, PEACH, WARM, 4, 2.5),
        text(86, 219, "4 kg", BLUE, 21, bold=True),
        var(436, 214, "m", WARM, 26),
        guide(86, 69, 86, 114),
        guide(x, 69, x, 114),
        guide(436, 69, 436, 114),
        dim(86, x, 62, "1.5 m"),
        dim(x, 436, 62, "2 m"),
    )
    analysis = svg(
        rect(65, 147, 390, 14, "#edf2f8", SUB, 2),
        arrow(x, 154, x, 28, TEAL),
        var(x + 26, 50, "N", TEAL, 25),
        arrow(86, 154, 86, 226, BLUE),
        arrow(436, 154, 436, 208, WARM),
        dot(86, 154, 4, BLUE),
        dot(436, 154, 4, WARM),
        dot(x, 154, 5, INK),
        var(x, 187, "O"),
        text(86, 255, "40 N", BLUE, 21, bold=True),
        var(436, 238, "mg", WARM, 25),
        guide(86, 76, 86, 146),
        guide(436, 76, 436, 146),
        dim(86, 230, 72, "1.5 m"),
        dim(242, 436, 72, "2 m"),
        arc(x, 154, 69, 115, 167, BLUE, True, 3),
        arc(x, 154, 69, 65, 13, WARM, True, 3),
    )
    return setup, analysis


def massive_pulley():
    setup = svg(
        dot(211, 112, 87, PALE, INK, 3),
        dot(211, 112, 72, "none", LINE, 1.5),
        line(211, 112, 298, 112, SUB, 2),
        var(255, 102, "R", SUB),
        pivot(211, 112),
        var(192, 138, "O"),
        var(175, 87, "I", BLUE, 26),
        path("M211 24 A88 88 0 0 1 299 112 V215", BLUE, 3),
        arc(211, 112, 112, 53, 16, BLUE, True, 3),
        var(340, 63, "α", BLUE),
        rect(260, 215, 78, 58, PEACH, WARM, 5, 2.5),
        var(299, 252, "m", WARM, 27),
        arrow(377, 202, 377, 265, TEAL),
        var(400, 240, "a", TEAL),
    )
    analysis = svg(
        # For the force scale, show one uniform disk with M = m. T = mg/3.
        line(306, 31, 306, 267, GRID, 2),
        dot(140, 150, 79, "#f5f8fc", SUB, 2.2),
        line(140, 150, 219, 150, LINE, 2),
        var(180, 137, "R"),
        arrow(140, 150, 140, 26, TEAL),
        var(165, 46, "F", TEAL),
        text(177, 53, "O", TEAL, 15),
        arrow(140, 150, 140, 243, RED),
        var(110, 191, "Mg", RED),
        dot(140, 150, 5),
        var(117, 144, "O"),
        arrow(219, 150, 219, 181, BLUE),
        var(242, 181, "T", BLUE),
        arc(140, 150, 102, 47, 10, WARM, True, 3),
        var(261, 104, "α", WARM),
        path("M206 150v13h13", SUB, 1.5),
        arrow(386, 135, 386, 104, BLUE),
        var(408, 106, "T", BLUE),
        arrow(386, 135, 386, 228, RED),
        var(417, 220, "mg", RED),
        dot(386, 135, 6),
        var(362, 140, "m"),
        arrow(462, 109, 462, 170, WARM),
        var(481, 149, "a", WARM),
    )
    return setup, analysis


def rod():
    setup = svg(
        wall(52, 44, 246),
        line(52, 114, 75, 114, INK, 6),
        guide(75, 56, 75, 94),
        guide(448, 56, 448, 94),
        dim(75, 448, 50, "L"),
        rect(70, 102, 383, 24, PALE, INK, 4, 2.8),
        pivot(75, 114),
        var(76, 150, "O"),
        dot(261.5, 114, 5, BLUE),
        var(262, 98, "C", BLUE),
        guide(75, 114, 75 + 373 * cos(pi / 8), 114 + 373 * sin(pi / 8)),
        arc(75, 114, 345, 0, -21, WARM, True, 3),
        text(343, 92, "ω₀ = 0", SUB, 20),
        var(260, 158, "M", BLUE, 26),
    )
    analysis = svg(
        rect(70, 101, 383, 16, "#edf2f8", SUB, 2),
        arrow(75, 109, 75, 109 - 33, TEAL),
        var(76, 61, "Rᵧ", TEAL),
        arrow(261.5, 109, 261.5, 241, RED),
        var(298, 225, "Mg", RED, 25),
        dot(75, 109, 5),
        var(54, 138, "O"),
        dot(261.5, 109, 5, RED),
        var(262, 92, "C"),
        guide(75, 125, 75, 198),
        dim(75, 256, 190, ""),
        fraction(165, 162, "L", "2", SUB),
        arc(75, 109, 295, 0, -25, BLUE, True, 3),
        var(387, 195, "α", BLUE, 27),
        var(390, 89, "I", INK, 23),
        text(401, 96, "O", INK, 15),
    )
    return setup, analysis


def orbit():
    setup = svg(
        dot(251, 150, 128, "none", LINE, 2),
        dot(251, 150, 32, "none", LINE, 2),
        line(251, 150, 123, 150, TEAL, 2),
        line(251, 150, 283, 150, BLUE, 2),
        dot(251, 150, 14, PEACH, WARM, 2.5),
        dot(251, 150, 3),
        var(251, 105, "M"),
        dot(283, 150, 6, BLUE),
        dot(123, 150, 6, TEAL),
        arrow(283, 150, 283, 68, BLUE),
        arrow(123, 150, 123, 191, TEAL),
        var(302, 78, "v₁", BLUE),
        var(99, 191, "v₂", TEAL),
        var(178, 140, "4r", TEAL, 22),
        var(273, 138, "r", BLUE, 21, "middle", True),
        var(306, 161, "m", BLUE),
        var(97, 155, "m", TEAL),
    )
    analysis = svg(
        arc(131, 167, 225, -27, 37, LINE, False, 2.5),
        guide(131, 167, 356, 167),
        dot(131, 167, 30, PEACH, WARM, 2.5),
        dot(131, 167, 4),
        var(82, 174, "M", WARM, 27),
        arrow(356, 167, 213, 167, RED),
        arrow(356, 167, 356, 44, BLUE),
        path("M336 167v-20h20", SUB, 1.6),
        dot(356, 167, 8, INK),
        var(386, 175, "m", INK, 25),
        var(381, 63, "v", BLUE, 26),
        var(259, 142, "F", RED, 25),
        var(273, 149, "g", RED, 17),
        guide(131, 201, 131, 245),
        guide(356, 177, 356, 245),
        dim(131, 356, 245, "r"),
    )
    return setup, analysis


def race():
    def ramp(x, filled):
        # R = 31, theta = 30°, elevation change = 70.
        cy = 80
        shift = 70 * sqrt(3)
        r = 31
        c = TEAL if filled else BLUE
        y0 = cy + r / cos(pi / 6) - 32 / sqrt(3)
        run = 32 + shift - r / 2
        return (
            path(f"M{x - 32} {n(y0)} l{n(run)} {n(run / sqrt(3))} H{x - 32} Z", SUB, 2, "#f1f5fa")
            + guide(x, cy, x - 54, cy)
            + guide(x + shift, cy + 70, x - 47, cy + 70)
            + dot(x, cy, r, MINT if filled else WHITE, c, 3.5 if filled else 5)
            + line(x, cy, x + 27, cy - 15, c, 2)
            + dot(x, cy, 3, c)
            + dot(x + shift, cy + 70, r, "none", LINE, 1.8).replace(
                'stroke-width="1.8"', 'stroke-width="1.8" stroke-dasharray="6 5"'
            )
            + height(x - 47, cy, cy + 70, "h", SUB)
            + arrow(x + 40, cy + 1, x + 100, cy + 1 + 60 / sqrt(3), c, 3)
            + (
                text(x + 8, 263, "I =", c, 22, bold=True)
                + fraction(x + 37, 255, "1", "2", c, 18)
                + text(x + 79, 263, "MR²", c, 22, bold=True)
                if filled
                else text(x + 49, 263, "I = MR²", c, 22, bold=True)
            )
        )

    setup = svg(ramp(85, False), line(260, 25, 260, 274, GRID, 2), ramp(345, True))
    analysis = svg(
        dim(110, 470, 54, "Mgh"),
        dot(58, 115, 25, WHITE, BLUE, 5),
        dot(58, 115, 3, BLUE),
        dot(58, 195, 25, MINT, TEAL, 3),
        dot(58, 195, 3, TEAL),
        rect(110, 86, 180, 58, PALE, BLUE, 3),
        rect(290, 86, 180, 58, PEACH, WARM, 3),
        rect(110, 166, 240, 58, PALE, BLUE, 3),
        rect(350, 166, 120, 58, PEACH, WARM, 3),
        fraction(200, 115, "1", "2", BLUE, 20),
        fraction(380, 115, "1", "2", WARM, 20),
        fraction(230, 195, "2", "3", BLUE, 20),
        fraction(410, 195, "1", "3", WARM, 20),
        rect(133, 255, 22, 17, PALE, BLUE, 2),
        var(180, 272, "K", BLUE, 23),
        text(201, 278, "cm", BLUE, 17),
        rect(323, 255, 22, 17, PEACH, WARM, 2),
        var(371, 272, "K", WARM, 23),
        text(393, 278, "rot", WARM, 17),
    )
    return setup, analysis


def clay():
    setup = svg(
        line(231, 23, 231, 272, SUB, 2, "6 6"),
        rect(222, 205, 18, 59, INK, INK, 1),
        path("M58 185 V209 A173 40 0 1 0 404 209 V185 Z", INK, 2.5, "#c4d8fd"),
        '<ellipse cx="231" cy="185" rx="173" ry="40" fill="#e7efff" stroke="#142a48" stroke-width="2.5"/>',
        dot(231, 185, 5, INK),
        line(231, 185, 350, 185, WARM, 2.5),
        var(290, 174, "r", WARM),
        line(231, 74, 231, 185, SUB, 2, "5 5"),
        var(199, 138, "I", BLUE, 24),
        path("M173 66 A59 19 0 1 0 262 49", BLUE, 3),
        arrow(280, 53, 259, 48, BLUE, 3),
        var(309, 76, "ω", BLUE, 24),
        guide(350, 57, 350, 185, WARM),
        dot(350, 39, 13, PEACH, WARM, 2.5),
        arrow(350, 57, 350, 134, WARM),
        dot(350, 185, 6, WARM),
        var(384, 47, "m", WARM, 26),
        var(380, 104, "v", WARM),
        text(391, 110, "z", WARM, 15),
    )
    analysis = svg(
        dot(238, 150, 117, PALE, INK, 2.5),
        dot(238, 150, 6, INK),
        var(219, 155, "O"),
        line(238, 150, 319, 150, WARM, 2.5),
        dot(319, 150, 12, PEACH, WARM, 2.5),
        var(279, 139, "r", WARM),
        var(319, 187, "m", WARM, 25),
        var(192, 100, "I", BLUE),
        arc(238, 150, 137, 36, 139, BLUE, True, 3.2),
        var(375, 60, "ω", BLUE, 25),
        var(390, 68, "f", BLUE, 17),
        arrow(319, 150, 319, 81, TEAL),
        var(296, 88, "v", TEAL),
    )
    return setup, analysis


def oscillator():
    setup = svg(
        floor(45, 486, 188),
        wall(45, 79, 206),
        spring(45, 351, 150, TEAL, 11, 13),
        rect(351, 112, 82, 76, PALE, BLUE, 5, 2.5),
        text(392, 157, "1 kg", BLUE, 21, bold=True),
        guide(259, 82, 259, 229),
        text(259, 257, "0", SUB, 20),
        var(489, 236, "x"),
        arrow(106, 229, 477, 229, SUB, 2, 10),
        line(126, 221, 126, 237, SUB, 2),
        line(392, 221, 392, 237, SUB, 2),
        text(126, 258, "−A", SUB),
        text(392, 258, "+A", BLUE),
        text(141, 110, "k = 4 N/m", TEAL),
        dim(259, 392, 69, "0.20 m", BLUE),
        guide(392, 70, 392, 112, BLUE),
        text(441, 97, "v = 0", INK, 19),
    )
    # x=A cos(2*pi*t/T), with a true tangent at T/4.
    points = " ".join(
        ("M" if i == 0 else "L") + n(72 + i) + "," + n(145 - 86 * cos(i * pi / 190))
        for i in range(381)
    )
    analysis = svg(
        guide(72, 59, 452, 59),
        guide(72, 231, 452, 231),
        guide(262, 145, 262, 231),
        guide(452, 59, 452, 145),
        axes(72, 145, 491, 18, 266),
        text(87, 27, "x (m)", SUB, 19, "start"),
        var(494, 135, "t", SUB),
        text(36, 65, "0.20", INK, 19),
        text(33, 238, "−0.20", INK, 18),
        text(53, 169, "0"),
        path(points, BLUE, 3.3),
        dot(72, 59, 5, BLUE),
        line(122, 145 - 45 * 86 * pi / 190, 212, 145 + 45 * 86 * pi / 190, WARM, 2.5, "5 5"),
        dot(167, 145, 6, WARM),
        fraction(141, 171, "T", "4", WARM),
        fraction(262, 120, "T", "2", SUB),
        var(452, 172, "T"),
        text(227, 92, "v < 0", WARM, 20),
    )
    return setup, analysis


def pendulum():
    x, y = 231, 54
    angle = 10 * pi / 180
    r = 193
    bx, by = x + r * sin(angle), y + r * cos(angle)
    setup = svg(
        floor(144, 317, 19),
        line(x, 30, x, y, INK, 5),
        guide(x, y, x, 261),
        line(x, y, bx, by, BLUE, 3),
        pivot(x, y),
        arc(x, y, r, -109, -71, LINE, False, 2),
        arc(x, y, 83, -90, -80, WARM, False, 2.5),
        dot(bx, by, 12, PALE, BLUE, 2.8),
        dot(bx, by, 3, INK),
        var(264, 122, "θ", WARM),
        var(348, 126, "ℓ", BLUE, 28),
        var(208, 55, "O"),
        guide(x + 9 * cos(angle), y - 9 * sin(angle), x + 90 * cos(angle), y - 90 * sin(angle)),
        guide(
            bx + 12 * cos(angle), by - 12 * sin(angle), bx + 90 * cos(angle), by - 90 * sin(angle)
        ),
        arrow(
            x + 78 * cos(angle),
            y - 78 * sin(angle),
            bx + 78 * cos(angle),
            by - 78 * sin(angle),
            BLUE,
            1.7,
            9,
            True,
        ),
        var(bx + 16, by + 34, "m", INK, 23),
    )
    # Fitted line has intercept 0.02 s². Do not force a fit through the origin.
    analysis = svg(
        axes(82, 245, 490, 18, 253),
        text(96, 31, "T² (s²)", SUB, 19, "start"),
        text(469, 231, "ℓ (m)", SUB, 19),
        guide(82, 164, 226, 164),
        guide(82, 64, 406, 64),
        guide(226, 164, 226, 245),
        guide(406, 164, 406, 245),
        path("M226 164H406V64", WARM, 2.4, "none", "6 4"),
        path("M392 164v-14h14", WARM, 1.6),
        line(82, 244, 442, 44, BLUE, 3),
        dot(226, 164, 5, BLUE),
        dot(406, 64, 5, BLUE),
        text(45, 70, "3.62", INK),
        text(45, 170, "1.62", INK),
        text(64, 268, "0"),
        text(226, 272, "0.40"),
        text(406, 272, "0.90"),
        text(318, 192, "0.50 m", WARM),
        text(451, 120, "2.00 s²", WARM, 19),
    )
    return setup, analysis


def partition():
    setup = svg(
        floor(46, 490, 168),
        wall(46, 65, 186),
        spring(46, 319, 130, TEAL, 11, 13),
        rect(319, 92, 74, 76, PALE, BLUE, 5, 2.5),
        var(356, 139, "m", BLUE, 27),
        guide(277, 60, 277, 222),
        guide(356, 170, 356, 221, BLUE),
        dim(277, 356, 69, "x", BLUE),
        arrow(75, 222, 484, 222, SUB, 2, 10),
        var(489, 210, "x", SUB, 21),
        line(119, 215, 119, 229, SUB, 2),
        line(435, 215, 435, 229, SUB, 2),
        line(277, 215, 277, 229, SUB, 2),
        text(119, 252, "−A", SUB),
        text(435, 252, "+A", SUB),
        text(277, 252, "0", SUB),
        text(152, 88, "K = 3U", TEAL, 21, bold=True),
    )
    analysis = svg(
        axes(263, 231, 500, 16, 273),
        var(498, 219, "x", SUB),
        guide(67, 51, 67, 231),
        guide(459, 51, 459, 231),
        guide(165, 186, 165, 231),
        guide(361, 186, 361, 231),
        line(40, 51, 485, 51, TEAL, 3),
        var(52, 39, "E", TEAL, 23),
        path("M67 51 Q263 411 459 51", BLUE, 3.2),
        line(165, 186, 361, 186, LINE, 1.8, "5 5"),
        fraction(229, 162, "E", "4", BLUE),
        dot(165, 186, 5, BLUE),
        dot(361, 186, 5, BLUE),
        height(361, 51, 186, "K", WARM, True),
        height(361, 186, 231, "U", BLUE, False),
        text(67, 258, "−A"),
        text(459, 258, "+A"),
        text(151, 262, "−", BLUE, 18),
        fraction(169, 256, "A", "2", BLUE),
        fraction(361, 256, "A", "2", BLUE),
        text(250, 257, "0", SUB, 19),
        var(155, 110, "U(x)", BLUE, 22),
    )
    return setup, analysis


def venturi():
    # Radius, not area, controls the apparent width in a longitudinal section.
    r = 68 / sqrt(2)
    pipe = (
        f"M16 82 H160 C222 82 271 {n(150 - r)} 334 {n(150 - r)} H504",
        f"M504 {n(150 + r)} H334 C271 {n(150 + r)} 222 218 160 218 H16",
    )
    tube = path(pipe[0] + pipe[1].replace("M", "L") + "Z", "none", 0, WATER) + path(
        " ".join(pipe), INK, 3.2
    )
    setup = svg(
        tube,
        "".join(
            path(
                f"M16 {150 + 68 * k}H160 C222 {150 + 68 * k} 271 {n(150 + r * k)} 334 {n(150 + r * k)} H504",
                LINE,
                1.4,
                "none",
                "5 6",
            )
            for k in [-0.6, 0, 0.6]
        ),
        arrow(56, 150, 118, 150, BLUE, 4),
        arrow(349, 150, 473, 150, TEAL, 4),
        text(95, 56, "A₁ = 8 cm²", BLUE, 21, bold=True),
        text(414, 77, "A₂ = 4 cm²", TEAL, 21, bold=True),
        text(95, 256, "v₁ = 2 m/s", BLUE, 21),
        text(414, 236, "v₂ = ?", TEAL, 21),
        text(250, 282, "ρ = 1000 kg/m³", SUB, 19),
    )
    analysis = svg(
        tube,
        rect(52, 83, 56, 134, "#aecaff", BLUE, 0, 2.6),
        rect(356, 150 - r, 112, 2 * r, "#99e2d9", TEAL, 0, 2.6),
        dim(52, 108, 60, "v₁ Δt", BLUE),
        dim(356, 468, 80, "v₂ Δt", TEAL),
        text(80, 157, "ΔV", INK, 21, bold=True),
        text(412, 157, "ΔV", INK, 21, bold=True),
        text(82, 253, "8 cm²", BLUE, 20),
        text(413, 236, "4 cm²", TEAL, 20),
        arrow(148, 151, 202, 151, BLUE),
        arrow(224, 151, 332, 151, TEAL),
    )
    return setup, analysis


def floating():
    def tank(x, pushed):
        y = 144 if pushed else 64
        return (
            rect(x - 104, 100, 208, 155, WATER, "none", 0)
            + path(f"M{x - 104} 66V255H{x + 104}V66", SUB, 3.5)
            + rect(x - 57, y, 114, 90, PEACH, WARM, 3, 2.5)
            + rect(x - 55, max(y + 2, 100), 110, 88 - max(0, 100 - y), "#d7e6de", "none", 1)
            + line(x - 101, 100, x - 57 if not pushed else x + 101, 100, BLUE, 2.5)
            + (
                ""
                if pushed
                else line(x + 57, 100, x + 101, 100, BLUE, 2.5)
                + guide(x - 57, 100, x + 57, 100, BLUE)
            )
            + (
                arrow(x, 32, x, 144, RED) + var(x + 22, 71, "F", RED, 25)
                if pushed
                else height(x + 73, 100, 154, "", TEAL, False)
            )
            + text(x, y + 65 if not pushed else y + 50, "0.002 m³", INK, 19)
        )

    setup = svg(
        tank(135, False),
        tank(385, True),
        text(135, 36, "600 kg/m³", WARM, 19),
        text(259, 286, "ρ = 1000 kg/m³", BLUE, 20),
    )

    def fbd(x, pushed):
        end = 155 - (20 if pushed else 12) * 5.4
        return (
            arrow(x, 155, x, end, TEAL, 4)
            + var(x - 23, end + 15, "F", TEAL, 22)
            + text(x - 11, end + 22, "B", TEAL, 14)
            + arrow(x - (7 if pushed else 0), 155, x - (7 if pushed else 0), 155 + 12 * 5.4, RED, 4)
            + var(x - 39, 209, "mg", RED)
            + (
                arrow(x + 7, 155, x + 7, 155 + 8 * 5.4, WARM, 4) + var(x + 31, 198, "F", WARM, 24)
                if pushed
                else ""
            )
            + dot(x, 155, 9, INK)
        )

    analysis = svg(
        fbd(134, False),
        fbd(384, True),
        line(260, 32, 260, 277, GRID, 2),
        var(74, 269, "V", SUB, 21),
        text(96, 276, "sub", SUB, 16),
        text(159, 269, "= 0.60 V", SUB, 20),
        var(337, 269, "V", SUB, 21),
        text(359, 276, "sub", SUB, 16),
        text(402, 269, "= V", SUB, 20),
    )
    return setup, analysis


def reservoir():
    setup = svg(
        floor(15, 504, 252),
        rect(93, 48, 170, 204, WATER, "none", 0),
        path("M93 24 V252 H263 V155 M263 145 V24", INK, 3.5),
        line(93, 48, 263, 48, BLUE, 3),
        line(272, 48, 330, 48, LINE, 1.6, "5 5"),
        height(56, 48, 252, "H", BLUE),
        guide(56, 48, 93, 48),
        height(206, 150, 252, "y", TEAL),
        guide(206, 150, 263, 150),
        height(328, 48, 150, "H − y", WARM, False),
        guide(264, 150, 338, 150),
        path("M263 150 Q365 150 467 252", BLUE, 4),
        arrow(267, 150, 313, 150, TEAL, 3),
        var(291, 137, "v", TEAL),
        text(175, 36, "P₀", SUB, 20),
        text(277, 185, "P₀", SUB, 19, "start"),
        dim(263, 467, 290, "R", BLUE),
    )
    # Same physical scale both ways gives a half ellipse with vertical radius H.
    points = " ".join(
        ("M" if j == 0 else "L")
        + n(258 - 102 * cos(j * pi / 180))
        + ","
        + n(246 - 204 * sin(j * pi / 180))
        for j in range(181)
    )
    analysis = svg(
        axes(156, 246, 450, 17, 253),
        var(175, 27, "R", SUB, 24),
        var(454, 237, "y", SUB, 24),
        guide(156, 42, 258, 42),
        guide(258, 42, 258, 246),
        guide(197, 82.5, 319, 82.5, WARM),
        guide(197, 82.5, 197, 246, WARM),
        guide(319, 82.5, 319, 246, WARM),
        path(points, BLUE, 3.5),
        dot(258, 42, 6, TEAL),
        dot(197, 82.5, 5, WARM),
        dot(319, 82.5, 5, WARM),
        var(135, 49, "H", TEAL, 21),
        text(144, 272, "0", SUB),
        fraction(258, 271, "H", "2", TEAL),
        var(364, 274, "H"),
        text(258, 29, "Rₘₐₓ = H", TEAL, 20, bold=True),
        text(197, 270, "y₁", WARM, 19),
        text(317, 270, "y₂", WARM, 19),
        text(260, 153, "y₁ + y₂ = H", WARM, 19, halo=True),
    )
    return setup, analysis


def elevator():
    # Exact time intervals 2:3:2. The graph shows upward velocity, not height.
    setup = svg(
        line(87, 7, 87, 39, SUB, 3),
        line(100, 7, 100, 39, SUB, 3),
        rect(23, 39, 141, 200, "#f6f9ff", INK, 6, 3),
        rect(47, 131, 93, 67, PALE, BLUE, 5, 2.5),
        text(93, 171, "50 kg", BLUE, 21, bold=True),
        rect(38, 199, 111, 33, MINT, TEAL, 4, 2.5),
        text(93, 223, "? N", TEAL, 20, bold=True),
        line(23, 233, 164, 233, INK, 3),
        arrow(94, 111, 94, 60, TEAL, 3.4),
        var(117, 96, "v", TEAL, 24),
        axes(222, 221, 503, 19, 229),
        text(236, 32, "v (m/s)", SUB, 19, "start"),
        text(490, 271, "t (s)", SUB, 19),
        text(207, 243, 0, SUB),
        text(201, 99, 4, SUB),
        guide(222, 92, 294, 92),
        guide(294, 92, 294, 221),
        guide(402, 92, 402, 221),
        path("M222 221 L294 92 H402 L474 221", BLUE, 4),
        "".join(
            dot(x, y, 4, BLUE) + text(x, 246, t, SUB)
            for x, y, t in ((294, 92, 2), (402, 92, 5), (474, 221, 7))
        ),
        text(242, 146, "I", BLUE, 21, bold=True),
        text(348, 76, "II", BLUE, 21, bold=True),
        text(464, 146, "III", BLUE, 21, bold=True),
    )
    # The same vertical scale for both forces in each of the three time intervals.
    cases = []
    for x, k, h, sign in [(90, "I", 87, ">"), (260, "II", 72.5, "="), (430, "III", 58, "<")]:
        cases.extend(
            [
                text(x, 26, k, BLUE, 21, bold=True),
                arrow(x, 146, x, 146 - h, TEAL, 4),
                var(x + 21, 156 - h, "N", TEAL, 23),
                arrow(x, 146, x, 218.5, RED, 4),
                var(x + 30, 218, "mg", RED),
                dot(x, 146, 6),
                var(x, 273, f"a {sign} 0", INK, 23),
            ]
        )
    return setup, svg(
        line(175, 18, 175, 283, GRID, 1.5), line(345, 18, 345, 283, GRID, 1.5), *cases
    )


def winch():
    # The incline is the hypotenuse of a 3–4–5 triangle. The cable is parallel to it.
    setup = svg(
        path("M95 267 L335 87 V267 Z", INK, 2.8, "#f2f6fc"),
        "".join(
            line(111 + 16 * i, 255 - 12 * i, 109 + 16 * i, 264 - 12 * i, LINE, 1.6)
            for i in range(14)
        ),
        line(95, 267, 335, 87, INK, 3),
        arc(95, 267, 66, 0, 36.869898, BLUE),
        var(179, 247, "θ", BLUE, 22),
        guide(339, 87, 402, 87),
        guide(339, 267, 402, 267),
        height(394, 87, 267, "3 m", SUB, False),
        path("M318 267 V250 H335", SUB, 1.6),
        text(256, 224, "μₖ = 0.25", WARM, 21),
        '<g transform="translate(95 267) rotate(-36.869898)">'
        + rect(87, -61, 91, 60, PALE, BLUE, 6, 2.5)
        + text(132.5, -24, "10 kg", BLUE, 21, bold=True)
        + line(179, -31, 300, -31, INK, 2.6)
        + arrow(191, -31, 275, -31, TEAL, 3.5)
        + var(233, -44, "T", TEAL)
        + dim(0, 300, -85, "5 m")
        + guide(0, -5, 0, -93)
        + guide(300, -5, 300, -93)
        + "</g>",
    )
    analysis = svg(
        guide(85, 237.5, 393, 6.5),
        guide(176, 44, 344, 268),
        arrow(260, 106.25, 260, 246.25, RED, 4),
        guide(260, 246.25, 192.8, 156.65, WARM),
        guide(260, 246.25, 327.2, 195.85, WARM),
        dot(192.8, 156.65, 3.5, WARM),
        dot(327.2, 195.85, 3.5, WARM),
        arrow(260, 106.25, 349.6, 39.05, TEAL, 4),
        arrow(260, 106.25, 192.8, 16.65, BLUE, 4),
        arrow(260, 106.25, 237.6, 123.05, WARM, 4, 9),
        dot(260, 106.25, 5),
        var(179, 30, "N", BLUE, 24),
        var(364, 46, "T", TEAL, 24),
        var(223, 112, "fₖ", WARM, 23),
        var(260, 273, "mg", RED, 24),
        line(192.8, 156.65, 145, 156.65, SUB, 1.5),
        var(88, 164, "mg sin θ", SUB, 21),
        line(327.2, 195.85, 365, 195.85, SUB, 1.5),
        var(424, 203, "mg cos θ", SUB, 21),
        arc(260, 106.25, 57, -90, -53.130102, RED),
        var(282, 184, "θ", RED, 21),
    )
    return setup, analysis


def brake():
    # Viewed along the axis, the rim at the right moves upward. Friction points down.
    setup = svg(
        dot(215, 153, 112, PALE, INK, 3),
        arc(215, 153, 136, 47, 142, BLUE, True, 3.5),
        var(91, 43, "ω₀", BLUE, 25),
        path("M323 122 H348 V184 H323 Q331 153 323 122Z", SUB, 2, PEACH),
        line(215, 153, 327, 153, SUB, 2.4),
        var(271, 140, "R", SUB),
        path("M313 153 V167 H327", SUB, 1.8),
        pivot(215, 153),
        var(190, 179, "O"),
        text(213, 216, "I = 0.50 kg·m²", INK, 20),
        dot(327, 153, 5, RED),
        arrow(327, 153, 327, 259, RED, 4),
        text(341, 236, "F = 4 N", RED, 21, "start", bold=True),
        arrow(327, 153, 327, 47, TEAL, 3.3),
        var(347, 65, "v", TEAL, 23),
    )
    graphs = []
    for offset, axis, limit, unit in ((0, "t (s)", "3", "N·m·s"), (260, "θ (rad)", "18", "J")):
        x, y = offset + 56, 82
        graphs.extend(
            [
                rect(x, y, 152, 98, PEACH, "none", 0),
                axes(x, y, x + 190, 21, 211),
                text(x + 10, 34, "τ (N·m)", SUB, 19, "start"),
                text(x + 142, 69, axis, SUB, 19),
                text(x - 13, y - 9, "0", SUB, 18),
                text(x - 22, 187, "−2", RED, 19),
                guide(x + 152, y, x + 152, y + 98, RED),
                line(x, 180, x + 152, 180, RED, 3.8),
                text(x + 152, 109, limit, SUB, 19, halo=True),
                var(x + 76, 143, "τ Δt" if offset == 0 else "τ Δθ", WARM, 25),
                text(x + 66, 252, ("−6 " if offset == 0 else "−36 ") + unit, WARM, 21, bold=True),
            ]
        )
    return setup, svg(line(260, 24, 260, 280, GRID, 1.6), *graphs)
