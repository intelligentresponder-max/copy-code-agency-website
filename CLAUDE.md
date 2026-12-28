# 🧭 CLAUDE.md – Copy & Code Agency Website

## 🎯 Ziel
Zweisprachige (DE/EN) Agentur-Website im Zero-Bloat-Stil: Baukasten aus Copy- und Code-Bausteinen, Rechner mit Aufwandsschätzung, Pre-Flight-Terminal, Briefing-Formular. Auftritt in der „Wir“-Form als Kollektiv; keine Lebensläufe auf der Startseite.

## 🧱 Aufbau
| Datei | Inhalt |
| --- | --- |
| `index.html` | Startseite; jeder sichtbare Text hat `data-de` und `data-en` |
| `css/style.css` | Gestaltung, lokale Schriften über `@font-face` |
| `js/daten.js` | Inhalte: Bausteine (`MODULES`), Technik (`TECH`), Profile ohne Namen (`PROFILES`), Code-Beispiele (`SAMPLES`), Beispieltexte und Zusatzaufgaben je Hauptziel (`GOALS`, Schlüssel = Werte der Auswahlliste); jede Erklärung beantwortet „Was macht ein Programm damit zum Beispiel?“ |
| `js/main.js` | Startseite: Sprache, Baukasten, Rechner, Terminal |
| `onboarding.html`, `js/onboarding.js` | Interaktives Onboarding in fünf Schritten, Hauptweg für Anfragen (`FORM_ENDPOINT`); speichert nur Sprache und Auswahl, nie persönliche Angaben |
| `ideen.html`, `js/ideen.js` | Ideenkatalog mit 21 Geschäftsideen; Daten in `js/ideen.js` (DE/EN, keine Preise), gerendert von `js/pages.js` |
| `fachleute.html` | Vermittlung, „in Vorbereitung“: nicht verlinken und keine Bewerbungen annehmen, bis André die Firmengründung bestätigt |
| `blog/` | Blog (Übersicht nach Themen, Beiträge als eigene HTML-Dateien mit `data-de`/`data-en`) |
| `sitemap.xml`, `robots.txt` | Bei neuen Seiten die Sitemap ergänzen |
| `tools/pruefen.py` | Qualitäts-Check (läuft auch in GitHub Actions): Regeln aus diesem Dokument, Links, Sitemap |
| `CHANGELOG.md` | Änderungsprotokoll, bei jeder Änderung ergänzen |
| `fonts/` | Inter und JetBrains Mono (SIL OFL, Lizenzen liegen dabei) |
| `impressum.html`, `datenschutz.html` | Entwürfe mit markierten Platzhaltern |
| `vorlagen/` | E-Mail-Texte und Angebotsvorlage; Baustein-IDs C1–C4, D1–D4 wie in `MODULES` und im PDF-Formular |
| `assets/onboarding_form_copy_and_code.pdf`, `…_en.pdf` | Ausfüllbares Briefing-Formular (Deutsch, Englisch); Alternative zu `onboarding.html`; Felder in beiden gleich halten |
| `docs/BILD_PROMPTS.md` | Bild-Prompts mit Alt-Texten für spätere Grafiken |

## 📏 Regeln
- Nur Vanilla HTML/CSS/JS, keine Bibliotheken, kein Build-Schritt, keine Fremdaufrufe (Schriften, Skripte, Tracker).
- Neuer Text immer mit `data-de` und `data-en`; Text nur per `textContent` setzen, nie `innerHTML`.
- Bedienelemente mindestens 44 px hoch, sichtbarer Fokus, WCAG 2.1 AA.
- localStorage nur für Sprache und Auswahl, immer in `try/catch`.
- Bausteine ändern: `MODULES` in `js/daten.js`, `vorlagen/angebot-baukasten.md` und beide PDF-Formulare gemeinsam anpassen.
- Neue Blog-Beiträge: Kopf und Fuß von `blog/preflight-check.html` übernehmen, Übersicht `blog/index.html` und `sitemap.xml` ergänzen.
- Keine Namen von Teammitgliedern, auch nicht in PDFs und Vorlagen. Ausnahme: Pflichtangaben im Impressum und Datenschutz.
- Keine Preise auf der Website; Aufwand nur als „Schätzung, kein Angebot“.
- Arbeitsweise: eigener Zweig, Entwurf-PR, keine Schlüssel oder Personendaten im Repo.
- Vor jedem Push `python3 tools/pruefen.py` ausführen, danach `CHANGELOG.md` ergänzen. Rot heißt: erst beheben, dann mergen.

## ⏳ Offen
- `FORM_ENDPOINT`: Formular-Dienst mit EU-Hosting wählen; bis dahin öffnet das Formular das E-Mail-Programm.
- Datenschutz: Hoster, Formular-Dienst und Löschfrist ergänzen. Impressum (ausgefüllt 27.12.2026) und Datenschutz rechtlich prüfen lassen.
- Grafiken aus `docs/BILD_PROMPTS.md` erzeugen (WebP, unter `assets/`), die Hero-SVG kann bleiben.
