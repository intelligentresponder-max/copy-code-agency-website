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
