"""Scale-independent illustrations for circular motion and gravitation."""

from math import asin, atan2, cos, degrees, hypot, pi, radians, sin, sqrt

INK = "#171717"
DASH = ' stroke-dasharray="6 5"'


def _svg(w, h, *items):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">'
            f'<rect width="{w}" height="{h}" fill="white"/>'
            f'<g fill="none" stroke="{INK}" stroke-width="1.7" '
            'stroke-linecap="round" stroke-linejoin="round" '
            'font-family="Times New Roman, Times, serif" text-anchor="middle">'
            + "".join(items) + '</g></svg>')


def _path(d, weight=1.7, dashed=False, fill="none"):
    return (f'<path d="{d}" stroke-width="{weight}" fill="{fill}"'
            f'{DASH if dashed else ""}/>')


def _orbit(x, y, a, b=None, dashed=False, fill="none"):
    return (f'<ellipse cx="{x:g}" cy="{y:g}" rx="{a:g}" ry="{b or a:g}" '
            f'fill="{fill}"{DASH if dashed else ""}/>')


def _dot(x, y, r=4):
    return f'<circle cx="{x:g}" cy="{y:g}" r="{r}" stroke="none" fill="{INK}"/>'


def _label(x, y, text, size=20, roman=False):
    # Keep numeric subscripts upright and point names italic (t_Q).
    main, _, sub = text.partition("_")
    if sub:
        style = "normal" if sub.isdigit() else "italic"
        main += f'<tspan dy="4" font-size="70%" font-style="{style}">{sub}</tspan>'
    return (f'<text x="{x:g}" y="{y:g}" fill="{INK}" stroke="none" '
            f'font-size="{size}" font-style="{"normal" if roman else "italic"}">'
            f'{main}</text>')


def _place(x, y, angle, items, scale=1):
    return (f'<g transform="translate({x:g} {y:g}) rotate({angle:g}) scale({scale})">'
            + items + "</g>")


def _tip(x, y, dx, dy, size=10):
    tip = _path("M0 0 L-10 -3.6 V3.6 Z", 0, fill=INK)
    return _place(x, y, degrees(atan2(dy, dx)), tip, size / 10)


def _arrow(x, y, end_x, end_y, size=10, weight=1.8):
    dx, dy = end_x - x, end_y - y
    length = hypot(dx, dy)
    f = 1 - 0.65 * size / length
    return (_path(f"M{x:g} {y:g} l{dx*f:g} {dy*f:g}", weight)
            + _tip(end_x, end_y, dx, dy, size))


def _arc(x, y, a, b, start, stop):
    """Short directed arc. Angles are clockwise from the positive x axis."""
    def point(t):
        return x + a * cos(radians(t)), y + b * sin(radians(t))

    sweep = int(stop > start)
    sx, sy = point(start)
    ex, ey = point(stop)
    px, py = point(stop - (5 if sweep else -5))
    return (_path(f"M{sx:g} {sy:g} A{a:g} {b:g} 0 0 {sweep} {ex:g} {ey:g}")
            + _tip(ex, ey, ex - px, ey - py, 11))


def _car(x, y, angle=0, scale=1, cart=False):
    # The local x axis runs along the tangent where the tires meet the track.
    if cart:
        body = _path("M-29 -25 H29 L25 -10 H-25 Z", fill="#e1e1e1")
    else:
        body = (_path("M-34 -10 V-19 L-24 -21 L-16 -30 H1 Q5 -30 18 -20 "
                      "L30 -18 Q34 -17 34 -10 Z", fill="#e1e1e1")
                + _path("M-19 -21 L-14 -27 H-6 V-21 Z M-2 -27 H1 Q5 -27 12 -21 H-2 Z",
                        1.2, fill="white"))
    for cx in (-19, 19):
        body += _orbit(cx, -6, 6, fill=INK) + _orbit(cx, -6, 3.4, fill="white")
    return _place(x, y, angle, body, scale)


