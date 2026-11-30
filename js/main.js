import { zeigeKarten } from "./karten.js";

const phasen = [
    {
        typ: "aufstieg",
        label: "Aufstieg · 1856–2007",
        titel: "Bank der Industrialisierung",
        text: "Gegründet, um Eisenbahnen zu finanzieren, wächst die SKA zur globalen Grossbank mit starkem Investmentbanking.",
        bild: ""
    },
    {
        typ: "wendepunkt",
        label: "Wendepunkt · 2007/08",
        titel: "Gipfel und Finanzkrise",
        text: "Rekordgewinne und ein Aktienkurs über 90 Franken – dann erschüttert die Finanzkrise die Bankenwelt.",
        bild: ""
    },
    {
        typ: "abfall",
        label: "Abfall · 2008–2023",
        titel: "Skandale und Vertrauensverlust",
        text: "Bussen, Fehlentscheide und Milliardenverluste zerstören das Vertrauen. Im März 2023 übernimmt die UBS.",
        bild: ""
    }
];

zeigeKarten("#card-container", phasen);