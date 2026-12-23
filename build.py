"""Joins the source files into one page: python3 build.py"""
from pathlib import Path
S = Path(__file__).parent / "src"
code = "\n".join((S / f).read_text() for f in ("engine.js", "cards.js", "reviews.js", "rules.js", "art.js", "fx.js"))
(S.parent / "index.html").write_text((S / "page.html").read_text().replace("/*SRC*/", code))
print("index.html written")