def _track():
    compass = "".join(_arrow(232, 81, x, y, 9, 1.5)
                      for x, y in [(232, 45), (268, 81), (232, 117), (196, 81)])
    return _svg(300, 189, _orbit(80, 81, 68), compass,
                _label(232, 38, "N", roman=True), _label(282, 88, "E", roman=True),
                _label(232, 136, "S", roman=True), _label(181, 88, "W", roman=True),
                _label(150, 176, "View of Track from Above", 18, roman=True))


def _velocity_choices():
    v = _arrow(14, 18, 112, 18, 13, 2) + _label(126, 24, "v", 23)
    for k, arrow, label in [
        ("A", (63, 33, 63, 101), (80, 73)),
        ("B", (63, 101, 63, 33), (80, 73)),
        ("C", (27, 82, 100, 82), (116, 88)),
        ("D", (100, 82, 27, 82), (116, 88)),
    ]:
        yield "WC-6:" + k + ":0", _svg(143, 111, v, _arrow(*arrow, 12, 2),
                                       _label(*label, "a", 23))


def _curved_path_choices():
    path = (_path("M48 176 Q53 137 78 118 Q110 94 141 94 C186 94 222 62 222 28", 2)
            + _label(46, 196, "X") + _label(222, 21, "Y")
            + _dot(78, 118) + _label(60, 122, "m"))
    # Two collinear vectors share one shaft but keep independent arrowheads.
    right = _arrow(78, 118, 168, 118) + _label(163, 139, "F")
    up = _arrow(78, 118, 142, 70)
    down = _arrow(78, 118, 142, 162) + _label(145, 181, "v")
    for k, arrows in [
        ("A", right + down + _tip(116, 144.125, 64, 44) + _label(99, 156, "a")),
        ("B", up + _label(126, 69, "F") + down + _tip(116, 89.5, 64, -48)
         + _label(96, 90, "a")),
        ("C", _arrow(78, 118, 14, 90) + _label(36, 87, "F")
         + up + _label(127, 66, "v") + _arrow(78, 118, 126, 139) + _label(111, 153, "a")),
        ("D", right + _tip(130, 118, 1, 0) + _label(118, 139, "a")
         + up + _label(127, 66, "v")),
    ]:
        yield "WC-13:" + k + ":0", _svg(242, 205, path, arrows)


def _spring():
    coil = "M0 0 H8" + " c10 -17 16 17 6 7 c-6 -6 2 -12 5 -7" * 7 + " H98"
    return _svg(268, 276, _orbit(125, 124, 111, dashed=True),
                _arc(125, 124, 111, 111, -32, -44),
                _place(125, 124, 8, _path(coil, 1.6) + _orbit(111, 0, 14, fill="white")),
                _dot(125, 124, 3.5), _label(134, 262, "Top View", 18, roman=True))


def _dancer():
    # Each straight section equals the arc length of a semicircle.
    left, right = 80, 80 + 64 * pi
    mid = (left + right) / 2
    track = _path(f"M{left} 16 H{right:g} a64 64 0 0 1 0 128 H{left} a64 64 0 0 1 0 -128Z", 2)
    ticks = "".join(_path(f"M{x:g} 11 v10 M{x:g} 139 v10") for x in [left, right])
    return _svg(361, 160, track, ticks,
                _tip(mid + 6, 144, 1, 0, 13), _tip(mid - 6, 16, -1, 0, 13),
                _tip(16, 86, 0, 1, 13), _tip(right + 64, 74, 0, -1, 13),
                _label(left, 45, "S"), _label(right, 45, "R"),
                _label(left, 130, "P"), _label(right, 130, "Q"))


def _acceleration_choices():
    axes = (_arrow(29, 100, 29, 27, 9, 1.4) + _arrow(29, 100, 285, 100, 9, 1.4)
            + _label(29, 19, "a") + _label(297, 106, "t") + _label(13, 109, "O", 17))
    for i, point in enumerate("PQRSP"):
        x = 29 + 56 * i
        axes += _path(f"M{x} 96 v8", 1.35) + _label(x, 123, f"t_{point}", 18)
    for k, graph in [
        ("A", "M29 46 H253"),
        ("B", "M29 100 H85 V46 H141 V100 H197 V46 H253"),
        ("C", "M29 46 H85 V100 H141 V46 H197 V100 H253"),
        ("D", "M29 100 H85 L113 46 L141 100 H197 L225 46 L253 100"),
    ]:
        yield "WC-15:" + k + ":0", _svg(310, 137, axes, _path(graph, 3.15))


