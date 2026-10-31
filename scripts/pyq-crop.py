"""Crops PYQ figures out of a question-paper PDF as PNGs, with the light-grey "GATE" watermark left out.

  python -I scripts/pyq-crop.py <pdf> <outdir>   (crop specs as JSON on stdin)

stdin is a JSON object {name: [page, x0, y0, x1, y1]} in PDF points (1-based page). Each crop is
written to <outdir>/<name>.png. Called by scripts/pyq.ts; needs PyMuPDF (pip install pymupdf).
"""
import json
import os
import re
import sys

import pymupdf

ZOOM = 2  # 144 dpi: sharp on phones, still only a few KB per figure


# The "GATE" watermark is a light-grey fill inside an artifact block (BDC … EMC), together with the
# header logo. Dropping such blocks before rendering keeps every figure line intact; the header and
# footer are never inside a crop anyway.
WATERMARK = re.compile(rb"/Artifact\s*<<[^>]*>>\s*BDC((?:(?!BDC|EMC).)*?)EMC", re.S)


def is_watermark(body):
    return re.search(rb"(^|\s)0\.7[0-9]* g\s", body)


def strip_watermark(doc, page):
    for xref in page.get_contents():
        stream = doc.xref_stream(xref)
        cleaned = WATERMARK.sub(lambda m: b"" if is_watermark(m.group(1)) else m.group(0), stream)
        if cleaned != stream:
            doc.update_stream(xref, cleaned)


def main():
    pdf, outdir = sys.argv[1], sys.argv[2]
    specs = json.load(sys.stdin)
    os.makedirs(outdir, exist_ok=True)
    doc = pymupdf.open(pdf)
    for page in {spec[0] for spec in specs.values()}:
        strip_watermark(doc, doc[page - 1])
    for name, (page, x0, y0, x1, y1) in specs.items():
        pix = doc[page - 1].get_pixmap(matrix=pymupdf.Matrix(ZOOM, ZOOM), clip=pymupdf.Rect(x0, y0, x1, y1), alpha=False)
        pix.save(os.path.join(outdir, f"{name}.png"))
    print(len(specs))


if __name__ == "__main__":
    main()
