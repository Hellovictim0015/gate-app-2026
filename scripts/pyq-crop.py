"""Crops PYQ figures out of a question-paper PDF as PNGs, with the light-grey "GATE" watermark left out.

  python -I scripts/pyq-crop.py <pdf> <outdir>   (crop specs as JSON on stdin)

stdin is a JSON object {name: [page, x0, y0, x1, y1]} in PDF points (1-based page); a name may instead map
to a list of such rectangles, which are stacked top to bottom (a question that runs over a page break). Each crop is
written to <outdir>/<name>.png. Called by scripts/pyq.ts; needs PyMuPDF (pip install pymupdf).
"""
import json
import os
import re
import sys

import pymupdf

ZOOM = 2  # 144 dpi: sharp on phones, still only a few KB per figure


# The watermark lives in the page's artifact blocks (BDC … EMC) next to the header logo: a light-grey
# "GATE 2024" fill, or an image (GATE 2025). Dropping grey-filled blocks and every image an artifact
# draws keeps the figures intact; the header and footer are never inside a crop anyway.
ARTIFACT = re.compile(rb"/Artifact\s*<<[^>]*>>\s*BDC((?:(?!BDC|EMC).)*?)EMC", re.S)


def clean_artifact(m):
    body = m.group(1)
    if re.search(rb"(^|\s)0\.7[0-9]* g\s", body):
        return b""
    return m.group(0).replace(m.group(1), re.sub(rb"/[^\s/]+\s+Do\b", b"", body))


def strip_watermark(doc, page):
    for xref in page.get_contents():
        stream = doc.xref_stream(xref)
        cleaned = ARTIFACT.sub(clean_artifact, stream)
        if cleaned != stream:
            doc.update_stream(xref, cleaned)


def main():
    pdf, outdir = sys.argv[1], sys.argv[2]
    specs = json.load(sys.stdin)
    os.makedirs(outdir, exist_ok=True)
    doc = pymupdf.open(pdf)
    rects = {name: (spec if isinstance(spec[0], list) else [spec]) for name, spec in specs.items()}
    for page in {r[0] for rs in rects.values() for r in rs}:
        strip_watermark(doc, doc[page - 1])
    for name, rs in rects.items():
        pixes = [
            doc[page - 1].get_pixmap(matrix=pymupdf.Matrix(ZOOM, ZOOM), clip=pymupdf.Rect(x0, y0, x1, y1), alpha=False)
            for page, x0, y0, x1, y1 in rs
        ]
        if len(pixes) == 1:
            pixes[0].save(os.path.join(outdir, f"{name}.png"))
            continue
        from PIL import Image

        imgs = [Image.frombytes("RGB", (p.width, p.height), p.samples) for p in pixes]
        out = Image.new("RGB", (max(i.width for i in imgs), sum(i.height for i in imgs)), "white")
        y = 0
        for i in imgs:
            out.paste(i, (0, y))
            y += i.height
        out.save(os.path.join(outdir, f"{name}.png"))
    print(len(specs))


if __name__ == "__main__":
    main()
