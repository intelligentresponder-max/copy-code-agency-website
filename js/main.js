/* Copy & Code Agency – Vanilla JS: Sprache DE/EN, Baukasten, Rechner, Pre-Flight-Terminal. Das Formular steht in js/onboarding.js.
   Keine Bibliotheken, keine Cookies, keine Fremdaufrufe. localStorage nur für Sprache und Auswahl (try/catch). */
(function () {
  "use strict";

  // Bausteine, Technik, Profile und Beispiele stehen in js/daten.js
  var MODULES = window.CC.MODULES, TECH = window.CC.TECH, estimate = window.CC.estimate;
  var KNOWN = [];
  TECH.forEach(function (g) { g.items.forEach(function (it) { KNOWN.push(it[0]); }); });

  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("ccagency." + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("ccagency." + k, JSON.stringify(v)); } catch (e) { /* Speicher gesperrt: ohne Merken weiter */ } }
  };

  var lang = (new URLSearchParams(location.search).get("lang") || store.get("lang") || "de") === "en" ? "en" : "de";
  store.set("lang", lang); // Sprache aus dem Link für die nächsten Seiten merken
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
    renderModules(); update();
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

  // 🧮 Rechner: Copy und Code laufen parallel, plus 1 Woche Briefing und Konzept.
  function range(a) { return a[0] === a[1] ? String(a[0]) : a[0] + "–" + a[1]; }

  // 🖥️ Pre-Flight-Terminal
  function update() {
    var e = estimate(picked);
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

  // 🧩 Leistungs-Karten: Ziel und passende Bausteine vorwählen, dann zum Baukasten springen (Link-Ziel #baukasten)
  document.querySelectorAll(".card-link").forEach(function (a) {
    a.addEventListener("click", function () {
      picked = new Set(a.getAttribute("data-mods").split(","));
      store.set("modules", Array.from(picked));
      store.set("goal", a.getAttribute("data-goal"));
      renderModules(); update();
    });
  });

  $("lang-toggle").addEventListener("click", function () {
    lang = lang === "de" ? "en" : "de"; store.set("lang", lang); applyLang();
  });

  applyLang();
})();
