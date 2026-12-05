#!/usr/bin/env python3
"""Hilfsfunktionen für die Druckdaten (aufgerufen von build.mjs).

  pdf_tools.py gray EIN.pdf AUS.pdf
      Schreibt neutrale RGB-Farben (R = G = B) als Graustufen. Ghostscript wandelt
      Graustufen in reines Schwarz (nur K) um, RGB-Schwarz dagegen in Vierfarb-Schwarz.
  pdf_tools.py boxes DATEI.pdf BREITE HOEHE BESCHNITT
      Schneidet jede Seite oben links auf das Datenformat zu und setzt TrimBox und BleedBox (mm).
  pdf_tools.py pdfxdef PROFIL.icc AUS.ps TITEL
      Erzeugt die Vorspanndatei für PDF/X-3 mit dem angegebenen Ausgabeprofil.
"""
import re
import sys

from pypdf import PdfReader, PdfWriter
from pypdf.generic import DecodedStreamObject, NameObject, RectangleObject

NUM = rb"(\d*\.?\d+)"
RGB = re.compile(rb"(?<![\w.])" + NUM + rb"\s+" + NUM + rb"\s+" + NUM + rb"\s+(rg|RG)(?![\w])")


def _gray(data: bytes) -> bytes:
    def repl(m):
        r, g, b, op = m.groups()
        if float(r) == float(g) == float(b):
            return r + (b" g" if op == b"rg" else b" G")
        return m.group(0)

    return RGB.sub(repl, data)


def gray(src, dst):
    reader = PdfReader(src)
    writer = PdfWriter()
    seen = set()

    def forms(resources):
        xobjects = resources.get("/XObject") if resources else None
        if not xobjects:
            return
        for ref in xobjects.get_object().values():
            obj = ref.get_object()
            if id(obj) in seen or obj.get("/Subtype") != "/Form":
                continue
            seen.add(id(obj))
            obj.set_data(_gray(obj.get_data()))
            forms(obj.get("/Resources"))

    for page in reader.pages:
        page = writer.add_page(page)
        contents = page.get_contents()
        if contents is not None:
            stream = DecodedStreamObject()
            stream.set_data(_gray(contents.get_data()))
            page[NameObject("/Contents")] = writer._add_object(stream.flate_encode())
        forms(page.get("/Resources"))
    with open(dst, "wb") as out:
        writer.write(out)


def boxes(path, w, h, b):
    pt = lambda mm: mm * 72 / 25.4
    # clone_from behält Dokumenteinträge wie Metadaten und die Ausgabebedingung (PDF/X).
    writer = PdfWriter(clone_from=path)
    for p in writer.pages:
        top, left = float(p.mediabox.top), float(p.mediabox.left)
        W, H = pt(w + 2 * b), pt(h + 2 * b)
        p.mediabox = RectangleObject([left, top - H, left + W, top])
        p.cropbox = p.mediabox
        p.bleedbox = p.mediabox
        p.trimbox = RectangleObject([left + pt(b), top - H + pt(b), left + W - pt(b), top - pt(b)])
    with open(path, "wb") as out:
        writer.write(out)


def pdfxdef(icc, dst, title):
    ps = lambda s: s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
    name = icc.replace("\\", "/").split("/")[-1]
    with open(dst, "w", encoding="latin-1", errors="replace") as out:
        out.write(f"""%!
[ /GTS_PDFXVersion (PDF/X-3:2002) /Title ({ps(title)}) /Trapped /False /DOCINFO pdfmark
[/_objdef {{icc_PDFX}} /type /stream /OBJ pdfmark
[{{icc_PDFX}} << /N 4 >> /PUT pdfmark
[{{icc_PDFX}} ({ps(icc)}) (r) file /PUT pdfmark
[/_objdef {{OutputIntent_PDFX}} /type /dict /OBJ pdfmark
[{{OutputIntent_PDFX}} <<
  /Type /OutputIntent /S /GTS_PDFX
  /OutputCondition ({ps(name)})
  /OutputConditionIdentifier (Custom)
  /Info ({ps(name)})
  /RegistryName (http://www.color.org)
  /DestOutputProfile {{icc_PDFX}}
>> /PUT pdfmark
[{{Catalog}} << /OutputIntents [ {{OutputIntent_PDFX}} ] >> /PUT pdfmark
""")


if __name__ == "__main__":
    cmd, *a = sys.argv[1:]
    if cmd == "gray":
        gray(a[0], a[1])
    elif cmd == "boxes":
        boxes(a[0], *map(float, a[1:4]))
    elif cmd == "pdfxdef":
        pdfxdef(a[0], a[1], a[2])
    else:
        sys.exit(__doc__)
