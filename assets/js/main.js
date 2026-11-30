/* Praxis-Webseite – kleine Helfer (Menü, Kopfzeile, Formularmeldungen) */
(function () {
  "use strict";

  // Mobiles Menü
  var knopf = document.querySelector(".menu-knopf");
  var nav = document.getElementById("hauptnavigation");
  if (knopf && nav) {
    var setzen = function (offen) {
      knopf.setAttribute("aria-expanded", String(offen));
      knopf.querySelector(".menu-knopf__text").textContent = offen ? "Schließen" : "Menü";
      nav.classList.toggle("ist-offen", offen);
    };
    knopf.addEventListener("click", function () {
      setzen(knopf.getAttribute("aria-expanded") !== "true");
    });
    // Nach dem Antippen eines Menüpunkts Menü schließen (Sprung innerhalb der Seite)
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setzen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("ist-offen")) {
        setzen(false);
        knopf.focus();
      }
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (m) {
      if (m.matches) setzen(false);
    });
  }

  // Linie unter der Kopfzeile beim Scrollen
  var kopf = document.querySelector(".kopf");
  if (kopf) {
    var pruefen = function () { kopf.classList.toggle("ist-gescrollt", window.scrollY > 8); };
    pruefen();
    window.addEventListener("scroll", pruefen, { passive: true });
  }

  // Menüpunkt des gerade sichtbaren Kapitels markieren
  var punkte = Array.prototype.map.call(document.querySelectorAll('.nav a[href^="#"]'), function (link) {
    return { link: link, ziel: document.getElementById(link.getAttribute("href").slice(1)) };
  }).filter(function (p) { return p.ziel; });
  if (punkte.length) {
    var markieren = function () {
      var aktiv = punkte[0];
      punkte.forEach(function (p) {
        if (p.ziel.getBoundingClientRect().top <= window.innerHeight * 0.35) aktiv = p;
      });
      punkte.forEach(function (p) {
        if (p === aktiv) p.link.setAttribute("aria-current", "true");
        else p.link.removeAttribute("aria-current");
      });
    };
    markieren();
    window.addEventListener("scroll", markieren, { passive: true });
    window.addEventListener("resize", markieren);
  }

  // "Mehr erfahren": alle Beschreibungen einer Liste gemeinsam auf- und zuklappen
  // (ohne JavaScript bleiben die Texte einfach sichtbar)
  document.querySelectorAll(".btn--mehr").forEach(function (mehr) {
    var liste = document.getElementById(mehr.getAttribute("aria-controls"));
    if (!liste) return;
    var stellen = function (offen) {
      liste.classList.toggle("ist-zu", !offen);
      mehr.setAttribute("aria-expanded", String(offen));
      mehr.textContent = offen ? "Weniger anzeigen" : "Mehr erfahren";
    };
    mehr.hidden = false;
    stellen(false);
    mehr.addEventListener("click", function () {
      var offen = mehr.getAttribute("aria-expanded") !== "true";
      stellen(offen);
      if (!offen) mehr.scrollIntoView({ block: "nearest" });
    });
  });

  // Rückmeldung nach dem Absenden des Kontaktformulars (index.html?status=...)
  var status = new URLSearchParams(window.location.search).get("status");
  if (status) {
    var meldung = document.getElementById("meldung-" + (status === "ok" ? "ok" : "fehler"));
    if (meldung) {
      meldung.hidden = false;
      meldung.setAttribute("tabindex", "-1");
      meldung.focus();
    }
  }

  // Jahreszahl im Fuß
  var jahr = document.getElementById("jahr");
  if (jahr) jahr.textContent = new Date().getFullYear();
})();
