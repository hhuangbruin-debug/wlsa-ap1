"""Torque and oscillation illustrations. All distances use local viewBox units."""
import math


def svg(w, h, *body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">'
            '<rect width="100%" height="100%" fill="white"/>'
            '<g stroke="#151515" stroke-linecap="round" stroke-linejoin="round" '
            'stroke-width="1.8" fill="none">' + ''.join(body) + '</g></svg>')


def path(d, width=1.8, fill='none', dash='none'):
    return f'<path d="{d}" stroke-width="{width}" fill="{fill}" stroke-dasharray="{dash}"/>'


def box(x, y, w, h, fill="white"):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>'


def disk(x, y, r, fill="none"):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>'


def label(x, y, s, italic=True, size=19, anchor='middle'):
    style = "italic" if italic else "normal"
    if italic and s[0].isdigit():
        s = f'<tspan font-style="normal">{s[0]}</tspan>{s[1:]}'
    elif italic and s[-1] in '₁₂':
        index = '₁₂'.index(s[-1]) + 1
        s = f'{s[:-1]}<tspan dy="4" font-size="14" font-style="normal">{index}</tspan>'
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" fill="#111" stroke="none" '
            f'font-family="Times New Roman,serif" font-size="{size}" font-style="{style}">{s}</text>')


def arrow(x, y, u, v, width=2.1, tip=10):
    angle = math.degrees(math.atan2(v-y, u-x))
    length = math.hypot(v-y, u-x)
    return (f'<g transform="translate({u} {v}) rotate({angle:.3f})">'
            + path(f'M{-length:.2f} 0H{-tip*.85:.2f}', width)
            + path(f'M0 0L{-tip} {tip*.35}V{-tip*.35}Z', 1, '#151515') + '</g>')


def dim(x1, x2, y, s, text_width=32, italic=False):
    mid = (x1+x2)/2
    if s.startswith("ℓ/"):
        # Match the stacked fractions on the rod without slanting the digits.
        caption = (label(mid, y-4, 'ℓ', True, 17) + path(f'M{mid-8} {y}h16', 1.2)
                   + label(mid, y+15, s[2:], False, 16))
    else:
        caption = label(mid, y+6, s, italic, 18)
    return (path(f'M{x1} {y-9}v18M{x2} {y-9}v18', 1.2)
            + arrow(mid, y, x1, y, 1.2, 7) + arrow(mid, y, x2, y, 1.2, 7)
            + f'<rect x="{mid-text_width/2}" y="{y-12}" width="{text_width}" height="24" fill="white" stroke="none"/>'
            + caption)