def _motion_arrows():
    return _svg(298, 232, _orbit(116, 116, 103), _arc(116, 116, 77, 77, -101, -175),
                _arrow(219, 116, 171, 164, 14), _label(160, 179, "A"),
                _arrow(219, 116, 151, 116, 14), _label(137, 122, "B"),
                _arrow(219, 116, 171, 68, 14), _label(160, 62, "C"),
                _arrow(219, 116, 219, 48, 14), _label(227, 41, "D"),
                _arrow(219, 116, 265, 116, 14), _label(280, 122, "E"),
                _dot(219, 116, 6))


def _race():
    # The track is seen from above, with each hood facing along its tangent.
    car = (_path("M-17 -7 H11 Q18 -7 18 0 Q18 7 11 7 H-17 Q-20 0 -17 -7Z",
                 1.5, fill="#ececec")
           + _path("M4 -5 L10 -4 V4 L4 5 Z M-12 -4 L-8 -5 V5 L-12 4Z", 1, fill="#666"))
    cars = ""
    for angle in (-150, -30, 30):
        s, c = sin(radians(angle)), cos(radians(angle))
        tangent = degrees(atan2(-82 * c, 165 * s))
        cars += _place(224 + 165 * c, 121 + 82 * s, tangent, car)
    return _svg(448, 228, _orbit(224, 121, 165, 82), cars,
                _arc(224, 121, 198, 112, -154, -174),
                _arc(224, 121, 198, 112, -37, -51),
                _arc(224, 121, 198, 112, 27, 7),
                _label(51, 61, "A"), _label(394, 61, "B"), _label(396, 195, "C"),
                _path("M48 121 H105"), _label(174, 127, "Start/Finish Line", 17, roman=True))


def _circular_motion():
    race = _race()
    return {
        "WC-3:context:0": _track(),
        "WC-6:context:0": _svg(460, 135, _path("M12 12 Q142 122 272 122 Q360 122 448 71.6", 2.5),
                               _car(272, 121.4)),
        **dict(_velocity_choices()),
        "WC-12:context:0": _svg(320, 192, _path("M35 32 H160", 2.3),
                                _path("M160 157 V32 H285 M35 32 A125 125 0 0 0 285 32", dashed=True),
                                _dot(35, 32, 8), _dot(160, 32), _dot(285, 32), _dot(160, 157),
                                _label(15, 38, "P"), _label(35, 17, "m"), _label(98, 23, "ℓ"),
                                _label(160, 22, "O"), _label(160, 181, "Q"), _label(302, 39, "R")),
        **dict(_curved_path_choices()),
        "WC-14:context:0": _spring(),
        "WC-15:context:0": _dancer(),
        **dict(_acceleration_choices()),
        "WC-17:context:0": _svg(428, 98, _path("M10 58 a100 100 0 0 1 136 0 "
                                               "a100 100 0 0 0 136 0 a100 100 0 0 1 136 0", 2.2),
                                _car(146, 58, degrees(asin(.68)), .85)),
        "WC-18:context:0": _motion_arrows(),
        "WC-21:context:0": _svg(474, 242, _path("M59 32 L77 53 C133 118 184 199 241 199 "
                                                "S337 133 395 65", 3.5),
                                _car(77, 53, degrees(atan2(21, 18)), .9, cart=True),
                                _tip(83, 60, 18, 21, 15), _tip(395, 65, 58, -68, 15),
                                _dot(241, 199, 5), _label(47, 90, "point A", roman=True),
                                _label(231, 228, "point B", roman=True),
                                _label(426, 88, "point C", roman=True)),
        "WC-22:context:0": race,
        "WC-23:context:0": race,
        "WC-25:context:0": _svg(266, 212, _path("M24 23 H234", dashed=True),
                                _path("M234 23 L94 179.525 M164 23 A70 70 0 0 0 187.333 75.175"),
                                _dot(24, 23, 10), _dot(94, 179.525, 10), _dot(234, 23),
                                _label(251, 30, "P"), _label(153, 67, "θ", 23)),
    }


