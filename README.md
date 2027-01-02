# Familienbudget für Home Assistant

Gemeinsame Haushaltskosten **fair nach Einkommen** teilen – lokal in Home Assistant, mit eigenem Menüpunkt
**„Budget“** in der Seitenleiste. Nachfolger der Web-App Haushaltsrechnung, gebaut wie der Familienplaner und die Heizung.

## Stand

| Bereich | Stand |
|---|---|
| Zugriff nur für ausgewählte Benutzer | fertig |
| Sicherung der Haushaltsrechnung übernehmen, Daten als JSON speichern | fertig |
| Übersicht: Ausgleich (auch als erledigt vermerken), Fristen, Fälligkeiten, Einnahmen und Ausgaben je Person | fertig |
| Ausgaben: monatliche und periodische Verträge, beenden oder löschen, suchen und filtern | fertig |
| Variable Ausgaben: Schnellerfassung über „+“ mit häufigen Kategorien und Orten | fertig |
| Einnahmen: je Monat und Person, auf Folgemonate übertragen, Vorjahr übernehmen | fertig |
| Analysen: Ausgaben nach Kategorie, Person und Ort, Vergleich mit den Vormonaten, Jahresverlauf | fertig |
| Einstellungen: Haushalt, Rechenweise, Personen, Kategorien, CSV-Export | fertig |
| Kredite mit Restschuld, Zins, Abrufen und Vorschau | fertig |
| Monatslimits je Kategorie, Sonderzahlungen am Vertrag | fertig |
| Zahlungswege mit Summen je Konto und Karte | fertig |
| Dashboard-Karte zum schnellen Buchen | fertig |
| Hinweise auf Kündigungsfristen aufs Handy | fertig |

Eine Sicherung ersetzt beim Übernehmen alles, was hier erfasst wurde. Beide Apps also nicht parallel führen.

## Installation

1. **Einstellungen → Marketplace** → ⋮ → **Eigene Repositories** →
   `https://github.com/LKrisKue/ha-family-budget` eintragen, Typ **Integration** → herunterladen.
2. Home Assistant **neu starten**.
3. **Einstellungen → Geräte & Dienste → Integration hinzufügen → Familienbudget**: Namen eingeben und
   auswählen, **wer das Budget sehen darf** (auch das eigene Konto).
4. In der Seitenleiste **Budget** öffnen und die Sicherung übernehmen oder neu beginnen.

## Wer darf was

- Nur ausgewählte Benutzer bekommen Daten. Das prüft Home Assistant bei jeder Anfrage, auch beim Lesen.
  **Administratoren sind nicht automatisch dabei.** Ein Entzug wirkt sofort, auch in offenen Fenstern.
- Ändern lässt sich die Auswahl unter **Einstellungen → Geräte & Dienste → Familienbudget → Konfigurieren**.
- Der Menüpunkt ist für alle sichtbar, zeigt anderen aber nur „Kein Zugriff“. Auf dem Wandtablet lässt er sich
  im Profil des Benutzers aus der Seitenleiste ausblenden.
- **Grenzen:** Administratoren können sich selbst freischalten. Wer an die Dateien oder an unverschlüsselte
  Sicherungen von Home Assistant kommt, kann die Daten lesen.
- Es gibt keine Entitäten mit Beträgen, denn die wären für alle Benutzer von Home Assistant sichtbar.

## So wird gerechnet

- Gemeinsame Ausgaben werden nach dem Anteil am Einkommen verteilt. Der Unterschied zwischen Gezahltem und
  Soll-Anteil ist der Ausgleich, bei mehr als zwei Personen mit allen nötigen Überweisungen.
- Fixe und periodische Kosten werden getrennt von den variablen Ausgaben abgerechnet.
- Periodische Ausgaben: anteilig jeden Monat (`accrual`) oder voll im Fälligkeitsmonat (`cash`).
- Fälligkeiten am Monatsende bleiben am Monatsende: Aus dem 31.08. wird halbjährlich der 28.02.
- Kategorien für Rücklagen und Sparen zählen nicht zu den gemeinsamen Kosten.

## Dashboard-Karte