def torque():
    drawings = {}

    def put(n, w, h, *parts, field="context"):
        drawings[f'WT-{n}:{field}:0'] = svg(w, h, *parts)

    put(2, 500, 218, box(30, 95, 440, 14), disk(250, 102, 2.5, "black"),
        path("M250 110l-7 12h14Z", 1.4, "#ccc"), dim(162, 250, 76, "20 cm", 51),
        dim(118, 250, 139, "30 cm", 52), dim(250, 426, 139, "40 cm", 52),
        arrow(162, 102, 162, 43), label(162, 32, "X"),
        arrow(118, 102, 118, 183), label(118, 205, '300 N', False),
        arrow(426, 102, 426, 156), label(426, 179, '200 N', False))
    # All four forces have equal magnitudes even when their directions differ.
    for key, end, angle, fx in [('A', 32, 90, 50), ('B', 165, 53, 117),
                                ('C', 165, 90, 147), ('D', 165, 135, 184)]:
        x = end - 72*math.cos(math.radians(angle))
        y = 34 + 72*math.sin(math.radians(angle))
        put(3, 235, 125, box(32, 19, 133, 15), disk(32, 26.5, 4, '#151515'),
            arrow(x, y, end, 34), label(fx, 79, 'F'),
            field=key)
    put(5, 500, 158, box(50, 42, 400, 18, '#eee'),
        *(label(50+4*t, 31, t, False, 17) + path(f'M{50+4*t} 42v8', 1.1)
          for t in [0, 20, 42.5, 60, 80, 100]),
        path("M130 42V82M220 60l-6 14v49h12V74Z", 1.6, "#222"),
        box(98, 82, 64, 29), label(130, 103, '45 g', False),
        path('M20 123H480'), *(path(f'M{x} 124l-13 13', 1.1) for x in range(36, 481, 16)))
    put(7, 490, 239, path("M16 154H300V226M100 49V145M434 49V186", 1.4, dash="6 5"),
        path("M16 154H300V226"), box(100, 144, 334, 10),
        *(path(f'M{x} 154l-13 13', 1.1) for x in range(32, 300, 14)),
        *(path(f'M300 {y}l-13 13', 1.1) for y in range(158, 220, 14)),
        dim(100, 434, 34, '5 m', 35), dim(300, 434, 193, "2 m", 37),
        disk(336, 77, 8), path("M334 85l-7 28-16 28 7 3M327 113l17 13 3 18h8M316 103l17-13 14 13 10-1", 3))
    drawings["WT-7:context:1"] = ""  # one continuous drawing across two source regions
    put(8, 510, 222, box(52, 92, 406, 11), path('M255 13V103M60 92v31M157.5 92v31M450 92v31'),
        label(292, 26, 'Rope', False), path("M260 16l7 5", 1.1),
        dim(60, 157.5, 58, 'ℓ/4', 30, True), dim(157.5, 255, 58, 'ℓ/4', 30, True),
        dim(255, 450, 58, 'ℓ/2', 30, True), box(28, 123, 64, 42), box(416, 123, 68, 42),
        path("M28 135h64M416 135h68M153 137l-7-14 12 4 12-4-8 14Q183 167 158 195Q132 167 153 137Z"),
        path("M151 178q8-6 14 0M146 151l-6 14 7-3M169 151l6 14-6-3", 1.3),
        disk(159, 183, 1.4, "black"), label(60, 192, "3.5 kg", False), label(450, 192, "5 kg", False))
    put(9, 502, 180, box(48, 73, 406, 18),
        *(path(f'M{48+i*58} 73v18', 1.3) for i in range(1, 7)),
        *(arrow(x, 73, x, 40, 1.6, 8) + label(x, 29, s) for s, x in zip('ABCDE', (152, 222, 251, 280, 352))),
        path('M48 91v34M454 91v34'), box(16, 125, 64, 35), box(422, 125, 64, 35),
        label(48, 149, "6 kg", False), label(454, 149, "8 kg", False))
    put(11, 395, 179, box(82, 58, 260, 17), disk(90, 66, 2.4, 'black'), dim(90, 342, 36, "L", 24, True),
        arrow(278, 139, 342, 75), path("M300 75a42 42 0 0 0 12.3 29.7", 1.3),
        label(290, 106, "θ"), label(326, 122, "F"), label(40, 72, "Axis", False),
        path('M40 80Q50 113 86 76', 1.4), arrow(76, 85, 86, 76, 1.4, 7),
        label(196, 162, "View from Above", False))
    square = box(47, 50, 96, 96) + path("M95 50v96M47 98h96", 1.2, dash="5 5")
    put(12, 215, 240, square, arrow(143, 14, 143, 50), label(170, 38, "5 N", False),
        arrow(95, 218, 95, 146), label(128, 188, "10 N", False))
    for key, a in zip('ABCD', [(47, 14, 47, 50), (143, 182, 143, 146), (179, 50, 143, 50), (95, 14, 95, 50)]):
        put(12, 190, 196, square, arrow(*a), field=key)
    put(13, 374, 184, box(47, 142, 299, 19), disk(58, 151, 2.5, "black"),
        label(31, 158, "O"), path('M336 151L103.9 17'), path('M336 151H162', 1.2, dash='5 5'),
        path('M214 151A122 122 0 0 1 230.34 90', 1.2), label(190, 121, '30°', False))
    for key, a, fx, fy, extra in [
        ('context', (154, 61, 154, 91), 173, 87, ''),
        ('A', (154, 61, 214, 61), 187, 88, ''),
        ('B', (94, 61, 94, 91), 112, 98, ''),
        ('C', (154, 61, 206, 91), 220, 108, path('M154 61v65', 1.1, dash='4 4') +
         path('M154 93A32 32 0 0 0 181.7 77', 1.1) + label(181, 121, '60°', False, 16)),
        ('D', (154, 61, 124, 113), 100, 115, path('M154 61v65', 1.1, dash='4 4') +
         path('M154 93A32 32 0 0 1 138 88.7', 1.1) + label(136, 138, '30°', False, 16))]:
        put(14, 245, 150 if key != 'context' else 110, path('M34 61H154', 2.5),
            disk(34, 61, 2.2, 'black'), label(18, 68, 'X' if key == 'context' else 'O'),
            dim(34, 94 if key == 'B' else 154, 30, 'ℓ/2' if key == 'B' else 'ℓ', 29, True),
            arrow(*a), label(fx, fy, 'F' if key in ('context', 'B') else '2F'), extra, field=key)
    beams = []
    for x, m1, m2 in [(42, "m", "M₁"), (315, "M₂", "m")]:
        beams.extend([dim(x, x+68, 25, "ℓ₁", 25, True), dim(x+68, x+204, 25, "ℓ₂", 25, True),
                      path(f"M{x} 101V52h204v49") + path(f"M{x+68} 52l-6 14h12Z", 1.8, "#151515")])
        for u, m in ((x, m1), (x+204, m2)):
            beams.extend([box(u-25, 101, 50, 38), label(u, 127, m)])
    put(15, 561, 159, *beams)
    put(16, 367, 266, disk(133, 124, 90), disk(133, 124, 60), disk(133, 124, 2.4, "black"),
        arrow(133, 34, 305, 34), label(329, 40, "2F"), arrow(43, 124, 43, 210), label(43, 235, "F"),
        arrow(133, 184, 219, 184), label(236, 191, 'F'), arrow(133, 214, 219, 214), label(236, 221, 'F'),
        arrow(133, 124, 79, 52, 1.6), label(111, 58, "3R"), arrow(133, 124, 97, 172, 1.6), label(126, 164, "2R"))
    put(17, 275, 364, disk(122, 111, 93), disk(122, 111, 23), arrow(122, 111, 75.5, 30.46, 1.6),
        label(113, 63, "b"), arrow(122, 111, 141.9, 99.5, 1.5, 7), label(128, 126, "a", True, 16),
        path("M99 111v205M215 111v131"), box(78, 316, 42, 25), box(194, 242, 42, 25),
        label(140, 335, 'm₁'), label(255, 261, 'm₂'))
    return drawings

