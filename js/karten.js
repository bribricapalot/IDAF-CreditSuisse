export function zeigeKarten(selector, daten) {
    const container = document.querySelector(selector);

    if (!container) {
        console.error("Container nicht gefunden:", selector);
        return;
    }

    for (const eintrag of daten) {
        // Bild nur anzeigen, wenn eins angegeben ist (sonst kaputtes Bild-Symbol)
        const bild = eintrag.bild ? `<img src="${eintrag.bild}" alt="${eintrag.titel}">` : "";

        container.innerHTML += `
      <div class="karte karte--${eintrag.typ}">
        ${bild}
        <p class="karte__label">${eintrag.label}</p>
        <h3>${eintrag.titel}</h3>
        <p>${eintrag.text}</p>
      </div>
    `;
    }
}