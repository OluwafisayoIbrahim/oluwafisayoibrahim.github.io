"""Freeze diagram typography as vector paths; no browser font dependency.

Requires fontTools. Regenerate with the same Segoe UI font:
python scripts/outline-research-flow.py --font C:/Windows/Fonts/segoeui.ttf
The editable SVG is retained under src/content/diagrams/.
"""
import argparse
from pathlib import Path
import xml.etree.ElementTree as ET

from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

ROOT = Path(__file__).resolve().parents[1]
NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", NS)
parser = argparse.ArgumentParser()
parser.add_argument("--font", type=Path, required=True)
args = parser.parse_args()
font = TTFont(args.font)
glyphs = font.getGlyphSet()
cmap = font.getBestCmap()
units = font["head"].unitsPerEm
tree = ET.parse(ROOT / "src/content/diagrams/duplicate-retrieval-flow.svg")

for parent in list(tree.iter()):
    for index, element in enumerate(list(parent)):
        if element.tag != f"{{{NS}}}text":
            continue
        content = "".join(element.itertext())
        scale = float(element.get("font-size", "16")) / units
        names = [cmap.get(ord(char), ".notdef") for char in content]
        advance = sum(glyphs[name].width for name in names)
        x = float(element.get("x", "0"))
        y = float(element.get("y", "0"))
        if element.get("text-anchor") == "middle":
            x -= advance * scale / 2
        group = ET.Element(f"{{{NS}}}g", {
            "transform": f"translate({x:g} {y:g}) scale({scale:g} {-scale:g})",
            "fill": element.get("fill", "#414655"),
            "aria-hidden": "true",
        })
        offset = 0
        for name in names:
            pen = SVGPathPen(glyphs)
            glyphs[name].draw(pen)
            commands = pen.getCommands()
            if commands:
                ET.SubElement(group, f"{{{NS}}}path", {
                    "d": commands,
                    "transform": f"translate({offset:g} 0)",
                })
            offset += glyphs[name].width
        parent.remove(element)
        parent.insert(index, group)

output = ROOT / "public/images/research/duplicate-retrieval-flow.svg"
tree.write(output, encoding="utf-8", xml_declaration=False)
print("Generated font-independent research flow SVG.")
