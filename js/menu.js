
const seiten = [
  { titel: "Startseite", link: "index.html" },
  { titel: "Gründung",   link: "pages/gruendung.html" },
  { titel: "Aufstieg",   link: "pages/aufstieg.html" },
  { titel: "Skandale",   link: "pages/skandale.html" },
  { titel: "Untergang",  link: "pages/untergang.html" },
  { titel: "Die Aktie",  link: "pages/aktie.html" },
  { titel: "Die Gruppe", link: "pages/team.html" }
];

// 2) Hauptordner der Website herausfinden.
const hauptordner = new URL("../", document.currentScript.src);

// 3) Das CSS fürs Menü automatisch laden (muss nicht in jede Seite geschrieben werden)
const menuCss = document.createElement("link");
menuCss.rel = "stylesheet";
menuCss.href = new URL("css/menu.css", hauptordner).href;
document.head.appendChild(menuCss);

document.addEventListener("DOMContentLoaded", function () {

  // 4) Links zusammenbauen
  const aktuelleSeite = window.location.href.split("#")[0].split("?")[0];
  let links = "";
  for (const seite of seiten) {
    const ziel = new URL(seite.link, hauptordner).href;
    const klasse = ziel === aktuelleSeite ? ' class="aktiv"' : "";
    links += `<li><a href="${ziel}"${klasse}>${seite.titel}</a></li>`;
  }

  const startseite = new URL("index.html", hauptordner).href;
  const logo = new URL("img/cs_logo.png", hauptordner).href;

  // 5) Der Header (gleiche Struktur wie im Treehouse-Beispiel)
  const headerHTML = `
    <header class="site-header">
      <a href="${startseite}">
        <img class="logo" alt="Credit Suisse Logo" src="${logo}">
      </a>

      <div class="off-screen-menu">
        <ul>${links}</ul>
      </div>

      <nav>
        <div class="ham-menu" role="button" tabindex="0" aria-label="Menü öffnen">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
    </header>
  `;

  // 6) Header ganz oben im <body> einfügen
  document.body.insertAdjacentHTML("afterbegin", headerHTML);

  // 7) Öffnen / Schliessen (wie app.js im Beispiel)
  const hamMenu = document.querySelector(".ham-menu");
  const offScreenMenu = document.querySelector(".off-screen-menu");

  function umschalten() {
    hamMenu.classList.toggle("active");
    offScreenMenu.classList.toggle("active");
  }

  hamMenu.addEventListener("click", umschalten);

  // auch mit Tastatur bedienbar (Enter / Leertaste)
  hamMenu.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      umschalten();
    }
  });
});
