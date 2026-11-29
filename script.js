const API = "https://api.frankfurter.dev/v2";

const form = document.getElementById("rechner-form");
const selVon = document.getElementById("von");
const selNach = document.getElementById("nach");
const statusEl = document.getElementById("status");
const ausgabe = document.getElementById("ausgabe");
const btn = document.getElementById("btn");

// Dropdowns mit Währungen füllen (Fallback: kleine feste Liste)
async function ladeWaehrungen() {
  let codes = ["EUR", "USD", "CHF", "GBP", "JPY"];
  try {
    const response = await fetch(`${API}/currencies`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const daten = await response.json();
    codes = daten
      .filter((w) => w.type === "currency")
      .map((w) => w.iso_code)
      .sort();
  } catch (fehler) {
    console.warn("Währungsliste nicht geladen, nutze Fallback:", fehler);
  }
  for (const code of codes) {
    selVon.add(new Option(code, code));
    selNach.add(new Option(code, code));
  }
  selVon.value = "EUR";
  selNach.value = "USD";
}

function zeigeFehler(text) {
  statusEl.className = "fehler";
  statusEl.textContent = text;
  ausgabe.innerHTML = "";
}

function parseBetrag(text) {
  const bereinigt = text.trim().replace(",", ".");
  // Minus zulassen, damit negative Werte die passende Meldung bekommen
  if (!/^-?\d+(\.\d+)?$/.test(bereinigt)) return NaN;
  return Number(bereinigt);
}

async function umrechnen(event) {
  event.preventDefault();

  const betrag = parseBetrag(document.getElementById("betrag").value);
  const von = selVon.value;
  const nach = selNach.value;
  const datum = document.getElementById("datum").value;

  // Eingabe prüfen
  // "1.000" ist mehrdeutig (tausend oder eins) und wird deshalb abgelehnt
  const rohtext = document.getElementById("betrag").value.trim();
  if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(rohtext)) {
    zeigeFehler("Bitte den Betrag ohne Tausenderpunkt eingeben (z. B. 1000 oder 1000,50).");
    return;
  }
  if (Number.isNaN(betrag)) {
    zeigeFehler("Bitte einen numerischen Betrag eingeben (z. B. 100 oder 12,50).");
    return;
  }
  if (betrag <= 0) {
    zeigeFehler("Der Betrag muss größer als 0 sein.");
    return;
  }
  if (!von || !nach) {
    zeigeFehler("Bitte Ausgangs- und Zielwährung wählen.");
    return;
  }

  // Unvollständiges oder zukünftiges Datum abfangen
  const datumFeld = document.getElementById("datum");
  if (datumFeld.validity.badInput) {
    zeigeFehler("Das Datum ist unvollständig oder ungültig.");
    return;
  }
  if (datum && datum > datumFeld.max) {
    zeigeFehler("Das Datum darf nicht in der Zukunft liegen.");
    return;
  }

  // URL aus Benutzereingabe zusammensetzen
  let url = `${API}/rate/${von}/${nach}`;
  if (datum) url += `?date=${datum}`;

  statusEl.className = "laden";
  statusEl.textContent = "Kurs wird geladen …";
  ausgabe.innerHTML = "";
  btn.disabled = true;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 404 || response.status === 422) {
        throw new Error("Währungscode oder Datum ungültig bzw. für dieses Datum nicht verfügbar.");
      }
      throw new Error(`API-Fehler (HTTP ${response.status}).`);
    }
    const daten = await response.json();

    if (typeof daten.rate !== "number") {
      throw new Error("Unerwartete Antwort der API (kein Kurs enthalten).");
    }

    const ziel = betrag * daten.rate;
    statusEl.className = "";
    statusEl.textContent = von === nach ? "Hinweis: Ausgangs- und Zielwährung sind gleich (Kurs 1)." : "";
    zeigeErgebnis(betrag, daten, ziel);
  } catch (fehler) {
    if (fehler instanceof TypeError) {
      zeigeFehler("Netzwerkfehler: Die API ist nicht erreichbar. Bitte später erneut versuchen.");
    } else {
      zeigeFehler(fehler.message);
    }
  } finally {
    btn.disabled = false;
  }
}

function zeigeErgebnis(betrag, daten, ziel) {
  const zahl = (n, stellen) =>
    n.toLocaleString("de-AT", { minimumFractionDigits: 2, maximumFractionDigits: stellen });

  ausgabe.innerHTML = "";
  const box = document.createElement("div");
  box.className = "ergebnis";

  const gross = document.createElement("p");
  gross.className = "ziel";
  gross.textContent = `${zahl(ziel, 2)} ${daten.quote}`;

  const zeilen = [
    ["Ausgangsbetrag", `${zahl(betrag, 2)} ${daten.base}`],
    ["Kursdatum", daten.date],
    ["Basis → Ziel", `${daten.base} → ${daten.quote}`],
    ["Wechselkurs", zahl(daten.rate, 6)],
    ["Zielbetrag", `${zahl(ziel, 2)} ${daten.quote}`],
  ];

  const dl = document.createElement("dl");
  for (const [name, wert] of zeilen) {
    const dt = document.createElement("dt");
    dt.textContent = name;
    const dd = document.createElement("dd");
    dd.textContent = wert;
    dl.append(dt, dd);
  }
  box.append(gross, dl);
  ausgabe.append(box);
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// Datumsauswahl auf heute begrenzen (Format YYYY-MM-DD)
document.getElementById("datum").max = new Date().toLocaleDateString("sv-SE");

form.addEventListener("submit", umrechnen);
ladeWaehrungen();