def curve(x, y, width, amplitude, fn):
    return path("M" + " ".join(f"{x+width*i/120:.2f},{y-amplitude*fn(i/120):.2f}"
                               for i in range(121)), 2.35)


def oscillations():
    sin, cos, tau = math.sin, math.cos, math.tau
    cycle = lambda t: sin(tau*t)
    data = {}
    wave = (arrow(21, 112, 320, 112, 1.5) + arrow(56, 198, 56, 28, 1.5)
            + label(44, 130, 'O')
            + path("M116 108v8M176 108v8M236 108v8M296 108v8", 1.2)
            + curve(56, 112, 240, 68, cycle))
    data["WS-7:context:0"] = svg(396, 214, wave, label(84, 21, 'Displacement', False, 18),
        label(352, 118, 'Time', False, 18), path('M52 44h8M52 180h8', 1.3),
        label(39, 50, 'A'), label(34, 186, '−A'), label(302, 136, 'T'))
    data["WS-9:context:0"] = svg(446, 209,
        arrow(25, 111, 389, 111, 1.5), arrow(65, 194, 65, 32, 1.5),
        label(66, 22, '<tspan font-style="italic">y</tspan> (cm)', False),
        label(414, 118, '<tspan font-style="italic">t</tspan> (s)', False),
        label(48, 131, 'O'), label(40, 65, '+5', False), label(40, 169, '−5', False),
        path('M61 59h8M61 163h8', 1.3),
        *(path(f'M{65+74*i} 107v8', 1.2) + label(65+74*i, 99 if i < 3 else 134, i, False)
          for i in range(1, 5)), curve(65, 111, 296, 52, lambda t: -cycle(t)))
    spring = svg(266, 237, path("M23 25H160M91 25V44L" +
        ' '.join(f'{x} {45+6*i}' for i, x in enumerate([77, 105]*9))
        + 'L91 154V174'), *(path(f'M{x} 25l10-10', 1.2) for x in range(23, 156, 12)),
        label(56, 103, 'k'), box(53, 174, 76, 42), label(91, 201, '0.1 kg', False),
        arrow(137, 63, 137, 135), label(199, 104, '<tspan font-style="italic">g</tspan> = 10 m/s²', False, 18))
    data['WS-14:context:0'] = data['WS-15:context:0'] = spring
    data['WS-17:context:0'] = data['WS-18:context:0'] = svg(
        360, 213, wave, label(56, 22, 'x'), label(333, 118, 't'), label(296, 101, 'T'))
    for key, fn in zip('ABCD', [lambda t: cos(tau*t), lambda t: cos(tau*t)**2, lambda t: cycle(t)**2, cycle]):
        data[f'WS-17:{key}:0'] = svg(230, 194,
            arrow(15, 100, 204, 100, 1.5), arrow(32, 178, 32, 29, 1.5), label(32, 23, 'K'),
            label(217, 106, 't'), label(18, 119, 'O'), label(184, 121 if key in 'ABC' else 89, 'T'),
            path('M70 97v6M108 97v6M146 97v6M184 97v6', 1.2), curve(32, 100, 152, 53, fn))
    for key, fn in zip('ABCD', [lambda x: x*x, lambda x: x, lambda x: 1-x*x, lambda x: sin(math.pi*x)**2]):
        data[f'WS-18:{key}:0'] = svg(230, 194,
            arrow(14, 103, 202, 103, 1.5), arrow(107, 181, 107, 29, 1.5),
            label(107, 22, 'K'), label(217, 110, 'x'), label(121 if key == 'B' else 94, 124, 'O'),
            curve(31, 103, 152, 54, lambda t: fn(2*t-1)))
    data['WS-21:context:0'] = svg(482, 147,
        path('M22 16V94H460M22 67H50' + ''.join('c0-26 13-26 13 0s-6 26-6 0' for _ in range(23)) + 'H253'),
        box(253, 40, 54, 54), path('M186 94v11M280 94v11M374 94v11', 1.3),
        label(186, 130, 'x = −A'), label(280, 130, 'x = <tspan font-style="normal">0</tspan>'), label(374, 130, 'x = A'))
    return data


def build():
    return {**torque(), **oscillations()}