**Dashboard bearbeiten → Karte hinzufügen → „Budget: Schnell buchen“**, oder als YAML:

```yaml
type: custom:family-budget-card
title: Einkauf buchen     # optional
show_settlement: false    # optional: Ausgleich des Monats ausblenden
show_limits: false        # optional: Monatslimits ausblenden
```

Für nicht freigegebene Benutzer blendet sich die Karte aus, sie darf also auch auf gemeinsamen Dashboards liegen.

## Hinweise auf Kündigungsfristen

Unter **Budget → Einstellungen** Empfänger und Vorlauf (7, 14, 30 oder 60 Tage) wählen. Gegen 9 Uhr geht eine
Nachricht ans Handy, wenn eine Frist in den Vorlauf kommt, und eine letzte drei Tage vorher. Sie nennt den Vertrag und
den Termin, keine Beträge. Voraussetzung ist eine Kündigungsfrist am Vertrag und ein Verlängerungstermin (bei
periodischen Ausgaben ersatzweise die Fälligkeit). Wer einen Vertrag über „Läuft bis“ beendet hat, wird nicht mehr
erinnert. Die Einstellung bleibt bei einem Import erhalten.

## Analysen

- Ausgaben je Kategorie und Ort sind nach Person aufgeteilt; antippen zeigt die genauen Beträge und führt zu den
  Einträgen. Periodische Ausgaben zählen hier immer mit ihrem Monatsanteil, damit sich Monate vergleichen lassen.
- Der Jahresverlauf folgt der eingestellten Rechenweise. Der Monat unter dem Finger steht ausgeschrieben darunter.

## Personen und Kategorien löschen

Ausgaben gehen dabei nie verloren: Die einer Kategorie ziehen in eine andere um, eine Person mit Ausgaben lässt sich
nicht löschen. Einnahmen einer gelöschten Person oder Einnahmen-Kategorie werden nach Rückfrage mit gelöscht.

## Kredite

Unter **Ausgaben → Kredite** wird eine monatliche Ausgabe zur Rate eines Kredits: mit Restschuld an einem Stichtag,
Sollzins, Zahltag und bei einem Rahmenkredit dem Rahmen. Die Rate zählt weiter genau einmal als Ausgabe.

- Die Restschuld wird ab dem Stichtag berechnet: Zinsen taggenau (30/360), belastet mit der Rate. Änderungen von Rate
  und Zins gelten ab ihrem Monat. „Mit Bank abgleichen“ setzt den Stand laut Kontoauszug, der Unterschied bleibt sichtbar.
- Bei einem neuen Kredit stehen Auszahlungsbetrag und Tag der Auszahlung als Restschuld, dazu „Erste Rate am“. Ohne
  erste Rate gilt er als schon laufend, dann zählen auch die Zinsen seit dem letzten Zahltag vor dem Stichtag.
- Bucht die Bank beim Rahmenkredit Tilgung und Zinsen getrennt ab, rechnet die App beides selbst aus: Tilgung in Prozent der
  Schuld mit Mindestbetrag oder als fester Betrag, Zinsen obendrauf. Die Ausgabe hat dann jeden Monat den passenden Betrag.
- Der **Tilgungsplan** im Kredit zeigt Tilgung und Zinsen je Jahr als Balken und je Monat als Tabelle mit Restschuld.
- **Abrufe** erhöhen die Schuld und zählen nicht als Einnahme. Die Übersicht stellt Getilgtes und neu Abgerufenes der
  letzten zwölf Monate gegenüber. **Sondertilgungen** senken nur die Schuld; als Ausgabe zählen sie erst, wenn sie
  zusätzlich als Sonderzahlung am Vertrag stehen.
- Die Vorschau nennt den Monat der letzten Rate, die offene Summe am Vertragsende oder dass die Rate die Zinsen nicht deckt.

## Monatslimits

Ein Limit steht an der Ausgaben-Kategorie (**Einstellungen**). Es zählt alles in der Kategorie, auch Verträge mit ihrem
Monatsanteil. Der Rest steht in der Übersicht, beim Buchen (mit dem, was nach dem Einkauf bleibt) und auf der Karte.

## Zahlungswege

