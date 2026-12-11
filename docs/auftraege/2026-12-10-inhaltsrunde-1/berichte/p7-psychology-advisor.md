# BERICHT psychology-advisor an head-of-content – P7 Rahmen-Texte (Nachprüfung)

> Abgelegt vom CEO (der Prüfer hat keine Schreibrechte). Inhalt unverändert.

## Ergebnis

Jede Zeile der Änderungsliste hat ein Urteil: 10 × ok, 1 × nachbessern (FEARS[6]). Alle Befunde aus P7 sind gelöst: C-R3a, C-R3b, C-R4 und Teil C Offen 3. Keine Zeile braucht einen Hilfe-Link, und der Autor hat auch keinen gesetzt. Das ist richtig: Die 60-Sekunden-Hilfe und der Satz nach „Zu schwer“ sind keine Krisenstellen. Für dauerhaft schwere Phasen ist R5b zuständig, und das liegt bei der Fachperson.

| Stelle | Feld | Urteil | Grund | Gegenvorschlag |
|---|---|---|---|---|
| texts.js CALM_SENTENCES[0] | Satz | ok | siehe unten | – |
| texts.js CALM_SENTENCES[1] (unverändert) | Satz | ok | – | – |
| texts.js CALM_SENTENCES[2] | Satz | ok | – | – |
| texts.js CALM_SENTENCES[3] | Satz | ok | – | – |
| texts.js CALM_SENTENCES[4] (unverändert) | Satz | ok | siehe unten | – |
| texts.js CALM_SENTENCES[5] (neu) | Satz | ok | – | – |
| texts.js CALM_SENTENCES[6] (neu) | Satz | ok | – | – |
| texts.js FEARS[5] (neu) | Eintrag | ok | siehe unten | – |
| texts.js FEARS[6] (neu) | Eintrag | nachbessern | „lästert“ passiert, wenn man weg ist. Direkt nach der Challenge kann man es nicht prüfen. Wer es prüfen will, muss im Nachhinein grübeln oder herumfragen. Genau dieses Nachgrübeln hält soziale Angst nach Clark & Wells aufrecht; die App würde es fördern. „Jemand lacht mich aus“ sieht man dagegen sofort. Das ist enger als der ursprüngliche Vorschlag in teil-c.md R4, und das wird bewusst zurückgenommen. | „Jemand lacht mich aus“ (21 Zeichen) |
| texts.js FEARS[7] (neu) | Eintrag | ok | siehe unten | – |
| today.js Z. 170 | Text | ok | – | – |

Begründungen zu den Offen-Punkten des content-authors:

1. **CALM_SENTENCES[0]:** kann bleiben. „Oft“ schwächt genug ab, der zweite Teil macht eine prüfbare Vorhersage daraus. Die 60-Sekunden-Hilfe gibt es erst in der Phase „go“, Nervosität und Befürchtung sind dann schon gespeichert – der Satz verfälscht die Vorhersage nicht. Als Sicherheitssignal bei einem von sieben Zufallssätzen vertretbar. Die Alternative des Autors würde fast [6] wiederholen. Bilanz: drei Sätze zum Testen/Aushalten ([2], [5], [6]), einer zum Tun ([1]), einer gemischt ([0]), zwei beruhigende ([3], [4]) – Vorgabe erfüllt.
2. **CALM_SENTENCES[4]:** Umdeutung „Nervosität = es ist dir wichtig“ fachlich sinnvoll, kein Ergebnisversprechen. „Meistens“ nicht nötig.
3. **CALM_SENTENCES[5]:** besonders gut – wirkt gegen „Ich warte, bis ich ruhig bin“; das Atmen davor wird nicht zur Voraussetzung.
4. **FEARS[1] „genervt“ / FEARS[7] „sauer“:** beide behalten – zwei Stärken (gereizt vs. Ärger/Streit), für Konflikte und Nein sagen nötig. Mehrfachauswahl möglich.
5. **FEARS[5] „Man sieht mir die Nervosität an“:** inhaltlich richtig (zentral nach Clark & Wells). Prüfproblem: „Eingetreten?“ wird oft nach eigenem Gefühl beantwortet; Lösung siehe Offen 1.

### Stufen-Check
Entfällt (keine Challenges). Kein Rahmen-Text verändert die Stufenlogik; der Satz nach „Zu schwer“ bietet das Runterstufen nur an.

### Für den fact-checker
Keine [FC]-Zeilen, keine ausdrückliche Forschungsbehauptung mehr. Freiwillig: [0] (Liking-Gap, Boothby et al. 2018) und [3] (Spotlight-Effekt, Gilovich et al. 2000) – vorsichtig genug formuliert, keine Prüfung verlangt.

## Geändert

Nichts.

## Geprüft

- Gelesen: Vorlage, p7-rahmen-texte.md, gemeinsam-content-author.md, berichte/p7-content-author.md, teil-c.md (R3a–R4, Offen 3), ergebnis.md 2.6.
- Code: texts.js; help.js Z. 33 (Zufallssatz in Schritt 3); today.js (Hilfe erst in „go“, Befürchtungen mehrfach wählbar, „Eingetreten?“ einmal für alle; Z. 170 nur bei offerDown); store.js (`f` Index-Array).
- Zeichenzahl CALM_SENTENCES[0] nachgezählt (73). Keine neue Recherche, nichts im Browser.

## Offen

1. **„Befürchtung eingetreten?“:** „Teilweise“ reicht nicht. Vorschlag an Produkt: feste Zeile unter der Frage (today.js Z. 148): „Zählt nur, was du wirklich gesehen oder gehört hast.“ (52 Zeichen). Hilft auch bei FEARS[2] „Ich blamiere mich“. Grundsätzlich mit Psychologin klären, ob die Frage pro Befürchtung gestellt werden soll.
2. **Kommentar texts.js Z. 29** („Beruhigende Sätze …“) → z. B. „Sätze für Schritt 3 …“ (Tech Lead).
3. **Chip-Länge:** längster neuer Chip FEARS[5] mit 31 Zeichen (bisher max. 27) – QA prüft Umbruch.
4. Ausschleichen der Hilfe auf hohen Stufen (C-R3d): mit Psychologin klären.
