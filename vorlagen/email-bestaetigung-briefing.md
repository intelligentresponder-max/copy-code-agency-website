# ✉️ E-Mail-Vorlagen für eingehende Briefings (DE/EN)

Vier Texte für den Weg vom Briefing-Formular zum Angebot. Platzhalter in `{{doppelten_klammern}}` füllt das Formular-Tool oder ihr von Hand. Die „Wir“-Form ist Absicht: Der Kunde schreibt an die Agentur, nicht an eine Einzelperson.

| Nr. | Wann | Sprache | Automatisch? |
| --- | --- | --- | --- |
| 1 | sofort nach dem Absenden | DE | ja |
| 2 | sofort nach dem Absenden | EN | ja |
| 3 | nach Sichtung, innerhalb 24 h (werktags) | DE | nein, von Hand anpassen |
| 4 | nach Sichtung, innerhalb 24 h (werktags) | EN | nein, von Hand anpassen |

## 📋 Platzhalter

| Platzhalter | Quelle im Formular | Beispiel |
| --- | --- | --- |
| `{{anrede_name}}` | Teil 1: Name | Frau Becker |
| `{{firma}}` | Teil 1: Firma | Becker Logistik GmbH |
| `{{briefing_nr}}` | vom Tool vergeben | CC-2026-014 |
| `{{hauptziel}}` | Teil 1: Hauptziel | MVP in 4 Wochen |
| `{{module_copy}}` | Teil 1: Copy-Bausteine (Liste) | Hero-Messaging, E-Mail-Funnel |
| `{{module_code}}` | Teil 1: Code-Bausteine (Liste) | Fullstack-Architektur, REST-API |
| `{{zeitrahmen}}` | Teil 1: Zeitrahmen | bis Ende März 2027 |
| `{{budgetrahmen}}` | Geld und Termin: Preisvorstellung | 10.000–20.000 € |
| `{{max_investition}}` | Geld und Termin: Obergrenze mit Zeitraum | 2.000 € pro Monat |
| `{{deadline}}` | Geld und Termin: Deadline, fest oder flexibel | 31.03.2027 (fest) |
| `{{entscheidung}}` | Wer entscheidet: Funktion, kein Name | Geschäftsführung |
| `{{tech_teil}}` | Teil 2 ausgefüllt? | ja / nein |
| `{{kanal}}` | Teil 1: bevorzugter Kanal | Videocall |
| `{{terminlink}}` | euer Kalender-Link | – |
| `{{absender}}` | wer antwortet | Ihr Team der Copy & Code Agency |

Leere Bausteinlisten: die Zeile im Text weglassen, nicht „keine“ schreiben.

---

## 🇩🇪 1. Automatische Eingangsbestätigung (DE)

**Betreff:** Ihr Briefing ist da – {{briefing_nr}} | Copy & Code Agency

Guten Tag {{anrede_name}},

vielen Dank für Ihr Briefing. Es ist vollständig bei uns angekommen.

**Das haben wir von Ihnen erhalten:**
- Hauptziel: {{hauptziel}}
- Copy-Bausteine: {{module_copy}}
- Code-Bausteine: {{module_code}}
- Zeitrahmen: {{zeitrahmen}}
- Budgetrahmen: {{budgetrahmen}}

**So geht es weiter:**
1. Wir sichten Ihr Briefing und melden uns innerhalb von 24 Stunden (werktags) persönlich.
2. Bei Bedarf klären wir offene Punkte in einem kurzen Gespräch (ca. 30 Minuten).
3. Danach erhalten Sie ein schriftliches Angebot mit Bausteinen, Zeitplan und Preis.

Falls Ihnen noch etwas einfällt, antworten Sie einfach auf diese E-Mail und nennen Sie die Nummer {{briefing_nr}}.

Bitte schicken Sie uns keine Passwörter, Zugangsdaten oder API-Schlüssel per E-Mail. Zugänge klären wir sicher, wenn das Projekt startet.

Viele Grüße
Ihr Team der Copy & Code Agency
Frankfurt am Main

*Diese E-Mail wurde automatisch versendet.*

---

## 🇬🇧 2. Automatic confirmation (EN)

**Subject:** We've received your brief – {{briefing_nr}} | Copy & Code Agency

Hello {{anrede_name}},

Thank you for your brief. It has reached us in full.

**What you sent us:**
- Main goal: {{hauptziel}}
- Copy modules: {{module_copy}}
- Code modules: {{module_code}}
- Timeline: {{zeitrahmen}}
- Budget range: {{budgetrahmen}}

**What happens next:**
1. We review your brief and get back to you personally within 24 hours (business days).
2. If needed, we clarify open points in a short call (about 30 minutes).
3. You then receive a written proposal with modules, timeline and price.

If you think of anything else, just reply to this email and quote {{briefing_nr}}.

Please don't send passwords, credentials or API keys by email. We'll set up access securely once the project starts.

Best regards
The Copy & Code Agency team
Frankfurt am Main, Germany

*This email was sent automatically.*

---

## 🇩🇪 3. Persönliche Rückmeldung nach Sichtung (DE)

**Betreff:** Ihr Projekt {{briefing_nr}}: nächster Schritt

Guten Tag {{anrede_name}},

wir haben Ihr Briefing gelesen. {{hauptziel}} für {{firma}} passt gut zu unserem Baukasten, und wir möchten zwei, drei Punkte mit Ihnen klären, bevor wir das Angebot schreiben:

- [Rückfrage 1, z. B. Zielgruppe oder wichtigste Kennzahl]
- [Rückfrage 2, z. B. bestehende Systeme oder Inhalte]
- [nur wenn Teil 2 leer: Gibt es technische Vorgaben (Hosting, Sprache, bestehendes Repository), die wir kennen sollten?]

Sie hatten {{kanal}} als Kanal gewählt. Einen passenden Termin können Sie hier buchen: {{terminlink}}

Das Angebot erhalten Sie spätestens [Anzahl] Werktage nach unserem Gespräch.

Viele Grüße
{{absender}}
für das Team der Copy & Code Agency

---

## 🇬🇧 4. Personal follow-up after review (EN)

**Subject:** Your project {{briefing_nr}}: next step

Hello {{anrede_name}},

We've read your brief. {{hauptziel}} for {{firma}} fits our modular approach well, and we'd like to clarify a few points before writing the proposal:

- [Question 1, e.g. target audience or key metric]
- [Question 2, e.g. existing systems or content]
- [only if part 2 is empty: Are there technical requirements (hosting, language, existing repository) we should know about?]

You chose {{kanal}} as your preferred channel. You can book a slot here: {{terminlink}}

You'll receive the proposal no later than [number] business days after our call.

Best regards
{{absender}}
on behalf of the Copy & Code Agency team

---

## ⚠️ Vor dem ersten Einsatz klären

- Absenderadresse und Impressum: Eine automatische E-Mail braucht eine Absenderangabe; die Website hat noch kein Impressum (siehe Übergabe, Befund C-2).
- „24 Stunden (werktags)“ nur versprechen, wenn jemand die Briefings täglich liest.
- Das Formular speichert personenbezogene Daten: Datenschutzhinweis im Formular verlinken und festlegen, wo die Briefings liegen und wann sie gelöscht werden.
