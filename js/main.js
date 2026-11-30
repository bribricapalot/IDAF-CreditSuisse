const layout = document.getElementById("layout");

document.getElementById("burger").addEventListener("click", () => {
  if (window.innerWidth <= 900) layout.classList.remove("nav-open"); // Handy: Menü schliessen
  else layout.classList.toggle("nav-closed");                        // Computer: Menü schmal machen
});
document.getElementById("mobileBurger").addEventListener("click", () => {
  layout.classList.add("nav-open");
});

/* Timeline (Maybe später mit datenbank machen wenn zeit) */
const events = [
  {
    year: "1856", time: "1856", short: "Gründung", phase: "up",
    title: "Gründung der Schweizerischen Kreditanstalt",
    text: "Alfred Escher gründet in Zürich die Schweizerische Kreditanstalt (SKA). Der geplante Bau der Eisenbahnen kostete riesige Summen, die das junge Land nicht selbst stemmen konnte. Mit der neuen Bank wollte man verhindern, dass die Schweiz für diese Finanzierung von ausländischen Banken abhängig wird.",
    image: "./img/escher.jpg", imageCaption: "Porträt von Alfred Escher", link: "./pages/gruendung.html#k-1856"
  },
  {
    year: "1882", time: "1882", short: "Gotthardbahn", phase: "up",
    title: "Eröffnung der Gotthardbahn",
    text: "Die Strategie geht auf: Die Kreditanstalt finanziert den Bau der Gotthardbahn massgeblich mit. Das gigantische Projekt wird zum Symbol für den Aufstieg der Schweiz. Durch ihr Engagement im Eisenbahnbau wächst die Bank rasant mit der Industrialisierung des Landes und etabliert sich als feste Grösse.",
    image: "./img/gotthard.jpg", imageCaption: "Arbeiter vor dem fertigen Gotthardtunnel, um 1882", link: "./pages/gruendung.html#k-1882"
  },
  {
    year: "1934", time: "1934", short: "Bankgeheimnis", phase: "up",
    title: "Das Bankgeheimnis wird Gesetz",
    text: "Mit dem neuen Bankengesetz wird das Bankgeheimnis strafrechtlich geschützt. Wer als Bankangestellter Informationen über Kunden weitergibt, kann bestraft werden. Dadurch werden Schweizer Banken wie die SKA für reiche Kunden aus aller Welt sehr attraktiv.",
    image: "./img/parlament.jpg", imageCaption: "Symbolbild: Parlament bei einer Abstimmung", link: "./pages/aufstieg.html#k-1934"
  },
  {
    year: "1977", time: "1977", short: "Chiasso-Skandal", phase: "up",
    title: "Der Chiasso-Skandal",
    text: "1977 fliegt in der Filiale Chiasso auf, dass Mitarbeiter über Jahre heimlich Kundengelder in eine Firma in Liechtenstein geleitet haben. Die Kreditanstalt verliert rund 1.4 Milliarden Franken, erholt sich finanziell aber rasch wieder.",
    image: "./img/chiasso.jpg", imageCaption: "Bahnhof Chiasso an der Grenze zu Italien", link: "./pages/skandale.html#k-1977"
  },
  {
    year: "1988", time: "1988–1990", short: "First Boston", phase: "up",
    title: "Einstieg ins Investmentbanking: First Boston",
    text: "Um global zu expandieren, übernimmt die SKA schrittweise die US-Investmentbank First Boston. Damit steigt die solide nationale Kreditanstalt zur globalen Grossbank auf. Dieser Schritt öffnet die Tür zu einem neuen, hochriskanten Geschäftsfeld.",
    image: "./img/new-york.jpg", imageCaption: "Bankgebäude in New York", link: "./pages/aufstieg.html#k-1988"
  },
  {
    year: "1997", time: "1997", short: "Credit Suisse Group", phase: "up",
    title: "Aus der SKA wird die Credit Suisse Group",
    text: "Der Aufstieg zur globalen Grossbank verlangt einen neuen Namen: Aus der Schweizerischen Kreditanstalt (SKA) wird 1997 die Credit Suisse Group und gehört nun zu den grössten Banken der Welt.",
    image: "./img/handschlag.jpg", imageCaption: "Symbolbild: Handschlag bei einem Geschäftsabschluss", link: "./pages/aufstieg.html#k-1997"
  },
  {
    year: "2007", time: "2007", short: "Höhepunkt", phase: "up",
    title: "Der Höhepunkt",
    text: "2007 erreicht die Credit Suisse ihren Höhepunkt: Die Aktie klettert auf einen Rekordkurs von rund 96 Franken und der Konzern verdient Milliarden, vor allem mit dem Investmentbanking.",
    image: "./img/boerse.jpg", imageCaption: "Die New York Stock Exchange (NYSE)", link: "./pages/aktie.html#k-2007"
  },
  {
    year: "2008", time: "2008", short: "Finanzkrise", phase: "down",
    title: "Die Finanzkrise – der Wendepunkt",
    text: "Doch dann kommt die weltweite Finanzkrise 2008 und erschüttert die Bankenwelt. Die Credit Suisse übersteht sie zwar ohne Staatshilfe, holt sich aber rund 10 Milliarden Franken von Investoren, vor allem aus Katar und Saudi-Arabien. Der Aktienkurs bricht ein und erholt sich nie mehr richtig.",
    image: "./img/kurssturz.jpg", imageCaption: "Symbolbild: Der Kurs der CS-Aktie stürzt ab", link: "./pages/aufstieg.html#k-2008"
  },
  {
    year: "2014", time: "2014", short: "US-Steuerstreit", phase: "down",
    title: "Schuldig im US-Steuerstreit",
    text: "Der nächste Rückschlag folgt 2014: Die Credit Suisse muss zugeben, amerikanischen Kunden beim Verstecken von Geld vor den Steuerbehörden geholfen zu haben. Dafür muss sie rund 2.6 Milliarden Dollar Strafe zahlen.",
    image: "./img/kongress-usa.jpg", imageCaption: "Der US-Kongress in Washington", link: "./pages/skandale.html#k-2014"
  },
  {
    year: "2019", time: "2019", short: "Skandale", phase: "down",
    title: "Beschattungsaffäre und Mosambik",
    text: "Die nächste schlechte Nachricht folgt 2019: Es wird bekannt, dass die Bank ehemalige Top-Manager von Detektiven beschatten liess. Dazu kommen Bestechungsvorwürfe wegen Krediten an Mosambik. Wegen der Beschattungsaffäre muss CEO Tidjane Thiam Anfang 2020 zurücktreten.",
    image: "./img/mosambik.jpg", imageCaption: "Maputo, Hauptstadt von Mosambik (Flagge nachträglich eingefügt)", link: "./pages/skandale.html#k-2019"
  },
  {
    year: "2021", time: "2021", short: "Archegos & Greensill", phase: "down",
    title: "Archegos und Greensill",
    text: "2021 trifft die Bank der nächste schwere Schlag: Sie hatte Milliarden bei der Finanzfirma Greensill und dem Fonds Archegos investiert. Als diese innerhalb weniger Wochen zusammenbrechen, verliert die Credit Suisse allein durch Archegos rund 4.5 Milliarden Franken.",
    image: "./img/archegos.jpg", imageCaption: "Logo von Archegos Capital Management", link: "./pages/skandale.html#k-2021"
  },
  {
    year: "2022", time: "2022", short: "Vertrauenskrise", phase: "down",
    title: "Die Vertrauenskrise",
    text: "Durch die vielen Skandale ist das Vertrauen der Kunden zerstört. Als im Herbst 2022 in den sozialen Medien massive Zweifel an der Stabilität der Bank aufkommen, geraten die Kunden in Panik. Im letzten Quartal ziehen sie über 110 Milliarden Franken ab. Die Bank schreibt hohe Verluste.",
    image: "./img/vertrauen.jpg", imageCaption: "Symbolbild: Vertrauensbruch", link: "./pages/untergang.html#k-2022"
  },
  {
    year: "2023", time: "19. März 2023", short: "Notübernahme", phase: "down",
    title: "Notübernahme durch die UBS",
    text: "Nach dem massiven Geldabfluss ist die Credit Suisse am Ende. An einem einzigen Wochenende entscheiden Bundesrat, Nationalbank und Finanzmarktaufsicht: Die UBS übernimmt die Credit Suisse für rund 3 Milliarden Franken. Nach 167 Jahren ist die Bank Geschichte.",
    image: "./img/ubs-paradeplatz.jpg", imageCaption: "Der frühere CS-Eingang am Paradeplatz mit UBS-Logo", link: "./pages/untergang.html#k-2023"
  },
  {
    year: "2024", time: "2024", short: "Integration & PUK", phase: "down",
    title: "Integration in die UBS und PUK-Bericht",
    text: "Mit der Übernahme endet die Geschichte der Credit Suisse endgültig: 2024 wird die Bank rechtlich vollständig in die UBS eingegliedert. Ein PUK-Bericht zeigt nun auf, wie es zu diesem historischen Niedergang kommen konnte.",
    image: "./img/ubs-logo.jpg", imageCaption: "Das UBS-Logo an einer Fassade", link: "./pages/untergang.html#k-2024"
  }
];

