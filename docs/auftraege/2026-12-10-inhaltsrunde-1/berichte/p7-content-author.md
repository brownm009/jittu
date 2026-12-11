## Ergebnis

Paket P7 ist fertig: neue Sätze für die 60-Sekunden-Hilfe, drei angehängte Befürchtungen und ein neuer Satz nach „Zu schwer“. Ich habe keine Dateien geändert.

### 1. Änderungstabelle

| Stelle | Befund(e) | Feld | alt | neu | Zeichen | Hilfe-Link | Marker | Begründung |
|---|---|---|---|---|---|---|---|---|
| js/data/texts.js CALM_SENTENCES[0] | C-R3b | Satz | „Die meisten mögen dich mehr, als du glaubst. Das ist gut erforscht.“ | „Oft kommst du besser an, als du glaubst. Schau, wie's heute wirklich ist.“ | 73 | nein | – | Mit „oft“ abgeschwächt, ohne Forschungsbehauptung. Der zweite Satz lenkt aufs Nachschauen statt aufs Beruhigen. |
| js/data/texts.js CALM_SENTENCES[1] | – | Satz | „Du musst nur anfangen – nicht perfekt sein.“ | unverändert | – | nein | – | Verspricht nichts und lenkt aufs eigene Tun. |
| js/data/texts.js CALM_SENTENCES[2] | C-R3a | Satz | „Schlimmstenfalls ist es zehn Sekunden komisch. Dann ist es vorbei.“ | „Auch wenn's komisch wird – du hältst das aus. Genau das testest du.“ | 67 | nein | – | Vorschlag des Prüfers wörtlich übernommen. Satz übers Aushalten statt eines versprochenen Ausgangs. |
| js/data/texts.js CALM_SENTENCES[3] | C-R3b | Satz | „Die anderen sind mit sich selbst beschäftigt, nicht mit dir.“ | „Die anderen achten meist weniger auf dich, als du denkst.“ | 57 | nein | – | Absolute Aussage nach dem Vorschlag des Prüfers abgeschwächt („meist weniger, als du denkst“). |
| js/data/texts.js CALM_SENTENCES[4] | – | Satz | „Nervös sein heißt nicht, dass es schiefgeht. Es heißt nur, dass es dir wichtig ist.“ | unverändert | – | nein | – | Nicht im Befund genannt. Verspricht keinen Ausgang. |
| js/data/texts.js CALM_SENTENCES[5] (neu, angehängt) | C-R3b | Satz | – | „Du musst nicht erst ruhig werden. Nervös geht's auch.“ | 53 | nein | – | Satz zum Aushalten: Die Angst muss vorher nicht sinken (passt zu Craske 2014 im Prüferbericht). |
| js/data/texts.js CALM_SENTENCES[6] (neu, angehängt) | C-R3b | Satz | – | „Dein Kopf sagt dir, wie's ausgeht. Heute schaust du nach, ob er recht hat.“ | 74 | nein | – | Satz zum Testen, passt zum Ablauf vorher einschätzen → machen → vergleichen. |
| js/data/texts.js FEARS[5] (neu, angehängt) | C-R4 | Eintrag | – | „Man sieht mir die Nervosität an“ | 31 | nein | – | Die zentrale Befürchtung nach Clark & Wells. Kürzer als der Vorschlag, damit sie zu den bestehenden passt. |
| js/data/texts.js FEARS[6] (neu, angehängt) | C-R4 | Eintrag | – | „Jemand lacht oder lästert über mich“ | 35 | nein | – | Deckt Auslachen und das Reden danach ab. „Lästern“ ist kürzer als „redet danach drüber“ und im Alltagsdeutsch geläufig. |
| js/data/texts.js FEARS[7] (neu, angehängt) | C-R4 | Eintrag | – | „Die Person wird sauer“ | 21 | nein | – | Streit-Befürchtung für Konflikte und Nein sagen. Gebaut wie „Die Person reagiert genervt“. |
| js/ui/today.js Z. 170 | Teil C Offen 3 | Text | „War zu schwer? Kein Problem – kleinere Schritte bringen genauso viel.“ | „War zu schwer? Kein Problem – kleinere Schritte sind auch Fortschritt.“ | 70 | nein | – | Das unbelegte „genauso viel“ ist weg. Der Anfang bleibt, damit der Ton gleich bleibt. |