Konten, Karten und Dienste stehen in den **Einstellungen**, auf Wunsch mit „Wird abgebucht über“ (PayPal → Kreditkarte →
Girokonto) und Inhaber. Alle Ausgaben haben dazu ein freiwilliges Feld „Bezahlt über“.

- **Ausgaben → Konten** zeigt, was im Monat wovon abging: je Konto direkt Bezahltes und was über Karten oder Dienste lief,
  aufklappbar bis zur einzelnen Buchung, auf Wunsch nur fixe oder nur variable Ausgaben. Jede Ausgabe steht genau einmal da, die Summen gehen also auf. Periodische
  Ausgaben zählen im Monat der Fälligkeit voll.
- „Zuordnen“ setzt den Zahlungsweg für viele Verträge oder Buchungen des Monats auf einmal, auf Wunsch nur für eine Person.
  Filter und CSV-Datei kennen ihn auch.
- Beim Buchen steht „Bezahlt über“ mit dem auf diesem Gerät zuletzt genutzten Weg der Person vorbelegt. Gehört ein Weg
  jemandem, wird er nur bei dieser Person angeboten.
- Kartenabrechnung und abgehobenes Bargeld gehören nicht in die Ausgaben, sonst zählt beides doppelt.

## Sonderzahlungen

Nachzahlungen, Strafen und Erstattungen gehören zu einem Vertrag und zählen voll in ihrem Monat, mit dessen Kategorie,
Zahler und Typ. Das gilt auch, wenn der Vertrag schon beendet ist. Eigene CSV-Datei unter Einstellungen.

## Preisänderungen

Ändert sich der Betrag eines Vertrags, fragt das Formular, ab welchem Monat der neue gilt. Frühere Monate behalten den
bisherigen Betrag, auch künftige Änderungen lassen sich schon eintragen. „Nur eine Korrektur“ berichtigt den Betrag
dagegen rückwirkend. Der Betragsverlauf steht im Vertrag; dort lässt sich eine Änderung auch wieder entfernen.
Steht schon der heutige Betrag im Vertrag, ergänzt „Frühere Preisänderung nachtragen“, was davor galt und ab wann.
Bei periodischen Ausgaben zählt der Betrag, der im jeweiligen Monat gilt.

Die alte Haushaltsrechnung kennt keinen Verlauf: Aus einer hier gespeicherten Sicherung liest sie nur den ersten Betrag.

## Daten

Alles liegt in `.storage/family_budget.<id>` und ist damit in jeder Home-Assistant-Sicherung enthalten. Die
Diagnose enthält nur Anzahlen. Wird die Integration gelöscht, werden die Daten mit gelöscht.

Übernommen wird eine Sicherung ganz oder gar nicht: Home Assistant prüft zuerst jeden Eintrag. Auch ältere
Sicherungen mit deutschen Schlüsseln werden gelesen.

## Entwicklung

- `custom_components/family_budget` – Integration (Python): `store.py` ist die einzige Stelle, die schreibt;
  `websocket.py` prüft den Zugriff; `logic/backup.py` liest und prüft Sicherungen, ohne Home Assistant.
- Jede Änderung geht über `BudgetStore._apply` auf die Platte und an alle offenen Panels; Eingaben und Import
  werden mit denselben Regeln (`read_fields`) geprüft.
- `reminders.py` verschickt die Hinweise. Fristen rechnen Python (`logic/deadlines.py`) und TypeScript gleich, beide
  prüfen gegen `tests/fixtures/deadlines.json`.
- `frontend` – Panel und Karte in **Lit + TypeScript**, Rechenlogik in `src/lib/calculations.ts`. `npm run check` =
  Typprüfung, Tests, Build nach `custom_components/family_budget/frontend/` (gehört ins Repository).
- `node preview/build.mjs`, dann `preview/dist` über einen kleinen Webserver öffnen: Panel mit erfundenen Daten
  (`?fresh`, `?denied`, `?three`, `?year`, `?card`, `?loans`, `?dark`, `?en`).
- Tests: `python -m pytest` und `npm test` in `frontend`.
- Version in `manifest.json` und `const.py` erhöhen; die Pipeline legt das Release automatisch an.
