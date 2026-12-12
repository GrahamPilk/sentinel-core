# Builds the Sentinel logo SVGs. Usage: python3 brand/logo/tools/build.py brand/logo
# Needs fonttools and Inter SemiBold (set INTER_SEMIBOLD to the .otf path).
import os,sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
BG="#0a0a0b"; FG="#ececee"; NYX="#f71c68"
def inner(fg):
    return (f'<polygon points="7,32 22,19 42,19 57,32 42,45 22,45" fill="none" stroke="{fg}" stroke-width="4" stroke-linejoin="miter" stroke-miterlimit="4"/>'
            f'<polygon points="32,24.5 39.5,32 32,39.5 24.5,32" fill="{NYX}"/>')
def svg(vb,body,w=None,h=None,title="Sentinel"):
    wh=f' width="{w}" height="{h}"' if w else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{wh} role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
def scaled(fg,s):
    o=32-32*s; return f'<g transform="translate({o:g} {o:g}) scale({s:g})">{inner(fg)}</g>'
files={}
files["sentinel-mark.svg"]=svg("0 0 64 64",inner(FG))
files["sentinel-mark-dark.svg"]=svg("0 0 64 64",inner(BG))
files["sentinel-app-icon.svg"]=svg("0 0 64 64",f'<rect width="64" height="64" fill="{BG}"/>'+scaled(FG,0.68))
files["favicon.svg"]=svg("0 0 64 64",f'<rect width="64" height="64" rx="14" fill="{BG}"/>'+scaled(FG,0.8))
# wordmark: text to paths
f=TTFont(os.environ.get("INTER_SEMIBOLD","/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"))
gs=f.getGlyphSet(); cmap=f.getBestCmap(); upm=f["head"].unitsPerEm; cap=f["OS/2"].sCapHeight
hmtx=f["hmtx"]
def word(text,fg,x0,baseline,size,track=-0.02):
    sc=size/upm; x=x0; parts=[]
    for ch in text:
        g=cmap[ord(ch)]; pen=SVGPathPen(gs)
        tp=TransformPen(pen,(sc,0,0,-sc,x,baseline)); gs[g].draw(tp)
        parts.append(pen.getCommands()); x+=hmtx[g][0]*sc+track*size
    return f'<path fill="{fg}" d="{" ".join(parts)}"/>', x-track*size
# mark occupies x 4..60, y 16..48 in 64 grid (miter tips included). Place mark scaled so its height=32 units at y0=0.
def wordmark(fg):
    markh=32; s=markh/32  # 1:1
    body=f'<g transform="translate(-4 -16)">{inner(fg)}</g>'   # mark box 0..56 x 0..32
    size=32*0.78/(cap/upm)*1.0  # cap height = 78% of mark height
    capH=cap/upm*size; baseline=16+capH/2
    p,end=word("Sentinel",fg,56+14,baseline,size)
    return svg(f"0 0 {end:.2f} 32",body+p)
files["sentinel-wordmark.svg"]=wordmark(FG)
files["sentinel-wordmark-dark.svg"]=wordmark(BG)
for n,c in files.items(): open(os.path.join(OUT,n),"w").write(c)
print("\n".join(files))