def _solar_orbit(left, right, sun_on_left):
    # Position the Sun at a true focus.
    major, minor = 132, 94
    focus = sqrt(major**2 - minor**2)
    sun_x = 165 - focus if sun_on_left else 165 + focus
    if sun_on_left:
        legend = _label(156, 66, "Sun", roman=True) + _arrow(129, 64, sun_x + 10, 95, 9, 1.4)
    else:
        legend = _label(170, 111, "Sun", roman=True) + _arrow(194, 105, sun_x - 15, 105, 9, 1.4)
    return _svg(330, 210, _orbit(165, 105, major, minor),
                _dot(33, 105), _dot(297, 105), _label(14, 112, left), _label(316, 112, right),
                _dot(sun_x, 105, 10), legend)


def _spheres():
    ball = (_orbit(0, 0, 55, fill="#ededed")
            + _path("M0 -55 A55 55 0 0 0 0 55 Q19 54 31 45 C-27 63 -38 -31 0 -55",
                    0, fill="#adadad")
            + _path("M0 -55 A55 55 0 0 0 0 55 C-53 43 -45 -37 0 -55", 0, fill="#515151"))
    return _svg(272, 132, _place(66, 66, 0, ball), _place(240, 86, 0, ball, .37))


def _radii():
    # Radius marks end at the centers of the satellites.
    stripes = ""
    for y in range(-16, 17, 4):
        x = sqrt(19**2 - y**2)
        stripes += _path(f"M{-x:g} {y} H{x:g}", .85)
    return _svg(256, 268, _orbit(128, 118, 106, dashed=True), _orbit(128, 118, 53, dashed=True),
                _orbit(128, 118, 19), _place(128, 118, -45, stripes),
                _arrow(128, 118, 75, 118, 12), _arrow(128, 118, 128, 224, 12),
                _dot(75, 118, 4.5), _dot(128, 224, 4.5),
                _label(95, 139, "R_1"), _label(146, 199, "R_2"),
                _label(60, 124, "1", roman=True), _label(128, 248, "2", roman=True))


def _planet_orbit():
    return _svg(326, 228, _orbit(169, 114, 144, sqrt(144**2 - 96**2), dashed=True),
                _arrow(73, 114, 25, 114, 9, 1.5), _arrow(73, 114, 313, 114, 9, 1.5),
                _arrow(25, 114, 25, 184, 12),
                _dot(25, 114), _label(11, 120, "S"), _dot(73, 114, 11), _label(73, 94, "P"),
                _label(44, 103, "r_1"), _label(194, 103, "r_2"), _label(25, 204, "v_1"))


def _equal_stars():
    return _svg(244, 256, _orbit(122, 159, 84, dashed=True),
                _arc(122, 159, 84, 84, 180, 145), _arc(122, 159, 84, 84, 0, -35),
                _dot(122, 159, 3.5), _dot(38, 159, 7), _dot(206, 159, 7),
                _label(16, 165, "M"), _label(228, 165, "M"),
                _label(29, 194, "v"), _label(216, 134, "v"),
                _path("M38 10 V109 M206 10 V109", 1.2),
                _arrow(108, 29, 38, 29, 10, 1.3), _arrow(136, 29, 206, 29, 10, 1.3),
                _label(122, 35, "D"))


