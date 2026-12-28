/* Copy & Code Agency – Inhalte für Baukasten und Formular (DE/EN). Eine Quelle für Website und PDF.
   Jede Erklärung beantwortet: Was macht ein Programm damit zum Beispiel? Keine Namen, keine Preise. */
window.CC = {
  // Aufwand in Personentagen [min, max]. Gleiche IDs wie vorlagen/angebot-baukasten.md. Texte: [Titel, Inhalt, Beispiel]
  MODULES: [
    { id: "C1", kind: "copy", min: 1, max: 2,
      de: ["Hero-Messaging und Positionierung", "Kernbotschaft, Headline, Markenposition", "Jemand öffnet Ihre Seite und weiß nach einem Satz, was Sie anbieten."],
      en: ["Hero pitch and brand positioning", "Core message, headline, brand position", "Someone opens your page and knows after one sentence what you offer."] },
    { id: "C2", kind: "copy", min: 3, max: 5,
      de: ["Landingpage-Verkaufstext und Funnel", "Verkaufsseite, die Schritt für Schritt zur Anfrage führt", "Eine Besucherin liest, findet ihre Frage beantwortet und tippt auf „Anfragen“."],
      en: ["Sales copywriting and funnel", "Sales page that leads to an enquiry step by step", "A visitor reads, finds her question answered and taps “Enquire”."] },
    { id: "C3", kind: "copy", min: 2, max: 4,
      de: ["E-Mail-Sequenzen und Pitch-Deck-Text", "E-Mail-Strecken, Investoren-Pitch", "Nach der Anmeldung kommt eine Willkommens-Mail, drei Tage später ein Tipp zum Start."],
      en: ["Email sequences and investor pitch", "Email flows, pitch deck copy", "After sign-up a welcome email arrives; three days later, a tip for getting started."] },
    { id: "C4", kind: "copy", min: 1, max: 2,
      de: ["UI-Microcopy und UX-Content", "Texte in der App: Buttons, Hinweise, Onboarding", "Statt „Fehler 422“ steht da: „Bitte prüfen Sie die Postleitzahl.“"],
      en: ["In-app UX writing and microcopy", "Buttons, hints, onboarding", "Instead of “Error 422” it says: “Please check the postcode.”"] },
    { id: "D1", kind: "code", min: 5, max: 10,
      de: ["Fullstack-Architektur (Vanilla/Node)", "Saubere Web-App, Frontend und Backend", "Ein Gast bucht am Handy einen Tisch, und das Restaurant sieht ihn sofort in der Liste."],
      en: ["Clean full-stack architecture", "Web app, frontend and backend (Vanilla/Node)", "A guest books a table by phone and the restaurant sees it in the list at once."] },
    { id: "D2", kind: "code", min: 3, max: 6,
      de: ["REST- und GraphQL-API-Backend", "Schnittstellen für Apps und Partner", "Ihr Shop fragt beim Paketdienst nach und zeigt: „Kommt morgen zwischen 10 und 12 Uhr.“"],
      en: ["API backend", "REST and GraphQL endpoints for apps and partners", "Your shop asks the parcel service and shows: “Arrives tomorrow between 10 and 12.”"] },
    { id: "D3", kind: "code", min: 3, max: 5,
      de: ["Datenbank-Setup und User-Login", "PostgreSQL/Redis und Authentifizierung", "Eine Kundin meldet sich an und sieht nur ihre eigenen Rechnungen."],
      en: ["Database setup and user auth", "PostgreSQL/Redis and authentication", "A customer signs in and sees only her own invoices."] },
    { id: "D4", kind: "code", min: 2, max: 3,
      de: ["Cloud-Infrastruktur und CI/CD", "Docker, Hetzner/Vercel, automatische Tests", "Eine Änderung wird erst automatisch geprüft und geht nur online, wenn alles klappt."],
      en: ["Cloud infrastructure and CI/CD", "Docker, Hetzner/Vercel, automated tests", "A change is checked automatically first and only goes live if everything works."] }
  ],

  // Technik: [Name, Beispiel DE, Beispiel EN]
  TECH: [
    { group: ["Programmiersprachen und Runtime", "Languages and runtime"], items: [
      ["TypeScript / Node.js", "Sie legen etwas in den Warenkorb, und die Zahl am Symbol springt auf 1. Tippfehler im Code fallen schon beim Schreiben auf.", "You add an item to the basket and the number on the icon jumps to 1. Typing mistakes in the code show up while writing."],
      ["Python (FastAPI / Django / KI)", "Das Programm liest 200 Rechnungen und schreibt alle Beträge in eine Tabelle.", "The program reads 200 invoices and writes all amounts into a table."],
      [".NET / C#", "Firmensoftware berechnet Arbeitszeiten und erstellt daraus den Monatsbericht.", "Business software adds up working hours and creates the monthly report."],
      ["PHP", "Die Website holt den neuesten Beitrag und baut daraus die Seite, die Sie sehen.", "The website fetches the latest post and builds the page you see."],
      ["Go", "Tausende Anfragen kommen gleichzeitig an, und jede bekommt schnell eine Antwort.", "Thousands of requests arrive at once and each gets a quick answer."],
      ["Vanilla HTML5 / CSS / JS (Zero-Bloat)", "Diese Seite hier: Sie wählen Bausteine, und die Schätzung ändert sich sofort. Ohne Zusatzpakete.", "This very page: you pick blocks and the estimate changes at once. No add-on packages."] ] },
    { group: ["Frontend und UI-Architektur", "Frontend and UI architecture"], items: [
      ["Next.js / React", "Eine neue Chat-Nachricht erscheint, ohne dass die Seite neu lädt.", "A new chat message appears without reloading the page."],
      ["Angular", "Ein langes Formular prüft jedes Feld und merkt sich den Stand auf fünf Seiten.", "A long form checks each field and keeps track across five pages."],
      ["Vue.js / Nuxt.js", "Sie filtern nach „rot“ und „Größe 42“, und die Liste passt sich sofort an.", "You filter by “red” and “size 42” and the list adapts at once."],
      ["React Native (Handy-App)", "Eine App läuft auf iPhone und Android, obwohl vieles nur einmal geschrieben wurde.", "One app runs on iPhone and Android although much of it was written only once."],
      ["Tailwind CSS / CSS-Tokens", "Sie ändern die Markenfarbe an einer Stelle, und alle Knöpfe ziehen mit.", "You change the brand colour in one place and every button follows."],
      ["Web Components / HTML5", "Ein fertiger Kalender lässt sich in jede Ihrer Seiten einsetzen.", "A finished calendar can be placed on any of your pages."] ] },
    { group: ["Datenbank, Storage und Cache", "Database, storage and cache"], items: [
      ["PostgreSQL / MySQL", "Das Programm findet unter 50.000 Bestellungen die drei von Frau Muster.", "The program finds Ms Sample’s three orders among 50,000."],
      ["SQL Server", "Buchhaltung und Lager greifen auf dieselben Zahlen zu.", "Accounting and warehouse work with the same figures."],
      ["Redis", "Die Startseite merkt sich häufige Antworten und muss nicht jedes Mal neu rechnen.", "The home page remembers frequent answers and need not compute them each time."],
      ["SQLite", "Eine Handy-App speichert Ihre Notizen direkt auf dem Gerät, auch ohne Internet.", "A phone app stores your notes on the device, even offline."],
      ["Supabase / Firebase", "Login und Datenspeicher sind schon fertig, der Prototyp startet schneller.", "Login and storage come ready-made, so the prototype starts faster."] ] },
    { group: ["Infrastruktur, Deployment und Qualität", "Infrastructure, deployment and quality"], items: [
      ["Docker", "Das Programm reist in einer Kiste mit allem, was es braucht, und läuft überall gleich.", "The program travels in a box with everything it needs and runs the same everywhere."],
      ["Vercel / Netlify", "Ein Klick auf „Freigeben“, kurz danach ist die neue Seite im Netz.", "One click on “Publish” and shortly after the new page is online."],
      ["Hetzner / Bare Metal", "Ihre Daten liegen auf einem eigenen Server, zum Beispiel in Deutschland.", "Your data sits on a server of your own, for example in Germany."],
      ["TDD (PyTest / Jest)", "Ein Test prüft bei jeder Änderung: Ergibt 2 × 5 immer noch 10?", "A test checks after every change: does 2 × 5 still make 10?"],
      ["WCAG 2.1 AA", "Eine blinde Person lässt sich die Seite vorlesen und füllt das Formular allein aus.", "A blind person has the page read aloud and completes the form alone."],
      ["DSGVO (keine Tracker)", "Sie besuchen die Seite, und kein Werbenetzwerk erfährt davon.", "You visit the page and no ad network hears about it."] ] }
  ],

  // Profile ohne Namen: [Titel, Ausbildung, Stärken, Beispiel]
  PROFILES: [
    { icon: "🌐", key: "Web, App und Firmensoftware", skills: ["React + Redux", "Angular", ".NET / C#", "Entity Framework", "React Native", "TypeScript", "PHP", "PostgreSQL", "SQL Server", "MySQL"],
      de: ["Web, App und Firmensoftware", "Diplom in Software Engineering, Schwerpunkt Programmierung. Über drei Jahre Praxis mit React und mit .NET.", "Baut beides: das, was Sie sehen, und das, was im Hintergrund rechnet.", "Ein Portal, in dem Kunden Termine buchen, eine App dazu und eine Verwaltung für Ihr Team."],
      en: ["Web, app and business software", "Diploma in software engineering, specialising in programming. More than three years of practice with React and with .NET.", "Builds both: what you see and what computes in the background.", "A portal where customers book appointments, an app to go with it and an admin area for your team."] },
    { icon: "🏗️", key: "Architektur und Prototypen", skills: ["Software-Architektur", "MVP", "TypeScript / Node.js", "Python", ".NET / C#", "PHP", "Go", "HTML5 / CSS / JavaScript", "Code-Prüfung"], skillsEn: ["Software architecture", "MVP", "TypeScript / Node.js", "Python", ".NET / C#", "PHP", "Go", "HTML5 / CSS / JavaScript", "Code review"],
      de: ["Architektur und Prototypen", "Abschluss an der Open University. Mehrere Jahre intensive Programmierpraxis, in allen Programmiersprachen aus diesem Formular.", "Plant den Aufbau, bevor gebaut wird, und hält den Code schlank und verständlich.", "Aus Ihrer Idee wird eine erste Version, die echte Menschen ausprobieren können."],
      en: ["Architecture and prototypes", "Graduate of The Open University. Several years of intensive programming practice, in every programming language listed in this form.", "Plans the structure before building and keeps the code lean and readable.", "Your idea becomes a first version that real people can try."] }
  ],

  // Vier Code-Beispiele für Neulinge
  SAMPLES: [
    { lang: "JavaScript", code: "knopf.addEventListener(\"click\", () => {\n  warenkorb = warenkorb + 1;\n  anzeige.textContent = warenkorb;\n});",
      codeEn: "button.addEventListener(\"click\", () => {\n  basket = basket + 1;\n  display.textContent = basket;\n});",
      de: "Jemand tippt auf den Knopf. Das Programm zählt eins dazu und zeigt die neue Zahl an.", en: "Someone taps the button. The program adds one and shows the new number." },
    { lang: "SQL", code: "SELECT datum, betrag\nFROM rechnungen\nWHERE kunde = 4711;",
      codeEn: "SELECT date, amount\nFROM invoices\nWHERE customer = 4711;",
      de: "Das Programm fragt die Datenbank: Zeig mir Datum und Betrag aller Rechnungen von Kunde 4711.", en: "The program asks the database: show me the date and amount of every invoice for customer 4711." },
    { lang: "Python", code: "for rechnung in rechnungen:\n    if rechnung.offen:\n        erinnerung_senden(rechnung)",
      codeEn: "for invoice in invoices:\n    if invoice.open:\n        send_reminder(invoice)",
      de: "Das Programm geht alle Rechnungen durch. Ist eine noch offen, schickt es eine Erinnerung.", en: "The program goes through all invoices. If one is still open, it sends a reminder." },
    { lang: "C#", code: "var stunden = tage.Sum(t => t.Stunden);\nif (stunden > 40)\n    MeldeUeberstunden(stunden - 40);",
      codeEn: "var hours = days.Sum(d => d.Hours);\nif (hours > 40)\n    ReportOvertime(hours - 40);",
      de: "Das Programm zählt die Stunden der Woche zusammen. Sind es mehr als 40, meldet es die Überstunden.", en: "The program adds up the week’s hours. If there are more than 40, it reports the overtime." }
  ]
};

