"""Original practice diagrams. Graph vertices use the units printed on the axes."""
from xml.etree import ElementTree as ET
from .figures_kinematics import Drawing
from .figure_type import typeset


def graph(ytitle, xtitle, points, labels=()):
    d = Drawing(460, 300)
    xmax = max(x for x, y in points)
    ymax = max(y for x, y in points)
    ymin = min(y for x, y in points)
    def pt(x, y):
        return 70 + 312*x/xmax, 59 + 180*(ymax-y)/(ymax-ymin)
    zero = pt(0, 0)[1]
    d.arrow(70, 254, 70, 38)
    d.arrow(58, zero, 420, zero)
    d.text(70, 24, ytitle, 19)
    d.text(423, zero+24, xtitle, 18)
    if not labels:
        d.text(57, zero+17, 0, anchor="end")
        for i in range(1, xmax+1):
            x, y = pt(i, 0)
            d.line(x, y-4, x, y+4)
            # Keep labels clear of descending segments below the axis.
            d.text(x, y-10 if ymin < 0 and i >= 4 else y+22, i)
        for i in range(ymin, ymax+1, 2):
            if not i:
                continue
            x, y = pt(0, i)
            d.line(x-4, y, x+4, y)
            d.text(x-10, y+6, str(i).replace("-", "−"), anchor="end")
        for x,y in points:
            if x and y:
                u,v = pt(x,y)
                d.line(u,v,u,zero,1.1,dash="5 5")
                d.line(70,v,u,v,1.1,dash="5 5")
    d.path('M'+' L'.join('%g %g'%pt(x,y) for x,y in points), 2.9)
    for char,x,y,dx,dy in labels:
        u,v=pt(x,y)
        d.circle(u,v,4)
        d.text(u+dx,v+dy,'$'+char+'$',20)
    return d


def beads():
    d=Drawing(438,164)
    d.path('M60 74 H378 V80 H60 Z',1.3,fill='#ddd')
    for x in [60,378]:
        d.circle(x,77,14,fill='#eee',w=1.7)
        d.text(x,47,'$m$',21)
    d.circle(166,77,7,fill='white')
    d.circle(166,77,2)
    d.text(166,52,'$O$',20)
    for x in (60,166,378):
        d.line(x,98,x,136,1)
    for a,b,t in [(60,166,'$R$'),(166,378,'2$R$')]:
        d.arrow((a+b)/2-19,119,a,119,1.2)
        d.arrow((a+b)/2+19,119,b,119,1.2)
        d.text((a+b)/2,125,t,20)
    return d


def pipe():
    d=Drawing(454,196)
    for s in (-1,1):
        a,b=98+68*s,98+34*s
        d.path(f'M24 {a} H162 C221 {a} 224 {b} 282 {b} H430',2.3)
    d.arrow(103,98,161,98,2.1,12)
    d.arrow(278,98,336,98,2.1,12)
    for x,r,label in [(60,68,'2$d$'),(392,34,'$d$')]:
        d.arrow(x,82,x,98-r,1.35,8)
        d.arrow(x,114,x,98+r,1.35,8)
        d.text(x,104,label,20)
    return d


def mass():
    d=Drawing(358,235)
    d.line(33,25,158,25,2)
    for x in range(38,156,10):
        d.line(x,25,x+7,17,1)
    d.line(87,25,87,170,1.15,dash='5 5')
    d.line(87,25,233,171,2)
    d.path('M87 74 A49 49 0 0 0 121.648 59.648',1.25)
    d.text(117,95,'45°',18)
    d.circle(233,171,15,fill='#eee',w=1.8)
    d.text(233,211,'$m$',21)
    d.arrow(248,171,326,171,2,12)
    d.text(293,157,'$F$',21)
    return d


def build():
    drawings = {
        'APB-04': graph('$F$ (N)', '$x$ (m)', [(0,0),(2,6),(4,0),(6,-4)]),
        'APB-10': beads(),
        'APB-13': graph('Torque (N m)', '$θ$ (rad)', [(0,4),(1,4),(3,0),(4,0)]),
        'PB-05': graph('$v$', '$t$', [(0,0),(2,4),(6,-4),(8,0)],
                       [('P',1,2,-17,-8),('Q',3,2,17,-8),('R',5,-2,-18,12),('S',7,-2,17,12)]),
        'BP-05': graph('$v$ (m/s)', '$t$ (s)', [(0,4),(2,4),(4,-4),(5,0),(6,0)]),
        'BP-06': pipe(),
        'BP-07': mass(),
    }
    return {key+':context:0':typeset(ET.fromstring(d.svg())).decode() for key,d in drawings.items()}
