google.charts.load('current', { packages: ['corechart'] });
google.charts.setOnLoadCallback(loadAndDraw);

let fullData = []; // aktienkursdaten
const END_PRICE = 0.80; // Letzter Kurs – ergibt exakt 8.70 CHF bei 1000 CHF / 92.00 CHF

// --- TESTDATEN (Fallback, falls API nicht erreichbar) ---
const TEST_DATA = [
    { datum: "1995-04-01", kurs: "22.10" },
    { datum: "1998-07-01", kurs: "83.92" },
    { datum: "2000-03-01", kurs: "73.68" },
    { datum: "2003-03-01", kurs: "21.51" },
    { datum: "2007-05-01", kurs: "92.00" },
    { datum: "2008-12-01", kurs: "26.09" },
    { datum: "2011-12-01", kurs: "20.20" },
    { datum: "2016-06-01", kurs: "9.95" },
    { datum: "2020-03-01", kurs: "8.00" },
    { datum: "2022-12-01", kurs: "2.76" },
    { datum: "2023-03-01", kurs: "0.82" },
    { datum: "2023-06-01", kurs: "0.82" }
];

async function loadAndDraw() {
    try {
        const response = await fetch("/api/api.php");
        const data = await response.json();

        if (data.success && data.data && data.data.length > 0) {
            console.log("Daten erfolgreich geladen");
            fullData = data.data;
        } else {
            console.warn("Verbindung erfolgreich. Daten nicht empfangen");
            fullData = TEST_DATA;
        }
    } catch (error) {
        console.error("Verbindung zur Datenbank fehlgeschlagen")
        fullData = TEST_DATA;
    }

    drawChart(fullData);
    initCalculator(fullData);
}

function drawChart(dataFromApi) {
    const data = new google.visualization.DataTable();
    data.addColumn('date', 'Datum');
    data.addColumn('number', 'Preis');

    const rows = dataFromApi.map(item => [
        new Date(item.datum),
        item.kurs != null ? Number(item.kurs) : null
    ]);

    data.addRows(rows);


    // Design Settings für das Diagramm
    const options = {
        title: 'Aktienkursverlauf der Credit Suisse (1995 - 2023)',
        titleTextStyle: {
            color: '#0b2f5b',
            fontName: 'Georgia',
            fontSize: 18
        },
        hAxis: {
            title: 'Datum',
            titleTextStyle: { color: '#0b2f5b' },
            textStyle: { color: '#0b2f5b' }
        },
        vAxis: {
            title: 'Preis in CHF',
            titleTextStyle: { color: '#0b2f5b' },
            textStyle: { color: '#0b2f5b' }
        },
        legend: 'none',
        colors: ['#0b2f5b'],
        backgroundColor: '#ffffff',
        chartArea: { width: '80%', height: '70%' },
        pointSize: 0
    };

    const chart = new google.visualization.LineChart(document.getElementById('stockChart'));
    chart.draw(data, options);
}

// --- Verlustrechner Logik 
function initCalculator(data) {
    const select = document.getElementById('buyDate');
    const inputAmount = document.getElementById('investAmount');
    const resultValue = document.getElementById('resultValue');
    const resultText = document.getElementById('resultText');

    select.innerHTML = "";

    const validEntries = data.filter(item => item.kurs != null && !isNaN(parseFloat(item.kurs)));
    validEntries.sort((a, b) => new Date(a.datum) - new Date(b.datum));

    validEntries.forEach(entry => {
        const option = document.createElement('option');
        option.value = entry.kurs;

        const dateObj = new Date(entry.datum);
        const monthNames = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
        const formattedDate = `${monthNames[dateObj.getMonth()]} ${dateObj.getFullYear()}`;

        option.text = `${formattedDate} (${parseFloat(entry.kurs).toFixed(2)} CHF)`;
        option.dataset.price = parseFloat(entry.kurs);

        if (entry.datum === "2007-05-01") {
            option.selected = true;
        }

        select.appendChild(option);
    });

    function calculate() {
        const amount = parseFloat(inputAmount.value) || 0;
        const selectedOption = select.options[select.selectedIndex];
        if (!selectedOption) return;

        const buyPrice = parseFloat(selectedOption.dataset.price) || 1;

        const sharesBought = amount / buyPrice;
        const finalValue = sharesBought * END_PRICE;
        const percentLoss = ((finalValue - amount) / amount) * 100;

        const formattedFinalValue = finalValue.toFixed(2);
        const formattedShares = Math.round(sharesBought);
        const formattedLoss = Math.round(percentLoss);

        resultValue.textContent = `${formattedFinalValue} CHF`;
        resultText.textContent = `Du hättest rund ${formattedShares} Aktien gekauft. Bei der Übernahme waren sie noch ca. ${END_PRICE.toFixed(2)} CHF wert – das sind ${formattedLoss} %.`;
    }

    calculate();

    inputAmount.removeEventListener('input', calculate);
    select.removeEventListener('change', calculate);

    inputAmount.addEventListener('input', calculate);
    select.addEventListener('change', calculate);
}