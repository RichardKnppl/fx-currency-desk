# FX Currency Desk

**Student:in:** Richard K.  
**Case:** FX Currency Desk (Finanzen / Währungsumrechnung)  
**Live-URL (Ersatz, GitHub Pages):** https://richardknppl.github.io/fx-currency-desk/  
**Legacy-Subdomain:** https://richard.it-tools.me (Upload nicht gelungen, siehe Deployment)  
**Public Repository:** https://github.com/RichardKnppl/fx-currency-desk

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
Kurzstatus (29.11.2026, Firefox): 13 Tests, 11 PASS, 2 FAIL (T-06, T-11), 0 BLOCKED. T-11 wurde behoben und mit T-12 nachgetestet. Screenshots im Ordner `tests/`.

Wichtigste Risiken: ungültige Beträge, API nicht erreichbar, Datum ohne verfügbaren Kurs.

## 8. Known Issues

- Ungültige Währungscodes sind über die Dropdowns nicht eingebbar. Der Fehlerfall der API (HTTP 404/422) wird trotzdem abgefangen.
- T-06: Beträge mit Tausenderpunkt und Komma (`1.000,50`) werden abgelehnt.
- T-11 (behoben): `1.000` wurde als `1` gerechnet. Eingaben mit Tausenderpunkt werden jetzt abgelehnt (Nachtest T-12).
- Kann die Währungsliste nicht geladen werden, stehen nur EUR, USD, CHF, GBP und JPY zur Auswahl.

## 9. Git / Entwicklungsverlauf

1. Projektgerüst: zwei Seiten, CSS, Kursabfrage per fetch
2. Negative Beträge und ungültiges Datum abfangen
3. Neues Farbschema
4. Ergebnis oben, Titel verlinkt
5. README, Statusmatrix, Testprotokoll
6. Fix: Tausenderpunkt (im Test gefunden)
7. Testergebnisse und Screenshots

## 10. AI Coding

KI (Claude Code) wurde als Werkzeug zur Unterstützung eingesetzt: Beratung, Entwürfe für Code und Dokumentation sowie Hilfe bei der Fehlersuche.

Eigener Beitrag: Vorgaben zu Design und Bedienung, Durchführung der Tests in Firefox mit Screenshots (dabei kam der Tausenderpunkt-Fehler ans Licht), Nachtest des Fixes und Versuch des Deployments.

## 11. Deployment

Der Upload per WinSCP auf die Legacy-Subdomain richard.it-tools.me ist nicht gelungen (SFTP-Fehlercode 4, "Failure"). Ersatzweise ist der Stand des Branches main über GitHub Pages veröffentlicht.