const points = document.getElementById("points");
let current = 0;

// Für jedes Ereignis einen Punkt erstellen (Beschriftung abwechselnd oben und unter der Linie)
events.forEach((e, i) => {
  const point = document.createElement("button");
  point.className = "timeline-point " + (i % 2 === 0 ? "top" : "bottom");
  point.innerHTML = `<span class="timeline-label"><strong>${e.year}</strong>${e.short}</span><span class="timeline-circle"></span>`;
  point.addEventListener("click", () => show(i));
  points.appendChild(point);
});

// Zeigt das Ereignis Nummer i an (Wenn man z.B. eines anclickt)
function show(i) {
  current = i;
  const e = events[i];
  document.querySelectorAll(".timeline-point").forEach((p, j) => p.classList.toggle("active", j === i));
  document.getElementById("image").src = e.image;
  document.getElementById("image").alt = e.imageCaption;
  document.getElementById("imageCaption").textContent = "Bild: " + e.imageCaption;
  document.getElementById("year").textContent = e.time + " · " + (e.phase === "up" ? "Aufstieg" : "Kollaps");
  document.getElementById("eventTitle").textContent = e.title;
  document.getElementById("eventText").innerHTML = highlightTerms(e.text);
  document.getElementById("eventLink").href =   e.link;
  document.getElementById("previous").disabled = i === 0;
  document.getElementById("next").disabled = i === events.length - 1;
}