// Schätzung: Copy und Code laufen parallel, plus 1 Woche Briefing und Konzept. picked = Set mit Baustein-IDs
window.CC.estimate = function (picked) {
  var c = [0, 0], d = [0, 0];
  window.CC.MODULES.forEach(function (m) {
    if (!picked.has(m.id)) return;
    var t = m.kind === "copy" ? c : d; t[0] += m.min; t[1] += m.max;
  });
  return { any: picked.size > 0, days: [c[0] + d[0], c[1] + d[1]],
           weeks: [Math.ceil(Math.max(c[0], d[0]) / 5) + 1, Math.ceil(Math.max(c[1], d[1]) / 5) + 1] };
};

// Beispieltexte je Hauptziel (Schlüssel = Wert der Auswahlliste) und Zusatzaufgaben [Titel, Beispiel]. Alle Betriebe sind erfunden.
window.CC.GOALS = {
  "MVP": { mods: ["C1", "C4", "D1", "D3"],
    de: "Beispiel: Ich betreibe eine kleine Werkstatt für Leihräder. Die App soll zeigen, welche Räder frei sind, damit Gäste ohne Anruf reservieren können. Heute führen wir eine Liste auf Papier, dabei gehen Buchungen verloren. Die erste Version braucht nur: Räder ansehen, Tag wählen, reservieren. Gut ist sie, wenn zehn Stammkunden sie eine Woche lang ohne Hilfe nutzen.",
    en: "Example: I run a small bike rental workshop. The app should show which bikes are free so that guests can reserve without calling. Today we keep a paper list and bookings get lost. The first version only needs: view bikes, pick a day, reserve. It is good when ten regular customers use it for a week without help.",
    tasks: [
      {"id": "MVP-1", "mod": "C3", "de": ["Erinnerung per E-Mail", "Am Abend vorher bekommt der Gast eine Nachricht."], "en": ["Email reminder", "The guest gets a message the evening before."]},
      {"id": "MVP-2", "mod": "D3", "de": ["Zugang für Mitarbeitende", "Das Team sieht alle Reservierungen, Gäste nur ihre eigenen."], "en": ["Staff access", "The team sees all reservations, guests only their own."]},
      {"id": "MVP-3", "mod": "D2", "de": ["Anbindung an den Kalender", "Eine Reservierung erscheint sofort im Kalender."], "en": ["Calendar connection", "A reservation appears in the calendar at once."]},
      {"id": "MVP-4", "mod": "C2", "de": ["Startseite zur App", "Eine Seite erklärt die App und führt zur Anmeldung."], "en": ["Launch page", "One page explains the app and leads to sign-up."]},
      {"id": "MVP-5", "mod": "D4", "de": ["Automatische Tests", "Jede Änderung wird geprüft, bevor sie online geht."], "en": ["Automated tests", "Every change is checked before it goes live."]} ] },
  "Landingpage": { mods: ["C1", "C2", "D1"],
    de: "Beispiel: Wir bieten Kochkurse für Anfänger an. Die Seite soll zeigen, was man an einem Abend lernt, damit Interessierte direkt einen Platz anfragen. Heute kommen viele Besucher, aber kaum jemand meldet sich. Wichtig sind klare Termine, Antworten auf häufige Fragen und ein Knopf zur Anfrage. Gut ist die Seite, wenn mehr Anfragen kommen als bisher.",
    en: "Example: We offer cooking classes for beginners. The page should show what you learn in one evening so that interested people request a place right away. Today many people visit, but hardly anyone gets in touch. Clear dates, answers to common questions and an enquiry button matter most. The page is good when more enquiries arrive than before.",
    tasks: [
      {"id": "Landingpage-1", "mod": "C2", "de": ["Zweite Sprache", "Besucher wechseln mit einem Tipp auf Englisch."], "en": ["Second language", "Visitors switch to German with one tap."]},
      {"id": "Landingpage-2", "mod": "C3", "de": ["Dankes-Mail nach der Anfrage", "Wer anfragt, bekommt sofort eine Bestätigung."], "en": ["Thank-you email", "Everyone who enquires gets a confirmation at once."]},
      {"id": "Landingpage-3", "mod": "D2", "de": ["Anfragen in Ihr System", "Neue Anfragen landen direkt in Ihrer Kundenliste."], "en": ["Enquiries into your system", "New enquiries go straight to your customer list."]},
      {"id": "Landingpage-4", "mod": "C4", "de": ["Fragen und Antworten", "Ein Bereich beantwortet, was Kunden am Telefon fragen."], "en": ["Questions and answers", "A section answers what customers ask on the phone."]},
      {"id": "Landingpage-5", "mod": "D4", "de": ["Schnelle, sichere Veröffentlichung", "Neue Texte sind geprüft und kurz darauf online."], "en": ["Fast, safe publishing", "New copy is checked and online shortly after."]} ] },
  "KI": { mods: ["C4", "D1", "D2"],
    de: "Beispiel: Unser Büro bekommt jeden Tag viele E-Mails mit ähnlichen Fragen. Das Programm soll sie nach Thema sortieren und einen Antwortentwurf schreiben, damit wir schneller antworten. Heute lesen wir alles einzeln. Ein Mensch prüft jeden Entwurf und sendet ihn selbst. Gut ist es, wenn wir spürbar weniger Zeit mit Standardfragen verbringen.",
    en: "Example: Our office receives many emails with similar questions every day. The program should sort them by topic and draft a reply so that we answer faster. Today we read each one individually. A person checks every draft and sends it. It is good when we spend noticeably less time on standard questions.",
    tasks: [
      {"id": "KI-1", "mod": "D3", "de": ["Eigene Wissenssammlung", "Die Antworten stützen sich auf Ihre Unterlagen."], "en": ["Your own knowledge base", "Answers are based on your documents."]},
      {"id": "KI-2", "mod": "D2", "de": ["Dokumente auslesen", "Aus einer PDF-Rechnung werden Datum und Betrag übernommen."], "en": ["Read documents", "Date and amount are taken from a PDF invoice."]},
      {"id": "KI-3", "mod": "C4", "de": ["Freigabe durch Menschen", "Ohne Ihr Ja verlässt kein Text das Haus."], "en": ["Human approval", "No text leaves the house without your yes."]},
      {"id": "KI-4", "mod": "D1", "de": ["Schutz persönlicher Daten", "Namen werden entfernt, bevor die KI den Text liest."], "en": ["Protection of personal data", "Names are removed before the AI reads the text."]},
      {"id": "KI-5", "mod": "D4", "de": ["Kontrolle von Kosten und Fehlern", "Eine Übersicht zeigt Nutzung und auffällige Antworten."], "en": ["Cost and error control", "An overview shows usage and unusual answers."]} ] },
  "Dashboard": { mods: ["C4", "D1", "D3"],
    de: "Beispiel: Wir haben drei Filialen und viele Tabellen. Das Dashboard soll Umsatz, Lagerbestand und offene Aufträge auf einen Blick zeigen, damit die Leitung morgens schnell entscheiden kann. Heute stellt jemand die Zahlen von Hand zusammen. Nutzen sollen es drei Personen, auch am Handy. Gut ist es, wenn die Handarbeit entfällt.",
    en: "Example: We have three branches and many spreadsheets. The dashboard should show sales, stock and open orders at a glance so that management can decide quickly in the morning. Today someone compiles the figures by hand. Three people will use it, also on their phones. It is good when the manual work is gone.",
    tasks: [
      {"id": "Dashboard-1", "mod": "D2", "de": ["Zahlen automatisch holen", "Neue Werte kommen direkt aus Kasse und Lager."], "en": ["Fetch figures automatically", "New values come straight from the till and the warehouse."]},
      {"id": "Dashboard-2", "mod": "D3", "de": ["Rechte je Person", "Die Filiale sieht nur ihre eigenen Zahlen."], "en": ["Rights per person", "A branch sees only its own figures."]},
      {"id": "Dashboard-3", "mod": "D2", "de": ["Warnung bei Auffälligkeiten", "Ist ein Lagerbestand niedrig, kommt eine Nachricht."], "en": ["Alerts", "If stock runs low, a message arrives."]},
      {"id": "Dashboard-4", "mod": "D1", "de": ["Bericht zum Herunterladen", "Ein Tipp erstellt die Monatsübersicht als Datei."], "en": ["Downloadable report", "One tap creates the monthly overview as a file."]},
      {"id": "Dashboard-5", "mod": "C4", "de": ["Verständliche Beschriftung", "Jede Zahl erklärt in einem Satz, was sie bedeutet."], "en": ["Clear labels", "Each figure explains in one sentence what it means."]} ] },
  "Prozess": { mods: ["C4", "D1", "D3"],
    de: "Beispiel: Unser Team meldet Schäden im Gebäude auf Zetteln. Das Programm soll Meldungen mit Foto aufnehmen und an die richtige Person geben, damit nichts liegen bleibt. Heute weiß niemand, was schon erledigt ist. Nutzen sollen es zwölf Personen am Handy, manche mit wenig Deutsch. Gut ist es, wenn jede Meldung einen sichtbaren Stand hat.",
    en: "Example: Our team reports damage in the building on slips of paper. The program should record reports with a photo and pass them to the right person so that nothing is left undone. Today nobody knows what has already been done. Twelve people will use it on their phones, some with little German. It is good when every report has a visible status.",
    tasks: [
      {"id": "Prozess-1", "mod": "C4", "de": ["Mehrere Sprachen", "Jede Person sieht die Oberfläche in ihrer Sprache."], "en": ["Several languages", "Each person sees the interface in their own language."]},
      {"id": "Prozess-2", "mod": "D1", "de": ["Nutzung ohne Internet", "Im Keller erfasst, später automatisch übertragen."], "en": ["Works offline", "Recorded in the basement, transferred later automatically."]},
      {"id": "Prozess-3", "mod": "D3", "de": ["Alte Listen übernehmen", "Die vorhandene Tabelle wird einmal eingelesen."], "en": ["Import old lists", "The existing spreadsheet is read in once."]},
      {"id": "Prozess-4", "mod": "D2", "de": ["Nachricht bei neuer Aufgabe", "Die zuständige Person wird sofort informiert."], "en": ["Message for new tasks", "The person responsible is told at once."]},
      {"id": "Prozess-5", "mod": "C4", "de": ["Kurze Anleitung fürs Team", "Drei Bilder erklären den Ablauf."], "en": ["Short guide for the team", "Three pictures explain the process."]} ] },
  "Überarbeiten": { mods: ["C1", "D1"],
    de: "Beispiel: Unsere Website ist einige Jahre alt, langsam und am Handy schwer zu lesen. Sie soll schneller laden und klarer sagen, was wir anbieten, damit Besucher nicht abspringen. Die Inhalte sind da, aber zu lang. Der Code liegt vor, eine Beschreibung fehlt. Gut ist es, wenn wir Texte künftig selbst ändern können.",
    en: "Example: Our website is several years old, slow and hard to read on a phone. It should load faster and say more clearly what we offer so that visitors do not leave. The content exists but is too long. We have the code, but no documentation. It is good when we can change the copy ourselves in future.",
    tasks: [
      {"id": "Überarbeiten-1", "mod": "D1", "de": ["Prüfung mit Bericht", "Sie bekommen eine Liste: was gut ist, was zuerst dran ist."], "en": ["Review with report", "You get a list: what is good and what comes first."]},
      {"id": "Überarbeiten-2", "mod": "C4", "de": ["Barrierefreiheit", "Die Seite funktioniert mit Tastatur und Vorleseprogramm."], "en": ["Accessibility", "The site works with keyboard and screen reader."]},
      {"id": "Überarbeiten-3", "mod": "C2", "de": ["Texte kürzen und ordnen", "Aus drei Seiten Text wird eine klare Seite."], "en": ["Shorten and organise copy", "Three pages of text become one clear page."]},
      {"id": "Überarbeiten-4", "mod": "D4", "de": ["Umzug auf neuen Server", "Die Seite zieht um, die Adresse bleibt gleich."], "en": ["Move to a new server", "The site moves, the address stays the same."]},
      {"id": "Überarbeiten-5", "mod": "D4", "de": ["Dokumentation", "Eine Anleitung zeigt, wo Sie was ändern."], "en": ["Documentation", "A guide shows where to change what."]} ] }
};
