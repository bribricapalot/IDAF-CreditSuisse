/* =========================================================
   unterseiten.js – JavaScript der Unterseiten (aus der Vorlage index11111.html)
   (Das Hamburger-Menü kommt wie auf allen Seiten aus menu.js)
   1. Begriffserklärungen beim Darüberfahren (wie bei Wikipedia)
   2. Wichtigsten Satz hervorheben, wenn die Adresse z. B. auf "#k-1977" endet
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {

/* ---------- 1. Begriffserklärungen (Popup beim Darüberfahren) ---------- */
const begriffe = {
  "SKA": "Schweizerische Kreditanstalt – so hiess die Credit Suisse von der Gründung 1856 bis 1997.",
  "Schweizerische Kreditanstalt": "Ursprünglicher Name der Credit Suisse, gegründet 1856 von Alfred Escher in Zürich.",
  "Alfred Escher": "Zürcher Politiker und Unternehmer (1819–1882). Gründer der SKA, treibende Kraft hinter der Gotthardbahn und der ETH.",
  "Paradeplatz": "Platz in der Zürcher Innenstadt. Hier standen die Hauptsitze der Credit Suisse und der UBS – Symbol für den Finanzplatz Schweiz.",
  "Aktie": "Ein Anteil an einem Unternehmen. Wer Aktien besitzt, ist Miteigentümer und profitiert, wenn der Wert steigt – verliert aber Geld, wenn er fällt.",
  "Aktien": "Anteile an einem Unternehmen. Wer Aktien besitzt, ist Miteigentümer der Firma.",
  "Grossbank": "Eine sehr grosse Bank, die in vielen Bereichen und Ländern tätig ist. In der Schweiz waren das lange die UBS und die Credit Suisse.",
  "Filiale": "Zweigstelle einer Bank in einem anderen Ort, in der Kundinnen und Kunden bedient werden.",
  "UBS": "Die andere Schweizer Grossbank. Sie übernahm 2023 die Credit Suisse und ist heute die einzige Schweizer Grossbank.",
  "Filialen": "Zweigstellen einer Bank in anderen Orten, in denen Kundinnen und Kunden bedient werden.",
  "Bankgeheimnis": "Gesetz, das Banken verbietet, Informationen über ihre Kunden weiterzugeben. In der Schweiz seit 1934 strafrechtlich geschützt.",
  "Investmentbank": "Bank, die Firmen beim Handel mit Aktien, bei Übernahmen und an der Börse hilft. Kann viel Gewinn bringen, ist aber riskant.",
  "Investmentbanking": "Das Geschäft einer Investmentbank: Börsenhandel, Firmenübernahmen und Wertpapiere. Hohe Gewinne, aber auch hohe Risiken.",
  "First Boston": "Amerikanische Investmentbank, die die SKA ab 1988 schrittweise übernahm. Daraus entstand CS First Boston.",
  "Finanzkrise": "Weltweite Krise ab 2007, ausgelöst durch faule Immobilienkredite in den USA. Viele Banken mussten vom Staat gerettet werden.",
  "Investoren": "Personen oder Firmen, die Geld in ein Unternehmen stecken, um später Gewinn zu machen.",
  "Greensill": "Britische Finanzfirma, die 2021 pleiteging. Kunden der Credit Suisse hatten Milliarden in ihre Fonds investiert.",
  "Archegos": "US-Investmentfirma, die im März 2021 zusammenbrach. Die Credit Suisse verlor dabei über 5 Milliarden Franken.",
  "Bank Run": "Viele Kunden wollen gleichzeitig ihr Geld abheben, weil sie Angst haben, dass die Bank pleitegeht.",
  "Nationalbank": "Die Schweizerische Nationalbank (SNB) ist die Zentralbank der Schweiz. Sie gibt den Franken heraus und kann Banken in Notlagen Geld leihen.",
  "Finanzmarktaufsicht": "Die FINMA überwacht die Banken und Versicherungen in der Schweiz.",
  "Anleihen": "Wertpapiere, mit denen sich eine Firma Geld leiht. Der Käufer bekommt dafür Zinsen.",
  "AT1-Anleihen": "Besonders riskante Bankanleihen, die bei einer Krise abgeschrieben werden können.",
  "PUK-Bericht": "Schlussbericht der Parlamentarischen Untersuchungskommission (Dezember 2024). Er zeigt, welche Fehler die Bank, die Aufsicht und der Bund gemacht haben.",
  "PUK": "Parlamentarische Untersuchungskommission – ein Ausschuss des Parlaments, der grosse Probleme untersucht.",
  "Dekotierung": "Eine Aktie wird von der Börse genommen und kann dort nicht mehr gehandelt werden.",
  "Risikomanagement": "Abteilung einer Bank, die prüft, ob Geschäfte zu gefährlich sind.",
  "Quartal": "Ein Vierteljahr, also drei Monate. Firmen veröffentlichen ihre Zahlen meist pro Quartal – das «letzte Quartal» 2022 sind Oktober bis Dezember.",
  "Bankverein": "Der Schweizerische Bankverein war eine der grossen Schweizer Banken. 1998 schloss er sich mit der Bankgesellschaft zur heutigen UBS zusammen.",
  "Bankgesellschaft": "Die Schweizerische Bankgesellschaft war eine der grossen Schweizer Banken. 1998 fusionierte sie mit dem Bankverein zur UBS.",
  "abschreiben": "Einen Verlust in der Buchhaltung festhalten: Das Geld gilt als verloren und wird vom Vermögen der Bank abgezogen.",
  "überzeichnet": "Es wollten mehr Leute Aktien kaufen, als es überhaupt gab. Ein Zeichen für sehr grosses Interesse.",
  "Credit Suisse Group": "Neuer Name der SKA ab 1997. Unter diesem Dach waren alle Teile des Konzerns zusammengefasst, auch das Investmentbanking.",
  "Eisenbahnnetz": "Das ganze System aus Bahnstrecken eines Landes. In der Schweiz entstand es vor allem ab 1850.",
  "Gotthardbahn": "Bahnstrecke durch den Gotthard, eröffnet 1882. Sie verbindet Nord- und Südeuropa und war eines der grössten Bauprojekte ihrer Zeit.",
  "Dividenden": "Teil des Gewinns, den ein Unternehmen jedes Jahr an seine Aktionäre auszahlt."
};

