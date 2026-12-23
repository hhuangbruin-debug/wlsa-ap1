"""Compile the separate semester exam with the practice text and drawing tools."""
import hashlib
import json
import re
import subprocess
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as ET

from .figure_type import typeset
from .final_mcq_figures import mcq_drawings
from .figures_graphs import plot, trace
from .figures_kinematics import Drawing
from .practice_text import blocks, inline_text, task_blocks
from .radicals import equations


def block(d, x, y, label):
    d.path(f"M{x-18} {y-17}h36v34h-36Z", 1.7, fill="white")
    d.text(x, y+6, label, 19)


def dimension(d, a, b, label, vertical=False):
    x, y = a
    u, v = b
    if vertical:
        d.arrow(x, y-16, x, v, 1, 7)
        d.arrow(x, y+16, x, 2*y-v, 1, 7)
        d.text(x, y+6, label)
    else:
        mid = (x+u)/2
        gap = 27 if len(label)>4 else 16
        d.arrow(mid-gap, y, x, y, 1, 7)
        d.arrow(mid+gap, y, u, y, 1, 7)
        d.text(mid, y+6, label)


def drawings(trials):
    # Append new drawings below so stored annotations retain their slice IDs.
    d = Drawing(448, 294)
    d.arrow(62, 272, 62, 33)
    d.arrow(46, 168, 389, 168)
    d.text(62, 22, "$F$ (N)", 19)
    d.text(417, 174, "$x$ (m)", 19)
    d.text(48, 190, 0)
    for n in (2, 4, 6):
        x = 62+50*n
        d.line(x, 164, x, 172)
        d.text(x, 153 if n!=2 else 190, n)
    for n in (-2, 3):
        y = 168-40*n
        d.line(58, y, 66, y)
        d.text(47, y+6, str(n).replace("-", "−"), anchor="end")
    d.path("M62 48H162V168 M62 248H362V168 M262 168V248", 1.1, dash="5 5")
    trace(d, [(62,168),(162,48),(262,168)])
    trace(d, [(262,248),(362,248)])
    yield "work", d, "Force (N) versus position (m). Straight lines connect (0, 0), (2, 3) and (4, 0). From 4 to 6 m the force is −2 N."

    d = Drawing(478, 244)
    d.path("M48 114H334V124H48Z", 1.6, fill="#eee")
    d.path("M48 119L35 143H61Z", 1.5, fill="white")
    d.circle(48,119,3)
    d.line(26,143,70,143)
    d.text(48,168,"Pivot")
    d.arrow(140,114,140,22,2.3,12)
    d.text(157,34,"$F$",21)
    d.arrow(324,119,403.674,165,2.3,12)
    d.text(420,175,"$F$",21)
    d.line(334,119,432,119,1.2,dash="5 4")
    d.path("M366 119A42 42 0 0 1 360.373 140",1.25)
    d.text(391,142,"30°")
    for x,y,y2 in [(48,95,113),(140,124,210),(324,124,210),(48,176,210)]:
        d.line(x,y,x,y2,1)
    d.line(48,95,48,78,1)
    dimension(d,(48,83),(140,83),"$L$")
    dimension(d,(48,204),(324,204),"3$L$")
    yield "beam", d, "Pivot at left. An upward force F acts at L. At 3L a force F points 30° below the rightward horizontal."

    d = plot("$U$ (J)", "$x$ (m)", 8, 8, [2,4,6,8],
             [(0,6),(2,4),(4,4),(6,8),(8,0)], [(2,4),(4,4),(6,8)])
    for x,y,label in [(1,5,"P"), (3,4,"Q"), (5,6,"R"), (7,4,"S")]:
        d.circle(76+39*x,240-22.5*y)
        d.text(76+39*x+(12 if label=="S" else 0),226-22.5*y,label,19)
    yield "potential", d, "Potential energy (J) versus position (m). Segments connect (0,6), (2,4), (4,4), (6,8), (8,0). P, Q, R and S are the successive midpoints."

    d = Drawing(520, 242)
    d.path("M29 66H134C199 66 180 177 255 177H495",2)
    block(d,113,49,"A")
    block(d,286,160,"B")
    d.line(29,177,237,177,1,dash="5 5")
    dimension(d,(58,121.5),(58,66),"1.8 m",True)
    for x in range(342,495,7):
        d.line(x,178,x-6,186,1)
    d.text(417,163,"Rough strip")
    for x in (340,495):
        d.line(x,188,x,218,1)
    dimension(d,(340,211),(495,211),"4.0 m")
    yield "ramp",d,"Block A starts 1.8 m above block B on a smooth track. The horizontal rough strip beyond B is 4.0 m long."

    d = Drawing(418,286)
    d.arrow(66,244,66,34)
    d.arrow(55,228,373,228)
    d.text(66,22,"$F$ (N)",19)
    d.text(390,254,"$t$ (s)",19)
    d.text(52,251,0)
    d.text(51,60,10,anchor="end")
    d.path("M66 54H206V228",1.1,dash="5 5")
    for x,value in [(206,"0.50"),(346,"1.0")]:
        d.line(x,225,x,233)
        d.text(x,255,value)
    trace(d,[(66,228),(206,54),(346,228)])
    yield "pulse",d,"Horizontal force on B (N) versus time (s). Straight segments join (0,0), (0.50,10) and (1.0,0)."

    d = Drawing(500,264)
    d.path("M25 25V84H217V216M25 216H479",2)
    d.path("M25 67h11l5-11 10 22 10-22 10 22 10-22 10 22 5-11h12",1.6)
    block(d,126,67,"$m$")
    d.arrow(155,54,206,54,1.8)
    d.path("M217 67Q335 67 453 199",1.7,dash="5 5")
    d.path("M453 199V216",1,dash="3 3")
    d.circle(453,216,2.4)
    dimension(d,(189,150),(189,84),"$h$",True)
    for x in (217,453):
        d.line(x,222,x,252,1)
    dimension(d,(217,242),(453,242),"$D$")
    yield "launch",d,"A compressed spring launches a block to the right from a table of height h. Range D is measured from below the edge to first impact."

    # The two vertical tangents of the support rope straddle the movable axle.
    d = Drawing(416,374)
    d.circle(194,93,78,"#eee",1.8)
    d.circle(194,93,40,"white",1.8)
    d.arrow(194,93,138.85,37.85,1.25,8)
    d.text(139,84,"$R$",20)
    d.arrow(194,93,234,93,1.25,8)
    d.text(214,84,"$r$",20)
    d.circle(194,93,3.5)
    d.circle(175,240,59,"white",1.6)
    d.path("M116 93V240A59 59 0 0 0 234 240V93",2.5)
    d.line(175,240,175,330,1.9)
    d.circle(175,240,3.5)
    block(d,175,347,"$m$")
    d.line(272,93,272,248,2.4)
    d.arrow(294,181,294,244,2,11)
    d.text(312,217,"$v$",21)
    d.text(304,141,"Pull cord",18,anchor="start")
    d.line(276,135,297,135,1)
    d.text(52,149,"Rope",18)
    d.line(79,143,112,143,1)
    d.text(148,234,"$P$",18)
    yield "hoist",d,"The left side of the support rope meets the left edge of the larger drum. The right side meets the right edge of the smaller drum. A load of mass m hangs from the axle of pulley P. A separate cord is pulled downward at speed v at the right edge of the larger drum."

    d = Drawing(396,332)
    d.circle(198,112,92,"#eee",1.8)
    d.circle(198,112,46,"white",1.8)
    d.line(106,112,106,264,1.8)
    d.line(244,112,244,264,1.8)
    d.arrow(198,112,106,112,1.25,8)
    d.arrow(198,112,244,112,1.25,8)
    d.text(130,101,"$xR$",20)
    d.text(220,101,"$R$",20)
    d.circle(198,112,4)
    block(d,106,281,"A")
    block(d,244,281,"B")
    d.arrow(63,250,63,308,2,11)
    d.arrow(287,308,287,250,2,11)
    yield "drums",d,"Front view. Block A hangs at the left tangent of the larger drum, radius xR. Block B hangs at the right tangent of the smaller drum, radius R. The axle is shared."


    # The spring compression and the ball's rise have different reference levels.
    d = Drawing(466,302)
    for x,top in ((92,110),(284,180)):
        d.line(x-49,260,x+49,260,2)
        for i in range(-40,50,10):
            d.line(x+i,261,x+i-6,269,1)
        d.line(x-22,top,x+22,top,2)
        ys = [top+8+(244-top)*n/12 for n in range(13)]
        d.line(x,top,x,ys[0])
        line = f"M{x} {ys[0]} "
        for j,y in enumerate(ys[1:-1]):
            line += f"L{x+(16 if j%2==0 else -16)} {y} "
        d.path(line+f"L{x} {ys[-1]}V260",1.7)
    d.text(92,291,"Uncompressed",17)
    d.text(284,291,"At release",17)
    d.circle(284,158,22,"#eee",1.7)
    d.circle(284,34,22,"white",1.7)
    for y in (34,158):
        d.circle(284,y,2)
        d.line(309,y,397,y,1,dash="5 4")
    d.text(245,40,"Highest point",17,anchor="end")
    d.line(284,62,284,131,1,dash="4 4")
    d.line(117,110,217,110,1,dash="5 4")
    d.line(177,180,259,180,1,dash="5 4")
    dimension(d,(190,145),(190,110),"$x$",True)
    dimension(d,(383,96),(383,34),"$H$",True)
    yield "vertical",d,"The spring is compressed by x measured from its unloaded length. H is the vertical distance between the centers of the ball at release and at its highest point."

    d = Drawing(454, 185)
    d.path("M22 45V144H419V176",2)
    d.path("M22 113h14l6-13 12 26 12-26 12 26 12-26 12 26 6-13h16",1.6)
    d.path("M124 82h98v62h-98Z",1.8,fill="#eee")
    d.text(173,120,"$M$",20)
    for x in (124,158,192):
        d.path(f"M{x} 52h30v30h-30Z",1.5,fill="white")
        d.subscript(x+15,72,"m",0,16)
    d.text(173,35,"$N$ = 3",18)
    d.arrow(242,113,314,113,2,10)
    d.text(361,134,"Table",17)
    yield "loaded",d,"The block of mass M carries three identical added masses. The compressed spring launches the block horizontally."

    for solved in (False, True):
        d = Drawing(508,355)
        for i in range(26):
            x = 90+16*i
            d.line(x,16,x,296,1.2 if i%5==0 else .7,dash="" if i%5==0 else "3 3",color="#555")
            if solved and i%5==0:
                d.text(x,318,i//5,17)
        for j in range(36):
            y = 296-8*j
            d.line(90,y,490,y,1.2 if j%5==0 else .7,dash="" if j%5==0 else "3 3",color="#555")
            if j%5==0:
                d.text(82,y+5,f"{j/10:.1f}",16,anchor="end")
        d.path("M90 16V296H490",1.6)
        d.text(20,129,"1",18)
        d.line(6,135,34,135,1)
        d.text(20,154,"$D$²",18)
        d.text(17,179,"(m",15)
        d.text(32,173,"−2",11)
        d.text(42,179,")",15)
        if solved:
            d.text(290,342,"$N$",18)
            d.line(90,296-80*.98,482,296-80*(.98+.51*4.9),2.2)
            for n,dist in trials:
                d.circle(90+80*n,296-80/dist**2,3.8)
            yield "fit",d,"Reciprocal range squared versus number of added masses. The fitted line rises from 0.98 at zero to 3.02 at four."
        else:
            yield "grid",d,"Blank grid. The vertical axis is reciprocal range squared in inverse square meters, from 0 to 3.5 in increments of 0.5. The horizontal axis has five major intervals."

    yield from mcq_drawings()


def compile_paper(destination):
    paper = json.loads(Path("materials/v3/final-paper.json").read_text())
    mcq,frq = paper["mcq"],paper["frq"]
    previous = paper["previousMCQ"] = json.loads(Path("materials/v3/final-mcq-v4.json").read_text())
    # Preserve answers from the briefly available horizontal-launch version.
    horizontal = paper["horizontalLab"]
    horizontal["parts"] += [dict(frq[2]["parts"][2],setup=horizontal.pop("setup")),frq[2]["parts"][3].copy()]
    written = frq+[paper["previousLab"], horizontal, paper["previousRotation"], paper["previousHoist"]]
    assert Counter(q["unit"] for q in mcq)=={1:1,2:1,3:6,4:6,5:6}
    assert Counter(q["key"] for q in mcq)==dict.fromkeys("ABCD",5)
    assert all(len(q["options"])==len(set(q["options"]))==4 and q["solution"] for q in mcq)
    assert len(previous)==len(mcq)==20
    assert sum(bool(q["figure"]) for q in mcq)==13
    assert all(sum(len(p["points"]) for p in q["parts"])==15 for q in written)
    figures = {}
    trials = [(n,float(dist)) for n,dist in list(zip(*frq[2]["parts"][2]["table"]))[1:]]
    for name,d,alt in drawings(trials):
        assert name not in figures, f"Duplicate final exam figure: {name}"
        svg = ET.fromstring(d.svg())
        for el in svg.iter():
            for attr in ("fill","stroke"):
                color = el.get(attr, "none")
                assert color in ("white","none") or re.fullmatch(r"#([0-9a-f]{1,2})\1\1",color)
        payload = typeset(svg)
        filename = hashlib.sha256(payload).hexdigest()[:20]+".svg"
        (destination / filename).write_bytes(payload)
        figures[name] = dict(file=filename,alt=alt,slice=1001+len(figures),width=int(svg.get("width")),height=int(svg.get("height")))

    # Use the same MathML, radical, task and table renderers as workbook questions.
    def math_keys(item):
        if isinstance(item, str):
            yield from re.findall(r"\$(.+?)\$", item)
        elif isinstance(item, (list, dict)):
            for child in (item.values() if isinstance(item, dict) else item):
                yield from math_keys(child)

    keys = sorted(set(math_keys(paper)))
    eq = equations(json.loads(subprocess.check_output(["node","tools/practice_math.cjs"],input=json.dumps(keys),text=True)))
    for i,q in enumerate(mcq+previous):
        q["id"] = f"FINAL-{i%20+1}"
        context = [figures[q["figure"]]] if q["figure"] else []
        ask = q["ask"]
        if "setup" in q:
            context.extend(blocks(q.pop("setup").splitlines(),eq,None))
        elif context:
            setup,ask = ask.rsplit(". ",1)
            context.extend(blocks([setup+"."],eq,None))
        choices = {letter:([figures[option]] if q.get("visualChoices") else blocks([option],eq,None))
                   for letter,option in zip("ABCD",q.pop("options"))}
        q["reading"] = dict(context=context,stem=blocks([ask],eq,None),choices=choices)
        q["choices"] = "ABCD"
        q["kind"] = "MCQ"
        q["solution"] = inline_text(q["solution"],eq)

    for i,q in enumerate(written,21):
        q["id"] = "FINAL-24" if q is paper["previousHoist"] else f"FINAL-{i}"
        context = [figures[q["figure"]]]
        row = q["reading"] = dict(context=context)
        context[0] = dict(context[0],caption="Figure 1")
        continuous = any("setup" in part for part in q["parts"])
        text = blocks(q["stem"].splitlines(),eq,None)
        row["stem"] = []
        if continuous:
            # Empty context selects the practice reader's single-column layout.
            row["stem"].extend(text)
            row["stem"].append(context.pop())
        else:
            context.extend(text)
        if "prompt" in q:
            row["stem"] = task_blocks([("",[q["prompt"]])],eq,None)
        for j,part in enumerate(q["parts"]):
            letter = "abcde"[j]
            lines = part.get("ask","").splitlines()
            table = ["|"+"|".join(map(str,r))+"|" for r in zip(*part.get("table",[]))]
            if "setup" in part:
                stem = row["stem"]
                stem.append('<hr class="fe-experiment">')
                stem.extend(blocks(part["setup"][:1],eq,None))
                stem.append(dict(figures["loaded"],caption="Figure 2"))
                stem.extend(blocks(part["setup"][1:],eq,None))
                stem.append('<div class="pt-caption">Table 1</div>')
                stem.extend(blocks(table+part["analysis"],eq,None))
                lines.extend(part["tasks"])
                lines.insert(-1,"[[0,0,0,0,0|grid]]")
                row["exampleGraph"] = [figures["fit"]]
            else:
                lines.extend(table)
            if lines:
                def diagram(result,figure):
                    result.append(dict(figures[figure],caption="Figure 3"))
                row["stem"].extend(task_blocks([(letter,lines)],eq,diagram))
            for field in ("solution","note"):
                if field in part:
                    part[field] = inline_text(part[field],eq)
            part["points"] = [inline_text(c,eq) for c in part["points"]]
    return paper
