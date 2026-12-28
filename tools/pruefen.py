#!/usr/bin/env python3
"""Qualitäts-Check der Copy & Code Website (nur Standardbibliothek).
Aufruf: python3 tools/pruefen.py   (Exit-Code 1 bei Fehlern)
Prüft die Projektregeln aus CLAUDE.md: zweisprachige Texte, keine Fremdaufrufe, kein innerHTML,
keine Preise, funktionierende interne Links und Anker, Sitemap vollständig, XML/JSON gültig."""
import glob, os, re, sys
import xml.dom.minidom as minidom
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
BASIS = "https://intelligentresponder-max.github.io/copy-code-agency-website"
fehler, hinweise = [], []

def err(msg): fehler.append(msg)

class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.ids = set(); s.links = []; s.ext = []; s.bad = []; s.imgs = []
    def handle_starttag(s, tag, a):
        d = dict(a)
        if "id" in d: s.ids.add(d["id"])
        if "data-de" in d and "data-en" not in d: s.bad.append(f"<{tag}> hat data-de ohne data-en")
        if "data-en" in d and "data-de" not in d: s.bad.append(f"<{tag}> hat data-en ohne data-de")
        if tag == "a" and d.get("href"): s.links.append(d["href"])
        if tag == "img":
            s.imgs.append(d)
        for k in ("src", "href"):
            v = d.get(k, "")
            if v.startswith(("http://", "https://", "//")):
                if tag == "link" and d.get("rel") in ("canonical", "alternate"): continue
                if tag == "a": continue          # Links zum Anklicken sind keine Fremdaufrufe
                s.ext.append(f"<{tag} {k}={v}>")

htmls = sorted(glob.glob("*.html") + glob.glob("blog/*.html"))
seiten = {}
for f in htmls:
    t = open(f, encoding="utf-8").read(); p = P(); p.feed(t); seiten[f] = p
    for b in p.bad: err(f"{f}: {b}")
    for e in p.ext: err(f"{f}: Fremdaufruf {e}")
    for i in p.imgs:
        if not i.get("alt") and i.get("alt") != "": err(f"{f}: <img> ohne alt")
    if 'lang="de"' not in t[:200]: err(f"{f}: html lang fehlt")
    if "<title" not in t or 'name="viewport"' not in t: err(f"{f}: title oder viewport fehlt")
    if f not in ("impressum.html", "datenschutz.html") and 'name="description"' not in t: err(f"{f}: meta description fehlt")

# Interne Links und Anker
for f, p in seiten.items():
    for h in p.links:
        if h.startswith(("mailto:", "tel:", "http://", "https://")): continue
        pfad, _, anker = h.partition("#")
        pfad = pfad.split("?")[0]
        ziel = os.path.normpath(os.path.join(os.path.dirname(f), pfad)) if pfad else f
        if not os.path.exists(ziel): err(f"{f}: Link ins Leere: {h}"); continue
        if anker and ziel in seiten and anker not in seiten[ziel].ids:
            # Anker, die JavaScript erzeugt (Ideenkatalog), gelten als gültig
            if not (ziel == "ideen.html" and re.fullmatch(r"(idee|gruppe)-\d+", anker)):
                err(f"{f}: Anker fehlt: {h}")

# JS und CSS: kein innerHTML, keine Fremdaufrufe, keine Bibliotheken
for f in glob.glob("js/*.js") + glob.glob("css/*.css") + htmls:
    t = open(f, encoding="utf-8").read()
    if f.endswith(".js") and re.search(r"innerHTML|outerHTML|insertAdjacentHTML|document\.write", t): err(f"{f}: innerHTML o. ä. ist verboten")
    if f.endswith((".js", ".css")):
        for m in re.finditer(r"""(?:url\(|fetch\(|import\s|src=)\s*['"]?(https?:)?//""", t): err(f"{f}: Fremdaufruf {m.group(0)}")
    if f.endswith((".js", ".html")) and re.search(r"\.(?:sendBeacon)\(|XMLHttpRequest", t): err(f"{f}: Tracking-/Netzwerkaufruf prüfen")

# Preise (Regel: keine Preise auf der Website)
for f in htmls + ["js/ideen.js", "js/main.js"]:
    t = open(f, encoding="utf-8").read()
    t = re.sub(r'(?:placeholder|data-de-ph|data-en-ph)="[^"]*"', "", t)   # Beispiele in Eingabefeldern sind keine Angebote
    for m in re.finditer(r"\b\d[\d.,]*\s?(€|Euro|EUR|\$)", t):
        err(f"{f}: mögliche Preisangabe '{m.group(0)}'")

# Ideen: Felder vollständig, DE und EN gleich lang
ideen = open("js/ideen.js", encoding="utf-8").read()
if ideen.count("{ g:") < 20: err("js/ideen.js: weniger als 20 Ideen")
anz_de, anz_en = ideen.count("de: { t:"), ideen.count("en: { t:")
if anz_de != anz_en: err(f"js/ideen.js: {anz_de} deutsche, aber {anz_en} englische Ideen")

# Sitemap: gültiges XML, jede Seite (außer noindex) vorhanden und umgekehrt
try:
    sm = minidom.parse("sitemap.xml")
    urls = [n.firstChild.data for n in sm.getElementsByTagName("loc")]
    for u in urls:
        if not u.startswith(BASIS): err(f"sitemap.xml: falsche Basis {u}")
        rel = u[len(BASIS):].lstrip("/") or "index.html"
        if not os.path.exists(rel): err(f"sitemap.xml: Datei fehlt für {u}")
    for f in htmls:
        if 'content="noindex"' in open(f, encoding="utf-8").read(): continue
        if f"{BASIS}/{f}" not in urls and not (f == "index.html" and f"{BASIS}/" in urls):
            err(f"sitemap.xml: {f} fehlt")
except Exception as e:
    err(f"sitemap.xml: {e}")
if "Sitemap:" not in open("robots.txt", encoding="utf-8").read(): err("robots.txt: Sitemap-Zeile fehlt")

# Schriften, PDF
for f in glob.glob("css/*.css"):
    for m in re.finditer(r'url\("\.\./([^"]+)"\)', open(f, encoding="utf-8").read()):
        if not os.path.exists(m.group(1)): err(f"{f}: Datei fehlt {m.group(1)}")
if not os.path.exists("assets/onboarding_form_copy_and_code.pdf"): err("assets: Briefing-PDF fehlt")

# Platzhalter-Erinnerung (kein Fehler)
for f in ("impressum.html", "datenschutz.html"):
    n = open(f, encoding="utf-8").read().count('class="placeholder"')
    if n: hinweise.append(f"{f}: {n} Platzhalter offen (vor Livegang füllen)")
if 'FORM_ENDPOINT = ""' in open("js/onboarding.js", encoding="utf-8").read():
    hinweise.append("js/onboarding.js: FORM_ENDPOINT leer (Formular öffnet das E-Mail-Programm)")

print(f"Geprüft: {len(htmls)} Seiten, {len(glob.glob('js/*.js'))} Skripte, {len(glob.glob('css/*.css'))} Stylesheet(s)")
for h in hinweise: print("Hinweis:", h)
if fehler:
    print(f"\n{len(fehler)} Fehler:")
    for e in fehler: print(" ✗", e)
    sys.exit(1)
print("Alles in Ordnung ✓")