const popup = document.createElement("div");
popup.className = "begriff-popup";
popup.hidden = true;
document.body.appendChild(popup);
let popupTimer;

// Längere Begriffe zuerst, damit z. B. "AT1-Anleihen" vor "Anleihen" gefunden wird
const begriffListe = Object.keys(begriffe).sort((a, b) => b.length - a.length);
const muster = new RegExp("(?<![\\wÄÖÜäöü-])(" + begriffListe.map(b => b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![\\wÄÖÜäöü-])", "g");

// Sucht die Begriffe im Text eines Bereichs und macht sie "hoverbar"
function markiereBegriffe(bereich, alle) {
  const schonGesehen = new Set();
  const walker = document.createTreeWalker(bereich, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement.closest("h1, h2, h3, a, button, .begriff-wort, .zs-label, figcaption, nav, .kennzahl strong, .kennzahl > span, .begriff")
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  const knoten = [];
  while (walker.nextNode()) knoten.push(walker.currentNode);

  knoten.forEach(n => {
    const text = n.nodeValue;
    muster.lastIndex = 0;
    if (!muster.test(text)) return;
    const frag = document.createDocumentFragment();
    let letzte = 0;
    text.replace(muster, (treffer, wort, pos) => {
      // Pro Seite nur das erste Vorkommen – fett geschriebene Begriffe aber immer
      const fett = n.parentElement.closest("strong");
      if (!alle && !fett && schonGesehen.has(wort)) return;
      schonGesehen.add(wort);
      frag.appendChild(document.createTextNode(text.slice(letzte, pos)));
      const span = document.createElement("span");
      span.className = "begriff-wort";
      span.tabIndex = 0;
      span.textContent = wort;
      frag.appendChild(span);
      letzte = pos + wort.length;
    });
    frag.appendChild(document.createTextNode(text.slice(letzte)));
    n.replaceWith(frag);
  });
}

function zeigePopup(wort) {
  clearTimeout(popupTimer);
  popup.innerHTML = `<strong>${wort.textContent}</strong><p>${begriffe[wort.textContent]}</p>`;
  popup.hidden = false;
  const r = wort.getBoundingClientRect();
  const breite = popup.offsetWidth;
  let links = r.left + window.scrollX;
  links = Math.min(links, window.scrollX + document.documentElement.clientWidth - breite - 12);
  popup.style.left = Math.max(12, links) + "px";
  popup.style.top = r.bottom + window.scrollY + 8 + "px";
}
function versteckePopup() { popupTimer = setTimeout(() => popup.hidden = true, 200); }

document.addEventListener("mouseover", ev => {
  const w = ev.target.closest(".begriff-wort");
  if (w) popupTimer = setTimeout(() => zeigePopup(w), 250);
  else if (ev.target.closest(".begriff-popup")) clearTimeout(popupTimer);
});
document.addEventListener("mouseout", ev => {
  if (ev.target.closest(".begriff-wort, .begriff-popup")) { clearTimeout(popupTimer); versteckePopup(); }
});
// Auf dem Handy: antippen öffnet, nochmal tippen (oder woanders) schliesst
document.addEventListener("click", ev => {
  const w = ev.target.closest(".begriff-wort");
  if (w) { popup.hidden && zeigePopup(w); }
  else if (!ev.target.closest(".begriff-popup")) popup.hidden = true;
});
document.addEventListener("focusin", ev => { const w = ev.target.closest(".begriff-wort"); if (w) zeigePopup(w); });
document.addEventListener("focusout", ev => { if (ev.target.closest(".begriff-wort")) popup.hidden = true; });


// Ganze Seite durchsuchen
markiereBegriffe(document.querySelector("main"), false);

/* ---------- 2. Wichtigsten Satz hervorheben ---------- */
// Wird aufgerufen, wenn die Adresse z. B. auf "#k-1977" endet
function hebeHervor(id) {
  const ziel = document.getElementById(id);
  if (!ziel) return;
  document.querySelectorAll(".hervorgehoben").forEach(e => e.classList.remove("hervorgehoben"));
  ziel.classList.add("hervorgehoben");
  // Nach ein paar Sekunden langsam wieder ausblenden
  clearTimeout(hebeHervor.timer);
  hebeHervor.timer = setTimeout(() => ziel.classList.remove("hervorgehoben"), 3500);
  setTimeout(() => ziel.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
}
if (location.hash.length > 1) hebeHervor(location.hash.slice(1));
window.addEventListener("hashchange", () => hebeHervor(location.hash.slice(1)));

});
