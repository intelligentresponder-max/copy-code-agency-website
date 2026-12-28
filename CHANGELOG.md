# Änderungsprotokoll

Jede Änderung an der Website steht hier, neueste zuerst. Vor dem Mergen `python3 tools/pruefen.py` ausführen.

## 2026-12-28 (Fachleute)
- Neue Seite `fachleute.html` (DE/EN) zur Vermittlung erfahrener Fachleute, Status „in Vorbereitung“: `noindex`, nicht verlinkt, nicht in der Sitemap, ohne Kontaktknöpfe. Start erst nach der Firmengründung (Vorgabe André).

## 2026-12-28 (Interaktives Onboarding)
- Neue Seite `onboarding.html` (DE/EN): fünf Schritte mit Fortschritt, Prüfung je Schritt, laufender Schätzung, vier Programmen zum Ausprobieren und Überblick vor dem Absenden. Das lange Formular auf der Startseite entfällt, die PDFs bleiben als Alternative.
- Schritt 2: zu jedem Hauptziel ein Beispieltext (Doppelklick oder Knopf, mit Rückgängig) und fünf Zusatzaufgaben, die Bausteine und Schätzung erweitern. Inhalte in `GOALS` in `js/daten.js`.
- Formular-Logik jetzt in `js/onboarding.js`, gemeinsame Schätzung in `js/daten.js`.

## 2026-12-28 (Onboarding-Formular)
- Formular in Gruppen: Ihre Angaben, Projekt, Geld und Termin (Preisvorstellung, Obergrenze pro Auftrag oder Zeitraum, Deadline), Entscheidung im Haus, persönliche Nachricht an die Entwicklung.
- Zwei Entwickler-Profile ohne Namen, Alltagsbeispiel zu jedem Baustein und jeder Technik, vier Code-Beispiele für Neulinge.
- Inhalte in `js/daten.js`; PDF-Formular neu, ausfüllbar, auf Deutsch und Englisch, ohne Namen.
- Briefing lässt sich zusätzlich als Text kopieren, falls das E-Mail-Programm lange Texte kürzt.

## 2026-12-27
- Impressum ausgefüllt, Verantwortlicher im Datenschutz eingetragen (Freigabe André). Im Datenschutz bleiben Hoster, Formular-Dienst und Löschfrist offen.

## 2026-12-07
- Glossar `glossar.html` mit 30 Begriffen (DE/EN) in drei Gruppen; verlinkt auf der Startseite (Einstieg und Fußzeile), in den Menüs von Ideen und Blog, in der Sitemap.
- Hero geschärft: Nutzen-Headline „Websites und Apps, die verkaufen.“, kürzerer Lead, CTA „Projekt zusammenstellen“, Vertrauenszeile (24 h, keine Tracker/EU, DE/EN).
- Leistungs-Karten klickbar: Klick wählt Hauptziel und passende Bausteine vor und springt zum Baukasten.
- Startseite nach Verkaufsweg sortiert: Hero → Leistungen → Ablauf → Baukasten → Briefing; Ideen & Blog und Team ans Ende. Menü in gleicher Reihenfolge.

## 2026-12-06
- Qualitäts-Check `tools/pruefen.py` mit automatischer Prüfung bei jedem Pull Request (GitHub Actions), PR-Vorlage, dieses Protokoll.
- Ideenkatalog `ideen.html` mit 21 Geschäftsideen, Blog (`blog/`) mit Beiträgen zu Value-Bet-Tool und Preflight-Check, Einstieg „Ideen & Blog“ auf der Startseite.
- Sitemap (`sitemap.xml`) und `robots.txt`.
- Hinweisband „Im Aufbau“ entfernt.

## 2026-12-05
- Neue Website nach dem Claude-Code-Framework: DE/EN, Baukasten C1–C4 und D1–D4, Rechner, Preflight-Terminal, Briefing-Formular passend zum PDF.
- Vorlagen für Bestätigungs-E-Mails und Angebot (`vorlagen/`).

## Offen
- Vermittlung freischalten: erst nach der Firmengründung und rechtlicher Prüfung. Dann Hinweis entfernen, Kontakt und Datenschutz-Abschnitt für Bewerberdaten ergänzen, auf der Startseite und in der Sitemap verlinken.
- `FORM_ENDPOINT`: Formular-Dienst mit EU-Hosting wählen.
- Impressum und Datenschutz: Platzhalter füllen und rechtlich prüfen lassen.
- Grafiken aus `docs/BILD_PROMPTS.md` erzeugen.
