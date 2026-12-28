/* Copy & Code Agency – interaktives Onboarding in fünf Schritten (DE/EN).
   Keine Bibliotheken, keine Cookies, keine Fremdaufrufe. Text nur per textContent.
   localStorage nur für Sprache und Auswahl. Persönliche Angaben werden nie gespeichert. */
(function () {
  "use strict";
  // Leer = E-Mail-Programm (mailto). Setzen, sobald ein Formular-Dienst mit EU-Hosting feststeht (POST mit JSON, 2xx = Erfolg).
  var FORM_ENDPOINT = "";
  var MAIL_TO = "andre.schwarz1@t-online.de";
  var CC = window.CC, LAST = 5, current = 0;
  var $ = function (id) { return document.getElementById(id); };
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("ccagency." + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("ccagency." + k, JSON.stringify(v)); } catch (e) { /* ohne Merken weiter */ } }
  };
  var lang = (new URLSearchParams(location.search).get("lang") || store.get("lang") || "de") === "en" ? "en" : "de";
  store.set("lang", lang);
  var L = function (de, en) { return lang === "en" ? en : de; };
  var ids = CC.MODULES.map(function (m) { return m.id; }), known = [];
  CC.TECH.forEach(function (g) { g.items.forEach(function (i) { known.push(i[0]); }); });
  var picked = new Set((store.get("modules") || []).filter(function (x) { return ids.indexOf(x) > -1; }));
  var tech = new Set((store.get("tech") || []).filter(function (x) { return known.indexOf(x) > -1; }));
  var form = $("brief-form"), steps = Array.from(document.querySelectorAll(".step"));
  function node(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
  function range(a) { return a[0] === a[1] ? String(a[0]) : a[0] + "–" + a[1]; }

  // 🧱 Bausteine, Technik, Profile
  function renderModules() {
    ["copy", "code"].forEach(function (kind) {
      var box = $("mods-" + kind); box.textContent = "";
      CC.MODULES.filter(function (m) { return m.kind === kind; }).forEach(function (m) {
        var b = node("button", "module"); b.type = "button"; b.setAttribute("aria-pressed", String(picked.has(m.id)));
        b.append(node("strong", null, m[lang][0]), node("small", null, m[lang][1]), node("small", "example", L("Zum Beispiel: ", "For example: ") + m[lang][2]));
        b.addEventListener("click", function () {
          auto.delete(m.id); if (picked.has(m.id)) { picked.delete(m.id); } else { picked.add(m.id); }
          b.setAttribute("aria-pressed", String(picked.has(m.id))); store.set("modules", Array.from(picked)); live();
        });
        box.appendChild(b);
      });
    });
  }
  function live() {
    var e = CC.estimate(picked);
    $("live-est").textContent = $("scope-est").textContent = e.any ? picked.size + L(" Bausteine · ", " blocks · ") + range(e.days) + L(" Personentage · ", " person-days · ") + range(e.weeks) + L(" Wochen", " weeks")
                                      : L("Noch keine Bausteine gewählt.", "No blocks chosen yet.");
  }

  // 📝 Beispieltext je Hauptziel und Zusatzaufgaben
  var auto = new Set(), used = {}, scope = {}, before = null; // auto = Bausteine, die Beispiel oder Aufgaben mitgewählt haben
  function goalKey() { return form.elements.goal.value; }
  function tasks() { var k = goalKey(); return CC.GOALS[k].tasks.filter(function (x) { return scope[k] && scope[k].has(x.id); }); }
  function isExample(v) { return Object.keys(CC.GOALS).some(function (k) { return CC.GOALS[k].de === v || CC.GOALS[k].en === v; }); }
  function syncModules() {
    auto.forEach(function (id) { picked.delete(id); }); auto = new Set();
    var need = tasks().map(function (x) { return x.mod; }); if (used[goalKey()]) need = need.concat(CC.GOALS[goalKey()].mods);
    need.forEach(function (id) { if (!picked.has(id)) { picked.add(id); auto.add(id); } });
    store.set("modules", Array.from(picked)); renderModules(); live();
  }
  function renderGoal() {
    var k = goalKey(), g = CC.GOALS[k], box = $("scope"); box.textContent = "";
    $("ex-title").textContent = L("Beispieltext: ", "Example text: ") + label("goal"); $("ex-text").textContent = g[lang];
    g.tasks.forEach(function (x) {
      var on = scope[k] && scope[k].has(x.id), b = node("button", "module"); b.type = "button"; b.setAttribute("aria-pressed", String(!!on));
      b.append(node("strong", null, x[lang][0]), node("small", null, x[lang][1]));
      b.addEventListener("click", function () {
        scope[k] = scope[k] || new Set(); if (scope[k].has(x.id)) { scope[k].delete(x.id); } else { scope[k].add(x.id); }
        b.setAttribute("aria-pressed", String(scope[k].has(x.id))); syncModules();
      });
      box.appendChild(b);
    });
  }
  function useExample() {
    var f = form.elements.message, own = f.value.trim(), text = CC.GOALS[goalKey()][lang];
    if (own.indexOf(text) > -1) { $("ex-note").textContent = L("Dieses Beispiel steht schon im Feld.", "This example is already in the field."); return; }
    before = { text: f.value, goal: goalKey(), used: !!used[goalKey()] };
    f.value = own && !isExample(own) ? own + "\n\n" + text : text; // eigener Text bleibt immer erhalten
    used[goalKey()] = true; syncModules(); if (f.getAttribute("aria-invalid")) check(2);
    $("ex-undo").hidden = false;
    $("ex-note").textContent = L("Übernommen. Bitte an Ihr Projekt anpassen. Passende Bausteine sind vorgewählt.", "Copied. Please adapt it to your project. Matching blocks are preselected.");
  }
  function undoExample() {
    if (!before) return;
    form.elements.message.value = before.text; used[before.goal] = before.used; before = null; syncModules();
    $("ex-undo").hidden = true; $("ex-note").textContent = L("Rückgängig gemacht.", "Undone."); $("ex-use").focus();
  }
  (function () { // Doppelklick mit Maus, Doppeltipp am Handy
    var last = 0;
    $("ex-text").addEventListener("click", function (ev) {
      if (ev.timeStamp - last < 450) { last = 0; window.getSelection().removeAllRanges(); useExample(); } else { last = ev.timeStamp; }
    });
  })();
  $("ex-use").addEventListener("click", useExample);
  $("ex-undo").addEventListener("click", undoExample);
  form.elements.message.addEventListener("input", function () { before = null; $("ex-undo").hidden = true; });
  form.elements.goal.addEventListener("change", function () { store.set("goal", goalKey()); $("ex-note").textContent = ""; before = null; $("ex-undo").hidden = true; renderGoal(); syncModules(); });

  function renderTech() {
    var box = $("tech"); box.textContent = "";
    CC.TECH.forEach(function (g) {
      var fs = node("fieldset"), wrap = node("div", "checks"); fs.appendChild(node("legend", null, g.group[lang === "en" ? 1 : 0]));
      g.items.forEach(function (it) {
        var lab = node("label"), cb = node("input"), txt = node("span"); cb.type = "checkbox"; cb.checked = tech.has(it[0]);
        cb.addEventListener("change", function () { if (cb.checked) { tech.add(it[0]); } else { tech.delete(it[0]); } store.set("tech", Array.from(tech)); });
        txt.append(node("strong", null, it[0]), node("small", null, it[lang === "en" ? 2 : 1])); lab.append(cb, txt); wrap.appendChild(lab);
      });
      fs.appendChild(wrap); box.appendChild(fs);
    });
  }
  function renderProfiles() {
    var box = $("profiles"); box.textContent = "";
    CC.PROFILES.forEach(function (p) {
      var c = node("div", "card profile"), ic = node("div", "icon", p.icon), ul = node("ul", "tags"); ic.setAttribute("aria-hidden", "true");
      (lang === "en" && p.skillsEn || p.skills).forEach(function (k) { ul.appendChild(node("li", null, k)); });
      c.append(ic, node("h4", null, p[lang][0]), node("p", null, p[lang][1]), node("p", null, p[lang][2]), ul,
               node("p", "example", L("Was dabei entstehen kann: ", "What this can become: ") + p[lang][3]));
      box.appendChild(c);
    });
  }

  // 🐣 Vier Programme zum Ausprobieren, passend zu den Code-Beispielen in js/daten.js
  function button(text, fn) { var b = node("button", "btn", text); b.type = "button"; b.addEventListener("click", fn); return b; }
  var DEMOS = {
    "JavaScript": function (box, out) {
      var n = 0; out.textContent = L("Warenkorb: 0", "Basket: 0");
      box.appendChild(button(L("In den Warenkorb", "Add to basket"), function () { n = n + 1; out.textContent = L("Warenkorb: ", "Basket: ") + n; }));
    },
    "SQL": function (box, out) {
      var rows = [[4711, L("3. Mai", "3 May"), 40], [4712, L("7. Mai", "7 May"), 15], [4711, L("9. Mai", "9 May"), 25], [4713, L("12. Mai", "12 May"), 60]];
      out.textContent = L("In der Datenbank liegen 4 Rechnungen.", "The database holds 4 invoices.");
      [4711, 4712].forEach(function (k) {
        box.appendChild(button(L("Kunde ", "Customer ") + k, function () {
          out.textContent = rows.filter(function (r) { return r[0] === k; }).map(function (r) { return r[1] + ": " + r[2] + " EUR"; }).join(" · ");
        }));
      });
    },
    "Python": function (box, out) {
      out.textContent = L("3 Rechnungen, davon 2 offen.", "3 invoices, 2 of them open.");
      box.appendChild(button(L("Programm starten", "Run program"), function () {
        out.textContent = L("Rechnung 1: offen, Erinnerung gesendet · Rechnung 2: bezahlt, nichts zu tun · Rechnung 3: offen, Erinnerung gesendet",
                            "Invoice 1: open, reminder sent · Invoice 2: paid, nothing to do · Invoice 3: open, reminder sent");
      }));
    },
    "C#": function (box, out) {
      var lab = node("label", "f", L("Stunden in dieser Woche", "Hours this week")), i = node("input"); i.type = "number"; i.min = "0"; i.max = "168"; i.value = "43"; i.id = "demo-std"; lab.htmlFor = "demo-std";
      function calc() {
        var h = Number(i.value) || 0;
        out.textContent = h > 40 ? L("Überstunden: ", "Overtime: ") + (h - 40) : L("Keine Überstunden.", "No overtime.");
      }
      i.addEventListener("input", calc); box.append(lab, i); calc();
    }
  };
  function renderDemos() {
    var root = $("demos"); root.textContent = "";
    CC.SAMPLES.forEach(function (x) {
      var c = node("div", "card demo"), ctl = node("div", "demo-ctl"), out = node("output"), det = node("details"), pre = node("pre");
      out.setAttribute("aria-live", "polite"); pre.tabIndex = 0; pre.setAttribute("aria-label", L("Code-Beispiel ", "Code sample ") + x.lang);
      pre.appendChild(node("code", null, L(x.code, x.codeEn))); det.append(node("summary", null, L("Code ansehen", "Show the code")), pre);
      c.append(node("h4", null, x.lang), node("p", null, x[lang]), ctl, out, det);
      DEMOS[x.lang](ctl, out); root.appendChild(c);
    });
  }

  // 🧭 Schritte
  var NAMES = [["Start", "Start"], ["Angaben", "Details"], ["Projekt", "Project"], ["Rahmen", "Conditions"], ["Leistungen", "Services"], ["Abschluss", "Finish"]];
  function renderProgress() {
    var nav = $("progress"), ol = nav.querySelector("ol"); nav.hidden = false; ol.textContent = "";
    NAMES.forEach(function (nm, i) {
      if (i === 0) return;
      var li = node("li"), b = node("button"); b.type = "button"; b.append(node("b", null, String(i)), node("span", null, nm[lang === "en" ? 1 : 0])); b.setAttribute("aria-label", i + " " + nm[lang === "en" ? 1 : 0]);
      if (i === current) b.setAttribute("aria-current", "step");
      li.className = i < current ? "done" : ""; b.addEventListener("click", function () { go(i); }); li.appendChild(b); ol.appendChild(li);
    });
    $("progress-text").textContent = current === 0 ? L("Fünf Schritte. Pflicht sind nur vier Angaben.", "Five steps. Only four details are required.")
      : L("Schritt ", "Step ") + current + L(" von ", " of ") + LAST + ": " + NAMES[current][lang === "en" ? 1 : 0];
  }
  function bad(el) {
    if (el.type === "checkbox") return !el.checked;
    var v = el.value.trim(); return !v || (el.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
  }
  function check(i) { // erstes fehlerhaftes Feld eines Schritts oder null
    var first = null;
    steps[i].querySelectorAll("[data-err]").forEach(function (el) {
      var b = bad(el), p = $(el.getAttribute("data-err")); p.hidden = !b;
      if (b) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-errormessage", p.id); first = first || el; } else { el.removeAttribute("aria-invalid"); }
    });
    return first;
  }
  function show(i, focus) {
    current = i; steps.forEach(function (s, k) { s.hidden = k !== i; });
    if (i === LAST) renderReview();
    renderProgress();
    if (focus) { $("st-" + i).focus({ preventScroll: true }); $("progress").scrollIntoView(); }
  }
  function go(to) {
    for (var i = 1; i < to; i++) { var el = check(i); if (el) { show(i, false); el.focus(); return; } }
    if (to !== current) show(to, true);
  }
  document.querySelectorAll("[data-go]").forEach(function (b) { b.addEventListener("click", function () { go(current + Number(b.getAttribute("data-go"))); }); });
  form.addEventListener("input", function (ev) { if (ev.target.getAttribute("aria-invalid")) { check(current); } });
  form.addEventListener("keydown", function (ev) { // Enter in einem Feld = Weiter, nicht Absenden
    if (ev.key === "Enter" && ev.target.tagName === "INPUT" && ev.target.type !== "checkbox" && current < LAST) { ev.preventDefault(); if (ev.target.id !== "demo-std") go(current + 1); }
  });

  // 🔎 Überblick und E-Mail
  function val(n) { return form.elements[n].value.trim(); }
  function label(n) { var o = form.elements[n]; return o.options[o.selectedIndex].textContent; }
  function names() { return CC.MODULES.filter(function (m) { return picked.has(m.id); }).map(function (m) { return m[lang][0]; }); }
  function renderReview() {
    var e = CC.estimate(picked), dl = $("review"); dl.textContent = "";
    [[1, L("Kontakt", "Contact"), [val("name"), val("email"), val("company"), val("phone")]],
     [2, L("Projekt", "Project"), [label("goal"), isExample(val("message")) && L("⚠️ Der Beispieltext ist noch unverändert.", "⚠️ The example text is still unchanged."), val("message")]],
     [2, L("Zusatzaufgaben", "Extra tasks"), tasks().map(function (x) { return x[lang][0]; })],
     [3, L("Rahmen", "Conditions"), [val("budget"), val("maxinvest") && L("höchstens ", "at most ") + val("maxinvest") + " " + label("maxper"), val("timeline"), val("deadline") && L("bis ", "by ") + val("deadline"), label("decider")]],
     [4, L("Leistungen", "Services"), names().concat(Array.from(tech))],
     [4, L("Schätzung", "Estimate"), [e.any && range(e.days) + L(" Personentage, ", " person-days, ") + range(e.weeks) + L(" Wochen", " weeks")]]
    ].forEach(function (r) {
      var dd = node("dd", null, r[2].filter(Boolean).join(" · ") || L("noch leer", "still empty"));
      var b = button(L("Ändern", "Change"), function () { go(r[0]); }); b.setAttribute("aria-label", r[1] + ": " + b.textContent);
      var row = node("div"); row.append(node("dt", null, r[1]), dd, b); dl.appendChild(row);
    });
  }
  function collect() {
    var d = { lang: lang, modules: Array.from(picked).sort(), tech: Array.from(tech), tasks: tasks().map(function (x) { return x.de[0]; }) };
    ["name", "email", "company", "phone", "role", "channel", "reach", "personal", "goal", "message", "budget", "timeline", "maxinvest", "maxper", "deadline", "deadlinetype",
     "decider", "deciderrole", "approval", "devprofile", "devmessage", "technical"].forEach(function (n) { d[n] = val(n); });
    return d;
  }
  function summary(d) {
    var e = CC.estimate(picked), o = function (v) { return v || "-"; };
    return ["KONTAKT", "Name: " + d.name, "E-Mail: " + d.email, "Telefon: " + o(d.phone), "Firma: " + o(d.company), "Rolle: " + d.role, "Kanal: " + d.channel,
      "Erreichbar: " + o(d.reach), "Weitere Angaben: " + o(d.personal),
      "", "PROJEKT", "Hauptziel: " + d.goal, "Idee, Zielgruppe, Kernproblem:" + (isExample(d.message) ? " (Beispieltext, unverändert)" : ""), d.message,
      "Zusatzaufgaben: " + o(d.tasks.join(", ")),
      "", "GELD UND TERMIN", "Preisvorstellung: " + o(d.budget), "Maximale Investition: " + (d.maxinvest ? d.maxinvest + " (" + d.maxper + ")" : "-"),
      "Zeitrahmen: " + o(d.timeline), "Deadline: " + (d.deadline ? d.deadline + " (" + d.deadlinetype + ")" : "-"),
      "", "ENTSCHEIDUNG IM HAUS", "Entscheidet: " + d.decider, "Funktion: " + o(d.deciderrole), "Ablauf der Freigabe: " + o(d.approval),
      "", "LEISTUNGEN", "Bausteine: " + o(d.modules.join(", ")), "Technik: " + o(d.tech.join(", ")),
      "Schätzung: " + (e.any ? range(e.days) + " Personentage, " + range(e.weeks) + " Wochen" : "-"), "Technische Hinweise: " + o(d.technical),
      "", "NACHRICHT AN DIE ENTWICKLUNG", "Für: " + d.devprofile, o(d.devmessage), "", "Sprache: " + d.lang].join("\n");
  }
  function status(ok, text) { var s = $("form-status"); s.className = "status show " + (ok ? "ok" : "err"); s.textContent = text; }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    for (var i = 1; i <= LAST; i++) { var el = check(i); if (el) { if (i !== current) show(i, false); el.focus(); return; } }
    var d = collect(), text = summary(d);
    $("brief-copy").hidden = false; $("brief-text").value = text; $("copy-note").textContent = "";
    if (!FORM_ENDPOINT) {
      location.href = "mailto:" + MAIL_TO + "?subject=" + encodeURIComponent("Briefing: " + d.goal + " – " + (d.company || d.name)) + "&body=" + encodeURIComponent(text.replace(/\n/g, "\r\n"));
      return status(true, L("Noch ist nichts gesendet. Ihr E-Mail-Programm öffnet sich, bitte dort auf Senden tippen. Öffnet sich nichts? Kopieren Sie den Text und senden Sie ihn an ",
                            "Nothing has been sent yet. Your email app opens; please press send there. Nothing opens? Copy the text and send it to ") + MAIL_TO + ".");
    }
    var btn = form.querySelector("button[type=submit]"); btn.disabled = true;
    fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); status(true, L("Danke! Ihre Angaben sind angekommen.", "Thank you! Your details have arrived.")); })
      .catch(function () { status(false, L("Senden hat nicht geklappt. Bitte kopieren Sie den Text und schreiben Sie an ", "Sending failed. Please copy the text and write to ") + MAIL_TO + "."); })
      .finally(function () { btn.disabled = false; });
  });
  $("copy-btn").addEventListener("click", function () {
    var t = $("brief-text"), done = function () { $("copy-note").textContent = L("Kopiert.", "Copied."); };
    t.select();
    if (navigator.clipboard) { navigator.clipboard.writeText(t.value).then(done, function () { $("copy-note").textContent = L("Bitte den markierten Text von Hand kopieren.", "Please copy the selected text by hand."); }); }
    else if (document.execCommand("copy")) { done(); }
  });

  // 🌍 Sprache
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-de]").forEach(function (el) { el.textContent = el.getAttribute("data-" + lang); });
    document.querySelectorAll("[data-de-ph]").forEach(function (el) { el.placeholder = el.getAttribute("data-" + lang + "-ph"); });
    document.querySelectorAll("[data-de-aria]").forEach(function (el) { el.setAttribute("aria-label", el.getAttribute("data-" + lang + "-aria")); });
    document.title = document.querySelector("title").getAttribute("data-" + lang + "-title");
    var t = $("lang-toggle"); t.textContent = lang === "de" ? "EN" : "DE"; t.lang = lang === "de" ? "en" : "de";
    t.setAttribute("aria-label", lang === "de" ? "Switch to English" : "Auf Deutsch umschalten");
    var m = form.elements.message, old = m.value.trim();
    Object.keys(CC.GOALS).forEach(function (k) { if (CC.GOALS[k].de === old || CC.GOALS[k].en === old) m.value = CC.GOALS[k][lang]; });
    renderGoal(); renderModules(); live(); renderTech(); renderProfiles(); renderDemos(); renderProgress(); if (current === LAST) renderReview();
  }
  $("lang-toggle").addEventListener("click", function () { lang = lang === "de" ? "en" : "de"; store.set("lang", lang); applyLang(); });

  if (store.get("goal")) { form.elements.goal.value = store.get("goal"); if (form.elements.goal.selectedIndex < 0) form.elements.goal.selectedIndex = 0; }
  applyLang(); show(0, false);
})();