document.getElementById("previous").addEventListener("click", () => show(current - 1));
document.getElementById("next").addEventListener("click", () => show(current + 1));

/* ---------- 3. Fachbegriffe ---------- */
const terms = {
  "SKA": "Schweizerische Kreditanstalt. So hiess die Credit Suisse von der Gründung 1856 bis 1997.",
  "Schweizerische Kreditanstalt": "Ursprünglicher Name der Credit Suisse, gegründet 1856 von Alfred Escher in Zürich.",
  "Alfred Escher": "Zürcher Politiker und Unternehmer (1819-1882). Gründer der SKA, treibende Kraft hinter der Gotthardbahn und der ETH.",
  "Paradeplatz": "Platz in der Zürcher Innenstadt. Hier standen die Hauptsitze der Credit Suisse und der UBS, Symbol für den Finanzplatz Schweiz.",
  "Aktie": "Ein Anteil an einem Unternehmen. Wer Aktien besitzt, ist Miteigentümer und profitiert, wenn der Wert steigt, verliert aber Geld, wenn er fällt.",
  "Grossbank": "Eine sehr grosse Bank, die in vielen Bereichen und Ländern tätig ist. In der Schweiz waren das lange die UBS und die Credit Suisse.",
  "Filiale": "Zweigstelle einer Bank in einem anderen Ort, in der Kunden bedient werden.",
  "UBS": "Die andere Schweizer Grossbank. Sie übernahm 2023 die Credit Suisse und ist heute die einzige Schweizer Grossbank.",
  "Bankgeheimnis": "Gesetz, das Banken verbietet, Informationen über ihre Kunden weiterzugeben. In der Schweiz seit 1934 strafrechtlich geschützt.",
  "Investmentbanking": "Das Geschäft einer Investmentbank: Börsenhandel, Firmenübernahmen und Wertpapiere. Hohe Gewinne, aber auch hohe Risiken.",
  "First Boston": "Amerikanische Investmentbank, die die SKA ab 1988 schrittweise übernahm. Daraus entstand CS First Boston.",
  "Finanzkrise": "Weltweite Krise ab 2007, ausgelöst durch faule Immobilienkredite in den USA. Viele Banken mussten vom Staat gerettet werden.",
  "Investoren": "Personen oder Firmen, die Geld in ein Unternehmen stecken, um später Gewinn zu machen.",
  "Greensill": "Britische Finanzfirma, die 2021 pleiteging. Kunden der Credit Suisse hatten Milliarden in ihre Fonds investiert.",
  "Archegos": "US-Investmentfirma, die im März 2021 zusammenbrach. Die Credit Suisse verlor dabei rund 4.5 Milliarden Franken.",
  "Nationalbank": "Die Schweizerische Nationalbank (SNB) ist die Zentralbank der Schweiz. Sie gibt den Franken heraus und kann Banken in Notlagen Geld leihen.",
  "Finanzmarktaufsicht": "Die FINMA überwacht die Banken und Versicherungen in der Schweiz.",
  "PUK-Bericht": "Schlussbericht der Parlamentarischen Untersuchungskommission (Dezember 2024). Er zeigt, welche Fehler die Bank, die Aufsicht und der Bund gemacht haben.",
  "Quartal": "Ein Vierteljahr, also drei Monate. Firmen veröffentlichen ihre Zahlen meist pro Quartal, das «letzte Quartal» 2022 sind Oktober bis Dezember.",
  "Credit Suisse Group": "Neuer Name der SKA ab 1997. Unter diesem Dach waren alle Teile des Konzerns zusammengefasst, auch das Investmentbanking.",
  "Gotthardbahn": "Bahnstrecke durch den Gotthard, eröffnet 1882. Sie verbindet Nord- und Südeuropa und war eines der grössten Bauprojekte ihrer Zeit."
};