So sehen die Listen danach aus:
- **CALM_SENTENCES:** 7 Sätze, das erlaubte Maximum. Drei davon sind zum Testen oder Aushalten ([2], [5], [6]), zwei lenken aufs Tun oder Nachschauen ([0], [1]), zwei beruhigen ([3], [4]).
- **FEARS:** Die fünf bestehenden Einträge bleiben wörtlich und in derselben Reihenfolge (Index 0–4). Genau drei kommen dazu (Index 5–7).

### 2. Hilfe-Link ohne Textänderung
Keiner.

### 3. Bewusst nicht geändert
- **FEARS[2] „Ich blamiere mich“:** Laut Prüfer schwer überprüfbar. Ich habe den Eintrag nicht angefasst, weil der Index gespeichert wird und das Briefing nur Anhängen erlaubt.
- **CALM_SENTENCES[4]:** Steht in keinem Befund. Der zweite Teil „Es heißt nur, dass es dir wichtig ist“ ist leicht absolut, aber kein Ergebnisversprechen. Falls gewünscht, ginge statt „nur“ auch „meistens“.
- **C-R3c und C-R3d** (welcher Satz wann gezeigt wird, Hilfe ab Stufe 5 ausschleichen): laut Briefing Technik bzw. Fachperson, daher nicht bearbeitet.

### 4. Stufen-Check
Entfällt laut Briefing.

## Geändert
Nichts. Keine Dateien geändert, auch nicht in js/.

## Geprüft
- Gelesen habe ich das Briefing p7-rahmen-texte.md, den gemeinsamen Teil, die Entscheidungen 001–003, teil-c.md (R3a–R4 und Offen 3) und die Abschnitte in ergebnis.md, die P7 betreffen.
- Die alten Texte habe ich wörtlich aus /home/claude/jittu/js/data/texts.js (Z. 5–11, 30–36) und /home/claude/jittu/js/ui/today.js (Z. 170) übernommen.
- Verwendung im Code nachgeschaut:
  - CALM_SENTENCES wird in js/ui/help.js Z. 33 zufällig ausgewählt. Mehr Sätze anhängen ist also unkritisch.
  - FEARS wird als Index gespeichert (js/core/store.js Z. 19, Feld `f`). Deshalb habe ich nur angehängt.
- Die Zeichen habe ich von Hand gezählt, nicht per Skript.
- Nicht im Browser angeschaut: Die neuen FEARS-Chips sind bis 35 Zeichen lang, die bisherigen höchstens 27. Ob sie auf schmalen Bildschirmen sauber umbrechen, muss QA beim Einbau prüfen.

## Offen
1. **CALM_SENTENCES[0]:** „Oft kommst du besser an, als du glaubst“ ist abgeschwächt, aber immer noch eine Aussage über andere (in Richtung Liking-Gap, Boothby 2018). Ich habe ihn nicht als [FC] markiert, weil er keine Forschung nennt. Falls der fact-checker oder der psychology-advisor ihn trotzdem zu tröstend findet, gibt es eine Variante, die nur aufs Nachschauen lenkt: „Wie du ankommst, weißt du erst nachher. Heute schaust du nach.“ (62 Zeichen)
2. **Kommentar im Code:** Über CALM_SENTENCES steht in texts.js Z. 29 „Beruhigende Sätze für Schritt 3 …“. Passt inhaltlich nicht mehr ganz. Das ist Code-Doku und betrifft den Tech Lead, nicht mich.
3. **FEARS[1] und [7]:** „genervt“ und „sauer“ liegen nah beieinander. Ich habe beide behalten, weil „sauer“ die Streit-Befürchtung abdeckt, die der Prüfer ausdrücklich will. Ob beide als Chips nebeneinander sinnvoll sind, kann der psychology-advisor beurteilen.
4. **Vergleich nachher:** Die Frage „Befürchtung eingetreten?“ (FEAR_CAME_TRUE) gilt künftig auch für die neuen Befürchtungen. „Jemand lästert über mich“ lässt sich direkt danach oft nicht beantworten. Für Produkt oder Fachperson: Reicht dort „Teilweise“, oder braucht es einen Hinweis?
