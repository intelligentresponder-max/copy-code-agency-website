/* Gemeinsame Logik für Ideen-Seite und Blog: Sprache DE/EN, Ideenkatalog rendern.
   Keine Bibliotheken, keine Fremdaufrufe. Text nur per textContent. localStorage nur für die Sprache, in try/catch. */
(function () {
  "use strict";
  var KEY = "ccagency.lang";
  function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* ohne Merken weiter */ } }
  var q = new URLSearchParams(location.search).get("lang");
  var lang = (q || read() || "de") === "en" ? "en" : "de";

  write(lang); // Sprache aus dem Link für die nächsten Seiten merken

  var LABELS = {
    z: ["Für wen", "Who it is for"], a: ["App", "App"], s: ["Software und Technik", "Software and tech"],
    w: ["Workflow", "Workflow"], m: ["Erlösmodell", "Revenue model"], r: ["Hinweise und Risiken", "Notes and risks"],
    more: ["Mehr dazu im Blog →", "More on the blog →"], toc: ["Inhalt", "Contents"]
  };
  function L(pair) { return pair[lang === "en" ? 1 : 0]; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

  function renderIdeas() {
    var root = document.getElementById("ideas-root");
    var tocRoot = document.getElementById("ideas-toc");
    if (!root || !window.IDEAS) { return; }
    var counter = document.getElementById("ideas-count");
    if (counter) { counter.textContent = String(window.IDEAS.length); }
    root.textContent = "";
    if (tocRoot) { tocRoot.textContent = ""; }
    var n = 0;
    window.IDEA_GROUPS.forEach(function (grp, gi) {
      var sec = el("section", "idea-group");
      sec.id = "gruppe-" + (gi + 1);
      var h = el("h2");
      var ic = el("span", "ico", grp[0]); ic.setAttribute("aria-hidden", "true");
      h.appendChild(ic); h.appendChild(document.createTextNode(" " + L([grp[1], grp[2]])));
      sec.appendChild(h);
      var tocItem = null;
      if (tocRoot) {
        tocItem = el("li");
        var ga = el("a", null, L([grp[1], grp[2]])); ga.href = "#gruppe-" + (gi + 1);
        tocItem.appendChild(ga);
        tocItem.appendChild(el("ol", "toc-sub"));
        tocRoot.appendChild(tocItem);
      }
      window.IDEAS.forEach(function (idea) {
        if (idea.g !== gi) { return; }
        n += 1;
        var d = idea[lang];
        var det = el("details", "idea");
        det.id = "idee-" + n;
        var sum = el("summary");
        var num = el("span", "num", String(n)); sum.appendChild(num);
        var si = el("span", "ico", idea.i); si.setAttribute("aria-hidden", "true"); sum.appendChild(si);
        sum.appendChild(el("span", "t", d.t));
        det.appendChild(sum);
        var body = el("div", "idea-body");
        body.appendChild(el("p", "idea-lead", d.p));
        var dl = el("dl");
        ["z", "a", "s"].forEach(function (k) { dl.appendChild(el("dt", null, L(LABELS[k]))); dl.appendChild(el("dd", null, d[k])); });
        dl.appendChild(el("dt", null, L(LABELS.w)));
        var dd = el("dd"); var ol = el("ol", "flow");
        d.w.forEach(function (s) { ol.appendChild(el("li", null, s)); });
        dd.appendChild(ol); dl.appendChild(dd);
        ["m", "r"].forEach(function (k) { dl.appendChild(el("dt", null, L(LABELS[k]))); dl.appendChild(el("dd", null, d[k])); });
        body.appendChild(dl);
        if (idea.href) {
          var a = el("a", "btn", L(LABELS.more)); a.href = idea.href; body.appendChild(a);
        }
        det.appendChild(body);
        sec.appendChild(det);
        if (tocItem) {
          var li = el("li"); var la = el("a", null, d.t); la.href = "#idee-" + n; li.appendChild(la);
          tocItem.lastChild.appendChild(li);
        }
      });
      root.appendChild(sec);
    });
    if (location.hash) {
      var t = document.querySelector(location.hash);
      if (t && t.tagName === "DETAILS") { t.open = true; }
    }
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-de]").forEach(function (e) { e.textContent = e.getAttribute("data-" + lang); });
    document.querySelectorAll("[data-de-aria]").forEach(function (e) { e.setAttribute("aria-label", e.getAttribute("data-" + lang + "-aria")); });
    document.querySelectorAll("[data-de-title]").forEach(function (e) { document.title = e.getAttribute("data-" + lang + "-title"); });
    var t = document.getElementById("lang-toggle");
    if (t) {
      t.textContent = lang === "de" ? "EN" : "DE";
      t.setAttribute("lang", lang === "de" ? "en" : "de");
      t.setAttribute("aria-label", lang === "de" ? "Switch to English" : "Auf Deutsch umschalten");
    }
    renderIdeas();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var t = document.getElementById("lang-toggle");
    if (t) { t.addEventListener("click", function () { lang = lang === "de" ? "en" : "de"; write(lang); applyLang(); }); }
    applyLang();
  });
})();
