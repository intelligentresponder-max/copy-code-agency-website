/* Copy & Code Agency – Vanilla JS: Sprache DE/EN, Baukasten, Rechner, Pre-Flight-Terminal, Briefing.
   Keine Bibliotheken, keine Cookies, keine Fremdaufrufe. localStorage nur für Sprache und Auswahl (try/catch). */
(function () {
  "use strict";

  // Ziel für das Briefing. Leer = Fallback per E-Mail-Programm (mailto). Setzen, sobald ein Formular-Dienst
  // mit EU-Hosting feststeht (z. B. eigener Endpunkt). Erwartet JSON per POST, Antwort 2xx = Erfolg.
  var FORM_ENDPOINT = "";
  var MAIL_TO = "andre.schwarz1@t-online.de";

  // Bausteine mit Aufwand in Personentagen [min, max]. Richtwerte, gleiche IDs wie vorlagen/angebot-baukasten.md.
  var MODULES = [
    { id: "C1", kind: "copy", min: 1, max: 2, de: ["Hero-Messaging", "Headline, Subline, Call-to-Action"], en: ["Hero messaging", "Headline, subline, call to action"] },
    { id: "C2", kind: "copy", min: 2, max: 4, de: ["Landingpage-Texte", "Alle Abschnitte einer Verkaufsseite"], en: ["Landing page copy", "Every section of a sales page"] },
    { id: "C3", kind: "copy", min: 2, max: 3, de: ["E-Mail-Funnel", "Willkommens- oder Verkaufsstrecke"], en: ["Email funnel", "Welcome or sales sequence"] },
    { id: "C4", kind: "copy", min: 1, max: 2, de: ["Pitch-Deck-Texte", "Folientexte für Investoren oder Kunden"], en: ["Pitch deck copy", "Slide copy for investors or clients"] },
    { id: "C5", kind: "copy", min: 1, max: 2, de: ["UI-Microcopy", "Buttons, Fehlermeldungen, Onboarding"], en: ["UI microcopy", "Buttons, error messages, onboarding"] },
    { id: "D1", kind: "code", min: 5, max: 10, de: ["Fullstack-Web-App", "Frontend, Backend, Login"], en: ["Full-stack web app", "Frontend, backend, login"] },
    { id: "D2", kind: "code", min: 3, max: 6, de: ["REST/GraphQL-API", "Schnittstellen mit Authentifizierung"], en: ["REST/GraphQL API", "Endpoints with authentication"] },
    { id: "D3", kind: "code", min: 2, max: 4, de: ["Datenbank-Setup", "Datenmodell, Migrationen, Backups"], en: ["Database setup", "Data model, migrations, backups"] },
    { id: "D4", kind: "code", min: 2, max: 3, de: ["Hosting und Deployment", "EU-Hosting, Docker, automatische Tests"], en: ["Hosting and deployment", "EU hosting, Docker, automated tests"] },
    { id: "D5", kind: "code", min: 3, max: 6, de: ["KI-Integration", "KI-Funktion mit klarem Datenfluss"], en: ["AI integration", "AI feature with a clear data flow"] },
    { id: "D6", kind: "code", min: 4, max: 8, de: ["Dashboard", "Kennzahlen und Datenquellen"], en: ["Dashboard", "Metrics and data sources"] },
    { id: "D7", kind: "code", min: 1, max: 2, de: ["Formular-Anbindung", "Formulare mit Prüfung und Versand"], en: ["Form integration", "Forms with validation and delivery"] }
  ];

  var TECH = [
    { group: ["Sprachen und Laufzeit", "Languages and runtime"], items: ["TypeScript / Node.js", "Python (FastAPI / Django)", "Go", "Vanilla HTML5 / CSS / JS"] },
    { group: ["Frontend", "Frontend"], items: ["Next.js / React", "Vue.js / Nuxt", "Tailwind CSS", "Web Components"] },
    { group: ["Datenbanken und Cache", "Databases and cache"], items: ["PostgreSQL", "Redis", "SQLite", "Supabase / Firebase"] },
    { group: ["Infrastruktur und Qualität", "Infrastructure and quality"], items: ["Docker", "Vercel / Cloud", "Hetzner / Bare Metal", "TDD (PyTest / Jest)", "WCAG 2.1 AA", "DSGVO / GDPR"] }
  ];

  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("ccagency." + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("ccagency." + k, JSON.stringify(v)); } catch (e) { /* Speicher gesperrt: ohne Merken weiter */ } }
  };

  var lang = (new URLSearchParams(location.search).get("lang") || store.get("lang") || "de") === "en" ? "en" : "de";
  var picked = new Set(store.get("modules") || []);
  var tech = new Set(store.get("tech") || []);
  var $ = function (id) { return document.getElementById(id); };
  var L = function (de, en) { return lang === "en" ? en : de; };

  // 🌍 Sprache
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-de]").forEach(function (el) { el.textContent = el.getAttribute("data-" + lang); });
    document.querySelectorAll("[data-de-aria]").forEach(function (el) { el.setAttribute("aria-label", el.getAttribute("data-" + lang + "-aria")); });
    var t = $("lang-toggle");
    t.textContent = lang === "de" ? "EN" : "DE";
    t.setAttribute("lang", lang === "de" ? "en" : "de");
    t.setAttribute("aria-label", lang === "de" ? "Switch to English" : "Auf Deutsch umschalten");
    document.title = L("Copy & Code Agency – Conversion Copy und Software nach Maß aus Frankfurt",
                       "Copy & Code Agency – Conversion copy and custom software from Frankfurt");
    renderModules(); renderTech(); update();
  }

  // 🧱 Baukasten
  function renderModules() {
    ["copy", "code"].forEach(function (kind) {
      var box = $("mods-" + kind);
      box.textContent = "";
      MODULES.filter(function (m) { return m.kind === kind; }).forEach(function (m) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "module";
        b.setAttribute("aria-pressed", picked.has(m.id) ? "true" : "false");
        var tag = document.createElement("span"); tag.className = "tag"; tag.textContent = m.id;
        var s = document.createElement("strong"); s.textContent = m[lang][0];
        var sm = document.createElement("small"); sm.textContent = m[lang][1];
        b.append(tag, s, sm);
        b.addEventListener("click", function () {
          picked.has(m.id) ? picked.delete(m.id) : picked.add(m.id);
          b.setAttribute("aria-pressed", picked.has(m.id) ? "true" : "false");
          store.set("modules", Array.from(picked)); update();
        });
        box.appendChild(b);
      });
    });
  }

  function renderTech() {
    var box = $("tech"); box.textContent = "";
    TECH.forEach(function (g) {
      var fs = document.createElement("fieldset");
      var lg = document.createElement("legend"); lg.textContent = g.group[lang === "en" ? 1 : 0]; fs.appendChild(lg);
      var wrap = document.createElement("div"); wrap.className = "checks";
      g.items.forEach(function (it) {
        var lab = document.createElement("label");
        var cb = document.createElement("input"); cb.type = "checkbox"; cb.value = it; cb.checked = tech.has(it);
        cb.addEventListener("change", function () { cb.checked ? tech.add(it) : tech.delete(it); store.set("tech", Array.from(tech)); update(); });
        lab.append(cb, document.createTextNode(it)); wrap.appendChild(lab);
      });
      fs.appendChild(wrap); box.appendChild(fs);
    });
  }

  // 🧮 Rechner: Copy und Code laufen parallel, plus 1 Woche Briefing und Konzept.
  function estimate() {
    var c = [0, 0], d = [0, 0];
    MODULES.forEach(function (m) {
      if (!picked.has(m.id)) return;
      var t = m.kind === "copy" ? c : d; t[0] += m.min; t[1] += m.max;
    });
    var days = [c[0] + d[0], c[1] + d[1]];
    var weeks = [Math.ceil(Math.max(c[0], d[0]) / 5) + 1, Math.ceil(Math.max(c[1], d[1]) / 5) + 1];
    return { days: days, weeks: weeks, any: picked.size > 0 };
  }
  function range(a) { return a[0] === a[1] ? String(a[0]) : a[0] + "–" + a[1]; }

  // 🖥️ Pre-Flight-Terminal
  function update() {
    var e = estimate();
    $("est-days").textContent = e.any ? range(e.days) : "–";
    $("est-weeks").textContent = e.any ? range(e.weeks) : "–";
    var names = MODULES.filter(function (m) { return picked.has(m.id); }).map(function (m) { return m.id + " " + m[lang][0]; });
    var lines = ["$ preflight --check"];
    if (!e.any) {
      lines.push(L("> Bereit. Bitte mindestens einen Baustein wählen.", "> Ready. Please pick at least one block."));
    } else {
      lines.push(L("> Bausteine: ", "> Blocks: ") + names.length);
      names.forEach(function (n) { lines.push("  ✓ " + n); });
      lines.push(L("> Stack: ", "> Stack: ") + (tech.size ? Array.from(tech).join(", ") : L("offen (wir schlagen vor)", "open (we'll suggest)")));
      lines.push(L("> Aufwand: ", "> Effort: ") + range(e.days) + L(" Personentage", " person-days"));
      lines.push(L("> Dauer: ", "> Duration: ") + range(e.weeks) + L(" Wochen (Schätzung)", " weeks (estimate)"));
      var hasCode = names.some(function (n) { return n.charAt(0) === "D"; });
      var hasCopy = names.some(function (n) { return n.charAt(0) === "C"; });
      if (hasCode && !hasCopy) lines.push(L("! Hinweis: ohne Copy-Baustein fehlen Texte für die Oberfläche.", "! Note: without a copy block the interface has no copy."));
      lines.push(L("> Status: bereit zum Briefing ✓", "> Status: ready for briefing ✓"));
    }
    $("terminal").textContent = lines.join("\n");
  }

  // 📨 Briefing senden
  function summary(data) {
    var e = estimate();
    return [
      "Name: " + data.name, "E-Mail: " + data.email, "Firma: " + (data.company || "-"), "Rolle: " + (data.role || "-"),
      "Hauptziel: " + data.goal, "Kanal: " + data.channel, "Zeitrahmen: " + data.timeline, "Budget: " + data.budget,
      "Bausteine: " + (data.modules.join(", ") || "-"), "Stack: " + (data.tech.join(", ") || "-"),
      "Schätzung: " + (e.any ? range(e.days) + " Personentage, " + range(e.weeks) + " Wochen" : "-"),
      "Sprache: " + data.lang, "", "Nachricht:", data.message
    ].join("\n");
  }
  function show(ok, text) {
    var s = $("form-status"); s.className = "status show " + (ok ? "ok" : "err"); s.textContent = text;
  }

  $("brief-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = ev.target, el = f.elements;
    var data = {
      name: el.name.value.trim(), email: el.email.value.trim(), company: el.company.value.trim(), role: el.role.value.trim(),
      goal: el.goal.value, channel: el.channel.value, timeline: el.timeline.value, budget: el.budget.value,
      message: el.message.value.trim(), modules: Array.from(picked).sort(), tech: Array.from(tech), lang: lang
    };
    if (!data.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) || !data.message) {
      return show(false, L("Bitte Name, eine gültige E-Mail-Adresse und eine kurze Beschreibung angeben.", "Please enter your name, a valid email address and a short description."));
    }
    if (!$("f-consent").checked) {
      return show(false, L("Bitte der Verarbeitung Ihrer Angaben zustimmen.", "Please agree to the processing of your details."));
    }
    var btn = f.querySelector("button[type=submit]"); btn.disabled = true;
    if (!FORM_ENDPOINT) {
      var subject = encodeURIComponent("Briefing: " + data.goal + " – " + (data.company || data.name));
      location.href = "mailto:" + MAIL_TO + "?subject=" + subject + "&body=" + encodeURIComponent(summary(data));
      btn.disabled = false;
      return show(true, L("Ihr E-Mail-Programm öffnet sich mit dem fertigen Briefing. Bitte dort auf Senden tippen.", "Your email app opens with the brief filled in. Please press send there."));
    }
    fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        show(true, L("Danke! Ihr Briefing ist angekommen. Wir melden uns innerhalb von 24 Stunden (werktags).", "Thank you! Your brief has arrived. We'll get back to you within 24 hours (business days)."));
        f.reset();
      })
      .catch(function () {
        show(false, L("Senden hat nicht geklappt. Bitte schreiben Sie an " + MAIL_TO + ".", "Sending failed. Please write to " + MAIL_TO + "."));
      })
      .finally(function () { btn.disabled = false; });
  });

  $("lang-toggle").addEventListener("click", function () {
    lang = lang === "de" ? "en" : "de"; store.set("lang", lang); applyLang();
  });

  applyLang();
})();
