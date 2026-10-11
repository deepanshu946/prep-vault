"""Question bank (web) for TIFR GS Part A (General aptitude & maths, Physics, Chemistry, Biology at UG level): EasyBiologyClass, EduRev, StudiesToday, IndiaBIX.
Source files come from tools/tifr_sources.py (manifests over other exams' scrapes) plus sources/web/<site>/tifr/. One tagging run for every site: tools/webbank.py."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
import webbank

webbank._SELECTED["tifr"] = webbank.select("tifr")
for site in sorted({c[0] for c in webbank._SELECTED["tifr"]}):
    webbank.write(site, "tifr")
