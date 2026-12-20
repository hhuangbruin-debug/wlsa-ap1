"""Monochrome stimuli and visual answer choices for the semester final."""
from .figures_kinematics import Drawing


def cart(d, x, y, width, label):
    """Draw a cart centered at x with the bottom of its wheels at y."""
    left = x - width/2
    d.path(f"M{left} {y-52}h{width}v37h-{width}Z", 1.8, fill="#eee")
    d.text(x, y-27, label, 21)
    for wheel in (left+14, left+width-14):
        d.circle(wheel, y-8, 8, "white", 1.8)
        d.circle(wheel, y-8, 2)


def axis(d, x, y, right, top, horizontal, vertical):
    d.arrow(x, y+6, x, top)
    d.arrow(x-6, y, right, y)
    d.text(x-9, y+20, "0")
    d.text(x, top-10, vertical, 19)
    d.text(right+13, y+6, horizontal, 19)


def mcq_drawings():
    d = Drawing(480, 160)
    d.line(20, 131, 460, 131, 2)
    cart(d, 90, 131, 74, "$m$")
    cart(d, 390, 131, 102, "3$m$")
    d.arrow(90, 57, 234, 57, 2.3, 12)
    d.arrow(390, 57, 342, 57, 2.3, 12)
    d.text(162, 40, "3$v$", 21)
    d.text(366, 40, "$v$", 21)
    yield "bumpers", d, "The cart of mass m travels right at 3v. The cart of mass 3m travels left at v."

    d = Drawing(492, 224)
    for label, left, step in (("Ball X", 43, 22), ("Ball Y", 262, 44)):
        d.text(left+2*step, 29, label, 19)
        d.line(left-17, 53, left+4*step+17, 53, 1, dash="4 5")
        for i in range(5):
            d.circle(left+step*i, 53+9*i*i, 5.1)
    yield "strobe", d, "Five positions for each ball. The successive vertical drops are the same for both balls. Y travels twice as far horizontally in each interval."

    d = Drawing(480, 266)
    for i, (y, left, right) in enumerate(((62, 182, 414), (190, 124, 356)), 1):
        d.text(240, y-36, f"Configuration {i}", 18)
        d.path(f"M41 {y-3}h398v6H41Z", 1.6, fill="#eee")
        for x in (left, right):
            d.circle(x, y, 12, "#eee", 1.8)
            d.line(x, y+15, x, y+49, 1)
        d.circle(240, y, 6, "white")
        d.circle(240, y, 1.5)
        d.line(240, y+8, 240, y+49, 1)
        for a, b, label in ((left, 240, "$r$" if i==1 else "2$r$"),
                            (240, right, "3$r$" if i==1 else "2$r$")):
            mid=(a+b)/2
            d.arrow(mid-13, y+37, a, y+37, 1, 6)
            d.arrow(mid+13, y+37, b, y+37, 1, 6)
            d.text(mid, y+43, label)
    yield "beads", d, "Distances to the left and right of the axle are r and 3r in configuration 1 and 2r and 2r in configuration 2."

    d = Drawing(402, 278)
    axis(d, 55, 239, 360, 37, "$t$", "Height")
    for y in (190, 141, 92, 43):
        d.line(51, y, 59, y)
        d.line(60, y, 323, y, 1, dash="3 5", color="#999")
    for x in (122, 189, 256, 323):
        d.line(x, 235, x, 243)
        d.line(x, 43, x, 235, 1, dash="3 5", color="#999")
    d.line(55,190,323,92,2.6)
    d.line(55,239,323,43,2.6)
    d.text(337, 98, "X", 19)
    d.text(337, 49, "Y", 19)
    yield "lifts", d, "Height versus time on a uniform grid. X rises from one to three divisions and Y from zero to four divisions during the same time."

    d = Drawing(410, 268)
    axis(d, 64, 217, 361, 43, "", "$F$ (N)")
    d.text(374, 248, "$t$ (s)")
    d.path("M64 61H150V217", 1.1, dash="5 4")
    d.text(49, 67, "10", anchor="end")
    for x, t in ((150, "0.10"), (322, "0.30")):
        d.line(x, 214, x, 221)
        d.text(x, 245, t)
    d.path("M64 217L150 61L322 217", 2.8)
    yield "bumper-pulse", d, "Force magnitude versus time. A triangle begins at zero, peaks at 10 N at 0.10 s, and returns to zero at 0.30 s."

    d = Drawing(406, 276)
    axis(d, 64, 157, 362, 42, "$t$", "Torque")
    d.line(64, 162, 64, 248)
    d.text(50, 67, "2$T$", anchor="end")
    d.text(50, 211, "−$T$", anchor="end")
    d.path("M64 205H324V157 M194 61V205", 1, dash="4 5")
    d.path("M64 61H194 M194 205H324", 3)
    d.text(181, 180, "$t$₀")
    d.text(324, 143, "2$t$₀")
    yield "torque-time", d, "Net torque is positive 2T from zero to t₀ and negative T from t₀ to 2t₀."

    for name, path, alt in [
        ("step", "M29 30H102 M102 110H175", "A positive constant followed by a negative constant."),
        ("flat", "M29 89L102 27H175", "A straight rise from zero followed by a positive constant."),
        ("zero", "M29 89L102 27L175 89", "A straight rise from zero then a straight fall back to zero."),
        ("peak", "M29 89L102 27L175 58", "A straight rise from zero then a straight fall to half the peak value."),
    ]:
        d = Drawing(221, 140)
        d.arrow(29, 118, 29, 7, 1.5, 8)
        d.arrow(21, 89, 201, 89, 1.5, 8)
        d.text(13, 23, "$ω$", 23)
        d.text(210, 96, "$t$")
        d.text(14, 107, "0", 16)
        for x, label in ((102, "$t$₀"), (175, "2$t$₀")):
            d.line(x, 17, x, 111, 1, dash="3 4", color="#888")
            d.text(x, 130, label, 16)
        d.path(path, 2.7)
        yield "omega-"+name, d, "Angular velocity versus time. "+alt

    d = Drawing(458, 228)
    for x, label, dx, dy in ((49, "Before", 4, 0), (281, "After", 2, -1)):
        d.text(x+64, 28, label, 19)
        for j in range(7):
            d.line(x-32+j*32,48,x-32+j*32,208,.9,color="#aaa")
        for j in range(6):
            d.line(x-32,48+j*32,x+160,48+j*32,.9,color="#aaa")
        d.circle(x,144)
        d.arrow(x,144,x+dx*32,144+dy*32,2.7,13)
    yield "pucks", d, "Momentum of X. Before, four squares right. After, two squares right and one square up."
    for name, dx, dy, alt in [
        ("up", 2, -1, "Two squares right and one up."),
        ("down", 2, 1, "Two squares right and one down."),
        ("reversed", -2, -1, "Two squares left and one up."),
        ("sum", 6, -1, "Six squares right and one up."),
    ]:
        d = Drawing(212, 112)
        for j in range(9):
            d.line(10+j*24,8,10+j*24,104,.9,color="#999")
        for j in range(5):
            d.line(10,8+j*24,202,8+j*24,.9,color="#999")
        x=154 if dx<0 else 34
        d.circle(x,56)
        d.arrow(x,56,x+dx*24,56+dy*24,2.6,11)
        yield "vector-"+name, d, alt


    d = Drawing(500, 180)
    d.path("M34 69H466V85H34Z", 1.8, fill="#eee")
    for x, label in ((34,"A"),(358,"B")):
        d.path(f"M{x} 85l-15 30h30Z",1.6)
        d.line(x-21,115,x+21,115)
        d.text(x,139,label,19)
    for x in (34,358,466):
        d.line(x,24,x,68,1)
    for a,b,text in ((34,358,"3.0 m"),(358,466,"1.0 m")):
        c=(a+b)/2
        d.text(c,42,text)
        d.arrow(c-26,36,a,36,1,7)
        d.arrow(c+26,36,b,36,1,7)
    d.text(250,159,"Side view")
    yield "plank", d, "Support A is at the left end. Support B is 3.0 m to the right of A and 1.0 m from the right end."

    d = Drawing(480, 283)
    for i, x in enumerate((87, 322),1):
        d.text(x+25,25,f"Trial {i}",19)
        d.circle(x,106,57,"#eee",2)
        d.circle(x,106,7,"white",1.6)
        d.circle(x,106,2)
        if i==1:
            d.line(x+57,106,x+57,178,2)
            d.arrow(x+57,178,x+57,257,2.4,12)
            d.text(x+77,231,"$F$",21)
        else:
            d.line(x+57,106,x+57,195,2)
            d.path(f"M{x+30} 195h54v42h-54Z",1.8,fill="#eee")
            d.text(x+57,262,"Weight $F$",18)
    yield "spools", d, "Trial 1 shows a downward force F on a string tangent to the right edge. Trial 2 shows a hanging object of weight F on an identical string."

    d = Drawing(458, 272)
    axis(d,103,211,422,40,"","Angular acceleration")
    d.text(293,255,"Applied torque",19)
    d.line(177,211,313,45,2.6)
    d.line(177,211,399,122,2.6)
    d.text(328,46,"X",20)
    d.text(414,121,"Y",20)
    d.circle(177,211,3.6)
    yield "axles", d, "Both straight lines have the same positive applied-torque intercept. The line for X is steeper than the line for Y."
