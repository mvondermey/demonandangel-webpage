#!/usr/bin/env python3.11
"""Druckvorlagen fuer die Google-Review-Karte am Empfangstresen.

Erzeugt A5- und A6-PDFs mit QR-Code auf den Google-Rezensionslink.
Aufruf:  python3.11 tools/review-qr/gen_review_qr.py
Ergebnis: tools/review-qr/druckvorlagen/review-karte-a5.pdf und -a6.pdf

Der QR-Link ist der offizielle Kurzlink aus dem Google-Business-Profil
(siehe src/lib/reviews.ts, GOOGLE_REVIEW_WRITE_URL).
"""
import base64
import io
import os
import subprocess
import sys

import segno

REVIEW_URL = "https://g.page/r/CaRdSy8DhxghEBM/review"
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(HERE, "druckvorlagen")
LOGO = os.path.join(REPO, "public", "images", "logo-removebg-preview.png")

INK = "#2e1065"       # dunkles Violett, druck- und scanfreundlich
ACCENT = "#7c3aed"


def qr_svg_data_uri(url: str) -> str:
    qr = segno.make(url, error="q")
    buf = io.BytesIO()
    # border=4 Module Ruhezone laut QR-Spezifikation - macht das Scannen
    # unabhaengig davon, wie eng die Karte spaeter beschnitten wird.
    qr.save(buf, kind="svg", scale=10, border=4, dark=INK, light=None)
    return "data:image/svg+xml;base64," + base64.b64encode(buf.getvalue()).decode()


def logo_data_uri() -> str:
    with open(LOGO, "rb") as fh:
        return "data:image/png;base64," + base64.b64encode(fh.read()).decode()


HTML = """<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<style>
  @page {{ size: {w}mm {h}mm; margin: 0; }}
  * {{ box-sizing: border-box; }}
  html, body {{ margin: 0; padding: 0; }}
  body {{
    width: {w}mm; height: {h}mm;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    color: {ink}; background: #ffffff;
    display: flex; flex-direction: column; align-items: center;
    justify-content: space-between;
    padding: {pad}mm {pad}mm {padb}mm;
    text-align: center;
  }}
  .frame {{
    position: absolute; inset: {inset}mm; border: 0.6mm solid {accent};
    border-radius: {radius}mm; opacity: .35;
  }}
  .logo {{ height: {logo}mm; object-fit: contain; }}
  h1 {{ font-size: {h1}pt; line-height: 1.15; margin: {gap}mm 0 0; font-weight: 700; letter-spacing: -0.01em; }}
  .sub {{ font-size: {sub}pt; line-height: 1.35; margin: {gap2}mm 0 0; color: #4b3a6b; }}
  .qr {{ width: {qr}mm; height: {qr}mm; margin: {gap}mm 0; }}
  .steps {{ font-size: {sub}pt; font-weight: 600; color: {accent}; letter-spacing: .04em; }}
  .foot {{ font-size: {foot}pt; color: #6b5b8a; line-height: 1.4; }}
  .foot b {{ color: {ink}; }}
</style></head>
<body>
  <div class="frame"></div>
  <img class="logo" src="{logo_src}" alt="">
  <div>
    <h1>Zufrieden mit Ihrem<br>Ergebnis?</h1>
    <p class="sub">Ihre Google-Bewertung hilft anderen,<br>uns zu finden – und uns sehr.</p>
  </div>
  <img class="qr" src="{qr_src}" alt="QR-Code zur Google-Bewertung">
  <div class="steps">SCANNEN &middot; STERNE &middot; FERTIG</div>
  <div class="foot">
    Dauert 30 Sekunden. Vielen Dank!<br>
    <b>Demon (and) Angel</b> &middot; Europa-Allee 41-43 &middot; Frankfurt
  </div>
</body></html>
"""

SIZES = {
    "a5": dict(w=148, h=210, pad=14, padb=12, inset=7, radius=4, logo=20,
               h1=25, sub=11.5, qr=62, foot=8.5, gap=5, gap2=3),
    "a6": dict(w=105, h=148, pad=10, padb=9, inset=5, radius=3, logo=14,
               h1=17, sub=8.5, qr=45, foot=6.5, gap=3.5, gap2=2),
}


def main() -> int:
    os.makedirs(OUT, exist_ok=True)
    qr_src = qr_svg_data_uri(REVIEW_URL)
    logo_src = logo_data_uri()
    chrome = "/usr/bin/google-chrome"

    for name, cfg in SIZES.items():
        html = HTML.format(ink=INK, accent=ACCENT, qr_src=qr_src,
                           logo_src=logo_src, **cfg)
        html_path = os.path.join(OUT, "review-karte-%s.html" % name)
        pdf_path = os.path.join(OUT, "review-karte-%s.pdf" % name)
        with open(html_path, "w", encoding="utf-8") as fh:
            fh.write(html)
        subprocess.run(
            [chrome, "--headless", "--disable-gpu", "--no-sandbox",
             "--no-pdf-header-footer", "--print-to-pdf=" + pdf_path,
             "file://" + html_path],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print("%s -> %s (%d Bytes)" % (name.upper(), pdf_path,
                                       os.path.getsize(pdf_path)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
