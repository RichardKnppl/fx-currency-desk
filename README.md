# FX Currency Desk

**Student:in:** Richard Knöppel  
**Case:** FX Currency Desk (Finanzen / Währungsumrechnung)  
**Live-URL:** [noch offen]  
**Public Repository:** [noch offen]

## 1. Kurzbeschreibung

Einfacher Währungsrechner: Der Kurs wird per API geladen, aus dem JSON gelesen, der Zielbetrag in JavaScript berechnet und dynamisch dargestellt.

## 2. Funktionsumfang

- Seite 1 (`index.html`): Rechner
- Seite 2 (`info.html`): Info zu API und Bedienung
- Zentrale Nutzeraktion: Formular absenden (Button oder Enter)
- API/JSON: Kurs laden, Felder `date`, `base`, `quote`, `rate` verarbeiten
- Add-ons: Betrag, Ausgangs- und Zielwährung, historisches Datum

## 3. Verwendete Technologien

HTML, CSS, Vanilla JavaScript, Fetch API, Frankfurter API

## 4. API

**API:** Frankfurter  
**Dokumentation:** https://frankfurter.dev/

```text
https://api.frankfurter.dev/v2/rate/{von}/{nach}?date={YYYY-MM-DD}
https://api.frankfurter.dev/v2/currencies
```

Verwendete JSON-Felder: `date`, `base`, `quote`, `rate` (Kurs) sowie `iso_code`, `type` (Währungsliste).

## 5. Bedienung

1. Betrag eingeben.
2. Ausgangs- und Zielwährung wählen, optional ein Datum.
3. "Umrechnen" klicken oder Enter drücken. Das Ergebnis erscheint über dem Formular.

## 6. Projektstruktur

```text
fx-currency-desk/
├── index.html
├── info.html
├── style.css
├── script.js
├── testprotokoll.csv
├── statusmatrix.csv
└── README.md
```

## 7. Testing

Testprotokoll: `testprotokoll.csv`  
Kurzstatus: noch nicht durchgeführt.

Wichtigste Risiken: ungültige Beträge, API nicht erreichbar, Datum ohne verfügbaren Kurs.

## 8. Known Issues

- Ungültige Währungscodes sind über die Dropdowns nicht eingebbar. Der Fehlerfall der API (HTTP 404/422) wird trotzdem abgefangen.
- Tausendertrennzeichen im Betrag (z. B. `1.000,50`) werden nicht akzeptiert.
- Kann die Währungsliste nicht geladen werden, stehen nur EUR, USD, CHF, GBP und JPY zur Auswahl.

## 9. Git / Entwicklungsverlauf

[wird nach den Commits ergänzt]

## 10. AI Coding

KI (Claude Code) wurde verwendet, um HTML, CSS, JavaScript und den Entwurf dieser README zu erstellen. Selbst geprüft / angepasst: [bitte ergänzen]

## 11. Deployment

[noch offen]
