/* =========================================================
   menu.js – Header mit Logo + Hamburger-Menü für ALLE Seiten
   Einbinden mit einer einzigen Zeile im <head>:
     <script src="js/menu.js" defer></script>        (Startseite)
     <script src="../js/menu.js" defer></script>     (Seiten in /pages)
   Das CSS (css/menu.css) wird automatisch mitgeladen.
   Neue Seite ins Menü? -> Nur hier in "seiten" eintragen.
   ========================================================= */

// 1) Alle Seiten im Menü. trenner: true = Linie davor
const seiten = [
  { titel: "Startseite",  link: "index.html" },
  { titel: "Gründung",    link: "pages/gruendung.html" },
  { titel: "Aufstieg",    link: "pages/aufstieg.html" },
  { titel: "Skandale",    link: "pages/skandale.html" },
  { titel: "Untergang",   link: "pages/untergang.html" },
  { titel: "Wirtschaft der CS",   link: "pages/aktie.html" },
  { titel: "Die Gruppe",  link: "pages/team.html" },
  { titel: "Quellen",     link: "pages/quellen.html", trenner: true },
  { titel: "Impressum",   link: "pages/impressum.html" },
  { titel: "Datenschutz", link: "pages/datenschutz.html" }
];

// 2) Hauptordner der Website herausfinden (menu.js liegt in /js, also eins höher)
const hauptordner = new URL("../", document.currentScript.src);

// 3) Das CSS fürs Menü automatisch laden (muss nicht in jede Seite geschrieben werden)
const menuCss = document.createElement("link");
menuCss.rel = "stylesheet";
menuCss.href = new URL("css/menu.css?v=2", hauptordner).href;
document.head.appendChild(menuCss);

document.addEventListener("DOMContentLoaded", function () {

  // 4) Links zusammenbauen ("/" zählt auch als Startseite)
  let aktuelleSeite = window.location.href.split("#")[0].split("?")[0];
  if (aktuelleSeite.endsWith("/")) aktuelleSeite += "index.html";

  let links = "";
  for (const seite of seiten) {
    const ziel = new URL(seite.link, hauptordner).href;
    if (seite.trenner) links += `<li class="trenner"></li>`;
    const aKlasse = ziel === aktuelleSeite ? ' class="aktiv"' : "";
    links += `<li><a href="${ziel}"${aKlasse}>${seite.titel}</a></li>`;
  }

  const startseite = new URL("index.html", hauptordner).href;
  const logo = new URL("img/logo.png", hauptordner).href;

  // 5) Der Header
  const headerHTML = `
    <header class="site-header">
      <a href="${startseite}">
        <img class="site-logo" alt="Credit Suisse Logo" src="${logo}">
      </a>

      <div class="off-screen-menu" id="off-screen-menu">
        <ul>${links}</ul>
      </div>

      <nav>
        <div class="ham-menu" role="button" tabindex="0"
             aria-label="Menü öffnen" aria-controls="off-screen-menu" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
    </header>
  `;

  // 6) Header ganz oben im <body> einfügen
  document.body.insertAdjacentHTML("afterbegin", headerHTML);

  // 7) Öffnen / Schliessen
  const hamMenu = document.querySelector(".ham-menu");
  const offScreenMenu = document.querySelector(".off-screen-menu");

  function umschalten(offen) {
    hamMenu.classList.toggle("active", offen);
    offScreenMenu.classList.toggle("active", offen);
    hamMenu.setAttribute("aria-expanded", offen);
    hamMenu.setAttribute("aria-label", offen ? "Menü schliessen" : "Menü öffnen");
  }

  hamMenu.addEventListener("click", () => umschalten(!hamMenu.classList.contains("active")));

  // auch mit Tastatur bedienbar (Enter / Leertaste, Escape schliesst)
  hamMenu.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      umschalten(!hamMenu.classList.contains("active"));
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") umschalten(false);
  });

  // Klick neben das offene Menü schliesst es
  document.addEventListener("click", e => {
    if (offScreenMenu.classList.contains("active") && !e.target.closest(".off-screen-menu, .ham-menu")) {
      umschalten(false);
    }
  });
});
