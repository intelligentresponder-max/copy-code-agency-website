/* Copy & Code Agency – Vanilla JS: Sprache DE/EN, Baukasten, Rechner, Pre-Flight-Terminal, Briefing.
   Keine Bibliotheken, keine Cookies, keine Fremdaufrufe. localStorage nur für Sprache und Auswahl (try/catch). */
(function () {
  "use strict";

  // Ziel für das Briefing. Leer = Fallback per E-Mail-Programm (mailto). Setzen, sobald ein Formular-Dienst
  // mit EU-Hosting feststeht (z. B. eigener Endpunkt). Erwartet JSON per POST, Antwort 2xx = Erfolg.
  var FORM_ENDPOINT = "";
  var MAIL_TO = "andre.schwarz1@t-online.de";

  // Bausteine, Technik, Profile und Beispiele stehen in js/daten.js
  var MODULES = window.CC.MODULES, TECH = window.CC.TECH, PROFILES = window.CC.PROFILES, SAMPLES = window.CC.SAMPLES;
  var KNOWN = [];
  TECH.forEach(function (g) { g.items.forEach(function (it) { KNOWN.push(it[0]); }); });

  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("ccagency." + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("ccagency." + k, JSON.stringify(v)); } catch (e) { /* Speicher gesperrt: ohne Merken weiter */ } }
  };

  var lang = (new URLSearchParams(location.search).get("lang") || store.get("lang") || "de") === "en" ? "en" : "de";
  var picked = new Set(store.get("modules") || []);
  var tech = new Set((store.get("tech") || []).filter(function (t) { return KNOWN.indexOf(t) > -1; }));
  var $ = function (id) { return document.getElementById(id); };
  var L = function (de, en) { return lang === "en" ? en : de; };

  // 🌍 Sprache
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-de]").forEach(function (el) { el.textContent = el.getAttribute("data-" + lang); });
    document.querySelectorAll("[data-de-ph]").forEach(function (el) { el.setAttribute("placeholder", el.getAttribute("data-" + lang + "-ph")); });
    document.querySelectorAll("[data-de-aria]").forEach(function (el) { el.setAttribute("aria-label", el.getAttribute("data-" + lang + "-aria")); });
    var t = $("lang-toggle");
    t.textContent = lang === "de" ? "EN" : "DE";
    t.setAttribute("lang", lang === "de" ? "en" : "de");
    t.setAttribute("aria-label", lang === "de" ? "Switch to English" : "Auf Deutsch umschalten");
    document.title = L("Copy & Code Agency – Conversion Copy und Software nach Maß aus Frankfurt",
                       "Copy & Code Agency – Conversion copy and custom software from Frankfurt");
    renderModules(); renderTech(); renderProfiles(); renderSamples(); update();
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
        var ex = document.createElement("small"); ex.className = "example"; ex.textContent = L("Zum Beispiel: ", "For example: ") + m[lang][2];
        b.append(tag, s, sm, ex);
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
        var cb = document.createElement("input"); cb.type = "checkbox"; cb.value = it[0]; cb.checked = tech.has(it[0]);
        cb.addEventListener("change", function () { cb.checked ? tech.add(it[0]) : tech.delete(it[0]); store.set("tech", Array.from(tech)); update(); });
        var txt = document.createElement("span"), nm = document.createElement("strong"), ex = document.createElement("small");
        nm.textContent = it[0]; ex.textContent = it[lang === "en" ? 2 : 1]; txt.append(nm, ex);
        lab.append(cb, txt); wrap.appendChild(lab);
      });
      fs.appendChild(wrap); box.appendChild(fs);
    });
  }

  // 🧑‍💻 Profile ohne Namen und Code-Beispiele für Neulinge
  function node(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function renderProfiles() {
    var box = $("profiles"); box.textContent = "";
    PROFILES.forEach(function (p) {
      var c = node("div", "card profile"), ic = node("div", "icon", p.icon); ic.setAttribute("aria-hidden", "true");
      var ul = node("ul", "tags"); (lang === "en" && p.skillsEn || p.skills).forEach(function (k) { ul.appendChild(node("li", null, k)); });
      c.append(ic, node("h4", null, p[lang][0]), node("p", null, p[lang][1]), node("p", null, p[lang][2]), ul,
               node("p", "example", L("Was dabei entstehen kann: ", "What this can become: ") + p[lang][3]));
      box.appendChild(c);
    });
  }
  function renderSamples() {
    var box = $("samples"); box.textContent = "";
    SAMPLES.forEach(function (x) {
      var f = node("figure", "sample"), pre = node("pre"); pre.tabIndex = 0; pre.appendChild(node("code", null, L(x.code, x.codeEn)));
      pre.setAttribute("aria-label", L("Code-Beispiel ", "Code sample ") + x.lang);
      var cap = node("figcaption"); cap.append(node("strong", null, x.lang + ": "), document.createTextNode(x[lang]));
      f.append(pre, cap); box.appendChild(f);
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
    var money = data.maxinvest ? data.maxinvest + " (" + data.maxper + ")" : "-";
    return [
      "KONTAKT", "Name: " + data.name, "E-Mail: " + data.email, "Telefon: " + (data.phone || "-"), "Firma: " + (data.company || "-"),
      "Rolle: " + data.role, "Kanal: " + data.channel, "Erreichbar: " + (data.reach || "-"), "Weitere Angaben: " + (data.personal || "-"),
      "", "PROJEKT", "Hauptziel: " + data.goal, "Bausteine: " + (data.modules.join(", ") || "-"), "Stack: " + (data.tech.join(", ") || "-"),
      "Schätzung: " + (e.any ? range(e.days) + " Personentage, " + range(e.weeks) + " Wochen" : "-"), "Idee, Zielgruppe, Kernproblem:", data.message,
      "", "GELD UND TERMIN", "Preisvorstellung: " + (data.budget || "-"), "Maximale Investition: " + money,
      "Zeitrahmen: " + (data.timeline || "-"), "Deadline: " + (data.deadline ? data.deadline + " (" + data.deadlinetype + ")" : "-"),
      "", "ENTSCHEIDUNG IM HAUS", "Entscheidet: " + data.decider, "Funktion: " + (data.deciderrole || "-"), "Ablauf der Freigabe: " + (data.approval || "-"),
      "", "NACHRICHT AN DIE ENTWICKLUNG", "Für: " + data.devprofile, data.devmessage || "-", "", "Technische Hinweise: " + (data.technical || "-"), "Sprache: " + data.lang
    ].join("\n");
  }
  function show(ok, text) {
    var s = $("form-status"); s.className = "status show " + (ok ? "ok" : "err"); s.textContent = text;
  }

  $("brief-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = ev.target, el = f.elements;
    var data = {
      name: el.name.value.trim(), email: el.email.value.trim(), phone: el.phone.value.trim(), company: el.company.value.trim(), role: el.role.value,
      goal: el.goal.value, channel: el.channel.value, timeline: el.timeline.value.trim(), budget: el.budget.value.trim(),
      reach: el.reach.value.trim(), personal: el.personal.value.trim(), maxinvest: el.maxinvest.value.trim(), maxper: el.maxper.value,
      deadline: el.deadline.value, deadlinetype: el.deadlinetype.value, decider: el.decider.value, deciderrole: el.deciderrole.value.trim(),
      approval: el.approval.value.trim(), devprofile: el.devprofile.value, devmessage: el.devmessage.value.trim(),
      message: el.message.value.trim(), technical: el.technical.value.trim(), modules: Array.from(picked).sort(), tech: Array.from(tech), lang: lang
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
      $("brief-copy").hidden = false; $("brief-text").value = summary(data);
      return show(true, L("Ihr E-Mail-Programm öffnet sich mit dem fertigen Briefing. Bitte dort auf Senden tippen. Öffnet sich nichts oder fehlt Text? Dann kopieren Sie das Briefing hier und senden es an " + MAIL_TO + ".", "Your email app opens with the brief filled in. Please press send there. Nothing opens or text is missing? Copy the brief here and send it to " + MAIL_TO + "."));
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

  // 📋 Briefing kopieren (falls das E-Mail-Programm lange Texte kürzt)
  $("copy-btn").addEventListener("click", function () {
    var t = $("brief-text"), done = function () { $("copy-note").textContent = L("Kopiert.", "Copied."); };
    t.select();
    if (navigator.clipboard) { navigator.clipboard.writeText(t.value).then(done, function () { $("copy-note").textContent = L("Bitte den markierten Text von Hand kopieren.", "Please copy the selected text by hand."); }); }
    else if (document.execCommand("copy")) { done(); }
  });

  // 🧩 Leistungs-Karten: Ziel und passende Bausteine vorwählen, dann zum Baukasten springen (Link-Ziel #baukasten)
  document.querySelectorAll(".card-link").forEach(function (a) {
    a.addEventListener("click", function () {
      picked = new Set(a.getAttribute("data-mods").split(","));
      store.set("modules", Array.from(picked));
      var goal = $("f-goal"); if (goal) goal.value = a.getAttribute("data-goal");
      renderModules(); update();
    });
  });

  $("lang-toggle").addEventListener("click", function () {
    lang = lang === "de" ? "en" : "de"; store.set("lang", lang); applyLang();
  });

  applyLang();
})();