def _globe(x, y, size):
    land = _path("M-14 -11 L-11 -14 L-5 -15 L-6 -12 L-2 -11 L1 -7 L-4 -4 L-5 -1 "
                 "L-9 0 L-7 3 L-4 2 L2 5 L4 8 L-1 11 L-4 16 L-6 14 L-5 9 L-9 5 "
                 "L-9 2 L-14 -2 L-16 -7 Z M5 -16 L12 -12 L14 -7 L11 -5 L7 -6 L3 -3 "
                 "L6 -1 L9 -2 L15 1 L16 4 L10 12 L7 6 L3 4 L2 0 L5 -3 L4 -6 L9 -9 Z",
                 0, fill="#535353")
    return _place(x, y, 0, _orbit(0, 0, 18, fill="white") + land, size / 18)


def _changed_orbits():
    # In the two eccentric cases, Earth is a focus and P is common to both
    # orbits. The circular distractors have no point of contact at P.
    for key, r, a, circular in [("A", 83, 51, True), ("B", 66, 88, True),
                                ("C", 83, 59, False), ("D", 49, 89, False)]:
        y = 105 if circular else 190 - a
        earth_y = y if circular else 190 - r
        b = a if circular else sqrt(a**2 - (earth_y - y)**2)
        p_y = earth_y + r
        p_label_y = p_y + 22 if key == "A" else p_y - 11
        yield "WG-22:" + key + ":0", _svg(
            212, 220, _orbit(106, earth_y, r, dashed=True), _orbit(106, y, b, a),
            _globe(106, earth_y, r * .305),
            _tip(106 - b, y - 5, 0, -1, 10), _tip(101, p_y, -1, 0, 10),
            _label(106, p_label_y, "P"))


def _force_choices():
    axes = (_path("M38 12 V151 H185", 1.6)
            + _place(21, 81, -90, _label(0, 0, "Force", 18, roman=True))
            + _label(111, 174, "Distance", 18, roman=True))
    for key, curve in [
        ("A", "M38 28 L161 151"),
        ("B", "M38 28 H161"),
        ("C", "M38 28 Q96 38 161 39"),
        ("D", "M38 151 C59 70 96 45 161 28"),
    ]:
        yield "WG-31:" + key + ":0", _svg(198, 186, axes, _path(curve, 2.6))


def _three_satellites():
    # The elliptical orbit is tangent at the inner and outer apsides.
    b = sqrt(90**2 - 30**2)
    return _svg(270, 270, _orbit(135, 135, 120, dashed=True), _orbit(135, 135, 60, dashed=True),
                _orbit(165, 135, 90, b), _globe(135, 135, 17),
                _dot(63, 39), _label(48, 36, "A"),
                _dot(165, 135 - b), _label(165, 40, "B"),
                _dot(135 + sqrt(60**2 - 12**2), 147), _label(209, 154, "C"))


def _gravity():
    # The barycenter divides the line joining the stars in a 3:1 ratio.
    binary = _svg(308, 198, _path("M30 123 H270", 1.4, dashed=True),
                  _path("M203 116 L217 130 M217 116 L203 130", 2),
                  _arc(210, 123, 180, 180, 187, 218), _arc(210, 123, 60, 60, 34, 78),
                  _orbit(30, 123, 14, fill="#d8d8d8"), _orbit(270, 123, 29, fill="#d8d8d8"))
    return {
        "WG-2:context:0": _solar_orbit("P", "Q", sun_on_left=True),
        "WG-6:context:0": _spheres(),
        "WG-11:context:0": _solar_orbit("X", "Y", sun_on_left=False),
        "WG-13:context:0": _radii(),
        "WG-17:context:0": _planet_orbit(),
        "WG-21:context:0": _equal_stars(),
        "WG-22:context:0": _svg(218, 238, _orbit(109, 104, 92, dashed=True),
                                _globe(109, 104, 27), _arrow(109, 104, 40, 164.86, 12),
                                _label(62, 127, "R"), _tip(102, 196, -1, 0, 13),
                                _label(109, 222, "P")),
        **dict(_changed_orbits()),
        **dict(_force_choices()),
        "WG-32:context:0": _three_satellites(),
        "WG-33:context:0": binary,
        "WG-34:context:0": binary,
    }


def build():
    """Return complete SVGs indexed by question, field and figure ordinal."""
    return {**_circular_motion(), **_gravity()}
