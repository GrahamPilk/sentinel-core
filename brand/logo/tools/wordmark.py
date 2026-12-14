# Turns "Sentinel" in Inter SemiBold into one SVG path for the lockups, with a dotless i
# so the dot can be drawn (and coloured) separately.
# Usage: python3 brand/logo/tools/wordmark.py brand/logo/tools/wordmark.json
# Needs fonttools and Inter SemiBold (set INTER_SEMIBOLD to the .otf path).
import json, os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.boundsPen import BoundsPen

font = TTFont(os.environ.get("INTER_SEMIBOLD", "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"))
glyphs = font.getGlyphSet(); cmap = font.getBestCmap(); hmtx = font["hmtx"]
upm = font["head"].unitsPerEm; cap = font["OS/2"].sCapHeight
scale = 100 / cap           # cap height = 100 units, baseline at y = 0, y grows downwards
track = -0.02 * upm          # -0.02 em, as in the old wordmark
fmt = lambda v: ("%.2f" % v).rstrip("0").rstrip(".")

def bounds(draw):
    pen = BoundsPen(glyphs); draw(pen); return pen.bounds

x = 0; parts = []; dot = None
for ch in "Sentınel":
    g = cmap[ord(ch)]
    pen = SVGPathPen(glyphs, ntos=fmt)
    glyphs[g].draw(TransformPen(pen, (scale, 0, 0, -scale, x * scale, 0)))
    parts.append(pen.getCommands())
    if ch == "ı":
        # centre the dot where Inter puts the dot of a normal i
        rec = RecordingPen(); glyphs[cmap[ord("i")]].draw(rec)
        contours, cur = [], []
        for op, args in rec.value:
            cur.append((op, args))
            if op in ("closePath", "endPath"): contours.append(cur); cur = []
        def contour_bounds(c):
            pen = BoundsPen(glyphs)
            for op, args in c: getattr(pen, op)(*args)
            return pen.bounds
        top = max((contour_bounds(c) for c in contours), key=lambda b: b[3])
        stem = bounds(glyphs[g].draw)
        dot = {"cx": round((x + (stem[0] + stem[2]) / 2) * scale, 2),
               "cy": round(-(top[1] + top[3]) / 2 * scale, 2),
               "r": round((top[2] - top[0]) / 2 * scale * 1.04, 2)}
    x += hmtx[g][0] + track

out = {"font": "Inter SemiBold", "d": " ".join(parts), "adv": round((x - track) * scale, 2), "dot": dot}
json.dump(out, open(sys.argv[1], "w"), separators=(",", ":"))
print(sys.argv[1], out["adv"], out["dot"])