// Setzt um jeden Fachbegriff im Text ein <span>, damit man darüberfahren kann
function highlightTerms(text) {
  const words = Object.keys(terms).sort((a, b) => b.length - a.length); // lange zuerst
  const pattern = new RegExp("(?<![\\wäöü-])(" + words.join("|") + ")(?![\\wäöü-])", "g");
  return text.replace(pattern, w => `<span class="term-word" tabindex="0">${w}</span>`);
}

const popup = document.getElementById("popup");

function showPopup(word) {
  popup.innerHTML = `<strong>${word.textContent}</strong><p>${terms[word.textContent]}</p>`;
  popup.hidden = false;
  const r = word.getBoundingClientRect();
  const left = Math.min(r.left, document.documentElement.clientWidth - popup.offsetWidth - 12);
  popup.style.left = Math.max(12, left) + window.scrollX + "px";
  popup.style.top = r.bottom + window.scrollY + 8 + "px";
}

// Maus darüber = Erklärung zeigen, Maus weg = verstecken
document.addEventListener("mouseover", ev => {
  const word = ev.target.closest(".term-word");
  if (word) showPopup(word);
});
document.addEventListener("mouseout", ev => {
  if (ev.target.closest(".term-word")) popup.hidden = true;
});
// Handy: antippen zeigt die Erklärung, woanders tippen versteckt sie
document.addEventListener("click", ev => {
  const word = ev.target.closest(".term-word");
  if (word) showPopup(word);
  else popup.hidden = true;
});

show(0);